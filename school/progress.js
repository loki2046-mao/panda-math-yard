// Keep both v1 payloads readable by older pages. Compare against this tab's
// previous state so a page left open cannot overwrite another tab's changes.
const savedKey='math-yard-local-1',retryStorage='math-yard-retry-1'
const progressIssues=new Map()
// Unreadable input must not be copied into a file or into another persistent
// key. Keep the bytes locally for this page's lifetime, for recovery only.
const damagedProgress=new Map()
function progressNotice(key,text){
 if(text)progressIssues.set(key,text)
 else progressIssues.delete(key)
 if(typeof document==='undefined'||!document.body?.prepend)return
 let node=document.getElementById('progressNotice')
 if(!progressIssues.size){node?.remove();return}
 if(!node){
  node=document.createElement('div')
  node.id='progressNotice'
  node.setAttribute('role','status')
  node.style.cssText='position:sticky;top:0;z-index:15;padding:10px 15px;text-align:center;color:#6c370d;background:#fff0ce;font-size:15px;line-height:1.5'
  document.body.prepend(node)
 }
 node.textContent=Array.from(new Set(progressIssues.values())).join(' ')
}
function progressStore(key,decode,encode){
 const backup=key+'-backup'
 const failed='浏览器没能保存学习记录，关闭页面前请先导出备份。'
 const partial='学习记录只存好了一份，请及时导出备份。'
 let base=new Map(),raw=null,dirty=false,present=false
 function read(recover){
  let primary,copy
  try{primary=localStorage.getItem(key)??null;copy=localStorage.getItem(backup)??null}
  catch{progressNotice(key,failed);return null}
  present=primary!==null||copy!==null
  if(!present){raw=null;return new Map()}
  if(primary!==null&&primary===raw&&copy===raw)return new Map(base)
  raw=null
  function parse(s){try{return s===null?null:JSON.parse(s)}catch{return null}}
  // If a primary write failed but the mirror worked, retain the newer value.
  const shadow=parse(copy),original=parse(primary)
  const pending=shadow?.pending===true
  let data=pending&&shadow.before===primary?decode(shadow.value):null
  if(!data){
   data=decode(original)
   // A damaged row can leave valid JSON. Salvage valid rows, then recover
   // missing entries from a good copy. Empty lists count as intentional.
   const count=Array.isArray(original)?original.length:data?original.stars.length+original.solved.length:0
   const accepted=data?data.size-Number(data.has('last'))-Number(data.has('bookRef')):0
   if(!data||count>accepted){
    const other=decode(pending?shadow.value:shadow)
    if(data&&other){for(const [id,value] of other)if(!data.has(id))data.set(id,value)}
    else if(!data||!accepted)data=other
   }
  }
  if(!data){
   if(!recover){progressNotice(key,'本机学习记录无法读取，请使用之前导出的备份恢复。');return null}
   damagedProgress.set(key,[primary,copy])
   base=new Map()
   return new Map()
  }
  return data
 }
 function write(data){
  const text=JSON.stringify(encode(data))
  function put(k,v){
   try{
    if(localStorage.getItem(k)!==v)localStorage.setItem(k,v)
    return localStorage.getItem(k)===v
   }catch{return false}
  }
  const primary=put(key,text)
  let mirror=false
  if(primary)mirror=put(backup,text)
  else try{
   const before=localStorage.getItem(key)??null
   mirror=put(backup,before===null?text:JSON.stringify({pending:true,before,value:encode(data)}))
  }catch{}
  dirty=!primary&&!mirror
  progressNotice(key,dirty?failed:primary&&mirror?'':partial)
  if(!dirty){base=new Map(data);raw=primary&&mirror?text:null}
  return !dirty
 }
 // A failed write leaves the old baseline intact. The next save includes all
 // still-pending changes, including explicit deletions, rather than losing them.
 function update(local,commit=false,recover=false){
  const latest=read(recover)
  if(!latest){
   dirty=true
   return local
  }
  if(commit||dirty){
   for(const id of base.keys())if(!local.has(id))latest.delete(id)
   for(const [id,value] of local){
    if(base.has(id)&&JSON.stringify(base.get(id))===JSON.stringify(value))continue
    latest.delete(id);latest.set(id,value)
   }
   write(latest)
  }else{
   // On first load, upgrade an existing one-copy record or repair a damaged
   // primary. Do not allocate storage just by visiting an empty site.
   if(present){
    const text=JSON.stringify(encode(latest))
    if(text!==raw)write(latest)
    else base=new Map(latest)
   }else{base=new Map();raw=null}
  }
  return latest
 }
 return {update,ok:()=>!dirty}
}
const progressKinds=['stars','solved']
const storedGradeNumber=n=>Number.isInteger(n)&&n>=1&&n<=6?n:0
function savedEntries(data){
 if(!Array.isArray(data?.stars)||!Array.isArray(data?.solved))return null
 const entries=new Map()
 for(const kind of progressKinds){
  for(const id of data[kind]){
   if(typeof id==='string'&&byId.has(id))entries.set(kind+':'+id,storedGradeNumber(data.levels?.[kind]?.[id]))
  }
 }
 if(byId.has(data.last))entries.set('last',data.last)
 if(typeof data.bookRef==='string'&&/^(pep|bsd|sj|qd)-[1-6][a-d]-\d{1,4}$/.test(data.bookRef))entries.set('bookRef',data.bookRef)
 return entries
}
function savedPayload(entries){
 const data={stars:[],solved:[],levels:{stars:{},solved:{}},last:''}
 for(const [name,value] of entries){
  if(name==='last'||name==='bookRef'){data[name]=value;continue}
  const [kind,id]=name.split(':')
  data[kind].push(id)
  if(value)data.levels[kind][id]=value
 }
 return data
}
const studyStore=progressStore(savedKey,savedEntries,savedPayload)
let saved=savedPayload(studyStore.update(new Map()))
function save(recover=false){saved=savedPayload(studyStore.update(savedEntries(saved),true,recover))}
function savedLevel(kind,id){return saved.levels[kind]?.[id]||0}
function mark(id){
 if(saved.solved.includes(id))return
 saved.solved.push(id)
 saved.levels.solved[id]=storedGradeNumber(+paper.dataset.level)
 save()
}
function toggleSavedStar(id){
 const i=saved.stars.indexOf(id)
 if(i<0){saved.stars.push(id);saved.levels.stars[id]=storedGradeNumber(+paper.dataset.level)}
 else{saved.stars.splice(i,1);delete saved.levels.stars[id]}
 save()
}
function progressSnapshot(){
 syncProgress()
 return {version:1,saved:savedPayload(savedEntries(saved)),retries:retryPayload(retries)}
}
function mergeProgress(data){
 if(data?.version!==1||!Array.isArray(data.retries)||!Array.isArray(data.saved?.stars)||!Array.isArray(data.saved?.solved))throw Error('备份格式不正确')
 const additions=savedEntries(data.saved),mistakes=retryEntries(data.retries)
 syncProgress()
 const entries=savedEntries(saved)
 const stats={stars:0,solved:0,retries:0,stored:false}
 for(const [name,value] of additions){
  if(entries.has(name))continue
  entries.set(name,value)
  if(name.includes(':'))stats[name.split(':')[0]]++
 }
 for(const [key,row] of mistakes){
  if(retries.has(key))continue
  retries.set(key,row);stats.retries++
 }
 saved=savedPayload(entries)
 save(additions.size>0)
 restoreRetries(true,mistakes.size>0)
 stats.stored=studyStore.ok()&&retryLocal
 redrawProgress()
 return stats
}
function redrawProgress(){
 if(location.hash==='#retry'&&paper.classList.contains('retryPage')){
  retryUndo=null;retryQueue()
 }else if($('query')){
  if(mode)list()
  else refreshRecordCounts()
 }else if(cur){
  const button=paper.querySelector('[data-cmd="star"]')
  if(button)button.outerHTML=star()
 }
}
function syncProgress(){
 const previous=JSON.stringify([saved,retryPayload(retries)])
 saved=savedPayload(studyStore.update(savedEntries(saved)))
 restoreRetries()
 if(previous!==JSON.stringify([saved,retryPayload(retries)]))redrawProgress()
}
if(typeof window!=='undefined'){
 window.addEventListener('storage',event=>{
  if(event.key===null)damagedProgress.clear()
  if(event.key===null||[savedKey,retryStorage].some(k=>event.key===k||event.key===k+'-backup'))syncProgress()
 })
 window.addEventListener('pageshow',event=>{if(event.persisted)syncProgress()})
}
