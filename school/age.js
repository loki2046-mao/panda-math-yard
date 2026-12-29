// A shared exercise can belong to different textbook years. Only the active
// route may choose the presentation; saved book history is not a child's age.
function setLevel(n=0){
 n=Number.isInteger(n)&&n>=1&&n<=6?n:0
 paper.dataset.level=String(n)
 paper.dataset.band=!n?'all':n<3?'junior':n<5?'middle':'senior'
 return n
}
function searchLevel(){
 const hit=topicText(query).match(/([一二三四五六1-6])年级/)?.[1]
 return hit?Number(hit)||grades.indexOf(hit):0
}
function levelFromBook(hash){
 return Number(/^#(?:book-|guide-[a-z]+-)([1-6])[a-d]-/.exec(hash||'')?.[1])||0
}
function setActivityLevel(id,fallback,via){
 const fromBook=levelFromBook(via),picked=searchLevel()||grade
 const context=indexedTopics.get(id)?.levels.has(picked)?picked:0
 const record=mode&&byId.has(id)?courseRecordLevel(id):0
 return setLevel((retryLaunch&&retryRecordLevel(retryLaunch.record))||fromBook||record||context||fallback)
}
function gradeTabs(){
 return '<nav id="grades" aria-label="按年级">'+grades.slice(1).map((name,j)=>{
   const n=j+1
   return btn('grade:'+n,'<strong>'+n+'</strong><span>年级</span>',grade===n?'on':'','aria-label="'+name+'年级" aria-pressed="'+(grade===n)+'"')
 }).join('')+'</nav>'
}
const openers={
 1:{id:'n-bridge',title:'再来几只就坐满了？',line:'点一下，让一只小怪兽坐上车。',after:'从 5 只里请了 2 只上车，还剩 3 只。',compare:'哪两颗红珠帮 8 凑成了 10？',action:'再坐一只',max:2},
 3:{id:'p-3-same-area',title:'同样 6 块，怎么围更短？',line:'把黄点拖到左下方，看看红色外框。',after:'黄点往右上方拖，看看周长怎么变。',compare:'看一眼原图，哪几条边藏到里面了？',action:'改成两排',max:1},
 4:{id:'g-protractor',title:'绿线对准多少度？',line:'从右边的 0° 开始拖红点，每格 5°。',after:'从 0° 数到绿线，一共走了 10 格。',compare:'从右边的 0° 到绿线，走了几小格？',action:'转到绿线',max:36,target:10},
 5:{id:'g-parallelogram',title:'剪开再平移，面积会变吗？',line:'底 7 cm，高 4 cm。向右拖黄块。',after:'只挪了位置，面积没有变。',compare:'长方形的宽，对应原图的哪条线？',action:'拼成长方形',max:7},
 6:{id:'g-cylinder-wall',title:'圆柱展开，长边是哪一圈？',line:'沿高剪开，把侧面拉平。',after:'沿着绿色长边看，它正好绕底面一圈。',compare:'把侧面卷回去，看看绿边绕在哪里。',action:'展开侧面',max:3}
}
const openerValues=new Map()
const openerComparisons=new Map(Object.values(openers).map(o=>[o.id,o.compare]))
let selectedLab=null,openerFrame=0,carriedOpener=null,shownValue=0
function stopOpener(){
 if(openerFrame)cancelAnimationFrame(openerFrame)
 openerFrame=0
}
function openerText(g,v){
 switch(g){
 case 1:return v===2?'满十啦！10 ＋ 3 ＝ 13':'车上 '+(8+v)+' 只　等车 '+(5-v)+' 只'
 case 3:return v>0&&v<1?'只量拼好之后的外圈':v===1?'两排　周长 10 厘米':'一排　周长 14 厘米'
 case 4:return (v===10?'重合了！　':'')+'张开 '+Math.round(v*5)+'°'
 case 5:return v===7?'面积 ＝ 7 × 4 ＝ 28 cm²':'已向右平移 '+Number(v.toFixed(1))+' cm'
 case 6:return v>=3?'长 ＝ 2πr ≈ 18.84 cm':v>=2?'沿高剪开，拉平侧面':v>=1?'两个底面大小相同':'先找底面的圆周'
 }
}
function tenRiders(v){
 const n=8+v
 let out='<rect x="13" y="9" width="574" height="162" rx="38" fill="#ffbd37" stroke="#202548" stroke-width="5"/><path d="M23 149H577" stroke="#f08533" stroke-width="8"/>'+
 '<path d="M65 173V184M532 173V184" stroke="#242145" stroke-width="41" stroke-linecap="round"/>'
 for(let i=0;i<10;i++){
  const x=78+111*(i%5),y=49+68*Math.floor(i/5)
  out+='<rect x="'+(x-47)+'" y="'+(y-31)+'" width="94" height="62" rx="21" fill="'+(i<n?'#30305e':'#fff4c1')+'"/>'+
    (i<n?'<g transform="translate('+x+' '+y+') scale(.91)">'+fuzz(i)+'</g>':'<path stroke="#835627" stroke-width="6" stroke-linecap="round" d="M'+(x-11)+' '+y+'h22m-11 -11v22"/>')
 }
 for(let i=v;i<5;i++)out+='<g transform="translate('+(136+i*82)+' 228)">'+fuzz(i+8)+'</g>'
 return out
}
function gradeOpener(){
 if(grade===2)return trainStage()
 const o=openers[grade]
 if(!o)return ''
 const v=openerValues.get(grade)||0
 selectedLab=byId.get(o.id).make(0).lab
 const slider=grade>=4?'<input id="openRange" type="range" min="0" max="'+o.max+'" step="1" value="'+v+'" aria-label="'+({4:'量角器刻度',5:'三角形向右平移的厘米数',6:'展开圆柱的步骤'})[grade]+'">':''
 const title=grade>=5?'<span class="openerLabel">'+esc(byId.get(o.id).title)+'</span>':''
 return '<section id="gradeLab" aria-label="'+esc(byId.get(o.id).title)+'"><div class="labTitle">'+title+'<h2>'+o.title+'</h2><p id="openerHint">'+o.line+'</p></div>'+
  '<div class="labFace"><svg id="openDiagram" viewBox="0 0 600 260" aria-hidden="true"></svg></div>'+
  '<div class="labNumbers"><output id="openValue" aria-live="polite"></output>'+slider+'</div>'+
  '<div class="labKeys">'+btn('opener','','labMove')+btn('toLesson','进这节课 '+ic('go'),'labOpen')+'</div></section>'
}
function shadeOpener(v,last=false){
 const g=grade,o=openers[g],svg=$('openDiagram')
 if(!o||!svg)return
 if(g===1||g===4)v=Math.round(v)
 shownValue=v
 svg.innerHTML=g===1?tenRiders(v):selectedLab.draw(v)
 const r=$('openRange')
 const txt=openerText(g,v)
 if(r){r.value=String(v);r.setAttribute('aria-valuetext',txt)}
 if($('openValue').textContent!==txt)$('openValue').textContent=txt
 if(!last)return
 openerValues.set(g,v)
 $('openerHint').textContent=v===(o.target||o.max)?o.after:g===1&&v===1?'还差一个座位就坐满啦。':o.line
 $('gradeLab').querySelector('.labMove').textContent=v===(o.target||o.max)?({1:'再玩一次',3:'排回一行',4:'回到 0°',5:'还原',6:'卷回去'})[g]:o.action
}
function moveOpener(to){
 const g=grade,o=openers[g]
 if(!o||!$('openDiagram'))return
 stopOpener()
 const start=shownValue,end=o.target||o.max
 const finish=Number.isFinite(to)?to:start===end?0:g===1?start+1:end
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){shadeOpener(finish,true);return}
 if(g===1){
  shadeOpener(finish,true)
  if(finish>0){
   const slot=$('openDiagram').querySelectorAll('g[transform]')[7+finish]
   const x=finish===1?411:522
   slot?.animate?.([{transform:'translate('+(136+(finish-1)*82)+'px,228px)'},{transform:'translate('+x+'px,117px) scale(.91)'}],{duration:365,easing:'ease-out'})
  }
  return
 }
 let first
 const tick=t=>{
   if(grade!==g||!$('openDiagram'))return
   first??=t
   const k=Math.min(1,(t-first)/(g===6?1400:650))
   shadeOpener(k===1?finish:start+(finish-start)*k*k*(3-2*k),k===1)
   if(k<1)openerFrame=requestAnimationFrame(tick)
   else openerFrame=0
 }
 openerFrame=requestAnimationFrame(tick)
}
function setupOpener(){
 const el=$('openDiagram')
 if(!el)return
 shadeOpener(openerValues.get(grade)||0,true)
 if(grade===1)el.onclick=()=>moveOpener()
 else bindOpenerDrag(el)
 const r=$('openRange')
 if(r)r.oninput=()=>{stopOpener();shadeOpener(+r.value,true)}
}
function enterOpenerLesson(){
 const o=openers[grade]
 if(!o)return
 // Carry the visible position even when the child opens the lesson mid-animation.
 stopOpener()
 const value=grade===1?shownValue:snap(selectedLab,shownValue)
 openerValues.set(grade,value)
 carriedOpener={id:o.id,value}
 openCard(o.id)
}

// Share the lesson's hit detection, limits and angle/distance conversion.
// Keep the pointer captured on the outer SVG as its children are redrawn.
function bindOpenerDrag(el){
 const p=selectedLab,g=grade
 let hold=null
 const point=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(el.getScreenCTM().inverse())
 el.onpointerdown=e=>{
   if(hold||e.button!==0)return
   const {x,y}=point(e),v=snap(p,shownValue)
   const o={id:e.pointerId,x,y,x0:x,y0:y,v,v0:v,moved:false,tag:e.target.closest('[data-hit]')?.dataset.hit||''}
   if(p.begin?.(o)===false)return
   stopOpener();hold=o;el.setPointerCapture(e.pointerId)
 }
 el.onpointermove=e=>{
   if(hold?.id!==e.pointerId)return
   const {x,y}=point(e)
   hold.x=x;hold.y=y
   if(Math.hypot(x-hold.x0,y-hold.y0)>=5)hold.moved=true
   if(!hold.moved)return
   const v=p.move(hold)
   if(Number.isFinite(v)){
    hold.v=boundValue(p,v)
    shadeOpener(g===4?snap(p,hold.v):hold.v)
   }
 }
 el.onpointerup=e=>{
   if(hold?.id!==e.pointerId)return
   el.onpointermove(e)
   const o=hold;hold=null
   if(!o.moved){
    if(g===4){
      const v=p.tap(o)
      if(Number.isFinite(v))moveOpener(snap(p,v))
    }else if(g===6)moveOpener(o.v0===3?0:o.v0+1)
    else moveOpener()
    return
   }
   shadeOpener(snap(p,p.end?.(o)??o.v),true)
 }
 el.onlostpointercapture=el.onpointercancel=e=>{
   if(hold?.id!==e.pointerId)return
   const v=hold.v0;hold=null;shadeOpener(v,true)
 }
}
