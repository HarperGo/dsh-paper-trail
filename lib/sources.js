function decode(value) {
  return value.replaceAll('&amp;', '&').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&apos;', "'").replace(/&#(x?[0-9a-f]+);/gi, (_, n) => String.fromCodePoint(n[0].toLowerCase()==='x'?parseInt(n.slice(1),16):parseInt(n,10)))
}
function tag(block, name) { const m = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'i')); return m ? decode(m[1].replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()) : '' }
// Keep requests modest and stop issuing more after arXiv rate-limits this process.
const ARXIV_MIN_INTERVAL_MS = 3000
const ARXIV_RATE_LIMIT_COOLDOWN_MS = 60_000
const ARXIV_REQUEST_TIMEOUT_MS = 20_000
let lastArxivRequestAt = 0
let arxivCooldownUntil = 0
let arxivQueue = Promise.resolve()

async function wait(ms, signal) {
  if (ms <= 0) return
  await new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(signal.reason || new Error('Request cancelled'))
    const timer = setTimeout(resolve, ms)
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      reject(signal.reason || new Error('Request cancelled'))
    }, { once: true })
  })
}

function retryAfterMs(response) {
  const value = response.headers.get('retry-after')
  if (!value) return 0
  const seconds = Number(value)
  if (Number.isFinite(seconds)) return Math.max(0, seconds * 1000)
  const date = Date.parse(value)
  return Number.isFinite(date) ? Math.max(0, date - Date.now()) : 0
}

function parseArxivEntries(xml) {
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([,b])=>{
    const url=tag(b,'id').replace(/v\d+$/,'')
    const id=url.split('/').pop()
    const authors=[...b.matchAll(/<author>\s*<name>([\s\S]*?)<\/name>\s*<\/author>/g)].map(([,a])=>decode(a.trim()))
    const published=tag(b,'published')
    return {id:`arxiv:${id}`,title:tag(b,'title'),authors,year:Number(published.slice(0,4))||null,abstract:tag(b,'summary'),url:`https://arxiv.org/abs/${id}`,pdfUrl:`https://arxiv.org/pdf/${id}`,published,source:'arxiv'}
  }).filter(p=>p.title)
}

async function fetchArxiv(params, signal) {
  const request = async () => {
    const remaining = arxivCooldownUntil - Date.now()
    if (remaining > 0) throw new Error(`arXiv is rate-limiting requests. Stop arXiv searches and try again in about ${Math.ceil(remaining / 1000)} seconds. Do not retry with another query.`)
    await wait(Math.max(0, lastArxivRequestAt + ARXIV_MIN_INTERVAL_MS - Date.now()), signal)
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(new Error('arXiv request timed out after 20 seconds')), ARXIV_REQUEST_TIMEOUT_MS)
    const requestSignal = signal ? AbortSignal.any([signal, controller.signal]) : controller.signal
    lastArxivRequestAt = Date.now()
    try {
      const response = await fetch(`https://export.arxiv.org/api/query?${params}`, { signal: requestSignal, headers: { 'user-agent': 'dsh-paper-trail/0.2 (research discovery plugin)' } })
      if (response.status === 429) {
        arxivCooldownUntil = Date.now() + Math.max(ARXIV_RATE_LIMIT_COOLDOWN_MS, retryAfterMs(response))
        throw new Error(`arXiv returned HTTP 429 and is rate-limiting requests. Stop arXiv searches for at least ${Math.ceil((arxivCooldownUntil - Date.now()) / 1000)} seconds. Do not retry with another query; use results already found or another source.`)
      }
      if (response.status === 503) {
        arxivCooldownUntil = Date.now() + 15_000
        throw new Error('arXiv returned HTTP 503. Stop arXiv searches and use results already found or another source. Try again later.')
      }
      if (!response.ok) throw new Error(`arXiv returned HTTP ${response.status}`)
      return await response.text()
    } finally {
      clearTimeout(timeout)
    }
  }
  const pending = arxivQueue.then(request, request)
  arxivQueue = pending.catch(() => {})
  return await pending
}

export async function searchArxiv(query, limit = 6, signal) {
  const params = new URLSearchParams({ search_query: `all:${query.trim()}`, start: '0', max_results: String(Math.max(1,Math.min(limit,30))), sortBy:'relevance', sortOrder:'descending' })
  return parseArxivEntries(await fetchArxiv(params, signal))
}

export async function getArxivByIds(ids, signal) {
  const cleaned = [...new Set((ids || []).map(id => String(id).replace(/^arxiv:/i, '').replace(/v\d+$/i, '').trim()).filter(Boolean))]
  if (!cleaned.length) return []
  const params = new URLSearchParams({ id_list: cleaned.join(','), start: '0', max_results: String(cleaned.length) })
  return parseArxivEntries(await fetchArxiv(params, signal))
}
export async function getDailyPapers(date, signal) {
  const url=new URL('https://huggingface.co/api/daily_papers')
  if(date) url.searchParams.set('date',date)
  const response=await fetch(url,{signal,headers:{accept:'application/json'}})
  if(!response.ok) throw new Error(`Hugging Face Papers returned HTTP ${response.status}`)
  const data=await response.json()
  return data.map(({paper,upvotes,numComments,publishedAt})=>({id:`arxiv:${paper.id}`,title:paper.title,authors:paper.authors?.map(a=>a.name)||[],year:Number(String(paper.publishedAt||publishedAt).slice(0,4))||null,abstract:paper.summary||'',url:`https://arxiv.org/abs/${paper.id}`,pdfUrl:`https://arxiv.org/pdf/${paper.id}`,published:paper.publishedAt||publishedAt||'',source:'huggingface-daily',upvotes:Number(upvotes)||0,comments:Number(numComments)||0}))
}
