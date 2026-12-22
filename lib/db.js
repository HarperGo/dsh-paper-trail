import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'

const DATA_DIR = process.env.PAPER_TRAIL_HOME || path.join(os.homedir(), '.paper-trail')
const DB_PATH = path.join(DATA_DIR, 'paper-trail.sqlite3')
const SCHEMA = `
PRAGMA journal_mode=WAL;
PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS papers (
  id TEXT PRIMARY KEY, title TEXT NOT NULL, authors TEXT NOT NULL DEFAULT '', year INTEGER,
  abstract TEXT NOT NULL DEFAULT '', url TEXT NOT NULL DEFAULT '', pdf_url TEXT NOT NULL DEFAULT '',
  published TEXT NOT NULL DEFAULT '', source TEXT NOT NULL DEFAULT '', updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS topics (
  id TEXT PRIMARY KEY, name TEXT NOT NULL UNIQUE, description TEXT NOT NULL DEFAULT '',
  interests TEXT NOT NULL DEFAULT 'focused', created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS topic_papers (
  topic_id TEXT NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  paper_id TEXT NOT NULL REFERENCES papers(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'suggested', source_kind TEXT NOT NULL DEFAULT '',
  reason TEXT NOT NULL DEFAULT '', updated_at TEXT NOT NULL, PRIMARY KEY(topic_id,paper_id)
);
CREATE TABLE IF NOT EXISTS notes (
  id TEXT PRIMARY KEY, paper_id TEXT NOT NULL REFERENCES papers(id) ON DELETE CASCADE,
  topic_id TEXT REFERENCES topics(id) ON DELETE SET NULL, kind TEXT NOT NULL DEFAULT 'thought',
  body TEXT NOT NULL, quote TEXT NOT NULL DEFAULT '', page TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY AUTOINCREMENT, topic_id TEXT REFERENCES topics(id) ON DELETE SET NULL,
  paper_id TEXT REFERENCES papers(id) ON DELETE CASCADE, action TEXT NOT NULL,
  source_kind TEXT NOT NULL DEFAULT '', reason TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS research_questions (
  id TEXT PRIMARY KEY, topic_id TEXT NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  title TEXT NOT NULL, detail TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL, updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS question_papers (
  question_id TEXT NOT NULL REFERENCES research_questions(id) ON DELETE CASCADE,
  paper_id TEXT NOT NULL REFERENCES papers(id) ON DELETE CASCADE,
  relation TEXT NOT NULL DEFAULT 'evidence', PRIMARY KEY(question_id,paper_id)
);
CREATE TABLE IF NOT EXISTS paper_tags (
  topic_id TEXT NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  paper_id TEXT NOT NULL REFERENCES papers(id) ON DELETE CASCADE,
  tag TEXT NOT NULL, PRIMARY KEY(topic_id,paper_id,tag)
);
CREATE TABLE IF NOT EXISTS paper_relations (
  topic_id TEXT NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  from_paper_id TEXT NOT NULL REFERENCES papers(id) ON DELETE CASCADE,
  to_paper_id TEXT NOT NULL REFERENCES papers(id) ON DELETE CASCADE,
  relation TEXT NOT NULL DEFAULT 'related',
  created_at TEXT NOT NULL,
  PRIMARY KEY(topic_id,from_paper_id,to_paper_id)
);
CREATE VIRTUAL TABLE IF NOT EXISTS paper_search USING fts5(
  paper_id UNINDEXED, title, abstract, notes, tokenize='trigram'
);
CREATE TABLE IF NOT EXISTS discovery_runs (
  id TEXT PRIMARY KEY, topic_id TEXT REFERENCES topics(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL, mode TEXT NOT NULL DEFAULT '', limit_n INTEGER NOT NULL DEFAULT 0,
  query TEXT NOT NULL DEFAULT '', preset TEXT NOT NULL DEFAULT '', weights TEXT NOT NULL DEFAULT '',
  result_json TEXT NOT NULL, reconstructed INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS discovery_runs_topic_created ON discovery_runs(topic_id, created_at DESC);
CREATE TABLE IF NOT EXISTS meta (
  key TEXT PRIMARY KEY, value TEXT NOT NULL
);
`

export class PaperStore {
  constructor() {
    fs.mkdirSync(DATA_DIR, { recursive: true })
    this.db = new DatabaseSync(DB_PATH)
    this.db.exec(SCHEMA)
    this.backfillDiscoveryHistory()
  }
  close() { this.db.close() }
  now() { return new Date().toISOString() }
  addDiscoveryRun({ topicId, mode = '', limit = 0, query = '', preset = '', weights = [], result, createdAt = this.now(), reconstructed = false }) {
    const id = `discovery:${crypto.randomUUID()}`
    this.db.prepare(`INSERT INTO discovery_runs(id,topic_id,created_at,mode,limit_n,query,preset,weights,result_json,reconstructed)
      VALUES(?,?,?,?,?,?,?,?,?,?)`).run(
      id, topicId || null, createdAt, String(mode || ''), Number(limit) || 0, String(query || ''),
      String(preset || ''), JSON.stringify(weights || []), JSON.stringify(result), reconstructed ? 1 : 0,
    )
    return { id, topic_id: topicId || null, created_at: createdAt }
  }
  discoveryRuns(topicId, limit = 50) {
    return this.db.prepare('SELECT * FROM discovery_runs WHERE topic_id=? ORDER BY created_at DESC, rowid DESC LIMIT ?')
      .all(topicId, limit).map(row => this.discoveryRunView(row))
  }
  latestDiscoveryRun(topicId) {
    const row = this.db.prepare('SELECT * FROM discovery_runs WHERE topic_id=? ORDER BY created_at DESC, rowid DESC LIMIT 1').get(topicId)
    return row ? this.discoveryRunView(row, true) : null
  }
  discoveryRun(id) {
    const row = this.db.prepare('SELECT * FROM discovery_runs WHERE id=?').get(id)
    return row ? this.discoveryRunView(row, true) : null
  }
  discoveryRunView(row, includeResult = false) {
    let result = null
    try { result = JSON.parse(row.result_json) } catch {}
    const groups = Array.isArray(result?.groups) ? result.groups : []
    const view = {
      id: row.id,
      topic_id: row.topic_id,
      created_at: row.created_at,
      mode: row.mode,
      limit: row.limit_n,
      query: row.query,
      preset: row.preset,
      weights: (() => { try { return JSON.parse(row.weights || '[]') } catch { return [] } })(),
      reconstructed: Boolean(row.reconstructed),
      total: groups.reduce((sum, group) => sum + (group.papers?.length ?? group.count ?? 0), 0),
      groups: groups.map(group => ({ source: group.source, count: group.count, ...(group.error ? { error: group.error } : {}) })),
    }
    if (includeResult) view.result = result
    return view
  }
  backfillDiscoveryHistory() {
    const marker = this.db.prepare("SELECT value FROM meta WHERE key='discovery_history_v1'").get()
    if (marker) return
    const rows = this.db.prepare(`SELECT e.id,e.topic_id,e.paper_id,e.action,e.source_kind,e.reason,e.created_at
      FROM events e JOIN topics t ON t.id=e.topic_id
      WHERE e.source_kind IN ('topic','trending','explore') AND e.paper_id IS NOT NULL
      ORDER BY e.topic_id,e.id`).all()
    const clusters = []
    let current
    for (const row of rows) {
      const timestamp = Date.parse(row.created_at)
      if (!current || current.topic_id !== row.topic_id || !Number.isFinite(timestamp) || !Number.isFinite(current.last_time) || timestamp - current.last_time > 10000) {
        current = { topic_id: row.topic_id, last_time: timestamp, rows: [] }
        clusters.push(current)
      }
      current.rows.push(row)
      current.last_time = timestamp
    }
    const selectPaper = this.db.prepare('SELECT id,title,authors,year,url,source FROM papers WHERE id=?')
    const countNotes = this.db.prepare('SELECT count(*) AS c FROM notes WHERE paper_id=?')
    this.db.exec('BEGIN')
    try {
      for (const cluster of clusters) {
        const topic = this.db.prepare('SELECT id,name FROM topics WHERE id=?').get(cluster.topic_id)
        if (!topic) continue
        const groups = []
        for (const source of ['topic', 'trending', 'explore']) {
          const papers = []
          const seen = new Set()
          for (const event of cluster.rows) {
            if (event.source_kind !== source || seen.has(event.paper_id)) continue
            seen.add(event.paper_id)
            const paper = selectPaper.get(event.paper_id)
            if (!paper) continue
            papers.push({
              id: paper.id, title: paper.title, authors: paper.authors, year: paper.year,
              url: paper.url, source: paper.source, reason: event.reason || '',
              status: event.action || 'suggested', already_in_library: event.action !== 'suggested',
              note_count: countNotes.get(event.paper_id).c,
            })
          }
          if (papers.length) groups.push({ source, count: papers.length, papers })
        }
        if (!groups.length) continue
        const total = groups.reduce((sum, group) => sum + group.papers.length, 0)
        this.addDiscoveryRun({
          topicId: topic.id,
          mode: groups.length > 1 ? 'all' : (groups[0].source || 'topic'),
          limit: total,
          result: { topic: topic.name, mode: groups.length > 1 ? 'all' : (groups[0].source || 'topic'), groups },
          createdAt: cluster.rows[0].created_at,
          reconstructed: true,
        })
      }
      this.db.prepare("INSERT INTO meta(key,value) VALUES('discovery_history_v1','1') ON CONFLICT(key) DO UPDATE SET value=excluded.value").run()
      this.db.exec('COMMIT')
    } catch (error) {
      this.db.exec('ROLLBACK')
      throw error
    }
  }
  topic(id) { return this.db.prepare('SELECT * FROM topics WHERE id=?').get(id) }
  topics() { return this.db.prepare('SELECT * FROM topics ORDER BY name').all() }
  createTopic(name, description = '') {
    const cleanName=String(name||'').trim()
    if(!cleanName)throw new Error('topic name is required')
    const id = `topic:${crypto.randomUUID()}`
    this.db.prepare('INSERT INTO topics(id,name,description,created_at) VALUES(?,?,?,?) ON CONFLICT(name) DO UPDATE SET description=CASE WHEN excluded.description<>\'\' THEN excluded.description ELSE topics.description END')
      .run(id, cleanName, String(description||'').trim(), this.now())
    return this.db.prepare('SELECT * FROM topics WHERE name=?').get(cleanName)
  }
  setInterests(topicId, interests) {
    if(!this.topic(topicId))throw new Error('topic not found')
    const value = typeof interests === 'string' ? { preset: interests } : interests
    const valid = ['focused', 'balanced', 'explore', 'custom']
    if (!valid.includes(value.preset)) throw new Error('interests preset must be focused, balanced, explore, or custom')
    const weights = value.weights || ({ focused: [8, 1, 1], balanced: [6, 3, 1], explore: [4, 3, 3], custom: [6, 3, 1] })[value.preset]
    if (!Array.isArray(weights) || weights.length !== 3 || weights.some(x => !Number.isInteger(x) || x < 0) || weights.reduce((a, b) => a + b, 0) < 1) throw new Error('weights must be three non-negative integers with a positive total')
    this.db.prepare('UPDATE topics SET interests=? WHERE id=?').run(JSON.stringify({ preset: value.preset, weights }), topicId)
    return this.topic(topicId)
  }
  upsertPaper(p) {
    const id = String(p.id || p.arxivId || '').trim()
    if (!id) throw new Error('paper id is required')
    this.db.prepare(`INSERT INTO papers(id,title,authors,year,abstract,url,pdf_url,published,source,updated_at)
      VALUES(?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET title=excluded.title,authors=excluded.authors,
      year=excluded.year,abstract=excluded.abstract,url=excluded.url,pdf_url=excluded.pdf_url,
      published=excluded.published,source=excluded.source,updated_at=excluded.updated_at`)
      .run(id, p.title || 'Untitled', Array.isArray(p.authors) ? p.authors.join('; ') : (p.authors || ''), p.year || null,
        p.abstract || '', p.url || '', p.pdfUrl || '', p.published || '', p.source || '', this.now())
    this.refresh(id)
    return this.db.prepare('SELECT * FROM papers WHERE id=?').get(id)
  }
  connect(topicId, paperId, status = 'suggested', sourceKind = '', reason = '') {
    this.db.prepare(`INSERT INTO topic_papers(topic_id,paper_id,status,source_kind,reason,updated_at) VALUES(?,?,?,?,?,?)
      ON CONFLICT(topic_id,paper_id) DO UPDATE SET status=excluded.status,source_kind=excluded.source_kind,
      reason=excluded.reason,updated_at=excluded.updated_at`).run(topicId, paperId, status, sourceKind, reason, this.now())
    this.event(topicId, paperId, status, sourceKind, reason)
  }
  event(topicId, paperId, action, sourceKind = '', reason = '') {
    this.db.prepare('INSERT INTO events(topic_id,paper_id,action,source_kind,reason,created_at) VALUES(?,?,?,?,?,?)')
      .run(topicId || null, paperId || null, action, sourceKind, reason, this.now())
  }
  note(paperId, topicId, body, { kind = 'thought', quote = '', page = '' } = {}) {
    const note = { id: `note:${crypto.randomUUID()}`, paperId, topicId: topicId || null, kind, body: body.trim(), quote: quote.trim(), page: String(page || ''), createdAt: this.now() }
    this.db.prepare('INSERT INTO notes(id,paper_id,topic_id,kind,body,quote,page,created_at) VALUES(?,?,?,?,?,?,?,?)')
      .run(note.id, note.paperId, note.topicId, note.kind, note.body, note.quote, note.page, note.createdAt)
    this.refresh(paperId)
    return note
  }
  setStatus(topicId, paperId, status, reason = '') {
    if (!['suggested', 'reading', 'read', 'seed', 'saved', 'skipped'].includes(status)) throw new Error('invalid paper status')
    this.connect(topicId, paperId, status, 'user', reason)
    return { ok: true, topic_id: topicId, paper_id: paperId, status }
  }
  createQuestion(topicId, title, detail = '') {
    if (!this.topic(topicId)) throw new Error('topic not found')
    if(!String(title||'').trim())throw new Error('question title is required')
    const id = `question:${crypto.randomUUID()}`
    const now = this.now()
    this.db.prepare('INSERT INTO research_questions(id,topic_id,title,detail,created_at,updated_at) VALUES(?,?,?,?,?,?)').run(id, topicId, title.trim(), detail.trim(), now, now)
    return this.db.prepare('SELECT * FROM research_questions WHERE id=?').get(id)
  }
  updateQuestion(id, values) {
    const current = this.db.prepare('SELECT * FROM research_questions WHERE id=?').get(id)
    if (!current) throw new Error('question not found')
    const status = values.status ?? current.status
    if (!['open', 'in_progress', 'resolved'].includes(status)) throw new Error('invalid question status')
    this.db.prepare('UPDATE research_questions SET title=?,detail=?,status=?,updated_at=? WHERE id=?').run(values.title?.trim() || current.title, values.detail?.trim() ?? current.detail, status, this.now(), id)
    return this.db.prepare('SELECT * FROM research_questions WHERE id=?').get(id)
  }
  questions(topicId) {
    return this.db.prepare(`SELECT q.*, count(qp.paper_id) AS paper_count FROM research_questions q LEFT JOIN question_papers qp ON qp.question_id=q.id WHERE q.topic_id=? GROUP BY q.id ORDER BY CASE q.status WHEN 'open' THEN 0 WHEN 'in_progress' THEN 1 ELSE 2 END,q.updated_at DESC`).all(topicId)
  }
  linkQuestionPaper(questionId, paperId, relation = 'evidence') {
    if(!this.db.prepare('SELECT id FROM research_questions WHERE id=?').get(questionId))throw new Error('question not found')
    if(!this.db.prepare('SELECT id FROM papers WHERE id=?').get(paperId))throw new Error('paper not found')
    this.db.prepare('INSERT INTO question_papers(question_id,paper_id,relation) VALUES(?,?,?) ON CONFLICT(question_id,paper_id) DO UPDATE SET relation=excluded.relation').run(questionId, paperId, relation)
    return { ok: true, question_id: questionId, paper_id: paperId, relation }
  }
  tags(topicId, paperId) { return this.db.prepare('SELECT tag FROM paper_tags WHERE topic_id=? AND paper_id=? ORDER BY tag').all(topicId,paperId).map(x=>x.tag) }
  setTags(topicId, paperId, tags) {
    this.db.prepare('DELETE FROM paper_tags WHERE topic_id=? AND paper_id=?').run(topicId,paperId)
    const insert = this.db.prepare('INSERT OR IGNORE INTO paper_tags(topic_id,paper_id,tag) VALUES(?,?,?)')
    for (const tag of [...new Set(tags.map(x=>String(x).trim()).filter(Boolean))]) insert.run(topicId,paperId,tag)
    return this.tags(topicId,paperId)
  }
  relations(topicId) {
    return this.db.prepare(`SELECT r.topic_id,r.from_paper_id,r.to_paper_id,r.relation,r.created_at,
      pf.title AS from_title, pt.title AS to_title
      FROM paper_relations r JOIN papers pf ON pf.id=r.from_paper_id JOIN papers pt ON pt.id=r.to_paper_id
      WHERE r.topic_id=? ORDER BY r.created_at,r.rowid`).all(topicId)
  }
  linkPapers(topicId, fromPaperId, toPaperId, relation = 'related') {
    const allowed = new Set(['related','builds_on','compares','applies','extends','background'])
    if (!allowed.has(relation)) throw new Error('invalid paper relation')
    if (fromPaperId === toPaperId) throw new Error('A paper cannot be related to itself')
    if (!this.topic(topicId)) throw new Error('topic not found')
    for (const paperId of [fromPaperId,toPaperId]) {
      if (!this.db.prepare('SELECT 1 FROM topic_papers WHERE topic_id=? AND paper_id=?').get(topicId,paperId)) {
        throw new Error('Both papers must belong to this topic library')
      }
    }
    this.db.prepare(`INSERT INTO paper_relations(topic_id,from_paper_id,to_paper_id,relation,created_at) VALUES(?,?,?,?,?)
      ON CONFLICT(topic_id,from_paper_id,to_paper_id) DO UPDATE SET relation=excluded.relation,created_at=excluded.created_at`)
      .run(topicId,fromPaperId,toPaperId,relation,this.now())
    return this.db.prepare('SELECT * FROM paper_relations WHERE topic_id=? AND from_paper_id=? AND to_paper_id=?').get(topicId,fromPaperId,toPaperId)
  }
  unlinkPapers(topicId, fromPaperId, toPaperId) {
    this.db.prepare('DELETE FROM paper_relations WHERE topic_id=? AND from_paper_id=? AND to_paper_id=?').run(topicId,fromPaperId,toPaperId)
    return { ok: true }
  }
  paperDetail(topicId, paperId) {
    const paper = this.db.prepare('SELECT * FROM papers WHERE id=?').get(paperId)
    if (!paper) return null
    const link = this.db.prepare('SELECT status,source_kind,reason,updated_at FROM topic_papers WHERE topic_id=? AND paper_id=?').get(topicId,paperId)
    return {
      ...paper,
      status: link?.status || 'suggested',
      sourceKind: link?.source_kind || '',
      reason: link?.reason || '',
      tags: this.tags(topicId,paperId),
      notes: this.db.prepare('SELECT id,kind,body,quote,page,created_at FROM notes WHERE paper_id=? AND (topic_id=? OR topic_id IS NULL) ORDER BY created_at DESC,rowid DESC').all(paperId,topicId),
      relations: this.relations(topicId).filter(row => row.from_paper_id === paperId || row.to_paper_id === paperId),
    }
  }
  refresh(id) {
    this.db.prepare('DELETE FROM paper_search WHERE paper_id=?').run(id)
    const p = this.db.prepare('SELECT * FROM papers WHERE id=?').get(id)
    if (!p) return
    const notes = this.db.prepare('SELECT body,quote FROM notes WHERE paper_id=?').all(id).map(n => `${n.body} ${n.quote}`).join('\n')
    this.db.prepare('INSERT INTO paper_search(paper_id,title,abstract,notes) VALUES(?,?,?,?)').run(id,p.title,p.abstract,notes)
  }
  recall(query, topicId, limit = 8) {
    const text=String(query).trim().toLowerCase()
    const english=text.match(/[a-z0-9][a-z0-9-]{2,}/g)||[]
    const chinese=[...(text.match(/[\u4e00-\u9fff]+/g)||[])].flatMap(part=>Array.from({length:Math.max(0,part.length-2)},(_,i)=>part.slice(i,i+3)))
    const terms=[...new Set([...english,...chinese])]
    if (!terms.length) return []
    const filter = topicId ? ' AND EXISTS(SELECT 1 FROM topic_papers tp WHERE tp.paper_id=p.id AND tp.topic_id=?)' : ''
    let rows
    const expr=terms.map(t=>`"${t.replaceAll('"','""')}"`).join(' OR ')
    try {
      rows=this.db.prepare(`SELECT p.*,
        (SELECT n.body FROM notes n WHERE n.paper_id=p.id ORDER BY n.created_at DESC,n.rowid DESC LIMIT 1) AS note,
        (SELECT n.quote FROM notes n WHERE n.paper_id=p.id ORDER BY n.created_at DESC,n.rowid DESC LIMIT 1) AS quote,
        (SELECT n.created_at FROM notes n WHERE n.paper_id=p.id ORDER BY n.created_at DESC,n.rowid DESC LIMIT 1) AS noted_at
        FROM paper_search s JOIN papers p ON p.id=s.paper_id WHERE paper_search MATCH ?${filter}
        ORDER BY bm25(paper_search),p.updated_at DESC LIMIT ?`).all(expr,...(topicId?[topicId]:[]),limit)
    } catch {}
    if (!rows?.length) {
      const clauses=terms.map(()=>'(p.title LIKE ? OR p.abstract LIKE ? OR EXISTS(SELECT 1 FROM notes n WHERE n.paper_id=p.id AND (n.body LIKE ? OR n.quote LIKE ?)))').join(' OR ')
      const score=terms.map(()=>`CASE WHEN p.title LIKE ? THEN 4 ELSE 0 END + CASE WHEN p.abstract LIKE ? THEN 2 ELSE 0 END + CASE WHEN EXISTS(SELECT 1 FROM notes n WHERE n.paper_id=p.id AND (n.body LIKE ? OR n.quote LIKE ?)) THEN 1 ELSE 0 END`).join(' + ')
      rows=this.db.prepare(`SELECT p.*,
        (SELECT n.body FROM notes n WHERE n.paper_id=p.id ORDER BY n.created_at DESC,n.rowid DESC LIMIT 1) AS note,
        (SELECT n.quote FROM notes n WHERE n.paper_id=p.id ORDER BY n.created_at DESC,n.rowid DESC LIMIT 1) AS quote,
        (SELECT n.created_at FROM notes n WHERE n.paper_id=p.id ORDER BY n.created_at DESC,n.rowid DESC LIMIT 1) AS noted_at
        FROM papers p WHERE (${clauses})${filter} ORDER BY (${score}) DESC,p.updated_at DESC LIMIT ?`).all(
          ...terms.flatMap(t=>Array(4).fill(`%${t}%`)),...(topicId?[topicId]:[]),
          ...terms.flatMap(t=>Array(4).fill(`%${t}%`)),limit)
    }
    return rows
  }
  library(topicId, status = '') {
    return this.db.prepare(`SELECT p.*,tp.status,tp.source_kind,tp.reason,tp.updated_at AS connected_at,
      (SELECT count(*) FROM notes n WHERE n.paper_id=p.id) AS note_count
      FROM topic_papers tp JOIN papers p ON p.id=tp.paper_id WHERE tp.topic_id=?${status?' AND tp.status=?':''} ORDER BY tp.updated_at DESC`)
      .all(...(status?[topicId,status]:[topicId]))
  }
  exportMarkdown(topicId) {
    const topic=this.topic(topicId); if(!topic) throw new Error('topic not found')
    const rows=this.library(topicId)
    const questions=this.questions(topicId).map(q=>{
      const links=this.db.prepare('SELECT p.title,p.url,qp.relation FROM question_papers qp JOIN papers p ON p.id=qp.paper_id WHERE qp.question_id=? ORDER BY p.title').all(q.id)
      return `### ${q.title} (${q.status})${q.detail?`\n\n${q.detail}`:''}\n\n${links.length?links.map(p=>`- ${p.title}${p.url?` — ${p.url}`:''} · ${p.relation}`).join('\n'):'- No linked papers.'}`
    })
    const header=`# ${topic.name}\n\n${topic.description||''}\n\n## Research questions\n\n${questions.join('\n\n')||'No research questions yet.'}`
    const papers=rows.map(p=>{
      const notes=this.db.prepare('SELECT * FROM notes WHERE paper_id=? AND (topic_id=? OR topic_id IS NULL) ORDER BY created_at,rowid').all(p.id,topicId)
      return `## ${p.title}\n\n- ID: ${p.id}\n- URL: ${p.url||'—'}\n- Authors: ${p.authors||'—'}\n- Year: ${p.year||'—'}\n- Source: ${p.source_kind||p.source||'—'}\n- Published: ${p.published||'—'}\n- Reading status: ${p.status}\n- Why saved: ${p.reason||'—'}\n- Tags: ${this.tags(topicId,p.id).join(', ')||'—'}\n\n${p.abstract?`${p.abstract}\n\n`:''}${notes.map(n=>`### ${n.kind} · ${n.created_at}\n\n${n.body}${n.quote?`\n\n> ${n.quote}${n.page?` (p. ${n.page})`:''}`:''}`).join('\n\n')||'No reading notes.'}`
    })
    return `${header}\n\n## Library\n\n${papers.join('\n\n')||'No papers saved in this topic.'}\n`
  }
}
