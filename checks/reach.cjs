// Inspect the same standalone HTML used by school.cjs. Serial CPU-only estimates.
// Run "node checks/reach.cjs" or add --record to refresh checks/reach.json.
// PREVIEW=1 selects .local/preview.html. No DOM layout, screenshot or network.
'use strict'
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const source=process.env.PREVIEW?'.local/preview.html':'release/会动的算式·小学数学.html'
const raw=fs.readFileSync(path.resolve(__dirname,'..',source),'utf8')
const code=raw.split('<script>')[1].split('</script>')[0]
const noop={addEventListener(){}}
const context={document:{...noop,getElementById(){return noop}},window:{...noop,innerWidth:320},history:{},matchMedia:()=>({matches:true})}
vm.runInNewContext(code.slice(0,code.lastIndexOf('route()'))+'globalThis.courses=all;})();',context)
const widths=[320,360,390],round=n=>Number(n.toFixed(2))
// Portrait, standard scale. Compare the same SVGs with the original margins
// and the widened board. Rotated/enlarged mode depends on available height.
const margin=-10
const boxWidth=(w,m=margin)=>w-2*Math.max(14,.04*w)-2*m
const hasNegativeMargin=/#board[^{}]*\{[^}]*margin-inline:\s*-10px/.test(raw.split('<script>')[0])
const lo=a=>a.length?Math.min(...a):Infinity
const samples=[],groups={},stats={lessons:0,variants:0,labFrames:0,explanationFrames:0}
const idMatrix=[1,0,0,1,0,0]
function product([a,b,c,d,e,f],[g,h,i,j,k,l]){
  return [a*g+c*h,b*g+d*h,a*i+c*j,b*i+d*j,a*k+c*l+e,b*k+d*l+f]
}
const numbers=s=>(s.match(/-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/ig)||[]).map(Number)
function compose(m,s){
  for(const [,op,args] of s.matchAll(/(\w+)\(([^)]*)\)/g)){
    const [x,y,z]=numbers(args)
    if(op==='translate')m=product(m,[1,0,0,1,x,y||0])
    else if(op==='scale')m=product(m,[x,0,0,y??x,0,0])
    else if(op==='rotate'){
      const co=Math.cos(x*Math.PI/180),si=Math.sin(x*Math.PI/180),a=y||0,b=z||0
      m=product(m,[co,si,-si,co,a*(1-co)+b*si,b*(1-co)-a*si])
    }else if(op==='matrix')m=product(m,numbers(args))
    else throw Error('Unhandled transform '+op)
  }
  return m
}
// AABB for tagged shapes, including transparent rect/circle/stroke pads. A curve
// uses its control polygon; an arc contributes its endpoints. A box spanning a
// slanted object can overstate usable width, so it is not a hit-test.
function pathPoints(d){
  let x=0,y=0,bx=0,by=0
  const points=[]
  for(const [,op,body] of d.matchAll(/([MLHQVACTZS])([^MLHQVACTZS]*)/gi)){
    const values=numbers(body),key=op.toUpperCase(),rel=key!==op
    const size={H:1,V:1,M:2,L:2,Q:4,C:6,A:7,T:2,S:4,Z:1}[key]
    if(key==='Z'){x=bx;y=by;continue}
    for(let j=0;j<values.length;j+=size){
      const a=rel?x:0,b=rel?y:0
      if(key==='H')x=a+values[j]
      else if(key==='V')y=b+values[j]
      else{
        if(key!=='A')for(let k=0;k<size-2;k+=2)points.push([a+values[j+k],b+values[j+k+1]])
        x=a+values[j+size-2];y=b+values[j+size-1]
      }
      if(key==='M'&&j===0){bx=x;by=y}
      points.push([x,y])
    }
  }
  return points
}
function extent(owner,kind,a,m,text,font){
  let points=[],x=+a.x||0,y=+a.y||0,w=+a.width||0,h=+a.height||0
  if(kind==='circle'||kind==='ellipse'){
    w=2*(a.r||a.rx);h=2*(a.r||a.ry);x=+a.cx-w/2;y=+a.cy-h/2
  }else if(kind==='line')points=[[+a.x1,+a.y1],[+a.x2,+a.y2]]
  else if(kind==='path')points=pathPoints(a.d)
  else if(kind==='polygon'||kind==='polyline'){
    const coords=numbers(a.points)
    for(let j=0;j<coords.length;j+=2)points.push([coords[j],coords[j+1]])
  }else if(kind==='text'){
    w=Array.from(text).reduce((n,c)=>n+font*(c.charCodeAt(0)<128?.58:1),0)
    h=font;x-=w/2;y-=a['dominant-baseline']==='central'?h/2:h*.82
  }else if(kind!=='rect')throw Error('Unhandled '+kind)
  if(w&&h)points=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]
  const pad=a.stroke&&a.stroke!=='none'?(Number(a['stroke-width'])||1)*.5:0
  const [a1,b1,c1,d1,e1,f1]=m,sx=pad*Math.hypot(a1,c1),sy=pad*Math.hypot(b1,d1)
  for(const [u,v] of points){
    const px=a1*u+c1*v+e1,py=b1*u+d1*v+f1
    if(!Number.isFinite(px+py))throw Error(JSON.stringify({kind,a,m,u,v}))
    owner.x=Math.min(owner.x,px-sx);owner.y=Math.min(owner.y,py-sy)
    owner.X=Math.max(owner.X,px+sx);owner.Y=Math.max(owner.Y,py+sy)
  }
  if(a.fill==='transparent'||a.stroke==='transparent')owner.padded=true
}
function measure(svg,interactive){
  const stack=[{m:idMatrix,opacity:1}],hits=[],fonts=[]
  for(const token of svg.matchAll(/<(\/?[\w:-]+)([^>]*)>/g)){
    const [,kind,body]=token
    if(kind==='/g'){stack.pop();continue}
    if(kind.startsWith('/'))continue
    if(kind!=='g'&&kind!=='text'&&(!interactive||!stack.at(-1).hit))continue
    const a={}
    for(const [,key,val] of body.matchAll(/([\w-]+)="([^"]*)"/g))a[key]=val
    const parent=stack.at(-1),m=a.transform?compose(parent.m,a.transform):parent.m
    const opacity=parent.opacity*Number(a.opacity??1)
    let hit=parent.hit
    if(kind==='g'){
      if(interactive&&a['data-hit']){
        hit={tag:a['data-hit'],x:Infinity,y:Infinity,X:-Infinity,Y:-Infinity,padded:false}
        hits.push(hit)
      }
      if(!body.endsWith('/'))stack.push({m,opacity,hit})
      continue
    }
    if(opacity<.05)continue
    let text='',font=0
    if(kind==='text'){
      const start=token.index+token[0].length
      text=svg.slice(start,svg.indexOf('<',start)).trim()
      font=Number(a['font-size']||16)
      if(text)fonts.push(font*Math.hypot(m[2],m[3]))
    }
    if(hit&&a['pointer-events']!=='none')extent(hit,kind,a,m,text,font)
  }
  const objects=[]
  for(const h of hits){
    const x=Math.max(0,h.x),y=Math.max(0,h.y),X=Math.min(600,h.X),Y=Math.min(260,h.Y)
    if(x>=X||y>=Y)continue
    objects.push({...h,x,y,X,Y,size:Math.min(X-x,Y-y)})
  }
  return {objects,font:lo(fonts)}
}
// A tagged shape and the acceptance logic are different measurements. Sample
// horizontal/vertical tap lanes from the starting scene. Consecutive changes in
// at least four distinct choices give an estimated pitch, not a target width.
// Matching tags use the frontmost approximate box. This deliberately also runs
// on diagrams with no tags because many respond directly to x/y.
function tapPitch(p,objects){
  const v=p.init,step=p.step||1,min=p.min??0
  const pitches=[]
  if(!p.tap||p.max-min<3*step)return Infinity
  for(const horizontal of [true,false]){
    const rows=horizontal?[65,95,130,170,205]:[110,196,300,404,490]
    for(const cross of rows){
      let prev=null,width=0,lanes=[]
      function endLine(){
        if(new Set(lanes.map(a=>a[0])).size>=4){
          const list=lanes.slice(1,-1).map(a=>a[1]).sort((a,b)=>a-b)
          pitches.push(list[Math.floor(list.length/2)])
        }
        lanes=[]
      }
      for(let axis=.5;axis<=(horizontal?600:260);axis++){
        const x=horizontal?axis:cross,y=horizontal?cross:axis
        let tag=''
        for(let i=objects.length-1;i>=0;i--){
          const h=objects[i]
          if(x>=h.x&&x<=h.X&&y>=h.y&&y<=h.Y){tag=h.tag;break}
        }
        const o={v0:v,v,x,y,x0:x,y0:y,tag,moved:false}
        const result=p.begin?.(o)===false?null:p.tap(o)
        const value=Number.isFinite(result)?Math.min(p.max,Math.max(min,min+step*Math.round((result-min)/step))):null
        if(value===prev){width++;continue}
        if(prev!==null)lanes.push([prev,width])
        if(value===null)endLine()
        prev=value;width=1
      }
      if(prev!==null)lanes.push([prev,width])
      endLine()
    }
  }
  return lo(pitches)
}
function sample(item){
  if(!item.make)return // chicken is the independent iframe
  stats.lessons++
  const seen=new Set()
  for(let j=0;j<24;j++){
    const m=item.make(j),sig=JSON.stringify([m.q,m.choices,m.draw(0)])
    if(seen.has(sig))continue
    seen.add(sig);stats.variants++
    const p=m.lab,min=p.min??0,step=p.step||1
    const values=new Set([p.init,min,p.max,min+step*Math.round((p.max-min)/step/2)])
    if(m.laboratoryTime)values.add(m.laboratoryTime(m.steps.length-1))
    else if((p.max-min)/step<=128){
      for(let v=min;v<=p.max;v+=step)if(p.solved(v)){values.add(v);break}
    }
    let labFont=Infinity,explainFont=Infinity,tagSize=Infinity,smallTag='',initial=[]
    for(const v of values){
      const {font,objects}=measure(p.draw(v),true)
      if(v===p.init)initial=objects
      labFont=Math.min(labFont,font)
      stats.labFrames++
      for(const h of objects)if(h.size<tagSize){tagSize=h.size;smallTag=h.tag+(h.padded?'*':'')}
    }
    for(let i=0;i<m.steps.length;i++){
      const {font}=measure(m.draw(i),false)
      stats.explanationFrames++
      explainFont=Math.min(explainFont,font)
    }
    const pitch=tapPitch(p,initial)
    const row={id:item.id,j,labFont,explainFont,tagSize,smallTag,pitch,initial:initial.length,
      view:m.kind==='clock'?404:600,alternate:!p.hideRange?'range':p.buttons?.length?'buttons':'none'}
    samples.push(row)
    ;(groups[item.id]??=[]).push(row)
  }
}
for(const item of context.courses)sample(item)
const px=(row,key,width,m=margin)=>row[key]*boxWidth(width,m)/row.view
function summary(rows,w,m=margin){
  const count=fn=>rows.filter(fn).length
  return {width:w,svgWidth:round(boxWidth(w,m)),variants:rows.length,initialTagged:count(r=>r.initial),
    tagged:count(r=>isFinite(r.tagSize)),tagLt24:count(r=>px(r,'tagSize',w,m)<24),tagLt16:count(r=>px(r,'tagSize',w,m)<16),
    pitchMeasured:count(r=>isFinite(r.pitch)),pitchLt12:count(r=>px(r,'pitch',w,m)<12),
    labText:count(r=>isFinite(r.labFont)),labLt12:count(r=>px(r,'labFont',w,m)<12),
    labLt11:count(r=>px(r,'labFont',w,m)<11),labLt10:count(r=>px(r,'labFont',w,m)<10),explainLt12:count(r=>px(r,'explainFont',w,m)<12),
    noModelAlternate:count(r=>r.alternate==='none')}
}
const numeric=samples.filter(v=>v.id.startsWith('n-'))
const results={source,stats,marginInline:margin,negativeMarginDetected:hasNegativeMargin,
  baseline:{marginInline:0,all:widths.map(w=>summary(samples,w,0)),numbers:widths.map(w=>summary(numeric,w,0))},
  method:'Widths and SVG scaling assume standard portrait mode with 0px (baseline) and -10px (all, numbers and byId) margins. The clock uses width 404, other diagrams 600. Zoom and rotated mode excluded. Numeric flags are for triage, not accessibility verdicts. AABB estimates include transparent pads (*), not global coordinate fallback, exact curve interiors or occlusion. Pitch uses 1-unit tap scans across the initial model; not all diagrams have four choices on one line. Fonts use visible SVG text (>5% opacity). Null = no measurable sample. Model alternates reflect lab.hideRange and lab.buttons only, before runtime controls. Chicken iframe excluded.',
  widths,all:widths.map(w=>summary(samples,w)),numbers:widths.map(w=>summary(numeric,w)),
  columns:['variants','smallest tagged object (* padded)','min short side px','min lane pitch px','min lab font px','min explanation font px','alternatives'],
  byId:{}}
for(const [id,rows] of Object.entries(groups)){
  const sizes=field=>widths.map(w=>{const v=lo(rows.map(r=>px(r,field,w)));return isFinite(v)?round(v):null})
  const first=rows.reduce((z,r)=>z.tagSize<r.tagSize?z:r)
  results.byId[id]=[rows.length,first.smallTag,...['tagSize','pitch','labFont','explainFont'].map(sizes),[...new Set(rows.map(r=>r.alternate))].join('/')]
}
console.log(stats)
if(!hasNegativeMargin)console.log('No -10px #board rule detected. The widened numbers are projections.')
console.log('Margin-inline 0 → -10px. Counts by variant.')
console.table(widths.map((w,k)=>{
  const a=results.baseline.all[k],b=results.all[k]
  return {width:w,SVG:a.svgWidth+' → '+b.svgWidth,tagLt24:a.tagLt24+' → '+b.tagLt24,
    labLt12:a.labLt12+' → '+b.labLt12,explainLt12:a.explainLt12+' → '+b.explainLt12}
}))
console.log('Expanded board, below-screen thresholds per variant (all / n-*)')
for(const table of [results.all,results.numbers])console.table(table.map(({width,variants,tagged,tagLt24,tagLt16,pitchLt12,labLt12,labLt11,labLt10})=>({width,variants,tagged,tagLt24,tagLt16,pitchLt12,labLt12,labLt11,labLt10})))
if(process.argv.includes('--record'))fs.writeFileSync(path.join(__dirname,'reach.json'),JSON.stringify(results,null,0)+'\n')
if(process.argv.includes('--details'))for(const [id,row] of Object.entries(results.byId))console.log(id,...row)
