// Original manipulatives for pages that ask for an experiment or construction.
;(()=>{
const ink='#222451',blue='#333fcb',pale='#e4e9ff',teal='#08745e',mint='#8edde0',red='#cc4323',gold='#ffdb54',paper='#fffdf6',geo='图形与几何',life='生活与推理',tau=2*Math.PI
const u=(v,a=0)=>Math.max(0,Math.min(1,v-a)),mix=(a,b,v)=>a+(b-a)*u(v),round=v=>+v.toFixed(3)
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)),rep=(n,f)=>seq(n,f).join(''),polar=(r,t)=>[r*Math.cos(t),r*Math.sin(t)]
const g=(x,y,s,deg=0)=>'<g transform="translate('+x+' '+y+') rotate('+deg+')">'+s+'</g>'
const fade=(k,s)=>k<=0?'':'<g opacity="'+u(k)+'">'+s+'</g>'
const box=(x,y,w,h,c=pale,b='none',r=8)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+b+'" stroke-width="2.5"/>'
const dot=(x,y,r,c,b='none',w=2.6)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+b+'" stroke-width="'+w+'"/>'
const path=(d,c='none',b=ink,w=3)=>'<path d="'+d+'" fill="'+c+'" stroke="'+b+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'
const poly=(a,c,b=ink,w=2)=>path('M'+a.join('L')+'Z',c,b,w)
const line=(x,y,X,Y,c=ink,w=3)=>path('M'+x+','+y+'L'+X+','+Y,'none',c,w)
const txt=(x,y,t,c=ink,size=24)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" dominant-baseline="central" text-anchor="middle" font-size="'+size+'" font-weight="680">'+t+'</text>'
const hit=(name,art)=>'<g data-hit="'+name+'">'+art+'</g>'
const grip=(x,y)=>hit('grip',dot(x,y,19,gold,ink)+line(x-4,y-7,x-4,y+7)+line(x+4,y-7,x+4,y+7)+dot(x,y,34,'transparent'))
const drag=(...path)=>[{drag:path}],tap=(x,y)=>[{tap:[x,y]}]
function make(id,grade,d,title,tags,sets,build){
 add(id,grade,d,title,tags,n=>{
  const i=n%sets.length,m=build(...sets[i],n),[ask,answer,no,why]=m.test
  const p=m.lab
  p.init??=0;p.min??=0;p.step??=1;p.buttons??=[]
  p.solved??=v=>v===p.max
  p.tap??=o=>o.v0>=p.max?0:o.v0+1
  p.label??=v=>p.solved(v)?'完成了':v?'再试一步':'开始试一试'
  if(id==='p-horse')p.duration=1050
  m.insight=why
  m.checkpoint={ask,answer,choices:(i+grade)%2?[answer,no]:[no,answer],why}
  m.kind??=d===geo?'shape':'life'
  m.exam={...p,reset:'重来',label:v=>p.solved(v)?'看图再作答':p.label(v),hint:v=>p.solved(v)?'观察图中的变化，在下面作答。':p.hint(v)}
  return m
 })
}
// Trace by signed angular increments, including the 12 o'clock crossing.
function turning(x,y,units){
 return {begin:o=>{
   o.angle=Math.atan2(o.y-y,o.x-x);o.n=0
   return Math.hypot(o.x-x,o.y-y)>14
 },move:o=>{
   const angle=Math.atan2(o.y-y,o.x-x)
   let d=angle-o.angle;d-=tau*Math.round(d/tau)
   if(Math.hypot(o.x-x,o.y-y)>13&&Math.abs(d)<1.6)o.n+=d
   o.angle=angle
   return o.v0+units*o.n/tau
 }}
}
function loop(x,y,r,turns=1){return drag(...seq(24*turns+1,i=>[x+Math.sin(i*tau/24)*r,y-Math.cos(i*tau/24)*r]))}
make('p-spin',2,geo,'陀螺上的两个点','旋转 中心 轨迹 画圆 远近',[[88,40],[49,92],[81,58],[36,76]],(a,b)=>{
 const name=a>b?'红点':'蓝点',C=156
 function draw(t){
   const k=u(t),angle=k*tau
   const trace=(r,c)=>path('M'+seq(49,i=>[C+r*Math.sin(angle*i/48),129-r*Math.cos(angle*i/48)]).join('L'),'none',c,5)+dot(C+r*Math.sin(angle),129-r*Math.cos(angle),12,c,paper,3)
   return dot(C,129,115,pale,blue)+rep(12,i=>g(C,129,line(0,-107,0,-101,blue),i*30))+
    g(C,129,line(0,0,0,-100,ink,4),k*360)+trace(a,red)+trace(b,blue)+dot(C,129,8,ink)+
    txt(436,38,'离中心有多远？')+rep(2,i=>{
     const y=93+i*60,c=i?blue:red,r=i?b:a
     return dot(330,y,8,c)+line(343,y,343+2.06*r,y,c,9)+dot(343+2.06*r,y,11,c)
    })+txt(440,220,k===1?'两点都转了一圈':'顺时针转动圆盘',teal,23)
 }
 return {q:'红、蓝两点跟着陀螺转一圈，哪个点画出的圆更大？',choices:['红点','蓝点','两个一样大'],a:name,
 steps:[['先找到不动的点','转轴在圆盘中心。右边两条线分别表示两点到转轴的距离。'],['一起转半圈','两个点同时转动。它们都没有靠近中心，也没有离开中心。'],['谁画的圆大？',name+'离中心更远，转过同样一圈，画出的圆更大。']],
 test:['如果在转轴正中间点一个点呢？','一直在原处','画出最大的圆','物体绕中心转，正好位于中心的点不移动。'],
 draw:t=>draw(t/2),lab:{tab:'转一转',goal:'按住圆盘上的彩点，顺时针转一圈。看两点留下的线。',max:24,draw:v=>draw(v/24),...turning(C,129,24),
 label:v=>v===24?'两点都回来了':v===12?'转了半圈':'一起转',
 buttons:[['半圈',12],['转一圈',24]],hint:v=>v===24?'看看右边两根线，哪根长？它对应哪个圆？':'中心不动。比较两点到中心的距离。',
 replay:loop(C,129,Math.max(a,b))}}
})
// A folded strip consists of two halves per person. Each new strip rotates
// about its own crease. The hand touches the crease between neighbours.
make('p-paper',2,geo,'剪出手拉手的纸人','折纸 剪纸 对折 轴对称 折痕 连接',[[2,true],[3,false],[4,true],[2,false]],(n,join)=>{
 const h=Math.min(65,243/n),X=300-n*h,Y=133,gap=join?0:11
 function half(s,c){
  return '<g transform="scale('+s+' 1)">'+path('M0 -78 A21 21 0 0 1 0 -36 L0 -30 L'+(h-gap)+' -30 v14 H17 V17 L24 64 H7 L0 26Z',c,c,2)+dot(8,-60,2.6,ink)+'</g>'
 }
 function art(v){
  const k=u(v),open=u(v,1),dist=h*Math.sin(open*Math.PI/2),center=mix(297,X+h,open)
  const body=rep(n,i=>{
   const j=n-1-i,x=center+2*dist*j
   return g(x,Y,half(-1,j%2?mint:'#9bb3ff')+half(1,j%2?mint:'#9bb3ff')+line(0,-80,0,66,ink,1.4)).replace('rotate(0)','scale('+Math.max(.015,dist/h)+' 1)')
  })
  const folded=rep(2*n,i=>box(304-i*1.4,47+i,Math.max(55,h),163,'#ffefb2',ink,1))+
   g(304-(2*n-1)*1.4,Y+6,half(1,'#91c9fa')+line(0,-81,0,65,red,4)+dot(h-gap,-24,7,gold,ink))
  return fade(1-open*4,folded+fade(k,txt(178,113,'身体靠折痕',red)+line(247,115,290,115,red)+txt(478,95,join?'手留到纸边':'手没到纸边',blue)+line(411,101,304+h-gap,115,blue)))+
   fade(open*4,body+rep(n-1,i=>dot(center+dist*(2*i+1),Y-23,8,'none',join?teal:red,3)))+
   txt(300,21,v<1?'折好纸，只画半个人':v<2?'看准两侧的折线':'纸展开了',ink,23)+
   txt(300,236,v<1?'点纸片，找出剪口':v<2?'把右边往外拉':'看看手和手之间有没有空隙',teal,23)
 }
 return {q:'纸条按图折成 '+n*2+' 层。只剪半个人，手臂'+(join?'留到纸边':'离纸边还差一点')+'。展开后会怎样？',choices:['手连在一起','每个人都分开'],a:join?'手连在一起':'每个人都分开',
 steps:[['对称的一半','半个头和身体紧靠折痕，打开后左右两半对称。'],['手臂的末端',join?'手臂一直伸到另一边的折痕，留住那里，不要剪断。':'手臂还没伸到纸边就剪掉，多出来的纸边被剪走了。'],['展开纸条',join?'每两层合成一个人，手臂在相邻的折痕处连着。':'每两层能拼出一个完整的人，手之间却留下了空隙。']],
 test:['让纸人连在一起，哪儿要留住？','手和手相接处','头顶上方','画一半要靠折痕。要让相邻纸人牵手，还要在手臂末端留下连接。'],
 draw:art,lab:{max:2,tab:'展开纸',draw:art,goal:'点纸片，找红色折痕和黄色手腕。再把纸片向右拉开。',
 label:v=>['找折痕','看剪口','检查连接处'][v],hint:v=>v===2?'看圈起来的位置。相邻的手有没有接上？':'一边是身体中线，另一边要看手臂伸到哪儿。',buttons:[['看剪口',1],['展开纸条',2]],
 move:o=>o.v0+(o.x-o.x0)/175,replay:[...tap(329,114),...drag([330,114],[506,114])]}}
})


// The asymmetric notch and coloured dot distinguish the three rigid motions.
make('p-design',2,geo,'一块花砖拼花边','小小设计师 平移 旋转 对称 图案',[[0,0],[1,1],[2,0],[0,2],[2,1],[1,0]],(how,i)=>{
 const ops=['平移','翻面','转动'],C=[blue,teal,red][i]
 const tile=box(-45,-45,90,90,[paper,'#ffefd7','#e8fdff'][(how+i)%3],ink,3)+path('M-42 -42 L40 -42 Q10 -9 -39 42 Z',C,'none')+dot(19,16,15,gold,ink)+dot(-6,-32,8,paper)+line(-31,-23,-31,3,paper,5)
 const trans=k=>'<g transform="rotate('+(how===2?k*90:0)+') scale('+(how===1?1-k*2:1)+' 1)">'+tile+'</g>'
 const design=t=>{
  const p=u(t),b=u(t,1)
  return txt(300,24,'看小白点和黄圆的位置',ink,23)+
   g(mix(144,241,b),118,tile)+fade(1-4*b,path('M213 118H264M251 107L264 118L251 129','none',teal,4))+
   box(287,72,92,92,pale,teal)+fade(1-p,txt(333,117,'？',teal,34))+
   fade(p*6,g(mix(144,333,p),118,trans(p)))+
   fade(1-b*5,txt(144,197,'第一块')+txt(333,197,'第二块'))+
   fade(b*5,g(333+b*92,118,tile)+g(333+b*184,118,trans(1)))+
   txt(300,237,t<1?'先把花砖带到右边':t<2?'两块能不能只靠平移重合？':'把这两块看成一组，向右平移',teal,22)
 }
 return {q:'用'+['蓝','绿','红'][i]+'色花砖拼花边。第一块怎样变成第二块？',
 a:ops[how],choices:ops,steps:[['先认准花纹','左上有白点，右下有黄圆。只看外面的正方形容易认错。'],['两块比一比',['花纹方向没变，只向右移动了。','翻到背面，左右交换，黄圆到了左下角。','顺时针转了四分之一圈，黄圆到了左下角，花纹也一起转。'][how]],['两块一组','把两块合成一组再平移。第三块和第一块相同，第四块和第二块相同。']],
 test:['只把花砖向右平移，白点会换角吗？','不会','一定会','平移改变位置，图案的方向不变。'],
 draw:design,lab:{max:2,tab:'拼花边',goal:'向右拖第一块，看第二块怎么摆。再拖一次，把两块一起向右移。',
 draw:design,move:o=>o.v0+(o.x-o.x0)/182,buttons:[['比两块',1],['拼一排',2]],
 label:v=>['认准白点','比一比','两块一组'][v],hint:v=>v===2?'从左往右数，第一块和第三块有什么关系？':'先看带白点的这一角，花纹朝向有没有变？',
 replay:[...drag([146,120],[331,120]),...drag([331,120],[513,120])]}}
})
// Orthographic projection. At the exact side and top views coincident
// faces obscure one another, so hidden blocks cannot add phantom squares.
make('p-stack-compare',4,geo,'两座积木看起来一样吗','观察物体 前面 左面 上面 不同视角',[[0,2,1],[0,1,0],[1,2,2],[2,0,0],[1,0,1],[2,1,2]],(left,right,aim)=>{
 const dirs=['正面','上面','左面']
 function block(X,k,t,c){
  const az=mix(.54,aim===2?Math.PI/2:0,t),el=mix(.47,aim===1?Math.PI/2:0,t)
  const pt=([x,y,z])=>[X+58*(x*Math.cos(az)-y*Math.sin(az)),128-58*(z*Math.cos(el)+(y*Math.cos(az)+x*Math.sin(az))*Math.sin(el))]
  const f=(points,color)=>poly(points.map(pt),color,ink,2.6)
  const cube=(x,z)=>{const v=(i,j,l)=>[x+i-1.5,j-.5,z+l-1],A=v(0,0,0),B=v(1,0,0),C=v(0,0,1),D=v(1,0,1),E=v(0,1,1)
   return (el>.001?f([C,D,v(1,1,1),E],gold):'')+
    (az>.001?f([A,C,E,v(0,1,0)],mint):'')+
    (el<1.57&&az<1.5707?f([A,B,D,C],c):'')
  }
  return rep(3,i=>cube(2-i,0)+(k===2-i?cube(k,1):''))
 }
 function scene(v){
  const k=u(v/2)
  return txt(300,24,k===1?'从'+dirs[aim]+'看':'两座积木各用了四块',ink,24)+
   block(153,left,k,'#b1c0ff')+block(447,right,k,'#f5b891')+
   txt(153,232,'甲',blue)+txt(447,232,'乙',red)+line(300,61,300,218,'#cbcde4',2)
 }
 const same=aim!==0
 return {q:'甲、乙两座积木各有一块放在第二层。从'+dirs[aim]+'看，两个图形一样吗？',choices:['一样','不一样'],a:same?'一样':'不一样',
 steps:[['找第二层','底下一排都是三块，上面那一块的位置不同。'],['对准'+dirs[aim],'移动视线，看同一直线上的小方块怎样互相遮住。'],['对照格子',['从正面看，高出来的方格位置不同。','从上面看，第二层盖住下面那块，只看到并排三个方格。','从左面看，同一排的小方块重合，只能看见上下两个方格。'][aim]]],
 test:['从一个方向看一样，摆法就一定相同吗？','不一定','一定相同','有些方块会被挡住。换一个方向，还能看见别的线索。'],
 draw:scene,lab:{max:2,draw:scene,tab:'换视角',goal:'向右拖积木，让甲乙同时转到指定视角。来回拖，看看哪些格子被挡住了。',
 label:v=>v===2?'从'+dirs[aim]+'看':'追踪第二层',hint:v=>v===2?'比较露在外面的方格和位置，再往回拖看原来的摆法。':'先找高出的一块，再拖到正对它们。',move:o=>o.v0+(o.x-o.x0)/120,
 buttons:[['看原样',0],['看'+dirs[aim],2]],replay:drag([130,153],[370,153])}}
})
// Fictional club game. Thresholds are arithmetic constraints, not diet advice.
make('p-meal',4,'统计与概率','午餐搭配的两个条件','营养午餐 数据表 不低于 不超过 筛选',[[0,2400,32],[1,2300,31],[2,2500,34],[1,2600,33]],(good,e,f)=>{
 const need=3000-e,room=50-f
 const food=[[need,room],[need-100,room-4],[need+200,room+3]]
 const names=['豆腐','鱼片','玉米'],items=seq(3,i=>food[(i-good+3)%3])
 const test=i=>items[i][0]>=need&&items[i][1]<=room
 function totals(i,p=1){return [e+Math.round(items[i][0]*p),f+Math.round(items[i][1]*p)]}
 function art(q,p=1){
  const [E,F]=q<0?[e,f]:totals(q,p)
  const bar=(y,value,goal,name,unit,valid)=>{
   const length=312,ratio=value/goal
   return txt(75,y,name,ink,23)+box(148,y-12,352,24,pale,'none',8)+
    box(148,y-12,length*ratio,24,valid?teal:'#e47340','none',8)+line(460,y-19,460,y+19,ink,3)+
    txt(550,y,value,valid?teal:red,24)
  }
  return bar(26,E,3000,'热量',null,E>=3000)+bar(79,F,50,'脂肪',null,F<=50)+
   rep(3,i=>{
    const x=103+i*197
    return hit('dish'+i,box(x-93,117,186,136,q===i?gold:paper,q===i?blue:ink,14)+
     txt(x,142,names[i],blue,25)+txt(x,186,items[i][0]+' 千焦',ink,24)+txt(x,227,items[i][1]+' 克',ink,24))
   })
 }

 const controls=names.map((a,i)=>[a,i+1])
 const status=v=>!v?'两道菜的合计':test(v-1)?'两个条件都符合':totals(v-1)[0]<3000?'热量还差 100 千焦':'脂肪多了 3 克'
 return {q:'搭配游戏规定，三道菜的热量至少 3000 千焦，脂肪最多 50 克。已有两道合计 '+e+' 千焦、'+f+' 克。第三道选哪一种？',choices:names,a:names[good],
 steps:[['读两条黑线','上面的条要够到线，下面的条不能越过线。先看两道菜的合计。'],['看热量','试着添上'+names[(good+2)%3]+'，热量够了，还要检查脂肪有没有超出。'],['看脂肪','只挑脂肪少的也可能热量不够。先拿掉第三道菜，再换一个试试。'],['同时满足两个条件','添上'+names[good]+'，两条都刚好到线。至少和最多都允许刚刚好。']],
 test:['脂肪最多 50 克，正好 50 克可以吗？','可以','必须少于 50 克','最多包含相等，至少也包含相等。两个条件必须同时满足。'],
 kind:'chart',draw:x=>x===0?art(-1):x<1?art((good+2)%3,x):x<1.5?art((good+2)%3,(1.5-x)*2):x<2.5?art((good+1)%3,1-Math.abs(x-2)*2):art(good,(x-2.5)*2),
 lab:{max:3,goal:'点下面的菜，比较两条。上条要够到黑线，下条不能超过黑线。可以换着试。',tab:'配一配',draw:(v,o,t)=>!t?art(Math.round(v)-1,Math.min(1,v)):t.t<.45&&t.a?art(t.a-1,1-t.t/.45):art(t.b-1,t.a?u((t.t-.45)/.55):t.t),discrete:true,
 buttons:controls,tap:o=>o.y>=107?1+Math.max(0,Math.min(2,Math.floor(o.x/200))):o.v0,solved:v=>v===good+1,label:status,hint:v=>test(Math.max(0,v-1))&&v?'两条都碰到线。说说两条黑线各表示什么。':v?'再换一种，看看能不能同时符合。':'黑线表示 3000 千焦和 50 克。',replay:tap(103+197*good,174)}}
})

// A sector keeps its radius, arc length and extrusion throughout the move.
// Alternate sectors occupy opposite sides of the row, with a half-pitch offset.
make('p56-slices',6,geo,'圆柱怎样切拼','圆柱 体积 推导 近似 转化 等积 扇形柱',[[3,5],[4,6],[2,4],[5,7]],(r,h)=>{
 const R=94,H=R*h/r*.51,S=.43,Y=126-H/2
 const area=round(3.14*r*r),volume=round(area*h)
 function pieces(n,v,refine){
  const pitch=tau/n,dx=R*Math.sin(pitch/2),dy=R*Math.cos(pitch/2),k=u(v,1),join=u(v,2)
  const open=Math.sin(k*Math.PI)*27,split=32*u(v)*(1-join)
  const parts=seq(n,i=>{
    const sign=i<n/2?1:-1,j=sign>0?i:n-1-i
    const delta=(j+.5)*pitch-Math.PI/2
    const start=-sign*Math.PI/2+sign*delta
    let angle=start-sign*delta*k
    const center=[300+open*Math.cos(start)+k*(2*j+(sign===1?.5:1.5)-n/2)*dx,
       open*Math.sin(start)+sign*(k*dy*.5-split)]
    // The two children start precisely inside their parent wedge.
    if(refine<1){
     const w=R*Math.sin(pitch),z=R*Math.cos(pitch),j0=Math.floor(j/2)
     center[0]=mix(300+(2*j0+(sign===1?.5:1.5)-n/4)*w,center[0],refine)
     center[1]=mix(sign*z/2,center[1],refine)
     angle+=sign*(j%2-.5)*pitch*(1-refine)
    }
    const point=(t,d=0)=>[center[0]+R*Math.cos(angle+t*pitch),Y+S*(center[1]+R*Math.sin(angle+t*pitch))+d]
    const c=[center[0],Y+S*center[1]],e=seq(9,j=>point(j/8-.5))
    const down=([x,y])=>[x,y+H]
    const front=[c,...e,c]
    const sides=front.slice(1).map((b,l)=>{
      const a=front[l]
      if(a[0]<b[0])return ''
      const col=l===0||l===front.length-2?'#858edd':sign>0?'#6e82d1':'#56b8ab'
      return poly([a,b,down(b),down(a)],col,col,1.2)
    }).join('')
    const outline=path('M'+down(e[0])+'L'+e.map(down).join('L'),'none',ink,1.3)
    const wall=sides?sides+(sign<0?outline:'')+line(...e[0],...down(e[0]),ink,1.25):''
    const top=poly([c,...e],sign>0?'#c6cfff':'#8fdac6',ink,n>16?1.1:1.65)
    return {z:center[1]+R*.55*Math.sin(angle),wall,top}
  }).sort((a,b)=>a.z-b.z)
  return parts.map(x=>x.wall).join('')+parts.map(x=>x.top).join('')
 }
 function draw(v){
  const count=v<=3?8:v<=4?16:32
  const fine=v<=3?1:u(v,count===16?3:4)
  return pieces(count,v,fine)+
   fade(u(v,2),line(506,Y-S*R/2,506,Y-S*R/2+H,red,4)+line(497,Y-S*R/2,515,Y-S*R/2,red)+line(497,Y-S*R/2+H,515,Y-S*R/2+H,red)+txt(550,Y-S*R/2+H/2,'高',red))+
   txt(300,20,v<1?'沿半径切成 8 份':v<2?'每块都和原来一样高':v<3?'两排尖端相对':'分成 '+count+' 份，比较弯边',blue,23)+
   txt(300,238,v<2?'没有拿掉任何一块':v<3?'把两排推到一起':v<4?'上下错开，尖端正好补空隙':'分得越细，越接近长方体',teal,23)
 }
 return {q:'圆柱底面半径 '+r+' 厘米，高 '+h+' 厘米。把它切开重拼，体积是多少立方厘米？（π 取 3.14）',a:volume,unit:'立方厘米',
 steps:[['从上到下切开','沿着半径竖直切，每一块都保留原来的高。'],['分成两半','看紫色和绿色的两组。每一组都占原来的一半，合起来还是整个圆柱。'],['把两排对齐','一排尖端朝里，另一排也朝里。两排左右错开半格。'],['交错拼起来','尖端填进另一排的空隙。没有丢掉材料，也没有增加材料，体积不变。'],['3.14 × '+r+' × '+r+' ＝ '+area,'底面的圆被拼成近似长方形，面积没变，仍是 '+area+' 平方厘米。弯边越来越平。'],[area+' × '+h+' ＝ '+volume,'越分越细，就越接近长方体。高还是 '+h+' 厘米，所以圆柱体积等于底面积乘高。']],
 test:['分成 8 块再拼好，已经是准确的长方体了吗？','还有弯边，只是近似','已经完全一样','分得越细，拼成的形状越接近长方体。无论分多少块，底面积、高和总体积都不变。'],
 draw,lab:{tab:'切一切',max:5,draw,goal:'把圆柱往右拖，分开、排齐、推拢。再分成 16 份、32 份，比较弯边。',
 label:v=>['先看圆柱','分成两半','尖端相对','拼好 8 份','拼好 16 份','拼好 32 份'][v],
 hint:v=>v<3?'追着一块看，它的高度变了吗？':v<5?'再分细一些。留意上下两条弯边。':'弯边越来越平，底面积和高始终不变。',
 buttons:[['分开',1],['排齐',2],['拼上',3],['16 份',4],['32 份',5]],move:o=>o.v0+(o.x-o.x0)/47,
 replay:drag([295,92],[531,92])}}
})
// The front and rear sprockets have a common linear pitch. A chain passing
// k teeth at the crank passes exactly k at the rear sprocket.
make('p-cycle',6,'数量关系','蹬一圈能走多远','自行车里的数学 比 齿轮 圆周长 正比例',[[36,18,60,1],[36,12,60,2],[32,16,50,2],[40,10,50,1]],(front,rear,d,turns)=>{
 const gear=front/rear,unit=3.14*d,n=gear*turns,step=front*turns,A=365,B=112,C=125,R=63,r=R/gear,pitch=tau*R/front
 function cog(x,r,n,a,color){
  return g(x,C,rep(n,i=>g(0,0,box(-pitch*.23,-r-4,pitch*.46,8,color,'none',1),i*360/n))+dot(0,0,r-1,paper,color,5)+
    rep(5,i=>g(0,0,line(0,0,0,3-r,color,4),72*i))+dot(0,2-r,7,red,paper,2)+dot(0,0,7,ink),a)
 }
 function scene(t){
  const passed=front*t,k=passed/rear
  const angle=Math.asin((R-r)/(A-B)),dx=Math.sin(angle),dy=Math.cos(angle)
  const x1=B-r*dx,x2=A-R*dx,L=Math.hypot(x2-x1,dy*(R-r))
  const chain=rep(2,i=>{
   const s=i?1:-1,Y1=C+s*r*dy,Y2=C+s*R*dy
   return line(x1,Y1,x2,Y2,ink,5)+rep(Math.ceil(L/pitch),j=>{
    const a=(j+(i?1-passed%1:passed%1))*pitch/L
    return a>1?'':dot(mix(x1,x2,a),mix(Y1,Y2,a),2.7,gold)
   })
  })
  const wheel=dot(B,C,81,'none',ink,5)+g(B,C,rep(12,i=>g(0,0,line(0,0,0,79,'#939bb5',1.8),30*i))+dot(0,-81,9,red,paper),k*360)
  const crank=g(A,C,line(0,0,0,-77,red,8)+grip(0,-77),t*360)
  return wheel+cog(B,r,rear,k*360,teal)+cog(A,R,front,t*360,blue)+chain+crank+
   txt(B,14,'后轮 '+(+k.toFixed(2))+' 圈',teal,23)+txt(A,14,'踏板 '+(+t.toFixed(2))+' 圈',blue,23)+
   txt(B,231,rear+' 齿',teal)+txt(A,231,front+' 齿',blue)+
   box(466,54,129,148,pale)+txt(531,83,'链条走过',ink,22)+txt(531,126,Math.floor(passed+.0001)+' 齿',red,23)+txt(531,173,'看红点',ink,22)
 }
 return {q:'前齿轮 '+front+' 齿，后齿轮 '+rear+' 齿，车轮直径 '+d+' 厘米。蹬 '+turns+' 圈，车不打滑，能走多少厘米？（π 取 3.14）',a:round(unit*n),unit:'厘米',kind:'relation',
 steps:[['一根链条','黄色把手代表踏板。前齿轮每走过一齿，链条也带动后齿轮走过一齿。'],[front+' ÷ '+rear+' ＝ '+gear,'前齿轮转一圈，后齿轮就转 '+gear+' 圈。看后轮边缘红点回到原处多少次。'],[gear+' × '+turns+' ＝ '+n,'后齿轮和后轮一起转。蹬 '+turns+' 圈，轮子转 '+n+' 圈。'],['3.14 × '+d+' ＝ '+unit,'用车轮直径算出车轮一圈滚过的长度，单位是厘米。'],[unit+' × '+n+' ＝ '+round(unit*n),'每转一圈就往前走一个车轮的周长，再乘车轮转过的圈数。']],
 test:['前齿轮和车轮不变，后齿轮的齿数减半，蹬一圈呢？','能走原来的两倍','只走原来的一半','链条带过的齿数不变。后齿轮转一圈用的齿数减半，转的圈数加倍。'],
 draw:x=>scene(u(x)+u(x,1)*(turns-1)),lab:{tab:'蹬一蹬',goal:'抓黄把手顺时针蹬 '+turns+' 圈。看后轮边缘的小红点回到顶部几次。',max:step,
  draw:v=>scene(v/front),...turning(A,C,front),label:v=>'前后各走过 '+v+' 齿',
  hint:v=>v===step?'前后齿轮走过一样多的齿，转的圈数一样吗？':'转动踏板，看小齿轮转得快还是慢。',
  buttons:[['蹬半圈',front/2],['蹬一圈',front],...(turns>1?[['蹬两圈',step]]:[])],replay:loop(A,C,77,turns)}}
})

make('p-horse',4,life,'田忌怎么排三匹马','策略 赛马 排列 对策 田忌赛马',[[[3,2,1]],[[2,3,1]],[[1,2,3]],[[1,3,2]]],(qi)=>{
 const order=[[3,2,1],[3,1,2],[2,3,1],[2,1,3],[1,2,3],[1,3,2]],name=v=>' 下中上'[v],show=a=>a.map(name).join('、')
 const score=a=>a.filter((v,i)=>v>qi[i]).length
 const right=order.findIndex(a=>score(a)===2)
 const horse=c=>path('M-17,-2 Q-24,-10 -25,0 M-15,5 L-19,11 M-8,5 L-3,11 M7,4 L14,10 M4,4 L1,11','none',c,4)+path('M-17,3 Q-21,-6 -11,-5 L3,-5 L9,-15 L11,-11 L20,-5 L18,0 L11,-1 L8,6 L-14,6Z',c,c,1)+dot(13,-7,1.6,paper)
 function race(i,t){
  const a=order[i],done=Math.min(3,Math.floor(t)),wins=score(a.slice(0,done))
  return txt(86,21,'出场顺序')+txt(300,21,'齐王 '+(done-wins)+'  ∶  '+wins+' 田忌',ink,23)+txt(539,21,'本场',ink,20)+rep(3,j=>{
   const y=44+j*71,s=u(t,j),king=qi[j]*2+1,guest=a[j]*2,fast=Math.max(king,guest)
   return box(15,y,567,64,j%2?'#f3f2e9':pale)+line(460,y+2,460,y+62,ink,3)+rep(2,m=>{
    const c=m?teal:blue,Y=y+17+31*m,val=m?guest:king
    return txt(68,Y,(m?'田 ':'齐 ')+(m&&t===0?'？':name(m?a[j]:qi[j])),c,22)+line(114,Y,447,Y,'#bfc4d8',1)+g(125+315*s*(10+val)/(10+fast),Y,horse(c))
   })+txt(533,y+32,s>=1?(king>guest?'齐王':'田忌'):'？',s<1?ink:king>guest?blue:teal)
  })
 }
 return {q:'齐王依次出'+show(qi)+'等马。同等级齐王略快，高一等就能赢。田忌怎样出马能拿下两场？',a:show(order[right]),choices:order.map(show),
 draw:t=>race(right,t),steps:[['列出所有排法','第一匹有 3 种选法，第二匹还剩 2 种，最后一匹就定了。共有 6 种。'],...qi.map((x,i)=>['第 '+(i+1)+' 场 · '+name(order[right][i])+' 对 '+name(x),x===3?'谁都跑不过齐王的上等马。这场用下等马，留下两匹快马。':'用高一等的马跑赢这一场。']) ,['回头查另五种','换一个出场顺序试跑，看还有没有另一种能赢两场的排法。']],
 test:['哪一种牺牲最划算？','下等马对上等马','上等马对上等马','用最慢的马跑必输的一场，才能让另两匹在各自的比赛中占优势。'],
 lab:{tab:'排一排',goal:'给田忌的马排出场顺序，试到赢两场。蓝马代表齐王，绿马代表田忌。',max:6,discrete:true,hideRange:true,
 draw:(v,h,t)=>race(v?Math.round(v)-1:0,v?3*(t?.t??1):0),label:v=>v?'第 '+v+' 种 · 赢 '+score(order[v-1])+' 场':'挑一种排法',
 hint:v=>v?score(order[v-1])===2?'换个排法再比一比。能赢两场的有几种？':'谁对上了齐王最快的马？把这场留给最慢的马试试。':'每匹马只能出场一次。点一下跑道也能换一组。',
 solved:v=>v===right+1,move:o=>o.v0,buttons:order.map((a,i)=>[show(a),i+1]),replay:[{key:'tool:'+right}]}}
})
make('p-calendar',3,life,'用四个方块做日历','活动日历 制作 年月日 星期 正方体 组合',[[2,11,7],[5,22,2],[9,29,1],[12,31,5]],(month,day,w)=>{
 const a=Math.floor(day/10),b=day%10,sw=a>2,week='日一二三四五六日'[w],m0=(month-1)%6+1,blk=i=>i===0?'甲':'乙'
 const m=[month+'月',String(a),String(b),'周'+week],card=[m0+' / '+(m0+6)+'月','甲','乙',w===7?'底座':'星期块']
 function draw(v){
  return box(17,147,566,17,ink)+rep(4,i=>{
   let x=21+i*143,k=u(v,i),d=i===2,c=i===0?blue:i===3?red:d?teal:ink
   const side=Math.max(.025,Math.abs(Math.cos(Math.PI*k)))
   const face=box(-59,-48,118,96,k<.5?pale:paper,c,8)+txt(0,0,k<.5?'？':m[i],c,i===1||i===2?55:32)
   return txt(x+60,22,card[i],c,21)+g(x+60,92,'<g transform="scale(1 '+side+')">'+face+'</g>',i===2&&b===9?180*(1-k):0)
  })+txt(300,192,'甲   0 1 2 3 4 5       乙   0 1 2 6 7 8',ink,25)+txt(300,232,v<2?'两块能交换位置，每块有 6 个面':b===9?'把乙块的 6 倒过来当 9':sw?'十位需要 3，只有甲块能放前面':'6 倒过来，还能表示 9',teal,23)
 }
 const answer=day===11||day===22?String(b):b===9?'6':'甲'
 return {q:'摆出 '+month+' 月 '+day+' 日，周'+week+'。'+(day===11||day===22?'同时摆出这一天的十位和个位，哪个数字要用两次？':b===9?'让哪个数字倒过来当 9？':'十位用哪个日期块？'),choices:b===9?['0','6','8']:day===31?['甲','乙']:['1','2','3'],a:answer,
 steps:[['四个方块，六个面','一个表示月份，两个表示日，最后一个表示星期。'],['每面放两个月份','同一面写两个月份，上下倒着写。把需要的月份转正。'],['十一日和二十二日','两块都要有 1、2。为摆出 01 至 09，两个方块还都要有 0。'],['给数字省出一个面','把 3、4、5 放在甲块，6、7、8 放在乙块。把 6 倒过来还能当 9。两块可以交换位置。'],['星期日怎么放？','星期一到星期六各占一面。把“周日”写在底座上，拿走星期块就能露出来。']],
 draw,test:['能把 1 只写在甲块上吗？','不能，摆不出 11','能，把甲块转两次','同一天的两个数字必须同时出现。'],
 lab:{tab:'做日历',goal:'点日历填入 '+month+' 月 '+day+' 日，周'+week+'。看两个日期块上哪些数字重复了。',max:4,draw,
 hint:v=>['一个面写两个月份，上下倒着写。','先放十位。只有甲块上有 3。','换另一块放个位，6 能翻成 9。','星期日藏在底座上。','换一天试试，能不能摆出 11 和 22？'][v],
 label:v=>['选月份','摆十位','摆个位','选星期','日历做好了'][v],buttons:[['月份',1],['十位',2],['个位',3],['星期',4]],replay:tap(521,99),tap:o=>Math.max(1,Math.min(4,1+Math.floor((o.x-10)/145)))}}
})

make('p-fish',5,geo,'方格鱼变形记','数对 位置 放大 倍数 横向 纵向 拉伸',[[2,1],[1,2],[2,2],[1,1]],(A,B)=>{
 const fish=[[0,4],[2,3],[4,4],[6,2],[4,0],[2,1],[0,0]],types=['不变','横向 × 2','纵向 × 2','都 × 2']
 const shape=(x,y,c,k)=>poly(fish.map(([a,b])=>[40+a*x*24,223-b*y*24]),c,k,3)+dot(40+x*4.75*24,223-2*y*24,4,k)
 function draw(v){
  const x=1+u(v)-u(v,1)+u(v,2),y=1+u(v,1),pt=[40+4*x*24,223-4*y*24]
  return rep(13,i=>line(40+24*i,31,40+24*i,223,'#bdc8e2',1)+txt(40+24*i,240,i,ink,16))+
   rep(9,i=>line(40,223-i*24,328,223-i*24,'#bdc8e2',1)+txt(21,223-24*i,i,ink,16))+
   shape(x,y,'#80e8cfaf',teal)+shape(1,1,'#dfe5ffab',blue)+dot(...pt,6,red)+
   txt(467,43,'原来 (4, 4)',blue)+txt(467,91,'现在 ('+round(x*4).toFixed(1).replace(/\.0$/,'')+', '+round(y*4).toFixed(1).replace(/\.0$/,'')+')',red)+
   txt(463,150,'宽 × '+x.toFixed(1).replace(/\.0$/,''),teal)+txt(463,195,'高 × '+y.toFixed(1).replace(/\.0$/,''),teal)
 }
 const end=A+2*B-3
 return {q:'把鱼上每个点的第一个数乘 '+A+'，第二个数乘 '+B+'。原来 (4, 4) 的点会在哪里？',a:'('+4*A+', '+4*B+')',choices:['(4, 4)','(4, 8)','(8, 4)','(8, 8)'],
 steps:[['先把红点找出来','看横轴第 4 格、纵轴第 4 格的位置。'],['只改第一个数','鱼变宽了，高度不变。'],['只改第二个数','从原图出发，鱼的高度变了，宽度不变。'],['两个数都乘 2','宽和高都翻倍。形状没变，图形放大了。']],
 draw,test:['只把第一个数乘 2，鱼会怎样？','变宽，高不变','变高，宽不变','数对先看列，再看行。两个方向一起扩大相同的倍数才不改变形状。'],
 lab:{tab:'拉一拉',max:3,init:end===0?3:0,goal:'把原图的宽乘 '+A+'，高乘 '+B+'。找红点的新位置。',draw,buttons:types.map((t,i)=>[t,i]),solved:v=>v===end,label:v=>types[v],
 hint:v=>v===3?'对着蓝色原图比较，长和高的倍数相同吗？':'看鱼的宽和高，分别数格子。',replay:[{key:'tool:'+end}]}}
})
make('p-bridge',5,'数量关系','车头到了，车尾呢','火车过桥 隧道 路程 速度 车长',[[600,150,3],[800,200,4],[720,180,3],[1200,300,5]],(b,l,t)=>{
 const speed=(b+l)/t,L=390*l/b,x0=102,X=492
 function draw(v){
  const x=x0+390*v,tail=x-L
  return box(7,164,586,43,'#b6e6fa')+rep(6,i=>box(x0+75*i,139,15,53,ink))+box(x0,131,390,15,ink)+line(8,131,592,131,ink)+
   line(x0,48,x0,215,blue)+line(X,48,X,215,blue)+txt(295,31,'桥长 '+b+' 米',blue)+line(x0,58,X,58,blue)+
   g(tail,80,box(0,1,L-30,45,teal,ink,4)+path('M'+(L-28)+',46v-45h12l16,22v23Z',gold,ink)+rep(3,i=>box(8+20*i,10,13,12,paper))+dot(12,46,6,ink)+dot(L-11,46,6,ink))+
   line(tail,67,tail,146,red,4)+dot(tail,70,6,red)+dot(x,70,6,teal)+
   line(x0,216,Math.min(x,X),216,blue,7)+(x>X?line(X,216,x,216,red,7):'')+
   txt(300,239,'车头走了 '+Math.round(b*v)+' 米 · '+(v>=1+l/b?'车尾刚下桥':v>=1?'车尾还在桥上':'看红线处的车尾'),ink,22)
 }
 return {q:'桥长 '+b+' 米。车头刚上桥到车尾刚下桥用 '+t+' 分钟，每分钟行 '+speed+' 米。车长多少米？',a:l,
 steps:[['车头刚上桥','红线跟着车尾，看它停在哪里。'],['车头到了桥对岸','车尾还在桥上。车头再走一个车长，车尾才能到对岸。'],[speed+' × '+t+' − '+b+' = '+l,'把车头走的全程减去桥长，剩下的正是一个车长。']],
 draw:t=>draw(u(t)+u(t,1)*l/b),test:['如果只计车头从桥的一端到另一端呢？','只走一个桥长','还要加上车长','同一辆车，选好一个点，从开始一直跟到结束。'],
 lab:{tab:'开火车',max:5,goal:'按住火车往右开，让红色车尾刚好离开大桥。',draw:v=>draw(v/4),move:o=>o.v0+(o.x-o.x0)*4/390,
 label:v=>v===5?'全车通过':v===4?'车头到对岸了':'车头走了 '+b*v/4+' 米',hint:v=>v===5?'多出来的红色线段有多长？':'留意车尾，车头到对岸还不算全车通过。',
 buttons:[['车头到对岸',4],['车尾到对岸',5]],replay:drag([63,100],[552,100])}}
})
make('p-return',5,'数量关系','折返以后在哪里碰面','折返 相遇 路程 速度和',[[900,110,90],[1200,160,140],[1500,170,130],[800,105,95]],(d,a,b)=>{
 const t=d*2/(a+b),extra=t*a-d
 function draw(k){
  const x=n=>49+500*n/d,A=a*t*k,B=b*t*k,M=x(d)
  return txt(65,25,'起点')+txt(535,25,'折返点')+line(49,55,49,206,ink,2)+line(M,45,M,208,ink,2)+
   line(49,77,M,77,pale,16)+line(49,115,M,115,pale,16)+line(49,179,M,179,pale,16)+
   line(49,77,x(Math.min(A,d)),77,red,9)+(A<=d?'':path('M549,77a19,19 0 0 1 0,38H'+x(2*d-A),'none',red,9))+
   line(49,179,x(B),179,teal,9)+dot(x(A>d?2*d-A:A),A>d?115:77,14,red)+dot(x(B),179,14,teal)+
   (k>=1?line(x(B),116,x(B),179,blue,3):'')+txt(300,230,'红 '+Math.round(A)+' 米    绿 '+Math.round(B)+' 米',ink,24)+txt(300,26,d+' 米',blue)
 }
 return {q:'折返点离起点 '+d+' 米。红、绿两人同时同地起跑，每分钟各跑 '+a+' 米和 '+b+' 米。从起跑到红折返回来和绿相遇，共用几分钟？',a:t,
 draw:v=>draw(u(v)*d/(a*t)+u(v,1)*(1-d/(a*t))),steps:[['同地同向出发','红跑得快，先到折返点。'],['红转身往回跑','看下方的绿线。红折回的那段，和绿跑的那段恰好能拼成一个单程。'],[d+' × 2 ÷（'+a+' ＋ '+b+'）= '+t,'两人一共跑了两个单程。红多跑的 '+extra+' 米，也是相遇地点到折返点的距离。']],
 test:['相遇时两人的路程合起来是多少？','两个单程','一个单程','快的人已经跑完一个单程。把他返回的那段和慢的人跑的路拼起来，又是一个单程。'],
 lab:{tab:'跟着跑',max:t,goal:'让红先转身，再找两个圆点上下对齐的时刻。',label:v=>v+' 分钟',draw:v=>draw(v/t),
 hint:v=>v===t?'红折回的一段，能补上绿线右边的空白。':'同向出发，红会先转身。',buttons:[['走一半时间',Math.floor(t/2)],['到相遇时',t]],replay:drag([51,77],[550,77])}}
})
make('p-taxfree',6,'数量关系','先拿掉免税的部分','百分数 纳税 免征 计税基数 税率',[[2400,600,20],[3000,900,10],[1800,600,15],[2000,400,5]],(n,free,r)=>{
 const v=n-free,tax=v*r/100,c=500*free/n
 function draw(t){
  const a=u(t),b=u(t,1),X=50+c*(1-a),w=500-c,h=w*r/100
  return txt(300,24,'题设报酬 '+n+' 元')+box(50,51-17*a,c,56,mint,teal)+txt(50+c/2,79-17*a,free,ink,23)+
   box(X,51+68*a,w,56,pale,blue)+txt(X+w/2,79+68*a,v,blue,25)+
   fade(a,txt(50+c+70,65,'免税',teal,22))+fade(b,box(X,119+57*b,h,56,gold,red,3)+txt(X+h+102,207,r+'% 的部分',red,23))+
   (t<1?txt(300,170,'绿色部分不参加计算',teal):'')
 }
 return {q:'按题目给的规则，报酬 '+n+' 元，免税 '+free+' 元，其余按 '+r+'% 缴税。税额是多少元？',a:tax,
 draw,steps:[['先分清两部分','绿色部分免税。不能直接把全部报酬乘税率。'],[n+' − '+free+' = '+v,'把免税部分留在上方，只看蓝色部分。'],[v+' × '+r+'% = '+tax,'黄色短条表示在蓝色部分中按这个比例取出的税额。这里用的是练习题的假设。']],
 test:['税率乘的是哪一段？','扣除免税部分后的报酬','所有报酬','先找百分率对应的总量，再乘百分率。'],
 lab:{tab:'分一分',goal:'把免税部分分出来，再从余下的报酬里取出税额。',max:2,draw,label:v=>['全部报酬','留下计税部分','找出税额'][v],
 hint:v=>v===2?'黄色占的是蓝色的几分之几？':'点一下把两段分开，再点一下看黄色短条。',buttons:[['分开两段',1],['取出税额',2]],replay:[{key:'tool:1'},{key:'tool:2'}]}}
})

make('p-compass',6,geo,'按住圆规画一圈','画圆 圆心 直径 半径 圆规 两脚',[[4],[6],[8],[10]],(d)=>{
 const cx=139,cy=131,r=19*d/2
 function draw(v){
  const k=u(v),a=k*tau,x=cx+Math.sin(a)*r,y=cy-Math.cos(a)*r
  const trace=path('M'+seq(91,i=>[cx+r*Math.sin(a*i/90),cy-r*Math.cos(a*i/90)]).join('L'),'none',blue,5)
  return trace+fade(k*4,line(cx,cy,cx,cy-r,'#c2c9e3',4))+fade((k-.5)*6,line(cx,cy,cx,cy+r,teal,4))+
   line(cx,cy,x,y,red,3)+g(cx,cy,path('M0,0 L-22,'+(-r/2)+' L0,'+(-r),'none',ink,7)+dot(-22,-r/2,8,mint,ink),360*k)+dot(cx,cy,7,teal)+grip(x,y)+
   txt(427,36,'针尖固定在圆心',teal,25)+txt(427,88,'两脚间距不变',ink)+line(425-r,153,425+r,153,teal,6)+line(425-r,153,425,153,red,6)+
   [-1,0,1].map(i=>line(425+i*r,138,425+i*r,168,ink,3)).join('')+txt(425,207,'直径 '+d+' 厘米')
 }
 return {q:'要画一个直径为 '+d+' 厘米的圆，圆规两脚要分开多少厘米？',a:d/2,
 draw:v=>draw(v/2),steps:[['先定圆心','针尖固定在圆心，笔尖落在圆上。两脚间的距离等于半径。'],['转到对面','红色半径和起初的那条半径在一条直线上，合成一条直径。'],[d+' ÷ 2 = '+d/2,'两脚间距始终不变，笔尖回到起点，圆就画好了。']],
 test:['换一个圆心，保持开口不变，会怎样？','位置变了，大小相同','位置相同，大小变了','圆心确定位置，半径决定大小。'],
 lab:{tab:'画一画',goal:'按住黄点顺时针画一圈，留意转到对面时的两条半径。',max:36,draw:v=>draw(v/36),...turning(cx,cy,36),
 label:v=>v===36?'画完一圈':v*10+'°',hint:v=>v===18?'转到对面了，两条半径合起来是什么？':'要让笔尖一直离圆心一样远。',buttons:[['转半圈',18],['画整圆',36]],replay:loop(cx,cy,r)}}
})
make('p-incircle',6,geo,'方框和圆窗之间','外圆内方 外方内圆 阴影面积 三角形 拼合 圆面积',[[3,1],[4,0],[5,1],[2,0]],(r,inner)=>{
 const circle=round(3.14*r*r),square=inner?2*r*r:4*r*r,X=145,Y=130,R=98,d=2*r
 function draw(v){
  const a=u(v),b=u(v,1)
  const slice=poly([[-R,0],[0,-R],[R,0]],paper,ink,2.4)
  const body=inner?dot(X,Y,R,gold,blue)+g(X,Y,slice):box(X-R,Y-R,R*2,R*2,gold,ink,0)+dot(X,Y,R,paper,blue)
  let s=inner?g(X,Y,poly([[-R,0],[0,R],[R,0]],paper,ink,2))+fade(a,line(X,Y,X,Y-R,red,4)):fade(a,line(X-R,Y-R,X+R,Y-R,red,6))
  return body+s+line(X-R,Y,X+R,Y,blue,4)+dot(X,Y,5,ink)+
   fade(a,inner?g(mix(X,435,a)-28*b,128-3*b,poly([[-83,0],[0,-83],[83,0]],mint,teal)+line(0,0,0,-83,red,4))+g(mix(X,435,a)+28*b,128+3*b,poly([[-83,0],[0,83],[83,0]],pale,blue)):box(mix(47,340,a),53,156,156,pale,blue,0)+line(340,53+78*b,496,53+78*b,red,6))+
   txt(433,19,'直径 '+d+' 厘米',blue,23)+txt(429,237,inner?'两个底相同的三角形':'边长等于直径',teal,22)
 }
 return {q:'圆的半径是 '+r+' 厘米，'+(inner?'内部正方形的四个顶点都在圆上':'外部正方形的四边都与圆相切')+'。黄色部分的面积是多少平方厘米？π 取 3.14。',a:round(Math.abs(circle-square)),
 draw,steps:[['看直径落在哪里',inner?'直径是正方形的对角线，不能拿它当边长。':'两条对边之间的距离正好等于直径。'],[inner?d+' × '+r+' ÷ 2 × 2 = '+square:d+' × '+d+' = '+square,inner?'沿直径分开。两个三角形的底都是直径，高都是半径。':'外框边长和直径相等，先算出正方形的面积。'],[(inner?circle+' − '+square:square+' − '+circle)+' = '+round(Math.abs(circle-square)),'用外面整个图形的面积，减去里层白色部分的面积。']],
 test:['正方形四个顶点都在圆上，直径等于它的什么？','对角线长','边长','直径贯穿圆心，连接正方形相对的两个顶点。'],
 lab:{tab:'拆一拆',goal:inner?'沿蓝色直径把白色正方形拆开，看看底和高。':'把红色边与蓝色直径比较，再看白色圆以外的部分。',max:2,draw,
 label:v=>v===2?'找到了面积关系':v?'看红色线段':'先找到直径',hint:v=>inner?'对角线将正方形平分。每个三角形有多高？':'正方形边长和半径是什么关系？',buttons:[[inner?'拆开两半':'对照边长',1],['看面积',2]],replay:drag([68,130],[535,130])}}
})

make('p-runway',6,life,'为什么外道要先往前站','确定起跑线 圆周长 跑道 弯道',[[1,2],[1,1],[1.25,2],[1.5,2]],(w,n)=>{
 const diff=round(n*3.14*w)
 function draw(t){
  const m=u(t),k=u(t,1),x=160,X=mix(438,161,m),y=121
  const track=(r,c)=>path('M'+x+','+(y-r)+'H'+X+'A'+r+','+r+' 0 0 1 '+X+','+(y+r)+'H'+x+'A'+r+','+r+' 0 0 1 '+x+','+(y-r),'none',c,6)
  return track(74,teal)+track(103,blue)+line(X,y-114,X,y-62,ink,4)+dot(X,y-74,8,red)+dot(X+103*Math.sin(k*n*.29),y-103*Math.cos(k*n*.29),9,gold,ink)+
   fade(m,line(57,y,263,y,blue,3)+line(86,y,234,y,teal,5)+txt(426,65,'直道一样长')+txt(426,113,'直径差 '+round(w*2)+' 米',blue,24)+txt(426,168,n+' 个半圆弯道',teal,24))+
   txt(300,241,k>=1?'黄点前移，抵掉多跑的弯道':'外道多跑了哪一段？',ink,22)
 }
 return {q:'按示意图，相邻跑线相距 '+w+' 米，直道一样长。经过 '+n+' 个半圆弯道，外道多跑多少米？π 取 3.14。',a:diff,
 steps:[['先比直道','两条跑线直道一样长，差距全在弯道。'],['把两段弯道拼成圆','两侧各多出一个道宽，直径相差两个道宽。'],[n+' × 3.14 × '+w+' = '+diff,'每经过一个半圆要多跑 π 乘道宽。外道起点前移相应的距离，就公平了。']],
 draw,test:['相邻跑道拼成的两个圆，直径相差多少？','两个道宽','一个道宽','两边各相差一个道宽。半圈的长度差正好等于一圈的一半。'],
 lab:{tab:'比跑道',max:2,goal:'把两段直道收起来，再把外道黄点往前挪。图中把道宽放大了。',draw,label:v=>['同一起点','对比弯道','错开起点'][v],
 hint:v=>v===2?'如果少跑一个弯道，起点需要怎样调整？':'拖动下方滑块，看外道多出的长度。',buttons:[['合拢弯道',1],['前移起点',2]],replay:drag([446,44],[25,48]),move:o=>o.v0+(o.x0-o.x)/210}}
})
make('p-savings',6,'统计与概率','一滴水积成多少','节约用水 收集数据 平均数 条形统计图 推算',[[[2,3,4],2],[[1,2,3],4],[[3,2,7],3],[[4,6,2],2]],(data,h)=>{
 const mean=data.reduce((x,y)=>x+y)/3,m=Math.max(...data)
 function draw(t){
  const k=u(t,1),f=u(t)
  return rep(3,i=>{
   const x=98+197*i,V=mix(data[i]*f,mean,k),y=201-128*V/m
   return box(x-56,63,112,138,pale,blue,5)+box(x-55,y,110,201-y,'#89dfe8','none',2)+txt(x,230,'第 '+(i+1)+' 个',ink,22)+
    txt(x,29,data[i]+' 升',blue)+txt(x,174,Number(V.toFixed(1))+' L',ink,23)
  })+fade(k,line(23,201-128*mean/m,577,201-128*mean/m,red,3))
 }
 return {q:'三个漏水的龙头，各接水 '+h+' 小时，分别接到 '+data.join('、')+' 升。按这样的速度，平均每个一天漏多少升？',a:mean*24/h,
 steps:[['时间要一样','三个量杯从空杯开始，同时接水，过同样长的时间再比。'],['读每根水柱','看清每杯都接了 '+h+' 小时。记录的不是一天的漏水量。'],['先移多补少，再推算','平均每个 '+h+' 小时漏 '+mean+' 升。一天有 '+24/h+' 段这样的时间，可以用平均数乘段数。']],
 draw,test:['有一杯接水时间只有其他杯的一半，怎样比较？','先换算成相同时长','直接看杯中有多少水','先让记录的时间单位一致，再算平均数。'],
 lab:{tab:'接水',max:2,draw,goal:'同时接水，再把三杯移到同样高。回课本页可以用统计表记录自己的数据。',label:v=>['空杯','同时停止','移多补少'][v],
 hint:v=>v===2?'水的总量没变。看红线下的平均数。':'上方是记录值，想想怎样让三个杯子一样满。',buttons:[['接水',1],['移多补少',2]],replay:drag([91,88],[536,125])}}
})
make('p-odd',6,'数与运算','奇数怎么铺成正方形','数与形 连续奇数 规律 面积 平方',[[5],[6],[7],[8]],(n)=>{
 const size=217/n,list=seq(n,i=>2*i+1)
 function draw(t){
  const v=Math.min(n,1+t),k=Math.floor(v+.00001)
  return rep(n,j=>rep(n,i=>{
    const level=Math.max(j,i),f=u(v,level)
    return fade(f,box(22+i*size+34*(1-f),238-size*(j+1)-22*(1-f),size-3,size-3,[blue,mint,red,gold][level%4],ink,3))
   }))+txt(415,54,'第 '+k+' 层',ink,26)+txt(415,110,'新添 '+(k*2-1)+' 块',blue)+txt(415,173,k+' × '+k+' = '+k*k,teal,31)+txt(415,219,'一共 '+k*k+' 块',ink,22)
 }
 return {q:list.join(' ＋ ')+' 等于多少？先把每个奇数摆成一层。',a:n*n,
 steps:seq(n,i=>i===0?['从一格开始','只有一个小方块，是边长为 1 的正方形。']:['添 '+(2*i+1)+' 块，边长变成 '+(i+1),'上面一行有 '+(i+1)+' 块，右边还缺 '+i+' 块。转角这块只数一次。'+(i===n-1?'从 1 开始的前 '+n+' 个奇数之和就等于 '+n+' 的平方。':'')]),
 draw,test:['边长从 8 变成 9，新的一层放几块？','17 块','18 块','一行和一列在角上共用一块，所以新增的数量总是奇数。'],
 lab:{tab:'铺方块',max:n-1,goal:'点图一层一层往外铺，直到边长为 '+n+'。',draw,label:v=>'边长 '+(v+1),hint:v=>v===n-1?'想想下一层要添几块。':'每添一层，最上面和最右边共用哪一块？',buttons:[['添一层',v=>Math.min(v+1,n-1)],['铺到最后',n-1]],replay:drag([68,211],[525,80])}}
})
make('p-halves',6,'数与运算','每次拿走剩下的一半','数与形 等比 折半 分数 加法 规律',[[3],[4],[5],[6]],(n)=>{
 const value='1/'+2**n
 function draw(t){
  const v=Math.floor(t),rem=2**(-v)*(1-(t-v)/2)
  return txt(300,36,'把整条看作 1',ink)+box(28,75,544,75,paper,ink,3)+rep(n,i=>{
   const w=544/2**(i+1)
   return box(572-2*w,76,w*u(t,i),73,[blue,teal,'#bf4b19'][i%3],'none',0)+(w>61?fade(u(t,i),txt(572-1.5*w,113,'1/'+(2**(i+1)),paper,23)):'')
  })+line(572-544*rem,68,572-544*rem,161,red,3)+path('M'+(572-272*rem)+',158V183H358','none',red,2)+
  txt(300,216,v?'还剩 1/'+2**v:'还剩整条',red,26)
 }
 return {q:'从整条纸带开始，每次涂掉剩下部分的一半。涂 '+n+' 次后，还有整条的几分之几没涂？',a:value,
 draw,steps:seq(n+1,i=>i===0?['把整条分成两份','先找到一半，再看剩下的部分。']:['第 '+i+' 次，剩 1/'+2**i,'只把上次剩下的部分平分，一份涂色，一份留白。'+(i===n?'每次都能再分，有限次以后总会留下一点。一直这样加，和会无限接近 1。':'')]),
 test:['涂了 10 次，白色部分还有吗？','还有很小的一段','刚好涂完','每次都让空白长度减半。有限次之后仍有空白。'],
 lab:{tab:'涂一半',goal:'每点一次，给白色部分的一半涂色。试 '+n+' 次。',max:n,draw,label:v=>'已涂 '+v+' 次',hint:v=>v===n?'空白部分离零越来越近，真的已经没有了吗？':'下一次要平分的是白色部分。',buttons:[['再涂一半',v=>Math.min(n,v+1)],['连续涂到第 '+n+' 次',n]],replay:drag([55,125],[543,125])}}
})

make('p-grid-four',4,'数与运算','移动方框找四个数','相邻四数 方阵 规律 有序 不重不漏',[[1],[2],[3],[5]],(f)=>{
 const a=[[1,15,14,4],[12,6,7,9],[8,10,11,5],[13,3,2,16]],val=(i,j)=>f*a[j][i],total=f*34
 const at=n=>[n%3,Math.floor(n/3)],sum=n=>{const [x,y]=at(n);return val(x,y)+val(x+1,y)+val(x,y+1)+val(x+1,y+1)}
 const matches=seq(9,i=>sum(i)===total).filter(Boolean).length
 function draw(t){
  const n=Math.round(t),d=Math.floor(t),[x,y]=at(n),p=at(d),r=at(Math.min(8,d+1)),k=t-d
  return rep(16,i=>box(44+i%4*58,15+Math.floor(i/4)*58,56,56,pale)+txt(72+i%4*58,43+Math.floor(i/4)*58,f*a[Math.floor(i/4)][i%4],ink,26))+
   box(42+mix(p[0],r[0],k)*58,13+mix(p[1],r[1],k)*58,118,118,'#ffdb5466',red)+
   txt(430,37,'方框内的和',ink)+txt(430,91,[val(x,y),val(x+1,y),val(x,y+1),val(x+1,y+1)].join('＋'),ink,22)+txt(430,143,sum(n),sum(n)===total?teal:red,36)+
   rep(9,i=>dot(317+i*28,213,10,i<=n?sum(i)===total?teal:red:pale))
 }
 return {q:'用 2 × 2 的方框圈相邻四个数，和是 '+total+' 的位置一共有几处？',a:matches,
 draw:v=>draw(4*v),steps:[['找第一格','从最左上角开始。这个框里有两行，每行两个数。'],['从左到右，再往下一行','看右下的点。绿色是符合条件的位置，橙色是不符合的。每一行能放三个框。'],['数一数绿色的点','三行各三个，共检查九处。前一个框和后一个框可以共用一些数。']],
 test:['两个方框可以共用一列数吗？','可以，位置不同就行','不行，数用过就不能再用','按方框左上角的位置逐行移动，就能不重复也不遗漏。'],
 lab:{tab:'移方框',max:8,goal:'点格子选方框的左上角，或按顺序查完九个位置。绿点表示符合。',draw,
 label:v=>'第 '+(1+v)+' 处 · 和是 '+sum(v),hint:v=>'查到这里一共 '+seq(v+1,i=>sum(i)===total).filter(Boolean).length+' 处符合。',
 buttons:[['前一格',v=>Math.max(v-1,0)],['后一格',v=>Math.min(8,v+1)]],tap:o=>Math.min(2,Math.max(0,Math.floor((o.x-44)/58)))+3*Math.min(2,Math.max(0,Math.floor((o.y-15)/58))),replay:tap(187,159)}}
})
make('p-monk',4,life,'百僧百馍怎么分','鸡兔同笼 一物多人 同一单位 换算 假设',[[100],[20],[32],[48]],(n)=>{
 const big=n/4
 function draw(v){
  const q=Math.round(v),w=504/(n*3),used=n+8*v
  const adult=rep(3,i=>box(62+i*86,43,78,48,gold,ink,14)+rep(2,j=>line(88+i*86+26*j,44,88+i*86+26*j,90,ink,2)))
  return txt(187,21,'大和尚一人',ink,22)+adult+txt(447,21,'小和尚一人',ink,22)+box(434,43,26,48,mint,ink,8)+
   txt(300,124,'一个馍分 3 份，合计 '+(n*3)+' 份',ink,24)+box(48,159,504,40,pale,ink,3)+box(48,159,9*v*w,40,gold,'none',2)+box(48+9*v*w,159,(n-v)*w,40,mint,'none',2)+
   txt(300,228,q+' 大 ＋ '+(n-q)+' 小，用了 '+Math.round(used)+' 份',ink,23)
 }
 return {q:n+' 个和尚分 '+n+' 个馒头。大和尚每人吃 3 个，小和尚 3 人分 1 个。大和尚有几人？',a:big,
 draw:t=>draw(big*u(t,1)),steps:[['把一个馒头分成三份','小和尚一人吃一份，大和尚一人吃九份。'],['假设全是小和尚','先分出去 '+n+' 份，还剩 '+n*2+' 份。把一个小和尚换成大和尚，就多用 8 份。'],[n*2+' ÷ 8 = '+big,'一共要换 '+big+' 人。还能用大小和尚的人数和吃掉的份数分别验算。']],
 test:['每次要补几份？','九份减去一份','三份减去一份','原来已经给每人一份，所以只补八份。'],
 lab:{tab:'分馒头',goal:'拖下面的彩条。把小和尚换成大和尚，直到馒头刚好分完。',max:big,draw,move:o=>o.v0+(o.x-o.x0)*big/330,
 label:v=>v+' 个大和尚',hint:v=>v===big?'用两种颜色分别验算人数和份数。':'黄条表示大和尚吃的份数，绿色表示小和尚吃的份数。',buttons:[['换一人',v=>Math.min(v+1,big)],['换五人',v=>Math.min(v+5,big)]],replay:drag([63,177],[421,177])}}
})

make('p-halfstep',6,'数与运算','零点左边的半格','数轴 负数 小数 半格 相反数 原点',[[5,-1],[3,1],[7,-1],[1,1]],(steps,sign)=>{
 const x=300+30*steps*sign,ans=steps*sign/2
 const note=(n)=>n<0?'−'+(-n):String(n)
 function draw(t){
  const pt=mix(300,x,t),n=steps*t
  return txt(300,31,'每两个小格表示 1 米',ink,23)+
   line(30,133,577,133,ink,3)+path('M564,124L578,133L564,142')+
   rep(17,i=>line(60+i*30,133,60+i*30,i%2?122:110,ink,2.6)+(i%2?'':txt(60+i*30,162,note(i/2-4),ink,21)))+
   line(300,73,300,194,teal,2)+line(x,83,x,133,red,3)+txt(x,65,'A',red)+
   line(300,102,pt,102,blue,5)+rep(steps,i=>fade(u(n,i),dot(300+(i+1)*sign*30,102,6,blue)))+grip(pt,102)+
   txt(300,222,'从 0 向'+(sign<0?'左':'右')+'走 '+Math.round(n)+' 个小格',blue)
 }
 return {q:'A 点在 0 的'+(sign<0?'左':'右')+'边。每一大格是 1 米。A 表示多少米？',a:ans,
 draw:t=>draw(t/2),steps:[['先找零点','0 的左边用负数，右边用正数。'],['把小格和大格分清','相邻两个整数之间有两个小格，每小格表示 0.5 米。'],[steps+' × 0.5 = '+(steps/2),'离 0 有 '+steps/2+' 米，方向向'+(sign<0?'左，添上负号':'右，用正数')+'，所以写作 '+note(ans)+' 米。']],
 test:['把点翻到 0 的另一边，离 0 的距离变不变？','距离不变','距离加倍','符号表示方向，走过几个小格表示距离。'],
 lab:{tab:'数半格',max:steps,goal:'拖动黄点从 0 走到 A。看清每一大格里有几个小格。',draw:v=>draw(v/steps),
 move:o=>o.v0+sign*(o.x-o.x0)/30,buttons:[['退一小格',v=>Math.max(v-1,0)],['进一步',v=>Math.min(steps,v+1)]],label:v=>v+' 小格',
 hint:v=>v===steps?'先算距离，再根据左右判断正负。':'两小格合一大格。',replay:drag([300,102],[x,102])}}
})
make('p-tickets',4,'数量关系','凑到团购人数就省钱吗','团体票 方案 比较 费用 四则运算 选择',[[7,3],[3,7],[5,5],[6,3]],(adult,kid)=>{
 const total=adult+kid,one=adult*14+kid*6,group=10*total,allowed=total>=10,result=allowed?(one===group?'一样多':one<group?'分别买':'买团体票'):'分别买'
 function draw(v){
  const a=u(v),b=u(v,1)
  return rep(10,i=>{
   const x=48+56*i,price=i<adult?14:6
   return box(x-23,22,46,61,i>=total?pale:i<adult?mint:gold,ink)+txt(x,41,i>=total?'空':i<adult?'大':'小',ink,20)+txt(x,66,i>=total?'':price,ink,19)
  })+txt(90,133,'分别买',ink,22)+box(153,113,one*a*2.82,40,mint)+fade(a,txt(529,133,one+' 元',teal,23))+
    txt(90,209,'买团体票',ink,22)+(allowed?box(153,189,group*b*2.82,40,gold)+fade(b,txt(529,209,group+' 元',ink,23)):fade(b,txt(339,209,'人数还不够',red,23)))
 }
 return {q:adult+' 位大人和 '+kid+' 个孩子一起买票。大人 14 元，孩子 6 元。实到 10 人起可买每人 10 元的团体票。哪种省钱？',choices:['分别买','买团体票','一样多'],a:result,
 draw,steps:[['先数人数','实际有 '+total+' 人，'+(allowed?'达到了团购门槛。':'不满足团购人数条件。')],['14 × '+adult+' ＋ 6 × '+kid+' = '+one,'分别买就把大人和孩子的费用加起来。'],[allowed?'10 × '+total+' = '+group:'不足十人','团体票让每个大人少付 4 元，也让每个孩子多付 4 元。'+(allowed?'比较两条的长短就知道哪种划算。':'这里必须按原价分别买。')]],
 test:['同样十个人，孩子越多，分别买会怎样？','总价更低','总价更高','先判断是否符合团购条件，再比较总费用。'],
 lab:{tab:'比方案',goal:'先算分别买的总价，再查能不能买团体票、能省多少钱。',max:2,draw,
 label:v=>['先数人','分别买票','核对团购条件'][v],hint:v=>v===2?'先看人数够不够，再看两种票价。':'绿色是大人，黄色是孩子。',buttons:[['分别买',1],['看团购',2]],replay:drag([84,107],[534,122])}}
})
})()
