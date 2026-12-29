// Regression for review III.2, III.3, III.5. No browser or network.
// PREVIEW=1 node checks/angle-turns.cjs reads the most recent preview.
'use strict'
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict')
const file=process.env.PREVIEW?'.local/preview.html':'release/会动的算式·小学数学.html'
const html=fs.readFileSync(path.resolve(__dirname,'..',file),'utf8')
const js=html.split('<script>')[1].split('</script>')[0]
const stub={addEventListener(){}}
const ctx={document:{...stub,getElementById(){return stub}},window:stub,history:{},matchMedia:()=>({matches:true})}
vm.runInNewContext(js.slice(0,js.lastIndexOf('route()'))+'globalThis.api={same,snap,boundValue,byId};})();',ctx)
const {same,snap,boundValue,byId}=ctx.api
const topic=(id,i=0)=>byId.get(id).make(i)
const polar=([a,b],r,degrees)=>({x:a+r*Math.cos(degrees*Math.PI/180),y:b+r*Math.sin(degrees*Math.PI/180)})
// SVG screen angles count clockwise from the positive x axis.
const counts={paths:0,moves:0,boundaries:0,reverse:0,protractors:0}
function drag(p,c,r,degrees,{v0=p.init,tag='handle'}={}){
 counts.paths++
 const first=polar(c,r,degrees[0]),o={...first,x0:first.x,y0:first.y,tag,v0,v:v0,moved:false}
 assert.notEqual(p.begin?.(o),false)
 const trace=[]
 for(const angle of degrees.slice(1)){
   Object.assign(o,polar(c,r,angle),{moved:true})
   counts.moves++
   const v=p.move(o)
   if(Number.isFinite(v))o.v=boundValue(p,v)
   trace.push(o.v)
 }
 const raw=p.end?.(o)??o.v
 const v=snap(p,raw)
 return {v,raw,trace,o,done:p.solved(v),status:p.label(v),hint:p.hint(v)}
}
function turn(p,c,r,start,delta,opt={}){
 const n=Math.max(1,Math.ceil(Math.abs(delta)/5))
 return drag(p,c,r,Array.from({length:n+1},(_,i)=>start+i*delta/n),opt)
}

const near=(v,w)=>assert(Math.abs(v-w)<1e-6,v+' != '+w)
function continuous(path,maxStep,initial=0){
 for(const v of path.trace){
   assert(Math.abs(v-initial)<=maxStep+1e-6,'Angle jumped from '+initial+' to '+v)
   initial=v
 }
}
function seam(p,center,r,start,sweep,done){
 for(const extra of [-1,0,1]){
   const path=turn(p,center,r,start,sweep+Math.sign(sweep)*extra)
   assert.equal(path.v,p.max,'Seam at '+(360+extra)+'°')
   assert.equal(path.done,done)
   continuous(path,5*p.max/Math.abs(sweep))
   counts.boundaries++
 }
}
// g-straight begins at the given angle, not at 0°. Test signed travel to 360°.
for(const [i,[total,given]] of [[180,65],[360,90],[180,125],[360,135]].entries()){
 const m=topic('g-straight',i),p=m.lab
 const center=[300,total===360?130:188],r=total===360?100:154
 const needed=total-given
 assert.equal(m.a,needed)
 if(total===360)seam(p,center,r,-given,-needed,true)
 assert(turn(p,center,r,-given,-needed).done)
 // Overshoot and immediately reverse. The first five degrees must count.
 const pushed=turn(p,center,r,-given,-needed-22)
 near(pushed.raw,needed)
 const backed=drag(p,center,r,[-total,-total-22,-total-17],{v0:pushed.v})
 near(backed.raw,needed-5)
}
for(const [i,[parts,n]] of [[4,1],[6,2],[8,3],[5,2]].entries()){
 const m=topic('g-sector',i),p=m.lab,c=[233,130]
 assert.equal(m.a,360*n/parts)
 seam(p,c,92,-90,360,false)
 assert.match(p.draw(p.max),/<(?:ellipse|circle) [^>]*r[x]?="42"/,'A full arc needs a visible ring')
 const target=turn(p,c,92,-90,m.a)
 assert(target.done)
 assert.equal(p.tap({tag:'slice'+n,v0:0}),n)
 const first=turn(p,c,92,-90,360/parts)
 assert.equal(first.v,1)
 assert(turn(p,c,92,-90+360/parts,360-360/parts,{v0:first.v}).v===parts)
 const over=turn(p,c,92,-90,395)
 near(over.raw,parts)
}
for(const [i,n] of [8,6,10].entries()){
 const m=topic('r-circle-trees',i),p=m.lab
 assert.equal(m.a,n)
 seam(p,[300,127],75,-90,360,true)
 assert.equal(p.tap({tag:'pt0',v0:n-1}),n)
 const over=turn(p,[300,127],75,-90,398)
 near(over.raw,n)
 const back=turn(p,[300,127],75,-90,-360/n,{v0:n})
 assert.equal(back.v,n-1)
}
// The same end point reached via the opposite turn is not the requested path.
function direction(p,c,r,start,sweep,step){
 const normal=turn(p,c,r,start,sweep)
 near(normal.v,Math.abs(sweep/step))
 assert(normal.done)
 continuous(normal,5/step)
 const opposite=turn(p,c,r,start,sweep-Math.sign(sweep)*360)
 assert(!opposite.done,'Opposite turn reported as correct: '+p.goal)
 near(opposite.raw,0)
 continuous(opposite,5/step)
 assert.match(p.draw(opposite.v,opposite.o),sweep>0?/顺时针/:/逆时针/)
 counts.reverse++
 const sign=Math.sign(sweep)
 // A second gesture continues the first. A backward gesture may undo it.
 const partial=turn(p,c,r,start,sign*step)
 near(partial.v,1)
 const finish=turn(p,c,r,start+sign*step,sweep-sign*step,{v0:partial.v})
 assert(finish.done)
 const back=turn(p,c,r,start+sweep,-sign*step,{v0:finish.v})
 near(back.v,normal.v-1)
 // Ignore the point at the axis, then re-anchor on the opposite side.
 const first=polar(c,r,start),end=polar(c,r,start+180)
 const o={x0:first.x,y0:first.y,v0:0,v:0,moved:true,x:c[0],y:c[1]}
 o.v=p.move(o);near(o.v,0)
 Object.assign(o,end);o.v=p.move(o);near(o.v,0)
 Object.assign(o,polar(c,r,start+180+sign*step));near(p.move(o),1)
}
for(const [i,[sweep,end]] of [[90,'右'],[180,'下'],[-90,'左'],[-270,'右']].entries()){
 const m=topic('g-rotate',i)
 assert.equal(m.a,end)
 direction(m.lab,[300,130],91,-90,sweep,90)
}
for(const [i,[sweep,end]] of [[90,'东'],[90,'南'],[-90,'东'],[90,'北']].entries()){
 const m=topic('g-direction',i)
 assert.equal(m.a,end)
 direction(m.lab,[300,130],68,-90+i*90,sweep,90)
}
for(const id of ['g-tri-area','g-trap-area']){
 for(let i=0;i<4;i++)direction(topic(id,i).lab,[300,id==='g-tri-area'?131:130],65,168,180,30)
}
// The drawing task uses the left ray at the 180 mark, so the question's
// answer is the scale label 180−d, while the gesture opens by d degrees.
for(const [i,d] of [40,120,70,150].entries()){
 const m=topic('g-draw-angle',i),reading=180-d
 assert.equal(m.a,reading)
 assert(same(String(reading),m.a,m.q))
 assert(!same(String(d),m.a,m.q))
 for(const p of [m.lab,m.exam]){
  const actual=turn(p,[300,209],182,-180,d)
  assert(actual.done)
  assert(!turn(p,[300,209],182,-180,reading).done)
  assert(actual.status.includes(d+'°'))
  const output=p.draw(actual.v)
  const handle=output.match(/data-hit="handle"><circle cx="([^"]+)" cy="([^"]+)"/)
  assert(handle)
  near(Math.atan2(209-Number(handle[2]),Number(handle[1])-300)*180/Math.PI,reading)
  if(p===m.lab)assert(output.includes('读数 '+reading+'°'))
  else assert(!output.includes('读数 '+reading+'°'),'Practice must not print the result')
 }
 counts.protractors++
}
for(const [i,d] of [50,130,70,110,30,150].entries()){
 const m=topic('g-protractor',i)
 assert.equal(m.a,d)
 assert(turn(m.lab,[300,212],182,0,-d).done)
 assert(!turn(m.lab,[300,212],182,0,d-180).done)
 counts.protractors++
}
console.log('PASS angle gestures',file,counts)
