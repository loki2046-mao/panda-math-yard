// A page points at an experiment by stable source row, never by array position.
const pageExperiments=new Map()
function extendPage(band,index,spec){
 const key=band+'-'+index
 if(pageExperiments.has(key)||!(spec.max>0))throw Error('Invalid activity '+key)
 pageExperiments.set(key,{init:0,...spec})
}
function labKeys(row){return [].concat(row[8]||[]).filter(k=>pageExperiments.has(k))}
function inlineLabs(row){
 return labKeys(row).map(k=>{
  const a=pageExperiments.get(k)
  const cmd=(act,s,t='')=>'<button type="button" data-act="'+act+'" '+(t?'aria-label="'+t+'"':'')+'>'+s+'</button>'
  return '<article class="pageLab" data-lab="'+k+'" aria-label="'+esc(a.title)+'"><div class="labTop"><strong>'+esc(a.title)+'</strong>'+cmd('reset',ic('reset')+'重来')+'</div>'+
   '<p class="labGoal">'+firstButton()+esc(a.goal)+'</p>'+
   '<div class="labZoomHint">← 拖动浅蓝条，看画面两边 →</div><div class="labViewport"><svg viewBox="0 0 600 260" role="img" aria-label="'+esc(a.title)+'"></svg></div>'+
   '<div class="labTrack">'+cmd('back',ic('prev'),'上一步')+'<input type="range" min="0" max="'+a.max+'" step="1" value="'+a.init+'" aria-label="拖动看变化">'+cmd('next',ic('next'),'下一步')+cmd('play',ic('play')+'播放')+'</div>'+
   (a.buttons?.length?'<div class="labOptions">'+a.buttons.map(([t],i)=>cmd('key'+i,esc(t))).join('')+(a.tools||[]).map(([t],i)=>cmd('more'+i,esc(t))).join('')+'</div>':'')+
   '<div class="labTalk" aria-live="polite"><b></b><span></span></div><div class="labEnd"><span class="labCount"></span>'+cmd('zoom','放大看')+'</div></article>'
 }).join('')
}
function runInlineLab(el){
 const a=pageExperiments.get(el.dataset.lab),max=a.max
 const $=s=>el.querySelector(s),command=k=>$('[data-act="'+k+'"]')
 const graph=$('.labViewport svg'),slider=$('input'),play=command('play')
 let v=a.init,target=v,raf=0,timer=0,playing=false,drag=null,caption=-1
 const limit=n=>Number.isFinite(n)?Math.min(max,Math.max(0,n)):v
 const round=n=>Math.round(limit(n))
 const prefersReduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const guide=motionGuide(el,graph,a.replay?.[0]||{tap:[300,130]},()=>a.draw(a.init),key=>command('key'+key))
 el.querySelector('.showFirst').addEventListener('click',()=>{if(playing||raf){halt();cancelTween();target=round(v)}},true)
 const paint=n=>{
  v=limit(n)
  // Keep the explanation in sync with the last completed step.
  const moving=el.hasAttribute('data-moving')
  const step=moving&&Math.abs(v-target)>.00001?(target<v?Math.ceil(v):Math.floor(v)):round(v)
  graph.innerHTML=a.draw(v)
  guide(Math.abs(v-a.init)<.0001)
  if(step===caption){el.dataset.complete=String(Math.abs(step-v)<.001&&(a.solved?!!a.solved(step):step===max));return}
  caption=step
  el.dataset.stepNo=slider.value=String(step)
  const solved=a.solved?!!a.solved(step):step===max
  el.dataset.complete=String(solved&&Math.abs(step-v)<.001)
  const title=a.label?.(step)||'第 '+(step+1)+' 幅'
  $('.labTalk b').textContent=title
  $('.labTalk span').textContent=String(a.hint(step)).replace(title+'。','')||String(a.hint(step))
  slider.setAttribute('aria-valuetext',title)
  $('.labCount').textContent=(step+1)+' / '+(max+1)+'　'+(solved?'点「比原图」看变化':a.move?'拖图或点箭头':'点图向前走')
  command('back').disabled=!step
  command('next').disabled=step===max
  a.buttons?.forEach(([,s],i)=>command('key'+i).setAttribute('aria-pressed',String(s===step)))
  a.tools?.forEach(([,s],i)=>command('more'+i).disabled=step<1||step+s<1||step+s>max)
  if(!playing)play.innerHTML=step===max?ic('reset')+'重播':ic('play')+'播放'
 }
 function halt(){
  clearTimeout(timer);playing=false
  play.innerHTML=caption===max?ic('reset')+'重播':ic('play')+'播放'
 }
 function cancelTween(){cancelAnimationFrame(raf);raf=0;el.removeAttribute('data-moving')}
 function tween(end,auto=false){
  if(!auto)halt()
  cancelTween()
  const from=v,start=performance.now()
  target=round(end)
  const duration=prefersReduced||target===from?0:Math.min(1000,405+130*Math.abs(target-from))
  const tick=now=>{
   if(!el.isConnected)return
   const u=duration?Math.max(0,Math.min(1,(now-start)/duration)):1
   paint(u===1?target:from+(target-from)*u*u*(3-2*u))
   if(u<1){raf=requestAnimationFrame(tick);return}
   cancelTween()
   if(playing&&target<max)timer=setTimeout(()=>{if(el.isConnected&&playing)tween(v%1?Math.ceil(v):target+1,true)},1800)
   else halt()
  }
  el.dataset.moving='yes'
  tick(start)
 }
 function seek(n){halt();cancelTween();target=round(n);paint(n)}
 function engage(){
  if(playing){halt();cancelTween();target=round(v);play.innerHTML=ic('play')+'继续';return}
  if(v===max)seek(0)
  playing=true;play.innerHTML=ic('pause')+'暂停'
  tween(v%1?Math.ceil(v):target+1,true)
 }
 slider.oninput=()=>seek(Number(slider.value))
 el.onclick=e=>{
  const act=e.target.closest('button')?.dataset.act
  if(!act)return
  if(act==='play')engage()
  if(act==='reset')seek(a.init)
  if(act==='back'||act==='next')tween(target+(act==='next'?1:-1))
  if(act.startsWith('more'))tween(Math.max(1,target+a.tools[+act.slice(4)][1]))
  if(act.startsWith('key'))tween(a.buttons[+act.slice(3)][1])
  if(act==='zoom'){
   const zoom=el.classList.toggle('wideLab')
   $('.labEnd [data-act=zoom]').textContent=zoom?'收起':'放大看'
   if(zoom){
    el.insertAdjacentHTML('afterbegin','<button type="button" class="labClose" data-act="zoom">收起 ×</button>')
    el.scrollTop=0;$('.labViewport').scrollLeft=($('.labViewport').scrollWidth-$('.labViewport').clientWidth)/2;$('.labClose').focus({preventScroll:true})
   }else{$('.labClose')?.remove();command('zoom').focus({preventScroll:true})}
  }
 }
 el.onkeydown=e=>{if(e.key==='Escape'&&el.classList.contains('wideLab'))command('zoom').click()}
 const coords=e=>{
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(graph.getScreenCTM().inverse())
  return {x:p.x,y:p.y}
 }
 graph.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||drag)return
  halt()
  const {x,y}=coords(e)
  const feedback=document.createElement('i')
  feedback.className='touchWave'
  feedback.style.cssText='left:'+x/6+'%;top:'+y/2.6+'%'
  graph.parentElement.append(feedback);setTimeout(()=>feedback.remove(),480)
  drag={id:e.pointerId,x0:x,y0:y,v0:target,from:v,hit:e.target.closest('[data-hit]')?.dataset.hit}
  graph.setPointerCapture(e.pointerId)
 }
 const move=e=>{
  if(drag?.id!==e.pointerId)return
  const {x,y}=coords(e),{x0,y0}=drag
  if(!drag.moved&&Math.hypot(x-x0,y-y0)<10)return
  drag.moved=true
  const n=a.move?a.move({...drag,x,y,v}):drag.from+(x-x0)*max/380
  if(Number.isFinite(n))seek(n)
 }
 graph.onpointermove=move
 graph.onpointerup=e=>{
  if(drag?.id!==e.pointerId)return
  move(e)
  const o={...drag,...coords(e)}
  drag=null
  if(o.moved)tween(v)
  else {
   const next=a.tap?a.tap(o):o.v0>=max?0:o.v0+1
   if(next===o.v0&&next!==max){
    const notice=$('.labGoal')
    notice.classList.remove('labNudge')
    void notice.offsetWidth
    notice.classList.add('labNudge')
   }
   tween(next)
  }
 }
 graph.onpointercancel=graph.onlostpointercapture=e=>{
  if(drag?.id===e.pointerId){drag=null;tween(v)}
 }
 paint(v)
}

let parked=[],playIndex=[],playHome=''
function setupPark(){
 const map=new Map()
 for(const r of bookRows)for(const id of labKeys(r)){
  const a=pageExperiments.get(id)
  if(!map.has(id))map.set(id,{id,a,grade:+r[0][0],page:r[0]+'-'+r[1],unit:r[3],terms:[]})
  map.get(id).terms.push(r[3],r[4])
 }
 playIndex=Array.from(map.values())
 playIndex.push(...bookGames.map(game=>({id:game.id,grade:game.grade,game,a:game,terms:game.terms.slice()})))
}
function playMatches(words){
 return playIndex.filter(q=>(!grade||indexedTopics.get("play:"+q.id).levels.has(grade))&&matchWords(q.keywords,words))
}
function playSpot(q){
 if(q.game)return playChoices([q])
 const frame=q.id==='new-5'?0:q.id==='new-2'?1:q.id==='new-8'?1:q.a.init
 const art=q.a.draw(frame).replace(/<text\b[^>]*>[\s\S]*?<\/text>/gi,'')
 return btn('playlab:'+q.id,'<svg viewBox="0 0 600 260" aria-hidden="true">'+art+'</svg><span>'+esc(q.id==='new-2'?'谁没座位？':q.a.title)+'</span>'+ic('play'),'labLink peekLab')
}
function playChoices(pool){
 return pool.map(q=>btn('playlab:'+q.id,'<span>'+esc(q.a.title)+'</span>'+ic('play'),'labLink')).join('')
}
function enterPlay(id){
 if(!location.hash.startsWith('#play-')){
  playHome=location.hash
  location.hash='#play-'+id
 }else{history.replaceState(null,'','#play-'+id);route()}
}
function showPlay(id){
 const q=playIndex.find(r=>r.id===id)
 if(!q){library();return}
 const shownLevel=setActivityLevel('play:'+q.id,q.grade,playHome)
 if(q.game){showBookGame(q);return}
 const items=playIndex.filter(r=>r.grade===q.grade),i=items.indexOf(q)
 const next=items[(i+1)%items.length]
 document.title=q.a.title+' · 会动的算式'
 paper.className='library playRoom'
 paper.innerHTML='<div class="topline">'+btn('unplay',ic('back')+'返回','text')+'<span>'+gradeName(shownLevel)+' · '+(shownLevel>=5?'数学实验':'动手玩')+'</span>'+btn('shuffle:'+q.id,ic('swap')+'换一个','text')+'</div>'+
 inlineLabs([,,,,,,,,id])+
 '<div class="parkNext">'+(playHome.startsWith('#guide-')?btn('unplay',ic('book')+'回本单元','text'):btn('shelf:'+q.page,ic('book')+'人教版练习','text'))+btn('playlab:'+next.id,'接着玩 · '+esc(next.a.title)+ic('next'),'forward')+'</div>'
 runInlineLab(paper.querySelector('.pageLab'))
 window.scrollTo(0,0)
}
function homePlay(s){
 if(!playIndex.length||mode)return ''
 const pool=playMatches(s)
 if(!pool.length)return ''
 if(s.length)pool.sort((a,b)=>Number(!!b.game)-Number(!!a.game))
 const list=s.length?pool.slice(0,6):['new-2','new-5','new-8','new-7','12-19','12-87','12-7','12-46','34-2','56-135'].map(id=>pool.find(q=>q.id===id)).filter(Boolean)
 const featured=[...new Set([...list,...pool])].slice(0,s.length?6:3)
 parked=pool.filter(q=>!featured.includes(q))
 const extra=s.length||grade?'':courseToy('g-solids','翻一翻圆柱','18 0 275 260')+courseToy('l-elapsed','拨一拨时钟','15 0 272 260')
 const cards=s.length?playChoices(featured):featured.map(playSpot).join('')+extra
 const bar='<div class="parkBar"><h2>'+(s.length?'相关玩法':grade>=5?'数学实验':grade>=3?'动手验证':grade?gradeName(grade)+'动手玩':'动手玩')+'</h2>'+btn('shuffle:',ic('swap')+'随机玩一个','text')+'</div>'
 const rest=parked.length?'<details id="parkAll"><summary><span class="closedLabel">全部 '+pool.length+' 个玩法</span><span class="openLabel">收起玩法</span></summary><div class="restLabs"></div></details>':''
 return '<section class="parkShelf">'+bar+'<div class="parkList'+(s.length?'':extra?' toyStrip five':' toyStrip')+'">'+cards+'</div>'+rest+'</section>'
}
