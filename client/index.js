import { createElement as h, useEffect, useState } from 'react'
import { PAPER_TRAIL_CSS } from './styles.js'
import { layoutPaperNetwork, wrapNetworkLabel } from './network-layout.js'

export const inject = ['slots', 'layout', 'sessions', 'remote', 'remote.commands']
export const name = 'dsh-paper-trail'

const tabs = ['论文发现', '我的文献', '研究脉络']
const channels = ['课题相关', '社区热门', '探索']
const mixes = {
  focused: { label: '专注', weights: [8, 1, 1] },
  balanced: { label: '均衡', weights: [6, 3, 1] },
  explore: { label: '探索', weights: [4, 3, 3] },
}
const statusLabels = { suggested: '待选择', reading: '在读', read: '已读', seed: '种子', saved: '已收藏', skipped: '跳过' }
const statusActions = ['reading', 'read', 'seed', 'skipped']
const groupLabels = { topic: '课题相关', trending: '社区热门', explore: '意外探索', seed: '种子相近' }
const questionLabels = { open: '待解决', in_progress: '进行中', resolved: '已解决' }
const noteKindLabels = { thought: '想法', question: '问题', summary: '总结', limitation: '局限' }
const relationLabels = {
  related: '相关',
  builds_on: '基于',
  extends: '扩展',
  compares: '对比',
  applies: '应用',
  background: '背景',
}
const STORAGE_KEY = 'dsh-paper-trail.current-topic'

function readStoredTopic() {
  try {
    if (typeof localStorage === 'undefined') return null
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed.id === 'string' && typeof parsed.name === 'string' ? parsed : null
  } catch {
    return null
  }
}

function rememberTopic(topic) {
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(STORAGE_KEY, JSON.stringify({ id: topic.id, name: topic.name }))
  } catch {}
}

function forgetTopic() {
  try {
    if (typeof localStorage !== 'undefined') localStorage.removeItem(STORAGE_KEY)
  } catch {}
}

function parseInterests(interests) {
  let value = interests
  if (typeof value === 'string') {
    try { value = JSON.parse(value) } catch {}
  }
  if (typeof value === 'string') return mixes[value] ? { preset: value, weights: [...mixes[value].weights] } : null
  if (!value || typeof value !== 'object') return null
  if (value.preset === 'custom' && Array.isArray(value.weights) && value.weights.length === 3) {
    return { preset: 'custom', weights: value.weights.map(Number) }
  }
  if (mixes[value.preset]) {
    return { preset: value.preset, weights: Array.isArray(value.weights) ? value.weights.map(Number) : [...mixes[value.preset].weights] }
  }
  return null
}

function authorLine(authors) {
  const names = (Array.isArray(authors) ? authors : String(authors || '').split(';')).map(name => String(name).trim()).filter(Boolean)
  if (!names.length) return '作者信息暂无'
  return names.length > 5 ? `${names.slice(0, 5).join('、')} 等` : names.join('、')
}

function sourceLabel(source) {
  if (source === 'huggingface-daily') return 'Hugging Face Daily'
  if (source === 'arxiv') return 'arXiv'
  return source || '未知来源'
}

function formatRunTime(value) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return String(value)
  const pad = number => String(number).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

function oneLineIntro(abstract) {
  const text = String(abstract || '').replace(/\s+/g, ' ').trim()
  if (!text) return ''
  const match = text.match(/^.*?[.!?。！？](?:\s|$)/)
  const sentence = (match ? match[0] : text).trim()
  return sentence.length > 220 ? `${sentence.slice(0, 217).trimEnd()}…` : sentence
}

function buildRelationForest(papers, relations) {
  const byId = new Map((papers || []).map(paper => [paper.id, paper]))
  const children = new Map()
  const incoming = new Set()
  const active = new Set()
  for (const relation of relations || []) {
    if (!byId.has(relation.from_paper_id) || !byId.has(relation.to_paper_id)) continue
    active.add(relation.from_paper_id)
    active.add(relation.to_paper_id)
    incoming.add(relation.to_paper_id)
    if (!children.has(relation.from_paper_id)) children.set(relation.from_paper_id, [])
    children.get(relation.from_paper_id).push({ id: relation.to_paper_id, relation: relation.relation })
  }
  const covered = new Set()
  const makeNode = (id, relation, ancestors) => {
    covered.add(id)
    const title = byId.get(id)?.title || id
    if (ancestors.has(id)) return { id, title, relation, children: [], loop: true }
    const nextAncestors = new Set(ancestors)
    nextAncestors.add(id)
    return {
      id, title, relation,
      children: (children.get(id) || []).map(edge => makeNode(edge.id, edge.relation, nextAncestors)),
    }
  }
  const roots = []
  for (const id of active) {
    if (!incoming.has(id)) roots.push(makeNode(id, null, new Set()))
  }
  for (const id of active) {
    if (!covered.has(id)) roots.push(makeNode(id, null, new Set()))
  }
  return roots
}

const networkStatusColors = {
  suggested: '#94a39a',
  reading: '#d69a3d',
  read: '#6c8e25',
  seed: '#8e75c8',
  saved: '#4a8e9c',
  skipped: '#8e827b',
}

function PaperNetwork({ network, papers, onOpen }) {
  const layout = layoutPaperNetwork(network)
  if (!layout.nodes.length) return h('p', { className: 'pt-hint' }, '当前课题还没有可以画进关系网的论文。')

  const nodesById = new Map(layout.nodes.map(node => [node.id, node]))
  const paperById = new Map((papers || []).map(paper => [paper.id, paper]))
  const links = layout.links.map((link, index) => {
    const source = nodesById.get(link.source)
    const target = nodesById.get(link.target)
    if (!source || !target) return null
    return h('line', {
      key: `net-link-${index}`,
      className: `pt-net-edge pt-net-edge-${link.kind}`,
      x1: source.x,
      y1: source.y,
      x2: target.x,
      y2: target.y,
    })
  })
  const presentStatuses = [...new Set(layout.nodes.map(node => node.status).filter(Boolean))]
  const edgeKinds = new Set(layout.links.map(link => link.kind))

  return h('div', { className: 'pt-network-view' },
    h('svg', {
      className: 'pt-network-svg',
      viewBox: `0 0 ${layout.width} ${layout.height}`,
      role: 'img',
      'aria-label': '论文关系网络：圆点代表论文，线代表人工关系、共同研究问题或文本相近线索。点击节点可以打开论文阅读页。',
    },
    h('defs', null,
      h('pattern', { id: 'ptNetDots', width: 22, height: 22, patternUnits: 'userSpaceOnUse' },
        h('circle', { cx: 1, cy: 1, r: 1, fill: 'rgba(31, 49, 27, 0.13)' }))),
    h('rect', { width: layout.width, height: layout.height, fill: 'url(#ptNetDots)' }),
    h('g', { className: 'pt-net-links' }, ...links),
    h('g', { className: 'pt-net-nodes' },
      ...layout.nodes.map(node => {
        const paper = paperById.get(node.id) || { id: node.id, title: node.title }
        const lines = wrapNetworkLabel(node.title)
        const color = networkStatusColors[node.status] || '#94a39a'
        return h('g', {
          key: `net-node-${node.id}`,
          className: 'pt-net-node',
          transform: `translate(${node.x} ${node.y})`,
          role: 'button',
          tabIndex: 0,
          'aria-label': `${node.title}（${statusLabels[node.status] || node.status || '论文'}）`,
          onClick: () => onOpen(paper),
          onKeyDown: e => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              onOpen(paper)
            }
          },
        },
        h('title', null, `${node.title} · ${statusLabels[node.status] || node.status || '论文'} · ${node.degree} 条连接`),
        h('circle', {
          className: 'pt-net-halo',
          r: node.radius + 5,
          fill: color,
        }),
        h('circle', {
          className: 'pt-net-dot',
          r: node.radius,
          fill: color,
        }),
        h('text', { className: 'pt-net-label', textAnchor: 'middle', y: node.radius + 15 },
          ...lines.map((line, index) => h('tspan', { key: index, x: 0, dy: index ? 11 : 0 }, line))))
      })),
    ),
    h('div', { className: 'pt-net-legend' },
      h('span', { className: 'pt-net-legend-caption' }, '节点颜色 = 阅读状态'),
      ...presentStatuses.map(status => h('span', { key: status, className: 'pt-net-legend-item' },
        h('i', { style: { background: networkStatusColors[status] || '#94a39a' } }),
        statusLabels[status] || status)),
      h('span', { className: 'pt-net-legend-caption pt-net-legend-lines' }, '线条'),
      edgeKinds.has('relation') ? h('span', { className: 'pt-net-legend-item' }, h('i', { className: 'pt-net-legend-line is-relation' }), '你确认的关系') : null,
      edgeKinds.has('question') ? h('span', { className: 'pt-net-legend-item' }, h('i', { className: 'pt-net-legend-line is-question' }), '共同研究问题') : null,
      edgeKinds.has('similarity') ? h('span', { className: 'pt-net-legend-item' }, h('i', { className: 'pt-net-legend-line is-similarity' }), '文本相近线索') : null,
    ),
    h('p', { className: 'pt-hint pt-net-footnote' },
      '连线有两种：你确认的论文关系和共同研究问题；浅色虚线是按标题 / 摘要词面找出的相近线索，只用于探索，不是学术结论。点击节点可进入阅读页。'))
}

function PaperTrailPanel({ callUi }) {
  const savedTopic = readStoredTopic()
  const [tab, setTab] = useState(0)
  const [topic, setTopic] = useState(savedTopic?.name ?? '')
  const [topicId, setTopicId] = useState(savedTopic?.id ?? '')
  const [description, setDescription] = useState('')
  const [mix, setMix] = useState('balanced')
  const [weights, setWeights] = useState([6, 3, 1])
  const [memory, setMemory] = useState('')
  const [question, setQuestion] = useState('')
  const [topics, setTopics] = useState([])
  const [topicListOpen, setTopicListOpen] = useState(false)
  const [discoverResult, setDiscoverResult] = useState(null)
  const [libraryData, setLibraryData] = useState(null)
  const [recallData, setRecallData] = useState(null)
  const [mapData, setMapData] = useState(null)
  const [historyData, setHistoryData] = useState(null)
  const [reader, setReader] = useState(null)
  const [readerNote, setReaderNote] = useState('')
  const [readerCandidates, setReaderCandidates] = useState([])
  const [relationTarget, setRelationTarget] = useState('')
  const [relationType, setRelationType] = useState('related')
  const [readerReturnTab, setReaderReturnTab] = useState(0)
  const [exportText, setExportText] = useState('')
  const [busy, setBusy] = useState(false)
  const [busyLabel, setBusyLabel] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const ratioWeights = mix === 'custom' ? weights : mixes[mix].weights

  useEffect(() => {
    if (!topicId) return undefined
    let cancelled = false
    ;(async () => {
      try {
        const response = await callUi({ op: 'history.latest', topic_id: topicId })
        if (cancelled) return
        if (response?.run?.result) {
          setDiscoverResult(response.run.result)
          scrollToResults()
        }
      } catch {}
    })()
    return () => { cancelled = true }
  }, [topicId])

  useEffect(() => {
    if (!topicId) {
      setHistoryData(null)
      return undefined
    }
    let cancelled = false
    setHistoryData(null)
    ;(async () => {
      try {
        const response = await callUi({ op: 'history.list', topic_id: topicId })
        if (!cancelled) setHistoryData(response.runs || [])
      } catch (err) {
        if (!cancelled) {
          setHistoryData([])
          setError(err?.message || String(err))
        }
      }
    })()
    return () => { cancelled = true }
  }, [topicId])

  useEffect(() => {
    if (tab !== 1 || !topicId) return undefined
    let cancelled = false
    ;(async () => {
      try {
        const data = await callUi({ op: 'library', topic_id: topicId })
        if (!cancelled) setLibraryData(data)
      } catch (err) {
        if (!cancelled) setError(err?.message || String(err))
      }
    })()
    return () => { cancelled = true }
  }, [tab, topicId])

  async function withBusy(label, task) {
    if (busy) return
    setBusy(true)
    setBusyLabel(label)
    setError('')
    setNotice('')
    try {
      await task()
    } catch (err) {
      setError(err?.message || String(err))
    } finally {
      setBusy(false)
      setBusyLabel('')
    }
  }

  function resetResults() {
    setDiscoverResult(null)
    setLibraryData(null)
    setRecallData(null)
    setMapData(null)
    setHistoryData(null)
    setExportText('')
  }

  function chooseTopicRow(row, restorePreference = true) {
    const sameTopic = row.id === topicId
    setTopic(row.name)
    setTopicId(row.id)
    setTopicListOpen(false)
    if (!sameTopic) resetResults()
    rememberTopic({ id: row.id, name: row.name })
    if (restorePreference) {
      const preference = parseInterests(row.interests)
      if (preference) {
        setMix(preference.preset)
        setWeights([...preference.weights])
      }
    }
  }

  function chooseTopic(row) {
    chooseTopicRow(row)
    setError('')
    setNotice(`已选择当前课题「${row.name}」。`)
  }

  function editTopicName(value) {
    setTopic(value)
    setTopicId('')
    forgetTopic()
    resetResults()
  }

  function scrollToResults() {
    if (typeof document === 'undefined' || typeof requestAnimationFrame === 'undefined') return
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const target = document.querySelector('.pt-results')
      if (target) target.scrollIntoView({ block: 'start' })
    }))
  }

  function scrollPageTop() {
    if (typeof document === 'undefined' || typeof requestAnimationFrame === 'undefined') return
    requestAnimationFrame(() => {
      const scroller = document.querySelector('.pt-scroll')
      if (scroller) scroller.scrollTop = 0
    })
  }

  function toggleTopicList() {
    if (busy) return
    if (topicListOpen) {
      setTopicListOpen(false)
      return
    }
    void withBusy('正在读取课题…', async () => {
      const result = await callUi({ op: 'topics.list' })
      setTopics(result.topics || [])
      setTopicListOpen(true)
    })
  }

  function createTopicFromUi() {
    const name = topic.trim()
    if (!name) {
      setError('请先填写课题名称，再点击「创建课题」。')
      return
    }
    void withBusy('正在创建课题…', async () => {
      const created = await callUi({ op: 'topic.create', name, description: description.trim() })
      setTopics(prev => [...prev.filter(row => row.id !== created.id), created])
      chooseTopicRow(created, false)
      setNotice(`已创建课题「${created.name}」，现在它是当前课题。`)
    })
  }

  async function findTopicForAction() {
    if (topicId) return { id: topicId, name: topic }
    const name = topic.trim()
    if (!name) throw new Error('请先在页面顶部选择或填写当前课题。')
    const listed = await callUi({ op: 'topics.list' })
    const found = (listed.topics || []).find(row => row.name === name)
    if (!found) throw new Error(`没有名为「${name}」的课题。请点「切换课题」选择，或点「创建课题」。`)
    setTopics(listed.topics || [])
    setTopic(found.name)
    setTopicId(found.id)
    rememberTopic({ id: found.id, name: found.name })
    return { id: found.id, name: found.name }
  }

  function discover(mode) {
    void withBusy('正在获取论文推荐…', async () => {
      const current = await findTopicForAction()
      const result = await callUi({
        op: 'discover',
        topic_id: current.id,
        mode,
        limit: 10,
        mix,
        ...(mix === 'custom' ? { weights } : {}),
        ...(description.trim() ? { query: description.trim() } : {}),
      })
      setDiscoverResult(result)
      setTab(0)
      const total = result.groups.reduce((count, group) => count + (group.papers?.length || 0), 0)
      try {
        const history = await callUi({ op: 'history.list', topic_id: current.id })
        setHistoryData(history.runs || [])
      } catch {}
      setNotice(`已刷新：本次返回 ${total} 篇论文。`)
      scrollToResults()
    })
  }

  function findSeedRecommendations() {
    const refs = description.split(/\r?\n/).map(value => value.trim()).filter(Boolean)
    if (!refs.length) {
      setError('请先在上方填入 1–3 篇种子论文（arXiv 链接、ID 或完整标题），再点「种子相近 2 篇」。')
      return
    }
    if (refs.length > 3) {
      setError('一次最多选 3 篇种子论文，请删掉多余的几行。')
      return
    }
    void withBusy('正在从种子论文寻找相近工作…', async () => {
      const current = await findTopicForAction()
      const result = await callUi({ op: 'seed.discover', topic_id: current.id, seeds: refs })
      setDiscoverResult(result)
      setTab(0)
      try {
        const history = await callUi({ op: 'history.list', topic_id: current.id })
        setHistoryData(history.runs || [])
      } catch {}
      const total = result.groups.reduce((count, group) => count + (group.papers?.length || 0), 0)
      setNotice(`已从种子论文找到 ${total} 篇相近工作。`)
      scrollToResults()
    })
  }

  function patchPaperStatus(paperId, status) {
    setDiscoverResult(prev => prev
      ? { ...prev, groups: prev.groups.map(group => ({ ...group, papers: (group.papers || []).map(row => row.id === paperId ? { ...row, status, already_in_library: true } : row) })) }
      : prev)
    setLibraryData(prev => prev ? { ...prev, papers: prev.papers.map(row => row.id === paperId ? { ...row, status } : row) } : prev)
  }

  function changePaperStatus(paperRow, status) {
    void withBusy(`正在标记为${statusLabels[status] || status}…`, async () => {
      const current = await findTopicForAction()
      await callUi({ op: 'feedback', topic_id: current.id, paper_id: paperRow.id, status, reason: paperRow.reason || '' })
      patchPaperStatus(paperRow.id, status)
      setNotice(`已将「${paperRow.title}」标记为${statusLabels[status] || status}。`)
    })
  }

  function openReader(paperRow) {
    if (!paperRow || busy) return
    void withBusy('正在打开论文…', async () => {
      const current = await findTopicForAction()
      const detail = await callUi({ op: 'paper.detail', topic_id: current.id, paper_id: paperRow.id })
      if (!detail) throw new Error('未找到这篇论文。')
      const library = await callUi({ op: 'library', topic_id: current.id })
      setReader(detail)
      setReaderNote('')
      setReaderCandidates(library.papers.filter(row => row.id !== detail.id))
      setRelationTarget('')
      setRelationType('related')
      setReaderReturnTab(tab)
      scrollPageTop()
    })
  }

  function closeReader() {
    setReader(null)
    setTab(readerReturnTab)
    scrollPageTop()
  }

  function saveReaderNote() {
    if (!reader) return
    const body = readerNote.trim()
    if (!body) {
      setError('请先写下一句话收获记录。')
      return
    }
    void withBusy('正在保存收获记录…', async () => {
      const current = await findTopicForAction()
      await callUi({ op: 'note', topic_id: current.id, paper_id: reader.id, body })
      setReaderNote('')
      const detail = await callUi({ op: 'paper.detail', topic_id: current.id, paper_id: reader.id })
      setReader(detail)
      const library = await callUi({ op: 'library', topic_id: current.id })
      setLibraryData(library)
      patchPaperStatus(reader.id, 'read')
      setNotice('已保存到「我的文献」，并标记为已读。')
    })
  }

  function changeReaderStatus(status) {
    if (!reader) return
    void withBusy(`正在标记为${statusLabels[status] || status}…`, async () => {
      const current = await findTopicForAction()
      await callUi({ op: 'feedback', topic_id: current.id, paper_id: reader.id, status, reason: reader.reason || '' })
      const detail = await callUi({ op: 'paper.detail', topic_id: current.id, paper_id: reader.id })
      setReader(detail)
      const library = await callUi({ op: 'library', topic_id: current.id })
      setLibraryData(library)
      patchPaperStatus(reader.id, status)
      setNotice(`已将「${reader.title}」标记为${statusLabels[status] || status}。`)
    })
  }

  function addReaderRelation() {
    if (!reader) return
    if (!relationTarget) {
      setError('请选择要关联的已有文献。')
      return
    }
    void withBusy('正在建立文献关联…', async () => {
      const current = await findTopicForAction()
      await callUi({
        op: 'relation.create',
        topic_id: current.id,
        from_paper_id: relationTarget,
        to_paper_id: reader.id,
        relation: relationType,
      })
      const detail = await callUi({ op: 'paper.detail', topic_id: current.id, paper_id: reader.id })
      setReader(detail)
      setRelationTarget('')
      setRelationType('related')
      if (mapData) {
        const data = await callUi({ op: 'map', topic_id: current.id })
        setMapData(data)
      }
      setNotice('已加入文献关联。')
    })
  }

  function removeReaderRelation(relation) {
    if (!reader) return
    void withBusy('正在移除文献关联…', async () => {
      const current = await findTopicForAction()
      await callUi({
        op: 'relation.delete',
        topic_id: current.id,
        from_paper_id: relation.from_paper_id,
        to_paper_id: relation.to_paper_id,
      })
      const detail = await callUi({ op: 'paper.detail', topic_id: current.id, paper_id: reader.id })
      setReader(detail)
      if (mapData) {
        const data = await callUi({ op: 'map', topic_id: current.id })
        setMapData(data)
      }
      setNotice('已移除文献关联。')
    })
  }

  function loadLibraryFromUi() {
    void withBusy('正在读取文献库…', async () => {
      const current = await findTopicForAction()
      const data = await callUi({ op: 'library', topic_id: current.id })
      setLibraryData(data)
      setNotice(`当前课题「${current.name}」有 ${data.papers.length} 篇文献。`)
    })
  }

  function loadRecall() {
    const query = memory.trim()
    if (!query) {
      setError('请输入一句模糊描述或关键词。')
      return
    }
    void withBusy('正在检索个人文献…', async () => {
      const data = await callUi({ op: 'recall', query, limit: 5 })
      setRecallData(data)
      setNotice(data.matches.length ? `找到 ${data.matches.length} 篇候选。` : '没有找到匹配的文献，可以换一种说法再试。')
    })
  }

  function loadMap() {
    void withBusy('正在刷新研究脉络…', async () => {
      const current = await findTopicForAction()
      const data = await callUi({ op: 'map', topic_id: current.id })
      setMapData(data)
      setNotice(`已刷新研究脉络：${data.questions.length} 个问题，${data.papers.length} 篇文献。`)
    })
  }

  function addQuestionFromUi() {
    const title = question.trim()
    if (!title) {
      setError('请先写下要加入的问题。')
      return
    }
    void withBusy('正在加入研究问题…', async () => {
      const current = await findTopicForAction()
      await callUi({ op: 'question.create', topic_id: current.id, title })
      setQuestion('')
      const data = await callUi({ op: 'map', topic_id: current.id })
      setMapData(data)
      setNotice(`已加入研究问题「${title}」。`)
    })
  }

  function exportFromUi() {
    void withBusy('正在生成 Markdown…', async () => {
      const current = await findTopicForAction()
      const data = await callUi({ op: 'library', topic_id: current.id, export_markdown: true })
      setExportText(data.markdown || '')
      setNotice('Markdown 已生成，可在下方查看和下载。')
    })
  }

  function downloadExport() {
    if (!exportText) return
    try {
      const blob = new Blob([exportText], { type: 'text/markdown;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${(topic.trim() || 'papertrail').replace(/[\\/:*?"<>|]/g, '_')}.md`
      document.body.append(link)
      link.click()
      link.remove()
      setTimeout(() => URL.revokeObjectURL(url), 2000)
    } catch (err) {
      setError(err?.message || String(err))
    }
  }

  function openHistoryRun(id) {
    void withBusy('正在读取推荐详情…', async () => {
      const response = await callUi({ op: 'history.get', id })
      if (!response.run) throw new Error('未找到这条推荐记录。')
      setDiscoverResult(response.run.result)
      setTab(0)
      setNotice(`正在查看 ${formatRunTime(response.run.created_at)} 的推荐记录。`)
      scrollToResults()
    })
  }

  const button = (label, onClick, primary = false, small = false, extraClass = '') => h('button', {
    type: 'button',
    disabled: busy,
    className: `pt-btn${primary ? ' pt-btn-primary' : ''}${small ? ' pt-btn-sm' : ''}${extraClass ? ` ${extraClass}` : ''}`,
    onClick,
  }, label)

  const field = (label, value, onChange, placeholder, multiline = false) => h('label', { className: 'pt-field' },
    h('span', { className: 'pt-field-label' }, label),
    multiline
      ? h('textarea', { className: 'pt-textarea', value, onChange: e => onChange(e.target.value), placeholder, rows: 3 })
      : h('input', { className: 'pt-input', value, onChange: e => onChange(e.target.value), placeholder }))

  const paperCard = paperRow => h('article', {
    className: 'pt-paper' + (paperRow.similarity ? ' pt-seed-paper' : ''),
    key: paperRow.seed_id ? `${paperRow.seed_id}::${paperRow.id}` : paperRow.id,
  },
    h('div', { className: 'pt-paper-top' },
      h('button', { type: 'button', className: 'pt-paper-title pt-title-button', onClick: () => openReader(paperRow) }, paperRow.title),
      h('span', { className: 'pt-paper-meta' }, [paperRow.year, sourceLabel(paperRow.source)].filter(Boolean).join(' · '))),
    h('p', { className: 'pt-paper-authors' }, authorLine(paperRow.authors)),
    h('p', { className: 'pt-paper-reason' },
      h('span', { className: 'pt-paper-label' }, '推荐原因'), paperRow.reason || '相关推荐'),
    paperRow.similarity ? h('div', { className: 'pt-seed-evidence' },
      h('div', { className: 'pt-seed-evidence-head' },
        h('span', { className: 'pt-paper-label' }, '相似点'),
        h('span', { className: 'pt-chip' }, `词面线索 ${paperRow.similarity.shared_terms.length} 个`),
        paperRow.similarity.shared_authors.length ? h('span', { className: 'pt-chip' }, '共享作者') : null),
      paperRow.similarity.shared_terms.length
        ? h('p', { className: 'pt-seed-terms' }, paperRow.similarity.shared_terms.slice(0, 6).join(' · '))
        : h('p', { className: 'pt-hint' }, '标题与摘要没有明显共同关键词，本次主要按 arXiv 检索相关性排序。'),
      paperRow.similarity.shared_authors.length
        ? h('p', { className: 'pt-seed-authors' }, `共享作者：${paperRow.similarity.shared_authors.join('、')}。可能是同一课题组，或一组工作的不同分支。`)
        : null,
      h('p', { className: 'pt-hint' }, `依据：${paperRow.similarity.basis}。`)) : null,
    h('p', { className: 'pt-paper-diff' },
      h('span', { className: 'pt-paper-label' }, '个人记录'),
      paperRow.already_in_library
        ? `已在当前课题：${statusLabels[paperRow.status] || paperRow.status}${paperRow.note_count ? ` · ${paperRow.note_count} 条笔记` : ''}`
        : '尚未加入个人文献库，这是新发现'),
    h('div', { className: 'pt-paper-actions' },
      h('span', { className: 'pt-paper-action-label' }, '标记为'),
      ...statusActions.map(status => h('button', {
        key: status,
        type: 'button',
        disabled: busy,
        className: `pt-btn pt-btn-sm${paperRow.status === status ? ' is-current' : ''}`,
        onClick: () => changePaperStatus(paperRow, status),
      }, statusLabels[status])),
      button('阅读与笔记', () => openReader(paperRow), false, true),
      h('a', { className: 'pt-paper-open', href: paperRow.url || undefined, target: '_blank', rel: 'noreferrer' }, '打开原文')))

  const seedView = discoverResult && discoverResult.mode === 'seed'
    ? h('section', { className: 'pt-card pt-results pt-seed-results' },
      h('div', { className: 'pt-section-head' },
        h('h2', { className: 'pt-section-title' }, '种子论文推荐'),
        h('p', { className: 'pt-section-desc' },
          `${(discoverResult.seeds || []).length} 篇种子 · 每篇最相近 2 篇 · 按标题/摘要词面重合 + 作者重合排序`)),
      ...(discoverResult.warnings || []).map((warning, index) => h('div', {
        className: 'pt-notice',
        key: `seed-warning-${index}`,
      }, warning)),
      (discoverResult.seed_relations || []).length
        ? h('section', { className: 'pt-seed-relations' },
          h('h3', { className: 'pt-result-group-title' }, '种子论文之间可能的联系'),
          h('p', { className: 'pt-hint' }, '共享作者和共同词只是可核对的线索；是否属于同一课题组或分支，还需要看原文。'),
          ...discoverResult.seed_relations.map((rel, index) => h('div', {
            className: 'pt-seed-relation',
            key: `seed-relation-${index}`,
          },
          h('p', { className: 'pt-seed-relation-title' }, `${rel.a_title} ↔ ${rel.b_title}`),
          rel.shared_terms?.length ? h('p', { className: 'pt-seed-relation-line' }, `共同关键词：${rel.shared_terms.slice(0, 6).join(' · ')}`) : null,
          rel.shared_authors?.length ? h('p', { className: 'pt-seed-relation-line' }, `共享作者：${rel.shared_authors.join('、')}。可能是同一课题组的不同分支。`) : null,
          h('p', { className: 'pt-hint' }, rel.basis))))
        : null,
      ...(discoverResult.seeds || []).map(seed => {
        const rows = (discoverResult.groups || []).flatMap(group => group.papers || []).filter(paper => paper.seed_id === seed.id)
        return h('section', { className: 'pt-result-group', key: `seed-group-${seed.id}` },
          h('div', { className: 'pt-result-group-head' },
            h('h3', { className: 'pt-result-group-title' }, `种子 · ${seed.title}`),
            h('span', { className: 'pt-count' }, `${rows.length} 篇最相近`)),
          h('p', { className: 'pt-hint' }, `${seed.year || '—'} · ${authorLine(seed.authors)}`),
          ...rows.map(paperCard))
      }),
      h('p', { className: 'pt-hint' }, '「最相近」是当前候选里的排序，不是引用关系或学术结论。'))
    : null

  const genericDiscoveryView = discoverResult
    ? h('section', { className: 'pt-card pt-results' },
      h('div', { className: 'pt-section-head' },
        h('h2', { className: 'pt-section-title' }, '发现结果'),
        h('p', { className: 'pt-section-desc' },
          `${discoverResult.topic} · ${discoverResult.groups.reduce((count, group) => count + (group.papers?.length || 0), 0)} 篇论文`)),
      ...discoverResult.groups.map(group => h('section', { className: 'pt-result-group', key: group.source },
        h('div', { className: 'pt-result-group-head' },
          h('h3', { className: 'pt-result-group-title' }, groupLabels[group.source] || group.source),
          h('span', { className: 'pt-count' }, `${group.count} 篇`)),
        group.error ? h('div', { className: 'pt-notice is-error' }, group.error) : null,
        !group.error && !(group.papers || []).length ? h('p', { className: 'pt-hint' }, '这个来源本次没有返回论文。') : null,
        ...(group.papers || []).map(paperCard))),
      h('p', { className: 'pt-hint' }, '「推荐原因」来自当前来源与课题设定；阅读状态会直接写回当前课题。'))
    : null
  const discoveryView = discoverResult
    ? (discoverResult.mode === 'seed' ? seedView : genericDiscoveryView)
    : h('div', { className: 'pt-empty' }, '点击上方任一发现按钮后，论文推荐会直接显示在这里。')

  const libraryView = libraryData
    ? h('section', { className: 'pt-card' },
      h('div', { className: 'pt-section-head' },
        h('h2', { className: 'pt-section-title' }, '当前课题文献'),
        h('p', { className: 'pt-section-desc' }, `共 ${libraryData.papers.length} 篇。点击论文标题或「阅读与笔记」进入阅读页。`)),
      libraryData.papers.length
        ? h('div', { className: 'pt-library-list' },
          ...libraryData.papers.map(row => h('article', { className: 'pt-library-row', key: row.id },
            h('div', { className: 'pt-library-main' },
              h('button', { type: 'button', className: 'pt-library-title pt-title-button', onClick: () => openReader(row) }, row.title),
              h('p', { className: 'pt-library-meta' }, [authorLine(row.authors), row.year || '—'].join(' · ')),
              h('div', { className: 'pt-library-tags' },
                ...(row.tags || []).map(tag => h('span', { className: 'pt-tag', key: tag }, tag)),
                h('span', { className: 'pt-library-notes' }, `${row.note_count || 0} 条笔记`))),
            h('div', { className: 'pt-library-side' },
              h('span', { className: 'pt-chip' }, statusLabels[row.status] || row.status),
              button('阅读与笔记', () => openReader(row), false, true)))))
        : h('p', { className: 'pt-hint' }, '当前课题还没有文献。'))
    : null

  let recallView = null
  if (recallData) {
    const rows = recallData.matches.map(match => h('article', { className: 'pt-library-row', key: match.id },
      h('div', { className: 'pt-library-main' },
        h('a', { className: 'pt-library-title', href: match.url || undefined, target: '_blank', rel: 'noreferrer' }, match.title),
        h('p', { className: 'pt-library-meta' }, [authorLine(match.authors), match.year || '—', sourceLabel(match.source)].join(' · ')),
        match.note ? h('p', { className: 'pt-recall-note' }, h('span', { className: 'pt-paper-label' }, '笔记'), match.note) : null,
        match.quote ? h('blockquote', { className: 'pt-recall-quote' }, match.quote) : null)))
    recallView = h('section', { className: 'pt-card' },
      h('div', { className: 'pt-section-head' },
        h('h2', { className: 'pt-section-title' }, '找回结果'),
        h('p', { className: 'pt-section-desc' }, '按关键词与三字词片段匹配，未使用向量语义检索。')),
      recallData.matches.length
        ? h('div', { className: 'pt-library-list' }, ...rows)
        : h('p', { className: 'pt-hint' }, '没有找到匹配的文献。'))
  }

  const relationForest = mapData ? buildRelationForest(mapData.papers, mapData.relations) : []
  const renderRelationNode = (node, path) => {
    const target = mapData?.papers?.find(row => row.id === node.id) || { id: node.id, title: node.title }
    return h('li', { className: 'pt-tree-node', key: path },
      h('div', { className: 'pt-tree-row' },
        node.relation ? h('span', { className: 'pt-relation-tag' }, relationLabels[node.relation] || node.relation) : null,
        h('button', { type: 'button', className: 'pt-tree-title pt-title-button', onClick: () => openReader(target) }, node.title),
        node.loop ? h('span', { className: 'pt-hint' }, '（循环关联）') : null),
      node.children.length
        ? h('ul', { className: 'pt-tree-children' },
          ...node.children.map((child, index) => renderRelationNode(child, `${path}/${index}`)))
        : null)
  }
  const mapView = mapData
    ? h('section', { className: 'pt-card' },
      h('div', { className: 'pt-section-head' },
        h('h2', { className: 'pt-section-title' }, '研究脉络'),
        h('p', { className: 'pt-section-desc' }, `${mapData.topic.name} · ${mapData.questions.length} 个研究问题`)),
      h('div', { className: 'pt-network-block' },
        h('div', { className: 'pt-section-head' },
          h('h3', { className: 'pt-result-group-title' }, '论文关系网'),
          h('p', { className: 'pt-section-desc' }, '把已确认的论文关系、共同研究问题和文本相近线索放在一张图里。')),
        h(PaperNetwork, { network: mapData.network, papers: mapData.papers, onOpen: openReader }),
        h('details', { className: 'pt-tree-details' },
          h('summary', null, `文字版关系树${mapData.relations?.length ? ` · ${mapData.relations.length} 条已确认关系` : ''}`),
          h('div', { className: 'pt-relation-tree-block' },
            relationForest.length
              ? h('ul', { className: 'pt-tree-root' },
                ...relationForest.map((node, index) => renderRelationNode(node, String(index))))
              : h('p', { className: 'pt-hint' }, '还没有论文关联。打开论文阅读页，可以把这篇论文和已有文献关联起来。')))),
      h('hr', { className: 'pt-divider' }),
      mapData.questions.length
        ? h('div', { className: 'pt-question-list' },
          ...mapData.questions.map(row => h('article', { className: 'pt-question', key: row.id },
            h('div', { className: 'pt-question-head' },
              h('h3', { className: 'pt-question-title' }, row.title),
              h('span', { className: 'pt-chip' }, questionLabels[row.status] || row.status)),
            row.detail ? h('p', { className: 'pt-question-detail' }, row.detail) : null,
            row.papers.length
              ? h('div', { className: 'pt-question-links' },
                ...row.papers.map(linked => h('a', { key: linked.id, href: linked.url || undefined, target: '_blank', rel: 'noreferrer' }, `${linked.title} · ${linked.relation || 'evidence'}`)))
              : h('p', { className: 'pt-hint' }, '还没有关联论文。'))))
        : h('p', { className: 'pt-hint' }, '还没有研究问题。可在下方添加。'),
      mapData.papers.length
        ? h('div', { className: 'pt-map-papers' },
          h('div', { className: 'pt-section-head pt-map-papers-head' },
            h('h3', { className: 'pt-result-group-title' }, '文献与笔记')),
          ...mapData.papers.map(row => h('article', { className: 'pt-map-paper', key: row.id },
            h('div', { className: 'pt-map-paper-head' },
              h('a', { className: 'pt-library-title', href: row.url || undefined, target: '_blank', rel: 'noreferrer' }, row.title),
              h('span', { className: 'pt-chip' }, statusLabels[row.status] || row.status)),
            h('p', { className: 'pt-library-meta' }, [authorLine(row.authors), row.year || '—'].join(' · ')),
            h('div', { className: 'pt-library-tags' }, ...(row.tags || []).map(tag => h('span', { className: 'pt-tag', key: tag }, tag))),
            row.notes.length
              ? h('ul', { className: 'pt-note-list' },
                ...row.notes.map(noteRow => h('li', { key: noteRow.id },
                  h('span', { className: 'pt-note-kind' }, noteKindLabels[noteRow.kind] || noteRow.kind), noteRow.body)))
              : null)))
        : h('p', { className: 'pt-hint' }, '当前课题还没有文献笔记。'))
    : null

  const historyRows = historyData && historyData.length
    ? h('div', { className: 'pt-history-list' },
      ...historyData.map(run => h('article', { className: 'pt-history-row', key: run.id },
        h('div', { className: 'pt-history-main' },
          h('div', { className: 'pt-history-start' },
            h('span', { className: 'pt-history-time' }, formatRunTime(run.created_at)),
            run.reconstructed ? h('span', { className: 'pt-chip' }, '从本地历史恢复') : null),
          h('p', { className: 'pt-history-summary' },
            `${run.total} 篇 · ${run.groups.map(group => `${groupLabels[group.source] || group.source} ${group.count}`).join(' / ')}`),
          run.query ? h('p', { className: 'pt-hint' }, `${run.mode === 'seed' ? '种子论文' : '研究描述'}：${run.query}`) : null),
        button('查看全部', () => openHistoryRun(run.id), false, true))))
    : null
  const historyView = h('section', { className: 'pt-card' },
    h('div', { className: 'pt-section-head' },
      h('h2', { className: 'pt-section-title' }, '推荐历史'),
      h('p', { className: 'pt-section-desc' },
        topic.trim() ? `当前课题「${topic.trim()}」的每次推荐。点「查看全部」可查看那一次的完整结果。` : '请先选择当前课题。')),
    !topicId ? h('p', { className: 'pt-hint' }, '先在顶部选择或创建课题。')
      : historyData === null ? h('p', { className: 'pt-hint' }, '正在读取推荐历史…')
        : historyData.length === 0 ? h('p', { className: 'pt-hint' }, '当前课题还没有推荐历史。')
          : historyRows
  )

  let readerView = null
  if (reader) {
    const intro = oneLineIntro(reader.abstract) || reader.reason || '暂无摘要。'
    const noteRows = reader.notes.map(row => h('article', { className: 'pt-reader-note', key: row.id },
      h('div', { className: 'pt-reader-note-head' },
        h('span', { className: 'pt-note-kind' }, noteKindLabels[row.kind] || row.kind),
        h('span', { className: 'pt-hint' }, formatRunTime(row.created_at))),
      h('p', { className: 'pt-reader-note-body' }, row.body),
      row.quote ? h('blockquote', { className: 'pt-recall-quote' }, row.quote) : null,
      row.page ? h('p', { className: 'pt-hint' }, `p. ${row.page}`) : null))
    const relationRows = reader.relations.map(rel => h('div', {
      className: 'pt-reader-relation',
      key: `${rel.from_paper_id}->${rel.to_paper_id}`,
    },
    h('div', { className: 'pt-reader-relation-text' },
      h('span', { className: 'pt-relation-tag' }, relationLabels[rel.relation] || rel.relation),
      h('span', null, `${rel.from_title} → ${rel.to_title}`)),
    button('移除', () => removeReaderRelation(rel), false, true)))
    const candidateOptions = readerCandidates.map(row => h('option', { key: row.id, value: row.id },
      `${row.title}${row.year ? ` · ${row.year}` : ''}`))
    readerView = h('div', { className: 'pt-column' },
      h('div', { className: 'pt-reader-topbar' },
        button('← 返回', closeReader, false, true),
        h('span', { className: 'pt-hint' }, topic.trim() ? `当前课题：${topic.trim()}` : '')),
      h('article', { className: 'pt-card pt-reader-card' },
        h('div', { className: 'pt-reader-kicker' }, '论文阅读'),
        h('h1', { className: 'pt-reader-title' }, reader.title),
        h('p', { className: 'pt-reader-meta' }, [authorLine(reader.authors), reader.year || '—', sourceLabel(reader.source)].join(' · ')),
        h('div', { className: 'pt-reader-tools' },
          h('span', { className: 'pt-chip' }, statusLabels[reader.status] || reader.status),
          h('a', { className: 'pt-paper-open', href: reader.url || undefined, target: '_blank', rel: 'noreferrer' }, '打开原文')),
        reader.reason ? h('p', { className: 'pt-hint' }, `推荐原因：${reader.reason}`) : null,
        h('div', { className: 'pt-reader-section' },
          h('h2', { className: 'pt-section-title' }, '一句话简介'),
          h('p', { className: 'pt-reader-intro' }, intro),
          reader.abstract ? h('details', { className: 'pt-reader-abstract' },
            h('summary', null, '查看完整摘要'),
            h('p', null, reader.abstract)) : null),
        h('div', { className: 'pt-reader-section' },
          h('h2', { className: 'pt-section-title' }, '阅读状态'),
          h('div', { className: 'pt-actions' },
            ...statusActions.map(status => button(statusLabels[status], () => changeReaderStatus(status), reader.status === status, true)))),
        h('div', { className: 'pt-reader-section' },
          h('h2', { className: 'pt-section-title' }, '我的收获记录'),
          h('textarea', {
            className: 'pt-textarea',
            value: readerNote,
            onChange: e => setReaderNote(e.target.value),
            rows: 4,
            placeholder: '写下你最想保留的一句话、一个收获或一个疑问…',
          }),
          h('div', { className: 'pt-actions' }, button('保存到我的文献', saveReaderNote, true)),
          h('p', { className: 'pt-hint' }, '保存后会自动把这篇标记为「已读」，并出现在「我的文献」中。'),
          reader.notes.length
            ? h('div', { className: 'pt-reader-notes' }, ...noteRows)
            : h('p', { className: 'pt-hint' }, '还没有保存的收获记录。')),
        h('div', { className: 'pt-reader-section' },
          h('h2', { className: 'pt-section-title' }, `与已有文献的关联（${reader.relations.length}）`),
          h('p', { className: 'pt-hint' }, '选一篇之前读过的文献，标出它和本文的关系；研究脉络会把它们显示为关系树。'),
          reader.relations.length
            ? h('div', { className: 'pt-reader-relations' }, ...relationRows)
            : h('p', { className: 'pt-hint' }, '还没有关联的文献。'),
          readerCandidates.length
            ? h('div', { className: 'pt-row' },
              h('label', { className: 'pt-field' },
                h('span', { className: 'pt-field-label' }, '关联已有文献'),
                h('select', {
                  className: 'pt-select', value: relationTarget, 'aria-label': '关联已有文献',
                  onChange: e => setRelationTarget(e.target.value),
                }, h('option', { value: '' }, '选择一篇已有文献…'), ...candidateOptions)),
              h('label', { className: 'pt-field' },
                h('span', { className: 'pt-field-label' }, '关系'),
                h('select', {
                  className: 'pt-select', value: relationType, 'aria-label': '文献关系',
                  onChange: e => setRelationType(e.target.value),
                }, ...Object.entries(relationLabels).map(([value, label]) => h('option', { key: value, value }, label)))),
              button('加入关系', addReaderRelation))
            : h('p', { className: 'pt-hint' }, '当前课题没有其他文献可供关联。')))
    )
  }

  let content
  if (tab === 0) content = h('div', { className: 'pt-column' },
    h('section', { className: 'pt-card' },
      h('div', { className: 'pt-section-head' },
        h('h2', { className: 'pt-section-title' }, '发现论文'),
        h('p', { className: 'pt-section-desc' }, '按课题相关、社区热门与探索三个方向推荐，结果会直接显示在下方。')),
      field('研究描述 / 种子论文', description, setDescription, '写研究目标、关键词；或粘贴 1–3 篇种子论文，每行一条（arXiv 链接、ID 或完整标题）', true),
      h('p', { className: 'pt-hint' }, '普通三路发现可留空。找种子相近时，在输入框里放 1–3 篇论文，每行一篇。'),
      h('div', { className: 'pt-ratio' },
        h('div', { className: 'pt-ratio-head' },
          h('label', { htmlFor: 'pt-mix', className: 'pt-field-label' }, '推荐配比'),
          h('span', { className: 'pt-ratio-order' }, '课题相关 : 社区热门 : 探索')),
        h('div', { className: 'pt-ratio-controls' },
          h('select', {
            id: 'pt-mix', className: 'pt-select', value: mix,
            onChange: e => {
              const value = e.target.value
              setMix(value)
              if (value !== 'custom') setWeights([...mixes[value].weights])
            },
          },
          ...Object.entries(mixes).map(([value, info]) => h('option', { key: value, value }, `${info.label} · ${info.weights.join(' : ')}`)),
          h('option', { value: 'custom' }, '自定义配比')),
          h('div', { className: 'pt-ratio-legend' },
            ...channels.map((label, index) => h('span', { key: label, className: 'pt-legend-item' },
              h('span', { className: `pt-legend-dot${index === 0 ? '' : ` pt-legend-dot-${index}`}`, 'aria-hidden': true }),
              `${label} ${ratioWeights[index]}`)))),
        mix === 'custom' ? h('div', { className: 'pt-weights' },
          ...channels.map((label, index) => h('label', { key: label, className: 'pt-weight' },
            h('span', null, label),
            h('input', {
              className: 'pt-input', type: 'number', min: 0, max: 10, value: weights[index],
              onChange: e => setWeights(weights.map((n, i) => i === index ? Number(e.target.value) : n)),
            })))) : null),
      h('div', { className: 'pt-actions' },
        button('三路发现 10 篇', () => discover('all'), true),
        button('种子相近 2 篇', findSeedRecommendations),
        button('只看课题相关', () => discover('topic')),
        button('社区热门', () => discover('trending')),
        button('意外探索', () => discover('explore')))),
    discoveryView,
    historyView)
  else if (tab === 1) content = h('div', { className: 'pt-column' },
    h('section', { className: 'pt-card' },
      h('div', { className: 'pt-section-head' },
        h('h2', { className: 'pt-section-title' }, '模糊找回'),
        h('p', { className: 'pt-section-desc' }, '用关键词或一句模糊描述，只在我的个人文献库里查找。')),
      h('div', { className: 'pt-row' },
        field('找回描述', memory, setMemory, '例如“那篇用过程监督评估 agent 的论文”'),
        button('在个人文献中找', loadRecall, true))),
    recallView,
    libraryView)
  else content = h('div', { className: 'pt-column' },
    h('section', { className: 'pt-card' },
      h('div', { className: 'pt-section-head' },
        h('h2', { className: 'pt-section-title' }, '研究脉络'),
        h('p', { className: 'pt-section-desc' }, '围绕当前课题的研究问题，查看关联论文、标签和阅读笔记。')),
      h('div', { className: 'pt-actions' },
        button('刷新研究脉络', loadMap, true),
        button('导出 Markdown', exportFromUi))),
    mapView,
    h('section', { className: 'pt-card' },
      h('div', { className: 'pt-section-head' },
        h('h2', { className: 'pt-section-title' }, '研究问题'),
        h('p', { className: 'pt-section-desc' }, '把尚未解决的问题加入问题框架；未解决的问题也会成为之后论文发现的检索线索。')),
      h('div', { className: 'pt-row' },
        field('新增未解决问题', question, setQuestion, '例如“缺少可靠的中间过程评价指标”'),
        button('加入问题框架', addQuestionFromUi, true)),
      h('div', { className: 'pt-actions pt-actions-spaced' },
        button('列出研究问题', loadMap))),
    exportText ? h('section', { className: 'pt-card' },
      h('div', { className: 'pt-section-head' },
        h('h2', { className: 'pt-section-title' }, 'Markdown 导出'),
        h('p', { className: 'pt-section-desc' }, '导出当前课题的文献、状态、笔记、标签和研究问题。')),
      button('下载 Markdown', downloadExport, true),
      h('textarea', { className: 'pt-textarea pt-export', readOnly: true, value: exportText, rows: 10 })) : null)

  return h('div', { className: 'pt-scroll' },
    h('main', { className: 'pt-page' },
    h('style', null, PAPER_TRAIL_CSS),
    h('header', { className: 'pt-head' },
      h('div', null,
        h('h1', { className: 'pt-title' }, 'PaperTrail'),
        h('p', { className: 'pt-tagline' }, 'Discover · Remember · Connect')),
      h('div', { className: 'pt-meta' },
        h('span', { className: 'pt-meta-dot' + (busy ? ' is-busy' : ''), 'aria-hidden': true }),
        h('span', null, busy ? (busyLabel || '正在处理…') : '本地文献工作台'))),
    h('nav', { className: 'pt-tabs', 'aria-label': 'PaperTrail 工作区' },
      ...tabs.map((label, index) => h('button', {
        key: label, type: 'button', className: 'pt-tab',
        'aria-current': tab === index ? 'page' : undefined,
        onClick: () => { setTab(index); setNotice(''); setError(''); setReader(null); scrollPageTop() },
      }, label))),
    h('div', { className: 'pt-stack' },
      reader ? null : h('section', { className: 'pt-card pt-topic' },
        h('div', { className: 'pt-section-head' },
          h('h2', { className: 'pt-section-title' }, '当前课题'),
          h('p', { className: 'pt-section-desc' }, '点「切换课题」可以直接从列表中选择；也可以填写名称后点「创建课题」。')),
        h('div', { className: 'pt-row pt-topic-row' },
          h('input', {
            className: 'pt-input',
            value: topic,
            onChange: e => editTopicName(e.target.value),
            placeholder: '输入课题名，或点击「切换课题」',
            'aria-label': '当前课题名称',
          }),
          button(topicListOpen ? '收起课题' : '切换课题', toggleTopicList),
          button('创建课题', createTopicFromUi)),
        topicListOpen ? h('div', { className: 'pt-topic-picker' },
          h('div', { className: 'pt-topic-picker-head' },
            h('span', { className: 'pt-field-label' }, `全部课题 · ${topics.length}`),
            h('span', { className: 'pt-hint' }, '选择后立即设为当前课题')),
          topics.length
            ? h('div', { className: 'pt-topic-options' },
              ...topics.map(row => h('button', {
                key: row.id,
                type: 'button',
                className: 'pt-topic-option' + (row.id === topicId ? ' is-selected' : ''),
                onClick: () => chooseTopic(row),
              },
              h('span', { className: 'pt-topic-option-name' }, row.name),
              row.description ? h('span', { className: 'pt-topic-option-desc' }, row.description) : null,
              h('span', { className: 'pt-topic-option-meta' }, row.id === topicId ? '当前课题' : '点击设为当前课题'))))
            : h('p', { className: 'pt-hint' }, '还没有课题。先在上方输入名称并点击「创建课题」。')) : null),
      error ? h('div', { className: 'pt-notice is-error', role: 'alert' }, error) : null,
      notice ? h('div', { className: 'pt-notice', role: 'status' }, notice) : null,
      reader ? readerView : content),
    h('p', { className: 'pt-foot' }, '所有操作都在本页直接完成；文献数据保存在本机 PaperTrail 数据库。')))
}

function PanelIcon() { return h('span', { 'aria-hidden': true }, '📚') }

function HiddenCommand() { return null }

export function apply(ctx) {
  const callUi = async request => {
    const state = ctx.sessions.list.getSnapshot()
    const current = Object.values(state.byId).find(session => (session.retainedBy.mainView ?? 0) > 0)
    if (!current) throw new Error('请先打开一个聊天会话，再使用 PaperTrail。')
    const result = await ctx.remote.commands.execute(current.id, `/paper-trail ${JSON.stringify(request)}`, [])
    if (!result.ok) throw new Error(`PaperTrail 调用失败：${result.error.message}`)
    if (!result.value) throw new Error('PaperTrail 工作台接口尚未就绪。')
    const outcome = result.value.result
    if (outcome.kind !== 'success') throw new Error(outcome.text || 'PaperTrail 操作失败。')
    let envelope
    try { envelope = JSON.parse(outcome.text || '') } catch { throw new Error('PaperTrail 返回了无法解析的结果。') }
    if (!envelope?.ok) throw new Error(envelope?.error || 'PaperTrail 操作失败。')
    return envelope.value
  }
  ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: 'papertrail', inject: () => ({ callUi }) }, PaperTrailPanel))
  ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({ name: 'sidebar.panellist', id: 'papertrail', order: 35, label: 'PaperTrail' }, PanelIcon))
  ctx.slots.inject('conversation.chat.commandview', () => ctx.slots.register({ name: 'conversation.chat.commandview', key: 'paper-trail' }, HiddenCommand))
}
