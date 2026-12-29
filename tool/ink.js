const clamp=x=>Math.max(0,Math.min(1,x));
const mix=(a,b,t)=>a+(b-a)*t;
const go=(t,a,d=.45)=>{let x=clamp((t-a)/d);return x*x*(3-2*x)};
const zip=(t,a,d=.45)=>Math.sin(go(t,a,d)*Math.PI);
const chars={
  '0':['M24 6C7 2 -3 54 16 55C34 57 43 3 22 6'],
  '1':['M7 19L24 5L19 54'],
  '2':['M5 17C11 -2 39 1 30 21Q27 29 3 53L31 52'],
  '3':['M5 11C18 0 36 4 30 17Q28 24 15 29C39 24 34 56 13 54Q6 54 3 49'],
  '4':['M22 4L1 37L34 36','M27 18L22 54'],
  '5':['M32 5L10 6L6 28C37 14 37 50 16 54Q8 55 3 50'],
  '6':['M30 5C9 5 -7 56 16 55C31 55 36 29 22 27Q12 26 6 36'],
  '7':['M4 8L33 6Q17 30 12 55'],
  '8':['M18 28C52 8 18 -5 10 14C4 29 41 33 25 51C16 60 -4 51 8 36Q12 31 18 28'],
  '9':['M28 23C18 42 -1 31 9 12C17 -1 34 4 30 24Q23 47 8 55'],
  '+':['M2 29L34 29','M19 13L17 45'],
  '−':['M1 29L35 28'],
  '×':['M5 16L31 43','M32 15L4 44'],
  '÷':['M18 12L18.4 12.5','M2 29L35 28','M17 45L17.4 45.5'],
  '＝':['M2 22L34 21','M1 36L33 35']
};
const draw=(d,c,w,p)=>p<=0?'':path(d,c,w,'pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="'+(1-clamp(p))+'"');
function pen(x,y,val,p=1,c=ink,s=1){
 const letters=String(val).split('');
 let parts=letters.reduce((n,k)=>n+chars[k].length,0),k=0;
 return grp(x-letters.length*19*s,y-30*s,letters.map((v,j)=>grp(j*38,0,chars[v].map(d=>draw(d,c,'÷'.includes(v)?6.4:5.7,p*parts-k++)).join(''))).join(''),s)
}
const sweep=(x,y,w,c=gold)=>path('M'+(x-w*.48)+' '+(y+5)+'q'+w*.44+' -6 '+w*.96+' -7',c,17,'opacity=".73"');
function arrow(x1,y1,x2,y2,p=1,c=blue){
 if(p<=0)return '';
 let d=(x2-x1)*.14;
 return draw('M'+x1+' '+y1+' C'+(x1+d)+' '+(y1+(y2-y1)*.65)+' '+(x2-d)+' '+(y1+(y2-y1)*.35)+' '+x2+' '+y2,c,3,p*1.13)+
 grp(x2,y2,path('M-7 -9L0 0L7 -9',c,3),go(p,.8,.2),1,'rotate('+(-Math.atan2(d,(y2-y1)*.65)*180/Math.PI)+')')
}
function brace(l,r,y,toX,toY,p=1,c=blue){
 if(p<=0)return '';
 const middle=Math.max(l+12,Math.min(toX,r-12));
 return draw('M'+l+' '+y+' q0 12 13 12 L'+(middle-10)+' '+(y+12)+' q10 0 10 9 q2 -9 12 -9 L'+(r-12)+' '+(y+12)+' q12 0 12 -12',c,2.7,p*1.9)
 +arrow(middle,y+21,toX,toY,go(p,.3,.7),c)
}
function ring(x,y,w,h,p=1,c=fire){
 return grp(x,y,draw('M'+(w*.25)+' '+(-h)+' C'+(-w*1.5)+' '+(-h*1.18)+' '+(-w*1.4)+' '+h+' 0 '+h+' C'+(w*1.34)+' '+h+' '+(w*1.35)+' '+(-h*1.13)+' 0 '+(-h*.92),c,3,p),1,1,'rotate(-4)')
}
const problems=[
 ['全当鸡','8','×','2','16','条',['动物只数','每只的腿数','先算的腿数'],[.22,1.33,1.72,4.5,4.85],6.2],
 ['找差额','22','−','16','6','条',['实际腿数','先算了','少算了'],[.25,1.48,2.02,4.96,5.28],6.65],
 ['比一只','4','−','2','2','条',['兔子的腿','已算过','还要补'],[.25,1.5,1.88,4,4.35],5.8],
 ['求兔数','6','÷','2','3','只',['少算的腿','每只补几条','兔子只数'],[.25,1.35,1.87,7.33,7.76],9.45],
 ['求鸡数','8','−','3','5','只',['动物只数','兔子只数','鸡的只数'],[.25,1.48,2.12,4.46,4.87],6.15],
 ['验算头数','5','+','3','8','个',['鸡的头数','兔的头数','一共几个头'],[.2,1.3,1.69,3.6,3.93],5.2],
 ['验算腿数','10','+','12','22','条',['鸡的腿数','兔的腿数','一共几条腿'],[.24,1.8,2.17,4.37,4.73],6.2]
];
const pretty=i=>i===6?'5 × 2 ＋ 3 × 4 ＝ 22（条）':problems[i].slice(1,4).join(' ')+' ＝ '+problems[i][4]+'（'+problems[i][5]+'）';
let W,H,Y,X,animalY,rad,sz,unit,step,mid,mobile;
const ax=j=>W/2+(j-3.5)*step;
function geometry(){
 mobile=$('stage').clientWidth<550;
 W=mobile?640:800;H=mobile?514:392;
 Y=H-(mobile?128:98);X=[W*.183,W*.5,W*.817];
 step=W/8.22;animalY=mobile?89:71;
 sz=mobile?.755:.91;rad=mobile?8.1:9.3;unit=mobile?1.36:1.18;
 mid=mobile?244:191;
 $('scene').setAttribute('viewBox','0 0 '+W+' '+H);
 $('scene').style.aspectRatio=W+'/'+H;
}
const by=()=>animalY+(mobile?52:57);
function beadRow(x,y,r,show=1,n=rad){
 let d=2*n+2.6;
 return many(r?4:2,k=>dot(x+(k-(r?1.5:.5))*d,y,k>1,n*show))
}
function liveEq(a,t,manual=false,colors=[blue,blue,fire],staticInk=false){
 const entries=[a[1],a[2],a[3],'＝',a[4]], times=a[7];
 const at=j=>X[0]+j*(X[1]-X[0])*.5;
 let str=path('M'+(W*.06)+' '+(Y+47)+'H'+W*.94,'#c7cae2',1.6);
 for(let j=0;j<5;j++){
  const v=entries[j], x=at(j),k=j/2, op=j%2===1;
  const p=staticInk?1:go(t,times[j],v.length>1?.65:.46),visible=staticInk||p>.005;
  const color=op?ink:colors[k];
  if(!op){
   const caption=a[6][k], cy=Y+(mobile?86:73);
   str+=txt(x,cy,caption,mobile?27:20,visible?color:gray,620);
   if(!visible)str+=grp(x,Y,'<path d="M-34 28H34" stroke="#a6aaca" stroke-width="3" stroke-dasharray="8 6"/>');
   if(j===4)str+=txt(x+(v.length>1?69:56),Y+15,a[5],mobile?27:21,visible?color:gray);
   if(j===4&&p>.7)str+=grp(x,Y+31,sweep(0,0,v.length>1?99:74),1,go(p,.7,.3));
  }
  if(!visible)continue;
  str+=pen(x,Y,v,p,color,op?unit*.9:unit);
 }
 return str;
}
function targetsForEq(){
 return X.map((x,k)=>'<rect class="hot" data-number="'+k+'" aria-label="看'+problems[section][6][k]+'的来历" role="button" tabindex="0" x="'+(x-W*.092)+'" y="'+(Y-52)+'" width="'+W*.184+'" height="'+(H-Y+50)+'"/>').join('')
}
