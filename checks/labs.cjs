// Specific gesture and teaching regressions. Use the released JS without a browser.
const {byId,all,exercise,blanks}=require('./scan.cjs'),assert=require('node:assert/strict')
const model=(k,i=0)=>byId.get(k).make(i)
const lab=k=>model(k).lab
const cap=(v,p)=>p.freeDial?v:Math.max(p.min||0,Math.min(p.max,v))
const snap=(v,p)=>cap((p.min||0)+Math.round((v-(p.min||0))/(p.step||1))*(p.step||1),p)
let actions=0
function drag(p,v0,tag,path){
 const [x0,y0]=path[0],o={x0,y0,x:x0,y:y0,tag,v0,v:v0,moved:false}
 if(p.begin?.(o)===false)return v0
 for(const [x,y] of path.slice(1)){
    o.x=x;o.y=y;o.moved=true
    const v=p.move(o)
    if(v!=null)o.v=cap(v,p)
    assert(Number.isFinite(o.v))
 }
 const fn=o.moved?p.end:p.tap
 actions++
 return snap(fn?fn(o)??v0:o.v,p)
}
function walkHand(p,hand,v,mins){
 const r=hand==='minute'?72:45,k=hand==='minute'?60:720,size=Math.ceil(Math.abs(mins)/k*80)
 const path=Array.from({length:size+1},(_,i)=>{
   const a=(v+i/size*mins)*2*Math.PI/k
   return [151+r*Math.sin(a),130-r*Math.cos(a)]
 })
 return drag(p,v,hand,path)
}
for(const name of ['hours','minutes','elapsed','day'])for(let i=0;i<5;i++){
 const m=model('l-'+name,i),p=m.lab,start=p.init,goal=m.laboratoryTime(2)
 assert(!p.solved(start))
 const usingMinute=walkHand(p,'minute',start,goal-start)
 assert.equal(usingMinute,goal);assert(p.solved(goal))
 assert.equal(walkHand(p,'minute',goal,start-goal),start)
 assert.equal(walkHand(p,'hour',start,goal-start),goal)
 if(m.checkDial){
  assert(!m.checkDial(start));assert(m.checkDial(goal))
  if(name==='day')assert(!m.checkDial(goal-720))
 }
 assert.equal(walkHand(p,'minute',start,60),start+60)
 assert.equal(walkHand(p,'hour',start,60),start+60)
}
const clock=lab('l-elapsed')
assert.equal(walkHand(clock,'minute',525,15),540)
assert.match(clock.hint(540),/整点到了/)
assert.match(clock.draw(560),/15 分 .*20 分/)
assert.equal(walkHand(clock,'minute',560,-21),539)
assert(!clock.solved(525+720))
const tin=lab('g-solids')
const bottom=drag(tin,0,'can',[[157,158],[157,101],[157,44]])
assert.equal(bottom,2)
assert.match(tin.label(bottom),/下/)
assert.match(tin.draw(bottom),/73d6c0/)
assert.equal(tin.tap({v0:2}),3)
assert.equal(drag(tin,3,'bottom',[[510,124],[442,124],[356,124]]),4)
assert(!tin.solved(4)&&!tin.solved(5),'two stamps or just the cut are not a finished net')
assert.equal(drag(tin,4,'handle',[[157,93],[157,225]]),5)
assert.equal(drag(tin,5,'edge',[[165,143],[477,143]]),6)
assert(tin.solved(6))
const bead=lab('n-bridge')
assert.equal(drag(bead,0,'bead0',[[180,179],[190,141],[100,85]]),0)
assert.equal(drag(bead,0,'bead0',[[180,179],[330,110],[482,85]]),1)
assert.equal(drag(bead,1,'bead1',[[240,179],[534,85]]),2)
assert.equal(drag(lab('l-bars'),0,'',[[410,208],[410,64]]),4)
const match=lab('l-match')
assert.equal(drag(match,0,'',[[84,46],[235,46],[481,38]]),1)
assert.equal(drag(match,1,'',[[84,46],[481,38]]),1,'same pairing counted twice')
assert.equal(drag(match,1,'',[[84,46],[481,98]]),3)
const cars=lab('r-catch')
assert.equal(drag(cars,0,'blue',[[66,86],[468,86]]),12)
const mean=lab('l-mean')
assert.equal(drag(mean,0,'',[[124,95],[300,185]]),1)
assert.equal(drag(mean,1,'',[[124,115],[300,165]]),2)
for(const key of ['l-leap','l-table','l-pairbar','l-mean','l-logic','l-order','l-overlap','l-parallel','e-choose-chart','e-boxes','e-balance']){
 for(let i=0;i<5;i++){
    const p=model(key,i).lab
    assert.equal(drag(p,p.init,'',[[1,1]]),p.init,key+' empty corner')
 }
}
for(const [i,days] of [[0,29],[1,28],[2,28],[3,29]]){
 const m=model('l-leap',i)
 assert.equal(m.a,days)
 if(i===2)assert.match(m.lab.draw(1),/再检查年份/)
}
const shop=lab('e-balance')
for(const v of [1,2]){
 assert.match(shop.draw(v),/96 元/);assert.match(shop.draw(v),/100 元/)
}
let live=0,manual=0,choice=0,writing=0
for(const item of all)if(item.make){
 const m=item.make(0),p=m.lab
 assert(!p.solved(p.init),item.id+' initially solved')
 if(blanks(m).length)writing++
 const trial=exercise(item.id,item.make(1))
 if(trial.exam)live++
 else manual++
 if(trial.choices)choice++
}
console.log({actions,live,manual,choice,writing})
