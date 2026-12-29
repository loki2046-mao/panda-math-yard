// Lesson reference: 人教版二上《身体上的尺子》印刷 68–72 页。
// 古义的例证见 https://m.ccdi.gov.cn/content/b8/66/28954.html 。
// All figures are local SVG paths. No screen dimension is used as a physical length.
function bodyRulers(host){
 const units=[
  {name:'一拃',read:'zhǎ',word:'拃',cm:15,person:'小禾',action:'五指尽量张开。大拇指尖到中指尖，是一拃。',join:'用另一只手按住中指尖的位置。下一拃，大拇指尖从这里开始。',task:'找一张桌子。先猜长边有几拃，再和家人各量一次。谁量的次数多？',why:'把两只手都张开，比比谁的一拃短。量同一条桌边，拃短的人通常要量更多次。'},
  {name:'一脚',read:'jiǎo',word:'个脚长',cm:20,person:'小禾',action:'脚放平。从脚跟的最后面量到最长的脚趾尖。',join:'后面的脚趾尖，正好接住前面的脚跟。不要留缝，也不要重叠。',task:'在平地上铺一小段绳子。请家人帮你在脚趾尖旁做个记号。脚跟挪到记号边，接着量。',why:'量脚长时，脚跟要接着脚趾尖。换成自然走路，两只脚之间会多出一段空隙。'},
  {name:'一步',read:'bù',word:'步',cm:40,person:'小禾',action:'自然迈出一脚。沿着前进方向，量后脚跟到前脚跟的距离。',join:'沿着彩带走。每次迈出一脚，就从上一个脚跟的位置接着量。',task:'在家里找一段没有杂物的平路。先猜走到门边要几步，再自然地走两次。两次一样吗？',why:'同一个人也可能忽大步、忽小步。步子匀一些，估起来就更准。'},
  {name:'一庹',read:'tuǒ',word:'庹',cm:120,person:'小禾',action:'双臂向两侧平伸。两只手的中指尖之间，就是一庹。',join:'一边的中指尖对准彩带起点。看看另一边的中指尖落在哪儿。',task:'找一面空墙，双臂平伸。请家人用纸条记下两边中指尖的位置，比比一庹和你的身高。',why:'有的人的一庹和身高差不多。你的一庹比身高长，还是短呢？可以用卷尺量一量。'},
  {name:'一拃',read:'zhǎ',word:'拃',cm:12,person:'小满',action:'小满也把手张开。两个人的一拃，会一样长吗？',join:'先让大拇指尖对准上次的记号，再把中指尖伸到右边。'}
 ]
 const $=q=>host.querySelector(q),ink='#382b42',skin='#ffcd91',coral='#eb5429',sea='#087964',blue='#343fcb'
 const arc=(p,fill,stroke=ink,w=3)=>'<path d="'+p+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>'
 const line=(x,y,a,b,col,w)=>arc('M'+x+' '+y+'L'+a+' '+b,'none',col,w)
 const group=(transform,s)=>'<g transform="'+transform+'">'+s+'</g>'
 const tr=(x,y,s,k=1)=>group('translate('+x+' '+y+') scale('+k+')',s)
 const dot=(x,y,r,c,stroke='none',w=0)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'
 const oval=(cx,cy,rx,ry,fill)=>'<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'"/>'
 const text=(x,y,s,fill=ink,sz=21)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+fill+'" font-weight="700" font-size="'+sz+'">'+s+'</text>'
 const marker=(x,y)=>dot(x,y,10,coral,'#fff',3)+dot(x,y,3,'white')
 const mix=(a,b,t)=>a+(b-a)*t, stop=t=>Math.max(0,Math.min(1,t))
 const ease=v=>{const t=stop(v);return t*t*(3-2*t)}
 const svg=(h,s)=>'<svg viewBox="0 0 400 '+h+'" aria-hidden="true" focusable="false">'+s+'</svg>'
 const bracket=(x,y,a,b,h)=>'<g stroke-dasharray="4 5">'+line(x,y,x,h,'#b46e40',2)+line(a,b,a,h,'#b46e40',2)+'</g>'+
   line(x,h,a,h,coral,3.2)+line(x,h-6,x,h+6,coral,3)+line(a,h-6,a,h+6,coral,3)+marker(x,y)+marker(a,b)
 const spark=(x,y)=>tr(x,y,arc('M0 -10Q2 -1 9 0Q1 2 0 10Q-2 2 -9 0Q-1 -2 0 -10','#ffb623','none'))
 // An open right hand. The first and third fingertips are the measuring points.
 function hand(t,small=false){
  const a=mix(140,91,t),b=mix(217,269,t)
  const joints=[[151,125,a+11,mix(50,72,t),29],[169,104,mix(179,176,t),35,23],[196,110,b-10,mix(32,71,t),24],[213,126,mix(248,282,t),mix(54,113,t),22],[222,149,mix(269,268,t),mix(89,155,t),19]]
  const fingers=w=>joints.map(([x,y,u,v,d])=>line(x,y,u,v,w?ink:skin,d+w)).join('')
  const palm='M120 173Q143 146 136 121Q142 90 165 89L202 97Q225 103 235 143Q237 165 192 175L163 206Z'
  const shape=fingers(6)+arc(palm,skin)+fingers(0)+arc('M153 114 Q178 124 172 148 M193 124Q201 145 221 148','none','#da8957',3)+
   arc('M79 201L121 154L177 197L162 214L80 213Z',small?'#9d8bf9':'#16bdaa')+line(116,167,159,201,'#fff4ca',6)
  return shape
 }
 // Bare footprint points right, with the rear tangent at x=0 and the longest toe at x=100.
 function foot(fill='#6c69b9',stroke=ink){
  const shape='M0 32C0 19 12 13 24 15Q42 20 58 10Q68 3 83 1Q100 -2 100 10Q100 18 91 19L85 19Q96 18 96 25Q96 32 87 32L82 32Q91 32 91 38Q91 44 81 44L76 44Q84 44 84 49Q84 55 74 55L70 55Q75 56 74 60Q73 64 65 62C51 57 43 50 25 52C8 55 0 47 0 32Z'
  return arc(shape,fill,stroke,1.4)+(fill===skin?arc('M59 15Q66 25 57 42M17 22Q8 26 11 37','none','#d9965c',1.4)+oval(94,10,3.6,5,'#fff1cf')+oval(91,25,2.7,3.4,'#fff1cf'):'')
 }
 // Original child character. Arms pivot at the shoulders, legs at the hips.
 function face(){
  return dot(-19,0,7,skin,ink,2)+dot(19,0,7,skin,ink,2)+
   arc('M-23 -5C-27 -38 27 -38 23 -5L21 6Q18 22 0 22Q-21 21 -23 4Z',skin,ink,2)+
   arc('M-23 0Q-25 -25 0 -25T23 -1Q17 -5 12 -13Q0 -5 -13 -7L-14 -11Q-15 -6 -23 0',ink,ink,1)+
   dot(-9,1,2.7,ink)+dot(9,1,2.7,ink)+oval(-15,7,4,2.5,'#fa986d')+oval(15,7,4,2.5,'#fa986d')+
   arc('M-5 7Q0 15 5 7','none',ink,2)+dot(-18,-31,9,ink)+dot(18,-31,9,ink)+
   arc('M-25 -15C-23 -44 23 -44 25 -15Q0 -21 -25 -15','#fffefa',ink,2)+
   oval(-8,-25,3.8,4.5,ink)+oval(8,-25,3.8,4.5,ink)+dot(0,-23,2.4,ink)+
   arc('M-26 -13Q0 -20 26 -13L25 -9Q0 -14 -25 -9Z','#ffc133',ink,1.8)
 }
 function jacket(){
  return arc('M-18 -4Q0 -16 18 -4L23 44H-23Z','#fdbe31',ink,2.5)+
   arc('M-15 -5L-14 15H14L15 -5L21 -2L22 44H-22L-21 -2Z','#258d82',ink,2.1)+
   arc('M-10 24H10V32Q0 41 -10 32Z','#5bcaba',ink,1.6)+dot(-17,12,2,'#fff1a9')+dot(17,12,2,'#fff1a9')
 }
 function stretch(t){
  const angle=(1-t)*30
  const arm=arc('M0 -9L79 -6L89 -14Q93 -15 92 -10L89 -6L107 -8Q112 -8 110 -4L115 -4Q121 -2 115 1L112 1Q116 4 107 6L99 8L78 7L0 10Z',skin,ink,2.3)+
    arc('M1 -10L42 -10L43 11L1 12Z','#ffc334',ink,2.5)+line(34,-8,35,9,'#fff6d0',5)
  const both=[-1,1].map(d=>group('translate('+(200+35*d)+' 117) scale('+d+' 1) rotate('+angle+')',arm)).join('')
  const rad=angle*Math.PI/180,x=165-117*Math.cos(rad),y=116+117*Math.sin(rad)
  return both+tr(200,118,jacket(),1.9)+tr(200,79,face(),1.25)+
   (t>.95?text(55,159,'中指尖')+text(345,159,'中指尖')+spark(114,60)+spark(286,60):'')+bracket(x,y,400-x,y,15)
 }
 function walk(t){
  const p=Math.sin(t*Math.PI),x=58+26*t,y=121-7*p
  const leg=(heel,lift,d,fill)=>{
   // Solve a two-link leg from the planted or swinging heel to the moving hip.
   const dx=heel+4-x,dy=173-lift-y,len=Math.hypot(dx,dy),bend=Math.sqrt(Math.max(0,29*29-len*len/4))
   const kneeX=x+dx/2+dy*bend/len,kneeY=y+dy/2-dx*bend/len
   const path='M'+x+' '+y+'L'+kneeX+' '+kneeY+'L'+(heel+4)+' '+(173-lift)
   return arc(path,'none',ink,16)+arc(path,'none',fill,11)+tr(heel,173-lift,arc('M-2 7V-5L9 -6Q14 -1 21 0Q26 0 26 7Z',d?'#fff':'#bce2e5',ink,2))
  }
  return oval(76,182,58,6,'#edd6ad')+leg(54,0,0,'#386579')+leg(46+60*t,13*p,1,'#2b9d95')+
   tr(x,77-7*p,jacket())+tr(x+3,51-7*p,face(),1.03)+
   tr(x-10,82-7*p,group('rotate('+mix(37,-39,t)+')',line(0,0,0,29,ink,17)+line(0,0,0,29,'#ffbf39',12)+dot(0,34,8,skin,ink,2)))+
   group('translate(159 87) scale(.7 -.7)',foot('#a09be0'))+tr(159+142*t,104-9*p,foot('#5acbb5'),.7)+
   (t>.95?text(166,32,'脚跟')+text(306,91,'脚跟')+text(308,38,'前进 →',sea,20):'')+
   bracket(159,65,159+142*t,126-9*p,171)
 }
 function figure(i,t){
  if(i===1)return group('translate(70 70) rotate('+(-13*(1-t))+' 0 51.2) scale(2.6 1.6)',foot(skin,ink))+
    (t>.95?text(68,74,'脚跟')+text(309,53,'脚趾尖')+spark(148,64):'')+
    bracket(70,121.2,70+260*Math.cos((1-t)*.226893)-35.2*Math.sin((1-t)*.226893),121.2-35.2*Math.cos((1-t)*.226893)-260*Math.sin((1-t)*.226893),184)
  if(i===2)return walk(t)
  if(i===3)return stretch(t)
  const x=mix(149,91,t),a=mix(209,269,t),y=mix(40,62,t),b=mix(21,62,t)
  return tr(24,26,hand(t,i===4),.91)+
    (t>.95?text(64,123,'拇指尖')+text(330,74,'中指尖')+spark(321,136)+spark(77,151):'')+
    bracket(24+.91*x,26+.91*y,24+.91*a,26+.91*b,15)
 }
 const icon=(i,w)=>{
  // Each mini ruler's two reference points coincide with the measured interval.
  if(i===1)return line(0,-15,0,0,blue,1.6)+line(w,-27,w,0,blue,1.6)+group('translate(0 -33) scale('+(w/100)+')',foot('#ffcc90'))
  if(i===2)return line(0,-23,0,0,blue,1.6)+line(w,-12,w,0,blue,1.6)+group('translate(0 -14) scale(.28 -.28)',foot('#a09be0'))+tr(w,-21,foot('#77d9b8'),.28)
  if(i===3)return line(0,-3,w,-3,ink,11)+line(0,-3,w,-3,skin,7)+
   tr(w/2,-3,arc('M-40 -10H40V3H-40Z','#ffbe31',ink,2)+tr(0,-11,face(),.57))
  return line(0,-30,0,0,blue,1.6)+line(w,-30,w,0,blue,1.6)+group('translate('+(-91*w/178)+' '+(-30-62*w/178)+') scale('+(w/178)+')',hand(1,i===4))
 }
 const modes=units.slice(0,4)
 host.innerHTML='<div class="bodyRulers">'+
  '<div class="brModes" role="group" aria-label="选四种身体尺中的一种">'+modes.map((u,i)=>'<button type="button" data-ruler="'+i+'"><small>'+u.read+'</small>'+u.name+'</button>').join('')+'</div>'+
  '<div class="brLinks"><button type="button" data-br-life>量家里的东西 ↓</button><button type="button" data-br-story>古人怎么量 ↓</button></div>'+
  '<div class="brShow"><button type="button" data-ruler-film aria-label="再看一遍动作"></button>'+
   '<div class="brAction"><span></span><button type="button" data-ruler-replay>再看动作</button></div></div>'+
  '<section class="brBench"><div class="brWho"><strong></strong><button type="button" data-ruler-switch></button></div>'+
   '<button type="button" data-ruler-strip></button>'+
   '<div class="brCaption"><span>同一条彩带</span><span>图是模拟的，不能当真尺用</span></div>'+
   '<div class="brKeys"><button type="button" data-ruler-next></button><button type="button" data-ruler-reset>从头量</button></div>'+
   '<div role="status" aria-atomic="true" class="brSay"></div>'+
   '<div class="brResults" hidden></div></section>'+
  '<section class="brTry"><h2>放下手机，去量一量</h2><p></p><div class="brDiary"></div><button type="button" data-ruler-done aria-expanded="false">我量好了</button><p class="brWhy" hidden></p></section>'+
  '<section class="brStory"><h2>古人说的“一步”有多远？</h2><p>很早以前，人们就用拃、庹和步来量长短。《荀子》说“不积跬步，无以至千里”。跬读 <b>kuǐ</b>。跟着脚印走两下吧。</p>'+
   '<div class="brPrints"></div><div class="brOldWords" role="status"></div><button type="button" data-ruler-old></button></section>'+
  '</div>'
 const film=$('[data-ruler-film]'),action=$('.brAction span'),who=$('.brWho strong'),swap=$('[data-ruler-switch]'),
  next=$('[data-ruler-next]'),reset=$('[data-ruler-reset]'),strip=$('[data-ruler-strip]'),say=$('.brSay'),
  results=$('.brResults'),done=$('[data-ruler-done]'),why=$('.brWhy'),old=$('[data-ruler-old]')
 const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches
 const recordings=new Set(),progress=units.map(()=>0),tasks=new Set()
 const total=120,span=i=>total/units[i].cm
 let mode=0,version=0,frame=0,drag=null,suppressClick=false,oldStep=0
 const active=()=>units[mode],length=i=>span(i)+units[i].word
 function tween(ms,show,animation=false){
  const counter=animation?++version:++frame
  if(reduced||typeof requestAnimationFrame!=='function'){show(1);return}
  const begin=performance.now()
  function step(now){
   if(counter!==(animation?version:frame)||film.isConnected===false)return
   const t=stop((now-begin)/ms)
   show(ease(t))
   if(t<1)requestAnimationFrame(step)
  }
  show(0)
  requestAnimationFrame(step)
 }
 function replay(){
  const i=mode
  tween(980,t=>{film.innerHTML=svg(200,figure(i,stop((t-.08)/.79)))},true)
 }
 function rulerPicture(value,position,hop=0){
  const i=mode,count=span(i),w=336/count,start=32,end=368,stopX=start+value*w
  let marks=''
  for(let n=0;n<Math.ceil(value);n++){
   const x=start+w*n,fill=n%2?'#117364':'#289987'
   const width=Math.min(w,stopX-x)
   marks+='<rect x="'+x+'" y="48" width="'+width+'" height="37" fill="'+fill+'"/>'
   if(width>w*.76)marks+=text(x+w/2,74,n+1,'#fff',21)
   if(n)marks+=line(x,48,x,85,'#fff9df',2)
  }
  const left=start+w*position,right=left+w,y=43-hop
  const body=tr(left,y,icon(i,w))
  return svg(126,
    arc('M33 55H6L16 71L6 87H33ZM367 55H394L384 71L394 87H367Z','#e87151','#b34b37',1.6)+
    arc('M32 48H368V85H32Z','#ffe089','#bd8033',2)+
    '<g stroke-dasharray="3 6">'+line(start,54,end,54,'#d69c3d',1.6)+line(start,79,end,79,'#d69c3d',1.6)+'</g>'+marks+
    line(start,43,start,91,ink,2.4)+line(end,43,end,91,ink,2.4)+
    body+line(left,y,right,y,blue,3)+dot(left,y,5,blue,'white',1.5)+dot(right,y,5,blue,'white',1.5)+
    text(32,116,'起点',ink,19)+text(368,116,'终点',ink,19)+
    text(200,117,((value%1||value!==progress[mode])?'量一量…':(value===count?'正好 ':'已量 ')+value+' '+active().word),sea,22))
 }
 function draw(){
  const n=progress[mode]
  strip.innerHTML=rulerPicture(n,Math.max(0,n-1))
 }
 function record(){
  const all=Array.from(recordings)
  results.hidden=!all.length
  if(!all.length){results.innerHTML='';return}
  results.innerHTML='<h3>同一条彩带，长 120 厘米</h3>'+all.map(i=>{
   const u=units[i]
   return '<div><span>'+u.person+'的'+(i===1?'脚':u.name.slice(1))+'</span><span class="brCount" aria-hidden="true">'+
    '<i></i>'.repeat(span(i))+'</span><b>'+span(i)+' '+u.word+'</b></div>'
  }).join('')+
   (all.length>1?'<p>彩带没变。尺越长，量的次数越少。换成厘米，大家量到的都是 120 厘米。</p>':'')
 }
 function report(){
  const u=active(),n=progress[mode],count=span(mode),atEnd=n===count
  who.textContent=u.person+'的'+(mode===1?'脚长':u.name)+'是 '+u.cm+' 厘米'
  next.textContent=atEnd?(mode===3?'换成一拃':mode===4?'换小禾量':mode===0?'换成脚长':'换成'+modes[mode+1].name):(n?'再量':'量')+(mode===1?'一个脚长':u.name)
  reset.disabled=!n
  strip.setAttribute('aria-label',atEnd?'这条彩带有 '+length(mode)+' 长，点这里'+next.textContent:'点一下或向右拖动彩带。已量 '+n+u.word)
  const other=Array.from(recordings).reverse().find(i=>i!==mode)
  if(atEnd){
   say.textContent='正好 '+length(mode)+'！'+(other===undefined?
    (mode===0?'换脚长来量，猜猜次数会变多还是变少？':mode===3?'换成一拃，要量更多次吗？':'换一把身体尺，猜猜还要量这么多次吗？'):
    ((units[other].person!==u.person?units[other].person+'量了'+length(other)+'，'+u.person+'量了'+length(mode)+'。':'上次是 '+length(other)+'。')+(u.cm<units[other].cm?'这把尺短，次数就多。':'这把尺长，次数就少。')))
  }else if(!n){
   say.textContent=mode===3?u.join:'点彩带量一次，也能向右拖。'+(mode===4?'小满的手小一些，你猜要量几拃？':'从左边的起点开始。')
  }else{
   say.textContent=n===1?u.join:'量了 '+n+u.word+'。'+(n===count-1?'看，最后这段够量一次吗？':'接着上次停下的地方，继续往右量。')
  }
 }
 function measure(n,animate=true){
  const i=mode,before=progress[i]
  n=Math.min(span(i),Math.max(0,Math.round(n)))
  if(n===before)return
  progress[i]=n
  if(n===span(i)){recordings.delete(i);recordings.add(i);record()}
  report()
  if(!animate||n!==before+1){frame++;draw();return}
  tween(390,t=>{
   const p=before?Math.min(1,t/.64):1
   strip.innerHTML=rulerPicture(before+(before?stop((t-.64)/.36):t),before?before-1+p:0,Math.sin(Math.PI*p)*4)
  })
 }
 function select(i){
  mode=i;frame++;drag=null;suppressClick=false
  const type=i===4?0:i,u=active()
  for(const b of host.querySelectorAll('[data-ruler]'))b.setAttribute('aria-pressed',String(+b.dataset.ruler===type))
  action.textContent=u.action
  swap.hidden=type!==0
  swap.textContent=i===4?'换小禾的手':'换小满的手'
  $('.brTry p').textContent=units[type].task
  why.textContent=units[type].why
  prepareDiary(type)
  noteTask()
  replay()
  draw()
  report()
 }
 function advance(){
  if(progress[mode]===span(mode)){
   const target=mode===4?0:(mode+1)%4
   if(progress[target]===span(target))progress[target]=0
   select(target)
  }else measure(progress[mode]+1)
 }
 const entries=[['',''],['',''],['',''],['','']]
 $('[data-br-life]').onclick=()=>$('.brTry').scrollIntoView({block:'start'})
 $('[data-br-story]').onclick=()=>$('.brStory').scrollIntoView({block:'center'})
 function prepareDiary(type){
  const diary=$('.brDiary'),row=entries[type]
  const labels=[['我量了','家人量了'],['我猜有','量出来'],['第一次','第二次'],['我的身高','我的一庹']][type]
  const word=['拃','个脚长','步','厘米'][type]
  const samples=['最后不够一拃？估一估，一共约有几拃。','先猜能放下几只脚，再把脚跟对着脚尖量一量。','记下每次走了几步。','有卷尺的话，量一量大约有几厘米。'][type]
  diary.innerHTML='<p>'+samples+'也可以说给家人听。</p>'+labels.map((t,i)=>'<label><span>'+t+'</span><input data-record="'+i+'" inputmode="numeric" maxlength="3" autocomplete="off" aria-label="'+t+word+'" placeholder="选填">'+word+'</label>').join('')+'<p role="status" class="brCompare"></p>'
  const note=diary.lastElementChild
  function compare(){
   if(row.some(v=>!v.trim())){note.textContent='';return}
   if(row.some(v=>!/^\d{1,3}$/.test(v)||Number(v)<1)){
    note.textContent='请填大于 0 的整数。不足一个单位时，可以直接和家人说说。';return
   }
   const [x,y]=row.map(Number),d=Math.abs(x-y)
   if(type===0)note.textContent=!d?'量的次数差不多。张开手比比，你们的一拃也差不多吗？':(x>y?'你':'家人')+'多量了约 '+d+' 拃。比一比，多量几次的那只手，张开后是不是短一些？'
   if(type===1)note.textContent=!d?'估得真准！把脚换成家人的脚，再猜猜看。':'量出来比你猜的'+(y>x?'多':'少')+'约 '+d+' 个脚长。下次先看一个脚长有多长。'
   if(type===2)note.textContent=!d?'两次步数相同。试着每一步迈得小一点，还会一样吗？':'同样一段路，两次相差约 '+d+' 步。哪一次的步子小一些？'
   if(type===3)note.textContent=!d?'这回量出的一庹和你的身高差不多。':'你的一庹比身高'+(y>x?'长':'短')+'约 '+d+' 厘米。换家人试试，会一样吗？'
  }
  diary.querySelectorAll('input').forEach((input,i)=>{
   input.value=row[i]
   input.oninput=()=>{row[i]=input.value.normalize('NFKC').trim();compare()}
  })
  compare()
 }
 function noteTask(){
  const checked=tasks.has(mode===4?0:mode)
  done.textContent=checked?'再量一次':'我量好了'
  done.setAttribute('aria-expanded',String(checked))
  why.hidden=!checked
 }
 for(const b of host.querySelectorAll('[data-ruler]'))b.onclick=()=>select(+b.dataset.ruler)
 film.onclick=$('[data-ruler-replay]').onclick=replay
 swap.onclick=()=>select(mode===4?0:4)
 next.onclick=advance
 reset.onclick=()=>measure(0,false)
 done.onclick=()=>{
  const type=mode===4?0:mode
  if(tasks.has(type))tasks.delete(type)
  else tasks.add(type)
  noteTask()
 }
 strip.onclick=e=>{
  if(!suppressClick||e.detail===0)advance()
  suppressClick=false
 }
 strip.onpointerdown=e=>{
  if(e.button!==0||drag)return
  suppressClick=false
  drag={id:e.pointerId,x:e.clientX,n:progress[mode],w:strip.getBoundingClientRect().width*.84}
  if(strip.setPointerCapture)strip.setPointerCapture(e.pointerId)
 }
 strip.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId||!drag.w)return
  const dx=e.clientX-drag.x
  if(Math.abs(dx)<6&&!suppressClick)return
  suppressClick=true
  const delta=dx/drag.w*span(mode)
  measure(drag.n+Math.sign(delta)*Math.floor(Math.abs(delta)+.5),false)
 }
 strip.onpointerup=strip.onpointercancel=strip.onlostpointercapture=e=>{
  if(drag&&drag.id===e.pointerId)drag=null
 }
 function oldStory(){
  let s=''
  for(let j=0;j<3;j++){
   const on=j<=oldStep
   s+='<g opacity="'+(on?'1':'.17')+'">'+(j===1?group('translate(160 56) scale(.72 -.72)',foot('#4abab0')):tr(25+135*j,49,foot(j===0?'#e4a354':'#9282ef'),.72))+'</g>'
   if(j>0)s+=arc('M'+(108+(j-1)*135)+' 55h38m-10 -9l10 9 -10 9','none',on?sea:'#d7d3c5',3)
  }
  $('.brPrints').innerHTML=svg(104,s)
  $('.brOldWords').textContent=['先站在黄脚印上。迈两次脚，古人会数成几步？','迈出一脚。今天常说走了 1 步，古人把这叫作 1 跬。','左右脚各迈一次。今天数 2 步，按古人的说法，2 跬合起来才是 1 步。'][oldStep]
  old.textContent=['迈出一脚','再迈一脚','再走一遍'][oldStep]
 }
 old.onclick=()=>{oldStep=(oldStep+1)%3;oldStory()}
 oldStory()
 select(!playHome&&query.trim()==='一庹'?3:0)
}
