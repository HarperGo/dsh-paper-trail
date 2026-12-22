import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
process.env.PAPER_TRAIL_HOME = `/tmp/paper-trail-test-${crypto.randomUUID()}`
const { PaperStore } = await import('../lib/db.js')
const { registerPaperTrail } = await import('../lib/tools.js')

async function withStore(run) {
  const store = new PaperStore()
  try { return await run(store) } finally { store.close() }
}

test('question notes, research map links, tags, and Markdown export', () => withStore(store => {
  const topic = store.createTopic('Agent evaluation', 'Process feedback')
  store.upsertPaper({ id: 'arxiv:test-1', title: 'Process evaluation', authors: ['A. Researcher'], year: 2026, url: 'https://arxiv.org/abs/test-1' })
  store.connect(topic.id, 'arxiv:test-1', 'read', 'test', 'Relevant')
  store.setTags(topic.id, 'arxiv:test-1', ['process', 'evaluation'])
  store.note('arxiv:test-1', topic.id, 'The paper evaluates intermediate feedback.', { quote: 'A source quote', page: '4' })
  const question = store.createQuestion(topic.id, 'How should intermediate steps be evaluated?')
  store.linkQuestionPaper(question.id, 'arxiv:test-1', 'evidence')
  assert.equal(store.questions(topic.id)[0].paper_count, 1)
  assert.deepEqual(store.tags(topic.id, 'arxiv:test-1'), ['evaluation', 'process'])
  const markdown = store.exportMarkdown(topic.id)
  assert.match(markdown, /How should intermediate steps be evaluated/)
  assert.match(markdown, /A\. Researcher/)
  assert.match(markdown, /The paper evaluates intermediate feedback/)
  assert.match(markdown, /A source quote \(p\. 4\)/)
  assert.match(markdown, /evidence/)
}))

test('custom recommendation mix persists valid channel weights', () => withStore(store => {
  const topic = store.createTopic('Quota topic')
  store.setInterests(topic.id, { preset: 'custom', weights: [5, 3, 2] })
  assert.deepEqual(JSON.parse(store.topic(topic.id).interests).weights, [5, 3, 2])
  assert.throws(() => store.setInterests(topic.id, { preset: 'custom', weights: [0, 0, 0] }), /positive total/)
}))

test('topic IDs remain distinct for punctuation variants and invalid topic operations fail clearly', () => withStore(store => {
  const first = store.createTopic('研究/评估')
  const second = store.createTopic('研究:评估')
  assert.notEqual(first.id, second.id)
  assert.throws(() => store.setInterests('missing-topic', 'balanced'), /topic not found/)
  assert.throws(() => store.createQuestion(first.id, '   '), /title is required/)
  assert.throws(() => store.linkQuestionPaper('missing-question', 'missing-paper'), /question not found/)
}))

test('fuzzy recall accepts partial English and Chinese clues and returns one paper with its note', () => withStore(store => {
  const topic = store.createTopic('Recall topic')
  store.upsertPaper({ id: 'arxiv:recall-1', title: 'Evaluating Agent Trajectories', abstract: 'A judge assesses each intermediate action.' })
  store.upsertPaper({ id: 'arxiv:recall-2', title: 'Unrelated retrieval system', abstract: 'Indexing and ranking documents.' })
  store.connect(topic.id, 'arxiv:recall-1', 'read')
  store.connect(topic.id, 'arxiv:recall-2', 'read')
  store.note('arxiv:recall-1', topic.id, '这篇论文研究Agent中间过程评价。')
  store.note('arxiv:recall-1', topic.id, 'The judge agent checks intermediate actions.', { quote: 'process evaluation' })
  store.note('arxiv:recall-1', topic.id, 'Useful for process feedback.')
  assert.equal(store.recall('agent judge stages', topic.id, 3)[0].id, 'arxiv:recall-1')
  const chinese = store.recall('中间过程评价', topic.id, 3)
  assert.equal(chinese[0].id, 'arxiv:recall-1')
  assert.equal(chinese[0].note, 'Useful for process feedback.')
  assert.equal(chinese.length, 1)
}))

test('tool registry exposes question and map operations', async () => withStore(async () => {
  const registered = []
  const ctx = { tools: { register(tool) { registered.push(tool); return () => {} } }, effect() {}, systemPrompt: { section() {} }, commands: { register() {} } }
  registerPaperTrail(ctx)
  assert.ok(registered.some(tool => tool.name === 'paper_question'))
  assert.ok(registered.some(tool => tool.name === 'paper_map'))
}))

test('research-question tool rejects cross-topic links and notes without a paper', async () => withStore(async store => {
  const registered = []
  const ctx = { tools: { register(tool) { registered.push(tool); return () => {} } }, effect() {}, systemPrompt: { section() {} }, commands: { register() {} } }
  registerPaperTrail(ctx)
  const tool = registered.find(item => item.name === 'paper_question')
  const first = store.createTopic('First topic')
  const second = store.createTopic('Second topic')
  const question = store.createQuestion(first.id, 'First question')
  store.upsertPaper({ id: 'arxiv:cross-topic', title: 'Shared paper' })
  store.connect(second.id, 'arxiv:cross-topic', 'read')
  await assert.rejects(tool.execute({ action: 'update', topic_id: second.id, question_id: question.id, status: 'resolved' }), /does not belong/)
  await assert.rejects(tool.execute({ action: 'link_paper', topic_id: second.id, question_id: question.id, paper_id: 'arxiv:cross-topic' }), /does not belong/)
  await assert.rejects(registered.find(item => item.name === 'paper_note').execute({ paper_id: 'arxiv:cross-topic', body: '  ' }), /Note body is required/)
}))

test('three-channel discovery follows the configured 6:3:1 mix, deduplicates papers, and preserves reading status', async () => withStore(async store => {
  const calls = []
  globalThis.fetch = async input => {
    const url = String(input)
    calls.push(url)
    if (url.includes('export.arxiv.org')) {
      const entries = Array.from({ length: 6 }, (_, i) => `<entry><id>https://arxiv.org/abs/topic-${i + 1}v1</id><title>Topic paper ${i + 1}</title><summary>topic evaluation</summary><published>2026-12-20T00:00:00Z</published></entry>`).join('')
      return new Response(`<feed>${entries}</feed>`, { status: 200 })
    }
    const papers = Array.from({ length: 12 }, (_, i) => ({
      paper: { id: `daily-${i + 1}`, title: `Daily research ${i + 1}`, summary: i < 2 ? 'topic evaluation' : `unrelated field method ${i + 1}`, authors: [], publishedAt: '2026-12-20' },
      upvotes: 12 - i,
      numComments: i,
      publishedAt: '2026-12-20',
    }))
    return new Response(JSON.stringify(papers), { status: 200, headers: { 'content-type': 'application/json' } })
  }
  const registered = []
  const ctx = { tools: { register(tool) { registered.push(tool); return () => {} } }, effect() {}, systemPrompt: { section() {} }, commands: { register() {} } }
  registerPaperTrail(ctx)
  const topicTool = registered.find(tool => tool.name === 'paper_topic')
  const discoverTool = registered.find(tool => tool.name === 'paper_discover')
  const topic = await topicTool.execute({ action: 'create', name: 'Topic quota', description: 'topic evaluation' })
  await topicTool.execute({ action: 'set_mix', topic_id: topic.id, mix: 'balanced' })
  store.upsertPaper({ id: 'arxiv:daily-1', title: 'Previously skipped paper' })
  store.connect(topic.id, 'arxiv:daily-1', 'skipped', 'user', 'Already reviewed')
  const result = await discoverTool.execute({ topic_id: topic.id, mode: 'all', limit: 10 }, { signal: undefined })
  assert.deepEqual(result.groups.map(group => [group.source, group.count]), [['topic', 6], ['trending', 3], ['explore', 1]])
  assert.equal(result.groups[1].papers[0].status, 'skipped')
  assert.equal(result.groups[1].papers[0].already_in_library, true)
  assert.equal(new Set(result.groups.flatMap(group => group.papers.map(paper => paper.id))).size, 10)
  assert.equal(calls.filter(url => url.includes('export.arxiv.org')).length, 1)
  assert.equal(calls.filter(url => url.includes('huggingface.co')).length, 1)
  const runs = store.discoveryRuns(topic.id)
  assert.equal(runs.length, 1)
  assert.equal(runs[0].total, 10)
  assert.deepEqual(runs[0].groups.map(group => [group.source, group.count]), [['topic', 6], ['trending', 3], ['explore', 1]])
  assert.equal(store.latestDiscoveryRun(topic.id).result.groups.length, 3)
}))

test('unresolved questions enter the topic query while resolved questions are omitted', async () => withStore(async store => {
  let requested
  globalThis.fetch = async input => {
    requested = new URL(String(input))
    return new Response('<feed></feed>', { status: 200 })
  }
  const registered = []
  const ctx = { tools: { register(tool) { registered.push(tool); return () => {} } }, effect() {}, systemPrompt: { section() {} }, commands: { register() {} } }
  registerPaperTrail(ctx)
  const topic = store.createTopic('Question-led recommendations', 'agent reliability')
  const open = store.createQuestion(topic.id, 'How to verify judge reliability?')
  const resolved = store.createQuestion(topic.id, 'How to parse abstracts?')
  store.updateQuestion(resolved.id, { status: 'resolved' })
  await registered.find(tool => tool.name === 'paper_discover').execute({ topic_id: topic.id, mode: 'topic', limit: 4 }, { signal: undefined })
  const query = requested.searchParams.get('search_query')
  assert.match(query, /How to verify judge reliability/)
  assert.doesNotMatch(query, /How to parse abstracts/)
  assert.equal(open.status, 'open')
}))

test('a rate-limited discovery returns an error group without throwing', () => {
  const toolsUrl = new URL('../lib/tools.js', import.meta.url).href
  const child = spawnSync(process.execPath, ['--input-type=module', '-e', `
    import assert from 'node:assert/strict'
    import { registerPaperTrail } from ${JSON.stringify(toolsUrl)}
    let arxivCalls = 0, dailyCalls = 0
    globalThis.fetch = async input => {
      if (String(input).includes('export.arxiv.org')) { arxivCalls++; return new Response('rate limited', { status: 429, headers: { 'retry-after': '0' } }) }
      dailyCalls++
      return new Response(JSON.stringify([{ paper: { id: 'daily-1', title: 'Available paper', summary: 'open result', authors: [] }, upvotes: 3 }]), { status: 200 })
    }
    const registered = []
    registerPaperTrail({ tools: { register(tool) { registered.push(tool); return () => {} } }, effect() {}, systemPrompt: { section() {} }, commands: { register() {} } })
    const topic = await registered.find(tool => tool.name === 'paper_topic').execute({ action: 'create', name: '429 integration' })
    await registered.find(tool => tool.name === 'paper_topic').execute({ action: 'set_mix', topic_id: topic.id, mix: 'balanced' })
    const result = await registered.find(tool => tool.name === 'paper_discover').execute({ topic_id: topic.id, mode: 'all', limit: 10 }, { signal: undefined })
    assert.match(result.groups.find(group => group.source === 'topic').error, /HTTP 429/)
    assert.equal(result.groups.find(group => group.source === 'trending').papers[0].id, 'arxiv:daily-1')
    assert.equal(result.groups.find(group => group.source === 'explore').count, 0)
    assert.equal(arxivCalls, 1)
    assert.equal(dailyCalls, 1)
  `], { encoding: 'utf8', timeout: 5000 })
  assert.equal(child.status, 0, child.stderr || child.stdout)
})

test('arXiv 429 cooldown prevents an immediate follow-up network request', () => {
  const sourceUrl = new URL('../lib/sources.js', import.meta.url).href
  const child = spawnSync(process.execPath, ['--input-type=module', '-e', `
    import assert from 'node:assert/strict'
    import { searchArxiv } from ${JSON.stringify(sourceUrl)}
    let calls = 0
    globalThis.fetch = async () => {
      calls++
      return new Response('rate limited', { status: 429, headers: { 'retry-after': '0' } })
    }
    await assert.rejects(searchArxiv('first query'), /HTTP 429/)
    await assert.rejects(searchArxiv('second query'), /Do not retry with another query/)
    assert.equal(calls, 1)
  `], { encoding: 'utf8', timeout: 5000 })
  assert.equal(child.status, 0, child.stderr || child.stdout)
})

test('paper-trail command serves the workbench JSON API and returns compact UI data', async () => withStore(async store => {
  let command
  const cleanups = []
  const ctx = {
    tools: { register() { return () => {} } },
    effect(fn) { const dispose = fn(); if (typeof dispose === 'function') cleanups.push(dispose) },
    systemPrompt: { section() { return () => {} } },
    commands: { register(definition) { command = definition; return () => {} } },
  }
  registerPaperTrail(ctx)
  try {
    const invoke = async request => {
      const response = await command.handler({ rawInput: JSON.stringify(request), signal: new AbortController().signal })
      assert.equal(response.kind, 'success')
      return JSON.parse(response.text)
    }
    const created = await invoke({ op: 'topic.create', name: 'Workbench command topic', description: 'UI bridge' })
    assert.equal(created.ok, true)
    const topic = created.value
    assert.equal(topic.name, 'Workbench command topic')
    const listed = await invoke({ op: 'topics.list' })
    assert.ok(listed.value.topics.some(row => row.id === topic.id))

    store.upsertPaper({ id: 'arxiv:ui-command-paper', title: 'UI bridge paper', authors: ['A. Author'], year: 2026, url: 'https://arxiv.org/abs/0000.00000' })
    store.connect(topic.id, 'arxiv:ui-command-paper', 'suggested', 'topic', 'UI bridge reason')
    store.addDiscoveryRun({
      topicId: topic.id,
      mode: 'topic',
      limit: 1,
      result: { topic: topic.name, mode: 'topic', groups: [{ source: 'topic', count: 1, papers: [{ id: 'arxiv:ui-command-paper', title: 'UI bridge paper' }] }] },
    })
    const savedNote = await invoke({ op: 'note', topic_id: topic.id, paper_id: 'arxiv:ui-command-paper', body: 'UI bridge note' })
    assert.equal(savedNote.value.body, 'UI bridge note')
    const feedback = await invoke({ op: 'feedback', topic_id: topic.id, paper_id: 'arxiv:ui-command-paper', status: 'read', reason: 'UI bridge reason' })
    assert.equal(feedback.value.ok, true)

    const library = await invoke({ op: 'library', topic_id: topic.id })
    const libraryPaper = library.value.papers.find(row => row.id === 'arxiv:ui-command-paper')
    assert.equal(libraryPaper.status, 'read')
    assert.equal('abstract' in libraryPaper, false)
    const mapped = await invoke({ op: 'map', topic_id: topic.id })
    const mappedPaper = mapped.value.papers.find(row => row.id === 'arxiv:ui-command-paper')
    assert.ok(mappedPaper.notes.some(row => row.body === 'UI bridge note'))
    const recalled = await invoke({ op: 'recall', query: 'UI bridge paper' })
    assert.ok(recalled.value.matches.some(row => row.id === 'arxiv:ui-command-paper'))
    const history = await invoke({ op: 'history.list', topic_id: topic.id })
    assert.equal(history.value.runs.length, 1)
    const latest = await invoke({ op: 'history.latest', topic_id: topic.id })
    assert.ok(latest.value.run.result.groups.some(group => group.papers.some(row => row.id === 'arxiv:ui-command-paper')))
    const detail = await invoke({ op: 'history.get', id: history.value.runs[0].id })
    assert.ok(detail.value.run.result.groups.some(group => group.papers.some(row => row.id === 'arxiv:ui-command-paper')))

    const help = await command.handler({ rawInput: 'help', signal: new AbortController().signal })
    assert.equal(help.kind, 'success')
    assert.match(help.text, /PaperTrail tools are ready/)
  } finally {
    for (const dispose of cleanups) { try { dispose() } catch {} }
  }
}))

test('paper-trail command discover operation applies the chosen mix and returns compact groups', async () => withStore(async store => {
  let command
  const cleanups = []
  const previousFetch = globalThis.fetch
  try {
    registerPaperTrail({
      tools: { register() { return () => {} } },
      effect(fn) { const dispose = fn(); if (typeof dispose === 'function') cleanups.push(dispose) },
      systemPrompt: { section() { return () => {} } },
      commands: { register(definition) { command = definition; return () => {} } },
    })
    globalThis.fetch = async () => new Response(JSON.stringify([
      { paper: { id: 'ui-daily-1', title: 'UI daily paper', summary: 'UI discovery summary', authors: [], publishedAt: '2026-12-21' }, upvotes: 3, numComments: 1, publishedAt: '2026-12-21' },
    ]), { status: 200, headers: { 'content-type': 'application/json' } })
    const topic = store.createTopic('UI discovery command topic', 'community discovery')
    const response = await command.handler({
      rawInput: JSON.stringify({ op: 'discover', topic_id: topic.id, mode: 'trending', limit: 10, mix: 'explore' }),
      signal: new AbortController().signal,
    })
    const envelope = JSON.parse(response.text)
    assert.equal(envelope.ok, true)
    assert.equal(envelope.value.groups[0].source, 'trending')
    assert.equal(envelope.value.groups[0].papers[0].title, 'UI daily paper')
    assert.equal(envelope.value.groups[0].papers[0].note_count, 0)
    assert.equal('abstract' in envelope.value.groups[0].papers[0], false)
    assert.deepEqual(JSON.parse(store.topic(topic.id).interests), { preset: 'explore', weights: [4, 3, 3] })
    assert.equal(store.discoveryRuns(topic.id).length, 1)
  } finally {
    globalThis.fetch = previousFetch
    for (const dispose of cleanups) { try { dispose() } catch {} }
  }
}))

test('paper relations stay topic-scoped and are exposed in paper detail', () => withStore(store => {
  const topic = store.createTopic(`Relation test ${crypto.randomUUID()}`, '')
  const other = store.createTopic(`Relation other ${crypto.randomUUID()}`, '')
  for (const [id, title] of [['arxiv:rel-old', 'Earlier paper'], ['arxiv:rel-new', 'New paper']]) {
    store.upsertPaper({ id, title, authors: ['A. Author'], year: 2026, abstract: `${title} abstract.`, url: `https://arxiv.org/abs/${id.split(':')[1]}` })
    store.connect(topic.id, id, 'read')
  }
  store.linkPapers(topic.id, 'arxiv:rel-old', 'arxiv:rel-new', 'builds_on')
  assert.equal(store.relations(topic.id)[0].relation, 'builds_on')
  assert.equal(store.relations(topic.id)[0].from_title, 'Earlier paper')
  assert.equal(store.relations(topic.id)[0].to_title, 'New paper')
  const detail = store.paperDetail(topic.id, 'arxiv:rel-new')
  assert.equal(detail.relations.length, 1)
  assert.equal(detail.relations[0].from_paper_id, 'arxiv:rel-old')
  assert.throws(() => store.linkPapers(topic.id, 'arxiv:rel-new', 'arxiv:rel-new', 'related'), /itself/)
  assert.throws(() => store.linkPapers(other.id, 'arxiv:rel-old', 'arxiv:rel-new', 'related'), /Both papers/)
  store.unlinkPapers(topic.id, 'arxiv:rel-old', 'arxiv:rel-new')
  assert.equal(store.relations(topic.id).length, 0)
}))
