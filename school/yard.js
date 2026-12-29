// The library stays in memory while the existing hash router shows an activity.
// Only the actual study record belongs in localStorage, never a search or a draft.
let catalogOpen=false,openDomains=new Set(),returnView=null
// The history views have their own filters, so leaving them restores the library.
let selectedRecordYear=0,retryGrade=0
let homePlace={y:0},bookPlace=null,currentBook='',guidePage=null
function readPlace(){
 const more=$('parkAll')
 return {y:window.scrollY||0,park:!!more?.open,
  groups:more?Array.from(more.querySelectorAll('details[open]'),d=>d.dataset.group):[]}
}
function rememberPlace(){
 if($('query'))homePlace=readPlace()
 if(currentBook)bookPlace={key:currentBook,y:window.scrollY||0}
 currentBook=''
}
function restoreBook(key){
 currentBook=key
 if(guidePage?.key===key&&$('leaf')){
  $('leaf').value=String(guidePage.page)
  $('pageNote').textContent='第 '+guidePage.page+' 页所在单元从第 '+guidePage.start+' 页开始，请核对单元名。'
 }else guidePage=null
 if(bookPlace?.key===key)window.scrollTo(0,bookPlace.y)
 bookPlace=null
}
function backLabel(){
 return query?'回搜索':mode==='fav'?'回收藏':mode?'回记录':catalogOpen?'回目录':'回首页'
}
function restorePlace(){
 window.scrollTo(0,homePlace.y)
 scrolled()
}
function startOverlay(){
 if(!returnView)returnView={grade,place:readPlace()}
 grade=0
 homePlace={y:0}
}
function clearOverlay(){
 if(returnView){grade=returnView.grade;homePlace=returnView.place;returnView=null}
 query='';mode=''
 $('query').value=''
 list()
 restorePlace()
}
function showProgress(kind){
 if(mode===kind){clearOverlay();return}
 if(!mode)selectedRecordYear=searchLevel()||returnView?.grade||grade
 startOverlay()
 mode=kind;query='';$('query').value=''
 list();window.scrollTo(0,0)
}
function courseRecordLevel(id,kind=mode==='fav'?'stars':'solved'){
 // A textbook page can attach a course to a year outside the topic index.
 return savedLevel(kind,id)||byId.get(id)?.grade
}
function selectRecordGrade(n){
 if(!Number.isInteger(n)||n<0||n>6)return
 if(paper.classList.contains('retryPage')){retryGrade=n;retryQueue()}
 else if(mode){selectedRecordYear=n;list()}
 else return
 window.scrollTo(0,0)
 paper.querySelector('.recordGrades [aria-pressed=true]')?.focus({preventScroll:true})
}
function splitRecords(items,level){
 const groups=grades.map(()=>[])
 for(const item of items)groups[level(item)].push(item)
 groups[0]=items
 return groups
}
function recordTabs(groups,chosen,unit){
 return '<nav class="recordGrades" aria-label="按年级查看记录">'+groups.map((items,g)=>{
  const label=g?g+'年级':'全部',count=items.length
  return btn('recordGrade:'+g,'<span>'+label+'</span><small>'+count+' '+unit+'</small>',g===chosen?'on':'',
   'aria-label="'+gradeName(g)+'，'+count+' '+unit+'" aria-pressed="'+(g===chosen)+'"')
 }).join('')+'</nav>'
}
function recordGroups(groups,chosen,unit,draw){
 return groups.map((items,g)=>{
  if(!g||!items.length||chosen&&g!==chosen)return ''
  const heading=unit==='题'?'h2':'h3'
  return '<section class="recordGroup" data-year="'+g+'"><'+heading+'>'+gradeName(g)+'<small>'+items.length+' '+unit+'</small></'+heading+'>'+draw(items)+'</section>'
 }).join('')
}
function progressResults(){
 const fav=mode==='fav',title=fav?'我的收藏':'已练对'
 const groups=splitRecords(active,m=>courseRecordLevel(m.id))
 active=groups[selectedRecordYear]
 const empty=groups[0].length?gradeName(selectedRecordYear)+'还没有记录。点「全部」看看其他年级。':
  fav?'打开一节课，点星星就能收藏。':'在「换题练」里答对后，记录会出现在这里。'
 const header='<div class="filterHead"><h2 role="status">'+title+'<small>'+gradeName(selectedRecordYear)+' · '+active.length+' 课</small></h2>'+btn('reset',ic('back')+'返回','text')+'</div>'
 return header+recordTabs(groups,selectedRecordYear,'课')+(active.length?
  recordGroups(groups,selectedRecordYear,'课',items=>'<div class="rows">'+items.map(m=>courseEntry(m,false)).join('')+'</div>'):
  '<div class="empty">'+empty+'</div>')
}
function refreshRecordCounts(){
 const meta=$('meta')
 if(!meta)return
 const level=mode?selectedRecordYear:grade
 const count=kind=>saved[kind].filter(id=>!level||courseRecordLevel(id,kind)===level).length
 const fav=count('stars'),done=count('solved')
 meta.innerHTML=btn('fav',ic('star')+'收藏'+(fav?' '+fav:''),mode==='fav'?'on':'','aria-pressed="'+(mode==='fav')+'"')+
  btn('solved',ic('done')+'练对'+(done?' '+done:''),mode==='solved'?'on':'','aria-pressed="'+(mode==='solved')+'"')
 if(fav>9||done>9)meta.querySelectorAll('button').forEach(el=>el.setAttribute('data-total',''))
 const shortcut=$('recordShortcut')
 if(shortcut)shortcut.innerHTML=retryShortcut()
}
function searchYard(value){
 $('topicTips')?.remove()
 if(!value.trim()){clearOverlay();return}
 startOverlay()
 query=value;mode=''
 list()
 window.scrollTo(0,0)
}
function findByTopic(value=''){
 if(location.hash){
  history.replaceState(null,'',location.pathname+location.search)
  route()
 }
 $('query').value=value
 if(value)searchYard(value)
 else{
  if(mode||query)clearOverlay()
  window.scrollTo(0,0)
  $('query').focus();showTopics()
 }
}
function showTopics(){
 if(!$('query')||$('query').value.trim()||$('topicTips'))return
 const html=['分一分','看钟','凑十','圆柱展开','一起读题','身体上的尺子'].map(t=>btn('topic:'+t,t,'topicTip')).join('')
 $('searchLine').insertAdjacentHTML('afterend','<div id="topicTips">'+html+'</div>')
}
function library(){
 document.title='会动的算式 · 小学数学'
 paper.className='library yard'
 paper.innerHTML='<header class="yardHeader"><h1>'+yardLogo+'会动的算式</h1>'+
 '<div class="find"><div class="findLine" id="searchLine"><label class="byTopic">'+ic('search')+'<input type="search" id="query" autocomplete="off" enterkeyhint="search" placeholder="搜凑十、第 32 页" aria-label="搜所有年级的知识点或课本页码" value="'+esc(query)+'"></label>'+bookShortcut()+'</div></div>'+
 '<div id="meta"></div></header><div id="results"></div>'+
 '<footer>年级供参考，教材顺序可能不同。</footer>'+
 btn('top',ic('back'),'toTop','aria-label="回到顶部" hidden')
 const field=$('query')
 field.onfocus=showTopics
 field.oninput=e=>searchYard(e.target.value)
 field.onkeydown=e=>{
  if(e.isComposing)return
  if(e.key==='Escape'){
   e.preventDefault();$('topicTips')?.remove()
   if(query||mode)clearOverlay()
   field.blur();return
  }
  if(e.key!=='Enter')return
  const v=field.value.trim()
  if(!v)return
  if(/^(怪兽小火车|小火车|怪兽火车|接车厢)$/.test(v)){location.hash='train';return}
  if($('findSeries')){e.preventDefault();field.blur();$('findSeries').focus();return}
  if(/^(身体上的尺子|身体尺|一拃|一庹|跬步|一起读题|读题|摆珠子|折纸船|装糖果|分糖果)$/.test(v)){
   const target=playMatches(searchTerms(v)).find(q=>q.id==='books-14'||q.id==='books-15')
   if(target){e.preventDefault();enterPlay(target.id);return}
  }
  if(active.length===1)openCard(active[0].id)
  else field.blur()
 }
 list()
}
paper.addEventListener('focusout',e=>{
 if(e.target.closest('.find')&&e.relatedTarget&&!e.relatedTarget.closest('.find'))$('topicTips')?.remove()
})
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.find'))$('topicTips')?.remove()},{passive:true})
function scrolled(){
 const b=document.querySelector('.toTop')
 if(b)b.hidden=window.scrollY<=window.innerHeight||paper.getBoundingClientRect().bottom<window.innerHeight
}
window.addEventListener('scroll',scrolled,{passive:true})
function courseEntry(m,showGrade){
 const done=saved.solved.includes(m.id)
 const wanted=topicText(query).match(/([一二三四五六1-6])年级/)?.[1]
 const level=wanted&&(Number(wanted)||grades.indexOf(wanted))
 const label=level&&gradeOK(m,level)?level:m.grade
 return btn('open:'+m.id,(showGrade?'<small>'+grades[label]+'年级</small>':'')+
 '<span>'+esc(m.title)+'</span>'+ic(done?'done':'next'),'entry'+(done?' ok':''),
 'title="'+esc(m.domain)+' · '+esc(m.title)+'"')
}
function topicGroup(d,i){
 const items=active.filter(m=>m.domain===d)
 if(grade)items.sort((a,b)=>Number(b.grade===grade)-Number(a.grade===grade))
 if(!items.length)return ''
 const open=openDomains.has(i)
 const samples=items.slice(0,2).map(m=>m.title)
 const sample=esc(samples.join('、').length>13?samples[0]:samples.join('、'))
 const label='<span class="symbol t'+i+'" aria-hidden="true">'+letter(d)+'</span><span class="groupName">'+d+'<small>'+sample+'</small></span><span class="size">'+items.length+' 课</span>'+ic('next')
 return '<section class="unit"><h3>'+btn('domain:'+i,label,'groupToggle','aria-expanded="'+open+'" aria-controls="topic'+i+'"')+'</h3>'+
 '<div class="rows" id="topic'+i+'"'+(open?'':' hidden')+'>'+items.map(m=>courseEntry(m,!grade)).join('')+'</div></section>'
}
function toggleDomain(i,b){
 const open=!openDomains.has(i)
 if(open)openDomains.add(i);else openDomains.delete(i)
 b.setAttribute('aria-expanded',String(open))
 $('topic'+i).hidden=!open
 if(open&&b.getBoundingClientRect?.().top>window.innerHeight*.64)b.scrollIntoView({block:'start'})
}
function selectGrade(n){
 if(grade!==n)openDomains.clear()
 grade=n;catalogOpen=true
 homePlace={y:0}
 list()
 window.scrollTo(0,0)
 $('grades')?.querySelector('[aria-pressed="true"]')?.focus({preventScroll:true})
}
function toggleDirectory(){
 if(catalogOpen){grade=0;openDomains.clear()}
 catalogOpen=!catalogOpen
 homePlace={y:0}
 list()
 window.scrollTo(0,0)
 $('directory').focus({preventScroll:true})
}
function courseDirectory(){
 const title=grade?gradeName(grade):'全部课程'
 return '<section id="directoryArea"><div class="catalogBar"><h2>'+title+'<small>'+active.length+' 课</small></h2>'+
 (grade?btn('grade:0','全部年级','text'):'')+
 btn('directory',(catalogOpen?'收起':'展开')+ic('next'),'fold','id="directory" aria-expanded="'+catalogOpen+'" aria-controls="catalogBody"')+
 '</div>'+
 '<div id="catalogBody"'+(catalogOpen?'':' hidden')+'>'+
 (grade===2?familyTools():'')+doms.map(topicGroup).join('')+'</div></section>'
}
function searchResults(words){
 if(mode)return progressResults()
 const trainHit=/火车|怪兽|车厢|小怪兽/.test(query)?trainLink():''
 const labs=trainHit+homePlay(words),exact=m=>words.includes(topicText(m.title))
 active.sort((a,b)=>Number(exact(b))-Number(exact(a)))
 let html='<div class="filterHead"><h2 role="status">搜索结果'+(active.length?'<small>'+active.length+' 课</small>':'')+'</h2>'+btn('reset',ic('back')+'返回','text')+'</div>'
 if(!active.length&&!labs){
  html+='<div class="empty">没找到，试试「看钟」或「分一分」。</div>'
 }
 if(!active.length&&words.some(w=>/年级$/.test(w))&&words.some(w=>!/年级$/.test(w))){
  const term=words.filter(w=>!/年级$/.test(w)).join(' ').replaceAll(':',' ')
  html+=btn('topic:'+esc(term),'到全部年级找「'+esc(term)+'」'+ic('go'),'text')
 }
 const rows=active.length?'<div class="rows">'+active.map(m=>courseEntry(m,true)).join('')+'</div>':''
 return html+(active.some(exact)||active.length<=6?rows+labs:labs+rows)
}
function list(){
 stopOpener();setLevel(mode?selectedRecordYear:searchLevel()||grade)
 $('topicTips')?.remove()
 const f=byId.get(saved.last)
 refreshRecordCounts()
 const words=searchTerms(query),page=pageQuery(query)
 if(page){
  active=[];$('results').innerHTML=pageFinder(page);bindPageFinder(page)
  return
 }
 active=mode?saved[mode==='fav'?'stars':'solved'].map(id=>byId.get(id)).filter(Boolean).reverse():
  all.filter(m=>gradeOK(m,grade)&&matchWords(lessonSearch.get(m.id),words))
 const resume=f?btn('resume','<span>继续上次</span>'+esc(f.title)+ic('go'),'resume'):''
 $('results').innerHTML=query||mode?searchResults(words):
  gradeTabs()+'<div id="recordShortcut">'+retryShortcut()+'</div>'+(grade?gradeOpener():catalogOpen?'':resume+frontActivity())+courseDirectory()+homePlay(words)
 setupOpener()
 if($('trainStation'))paintTrain()
 const more=$('parkAll')
 if(more){
  const expand=()=>{
   if(!more.open||more.lastElementChild.childElementCount)return
   more.lastElementChild.innerHTML=parkGroups(homePlace.groups||[])
  }
  if(homePlace.park){more.open=true;expand()}
  more.ontoggle=expand
 }
}
function parkGroups(reopen){
 if(parked.length<=18)return '<div class="parkList">'+playChoices(parked)+'</div>'
 const groups=grade?[grade]:[1,2,3,4,5,6]
 return groups.map(g=>{
   const items=parked.filter(q=>grade||q.grade===g)
   if(!items.length)return ''
   if(grade)return '<div class="parkList">'+playChoices(items)+'</div>'
   return '<details data-group="'+g+'"'+(reopen.includes(String(g))?' open':'')+'><summary>'+gradeName(g)+'<small>'+items.length+' 个</small></summary><div class="parkList">'+playChoices(items)+'</div></details>'
 }).join('')
}

// Reuse the original lesson's figures, dot colours and order. Each tap changes
// two legs, so the child can continue with the same arrangement and undo steps.
const yardLogo='<svg viewBox="0 0 44 42" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><g stroke-width="3.6"><path d="M12 25v8l-6 2M26 25v8l7 3"/><path d="M4 26Q7 14 14 9T29 8Q38 13 39 26Z" fill="#ffca50"/><path d="M12 19h.1M23 19h.1"/></g><path d="M15 22q2.5 3 5 0" stroke-width="1.7"/><path d="M31 2l4 6M42 8l-6 4" stroke="#ec632f" stroke-width="3.5"/></svg>'
let farmStart={ids:[],last:-1,snap:[]},carryFarm=false
function farmLesson(html){
 const seed=carryFarm&&farmStart.snap.length?'Object.assign(farm,'+JSON.stringify(farmStart)+');':''
 carryFarm=false
 return html.replace('/*YARD_FARM*/',seed).replace('/*YARD_SOLVED*/',seed&&farmStart.ids.length===3?'goto(2,0);':'')
}
function animal(j){
 const rabbit=farmStart.ids.includes(j)
 return '<svg viewBox="-51 -56 102 101" aria-hidden="true"><use href="#'+(rabbit?'hare':'hen')+'"/></svg>'+
 '<span class="feet" aria-hidden="true"><i></i><i></i>'+(rabbit?'<i></i><i></i>':'')+'</span>'
}
function petName(j){
 return '第 '+(j+1)+' 只，'+(farmStart.ids.includes(j)?'兔子，4 条腿，点一下换成鸡':'小鸡，2 条腿，点一下换成兔子')
}
function totals(){
 const r=farmStart.ids.length,legs=16+2*r,d=22-legs
 return '<span><b>'+(8-r)+'</b> 只鸡<span class="dotSep"> · </span><b>'+r+'</b> 只兔</span>'+
 '<span><b>'+legs+'</b> 条腿</span><strong>'+(d?(d>0?'还差 ':'多了 ')+Math.abs(d)+' 条':'正好！')+'</strong>'
}
function farmNext(){return (farmStart.ids.length===3?'看算式':farmStart.snap.length?'接着摆':'鸡兔同笼')+ic('go')}
function petInstruction(){
 const n=farmStart.ids.length
 if(n===3)return '5 × 2 ＋ 3 × 4 ＝ 22'
 if(n>3)return '点兔子换回小鸡，一次少 2 条腿。'
 return n?'点小鸡变兔子，一次多 2 条腿。':'点小鸡变兔子。一个点代表一条腿。'
}
function frontFarm(){
 const pets=Array.from({length:8},(_,j)=>btn('pet:'+j,animal(j),'pet','id="pet'+j+'" aria-label="'+petName(j)+'" aria-pressed="'+farmStart.ids.includes(j)+'"')).join('')
 return '<section id="farm" aria-label="鸡兔同笼" data-win="'+(farmStart.ids.length===3)+'">'+landscape+
 '<div class="riddle"><h2>能凑出 <em>22</em> 条腿吗？</h2><p id="farmHint">'+petInstruction()+'</p></div>'+
 btn('restartFarm',ic('reset'),'restart','aria-label="重新摆成 8 只鸡" title="重来"')+
 '<div class="flock" role="group" aria-label="点小鸡换成兔子，再点换回来">'+pets+'</div>'+
 '<div class="farmStrip"><div id="farmCount" role="status" aria-atomic="true">'+totals()+'</div>'+
 btn('open:chicken',farmNext(),'feature','id="farmLesson" aria-label="进入鸡兔同笼互动课"')+'</div></section>'
}
function swapPet(j){
 const a=farmStart.ids
 farmStart.snap.push(a.slice())
 if(farmStart.snap.length>48)farmStart.snap.shift()
 farmStart.last=j
 if(a.includes(j))a.splice(a.indexOf(j),1);else a.push(j)
 updateFarm(j)
}
function resetFarm(){
 farmStart={ids:[],snap:[],last:-1}
 updateFarm()
}
function updateFarm(j){
 const win=farmStart.ids.length===3
 $('farm').dataset.win=String(win)
 $('farmHint').textContent=petInstruction()
 $('farmCount').innerHTML=totals()
 $('farmLesson').innerHTML=farmNext()
 for(let i=0;i<8;i++){
  if(j!=null&&j!==i)continue
  const b=$('pet'+i),rabbit=farmStart.ids.includes(i)
  b.setAttribute('aria-label',petName(i));b.setAttribute('aria-pressed',String(rabbit))
  b.innerHTML=animal(i)+(j==null?'':'<span class="change" aria-hidden="true">'+(rabbit?'＋2':'−2')+'</span>')
 }
}
// A small backdrop, drawn in two pieces so the maths never shrinks with the viewBox.
const landscape=`<div class="meadow" aria-hidden="true">
<svg class="clouds" viewBox="0 0 360 110" fill="#fff" preserveAspectRatio="xMidYMin slice">
 <circle cx="33" cy="35" r="16" fill="#ffcc56"/>
 <path d="M8 55q0-8 10-8c2-15 23-15 26-2q14-3 16 10ZM301 66q2-10 13-8c3-16 24-14 26-1q11-1 12 9Z"/>
</svg>
<svg class="hills" viewBox="0 0 1000 175" preserveAspectRatio="none">
 <path fill="#c2e2c7" d="M0 10Q82 4 207 71T504 90T800 73Q925 2 1000 17V175H0Z"/>
 <path fill="#a5d3a9" d="M0 56Q74 33 186 86T540 88Q694 59 796 80T1000 37V175H0Z"/>
 <path fill="#d9edb3" d="M0 87Q198 61 406 87T748 89T1000 83V175H0Z"/>
 <path fill="#c7e49d" d="M0 117Q121 103 317 136T715 133T1000 116V175H0Z"/>
</svg>
<svg class="mill" viewBox="0 0 240 170" fill="none" stroke-linecap="round" stroke-linejoin="round">
 <path d="M32 32h83c9-10-3-17-13-14C94-7 60-4 58 19 39 13 26 22 32 32Z" fill="#fff"/>
 <path d="M160 49h56c6-4-2-12-10-11-5-17-26-15-29-1-11-3-19 4-17 12Z" fill="#fff"/>
 <g transform="translate(72 85)"><path d="M-14-2H14L23 60H-22Z" fill="#fffbe2"/><path d="M2-3H14L23 60H8Z" fill="#efd9a9"/>
 <path d="M-19 1Q-9-16 0-19Q10-16 20 1Z" fill="#ec7651"/><path d="M-6 60V46a6 6 0 0 1 12 0V60" fill="#775746"/>
 <g class="sails"><path fill="#fffef7" stroke="#d79061" stroke-width="1.7" d="M0 0V-48L13-47 6-12 0-12ZM0 0H48L47 13 12 6 12 0ZM0 0V48L-13 47-6 12 0 12ZM0 0H-48L-47-13-12-6-12 0Z"/><circle r="5" fill="#c76338"/></g></g>
 <path d="M-8 146q9-28 23-9 4-23 22-11 11 1 9 15 20-14 26 9H-8" fill="#64b49a"/>
 <path d="M2 157h63m40 2h33M58 154h26" stroke="#fffce1" stroke-width="5"/>
</svg>
<svg class="orchard" viewBox="0 0 222 170" fill="none" stroke-linecap="round">
 <circle cx="80" cy="37" r="24" fill="#ffce52"/>
 <path d="M15 58h94c-2-14-20-12-25-10-8-25-39-26-44-2-17-4-25 6-25 12Z" fill="#fff"/>
 <path d="M134 137q0-29 19-27c0-22 28-33 39-6q21-13 38 9v25" fill="#65b58f"/>
 <path d="M166 143V72m1 47 16-16m-17 3-16-17" stroke="#937046" stroke-width="6"/>
 <path d="M168 18c31 1 49 48 28 71-12 15-47 20-63 0-18-22 0-72 35-71Z" fill="#57ab78"/>
 <path d="M164 20q-21 1-24 40 6 25 33 21 15-1 18-19-1-38-27-42Z" fill="#7bc47b"/>
 <path d="M154 54q7-9 13 0m8 16q6-8 11 0" stroke="#38986c" stroke-width="4"/>
 <g fill="#ff8950"><circle cx="148" cy="74" r="5"/><circle cx="175" cy="39" r="5"/><circle cx="188" cy="57" r="5"/></g>
 <path d="M134 154h27m40-4h8" stroke="#f9ffd7" stroke-width="5"/>
</svg></div>`
// Render the same clock and can as the corresponding lessons, cropped to the model.
function courseToy(id,title,box){
 const scene=byId.get(id).make(0).draw(0)
 return btn('open:'+id,'<svg viewBox="'+box+'" aria-hidden="true"><defs><clipPath id="toy-'+id+'"><rect width="284" height="260"/></clipPath></defs><g clip-path="url(#toy-'+id+')">'+scene+'</g></svg><span>'+title+'</span>'+ic('next'),'peekLab lessonToy')
}

// A page number is meaningful only within a particular edition. Search offers
// the last book, but never silently opens page 32 of a default publisher.
function pageQuery(value){
 const hit=topicText(value).replace(/\s+/g,'').match(/^(?:([一二三四五六1-6])(?=年级|上|下)(?:年级)?([上下])?(?:册)?)?(?:p\.?|第)?([1-9]\d{0,2})(页)?$/)
 if(!hit||(!hit[4]&&!/p|第/.test(topicText(value))))return null
 return {grade:Number(hit[1])||grades.indexOf(hit[1]),term:hit[2],page:+hit[3]}
}
function pageFinder(hit){
 return '<div class="filterHead"><h2>找第 '+hit.page+' 页</h2>'+btn('reset',ic('back')+'返回','text')+'</div>'+
 '<div class="pageFinder"><label>教材版本<select id="findSeries">'+
 [['pep','人教版 · 人民教育出版社'],...editions.map(e=>[e.id,e.name+' · '+e.publisher])].map(([k,label])=>'<option value="'+k+'">'+esc(label)+'</option>').join('')+
 '</select></label><label>选择册次<select id="findVolume"></select></label>'+
 btn('lookup','查第 '+hit.page+' 页'+ic('go'),'cta')+'</div><p id="findNote" role="status"></p>'
}
function finderChoices(hit,id){
 const books=id==='pep'?Array.from(byVolume.keys(),key=>({key,edition:editionInfo(key)})):seriesById.get(id).books
 return books.filter(({key})=>(!(hit.grade>0)||+key[0]===hit.grade)&&(!hit.term||keyForVolume(key)[1]===(hit.term==='上'?'a':'b')))
  .sort((a,b)=>keyForVolume(a.key).localeCompare(keyForVolume(b.key))||b.key.localeCompare(a.key))
}
function bindPageFinder(hit){
 const series=$('findSeries'),vol=$('findVolume')
 const [id,k]=String(saved.bookRef||'').split('-')
 series.value=seriesById.has(id)?id:'pep'
 function options(){
  const books=finderChoices(hit,series.value)
  const selected=books.find(b=>series.value===id&&b.key===k&&(!returnView?.grade||+k[0]===returnView.grade))||
   books.find(b=>+b.key[0]===returnView?.grade)||books[0]
  vol.innerHTML=books.map(b=>'<option value="'+b.key+'"'+(b===selected?' selected':'')+'>'+volumeName(b.key)+' · '+esc(b.edition)+'</option>').join('')
  vol.onchange=note
  note()
 }
 function note(){
  $('findNote').textContent=series.value==='pep'?'请核对课本封面的出版社和册次。':'按目录起页找单元，请核对课本上的单元名。'
 }
 series.onchange=options;options()
}
function lookupPage(){
 const hit=pageQuery(query),id=$('findSeries').value,k=$('findVolume').value
 if(!hit||!k)return
 const n=hit.page
 if(id==='pep'){
  if(byVolume.get(k)?.has(n)){goBook(k+'-'+n);return}
 }else{
  const book=seriesById.get(id)?.books.find(b=>b.key===k)
  const index=book?.units.findIndex(([start],i,all)=>start===n||start>0&&start<n&&n<all[i+1]?.[0])
  if(index>=0){
   const ref=id+'-'+k+'-'+index
   guidePage={key:'guide-'+ref,page:n,start:book.units[index][0]}
   goGuide(ref);return
  }
 }
 $('findNote').textContent='这一册没有核实第 '+n+' 页。请核对册次，或点「按课本找」选单元。'
}
