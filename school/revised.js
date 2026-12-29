// Small, original manipulatives for the revised curriculum.
;(()=>{
 const I='#222451',B='#3545cc',R='#c6432b',G='#007864',Y='#ffda53',M='#b2efdc',L='#dce3ff',W='#fffcf2',P='#ffb798'
 const clamp=(n,max=1)=>Math.min(max,Math.max(n,0)),mix=(a,b,t)=>a+(b-a)*clamp(t)
 const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const move=(x,y,s,d=0,z=1)=>'<g transform="translate('+x+' '+y+') rotate('+d+') scale('+z+')">'+s+'</g>'
 const fade=(t,s)=>'<g opacity="'+clamp(t)+'">'+s+'</g>'
 const circle=(x,y,r,c,s=I,w=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>'
 const rect=(x,y,w,h,c,s=I,r=9)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" stroke="'+s+'" stroke-width="3" fill="'+c+'"/>'
 const path=(d,c='none',s=I,w=3)=>'<path d="'+d+'" stroke-linejoin="round" stroke-linecap="round" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>'
 const line=(x,y,X,T,c=I,w=3)=>path('M'+x+' '+y+'L'+X+' '+T,'none',c,w)
 const tx=(x,y,t,c=I,h=25)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+h+'" text-anchor="middle" font-weight="700" dominant-baseline="central">'+t+'</text>'
 const panda=(x,y,c=Y,scale=1,d=0)=>move(x,y,rect(-17,12,34,28,c,I,10)+circle(-19,-13,10,I)+circle(19,-13,10,I)+circle(0,0,25,W)+rep(2,i=>move(i?10:-10,-2,circle(0,0,6,I)+circle(-2,-2,2,W,W,1)))+path('M-4 9 Q0 14 4 9')+circle(0,6,2,I),d,scale)
 const chip=(x,y,t,c=W,w=112)=>rect(x-w/2,y-20,w,40,c,I,12)+tx(x,y,t,I,23)
 const flags=(x,y,n,c)=>rep(n,i=>move(x+41*i,y,line(0,-12,0,24)+path('M0 -12H29L21 -1L29 10H0Z',c)))
 const drag=(x,y,a,b)=>[{drag:[[x,y],[a,b]]}]
 const add=(n,title,goal,parts,draw,attrs={})=>{
  const max=parts.length-1
  const at=v=>parts[clamp(Math.round(v),max)].split('|')
  extendPage('new',n,{title,goal,max,draw,label:v=>at(v)[0],hint:v=>at(v)[1],
    move:o=>o.v0+(o.x-o.x0)*max/375,...attrs})
 }
 add(1,'熊猫抱团赛','三只抱一团！点一只熊猫试试，落单的小家伙还差几个朋友？',[
  '先数一数|七只熊猫都到齐了。每个小岛只能站三只。',
  '第一团|一只对一个脚印。还剩四只没上岛。',
  '第二团|三只再加三只，有六只找到同伴了。',
  '还差两位|最后一只占了一个脚印。空着的两个位置，就是还缺的伙伴。'
 ],v=>rep(3,j=>rect(13+196*j,110,182,106,clamp(v-j)>.8?M:L,I,50)+rep(3,i=>circle(48+196*j+55*i,173,18,W,'#95a5c8',2))+tx(102+196*j,231,Math.round(clamp(v-j)*(j===2?1:3))+' / 3'))+
  rep(7,i=>{const j=Math.floor(i/3),t=clamp((v-j)*1.45-i%3*.21)
   return panda(mix(57+81*i,48+196*j+55*(i%3),t),mix(50,152,t)-20*Math.sin(Math.PI*t),[Y,M,P][j],.83,Math.sin(t*Math.PI)*15)})+
  fade(v-2,tx(476,55,'谁来陪我？',G)))
 add(2,'谁抢不到椅子？','点一把椅子让熊猫入座。再试着添椅子，刚刚好时停下。',[
  '有四把椅子|先猜哪只熊猫会站着。椅子分得开，看起来会不会更多？',
  '少一把|每人只能坐一把，最后一只还站着。试试给它添一把。',
  '刚刚好！|每只熊猫都坐下了，也没有空椅子。再多一把会发生什么？',
  '多一把了|空着的那把说明椅子多了。点空椅子，撤一把就能重新配对。'
 ],v=>{
  const t=clamp(v)
  const chair=(x,y)=>move(x,y,rect(-27,-35,54,70,L,I,10)+line(-24,29,-24,55)+line(24,29,24,55)+rect(-36,20,72,15,Y,I,6))
  return rep(6,i=>fade(i<4?1:v-(i-3),chair(mix(70+151*i,65+94*i,t),mix(152,161,t))))+
  rep(5,i=>{const h=clamp(i===4?v-1:v)
   return panda(65+i*94,mix(41,140,h)-15*Math.sin(Math.PI*h),i===4?P:M,.98,8*Math.sin(h*Math.PI))})+
  fade(1-Math.abs(v-1),tx(507,102,'？',R,32))+fade(1-Math.abs(v-2),tx(282,49,'每只都有座！',G))+
  fade(v-2,tx(535,85,'空',R))+
  tx(300,234,'熊猫 5 只　椅子 '+(4+Math.round(clamp(v-1,2)))+' 把',B)
 },{buttons:[['分座位',1]],tools:[['添一把',1],['撤一把',-1]],tap:o=>o.v0===3?2:o.v0+1,solved:v=>v===2,replay:[{tap:[265,165]},{tap:[477,160]},{tap:[534,166]},{tap:[541,175]}]})
 add(3,'书桌小管家','把书从右下角推到左上角，再看看笔袋应该放在哪一边。',[
  '先看左右|站在桌边向前看，哪边是你的左手？',
  '只向左还不够|书到了左边，可它还在下方。还要向哪儿推？',
  '左和上都对了|从桌子下沿往上看，书在左上角，笔袋在右上角。'
 ],v=>rect(40,9,520,206,'#ffe6b9',I,18)+line(300,15,300,208,'#bd9157',2)+line(49,111,551,111,'#bd9157',2)+
   rep(2,i=>tx(i?480:118,232,i?'右手':'左手',B,22))+move(300,227,circle(-15,-8,8,I)+circle(15,-8,8,I)+circle(0,1,20,W)+rect(-13,16,26,10,M,I,5))+
   move(mix(478,123,v),mix(161,61,v-1),rect(-50,-39,100,78,B,I,5)+rect(-42,-33,85,62,L,I,4)+tx(0,0,'数学',B),-5)+
   move(mix(253,458,v-1),66,rect(-45,-18,90,36,P,I,17)+line(-34,-4,34,-4),5),
   {move:o=>o.v0+(o.x0-o.x)/355+(o.y0-o.y)/100,replay:drag(478,161,123,61)})
 add(4,'熊猫合影换队形','先按照围巾颜色排队，再点一次，改成前后两排。别让一只熊猫被数两次。',[
  '拍合影啦|数一数一共有几只。你是从哪一只开始数的？',
  '按颜色找朋友|黄围巾有五只，绿围巾有四只。五加四是九。',
  '换个角度数|前排三只，后排六只。只变了站法，一只也没进来或离开。'
 ],v=>tx(300,25,['数一数','5 ＋ 4 ＝ 9','6 ＋ 3 ＝ 9'][Math.round(v)],B)+
  rep(9,i=>{const x=mix(68+(i*127)%460,i<5?60+i*54:374+(i-5)*54,v),y=mix(76+(i%4)*42,130+(i%2)*28,v)
   return panda(mix(x,i<6?98+80*i:198+100*(i-6),v-1),mix(y,i<6?87:186,v-1),i<5?Y:M,.85)}))
 const elephant=move(0,0,path('M-67 -22Q-87 -53 -86 -16L-83 0')+rect(-66,-63,112,66,'#a4b6f0',I,26)+rect(-53,-24,22,37,'#9baee9')+rect(9,-24,22,37,'#9baee9')+circle(45,-50,33,'#b7cbff')+circle(21,-47,25,'#a4b6f0')+circle(55,-56,3,I)+path('M71 -46 Q70 3 98 -26L90 -32 Q79 -20 83 -52','#b7cbff'))
 const stones=v=>rep(4,i=>fade(v-i,move(-84+56*i,-76+34*clamp(v-i),path('M-20 0L-15 -23L3 -34L17 -27L20 0Z','#7687ac')+path('M-25 -16H25L21 0H-21Z','#ffda53'))))
 add(5,'给大象称体重','点船记下水线。请大象上岸，再往船上加石头。什么时候该停？',[
  '先记一条线|大象让船沉了一些。看船身和水面相接的地方。',
  '大象上岸|船变轻，红线离开水面了。先装一筐称过的石头。',
  '一筐五百千克|石头越多，船沉得越深。离红线还差一段。',
  '有两筐了|两筐合计一千千克。再添一筐试一试。',
  '水线重合！|同一艘船，水面到达同一刻度。三筐共一千五百千克，就是大象的质量。',
  '装多了|红线沉到水下，石头比大象重了。卸掉一筐，看看水线。'
 ],v=>{
  const lift=clamp(v),n=clamp(v-1,4),y=158-48*lift+16*n
  return rect(0,158,600,102,'#aeebf3','none',0)+
    move(233,y,path('M-168 -39 H168L122 38H-119Z','#e8a166')+
     path('M-157 -23H157','#fff','#903e28',5)+
     fade(1-lift,move(-12,-54,elephant,0,1.04))+
     stones(n)+line(-143,0,142,0,R,6)+line(151,0,190,0,R,4))+
    path('M0 158H600V260H0Z','#39a2cf55','none')+line(0,158,600,158,B,3)+
    line(94,y,375,y,R,5)+line(381,y,447,y,R,3)+tx(541,190,'水面',B,24)+tx(464,y-19,'红线',R,22)+
    chip(490,35,v<.5?'大象':Math.round(n)+' 筐',L,132)+tx(270,228,v<.5?'记下吃水深度':Math.round(n)+' × 500 ＝ '+Math.round(n)*500+' 千克')
 },{tap:o=>o.v0===5?4:o.v0+1,buttons:[['大象上岸',1],['大象上船',0]],tools:[['加一筐',1],['卸一筐',-1]],solved:v=>v===4,replay:[{key:0},...Array.from({length:5},()=>({tap:[275,121]}))]})
 add(6,'小旗比拼赛','点旗子对齐两队，再点一下找出多的那一段。最后换个问题，知道差，能找出红旗面数吗？',[
  '找相同的起点|蓝队八面，红队五面。哪一队更多？',
  '一面配一面|一样多的部分是五面，两边都不参与比较。',
  '蓝队多三面|剩下三面蓝旗。八减五等于三，五加三能得到八。',
  '交换问号|已知蓝队八面，比红队多三面。求红队时用八减三。'
 ],v=>flags(mix(54,96,v),71,8,L)+flags(mix(231,96,v),166,5,P)+
  fade(v,rep(5,i=>line(105+i*41,101,105+i*41,141,G,3)))+
  fade(v-1,path('M298 55V40H418V55','none',R)+tx(358,19,'多 3 面',R,21))+
  chip(502,75,'8 面',L)+chip(502,170,v>2.5?'？面':'5 面',P)+
  fade(v-2,line(96,196,96+193*clamp(v-2),196,R,5))+
  tx(290,226,['起点不同','对齐前五面','8 − 5 ＝ 3','8 − 3 ＝ 5'][Math.round(v)],B))

 add(7,'分数墙找暗门','先把第三排蓝点推到红线，再点最下面一排。两排各用几块才能拼出半面墙？',[
  '找到一半|第一排一整条是单位一。第二排分成两份，红线就在正中。',
  '四分之一|只推一小块够不到红线，试着再推一块。',
  '两块正好|两块四分之一和二分之一一样长。看看六等份的砖，要用几块？',
  '再开一扇门|三块六分之一也到达了同一条红线。分法不同，涂出的长度相同。'
 ],v=>[1,2,4,6].map((n,j)=>{
   const y=12+j*60,k=[1,.5,clamp(v/4,.5),clamp(v-2)*.5][j]
   return rect(28,y,414,44,W,I,5)+rect(28,y,414*k,44,[L,Y,M,P][j],I,5)+
    rep(n-1,i=>line(28+414*(i+1)/n,y,28+414*(i+1)/n,y+44))+
    tx(517,y+22,['1','1/2',Math.round(k*4)+'/4',Math.round(k*6)+'/6'][j],B)
 }).join('')+line(235,61,235,247,R,5)+circle(28+207*clamp(v/2),154,14,B,W),{
    tap:o=>o.v0>=2?3:o.v0+1,move:o=>o.v0+(o.x-o.x0)/104,replay:[...drag(31,154,239,154),{tap:[209,213]}]})
 // Hinged cuboid, drawn in orthographic projection. The sixth face follows
 // its hinge on the far rim, with a second rotation around that moving rim.
 add(8,'礼物盒变身','按住盒子向右拖。猜一猜，哪片纸会跑到蓝色正面的背后？',[
  '一共六个面|前后面一样大，左右面一样大，上下面也一样大。先把盒盖掀开。',
  '沿着棱折|留下相连的五条棱，其余七条切开，六个面就能连成一片。',
  '找到背面|蓝色和粉色两片中间隔着一个底面。向左拖，把盒子重新包起来检查。'
 ],v=>{
  const t=v*.5,u=(1-t)*Math.PI/2,a=Math.cos(u),b=Math.sin(u),w=70,h=46,d=48
  const nod=.48*(1-t),turn=.66*(1-t)
  const project=([x,y,z])=>{
   const X=x*Math.cos(turn)+z*Math.sin(turn),Z=z*Math.cos(turn)-x*Math.sin(turn)
   return [230+X*(1.09-.24*t),130-35*t+(y*Math.cos(nod)-Z*Math.sin(nod))*(1.09-.24*t)]
  }
  const surface=(points,c,s,opacity=1)=>{
   const pts=points.map(project),[x,y]=[0,1].map(i=>pts.reduce((k,p)=>k+p[i],0)/4)
   return fade(opacity,path('M'+pts.join('L')+'Z',c,I,2.6)+
     (s?tx(x,y,s,I,20):''))
  }
  const front=[[-w,-h,0],[w,-h,0],[w,h,0],[-w,h,0]]
  const top=[front[0],front[1],[w,-h-d*a,d*b],[-w,-h-d*a,d*b]]
  const bottom=[front[3],front[2],[w,h+d*a,d*b],[-w,h+d*a,d*b]]
  const left=[front[0],front[3],[-w-d*a,h,d*b],[-w-d*a,-h,d*b]]
  const right=[front[1],front[2],[w+d*a,h,d*b],[w+d*a,-h,d*b]]
  const y=h+d*a+2*h*Math.cos(u*2),z=d*b+2*h*Math.sin(2*u)
  const back=[bottom[3],bottom[2],[w,y,z],[-w,y,z]]
  return move(0,-5*t,surface(back,P,t>.5?'后':'')+surface(left,M,t>.65?'左':'')+
   surface(bottom,Y,t>.68?'下':'')+surface(top,Y,t>.6?'上':'')+surface(right,M,t>.68?'右':'')+surface(front,'#adc9ff','前'),0,1)
   +chip(474,55,'前 ↔ 后',P,156)+chip(474,128,'上 ↔ 下',Y,156)+chip(474,201,'左 ↔ 右',M,156)
 },{move:o=>o.v0+(o.x-o.x0)/153,replay:drag(104,101,410,101)})
 add(9,'珠子工坊','点一下找出多的珠子，再点一下把同色四颗穿一串。哪种能多穿几串？',[
  '两种颜色|蓝珠十二颗，红珠八颗。先只比较珠子数。',
  '多出四颗|相同数量的部分能穿同样多串。只看右边四颗就行。',
  '每四颗穿一串|蓝色三串、红色两串，正好多一串。用四颗的差除以每串四颗也行。'
 ],v=>rep(2,j=>rep(j?8:12,i=>{
  const x=112+i*34,y=j?179:76,t=clamp(v-1),d=i*Math.PI*.5
  return circle(mix(x,165+140*Math.floor(i/4)+27*Math.cos(d),t),mix(y,y+27*Math.sin(d),t),13,j?P:L)}))+
  fade(1-Math.abs(v-1),rect(369,40,151,72,'none',R))+tx(52,76,'12',B)+tx(52,179,'8',R)+
  fade(v-1,tx(305,232,'3 − 2 ＝ 1　　4 ÷ 4 ＝ 1',G)))
 add(10,'熊猫学院的通行证','点一下补上班号，再点一下给三班的熊猫换座号。怎么分清同号的同学？',[
  '同号了|两只熊猫都是五号，只写座号会认错人。',
  '加上班级|班级和座号各占两格。二班的五号与三班的五号就能分开了。',
  '座位换了|五号换成十五号，前两格班级不变。编号里的零也占一格。'
 ],v=>rep(2,i=>move(153+291*i,126,rect(-128,-100,256,200,i?'#e4f5ed':'#fff1ca')+
   panda(-64,-39,i?M:Y,.88)+tx(35,-30,(i?3:2)+' 班',B)+rep(4,j=>{
    const x=-84+56*j,show=j>=2?1:clamp(v),d=j===0?0:j===1?i+2:j===2&&i?Math.round(clamp(v-1)):j===2?0:5
    const tilt=j===2&&i?clamp(v-1):0
    return fade(show,move(x,44-7*Math.sin(Math.PI*tilt),rect(-24,-31,48,61,tilt>.5?Y:j<2?L:W,I,6)+tx(0,0,d,j<2?B:R,33),10*Math.sin(Math.PI*tilt)))}))))
 add(11,'圆规搬家','点圆规张开两脚，把上面的线段搬到下面。搬动时两脚间的距离能变吗？',[
  '不用刻度|想比两条线的长短，先让圆规的两脚对准蓝线两端。',
  '锁住开口|两只脚之间恰好是一条蓝线的长度。现在整把圆规向下平移。',
  '从同一点出发|右脚落在红线里面。露出来的部分说明红线更长。'
 ],v=>{
  const d=mix(78,254,v),x=mix(80,172,v-1),y=mix(153,218,v-1),jointY=y-Math.sqrt(140**2-(d/2)**2)
  return line(80,153,334,153,B,7)+line(172,218,505,218,R,7)+
   tx(418,138,'蓝线',B)+tx(540,218,'红',R)+
   fade(v-1,line(172,204,426,204,G,5)+tx(475,175,'多出',G,21))+
   path('M'+x+' '+y+'L'+(x+d/2)+' '+jointY+'L'+(x+d)+' '+y,'none',I,8)+
   circle(x+d/2,jointY,10,Y)+circle(x,y,6,W)+circle(x+d,y,6,W)
 },{move:o=>o.v0+(o.x-o.x0)/176+(o.y-o.y0)/99,replay:[{tap:[144,112]},...drag(206,78,206,176)]})
})()
