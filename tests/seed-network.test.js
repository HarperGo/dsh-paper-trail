import test from 'node:test'
import assert from 'node:assert/strict'
process.env.PAPER_TRAIL_HOME = `/tmp/paper-trail-seed-test-${crypto.randomUUID()}`
const { PaperStore } = await import('../lib/db.js')
const { registerPaperTrail } = await import('../lib/tools.js')
const { comparePapers, candidateQueryFor } = await import('../lib/seed.js')
const { buildPaperNetwork } = await import('../lib/network.js')

const arxivEntry = ({ id, title, authors = [], abstract = '', year = 2026 }) => `<entry>
  <id>https://arxiv.org/abs/${id}v1</id><title>${title}</title><summary>${abstract}</summary>
  <published>${year}-01-01T00:00:00Z</published>
  ${authors.map(name => `<author><name>${name}</name></author>`).join('')}
</entry>`

test('seed comparison reports shared terms and shared authors as evidence', () => {
  const first = {
    title: 'Tree of Thoughts: Deliberate Problem Solving with Large Language Models',
    abstract: 'We explore deliberate problem solving and lookahead reasoning with large language models.',
    authors: ['Shunyu Yao', 'Dian Yu', 'Jeffrey Zhao'],
  }
  const second = {
    title: 'Boosting of Thoughts: Trial-and-Error Problem Solving with Large Language Models',
    abstract: 'This paper improves problem solving and thought search for large language models.',
    authors: ['Sijia Chen'],
  }
  const match = comparePapers(first, second)
  assert.ok(match.shared_terms.includes('problem'))
  assert.ok(match.shared_terms.some(term => term.startsWith('solv')))
  assert.equal(match.shared_authors.length, 0)
  assert.equal(match.same_author_hint, false)
  const sameGroup = comparePapers(first, { ...second, authors: ['Dian Yu', 'Someone Else'] })
  assert.deepEqual(sameGroup.shared_authors, ['Dian Yu'])
  assert.equal(sameGroup.same_author_hint, true)
  assert.match(candidateQueryFor(first), /thought/)
})

test('paper network keeps nodes unique and separates explicit, question and lexical edges', () => {
  const papers = [
    { id: 'arxiv:a', title: 'Evaluating Agents with Process Feedback', abstract: 'agent evaluation feedback process', authors: ['A'], status: 'read' },
    { id: 'arxiv:b', title: 'Agent Evaluation through Intermediate Signals', abstract: 'agent evaluation intermediate feedback', authors: ['B'], status: 'reading' },
    { id: 'arxiv:c', title: 'Graph Methods for Protein Folding', abstract: 'protein graph folding', authors: ['C'], status: 'suggested' },
    { id: 'arxiv:a', title: 'Duplicate should be ignored', abstract: '', authors: [], status: 'suggested' },
  ]
  const network = buildPaperNetwork(
    papers,
    [{ from_paper_id: 'arxiv:a', to_paper_id: 'arxiv:b', relation: 'builds_on' }],
    [{ id: 'q1', title: 'How to evaluate intermediate steps?', papers: [{ id: 'arxiv:a' }, { id: 'arxiv:b' }] }],
  )
  assert.equal(network.nodes.length, 3)
  assert.ok(network.edges.some(edge => edge.kind === 'relation' && edge.relation === 'builds_on'))
  assert.ok(network.edges.some(edge => edge.kind === 'question'))
  assert.ok(network.edges.every(edge => edge.source !== edge.target))
})

test('seed mode returns the two nearest works per seed, preserves statuses and records a run', async () => {
  const seed = { id: '2410.10934', title: 'Agent-as-a-Judge: Evaluate Agents with Agents', authors: ['Mingchen Zhuge', 'Louis Kirsch'], abstract: 'We evaluate agents with process feedback and intermediate steps.', year: 2024 }
  const candidates = [1, 2, 3].map(index => ({
    id: `2601.0000${index}`,
    title: index === 1 ? 'Agent Evaluation with Process Feedback' : index === 2 ? 'Intermediate Feedback for Agent Evaluation' : 'Unrelated Protein Folding',
    authors: index === 1 ? ['Mingchen Zhuge'] : [`Author ${index}`],
    abstract: index === 3 ? 'protein structure folding' : 'Agent evaluation using intermediate process feedback for agents.',
    year: 2026,
  }))
  globalThis.fetch = async input => {
    const url = new URL(String(input))
    const entries = url.searchParams.get('id_list')
      ? [seed]
      : candidates
    return new Response(`<feed>${entries.map(arxivEntry).join('')}</feed>`, { status: 200 })
  }
  const registered = []
  const ctx = { tools: { register(tool) { registered.push(tool); return () => {} } }, effect() {}, systemPrompt: { section() {} }, commands: { register() {} } }
  registerPaperTrail(ctx)
  const topicTool = registered.find(tool => tool.name === 'paper_topic')
  const discoverTool = registered.find(tool => tool.name === 'paper_discover')
  const topic = await topicTool.execute({ action: 'create', name: 'Seed evidence test' })
  const result = await discoverTool.execute({ topic_id: topic.id, mode: 'seed', seeds: ['https://arxiv.org/abs/2410.10934'] }, { signal: undefined })

  assert.equal(result.mode, 'seed')
  assert.equal(result.seeds.length, 1)
  assert.equal(result.groups[0].source, 'seed')
  assert.equal(result.groups[0].papers.length, 2)
  const first = result.groups[0].papers[0]
  assert.equal(first.seed_id, 'arxiv:2410.10934')
  assert.ok(first.similarity.shared_terms.includes('agent'))
  assert.deepEqual(first.similarity.shared_authors, ['Mingchen Zhuge'])
  assert.match(first.reason, /与种子/)

  const store = new PaperStore()
  const runs = store.discoveryRuns(topic.id)
  assert.equal(runs[0].mode, 'seed')
  assert.equal(runs[0].total, 2)
  assert.equal(store.library(topic.id).some(paper => paper.id === first.id), true)
  store.close()
})
