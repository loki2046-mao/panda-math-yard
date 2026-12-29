function fiveBoard(host){
 // A column number increases to the right. A row number increases upwards.
 const size=9, moves=[], cells=new Map(), cols=[], rows=[]
 const blue='#343fcb',green='#087560',orange='#df4e19'
 const key=(x,y)=>x+','+y, pair=(x,y)=>'（'+x+'，'+y+'）'
 const player=i=>i%2?'白棋':'黑棋'
 const $=s=>host.querySelector(s)
 const mid=n=>10*n+5, up=y=>mid(size-y), left=x=>mid(x)
 let board='',lines='',ended=false,focusPoint
 for(let n=1;n<=size;n++){
  lines+='<path d="M'+left(n)+' 5V85 M15 '+up(n)+'H95"/>'
  for(const [axis,x,y] of [['col',n+1,10],['row',1,10-n]]){
   board+='<b aria-hidden="true" data-axis="'+axis+n+'" style="grid-area:'+y+' / '+x+';display:grid;place-items:center;margin:4%;line-height:1;font-size:clamp(14px,4.1vw,18px);border-radius:50%;color:'+(axis==='col'?blue:green)+'">'+n+'</b>'
  }
 }
 for(let y=size;y>0;y--)for(let x=1;x<=size;x++){
  board+='<button type="button" data-col="'+x+'" data-row="'+y+'" style="grid-area:'+(10-y)+' / '+(1+x)+';min-height:0;min-width:0;position:relative;border-radius:50%;outline-offset:-1px"><i aria-hidden="true" style="position:absolute;inset:10%;border-radius:50%;pointer-events:none;transform:scale(0);transition:transform .16s ease-out"></i></button>'
 }
 host.innerHTML='<div style="max-width:440px;margin:auto">'+
  '<div style="display:flex;align-items:center;justify-content:space-between;gap:3px;font-size:clamp(14px,4vw,17px);margin-bottom:8px"><b data-turn></b><span style="color:'+blue+'">向右数列 →</span><span style="color:'+green+'">向上数行 ↑</span></div>'+
  '<div role="group" aria-label="九列九行五子棋，左下角是第一列第一行。可用方向键移动，用回车键落子。" style="display:grid;position:relative;grid-template:repeat(10,1fr) / repeat(10,1fr);aspect-ratio:1;width:100%;background:#ffedc1;border-radius:14px;box-shadow:inset 0 0 0 2px #e9cb86;user-select:none;-webkit-user-select:none">'+
   '<svg aria-hidden="true" viewBox="0 0 100 100" style="position:absolute;width:100%;height:100%;pointer-events:none;inset:0"><g fill="none" stroke="#ae8348" stroke-width=".43">'+lines+'</g>'+
    '<circle cx="55" cy="45" r=".9" fill="#916830"/><g data-guides fill="none" stroke-width="1.1" stroke-linecap="round"></g></svg>'+
   board+'</div></div>'+
  '<div class="gameTalk" role="status" aria-atomic="true"></div>'+
  '<div class="gameKeys"><button type="button" data-undo>撤回一步</button><button type="button" data-reset>重新开始</button></div>'+
  '<div data-trail class="gameProof" style="font-variant-numeric:tabular-nums"></div>'
 const talk=$('.gameTalk'),turn=$('[data-turn]'),guides=$('[data-guides]'),undo=$('[data-undo]'),trail=$('[data-trail]')
 for(let i=1;i<=size;i++){
  cols[i]=$('[data-axis="col'+i+'"]')
  rows[i]=$('[data-axis="row'+i+'"]')
 }
 // Walk both ways from the new stone, so a gap filled in the middle also wins.
 function lineAt(last){
  for(const [dx,dy,dir] of [[1,0,'横'],[0,1,'竖'],[1,1,'斜'],[1,-1,'斜']]){
   const run=[last]
   for(const d of [-1,1]){
    for(let x=last.x+dx*d,y=last.y+dy*d;;x+=dx*d,y+=dy*d){
     const p=cells.get(key(x,y))
     if(!p||p.side!==last.side)break
     if(d<0)run.unshift(p)
     else run.push(p)
    }
   }
   if(run.length>=5)return {run,dir,dx,dy}
  }
 }
 function focus(p,move){
  if(focusPoint)focusPoint.b.tabIndex=-1
  focusPoint=p
  p.b.tabIndex=0
  if(move)p.b.focus()
 }
 function paint(note=''){
  const last=moves[moves.length-1], win=last&&lineAt(last)
  ended=!!win||moves.length===size*size
  undo.disabled=!moves.length
  turn.textContent=win?last.side+'赢了！':ended?'平局':(moves.length%2?'○ ':'● ')+player(moves.length)+(moves.length?'落子':'先下')
  const x=last?last.x:3,y=last?last.y:5,cx=left(x),cy=up(y)
  for(let i=1;i<=size;i++){
   cols[i].style.background=x===i?blue:'transparent'
   cols[i].style.color=x===i?'white':blue
   rows[i].style.background=y===i?green:'transparent'
   rows[i].style.color=y===i?'white':green
  }
  guides.innerHTML='<path stroke="'+blue+'" d="M'+cx+' 89V'+cy+'"/><path stroke="'+green+'" d="M11 '+cy+'H'+cx+'"/>'+
    (last?'':'<circle cx="'+cx+'" cy="'+cy+'" r="3.8" stroke="#b3491a" stroke-dasharray="1 1"/>')
  const winning=new Set(win?win.run:[])
  for(const p of cells.values()){
   const stone=p.b.firstElementChild.style,black=p.side==='黑棋'
   p.b.setAttribute('aria-label','第'+p.x+'列第'+p.y+'行，'+(p.side||'空位')+(p===last?'，最后一步':'')+(winning.has(p)?'，连线':''))
   stone.background=black?'radial-gradient(circle at 34% 26%,#555a70,#151727 65%)':'radial-gradient(circle at 33% 25%,#fff 40%,#e5e5ed)'
   stone.border='1px solid '+(black?'#121328':'#635946')
   stone.boxShadow=(winning.has(p)?'0 0 0 2px '+orange+', ':'')+'0 1px 2px #6236005e'
   stone.transform=p.side?'scale(1)':'scale(0)'
   stone.display='grid';stone.placeItems='center'
   p.b.firstElementChild.innerHTML=p===last?'<span style="width:40%;height:40%;border-radius:50%;background:'+(black?'#ffdb56':orange)+'"></span>':''
  }
  if(win){
   const {run,dir,dx,dy}=win,a=run[0],z=run[run.length-1]
   const rule=dir==='横'?'都在第 '+y+' 行':dir==='竖'?'都在第 '+x+' 列':'每往右一列，就往'+(dy>0?'上':'下')+'一行'
   talk.textContent=last.side+'赢了！从'+pair(a.x,a.y)+'到'+pair(z.x,z.y)+'，'+dir+'着连成 '+run.length+' 子。'+rule+'。'
  }else if(ended){
   talk.textContent='棋盘满了，双方都没有五子相连。这一局打平！'
  }else if(!last){
   talk.textContent=note+'试读虚线圈（3，5）。先找第 3 列，再找第 5 行。点任意空交叉点落子。'
  }else{
   talk.textContent=note+last.side+'下在'+pair(x,y)+'，第 '+x+' 列、第 '+y+' 行。轮到'+player(moves.length)+'。'
  }
  trail.textContent=moves.length?'第 '+moves.length+' 手 · '+last.side+pair(x,y)+(moves.length>1?'　上一步 '+moves[moves.length-2].side+pair(moves[moves.length-2].x,moves[moves.length-2].y):''):'横着、竖着或斜着，谁先连成五子谁赢。'
 }
 for(const b of host.querySelectorAll('[data-col]')){
  const p={x:Number(b.dataset.col),y:Number(b.dataset.row),side:'',b}
  cells.set(key(p.x,p.y),p)
  b.tabIndex=-1
  b.onclick=()=>{
   if(ended)return
   focus(p,false)
   if(p.side){
    talk.textContent=pair(p.x,p.y)+'已有'+p.side+'。轮到'+player(moves.length)+'，请点空交叉点。'
    return
   }
   p.side=player(moves.length)
   moves.push(p)
   paint()
  }
  b.onkeydown=e=>{
   const step={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key]
   if(!step)return
   e.preventDefault()
   const next=cells.get(key(p.x+step[0],p.y+step[1]))
   if(next)focus(next,true)
  }
 }
 undo.onclick=()=>{
  if(!moves.length)return
  const p=moves.pop()
  p.side=''
  focus(p,false)
  paint('已撤回。')
 }
 function reset(){
  moves.forEach(p=>p.side='')
  moves.length=0
  focus(cells.get(key(3,5)),false)
  paint()
 }
 $('[data-reset]').onclick=reset
 reset()
}
