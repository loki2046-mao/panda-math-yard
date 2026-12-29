const stageNames=['动手玩','看原理','学列式','自己做'];
const reduce=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
const state0=()=>({pets:Array(8).fill(false),rows:[0],history:[],noted:false});
let farm=state0(),stage=1,section=0,flow=!reduce,selected=0,finished=[false,false,false,false],writing=false,job=0,wh=null,whDispose=null,focusAfter=null;
const lesson=$('lesson');
const button=(act,txt,cls='btn',more='')=>'<button type="button" class="'+cls+'" data-act="'+act+'" '+more+'>'+txt+'</button>';
const nav=(next,txt)=>button('goto'+next,txt+' '+glyph('right'),'btn next');
const figure=n=>'<em class="num">'+n+'</em>';
const stagesTitle=['','<span>鸡兔同笼</span>','看懂每一步','写到作业本上','轮到你了'];
const question='鸡和兔共 '+figure(8)+' 个头，'+figure(22)+' 条腿。各有几只？';
function top(){
 $('steps').innerHTML=stageNames.map((x,i)=>button('goto'+(i+1),'<span class="stepno">'+(finished[i]&&i+1!==stage?glyph('ok'):(i+1))+'</span><b>'+x+'</b>','tab'+(i+1===stage?' active':'')+(finished[i]?' been':''),i+1===stage?'aria-current="step"':'')).join('');
 $('restart').innerHTML=glyph('replay')+'<span>重新开始</span>';$('restart').setAttribute('aria-label','重新开始');
 const side=[null,button('parents',glyph('light')+' 家长提示','smallbtn'),
   '<label class="autorun"><input id="auto" type="checkbox"'+(flow?' checked':'')+'><i></i>连续播放</label>',
   button('print',glyph('print')+' 打印','smallbtn'),''][stage];
 $('head').innerHTML='<div class="trow"><div class="topic"><h1>'+stagesTitle[stage]+'</h1>'+(stage>1&&stage<4?'<span class="little">鸡兔同笼 · 假设法</span>':stage===4?'<span class="little">换道题试试</span>':'')+'</div>'+side+'</div>'+(stage===1?'<p class="question">'+question+'</p>':'');
 if($('auto'))$('auto').onchange=e=>{flow=e.target.checked;if(flow&&clock&&!clock.playing){if(clock.time>=LINES[clock.i].end&&section<4)reason(section+1,true);else clock.run()}};
}
function done(i){
 if(finished[i-1])return;
 finished[i-1]=true;
 const t=$('steps').children[i-1];if(t)t.classList.add('been');
}
function popup(html){
 focusAfter=document.activeElement;
 $('popup').innerHTML='<div class="shade"></div><section role="dialog" aria-modal="true" class="pop" aria-labelledby="popTitle">'+button('close',glyph('close'),'dismiss iconbtn','aria-label="关闭"')+pandaIcon+html+'</section>';
 $('popup').hidden=false;
 ($('popup').querySelector('.next')||$('popup').querySelector('button')).focus({preventScroll:true});
}
function shut(){
 if($('popup').hidden)return;
 $('popup').hidden=true;$('popup').innerHTML='';
 if(focusAfter&&focusAfter.isConnected)focusAfter.focus({preventScroll:true});
}
function note(msg){$('spoken').textContent=msg}
function goto(step,special){
 shut();stopAnim();window.clearTimeout(job);writing=false;
 if(wh&&wh.isConnected)wh.remove();
 stage=step;top();
 if(step===1)playFarm();
 if(step===2)reason(special===undefined?0:special,!reduce||special!==undefined);
 if(step===3)book();
 if(step===4){
  lesson.innerHTML='';
  if(!wh){wh=document.createElement('div');lesson.append(wh);
    whDispose=mountWheels(wh,{onFinish:()=>done(4),onBack:()=>goto(3)});
  }else lesson.append(wh);
 }
 window.scrollTo({top:0,behavior:'instant'});
}
const summary=(r)=>{const l=16+2*r;return l===22?'正好 22 条腿':l<22?'还差 '+(22-l)+' 条腿':'多了 '+(l-22)+' 条腿'};
function playFarm(){
 lesson.innerHTML=`<div class="spread first">
  <div class="leftPane"><section class="farm paper">
   <div class="rule"><span>${glyph('hand')} 点一下换鸡兔，1 个点代表 1 条腿</span>
   ${button('undo',glyph('undo')+' 撤回','smallbtn','id="undo"')}</div>
   ${showYard()}
   <div class="farmstats" id="farmstats"></div>
  </section></div>
  <section class="rightPane sheet paper">
   <div class="bind">${all(7,()=>'<i></i>')}</div>
   <div class="between"><h2>${glyph('pencil')} 我的换法</h2>${button('fresh',glyph('replay')+' 重摆','smallbtn','id="fresh"')}</div>
   <div class="tablebox">
   <table><thead><tr><th>鸡 / 只</th><th>兔 / 只</th><th>腿 / 条</th><th>和 22 比</th></tr></thead><tbody id="log"></tbody></table></div>
   <div class="dispatch" id="dispatch"></div>
   <div class="stepGo" id="stepGo"></div>
  </section></div>`;
 updateFarm();
}
function updateFarm(index=-1){
 const r=farm.pets.filter(Boolean).length, legs=16+2*r,ok=r===3;
 document.querySelectorAll('.pet').forEach((btn,i)=>{
   const rabbit=farm.pets[i],target=rabbit?'bunny':'bird';
   btn.setAttribute('aria-label','第'+(i+1)+'只，'+(rabbit?'兔子，换成鸡':'小鸡，换成兔'));
   btn.setAttribute('aria-pressed',String(rabbit));
   if(btn.dataset.kind!==target){
    btn.dataset.kind=target;btn.classList.remove('popPet');
    btn.innerHTML=critter(rabbit)+'<span class="pebbles">'+all(rabbit?4:2,j=>'<i class="'+(j>1?'extra':'')+'"></i>')+'</span>'+(index===i?'<span aria-hidden="true" class="gain">'+(rabbit?'＋2':'−2')+'</span>':'');
    if(i===index){void btn.offsetWidth;btn.classList.add('popPet')}
   }
 });
 $('undo').disabled=$('fresh').disabled=farm.rows.length<2;
 $('farmstats').innerHTML='<div class="tally">'+critter(false)+'<b>'+(8-r)+'</b> 只鸡</div><div class="tally">'+critter(true)+'<b>'+r+'</b> 只兔</div><div class="total '+(ok?'yay':'')+'"><b>'+legs+'</b> 条腿 '+(ok?glyph('ok'):'')+'</div>';
 const tbody=$('log');
 tbody.innerHTML=farm.rows.map((x,i)=>{
   const gap=6-2*x;
   return '<tr class="'+(i===farm.rows.length-1?'current':'')+'"><td>'+(8-x)+'</td><td>'+x+'</td><td>'+(16+x*2)+'</td><td>'+(gap===0?'正好':(gap>0?'少 ':'多 ')+Math.abs(gap))+'</td></tr>'
 }).join('');
 tbody.parentNode.parentNode.scrollTop=tbody.parentNode.parentNode.scrollHeight;
 const msg=ok?'你找到了！假如笼子里有几百只，还要一只一只试吗？':r>3?'头数没变，腿却多了。试试把一只兔子换回鸡。':r===0?'先把 8 个头都当成鸡。换一只看看，腿会多几条？':r===1?'头数还是 8。试着再换一只，看看腿又增加了几条。':'每换一只，头数不变。下一次能正好凑到 22 条腿吗？';
 $('dispatch').innerHTML=pandaIcon+'<div><strong>'+summary(r)+'</strong><p>'+msg+'</p></div>';
 $('stepGo').innerHTML=nav(2,ok?'看动画，学会怎么算':'去看原理');
 note((8-r)+'只鸡，'+r+'只兔，'+legs+'条腿，'+summary(r));
 if(ok)done(1);
 if(r===2&&!farm.noted){
   farm.noted=true;
   popup('<h2 id="popTitle">先停一下，找找规律</h2><p>已经把两只鸡换成了兔。头数怎么变？每换一次，腿数又怎么变？</p><div class="compare"><span>头数</span><b>8</b><i>→</i><b>8</b><i>→</i><b>8</b><span>腿数</span><b>16</b><i>→</i><b>18</b><i>→</i><b>20</b></div>'+button('predict','看看我的发现','btn next','id="predict"')+'<div id="deduce" hidden><p>一只换一只，头数没变。每次都多了 <strong>2 条腿</strong>。</p>'+button('close','接着换 '+glyph('right'),'btn next')+'</div>');
 }
}
function reason(i,start=true){
 section=i;
 const m=LINES[i];if(i===4)done(2);
 lesson.innerHTML=`<div class="spread phase">
   <div class="leftPane">${sceneBox()}</div>
   <section class="rightPane work">
    <div class="sections" aria-label="选择列式步骤">${LINES.slice(0,5).map((l,j)=>button('segment'+j,'<span>'+(j+1)+'</span><b>'+l.name+'</b>','segment '+(i===j?'on':''),'aria-pressed="'+(i===j)+'"')).join('')}</div>
    <div class="chalkboard">
      <div class="board-label"><span>假设法　/　0${i+1}</span><span>8 个头 · 22 条腿</span></div>
      <h2>${m.title}</h2>
      <div id="equation" class="sumline" aria-label="${plainEq(i)}">${eqMarkup(i)}</div>
      <p id="actionNote"></p>
      <i class="chalkBits"></i>
    </div>
    <div class="explain" id="why">${pandaIcon}<span>${m.desc}</span></div>
    <div class="actions">${button(i?'segment'+(i-1):'goto1',glyph('left')+(i?'上一步':'动手玩'),'btn ghost')}${i<4?button('segment'+(i+1),'下一步 '+glyph('right'),'btn next'):nav(3,'写到作业本上')}</div>
   </section>
  </div>`;
 animateLine(i,true,start);
}
function book(){
 selected=0;done(2);
 lesson.innerHTML=`<div class="spread notes">
  <div class="leftPane linkPlay">
    ${sceneBox()}
    <div class="bookcaption"><strong id="bookName"></strong><span id="actionNote"></span></div>
  </div>
  <div class="rightPane">
   <article class="notebook paper">
     <header><h2>${glyph('book')} 解题过程</h2>${button('write','逐行写','smallbtn','id="write"')}</header>
     <div class="whenprint">${question}</div>
     <p class="assume"><b>解</b>　假设 8 只全是鸡。</p>
     <div id="lines">${LINES.map((l,j)=>button('read'+j,'<span>'+l.book+'</span><b>'+l.formula.map((v,k)=>'<span class="piece">'+(k===l.formula.length-1?'（'+v+'）':v)+'</span>').join('')+'</b>'+glyph('play'),'sentence'+(j===5?' audit':''),'aria-label="回放'+l.book+plainEq(j)+'"')).join('')}</div>
     <p id="answer"><b>答</b>　鸡有 5 只，兔有 3 只。</p>
     <div class="paper-tip">${glyph('hand')} 点任意一行，重看它是怎么算的。</div>
   </article>
   <div class="actions">${button('goto2',glyph('left')+' 看原理','btn ghost')}${nav(4,'换一道自己算')}</div>
  </div>
 </div>`;
 penWrite();
}
function reveal(){
 clearTimeout(job);writing=false;
 if(stage!==3)return;
 document.querySelectorAll('.sentence,#answer').forEach(row=>row.classList.remove('covered','inscribe'));
 $('write').textContent='再写一遍';done(3);
}
function jumpLine(n,fromPen=false){
 selected=n;
 if(!fromPen)reveal();
 document.querySelectorAll('.sentence').forEach((r,i)=>{r.classList.toggle('chosen',i===n);r.setAttribute('aria-pressed',String(i===n))});
 $('bookName').textContent=LINES[n].name;
 document.querySelectorAll('.piece').forEach(el=>el.classList.remove('pending','currentTerm'));
 animateLine(n,false,!fromPen);
 if(!fromPen&&matchMedia('(max-width:800px)').matches){
    const scene=document.querySelector('.linkPlay');
    if(scene.getBoundingClientRect().bottom<80)scene.scrollIntoView({block:'start'});
 }
}
function penWrite(){
 clearTimeout(job);writing=true;
 const rows=[...document.querySelectorAll('.sentence,#answer')];
 for(const r of rows){r.classList.add('covered');r.classList.remove('inscribe')}
 $('write').textContent='全部显示';
 if(reduce){reveal();jumpLine(0,true);return}
 const put=n=>{
   if(!writing||stage!==3)return;
   if(n===rows.length){reveal();return}
   rows[n].classList.remove('covered');rows[n].classList.add('inscribe');
   if(n<LINES.length)jumpLine(n,true);
   job=setTimeout(()=>put(n+1),1150);
 };
 put(0);
}
function closeReset(){
 shut();if(whDispose)whDispose();wh=null;whDispose=null;
 finished.fill(false);farm=state0();flow=!reduce;goto(1);
}
document.addEventListener('click',ev=>{
 const pet=ev.target.closest('[data-animal]'),act=ev.target.closest('[data-act]');
 if(pet&&stage===1){
   const k=Number(pet.dataset.animal);
   farm.history.push([...farm.pets]);farm.pets[k]=!farm.pets[k];farm.rows.push(farm.pets.filter(Boolean).length);
   updateFarm(k);return
 }
 if(ev.target.classList.contains('shade'))shut();
 if(!act)return;
 const key=act.dataset.act;
 if(key.startsWith('goto'))goto(Number(key.slice(4)));
 else if(key.startsWith('segment'))reason(Number(key.slice(7)),true);
 else if(key.startsWith('read'))jumpLine(Number(key.slice(4)));
 else if(key==='undo'){if(farm.rows.length>1){farm.pets=[...farm.history.pop()];farm.rows.pop();updateFarm()}}
 else if(key==='fresh'){farm=state0();updateFarm()}
 else if(key==='predict'){$('predict').hidden=true;$('deduce').hidden=false;$('deduce').querySelector('button').focus()}
 else if(key==='parents')popup('<h2 id="popTitle">陪孩子想一想</h2><p>先问问，如果全是鸡，腿够不够？</p><p>换一只后问，总共还是几个头？为什么只多了两条腿？</p><p>凑到 22 条时问，假如不一只只试，能从最开始少的腿数算出兔子有几只吗？</p>'+button('close','一起试试','btn next'));
 else if(key==='restart'){if(clock)stopPlay();popup('<h2 id="popTitle">从头再来？</h2><p>这次的换法和练习会清空，回到 8 只鸡。</p><div class="actions">'+button('close','先保留','btn ghost')+button('resetOK','重新开始','btn next')+'</div>')}
 else if(key==='close')shut();
 else if(key==='resetOK')closeReset();
 else if(key==='write'){if(writing)reveal();else penWrite()}
 else if(key==='print'){reveal();stopPlay();window.print()}
 else if(key==='play'){if(writing)reveal();if(clock.playing)stopPlay();else clock.run()}
 else if(key==='replay'){if(writing)reveal();clock.time=0;clock.run()}
});
document.addEventListener('keydown',e=>{
 if(!$('popup').hidden){
   if(e.key==='Escape'){shut();return}
   if(e.key==='Tab'){
    const buttons=[...$('popup').querySelectorAll('button')].filter(el=>el.offsetWidth);
    if(!e.shiftKey&&document.activeElement===buttons.at(-1)){e.preventDefault();buttons[0].focus()}
    else if(e.shiftKey&&document.activeElement===buttons[0]){e.preventDefault();buttons.at(-1).focus()}
   }
 }
});
goto(location.hash==='#pairs'?2:location.hash==='#book'?3:1,location.hash==='#pairs'?3:undefined);
