// Exercise the actual five generators and reading UI without launching a browser.
const assert=require('node:assert/strict'),vm=require('node:vm'),path=require('node:path'),fs=require('node:fs')
const {parseHTML}=require('linkedom')
const {window,document}=parseHTML('<html><body><main id="body"><h2 class="question"></h2><div id="host"></div></main></body></html>')
window.HTMLElement.prototype.scrollIntoView=function(){}
window.HTMLElement.prototype.select=function(){}
const byId=new Map(),misses=[],passes=[],host=document.getElementById('host')
const api={byId,document,state:{},query:'',playHome:'',retryLaunch:null,retryLocal:true,
 add(id,grade,domain,title,tags,make){byId.set(id,{make})},
 esc:String,$:id=>document.getElementById(id),
 saveRetry(record,step){misses.push({record,step})},
 passRetry(key,ok){passes.push([key,ok])}}
const source=['pep12','relations','read-together'].map(n=>fs.readFileSync(path.join(__dirname,'../../school',n+'.js'),'utf8')).join('\n')
vm.runInNewContext(source+'\nthis.ids=readingIds',api)
const {readingLab,storyRecord,storyAt,storyVariant}=api
const find=selector=>host.querySelector(selector),click=selector=>find(selector).click()
function open(record,variant=false){
 passes.length=misses.length=0
 api.retryLaunch=record?{record,variant}:null
 readingLab(host)
}
function pick(correct){click('[data-read-pick="'+Number(correct)+'"]')}
function solveChoices(s){pick(s.variant);pick(s.opFirst??s.variant)}
function submit(s,ans=s.result,full=s.q,left=s.rest){
 if(s.kind==='boxes'){
  find('[data-full]').value=String(full)
  find('[data-left]').value=String(left)
 }
 find('[data-final]').value=String(ans)
 find('form').onsubmit({preventDefault(){}})
}
for(const params of [[-1,0,false],[5,0,true],[0,-1,false],[1,1.2,true],[2,2,'0'],['2',1,true],[1,Infinity,false],[2,null,true]])assert.equal(storyRecord(...params),null)
const keys=new Set()
for(let i=0;i<5;i++)for(const swap of [false,true])for(let n=0;n<(i===2?3:4);n++){
 const s=storyAt(i,n,swap),record=storyRecord(i,n,swap)
 assert.equal(record.q,s.question)
 assert(!keys.has(record.key));keys.add(record.key)
 assert.deepEqual(storyRecord(i,n+(i===2?3:4),swap),record)
 open(record)
 assert.equal(find('.storyText').textContent,s.question)
 pick(!s.variant);assert.equal(misses[0].step,'读题')
 assert(!find('.readSaved').hidden)
 pick(s.variant);pick(!(s.opFirst??s.variant));pick(s.opFirst??s.variant)
 assert.equal(misses[1].step,'列式')
 submit(s,'');submit(s,'x');assert.equal(misses.length,2)
 if(s.kind==='boxes'){
  submit(s,'',s.q+1,'');assert.equal(misses.length,2)
  submit(s,s.result,s.q+1);assert.equal(misses.at(-1).step,'计算')
  submit(s,s.result,s.q,s.rest+1);assert.equal(misses.at(-1).step,'计算')
  submit(s,s.variant?s.q:s.q+1);assert.equal(misses.at(-1).step,'看问法')
 }else{
  submit(s,s.result+5);assert.equal(misses.at(-1).step,'计算')
 }
 for(const miss of misses)assert.deepEqual(miss.record,record)
 submit(s)
 assert.deepEqual(passes,[[record.key,false]])
 open(record);solveChoices(s);submit(s);assert.deepEqual(passes,[[record.key,true]])
 const trial=storyVariant(i,n,swap),other=storyAt(i,trial,swap),changed=storyRecord(i,trial,swap)
 assert.notEqual(s.result,other.result)
 assert.equal(other.variant,s.variant);assert.equal(other.more,s.more)
 open(record,true)
 assert.equal(find('.storyText').textContent,other.question)
 solveChoices(other);submit(other)
 assert.deepEqual(passes,[[changed.key,true],[record.key,true]])
 passes.length=0
 click('[data-read-swap]')
 const opposite=storyAt(i,trial,!swap)
 solveChoices(opposite);submit(opposite)
 assert.deepEqual(passes,[[storyRecord(i,trial,!swap).key,true]])
 open(record,true);click('[data-read-hint]');solveChoices(other);submit(other)
 assert.deepEqual(passes,[[changed.key,false],[record.key,false]])
 assert.equal(misses.length,0)
}
assert.equal(keys.size,38)
for(const i of [2,3]){
 const record=storyRecord(i,0,false),s=storyAt(i,0,false)
 open(record);solveChoices(s);submit(s,i===2?s.q:s.result-s.a)
 assert.equal(misses[0].step,'看问法')
 submit(s);assert.deepEqual(passes,[[record.key,false]])
}
open(storyRecord(2,0,false),true);click('[data-story="3"]')
const teams=storyAt(3,0,false)
solveChoices(teams);submit(teams)
assert.deepEqual(passes,[[storyRecord(3,0,false).key,true]])
open(storyRecord(1,0,false),true);click('[data-read-new]')
const boats=storyAt(1,2,false)
solveChoices(boats);submit(boats)
assert.deepEqual(passes,[[storyRecord(1,2,false).key,true]])
api.cur={id:'r-ceil'}
const lesson=byId.get(api.cur.id).make(0)
api.readingHelper(lesson)
const box=document.querySelector('.readHelper')
assert(!api.state.usedHint)
box.open=true;box.ontoggle()
assert(api.state.usedHint)
box.querySelector('[data-read-pick="0"]').click()
assert.equal(misses.length,0)
// Exercise the real save, restore and launch path too. Never open browser storage.
const storage=new Map()
function mount(disabled=false){
 const ctx={...api,localStorage:{
  setItem(k,v){if(disabled)throw Error('disabled');storage.set(k,v)},
  getItem(k){return storage.get(k)}}}
 const retry=['progress','retry'].map(n=>fs.readFileSync(path.join(__dirname,'../../school/'+n+'.js'),'utf8')).join('\n')
 vm.runInNewContext(source+'\n'+retry+'\nrestoreRetries()',ctx)
 return ctx
}
const original=storyRecord(2,0,false)
let live=mount()
live.query='装糖果';live.readingLab(host)
pick(false);pick(false)
assert.equal(live.retryItems().length,1)
live=mount()
assert.equal(live.retryItems()[0].q,original.q)
assert.equal(live.retryRoute('redo-'+original.key),'play-books-15')
live.readingLab(host);click('[data-read-hint]')
solveChoices(storyAt(2,0,false));submit(storyAt(2,0,false))
assert(live.retryItems()[0].fixed)
live=mount()
assert.equal(live.retryRoute('variant-'+original.key),'play-books-15')
live.readingLab(host)
const variant=storyAt(2,1,false)
assert.equal(find('.storyText').textContent,variant.question)
solveChoices(variant);submit(variant)
assert.equal(mount().retryItems().length,0)
live=mount(true);live.query='装糖果';live.readingLab(host);pick(false)
assert.match(find('.readSaved').textContent,/可能会丢失/)
console.log('OK · 38 个故事问法，原题、换数、改答、提示、切换与随题帮助')
