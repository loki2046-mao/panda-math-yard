// Only memory storage, no browser, files, network, or access to real learners.
'use strict'
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict')
const {parseHTML}=require('linkedom')
const source=['progress','retry'].map(n=>fs.readFileSync(path.join(__dirname,'../../school',n+'.js'),'utf8')).join('\n')
const program=new vm.Script(source+`
restoreRetries()
globalThis.actions={mark,toggleSavedStar,mergeProgress,progressSnapshot,savedLevel,saveRetry,passRetry,
 last:id=>{saved.last=id;save()},state:()=>saved,rows:retryItems,exportNow:()=>JSON.stringify(progressSnapshot())}
`)
const K='math-yard-local-1',R='math-yard-retry-1',mirror=k=>k+'-backup'
const lessonIds=['one','two','three','four','five','six','chicken']
function session(storage,muted=new Set()){
 const {document}=parseHTML('<html><body><main id="paper" data-level="2"></main></body></html>')
 const events={},$=id=>document.getElementById(id)
 const ctx={document,$,window:{addEventListener:(event,listener)=>events[event]=listener},location:{hash:''},
  localStorage:{getItem(k){if(muted.has('blocked'))throw Error('disabled');return storage.get(k)??null},
    setItem(k,v){if(muted.has('all')||muted.has(k))throw Error('full');storage.set(k,v)}},
  byId:new Map(lessonIds.map(id=>[id,{}])),paper:$('paper'),cur:null,trainRecord:train}
 program.runInNewContext(ctx)
 return {...ctx.actions,events,$,level(n){ctx.paper.dataset.level=String(n)}}
}
function train(n){return n>=0&&n<2?{id:'train',kind:'train',key:'train-'+n,trial:n,q:'private display only'}:null}
const row=n=>({id:'train',kind:'train',key:'train-'+n,trial:n,step:'接车厢',fixed:false})
const initial=new Map([[K,JSON.stringify({stars:['chicken'],solved:['one'],last:'two',bookRef:'pep-1c-92'})],[R,JSON.stringify([row(0)])]])
const arr=a=>Array.from(a)
const storage=new Map(initial)
const a=session(storage),b=session(storage)
assert.equal(a.state().bookRef,'pep-1c-92')
assert.equal(a.savedLevel('stars','chicken'),0)
assert.equal(storage.get(K),storage.get(mirror(K)))
assert.equal(storage.get(R),storage.get(mirror(R)))
// No event yet: older tab A removes the same item B has not seen removed.
// Independent edits to different types and lessons must all stick.
a.toggleSavedStar('chicken')
a.toggleSavedStar('two')
a.passRetry('train-0',true)
b.level(6);b.mark('six');b.toggleSavedStar('six')
b.saveRetry(train(1),'数满座')
a.last('two')
const c=session(storage)
assert.deepEqual(arr(c.state().stars),['two','six'])
assert.deepEqual(arr(c.state().solved),['one','six'])
assert.deepEqual(arr(c.rows()).map(r=>r.key),['train-1'])
assert.equal(c.savedLevel('stars','two'),2)
assert.equal(c.savedLevel('solved','six'),6)
assert.equal(c.savedLevel('stars','six'),6)
a.events.storage({key:R})
assert.equal(a.rows()[0].key,'train-1')
b.passRetry('train-1',false)
c.events.pageshow({persisted:true})
assert(c.rows()[0].fixed)
assert.doesNotMatch(c.exportNow(),/private|question|answer/)
const transfer=c.progressSnapshot()
transfer.saved.stars.push('two','<input>','unknown')
transfer.saved.levels.stars.two=5
transfer.saved.secret='inadmissible'
transfer.retries.push({...row(0),work:'inadmissible',q:'inadmissible'})
const g=session(new Map())
g.toggleSavedStar('two')
assert.deepEqual({...g.mergeProgress(transfer)},{stars:1,solved:2,retries:2,stored:true})
assert.deepEqual({...g.mergeProgress(transfer)},{stars:0,solved:0,retries:0,stored:true})
assert.equal(g.savedLevel('stars','two'),2)
assert.doesNotMatch(g.exportNow(),/inadmissible|unknown|input|private/)
assert.throws(()=>g.mergeProgress({version:2,saved:{stars:[],solved:[]},retries:[]}))
// Repair a missing primary and damaged mirror. Neither silently erases work.
storage.delete(K);storage.set(R,'bad')
const restored=session(storage)
assert.equal(restored.state().stars.length,2)
assert(restored.rows()[0].fixed)
storage.set(mirror(K),'bad');storage.set(mirror(R),'bad')
session(storage)
for(const key of [K,R])assert.equal(storage.get(key),storage.get(mirror(key)))
const quota=new Set(['all']),fail=session(storage,quota)
fail.toggleSavedStar('four');fail.saveRetry(train(0),'接车厢')
assert.match(fail.$('progressNotice').textContent,/没能保存/)
assert(fail.progressSnapshot().saved.stars.includes('four'))
quota.clear()
fail.events.pageshow({persisted:true})
assert.equal(fail.$('progressNotice'),null)
assert(session(storage).state().stars.includes('four'))
assert.equal(session(storage).rows().length,2)
for(const blocked of [[K,R],[mirror(K),mirror(R)]]){
 const oneCopy=new Map(storage),q=session(oneCopy,new Set(blocked))
 q.toggleSavedStar('four');q.passRetry('train-0',true)
 assert.match(q.$('progressNotice').textContent,/只存好了一份/)
 assert(!session(oneCopy).state().stars.includes('four'))
 assert.equal(session(oneCopy).rows().length,1)
}
const bad=new Map([K,mirror(K),R,mirror(R)].map(k=>[k,'{{bad']))
const damaged=session(bad)
assert.match(damaged.$('progressNotice').textContent,/无法读取/)
assert(damaged.mergeProgress(transfer).stored)
assert.equal(session(bad).state().stars.length,2)
assert.equal(session(bad).rows().length,2)
const blocked=session(new Map(),new Set(['blocked']))
assert(!blocked.mergeProgress(transfer).stored)
assert.equal(blocked.progressSnapshot().saved.stars.length,2)
assert.match(blocked.$('progressNotice').textContent,/没能保存/)
// Valid JSON with a broken row must not wipe a good copy. Conversely, an
// intentionally emptied list must never be repopulated from a stale copy.
const brokenRows=new Map(initial)
session(brokenRows)
brokenRows.set(K,JSON.stringify({stars:[null],solved:['one']}))
brokenRows.set(R,JSON.stringify([{bad:true}]))
assert.deepEqual(arr(session(brokenRows).state().stars),['chicken'])
assert.equal(session(brokenRows).rows().length,1)
brokenRows.set(R,'[]')
assert.equal(session(brokenRows).rows().length,0)
assert.equal(brokenRows.get(mirror(R)),'[]')
brokenRows.delete(R)
assert.equal(session(brokenRows).rows().length,0)
const cleared=session(brokenRows)
brokenRows.clear()
cleared.events.storage({key:null})
assert.equal(cleared.state().stars.length,0)
assert.equal(brokenRows.size,0)
console.log('OK · legacy/grade migration, tab deltas, second-copy repair, blocked storage, merge, cleanup, privacy')
