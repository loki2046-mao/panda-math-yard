const all=[],byId=new Map()
function add(id,grade,domain,title,tags,make){
 if(byId.has(id))throw Error('Duplicate '+id)
 const model={id,grade,domain,title,tags,make}
 all.push(model);byId.set(id,model)
}
/*CATALOG*/
add('chicken',4,'数量关系','鸡兔同笼','假设法 鸡和兔 头和腿 停车场 自行车 汽车 两种脚 轮子 数学广角')
setupPark()
const doms=['数与运算','图形与几何','数量关系','统计与概率','生活与推理']
const grades=['全','一','二','三','四','五','六'],gradeName=g=>g?grades[g]+'年级':'全部'
all.sort((a,b)=>a.grade-b.grade||doms.indexOf(a.domain)-doms.indexOf(b.domain))
const paper=document.getElementById('paper'),$=id=>document.getElementById(id)
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const paths={go:'M4 12H20M13 5L20 12 13 19',back:'M20 12H4M11 5L4 12 11 19',next:'M9 5L16 12 9 19',prev:'M15 5L8 12 15 19',search:'M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10M16 16L22 22',close:'M5 5L19 19M5 19L19 5',print:'M6 8V3H18V8M6 17H3V8H21V17H18M6 14H18V21H6ZM17 11H18',play:'M6 4L20 12 6 20Z',pause:'M8 5V19M16 5V19',done:'M4 12L9 17 20 6',reset:'M3 5V11H9M3 11A9 9 0 1 1 5 18',pen:'M4 15L16 3Q17 2 18 3L21 6Q22 7 21 8L9 20L3 21ZM14 5L19 10M4 15L9 20',book:'M4 3H20V21H4ZM8 3V21M11 8H17M11 12H15',swap:'M4 8H19L15 4M20 16H5L9 20',star:'M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9Z'}
const ic=n=>'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[n]+'" fill="'+(n==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>'
const btn=(k,s,cls='',attr='')=>'<button type="button" class="'+cls+'" data-cmd="'+k+'" '+attr+'>'+s+'</button>'
const sq=(k,n,tip)=>btn(k,ic(n),'sq','aria-label="'+tip+'" title="'+tip+'"')
/*PAPER_ART*/
let grade=0,query='',mode='',fromHome=false,cur=null,frame=0,active=null
/*PROGRESS*/
function star(){return btn('star',ic('star'),saved.stars.includes(cur.id)?'sq star marked':'sq star','aria-label="收藏本题" aria-pressed="'+saved.stars.includes(cur.id)+'"')}
const letter=(d)=>['+','△','∶','▥','✳'][doms.indexOf(d)]
/*GUIDES*/
/*YARD*/
/*PARKING_RETRY*/
/*RETRY*/
/*TRAIN*/
/*AGE*/
function openCard(id){
 if(!byId.has(id))return
 if(!cur){fromHome=true;bookReturn=/^#(?:book|guide)-/.test(location.hash)?location.hash:''}
 if(cur&&bookReturn)fromHome=false
 location.hash=id
}
function route(){
 stopOpener();rememberPlace()
 stop();gesture=null;const key=retryRoute(location.hash.slice(1))
 if(key===null)return
 if(key==='train'){cur=null;openTrain();return}
 cur=byId.get(key)
 if(key.startsWith('guide-')){renderGuide(key);restoreBook(key);return}
 if(key.startsWith('play-')){showPlay(key.slice(5));return}
 if(key.startsWith('book-')&&bookRows.length){openBook(key);restoreBook(key);return}
 if(!cur){bookReturn='';fromHome=false;library();restorePlace();return}
 setActivityLevel(cur.id,cur.grade,bookReturn)
 saved.last=cur.id;save()
 window.scrollTo(0,0);document.title=cur.title+' · 会动的算式'
 paper.className=cur.id==='chicken'?'original':'lesson'
 const back=btn('home',ic('back')+(retryLaunch?'回到再练':bookReturn?'回课本':backLabel()),'text')
 const head='<div class="topline">'+back+'<span>'+topicalLevel(cur.id,cur.grade)+cur.domain+'</span>'+star()+'</div>'
 if(cur.id==='chicken'){
   paper.innerHTML=head+'<iframe id="original" title="鸡兔同笼互动课"></iframe>'
   $('original').srcdoc=parkingStart(farmLesson(/*CHICKEN*/),retryLaunch?.record,retryLaunch?.variant)
   return
 }
 paper.innerHTML=head+'<header class="cap"><h1>'+esc(cur.title)+'</h1><nav id="phases" aria-label="学习步骤"></nav></header><section id="body"></section>'
 state={base:cur.make(0),trial:1,step:0,manual:0,answer:'',work:'',chosen:null,hints:0,passed:false,unfold:false,solution:false}
 state.ex=exercise(cur.id,cur.make(1));state.manual=state.base.lab?.init??0
 if(carriedOpener?.id===key&&!retryLaunch)state.manual=carriedOpener.value
 carriedOpener=null
 openPractice()
}
window.addEventListener('message',e=>{if(e.source===$('original')?.contentWindow&&e.data==='yard:chicken:done')mark('chicken')})
window.addEventListener('hashchange',route)
let state=null,playing=false,position=0,gesture=null
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function stop(){playing=false;destination=null;cancelAnimationFrame(frame);frame=0;if($('motion'))$('motion').innerHTML=ic('play')+'播放'}
const task=()=>state.solution?state.ex:state.base
const limit=(x,n)=>Math.max(0,Math.min(n,x))
const unit=(v,u)=>esc(v)+(u?' '+esc(u):'')
const display=v=>esc(v).replace(/(\d+)\/(\d+)/g,'<span class="frac" role="math" aria-label="$2 分之 $1"><span>$1</span><span>$2</span></span>')
const caption=(a,u)=>display(a)+(u?' '+esc(u):'')
/*TEACH*/
// Reuse the original worksheet's arithmetic parser and keypad, never eval student input.
/*CALC*/
const worksheet=true
const button=(act,label,cls='')=>'<button type="button" data-wh="'+act+'" class="'+cls+'">'+label+'</button>'
function feedback(where,msg,ok){
 const el=$(where);el.textContent=msg+(where==='response'&&ok&&state.retryMessage?state.retryMessage:'');el.classList.toggle('positive',!!ok)
}
function actions(){
 $('checks').innerHTML=state.passed?btn('explain','看解法','text')+jump('again','换一道练习'):btn('again',ic('swap')+'换一题','text')+btn('check',state.ex.checkDial?'检查钟面':'检查答案','cta')
}
function clearFeedback(){
 if(state.passed){state.passed=false;actions()}
 $('response').textContent=''
}
function showHints(){
 const m=state.ex
 $('hints').innerHTML=m.steps.slice(0,state.hints).map(([f,t])=>'<p>'+esc(t)+' <b>'+display(f)+'</b></p>').join('')
}
function same(v,a,q=''){
 const norm=x=>String(x).normalize('NFKC').trim().replace(/[−–—]/g,'-').replace(/[／⁄]/g,'/').replace(/∶/g,':')
 let x=norm(v),y=norm(a)
 if(x===y)return true
 if(/最简小数/.test(q))return false
 if(/保留.*位/.test(q)&&x.split('.')[1]?.length!==y.split('.')[1]?.length)return false
 const num=z=>/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(z)
 const frac=z=>/^-?\d+\/[1-9]\d*$/.test(z)
 if(frac(y)){
   if(!frac(x)||/最简|化简|约分/.test(q))return false
   const [a,b]=x.split('/').map(BigInt),[c,d]=y.split('/').map(BigInt)
   return a*d===c*b
 }
 if(!num(x)||!num(y))return false
 const canonical=z=>{
   const [head,tail='']=z.replace(/^[-+]/,'').split('.')
   const digits=(head.replace(/^0+/,'')||'0')+'.'+tail.replace(/0+$/,'')
   return (z.startsWith('-')&&digits!=='0.'?'-':'')+digits
 }
 return canonical(x)===canonical(y)
}
function reviewText(show=true){
 const w=$('work'),text=w.value
 const r=inspect(text)
 feedback('mathmsg',text.trim()?r.msg:show?'写一行等式试试，也可以直接填答数。':'',!r.wrong)
 if(r.wrong&&show){
  $('draft').open=true
  if(!matchMedia('(pointer:coarse)').matches)w.focus({preventScroll:true})
  w.setSelectionRange(r.start,r.end)
  w.scrollTop=Math.max(0,text.slice(0,r.start).split('\n').length-2)*32
  feedback('mathmsg',r.msg+'点按键重写这道算式。')
 }
 if(show)$('draft').scrollIntoView({block:'nearest'})
 return r
}
const correctText=()=>state.sawDemo?'跟着演示答对了！换一道自己试试。':'答对了！'
function passPractice(){
 if(document.activeElement===$('answer'))$('answer')?.blur?.()
 state.retryMessage=retryPracticePassed()
 state.passed=true
 if(!state.sawDemo)mark(cur.id)
 actions()
}
function practiced(m){
 const answer=unit(m.a,m.unit)
 const why=m.insight||m.checkpoint?.why||m.steps.at(-1)[1]
 return answer+(why&&why!==answer?'。'+why:'')
}
function checkAnswer(){
 const m=state.ex
 if(m.checkDial){
   if(destination!==null){const to=destination;stop();paint(to)}
   const ok=m.checkDial(state.test)
   if(ok&&m.readback&&!same(state.answer,m.a,m.q)){
     feedback('response',state.answer.trim()?'钟面拨对了。从中午 12 时往后数，再看看你写的小时。'+retryMistake('读数'):'拨对了。再把 24 时计时法的小时数写下来。')
     $('answer').focus();return
   }
   if(ok){passPractice()}
   feedback('response',ok?correctText()+m.insight:m.whyDial(state.test)+retryMistake('拨钟'),ok)
   $('checks').scrollIntoView({block:'nearest'})
   return
 }
 const x=m.choices?m.choices[state.chosen]:state.answer.trim()
 if(x==null||x===''){feedback('response',m.choices?'请先选一个答案。':'先在答数框里填上结果。');$('answer')?.focus();return}
 const correct=m.choices?String(x)===String(m.a):same(m.unit==='%'?x.replace(/[％%]\s*$/,''):x,m.a,m.q)
 if(correct){
   const review=state.work.trim()?reviewText(true):null
   if(review?.wrong){feedback('response','答数对了，还有一道算式需要改。'+retryMistake('算式'));return}
   passPractice()
   feedback('response',(review?.msg.includes('读不懂')&&!state.sawDemo?'答数对了！':correctText())+practiced(m),true)
 }else{
   const clue=m.steps.length>1?m.steps[0][1]:m.lab.goal
   feedback('response','再试一次。'+clue+retryMistake(m.choices?'选答案':'答数'))
 }
 $('checks').scrollIntoView({block:'nearest'})
}
function another(){
 let n=state.trial+1
 for(let i=0;i<12;i++,n++){
    const b=cur.make(n)
    if([state.ex,state.base].every(prev=>b.q!==prev.q||String(b.a)!==String(prev.a)||b.draw(0)!==prev.draw(0)))break
 }
 Object.assign(state,{trial:n,missed:false,usedHint:false,retryOf:null,retryMessage:'',ex:exercise(cur.id,cur.make(n)),assist:false,sawDemo:false,test:null,hints:0,chosen:null,answer:'',work:'',passed:false,unfold:false})
 phase(4)
}
/*PAD*/
paper.addEventListener('mousedown',e=>{
 if(e.target.closest('.wh-keypad')&&document.activeElement===$('work'))e.preventDefault()
})
paper.addEventListener('input',e=>{
 const el=e.target
 if(el.id==='seek'){const next=Number(el.value);resumeLesson();stop();paint(next)}
 if(el.dataset.step!=null){const i=el.dataset.step;state.entries[i]=el.value;el.removeAttribute('aria-invalid');$('fill'+parseInt(i,10)).textContent='';$('noteresult').textContent='';paper.querySelectorAll('.after-work').forEach(row=>row.classList.remove('revealed'))}
 if(el.id==='work'){state.work=el.value;$('mathmsg').textContent='';clearFeedback()}
 if(el.id==='answer'){state.answer=el.value;clearFeedback()}
})
paper.addEventListener('keydown',e=>{if(e.target.dataset.step!=null&&e.key==='Enter'&&!e.isComposing){
 e.preventDefault()
 const fields=Array.from(paper.querySelectorAll('.blank'))
 const next=fields[fields.indexOf(e.target)+1]
 if(next)next.focus()
 else verify()
}})
paper.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.dataset.wh){
  if(b.dataset.wh==='math')reviewText()
  else pressKey(b,e)
  return
 }
 if(!b.dataset.cmd)return
 const [k,v]=b.dataset.cmd.split(':')
 switch(k){
 case 'opener':moveOpener();break
 case 'toLesson':enterOpenerLesson();break
 case 'mistakes':retryGrade=grade;location.hash='retry';break
 case 'recordGrade':selectRecordGrade(+v);break
 case 'retryhome':location.hash='';break
 case 'redo':case 'variant':location.hash=k+'-'+v;break
 case 'forget':case 'emptyRetry':case 'undoRetry':changeRetries(k,v);break
 case 'train':location.hash='train';break
 case 'switchPlay':frontChoice=v;list();break
 case 'trainStory':case 'trainAdd':case 'trainTake':case 'trainGo':case 'trainNext':case 'trainReset':trainAction(k);break
 case 'playlab':enterPlay(v);break
 case 'unplay':location.hash=playHome;break
 case 'shuffle':{
  const anchor=playIndex.find(q=>q.id===v)
  const pool=anchor?playIndex.filter(q=>q.id!==v&&q.grade===anchor.grade):playMatches(searchTerms(query))
  if(pool.length)enterPlay(pool[Math.floor(Math.random()*pool.length)].id)
  break
 }
 case 'lookup':lookupPage();break
 case 'topic':findByTopic(v);break
 case 'guide':goGuide(v);break
 case 'shelf':if(v)goBook(v);else bookHome();break
 case 'unbook':bookReturn='';fromHome=false;location.hash='';break
 case 'worksheet':pageTool(v);break
 case 'open':carryFarm=v==='chicken'&&b.id==='farmLesson';openCard(v);break
 case 'resume':openCard(saved.last);break
 case 'top':window.scrollTo(0,0);break
 case 'home':if(retryLaunch){location.hash='retry'}else if(bookReturn&&!fromHome){location.hash=bookReturn}else if(fromHome){history.back()}else{location.hash=''}break
 case 'directory':toggleDirectory();break
 case 'grade':selectGrade(+v);break
 case 'domain':toggleDomain(+v,b);break
 case 'reset':clearOverlay();break
 case 'fav':case 'solved':showProgress(k);break
 case 'pet':swapPet(+v);break
 case 'restartFarm':resetFarm();break
 case 'star':toggleSavedStar(cur.id);b.outerHTML=star();break
 case 'phase':if(+v===2)state.step=0;phase(+v,state.solution&&+v===2);if(+v===2)run();break
 case 'minus':case 'plus':case 'tool':case 'rewind':operate(k,+v);break
 case 'hand':selectHand(v);break
 case 'draw':drawSample(+v);break
 case 'expand':focusBoard(!$('body').classList.contains('focusBoard'));break
 case 'assist':state.assist=!state.assist;phase(4,false,true);break
 case 'why':reason(+v);break
 case 'verify':verify();break
 case 'readnotes':state.noteHelp=true;state.reading=!state.reading;if(!state.reading)state.entries={};phase(3,false,true);break
 case 'start':state.step=0;phase(2);run();break
 case 'toggle':run();break
 case 'step':resumeLesson();glide(+v);break
 case 'replay':state.noteHelp=true;state.step=+v;phase(2,state.solution);break
 case 'print':window.print();break
 case 'retry':phase(4);break
 case 'explain':if(!state.passed)state.sawDemo=true;state.step=0;phase(2,true);run();break
 case 'pick':state.chosen=+v;paper.querySelectorAll('.option').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===+v)));clearFeedback();break
 case 'hint':state.usedHint=true;state.hints++;if(state.hints>=state.ex.steps.length)state.hints=0;showHints();b.textContent=state.hints===state.ex.steps.length-1?'收起提示':state.hints?'再提示一步':'给我一点提示';$('hints').scrollIntoView({block:'nearest'});break
 case 'again':another();break
 case 'check':checkAnswer();break
 }
})
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
if('scrollRestoration' in history)history.scrollRestoration='manual'
restoreRetries()
route()
