// Offline checks against the built HTML. PREVIEW=1 selects the local candidate.
'use strict'
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const assert=require('node:assert/strict')
const {parseHTML}=require('linkedom')
const file=process.env.PREVIEW?'.local/preview.html':'release/会动的算式·小学数学.html'
const code=fs.readFileSync(path.resolve(__dirname,'../..',file),'utf8').split('<script>')[1].split('</script>')[0]
assert.match(code,/\bretryItems\b/,'Build with lesson replay support first: '+file)
const storage=new Map()
const program=new vm.Script(code.slice(0,code.lastIndexOf('route()'))+
 'route();globalThis.get={route,all,phase,paint,retryItems,read:()=>state,id:()=>cur?.id};})();')
function load(){
 const {document,window}=parseHTML('<html lang="zh"><body><main id="paper"></main></body></html>')
 window.HTMLElement.prototype.scrollIntoView=()=>{}
 window.HTMLTextAreaElement.prototype.setSelectionRange=()=>{}
 const location=new URL('file:///math.html')
 const history={state:null,scrollRestoration:'auto',back(){location.hash=''},
  replaceState(v,_,url){this.state=v;if(url!=null)location.href=new URL(url,location).href}}
 const host={innerWidth:375,innerHeight:812,scrollY:0,scrollTo(){},addEventListener(){}}
 const api={document,location,history,window:host,innerHeight:host.innerHeight,clearTimeout,setTimeout,performance,
  localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)},
  matchMedia:()=>({matches:true}),requestAnimationFrame(){return 1},cancelAnimationFrame(){}}
 program.runInNewContext(api)
 const one=selector=>{const el=document.querySelector(selector);assert(el,'Not found: '+selector);return el}
 const tap=cmd=>one('[data-cmd="'+cmd+'"]').click()
 function input(selector,text){
  const el=one(selector)
  el.value=String(text)
  el.dispatchEvent(new window.Event('input',{bubbles:true}))
 }
 function go(hash){location.hash=hash;api.get.route()}
 return {...api.get,tap,input,go}
}
let app=load()
const ids=Array.from(app.all,m=>m.id).filter(id=>id!=='chicken')
assert.equal(ids.length,464)
const summary={numbers:0,choices:0,dials:0,readbacks:0,blanks:0,hints:0,variants:0}
const kind=m=>m.checkDial?(m.readback?'readbacks':'dials'):m.choices?'choices':'numbers'
const signature=m=>JSON.stringify([m.q,m.exerciseQ,m.a,m.choices,m.draw(0)])
function empty(){assert.equal(app.retryItems().length,0,'Unexpected pending exercise')}
function pending(key){
 const list=app.retryItems()
 assert.equal(list.length,1,'Expected one pending exercise')
 if(key!=null)assert.equal(list[0].key,key,'Original exercise lost')
 return list[0]
}
function submit(right){
 const s=app.read(),m=s.ex
 if(m.checkDial){
  const target=m.laboratoryTime(m.steps.length-1)
  app.paint(right?target:target-1)
  assert.equal(m.checkDial(s.test),right)
  if(m.readback)app.input('#answer',m.a)
 }else if(m.choices){
  const i=m.choices.findIndex(x=>(String(x)===String(m.a))===right)
  assert(i>=0,'No distinct choice')
  app.tap('pick:'+i)
 }else{
  const answer=String(m.a)
  const offByOne=answer.replace(/^(-?)(\d+)/,(_,sign,n)=>sign+(Number(n)+1))
  assert.notEqual(offByOne,answer)
  app.input('#answer',right?answer:offByOne)
 }
 app.tap('check')
 assert.equal(!!app.read().passed,right,'Incorrect grading of '+m.q)
}
function open(record,variant=false){
 app.go('#retry')
 app.tap((variant?'variant:':'redo:')+record.key)
 app.route()
 const s=app.read()
 assert.equal(app.id(),record.id)
 assert.equal(s.page,4,'Should open the exercise')
 assert(!s.passed&&!s.sawDemo&&!s.hints&&!s.answer&&!s.work&&s.chosen==null,'Replay revealed a previous answer')
 if(!variant)assert.equal(s.trial,record.trial)
 pending(record.key)
 return signature(s.ex)
}
function miss(id,change=false){
 empty()
 app.go('#'+id)
 app.phase(4)
 if(change)app.tap('again')
 const {ex,trial}=app.read()
 if(!ex.checkDial||ex.readback){
  if(ex.readback)app.paint(ex.laboratoryTime(ex.steps.length-1))
  app.tap('check')
  assert(!app.read().passed)
  empty()
  summary.blanks++
 }
 const original=signature(ex)
 submit(false)
 const record=pending()
 assert.equal(record.kind,'lesson')
 assert.equal(record.id,id)
 assert.equal(record.trial,trial)
 assert.equal(record.q,ex.exerciseQ||ex.q)
 assert(record.key&&record.step,'Incomplete retry record')
 submit(true)
 pending(record.key)
 return {record,original}
}
for(const id of ids){
 try{
  const {record,original}=miss(id)
  summary[kind(app.read().ex)]++
  if(id==='r-ceil')app=load() // only browser-local storage survives
  assert.equal(open(record),original,'Question, choices, answer or drawing changed')
  submit(true)
  empty()
 }catch(e){console.error('Original replay failed:',id);throw e}
}
for(const id of ['r-ceil','n-compare','l-hours','l-minutes','l-day']){
 try{
  const {record,original}=miss(id,true)
  assert(record.trial>1)
  assert.equal(open(record),original)
  for(let i=0;i<app.read().ex.steps.length;i++)app.tap('hint')
  assert.equal(app.read().hints,0,'Expected the last tap to hide hints')
  submit(true)
  pending(record.key)
  summary.hints++
  assert.notEqual(open(record,true),original,'Variant repeated the original exercise')
  submit(true)
  empty()
  summary.variants++
 }catch(e){console.error('Hint or variant failed:',id);throw e}
}
app.go('#l-day')
app.phase(4)
const day=app.read().ex
app.paint(day.laboratoryTime(day.steps.length-1))
app.input('#answer',day.a-12)
app.tap('check')
const readback=pending()
assert.equal(readback.step,'读数')
assert(!app.read().passed)
app.input('#answer',day.a)
app.tap('check')
assert(app.read().passed)
pending(readback.key)
open(readback)
submit(true)
empty()

// A valid answer and an incorrect equation are a different failure case.
app.go('#n-bridge')
app.phase(4)
app.input('#work','2+3=6')
empty()
app.input('#answer',app.read().ex.a)
app.tap('check')
const equation=pending()
assert.equal(equation.step,'算式')
app.input('#work','2+3=5')
app.tap('check')
assert(app.read().passed)
pending(equation.key)
open(equation)
app.tap('explain')
app.tap('retry')
submit(true)
pending(equation.key)
open(equation)
submit(true)
empty()

// The original 14 sweets question in the notebook tests a judgement and a remainder.
function notebook(judge,rest){
 const cp=app.read().base.checkpoint
 app.tap('why:'+cp.choices.findIndex(v=>(v===cp.answer)===judge))
 for(const [k,value] of [['1',3],['1r',rest],['2',4]])app.input('[data-step="'+k+'"]',value)
 app.tap('verify')
}
for(const mistake of ['判断','填步骤']){
 app.go('#r-ceil')
 app.phase(3)
 app.tap('verify')
 empty()
 notebook(mistake!=='判断',mistake==='填步骤'?1:2)
 const note=pending()
 assert.equal(note.kind,'notes')
 assert.equal(note.step,mistake)
 notebook(true,2)
 pending(note.key)
 app.go('#retry')
 app.tap('redo:'+note.key)
 app.route()
 assert.equal(app.read().page,3)
 notebook(true,2)
 empty()
}

// Two trials in a single lesson must survive a reload as separate problems.
// A second wrong submission on the same trial must not duplicate its entry.
app.go('#r-ceil')
app.phase(4)
app.input('#work','70621+81033=151654')
app.input('#answer','931523')
app.tap('check')
const first=pending()
app.tap('check')
pending(first.key)
app.tap('again')
submit(false)
assert.equal(app.retryItems().length,2)
const second=app.retryItems().find(r=>r.key!==first.key)
assert(second&&second.trial!==first.trial)
for(const value of storage.values())assert.doesNotMatch(value,/70621\+81033|931523/,'Raw input persisted')
for(const row of JSON.parse(storage.get('math-yard-retry-1'))){
 for(const key of ['q','a','answer','work','chosen'])assert(!Object.hasOwn(row,key),'Unexpected saved field: '+key)
}
app=load()
app.tap('mistakes')
app.route()
function both(){
 assert.deepEqual(Array.from(app.retryItems(),r=>r.key).sort(),[first.key,second.key].sort())
}
both()
app.tap('forget:'+first.key)
pending(second.key)
app.tap('undoRetry')
both()
app.tap('emptyRetry')
empty()
app.tap('undoRetry')
both()
app.tap('emptyRetry')
app=load()
empty()
console.log({file,lessons:ids.length,...summary,readbackError:true,equation:true,demo:true,notes:true,reload:true,queue:true})
