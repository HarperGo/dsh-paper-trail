// Deterministic, local explanations for seed-paper recommendations.
// This is lexical evidence, not a semantic embedding or a claim about citations.

const STOPWORDS = new Set(`
a an the and or of to in on for with from by as at is are was were be been being this that these those
paper papers we our their its it can could may might not no more than using use used show shows shown
results result propose proposes proposed approach method methods study studies research new based also
via across between within over under into such which what when where who how we they them their
enable enables enabled toward towards through without among while including including
`.split(/\s+/).filter(Boolean))

function stem(word) {
  let value = word
  if (value.length > 4 && value.endsWith('ies')) value = `${value.slice(0, -3)}y`
  else if (value.length > 4 && value.endsWith('ing')) value = value.slice(0, -3)
  else if (value.length > 4 && value.endsWith('ed')) value = value.slice(0, -2)
  else if (value.length > 3 && value.endsWith('s') && !value.endsWith('ss')) value = value.slice(0, -1)
  return value
}

export function tokens(text) {
  const words = String(text || '').toLowerCase().match(/[a-z][a-z0-9-]{1,}|[\u4e00-\u9fff]{2,}/g) || []
  return words
    .filter(word => !STOPWORDS.has(word))
    .map(stem)
    .filter(word => word.length >= 3 || /[\u4e00-\u9fff]/.test(word))
}

export function tokenSet(text) {
  return new Set(tokens(text))
}

export function seedAuthorList(authors) {
  const values = Array.isArray(authors) ? authors : String(authors || '').split(';')
  return values.map(name => String(name).replace(/\s+/g, ' ').trim()).filter(Boolean)
}

function authorKey(name) {
  return String(name).toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]+/g, ' ').trim()
}

function jaccard(a, b) {
  if (!a.size && !b.size) return 0
  let intersection = 0
  for (const value of a) if (b.has(value)) intersection++
  return intersection / (a.size + b.size - intersection)
}

export function comparePapers(seed, candidate) {
  const seedTitle = tokenSet(seed.title)
  const candidateTitle = tokenSet(candidate.title)
  const seedAll = new Set([...seedTitle, ...tokenSet(seed.abstract)])
  const candidateAll = new Set([...candidateTitle, ...tokenSet(candidate.abstract)])
  const shared = [...seedAll].filter(term => candidateAll.has(term))
    .sort((a, b) => b.length - a.length || a.localeCompare(b))
  const sharedTitle = [...seedTitle].filter(term => candidateTitle.has(term))
    .sort((a, b) => b.length - a.length || a.localeCompare(b))
  const seedAuthors = new Set(seedAuthorList(seed.authors).map(authorKey).filter(Boolean))
  const sharedAuthors = seedAuthorList(candidate.authors)
    .filter(name => seedAuthors.has(authorKey(name)))
  const titleScore = jaccard(seedTitle, candidateTitle)
  const textScore = jaccard(seedAll, candidateAll)
  const authorScore = sharedAuthors.length
    ? Math.min(1, sharedAuthors.length / Math.max(1, Math.min(seedAuthors.size, seedAuthorList(candidate.authors).length)))
    : 0
  const score = Math.round((textScore * 0.6 + titleScore * 0.25 + authorScore * 0.15) * 100)
  return {
    score,
    shared_terms: shared.slice(0, 8),
    shared_title_terms: sharedTitle.slice(0, 5),
    shared_authors: sharedAuthors.slice(0, 4),
    same_author_hint: sharedAuthors.length > 0,
    basis: '标题与摘要的词面重合 + 作者重合（不依赖语义模型）',
  }
}

export function arxivIdFromReference(reference) {
  const text = String(reference || '').trim()
  const match = text.match(/(?:^|[^0-9])(\d{4}\.\d{4,5})(?:v\d+)?(?:[^0-9]|$)/)
  return match ? match[1] : ''
}

export function candidateQueryFor(seed) {
  const words = tokens(seed.title).slice(0, 6)
  return words.join(' ') || String(seed.title || '').slice(0, 120)
}
