// Node + the workspace's existing linkedom. No browser, network, screenshots or build.
// Run from the project root: node checks/original-flow.cjs (PREVIEW=1 for .local).
// The HTML scripts run unmodified. Only browser primitives such as the clock, SVG
// transform, text selection and focus are simulated. No layout engine is involved.
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const {parseHTML} = require('linkedom')
const read = file => fs.readFileSync(path.resolve(__dirname, '..', file), 'utf8')
const standalone = read('release/鸡兔同笼·会动的算式.html')
const school = read(process.env.PREVIEW ? '.local/preview.html' : 'release/会动的算式·小学数学.html')
const stats = {equations:0, explainedTerms:0, animations:0, keyboardCorrections:0, transitions:0, parkingVariants:0, questionChanges:0}
const {window:dom} = parseHTML('<html></html>')
const getter = (p,k,get) => Object.defineProperty(p,k,{configurable:true,get})
getter(dom.HTMLElement.prototype,'clientWidth',function(){return this.ownerDocument.stageWidth})
getter(dom.HTMLInputElement.prototype,'valueAsNumber',function(){return +this.value})
getter(dom.HTMLTextAreaElement.prototype,'maxLength',function(){return Number(this.getAttribute('maxlength'))})
dom.HTMLElement.prototype.scrollIntoView = function(){this.ownerDocument.lastScroll=this}
dom.HTMLElement.prototype.focus = function(){this.ownerDocument.activeElement=this}
Object.assign(dom.HTMLTextAreaElement.prototype,{
  selectionStart:0, selectionEnd:0,
  setSelectionRange(start,end){
    assert(start>=0 && end>=start && end<=this.value.length)
    this.selectionStart=start
    this.selectionEnd=end
  },
  setRangeText(insert,start,end,mode){
    assert.equal(mode,'end')
    this.value=this.value.slice(0,start)+insert+this.value.slice(end)
    this.setSelectionRange(start+insert.length,start+insert.length)
  }
})
dom.SVGElement.prototype.setPointerCapture = function(id){this.captured=id}
dom.SVGElement.prototype.getScreenCTM = function(){
  const inverseScale=+this.getAttribute('viewBox').split(' ')[2]/this.ownerDocument.stageWidth
  return {inverse:()=>inverseScale}
}
class Point {
  constructor(x,y){this.x=x;this.y=y}
  matrixTransform(scale){return new Point(this.x*scale,this.y*scale)}
}

function load(html,{hash='',width=800,reduced=true,parent}={}){
  const [markup,block]=html.split('<script>')
  const code=block.split('</script>')[0]
  const {document}=parseHTML(markup.replace(/<style>[\s\S]*?<\/style>/,'')+'</body></html>')
  document.stageWidth=width
  let now=10,id=0
  const listeners=new Map(),frames=new Map(),timers=new Map(),storage=new Map(),random=[]
  const api={
    document,parent,location:{hash},history:{},scrollY:0,innerHeight:768,scrollTo(){},
    Event:dom.Event, DOMPoint:Point, getComputedStyle:()=>({lineHeight:'24px'}),
    performance:{now:()=>now}, Math:Object.create(Math),
    matchMedia:q=>({matches:q.includes('coarse')?width<550:reduced}),
    localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},
    addEventListener(name,fn){if(!listeners.has(name))listeners.set(name,[]);listeners.get(name).push(fn)},
    requestAnimationFrame(fn){frames.set(++id,fn);return id},
    cancelAnimationFrame(key){frames.delete(key)},
    setTimeout(fn){timers.set(++id,fn);return id},clearTimeout(key){timers.delete(key)}
  }
  api.Math.random=()=>{assert(random.length,'Unexpected random draw');return random.shift()}
  api.window=api
  vm.runInNewContext(code,api,{filename:html===school?'school.html':'original.html'})
  const emit=(name,evt={})=>listeners.get(name)?.forEach(fn=>fn(evt))
  const one=selector=>{const el=document.querySelector(selector);assert(el,'Missing '+selector);return el}
  const all=selector=>Array.from(document.querySelectorAll(selector))
  const event=(el,type,extra={})=>{
    const e=Object.assign(new dom.Event(type,{bubbles:true,cancelable:true}),extra)
    el.dispatchEvent(e)
    return e
  }
  const click=(el,pointerType=width<550?'touch':'mouse')=>{
    assert(!el.disabled,'Disabled button '+el.textContent)
    event(el,'click',{detail:1,pointerType})
  }
  const act=name=>click(one('[data-act="'+name+'"]'))
  const field=name=>one('[data-wh="'+name+'"]')
  const press=(name,pointer)=>click(field(name),pointer)
  function type(name,text){
    const el=field(name)
    el.value=String(text)
    el.setSelectionRange?.(el.value.length,el.value.length)
    event(el,'input')
  }
  const key=(el,key='Enter',extra={})=>event(el,'keydown',{key,...extra})
  function tick(){
    now+=140
    for(const [id,f] of [...frames]){frames.delete(id);f(now);stats.animations++}
    for(const [id,f] of [...timers]){timers.delete(id);f()}
  }
  function drain(){let count=0;while(frames.size||timers.size){assert(++count<500,'Animation never finished');tick()}}
  return {document,one,all,event,click,act,field,press,type,key,tick,drain,emit,api,storage,random}
}

function originalLesson(app){
  const {one,all,act,click,key,event,drain,tick,document}=app
  const counts=(n,crossed=0)=>{
    drain()
    assert.equal(all('#drawing use[href="#hen"]').length,8-n)
    assert.equal(all('#drawing use[href="#hare"]').length,n)
    assert.equal(all('#drawing circle[fill="#4956da"]').length,16)
    assert.equal(all('#drawing circle[fill="#fb5b39"]').length,2*n+crossed)
    assert.equal(all('[data-pet]').length,8)
    assert.equal(!!all('#counts .ok').length,n===3)
  }
  counts(0)
  for(const [i,k] of [0,7,2,4].entries()){
    const target=one('[data-pet="'+k+'"]')
    if(i===1)key(target,' ');else click(target)
    counts(i+1)
  }
  assert.match(one('#counts').textContent,/多了 2 条腿/)
  click(one('[data-pet="4"]'));counts(3,2)
  act('undo');counts(4);act('undo');counts(3)
  assert.match(one('#traces').textContent,/16 → 18 → 20 → 22/)
  act('reset');counts(0);assert(one('#undo').disabled)
  act('group')
  assert.equal(all('[data-pair]').length,3)
  assert.equal(all('[data-spot]').length,8)
  const viewWidth=+one('#scene').getAttribute('viewBox').split(' ')[2]
  const scale=document.stageWidth/viewWidth
  const center=rect=>['x','y'].map((v,i)=>(+rect.getAttribute(v)+(+rect.getAttribute(i?'height':'width')/2))*scale)
  function drag(pair,dest,cancel=false){
    const scene=one('#scene'), source=one('[data-pair="'+pair+'"]')
    const from=center(source), to=dest<0?[-10,-10]:dest==null?from:center(one('[data-spot="'+dest+'"]'))
    const point=([clientX,clientY])=>({clientX,clientY,pointerType:'touch',pointerId:31,button:0})
    event(source,'pointerdown',point(from));assert.equal(scene.captured,31)
    event(scene,'pointermove',{...point(to),pointerId:33})
    event(scene,'pointermove',point(to))
    event(scene,cancel?'pointercancel':'pointerup',point(to))
  }
  drag(0,-1);assert.match(one('#caption').textContent,/把红点放在小鸡/)
  drag(1,0,true);assert.equal(all('[data-pair]').length,3)
  drag(1,0);drain()
  drag(0,0);assert.match(one('#caption').textContent,/已经有 4 条腿/)
  assert.equal(all('[data-pair]').length,2)
  drag(2,7);drain()
  act('unpair');assert.equal(all('[data-pair]').length,2)
  drag(2,null)
  key(one('[data-pair="0"]'))
  drain()
  assert.match(one('#caption').textContent,/补给 3 只兔/)
  assert.equal(all('#drawing use[href="#hare"]').length,3)
  assert.equal(all('[data-pair]').length,0)
  act('next');drain();assert.match(one('#drawing').textContent,/还剩 5 只/)
  act('part3');act('manual');assert.equal(all('[data-pair]').length,3)
  for(const j of [1,2,0])drag(j,null)
  drain();assert.match(one('#manual').textContent,/再分一次/)
  act('manual');assert.equal(all('[data-pair]').length,3)
  act('manual');drain();assert.match(one('#caption').textContent,/补给 3 只兔/)
  act('part0');act('again');tick();tick();act('play')
  assert.equal(one('#play').getAttribute('aria-label'),'播放')
  const scrub=one('#scrub');scrub.value='500';event(scrub,'input')
  assert.equal(scrub.getAttribute('aria-valuetext'),'50%')
  const flow=one('#flow');flow.checked=true;event(flow,'change');drain()
  assert.equal(one('.here').dataset.act,'part4')
  act('next');drain()
  const formulas=['8×2＝16（条）','22−16＝6（条）','4−2＝2（条）','6÷2＝3（只）','8−3＝5（只）','5+3＝8（个）','5×2＋3×4＝22（条）']
  assert.deepEqual(all('.line b').map(b=>b.textContent.replace(/\s/g,'')),formulas)
  assert.match(one('#reply').textContent,/鸡有 5 只，兔有 3 只/)
  act('quick');assert(all('.hiddenline').length);act('quick');assert.equal(all('.hiddenline').length,0)
  for(const [i,f] of formulas.entries()){
    act('read'+i);drain()
    assert(one('.bookline').textContent.replace(/\s/g,'').includes(f))
    assert.equal(all('[data-number]').length,3)
    const messages=new Set()
    for(const n of [0,1,2]){
      const digit=one('[data-number="'+n+'"]')
      if(n===1)key(digit);else click(digit)
      const message=one('#caption').textContent
      assert(message && message===one('#spoken').textContent)
      messages.add(message)
      assert.doesNotMatch(one('#drawing').innerHTML,/NaN|undefined|Infinity/)
    }
    assert.equal(messages.size,3);stats.explainedTerms+=3;stats.equations++
    act('page3')
  }
  act('page4')
}

function answer(app,bikes,cars){
  app.type('bikes',bikes);app.type('cars',cars);app.press('submit')
}
function exerciseKeyboard(app,touch){
  const {field,press,all,key,type,event,click,document}=app
  const pad=all('.wh-keypad button')
  assert.equal(pad.length,19)
  const t=field('work'), draft=field('draft')
  const write=s=>{
    for(const unit of s){
      const btn=pad.find(b=>b.textContent===({'\n':'换行','\b':'退格'}[unit]||unit))
      assert(btn,unit)
      click(btn,touch?'touch':'mouse')
    }
  }
  const selected=()=>t.value.slice(t.selectionStart,t.selectionEnd)
  const sample='12×2＝24\n38−24＝14\n4−2＝2\n14÷2＝7\n12−7＝5'
  assert(draft.open)
  press('math');assert.match(field('mathmsg').textContent,/可以在这里/)
  write('12×2＝25\b4\n38−24＝14\n4−2＝2\n14÷2＝7\n12−7＝5')
  assert.equal(t.value,sample)
  assert.equal(t===document.activeElement,!touch)
  press('math');assert.match(field('mathmsg').textContent,/5 行等式两边相等/)
  answer(app,5,7);field('new')
  write('\b6');assert.equal(all('[data-wh=new]').length,0)
  assert.equal(field('mathmsg').textContent,'')
  draft.open=false
  press('submit');assert(draft.open)
  assert.match(field('mathmsg').textContent,/第 5 行/)
  assert.equal(selected(),'12−7＝6')
  assert.equal(t===document.activeElement,!touch)
  write('12−7＝5');assert.equal(t.value,sample);stats.keyboardCorrections++
  for(const [j,row] of sample.split('\n').entries()){
    const bad=row+'0'
    type('work',sample.replace(row,bad))
    press('math')
    assert.equal(selected(),bad)
    assert(field('mathmsg').textContent.includes('第 '+(j+1)+' 行'))
    write(row)
    assert.equal(t.value,sample);stats.keyboardCorrections++
  }
  type('work','\n12×2＝24；14÷0＝7')
  press('submit')
  assert.match(field('mathmsg').textContent,/除数不能是 0/)
  assert.equal(selected(),'14÷0＝7')
  write('14÷2＝7')
  assert.equal(t.value,'\n12×2＝24；14÷2＝7')
  press('math');assert.match(field('mathmsg').textContent,/2 道等式两边相等/)
  stats.keyboardCorrections++
  type('work','12×＝24');t.setSelectionRange(3,3);write('2')
  assert.equal(t.value,'12×2＝24')
  type('work','1'.repeat(550));write('2')
  assert.equal(t.value.length,550)
  assert.match(field('mathmsg').textContent,/草稿写满/)
  t.setSelectionRange(0,1);write('2');assert.equal(t.value[0],'2')
  write('\b');assert.equal(t.value.length,549)
  type('work','😀');write('\b');assert.equal(t.value,'')
  write('（5＋7）×2＝24')
  press('math');assert.match(field('mathmsg').textContent,/1 行等式两边相等/)
  type('work','  12x2=24\n说明')
  press('math');assert.match(field('mathmsg').textContent,/1 行.*读不懂/)
  press('again')
  assert.equal(field('work').value,'')
  press('submit');assert.equal(document.activeElement,field('bikes'))
  assert.match(field('result').textContent,/请填自行车/)
  type('bikes','1.5');press('submit')
  assert.match(field('result').textContent,/整数/)
  type('bikes','５')
  key(field('bikes'),'Enter',{isComposing:true});assert.equal(document.activeElement,field('bikes'))
  key(field('bikes'));assert.equal(document.activeElement,field('cars'))
  press('submit');assert.match(field('result').textContent,/请填小汽车/)
  type('cars','７');key(field('cars'));field('new')
  type('cars','6');assert.equal(field('result').textContent,'');field('submit')
  event(field('work'),'input')
}

function parking(app){
  const {one,all,field,press,type,key,click,random,document}=app
  function question(){
    const [total,wheels]=all('.wh-question strong').map(el=>Number(el.textContent))
    const cars=(wheels-2*total)/2
    assert([10,11,12].includes(total)&&Number.isInteger(cars)&&cars>=2&&cars<=total-2)
    return {total,wheels,cars,bikes:total-cars}
  }
  const covered=new Set(),edges=new Set()
  assert.deepEqual(question(),{total:12,wheels:38,cars:7,bikes:5})
  function change(newTotal,newCars){
    const old=question().total
    const available=[10,11,12].filter(x=>x!==old)
    assert(available.includes(newTotal))
    // Sample both ends of the supported random range as well as interior bins.
    random.push(available[0]===newTotal?0:1-Number.EPSILON,
      newCars===2?0:newCars===newTotal-2?1-Number.EPSILON:(newCars-1.5)/(newTotal-3))
    press('new')
    assert.equal(random.length,0)
    const q=question()
    assert.equal(q.total,newTotal);assert.equal(q.cars,newCars)
    assert.notEqual(q.total,old)
    for(const name of ['bikes','cars','work'])assert.equal(field(name).value,'')
    assert.equal(all('.wh-tag').length,0)
    stats.questionChanges++
    return q
  }
  function exercise(q){
    const {total,wheels,cars,bikes}=q
    const result=()=>field('result').textContent
    answer(app,bikes+1,cars);assert.match(result(),/总辆数/)
    answer(app,bikes+1,cars-1);assert.match(result(),/还差 2 个/)
    answer(app,bikes-1,cars+1);assert.match(result(),/多了 2 个/)
    assert.equal(all('[data-wh=new]').length,0)
    press('hint');assert(one('.wh-note').textContent.includes(total+' 辆全是自行车'))
    press('hint')
    const slots=all('.wh-slot')
    assert.equal(slots.length,total)
    function checkGrid(n){
      assert.equal(all('.wh-slot[aria-pressed="true"]').length,n)
      assert.equal(all('.wh-wheels i').length,2*total+2*n)
      assert(field('rolling').textContent.startsWith((2*total+2*n)+' 个轮子'))
      assert(field('rolling').textContent.includes(n===cars?'正好':n>cars?'多了 '+(n-cars)*2:'还差 '+(cars-n)*2))
    }
    checkGrid(0)
    for(let j=0;j<cars+1;j++){click(slots[j]);checkGrid(j+1)}
    click(slots[cars]);checkGrid(cars)
    press('hint');press('verify');assert.match(field('blankmsg').textContent,/第 1 行还没填/)
    const rows=[2*total,wheels-2*total,4-2,cars,bikes]
    for(const [i,value] of rows.entries()){
      const name='fill'+i
      type(name,value+1);press('verify')
      assert.equal(field(name).getAttribute('aria-invalid'),'true')
      assert.equal(document.activeElement,field(name))
      assert(field('blankmsg').textContent.includes('第 '+(i+1)+' 行'))
      type(name,value);key(field(name))
      if(i<4)assert.equal(document.activeElement,field('fill'+(i+1)))
    }
    assert.match(field('blankmsg').textContent,/五行都算对/)
    press('prev');checkGrid(cars);press('hint')
    assert.deepEqual(all('.wh-short').map(x=>+x.value),rows)
    press('verify');press('use')
    assert.equal(+field('bikes').value,bikes);assert.equal(+field('cars').value,cars)
    press('submit');field('new');assert.match(result(),/借助提示/)
    press('hint')
    assert.deepEqual(all('.wh-line strong').map(x=>+x.textContent),rows)
    assert(one('.wh-proof').textContent.includes(bikes+' × 2 ＋ '+cars+' × 4 ＝ '+wheels))
    press('hint');assert.equal(all('.wh-tag').length,0)
    press('again');assert.deepEqual(question(),q)
    answer(app,bikes,cars);field('new')
    assert.match(result(),/对照解法/)
    covered.add(total+'-'+wheels)
  }
  exercise(question())
  // Force each legal transition of the production generator. Bridge questions
  // put the required previous total back in place and also use normal submission.
  for(const old of [12,10,11])for(const total of [10,11,12])if(old!==total){
    for(let cars=2;cars<=total-2;cars++){
      if(question().total!==old){
        const q=change(old,2)
        answer(app,q.bikes,q.cars);assert.match(field('result').textContent,/^答数对了/)
      }
      const q=change(total,cars)
      exercise(q);edges.add(old+'>'+total+':'+cars)
    }
  }
  assert.equal(edges.size,48);assert.equal(covered.size,24)
  stats.transitions=edges.size;stats.parkingVariants=covered.size
}

// Exercise the public school controls and the actual bundled iframe, including
// the completion message. linkedom has no browsing contexts, so forward it here.
function embeddedLesson(){
  const outer=load(school)
  const feature=outer.one('.feature[data-cmd="open:chicken"]')
  outer.click(feature)
  assert.equal(outer.api.location.hash.replace(/^#/,''),'chicken')
  outer.api.location.hash='#chicken'
  outer.emit('hashchange')
  const frame=outer.one('#original')
  assert(frame.srcdoc.includes('yard:chicken:done'))
  const completed=()=>JSON.parse(outer.storage.get('math-yard-local-1')).solved
  const attempts=[]
  const child=load(frame.srcdoc,{width:294,reduced:false,parent:{
    postMessage(data,target){
      assert.equal(target,'*')
      if(data?.type==='yard:parking')attempts.push([data.result,data.independent])
      else assert.equal(data,'yard:chicken:done')
      outer.emit('message',{data,source:frame.contentWindow})
    }
  }})
  Object.defineProperty(frame,'contentWindow',{value:child.api})
  outer.emit('message',{source:{},data:'yard:chicken:done'})
  assert.deepEqual(completed(),[])
  originalLesson(child)
  answer(child,6,6);assert.deepEqual(completed(),[])
  answer(child,5,7);assert.deepEqual(completed(),['chicken'])
  assert.deepEqual(attempts,[['答数',false],['pass',false]])
  child.press('back')
  child.one('#reply')
  child.act('page4')
  assert.equal(child.field('cars').value,'7')
  child.field('new')
  child.press('again');answer(child,5,7)
  assert.deepEqual(completed(),['chicken'])
  outer.api.location.hash='';outer.emit('hashchange')
  outer.click(outer.one('[data-cmd=solved]'))
  assert.equal(outer.all('.entry').length,1)
  assert.match(outer.one('.entry').textContent,/鸡兔同笼/)
}

const desktop=load(standalone,{width:800,reduced:false})
originalLesson(desktop)
assert.match(desktop.one('.wh-question').textContent,/38/)
const pairs=load(standalone,{hash:'#pairs',width:294})
for(const j of [2,0,1])pairs.key(pairs.one('[data-pair="'+j+'"]'),' ')
assert.match(pairs.one('#caption').textContent,/补给 3 只兔/)
pairs.act('unpair');assert.equal(pairs.all('[data-pair]').length,1)
for(const width of [294,800])exerciseKeyboard(load(standalone,{hash:'#draft',width}),width<550)
parking(load(standalone,{hash:'#practice',width:294}))
embeddedLesson()
console.log('PASS: original & embedded, #pairs, #draft, #practice (simulated DOM and events only)', stats)
