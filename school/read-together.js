// Each diagram is tied to an existing problem generator. No pasted homework,
// network, free-text analysis or student profiles.
const readingIds=['p-pick-op','p-filter','r-ceil','p-sumdiff','p-original','r-floor']
const storyNames=['摆珠子','折纸船','装糖果','排队','分糖果']
function readStory(id,m,swap=false){
 if(!readingIds.includes(id))return null
 const raw=m.exerciseQ||m.q
 const num=(raw.match(/\d+/g)||[]).map(Number)
 const [a,b,c]=num
 let story
 if(id==='p-pick-op'){
  const groups=raw.includes('每排')!==swap
  story={
   kind:'beads',a,b,variant:groups,question:groups?a+' 排，每排 '+b+' 颗，一共有几颗珠子？':'一排 '+a+' 颗，另一排 '+b+' 颗，一共有几颗珠子？',
   focus:groups?['排，每排']:['一排','另一排'],ask:'哪幅图摆对了？',labels:[a+' 排，每排 '+b+' 颗','两排，分别是 '+a+' 颗和 '+b+' 颗'],
   clue:groups?'再看第一个数。'+a+' 说的是有几排，每一排都要摆 '+b+' 颗。':'再看看“另一排”。这里一共两排，'+a+' 说的是第一排有几颗。',
   reason:groups?'每一排都一样多，有 '+a+' 个 '+b+'。':'两排各有各的颗数，把这两部分合起来。',
   ops:[a+' × '+b,a+' ＋ '+b],opHelp:groups?'把每排的 '+b+' 颗重复 '+a+' 次，可以用乘法。':'把第一排和另一排接起来，用加法。',
   result:groups?a*b:a+b,unit:'颗',calchelp:groups?'按排数，数好一排，再添一排。':'先从第一排的颗数开始，再接着数第二排。',
   contrast:'两个数没有变。一个在说“几排”，一个在说“几颗”。'}
 }else if(id==='p-filter'){
  const boats=!swap
  story={kind:'boats',a,b,c,variant:boats,
   question:a+' 人一起折纸船。共要折 '+b+' 只，已经折好 '+c+' 只，'+(boats?'还要折几只？':'又来了 2 人，现在一共几人？'),
   focus:boats?['还要折几只']:['又来了 2 人','一共几人'],ask:'这道题要用到哪两个数？',labels:[b+' 只和 '+c+' 只',a+' 人和 2 人'],
   clue:boats?'题目问还差几只船。数一数人，能知道还少几只船吗？':'这回问“几人”。船有多少只会改变人数吗？',
   reason:boats?'要折的船里，有些折好了，剩下的才是还要折的。':'把原来的人和新来的人合在一起。',
   ops:[b+' － '+c,a+' ＋ 2'],opHelp:boats?'从要折的总数里拿走已经折好的部分。':'人在增加。新来的两个人也算进去。',
   result:boats?b-c:a+2,unit:boats?'只':'人',calchelp:boats?'从折好的 '+c+' 只接着往后数，数到 '+b+' 为止。':'从 '+a+' 开始，再往后数两下。',
   contrast:'同一件事，问船就找船的数量，问人就找人数。'}
  if(boats)story.labels[1]=a+' 人和 '+b+' 只'
  if(boats)story.ops[1]=b+' － '+a
 }else if(id==='p-sumdiff'){
  const more=raw.includes('比第一队多'),total=!swap,sign=more?'＋':'－',t=more?a+b:a-b
  story={kind:'teams',a,b,more,variant:total,question:'第一队 '+a+' 人，第二队比第一队'+(more?'多':'少')+' '+b+' 人。'+(total?'两队共有多少人？':'第二队有多少人？'),
   focus:[more?'多':'少',total?'两队共':'第二队有'],ask:'问号应该放在哪里？',labels:['两队合起来','只放在第二队'],
   clue:total?'读一遍最后一句。只数第二队，第一队的人算进去了吗？':'这次问的是第二队，第一队只帮我们作比较。',
   reason:'第二队比第一队'+(more?'多':'少')+' '+b+' 人。'+(total?'求出第二队以后，还要加上第一队。':'知道第二队的人数就可以停了。'),
   ops:[a+' ＋ ('+a+' '+sign+' '+b+')',a+' '+sign+' '+b],
   opHelp:total?'只算出第二队还差一步。要把两队都算进去。':'第一队只用来找第二队，不用再加一次。',
   result:total?a+t:t,unit:'人',calchelp:total?'先算小括号，得到第二队的人数，再加第一队的 '+a+' 人。':'从 '+a+' 开始，往'+(more?'后':'前')+'数 '+b+' 个数。',
   contrast:'第二队有 '+t+' 人，两队合起来是 '+a+' ＋ '+t+' ＝ '+(a+t)+' 人。问哪一个，就答哪一个。'}
 }else if(id==='p-original'){
  const original=!swap
  story={kind:'give',a,b,variant:original,question:original?raw:'送出 '+a+' 颗糖后还剩 '+b+' 颗。现在比原来少几颗？',
   focus:original?['送出','还剩','原来']:['比原来少'],ask:'问号要把哪些糖圈起来？',labels:['两部分都圈','只圈送出的糖'],
   clue:original?'想想还没送的时候，送出去的糖在谁手里？':'现在手里没了哪一份？看看送出去的那一排。',
   reason:original?'还原到送糖之前，把送出的和剩下的合起来。':'送出去的那一份，就是比原来少的颗数。',
   ops:[a+' ＋ '+b,'只数 '+a+' 颗'],opHelp:original?'送之前的糖包括两部分。':'这里问少了几颗，不用求总数。',result:original?a+b:a,unit:'颗',calchelp:'一颗一颗数圈里的糖。',
   contrast:'找原来有的要把两份合起来，问少了几颗就只看送出去的那份。'}
 }else{
  const all=(id==='r-ceil')!==swap,q=Math.floor(b/a),rest=b%a
  if(!rest)return null
  story={kind:'boxes',a,b,q,rest,variant:all,question:!swap?raw:'有 '+b+' 颗糖，每盒最多装 '+a+' 颗。'+(all?'全部装下，至少要几个盒子？':'最多能装满几个盒子？'),
   focus:all?['全部','至少']:['装满'],ask:'最后没装满的这一盒，算进去吗？',labels:['算，还得用它','不算，只数满盒'],
   clue:all?'最后几颗糖也要有盒子装，能把它们留在桌上吗？':'看“装满”两个字。最后一盒还有空位，也能叫满盒吗？',
   reason:all?'余下的糖也要带走，所以没装满的盒子也要数。':'只数每格都装了糖的盒子。没满的那盒不算。',
   ops:[b+' ÷ '+a,b+' － '+a],opFirst:true,opHelp:'减去一盒的颗数，只知道还剩几颗。要找一共有几组，用除法。',
   result:all?q+1:q,unit:'盒',calchelp:'一盒装 '+a+' 颗。先数填满的盒子，再看题目要不要数最后那盒。',contrast:b+' 颗糖能装满 '+q+' 盒，还剩 '+rest+' 颗。全部装下要 '+(q+1)+' 盒，只数装满的有 '+q+' 盒。'}
 }
 if(!swap&&story.result!==Number(m.a))return null
 return story
}
function readArt(s,first,animate=false){
 const {a,b,c}=s,ink='#292952',blue='#4155c9',teal='#0c796a',red='#c95624'
 const txt=(x,y,t,size=20,color=ink)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-size="'+size+'" font-weight="650">'+t+'</text>'
 const rect=(x,y,w,h,color,border='none',r=6)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+color+'" stroke="'+border+'" stroke-width="2.5" rx="'+r+'"/>'
 const pack=(i,art)=>'<g class="readPiece" style="--delay:'+Math.min(i*38,520)+'ms">'+art+'</g>'
 const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const bead=(x,y,color,r=8)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'"/><circle cx="'+(x-2)+'" cy="'+(y-3)+'" r="'+r*.28+'" fill="#fff" opacity=".7"/>'
 let art=''
 if(s.kind==='beads'){
  const rows=first?Array(a).fill(b):[a,b],gap=Math.min(23,105/rows.length)
  art=rows.map((n,j)=>{const y=65+(j-(rows.length-1)/2)*gap
   return pack(j,rect(110-11*n,y-gap*.48,n*22,gap*.96,'#fff',j%2?'#aacee8':'#ffe1ae')+rep(n,i=>bead(110+(i-(n-1)/2)*22,y,j%2?blue:red,Math.min(8,gap*.38))))}).join('')
 }else if(s.kind==='boats'){
  if(first){
   const n=Math.ceil(b/2)
   art=rep(b,i=>{const x=110+(i%n-(n-1)/2)*24,y=Math.floor(i/n)*37+34
    return pack(i,'<path d="M'+(x-11)+' '+y+'h22l-5 9H'+(x-6)+'z" fill="'+(i<c?teal:'#fff')+'" stroke="'+teal+'" stroke-width="1.5"/><path d="M'+x+' '+y+'v-12l9 10h-9" fill="'+(i<c?'#f2974d':'#cdcde7')+'"/>')})+txt(110,115,'已折 '+c+' 只',19,teal)
  }else{
   const n=s.variant?a:a+2
   art=rep(n,i=>{const x=110+(i-(n-1)/2)*24
    return pack(i,rect(x-9,39,18,22,i<a?blue:red)+bead(x,27,'#e98650',10))})
   if(s.variant)art+=pack(n,'<path d="M56 95h42l-8 14H64z" fill="'+teal+'"/><path d="M76 94V70l19 24z" fill="#f2974d"/>')+txt(138,105,'× '+b,24)
   else art+=txt(110,101,'原来的和新来的',22)
  }
 }else if(s.kind==='teams'){
  const t=s.more?a+b:a-b,w=138/Math.max(a,t)
  art=rect(15,16,a*w,30,'#96c2ff')+txt(15+a*w/2,38,a+' 人',18)+rect(15,68,t*w,30,'#81dabe')+rect(15+Math.min(t,a)*w,68,b*w,30,s.more?'#ffc861':'#fff3ee',red)+txt(15+(Math.min(t,a)+b/2)*w,90,b,16,ink)
  if(first)art+=pack(1,'<path d="M168 14h11v83h-11" fill="none" stroke="'+blue+'" stroke-width="4"/>'+txt(196,67,'?',26,blue))
  else art+=pack(1,txt(15+t*w/2,90,'?',24,blue))
 }else if(s.kind==='give'){
  const n=Math.max(a,b),step=Math.min(21,178/n)
  art=rect(10,8,200,first?114:59,'#e7faf2',teal,13)+[a,b].map((n,j)=>rep(n,i=>pack(i,bead(110+(i-(n-1)/2)*step,38+j*51,j?teal:red)))).join('')
 }else{
  const n=s.q+1,cols=Math.min(3,n),width=202/cols
  art=rep(n,j=>{const x=9+(j%cols)*width,y=13+Math.floor(j/cols)*53,last=j===n-1
    return pack(j,rect(x+2,y,width-6,46,last&&!first?'#e8ebf2':'#fff7d4',last&&!first?'#c4c9d9':teal,7)+rep(a,i=>bead(x+width/2+(i%3-1)*15,y+15+Math.floor(i/3)*16,last&&i>=s.rest?'#e7eaf0':last?red:blue,6))+(last&&!first?'<path d="M'+(x+6)+' '+(y+41)+'l'+(width-14)+' -34" stroke="#80382a" stroke-width="3"/>':''))})
 }
 return '<svg viewBox="0 0 220 130" aria-hidden="true" class="'+(animate?'readingMotion':'')+'">'+art+'</svg>'
}

// Match the repeating sets in pep12.js and relations.js. An alternate
// question about the same picture is a separate problem.
const storyCounts=[4,4,3,4,4]
function storyAt(index,n,swap){
 const id=readingIds[index]
 return readStory(id,byId.get(id).make(n),swap)
}
function storyRecord(index,n,swap){
 if(!Number.isInteger(index)||index<0||index>=storyNames.length||
    !Number.isSafeInteger(n)||n<0||typeof swap!=='boolean')return null
 const trial=n%storyCounts[index],story=storyAt(index,trial,swap)
 if(!story)return null
 return storyEntry(index,trial,swap,story)
}
function storyEntry(index,trial,swap,story){
 return {id:'books-15',key:'story-'+index+'-'+trial+'-'+Number(swap),kind:'story',trial,params:{index,swap},q:story.question}
}
function storyVariant(index,n,swap){
 const current=storyAt(index,n,swap)
 for(let k=1;k<storyCounts[index];k++){
  const next=(n+k)%storyCounts[index],candidate=storyAt(index,next,swap)
  // Some sets alternate between addition and multiplication, or more and less.
  if(candidate.variant===current.variant&&candidate.more===current.more&&candidate.result!==current.result)return next
 }
 return n
}

function readingLab(host,lesson=null){
 let index=0,n=0,swap=false,stage=0,s,firstTry,helped,order,completed,reviewQuestion
 const inline=!!lesson,launch=inline?null:retryLaunch
 let originalKey='',record
 if(launch?.record?.kind==='story'){
  const r=launch.record
  const source=storyRecord(r.params?.index,r.trial,r.params?.swap)
  if(source&&r.key===source.key&&r.q===source.q){
   index=source.params.index;swap=source.params.swap
   n=launch.variant?storyVariant(index,source.trial,swap):source.trial
   if(n!==source.trial)originalKey=source.key
  }
 }else if(!inline&&typeof trainStory!=='undefined'&&trainStory){
  index=2;swap=trainStory.full;trainStory=null
 }else if(!inline&&!playHome&&typeof query==='string'){
  const named=storyNames.indexOf(query.trim())
  if(named>=0)index=named
 }else if(!inline&&playHome){
  const [kind,book,v,i]=playHome.slice(1).split('-')
  const ids=kind==='book'?(byVolume.get(book)?.get(+v)||[]).flatMap(r=>r[5]):kind==='guide'?seriesById.get(book)?.books.find(b=>b.key===v)?.units[+i]?.[2]||[]:[]
  const target=ids.find(id=>readingIds.includes(id))
  if(target){index=target==='r-floor'?2:readingIds.indexOf(target);swap=target==='r-floor'}
 }
 host.classList.add('readLab')
 host.innerHTML=(inline?'':'<nav class="storyTabs" aria-label="选一个故事">'+storyNames.map((name,i)=>'<button type="button" data-story="'+i+'">'+name+'</button>').join('')+'</nav>')+
 '<div class="storySheet"><div class="readProgress"></div><p class="storyText"></p><div class="readChoices"></div><div class="readNote" role="status"></div><small class="readSaved" role="status" hidden></small><div class="readFoot"></div></div>'
 const inHost=s=>host.querySelector(s)
 const note=inHost('.readNote'),choices=inHost('.readChoices'),question=inHost('.storyText'),foot=inHost('.readFoot')
 const button=(k,value,body)=>'<button type="button" data-read-'+k+'="'+value+'">'+body+'</button>'
 const savedNote=inHost('.readSaved')
 function rememberMiss(step){
  if(inline)return
  saveRetry(record,step)
  savedNote.hidden=false
  savedNote.textContent=retryLocal?'已加入「再练一次」，随时可以回来试。':'已加入「再练一次」，关掉这页可能会丢失。'
 }
 function begin(fresh){
  if(!inline)n%=storyCounts[index]
  s=inline?readStory(lesson.id,lesson.m):storyAt(index,n,swap)
  if(!s)throw Error('题目和读题图不匹配 '+(inline?lesson.id:readingIds[index]))
  record=inline?null:storyEntry(index,n,swap,s)
  savedNote.hidden=true
  if(fresh)completed=new Set()
  reviewQuestion=false
  firstTry=[];helped=false;stage=0;order=[Math.random()<.5,Math.random()<.5]
  host.querySelectorAll('[data-story]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.story===index)))
  render()
 }
 function tell(text,state=''){
  note.textContent=text;note.className='readNote '+state
 }
 function highlight(){
  let html=esc(s.question)
  for(const token of s.focus)html=html.replace(token,'<mark>'+esc(token)+'</mark>')
  question.innerHTML=html
 }
 function render(){
  const win=stage===3
  inHost('.readProgress').innerHTML=['读题','列式','计算'].map((word,i)=>'<span class="'+(stage===i?'current':stage>i?'solved':'')+'">'+(i<stage?'✓ ':i+1+' ')+word+'</span>').join('')
  question.textContent=s.question
  if(stage>0)highlight()
  tell('')
  const pic=readArt(s,s.variant,true)
  let body=''
  if(stage===0||stage===1){
   const first=order[stage],diagram=stage===0
   const title=diagram?s.ask:s.kind==='boxes'?'先找能装满几盒，怎么算？':'哪个算式能回答问题？'
   body=(diagram?(s.kind==='give'?'<p class="readKey">上排是送出的糖，下排是剩下的糖。</p>':''):'<div class="storyPic">'+pic+'<p>'+esc(s.reason)+'</p></div>')+
     '<h3>'+title+'</h3><div class="readPair'+(!diagram?' readOp':'')+'">'+[first,!first].map(flag=>button('pick',Number(flag),(diagram?readArt(s,flag):'')+'<span>'+esc((diagram?s.labels:s.ops)[flag?0:1])+'</span>')).join('')+'</div>'
  }else{
   const boxes=s.kind==='boxes'
   const formula=boxes?s.b+' ÷ '+s.a+' ＝ '+s.q+' 余 '+s.rest+'，'+(s.variant?'还要再开一盒。':'只数满盒。'):s.ops[s.variant?0:1]
   body='<div class="storyPic">'+pic+'<p>'+esc(s.reason)+'</p></div>'
   if(!win){
    body+='<h3>算一算，回答刚才的问题。</h3><form class="readCalc">'
    if(boxes)body+='<label>'+s.b+' ÷ '+s.a+' ＝ <input inputmode="numeric" aria-label="能装满的盒数" maxlength="2" data-full> 余 <input aria-label="余下几颗" inputmode="numeric" maxlength="2" data-left></label>'
    body+='<label>'+(boxes?s.variant?'至少要':'最多装满':s.kind==='give'&&!s.variant?'少了':esc(formula)+' ＝ ')+' <input autocomplete="off" inputmode="numeric" maxlength="3" data-final aria-label="最后的答案"> '+s.unit+'</label><button type="submit">检查一下</button></form>'
   }else{
    body+='<div class="readWin">'+(boxes?formula+'<br>':s.kind==='give'&&!s.variant?'少了 ':esc(formula)+' ＝ ')+s.result+' '+s.unit+'</div>'
    if(completed.size===2)body+='<p class="readCompare">'+esc(s.contrast)+'</p>'
   }
  }
  choices.innerHTML=body
  if(stage===2){
   const form=inHost('form'),fields=[...form.querySelectorAll('input')]
   form.onsubmit=check
   fields.forEach((field,i)=>{
    field.oninput=()=>field.removeAttribute('aria-invalid')
    field.setAttribute('enterkeyhint',fields[i+1]?'next':'done')
    field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&fields[i+1]){e.preventDefault();fields[i+1].focus()}}
   })
  }
  if(win){
   const retry=firstTry.map((good,i)=>good?'':['读题','列式','计算'][i]).filter(Boolean)
   tell(reviewQuestion?'这次先算出了中间的数，又回头核对了问题。现在答对了。':retry.length?'这次在「'+retry.join('」「')+'」又试了一次。现在做对了！':helped?'跟着标记读清了题，也算对了。':'题意、算式和计算都对上了！','good')
  }
  foot.innerHTML=stage===0?button('hint','','帮我圈重点'):''
  if(inline)foot.innerHTML+=button('close','',win?'回练习填答案':'回到练习')
  else{
   if(win)foot.innerHTML+=button('swap','',completed.size===2?'回看另一题':['beads','boats'].includes(s.kind)?'换个说法试试':'换个问法试试')
   if(stage!==1)foot.innerHTML+=button('new','','换一组数')
  }
 }
 function response(correct,feedback,valid=true){
  if(firstTry[stage]==null)firstTry[stage]=correct
  if(!correct){
   if(valid)rememberMiss(['读题','列式','计算'][stage])
   highlight();tell(feedback,'retry');return
  }
  stage++
  if(stage===3){
   completed.add(s.variant)
   if(!inline){
    const independent=!helped&&!reviewQuestion&&firstTry.every(Boolean)
    passRetry(record.key,independent)
    if(originalKey)passRetry(originalKey,independent)
   }
  }
  render()
 }
 function check(e){
  e.preventDefault()
  const items=[...(s.kind==='boxes'?[['[data-full]',s.q,'先数装满的盒子，每盒都有 '+s.a+' 颗。'],['[data-left]',s.rest,'先算满盒里一共有几颗，再从 '+s.b+' 颗里减掉它们。']]:[]),['[data-final]',s.result,s.calchelp]]
  const complete=items.every(([key])=>/^\d+$/.test(inHost(key).value.normalize('NFKC').trim()))
  for(const [key,val,hint] of items){
   const input=inHost(key),raw=input.value.normalize('NFKC').trim()
   if(!/^\d+$/.test(raw)){tell('这里填一个整数，再检查。','retry');input.focus();return}
   if(+raw!==val){
    input.setAttribute('aria-invalid','true')
    if(key==='[data-final]'&&s.kind==='boxes'){
     if(firstTry[stage]==null)firstTry[stage]=true
     reviewQuestion=true
     rememberMiss('看问法')
     tell('除法算对了。再看问的是“全部装下”还是“装满”。'+s.reason,'retry')
    }else if(key==='[data-final]'&&s.kind==='teams'&&s.variant&&+raw===s.result-s.a){
     reviewQuestion=true
     rememberMiss('看问法')
     tell('你算出了第二队的人数。题目问两队一共，还要加上第一队。','retry')
    }else response(false,'图和算式都选对了，再看看计算。'+hint,complete)
    input.focus();input.select();return
   }
   input.removeAttribute('aria-invalid')
  }
  response(true)
 }
 host.onclick=e=>{
  const b=e.target.closest('button')
  if(!b||!host.contains(b))return
  const d=b.dataset
  if(d.story!=null||d.readNew!=null||d.readSwap!=null)originalKey=''
  if(d.story!=null){index=+d.story;swap=false;n=0;begin(true)}
  else if(d.readPick!=null&&stage<2){
   const correct=!!+d.readPick===(stage===0?s.variant:(s.opFirst??s.variant))
   if(!correct)b.classList.add('readMiss')
   response(correct,stage===0?s.clue:s.opHelp)
  }else if(d.readHint!=null){helped=true;highlight();tell(s.clue)}
  else if(d.readNew!=null){n++;swap=false;begin(true)}
  else if(d.readSwap!=null){swap=!swap;begin(false)}
  else if(d.readClose!=null){
   const box=host.closest('details');box.open=false
   if(stage===3&&$('answer'))$('answer').focus()
   else box.scrollIntoView({block:'nearest'})
  }
 }
 begin(true)
}
function readingHelper(e){
 if(!readStory(cur.id,e))return
 const help=document.createElement('details')
 help.className='readHelper'
 help.innerHTML='<summary>题目没看懂？一起读一遍</summary><div></div>'
 $('body').querySelector('h2.question').after(help)
 const id=cur.id
 help.ontoggle=()=>{
  if(!help.open||!help.isConnected)return
  state.usedHint=true
  if(!help.lastElementChild.childElementCount)readingLab(help.lastElementChild,{id,m:e})
  help.scrollIntoView({block:'start'})
 }
}

function familyTools(){
 const activity=(id,title,prompt)=>btn('playlab:books-'+id,storyArt(id===14)+'<span class="storyName"><b>'+title+'</b><small>'+prompt+'</small></span>'+ic('next'),'storyStart')
 return '<div class="familyTools">'+activity(14,'身体上的尺子','同一条彩带，换个人量，次数会变吗？')+activity(15,'一起读题','“有 4 排”和“有 4 颗”，图该怎么画？')+'</div>'
}
function readerActivity(k,page,refs){
 const measure=k==='2c'&&(page===55||page>=68&&page<=72)||k==='2a'&&[2,8,88,89].includes(page)
 if(measure)return btn('playlab:books-14',(k==='2c'&&page===72?'走两脚，古人怎么数？':'我来量 · 一拃、一脚、一步、一庹')+ic('go'),'storyStart')
 const target=refs.flatMap(row=>row[5]).find(id=>readingIds.includes(id))
 if(target)return btn('playlab:books-15','一起读题 · '+storyNames[target==='r-floor'?2:readingIds.indexOf(target)]+ic('go'),'storyStart')
 return ''
}
