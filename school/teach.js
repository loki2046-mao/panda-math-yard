// The table top stays in the DOM while its contents move, so pointer capture
// survives changes in the number of pieces. All lessons use a 600 × 260 stage.
let destination=null
const jump=(key,txt)=>btn(key,txt+' '+ic('go'),'cta')
const dialView=()=>task().kind==='clock'&&window.innerWidth<=520?'-51 0 404 335':'0 0 600 260'
window.addEventListener('resize',()=>{
 if(!state||!cur||!$('drawing')||task().kind!=='clock')return
 $('drawing').setAttribute('viewBox',dialView())
 paint(position)
})
const board=(kind='lab')=>'<div id="board" class="'+kind+'"><svg id="drawing" viewBox="'+dialView()+'" role="img" aria-label="'+esc(kind==='lab'?bench().goal:'题目示意图')+'"></svg></div>'
const range=(min,max,step,label)=>'<input type="range" id="seek" aria-label="'+esc(label)+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+min+'">'
const bench=()=>state.dialHold?task().lab:state.page===1?state.base.lab:state.page===4?(state.ex.exam||state.ex.lab):null
const snap=(p,v)=>{const lo=p.min??0,k=p.step||1;return boundValue(p,+(lo+k*Math.round((v-lo)/k)).toFixed(7))}
const boundValue=(p,v)=>p.freeDial?v:Math.max(p.min??0,Math.min(p.max,v))
const tabs=m=>{
 const type=m.kind,writing=!!blanks(m).length
 const pair=({clock:['拨一拨','看走法'],measure:['量一量','看刻度'],shape:['动手试','看变化'],chart:['读一读','看图解'],logic:['试一试','看推理'],relation:['摆一摆','理关系'],life:['动手试','看过程'],data:['读图表','看变化']})[type]||['动手试',m.choices?'看图解':'看算式']
 return [m.lab?.tab||pair[0],m.explainTab||pair[1],writing?'填步骤':'辨一辨','换题练']
}
function handControl(){
 return '<div class="grabMode" role="group" aria-label="选择要拨的指针">'+[['auto','自动选针'],['minute','只拨分针'],['hour','只拨时针']].map(([key,title])=>btn('hand:'+key,title,'setHand','aria-pressed="'+((state.preferred||'auto')===key)+'"')).join('')+'</div>'
}
function selectHand(key){
 if(gesture)return
 const p=bench()
 if(!p?.freeDial)return
 state.preferred=key==='auto'?null:key
 paper.querySelectorAll('.setHand').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cmd==='hand:'+key)))
 if(destination!==null){const to=destination;stop();paint(to)}
 else paint(position)
}
function focusBoard(expand){
 const body=$('body')
 if(!body||!$('drawing'))return
 if(gesture)cancelDrag({pointerId:gesture.id})
 if(expand)state.scrollBefore=window.scrollY
 body.classList.toggle('focusBoard',expand)
 $('expand').setAttribute('aria-expanded',String(expand))
 $('expand').textContent=(expand?'缩小':'放大')+(state.page===2?'动画':'教具')
 if(!expand)window.scrollTo(0,state.scrollBefore||0)
 $('expand').focus({preventScroll:true})
}
paper.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('body')?.classList.contains('focusBoard'))focusBoard(false)
})
// A native range can lose vertical touch moves after a quarter-turn in
// mobile Chrome. Keep the range keyboard-accessible, but use its on-screen
// track to map a finger in enlarged playback.
function scrubTimeline(e){
 const bar=e.target.closest('.focusBoard .timeline')
 if(!bar)return
 if(e.type==='pointerdown'){
   if(!e.isPrimary||e.button!==0||gesture)return
   e.preventDefault()
   bar.setPointerCapture(e.pointerId)
   stop()
 }else if(!bar.hasPointerCapture(e.pointerId))return
 const input=$('seek'),b=input.getBoundingClientRect(),turned=b.height>b.width
 const distance=turned?e.clientY-b.top:e.clientX-b.left
 const extent=turned?b.height:b.width
 const target=limit((distance-8)/Math.max(1,extent-16),1)*Number(input.max)
 paint(target)
}
for(const evt of ['pointerdown','pointermove','pointerup'])paper.addEventListener(evt,scrubTimeline)
function samplePanel(){
 const m=state.base
 if(!m.bag)return ''
 return '<section class="sampleBag"><div class="sampleKeys">'+btn('draw:1','摸一次','piece')+btn('draw:10','连摸十次','piece')+btn('draw:0','清空记录','text')+'</div><div id="tally" role="status"></div></section>'
}
function drawSample(n=0,keep=false){
 if(!state.base.bag||!$('tally'))return
 const {red,blue}=state.base.bag
 if(!state.trials||(!n&&!keep))state.trials={red:0,blue:0,last:[]}
 const r=state.trials
 for(let i=0;i<n;i++){
   const hit=Math.random()*(red+blue)<red?'red':'blue'
   r[hit]++;r.last.push(hit)
 }
 r.last=r.last.slice(-10)
 const k=r.red+r.blue
 const comment=!k?'每次摸完都放回，摇匀后再摸。':!red?'袋里没有红球。怎样摇也摸不到红球。':!blue?'袋里全是红球。每次摸出的都是红球。':red===blue?'两色机会相同，摸到的次数不一定相同。':'摸了几次的记录会变。球放回后，两种颜色的机会没变。'
 $('tally').innerHTML=(k?'<div class="sampleRow">'+r.last.map((color,i)=>'<span class="'+color+(n&&i>=r.last.length-n?' drawn':'')+'" style="--i:'+Math.max(0,i-r.last.length+n)+'">'+(color==='red'?'红':'蓝')+'</span>').join('')+'</div><strong>共 '+k+' 次　红 '+r.red+' 次　蓝 '+r.blue+' 次</strong>':'')+'<p>'+(k>10?'上面只显示最近 10 次。':'')+comment+'</p>'
}
function toolsFor(p){
 const keys=(p.buttons||[]).map(([title],i)=>btn('tool:'+i,esc(title),'piece')).join('')
 const zoom=p.freeDial?'':btn('expand','放大教具','widen','id="expand" aria-expanded="false"')
 const goal=state.page===1&&openerComparisons.has(cur.id)?'<span id="openerGoal">'+display(p.goal)+'</span>':display(p.goal)
 return '<div class="instruction"><p class="goal">'+(state.page===1?firstButton():'<span>动手</span>')+goal+'</p>'+zoom+'</div>'+board()+(p.freeDial?handControl():'')+
 '<div class="touchline" aria-live="polite"><strong id="amount"></strong><span id="advice"></span></div>'+
 '<div class="toolbox">'+(keys?'<div class="pieces">'+keys+'</div>':'')+(p.hideRange?'':'<div class="controls">'+sq('minus','prev','往回一步')+range(p.min??0,p.max,p.step||1,'调节教具')+sq('plus','next','向前一步')+'</div>')+'</div>'
}
// Neighbouring textbook questions use the same object in a different way.
function relatedLesson(){
 const next={
 'g-solids':['g-cylinder-wall','贴满罐身，要用多大一张纸？'],
 'g-faces':['g-solids','罐子的侧面能印出一个圆吗？'],
 'g-circumference':['g-cylinder-wall','绕圆一周的线，展开后在哪里？'],
 'g-cylinder-wall':['g-cylinder-surface','再给罐子贴上盖和底，要多用几张纸？'],
 'g-cylinder-surface':['g-cylinder-volume','包住罐子和装满罐子，量的是同一件事吗？'],
 'g-cylinder-volume':['g-cone','底和高都一样，换成圆锥能装多少？'],
 'g-cone':['g-cylinder-volume','同底同高的圆柱呢？'],
 'l-maybe':['l-certain','哪种情况能保证摸到红球？'],
 'l-certain':['l-maybe','换一袋两种颜色都有的球，哪种机会更大？'],
 'l-hours':['l-minutes','不到整时，短针该怎么看？'],
 'l-minutes':['l-elapsed','长针跨过 12，经过的分钟怎么算？'],
 'l-elapsed':['l-day','同样的钟面，怎么区分上午和下午？'],
 'g-parallelogram':['g-tri-area','把两个一样的三角形拼起来看看。'],
 'g-tri-area':['g-trap-area','换成两个相同的梯形，还能拼吗？'],
 'l-bars':['l-pairbar','多一种颜色后，怎样比较两天的借书量？'],
 'l-line':['e-twolines','两条折线，怎么读同一天的温差？'],
 'n-denominator':['n-unlike-plus','格子一样大了，怎样把两段接起来？'],
 'r-floor':['r-ceil','换成所有东西都要装走，剩下的怎么办？'],
 'r-ceil':['r-floor','如果只算装满的盒子呢？'],
 'r-meet':['r-catch','改成同向跑，两人的距离怎么变？']
 }[cur.id]
 if(!next)return ''
 const [id,text]=next
 return '<aside class="related">'+btn('open:'+id,'<span><small>接着试 · '+gradeName(byId.get(id).grade)+' · '+esc(byId.get(id).title)+'</small>'+esc(text)+'</span>'+ic('go'))+'</aside>'
}
function phase(n,replay=false,keep=false){
 stop();gesture=null;state.preferred=null;state.dialHold=false;state.page=n;
 $('body').classList.remove('focusBoard')
 $('body').classList.toggle('isDial',task().kind==='clock');state.solution=replay
 const m=task(),last=m.steps.length-1,labels=tabs(m),p=m.lab
 $('phases').innerHTML=labels.map((t,i)=>btn('phase:'+(i+1),'<i>0'+(i+1)+'</i>'+t,n===i+1?'on':'','aria-current="'+(n===i+1?'step':'false')+'"')).join('')
 const q='<h2 class="question">'+display(n===1&&p.question?p.question:m.q)+'</h2>'
 const el=$('body')
 if(n===1){
   el.innerHTML=q+toolsFor(p)+samplePanel()+'<div class="foot">'+btn('rewind',ic('reset')+(p.freeDial?'回到起点':'重来'),'text')+jump('start',labels[1])+'</div>'
   $('drawing').guide=motionGuide(el,$('drawing'),firstMoves[cur.id],()=>p.draw(p.init),k=>el.querySelector('[data-cmd="'+k+'"]'))
   paint(state.manual);drawSample(0,true)
 }else if(n===2){
   const zoom=m.kind==='clock'?'':btn('expand','放大动画','widen','id="expand" aria-expanded="false"')
   el.innerHTML=(zoom?'<div class="instruction previewHead">'+q+zoom+'</div>':q)+board(m.kind==='clock'?'dialplay':'playback')+'<div class="formula"><div id="expr"></div><div id="why"></div></div><div class="controls">'+btn('toggle',ic('play')+'播放','play','id="motion"')+'<span class="timeline">'+range(0,last,.001,'动画进度')+'</span>'+'<span id="counter"></span></div><div class="foot"><div class="marks">'+m.steps.map((a,i)=>btn('step:'+i,i+1,'num','aria-label="第 '+(i+1)+' 步"')).join('')+'</div>'+jump(replay?'retry':'phase:3',replay?'回去作答':labels[2])+'</div>'
   paint(state.step||0)
 }else if(n===3){
   notes(m,q,el)
 }else practice()
 if(n===1&&cur.id==='p-unit')el.insertAdjacentHTML?.('beforeend',btn('playlab:books-14','再试试一脚、一步和一庹'+ic('go'),'storyStart'))
 if(n===1||n===3)el.insertAdjacentHTML?.('beforeend',relatedLesson()+bookLinks(cur.id))
 if(!keep)window.scrollTo(0,0)
}
function paint(v,tween){
 const p=bench(),svg=$('drawing')
 if(!svg)return
 const m=task()
 position=p?boundValue(p,v):limit(v,m.steps.length-1)
 if($('seek')&&!state.dialHold)$('seek').value=position
 const hold=gesture||(p?.freeDial&&state.preferred?{hand:state.preferred}:undefined)
 const scene=p?p.draw(position,hold,p.discrete?tween:undefined):m.draw(position)
 svg.guide?.(Math.abs(position-p?.init)<.0001)
 if(svg.lastScene!==scene){
   // Leave the 60 fixed tick marks in place during a drag.
   const moving=m.kind==='clock'&&svg.querySelector?.('.clockHands')
   const marker='<g class="clockHands">'
   if(moving&&scene.includes(marker))moving.innerHTML=scene.slice(scene.indexOf(marker)+marker.length,-4)
   else svg.innerHTML=scene
   svg.lastScene=scene
 }
 if(p){
   // Always pass a boolean. DOMTokenList.toggle(name, undefined) flips the class on each drag frame.
   const n=snap(p,position),ok=Boolean(p.solved(n)&&destination===null&&(!gesture?.moved||p.freeDial))
   if(state.dialHold){
     if(!state.solution)state.manual=n
     $('counter').textContent='手动'
     paper.querySelectorAll('.num.on').forEach(b=>b.classList.remove('on'))
     $('expr').dataset.i='manual'
     $('expr').textContent='自己拨 · '+p.label(n)
     $('why').textContent=p.hint(n)
     $('motion').innerHTML=ic('play')+'续播'
     return
   }
   if(state.page===1){
    state.manual=n
    const goal=$('openerGoal')
    if(goal&&goal.solved!==ok){
     goal.solved=ok
     goal.textContent=ok?openerComparisons.get(cur.id):p.goal
     svg.setAttribute('aria-label',goal.textContent)
    }
   }
   else{if(state.test!==n&&state.ex.checkDial)clearFeedback();state.test=n}
   const labelFor=state.page===4&&p.practiceLabel||p.label
   const hintFor=state.page===4&&p.practiceHint||p.hint
   const movingHand=gesture?.hand||state.preferred
   const settling=!!p.discrete&&destination!==null
   const label=settling?labelFor(snap(p,tween?.a??p.init)):p.freeDial&&movingHand&&!ok?(movingHand==='hour'?'蓝色短针 · 时针':'红色长针 · 分针'):(ok?'✓  ':'')+labelFor(n),hint=settling?'':hintFor(n)
   if($('amount').textContent!==label)$('amount').textContent=label
   $('amount').classList.toggle('hit',ok)
   if($('advice').textContent!==hint)$('advice').textContent=hint
   const seek=$('seek');if(seek)seek.setAttribute('aria-valuetext',label)
 }else{
   state.step=position
   const i=Math.min(m.steps.length-1,Math.floor(position+.0001))
   if($('expr').dataset.i!==String(i)){
     $('expr').dataset.i=i
     $('expr').innerHTML=display(m.steps[i][0])
     $('why').textContent=m.steps[i][1]
     $('counter').textContent=(i+1)+' / '+m.steps.length
     document.querySelectorAll('.num').forEach((b,k)=>b.classList.toggle('on',i===k))
   }
 }
}
const ease=s=>s*s*(3-2*s)
function glide(to,duration,release){
 stop()
 const p=bench(),a=position,b=p?snap(p,to):limit(to,task().steps.length-1)
 if(reduced||Math.abs(a-b)<.0001&&!(release?.moved&&p?.discrete)){paint(b);return}
 if(p?.card&&a!==b)$('drawing').animate?.([{opacity:.55},{opacity:1}],{duration:200})
 destination=b
 const start=performance.now(),ms=duration??p?.duration??(p?.discrete?300:p?.hideRange&&task().kind==='clock'?Math.min(900,170+Math.abs(a-b)*7):Math.min(950,215+Math.abs(a-b)/(p?.step||1)*105))
 const tick=t=>{
   const k=limit((t-start)/ms,1)
   if(k===1){destination=null;frame=0;paint(b)}
   else{paint(p?.discrete?b:a+(b-a)*ease(k),{a,b,t:ease(k),release});frame=requestAnimationFrame(tick)}
 }
 frame=requestAnimationFrame(tick)
}
function operate(key,i){
 const p=bench()
 if(!p||gesture)return
 const v=snap(p,destination??position)
 let to
 if(key==='rewind'){to=p.init;drawSample()}
 else if(key==='tool'){const n=p.buttons[i][1];to=typeof n==='function'?n(v):n}
 else to=v+(key==='plus'?1:-1)*(p.step||1)
 if(p.freeDial&&key==='rewind'){
    stop();state.preferred=null
    paper.querySelectorAll('.setHand').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cmd==='hand:auto')))
    paint(to);return
 }
 if(to!=null)glide(to)
}
function resumeLesson(){
 if(!state.dialHold)return
 stop();state.dialHold=false;gesture=null;paint(state.step)
}
function run(){
 resumeLesson()
 if(playing){stop();return}
 stop()
 const end=task().steps.length-1
 if(position>=end)paint(0)
 let start=performance.now(),from=position
 playing=true;$('motion').innerHTML=ic('pause')+'暂停'
 function tick(t){
  if(!playing)return
  const next=Math.floor(from)+1
  const wait=from%1===0?1450:0
  const ms=Math.max(350,(next-from)*(task().kind==='clock'?2150:1520))
  const s=limit((t-start-wait)/ms,1)
  if(s>=1){
    paint(next)
    if(next>=end){stop();return}
    from=next;start=t
  }else if(s>0&&!reduced)paint(from+(next-from)*ease(s))
  frame=requestAnimationFrame(tick)
 }
 frame=requestAnimationFrame(tick)
}
// Blank margins around these objects are not buttons or drop targets.
const objectOnly=new Set(('n-compare n-like-plus n-like-minus n-unlike-plus n-unlike-minus n-inverse n-zero-quotient n-add-laws n-mul-laws n-distribute n-division-rule n-decimal-times n-decimal-divide n-repeat g-compound g-parallel g-view g-lines g-volume g-capacity g-annulus g-sector').split(' '))
function point(e){
 const svg=$('drawing'),matrix=svg.getScreenCTM()
 return new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse())
}
paper.addEventListener('pointerdown',e=>{
 let b=e.target.closest('#board')
 if(!b||e.button!==0||gesture||b.classList.contains('still')||e.target===b&&b.classList.contains('lab'))return
 const tag=e.target.closest('[data-hit]')?.getAttribute('data-hit')||''
 const {x,y}=point(e)
 if(b.classList.contains('dialplay')&&!state.dialHold){
    const here={x,y,x0:x,y0:y,v0:task().laboratoryTime(position),tag}
    if(task().lab.begin(here)===false)return
    state.dialHold=true
    position=here.v0
 }
 // A second quick tap must build on the committed target, not the
 // in-between frame. Grabbing a moving clock still follows the visible hands.
 const p=bench(),v=p?snap(p,p.freeDial?position:destination??position):position
 if(p&&!state.dialHold){
   if(x<0||x>600||y<0||y>260)return
   if((e.target===b||e.target===$('drawing'))&&objectOnly.has(cur.id))return
 }
 const o={id:e.pointerId,x,y,x0:x,y0:y,v,v0:v,moved:false,tag,preferred:state.preferred,
    screenX:e.clientX,screenY:e.clientY,threshold:e.pointerType==='touch'?(p?.freeDial?3:6):2}
 if(p?.begin?.(o)===false)return
 stop();gesture=o;b.setPointerCapture(e.pointerId)
 if(p)paint(v)
})
function continueDrag(e){
 const o=gesture
 if(!o||o.id!==e.pointerId)return
 const {x,y}=point(e),p=bench()
 o.x=x;o.y=y
 if(Math.hypot(e.clientX-o.screenX,e.clientY-o.screenY)>o.threshold)o.moved=true
 if(!o.moved)return
 const val=p?.move?p.move(o):o.v0+(x-o.x0)/430*(p?p.max-(p.min??0):task().steps.length-1)
 if(Number.isFinite(val)){o.v=p?boundValue(p,val):val;paint(o.v)}
}
paper.addEventListener('pointermove',continueDrag)
paper.addEventListener('pointerup',e=>{
 const o=gesture
 if(!o||o.id!==e.pointerId)return
 continueDrag(e)
 const p=bench(),fn=o.moved?p?.end:p?.tap
 let v=fn?fn(o):o.moved?position:p?o.v0>=p.max?p.min??0:o.v0+(p.step||1):position
 gesture=null
 if(v==null||!Number.isFinite(v))v=o.v0
 if(p?.freeDial&&o.moved&&Math.abs(v-position)<1)paint(v)
 else if(p)glide(v,o.moved?175:undefined,o)
 else if(!o.moved)run()
})
function cancelDrag(e){
 if(!gesture||gesture.id!==e.pointerId)return
 const p=bench(),end=p?.freeDial?Math.round(gesture.v):gesture.v0;gesture=null;paint(end)
}
paper.addEventListener('pointercancel',cancelDrag)
paper.addEventListener('lostpointercapture',cancelDrag)


// Write one result at a time. Keep descriptive lines, ratios, time strings,
// and inequalities intact. Quotient and remainder have independent inputs. In reveal/print mode every line is whole.
function blanks(m){
 if(m.choices||m.kind==='clock'&&m.checkDial)return []
 return m.steps.flatMap(([f],i)=>{
   const division=String(f).match(/^(.*÷.*[＝=]\s*)(\d+)\s*(?:余|……)\s*(\d+)$/)
   if(division)return [{index:i,left:division[1],answer:division[2],right:'',rest:division[3]}]
   const k=String(f).match(/^(.*[＝=]\s*)([−-]?\d+(?:[./]\d+)?)(\s*(?:%|％|（[^（）\d]+）|[a-zA-Z²³°℃]+|[元角分秒时米厘米千克吨升平方立方毫公顷天人个只条本页辆箱根块杯次岁件倍张组度]+)?)$/)
   if(!k||/[<>≤≥≠]/.test(f))return []
   return [{index:i,left:k[1],answer:k[2],right:k[3]}]
 })
}
function notes(m,q,el){
 const cp=m.checkpoint,holes=blanks(m),answers=state.entries??={},open=state.reading
 const checkpoint='<section class="checkpoint"><h3>'+display(cp.ask)+'</h3><div class="choices">'+cp.choices.map((s,i)=>btn('why:'+i,display(s),'option','aria-pressed="false"')).join('')+'</div><p id="reason" role="status"></p></section>'
 const rows=m.steps.map(([f,d],i)=>{
   const hole=holes.find(o=>o.index===i)
   const filled=hole&&!open
   const hideEnd=!open&&holes.length&&i>holes[holes.length-1].index
   const input=(key,hint,num)=>'<input enterkeyhint="'+(key===(holes.at(-1).rest!=null?i+'r':i)&&i===holes.at(-1).index?'done':'next')+'" class="blank" data-step="'+key+'" aria-label="第 '+(i+1)+' 步的'+hint+'" autocomplete="off" placeholder="'+(hint==='结果'?num.includes('/')?'用 / 分隔':'填这里':hint)+'" maxlength="24" inputmode="'+(/[\/−-]/.test(num)?'text':'decimal')+'" value="'+esc(answers[key])+'">'
   const field=filled?'<span class="fill'+(hole.rest!=null?' quotient':'')+'">'+display(hole.left)+input(i,hole.rest!=null?'商':'结果',hole.answer)+esc(hole.right)+(hole.rest!=null?'<span class="rest">余 '+input(i+'r','余数',hole.rest)+'</span>':'')+'</span>':''
   return '<div class="written'+(hideEnd?' after-work':'')+'" style="animation-delay:'+i*.035+'s"><i>0'+(i+1)+'</i><span><b class="'+(filled?'complete':'')+'">'+display(f)+'</b>'+field+'<small class="'+(filled?'complete':'')+'">'+esc(d)+'</small>'+(filled?'<small class="notehint" id="fill'+i+'"></small>':'')+'</span>'+sq('replay:'+i,'play','回看第 '+(i+1)+' 步')+'</div>'
 }).join('')
 const controls=holes.length?btn('readnotes',open?'再填一遍':'看完整过程','text'):'<span>点右侧三角，回看这一步</span>'
 el.innerHTML=q+checkpoint+'<div class="rail">'+btn('print',ic('print')+'打印','text')+controls+'</div><div class="notebook">'+rows+'</div><div class="conclusion '+(holes.length&&!open?'complete':'')+'">答　'+caption(m.a,m.unit)+'</div>'+
  (holes.length&&!open?'<div class="verify">'+btn('verify','检查步骤','checklines')+'<span id="noteresult" role="status"></span></div>':'')+
  '<div class="foot">'+btn('phase:2',ic('back')+'再看一次','text')+jump('phase:4','换题练')+'</div>'
 if(state.judge!=null)reason(state.judge)
}
function reason(i){
 const cp=task().checkpoint,ok=String(cp.choices[i])===String(cp.answer)
 if(state.judge==null&&!ok)state.noteHelp=true
 state.judge=i
 if($('noteresult')){
   $('noteresult').textContent=''
   paper.querySelectorAll('.after-work').forEach(row=>row.classList.remove('revealed'))
 }
 paper.querySelectorAll('.checkpoint .option').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 feedback('reason',(ok?'对了！':'再想想。')+cp.why,ok)
}
function verify(){
 let first,wrong
 const m=task()
 for(const part of blanks(m)){
   const i=part.index,el=paper.querySelector('[data-step="'+i+'"]'),val=el.value.trim()
   const ok=same(val,part.answer,part.index===m.steps.length-1?m.q:'')
   el.setAttribute('aria-invalid',String(!ok))
   const extra=part.rest==null?null:paper.querySelector('[data-step="'+i+'r"]')
   const restOK=!extra||same(extra.value,part.rest)
   extra?.setAttribute('aria-invalid',String(!restOK))
   const complete=ok&&restOK
   const tip=!ok?(!val?'把这一步的结果填在方框里。':'再看看这一步。'+m.steps[i][1]):'商算对了。用被除数减去已经分掉的，剩下的写在余数框。'
   feedback('fill'+i,complete?'✓  '+m.steps[i][1]:tip,complete)
   if(!complete&&!first)first=ok?extra:el
   if(!ok&&val||extra&&!restOK&&extra.value.trim())wrong='填步骤'
 }
 paper.querySelectorAll('.after-work').forEach(row=>row.classList.toggle('revealed',!first))
 const chosen=state.judge,cp=m.checkpoint
 const reasoning=chosen!=null&&String(cp.choices[chosen])===String(cp.answer)
 noteCheck(chosen!=null&&!reasoning?'判断':wrong,!first&&reasoning)
 if(!reasoning){
   paper.querySelectorAll('.after-work').forEach(row=>row.classList.remove('revealed'))
   const message=chosen==null?'还差上面的判断题。选出你的想法。':'再想想上面的判断题。已放进「再练一次」。'
   feedback('noteresult',message)
   if(chosen==null)feedback('reason',message)
   paper.querySelector('.checkpoint .option')?.focus()
   return
 }
 feedback('noteresult',first?'检查标红的空格。'+(wrong?'已放进「再练一次」。':''):'判断和填空都对了！',!first)
 if(first)first.focus()
 else{
   if(document.activeElement?.dataset?.step!=null)document.activeElement.blur()
   $('noteresult').scrollIntoView({block:'nearest'})
 }
}
// When the object itself is the evidence, leave it operable in the exercise.
// Keep the untouched question drawing available for tasks that test reading a
// fixed quantity, a drawing, or a scale. Exploring must never change the key.
const tactile=new Set((
 'g-axes g-mirror-grid n-compare n-count n-ordinal n-parts n-plus n-bridge n-minus n-borrow n-jump n-teen n-carry n-regroup n-groups n-table n-share n-divide n-rest n-carry-3 n-regroup-3 n-mul-1 n-mul-2 n-mul-3 n-decimal-simple n-like-plus n-like-minus n-unlike-plus n-unlike-minus n-decimal-plus n-decimal-minus n-add-laws n-mul-laws n-distribute n-negative '+
 'r-together r-left r-compare r-more-less r-queue r-rank r-share r-pack r-ceil r-floor r-times r-factor r-base r-price r-cost r-count r-distance r-speed r-time r-meet r-catch r-trees r-circle-trees r-equation r-equation-two r-divide-sides r-meeting-speed r-allocate r-solve-ratio r-direct r-inverse r-scale r-work r-interest '+
 'l-sort l-coins l-pay l-kg l-ton l-table l-bars l-pairbar l-line l-mean l-repeat l-match l-overlap l-parallel l-pigeon l-logic l-seconds l-order l-cakes l-scale e-groups e-twolines e-boxes e-tier e-balance e-moneychange e-icons'
).split(' '))
function exercise(id,m){
 if(!m.exam&&tactile.has(id)){
   const p=m.lab
   m.exam={...p,reset:'重来',hint:v=>p.solved(v)?'观察操作后的图，把你的答案填在下面。':p.hint(v)}
   if(m.choices)m.exam.hint=v=>p.solved(v)?'现在选出你的答案。':p.hint(v)
 }
 givePracticeClue(id,m)
 return reserveAnswer(id,m)
}
function practice(){
 const e=state.ex,dial=!!e.checkDial&&!e.readback,active=e.exam||state.assist
 const choices=e.choices?'<div class="choices">'+e.choices.map((a,i)=>btn('pick:'+i,display(a),'option','aria-pressed="'+(state.chosen===i)+'"')).join('')+'</div>':''
 const isFrac=String(e.a).includes('/'),isNeg=Number(e.a)<0
 const field='<label class="answer">'+(e.readback?'24 时计时法':'答')+'<input id="answer" enterkeyhint="done" autocomplete="off" maxlength="30" inputmode="'+(isFrac||isNeg?'text':'decimal')+'" placeholder="'+(isFrac?'用 / 写分数，如 1/2':isNeg?'可输入负号 −':'在这里填数字')+'" value="'+esc(state.answer)+'">'+esc(e.unit)+'</label>'
 const helper='<div class="helprow">'+(e.exam?btn('rewind',ic('reset')+esc(e.exam.reset||'重来'),'text'):btn('assist',state.assist?'回到题图':'用教具试试','text open-lab'))+btn('hint','给我提示','text')+btn('explain','看演示 '+ic('play'),'text')+'</div><div id="hints"></div>'
 const scratch=choices||e.checkDial?'':'<details id="draft" '+(state.unfold?'open':'')+'><summary>'+ic('pen')+'写算式（选填）</summary><textarea id="work" maxlength="550" aria-label="草稿" placeholder="点下方按键，或在这里直接输入" spellcheck="false">'+esc(state.work)+'</textarea>'+formulaPad()+'<div role="status" id="mathmsg"></div></details>'
 $('body').innerHTML='<h2 class="question">'+display(e.exerciseQ||e.q)+'</h2>'+(active?toolsFor(bench()):board('still'))+helper+'<section class="responses">'+(dial?'':choices||field)+scratch+'<div id="response" role="status"></div><div class="actions" id="checks"></div></section>'
 if(active)paint(state.test??bench().init);else $('drawing').innerHTML=e.draw(0)
 if($('draft')){
   $('draft').ontoggle=()=>{if(!$('draft'))return;state.unfold=$('draft').open;if(state.unfold)$('draft').scrollIntoView({block:'nearest'})}
   $('work').value=state.work
 }
 if($('answer'))$('answer').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();checkAnswer()}}
 readingHelper(e)
 showHints();actions()
 if(state.passed)feedback('response',correctText()+(e.checkDial?e.insight:practiced(e)),true)
}
