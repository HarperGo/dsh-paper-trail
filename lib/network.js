import { comparePapers } from './seed.js'

// Build the research landscape shown in the workbench. Strong edges come from
// explicit paper relations or shared questions. Soft edges are a bounded
// lexical-neighbour view, clearly labelled as a clue rather than a claim.
export function buildPaperNetwork(papers, relations = [], questions = []) {
  const uniquePapers = []
  const uniqueIds = new Set()
  for (const paper of papers) {
    if (!paper?.id || uniqueIds.has(paper.id)) continue
    uniqueIds.add(paper.id)
    uniquePapers.push(paper)
  }
  const byId = new Map(uniquePapers.map(paper => [paper.id, paper]))
  const edges = []
  const seen = new Set()
  const addEdge = (source, target, kind, extra = {}) => {
    if (!source || !target || source === target || !byId.has(source) || !byId.has(target)) return
    const key = `${[source, target].sort().join('|')}::${kind}`
    if (seen.has(key)) return
    seen.add(key)
    edges.push({ source, target, kind, ...extra })
  }

  for (const relation of relations) {
    addEdge(relation.from_paper_id, relation.to_paper_id, 'relation', {
      relation: relation.relation || 'related',
    })
  }

  for (const question of questions) {
    const linked = [...new Set((question.papers || []).map(paper => paper.id))].filter(id => byId.has(id))
    for (let i = 0; i < linked.length; i++) {
      for (let j = i + 1; j < linked.length; j++) {
        addEdge(linked[i], linked[j], 'question', { question: question.title })
      }
    }
  }

  const candidates = []
  for (let i = 0; i < uniquePapers.length; i++) {
    for (let j = i + 1; j < uniquePapers.length; j++) {
      const match = comparePapers(uniquePapers[i], uniquePapers[j])
      if (match.score > 0) candidates.push({ source: uniquePapers[i].id, target: uniquePapers[j].id, match })
    }
  }
  const selected = new Set()
  for (const paper of uniquePapers) {
    const top = candidates
      .filter(candidate => candidate.source === paper.id || candidate.target === paper.id)
      .sort((a, b) => b.match.score - a.match.score)
      .slice(0, 2)
    for (const candidate of top) {
      const key = [candidate.source, candidate.target].sort().join('|')
      selected.add(key)
    }
  }
  for (const candidate of candidates) {
    if (!selected.has([candidate.source, candidate.target].sort().join('|'))) continue
    const hasStrongEdge = edges.some(edge => {
      if (edge.kind === 'similarity') return false
      if (edge.source === candidate.source && edge.target === candidate.target) return true
      return edge.source === candidate.target && edge.target === candidate.source
    })
    if (hasStrongEdge) continue
    addEdge(candidate.source, candidate.target, 'similarity', {
      score: candidate.match.score,
      shared_terms: candidate.match.shared_terms,
      shared_authors: candidate.match.shared_authors,
    })
  }

  return {
    nodes: uniquePapers.map(paper => ({
      id: paper.id,
      title: paper.title,
      status: paper.status,
      tags: paper.tags || [],
    })),
    edges,
  }
}
