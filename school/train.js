// All characters and seats are drawn in one coordinate system, so a rider can
// move from its own spot on the platform to one particular window.
const trainStops=[
 [10,4,false,'月亮湾'],[14,4,false,'云朵山'],[14,4,true,'月亮湾'],[7,3,false,'星星岛'],
 [8,3,true,'云朵山'],[12,4,false,'星星岛'],[6,4,false,'月亮湾'],[10,4,true,'星星岛'],
 [12,3,false,'云朵山'],[11,3,true,'月亮湾'],[9,4,false,'星星岛'],[8,4,true,'云朵山']
]
const fuzzColors=[['#ffca39','#f58c25'],['#fa789f','#df416e'],['#59eecc','#17bca3'],['#c8a0ff','#8d66e5'],['#ff8954','#ec503a'],['#8ce4ff','#3d99e8'],['#c3ef46','#79c044']]
function fuzz(i,shout=false){
 const [a,b]=fuzzColors[i%7],shape=i%6
 const eyes=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#fff"/><circle cx="'+(x+2)+'" cy="'+(y+1)+'" r="'+r*.56+'" fill="#252340"/><circle cx="'+(x+3)+'" cy="'+(y-r*.21)+'" r="'+r*.19+'" fill="white"/>'
 const top=[
  '<path d="M-20 -11Q-30 -40 -9 -22M11 -19Q24 -38 21 -9" fill="#ffdf87"/>',
  '<path d="M-13 -14C-37 -49 -5 -40 -5 -20M7 -19C6 -47 35 -42 16 -9"/>',
  '<path d="M0 -15Q-5 -28 7 -32" fill="none"/><circle cx="8" cy="-33" r="5" fill="#ffab48"/>',
  '<path d="M-19 -11L-21 -28L-9 -19L0 -34L7 -22L22 -28L20 -12" fill="'+b+'"/>',
  '<path d="M-17 -13Q-31 -15 -32 -28Q-15 -29 -10 -16M9 -18Q14 -30 31 -28Q32 -13 13 -12" fill="#ffda72"/>',
  '<path d="M-20 -11Q-25 -29 -9 -20Q-4 -36 4 -23Q15 -33 18 -11"/>'
 ][shape]
 const body=['M-25 6Q-25 -22 0 -22T25 6Q24 24 0 22Q-25 24 -25 6Z',
 'M-23 11Q-24 -24 1 -21Q25 -21 24 10Q24 22 0 22Q-23 22 -23 11Z',
 'M-25 6Q-26 -23 0 -22Q27 -21 25 6L26 22L12 18L4 24L-6 18L-21 23Z',
 'M-25 10L-24 -9Q-23 -21 1 -19Q24 -20 24 -7L25 10Q26 23 0 22Q-26 23 -25 10Z',
 'M-27 7Q-23 -19 0 -19Q24 -20 27 8Q26 22 0 22Q-28 22 -27 7Z',
 'M-23 6Q-31 -12 -16 -15Q-7 -25 8 -18Q28 -21 24 -3Q31 5 24 13Q22 24 0 22Q-22 27 -23 6Z'][shape]
 return '<g fill="'+a+'" stroke="#242441" stroke-width="2.1" stroke-linejoin="round">'+top+
 '<ellipse cx="-12" cy="22" rx="7" ry="4" fill="'+b+'"/><ellipse cx="12" cy="22" rx="7" ry="4" fill="'+b+'"/>'+
 '<path d="'+body+'"/><path d="M-19 13Q0 23 19 13Q11 21 -1 20Q-16 20 -19 13Z" fill="'+b+'" stroke="none"/>'+
 '<g stroke="none">'+(shape===2?eyes(0,-3,13):eyes(-9,-3,8)+eyes(9,-3,8))+
 '<ellipse cx="-17" cy="6" rx="4" ry="2.5" fill="#ef5856"/><ellipse cx="17" cy="6" rx="4" ry="2.5" fill="#ef5856"/></g>'+
 (shout?'<ellipse cy="11" ry="5.8" rx="5" fill="#5d214b"/><path d="M-29 2l-6 -9M28 3l6 -11" fill="none" stroke-width="4" stroke-linecap="round"/>':
 i%3===0?'<path d="M-8 6Q0 9 8 6Q6 17 0 16Q-6 16 -8 6" fill="#442344"/><path d="M-5 7l2 5 3 -4Z" fill="#fff" stroke="none"/>':
 '<path d="M-5 8Q0 15 6 8" fill="none" stroke-linecap="round"/>')+'</g>'
}
function trainLandscape(index){
 const zone=['月亮湾','云朵山','星星岛'].indexOf(trainStops[index][3])
 const [sky,fog,ridge,land]=[['#23265d','#4b50a4','#6352ad','#312960'],['#3459a4','#ec7cac','#974da8','#52377c'],['#12396b','#1aa1b2','#21859e','#174763']][zone]
 const sparkle=(x,y,r)=>'<path transform="translate('+x+' '+y+') scale('+r+')" d="M0 -8Q1 -1 7 0Q1 1 0 8Q-1 1 -7 0Q-1 -1 0 -8" fill="#ffe699"/>'
 return '<defs><linearGradient id="dusk" x2="0" y2="1"><stop stop-color="'+sky+'"/><stop offset="1" stop-color="'+fog+'"/></linearGradient></defs>'+
 '<path fill="url(#dusk)" d="M0 0H720V370H0Z"/>'+
 Array.from({length:42},(_,i)=>'<circle cx="'+((i*83+15)%719)+'" cy="'+((i*43+12)%179)+'" r="'+(i%4?1.4:2.6)+'" fill="#fff8cf" opacity=".68"/>').join('')+
 sparkle(43,79,1.3)+sparkle(620,128,1.3)+sparkle(487,26,1)+sparkle(115,133,.8)+sparkle(699,31,1.2)+
 '<g transform="translate(633 68) rotate(-22)"><circle r="51" fill="#fff3a7" opacity=".1"/><circle r="37" fill="#ffcd6e"/><path d="M-34 -12C-95 -27 -49 24 22 14Q98 1 36 -10" stroke="#ffe89c" stroke-width="7" fill="none"/><circle cx="-9" cy="-13" r="8" fill="#ffac58"/><circle cx="14" cy="-6" r="5" fill="#ffac58"/></g>'+
 '<path d="M0 88Q40 47 122 135T297 145Q410 75 519 149T720 94V278H0Z" fill="'+ridge+'"/>'+
 '<path d="M0 167Q98 102 210 156Q314 216 432 167Q619 109 720 155V364H0Z" fill="'+land+'"/>'+
 Array.from({length:16},(_,i)=>{let x=i*51-14,y=153+i%3*8;return '<path d="M'+x+' '+y+'l19 -19 19 19v36h-38Z" fill="'+land+'"/><path fill="#ffd68a" opacity=".83" d="M'+(x+8)+' '+y+'h6v8h-6zm13 0h6v8h-6Z"/>'}).join('')+
 '<path d="M0 184H720V210H0Z" fill="#a77cce"/><path d="M0 184H720" stroke="#f6bc8b" stroke-width="7"/><path d="M0 198H720" stroke="#5a4080" stroke-dasharray="6 39" stroke-width="11"/>'+
 '<path d="M0 207H720V370H0Z" fill="'+sky+'"/>'+
 '<path d="M0 345H720" stroke="#151839" stroke-width="37"/><path d="M0 355H720" stroke="#735579" stroke-width="12" stroke-dasharray="34 16"/><path d="M0 344H720" stroke="#ffce92" stroke-width="6"/>'
}
function trainWheels(xs,r){
 return xs.map(x=>'<g transform="translate('+x+' '+(342-r)+')"><circle r="'+r+'" fill="#222146" stroke="#181938" stroke-width="4"/><circle r="'+r*.72+'" fill="#6572b2" stroke="#9abaff" stroke-width="2.4"/><circle r="'+r*.36+'" fill="#242849"/></g>').join('')
}
function coach(x,i,cap){
 const color=['#ed6d89','#13c5b7','#a08afb','#fd9b3c'][i]
 let html='<g transform="translate('+x+' 0)"><rect x="-15" y="288" width="159" height="14" rx="6" fill="#8186b8"/><rect x="0" y="220" width="126" height="102" rx="13" fill="'+color+'" stroke="#1e1b43" stroke-width="4"/><rect x="-3" y="213" width="132" height="12" rx="6" fill="#fff1bb"/><path d="M5 310H122" stroke="#ffefa7" stroke-width="6"/>'
 for(let j=0;j<cap;j++){
  const [cx,cy]=carSeat(0,j,cap)
  html+='<rect x="'+(cx-25)+'" y="'+(cy-18)+'" width="50" height="36" rx="12" fill="#242340" stroke="#24204a" stroke-width="1.7"/>'
 }
 return html+trainWheels([26,99],15)+'</g>'
}
function carSeat(x,j,cap){return [x+(cap===3&&j===2?63:34+j%2*58),j<2?245:285]}
function locomotive(){
 return '<g stroke="#221e44" stroke-width="4" stroke-linejoin="round"><path d="M544 305h-26v-14h22" fill="#8684bc"/>'+
 '<path d="M550 289V205H637V286Z" fill="#ee6337"/><rect x="561" y="213" width="63" height="58" rx="10" fill="#332750"/>'+
 '<path fill="#ffbd36" d="M538 210Q538 188 593 187T646 210Z"/><path d="M542 209H644" stroke="#ffe987" stroke-width="4"/>'+
 '<g transform="translate(591 240) scale(1.18)">'+fuzz(2)+'</g>'+
 '<path d="M652 256L646 220H677L670 256Z" fill="#fe784b"/><rect x="638" y="209" width="47" height="14" rx="4" fill="#ffc635"/>'+
 '<rect x="541" y="251" width="150" height="67" rx="18" fill="#ffc833"/><path d="M549 255h118" stroke="#ffe994" stroke-width="7"/>'+
 '<path d="M687 296L710 326H658Z" fill="#f75d49"/><rect x="536" y="297" rx="6" width="151" height="18" fill="#fa6545"/>'+
 '<path d="M556 266v19m13 -19v19m13 -19v19" stroke="#ec7c2c" stroke-width="7"/><circle cx="646" cy="276" r="7" fill="#2a2031"/><circle cx="676" cy="276" r="7" fill="#2a2031"/><path d="M653 285q7 9 15 0" stroke-linecap="round" fill="none"/>'+
 '</g>'+trainWheels([567,620],23)+trainWheels([674],16)+
 '<path d="M567 321L620 321" stroke="#dddff8" stroke-width="8" stroke-linecap="round"/>'+
 '<g class="puff" fill="#ffdccc"><circle cx="661" cy="192" r="7"/><circle cx="673" cy="178" r="11"/><circle cx="674" cy="156" r="18"/><circle cx="655" cy="151" r="10"/></g>'
}
let frontChoice='train',trainStory=null
const stamps=[]
function trainRecord(i){
 if(!Number.isInteger(i)||!trainStops[i])return null
 const [n,c,full]=trainStops[i]
 return {kind:'train',id:'train',trial:i,key:'train-'+n+'-'+c+'-'+Number(full),q:n+' 只怪兽，每节车厢坐 '+c+' 只。'+(full?'最多能坐满几节？':'全部上车，最少接几节？')}
}
function trainRound(i,source=null){
 const [n,c,full,stop]=trainStops[i]
 return {i,n,c,full,stop,count:0,miss:false,won:false,msg:'',source}
}
let train=trainRound(0)
function trainVariant(i){
 const [n,c,full]=trainStops[i]
 const score=(n,c)=>full?Math.floor(n/c):Math.ceil(n/c)
 for(let j=1;j<trainStops.length;j++){
  const k=(i+j)%trainStops.length,[m,d,rule]=trainStops[k]
  if(rule===full&&m!==n&&score(m,d)!==score(n,c))return k
 }
}
function trainLink(){
 return btn('train','<svg aria-hidden="true" viewBox="-37 -39 75 72">'+fuzz(0)+'</svg><span>怪兽小火车<small>接上车厢，带怪兽去旅行！</small></span>'+ic('go'),'railLink')
}
function frontActivity(){
 const game=frontChoice==='train'
 return '<div class="frontDeck"><div class="deckSwitch">'+
 btn('switchPlay:train','怪兽小火车','', 'aria-pressed="'+game+'"')+
 btn('switchPlay:farm','鸡兔同笼','', 'aria-pressed="'+!game+'"')+'</div>'+
 (game?trainStage():'')+'<div '+(game?'hidden':'')+'>'+frontFarm()+'</div></div>'
}
function openTrain(record=null,variant=false){
 setLevel(2)
 if(record)train=trainRound(variant?trainVariant(record.trial):record.trial,record.key)
 else if(train.source)train=trainRound(0)
 frontChoice='train'
 document.title='怪兽小火车 · 会动的算式'
 paper.className='library yard trainPage'
 paper.innerHTML='<div class="topline">'+btn(record?'home':'retryhome',ic('back')+(record?'回到再练':'回首页'),'text')+'<span>怪兽小火车</span></div>'+trainStage()
 paintTrain()
 window.scrollTo(0,0)
}
function trainStage(){
 return '<section id="trainStation" aria-label="怪兽小火车">'+
  '<div class="railTop"><div id="trainTickets"></div>'+btn('trainReset',ic('reset'),'railReset','aria-label="重新接车厢"')+'</div>'+
  '<div class="railPrompt"><h2 id="railChallenge"></h2><p id="railSeats"></p></div>'+
  '<div class="railArt"><svg viewBox="0 0 720 371" role="img" id="railArt" xmlns="http://www.w3.org/2000/svg"></svg></div>'+
  '<div class="railRead" id="railRead" aria-live="polite" aria-atomic="true"></div>'+
  '<div class="railKeys" id="railKeys">'+btn('trainTake','−','railTake','aria-label="摘下最后一节车厢"')+btn('trainAdd','＋ 接车厢','railAdd')+
  btn('trainGo','发车！','railGo')+btn('trainNext','再开一趟 '+ic('go'),'railAdd railNext','hidden')+btn('trainStory','换成糖果呢？','railGo railStory','hidden')+'</div></section>'
}
function trainTicket(){
 const icons=stamps.map(i=>'<svg viewBox="-38 -39 76 71" aria-hidden="true">'+fuzz(i)+'</svg>').join('')
 return (train.won?'':'<span class="railFlag">下一站　'+train.stop+'</span>')+
  (icons?'<span aria-label="送到的怪兽朋友" class="railPals">'+icons+'</span>':'')
}
function trainWait(n,j){
 const cols=Math.ceil(n/2),row=Math.floor(j/cols),rowCount=row?n-cols:cols
 const x=305+(j%cols-(rowCount-1)/2)*Math.min(83,494/cols)
 return [x,row?150:76]
}
function trainPoint(k,b){
 const {n,c}=train
 if(k>=c*b)return [...trainWait(n,k),1.06]
 const x=402-133*Math.floor(k/c)
 return [...carSeat(x,k%c,c),.57]
}
function rider(i,point,yell=false){
 const [x,y,s]=point
 return '<g id="rider'+i+'" transform="translate('+x+' '+y+') scale('+s+')"><g class="'+(yell?'railYell':'')+'">'+fuzz((i+train.i)%14,yell)+'</g></g>'
}
function trainPlatform(n,inCar,won){
 const columns=Math.ceil(n/2)
 if(inCar>=columns||won)return ''
 const width=columns*Math.min(83,494/columns)+10
 return '<g transform="translate('+(305-width/2)+' 102)"><rect width="'+width+'" height="10" rx="5" fill="#876bce"/><path d="M5 1H'+(width-5)+'" stroke="#e5b6ff" stroke-width="4" stroke-linecap="round"/></g>'
}
// The window outline is also a large target. The same action has a keyboard button.
function trainSocket(count){
 const x=402-count*133
 return '<g class="railSocket" transform="translate('+x+' 216)" aria-hidden="true"><rect width="125" height="112" rx="19" fill="#fff" fill-opacity=".065" stroke="#ffea95" stroke-width="4" stroke-dasharray="11 7"/><path d="M63 34v44M41 56h44" stroke-width="10" stroke="#ffdc67" stroke-linecap="round"/></g>'
}
function trainArrival(i){
 const flags=Array.from({length:29},(_,j)=>'<rect x="'+((47+j*83)%696)+'" y="'+((j*37)%116+50)+'" width="7" height="17" rx="3" transform="rotate('+(j*123%90-45)+' '+((47+j*83)%696)+' '+((j*37)%116+50)+')" fill="'+fuzzColors[j%7][0]+'"/>').join('')
 return '<g class="railArrival">'+flags+'<g transform="translate(192 259) scale(1.8) rotate(-15)">'+fuzz((i+1)%14)+'</g><g transform="translate(522 255) scale(1.8) rotate(14)">'+fuzz((i+2)%14)+'</g><g transform="translate(361 228) scale(3.5)">'+fuzz(i)+'</g></g>'
}
function paintTrain(before){
 const station=$('trainStation')
 if(!station)return
 const {n,c,i,count,full,won,stop,msg}=train
 const left=Math.max(0,n-count*c),inCar=n-left,rem=n%c
 const scene=$('railArt')
 station.dataset.win=String(won)
 station.dataset.sky=String(['月亮湾','云朵山','星星岛'].indexOf(stop))
 $('trainTickets').innerHTML=trainTicket()
 $('railChallenge').textContent=won?'到啦！'+stop:n+' 只怪兽，'+(full?'只发满座的车厢！':'都要上车！')
 $('railSeats').textContent=won?(Math.floor(n/c)+' 节坐满了'+(rem?(full?'，还有 '+rem+' 只等下一班。':'，还有 '+rem+' 只坐最后一节。'):'，一只也没落下。')):'每节坐 '+c+' 只，'+(full?'最多坐满几节？':'最少接几节车厢？')
 let waiting='',aboard='',cars=''
 for(let j=0;j<count;j++)cars+=coach(402-j*133,j,c)
 for(let j=0;j<n;j++){
   const spot=trainPoint(j,count)
   if(j<inCar)aboard+=rider(j,spot)
   else waiting+=rider(j,spot,!!msg&&j===inCar)
 }
 scene.innerHTML=trainLandscape(i)+trainPlatform(n,inCar,won)+
  (!won&&count<4&&left?trainSocket(count):'')+'<g class="railRide">'+cars+locomotive()+aboard+'</g>'+waiting+(won?trainArrival(i):'')
 scene.onclick=e=>{
  if(won)return
  if(e.target.closest('.railSocket')||e.target.closest('[id^="rider"]')&&!e.target.closest('.railRide'))trainAction('trainAdd')
 }
 scene.setAttribute('aria-label',count+' 节车厢，'+inCar+' 只在车上，'+left+' 只在站台')
 if(before!=null&&!matchMedia('(prefers-reduced-motion: reduce)').matches)for(let j=0;j<n;j++){
  const [a,b,s]=trainPoint(j,before),[x,y,t]=trainPoint(j,count)
  if(a===x&&b===y)continue
  const at=(l,h,z)=>'translate('+l+'px,'+h+'px) scale('+z+')'
  $('rider'+j).animate?.([{transform:at(a,b,s)},{transform:at((a+x)/2,Math.min(b,y)-34,.96),offset:.38},{transform:at(x,y,t)}],{duration:485,delay:(j%c)*76,fill:'backwards',easing:'ease-in-out'})
 }
 const comment=msg||(count?'车厢 '+count+' 节　·　上车 '+inCar+' 只　·　等车 '+left+' 只':'点「＋ 接车厢」，让怪兽跳上车。')
 $('railRead').textContent=won?(full?n+' ÷ '+c+' ＝ '+count+(rem?' 余 '+rem:''):rem?Math.floor(n/c)+' 节 ＋ 1 节 ＝ '+count+' 节':n+' ÷ '+c+' ＝ '+count+'（节）'):comment
 const controls=$('railKeys').querySelectorAll('button')
 controls.forEach((b,j)=>{b.hidden=j===4?!(won&&n===14&&c===4):j===3?!won:won})
 controls[0].disabled=!count
 controls[1].disabled=count===4
 controls[2].disabled=!count
 $('trainStation').querySelector('.railReset').hidden=won
}
function trainAction(action){
 if(!$('trainStation'))return
 const {n,c,i,count,full,won,source}=train
 if(action==='trainStory'&&won&&n===14&&c===4){
  trainStory={full}
  enterPlay('books-15');return
 }
 if(action==='trainNext'&&won){
  train=trainRound((i+1)%trainStops.length);paintTrain()
  $('railKeys').querySelector('.railAdd').focus({preventScroll:true});return
 }
 if(won)return
 train.msg=''
 if(action==='trainGo'&&count){
   const target=full?Math.floor(n/c):Math.ceil(n/c)
   const key=trainRecord(i).key
   if(count!==target){
    train.miss=true
    train.msg=count<target?(full?'还能再坐满一节，等等我们！':'等等我！还有 '+(n-c*count)+' 只没上车！'):
     count>Math.ceil(n/c)?'最后一节是空的，摘掉试试！':'最后一节没坐满，先让它留下吧！'
    saveRetry(trainRecord(i),full?'数满座':'接车厢')
   }else{
    train.won=true
    passRetry(key,!train.miss)
    if(source&&key!==source)passRetry(source,!train.miss)
    if(!stamps.includes(i)){stamps.push(i);if(stamps.length>6)stamps.shift()}
   }
   paintTrain()
   if(train.won)$('railKeys').querySelector('.railNext').focus({preventScroll:true})
   if($('query')){
    const link=$('results').querySelector('.retryShortcut')
    if(link)link.outerHTML=retryShortcut()
    else if(retries.size)$('directoryArea')?.insertAdjacentHTML('beforebegin',retryShortcut())
   }
   return
 }
 if(action==='trainReset')train.count=0
 if(action==='trainAdd'&&count<4)train.count++
 if(action==='trainTake'&&count>0)train.count--
 paintTrain(count)
}
