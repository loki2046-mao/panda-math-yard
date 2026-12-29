// Load the actual bundled code. The long spin uses the shipped drag math and
// limits for each sample. Short spins drive DOM events, including pointer loss.
'use strict'
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict')
const {parseHTML}=require('linkedom')
const raw=fs.readFileSync(path.resolve(__dirname,process.env.PREVIEW?'../.local/preview.html':'../release/会动的算式·小学数学.html'),'utf8')
const script=raw.split('<script>')[1].split('</script>')[0]
const {window,document}=parseHTML('<html><body><main id="paper"></main></body></html>')
window.HTMLElement.prototype.scrollIntoView=()=>{}
const env={window:{innerWidth:320,scrollTo(){},addEventListener(){}},document,location:{hash:''},history:{},matchMedia:()=>({matches:false}),
 localStorage:{getItem(){},setItem(){}},performance:{now(){return 0}},clearTimeout, setTimeout, cancelAnimationFrame(){},requestAnimationFrame(f){env.frame=f;return 1},
 DOMPoint:class{constructor(x,y){this.x=x;this.y=y}matrixTransform(){return {x:this.x/scale,y:this.y/scale}}}}
vm.runInNewContext(script.slice(0,script.lastIndexOf('route()'))+
 'globalThis.dial={byId,route,paint,phase,operate,another,run,read:()=>state,hold:()=>gesture,boundValue,snap,checkAnswer,marks:()=>saved.solved};})();',env)
const {byId,route,paint,phase,operate,another,run,read,hold,boundValue,snap,checkAnswer,marks}=env.dial
const point=(v,h,r=h==='minute'?72:45)=>{const a=2*Math.PI*v/(h==='minute'?60:720);return [151+r*Math.sin(a),130-r*Math.cos(a)]}
const elapsed=byId.get('l-elapsed')
const answers=Array.from({length:4},(_,n)=>elapsed.make(n).a)
assert.deepEqual(answers,[35,30,25,55])
let steps=0,variants=0,spins=0,events=0
for(const [id,size] of [['l-hours',5],['l-minutes',4],['l-day',5],['l-elapsed',4]]){
 for(let i=0;i<size;i++){
  const m=byId.get(id).make(i),p=m.lab,begin=p.init,end=m.laboratoryTime(2)
  variants++
  for(const h of ['minute','hour']){
   const k=h==='minute'?60:720,count=h==='minute'?180:20
   for(const dir of [1,-1]){
    const [x,y]=point(begin,h),o={v:begin,v0:begin,x,y,x0:x,y0:y,tag:h}
    assert.notEqual(p.begin(o),false)
    assert.equal(o.hand,h)
    const advance=minutes=>{
      const target=begin+minutes
      ;[o.x,o.y]=point(target,h)
      o.v=boundValue(p,p.move(o))
      assert(Math.abs(target-o.v)<.0001,id+' '+h+' '+target+' -> '+o.v)
      steps++
    }
    for(let j=1;j<=count*12;j++)advance(dir*j*k/12)
    spins+=count
    advance(dir*(count*k-k/12)) // immediate reversal from beyond the former stop
    assert.equal(snap(p,p.end(o)),begin+dir*(count*k-k/12))
    for(const v of [o.v,-14400,14400]){
      assert(!/NaN|Infinity|undefined/.test(p.draw(v)))
      assert(!/NaN|Infinity|undefined/.test(m.exam.draw(v)))
    }
   }
  }
  assert(p.solved(end))
  if(id==='l-elapsed')for(const d of [-1440,-720,720,1440])assert(!p.solved(end+d))
  if(id==='l-day'){
   assert.match(p.draw(-180),/21:00/)
   assert(!m.checkDial(end-720));assert(m.checkDial(end+1440))
  }
 }
}
const scale=312/404
const $=id=>document.getElementById(id)
const click=key=>document.querySelector('[data-cmd="'+key+'"]').click()
function send(type,xy,id=1,tag='minute',device='touch'){
 const svg=$('drawing')
 svg.getScreenCTM=()=>({inverse:()=>({})})
 $('board').setPointerCapture=()=>{}
 const node=svg.querySelector('[data-hit="'+tag+'"]')||svg
 const e=new window.Event('pointer'+type,{bubbles:true})
 Object.assign(e,{clientX:xy[0]*scale,clientY:xy[1]*scale,pointerId:id,button:0,pointerType:device})
 node.dispatchEvent(e);events++
}
const open=id=>{env.location.hash='#'+id;route()}
function drag(from,to,h='minute',device='touch'){
 const path=q=>point(q,h),on=(kind,t)=>send(kind,path(t),1,h,device)
 on('down',from)
 assert.equal(hold().hand,h)
 const n=Math.ceil(Math.abs(to-from)/(h==='hour'?45:5))
 for(let j=1;j<=n;j++)on('move',from+(to-from)*j/n)
 on('up',to);assert(!hold())
 assert.equal(read().manual,to)
}
open('l-elapsed')
const face=$('drawing').querySelector('.clockFace')
drag(525,645);drag(645,560)
assert.match($('amount').textContent,/拨对了/)
drag(560,1280,'hour')
assert.match($('advice').textContent,/多走了 1 圈/)
drag(1280,560,'hour','mouse')
assert.equal(face,$('drawing').querySelector('.clockFace'))
click('rewind')
drag(525,405);drag(405,406)
click('rewind')
for(let j=0;j<3;j++)click('tool:3')
env.frame(2000)
assert.equal(read().manual,705)
for(let j=0;j<25;j++)click('tool:1')
env.frame(2000)
assert.equal(read().manual,680)
click('rewind')
phase(2);run();drag(525,540)
assert(read().dialHold);assert.equal($('counter').textContent,'手动')
click('toggle');assert(!read().dialHold);assert.equal($('counter').textContent,'1 / 3')
open('l-day')
drag(720,900,'hour');click('rewind')
drag(720,740);drag(740,760);drag(760,780)
click('rewind')
send('down',[151,85],1,'minute');assert.equal(hold().hand,'hour')
send('down',[151,58],2);send('move',[223,130],2)
assert.equal(hold().id,1);assert.equal(read().manual,720)
send('move',[151,130]);send('move',[151,175]);assert.equal(read().manual,720)
send('move',[106,130]);send('cancel',[106,130]);assert(!hold());assert.equal(read().manual,900)
click('rewind')
click('hand:minute')
send('down',[151,85],1,'hour');assert.equal(hold().hand,'minute')
send('move',[151,175]);assert.equal(read().manual,720)
send('up',[151,175])
click('rewind');assert(!read().preferred)
open('l-hours');phase(4)
click('tool:3');checkAnswer();assert(read().passed)
open('l-minutes');phase(4)
click('explain');click('retry')
paint(read().ex.laboratoryTime(2));checkAnswer()
assert(read().passed&&!marks().includes('l-minutes'))
another();paint(read().ex.laboratoryTime(2));checkAnswer()
assert(read().passed&&marks().includes('l-minutes'))
console.log({variants,spins,steps,events,checks:'ok'})
