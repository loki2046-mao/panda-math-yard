const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const buttons=(k,s,cl='',attr='')=>'<button type="button" data-act="'+k+'" class="'+cl+'" '+attr+'>'+s+'</button>';
const titleOf=['摆一摆','看算式','写过程','换题练'];
const buf=$('content');
let page=1,section=0,elapsed=0,raf=0,playing=false,track=0,autoplay=false,hand=null,bookTimer,bookFast=false,carPage=null,overlay=null;
const farm={ids:[],snap:[],last:-1};
let solvedPositions=null;
const duration=()=>problems[section][8];
function head(){
 $('tabs').innerHTML=titleOf.map((n,i)=>buttons('page'+(i+1),'<b>0'+(i+1)+'</b>'+n,'tab '+(page===i+1?'on':''),page===i+1?'aria-current="step"':'')).join('');
 $('title').textContent=page===4?'换道题':'鸡兔同笼';
 $('question').hidden=page===4;
 document.documentElement.dataset.page=page;
}
function halt(){
 if(raf)cancelAnimationFrame(raf);raf=0;
 playing=false;clearTimeout(bookTimer);
}
function goto(n,part,fromBook=false){
 $('spoken').textContent='';
 halt();hand=null;overlay=null;
 if(carPage?.isConnected)carPage.remove();
 page=n;head();buf.replaceChildren();
 if(page===1)explore();
 if(page===2)lesson(part??0,false);
 if(page===3)fromBook?lesson(part,true):book();
 if(page===4){
  if(!carPage){carPage=document.createElement('div');buf.append(carPage);mountWheels(carPage,{worksheet:true,onBack:()=>goto(3)})}
  else buf.append(carPage)
 }
 window.scrollTo(0,0)
}
function board(){
 return '<div id="stage"><svg id="scene" xmlns="http://www.w3.org/2000/svg" aria-label="鸡兔计数片和算式" role="group"><g id="drawing" aria-hidden="true"></g><g id="targets"></g></svg></div>';
}
function mount(){
 geometry();
 const svg=$('scene');
 svg.addEventListener('pointerdown',hold);
 svg.addEventListener('pointermove',move);
 svg.addEventListener('pointerup',drop);
 svg.addEventListener('pointercancel',cancel);
 svg.addEventListener('lostpointercapture',cancel);
 svg.addEventListener('keydown',e=>{
  if(e.key==='Enter'||e.key===' '){e.preventDefault();activate(e.target,true)}
 });
 svg.addEventListener('click',e=>activate(e.target,false))
}
function activate(el,keyboard){
 if(el.dataset.pet!==undefined)flip(+el.dataset.pet);
 if(el.dataset.number!==undefined&&!hand)inspect(+el.dataset.number);
 if(el.dataset.pair!==undefined&&hand&&keyboard)land(+el.dataset.pair,firstFree())
}
function setDrawing(graph,hits){
 $('drawing').innerHTML=graph;
 if($('targets')._old!==hits){
   $('targets').innerHTML=hits;$('targets')._old=hits
 }
}
function caption(txt){if($('caption').textContent!==txt)$('caption').textContent=txt}
function updateExplore(){
 const n=farm.ids.length,d=6-2*n;
 const msg=n===0?'一点代表一条腿。点鸡换兔。':n===1?'头数没变。再换一只，会多几条腿？':n===2?'换了两次，每次都多 2 条。还要换几只？':n===3?'正好！能直接算出要换几只吗？':'腿多了。点一只兔子换回来。';
 $('caption').innerHTML=ic(n===3?'tick':'point')+'<span>'+msg+'</span>';
 $('counts').innerHTML='<span><b>'+(8-n)+'</b> 只鸡</span><span><b>'+n+'</b> 只兔</span><strong class="'+(d?'':'ok')+'">'+(d?((d>0?'还差 ':'多了 ')+Math.abs(d)+' 条腿'):'正好 22 条腿')+'</strong>';
 $('reset').disabled=$('undo').disabled=!farm.snap.length;
 $('spoken').textContent=$('counts').innerText+'。'+msg;
 $('traces').textContent=[...farm.snap,farm.ids].map(a=>16+2*a.length).join(' → ')+' 条';
}
function drawTry(animate=false){
 halt();updateExplore();
 const start=performance.now();
 function paint(now){
   const t=reduced||!animate?2:Math.max(0,(now-start)/1000);
   setDrawing(...tryFrame(t));
   if(t<1.56)raf=requestAnimationFrame(paint)
 }
 paint(start)
}
function flip(j){
 const n=farm.ids.indexOf(j);
 farm.snap.push(farm.ids.slice());farm.last=j;
 if(n===-1)farm.ids.push(j);else farm.ids.splice(n,1);
 drawTry(true)
}
function explore(){
 buf.innerHTML='<div class="context"><div id="counts"></div><div class="softtools">'+buttons('undo',ic('undo')+'撤回','','id="undo"')+buttons('reset',ic('again')+'重摆','','id="reset"')+'</div></div>'+board()+
 '<div id="caption" class="say"></div><div class="foot"><details><summary>换过的腿数</summary><div id="traces"></div></details><div class="navend">'+buttons('group','直接试分组','plain')+buttons('page2','看算式 '+ic('arrow'),'cta')+'</div></div>';
 mount();drawTry()
}
function lesson(i,bookMode=false,manual=false){
 halt();section=i;elapsed=0;hand=null;overlay=null;
 if(i===3)solvedPositions=null;
 const a=problems[i];
 const top=bookMode?'<div class="context bookline">'+buttons('page3',ic('back')+' 回到作业纸','plain')+'<b>'+a[0]+'　'+pretty(i)+'</b></div>':
 '<div class="sequence">'+problems.slice(0,5).map((z,j)=>buttons('part'+j,z[0],'mini '+(i===j?'here':''),'aria-pressed="'+(i===j)+'"')).join('')+'</div>';
 buf.innerHTML=top+board()+'<div id="caption" class="say"></div><div class="transport">'+buttons('play',ic('play'),'iconbtn','id="play" aria-label="播放"')+
 '<input type="range" min="0" max="1000" step="1" id="scrub" aria-label="动画进度" value="0">'+buttons('again',ic('again'),'iconbtn','aria-label="重播"')+
 (i===3?buttons('unpair',ic('undo')+'撤回一组','plain','id="undoPair"')+buttons('manual',ic('point')+'我来分','plain','id="manual"'):'')+
 (!bookMode?'<label class="auto"><input id="flow" type="checkbox" '+(autoplay?'checked':'')+'>连播</label>':'')+'</div>'+
 '<div class="foot"><div class="navstart">'+buttons('prev',ic('back')+(i?'上一步':bookMode?'作业纸':'摆一摆'),'plain')+'</div><span id="tip">点算式里的数字，看它从哪儿来</span>'+
 buttons('next',bookMode&&i===6?'回到作业纸':i===4&&!bookMode?'写解题过程 '+ic('arrow'):'下一步 '+ic('arrow'),'cta')+'</div>';
 mount();
 $('scrub').oninput=e=>{const t=duration()*e.target.valueAsNumber/1000;halt();leaveHand();elapsed=t;overlay=null;render()};
 if($('flow'))$('flow').onchange=e=>{autoplay=e.target.checked;if(autoplay&&!playing&&!hand){if(elapsed>=duration()&&section<4)lesson(section+1);else run()}};
 if(manual){enterHand();return}
 if(reduced){elapsed=duration();render()}else run()
}
function render(){
 const [pic,hits,msg]=frame(section,elapsed,hand);
 setDrawing(pic,hits+(hand?'':targetsForEq()));
 caption(overlay||msg);
 const btn=$('play'),action=playing?'pause':'play';
 if(btn.dataset.state!==action){btn.dataset.state=action;btn.innerHTML=ic(action);btn.setAttribute('aria-label',playing?'暂停':'播放')}
 const s=$('scrub'),p=elapsed/duration();s.value=Math.round(p*1000);
 s.style.setProperty('--pct',100*p+'%');
 s.setAttribute('aria-valuetext',Math.round(p*100)+'%');
 if(hand){
  $('undoPair').disabled=!hand.moves.length;
  $('manual').innerHTML=hand.moves.length===3?ic('again')+'再分一次':ic('play')+'看演示';
  $('tip').textContent='一对红点代表两条腿';
 }
}
function run(){
 halt();if(hand){leaveHand();elapsed=0}
 overlay=null;
 if(elapsed>=duration()-.02)elapsed=0;
 playing=true;track=0;render();
 function animate(now){
   if(!playing)return;
   if(track)elapsed=Math.min(duration(),elapsed+Math.min(.14,(now-track)/1000));
   track=now;
   if(elapsed>=duration()){
    playing=false;render();
    if(page===2&&autoplay&&section<4)lesson(section+1);
    return
   }
   render();raf=requestAnimationFrame(animate)
 }
 raf=requestAnimationFrame(animate)
}
function inspect(j){
 halt();const a=problems[section];
 const msgs=[
 ['8 个头，每个头算一只动物。','每只鸡有 2 条腿，乘 2。','8 只鸡共 16 条腿。'],
 ['22 条腿来自题目。','先减去当成鸡已经算过的 16 条。','剩下的 6 个红点对应少算的腿。'],
 ['一只兔有 4 条腿。','当鸡算过的 2 条要减掉。','每只兔只要补 2 条腿。'],
 ['6 条是刚才少算的腿。','一只兔补 2 条，所以要除以 2。','每组补给一只，3 组就有 3 只兔。'],
 ['总共 8 个头。','其中 3 个是兔子的头。','剩下 5 个是鸡的头。'],
 ['鸡有 5 只。','兔有 3 只。','一共 8 个头。'],
 ['5 只鸡，一共有 10 条腿。','3 只兔，一共有 12 条腿。','验算后正好是题目的 22 条腿。']
 ];
 overlay=msgs[section][j];elapsed=[[1.2,3.44,6.2],[1.04,4.34,6.64],[1.06,2.9,5.7],[1.05,2.5,9.45],[1.18,2.85,6.1],[1.1,2.4,5.2],[1.45,3.2,6.2]][section][j];
 render();$('spoken').textContent=overlay;
 $('drawing').insertAdjacentHTML('beforeend',ring(X[j],Y,a[j===2?4:1+j*2].length>1?63:43,51,1,fire))
}
function leaveHand(){
 hand=null;solvedPositions=null;document.querySelector('.transport')?.classList.remove('hand');if($('manual'))$('manual').innerHTML=ic('point')+'我来分';
 if($('tip'))$('tip').textContent='点算式里的数字，看它从哪儿来'
}
function enterHand(){
 halt();overlay=null;solvedPositions=null;document.querySelector('.transport').classList.add('hand');hand={moves:[],hold:null,over:-1,message:''};elapsed=2.52;render();
}
const firstFree=()=>[5,6,7,0,1,2,3,4].find(j=>!hand.moves.some(m=>m.j===j));
function coords(e){return new DOMPoint(e.clientX,e.clientY).matrixTransform($('scene').getScreenCTM().inverse())}
function nearest(x,y){
 if(y>by()+31||y<animalY-81||x<0||x>W)return -1;
 const j=Math.round((x-ax(0))/step);return j>=0&&j<=7?j:-1
}
function hold(e){
 if(!hand||hand.hold||e.target.dataset.pair===undefined||e.button>0)return;
 settle();
 e.preventDefault();const p=+e.target.dataset.pair,z=coords(e);
 hand.hold={p,id:e.pointerId,x:z.x,y:z.y,startX:e.clientX,startY:e.clientY,slop:e.pointerType==='touch'?8:4};
 hand.message='';$('scene').setPointerCapture(e.pointerId);render()
}
function move(e){
 if(!hand?.hold||hand.hold.id!==e.pointerId)return;
 const z=coords(e);hand.hold.x=z.x;hand.hold.y=z.y;
 hand.over=nearest(z.x,z.y);render()
}
function drop(e){
 if(!hand?.hold||hand.hold.id!==e.pointerId)return;
 const h=hand.hold,z=coords(e),tap=Math.hypot(h.startX-e.clientX,h.startY-e.clientY)<h.slop;
 const j=tap?firstFree():nearest(z.x,z.y);
 hand.hold=null;hand.over=-1;
 if(j<0||hand.moves.some(a=>a.j===j)){
  hand.message=j<0?'把红点放在小鸡身上试试。':'这只已经有 4 条腿了，选一只小鸡吧。';
  render();return
 }
 land(h.p,j,tap?null:z)
}
function cancel(e){
 if(!hand?.hold||e.pointerId!==hand.hold.id)return;
 hand.hold=null;hand.over=-1;render()
}
function settle(){
 if(hand.moves.some(m=>m.progress<1)){
  halt();hand.moves.forEach(m=>m.progress=1);render()
 }
}
function land(p,j,from=null){
 settle();
 if(hand.moves.some(m=>m.progress!==1||m.j===j||m.p===p))return;
 const v={p,j,progress:0,from};hand.moves.push(v);hand.message='';
 const end=hand.moves.length===3,start=performance.now(),dur=reduced?0:from?370:760;
 function arrive(now){
   if(!hand)return;
   v.progress=dur?clamp((now-start)/dur):1;
   elapsed=end&&v.progress>=1?7.04+clamp((now-start-dur)/1110)*2.41:2.52+hand.moves.length*1.31;
   if(reduced&&end)elapsed=duration();
   if(end&&v.progress===1)solvedPositions=hand.moves.map(r=>r.j);
   render();
   if(v.progress<1||(end&&elapsed<9.4499))raf=requestAnimationFrame(arrive);
   else $('spoken').textContent=$('caption').textContent
 }
 arrive(start)
}
function book(){
 const labels=['假设的腿数','少算了','每只兔要补','兔子有','鸡有','验算头数','验算腿数'];
 buf.innerHTML='<div class="context booktop"><span>'+ic('pen')+' 解　假设 8 只全是鸡。</span><div class="softtools">'+buttons('quick','全部显示','plain','id="quick"')+buttons('print',ic('print')+'打印','plain')+'</div></div>'+
 '<div class="lines">'+labels.map((v,j)=>buttons('read'+j,'<span>'+v+'</span><b>'+pretty(j)+'</b>'+ic('play'),'line '+(j===5?'verify':''))).join('')+
 '<p id="reply">答　鸡有 5 只，兔有 3 只。</p></div><div class="foot"><span id="booktip">点任意一行，回看这一步怎么算。</span>'+buttons('page4','去停车场练习 '+ic('arrow'),'cta')+'</div>';
 if(reduced||bookFast)revealBook();else write()
}
function write(){
 const rows=[...document.querySelectorAll('.line,#reply')];let j=0;
 rows.forEach(r=>r.classList.add('hiddenline'));$('quick').textContent='全部显示';
 function tick(){
  if(j>=rows.length){revealBook();return}
  rows[j].classList.remove('hiddenline');rows[j].classList.add('writing');j++;
  bookTimer=setTimeout(tick,790)
 }
 tick()
}
function revealBook(){
 clearTimeout(bookTimer);bookFast=true;
 document.querySelectorAll('.line,#reply').forEach(r=>r.classList.remove('hiddenline','writing'));
 $('quick').textContent='再写一遍'
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-act]');if(!btn)return;
 const a=btn.dataset.act;
 if(a.startsWith('page'))goto(+a.slice(4));
 if(a.startsWith('part'))lesson(+a.slice(4));
 if(a==='group'){goto(2,3);enterHand()}
 if(a==='undo'&&farm.snap.length){farm.ids=farm.snap.pop();farm.last=farm.snap.length?farm.ids.find(x=>!farm.snap.at(-1).includes(x))??farm.snap.at(-1).find(x=>!farm.ids.includes(x)):-1;drawTry()}
 if(a==='reset'){farm.ids=[];farm.snap=[];farm.last=-1;drawTry()}
 if(a==='again'){leaveHand();elapsed=0;run()}
 if(a==='play'){if(playing){halt();render()}else run()}
 if(a==='unpair'&&hand&&hand.moves.length){
  halt();hand.moves.pop();hand.hold=null;hand.over=-1;hand.message='';solvedPositions=null;
  elapsed=2.52+hand.moves.length*1.31;render()
 }
 if(a==='manual'){if(hand&&hand.moves.length<3){elapsed=0;run()}else enterHand()}
 if(a==='prev'){if(!section)goto(page===3?3:1);else lesson(section-1,page===3)}
 if(a==='next'){if(section===(page===3?6:4))goto(3);else lesson(section+1,page===3)}
 if(a==='quick'){if($('quick').textContent==='全部显示')revealBook();else write()}
 if(a==='print'){revealBook();window.print()}
 if(a.startsWith('read')){bookFast=true;goto(3,+a.slice(4),true)}
});
document.addEventListener('visibilitychange',()=>{track=0});
window.addEventListener('resize',()=>{
 if(!$('scene'))return;
 geometry();if(page===1)drawTry();else render()
});
goto(['#practice','#draft'].includes(location.hash)?4:location.hash==='#pairs'?2:1,3);
if(location.hash==='#pairs')enterHand();
if(location.hash==='#draft')carPage.querySelector('[data-wh=draft]').open=true;
