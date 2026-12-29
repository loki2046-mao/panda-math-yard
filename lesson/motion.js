// One reversible time axis controls the manipulatives, caption and each part of the equation.
const greenDot='#18745b',orangeDot='#e35f2c', inkColor='#203e36';
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const blend=(a,b,t)=>a+(b-a)*t;
function ease(t){t=clamp(t);return t*t*(3-2*t)}
const move=(t,start,len)=>ease((t-start)/len);
const targets=[5,6,7];
const LINES=[
 {name:'假设全是鸡',title:'每个头先配 2 条腿',formula:['8','×','2','＝','16','条'],times:[.2,1.07,1.29,3.4,3.68,3.95],desc:'全当作鸡，8 只动物的头数不变。给每只配 2 条腿。',end:5.5,book:'全当鸡算'},
 {name:'还少几条',title:'实际有 22 条腿，少算了几条？',formula:['22','−','16','＝','6','条'],times:[.08,.97,1.44,3.6,3.97,4.21],desc:'从 22 条腿里取出刚才算的 16 条。剩下的橙点，就是少算的腿。',end:5.9,book:'比实际少算'},
 {name:'换一只',title:'一只兔子，为什么只补 2 条腿？',formula:['4','−','2','＝','2','条'],times:[.4,1.55,1.8,3.74,4,4.3],desc:'兔子有 4 条腿。把它当成鸡时，已经算过 2 条，只漏了另外 2 条。',end:6,book:'每只兔比鸡多'},
 {name:'求兔数',title:'少算的 6 条腿，能补给几只兔？',formula:['6','÷','2','＝','3','只'],times:[.12,1.7,2.24,7.14,7.48,7.8],desc:'把 6 条腿按每组 2 条分开。每补一组，就把一只鸡换回兔子。',end:9.7,book:'兔子有'},
 {name:'求鸡数',title:'8 只里拿掉兔子，剩下谁？',formula:['8','−','3','＝','5','只'],times:[.08,.81,1.4,3.93,4.25,4.5],desc:'每换一次，头数都没变。8 只动物里有 3 只兔，剩下的都是鸡。',end:6.3,book:'鸡有'},
 {name:'验头数',title:'头数对不对？',formula:['5','＋','3','＝','8','只'],times:[.35,1.56,1.84,3.2,3.55,3.82],desc:'5 只鸡和 3 只兔，一起有 8 个头。',end:4.8,book:'验算头数'},
 {name:'验腿数',title:'再数一遍所有的腿',formula:['5','×','2','＋','3','×','4','＝','22','条'],times:[.15,.44,.83,2.04,2.32,2.67,2.99,4.13,4.46,4.72],desc:'鸡有 10 条腿，兔有 12 条腿。合起来和题目中的 22 条腿一样多。',end:5.75,book:'验算腿数'}
];
function plainEq(i){const a=LINES[i].formula;return a.slice(0,-1).join('')+'（'+a[a.length-1]+'）'}
function eqMarkup(i){
 const a=LINES[i].formula;
 return a.map((v,j)=>'<span class="symbol '+(j===a.length-1?'unit':j===a.length-2?'answer':j===0||j===2?'arg':'')+'">'+(j===a.length-1?'（'+v+'）':v)+'</span>').join('');
}
const G=(x,y,body,scale=1,opacity=1)=>'<g transform="translate('+x+' '+y+') scale('+scale+')" opacity="'+opacity+'">'+body+'</g>';
const textAt=(x,y,txt,sz=23,color=inkColor)=>'<text x="'+x+'" y="'+y+'" font-size="'+sz+'" font-weight="700" fill="'+color+'" text-anchor="middle" dominant-baseline="central">'+txt+'</text>';
const dot=(x,y,col=greenDot,r=9)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'" stroke="#fffdf2" stroke-width="2"/>';
const round=(x,y,w,h,bg,r=14,more='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+bg+'" '+more+'/>';
const sprite=(r,x,y,scale,alpha=1)=>G(x,y,'<use href="#'+(r?'bunny':'bird')+'"/>',scale,alpha);
function label(x,y,str,width=212){return G(x,y,round(-width/2,-21,width,42,'#fffdf4',21)+textAt(0,0,str,24))}
function legBar(index,n,alpha=1){
 return all(n,j=>dot(cx(index)+(j-(n-1)/2)*20,cy(index)+48,j>1?orangeDot:greenDot,9*alpha))
}
const focusRing=(x,y)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="59" ry="52" fill="#fff6b2" stroke="#e7a339" stroke-width="3" stroke-dasharray="8 6"/>';
function stepFrame(i,t){
 let m='',note='',counter='',status='';
 const q=LINES[i];
 if(i===0||i===1){
   const counting=i===0;
   let made=0, legs='';
   for(let j=0;j<8;j++){
     const progress=counting?move(t,.42+.36*j,.36):move(t,.8+.30*j,.65);
     const x=cx(j),y=cy(j),p=Math.sin(progress*Math.PI);
     if(progress>=.96)made++;
     m+=sprite(false,x,y-6*p,.87+p*.06);
     for(let h=0;h<2;h++){
       const f=counting?progress:1;
       const bx=counting?x+(h-.5)*22:57+(2*j+h)*25;
       legs+=dot(blend(bx,x+(h-.5)*22,progress),blend(counting?y+31:392,y+48,progress)-25*p,greenDot,9*f)
     }
   }
   if(counting){
     note=made+' 只鸡，已配 '+made*2+' 条腿';
     counter='8 只全当鸡';
     status=made===8?'每只 2 条，合起来是 16 条。':'每个点代表 1 条腿。每只鸡先放 2 个绿点。'
   }else{
     const a=move(t,3.51,.53);
     m+=round(23,365,594,54,'#fffdf5',22);
     m+=round(57+16*25-15,374,155,36,'#ffe6cb',17,'opacity="'+a+'" stroke="#e3854d" stroke-width="2"');
     for(let h=0;h<6;h++)legs+=dot(57+(16+h)*25,392,orangeDot,9+a*1.1)
     counter=t<.85?'题目给的 22 条':made===8?'少算了 6 条':'每只先分 2 条';
     status=t<.85?'先把题目中的 22 条腿排在一起。':made===8?'16 条已经配好，橙色的 6 条还没算。':'每只先分 2 条，看看会剩下多少。'
   }
   m+=legs;
 }else if(i===2){
   const give=move(t,1.48,1.5),lift=move(t,3.2,.8);
   m+=round(58,91,524,276,'#fffcf1',30);
   m+=textAt(181,124,'兔子有 4 条',25)+textAt(448,124,'当鸡算了 2 条',25);
   m+=sprite(true,181,211,1.49)+sprite(false,448,211,1.45);
   m+=all(2,j=>dot(431+34*j,305,'#c8d6bf',14));
   m+=all(2,j=>dot(blend(130+34*j,431+34*j,give),305-Math.sin(Math.PI*give)*57,greenDot,14));
   m+=G(181,305,round(-41,-22,82,44,'#ffe2ca',22,'stroke="#e8773b" stroke-width="2"'),1,lift);
   m+=all(2,j=>dot(198+34*j-34*give,305,orangeDot,14+lift));
   m+=G(317,213,'<path d="M-27 0H27M15 -12L27 0 15 12" fill="none" stroke="#447663" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',1,give);
   counter='只看 1 只兔';note=lift>.75?'每只兔少算 2 条':give<.1?'橙点也是兔子的腿':'移走已经算过的 2 条';
   status=lift>.75?'每只兔只少算 2 条。下一步每组就分 2 条。':'绿点代表已经算过的腿，橙点代表漏算的腿。'
 }else if(i===3){
   const paired=move(t,1.02,1.4);
   const count=[0,1,2].filter(j=>t>=3.97+j*1.49).length;
   counter=t<1?'少算的 6 条腿':t<2.6?'每 2 条圈成一组':'已换回 '+count+' 只兔';
   for(let j=0;j<8;j++){
     const slot=j-5, p=slot<0?0:move(t,3.78+1.49*slot,.46);
     const x=cx(j),y=cy(j);
     const offset=slot<0?0:20*move(t,3.25+1.49*slot,.48);
     if(p>0) m+=G(x,y,focusRing(0,0),1,Math.sin(p*Math.PI));
     m+=sprite(p>=.36,x,y-11*Math.sin(p*Math.PI),.87+.105*Math.sin(p*Math.PI));
     m+=dot(x-10-offset,y+48)+dot(x+10-offset,y+48);
   }
   m+=round(76,363,488,62,'#fffdf4',25);
   for(let r=0;r<3;r++){
     const p=move(t,2.81+1.49*r,1.05);
     const pop=move(t,3.78+r*1.49,.46);
     const x=cx(5+r),y=cy(5+r)+48;
     const X=blend(blend(224+96*r,189+131*r,paired),x+20,p),Y=blend(394,y,p)-43*Math.sin(Math.PI*p);
     const space=blend(24,10,paired);
     const circ=move(t,1.03+.44*r,.44);
     if(p>.001){
       m+=G(189+131*r,394,round(-38,-20,76,40,'#e9f2d9',16)+textAt(0,0,p>=.99?'✓ '+(r+1):'…',23,greenDot));
     }
     m+=G(X,Y,round(-29,-16,58,32,'#ffe2c9',16,'stroke="#dc673a" stroke-width="2.3"'),1-.13*pop,circ);
     m+=dot(X-space,Y,orangeDot,10-pop)+dot(X+space,Y,orangeDot,10-pop);
   }
   status=t<1.1?'只看最开始少算的 6 条腿。':t<2.75?'每只兔少算 2 条。把 6 个橙点两两圈起来。':count<3?'每送出一组，就能把一只鸡换回兔子。':'6 条里有 3 个 2。每组对应一只兔，所以是 3 只。'
 }else{
   const verify=i===6;
   for(let j=0;j<8;j++){
     const rabbit=j>=5,x=cx(j),y=cy(j);
     const n=verify?(rabbit?2.1+(j-5)*.53:.2+j*.32):i===4?(rabbit?.8+(j-5)*.24:1.96+j*.39):.1+j*.35;
     const p=move(t,n,.38);
     const a=i===4&&rabbit?1-.67*p:1;
     m+=sprite(rabbit,x,y-7*Math.sin(p*Math.PI),.87,a);
     if(!verify){
       if(i!==4||!rabbit) m+=G(x,y+49,'<circle r="17" fill="'+(rabbit?orangeDot:greenDot)+'"/>'+textAt(0,0,j+1,22,'#fff'),p);
     }else m+=legBar(j,rabbit?4:2,p);
   }
   if(i===4){counter='从 8 只里减去兔';note=t<1.7?'找到 3 只兔子':'剩下的都是鸡';status='兔子有 3 只。用总数减去兔数，就得到鸡数。'}
   if(i===5){counter='验算 · 数头';note=t<3?'一只动物一个头':'8 个头，和题目相同';status='5 只鸡和 3 只兔合起来有几个头？'}
   if(i===6){counter='验算 · 数腿';note=t<2.1?'先数鸡的腿':t<4.1?'再数兔子的腿':'10 条 ＋ 12 条，一共 22 条';status='每只鸡的腿算 2 条，每只兔的腿算 4 条。'}
 }
 if(note)m+=label(320,394,note,Math.min(530,note.length*23+60));
 m+=label(320,48,counter,Math.max(180,counter.length*24+48));
 return {svg:m,status};
}
function sceneBox(){
 return '<div class="chalk-stage"><div class="theatre">'+pasture()+'<svg id="moving" role="img" viewBox="0 0 640 440"></svg></div><div class="servo"><button class="iconbtn" id="play" data-act="play"></button><input id="seek" class="scrub" aria-label="动画进度" type="range" min="0" max="1000" step="1" value="0"><button class="iconbtn" data-act="replay" aria-label="重播这段">'+glyph('replay')+'</button></div></div>'
}
let clock=null;
function stopAnim(){if(clock)cancelAnimationFrame(clock.frame);clock=null}
function stopPlay(){
 if(!clock)return;
 clock.playing=false;cancelAnimationFrame(clock.frame);clock.refresh(true);
}
function animateLine(i,auto=false,start=true){
 stopAnim();
 const line=LINES[i],len=line.end,seq={i,playing:start,time:0,frame:0,last:0};clock=seq;
 const pieces=[...document.querySelectorAll('.sentence.chosen .piece')];
 const parts=[...document.querySelectorAll('#equation .symbol')],sw=$('play'),src=$('seek'),aim=$('moving');
 let last=-99,old='';
 function draw(force=false){
   const t=seq.time;
   if(force||Math.abs(last-t)>.028){
     const shot=stepFrame(i,t);
     aim.innerHTML=shot.svg;last=t;
     if($('actionNote') && $('actionNote').textContent!==shot.status)$('actionNote').textContent=shot.status;
     aim.setAttribute('aria-label',shot.status);
     src.value=Math.round(t/len*1000);
     src.style.setProperty('--filled',(100*t/len)+'%');
     src.setAttribute('aria-valuetext',Math.round(100*t/len)+'%');
     parts.forEach((el,j)=>{el.classList.toggle('written',t>=line.times[j]);el.classList.toggle('now',t>=line.times[j]&&t<line.times[j]+.47)});
     pieces.forEach((el,j)=>{el.classList.toggle('pending',t<line.times[j]);el.classList.toggle('currentTerm',t>=line.times[j]&&t<(line.times[j+1]||line.end))});
     if($('why'))$('why').classList.toggle('complete',t>=line.times[line.times.length-1]);
   }
   const btn=seq.playing?'pause':'play';
   if(old!==btn){
     sw.innerHTML=glyph(btn);sw.setAttribute('aria-label',btn==='pause'?'暂停':btn==='play'?'播放':'重播');old=btn;
   }
 }
 function loop(tm){
   if(!seq.playing||clock!==seq)return;
   if(seq.last)seq.time=Math.min(len,seq.time+Math.min(.12,(tm-seq.last)/1000));
   seq.last=tm;
   if(seq.time>=len){
     seq.playing=false;draw(true);
     if(auto&&stage===2&&i<4&&flow)reason(i+1,true);
   }else{draw();seq.frame=requestAnimationFrame(loop)}
 }
 seq.refresh=draw;
 seq.run=function(){
   if(seq.playing)cancelAnimationFrame(seq.frame);
   seq.playing=true;seq.last=0;
   if(seq.time>=len)seq.time=0;
   draw(true);seq.frame=requestAnimationFrame(loop);
 };
 seq.seek=function(v){if(writing)reveal();stopPlay();seq.time=v*len;draw(true)};
 src.oninput=()=>seq.seek(src.valueAsNumber/1000);
 if(!start)seq.time=len;
 draw(true);
 if(start)seq.run();
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&clock&&clock.playing)clock.last=0});
