// The same coordinates drive the manipulatives, pencil strokes, hit targets and scrubbing.
const henSpot=j=>'<rect class="hot" data-spot="'+j+'" x="'+(ax(j)-step*.495)+'" y="'+(animalY-55)+'" width="'+step*.99+'" height="132"/>';
const numTag=(x,y,n,show=1)=>grp(x,y,circle(0,0,14,blue)+txt(0,-1,n,19,paper,700),show);
function perch(j,r=false,bump=0,alpha=1,turn=1){
 return grp(ax(j),animalY-bump*8,face(0,0,r,sz*(1+.078*bump),[-4,1,4,-3,3,-3,4,-3][j]),1,alpha,'scale('+turn+' 1)')
}
const cutout=(x,y,w=42,h=26)=>'<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" stroke="#e4a091" stroke-width="2" stroke-dasharray="5 5" rx="'+h/2+'" fill="none"/>';
function headBand(y=0){
 return grp(W/2,y+14,path('M-177 0H-91M91 0H177','#afb4dc',1.75)+txt(0,0,'8 个头不变',mobile?24:19,gray))
}
function tryFrame(t){
 const r=farm.ids.length,old=farm.snap.length?farm.snap.at(-1).length:r;
 const plus=r>old,legs=r*2+16,last=farm.last;
 let art=headBand(),hits='';
 for(let j=0;j<8;j++){
   const pet=farm.ids.includes(j),active=last===j&&last>=0;
   const q=active?go(t,0,.38):1,k=Math.sin(q*Math.PI);
   art+=perch(j,q<.5?!pet:pet,k,1,1-.9*k);
   art+=beadRow(ax(j),by(),q<.5?!pet:pet,1-k*.25);

   hits+='<rect class="hot" role="button" tabindex="0" data-pet="'+j+'" aria-label="第'+(j+1)+'只，点一下换成'+(pet?'鸡':'兔')+'" x="'+(ax(j)-step*.495)+'" y="'+(animalY-51)+'" width="'+step*.99+'" height="132"/>';
 }
 if(last<0){
  art+=brace(ax(0)-32,ax(7)+32,by()+19,X[0],Y-49,1,blue);
  art+=ring(ax(4),by(),30,19,1,fire)+arrow(ax(4),by()+21,X[1],Y-49,1,fire);
  art+=liveEq(problems[0],9,false,[blue,fire,blue],true);
 }else{
  const arr=['',String(16+old*2),plus?'+':'−','2',String(legs),'条',['原来的腿数',plus?'这次多了':'这次少了','现在的腿数'],[-1,.12,.26,.65,.87]];
  const f=go(t,.2,.48);
  const mark=ax(last)+(plus?2*rad+2:0);
  if(!plus)art+=grp(mark,by()+39,dot(-12,0,true,9)+dot(12,0,true,9)+path('M-23 8L23 -8',fire,3),1,f*.82);
  art+=ring(mark,by()+(plus?0:39),plus?rad*2.74:27,18,f,fire);
  art+=arrow(mark,by()+(plus?22:60),X[1],Y-50,f,fire);
  art+=liveEq(arr,t,false,[blue,fire,legs===22?fire:blue]);
 }
 return [art,hits];
}
function pairHome(i){return {x:X[0]+(i-1)*(mobile?76:70),y:mid}}
function pairTarget(i){return {x:ax(i)+rad*2+2.4,y:by()}}
const pairGroup=(i,visible)=>{const {x,y}=pairHome(i);return visible?'<rect class="hot grab" data-pair="'+i+'" role="button" tabindex="0" aria-label="第'+(i+1)+'组，拖给一只鸡或点一下" x="'+(x-(mobile?38:35))+'" y="'+(y-(mobile?49:40))+'" width="'+(mobile?76:70)+'" height="'+(mobile?98:80)+'"/>':''};
function twoDots(x,y,p=1,s=1){
 return grp(x,y,dot(-12,0,true,10)+dot(12,0,true,10)+ring(0,0,29,19,p,fire),s);
}
function showPairing(t,hand=null){
 let art='',hits='',front='',back='',rn=0,arrived=[],moving=false;
 const iy=mid;
 // With a hand on the paper we still use the film's same slot and landing geometry.
 const records=hand?hand.moves:[0,1,2].map((p)=>({p,j:5+p,progress:go(t,2.58+p*1.55,1.35)}));
 for(const v of records)if(v.progress>=.93)arrived.push(v.j);
 rn=arrived.length;
 const q=go(t,1.03,1.02);
 for(let j=0;j<8;j++){
  const a=records.find(r=>r.j===j);
  const f=a?a.progress:0, turn=zip(f,.86,.14),give=go(f,.58,.25);
  if(hand&&hand.over===j&&!a)art+=ring(ax(j),animalY,step*.485,54,1,fire);
  art+=perch(j,f>=.93,turn,1,1-.86*turn);
  art+=dot(ax(j)-rad-1.2-give*(rad*2+2.4),by(),false,rad)+dot(ax(j)+rad+1.2-give*(rad*2+2.4),by(),false,rad);
  if(f>=.93)art+=numTag(ax(j),animalY-54,arrived.indexOf(j)+1,go(f,.93,.07));
  if(hand)hits+=henSpot(j)
 }
 const left=X[0],cx=X[1],rx=X[2],right=left+(mobile?106:101);
 const br=go(t,.03,.67);
 back+=brace(left-(mobile?106:101),right,iy+25,left,Y-51,br,fire);
 if(t>1.05){
  const v=go(t,1.1,1.25);
  const docking=records.some(m=>!m.from&&m.progress>.28&&m.progress<.66);
  back+=grp(cx,iy,cutout(0,0,72,42)+(docking?'':txt(0,0,'一组',mobile?25:20,fire)),1,v);
  back+=arrow(cx,iy+24,cx,Y-51,v,fire);
 }
 if(t>1.45&&rn<3){
  const v=go(t,1.45,.6);
  back+=draw('M'+(right+6)+' '+iy+'H'+(cx-45)+'l-11 -8m11 8l-11 8',fire,2.4,v);
 }
 for(let k=0;k<3;k++){
   const pos=pairHome(k),m=records.find(x=>x.p===k),f=m?m.progress:0,drag=hand&&hand.hold?.p===k;
   const offset=m?pairTarget(m.j):pos;
   let x=mix(left+(k-1)*50,pos.x,q),y=iy,s=1;
   if(drag){x=hand.hold.x;y=hand.hold.y;s=1.15}
   else if(m){
    if(m.from){
     x=mix(m.from.x,offset.x,f);y=mix(m.from.y,offset.y,f)-Math.sin(Math.PI*f)*28;
    }else{
     const toCenter=go(f,0,.43),toPet=go(f,.46,.54);
     x=mix(mix(pos.x,cx,toCenter),offset.x,toPet);
     y=iy-34*Math.sin(toCenter*Math.PI)+(offset.y-iy)*toPet-24*Math.sin(toPet*Math.PI)
    }
    s=1-(mobile?.234:.12)*f;
   }
   if(f>0||drag)back+=cutout(pos.x,pos.y,53,33)+many(2,h=>'<circle cx="'+(pos.x+(h-.5)*22)+'" cy="'+pos.y+'" r="8" fill="none" stroke="#edab99" stroke-width="2"/>');
   if(drag||f>0&&f<1)moving=true;
   const token=twoDots(x,y,go(t,1.02+.25*k,.5),s);
   if(drag||f>0)front+=token;else art+=token;
   if(hand&&!m)hits+=pairGroup(k,true)
 }
 if(rn){
   const last=arrived[rn-1],alpha=rn===3?1:.9;
   if(!hand&&rn===3){
    back+=brace(ax(5)-34,ax(7)+35,by()+21,rx,Y-51,go(t,7,.53),blue);
   }else{
    back+=grp(rx,iy,txt(0,-2,'已换 '+rn+' 只',mobile?26:22,blue),1,alpha);
    if(rn===3)back+=arrow(rx,iy+21,rx,Y-51,go(t,7,.5),blue)
   }
 }
 let note=t<1.08?'把刚才少算的 6 条腿找出来。':t<2.42?'每只兔少算 2 条，所以每 2 条分成一组。':rn<3?'一组补给一只鸡，刚好变成一只兔。':'6 条腿，每 2 条一组，能补给 3 只兔。';
 if(hand&&rn<3)note=hand.message||(hand.hold?'松手，把这对红点补给小鸡。':rn?'已补给 '+rn+' 只，再把剩下的红点分完。':'把红点拖给鸡，或点一下红点。');
 return [back+art+front+liveEq(problems[3],t,!!hand,[fire,fire,blue]),hits,note];
}
function frame(i,t,hand=null){
 if(i===3)return showPairing(t,hand);
 const a=problems[i];let s='',note='',c=[blue,blue,fire];
 if(i===0){
  for(let j=0;j<8;j++){
    const start=1.5+j*.33,amount=go(t,start,.36);
    s+=perch(j,false,zip(t,start,.36))+beadRow(ax(j),by(),false,amount);
  }
  s+=brace(ax(0)-30,ax(7)+30,by()+20,X[0],Y-48,go(t,.03,.7));
  s+=ring(ax(4),by(),30,19,go(t,1.48,.62),fire)+arrow(ax(4),by()+20,X[1],Y-48,go(t,1.55,.78),fire);
  s+=grp(X[2],mid,txt(0,0,'共 16 条',mobile?26:21,blue),1,go(t,4.1,.52))+arrow(X[2],mid+20,X[2],Y-48,go(t,4.34,.52));
  c=[blue,fire,blue];
  note=t<1.5?'假设 8 个头都是鸡的头。':t<4.55?'每只鸡先放 2 个蓝点。一个点代表一条腿。':'每只鸡 2 条腿，8 只鸡一共有 16 条腿。'
 }else if(i===1){
  const v=go(t,3.8,1.04),gap=(W-88)/21;
  s+=many(8,j=>perch(j));
  for(let k=0;k<22;k++){
   const j=k>>1,rest=k>15,f=rest?v:go(t,1.31+.255*j,.73);
   const x=rest?X[2]+(k-18.5)*25:ax(j)+(k%2-.5)*(rad*2+2.5);
   s+=dot(mix(44+gap*k,x,f),mix(mid,rest?mid:by(),f)-Math.sin(Math.PI*f)*23,rest,rad)
  }
  s+=grp(0,0,brace(26,W-26,mid+13,X[0],Y-48,go(t,0,.62)),1,1-go(t,1.15,.35));
  s+=brace(ax(0)-30,ax(7)+30,by()+19,X[1],Y-48,go(t,3.49,.7));
  s+=brace(X[2]-76,X[2]+76,mid+15,X[2],Y-48,go(t,4.73,.55),fire);
  note=t<1.3?'题目里一共有 22 条腿。':t<4.58?'每只鸡先分 2 条。还剩几条没分？':'剩下的 6 个红点，就是少算的 6 条腿。'
 }else if(i===2){
  const q=go(t,1.46,1.22),r=go(t,3,1.12),scale=mobile?1.38:1.28;
  const y=mobile?126:90,base=mid;
  s+=face(X[0],y,true,scale,-3)+face(X[1],y,false,scale,4)+grp(X[2],y,face(-26,0,true,scale,-2),1,r);
  s+=many(4,k=>{const just=k>1,u=just?r:q;return dot(mix(X[0]+(k-1.5)*30,X[just?2:1]+(k%2-.5)*30,u),base-32*Math.sin(Math.PI*u),just,13)});
  s+=grp(X[0],base,many(4,j=>dot((j-1.5)*30,0,j>1,12,(j<2?q:r)*.26)));
  s+=grp(X[2]-60,base,dot(-15,0,false,12)+dot(15,0,false,12),1,r*.27);
  s+=brace(X[0]-62,X[0]+62,base+18,X[0],Y-48,go(t,0,.64));
  s+=arrow(X[1],base+19,X[1],Y-48,q);
  s+=ring(X[2],base,39,26,r,fire)+arrow(X[2],base+28,X[2],Y-48,r,fire);
  note=t<1.4?'一只兔有 4 条腿。':t<3?'把它当鸡时，有 2 条已经算过了。':'每把一只鸡换回兔子，只需要再补 2 条腿。'
 }else{
   const check=i===6,sub=i===4;
   const group1=go(t,.05,.73),group2=go(t,1.45,.75),end=go(t,check?4:sub?3.9:3.1,.72);
   const sort=sub&&solvedPositions?[...Array.from({length:8},(_,j)=>j).filter(j=>!solvedPositions.includes(j)),...solvedPositions]:null;
   const sorted=go(t,.18,1.16);
   for(let j=0;j<8;j++){
     const isRabbit=j>=5;
     const f=go(t,(isRabbit?1.56+(j-5)*.45:.2+j*.24),.4);
     const lift=go(t,1.8+(j-5)*.4,.48);
     const fade=sub&&isRabbit?1-.69*lift:1;
     const old=sort?sort[j]:j,dx=(ax(old)-ax(j))*(1-sorted);
     const dy=old===j?0:Math.sin(Math.PI*sorted)*(isRabbit?53:-12);
     s+=grp(dx,dy,perch(j,isRabbit,Math.sin(f*Math.PI),fade));
     if(check)s+=beadRow(ax(j),by(),isRabbit,f,rad);
     else if(!sub||!isRabbit)s+=numTag(ax(j),by(),isRabbit?j-4:j+1,sub?go(t,2.66+j*.3,.37):f);
     else s+=grp(ax(j),by(),path('M-8 -8L8 8M-8 8L8 -8',fire,4),lift)
   }
   if(sub){
     s+=brace(ax(0)-28,ax(7)+28,by()+24,X[0],Y-48,group1);
     s+=brace(ax(5)-30,ax(7)+28,by()+2,X[1],Y-48,group2,fire);
     s+=grp(X[2],mid,txt(0,0,'还剩 5 只',mobile?26:22,blue),1,end);
     s+=arrow(X[2],mid+20,X[2],Y-48,end);
     note=t<1.8?'8 只动物里，已经找到了 3 只兔。':'把 3 只兔划掉，数一数剩下的鸡。';c=[blue,fire,blue];
   }else{
     s+=brace(ax(0)-30,ax(4)+30,by()+23,X[0],check?mid-12:Y-48,group1);
     s+=brace(ax(5)-30,ax(7)+30,by()+23,X[1],check?mid-12:Y-48,group2,fire);
     s+=grp(X[2],mid+9,txt(0,0,check?'合计腿数':'合计头数',mobile?26:20,blue),1,end)+arrow(X[2],mid+26,X[2],Y-48,end);
     if(check)s+=grp(X[0],mid+8,txt(0,0,'5 × 2',mobile?32:23,blue),1,group1)+grp(X[1],mid+8,txt(0,0,'3 × 4',mobile?32:23,fire),1,group2);
     note=check?'鸡有 5 × 2 条腿，兔有 3 × 4 条腿，合起来正好 22 条。':'5 个鸡头，3 个兔头，一共 8 个头。';c=[blue,fire,blue]
   }
 }
 return [s+liveEq(a,t,false,c),'',note]
}
