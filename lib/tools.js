import { PaperStore } from './db.js'
import { getArxivByIds, getDailyPapers, searchArxiv } from './sources.js'
import { arxivIdFromReference, candidateQueryFor, comparePapers } from './seed.js'
import { buildPaperNetwork } from './network.js'

const obj={type:'object',additionalProperties:true}
const def=(name,description,properties,required,execute)=>({name,description,parameters:{type:'object',properties,required,additionalProperties:false},output:{schema:obj,render:(_args,value)=>[{type:'text',text:JSON.stringify(value,null,2)}]},execute})
const t=(description)=>({type:'string',description})
const n=(description)=>({type:'integer',minimum:1,maximum:30,description})
export function registerPaperTrail(ctx){
 const store=new PaperStore()
 const quotasFor=(limit,weights)=>{
  const total=weights.reduce((a,b)=>a+b,0)||1
  const exact=weights.map(weight=>limit*weight/total)
  const quotas=exact.map(Math.floor)
  let left=limit-quotas.reduce((a,b)=>a+b,0)
  for(const {index} of exact.map((value,index)=>({index,remainder:value-quotas[index]})).sort((a,b)=>b.remainder-a.remainder||a.index-b.index).slice(0,left))quotas[index]++
  return quotas
 }
 const terms=value=>new Set(String(value||'').toLowerCase().match(/[a-z][a-z0-9-]{2,}|[\u4e00-\u9fff]{2,}/g)||[])
 const novelty=(paper,query,history)=>{
  const candidates=terms(`${paper.title} ${paper.abstract}`)
  const context=terms(query)
  for(const previous of history)for(const term of terms(`${previous.title} ${previous.abstract}`))context.add(term)
  if(!candidates.size)return 0
  let overlap=0
  for(const term of candidates)if(context.has(term))overlap++
  return 1-overlap/candidates.size
 }
 const normalizeSeedTitle=value=>String(value||'').toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]+/g,' ').trim()
 const seedDiscover=async(topicId,rawSeeds,signal)=>{
  const topic=store.topic(topicId);if(!topic)throw Error('Unknown topic')
  const refs=(Array.isArray(rawSeeds)?rawSeeds:[rawSeeds]).map(value=>String(value||'').trim()).filter(Boolean)
  if(!refs.length)throw Error('请至少填写一篇种子论文（arXiv 链接 / ID 或完整标题）。')
  if(refs.length>3)throw Error('一次最多选择 3 篇种子论文。')
  const warnings=[]
  const refInfo=refs.map(raw=>({raw,arxivId:arxivIdFromReference(raw)}))
  const seedsById=new Map()
  const ids=[...new Set(refInfo.map(info=>info.arxivId).filter(Boolean))]
  if(ids.length){
   for(const paper of await getArxivByIds(ids,signal))seedsById.set(paper.id,paper)
  }
  for(const info of refInfo){
   if(info.arxivId&&seedsById.has(`arxiv:${info.arxivId}`))continue
   try{
    const found=await searchArxiv(info.raw,6,signal)
    const exact=found.find(paper=>normalizeSeedTitle(paper.title)===normalizeSeedTitle(info.raw))
     || (info.arxivId?found.find(paper=>paper.id===`arxiv:${info.arxivId}`):null)
    if(exact)seedsById.set(exact.id,exact)
    else warnings.push(`没有识别到种子「${info.raw.slice(0,80)}」，请改用 arXiv 链接或完整标题。`)
   }catch(error){
    warnings.push(`读取种子「${info.raw.slice(0,80)}」失败：${error.message}`)
   }
  }
  if(!seedsById.size)throw Error('没有识别到种子论文。请粘贴 arXiv 链接 / ID 或完整标题。')
  const seeds=[...seedsById.values()].slice(0,3)
  const seedIds=new Set(seeds.map(seed=>seed.id))
  const known=new Map(store.library(topic.id).map(paper=>[paper.id,{status:paper.status,note_count:paper.note_count}]))
  for(const seed of seeds){
   store.upsertPaper(seed)
   store.connect(topic.id,seed.id,known.get(seed.id)?.status||'seed','seed','种子论文')
  }
  const candidatePool=new Map()
  for(const seed of seeds){
   try{
    const found=await searchArxiv(candidateQueryFor(seed),12,signal)
    for(const paper of found)if(!seedIds.has(paper.id))candidatePool.set(paper.id,paper)
   }catch(error){
    warnings.push(`寻找「${seed.title}」的相近工作时失败：${error.message}`)
   }
  }
  const papers=[]
  for(const seed of seeds){
   const ranked=[...candidatePool.values()].map(candidate=>({candidate,similarity:comparePapers(seed,candidate)}))
    .sort((a,b)=>b.similarity.score-a.similarity.score||String(a.candidate.title).localeCompare(String(b.candidate.title)))
    .slice(0,2)
   for(const {candidate,similarity} of ranked){
    const existing=known.get(candidate.id)
    store.upsertPaper(candidate)
    store.connect(topic.id,candidate.id,existing?.status||'suggested','seed',`与种子「${seed.title}」的标题、摘要词面最相近`)
    papers.push({
     ...candidate,
     status:existing?.status||'suggested',
     already_in_library:Boolean(existing),
     note_count:existing?.note_count??0,
     reason:`与种子「${seed.title}」最相近`,
     seed_id:seed.id,
     seed_title:seed.title,
     similarity,
    })
   }
  }
  if(!papers.length)throw Error(`没有找到可比较的相近论文。${warnings.length?' '+warnings.join(' '):''}`)
  const seed_relations=[]
  for(let i=0;i<seeds.length;i++)for(let j=i+1;j<seeds.length;j++){
   seed_relations.push({a_id:seeds[i].id,b_id:seeds[j].id,a_title:seeds[i].title,b_title:seeds[j].title,...comparePapers(seeds[i],seeds[j])})
  }
  const result={
   topic:topic.name,
   mode:'seed',
   seeds:seeds.map(seed=>({id:seed.id,title:seed.title,authors:seed.authors,year:seed.year,url:seed.url,abstract:seed.abstract||'',source:seed.source||'arxiv'})),
   seed_relations,
   groups:[{source:'seed',count:papers.length,papers}],
   ...(warnings.length?{warnings}:{}),
  }
  store.addDiscoveryRun({topicId:topic.id,mode:'seed',limit:seeds.length*2,query:seeds.map(seed=>seed.title).join(' · ').slice(0,300),preset:'seed',weights:[],result})
  return result
 }
 const tools=[
  def('paper_topic','Create, list, switch, or configure a research topic.',{action:{type:'string',enum:['create','list','set_mix']},name:t('Topic name'),description:t('Research question or topic description'),topic_id:t('Existing topic ID'),mix:{type:'string',enum:['focused','balanced','explore','custom'],description:'Recommendation balance'},weights:{type:'array',items:{type:'integer',minimum:0,maximum:10},minItems:3,maxItems:3,description:'Custom counts for topic, trending, explore'}},['action'],async a=>{
   if(a.action==='list')return {topics:store.topics()}
   if(a.action==='create'){if(!a.name)throw Error('name is required');return store.createTopic(a.name,a.description||'')}
   if(!a.topic_id||!a.mix)throw Error('topic_id and mix are required');if(!store.topic(a.topic_id))throw Error('Unknown topic');return store.setInterests(a.topic_id,{preset:a.mix,weights:a.weights})
  }),
  def('paper_discover','Find real papers for one topic. Modes topic, trending, explore and all use arXiv topic matches plus recent Hugging Face Daily Papers. Mode seed accepts 1-3 seeds (arXiv ID, URL or exact title) and returns the two closest works with lexical similarity evidence and shared authors. Each source returns a status group on failure. After an arXiv 429, do not retry arXiv with another query; present the failure and use any available groups.',{topic_id:t('Topic ID'),mode:{type:'string',enum:['topic','trending','explore','all','seed']},query:t('Optional query override'),seeds:{type:'array',items:t('Seed paper arXiv ID, URL or exact title'),minItems:1,maxItems:3,description:'1-3 seeds when mode is seed'},limit:n('Candidate count per source')},['topic_id','mode'],async(a,exec)=>{
    const topic=store.topic(a.topic_id);if(!topic)throw Error('Unknown topic. Call paper_topic list first.')
    if(a.mode==='seed')return await seedDiscover(a.topic_id,a.seeds,exec?.signal)
    const limit=a.limit||6, out={topic:topic.name,mode:a.mode,groups:[]}
    const known=new Map(store.library(topic.id).map(p=>[p.id,{status:p.status,note_count:p.note_count}]))
    const seen=new Set()
    const add=async(kind,papers,reason)=>{const selected=[];for(const p of papers){if(seen.has(p.id))continue;seen.add(p.id);store.upsertPaper(p);const existing=known.get(p.id);store.connect(topic.id,p.id,existing?.status||'suggested',kind,reason);selected.push({...p,reason,already_in_library:Boolean(existing),status:existing?.status||'suggested',note_count:existing?.note_count??0})}out.groups.push({source:kind,count:selected.length,papers:selected})}
    const runSource=async(kind,fetchPapers,reason)=>{try{await add(kind,await fetchPapers(),reason);return true}catch(error){out.groups.push({source:kind,count:0,papers:[],error:error.message});return false}}
    const query=(a.query||topic.description||topic.name).slice(0,200)
    const openQuestions=store.questions(topic.id).filter(q=>q.status!=='resolved').slice(0,3).map(q=>q.title)
    const topicQuery=[query,...openQuestions].join(' ').slice(0,240)
    const mix=(()=>{try{return JSON.parse(topic.interests)}catch{return {preset:topic.interests}}})()
    const weights=mix.weights||({focused:[8,1,1],balanced:[6,3,1],explore:[4,3,3]})[mix.preset]||[6,3,1]
    const quotas=quotasFor(limit,weights)
    if((a.mode==='topic'||a.mode==='all')&&(a.mode!=='all'||quotas[0]))await runSource('topic',()=>searchArxiv(topicQuery,a.mode==='all'?quotas[0]:limit,exec.signal),'Matches the topic description and open research questions.')
    const needsDaily=a.mode==='trending'||a.mode==='explore'||(a.mode==='all'&&(quotas[1]||quotas[2]))
    let daily=[]
    let dailyError
    if(needsDaily)try{daily=await getDailyPapers(undefined,exec.signal)}catch(error){dailyError=error.message}
    if(a.mode==='trending'||(a.mode==='all'&&quotas[1])){
      if(dailyError)out.groups.push({source:'trending',count:0,papers:[],error:dailyError})
      else await add('trending',daily.slice().sort((x,y)=>y.upvotes-x.upvotes).slice(0,a.mode==='all'?quotas[1]:limit),'Recent Hugging Face Daily Papers community activity; this is a community signal, not field-wide impact.')
    }
    if(a.mode==='explore'||(a.mode==='all'&&quotas[2])){
      const history=store.library(topic.id).filter(p=>['read','reading','seed'].includes(p.status))
      const exploratory=daily.slice().sort((x,y)=>novelty(y,query,history)-novelty(x,query,history)||x.upvotes-y.upvotes).slice(0,a.mode==='all'?quotas[2]:limit)
      if(dailyError)out.groups.push({source:'explore',count:0,papers:[],error:dailyError})
      else await add('explore',exploratory,'Selected for lower topic and reading-history overlap. Exploration candidates come from recent Hugging Face Daily Papers.')
    }
    store.addDiscoveryRun({topicId:topic.id,mode:a.mode,limit,query,preset:typeof mix==='string'?mix:mix.preset,weights,result:out})
    return out
  }),
  def('paper_feedback','Save or update a paper in a topic as suggested, reading, read, seed, saved, or skipped. A skip is scoped to this topic.',{topic_id:t('Topic ID'),paper_id:t('Stable paper id returned by paper_discover'),status:{type:'string',enum:['suggested','reading','read','seed','saved','skipped']},reason:t('Short reason or recommendation feedback')},['topic_id','paper_id','status'],async a=>{if(!store.topic(a.topic_id))throw Error('Unknown topic');if(!store.db.prepare('SELECT id FROM papers WHERE id=?').get(a.paper_id))throw Error('Unknown paper id');store.connect(a.topic_id,a.paper_id,a.status,'user',a.reason||'');return {ok:true,topic_id:a.topic_id,paper_id:a.paper_id,status:a.status}}),
  def('paper_note','Save a low-effort reading note. Preserve the user wording. A question note also enters the topic research map.',{topic_id:t('Topic ID'),paper_id:t('Paper id'),body:t('User note, question, or thought'),quote:t('Optional exact quote from the paper'),page:t('Optional page or section'),tags:{type:'array',items:{type:'string'},description:'Optional topic-scoped tags'},kind:{type:'string',enum:['thought','question','summary','limitation']}},['paper_id','body'],async a=>{if(!String(a.body||'').trim())throw Error('Note body is required');if(!store.db.prepare('SELECT id FROM papers WHERE id=?').get(a.paper_id))throw Error('Unknown paper id');if(a.topic_id&&!store.topic(a.topic_id))throw Error('Unknown topic');const note=store.note(a.paper_id,a.topic_id,a.body,{quote:a.quote,page:a.page,kind:a.kind});if(a.topic_id){store.connect(a.topic_id,a.paper_id,'read','note','Saved a reading note.');if(a.tags)store.setTags(a.topic_id,a.paper_id,[...store.tags(a.topic_id,a.paper_id),...a.tags]);if(a.kind==='question')store.createQuestion(a.topic_id,a.body,a.quote||'Raised while reading '+a.paper_id)}return note}),
  def('paper_recall','Recall papers from the personal library from an approximate memory. Expand the user description into English and Chinese keywords and synonyms, pass them in search_terms, and return matching note excerpts with topic and source links.',{query:t('Rough description of the remembered paper or idea'),search_terms:{type:'array',items:{type:'string'},description:'Short English and Chinese keywords and synonyms inferred from the description'},topic_id:t('Optional topic scope'),limit:n('Maximum matches')},['query'],async a=>({matches:store.recall([a.query,...(a.search_terms||[])].join(' '),a.topic_id,a.limit||8)})),
  def('paper_library','List papers saved under one topic, optionally filtered by reading status. Export a topic to Markdown when requested.',{topic_id:t('Topic ID'),status:t('Optional status filter'),export_markdown:{type:'boolean',description:'Return a Markdown export'}},['topic_id'],async a=>a.export_markdown?{markdown:store.exportMarkdown(a.topic_id)}:{papers:store.library(a.topic_id,a.status||'').map(p=>({...p,tags:store.tags(a.topic_id,p.id)}))}),
  def('paper_question','Create, update, list, and connect open research questions for a topic.',{action:{type:'string',enum:['create','list','update','link_paper']},topic_id:t('Topic ID'),question_id:t('Question ID'),title:t('Question title'),detail:t('Question details'),status:{type:'string',enum:['open','in_progress','resolved']},paper_id:t('Related paper ID'),relation:t('How the paper relates to the question')},['action','topic_id'],async a=>{
   if(!store.topic(a.topic_id))throw Error('Unknown topic')
   if(a.action==='list')return {questions:store.questions(a.topic_id)}
   if(a.action==='create'){if(!a.title)throw Error('title is required');return store.createQuestion(a.topic_id,a.title,a.detail||'')}
   if(a.action==='link_paper'){if(!a.question_id||!a.paper_id)throw Error('question_id and paper_id are required');const question=store.db.prepare('SELECT topic_id FROM research_questions WHERE id=?').get(a.question_id);if(!question||question.topic_id!==a.topic_id)throw Error('Question does not belong to this topic');if(!store.db.prepare('SELECT 1 FROM topic_papers WHERE topic_id=? AND paper_id=?').get(a.topic_id,a.paper_id))throw Error('Paper is not in this topic library');return store.linkQuestionPaper(a.question_id,a.paper_id,a.relation||'evidence')}
   if(!a.question_id)throw Error('question_id is required');const question=store.db.prepare('SELECT topic_id FROM research_questions WHERE id=?').get(a.question_id);if(!question||question.topic_id!==a.topic_id)throw Error('Question does not belong to this topic');return store.updateQuestion(a.question_id,{title:a.title,detail:a.detail,status:a.status})
  }),
  def('paper_map','Return the question-centered research map with related papers, tags, notes, explicit relations and a relationship network.',{topic_id:t('Topic ID')},['topic_id'],async a=>{
   const topic=store.topic(a.topic_id);if(!topic)throw Error('Unknown topic')
   const questions=store.questions(a.topic_id).map(q=>({...q,papers:store.db.prepare('SELECT p.id,p.title,p.url,qp.relation FROM question_papers qp JOIN papers p ON p.id=qp.paper_id WHERE qp.question_id=?').all(q.id)}))
   const papers=store.library(a.topic_id).map(p=>({...p,tags:store.tags(a.topic_id,p.id),notes:store.db.prepare('SELECT id,kind,body,created_at FROM notes WHERE paper_id=? AND (topic_id=? OR topic_id IS NULL) ORDER BY created_at DESC').all(p.id,a.topic_id)}))
   const relations=store.relations(a.topic_id)
   return {topic,questions,papers,relations,network:buildPaperNetwork(papers,relations,questions)}
  })
 ]
 const disposers=tools.map(tool=>ctx.tools.register(tool))
 ctx.effect(()=>()=>{for(const d of disposers)if(typeof d==='function')d();store.close()})
 try{ctx.effect(()=>ctx.systemPrompt.section({name:'paper-trail-guide',order:74,text:'PaperTrail provides paper_topic, paper_discover, paper_feedback, paper_note, paper_recall and paper_library. Use real IDs returned by sources. Preserve original user notes. Label Hugging Face trending as community activity. For paper recall search the personal library first and expand vague descriptions into concise English and Chinese search terms. For discovery, show successful source groups when another source fails and never retry arXiv immediately after HTTP 429. For seed-paper similarity, call paper_discover with mode seed and 1-3 seeds; explain that lexical overlap and shared authors are clues, not verified relationships. Notes and reading conclusions are user data and should be written only when the user asks.'}))}catch{}
 const byName=Object.fromEntries(tools.map(tool=>[tool.name,tool]))
 const runUi=async(request,signal)=>{
  if(!request||typeof request.op!=='string')throw Error('PaperTrail UI operation is required')
  if(request.op==='topics.list')return toolOf('paper_topic').execute({action:'list'},{signal})
  if(request.op==='topic.create')return toolOf('paper_topic').execute({action:'create',name:request.name,description:request.description||''},{signal})
  if(request.op==='discover'){
   if(!request.topic_id)throw Error('topic_id is required')
   await toolOf('paper_topic').execute({action:'set_mix',topic_id:request.topic_id,mix:request.mix,...(request.mix==='custom'?{weights:request.weights}:{})},{signal})
   const result=await toolOf('paper_discover').execute({topic_id:request.topic_id,mode:request.mode,limit:request.limit||10,...(request.query?{query:request.query}:{})},{signal})
   return {topic:result.topic,mode:result.mode,groups:result.groups.map(group=>({source:group.source,count:group.count,...(group.error?{error:group.error}:{}),papers:(group.papers||[]).map(paper=>({id:paper.id,title:paper.title,authors:paper.authors,year:paper.year,url:paper.url,source:paper.source,reason:paper.reason,status:paper.status,already_in_library:paper.already_in_library,note_count:paper.note_count||0}))}))}
  }
  if(request.op==='seed.discover')return toolOf('paper_discover').execute({topic_id:request.topic_id,mode:'seed',seeds:request.seeds},{signal})
  if(request.op==='library'){
   const result=await toolOf('paper_library').execute({topic_id:request.topic_id,status:request.status||'',export_markdown:Boolean(request.export_markdown)},{signal})
   if(request.export_markdown)return result
   return {papers:result.papers.map(paper=>({id:paper.id,title:paper.title,authors:paper.authors,year:paper.year,url:paper.url,status:paper.status,tags:paper.tags,note_count:paper.note_count,source_kind:paper.source_kind,reason:paper.reason}))}
  }
  if(request.op==='map'){
   const result=await toolOf('paper_map').execute({topic_id:request.topic_id},{signal})
   return {topic:result.topic,questions:result.questions,papers:result.papers.map(paper=>({id:paper.id,title:paper.title,authors:paper.authors,year:paper.year,url:paper.url,status:paper.status,tags:paper.tags,note_count:paper.note_count,notes:paper.notes})),relations:result.relations,network:result.network}
  }
  if(request.op==='recall'){
   const result=await toolOf('paper_recall').execute({query:request.query,search_terms:request.search_terms||[],topic_id:request.topic_id,limit:request.limit||5},{signal})
   return {matches:result.matches.map(paper=>({id:paper.id,title:paper.title,authors:paper.authors,year:paper.year,url:paper.url,source:paper.source,note:paper.note,quote:paper.quote,noted_at:paper.noted_at}))}
  }
  if(request.op==='feedback')return toolOf('paper_feedback').execute({topic_id:request.topic_id,paper_id:request.paper_id,status:request.status,reason:request.reason||''},{signal})
  if(request.op==='note')return toolOf('paper_note').execute({topic_id:request.topic_id,paper_id:request.paper_id,body:request.body,quote:request.quote,page:request.page,tags:request.tags,kind:request.kind},{signal})
  if(request.op==='question.create')return toolOf('paper_question').execute({action:'create',topic_id:request.topic_id,title:request.title,detail:request.detail||''},{signal})
  if(request.op==='history.list')return {runs:store.discoveryRuns(request.topic_id,request.limit||50)}
  if(request.op==='history.latest')return {run:store.latestDiscoveryRun(request.topic_id)}
  if(request.op==='history.get'){const run=store.discoveryRun(request.id);if(!run)throw Error('Unknown discovery run');return {run}}
  if(request.op==='paper.detail')return store.paperDetail(request.topic_id,request.paper_id)
  if(request.op==='relation.create')return store.linkPapers(request.topic_id,request.from_paper_id,request.to_paper_id,request.relation||'related')
  if(request.op==='relation.delete')return store.unlinkPapers(request.topic_id,request.from_paper_id,request.to_paper_id)
  throw Error(`Unknown PaperTrail UI operation: ${request.op}`)
 }
 const toolOf=name=>{
  const item=byName[name]
  if(!item)throw Error(`Missing tool: ${name}`)
  return item
 }
 try{ctx.commands.register({name:'paper-trail',description:'PaperTrail workbench actions (also used by the plugin UI).',input:{hint:'PaperTrail UI action'},recordInput:false,handler:async({rawInput,signal})=>{
  if(!String(rawInput||'').trim().startsWith('{'))return {kind:'success',text:`PaperTrail tools are ready. Request: ${rawInput||'open the paper library'}`}
  try{return {kind:'success',text:JSON.stringify({ok:true,value:await runUi(JSON.parse(rawInput),signal)})}}
  catch(error){return {kind:'success',text:JSON.stringify({ok:false,error:error instanceof Error?error.message:String(error)})}}
 }})}catch{}
}
