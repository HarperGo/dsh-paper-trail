import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { runInNewContext } from 'node:vm'

const bundle = await readFile(new URL('../client.js', import.meta.url), 'utf8')

const textOf = node => typeof node === 'string'
  ? node
  : Array.isArray(node) ? node.map(textOf).join(' ') : (node?.children ?? []).map(textOf).join(' ')

const nodesOf = (node, result = []) => {
  if (!node || typeof node !== 'object') return result
  if (Array.isArray(node)) {
    for (const child of node) nodesOf(child, result)
    return result
  }
  result.push(node)
  for (const child of node.children ?? []) nodesOf(child, result)
  return result
}

const findButton = (tree, text) => nodesOf(tree).find(node => node.type === 'button' && textOf(node).includes(text))
const findInput = tree => nodesOf(tree).find(node => node.type === 'input' && node.props['aria-label'] === '当前课题名称')
const settle = async () => {
  await new Promise(resolve => setTimeout(resolve, 0))
  for (let i = 0; i < 8; i++) await Promise.resolve()
}

function harness(savedTopic, handler) {
  let registration
  const states = []
  let cursor = 0
  const react = {
    createElement(type, props, ...children) { return { type, props: props || {}, children } },
    useEffect() {},
    useState(initial) {
      const index = cursor++
      if (index >= states.length) states[index] = initial
      return [states[index], value => { states[index] = typeof value === 'function' ? value(states[index]) : value }]
    },
  }
  const storage = new Map()
  if (savedTopic) storage.set('dsh-paper-trail.current-topic', JSON.stringify(savedTopic))
  const localStorage = {
    getItem: key => storage.get(key) ?? null,
    setItem: (key, value) => { storage.set(key, String(value)) },
    removeItem: key => { storage.delete(key) },
  }

  runInNewContext(bundle, {
    localStorage,
    window: { __ModuleLoader__: { load(value) { registration = value } } },
  })

  const module = registration.factory(specifier => {
    assert.equal(specifier, 'react')
    return react
  })
  assert.equal(registration.id, 'dsh-paper-trail')
  assert.equal(typeof module.apply, 'function')
  assert.deepEqual(Array.from(module.inject), ['slots', 'layout', 'sessions', 'remote', 'remote.commands'])

  const requests = []
  let panel
  let panelProps
  module.apply({
    sessions: { list: { getSnapshot: () => ({ byId: { 'client-session': { id: 'client-session', retainedBy: { mainView: 1 } } } }) } },
    remote: {
      commands: {
        async execute(sessionId, line) {
          assert.equal(sessionId, 'client-session')
          assert.ok(line.startsWith('/paper-trail '))
          const request = JSON.parse(line.slice('/paper-trail '.length))
          requests.push(request)
          const value = await handler(request)
          return {
            ok: true,
            value: { commandId: 'command-test', result: { kind: 'success', text: JSON.stringify({ ok: true, value }) } },
          }
        },
      },
    },
    slots: {
      inject(_slot, register) { register() },
      register(config, component) {
        if (config.name === 'main') {
          assert.equal(config.key, 'papertrail')
          panel = component
          panelProps = config.inject()
        }
      },
    },
  })

  const render = () => {
    cursor = 0
    return panel(panelProps)
  }
  return { render, requests, storage }
}

test('topic selection uses the in-page list and next discovery carries the confirmed topic id', async () => {
  const topics = [
    { id: 'topic:agent-eval', name: 'Agent 评测', description: 'Process evaluation', interests: 'focused' },
    { id: 'topic:llm-agent', name: 'LLM agent', description: '', interests: '{"preset":"balanced","weights":[6,3,1]}' },
  ]
  const h = harness(null, async request => {
    if (request.op === 'topics.list') return { topics }
    if (request.op === 'discover') return { topic: 'Agent 评测', mode: 'all', groups: [] }
    if (request.op === 'history.list') return { runs: [] }
    throw new Error(`unexpected UI request: ${request.op}`)
  })

  let tree = h.render()
  assert.equal(findButton(tree, '推荐历史'), undefined)
  assert.match(textOf(tree), /推荐历史/)
  assert.match(textOf(tree), /推荐配比/)
  assert.match(textOf(tree), /课题相关 : 社区热门 : 探索/)
  assert.doesNotMatch(textOf(tree), /请先调用 paper_topic action=list/)

  await findButton(tree, '切换课题').props.onClick()
  await settle()
  assert.deepEqual(h.requests.at(-1), { op: 'topics.list' })
  tree = h.render()
  assert.match(textOf(tree), /全部课题 · 2/)
  assert.match(textOf(tree), /LLM agent/)

  const option = nodesOf(tree).find(node => node.type === 'button' && textOf(node).includes('Agent 评测') && textOf(node).includes('点击设为当前课题'))
  assert.ok(option)
  option.props.onClick()
  tree = h.render()
  assert.equal(findInput(tree).props.value, 'Agent 评测')
  assert.equal(nodesOf(tree).find(node => node.type === 'select').props.value, 'focused')
  assert.equal(JSON.parse(h.storage.get('dsh-paper-trail.current-topic')).id, 'topic:agent-eval')

  await findButton(tree, '三路发现 10 篇').props.onClick()
  await settle()
  assert.deepEqual(h.requests.filter(request => request.op === 'discover').at(-1), {
    op: 'discover', topic_id: 'topic:agent-eval', mode: 'all', limit: 10, mix: 'focused',
  })
})

test('creating a topic sets it immediately and the next discovery uses its new id', async () => {
  const h = harness(null, async request => {
    if (request.op === 'topic.create') {
      assert.equal(request.name, 'LLM agent')
      return { id: 'topic:created', name: 'LLM agent', description: '', interests: 'focused' }
    }
    if (request.op === 'discover') return { topic: 'LLM agent', mode: 'all', groups: [] }
    if (request.op === 'history.list') return { runs: [] }
    throw new Error(`unexpected UI request: ${request.op}`)
  })

  let tree = h.render()
  findInput(tree).props.onChange({ target: { value: 'LLM agent' } })
  tree = h.render()
  await findButton(tree, '创建课题').props.onClick()
  await settle()
  assert.deepEqual(h.requests.at(-1), { op: 'topic.create', name: 'LLM agent', description: '' })
  tree = h.render()
  assert.equal(findInput(tree).props.value, 'LLM agent')
  assert.match(textOf(tree), /已创建课题「LLM agent」/)

  await findButton(tree, '三路发现 10 篇').props.onClick()
  await settle()
  const lastDiscover = h.requests.filter(request => request.op === 'discover').at(-1)
  assert.equal(lastDiscover.topic_id, 'topic:created')
  assert.equal(lastDiscover.limit, 10)
})

test('discovery results render in the page and status buttons call paper_feedback directly', async () => {
  const saved = { id: 'topic:saved', name: 'Agent 评测' }
  const h = harness(saved, async request => {
    if (request.op === 'discover') {
      assert.equal(request.topic_id, 'topic:saved')
      return {
        topic: 'Agent 评测',
        mode: 'all',
        groups: [{
          source: 'topic', count: 1,
          papers: [{
            id: 'arxiv:1234.5678', title: 'A test paper', authors: ['Alice', 'Bob'], year: 2026,
            url: 'https://arxiv.org/abs/1234.5678', source: 'arxiv', reason: 'Matches the topic description.',
            status: 'suggested', already_in_library: false, note_count: 0,
          }],
        }],
      }
    }
    if (request.op === 'feedback') return { ok: true, topic_id: request.topic_id, paper_id: request.paper_id, status: request.status }
    if (request.op === 'history.list') return { runs: [] }
    throw new Error(`unexpected UI request: ${request.op}`)
  })

  let tree = h.render()
  assert.match(textOf(tree), /论文推荐会直接显示在这里/)
  await findButton(tree, '三路发现 10 篇').props.onClick()
  await settle()
  tree = h.render()
  const rendered = textOf(tree)
  assert.match(rendered, /发现结果/)
  assert.match(rendered, /A test paper/)
  assert.match(rendered, /Alice、Bob/)
  assert.match(rendered, /Matches the topic description/)
  assert.match(rendered, /尚未加入个人文献库，这是新发现/)
  assert.equal(findButton(tree, '三路发现 10 篇').props.disabled ?? false, false)

  await findButton(tree, '在读').props.onClick()
  await settle()
  assert.deepEqual(h.requests.at(-1), {
    op: 'feedback', topic_id: 'topic:saved', paper_id: 'arxiv:1234.5678', status: 'reading',
    reason: 'Matches the topic description.',
  })
  tree = h.render()
  assert.match(textOf(tree), /已在当前课题：在读/)
})

test('opening a recommended paper shows its intro and saves notes and relations', async () => {
  const saved = { id: 'topic:saved', name: 'Agent 评测' }
  const notes = []
  const relations = []
  let readerStatus = 'suggested'
  const otherPaper = {
    id: 'arxiv:other', title: 'Previous paper', authors: ['Carol'], year: 2024,
    url: 'https://arxiv.org/abs/0000.00001', status: 'read', tags: [], note_count: 0,
  }
  const detail = () => ({
    id: 'arxiv:1234.5678', title: 'A test paper', authors: ['Alice', 'Bob'], year: 2026,
    url: 'https://arxiv.org/abs/1234.5678', abstract: 'This paper studies process feedback. It also reports a second sentence.',
    source: 'arxiv', status: readerStatus, reason: 'Matches the topic description.', tags: ['agent'],
    notes: [...notes], relations: [...relations],
  })

  const h = harness(saved, async request => {
    if (request.op === 'discover') return {
      topic: 'Agent 评测', mode: 'all',
      groups: [{ source: 'topic', count: 1, papers: [{
        id: 'arxiv:1234.5678', title: 'A test paper', authors: ['Alice', 'Bob'], year: 2026,
        url: 'https://arxiv.org/abs/1234.5678', source: 'arxiv', reason: 'Matches the topic description.',
        status: 'suggested', already_in_library: false, note_count: 0,
      }] }],
    }
    if (request.op === 'history.list') return { runs: [] }
    if (request.op === 'paper.detail') return detail()
    if (request.op === 'library') return { papers: [
      { ...detail(), note_count: notes.length, tags: ['agent'] },
      otherPaper,
    ] }
    if (request.op === 'note') {
      notes.unshift({ id: 'note:test', kind: 'thought', body: request.body, quote: '', page: '', created_at: '2026-12-22T02:00:00.000Z' })
      readerStatus = 'read'
      return { id: 'note:test', body: request.body }
    }
    if (request.op === 'relation.create') {
      relations.push({
        from_paper_id: request.from_paper_id, to_paper_id: request.to_paper_id, relation: request.relation,
        from_title: 'Previous paper', to_title: 'A test paper',
      })
      return { ok: true }
    }
    throw new Error(`unexpected UI request: ${request.op}`)
  })

  let tree = h.render()
  await findButton(tree, '三路发现 10 篇').props.onClick()
  await settle()
  tree = h.render()
  await findButton(tree, 'A test paper').props.onClick()
  await settle()
  tree = h.render()

  let rendered = textOf(tree)
  assert.match(rendered, /论文阅读/)
  assert.match(rendered, /一句话简介/)
  assert.match(rendered, /This paper studies process feedback\./)
  assert.match(rendered, /我的收获记录/)
  assert.match(rendered, /与已有文献的关联（0）/)
  assert.ok(h.requests.some(request => request.op === 'paper.detail' && request.topic_id === 'topic:saved' && request.paper_id === 'arxiv:1234.5678'))

  const textarea = nodesOf(tree).find(node => node.type === 'textarea')
  textarea.props.onChange({ target: { value: '我的收获记录内容' } })
  tree = h.render()
  await findButton(tree, '保存到我的文献').props.onClick()
  await settle()
  tree = h.render()
  rendered = textOf(tree)
  assert.match(rendered, /我的收获记录内容/)
  assert.ok(h.requests.some(request => request.op === 'note' && request.topic_id === 'topic:saved' && request.paper_id === 'arxiv:1234.5678' && request.body === '我的收获记录内容'))

  const targetSelect = nodesOf(tree).find(node => node.type === 'select' && node.props['aria-label'] === '关联已有文献')
  targetSelect.props.onChange({ target: { value: 'arxiv:other' } })
  tree = h.render()
  await findButton(tree, '加入关系').props.onClick()
  await settle()
  tree = h.render()
  rendered = textOf(tree)
  assert.ok(h.requests.some(request => request.op === 'relation.create'
    && request.from_paper_id === 'arxiv:other' && request.to_paper_id === 'arxiv:1234.5678' && request.relation === 'related'))
  assert.match(rendered, /Previous paper → A test paper/)
  assert.match(rendered, /与已有文献的关联（1）/)
})

test('seed recommendation view shows lexical evidence, shared authors and network entry copy', async () => {
  const saved = { id: 'topic:saved', name: 'Agent 评测' }
  const seedOne = { id: 'arxiv:seed-1', title: 'Seed paper one', authors: ['A. One'], year: 2024, url: 'https://arxiv.org/abs/0000.00001', abstract: 'Agent evaluation', source: 'arxiv' }
  const seedTwo = { id: 'arxiv:seed-2', title: 'Seed paper two', authors: ['A. One', 'B. Two'], year: 2024, url: 'https://arxiv.org/abs/0000.00002', abstract: 'Agent evaluation', source: 'arxiv' }
  const similarity = { score: 21, shared_terms: ['agent', 'evaluation'], shared_title_terms: ['agent'], shared_authors: ['A. One'], same_author_hint: true, basis: '标题与摘要的词面重合 + 作者重合（不依赖语义模型）' }
  const neighbor = (id, title, seed) => ({
    id, title, authors: ['A. One'], year: 2025, url: 'https://arxiv.org/abs/0000.00003', source: 'arxiv',
    reason: `与种子「${seed.title}」最相近`, status: 'suggested', already_in_library: false, note_count: 0,
    seed_id: seed.id, seed_title: seed.title, similarity,
  })
  const seedResult = {
    topic: 'Agent 评测', mode: 'seed', seeds: [seedOne, seedTwo],
    seed_relations: [{ a_id: seedOne.id, b_id: seedTwo.id, a_title: seedOne.title, b_title: seedTwo.title, score: 40, shared_terms: ['agent', 'evaluation'], shared_authors: ['A. One'], basis: '标题与摘要的词面重合 + 作者重合（不依赖语义模型）' }],
    groups: [{ source: 'seed', count: 4, papers: [
      neighbor('arxiv:n1', 'Neighbor paper one', seedOne), neighbor('arxiv:n2', 'Neighbor paper two', seedOne),
      neighbor('arxiv:n3', 'Neighbor paper three', seedTwo), neighbor('arxiv:n4', 'Neighbor paper four', seedTwo),
    ] }],
  }
  const h = harness(saved, async request => {
    if (request.op === 'seed.discover') return seedResult
    if (request.op === 'history.list') return { runs: [] }
    throw new Error(`unexpected UI request: ${request.op}`)
  })
  let tree = h.render()
  const description = nodesOf(tree).find(node => node.type === 'textarea')
  description.props.onChange({ target: { value: '2210.03629\n2305.10601' } })
  tree = h.render()
  await findButton(tree, '种子相近 2 篇').props.onClick()
  await settle()
  tree = h.render()
  const rendered = textOf(tree)
  assert.match(rendered, /种子论文推荐/)
  assert.match(rendered, /种子论文之间可能的联系/)
  assert.match(rendered, /共同关键词：agent · evaluation/)
  assert.match(rendered, /共享作者：A\. One/)
  assert.match(rendered, /词面线索 2 个/)
  const request = h.requests.find(item => item.op === 'seed.discover')
  assert.deepEqual(request.seeds, ['2210.03629', '2305.10601'])
  assert.equal(request.topic_id, 'topic:saved')
})
