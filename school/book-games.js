// These games keep a live board instead of replaying a predetermined slider.
const bookGames=[
 {id:'books-1',grade:2,title:'猜数游戏',terms:['猜数','猜数字','比大小','一百以内','折半','范围'],goal:'1 到 100 里藏着一个数。猜一次就能划掉一片，试试 7 次内找到它。',mount:guessBoard},
 {id:'books-2',grade:1,title:'好玩的抢 10',terms:['抢十','抢10','翻牌','凑十','10的分与合','和是10'],goal:'翻开一张牌，再找一张和它凑成 10。中间的牌也能一起收走。',mount:tenBoard},
 {id:'books-3',grade:2,title:'七巧板拼图',terms:['七巧板','奇妙的七巧板','三角形','图形拼组','旋转'],goal:'哪两块小三角形可以拼出一个正方形？试着把它们挪到一起。',mount:tileBoard},
 {id:'books-4',grade:6,title:'二进制的秘密',terms:['二进制','逢二进一','二进位','数位'],goal:'翻亮几张卡，让它们的和等于 13。亮的记 1，暗的记 0。',mount:bitsBoard},
 {id:'books-5',grade:6,title:'神奇的黄金比',terms:['黄金分割','比例','比值'],goal:'把分割点左右拖一拖。让下面两条彩带的末尾对齐，分割点在哪儿？',mount:ratioBoard},
 {id:'books-6',grade:5,title:'钉子板上的多边形',terms:['点子图','格点','面积','钉板','皮克定理'],goal:'拖动橡皮筋的角。数一数，边上和里面各有几颗钉子？一个小格的面积是 1。',mount:pegBoard},
 {id:'books-7',grade:2,title:'三种水果的选法',terms:['水果拼盘','搭配','组合','智慧广场','有序列举'],goal:'选一种、两种或三种水果拼一盘。变个顺序算新的一盘吗？',mount:fruitBoard},
 {id:'books-8',grade:1,title:'一起做游戏 · 摸牌比大小',terms:['摸牌','比大小','6以内','加法','不超过6'],goal:'轮流决定摸牌还是停手。每张牌是 1、2 或 3，合起来不能超过 6。谁更接近 6 谁赢。',mount:limitBoard},
 {id:'books-9',grade:3,title:'图书排序',terms:['拼音','排序','图书馆','字母表'],goal:'按第一个字的拼音排书。点最靠前的一本，把它放进书架。',mount:shelfBoard},
 {id:'books-10',grade:1,title:'百数表里有几个 9',terms:['数字9','百数表','个位','十位','数一数','智慧广场'],goal:'从 1 写到 100，数字 9 一共写了几次？先找个位，再找十位。',mount:ninesBoard},
 {id:'books-11',grade:2,title:'拆开整十和个位算乘除',terms:['两位数乘一位数','口算乘法','口算除法','除以一位数','整十','拆数','口算'],goal:'一捆有 10 根小棒。把整捆的、单根的分开算，再合起来。',mount:tensBoard},
 {id:'books-12',grade:4,title:'荡秋千',terms:['摆动','绳长','摆的快慢','计时','荡秋千'],goal:'两架秋千从同样的角度松手。猜一猜，10 秒里哪一架来回的次数更多？',mount:swingBoard},
 {id:'books-13',grade:6,title:'五子棋里的数对',terms:['数学好玩','五子棋','数对','确定位置','坐标'],goal:'两个人轮流下，先连成 5 颗就赢。说说你下在了第几列、第几行。',mount:fiveBoard},
 {id:'books-14',grade:2,title:'身体上的尺子',terms:['身体尺','身上的小尺子','身体上的小尺子','一拃','一庹','一脚','一步','一跬','量一量','跬步','步长','量身高','手掌','测量','古人'],goal:'伸出手，跟小禾一起量彩带。换个人来量，次数还一样吗？',mount:bodyRulers},
 {id:'books-15',grade:2,title:'一起读题',terms:['读题','看不懂题','阅读理解','数学阅读','找条件','应用题','解决问题','找信息','文字题','列式','折纸船','装糖果','排队','摆珠子','分糖果','理解题意'],goal:'先选图，再列式。做完换个问法，答案还一样吗？',mount:readingLab}
]
function showBookGame(q){
 const game=q.game
 document.title=game.title+' · 会动的算式'
 paper.className='library playRoom'
 paper.innerHTML='<div class="topline">'+btn('unplay',ic('back')+(playHome.startsWith('#guide-')?'回本单元':playHome.startsWith('#book-')?'回课本':'返回'),'text')+'<span>'+(paper.dataset.band==='senior'?'数学实验':'动手玩')+'</span></div>'+
  '<section class="gameBoard"><h1>'+esc(game.title)+'</h1><p>'+esc(game.goal)+'</p><div id="gameHost"></div></section>'+relatedTexts('play:'+game.id)
 game.mount($('gameHost'))
 window.scrollTo(0,0)
 if(game.id==='books-14'&&(playHome==='#book-2c-72'||!playHome&&query.trim()==='跬步'))paper.querySelector('.brStory')?.scrollIntoView({block:'center'})
}
function guessBoard(host){
 host.innerHTML='<div class="mystery"><div class="guessRead"></div><div class="hundred" aria-hidden="true">'+Array.from({length:100},(_,i)=>'<i>'+ (i+1)+'</i>').join('')+'</div></div>'+
 '<div role="status" class="gameTalk"></div><form class="guessForm"><input aria-label="我猜的数" inputmode="numeric" pattern="[0-9]*" placeholder="填一个数" autocomplete="off" maxlength="3"><button class="cta">猜一猜</button></form><div class="gameKeys"><button data-mid>帮我找中间</button><button data-new>换个数</button></div><div class="guessTrail"></div>'
 const $=s=>host.querySelector(s),dots=Array.from(host.querySelectorAll('i')),input=$('input'),talk=$('.gameTalk')
 let lo,hi,secret,attempts,won,selected
 function paint(message){
  $('.guessRead').innerHTML='<b>'+(won?'找到了！ '+secret:'还剩 '+(hi-lo+1)+' 个数')+'</b><span>猜了 '+attempts+' 次</span>'
  dots.forEach((d,i)=>{d.className=i+1<lo||i+1>hi?'excluded':i+1===selected?'guessMark':''})
  talk.textContent=message
  input.disabled=$('form button').disabled=$('[data-mid]').disabled=won
 }
 function reset(){
  const prev=secret
  secret=1+Math.floor(Math.random()*100)
  if(secret===prev)secret=secret%100+1
  lo=1;hi=100;attempts=0;won=false;selected=0
  input.value='';$('.guessTrail').textContent=''
  paint('猜一个 1 到 100 的数，看看能排除多少个。')
 }
 $('[data-new]').onclick=reset
 $('[data-mid]').onclick=()=>{
  selected=Math.floor((lo+hi)/2)
  input.value=selected
  paint(lo===hi?'只剩下它了，点「猜一猜」试试。':'猜 '+selected+'，左边有 '+(selected-lo)+' 个，右边有 '+(hi-selected)+' 个。两边差得少，下次就好找。')
 }
 input.oninput=()=>{selected=+input.value;paint('还可以猜 '+lo+' 到 '+hi+' 之间的整数。')}
 $('form').onsubmit=e=>{
  e.preventDefault()
  const n=Number(input.value.trim())
  if(won)return
  if(!Number.isInteger(n)||n<lo||n>hi){paint('从没划掉的数里选一个，范围是 '+lo+' 到 '+hi+'。这次不计数。');return}
  attempts++;selected=n;input.blur();input.value=''
  const before=hi-lo+1
  if(n===secret){lo=hi=n;won=true}
  else if(n<secret)lo=n+1
  else hi=n-1
  const note=won?'猜中了':n<secret?'猜小了':'猜大了'
  const line=document.createElement('span');line.textContent=n+' '+note;$('.guessTrail').prepend(line)
  paint(won?(attempts<=7?'挑战成功！':'猜中了！下次试试从中间猜。')+'每次从中间猜，100 个数最多猜 7 次就能找到。':n+' '+note+'，排除了 '+(before-(hi-lo+1))+' 个。'+(hi===lo?'只剩一个数了！':'下一次猜 '+lo+' 到 '+hi+'。'))
 }
 reset()
}
function tenBoard(host){
 host.innerHTML='<div class="gameScore"></div><div class="tenHand"></div><div role="status" class="gameTalk"></div><div class="gameKeys"><button data-hint>给个提示</button><button data-reset>重新洗牌</button></div><div class="gameProof"></div>'
 const $=s=>host.querySelector(s),hand=$('.tenHand'),talk=$('.gameTalk')
 let row,score,first
 function deal(){
  const choices=[1,2,3,4,5]
  const shuffle=a=>{for(let j=a.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[a[j],a[k]]=[a[k],a[j]]}return a}
  const pile=shuffle(choices).slice(0,3).flatMap(n=>[n,10-n])
  row=shuffle(pile.slice());score=0;first=-1
  $('.gameProof').textContent=''
  draw('先点一张翻开，想想还差几。再翻一张试试。',true)
 }
 const pair=()=>row.some((n,i)=>row.some((v,j)=>i!==j&&n+v===10))
 function draw(message,covered=false){
  $('.gameScore').textContent='已收 '+score+' 张　·　还剩 '+row.length+' 张'
  talk.textContent=message
  $('[data-hint]').disabled=!row.length
  hand.innerHTML=row.map((n,i)=>'<button type="button" class="tenTile'+(i===first?' chosen':'')+(covered?' hiddenFace':'')+'" data-pos="'+i+'" aria-pressed="'+(i===first)+'" aria-label="'+(covered?'翻开第 '+(i+1)+' 张':n)+'"><b>'+n+'</b><span>'+Array.from({length:10},(_,i)=>i<n?'<i></i>':'<i class="vacant"></i>').join('')+'</span></button>').join('')
  if(!row.length)hand.innerHTML='<div class="gameDone">全部收齐！</div>'
 }
 function clearSelection(msg){
  first=-1
  hand.querySelectorAll('button').forEach(b=>{b.classList.remove('chosen','pairHint');b.setAttribute('aria-pressed','false')})
  talk.textContent=msg
 }
 hand.onclick=e=>{
  const b=e.target.closest('[data-pos]');if(!b)return
  const i=Number(b.dataset.pos),n=row[i]
  if(b.classList.contains('hiddenFace')){
   b.classList.remove('hiddenFace');b.setAttribute('aria-label',String(n))
   if(first<0){first=i;b.classList.add('chosen');b.setAttribute('aria-pressed','true');talk.textContent='翻到 '+n+'，还差几凑成 10？再翻一张。';return}
  }
  if(first<0){first=i;b.classList.add('chosen');b.setAttribute('aria-pressed','true');talk.textContent=n+' 加几等于 10？';return}
  if(first===i){clearSelection('换一张试试。');return}
  const a=row[first]
  if(a+n!==10){clearSelection(a+' ＋ '+n+' ＝ '+(a+n)+'，'+(a+n<10?'还差 '+(10-a-n):'多了 '+(a+n-10))+'。两张牌都留着，再挑一对。');return}
  const start=Math.min(i,first),end=Math.max(i,first),count=end-start+1
  row.splice(start,count);score+=count;first=-1
  const line=document.createElement('p')
  line.textContent=a+' ＋ '+n+' ＝ 10'+(count>2?'，连中间 '+(count-2)+' 张也收走。':'，收走这两张。')
  $('.gameProof').prepend(line)
  const next=row.length&&!pair()
  draw(next?'剩下的牌凑不成 10，这局收了 '+score+' 张。点重新洗牌再玩一局。':row.length?'凑到了！剩下的牌里还有一对。':'一张都没剩！换个顺序，能一次收更多吗？')
  if(next)host.querySelectorAll('.tenTile,[data-hint]').forEach(b=>b.disabled=true)
 }
 $('[data-hint]').onclick=()=>{
  let a=first
  if(a<0||!row.some((n,j)=>a!==j&&n+row[a]===10))a=row.findIndex((n,i)=>row.some((v,j)=>i!==j&&n+v===10))
  if(a<0)return
  clearSelection('先找 '+row[a]+'。十个格子里，填了 '+row[a]+' 个，还空 '+(10-row[a])+' 个。')
  const other=row.findIndex((n,j)=>a!==j&&n+row[a]===10)
  const b=hand.children[a];b.classList.remove('hiddenFace');b.classList.add('pairHint');b.setAttribute('aria-label',String(row[a]))
  hand.children[other].classList.add('pairHint')
 }
 $('[data-reset]').onclick=deal
 deal()
}
function tileBoard(host){
 pad={kind:'',tiles:null}
 host.className='toolbox2'
 host.innerHTML='<div id="padZone" class="toolPad"></div>'
 pageTool('puzzle')
 const instruction=host.querySelector('#padZone>p');if(instruction)instruction.textContent='先点「分开」，拖动拼块。点选一块可以旋转或翻面。'
}
function bitsBoard(host){
 const weights=[8,4,2,1]
 host.innerHTML='<div class="gameKeys bits">'+weights.map((v,i)=>'<button data-value="'+v+'"><strong>'+v+'</strong><span>0</span></button>').join('')+'</div><div class="bitSum"></div><div class="gameTalk" role="status"></div><div class="gameKeys"><button data-plus>加 1</button><button data-zero>全部熄灭</button></div>'
 const talk=host.querySelector('.gameTalk'),keys=[...host.querySelectorAll('[data-value]')]
 let n=0
 function render(msg){
  const on=weights.filter(v=>n&v)
  keys.forEach((b,i)=>{const lit=!!(weights[i]&n);b.setAttribute('aria-pressed',String(lit));b.lastChild.textContent=lit?'1':'0'})
  host.querySelector('.bitSum').textContent=(on.join(' ＋ ')||'0')+' ＝ '+n
  talk.textContent=(n===13?'成功！13 写成二进制就是 1101。试着再加 1。':msg||'点一下上面的卡片，让它亮起来。再点一下就熄灭。')
 }
 keys.forEach((b,i)=>b.onclick=()=>{n^=weights[i];render(n>13?'超过了 '+(n-13)+'。熄灭哪张卡合适？':'还差 '+(13-n)+'。看一看没亮的卡。')})
 host.querySelector('[data-plus]').onclick=()=>{
  if(n===15){render('再加 1 就是 16，四张卡全要熄灭，左边还得多一张 16。二进制写作 10000。');return}
  const old=n++, carry=weights.filter(v=>old&v&&!(n&v))
  render(carry.length?'原来亮着的 '+carry.join('、')+' 和新加的 1 凑成 '+(n&-n)+'，换到左边去了。逢二进一！':'最右边亮起来，多了 1。')
 }
 host.querySelector('[data-zero]').onclick=()=>{n=0;render()}
 render()
}
function ratioBoard(host){
 host.innerHTML='<div class="ratioLine"><div><b></b><i></i></div><input type="range" aria-label="长段占全长的千分数" min="500" max="900" step="1" value="750"></div>'+
 '<div class="ratioBars">'+['短段 ÷ 长段','长段 ÷ 全长'].map(t=>'<p>'+t+'<b></b><span><i></i></span></p>').join('')+'</div><div class="gameKeys"><button data-move="-1">向左一格</button><button data-move="1">向右一格</button></div><div class="gameTalk" role="status"></div>'
 const slider=host.querySelector('input'),bars=host.querySelectorAll('.ratioBars p'),talk=host.querySelector('.gameTalk')
 function paint(){
  const n=+slider.value,r=(1000-n)/n,s=n/1000
  host.querySelector('.ratioLine b').textContent=n
  host.querySelector('.ratioLine i').textContent=1000-n
  host.querySelector('.ratioLine b').style.width=s*100+'%'
  ;[r,s].forEach((v,i)=>{bars[i].querySelector('b').textContent=v.toFixed(3);bars[i].querySelector('i').style.width=v*100+'%'})
  talk.textContent=n===618?'两边保留三位小数都是 0.618。短段比长段，就像长段比全长，这个比值叫黄金比。':'全长 1000。'+(r<s?'上面短了，往左拖，让短段变长。':'上面长了，往右拖，让短段变短。')+'接近时用按钮微调。'
  host.querySelector('[data-move="-1"]').disabled=n===500
  host.querySelector('[data-move="1"]').disabled=n===900
 }
 slider.oninput=paint
 host.querySelectorAll('button').forEach(b=>b.onclick=()=>{slider.value=+slider.value+Number(b.dataset.move);paint()})
 paint()
}
function pegBoard(host){
 host.innerHTML='<svg class="pegGrid" viewBox="0 0 340 250" aria-label="钉子板，拖动顶点或先点顶点再点钉子"></svg><div class="pegCount"></div><div class="gameKeys"><button data-peg="0">三角形</button><button data-peg="1">四边形</button><button data-peg="2">换一个</button></div><div class="gameTalk" role="status"></div><div class="gameProof"></div>'
 const svg=host.querySelector('svg'),talk=host.querySelector('.gameTalk'),count=host.querySelector('.pegCount'),log=host.querySelector('.gameProof')
 const coord=n=>35+45*n,det=(a,b,p)=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])
 const templates=[[[1,1],[5,1],[1,3]],[[1,1],[5,1],[5,3],[1,3]],[[0,2],[3,0],[6,2],[3,4]]]
 let pts,sel,drag,prev,record
 function report(){
  if(record===prev)return
  const p=document.createElement('p');p.textContent=record;log.prepend(p);prev=record
  if(log.children.length>3)log.lastChild.remove()
 }
 function paint(){
  let boundary=0,inside=0,art=''
  const edges=pts.map((p,i)=>[p,pts[(i+1)%pts.length]])
  const area=edges.reduce((s,[a,b])=>s+det([0,0],a,b),0)/2
  for(let i=0;i<=6;i++)art+='<path d="M'+coord(i)+' 35v180" stroke="#c5d4e9"/>'
  for(let i=0;i<=4;i++)art+='<path d="M35 '+coord(i)+'h270" stroke="#c5d4e9"/>'
  art+='<polygon fill="#99efe2" stroke="#245fa3" stroke-width="4" points="'+pts.map(p=>p.map(coord).join(',')).join(' ')+'"/>'
  for(let x=0;x<=6;x++)for(let y=0;y<=4;y++){
   const ds=edges.map(([a,b])=>det(a,b,[x,y])),inPoly=ds.every(d=>d>=0),border=inPoly&&ds.includes(0)
   if(border)boundary++;else if(inPoly)inside++
   const v=pts.findIndex(p=>p[0]===x&&p[1]===y)
   art+='<circle cx="'+coord(x)+'" cy="'+coord(y)+'" r="'+(v>=0?11:inPoly?7:4)+'" stroke="'+(v>=0&&sel===v?'#30208c':'#fff')+'" stroke-width="'+(v>=0?4:1)+'" fill="'+(border?'#ed6f22':inPoly?'#12665b':'#9499ae')+'"/>'
  }
  svg.innerHTML=art
  count.innerHTML='<b>里面 '+inside+'</b><b>边上 '+boundary+'</b><b>面积 '+area+'</b>'
  record=inside+' ＋ '+boundary+' ÷ 2 － 1 ＝ '+area
  talk.textContent='面积 = 里面的点数 ＋ 边上的点数 ÷ 2 － 1。试试让里面的点数不变，边上多两个点，面积多多少？'
 }
 function change(i){pts=templates[i].map(v=>v.slice());sel=0;drag=null;paint();report()}
 const locate=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());return [p.x,p.y].map(n=>Math.round((n-35)/45))}
 function move(e){
  const p=locate(e)
  if(p[0]<0||p[0]>6||p[1]<0||p[1]>4)return
  const next=pts.slice();next[sel]=p
  if(!next.every((a,i)=>det(a,next[(i+1)%next.length],next[(i+2)%next.length])>0)){talk.textContent='这里会让边交叉、折进去或拉成直线。这次围凸多边形，换一颗钉子试试。';return}
  pts=next;paint()
 }
 svg.onpointerdown=e=>{
  const p=locate(e),i=pts.findIndex(t=>t.join()===p.join())
  if(i<0){move(e);report();return}
  sel=i;drag=e.pointerId;svg.setPointerCapture(drag);paint()
 }
 svg.onpointermove=e=>{if(e.pointerId===drag)move(e)}
 svg.onpointerup=svg.onpointercancel=()=>{drag=null;report()}
 host.querySelectorAll('button').forEach(b=>b.onclick=()=>change(+b.dataset.peg))
 change(1)
}
function fruitBoard(host){
 const fruits=['苹果','梨','橙子'],colors=['#f97a67','#afcd48','#ffa824']
 host.innerHTML='<div class="fruitTray gameKeys">'+fruits.map((t,i)=>'<button aria-pressed="false" data-fruit="'+i+'"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M31 24Q30 16 35 6" stroke="#724531" stroke-width="4"/><path d="M32 16Q15 20 14 5Q30 4 32 16" fill="#389765"/><path d="'+['M32 20C-5 4 8 65 32 56C56 65 69 4 32 20','M26 16Q32 11 38 16C46 23 36 22 51 38C65 66 -1 66 13 38C27 22 18 23 26 16','M32 16a21 21 0 1 1 -.1 0'][i]+'" fill="'+colors[i]+'" stroke="#5b4037" stroke-width="2"/><path d="M25 27q-5 3-5 7" stroke="white" stroke-linecap="round" stroke-width="4" fill="none"/></svg>'+t+'</button>').join('')+'</div><div class="gameKeys"><button data-serve>摆好一盘</button><button data-restart>重新来</button></div><div class="gameTalk" role="status"></div><div class="fruitLog"></div>'
 const buttons=[...host.querySelectorAll('[data-fruit]')],log=host.querySelector('.fruitLog'),talk=host.querySelector('.gameTalk')
 let plates=new Set(),sel=0
 function paint(msg){
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(!!(sel&1<<i))))
  const names=m=>fruits.filter((_,i)=>m&1<<i)
  host.querySelector('[data-serve]').disabled=!sel
  log.innerHTML=[1,2,3].map(n=>'<p><b>'+n+' 种</b>'+[...plates].map(names).filter(a=>a.length===n).map(a=>'<span>'+a.join('＋')+'</span>').join('')+'</p>').join('')
  talk.textContent=msg||(sel?'这一盘有'+names(sel).join('、')+'。再点一下就能拿掉。':'先点想要的水果，再点「摆好一盘」。')
 }
 buttons.forEach((b,i)=>b.onclick=()=>{sel^=1<<i;paint()})
 host.querySelector('[data-serve]').onclick=()=>{
  const repeat=plates.has(sel);plates.add(sel);sel=0
  paint(repeat?'这盘摆过了。水果一样，顺序换了也算同一盘。':plates.size===7?'找齐了！只选一种有 3 盘，选两种也有 3 盘，三种全选只有 1 盘。3 ＋ 3 ＋ 1 ＝ 7。':'已经有 '+plates.size+' 盘。按选几种来分，看看还少哪一盘。')
 }
 host.querySelector('[data-restart]').onclick=()=>{plates.clear();sel=0;paint()}
 paint()
}
function limitBoard(host){
 host.innerHTML='<div class="limitHands"></div><div class="gameTalk" role="status"></div><div class="gameKeys"><button data-take>摸一张</button><button data-pass>停手</button><button data-clear>再来</button></div>'
 const talk=host.querySelector('.gameTalk'),take=host.querySelector('[data-take]'),pass=host.querySelector('[data-pass]')
 let hands,turn
 const sum=a=>a.reduce((s,n)=>s+n,0)
 function paint(msg){
  host.querySelector('.limitHands').innerHTML=hands.map((a,i)=>'<p class="'+(turn===i?'myTurn':'')+'"><b>玩家 '+(i+1)+'</b><span>'+a.map(n=>'<i>'+n+'</i>').join('')+'</span><b>共 '+sum(a)+'</b></p>').join('')
  const a=sum(hands[0]),b=sum(hands[1])
  take.disabled=pass.disabled=turn===2
  if(turn===2){
   const win=a>6?b>6?0:2:b>6?1:a===b?0:a>b?1:2
   talk.textContent=(msg||'')+(win?'玩家 '+win+' 赢了！':a>6?'都超过了，再试试。':'一样大，平局！')+'两人分别是 '+a+' 和 '+b+'。'
  }else{
   const left=6-sum(hands[turn])
   talk.textContent=(msg||'')+'轮到玩家 '+(turn+1)+'。还差 '+left+' 到 6。'+(left<3?'摸到大于 '+left+' 的牌就超过了。':'摸到 3 也不会超过。')
  }
 }
 take.onclick=()=>{
  const v=1+Math.floor(Math.random()*3),a=hands[turn];a.push(v)
  const s=sum(a)
  if(s>=6)turn++
  paint(a.join(' ＋ ')+' ＝ '+s+'。'+(s>6?'超过 6 了！':s===6?'正好！':''))
 }
 pass.onclick=()=>{turn++;paint('停手了。')}
 host.querySelector('[data-clear]').onclick=()=>{hands=[[],[]];turn=0;paint('两个人轮着玩，')};host.querySelector('[data-clear]').click()
}
function shelfBoard(host){
 const items=[['白雪公主','bai'],['宝莲灯','bao'],['嫦娥奔月','chang'],['大闹天宫','da'],['东郭先生','dong']]
 host.innerHTML='<div class="shelfStrip">a b c d e f g h i j k l m n o p q r s t u v w x y z</div><div class="sortBooks"></div><div class="gameTalk" role="status"></div><div class="bookLog"></div><div class="gameKeys"><button data-mix>重新排</button></div>'
 const rack=host.querySelector('.sortBooks'),talk=host.querySelector('.gameTalk'),log=host.querySelector('.bookLog')
 let next
 function why(a,b){
  let i=0
  while(a[i]===b[i])i++
  return (i?'前 '+i+' 个字母相同，比第 '+(i+1)+' 个。':'先看第一个字母。')+a+' 的 '+a[i]+' 排在 '+b+' 的 '+b[i]+' 前面。'
 }
 rack.onclick=e=>{
  const key=e.target.closest('button');if(!key||key.disabled)return
  const i=+key.dataset.shelf
  if(i!==next){talk.textContent=why(items[next][1],items[i][1])+'再挑一次。';return}
  key.disabled=true;const line=document.createElement('p');line.textContent=(i+1)+'　'+items[i].join('　');log.append(line);next++
  talk.textContent=next===items.length?'排好啦！第一个字母相同，就接着往后比，直到找到不同的字母。':'对！'+why(items[i][1],items[next][1])+'下一本呢？'
 }
 host.querySelector('[data-mix]').onclick=()=>{
  const order=[0,1,2,3,4]
  for(let i=4;i>0;i--){let j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
  rack.innerHTML=order.map(i=>'<button data-shelf="'+i+'"><b>'+items[i][1]+'</b>'+items[i][0]+'</button>').join('')
  next=0;log.textContent='';talk.textContent='从左往右读字母表。b 开头的有两本，谁先上书架？'
 };host.querySelector('[data-mix]').click()
}
function ninesBoard(host){
 host.innerHTML='<div class="gameKeys"><button aria-pressed="false" data-place="0">找个位的 9</button><button aria-pressed="false" data-place="1">找十位的 9</button></div><div class="hundred places">'+Array.from({length:100},(_,i)=>'<i>'+String(i+1).split('').map(d=>'<span>'+d+'</span>').join('')+'</i>').join('')+'</div><div class="gameTalk" role="status"></div><div class="gameKeys"><button data-check>看看 99</button><button data-again>清空</button></div>'
 const btns=[...host.querySelectorAll('[data-place]')],talk=host.querySelector('.gameTalk'),cells=[...host.querySelectorAll('.places i')]
 let ones=false,tens=false
 function paint(check){
  btns[0].setAttribute('aria-pressed',String(ones));btns[1].setAttribute('aria-pressed',String(tens))
  cells.forEach((el,i)=>{
   const a=ones&&(i+1)%10===9,b=tens&&i>=89&&i<99
   el.lastChild.className=a?'unitDigit':''
   if(el.children.length===2)el.firstChild.className=b?'tenDigit':''
   el.className=(a||b?'seenDigit':'')+(i===98&&check?' digitZoom':'')
  })
  talk.textContent=ones&&tens?(check?'99 写了两个 9，一个在十位，一个在个位。所以有 19 个数含有 9，却写了 20 次 9。':'个位找到了 10 次，十位也找到了 10 次。数一数，为什么只有 19 个格子亮着？'):ones?'个位有 9 的是一列，正好 10 个。再找十位呢？':tens?'90 到 99，十位都是 9，一共 10 个。再找个位呢？':'先把个位是 9 的数点亮。'
 }
 btns[0].onclick=()=>{ones=!ones;paint()};btns[1].onclick=()=>{tens=!tens;paint()}
 host.querySelector('[data-check]').onclick=()=>{ones=tens=true;paint(true)}
 host.querySelector('[data-again]').onclick=()=>{ones=tens=false;paint()}
 paint()
}
function tensBoard(host){
 const data=[[12,3],[23,2],[21,4],[32,3]]
 let i=0,divide=false,step=0
 host.innerHTML='<div class="gameKeys"><button data-times>乘法</button><button data-split>除法</button><button data-another>换一组</button></div><div class="bitSum"></div><div class="rods"></div><div role="status" class="gameTalk"></div><div class="gameKeys"><button data-forward></button></div>'
 const $=s=>host.querySelector(s)
 function paint(){
  const [n,k]=data[i],t=Math.floor(n/10),u=n%10,v=k*n,op=divide?' ÷ ':' × ',a=divide?v:n
  const rows=divide&&step===0?1:k,m=rows===1?k:1
  $('[data-times]').setAttribute('aria-pressed',String(!divide));$('[data-split]').setAttribute('aria-pressed',String(divide))
  $('.bitSum').textContent=a+op+k+' ＝ '+(step===3?(divide?n:v):'？')
  $('.rods').innerHTML=Array.from({length:rows},(_,j)=>'<p><span class="'+(step===2?'faint':'')+'">'+'<b></b>'.repeat(t*m)+'</span><span class="'+(step===1?'faint':'')+'">'+'<i></i>'.repeat(!divide||step!==1?u*m:j===0?u*k:0)+'</span></p>').join('')
  const first=t*10*(divide?k:1),last=u*(divide?k:1)
  $('.gameTalk').textContent=[divide?'把这些小棒平均分给 '+k+' 个人。先把整捆的分一分。':'这里有 '+k+' 组，每组 '+n+' 根。每组有几个十、几个一？',first+op+k+' ＝ '+(divide?t*10:t*10*k)+'。'+(divide?'每人分到 '+t+' 捆，单根的还没分。':'整捆的一共有 '+(t*k)+' 捆。'),last+op+k+' ＝ '+(divide?u:u*k)+'。'+(divide?'单根的每人分到 '+u+' 根。':'单根的一共有 '+(u*k)+' 根。'),(divide?'每人分到 ':'合起来有 ')+(divide?t*10:t*10*k)+' ＋ '+(divide?u:u*k)+' ＝ '+(divide?n:v)+' 根。切换乘除，看看哪两个数换了位置。'][step]
  $('[data-forward]').textContent=['先算整捆的','再算单根的','合起来','再来一次'][step]
 }
 $('[data-times]').onclick=()=>{divide=false;step=0;paint()};$('[data-split]').onclick=()=>{divide=true;step=0;paint()}
 $('[data-another]').onclick=()=>{i=(i+1)%data.length;step=0;paint()};$('[data-forward]').onclick=()=>{step=(step+1)%4;paint()}
 paint()
}
function swingBoard(host){
 host.innerHTML='<svg viewBox="0 0 340 226" style="display:block;width:100%;background:#e4f4ff;border-radius:16px" aria-label="两架秋千同时摆动，一来一回计一次"><path d="M0 165 Q120 145 195 163T340 156V226H0Z" fill="#c7efb4"/><path d="M13 167V18H327V167" stroke="#6a483d" stroke-width="8" stroke-linejoin="round" fill="none"/>'+[80,260].map((x,i)=>'<g transform="translate('+x+' 20)"><g class="swingArm"><path stroke="#664332" stroke-width="4"/><g class="seat"><rect x="-19" width="38" rx="5" height="10" fill="'+(i?'#f36533':'#424ac4')+'"/><circle cy="-12" r="13" fill="#ffd760" stroke="#52312a" stroke-width="2"/><path d="M-5 -14v1M5 -14v1M-4 -9q4 5 8 0" stroke="#382c36" stroke-width="2.5" fill="none" stroke-linecap="round"/></g></g><circle r="6" fill="#ffcf60" stroke="#693e25" stroke-width="2"/><text text-anchor="middle" y="180" font-size="17" font-weight="700" fill="#232456"></text></g>').join('')+'</svg><div class="gameKeys"><button data-start>一起松手</button><button data-len>改成一样长</button><button data-reset>重来</button></div><div role="status" class="gameTalk"></div>'
 const $=s=>host.querySelector(s),arms=[...host.querySelectorAll('.swingArm')],start=$('[data-start]'),label=$('[data-len]'),talk=$('.gameTalk')
 let elapsed=0,running=false,same=false,prev=0,af=0
 // Small-angle pendulum, lengths in metres. One count per complete period.
 function paint(){
  arms.forEach((arm,i)=>{
   const len=!i&&!same ? 0.56 : 1.26,h=100*len,cycles=elapsed/(2*Math.PI*Math.sqrt(len/9.81))
   arm.firstChild.setAttribute('d','M0 0V'+h)
   arm.querySelector('.seat').setAttribute('transform','translate(0 '+h+')')
   arm.setAttribute('transform','rotate('+(15*Math.cos(2*Math.PI*cycles))+')')
   arm.parentNode.querySelector('text').textContent=Math.round(100*len)+' 厘米 · '+Math.floor(cycles)+' 次'
  })
  start.textContent=elapsed>=10?'再比一次':running?'暂停 '+elapsed.toFixed(1)+' 秒':elapsed?'接着摆':'一起松手'
  label.textContent=same?'换回一长一短':'改成一样长'
  if(elapsed>0&&elapsed<10)return
  talk.textContent=elapsed>=10?(same?'绳子一样长，摆动次数也一样。再换成一长一短呢？':'短绳来回 6 次，长绳来回 4 次。同样长的时间里，绳子越短，来回越快。'):(same?'这回绳子一样长，看看它俩会不会一直并排摆。':'从左边出发，摆到右边，再回到左边才算一次。只改变绳长，其他条件都一样。')
 }
 function tick(t){
  if(!host.isConnected||!running)return
  if(prev)elapsed=Math.min(10,elapsed+Math.min(60,t-prev)/1000)
  prev=t;paint()
  if(elapsed<10)af=requestAnimationFrame(tick);else running=false
 }
 function clear(){cancelAnimationFrame(af);running=false;elapsed=prev=0;paint()}
 start.onclick=()=>{if(elapsed>=10)clear();running=!running;prev=0;cancelAnimationFrame(af);if(running)af=requestAnimationFrame(tick);paint()}
 label.onclick=()=>{same=!same;clear()}
 $('[data-reset]').onclick=clear
 paint()
}
