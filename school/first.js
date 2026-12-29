// First moves verified in the browser. Show a gesture without moving any
// of the child's pieces. Compare against the untouched drawing, not a bitmap.
const firstMoves=/*FIRST_STEPS*/{}
function firstButton(){return '<button type="button" class="showFirst" aria-pressed="false">看手势</button>'}
function motionGuide(area,svg,step,firstFrame,keyFor){
 const control=area.querySelector?.('.showFirst')
 if(!control||!step||!svg)return ()=>{}
 let original=true,ghost=null,marked=null,timeout=0,last=null
 function clear(){
  clearTimeout(timeout)
  ghost?.remove()
  marked?.classList.remove('tryThis')
  ghost=marked=null
  control.setAttribute('aria-pressed','false')
  control.textContent=original?'看手势':'比原图'
 }
 const change=initial=>{
  if(last===initial)return
  original=last=initial;clear()
 }
 function start(e){
  if(e.target.closest('.showFirst'))return
  if(ghost||marked)clear()
 }
 area.addEventListener('pointerdown',start,true)
 area.addEventListener('keydown',start,true)
 control.onclick=e=>{
  e.stopPropagation()
  if(ghost||marked){clear();return}
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  control.setAttribute('aria-pressed','true')
  if(original&&step.key!=null){
   const key=keyFor(step.key)
   if(!key){clear();return}
   marked=key;key.classList.add('tryThis')
   control.textContent='点亮框'
   if(key.getBoundingClientRect().bottom>innerHeight)key.scrollIntoView({block:'center',behavior:'instant'})
   timeout=setTimeout(clear,4400)
   return
  }
  if(svg.getBoundingClientRect().bottom>innerHeight-10||svg.getBoundingClientRect().top<0)svg.scrollIntoView({block:'center',behavior:'instant'})
  const layer=ghost=document.createElementNS('http://www.w3.org/2000/svg','g')
  layer.setAttribute('pointer-events','none')
  layer.setAttribute('aria-hidden','true')
  layer.classList.add('moveClue')
  if(!original){
   const b=svg.viewBox.baseVal
   layer.innerHTML='<rect x="'+b.x+'" y="'+b.y+'" width="'+b.width+'" height="'+b.height+'" fill="#fffdf7"/>'+firstFrame()
   for(const node of layer.querySelectorAll('[data-hit]'))node.removeAttribute('data-hit')
   control.textContent='回现在'
   svg.append(layer)
   timeout=setTimeout(clear,3400)
   return
  }
  const pts=step.drag||[step.tap]
  if(!pts[0]){clear();return}
  // Keep the clue short, even when the correct solution takes several turns.
  let d=0,ds=[0],part=[pts[0]]
  for(let j=1;j<pts.length&&d<105;j++){
   const [x,y]=pts[j-1],dx=pts[j][0]-x,dy=pts[j][1]-y,len=Math.hypot(dx,dy)
   if(!len)continue
   const k=Math.min(1,(105-d)/len)
   d+=k*len;ds.push(d);part.push([x+dx*k,y+dy*k])
  }
  let line=''
  if(part.length>1){
   const [a,b]=part.at(-2),[x,y]=part.at(-1)
   line='<polyline points="'+part.join(' ')+'" fill="none" stroke="#992e16" stroke-width="6" stroke-dasharray="7 6" stroke-linecap="round"/><path transform="translate('+x+' '+y+') rotate('+Math.atan2(y-b,x-a)*180/Math.PI+')" d="M-22 -13 L2 0 -22 13" stroke="#992e16" fill="none" stroke-linecap="round" stroke-width="6"/>'
  }
  layer.innerHTML=line+'<g><circle r="26" fill="#ffca2b" fill-opacity=".34" stroke="white" stroke-width="7"/><circle r="26" fill="none" stroke="#a43721" stroke-width="4"/><circle r="8" fill="#a43721" stroke="#fff" stroke-width="2"/></g>'
  svg.append(layer)
  const current=performance.now()
  const tick=t=>{
   if(!layer.isConnected||ghost!==layer)return
   const f=reduced?0:Math.min(1,Math.max(0,((t-current)%1500-300)/930))
   let [x,y]=part[0]
   if(d){
    const at=f*d
    let i=1;while(i<ds.length-1&&ds[i]<at)i++
    const q=(at-ds[i-1])/(ds[i]-ds[i-1])
    x=part[i-1][0]+q*(part[i][0]-part[i-1][0])
    y=part[i-1][1]+q*(part[i][1]-part[i-1][1])
   }
   layer.lastElementChild.setAttribute('transform','translate('+x+' '+y+') scale('+(d||reduced?1:1+.19*Math.sin(4*Math.PI*f))+')')
   if(!reduced)requestAnimationFrame(tick)
  }
  tick(current);control.textContent=d?'这样拖':'点这里'
  timeout=setTimeout(clear,4400)
 }
 change(true)
 return change
}
