// Offline, serial replay of the hands-on part of every lesson / variant.
// node checks/paths.cjs [--json] [lesson ids ...]    PREVIEW=1 selects .local.
// Plans may consult solved() and draw() for goal coordinates. Only events
// processed by the shipped JS in a fresh state are counted as a success.
// This does not use a browser, check DOM layout or emulate a touch digitizer.
'use strict'
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const {all}=require('./scan.cjs')
const source=process.env.PREVIEW?'.local/preview.html':'release/会动的算式·小学数学.html'
const raw=fs.readFileSync(path.join(__dirname,'..',source),'utf8')
const script=raw.split('<script>')[1].split('</script>')[0]
const only=process.argv.slice(2).filter(x=>!x.startsWith('--'))
const round=n=>Math.round(n*100)/100
const range=(n,f)=>Array.from({length:n},(_,i)=>f(i))
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const visible=([x,y])=>x>=0&&x<=600&&y>=0&&y<=260
const center=s=>[s.x,s.y]
const vec=([x,y],dx,dy=0)=>[x+dx,y+dy]
const linear=(a,b,k)=>[a[0]+k*(b[0]-a[0]),a[1]+k*(b[1]-a[1])]
const sample=(a,b)=>range(Math.max(1,Math.ceil(distance(a,b)/16)),i=>linear(a,b,(i+1)/Math.max(1,Math.ceil(distance(a,b)/16))))
function pathPoints(waypoints){
 const track=[waypoints[0]]
 for(let i=1;i<waypoints.length;i++)track.push(...sample(waypoints[i-1],waypoints[i]))
 return track
}

// The release uses a small SVG subset. Read actual group ancestry, transparent
// hit pads, primitive centres, transforms and painted order for pointerdown.
// Bounding boxes for text and polygon/arc approximations are not browser hit tests.
function objects(svg){
 const items=[],stack=[{tag:'',map:p=>p,visible:true}]
 for(const m of svg.matchAll(/<(\/?)(g|rect|ellipse|circle|polygon|path|text|line)\b([^>]*)>/g)){
  const [raw,close,type,attrs]=m
  if(close){if(type==='g')stack.pop();continue}
  const a=Object.fromEntries(Array.from(attrs.matchAll(/([\w-]+)="([^"]*)"/g),v=>[v[1],v[2]]))
  const parent=stack.at(-1),tag=a['data-hit']??parent.tag
  const active=parent.visible&&a['pointer-events']!=='none'&&a.display!=='none'
  let map=parent.map
  if(a.transform){
   const ops=Array.from(a.transform.matchAll(/(translate|scale|rotate)\(([^)]*)\)/g),op=>[op[1],...op[2].trim().split(/[, ]+/).map(Number)]).reverse()
   map=([x,y])=>{
    for(const [k,u,v,w] of ops){
     if(k==='translate'){x+=u;y+=v||0}
     else if(k==='scale'){x*=u;y*=v??u}
     else{const h=(u*Math.PI)/180,c=Math.cos(h),s=Math.sin(h),r=v||0,q=w||0;[x,y]=[r+(x-r)*c-(y-q)*s,q+(x-r)*s+(y-q)*c]}
    }
    return parent.map([x,y])
   }
  }
  if(type==='g'){if(!raw.endsWith('/>'))stack.push({tag,map,visible:active});continue}
  if(!active)continue
  let x,y,rx,ry,w=+a.width,h=+a.height,polygon,line,ellipse=false,label=''
  if(type==='rect'){rx=w/2;ry=h/2;x=+a.x+rx;y=+a.y+ry}
  else if(type==='circle'||type==='ellipse'){x=+a.cx;y=+a.cy;rx=+(a.rx||a.r);ry=+(a.ry||a.r);ellipse=true}
  else if(type==='text'){
    label=svg.slice(m.index+raw.length,svg.indexOf('<',m.index+raw.length))
    const size=+a['font-size']||20
    x=+a.x;y=+a.y-(a['dominant-baseline']==='central'?0:.34*size)
    rx=size*Math.max(.33,label.replace(/[^\x00-\x7f]/g,'xx').length*.255);ry=size*.46
  }else if(type==='line'){
    line=[[+a.x1,+a.y1],[+a.x2,+a.y2]]
  }else{
    const ns=(a.points||a.d||'').match(/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi)?.map(Number)||[]
    if(type==='polygon')polygon=range(ns.length/2,i=>ns.slice(2*i,2*i+2))
    else if(ns.length===4&&/^M[^a-z]+L/i.test(a.d))line=[ns.slice(0,2),ns.slice(2)]
    else if(/^M[^l]+l23 41h-46Z/.test(a.d)){const [u,v]=ns;polygon=[[u,v],[u+23,v+41],[u-23,v+41]]}
    else if(/^M[^L]+L[^A]+A[^AZ]+Z$/.test(a.d)&&ns.length===11)polygon=[ns.slice(0,2),ns.slice(2,4),ns.slice(-2)]
    else continue
  }
  if(line||polygon){const pts=line||polygon;x=pts.reduce((s,q)=>s+q[0],0)/pts.length;y=pts.reduce((s,q)=>s+q[1],0)/pts.length}
  const p=map([x,y]),u=map([x+1,y]),v=map([x,y+1])
  if(!p.every(Number.isFinite))continue
  const fill=a.fill||'black',stroke=+(a['stroke-width']||1)
  if(!line&&fill==='none'&&!ellipse)continue
  if(line&&a['stroke-dasharray']&&a['stroke-dasharray']!=='none')continue
  const inside=([X,Y])=>{
   const dx=X-p[0],dy=Y-p[1],a=u[0]-p[0],b=u[1]-p[1],c=v[0]-p[0],d=v[1]-p[1],det=a*d-b*c
   if(Math.abs(det)<1e-8)return false
   const i=(dx*d-dy*c)/det,j=(dy*a-dx*b)/det
   if(line){
    const [[l,h],[r,k]]=line,t=(r-l)**2+(k-h)**2
    if(!t)return false
    return distance([x+i,y+j],linear(...line,Math.max(0,Math.min(1,((x+i-l)*(r-l)+(y+j-h)*(k-h))/t))))<stroke/2
   }
   if(polygon){
    let hit=false
    for(let l=0,r=polygon.length-1;l<polygon.length;r=l++){
     const [A,B]=polygon[l],[C,D]=polygon[r]
     if((B>y+j)!==(D>y+j)&&x+i<A+(C-A)*(y+j-B)/(D-B))hit=!hit
    }
    return hit
   }
   if(ellipse&&fill==='none')return Math.abs(Math.hypot(i/rx,j/ry)-1)*Math.min(rx,ry)<stroke/2
   return ellipse?(i/rx)**2+(j/ry)**2<=1:rx>0&&ry>0&&Math.abs(i)<=rx&&Math.abs(j)<=ry
  }
  items.push({x:p[0],y:p[1],rx,ry,type,label,fill,tag,inside})
 }
 return items
}
const at=(items,p)=>items.findLast(s=>s.inside(p))

// Run the real event listeners with reduced-motion enabled. The SVG model
// CTM maps locally scaled CSS pixels back into viewBox coordinates.
function runtime(){
 const events={},nodes={},board={classList:{contains:k=>k==='lab'},setPointerCapture(){}}
 let scale=1,turned=false
 const click=cmd=>events.click({target:{closest:()=>({dataset:{cmd}})}})
 const drawing={getScreenCTM:()=>({a:scale,d:scale,inverse(){return {a:1/scale,d:1/scale,turned}}}),getBoundingClientRect:()=>({width:boardWidth})}
 const node=id=>{
  const flags=new Set()
  return {id,dataset:{},classList:{toggle(k,on){if(on)flags.add(k);else flags.delete(k)},remove:k=>flags.delete(k),contains:k=>flags.has(k)},querySelectorAll:()=>[],setAttribute(){},focus(){},addEventListener(k,f){events[k]=f}}
 }
 Object.assign(nodes,{drawing,board,paper:node('paper')})
 const scope={
  document:{addEventListener(){},getElementById:id=>nodes[id]??=node(id)},
  DOMPoint:class{constructor(x,y){Object.assign(this,{x,y})}matrixTransform(m){return m.turned?{x:this.y*m.a,y:(width-this.x)*m.d}:{x:this.x*m.a,y:this.y*m.d}}},
  matchMedia:()=>({matches:true}),history:{},cancelAnimationFrame(){},
  window:{innerWidth:Number(process.env.YARD_WIDTH||375),addEventListener(){},scrollTo(){}}}
 vm.runInNewContext(script.slice(0,script.lastIndexOf('route()'))+
  'globalThis.test={open(id,n,practice){cur=byId.get(id);const base=cur.make(n);state={base,step:0,manual:base.lab.init,answer:"",work:"",hints:0,ex:exercise(id,base)};phase(practice?4:1);if(practice&&!base.exam){state.assist=true;phase(4,false,true)}},read(){const v=state.page===4?state.test:state.manual;return [v,state.base.lab.solved(v),!!gesture,!!gesture?.moved]}};})();',scope)
 function run(id,n,plan,dx=0,dy=0,zoom=false,probe=false,practice=false){
  scale=scaleFor(id);turned=false
  scope.test.open(id,n,practice)
  const [init,ready]=scope.test.read(),trace=[]
  if(zoom){
   if(!nodes.body.innerHTML.includes('data-cmd="expand"'))return null
   click('expand')
   if(!nodes.body.classList.contains('focusBoard'))throw Error('expand ignored')
   scale=zoomWidth/600
   turned=width<height
  }
  let ok=false,points=0
  if(ready)throw Error(id+' already solved on entry')
  for(const step of plan){
   let event
   if(step.key){
    if(!nodes.body.innerHTML.includes('data-cmd="'+step.key+'"'))return null
    click(step.key)
    event={key:step.key}
   }else if(step.seek!=null){
    if(!nodes.body.innerHTML.includes('id="seek"'))return null
    nodes.seek.value=String(step.seek);events.input({target:nodes.seek})
    event={seek:step.seek}
   }else{
    const vertices=step.map(q=>vec(q,dx,dy).map(round))
    if(!vertices.every(visible))return null
    const coords=pathPoints(vertices),s=at(objects(drawing.innerHTML),coords[0])
    const target=s?{closest:k=>k==='#board'?board:s.tag?{getAttribute:()=>s.tag}:null}:drawing
    if(!s)drawing.closest=k=>k==='#board'?board:null
    const send=(name,[x,y])=>events[name]({target,button:0,pointerId:1,pointerType:'touch',clientX:turned?width-y*scale:x*scale,clientY:turned?x*scale:y*scale})
    send('pointerdown',coords[0])
    if(!scope.test.read()[2])return null
    for(const point of coords.slice(1))send('pointermove',point)
    const moved=scope.test.read()[3]
    send('pointerup',coords.at(-1));points+=coords.length+1
    event=moved?{drag:vertices}:{tap:vertices[0],...(vertices.length>1?{belowThreshold:vertices.at(-1)}:{})}
    if(!s)event.background=true
    if(s?.tag)event.hit=s.tag
   }
   const [value,done,held]=scope.test.read()
   if(held||!Number.isFinite(value)||/NaN|undefined|Infinity/.test(drawing.innerHTML))throw Error(id+' invalid state after '+JSON.stringify(event))
   trace.push({...event,value})
   if(done){ok=true;break}
  }
  return ok||probe?{init,trace,points}:null
 }
 return run
}

function targetFor(m){
 const p=m.lab
 if(m.kind==='clock')return m.laboratoryTime(m.steps.length-1)
 const lo=p.min??0,d=p.step||1
 if(!Number.isFinite(p.max)||p.max<lo||(p.max-lo)/d>65536)throw Error('unexpected finite domain')
 for(let k=0;k*d<=p.max-lo+1e-8;k++){
  const v=+(lo+k*d).toFixed(7)
  if(p.solved(v))return v
 }
 throw Error('no goal')
}

function lesson(id,m,t){
 const p=m.lab,v=p.init,max=p.max,scenes=new Map()
 if(p.replay)return p.replay.map(o=>o.drag||o.tap&&[o.tap]||o)
 function scene(w=v){
  if(!scenes.has(w))scenes.set(w,objects(p.draw(w)))
  return scenes.get(w)
 }
 const here=scene()
 const tag=(key,w=v)=>{
  const all=scene(w).filter(s=>s.tag===key&&visible(center(s)))
  const s=all.find(s=>s.fill==='transparent'&&s.type!=='line')||all.find(s=>s.type==='circle'&&s.rx>=10)||all[0]
  if(!s)throw Error('missing '+key)
  return center(s)
 }
 const hand=(key,w=v)=>tag(key,w)
 const walk=(key,start=v,end=t)=>[hand(key,start),hand(key,end)]
 const drag=(x,y,X,Y)=>[[[x,y],[X,Y]]]
 const tap=(x,y)=>[[[x,y]]]
 const tapTag=k=>[[tag(k)]]
 const arc=(cx,cy,r,a,b,n)=>range(n+1,i=>[cx+r*Math.sin(a+(b-a)*i/n),cy-r*Math.cos(a+(b-a)*i/n)])
 const press=i=>[{key:'tool:'+i}]
 const origin=(test)=>center(here.find(test))
 const points=n=>range(n,i=>i)
 if(m.kind==='clock'){
  const hour=id==='l-day',period=hour?720:60
  return [arc(151,130,hour?45:72,v*2*Math.PI/period,t*2*Math.PI/period,Math.ceil((t-v)*60/period))]
 }
 if(['n-write-large','l-pay','l-coins','l-sort','l-kg','e-moneychange','e-groups'].includes(id)){
  const needed=points(Math.ceil(Math.log2(max+1))).filter(i=>t&(1<<i))
  return needed.map((i,k)=>['l-sort','e-groups'].includes(id)?[tag(String(i)),[300+(k-(needed.length-1)/2)*76,206]]:[tag(String(i))])
 }
 if(['n-plus','n-bridge'].includes(id)){
  const slots=here.filter(s=>s.tag==='slot'&&s.type==='rect')
  return range(t,i=>[tag('bead'+i),center(slots[i])])
 }
 if(['n-divide','n-rest','n-share','r-together','r-left'].includes(id))
  return range(t,i=>walk('p'+i))
 if(['r-share','r-pack','r-ceil','r-floor'].includes(id))return range(t,i=>[tag('p'+i)])
 if(['n-factor','n-multiple','n-gcd','n-lcm','n-prime'].includes(id))return t?tapTag('pick'+t):press(p.buttons.findIndex(([name])=>name==='没有'))
 if(id==='n-zero'&&!here.some(s=>s.tag==='pick0')){
  const beads=here.filter(s=>s.type==='circle'&&s.rx>=15)
  return range(t,i=>[center(beads[i]),vec(center(beads[i]),294)])
 }
 if(here.some(s=>s.tag==='pick0'))return tapTag('pick'+(t-1))
 if(['n-decimal-fraction','n-tenths','n-hundredths','n-percent','n-convert-pct'].includes(id))
  return id==='n-tenths'?drag(155,30,155,20+20*t):tap(65+20*((t-1)%10),40+20*Math.floor((t-1)/10))
 if(['n-groups','n-mul-1','n-table','n-product-rule'].includes(id)){
  const base=here.filter(s=>s.type==='circle'&&s.fill==='#e8eaff')
  if(['n-groups','n-mul-1'].includes(id)){
   const q=base[(t-1)*base.length/max]
   return tap(q.x,q.y)
  }
  const row=base.filter(s=>s.y===base[0].y),span=(row[1].x-row[0].x)*row.length/max
  const start=center(row[Math.max(0,v*row.length/max-1)]);return [[start,vec(start,(t-v)*span)]]
 }
 if(['n-div-1','n-div-2','n-zero-quotient'].includes(id))return tap(t?56+491*(t-.5)/max:28,168)
 if(['n-regroup','n-regroup-3','n-decimal-minus'].includes(id)||id==='n-decimal-simple'&&p.goal.includes('划去')){
  const take=here.some(s=>s.tag==='borrow')
  const beads=scene(Number(take)).filter(s=>s.type==='circle'&&s.rx===12).reverse()
  return [...(take?tapTag('borrow'):[]),...range(t-Number(take),i=>[center(beads[i])])]
 }
 if(['n-carry','n-carry-3','n-decimal-plus','n-decimal-simple'].includes(id))return drag(293,86,293+31*t,86)
 if(['n-division-rule','n-decimal-times','n-decimal-divide','n-shift'].includes(id)){
  const start=tag('cursor');return [[start,vec(start,52*t*(p.goal.includes('左')?-1:1))]]
 }
 if(['r-distance','r-speed','r-time','r-meeting-speed'].includes(id))return [walk('car')]
 if(['r-queue','r-rank'].includes(id))return tapTag('kid'+t)
 if(['r-unitary','r-fixed-total','r-cost'].includes(id))return tapTag('item'+(t-1))
 if(['r-equation','r-equation-two','r-divide-sides'].includes(id))return [[tag('left'),vec(tag('left'),0,13*t)]]
 if(['g-direction','g-rotate','g-angle','g-protractor','g-draw-angle','g-sector','g-straight'].includes(id)){
  const pivot=here.find(s=>s.x===300&&s.type==='circle'&&s.tag==='')
  const cx=id==='g-sector'?233:300,cy=pivot?.y??130
  const [x,y]=tag('handle'),radius=Math.hypot(x-cx,y-cy),a=Math.atan2(x-cx,cy-y)
  const many=Math.max(8,Math.ceil(t/(p.step||1))*4)
  const turn=id==='g-sector'?t/max*2*Math.PI:id==='g-direction'||id==='g-rotate'?(p.goal.includes('逆')?-1:1)*t*Math.PI/2:id==='g-draw-angle'?t*Math.PI/18:-t*(id==='g-straight'?1:5)*Math.PI/180
  const curve=arc(cx,cy,radius,a,a+turn,many)
  return [curve]
 }
 if(['g-view','g-stack'].includes(id))return press(t-1)
 switch(id){
 case 'n-compare':return drag(176,169,80,169)
 case 'n-teen':{const rods=here.filter(s=>s.type==='rect'&&s.fill==='#343fcb');return [[center(rods[0]),center(rods[9])]]}
 case 'n-distribute':return drag(490,123,445,123)
 case 'n-inverse':return [[tag('up'),vec(tag('up'),0,75)]]
 case 'n-even-odd':{const start=origin(s=>s.type==='circle');return [[start,vec(start,53*t)]]}
 case 'n-zero-times':{const start=origin(s=>s.type==='rect');return [[start,vec(start,85*t-16)]]}
 case 'n-improper':{const b=max/3;return tap(53+((t-1)%b+.5)*494/b,80+Math.floor((t-1)/b)*68)}
 case 'n-decimal-zero':{const start=center(here.filter(s=>s.tag.startsWith('erase')).at(-1));return [[start,vec(start,-77*t)]]}
 case 'n-add-laws':case 'n-mul-laws':return drag(485,123,300,123)
 case 'g-where':return tapTag('dir'+(t-1))
 case 'g-triangles':return tapTag('corner'+(t-1))
 case 'g-flat':return t===1?[[tag('handle'),vec(tag('handle'),307)]]:range(t,i=>[tag('handle',i)])
 case 'g-faces':case 'g-solids':
  if(t===6)return [...drag(157,159,157,45),...tap(157,125),...drag(510,124,356,124),...drag(157,93,157,225),...drag(165,143,477,143)]
  if(t===4)return [...drag(157,159,157,45),...tap(157,125),...drag(510,124,356,124)]
  if(id==='g-faces')return [...drag(165,141,452,130),...tap(452,130)]
  return p.goal.includes('球')?drag(116,130,465,130):drag(221,125,531,125)
 case 'g-pieces':return range(t,i=>[[300+(i-(t-1)/2)*88,131+(i%2?49:-49)]])
 case 'g-ruler':return drag(50+50*v,128,50+50*t,128)
 case 'g-move-type':{
  if(p.goal.includes('固定点'))return [arc(289,130,78,Math.PI/2,scene(t).filter(s=>s.type==='circle').at(-1).y>130?Math.PI:0,10)]
  return p.goal.includes('左')?drag(459,130,147,130):drag(147,130,459,130)
 }
 case 'g-mirror':return drag(217,130,481,130)
 case 'g-shift':return drag(66+39*v,91,66+39*t,91)
 case 'g-mirror-grid':{const start=origin(s=>s.fill==='#16866a'&&s.type==='circle');return [[start,[300+(t-v)*35,start[1]]]]}
 case 'g-shortest':return drag(300,210-41*v,300,210)
 case 'g-copy-segment':return drag(192+v*41,222,192+t*41,222)
 case 'g-route':return [[tag('handle'),tag('handle',1),tag('handle',2)]]
 case 'g-bearing':return [walk('handle',v,1),[tag('handle',1)]]
 case 'g-parallel':return here.some(s=>s.tag==='handle')?[walk('handle')]:drag(433,116,300,132)
 case 'g-pair':{const [x,y]=tag('handle',t);return [[tag('handle'),[x,207],[x,y]]]}
 case 'g-lines':return drag(152,135,52,135)
 case 'g-perimeter':{
  const [x,y]=tag('handle'),bottom=204
  return [[[x,y],[600-x,y],[600-x,bottom],[x,bottom],[x,y]]]
 }
 case 'g-notch':{
  const [x,y]=tag('handle');return [...drag(x,y,x+y-53,53),...tap(x+y-53,53)]
 }
 case 'g-area':{const q=here.find(s=>s.type==='rect');return tap(q.x+q.rx-9,q.y+q.ry-9)}
 case 'g-triangle-sum':return drag(177,115,449,182)
 case 'g-triangle-sides':{const start=origin(s=>s.type==='circle'&&s.fill==='#e85332');return [[start,vec(start,0,102)],...tap(300,206)]}
 case 'g-tri-by-side':return drag(300,151,500,151)
 case 'g-axes':return range(t,()=>[[300,130]])
 case 'g-quads':return drag(402,125,570,125)
 case 'g-parallelogram':{
  const poly=here.filter(s=>s.type==='polygon'),a=poly.at(-1),b=scene(t).filter(s=>s.type==='polygon'&&s.fill===a.fill)[0]
  return [[center(a),center(b)]]
 }
 case 'g-tri-area':return [arc(300,131,96,Math.PI*1.35,Math.PI*2.35,20)]
 case 'g-trap-area':{
  const [x,y]=origin(s=>s.type==='polygon'&&s.fill.startsWith('#ffdd62'))
  const a=Math.atan2(x-300,130-y),r=Math.min(120,Math.hypot(x-300,y-130))
  return [arc(300,130,r,a,a+Math.PI,18)]
 }
 case 'g-compound':return [[origin(s=>s.type==='rect'),center(scene(t).find(s=>s.type==='rect'))]]
 case 'g-estimate':{const start=origin(s=>s.type==='rect'&&s.fill.startsWith('#ffdd62'));return [[start,vec(start,365)]]}
 case 'g-edge':return drag(116,194,443,194)
 case 'g-surface':return range(t,i=>[tag('face'+(i+1))])
 case 'g-cube':return range(6,()=>[[161,142]])
 case 'g-tank':return [...drag(264,55,264,175),...tap(264,175)]
 case 'g-net':{const start=origin(s=>s.type==='polygon'&&s.y>125);return [[start,vec(start,0,-124)],{key:'tool:1'}]}
 case 'g-radius':return t===2?[...drag(300,130,404,130),...drag(300,130,196,130)]:drag(196,130,300,130)
 case 'g-circumference':return drag(102,123,498,123)
 case 'g-circle-area':return drag(128,130,524,130)
 case 'g-annulus':return drag(220,130,442,130)
 case 'g-cylinder-wall':case 'g-cylinder-surface':return [...drag(147,174,147,30),...drag(150,132,516,132),...tap(440,129)]
 case 'g-cylinder-volume':return [...drag(161,182,161,42),...drag(531,197,531,45)]
 case 'g-cone':return range(3,()=>[origin(s=>s.type==='polygon'&&s.tag==='cone')])
 case 'r-compare':return [walk('row')]
 case 'r-more-less':return tapTag('s'+(t-1))
 case 'r-price':return tapTag('coin'+(t-1))
 case 'r-meet':case 'r-catch':return [walk('blue')]
 case 'r-letter':{const x=origin(s=>s.type==='rect')[0];return drag(x,170,x,170-22*t)}
 case 'r-circle-trees':{
  const circle=arc(300,127,75,0,2*Math.PI,48)
  return [circle]
 }
 case 'r-trees':return [1,2].filter(i=>([0,1,3,2][v]^[0,1,3,2][t])&i).map(i=>[[i===1?68:532,107]])
 case 'r-direct':case 'r-inverse':return drag(36+66*v,192,36+66*t,192)
 case 'r-rate':return tapTag('seed'+(t-1))
 case 'r-tax':return drag(68,191,68+46.4*t,191)
 case 'r-interest':return tapTag('year'+(t-1))
 case 'r-work':return [walk('left')]
 case 'l-match':{
  const a=here.filter(s=>s.label.startsWith('面包')).map(center)
  const b=here.filter(s=>s.label.startsWith('饮料')).map(center)
  return a.flatMap(x=>b.map(y=>[x,y]))
 }
 case 'l-table':return tap(232+133*(t-1),124)
 case 'l-pairbar':return tap(176+172*(t-1),183)
 case 'l-bars':return drag(410,208,410,208-t*36)
 case 'l-line':return drag(122,207,122+(t-1)*131,207)
 case 'e-twolines':return drag(114,207,114+(t-1)*125,207)
 case 'l-tally':return range(t,i=>{
  const [x,y,X,Y]=[[0,0,93,0],[47,0,47,93],[47,42,90,42],[11,40,11,93],[0,93,98,93]][i%5]
  const a=99+150*Math.floor(i/5)
  return [[a+x,70+y],[a+X,70+Y]]
 })
 case 'l-repeat':return drag(90,112,30+60*t,112)
 case 'l-sequence':return drag(90,197,90+84*t,197)
 case 'l-leap':return tap(470,t===1?94:153)
 case 'l-month':return tap(68+(t-1)%6*91,65+106*Math.floor((t-1)/6))
 case 'l-logic':return tap(241+(t-1)*121,146)
 case 'l-order':return tap(160+(t-1)*138,65)
 case 'l-ton':return here.filter(s=>s.type==='rect'&&s.fill==='#fffdf6').map(s=>[center(s)])
 case 'l-overlap':return drag(190,126,230,126)
 case 'l-seconds':return range(Math.ceil(t/60),i=>[[57,28+48*i],[57+6*Math.min(60,t-60*i),28+48*i]])
 case 'l-mean':return range(t,i=>{
  const ys=scene(i).filter(s=>s.type==='rect'&&s.fill==='#ffdd62'&&s.x<215)
  return [center(ys.at(-1)),[300,160]]
 })
 case 'l-parallel':{const start=origin(s=>s.type==='rect'&&s.fill==='#b5e9d9');return [[start,[125,130]]]}
 case 'l-cakes':return range(t,()=>[[188,125]])
 case 'l-maybe':case 'l-certain':return tap(113+184*(t-1),214)
 case 'l-scale':return m.lab.weighPath.map(i=>[[115+185*i,228]])
 case 'l-pie':return [arc(154,130,110,0,Math.PI*t/50,24)]
 case 'l-pigeon':return range(t,i=>[[39+(.5+i%here.filter(s=>s.type==='rect').length)*518/here.filter(s=>s.type==='rect').length,188]])
 case 'e-boxes':return tap(108+191*(t-1),115)
 case 'e-balance':return tap(245,72+101*(t-1))
 case 'e-tier':return tap(35+530*(t-.5)/max,113)
 case 'e-icons':return range(t,i=>[[300+(i-(t-1)/2)*87,103]])
 case 'e-choose-chart':return tap(102+196*(t-1),126)
 case 'e-weekday':return [[origin(s=>s.label==='+7')],[origin(s=>s.label==='+'+t)]]
 }
 for(const key of ['grip','cursor','ball','piece','handle','knob','tag','tab','tip','cut','coupon'])
  if(here.some(s=>s.tag===key))return [walk(key)]
 return []
}

function* alternatives(p,t){
 const v=p.init,step=p.step||1,items=objects(p.draw(v))
 // Try other visible objects and direct controls; never modify the running lesson.
 const taps=items.filter(s=>visible(center(s))&&s.type!=='line'&&(s.tag||s.rx>=10)&&s.y>=32&&s.y<236)
 const seen=new Set()
 for(const s of taps){
  const [x,y]=center(s),o={x,y,x0:x,y0:y,v,v0:v,tag:at(items,[x,y])?.tag||'',moved:false}
  if(seen.has(x+','+y))continue
  seen.add(x+','+y)
  if(p.begin?.(o)===false||!p.tap)continue
  const a=p.tap(o)
  if(a!=null&&Number.isFinite(a)&&p.solved(Math.round(a/step)*step))yield ['other-tap',[[[x,y]]]]
 }
 for(const [i,[,val]] of (p.buttons||[]).entries()){
  let value=v
  for(let j=1;j<=16;j++){
   const n=typeof val==='function'?val(value):val
   if(!Number.isFinite(n)||value===n)break
   value=n
   if(p.solved(value)){yield ['button',range(j,()=>({key:'tool:'+i}))];break}
  }
 }
 if(!p.hideRange){
  const d=Math.round((t-v)/step)
  if(Math.abs(d)<=8)yield ['step',range(Math.abs(d),()=>({key:d>0?'plus':'minus'}))]
  if(t>=p.min&&t<=p.max)yield ['slider',[{seek:t}]]
 }
}
// For countable objects the input must match the specific item, not simply
// reach the final goal. Test left/centre/right within the painted rectangle,
// both by direct tap and by dragging from the other side of the row.
// The green surplus rods remain outside the bundle of ten.
function checkSlots(id,n,p){
 const rods=id==='n-teen'
 if(!rods&&!['n-div-1','n-div-2','n-zero-quotient'].includes(id))return
 const cells=objects(p.draw(p.init)).filter(s=>s.type==='rect'&&(rods?s.ry===56:s.y>=165&&s.y<=170)).sort((a,b)=>a.x-b.x)
 const expected=rods?cells.filter(s=>s.fill==='#343fcb').length:cells.length-1
 const errors=[],labels=cells.map((s,i)=>rods?Math.min(i+1,p.max):i)
 let count=0
 if(expected!==p.max)errors.push({expected:p.max,found:expected})
 for(const [i,s] of cells.entries()){
  // Only grab blue rods even when the target is a surplus rod.
  const last=rods?p.max-1:cells.length-1
  const start=center(cells[i<last/2?last:0])
  for(const f of [-.8,0,.8]){
   const pos=[s.x+f*s.rx,s.y]
   for(const mode of ['tap','drag']){
    const trace=run(id,n,[mode==='tap'?[pos]:[start,pos]],0,0,false,true)?.trace
    const event=trace?.[0]
    count++
    if(!event?.[mode]||event.value!==labels[i]||event.background)
      errors.push({i,mode,f,pos,want:labels[i],received:event?.value??null})
   }
  }
 }
 return {items:cells.length,checks:count,errors}
}

// When a 4px shift misses, replay the same action and use actual controls.
// Distinguish the retry from the primary pass. At most three extra presses,
// or explicitly select a clock hand and tap the intended hour on the dial.
function tryRecovery(id,n,m,plan,t,dx,dy){
 const p=m.lab,miss=run(id,n,plan,dx,dy,false,true)
 if(!miss){
  // If the down event missed the thin stroke, use an available tool.
  for(const [method,steps] of alternatives(m.lab,t)){
   if(method==='button'&&steps.length<=3&&run(id,n,steps))return steps
  }
  return null
 }
 const value=miss.trace.at(-1)?.value,d=Math.round((t-value)/p.step)
 if(!p.hideRange&&Math.abs(d)<=3){
  const buttons=range(Math.abs(d),()=>({key:d>0?'plus':'minus'}))
  if(run(id,n,plan.concat(buttons),dx,dy))return buttons
 }
 if(m.kind==='clock'){
  const hand=id==='l-day'?'hour':'minute',period=hand==='hour'?720:60
  const adj=range(Math.abs(d),()=>({key:d>0?'tool:2':'tool:1'}))
  if(adj.length<=3&&run(id,n,plan.concat(adj),dx,dy))return adj
  const a=2*Math.PI*t/period
  const fix=[{key:'hand:'+hand},[[151+90*Math.sin(a),130-90*Math.cos(a)]]]
  if(p.freeDial&&run(id,n,plan.concat(fix),dx,dy))return fix
 }else{
  const direct=(p.buttons||[]).findIndex(([,v])=>v===t)
  if(direct>=0){
   const key=[{key:'tool:'+direct}]
   if(run(id,n,plan.concat(key),dx,dy))return key
  }
 }
 return null
}

function variants(item){
 const seen=new Set(),indices=[]
 for(let i=0;i<24;i++){
  const m=item.make(i),k=JSON.stringify([m.q,m.choices,m.draw(0)])
  if(seen.has(k))continue
  seen.add(k);indices.push(i)
 }
 return indices
}
const run=runtime(),results=[],counts={},issues={},width=Number(process.env.YARD_WIDTH||375)
const height=Number(process.env.YARD_HEIGHT||Math.round(width*16/9))
const extra=/#board\s*\{\s*margin-inline:-10px/.test(raw)?20:0
const boardWidth=width<=730?width-2*Math.max(14,.04*width)+extra:Math.min(758,.94*width-91)
// Follow the mobile CSS rules. This is a geometry estimate without a browser
// (16px total landscape padding, 48px header + 10px vertical padding).
const zoomWidth=Math.min(Math.max(width,height)-16,(Math.min(width,height)-58)*600/260)
const canExpand=script.includes("case 'expand':")
const scaleFor=id=>boardWidth/(['l-hours','l-minutes','l-elapsed','l-day'].includes(id)&&width<=520?404:600)
const ids=all.filter(item=>item.make&&(!only.length||only.includes(item.id)))
for(const item of ids){
 const id=item.id
 for(const n of variants(item)){
  const m=item.make(n),p=m.lab,t=targetFor(m)
  let r,how='unreached',reason='',plan
  try{plan=lesson(id,m,t)}catch(e){reason=e.message}
  if(plan?.length){
   r=run(id,n,plan)
   if(r)how=r.trace.some(x=>x.key)?r.points?'drag-and-button':'requested-button':r.trace.some(x=>x.drag)?'drag':'tap'
  }
  if(!r){
   if(['g-perimeter','g-straight'].includes(id)&&plan?.length){
    const track=plan[0],split=Math.floor(.75*(track.length-1)),parts=[track.slice(0,split+1),track.slice(split)]
    r=run(id,n,parts)
    if(r){how='split-drag';plan=parts}
   }
   if(id==='n-teen'&&plan?.length){
    const [start,last]=plan[0],next=linear(start,last,5/9),parts=[[start,vec(start,245)],[next,vec(next,245)]]
    r=run(id,n,parts)
    if(r){how='split-drag';plan=parts}
   }
   if(!r)for(const [method,steps] of alternatives(item.make(n).lab,t)){
    r=run(id,n,steps)
    if(r){how=method;plan=steps;break}
   }
   ;(issues[id]??=[]).push([n,how,reason])
  }
  counts[how]=(counts[how]||0)+1
  if(r&&r.trace.some(s=>s.drag||s.tap)){
   // Constant hand placement offsets in CSS px, replayed on an independent state.
   const shift=4/scaleFor(id)
   const fixes={}
   const misses=['left','right','up','down'].filter((key,i)=>{
    const [dx,dy]=[[-shift,0],[shift,0],[0,-shift],[0,shift]][i]
    if(run(id,n,plan,dx,dy))return false
    fixes[key]=tryRecovery(id,n,m,plan,t,dx,dy)
    return true
   })
   if(misses.length){r.offsetMisses=misses;r.offsetRetries=fixes}
   // Tools are hidden while expanded, so only pointer-only plans qualify.
   if(canExpand&&m.kind!=='clock'&&r.trace.every(step=>!step.key&&step.seek==null)){
    r.expanded=!!run(id,n,plan,0,0,true)
    if(r.expanded&&misses.length){
     const d=4*600/zoomWidth
     r.expandedFine=[[-d,0],[d,0],[0,-d],[0,d]].every(([dx,dy])=>run(id,n,plan,dx,dy,true))
    }
   }
  }
  if(n&&r){
   const trial=run(id,n,plan,0,0,false,false,true)
   r.practice=!!trial
   if(!trial)console.error('practice failed',id,n)
  }
  const slots=checkSlots(id,n,p)
  if(slots?.errors.length)console.error(id,n,'slot test',slots.errors.slice(0,3))
  results.push({id,n,how,...r,slots,...(reason?{reason}:{})})
 }
}
const summary={source,width,height,boardWidth,lessons:ids.length,variants:results.length,counts,
 practiceTested:results.filter(r=>r.practice!=null).length,
 practicePassed:results.filter(r=>r.practice).length,
 zoomWidth:canExpand?zoomWidth:null,expandedTested:results.filter(r=>r.expanded!=null).length,
 expandedPassed:results.filter(r=>r.expanded).length,
 expandedRetry:results.filter(r=>r.expandedFine!=null).length,
 expandedRetryPassedAllFour:results.filter(r=>r.expandedFine).length,
 slotItems:results.reduce((s,r)=>s+(r.slots?.items||0),0),
 slotChecks:results.reduce((s,r)=>s+(r.slots?.checks||0),0),
 slotErrors:results.reduce((s,r)=>s+(r.slots?.errors.length||0),0),
 offsetCSS:4,offsetTested:results.filter(r=>r.points).length,
 offsetPassedAllFour:results.filter(r=>r.points&&!r.offsetMisses).length,
 offsetRetryPassedAll:results.filter(r=>r.offsetRetries&&Object.values(r.offsetRetries).every(Boolean)).length,
 pointerEvents:results.reduce((s,r)=>s+(r.points||0),0),
 shortDrags:results.filter(r=>r.trace?.some(s=>s.belowThreshold)).length,
 backgroundStarts:results.filter(r=>r.trace?.some(s=>s.background)).length}
console.log(summary,JSON.stringify(issues))
if(process.argv.includes('--json')){
 const json=JSON.stringify({summary,results})
 if(Buffer.byteLength(json)>1800000)throw Error('report exceeds budget')
 fs.writeFileSync(path.join(__dirname,process.env.PREVIEW?'../.local/pep/paths-preview.json':'paths.json'),json+'\n')
}
if(!results.length||summary.practicePassed!==summary.practiceTested||summary.slotErrors||counts.unreached||summary.expandedPassed!==summary.expandedTested||(!only.length&&(ids.length<242||ids.length!==all.length-1||results.length<933||ids.some(item=>results.filter(r=>r.id===item.id).length<3))))process.exitCode=1
