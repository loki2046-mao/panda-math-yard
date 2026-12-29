// Offline only. Rebuild the problem from its generator, never store a child's input.
let retryLaunch=null,retryUndo=null,retryLocal=true
const retries=new Map()
function retryItems(){return Array.from(retries.values()).reverse()}
const mistakeStore=progressStore(retryStorage,retryEntries,retryPayload)
function retryPayload(rows){
 return Array.from(rows.values(),({kind,id,key,trial,params,step,fixed,level})=>({kind,id,key,trial,params,step,fixed,level}))
}
function saveRetries(){restoreRetries(true)}
function saveRetry(record,step){
 if(!record)return
 const old=retries.get(record.key)
 retries.delete(record.key)
 const level=record.kind==='train'||record.kind==='story'?2:Number(paper.dataset.level)||undefined
 retries.set(record.key,{...record,level,step:old?.step||step,fixed:false})
 retryUndo=null
 saveRetries()
}
function passRetry(key,independent){
 const row=retries.get(key)
 if(!row)return false
 if(independent)retries.delete(key)
 else retries.set(key,{...row,fixed:true})
 retryUndo=null
 saveRetries()
 return independent
}
// Repeated trials can cycle back to the exact same problem. Include the image for
// reading scales, clocks and quantities where the text is intentionally identical.
function retrySignature(m){
 const text=JSON.stringify([m.exerciseQ||m.q,m.a,m.choices,m.draw(0)])
 let hash=0
 for(let i=0;i<text.length;i++)hash=(Math.imul(hash,31)+text.charCodeAt(i))>>>0
 return hash.toString(36)
}
function lessonRecord(id,n,notes=false,model=null){
 const item=byId.get(id)
 if(!item?.make||!Number.isSafeInteger(n)||n<0||n>1000000||notes&&n!==0)return null
 const m=model||(notes?item.make(0):exercise(id,item.make(n)))
 const kind=notes?'notes':'lesson'
 return {id,kind,key:kind+'-'+id+'-'+retrySignature(m),trial:n,q:notes?m.q:m.exerciseQ||m.q}
}
function retryEntries(data){
 if(!Array.isArray(data))return null
 const entries=new Map()
 for(const r of data){
   if(!r||typeof r.key!=='string'||typeof r.step!=='string'||!/^(读数|拨钟|算式|选答案|答数|判断|填步骤|读题|列式|计算|看问法|数满座|接车厢)$/.test(r.step))continue
   try{
    const p=r.params
    const rec=r.kind==='lesson'||r.kind==='notes'?lessonRecord(r.id,r.trial,r.kind==='notes'):
     r.kind==='parking'?parkingRecord(p):r.kind==='story'?storyRecord(p?.index,r.trial,p?.swap):
     r.kind==='train'?trainRecord(r.trial):null
    if(rec&&rec.key===r.key)entries.set(rec.key,{...rec,level:storedGradeNumber(r.level)||undefined,step:r.step,fixed:r.fixed===true})
   }catch{}
 }
 return entries
}
function restoreRetries(commit=false,recover=false){
 const rows=mistakeStore.update(retries,commit,recover)
 if(rows!==retries){
  retries.clear()
  for(const [k,v] of rows)retries.set(k,v)
 }
 retryLocal=mistakeStore.ok()
}
function retryTitle(r){
 return r.kind==='story'?storyNames[r.params.index]:r.kind==='parking'?'停车场':r.kind==='train'?'怪兽小火车':byId.get(r.id).title
}
function retryRecordLevel(r){
 return r.level||(r.kind==='story'||r.kind==='train'?2:byId.get(r.id).grade)
}
function retryShortcut(){
 if(!retries.size)return ''
 const rows=retryItems().filter(r=>!grade||retryRecordLevel(r)===grade)
 const label=rows.length?retryTitle(rows[0]):'本年级暂无错题'
 const count=rows.length?rows.length+' 题':'全部 '+retries.size+' 题'
 return btn('mistakes',ic('reset')+'<b>再练一次</b><span>'+esc(label)+'</span><small>'+count+'</small>'+ic('next'),'retryShortcut','aria-label="错题回练，再练一次，'+gradeName(grade)+' '+rows.length+' 题"')
}
function retryLocale(){
 return retryLocal?'只记在这个浏览器里。':'浏览器没有保存成功，离开这一页可能会丢失记录。'
}
function retryQueue(){
 setLevel(retryGrade)
 cur=null;bookReturn='';fromHome=false;retryLaunch=null
 document.title='再练一次 · 会动的算式'
 paper.className='library yard retryPage'
 const groups=splitRecords(retryItems(),retryRecordLevel),rows=groups[retryGrade]
 const empty=retries.size?gradeName(retryGrade)+'暂时没有错题。点「全部」看看其他年级。':'都练完啦！'
 const entry=r=>'<li><div class="retryLabel"><strong>'+esc(retryTitle(r))+'</strong><span>'+esc(r.step)+(r.fixed?' · 已订正':'')+'</span></div><p>'+esc(r.q)+'</p><div class="retryOptions">'+
  btn('redo:'+r.key,'重做原题','retryGo')+btn('variant:'+r.key,ic('swap')+'换一道','retryDifferent')+
  btn('forget:'+r.key,'移出','retryForget','aria-label="移出'+esc(retryTitle(r))+'这道题"')+'</div></li>'
 paper.innerHTML='<div class="topline">'+btn('retryhome',ic('back')+'回首页','text')+'</div><h1>再练一次</h1>'+
  recordTabs(groups,retryGrade,'题')+
  '<p class="retryHow" role="status">'+(rows.length?'自己做对原题或同类新题，这一题就过关啦。':empty)+'</p>'+
  '<div role="status" id="retryUndo">'+(retryUndo?'已移出 '+retryUndo.length+' 题。'+btn('undoRetry','撤销','text'):'')+'</div>'+
  '<div class="retryList">'+recordGroups(groups,retryGrade,'题',items=>'<ol>'+items.map(entry).join('')+'</ol>')+'</div>'+
  (rows.length?'<details class="retrySettings"><summary>管理记录</summary><p>提示后改对的题会留在这里。'+retryLocale()+'</p>'+btn('emptyRetry','清空'+gradeName(retryGrade)+'回练记录','text')+'</details>':btn('retryhome','回去玩','retryGo'))
}
function changeRetries(action,key){
 if(action==='undoRetry'){
   for(const row of retryUndo||[])retries.set(row.key,row)
   retryUndo=null
 }else{
   retryUndo=action==='emptyRetry'?Array.from(retries.values()).filter(r=>!retryGrade||retryRecordLevel(r)===retryGrade):[retries.get(key)].filter(Boolean)
   for(const row of retryUndo)retries.delete(row.key)
 }
 saveRetries();retryQueue()
 $('retryUndo').scrollIntoView({block:'nearest'})
}
function retryRoute(hash){
 retryLaunch=null
 if(hash==='retry'){retryQueue();window.scrollTo(0,0);return null}
 const m=/^(redo|variant)-(.+)$/.exec(hash)
 if(!m)return hash
 const record=retries.get(m[2])
 if(!record){retryQueue();return null}
 retryLaunch={record,variant:m[1]==='variant'}
 bookReturn='';fromHome=false
 if(record.kind==='story'){playHome='#retry';return 'play-books-15'}
 if(record.kind==='train'){cur=null;openTrain(record,retryLaunch.variant);return null}
 return record.id
}
function retryMistake(label){
 state.missed=true
 const row=lessonRecord(cur.id,state.trial,false,state.ex)
 saveRetry(row,label)
 return retryLocal?' 已放进「再练一次」。':' 这页可以再练，关闭后可能丢失。'
}
function retryPracticePassed(){
 const own=lessonRecord(cur.id,state.trial,false,state.ex).key
 const independent=!state.missed&&!state.usedHint&&!state.sawDemo
 const existed=retries.has(own)||retries.has(state.retryOf)
 passRetry(own,independent)
 if(state.retryOf&&state.retryOf!==own)passRetry(state.retryOf,independent)
 if(!existed)return ''
 return independent?' 这题过关啦！':' 已订正，留到下次自己试。'
}
function openPractice(){
 if(!retryLaunch)return phase(1)
 const {record,variant}=retryLaunch
 if(record.kind==='notes'&&!variant)return phase(3)
 state.trial=record.trial
 state.ex=exercise(cur.id,cur.make(state.trial))
 if(variant)another()
 else phase(4)
 state.retryOf=record.key
}
function noteCheck(wrong,complete){
 const key=lessonRecord(cur.id,0,true,state.base)
 if(wrong){
   state.noteMiss=true
   saveRetry(key,wrong)
 }else if(complete)passRetry(key.key,!state.noteMiss&&!state.noteHelp)
}
