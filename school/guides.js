// School edition IDs are stable. A unit reference opens a shared activity,
// never a People's Education Press page from a different publisher.
const editions=/*EDITIONS*/[]
const seriesById=new Map(editions.map(e=>[e.id,e]))
const indexedTopics=new Map()
const labByKey=new Map(playIndex.map(q=>[q.id,q]))
function indexTopic(id,n,term,ref){
 if(!indexedTopics.has(id))indexedTopics.set(id,{levels:new Set(),terms:new Set(),refs:[]})
 const g=indexedTopics.get(id)
 g.levels.add(n)
 if(term)g.terms.add(term)
 if(ref)g.refs.push(ref)
}
for(const m of all){
 indexTopic(m.id,m.grade)
 for(const [key,rows] of bySkill.get(m.id)||[]){
  if(rows.some(r=>r[3]===m.title))indexTopic(m.id,+key[0])
 }
}
for(const q of playIndex)indexTopic('play:'+q.id,q.grade)
for(const e of editions)for(const b of e.books)b.units.forEach(([start,title,ids],i)=>{
 const key=e.id+'-'+b.key+'-'+i
 for(const id of ids){
  if(!indexedTopics.has(id))throw Error('Unknown activity '+id+' in '+key)
  indexTopic(id,+b.key[0],title,{key,book:b.key,label:e.name+' · '+volumeName(b.key)+(e.books.some(v=>v.key===counterpart(b.key))?(revisedVolume(b.key)?' 新版':' 旧版'):''),title})
 }
})
const gradeOK=(m,n)=>!n||indexedTopics.get(m.id).levels.has(n)
const gradeTerms=g=>[...g.levels].map(n=>gradeName(n)+' '+n+'年级').join(' ')
// Keep exact terms and add compact spellings within a title, never across unrelated activities.
function topicText(s){
 return String(s).normalize('NFKC').toLowerCase().replace(/圆柱体(?=的|展|侧|表|$)/g,'圆柱')
}
function topicIndex(words){
 const raw=words.map(topicText)
 return raw.concat(raw.map(w=>w.replace(/的|\s/g,''))).join(' ')
}
function matchWords(haystack,words){
 return words.every(w=>haystack.includes(w)||(w.includes('的')&&/[^的]/.test(w)&&haystack.includes(w.replaceAll('的',''))))
}
const lessonSearch=new Map(all.map(m=>{
 const g=indexedTopics.get(m.id)
 return [m.id,topicIndex([m.title,m.domain,...m.tags.split(/\s+/),gradeTerms(g),...g.terms,...(m.id==='g-cylinder-wall'?['圆柱展开图','圆柱侧面展开图','圆柱的展开','展开圆柱','圆柱展开后是什么形状']:[])])]
}))
for(const q of playIndex){
 const g=indexedTopics.get('play:'+q.id)
 q.terms.push(gradeTerms(g),...g.terms)
 q.keywords=topicIndex([q.a.title,q.a.goal,gradeName(q.grade),q.grade+'年级',...q.terms])
}
function topicalLevel(id,original){
 return query.trim()||indexedTopics.get(id).levels.size>1?'':gradeName(Number(paper.dataset.level)||original)+'　/　'
}
function relatedTexts(id){
 const extra=indexedTopics.get(id)?.refs||[]
 if(!extra.length)return ''
 return '<details class="refs"><summary>其他教材里的相关单元</summary><div>'+
 extra.map(ref=>btn('guide:'+ref.key,esc(ref.label)+' · '+esc(ref.title)+ic('go'),'seeBook')).join('')+'</div></details>'
}
const subjectAliases={
 '分一分':'分类与整理','整理和分类':'分类与整理','分类和整理':'分类与整理',
 '认钟':'钟表','认钟表':'钟表','看钟':'钟表','看时间':'钟表','认识时钟':'钟表','拨指针':'钟表','拨钟':'钟表','钟面':'钟表',
 '鸡和兔子':'鸡兔同笼','鸡兔问题':'鸡兔同笼','鸡兔':'鸡兔同笼','圆柱展开':'圆柱的侧面积','圆柱侧面展开':'圆柱的侧面积','凑成十':'凑十'
}
function searchTerms(q){
 return topicText(q.trim()).replace(/([一二三四五六1-6]年级)/g,' $1 ').split(/\s+/).filter(Boolean).map(w=>Object.hasOwn(subjectAliases,w)?subjectAliases[w]:w)
}
function goGuide(ref){
 const hash='#guide-'+ref
 if(location.hash.startsWith('#book-')||location.hash.startsWith('#guide-')){
  history.replaceState(null,'',hash);route()
 }else location.hash=hash
}
function keyForVolume(k){return k[0]+('ac'.includes(k[1])?'a':'b')}
function rememberSeries(ref){
 if(saved.bookRef!==ref){saved.bookRef=ref;save()}
}
function bookHome(){
 const raw=String(saved.bookRef||''),[id,k,i]=raw.split('-')
 const list=seriesById.get(id)?.books
 const b=list?.find(b=>b.key===k)
 if(!b||!b.units[i]){
  if(id==='pep'&&byVolume.get(k)?.has(+i)&&(!grade||+k[0]===grade))return goBook(k+'-'+i)
  return goBook(bookChoice())
 }
 if(!grade||grade===+k[0])return goGuide(raw)
 const volume=list.find(b=>b.key===grade+'c')||list.find(b=>grade===+b.key[0])
 if(volume)return goGuide(id+'-'+volume.key+'-0')
 goGuide(raw)
}
function seriesMenu(id){
 const option=(code,label)=>'<option value="'+esc(code)+'"'+(code===id?' selected':'')+'>'+esc(label)+'</option>'
 return '<div class="bookSeries"><label for="series">教材版本</label><select id="series">'+option('pep','人教版 · 人民教育出版社')+
 editions.map(e=>option(e.id,e.name+' · '+e.publisher)).join('')+option('other','其他版本或不确定')+'</select></div>'
}
function bindSeries(k){
 $('series').onchange=e=>{
  const id=e.target.value, match=keyForVolume(k)
  if(id==='other'){findByTopic();return}
  if(id==='pep'){
   const vol=primaryVolumes().find(a=>keyForVolume(a)===match)
   goBook(vol+'-'+firstLeaf(vol),true);return
  }
  const list=seriesById.get(id).books
  const dest=list.find(b=>b.key===match[0]+(match[1]==='a'?'c':'d'))||list.find(b=>b.key===match)||list[0]
  goGuide(id+'-'+dest.key+'-0')
 }
}
function chooseUnit(book,idx){
 return '<select id="unitPick" aria-label="选择单元">'+book.units.map(([n,t],j)=>'<option value="'+j+'"'+(j===idx?' selected':'')+'>'+esc(t)+(n?' · '+n+' 页起':'')+'</option>').join('')+'</select>'
}
function renderGuide(hash){
 setLevel(levelFromBook('#'+hash))
 const [,id,k,unit]=hash.split('-'),series=seriesById.get(id)
 const book=series?.books.find(b=>b.key===k)
 const index=Number(unit)
 if(!book||!Number.isInteger(index)||!book.units[index]){
  paper.className='library volumes'
  paper.innerHTML='<h1>没找到这一册</h1>'+btn('topic','搜知识点','text')+btn('unbook','回到目录','text')
  return
 }
 const [start,title,items]=book.units[index],ref=[id,k,index].join('-')
 rememberSeries(ref);bookReturn='';fromHome=false
 const turn=(i,label)=>btn('guide:'+id+'-'+k+'-'+i,label,'bookSide',book.units[i]?'':'disabled')
 const options=series.books.slice().sort((a,b)=>keyForVolume(a.key).localeCompare(keyForVolume(b.key))||b.key.localeCompare(a.key)).map(b=>'<option value="'+b.key+'"'+(b.key===k?' selected':'')+'>'+volumeName(b.key)+(series.books.some(v=>v.key===counterpart(b.key))?(revisedVolume(b.key)?' 新版':' 旧版'):'')+'</option>').join('')
 const pages=book.units.map(u=>u[0])
 const canLocate=pages.length>0&&pages.every((n,i)=>Number.isInteger(n)&&n>0&&(!i||n>pages[i-1]))
 const rows=items.map(key=>{
  const lab=key.startsWith('play:'),model=lab?labByKey.get(key.slice(5)):byId.get(key)
  const name=lab?model.a.title:model.title
  const sym=lab?'↔':letter(model.domain)
  return btn((lab?'playlab:':'open:')+model.id,'<span class="symbol t'+(lab?2:doms.indexOf(model.domain))+'">'+sym+'</span><span>'+esc(name)+'</span>'+ic(lab?'play':'next'),'entry pageEntry')
 }).join('')
 document.title=series.name+' · '+volumeName(k)+' · '+title+' · 会动的算式'
 paper.className='library volumes'
 paper.innerHTML='<div class="topline">'+btn('unbook',ic('back')+'返回找课','text')+btn('topic',ic('search')+'搜知识点','otherBook')+'</div>'+
 '<div class="cap"><h1>按课本找</h1></div>'+seriesMenu(id)+
 '<div class="seriesInfo">'+esc(book.edition)+'<br>目录开头是「'+esc(book.units[0][1])+'」</div>'+
 '<div class="bookPick"><select id="volume" aria-label="选择分册">'+options+'</select>'+chooseUnit(book,index)+'</div>'+
 '<div class="bookTurn guideTurn">'+turn(index-1,'上一项')+(canLocate?'<form id="jumpPage"><label>第 <input type="text" inputmode="numeric" aria-label="课本页码" maxlength="3" id="leaf" value="'+start+'"> 页</label><button type="submit">查单元</button></form>':'<span>第 '+(index+1)+' / '+pages.length+' 项</span>')+turn(index+1,'下一项')+'</div>'+
 '<p id="pageNote" role="status">'+(canLocate?'按目录起页查单元。书上顺序不同，可按知识点找。':'这册请按单元名找，未核实完整页码。')+'</p>'+
 '<section class="lessonGroup"><small>'+esc(series.name)+' · '+volumeName(k)+(start?' · 第 '+start+' 页起':'')+'</small><h2>'+esc(title)+'</h2>'+
 (rows?'<p class="guideHint">本单元相关动画</p><div class="rows">'+rows+'</div>':'<p>暂时没有对应动画。试试搜这节课里的数学词语。</p>')+'</section>'+
 '<div class="altBook">和书上对不上？'+btn('topic','按知识点找'+ic('go'),'otherBook')+'</div>'
 bindSeries(k)
 $('volume').onchange=e=>goGuide(id+'-'+e.target.value+'-0')
 $('unitPick').onchange=e=>goGuide(id+'-'+k+'-'+e.target.value)
 if(canLocate){
  $('leaf').onfocus=e=>e.target.select()
  $('jumpPage').onsubmit=e=>{
   e.preventDefault()
   const raw=$('leaf').value.trim(),num=Number(raw)
   const hit=pages.findIndex((n,i)=>n===num||n<num&&num<pages[i+1])
   if(!/^\d{1,3}$/.test(raw)||hit<0){
    $('pageNote').className='pageError'
    $('pageNote').textContent='这页未核实，请直接选书上的单元。'
    return
   }
   const dest=id+'-'+k+'-'+hit
   guidePage={key:'guide-'+dest,page:num,start:pages[hit]}
   goGuide(dest)
  }
 }
 window.scrollTo(0,0)
}
