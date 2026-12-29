// Compact reading guide compiled from original page annotations, not from scans.
const bookRows=/*PAGES*/[]
const byVolume=new Map(),bySkill=new Map()
let bookReturn='',bookMark=''
for(const row of bookRows){
 const [k,a,b,unit,goal,ids]=row
 if(!byVolume.has(k))byVolume.set(k,new Map())
 const vol=byVolume.get(k)
 for(let n=a;n<=b;n++){
  if(!vol.has(n))vol.set(n,[])
  vol.get(n).push(row)
 }
 for(const id of ids){
  if(!bySkill.has(id))bySkill.set(id,new Map())
  const refs=bySkill.get(id)
  if(!refs.has(k))refs.set(k,[])
  refs.get(k).push(row)
 }
}
const revisedVolume=k=>/[cd]$/.test(k)
const volumeName=k=>gradeName(+k[0])+('ac'.includes(k[1])?'上册':'下册')
const counterpart=k=>k[0]+({a:'c',b:'d',c:'a',d:'b'})[k[1]]
const editionInfo=k=>revisedVolume(k)?'新教材 · 2022 课标':'2022 修订 · 2011 课标'
const primaryVolumes=()=>[...byVolume.keys()].filter(k=>revisedVolume(k)||!byVolume.has(counterpart(k))).sort((a,b)=>a[0].localeCompare(b[0])||Number('bd'.includes(a[1]))-Number('bd'.includes(b[1])))
const firstLeaf=k=>Math.min(...byVolume.get(k).keys())
const pageText=n=>n>=1000?'附页 '+(n-1000):'第 '+n+' 页'
function bookChoice(){
 const k=primaryVolumes().find(k=>!grade||k[0]==grade)
 return bookMark&&(!grade||bookMark[0]===String(grade))?bookMark:k+'-'+firstLeaf(k)
}
function bookShortcut(){
 return bookRows.length?btn('shelf',ic('book')+'<span>按课本找</span>','byPages','aria-label="按课本找，选择版本和册次"'):''
}
function bookLinks(id){
 const refs=bySkill.get(id)
 if(!refs?.size)return relatedTexts(id)
 return '<details class="refs"><summary>查看人教版对应页码</summary><div>'+Array.from(refs,([k,rr])=>rr.filter((r,i)=>i===rr.findIndex(q=>r[1]===q[1])).map(([,a,b,unit])=>btn('shelf:'+k+'-'+a,volumeName(k)+(revisedVolume(k)?' 新版':byVolume.has(counterpart(k))?' 旧版':'')+' · '+(a===b?pageText(a):a+'–'+b+' 页')+'　'+esc(unit)+ic('go'),'seeBook')).join('')).join('')+'</div></details>'+relatedTexts(id)
}
function goBook(v,replace=false){
 const h='#book-'+v
 if(replace||location.hash.startsWith('#book-')){
  if(h!==location.hash)history.replaceState(null,'',h)
  route()
 }else location.hash=h
}
// One page of work lives only until the child turns to another page.
// Visiting an animation and coming back should keep their own explanation.
let scratch={key:'',notes:{}}
function followUp(row,index){
 const probe=row[7]
 if(!probe)return ''
 const [q,why]=probe,offline=row[6]==='线下'
 return '<div class="tryTask" data-try="'+index+'"><strong>'+(offline?'试着做一做':'再想一步')+'</strong><p class="prompt">'+esc(q)+'</p>'+
  '<label class="attempt"><textarea rows="2" maxlength="600" aria-label="我的想法，可以不写" placeholder="说一说，或在这里写下想法">'+esc(scratch.notes[index]||'')+'</textarea></label>'+
  '<details class="tryCheck"><summary>对照一下思路</summary><p>'+esc(why)+'</p></details></div>'
}
function openBook(hash){
 const [,key,p]=hash.split('-'),ks=primaryVolumes().map(s=>s===counterpart(key)&&byVolume.has(key)?key:s)
 const k=ks.includes(key)?key:ks[0],vol=byVolume.get(k),pages=[...vol.keys()].sort((a,b)=>a-b)
 setLevel(+k[0])
 const page=vol.has(+p)?+p:pages[0],refs=vol.get(page),index=pages.indexOf(page)
 const units=new Map()
 for(const n of pages){const name=vol.get(n)[0][3];if(!units.has(name))units.set(name,n)}
 const options=(entries,current)=>Array.from(entries,([v,t])=>'<option value="'+esc(v)+'"'+(v===current?' selected':'')+'>'+esc(t)+'</option>').join('')
 const opts=options(ks.map(s=>[s,volumeName(s)]),k)
 const choices=options(Array.from(units,([name,v])=>[v,name+(v>=1000?'':' · '+v+' 页起')]),units.get(refs[0][3]))
 const side=(d,label)=>btn('shelf:'+k+'-'+pages[index+d],ic(d<0?'prev':'next')+label,'bookSide',pages[index+d]?'':'disabled')
 const actions=ids=>ids.filter(i=>byId.has(i)).map(id=>{
   const q=byId.get(id)
   return btn('open:'+id,'<span class="symbol t'+doms.indexOf(q.domain)+'" aria-hidden="true">'+letter(q.domain)+'</span><span>'+esc(q.title)+'</span>'+ic('next'),'entry pageEntry')
 }).join('')
 bookMark=k+'-'+page
 rememberSeries('pep-'+bookMark)
 if(scratch.key!==bookMark)scratch={key:bookMark,notes:{}}
 bookReturn='';fromHome=false
 paper.className='library volumes'
 document.title=volumeName(k)+' · '+pageText(page)+' · 会动的算式'
 paper.innerHTML='<div class="topline">'+btn('unbook',ic('back')+'返回找课','text')+'<span>'+editionInfo(k)+'</span></div>'+
 '<div class="cap"><h1>按课本找</h1><span class="bookKicker">'+(byVolume.has(counterpart(k))?btn('shelf:'+counterpart(k)+'-'+firstLeaf(counterpart(k)),ic('swap')+(revisedVolume(k)?'换到旧版':'换到新版'),'text'):'按书内页码')+'</span></div>'+
 seriesMenu('pep')+'<div class="pepNote"><div>这册从「'+esc(vol.get(pages[0])[0][3])+'」开始</div>'+btn('topic','版本不确定？搜知识点'+ic('go'),'otherBook')+'</div>'+
 '<div class="bookPick"><select id="volume" aria-label="选择分册">'+opts+'</select><select id="unitPick" aria-label="选择单元">'+choices+'</select></div>'+
 '<div class="bookTurn">'+side(-1,'前页')+'<form id="jumpPage"><label>第 <input id="leaf" inputmode="numeric" pattern="[0-9]*" maxlength="3" aria-label="课本页码" value="'+(page>=1000?'':page)+'" placeholder="页码"> 页</label><button type="submit">去看</button></form>'+side(1,'后页')+'</div><p id="pageNote" role="status"></p>'+
 readerActivity(k,page,refs)+refs.map(([,a,b,unit,goal,ids,mode],i)=>'<section class="lessonGroup"><small>'+esc(unit)+'　·　'+(a===b?pageText(a):a+'–'+b+' 页')+'　·　'+(mode==='线下'?'实践活动':labKeys(refs[i]).length?'动手动画':mode==='待补'?'读一读':'动手探究')+'</small><h2>'+esc(goal)+'</h2>'+inlineLabs(refs[i])+'<div class="rows">'+actions(ids)+'</div>'+followUp(refs[i],i)+'</section>').join('')+
 toolBox(k,page,refs)+'<footer>人教版 · '+editionInfo(k)+'。以本册目录和印刷页码为准。<br>草稿只留在本页，翻页或刷新会清空。</footer>'
 paper.querySelectorAll('.pageLab').forEach(runInlineLab)
 if(page>=1000)$('pageNote').textContent=pageText(page)+' · 在页码框输入数字可以回正文。'
 for(const e of paper.querySelectorAll('.tryTask textarea')){
  const i=e.closest('.tryTask').dataset.try
  e.oninput=()=>{scratch.notes[i]=e.value}
 }
 bindSeries(k)
 $('volume').onchange=e=>goBook(e.target.value+'-'+firstLeaf(e.target.value))
 $('unitPick').onchange=e=>goBook(k+'-'+e.target.value)
 $('leaf').onfocus=e=>e.target.select()
 $('jumpPage').onsubmit=e=>{
  e.preventDefault()
  const n=Number($('leaf').value.trim())
  if(!vol.has(n)){
   $('pageNote').textContent=n>=pages[0]&&n<=pages.filter(s=>s<1000).at(-1)?'这页是空白页。请试试前一页或后一页。':'这一册可以查第 '+pages[0]+' 到 '+pages.filter(s=>s<1000).at(-1)+' 页。'
   $('leaf').focus()
   return
  }
  $('leaf').blur();goBook(k+'-'+n)
 }
 window.scrollTo(0,0)
}


// These optional notebooks support activities that need a personal drawing or
// local measurements. Their state is page-local; no storage or data transfer.
let pad=null
function toolBox(k,n,refs){
 const context=refs.map(r=>r[3]+' '+r[4]).join(' ')
 const small=k[0]==='1',timing=k==='3a'&&n<=8||k==='2d'&&n<=9,twentyfour=k==='4b'&&n===12
 const cut=k==='6b'&&[18,19,20,29].includes(n)
 const puzzle=/七巧板|剪拼|拼图|拼.{0,3}三角形|拼.{0,3}平行四边形/.test(context)||k==='3b'&&n===109
 const blocks=/积木|三视图|小正方体|小方块|搭积木|摆法.*视图/.test(context)||k==='4b'&&n>=13&&n<=16
 const chart=/九九表|表内乘法|口诀|加减表|退位减法|加法表|整理加减|口算|乘法表/.test(context)||k==='1a'&&(n===106||n===69||n===70)
 const stats=/调查|表格|统计|记录|频数|整理数据|收集数据|条形图|制表|摸球|可能性|营养/.test(context)
 const defaultKind=cut?'cut':blocks?'blocks':puzzle?'puzzle':chart?'chart':twentyfour?'cards':timing?'timer':small&&/书写|写数|写成|写法|比较符|写出|数字/.test(context)?'trace':stats?'vote':/图形|方格|对称|平移|格子|三角|面积|体积|周长|画|旋转|拼|长方|正方|线段|位置|路线|方向|观察|坐标|描|剪/.test(context)?'grid':'write'
 if(!pad||pad.k!==k||pad.n!==n)pad={k,n,stats,defaultKind,lines:[],point:null,show:false,counts:[0,0,0],names:['甲','乙','丙'],mark:0,unit:1,hands:[],work:'',strokes:[],digit:'1'}
 pad.kind=''
 const tool=(v,t)=>btn('worksheet:'+v,t,v===defaultKind?'':'secondary')
 return '<section class="toolbox2"><h2>拿这页的题试一试</h2><div class="padKeys">'+(cut?tool('cut','切圆柱'):'')+(blocks?tool('blocks','搭积木'):'')+(puzzle?tool('puzzle','七巧板'):'')+(chart?tool('chart','口算表'):'')+(small?tool('trace','描数字'):'')+(timing?tool('timer','估时间'):'')+(twentyfour?tool('cards','算 24'):'')+tool('grid','方格纸')+tool('vote','统计表')+tool('write','写算式')+'</div><div class="toolPad" id="padZone"></div></section>'
}
const padRect=(x,y,w,h,color)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+color+'"/>'
const padText=(x,y,t,color='#222451',z=17)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" dominant-baseline="central" fill="'+color+'" font-size="'+z+'">'+esc(t)+'</text>'
function pageTool(kind){
 if(!pad||!$('padZone'))return
 const P=pad,zone=$('padZone')
 if(P.kind===kind){zone.innerHTML='';P.kind='';for(const b of zone.parentNode.querySelectorAll('[data-cmd^="worksheet:"]')){b.classList.add('secondary');b.setAttribute('aria-pressed','false')}return}
 P.kind=kind
 for(const b of zone.parentNode.querySelectorAll('[data-cmd^="worksheet:"]')){b.classList.toggle('secondary',b.dataset.cmd!=='worksheet:'+kind);b.setAttribute('aria-pressed',b.dataset.cmd==='worksheet:'+kind?'true':'false')}
 const finish=()=>zone.scrollIntoView({block:'nearest',behavior:'instant'})
 const key=(v,s)=>'<button type="button" class="secondary" data-tool="'+v+'">'+s+'</button>'
 const row=s=>'<div class="padKeys">'+s+'</div>'
 const locate=(id,fn)=>zone.querySelector('[data-tool="'+id+'"]').onclick=fn
 const status='<p id="padStatus" role="status"></p>'
 const board=(h,name)=>'<svg id="padArt" role="img" aria-label="'+name+'" viewBox="0 0 360 '+h+'"></svg>'
 if(kind==='cut'){
  cutCylinder({zone,key,row,board,locate,status})
 }else if(kind==='puzzle'||kind==='blocks'||kind==='chart'){
  useBench(kind,{P,zone,key,row,board,locate,status})
 }else if(kind==='trace'){
  zone.innerHTML='<p>选一个数或符号。先沿着浅色的样子描，再在旁边自己写一遍。写得像不像？</p>'+row(Array.from('1234567890＋−＝＞＜',d=>key('char'+d,d)).join(''))+board(191,'左边描，右边写')+row(key('inkundo','撤回一笔')+key('erase','擦干净')+key('compare','对一对'))
  const svg=$('padArt')
  let pen=null,compare=false
  const paintInk=()=>{
   svg.innerHTML=[94,266].map((x,i)=>padRect(x-81,7,162,176,'#edf1ff')+padRect(x-79,9,158,172,'white')+'<path d="M'+x+',7v176M'+(x-81)+',96h162" fill="none" stroke="#95a4c7" stroke-dasharray="5 4"/>'+(i&&!compare?'':padText(x,102,P.digit,'#c0c9e8',130))).join('')+
   P.strokes.map(s=>'<path d="M'+s.join(' L')+'" stroke="#263ac2" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>').join('')
  }
  const pos=e=>{const a=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());return [Math.round(a.x),Math.round(a.y)]}
  svg.onpointerdown=e=>{if(!e.isPrimary)return;pen=e.pointerId;svg.setPointerCapture(pen);P.strokes.push([pos(e),pos(e)]);paintInk()}
  svg.onpointermove=e=>{if(pen===e.pointerId){P.strokes.at(-1).push(pos(e));paintInk()}}
  svg.onpointerup=svg.onpointercancel=e=>{if(pen===e.pointerId)pen=null}
  for(const d of '1234567890＋−＝＞＜')locate('char'+d,()=>{P.digit=d;P.strokes=[];compare=false;paintInk()})
  locate('inkundo',()=>{P.strokes.pop();paintInk()})
  locate('erase',()=>{P.strokes=[];paintInk()})
  locate('compare',()=>{compare=!compare;paintInk()})
  paintInk()
 }else if(kind==='timer'){
  zone.innerHTML='<p>选一个时长后点开始。估一估，觉得时间到了就点停，看差了几秒。</p>'+board(138,'秒表')+row([10,30,60].map(t=>key('sec'+t,t+' 秒')).join(''))+row(key('tstart','开始')+key('tend','停')+key('treset','重来'))+status
  let seconds=30,begin=null
  const drawTime=(v=0,on=false)=>{
   const a=Math.min(1,v/seconds),t=a*2*Math.PI
   $('padArt').innerHTML='<circle cx="83" cy="69" r="58" fill="#e3e8ff"/>'+Array.from({length:60},(_,i)=>'<path d="M83 17v'+(i%5===0?10:4)+'" transform="rotate('+i*6+' 83 69)" stroke="#485592" stroke-width="1.7"/>').join('')+'<line x1="83" y1="69" x2="'+(83+48*Math.sin(t))+'" y2="'+(69-48*Math.cos(t))+'" stroke="#e35229" stroke-width="4"/>'+padText(246,46,'目标 '+seconds+' 秒','#303abd',24)+padText(246,97,on?'估一估…':v+' 秒','#172946',26)
  }
  const reset=()=>{begin=null;drawTime();$('padStatus').textContent='点开始，心里默数。'}
  for(const v of [10,30,60])locate('sec'+v,()=>{seconds=v;reset()})
  locate('tstart',()=>{if(begin!==null)return;begin=performance.now();drawTime(0,true);$('padStatus').textContent='时间在走。到了就点停。'})
  locate('tend',()=>{if(begin===null)return;const v=+((performance.now()-begin)/1000).toFixed(1);begin=null;drawTime(v)
   $('padStatus').textContent=v===seconds?'估得很准！':(v>seconds?'晚了 ':'早了 ')+Number(Math.abs(seconds-v).toFixed(1))+' 秒。再估一次试试。'})
  locate('treset',reset);reset()
 }else if(kind==='cards'){
  zone.innerHTML='<p>每张牌用一次。点一个数、一个运算符、另一个数，合成一张牌。最后能剩下 24 吗？</p><div class="padKeys" id="cardhand"></div>'+row(['＋','−','×','÷'].map((c,i)=>key('op'+i,c)).join(''))+status+row(key('unpair','撤回')+key('swap','换一组')+key('tip','提示'))
  const rounds=[[[2,3,4,6],'6 × 2 和 3 × 4 各是多少？'],[[1,2,3,4],'可以从 4 × 3 开始。'],[[3,6,5,7],'想想 12 和 2 该怎么凑。'],[[1,4,7,9],'9 减 1 与 7 减 4 的积是多少？']]
  let n=0,hand=[],history=[],i=-1,op=''
  const face=a=>a[1]===1?String(a[0]):a[0]+'/'+a[1]
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a)
  const draw=(message='')=>{
   $('cardhand').innerHTML=hand.map((item,j)=>key('card'+j,face(item))).join('')
   $('padStatus').textContent=message||(hand.length===1?face(hand[0])==='24'?'正好是 24！':'还没得到 24，可以撤回再试。':i===-1?'先选一个数。':face(hand[i])+' '+(op||'选运算符'))
   hand.forEach((v,j)=>{
    if(i===j)zone.querySelector('[data-tool="card'+j+'"]').classList.remove('secondary')
    locate('card'+j,()=>{
     if(hand.length===1)return
     if(i===-1||op===''||j===i){i=j;op='';draw();return}
     const [a,b]=hand[i],[c,d]=v
     let [x,y]=op==='＋'?[a*d+b*c,b*d]:op==='−'?[a*d-b*c,b*d]:op==='×'?[a*c,b*d]:[a*d,b*c]
     if(y===0){draw('0 不能作除数。换一种方法试试。');return}
     const g=gcd(x,y)*Math.sign(y)
     const result=[x/g,y/g]
     const step=face(hand[i])+' '+op+' '+face(v)+' = '+face(result)
     history.push(hand);hand=hand.filter((_,k)=>k!==i&&k!==j).concat([result]);i=-1;op='';draw(hand.length===1?'':step)
    })
   })
  }
  const start=()=>{hand=rounds[n][0].map(x=>[x,1]);history=[];i=-1;op='';draw()}
  ;['＋','−','×','÷'].forEach((s,j)=>locate('op'+j,()=>{if(i>=0){op=s;draw()}}))
  locate('swap',()=>{n=(n+1)%rounds.length;start()})
  locate('unpair',()=>{if(i===-1&&history.length)hand=history.pop();i=-1;op='';draw()})
  locate('tip',()=>draw(rounds[n][1]));start()
 }else if(kind==='grid'){
  zone.innerHTML='<p>点两个交点连线，再点下一个交点接着画。也能用手拖出一条线。</p>'+board(256,'在方格纸上画图')+status+row(key('break','另起一笔')+key('undo','撤回')+key('mirror','看对称图')+key('move','右移一格')+key('turn','转四分之一圈'))
  const svg=$('padArt'),x=i=>20+i*32,y=i=>16+i*32
  const line=(a,b,c='#d7dcf3',w=1)=>'<line x1="'+x(a[0])+'" y1="'+y(a[1])+'" x2="'+x(b[0])+'" y2="'+y(b[1])+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>'
  const point=([i,j],r,c)=>'<circle cx="'+x(i)+'" cy="'+y(j)+'" r="'+r+'" fill="'+c+'"/>'
  const remap=([i,j])=>P.show==='mirror'?[10-i,j]:P.show==='move'?[i+1,j]:[8-j,i-2]
  const inside=([i,j])=>i>=0&&j>=0&&i<=10&&j<=7
  const paintGrid=preview=>{
   let s=''
   for(let i=0;i<=10;i++){
    s+=line([i,0],[i,7])
    for(let j=0;j<=7;j++)s+=point([i,j],1.7,'#a4aacb')
   }
   for(let j=0;j<=7;j++)s+=line([0,j],[10,j])
   if(P.show==='mirror')s+=line([5,0],[5,7],'#d15023',2)
   if(P.show==='turn')s+=point([5,3],6,'#d15023')
   const visible=P.lines.every(l=>l.every(p=>inside(remap(p))))
   for(const [a,b] of P.lines){
    s+=line(a,b,'#303eb8',3.7)
    if(P.show&&visible)s+=line(remap(a),remap(b),'#16816b',3.3)
   }
   if(P.point)s+=point(P.point,6,'#ca4123')
   if(preview)s+=line(...preview,'#ca4123',2)
   svg.innerHTML=s
   $('padStatus').textContent=P.show&&P.lines.length?visible?({mirror:'橙线两边对应的点离线一样远。',move:'两端都往右移了 1 格，方向没变。',turn:'绕橙点顺时针转，线段长度没变。'})[P.show]:'图形会超出格子。试试把图画在中间。':P.point?'再点一个交点。':'先在格上画，蓝线就是你的图。'
  }
  const snap=e=>{
   const a=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())
   return [Math.min(10,Math.max(0,Math.round((a.x-20)/32))),Math.min(7,Math.max(0,Math.round((a.y-16)/32)))]
  }
  let pen=null
  svg.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;pen={id:e.pointerId,a:snap(e)};svg.setPointerCapture(e.pointerId)}
  svg.onpointermove=e=>{if(pen?.id===e.pointerId)paintGrid([pen.a,snap(e)])}
  svg.onpointerup=e=>{
   if(pen?.id!==e.pointerId)return
   const b=snap(e),a=String(pen.a)===String(b)?P.point:pen.a
   if(a&&String(a)!==String(b))P.lines.push([a,b])
   P.point=b;pen=null;paintGrid()
  }
  svg.onpointercancel=()=>{pen=null;paintGrid()}
  locate('break',()=>{P.point=null;paintGrid()})
  locate('undo',()=>{P.point=P.lines.pop()?.[0]||null;paintGrid()})
  for(const op of ['move','mirror','turn'])locate(op,()=>{P.show=P.show===op?false:op;paintGrid()})
  paintGrid()
 }else if(kind==='vote'){
  zone.innerHTML='<p>填类别名称。每记一票，票数和柱子都会变。点「撤回」能改错。</p><div class="fieldRow">'+P.names.map((s,i)=>'<input aria-label="第 '+(i+1)+' 类名称" maxlength="5" value="'+esc(s)+'">').join('')+'</div>'+board(198,'比较三类数量')+
    '<div class="fieldRow">'+P.names.map((s,i)=>'<button data-tool="add'+i+'">记一票</button>').join('')+'</div>'+row(key('voteundo','撤回')+key('unit','换刻度'))+status
  function plot(){
   const max=Math.max(1,...P.counts),stride=Math.max(P.unit,Math.ceil(max/(P.unit*5))*P.unit)
   const sum=P.counts.reduce((x,y)=>x+y,0)
   $('padArt').innerHTML=Array.from({length:6},(_,i)=>padRect(44,152-i*25,304,1,'#bbc1de')+padText(20,152-i*25,i*stride,'#43496b',15)).join('')+
    P.counts.map((n,i)=>{
     const x=77+i*104,h=n*25/stride
     return padRect(x-20,152-h,40,h,['#3946c4','#16816b','#da5720'][i])+padText(x,139-h,n)+padText(x,178,P.names[i]||'第'+(i+1)+'类')
    }).join('')
   $('padStatus').textContent='共 '+sum+' 票，每格代表 '+stride+' 票。'+(sum?'最多和最少相差 '+(max-Math.min(...P.counts))+' 票。':'')
  }
  zone.querySelectorAll('input').forEach((e,i)=>{
   e.oninput=()=>{P.names[i]=e.value;plot()}
   locate('add'+i,()=>{P.counts[i]++;P.hands.push(i);plot()})
  })
  locate('voteundo',()=>{if(P.hands.length)P.counts[P.hands.pop()]--;plot()})
  locate('unit',()=>{P.unit=P.unit===1?2:P.unit===2?5:1;plot()})
  plot()
 }else{
  zone.innerHTML='<p>每行写一个有等号的算式。分数用 /，除法用 ÷。只核对左右两边的值。</p><textarea id="pageWork" aria-label="课本算式草稿" rows="3" maxlength="550" placeholder="比如 36÷4＋5＝14"></textarea>'+row(['＋','−','×','÷','/','（','）','＝'].map((s,i)=>key('insert'+i,s)).join('')+key('verifyline','检查等式'))+status
  const el=$('pageWork')
  el.value=P.work
  el.oninput=()=>{P.work=el.value;$('padStatus').textContent=''}
  zone.querySelectorAll('[data-tool^="insert"]').forEach(b=>{b.onpointerdown=e=>e.preventDefault();b.onclick=()=>{
    el.setRangeText(b.textContent,el.selectionStart,el.selectionEnd,'end')
    el.oninput();el.focus({preventScroll:true})
  }})
  locate('verifyline',()=>{const res=P.work.trim()?inspect(P.work):{msg:'先写一个等式。'};$('padStatus').textContent=res.msg;$('padStatus').style.color=res.wrong?'var(--red)':'var(--ok)'})
 }
 finish()
}

function useBench(kind,{P,zone,key,row,board,locate,status}){
 const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const poly=(pts,c,b='#252953',w=1.5)=>'<polygon points="'+pts.join(' ')+'" fill="'+c+'" stroke="'+b+'" stroke-width="'+w+'" stroke-linejoin="round"/>'
 const xy=(svg,e)=>new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())
 if(kind==='puzzle'){
  zone.innerHTML='<p>一共有几块三角形？拖出来拼一拼。点选一块可以旋转或翻面，试试用两块小三角形拼正方形。</p>'+board(290,'可以自由旋转、翻面、拼合的七巧板')+row(key('rot','转 45°')+key('flip','翻面')+key('scatter','分开')+key('fit','还原正方形'))+status
  const svg=$('padArt'),c=['#9ae4cb','#bfcaff','#ffd862','#fd9974','#ffc0db','#83ddeb','#ccb7ed']
  // Exact dissection of a 4 by 4 square. Rotations are always taken from
  // the original vertices, so an eighth-turn cycle never distorts a tile.
  const pieces=[[[0,0],[4,0],[2,2]],[[0,0],[2,2],[0,4]],[[2,4],[4,4],[4,2]],[[2,2],[3,1],[3,3]],[[3,1],[4,0],[4,2],[3,3]],[[1,3],[2,2],[3,3],[2,4]],[[0,4],[1,3],[2,4]]]
  const side=44
  const make=scatter=>pieces.map((a,i)=>{
   const mean=j=>a.reduce((n,v)=>n+v[j],0)/a.length,h=mean(0),v=mean(1),[x,y]=scatter?[[118,40],[38,177],[276,225],[284,67],[214,78],[150,151],[143,244]][i]:[92+h*side,57+v*side]
   return {i,x,y,ang:0,flip:1,d:a.map(([x,y])=>[(x-h)*side,(y-v)*side])}
  })
  const tiles=P.tiles??=make(false)
  let pick=tiles.at(-1),move=null
  function render(){
   svg.innerHTML=tiles.map(a=>{
    const cs=Math.cos(a.ang),sn=Math.sin(a.ang)
    const pts=a.d.map(([x,y])=>[x*cs*a.flip-y*sn,y*cs+x*sn*a.flip])
    for(const [j,d] of ['x','y'].entries())a[d]=Math.max(4-Math.min(...pts.map(q=>q[j])),Math.min((j?286:356)-Math.max(...pts.map(q=>q[j])),a[d]))
    return '<g data-tile="'+a.i+'">'+poly(pts.map(([x,y])=>[x+a.x,y+a.y]),c[a.i],a===pick?'#b72f21':'#26377f',a===pick?3:1.4)+'</g>'
   }).join('')
   $('padStatus').textContent='选中了'+['大三角形','大三角形','中三角形','小三角形','平行四边形','正方形','小三角形'][pick.i]+'。'
  }
  svg.onpointerdown=e=>{
   const a=e.target.closest('[data-tile]')
   if(!a||!e.isPrimary)return
   const pt=xy(svg,e)
   pick=tiles.find(t=>t.i===Number(a.dataset.tile))
   tiles.splice(tiles.indexOf(pick),1);tiles.push(pick)
   move=[e.pointerId,pt.x-pick.x,pt.y-pick.y];svg.setPointerCapture(e.pointerId);render()
  }
  svg.onpointermove=e=>{if(move&&e.pointerId===move[0]){const a=xy(svg,e);pick.x=a.x-move[1];pick.y=a.y-move[2];render()}}
  svg.onpointerup=svg.onpointercancel=()=>{move=null}
  locate('rot',()=>{pick.ang=(pick.ang+Math.PI/4)%(2*Math.PI);render()})
  locate('flip',()=>{pick.flip*=-1;render()})
  for(const op of ['fit','scatter'])locate(op,()=>{tiles.splice(0,7,...make(op==='scatter'));pick=tiles.at(-1);render()})
  render()
 }else if(kind==='blocks'){
  zone.innerHTML='<p>左边是从上面看到的九个位置。点一格往上搭一块，最多四层。换方向看，哪几块被挡住了？</p>'+board(222,'点格子搭积木，同时查看投影')+row(key('addcube','往上搭')+key('delcube','拿一块')+key('empty','清空'))+row(key('tilted','斜着看')+key('face','正面')+key('leftside','左面')+key('above','上面'))+status
  const svg=$('padArt'),data=P.data??=[0,1,0,1,2,0,1,0,0]
  let add=true,v='tilted'
  function draw(){
   const p=(i,j,h)=>[264+27*(i-j),83+13*(i+j)-19*h],col=['#fcfcff','#cbece4','#8edfcc','#70beb1','#45a392']
   let s=padText(83,19,'后')+padText(83,204,'前')+rep(9,i=>{
    const X=8+i%3*51,Y=35+Math.floor(i/3)*51
    return padRect(X,Y,48,48,'#7481c3')+padRect(X+1,Y+1,46,46,col[data[i]])+padText(X+24,Y+24,data[i]||'·','#212459',22)
   })
   if(v==='tilted'){
    for(let j=0;j<3;j++)for(let i=0;i<3;i++)s+=poly([p(i,j,0),p(i+1,j,0),p(i+1,j+1,0),p(i,j+1,0)],'#eff1ff','#96a2c8',1)
    for(let j=0;j<3;j++)for(let i=0;i<3;i++)for(let h=0;h<data[j*3+i];h++){
     const A=p(i,j,h+1),B=p(i+1,j,h+1),C=p(i+1,j+1,h+1),D=p(i,j+1,h+1)
     s+=poly([B,C,p(i+1,j+1,h),p(i+1,j,h)],'#658bd6')+poly([D,C,p(i+1,j+1,h),p(i,j+1,h)],'#afe0f8')+poly([A,B,C,D],'#ffe481')
    }
   }else{
    const above=v==='above'
    for(let i=0;i<3;i++)for(let j=0;j<(above?3:4);j++){
     const solid=above?data[3*j+i]>0:[0,1,2].some(a=>data[v==='face'?a*3+i:i*3+a]>j)
     const x=193+i*46,y=above?39+j*46:157-j*46
     s+=padRect(x,y,45,45,solid?'#263886':'#d3d7ec')+padRect(x+1,y+1,43,43,solid?'#8edfcc':'#fff')
    }
   }
   svg.innerHTML=s
   $('padStatus').textContent=(add?'搭一块':'拿一块')+' · '+({tilted:'斜着看',leftside:'从左面看',face:'从正面看',above:'从上面看'})[v]+' · 共 '+data.reduce((a,b)=>a+b)+' 块。'
   for(const op of ['addcube','delcube','tilted','face','leftside','above'])zone.querySelector('[data-tool="'+op+'"]').classList.toggle('secondary',!(op===v||op===(add?'addcube':'delcube')))
  }
  svg.onpointerdown=e=>{
   if(!e.isPrimary)return
   const a=xy(svg,e),x=Math.floor((a.x-8)/51),y=Math.floor((a.y-35)/51),i=x+y*3
   if(x<0||x>2||y<0||y>2)return
   if(add?data[i]===4:!data[i]){$('padStatus').textContent=add?'已经四层了，换一格试试。':'这一格已经空了。';return}
   data[i]+=add?1:-1;draw()
  }
  for(const op of ['tilted','face','leftside','above'])locate(op,()=>{v=op;draw()})
  locate('addcube',()=>{add=true;draw()});locate('delcube',()=>{add=false;draw()})
  locate('empty',()=>{data.fill(0);draw()})
  draw()
 }else{
  zone.innerHTML='<p>先选运算，再点表格中间的数，看哪些算式的结果相同。点「填空」自己补一格。</p>'+row(key('cplus','加法')+key('cminus','减法')+key('ctimes','乘法'))+board(358,'口算表，点格子找相同结果')+status+row(key('hole','填空')+key('reveal','看整表'))+'<form id="fillTable" hidden><input aria-label="填表" type="text" inputmode="numeric" maxlength="2" autocomplete="off"><button>核对</button></form>'
  const svg=$('padArt'),F=$('fillTable'),I=F.querySelector('input')
  let op=P.k==='1a'?0:P.k==='1b'?1:2,x=2,y=3,n=0
  const low=()=>P.k==='1a'&&op!==2,N=i=>low()?i-1:i,L=j=>N(j)+(op===1&&!low()?10:0),calc=(x,y)=>[L(y)+N(x),L(y)-N(x),N(y)*N(x)][op],expr=(x,y)=>L(y)+['＋','−','×'][op]+N(x)
  function paint(){
   let s=padText(18,19,['＋','−','×'][op])
   for(let i=1;i<=9;i++)s+=padText(i*35+18,19,N(i))+padText(18,i*35+19,L(i))
   for(let j=1;j<=9;j++)for(let i=1;i<=9;i++){
    if(calc(i,j)<0)continue
    const X=i*35+2,Y=j*35+2,match=F.hidden?calc(i,j)===calc(x,y):i===x&&j===y
    s+=padRect(X,Y,33,33,match?'#ffd866':'#e6edff')+padText(X+16,Y+17,match&&!F.hidden?'？':calc(i,j))
   }
   svg.innerHTML=s
   $('padStatus').textContent=expr(x,y)+' = '+(F.hidden?calc(x,y)+'。黄色格子的结果相同。':'？')
  }
  const show=()=>{if(calc(x,y)<0)[x,y]=[y,x];F.hidden=true;paint()}
  ;['cplus','cminus','ctimes'].forEach((key,i)=>locate(key,()=>{op=i;show()}))
  locate('hole',()=>{F.hidden=false;I.value='';x=1+(n*5+6)%9;y=1+((n*7+2)+Math.floor(n/9))%9;if(calc(x,y)<0)[x,y]=[y,x];n++;paint();F.scrollIntoView({block:'nearest'})})
  locate('reveal',show)
  svg.onpointerdown=e=>{if(!F.hidden)return;const a=xy(svg,e),i=Math.floor(a.x/35),j=Math.floor(a.y/35);if(i>0&&j>0&&i<=9&&j<=9&&calc(i,j)>=0){x=i;y=j;paint()}}
  F.onsubmit=e=>{e.preventDefault();if(/^\d+$/.test(I.value)&&+I.value===calc(x,y)){show();$('padStatus').textContent='答对了。'+$('padStatus').textContent}else $('padStatus').textContent='再看左边的 '+L(y)+' 和上面的 '+N(x)+'，试一试。'}
  show()
 }
}

// A plane cut creates a new surface. A wrapper is an existing surface.
function cutCylinder({zone,key,row,board,locate,status}){
 zone.innerHTML='<p>选一种方法。先猜黄面是什么形状，再把滑块拖到底，从正面看它。</p>'+row(key('across','平行底面切')+key('axial','沿轴切')+key('wrap','只剪外皮'))+board(215,'圆柱剖开或剪开外皮，右侧正对黄面观察')+
  '<input type="range" min="0" max="100" value="0" id="cutSlide" aria-label="慢慢分开圆柱" style="width:100%;height:44px;accent-color:#343fcb">'+row(key('separate','慢慢打开')+key('restore','合上'))+status
 const svg=$('padArt'),slide=$('cutSlide'),ink='#212957',blue='#4059cd',sea='#97dfd2',paper='#e4eeff',yellow='#ffda56',edge='#b9501d'
 let method=0,frame=0,progress=0
 const shape=(d,fill,stroke=ink,width=1.8)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linejoin="round"/>'
 const ellipse=(x,y,r,h,c,s=ink)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" fill="'+c+'" stroke="'+s+'" stroke-width="1.8"/>'
 const fade=(p,v)=>'<g opacity="'+Math.max(0,Math.min(1,p))+'">'+v+'</g>'
 const line=(x,y,X,Y,c=ink,w=2)=>shape('M'+x+' '+y+'L'+X+' '+Y,'none',c,w)
 const cyl=(x,y,h,c,cap,rad=46)=>shape('M'+(x-rad)+' '+y+'v'+h+'a'+rad+' 14 0 0 0 '+rad*2+' 0v-'+h+'Z',c)+ellipse(x,y,rad,14,cap)
 const text=(x,y,t,c=ink,z=16)=>padText(x,y,t,c,z)
 const R=46,H=112,A=83,T=49
 const rect=(x,y,w,h,c)=>shape('M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z',c)
 const face=rect(A-R,T,2*R,H,yellow)
 function draw(v){
  progress=v;slide.value=Math.round(v*100)
  const a=Math.min(1,v*1.65),b=Math.max(0,(v-.42)/.58)
  let s=''
  if(method===0){
   s=cyl(A,105+28*a,H/2,sea,yellow)+cyl(A,T-28*a,H/2,sea,paper)+shape('M37 '+(105+28*a)+'a46 14 0 0 0 92 0','none',edge,3.2)
   s+=fade(b*4,ellipse(258,104,R,14+32*b,yellow)+line(212,104,304,104,blue,2.5)+text(258,88,'直径',blue)+text(258,181,'圆'))
  }else if(method===1){
   s=face+shape('M37 49a46 14 0 0 1 92 0Z',paper)+line(A,T,A,T+H,blue,1.5)
   s+=fade(1-a,'<g transform="translate('+(39*a)+' '+(24*a)+')">'+shape('M37 49v112a46 14 0 0 0 92 0V49Z',sea)+shape('M37 49a46 14 0 0 0 92 0Z',paper)+'</g>')+line(37,49,129,49,edge,3)
   s+=fade(b*4,rect(212,T,R*2,H,yellow)+line(212,T,304,T,blue,3)+line(304,T,304,T+H,edge,3)+text(258,31,'直径',blue)+text(323,104,'高',edge)+text(258,185,'长方形'))
  }else{
   // Unwrap a vertical strip of fixed length. The visible width on the
   // cylinder shrinks with the angle still wound on the near half.
   const alpha=Math.PI*Math.min(1,v*2),x=A+R*Math.cos(alpha),y=14*Math.sin(alpha)
   s=cyl(A,T,H,paper,paper)
   if(v<.5)s+=shape('M37 49v112A46 14 0 0 0 '+x+' '+(161+y)+'V'+(49+y)+'A46 14 0 0 1 37 49Z',yellow)
   const w=150*v,h=150*H/(Math.PI*2*R)
   s+=line(129,T,129,T+H,edge,3)+fade(v*6,rect(176,105-h/2,w,h,yellow)+line(176,105-h/2,176,105+h/2,edge,3)+line(176,105-h/2,176+w,105-h/2,blue,3))+
    fade(b*4,text(251,54,'底面一周',blue)+text(343,105,'高',edge)+text(251,177,'侧面展开图'))
  }
  svg.innerHTML=s
  $('padStatus').textContent=v<1?['刀口和底面平行，露出的是新切面。','沿着连接上下底面圆心的线切开。','剪开标签，保留里面的圆柱。'][method]:['黄色切面是圆。左边斜着看像椭圆，正对着看才看清。','新切面的两条邻边是底面直径和高。直径等于高时是正方形。','这里的长方形是外皮，边长分别是底面周长和高。对比沿轴切出的长方形。'][method]
  ;['across','axial','wrap'].forEach((id,i)=>zone.querySelector('[data-tool="'+id+'"]').classList.toggle('secondary',method!==i))
 }
 const stop=()=>{cancelAnimationFrame(frame);frame=0}
 const go=to=>{
  stop()
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){draw(to);return}
  const from=progress,start=performance.now()
  function next(t){
   if(!svg.isConnected)return
   const b=Math.max(0,Math.min(1,(t-start)/900))
   draw(from+(to-from)*b*b*(3-2*b))
   if(b<1)frame=requestAnimationFrame(next)
  }
  frame=requestAnimationFrame(next)
 }
 ;['across','axial','wrap'].forEach((id,i)=>locate(id,()=>{stop();method=i;draw(0)}))
 locate('separate',()=>go(1));locate('restore',()=>go(0))
 slide.onpointerdown=stop;slide.oninput=()=>{stop();draw(+slide.value/100)}
 draw(0)
}
