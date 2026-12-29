/* 人教版三、四年级逐页核对后补充。点位、动画、题值和操作回放共享坐标。 */
;(()=>{
'use strict'
const B='#343fcb',R='#e85332',Y='#ffdd62',K='#222451',G='#16866a',P='#e6e8fb',F='#fffdf6',M='#d5f0e4',O='#ffe6c7'
const num='数与运算',geo='图形与几何',rel='数量关系',life='生活与推理',stat='统计与概率'
const lim=(v,l=0,h=1)=>Math.max(l,Math.min(v,h)),mix=(a,b,p)=>a+(b-a)*lim(p),near=(a,b)=>Math.abs(a-b)<1e-5
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const rect=(x,y,w,h,c=P,r=6)=>w<=0||h<=0?'':`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(r,w/2,h/2)}" fill="${c}"/>`
const dot=(x,y,r,c=K)=>r<=0?'':`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const line=(x,y,u,v,c=K,w=3,d='none')=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${d}"/>`
const path=(s,c=K,w=3,fill='none')=>`<path d="${s}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round"/>`
const txt=(x,y,s,c=K,z=25)=>`<text x="${x}" y="${y}" fill="${c}" font-weight="650" font-size="${z}" text-anchor="middle">${s}</text>`
const top=(s,c=K)=>txt(300,32,s,c),foot=(s,c=B)=>txt(300,245,s,c,24)
const move=(s,x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})">${s}</g>`
const fade=(s,v)=>v<=0?'':`<g opacity="${lim(v)}">${s}</g>`
const frame=(x,y,w,h,c=G)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" stroke="${c}" stroke-dasharray="6 5" stroke-width="3" fill="none"/>`
const hit=(key,art,x,y,w,h)=>`<g data-hit="${key}">${art}${rect(x,y,w,h,'transparent',0)}</g>`
const peg=(x,y,r=0)=>hit('peg',move(dot(0,1,20)+dot(0,0,17,Y)+path('M-11 0H11M-6 -5L-11 0L-6 5M6 -5L11 0L6 5',K,2.5),x,y,r),x-36,y-34,72,68)
const shuffle=(s,k)=>[...s.slice(k%s.length),...s.slice(0,k%s.length)]
const tap=(x,y)=>({tap:[x,y]}),drag=(x,y,u,v)=>({drag:[[x,y],[u,v]]})
// 同一物体的滑动和松手都从按住的位置计算位移，轻微偏离中心不会改变终点。
function slide(goal,x,y,u,v,max=1,target=max,key='移动'){
 const dx=(u-x)/max,dy=(v-y)/max,proj=(a,b)=>(a*dx+b*dy)/(dx*dx+dy*dy)
 const at=n=>[x+dx*n,y+dy*n]
 return {goal,max,target,marker:n=>peg(...at(n),Math.atan2(dy,dx)*180/Math.PI),
  begin:o=>o.tag==='peg'||Math.hypot(o.x-x-dx*o.v0,o.y-y-dy*o.v0)<45,
  move:o=>lim(o.v0+proj(o.x-o.x0,o.y-o.y0),0,max),tap:o=>(o.v0+1)%(max+1),
  buttons:[['退一步',n=>n-1],[key,n=>n+1]],replay:[drag(x,y,...at(target))]}
}
function pick(goal,count,target,point){
 const choose=o=>+o.tag.slice(1)
 return {goal,max:count,target,begin:o=>/^c[0-9]+$/.test(o.tag),move:choose,tap:choose,
  hideRange:true,discrete:true,replay:[tap(...point(target-1))]}
}
function lesson(key,g,domain,title,tags,sets,make){
 add('p-'+g+'-'+key,g,domain,title,tags,n=>{
  const i=n%sets.length,m=make(...sets[i],i),p=m.lab
  const [ask,answer,wrong,why]=m.test
  m.insight=why;m.kind=domain===num?'math':'relation'
  m.checkpoint={ask,answer,choices:shuffle([answer,wrong],i+key.length),why}
  if(m.choices)m.choices=shuffle(m.choices,i+key.length)
  m.action=p.goal
  const {target,marker,draw:manual,label,hint}=p
  Object.assign(p,{step:1,init:p.init??0,min:0,solved:v=>near(v,target)})
  const show=(v,k,lab=false)=>m.scene(v,k,lab)
  p.draw=(v,o,tween)=>{
   const s=manual?manual(v,o,tween):show(v,0,true)
   return s+(marker?marker(v):'')
  }
  p.practiceLabel=v=>p.solved(v)?'操作完成，读图作答':label?label(Math.round(v)):'试一试'
  p.practiceHint=v=>p.solved(v)?m.read:hint?hint(Math.round(v)):p.goal
  p.label=v=>p.solved(v)?m.result:p.practiceLabel(v)
  p.hint=v=>p.solved(v)?why:p.practiceHint(v)
  // 点击题直接演示正确选项。插值经过其他按钮，可能误示把数存进内存或选错首商。
  const discrete=p.discrete&&key!=='code'&&key!=='decimal-read'
  m.draw=m.draw||(x=>show(discrete?(x<.5?0:target):target*lim(x),lim(x-1)).replace(/ data-hit="[^"]+"/g,''))
  if(m.active)m.exam={...p,reset:'重来'}
  return m
 })
}

// 三上 · 估算保留方向。试着把两个数都拨大，检验上界是否仍能放下。
lesson('upper',3,num,'够不够坐，往哪边估','三位数加减法 估算 解决问题 上界 估大',
 [[184,137,340],[224,166,405],[257,192,460]],(a,b,seats)=>{
 const A=Math.ceil(a/10)*10,D=Math.ceil(b/10)*10,sum=A+D,scale=466/seats
 const lab=slide('把黄点沿座位条向右拖到尽头，让两队人数都往上凑整十。',65,176,535,176,2,2,'估大一队')
 lab.label=v=>['按实际人数','第一队已估大','两队都已估大'][v]
 return {q:`礼堂有 ${seats} 个座位。两队分别有 ${a} 人和 ${b} 人。两队人数都往上凑到整十数，估计合起来有多少人？够坐吗？`,
 a:`约 ${sum} 人，够坐`,unit:'',choices:[`约 ${sum} 人，够坐`,`约 ${sum} 人，不够`,`约 ${sum-20} 人，够坐`],lab,
 result:`约 ${sum} 人，够坐`,read:'把两个估大的整十数相加，再和座位数比较。',
 test:['为了保证够坐，估人数时选哪边？','两队都往大估','两队都往小估','连估大后的人数都坐得下，实际来的人更少，也一定坐得下。'],
 steps:[[`共有 ${seats} 个座位`,'每队都假想多来几个人，凑成整十数。'],[`${a} → ${A}，${b} → ${D}`,'黄色小段是多留出来的位置。'],[`${A} ＋ ${D} ＝ ${sum}（人）`,`${sum} 小于 ${seats}，往大估仍然够坐。`]],
 scene(v,k){
  const u=mix(a,A,v),w=mix(b,D,v-1),L=65+scale*u
  return top(`第一队 ${a} 人　　 第二队 ${b} 人`)+rect(65,72,466,54,P)+rect(65,72,a*scale,54,B)+rect(65+a*scale,72,(u-a)*scale,54,Y,1)+
   rect(L,72,b*scale,54,G)+rect(L+b*scale,72,(w-b)*scale,54,Y,1)+txt(65+a*scale/2,108,Math.round(u),F)+txt(L+b*scale/2,108,Math.round(w),F)+
   line(531,58,531,146,R,3)+line(65,176,535,176,K,4)+rep(3,i=>dot(65+i*235,176,6))+
   foot(k===1?`估大后 ${sum} 人，仍有空座`:`红线表示 ${seats} 个座位`)
 }}
})
lesson('reverse',3,num,'加减法怎样验算','验算 逆运算 三位数 和 差 被减数',
 [[286,157,10],[435,278,0],[608,196,-10],[532,289,0]],(a,b,error,i)=>{
 const plus=i===0||i===3,x=plus?a+b:a-b,trial=x+error,check=plus?trial-b:trial+b
 const lab=slide(plus?'把红色一段往下移。从写出的和里拿走第二个加数。':'向上拖黄点，把减去的红色一段放回去。',532,plus?110:183,532,plus?183:110,1,1,plus?'移走红段':'放回红段')
 lab.begin=o=>o.tag==='peg'||o.x>62+440*(plus?check:trial)/Math.max((plus?check:trial)+b,a)-9&&o.x<569&&Math.abs(o.y-(plus?110+73*o.v0:183-73*o.v0))<=39
 lab.marker=v=>peg(532,mix(plus?110:183,plus?183:110,v),90)
 const eq=`${a} ${plus?'＋':'−'} ${b} ＝ ${trial}`
 return {q:`小满写下 ${eq}。从等号右边的数出发，${plus?"减去":"加回"} ${b}，实际验算得多少？再和第一个数比一比。`,a:check,unit:'',lab,
 result:`验算得 ${check}，${error?'原式有误':'原式正确'}`,read:'把变化后的整条长度与上方绿色线段比较。',
 test:[plus?'从和里减去一个加数，应该得到什么？':'把差和减数合起来，应该得到什么？',plus?'另一个加数':'被减数',plus?'和':'差','用相反的运算还原，所得的数应和原来相同。'],
 steps:[['待查算式　'+eq,'先把第一个数记在绿色线上。'],[plus?`${trial} − ${b}`:`${trial} ＋ ${b}`,plus?'从写出的和里拿走一个加数。':'给差加回原先减去的数。'],[`${trial} ${plus?'−':'＋'} ${b} ＝ ${check}`,error?`与 ${a} 不相等，原式应得 ${x}。`:`还原出了 ${a}，原式正确。`]],
 scene(v,k){
  const base=plus?check:trial,s=440/Math.max(base+b,a),X=62+base*s,y=mix(plus?110:183,plus?183:110,v)
  return top(`目标　还原 ${a}`)+line(62,59,62+s*a,59,G,8)+line(62+s*a,50,62+s*a,149,G,2,'4 5')+
   rect(62,83,base*s,54,B)+txt(62+base*s/2,119,plus&&k<1?'？':base,F)+rect(X,y-27,b*s,54,R)+txt(X+b*s/2,y+9,b,F)+
   fade(frame(55,76,check*s+14,68,error?R:G),k)+foot(k===1?`验算得 ${check}，${error?'对不上':'正好相等'}`:plus?'从和里减去红段':'把红段加回去')
 }}
})
lesson('code',3,life,'数字编码里的位置','数字编码 身份证 编号 信息 唯一 补零',
 [[3,4,7],[4,2,15],[5,8,3]],(g,b,n)=>{
 const pad=x=>String(x).padStart(2,'0'),parts=[String(g),pad(b),pad(n)],code=parts.join(''),positions=[0,1,1,2,2]
 const lab=pick('号码从左起依次表示年级、班级、个人序号。点任意一个表示班级的数字。',3,2,()=>[213,118])
 lab.label=v=>['先看各段的位数','选中年级','选中班级','选中个人序号'][v]
 return {q:`校队号码 ${code}，首位是年级，中间两位是班级，最后两位是个人序号。这个同学在几班？`,a:b,unit:'班',lab,active:true,
 result:`来自 ${b} 班`,read:'只读中间的班级编号。前面补的零用来占位。',test:['班号只用一位数写，为什么前面还要补零？','保持位置固定','让号码变大','编号里的每一段有固定的含义，前面的零能防止后面的号码错位。'],
 steps:[['1 位、2 位、2 位','用固定的位数安排年级、班级和个人序号。'],[parts.join('｜'),'先分段，再看每段表示什么。'],[`班级编号 ${pad(b)}`,`这表示 ${b} 班，末尾的 ${pad(n)} 才是个人序号。`]],
 scene(v,k,manual){
  const show=manual?v>0:v/2
  return top('年级 1 位　班级 2 位　序号 2 位')+rep(5,i=>{
   const X=100+i*100,z=positions[i],on=manual?v===z+1:z===1?show:0
   return hit('c'+(z+1),rect(X-42,73,84,88,P,12)+fade(rect(X-42,73,84,88,Y,12),on)+txt(X,131,code[i],K,38),X-49,54,98,135)
  })+fade(line(150,55,150,181,R,3,'5 6')+line(350,55,350,181,R,3,'5 6')+txt(100,205,'年级',G,22)+txt(250,205,'班级',B,22)+txt(450,205,'序号',G,22),show)+
   foot(k===1?`${g} 年级 ${b} 班　个人序号 ${n}`:'同样的数字，位置不同，含义也不同')
 }}
})
lesson('one-minus',3,num,'从完整的 1 里减几份','分数 1减几分之几 分母 整体 分数的简单计算',
 [[5,2],[7,4],[8,3],[6,1]],(n,a)=>{
 const w=470/n,lab=slide('从右往左拖黄点，把已用的几格彩带剪下来。',535,176,65,176,n,a,'剪一格')
 lab.label=v=>`已剪 ${v}/${n}`
 lab.hint=v=>v<a?'还要剪几格？':'剪多了，往右退。'
 return {q:`一条彩带用去全长的 ${a}/${n}，还剩全长的几分之几？`,a:`${n-a}/${n}`,unit:'',lab,active:true,
 result:`还剩 ${n-a}/${n}`,read:'数蓝色还剩几格。分母仍表示整条彩带分成几份。',
 test:['为什么能把 1 写成分子分母相同的分数？','取了全部等份','随意换个写法','一整条平均分成几份，就有几个这样的分数单位。'],
 steps:[[`1 ＝ ${n}/${n}`,`整条平均分成 ${n} 格，一格就是全长的 1/${n}。`],[`用去 ${a}/${n}`,`把右边 ${a} 格移开，每格的大小不变。`],[`${n}/${n} − ${a}/${n} ＝ ${n-a}/${n}`,'只减份数，表示平均分成几份的分母不变。']],
 scene(v,k){return top(`整条是 1，平均分成 ${n} 格`)+line(65,60,535,60)+rep(n+1,i=>line(65+i*w,54,65+i*w,66))+
  rep(n,i=>{const t=lim(v-(n-i-1));return rect(66+i*w,84,w-2,53,P)+rect(66+i*w,84+64*t,w-2,53,t>.5?R:B)+txt(65+(i+.5)*w,119+64*t,`1/${n}`,F,20)})+
  foot(k===1?`还剩 ${n-a} 格，占全长的 ${n-a}/${n}`:'蓝色留下，红色用去')}
 }
})

// 三下 · 在同一张图上换观察点，箭头方向跟着起点改变。
lesson('opposite',3,geo,'换个地点说方向','位置与方向 东南 西北 东北 西南 相反方向 方向标',
 [[1,-1],[-1,-1],[1,1],[-1,1]],(dx,dy)=>{
 const start=[300-110*dx,113-48*dy],end=[300+110*dx,113+48*dy],name=(x,y)=>(x>0?'东':'西')+(y>0?'南':'北')
 const dir=name(dx,dy),ans=name(-dx,-dy)
 const lab=slide('沿斜路把黄点从小屋移到小桥，换到桥上回头看小屋。',...start,...end,1,1,'走到桥上')
 const house=(x,y)=>move(rect(-30,-17,60,44,O,3)+path('M-34 -15L0 -39L34 -15Z',K,2,R)+rect(-9,3,18,24,B,2),x,y)
 const bridge=(x,y)=>move(rect(-39,-18,78,45,'#cfecf8')+path('M-32 15 Q0 -32 32 15',K,7)+line(-33,15,-33,-8)+line(33,15,33,-8),x,y)
 return {q:`小桥在小屋的${dir}方向。小屋在小桥的什么方向？`,a:ans,unit:'',choices:['东北','西南','东南','西北'],lab,active:true,
 result:`小屋在桥的${ans}方向`,read:'把小桥看成起点，再辨上下和左右。',
 test:['问小屋在小桥的哪一边，要站在哪里看？','小桥','小屋','从另一头看回来，原来的东就变成西，南北也要对调。'],
 steps:[[`小屋 → 小桥　${dir}`,'地图上方是北，右边是东。'],['站到桥上','两处地标没动，从桥沿原路望回去。'],[`小桥 → 小屋　${ans}`,'刚才走的两个方向现在都反过来。']],
 scene(v,k){
  const [x,y]=start,[u,w]=end,X=mix(x,u,v),H=mix(y,w,v)
  return rect(100,17,399,203,'#e9f2e5',15)+rep(5,j=>line(123,33+43*j,476,33+43*j,'#d2e2d1',2))+
   line(x,y,u,w,P,17)+line(x,y,X,H,B,6,'7 7')+line(67,148,67,85,K,4)+path('M57 98L67 80L77 98',K,4)+txt(67,66,'北')+
   house(x,y)+bridge(u,w)+txt(x,y+55,'小屋',K,22)+txt(u,w+52,'小桥',K,22)+
   fade(line(u,w,mix(u,x,k),mix(w,y,k),R,5)+move(path('M-15 -10 L0 0L-15 10',R,4),mix(u,x,k),mix(w,y,k),Math.atan2(y-w,x-u)*180/Math.PI),k)+
   foot(v<1?'蓝线从小屋出发':k===1?`回头看是${ans}方向`:'现在从桥上望回去')
 }}
})
lesson('remainder',3,num,'有余数的除法怎样验算','一位数除法 余数 除法验算 余数小于除数',
 [[7,16,3],[6,23,4],[8,25,5],[9,32,2]],(d,q,r)=>{
 const a=d*q+r,lab=slide('把散珠旁的黄点向上拖，让散珠回到虚框里。',404,184,404,86,1,1,'放回散珠')
 lab.begin=o=>o.tag==='peg'||o.x>=375&&o.x<=565&&Math.abs(o.y-mix(184,86,o.v0))<46
 return {q:`把一批珠子平均分给 ${d} 人，每人 ${q} 颗，还剩 ${r} 颗。验算时，原来共有几颗？`,a,unit:'颗',lab,
 result:`原来共有 ${a} 颗`,read:'先合计整袋珠子，再把散珠添回去。',
 test:['为什么要补回余数？','它也属于原来那一批','每袋都要多放这些','商乘除数只数了平分出去的珠子。余下的珠子也在原来的总数里。'],
 steps:[[`每人 ${q} 颗，共 ${d} 人`,'先算已经分出去的珠子。'],[`${q} × ${d} ＝ ${q*d}（颗）`,`还剩 ${r} 颗，不够再给每人分一颗。`],[`${q*d} ＋ ${r} ＝ ${a}（颗）`,'商乘除数再加余数，得到被除数。']],
 scene(v,k){
  const w=378/d
  return top(`每袋 ${q} 颗　桌上余 ${r} 颗`)+rect(30,51,540,88,M,14)+rep(d,i=>{
   const X=37+(i+.5)*w
   return rect(X-w*.45,72,w*.9,55,B,11)+line(X-9,66,X+9,66,K,5)+txt(X,108,q,F,21)
  })+frame(427,60,132,67,R)+rep(r,i=>dot(492+(i-(r-1)/2)*22,mix(184,86,v),9,R))+
  fade(txt(221,182,`整袋共 ${d*q} 颗`,G),v)+foot(k===1?`全数合回，共 ${a} 颗`:'绿色框里要包含全部珠子')
 }}
})
lesson('same-area',3,geo,'面积相同，周长相同吗','拼长方形 面积和周长 区别 围栏 对比',
 [[6,2],[8,2],[10,2],[12,2]],(n,h)=>{
 const w=n/h,side=Math.min(44,492/n),L=300-n*side/2,P0=2*(n+1),P1=2*(w+h)
 const lab=slide('向左下方拖右半排的黄点，把右半排搬到左半排下面。',L+1.5*w*side,102,L+.5*w*side,102+side,1,1,'改成两排')
 lab.begin=o=>o.tag==='peg'||Math.abs(o.x-mix(L+1.5*w*side,L+.5*w*side,o.v0))<=w*side/2+18&&Math.abs(o.y-102-side*o.v0)<38
 return {q:`用 ${n} 个边长为 1 厘米的小正方形拼长方形。先排成一行，再排成同样长的两行。新周长比原来少多少厘米？`,
 a:P0-P1,unit:'厘米',lab,active:true,result:`周长减少 ${P0-P1} 厘米`,read:'方格总数没变，只比较两次最外圈的长度。',
 test:['重新排列以后，哪个量一定没变？','面积','周长','方格数量没变，面积就没变。相邻的两条边贴在里面，不再算周长。'],
 steps:[[`原周长 ( ${n} ＋ 1 ) × 2 ＝ ${P0}（厘米）`,'沿最外面走一圈，里面的线不走。'],[`( ${w} ＋ 2 ) × 2 ＝ ${P1}（厘米）`,`移过去后长 ${w} 厘米，宽 2 厘米。`],[`${P0} − ${P1} ＝ ${P0-P1}（厘米）`,'周长变短了，面积仍等于原来的方格数。']],
 scene(v,k){
  const t=102-side/2,X=mix(L+w*side,L,v),H=t+side*lim(3*v)+Math.sin(Math.PI*v)*14
  return top(`每小格面积 1 平方厘米`)+rep(w,i=>rect(L+i*side,t,side-2,side-2,B,1)+rect(X+i*side,H,side-2,side-2,G,1))+
   fade(path(`M${L} ${t}h${side*n}v${side}h${-side*n}Z`,R,4),1-3*v)+
   fade(path(`M${L} ${t}h${w*side}v${2*side}h${-w*side}Z`,R,4),3*v-2)+
   fade(txt(300,t+side+34,`长 ${n} 厘米　宽 1 厘米`,K,21),1-4*v)+
   fade(txt(L+w*side/2,t+side*2+29,`长 ${w} 厘米`,K,21)+txt(L+w*side+76,t+side+7,'宽 2 厘米',K,21),v)+
   foot(k===1?`少走 ${P0-P1} 厘米，面积没变`:'只量红色外框的长度')
 }}
})
lesson('midnight',3,life,'过了午夜，路上有多久','24时计时法 时间 跨天 次日 晚上 经过时间',
 [[21,4],[22,5],[23,3],[20,6]],(a,b)=>{
 const count=24-a+b,w=488/count,m=24-a,lab=slide('沿时间线拖到第二天的下车时刻，在 24 时停一停。',56,130,544,130,count,count,'走一小时')
 lab.label=v=>v===m?'24 时就是次日 0 时':v<m?`当天 ${a+v} 时`:`次日 ${v-m} 时`
 lab.hint=v=>v<m?'先走到当天结束。':'从 0 时接着数，别重算午夜。'
 return {q:`夜班车当天 ${a} 时出发，次日早上 ${b} 时到站。路上一共几小时？`,a:count,unit:'小时',lab,active:true,
 result:`经过 ${count} 小时`,read:'蓝段到午夜，绿段从午夜到下车，合计段数。',
 test:['当天 24 时和次日 0 时之间隔多久？','同一时刻','隔一小时','24 时就是下一天的 0 时，午夜这个点不能算作一个小时。'],
 steps:[[`当天 ${a} 时 → 24 时`,'先在日期改变的地方把路程分开。'],[`24 − ${a} ＝ ${m}（小时）`,`过了午夜接着走，到次日 ${b} 时又过了 ${b} 小时。`],[`${m} ＋ ${b} ＝ ${count}（小时）`,'把两天各走的时间相加。']],
 scene(v,k){
  return top('当天 24 时 ＝ 次日 0 时')+rect(44,64,w*m+12,121,P,9)+rect(56+w*m,64,w*b+12,121,M,9)+
  line(56,130,544,130,K,3)+rep(count,i=>line(56+i*w,130,56+w*(i+lim(v-i)),130,i<m?B:G,9))+
  rep(count+1,i=>line(56+i*w,116,56+i*w,144,K,2)+txt(56+i*w,103,i===m?'0':i<m?a+i:i-m,K,22))+
  txt(56+w*m/2,173,'当天',B,20)+txt(56+w*(m+b/2),173,'次日',G,20)+foot(k===1?`${m} 小时 ＋ ${b} 小时 ＝ ${count} 小时`:'跨过一个间隔才走了一小时')
 }}
})
lesson('round-robin',3,life,'每两队赛一场','数学广角 搭配 组合 不重复 单循环比赛 握手',
 [[4],[5],[6]],(n)=>{
 const count=n*(n-1)/2,L=92,U=575,W=(U-L)/(n-1),pt=i=>[300+101*Math.sin(2*Math.PI*i/n),122-82*Math.cos(2*Math.PI*i/n)]
 const pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j])
 const lab=slide('把黄点向右逐格拖，按队号依次连线，每两队只连一次。',L,207,U,207,n-1,n-1,'换下一队')
 lab.label=v=>`已安排 ${pairs.filter(([i])=>i<v).length} 场`
 lab.hint=v=>`轮到第 ${v+1} 队，只和后面还没连线的队相连。`
 return {q:`${n} 支球队参加单循环赛，每两队只赛一场。总共安排多少场？`,a:count,unit:'场',lab,
 result:`共赛 ${count} 场`,read:'只数新增加的连线，已有的比赛不能反过来再算。',
 test:['甲队对乙队和乙队对甲队算几场？','一场','两场','交换队伍顺序还是同一场。后面的队只需要和没连过线的队比赛。'],
 steps:[[`先安排第 1 队`,`它和其余 ${n-1} 队各赛一次。`],['每队只连后面各队','上一队已经连过的线留在图里，下一队少连一场。'],[Array.from({length:n-1},(_,i)=>n-1-i).join(' ＋ ')+` ＝ ${count}（场）`,'图上的每条线都只出现一次。']],
 scene(v,k){
  const p=i=>[pt(i)[0],pt(i)[1]*.85-2]
  return pairs.map(([i,j])=>{
    const [x,y]=p(i),[u,w]=p(j),t=lim(v-i)
    return fade(line(x,y,mix(x,u,t),mix(y,w,t),v-i<=1?R:G,4),t*4)
  }).join('')+rep(n,i=>dot(...p(i),19,B)+txt(p(i)[0],p(i)[1]+8,i+1,F,22))+
   rect(14,69,136,73,P)+txt(82,98,'新连线',K,20)+txt(82,128,v>0?`${n-Math.ceil(v)} 场`:'按队号',B,22)+
   line(L,207,U,207,K,3)+rep(n,i=>dot(L+i*W,207,6))+foot(k===1?`共 ${count} 场`:'一条线代表一场比赛')
 }}
})

// 四上 · 计数工具和数量级。算盘算珠靠梁才计数。
lesson('abacus',4,num,'算盘上一颗上珠表示几','大数的认识 计算工具 算盘 档 梁 计数',
 [[2,6,3],[4,8,2],[7,9,1],[8,7,5]],(a,b,c)=>{
 const val=100*a+10*b+c
 const lab=slide('把十位上方的黄珠往下拨，靠到横梁上。看看十位多了几个十。',300,64,300,94,1,1,'拨下上珠')
 lab.begin=o=>o.tag==='peg'||Math.abs(o.x-300)<48&&o.y<119
 return {q:`算盘原来表示 ${val-50}，现在把十位的一颗上珠拨到梁边，其他珠子不动。现在表示多少？`,a:val,unit:'',lab,active:true,
 result:`现在是 ${val}`,read:'一颗上珠是五个本档单位，读靠梁的算珠。',
 test:['十位的一颗上珠表示多少？','五个十','五个一','一颗上珠抵本档五颗下珠。它在十位，拨下就增加五个十。'],
 steps:[[`原数 ${val-50}`,'只算靠梁的珠子，上珠靠下、下珠靠上。'],['十位多了五个十',`原先十位有 ${b-5} 颗下珠，现在又拨下一颗上珠。`],[`${val-50} ＋ 50 ＝ ${val}`,'百位和个位都没动。']],
 scene(v,k){
  return rect(66,36,468,177,'#fde7bd',13)+rect(68,105,464,11,K,2)+[a,b,c].map((n,i)=>{
   const X=171+129*i
   return txt(X,28,['百位','十位','个位'][i],K,22)+line(X,44,X,203,K,5)+
    rect(X-32,i===1?mix(50,81,v):n>=5?81:50,64,22,i===1?Y:B,11)+
    rep(4,j=>rect(X-30,118+j*16+(j<n%5?0:19),60,14,R,7))+
    fade(txt(X,242,n,B,24),k)
  }).join('')+fade(frame(250,39,100,170,G),v)
 }}
})
lesson('million',4,num,'一亿张纸叠起来有多高','一亿有多大 估测 计数单位 十进制 毫米 米',
 [[8],[9],[10]],(h)=>{
 const lab=slide('沿纸摞下方拖动黄点，每过一格，纸张数变成原来的 10 倍。',66,202,534,202,6,6,'扩大十倍')
 const labels=['100','1千','1万','10万','100万','1000万','1亿']
 lab.label=v=>labels[v]+' 张纸'
 const ans=h*1000
 return {q:`100 张同样的纸叠起厚 ${h} 毫米。忽略纸张受压后厚度的变化，1 亿张约厚多少米？`,a:ans,unit:'米',lab,
 result:`约厚 ${ans} 米`,read:'先求一亿里有几个一百，再把厚度由毫米换成米。',
 test:['纸张数变成十倍，厚度有什么变化？','也变成十倍','只加十毫米','每张纸一样厚。把十摞叠起来，纸张数和厚度同时乘十。'],
 steps:[[`100 张约 ${h} 毫米`,'把一百张纸看作一摞。'],['100000000 ÷ 100 ＝ 1000000','把一摞连续扩大六次，每次扩大到原来的十倍。'],[`${h*1000000} ÷ 1000 ＝ ${ans}（米）`,'先用每摞厚度乘摞数，再按一千毫米等于一米换算。']],
 scene(v,k){
  const n=Math.round(v)
  return top(`把 100 张看成一摞，厚 ${h} 毫米`)+
   rep(7,i=>{const X=66+78*i,t=lim(v-i+1)
    return rect(X-31,43,62,100,P,4)+rep(10,j=>rect(X-25,130-j*9,50,7,j<t*10?(i===0?B:G):F,2))+txt(X,177,labels[i],K,20)
   })+line(66,155,534,155,K,3)+foot(k===1?`约 ${ans} 米`:`示意图　${labels[n]} 张 ＝ ${10**n} 摞`)
 }}
})
lesson('calc',4,num,'计算器上找重复的规律','计算器 计算工具 ON CE 按键 规律 九九',
 [[3],[4],[5],[6]],(n)=>{
 const a=Number('1'.repeat(n)),ans=9*a
 const lab=slide('点黄键 1，或向右拖黄点，给左边的数多添一个 1。',90,195,510,195,5,n-1,'添一个 1')
 lab.label=v=>`已输入 ${v+1} 个 1`
 const knob=lab.begin
 lab.begin=o=>o.tag==='addOne'||knob(o)
 lab.tap=o=>Math.min(lab.max,o.v0+1)
 lab.hint=v=>v+1<n?'再多按一个 1。':'多按了一个，退一步。'
 return {q:`计算器上先算 1×9、11×9，再算 111×9。照这样，${a}×9 的结果是多少？`,a:ans,unit:'',lab,
 result:`得数是 ${ans}`,read:'每个数位上的 1 都乘 9，看看有没有进位。',
 test:['为什么每个数位结果都是 9？','每一位乘 9 都不进位','乘 9 就在末尾添 9','每一位都是 1，乘 9 都得到 9，且不用向前一位进位。'],
 steps:[['1 × 9 ＝ 9','先用一位数试试。'],[`${a} 个位到最高位都是 1`,'数位每增加一位，就多一个相同的乘法。'],[`${a} × 9 ＝ ${ans}`,`${n} 个 1 各自乘 9，就有 ${n} 个 9。`]],
 scene(v,k){
  const x=Number('1'.repeat(Math.round(v)+1))
  return rect(88,14,424,150,K,17)+rect(105,31,390,52,M,8)+txt(300,66,`${x} × 9 ＝ ${x*9}`,K,27)+
   ['ON','1','×','9','＝'].map((key,i)=>{const k=rect(117+74*i,99,66,49,i===1?Y:P)+txt(150+74*i,132,key,K,24);return i===1?hit('addOne',k,188,93,72,61):k}).join('')+
   line(90,195,510,195,K,4)+rep(6,i=>dot(90+i*84,195,6))+foot(k===1?`${n} 位都不用进位`:'黄键增加一个 1，屏幕同步试算')
 }}
})
// 同一底边的垂直距离。脚点随位置移动，直角标记只在垂直时出现。
;['para','trap','triangle','normal'].forEach((type,i)=>lesson(type+'-height',4,geo,
 ['平行四边形的底和高','梯形的高在哪儿','三角形的高与底边','从一点到直线的距离'][i],
 '垂线 垂足 底 高 点到直线的距离 最短 平行 三角尺 画高',[[4,2],[3,3],[5,4]],(h,d)=>{
 const names=['平行四边形','梯形','三角形','点到直线'],s=30,y=202,H=y-h*s,U=120+d*s
 const lab=slide('沿蓝线向右拖黄点，直到红线与蓝线成直角。每小格边长 1 厘米。',120,y,390,y,9,d,'向右一格')
 lab.label=v=>v<d?'斜向左下方':'斜向右下方'
 lab.hint=v=>v<d?'下端还在红点的左边。':'过头了，往左一格。'
 return {q:i===3?'图中每小格边长 1 厘米。红点到蓝色直线的距离是多少厘米？':
  `图中每小格边长 1 厘米。以蓝边为底，${names[i]}对应的高是多少厘米？`,a:h,unit:'厘米',lab,active:true,result:`${i===3?'距离':'高'}是 ${h} 厘米`,
 read:'数垂线段跨过几个完整的小格。',test:['哪一条线段能用来量这里的垂直距离？','和底边成直角的线段','任意一条斜线段','从同一点连到一条直线，垂直的那一段最短。底边确定后要沿垂直方向量。'],
 steps:[['找到蓝色底线','红点的位置固定，只移动蓝线上的脚点。'],['垂线与蓝线成直角','红线转到竖直时，垂足旁会出现直角记号。'],[`1 × ${h} ＝ ${h}（厘米）`,`垂线段跨了 ${h} 个单位长度。`]],
 scene(v,k){
  const X=120+s*v,topX=i===0?U+270:i===1?U+110:U
  return top(i===3?'红点到直线的最短距离':'蓝色是底边，红色是候选线段')+
    rep(16,j=>line(60+j*s,48,60+j*s,y,'#ced3e6',1.6))+rep(6,j=>line(60,y-j*s,540,y-j*s,'#ced3e6',1.6))+
    (i===3?'':path(`M120 ${y}L${U} ${H}H${topX}L390 ${y}Z`,G,4,'#16866a16'))+
    line(i===3?36:120,y,i===3?564:390,y,B,7)+line(U,H,X,y,R,5)+dot(U,H,8,R)+
    (near(v,d)?path(`M${U} 179h23v23`,K,3):'')+
    rep(h,j=>fade(txt(U-21,H+j*s+22,j+1,K,20),k*h-j))+
    foot(k===1?`垂直量出 ${h} 厘米`:near(v,d)?'是直角，再数竖着的格数':'斜线长，继续找最短的线段')
 }}
}))

// 四下 · 共用一批量，改变观察方式。用整数分表示钱，避免小数误差。
const dec=n=>Number((n/100).toFixed(2))
lesson('inverse-sum',4,num,'把加法倒过来找加数','四则运算 加减各部分关系 和 差 被减数 减数 逆运算',
 [[135,86],[148,73],[207,154]],(a,b)=>{
 const n=a+b,x=69+462*a/n,lab=slide('把右侧红色路段向下拖，留下第一段路。',x+16,93,x+16,175,1,1,'移开右段')
 lab.begin=o=>o.tag==='peg'||o.x>=x-12&&o.x<=550&&Math.abs(o.y-93-82*o.v0)<43
 return {q:`两段路一共 ${n} 米，第二段长 ${b} 米。第一段是多少米？`,a,unit:'米',lab,result:`第一段长 ${a} 米`,
 read:'找到绿色的总长，再扣掉红色的已知长度。',
 test:['已知和与一个加数，怎样找另一个？','和减去已知加数','两个数继续相加','两段拼起来是和。拿走已知的一段，剩下的正好是另一个加数。'],
 steps:[[`第一段 ＋ ${b} ＝ ${n}`,'两段首尾相接才是全长。'],[`第一段 ＝ ${n} − ${b}`,'把已知的第二段移开。'],[`${n} − ${b} ＝ ${a}（米）`,`把两段合回去验算，${a} ＋ ${b} 仍是 ${n}。`]],
 scene(v,k){return top(`全程 ${n} 米`)+line(69,53,531,53,G,5)+rect(69,71,x-69,46,B)+rect(x,71+v*82,531-x,46,R)+
 txt((69+x)/2,102,k===1?a:'？',F)+txt((x+558)/2,102+82*v,b,F)+fade(frame(64,65,x-59,58),k)+foot(k===1?`第一段 ${a} 米`:'右段拿开，左段长度不变')}
 }
})
lesson('inverse-product',4,num,'把乘法倒过来找因数','因数与积 乘除互逆 每行 份数 被除数 除数 商',
 [[4,6],[3,7],[5,8]],(rows,cols)=>{
 const w=38,x=300-w*cols/2,y=129-rows*16,lab=slide('把黄点从上向下拖，按每行一样多的方式把圆点分开。',x-38,y,x-38,y+rows*32,rows,rows,'分一行')
 lab.label=v=>`圈出 ${v} 行`
 return {q:`${rows*cols} 个扣子排成 ${rows} 行，每行一样多。与乘法“每行个数 × 行数 ＝ 总数”对应，每行有几个？`,a:cols,unit:'个',lab,
 result:`每行有 ${cols} 个`,read:'每行数量一样，只看横着的一行。',
 test:['知道了积和一个非零因数，另一个因数怎么找？','用积除以已知因数','用积减去已知因数','乘法把每份合起来，除法把积按已知份数分回去。'],
 steps:[[`每行个数 × ${rows} ＝ ${rows*cols}`,'每行个数与行数是两个因数。'],[`积 ÷ 行数 ＝ 每行个数`,'每一个虚框都是一行。'],[`${rows*cols} ÷ ${rows} ＝ ${cols}`,`还可以反过来，${rows*cols} 除以每行的 ${cols} 个，得到 ${rows} 行。`]],
 scene(v,k){return top(`共 ${rows*cols} 个，按行平均分`)+rep(rows,j=>rep(cols,i=>dot(x+(i+.5)*w,y+16+j*32,11,j===0&&k>0?R:B))+
  fade(frame(x,y+j*32,w*cols,31,G),v-j))+foot(k===1?`每行 ${cols} 个`:'一行是一份')}
 }
})
lesson('boats',4,rel,'大船便宜就一直租大船吗','租船 租车 四则运算 解决问题 最省钱 空座 优化',
 [[20,30,22],[26,36,26],[32,42,32]],(n,a,b)=>{
 const max=Math.ceil(n/6),best=Math.floor(n/6)-1,small=t=>Math.ceil(Math.max(0,n-6*t)/4),cost=t=>a*t+b*small(t),ans=cost(best)
 const lab=slide('向右拖黄点，逐条增加大船。小船自动补足。试出总价最低的方案。',75,181,525,181,max,best,'添条大船')
 lab.label=v=>`${v} 大 ${small(v)} 小，共 ${cost(v)} 元`
 lab.hint=v=>v>best?'这组有空座。试着减少一条大船。':'试着多租一条大船，再比总价。'
 return {q:`${n} 人坐船，大船坐 6 人，每条 ${a} 元；小船坐 4 人，每条 ${b} 元。所有人都能上船，最低租金多少元？`,a:ans,unit:'元',lab,active:true,
 result:`最低租金 ${ans} 元`,read:'记下每种方案的租金，选出最少的钱数。',
 test:['哪种船的每座租金低，就一定只租哪种吗？','还得看空座和总价','一定只租这一种','按整条船付钱。空位也要花钱，换成刚好坐满的组合可能更便宜。'],
 steps:[[`从 0 到 ${max} 条大船`,'每添一条大船，就按剩下的人数配最少的小船。'],[`${best} 大、${small(best)} 小，正好坐满`,'再多租大船会有空座。对照下面的数字，找总价最低的。'],[`${best} × ${a} ＋ ${small(best)} × ${b} ＝ ${ans}（元）`,'人数能坐下，费用也最低。']],
 scene(v,k,manual){
  const t=Math.round(v),s=small(t),len=t+s,w=520/len
  return top(`大船 ${t} 条　小船 ${s} 条　空座 ${6*t+4*s-n} 个`)+rep(len,i=>{
   const big=i<t,X=40+w*(i+.5),cap=big?6:4
   return move(path('M-29 1H29L19 20H-19Z',K,2,big?B:G)+
    rep(cap,j=>dot((j%3-1)*16,-27+Math.floor(j/3)*16,6,i===len-1&&j>=cap-(6*t+4*s-n)?P:K))+
    txt(0,45,big?a:b,K,19),X,92)
  })+line(75,181,525,181,K,3)+rep(max+1,i=>dot(75+450*i/max,181,6))+
  (k>0?rep(max+1,i=>txt(75+450*i/max,222,cost(i),i===best?R:K,20))+fade(frame(47+450*best/max,192,56,44,R),k):foot(`租金共 ${cost(t)} 元`))
 }}
})
;['sub-law','div-law','change'].forEach((key,i)=>lesson(key,4,num,['连减改成减去两个数的和','连除改成除以两个数的积','小数找零，先合计再减'][i],
 '运算律 简便计算 连减 连除 小数混合 购物 找回',i===1?[[4,3,6],[5,2,9],[3,4,8]]:i===2?[[675,825,2000],[1120,880,3000],[375,525,1000]]:[[48,52,263],[93,107,374],[51,49,142]],(a,b,c)=>{
 const divide=i===1,money=i===2,fmt=money?dec:v=>v,unit=money?'元':divide?'支':'页',ans=divide?c:fmt(c-a-b)
 const lab=divide?slide('往下拖黄点，打开所有大盒，把每盒里的小包排出来。',86,63,86,186,a,a,'打开一盒'):
 slide('向右上方拖黄点，把绿色一段接到红色后面。',421,151,551,60,1,1,'拼到一起')
 const q=divide?`${a*b*c} 支笔装在 ${a} 盒里，每盒 ${b} 包，每包支数一样多。每包多少支？`:
  money?`带了 ${fmt(c)} 元，先花 ${fmt(a)} 元，再花 ${fmt(b)} 元，还剩多少钱？`:`一本书 ${c} 页，读了 ${a} 页，又读 ${b} 页，还剩几页？`
 return {q,a:ans,unit,lab,result:`${divide?'每包':'还剩'} ${ans} ${unit}`,read:divide?'先数所有的小包，再求每包有多少支。':'合并两段，看看总共减掉多少。',
 test:divide?['总共的小包数怎样算？','盒数乘每盒包数','盒数加每盒包数','连除相当于按照所有小包的总数一次平分。']:['连续减去两个数，可以一次减去什么？','两个数的和','两个数的差','两次都从原有数量中拿走。先合并拿走的部分，留下的数相同。'],
 steps:divide?[[`${a*b*c} ÷ ${a} ÷ ${b}`,'先求每盒，再求每包。'],[`${a} × ${b} ＝ ${a*b}（包）`,'打开大盒，数清所有小包。'],[`${a*b*c} ÷ ${a*b} ＝ ${c}（支）`,'直接按全部小包的数目来平均分。']]:
 [[`${fmt(c)} − ${fmt(a)} − ${fmt(b)}`,'从同一段里接连去掉两段。'],[`${fmt(a)} ＋ ${fmt(b)} ＝ ${fmt(a+b)}`,'先合并去掉的部分。'],[`${fmt(c)} − ${fmt(a+b)} ＝ ${ans}（${unit}）`,'与从左到右依次减的结果相同。']],
 scene(v,k){
  if(divide)return top(`${a} 盒，每盒 ${b} 包`)+rep(a,j=>rect(125,49+j*158/a,344,150/a,P)+rep(b,h=>fade(
    rect(129+h*336/b,53+j*158/a,336/b-8,150/a-8,B,4)+txt(125+(h+.5)*336/b,51+j*158/a+98/a,k===1?c:'？',F,20),v-j)))+foot(k===1?`共 ${a*b} 包，每包 ${c} 支`:'每一小包都一样多')
  const w=464/c,L=68+(c-a-b)*w
  return top(`原有 ${fmt(c)} ${unit}`)+rect(68,60,464,48,P)+rect(68,60,L-68,48,B)+txt((68+L)/2,92,k===1?ans:'？',F,22)+
   rect(L,60,a*w,48,R)+txt(L+a*w/2,92,fmt(a),F,21)+rect(mix(532-b*w-130,532-b*w,v),mix(151,60,v),b*w,48,G)+
   txt(mix(532-b*w/2-130,532-b*w/2,v),mix(183,92,v),fmt(b),F,21)+fade(frame(L-4,52,540-L,64),v)+foot(k===1?`还剩 ${ans} ${unit}`:'红色和绿色都要减掉')
 }}
}))

lesson('decimal-read',4,num,'小数点后的零也要读','小数读法 写法 数位表 计数单位 千分位',
 [['3.056','三点零五六','三点五六'],['4.208','四点二零八','四点二八'],['6.307','六点三零七','六点三七'],['2.014','二点零一四','二点一四']],(s,a,b)=>{
 const x=i=>130+i*91,j=s.indexOf('0')-1
 const lab=pick('点出小数部分不能漏读的零，看看它占了哪一位。',4,j+1,i=>[x(i),109])
 lab.label=v=>v?'再看小数点右边':'顺着数位读'
 return {q:`小数 ${s} 怎样读？`,a,unit:'',choices:[a,b],result:a,read:'小数点右边按从左到右的顺序逐位读。',lab,active:true,
 test:['点后哪一位表示几个千分之一？','第三位','第二位','小数点右边依次是十分位、百分位、千分位，其中的零也要读。'],
 steps:[[s,'先按整数的读法读小数点左边。'],['零也占一个数位','点后逐个读，每读一位往右走一格。'],[a,'漏掉中间的零，后面数字表示的大小就变了。']],
 scene(v,k,manual){return top('整数部分　　小数部分')+rep(4,i=>{
   const n=s[i?i+1:0]
   return hit('c'+(i+1),rect(x(i)-43,62,86,109,P)+fade(rect(x(i)-43,62,86,109,Y),manual?v===i+1:lim(v/(j+1)*4-i))+
    txt(x(i),102,n,K,32)+txt(x(i),144,['个位','十分位','百分位','千分位'][i],K,21)+txt(x(i),200,['1','0.1','0.01','0.001'][i],G,21),x(i)-43,61,86,143)
  })+dot(175,108,6,R)+foot(k===1?a:'下方是每一位的计数单位')}
 }
})
lesson('metric',4,num,'把米和厘米写成小数','长度单位换算 小数点移动 厘米 米 复名数',
 [[1,35],[2,8],[1,75],[2,6]],(m,c)=>{
 const a=m+c/100,lab=slide('把黄点向右拉到红线，量出不足一米的那部分。',70,145,530,145,100,c,'增加一厘米')
 lab.label=v=>`多出 ${v} 厘米`
 lab.hint=v=>v<c?'还没到红线，可以用加号微调。':'过了红线，往回一点。'
 return {q:`一段绳长 ${m} 米 ${c} 厘米。用米作单位写成小数是多少米？`,a,unit:'米',lab,result:`绳长 ${a} 米`,read:'一厘米是一米的百分之一，先换算厘米，再加上整米。',
 test:['厘米换成米，数字要怎样变化？','除以一百','乘一百','一米有一百厘米，同样的长度换成米，数值要除以一百。'],
 steps:[[`整米部分是 ${m} 米`,'先只看多出来的部分。'],[`${c} ÷ 100 ＝ ${c/100}（米）`,'每小格是一厘米，正好是一米的百分之一。'],[`${m} ＋ ${c/100} ＝ ${a}（米）`,'整米部分不变，再接上多出来的一段。']],
 scene(v,k){return top(`已有 ${m} 米，再看余下部分`)+rect(70,77,460,53,Y)+
  rep(101,j=>line(70+j*4.6,77,70+j*4.6,77+(j%10?8:21),K,j%10?1:2)+(!(j%10)?txt(70+j*4.6,120,j,K,18):''))+
  line(70,145,70+v*4.6,145,B,9)+line(70+c*4.6,54,70+c*4.6,172,R,3,'5 5')+
  txt(300,202,'100 厘米 ＝ 1 米',G)+foot(k===1?`绳长 ${a} 米`:`余下 ${c} 厘米`)}
 }
})
lesson('decimal-wan',4,num,'非整万、整亿先改写再取近似数','亿 万 大数 小数 近似值 四舍五入 约等号',
 [[385600,4],[623000000,8],[146300,4],[586000000,8]],(n,d)=>{
 const unit=d===4?'万':'亿',m=n/10**d,a=m.toFixed(1),w=51,L=300-String(n).length*w/2
 const lab=slide(`把黄点从末位往左拖 ${d} 格，改成用“${unit}”作单位的数。`,600-L,164,L,164,String(n).length,d,'左移一格')
 lab.label=v=>`左移 ${v} 位`
 lab.hint=v=>v<d?'继续从低位往左数。':'越过目标数位了。'
 return {q:`把 ${n} 改写成用“${unit}”作单位的数，保留一位小数，约是多少${unit}？`,a,unit,lab,
 result:`约 ${a} ${unit}`,read:'先确定单位，保留一位小数时看百分位。',
 test:['准确改写和取近似数分别用什么符号？','先用＝再用≈','都用≈','改单位没有改变原数大小。四舍五入后才写约等号。'],
 steps:[[`1 ${unit} ＝ ${10**d}`,`从右向左数 ${d} 位。`],[`${n} ＝ ${m} ${unit}`,'改写后比原数的单位大，数值相应缩小。'],[`${m} ${unit} ≈ ${a} ${unit}`,'保留一位小数，向下一位看是否满五。']],
 scene(v,k){return top(`单位改成“${unit}”`)+rep(String(n).length,i=>rect(L+i*w+3,69,w-6,62,P)+txt(L+w*(i+.5),111,String(n)[i],K,29))+
 dot(600-L-v*w,128,6,R)+fade(frame(600-L-(d-1)*w,66,w,69,R),k)+line(L,164,600-L,164,K,3)+foot(k===1?`${m} ${unit} ≈ ${a} ${unit}`:v===d?`准确改写　${m} ${unit}`:'红点标出新的小数点位置')}
 }
})
lesson('align',4,num,'小数位数不同时怎样对齐','小数加减法 竖式 应用 小数点对齐 补零',
 [[530,126],[710,432],[680,254]],(a,b)=>{
 const lab=slide('把下排往右拖一格，使两个红色小数点落在同一条竖线上。',146,153,216,153,1,1,'对齐小数点')
 lab.begin=o=>o.tag==='peg'||o.x>112&&o.x<460&&o.y>101&&o.y<179
 return {q:`用竖式计算 ${dec(a)} − ${dec(b)}，差是多少？`,a:dec(a-b),unit:'',lab,active:true,
 result:`差是 ${dec(a-b)}`,read:'小数点先对齐，空着的百分位可补零。',
 test:['两数位数不同时对齐哪里？','小数点','最右边的数字','小数点对齐，相同数位才能相减。被减数末尾补零，大小不变。'],
 steps:[['找到两个小数点','先看相同数位能不能排在同一列。'],[`${dec(a)} ＝ ${dec(a).toFixed(2)}`,'补零后，两个数的百分位都有数了。'],[`${dec(a)} − ${dec(b)} ＝ ${dec(a-b)}`,'从百分位开始算，不够时向十分位退一。']],
 scene(v,k){
  const row=(val,y,x,first=false)=>rep(3,i=>fade(rect(241+i*70+x,y-32,52,46,P)+txt(267+i*70+x,y,String(val)[i],K,27),first&&i===2?v:1))+dot(302+x,y,5,R)
  return rep(3,i=>txt(267+70*i,32,['个','十分','百分'][i],B,21))+line(302,37,302,202,G,2,'4 5')+
  row(a,79,0,true)+txt(85,139,'−',K,33)+row(b,138,70*v-70)+line(176,170,451,170)+fade(row(a-b,210,0),k)+foot(k===1?`差是 ${dec(a-b)}`:'小数点对齐，再看空位')
 }}
})
lesson('dec-law',4,num,'小数也能换位凑整','小数简算 交换律 结合律 加法运算律推广',
 [[35,127,65],[125,268,75],[72,311,28]],(a,b,c)=>{
 const lab=slide('把末尾黄卡拖到中间，先让能凑成整数的两个小数挨在一起。',467,151,300,151,1,1,'换位置')
 lab.begin=o=>o.tag==='peg'||Math.abs(o.x-467+167*o.v0)<67&&Math.abs(o.y-101)<54
 return {q:`怎样简便地算 ${dec(a)} ＋ ${dec(b)} ＋ ${dec(c)}？填最后的和。`,a:dec(a+b+c),unit:'',lab,active:true,
 result:`和是 ${dec(a+b+c)}`,read:'先求前两张卡的和，再加剩下的数。',
 test:['交换两个小数的位置，和变了吗？','没变','变了','整数加法的交换律、结合律对小数同样适用。'],
 steps:[['寻找能凑整的一对','把末尾的数移到中间，三个加数都要保留。'],[`${dec(a)} ＋ ${dec(c)} ＝ ${dec(a+c)}`,'先加这两个数，正好是整数。'],[`${dec(a+c)} ＋ ${dec(b)} ＝ ${dec(a+b+c)}`,'换位与改变分组都不改变总和。']],
 scene(v,k){const card=(x,y,n,c)=>rect(x-59,y-30,118,60,c,13)+txt(x,y+10,dec(n),K,27)
  return top('用交换律找朋友，用结合律先算')+txt(216,110,'＋')+txt(384,110,'＋')+card(133,101,a,P)+
   card(300+167*v,101-36*Math.sin(Math.PI*v),b,M)+card(467-167*v,101+36*Math.sin(Math.PI*v),c,Y)+
   fade(frame(62,57,306,84,R),lim(4*v-3))+foot(k===1?`和是 ${dec(a+b+c)}`:'三个加数都要用上')}
 }
})

lesson('brace',4,geo,'斜撑为什么能固定木框','三角形 稳定性 伸缩门 平行四边形 容易变形',
 [[1,3],[-1,3],[1,4]],(dir,n)=>{
 const lab=slide('沿水平方向拖上方黄点，看两个框的形状。哪一个被斜撑固定住了？',137,193-n*34,137+dir*83,193-n*34,1,1,'推一下')
 lab.marker=v=>peg(137+dir*83*v,193-Math.sqrt((n*34)**2-(83*v)**2))
 const q=`两个框都用活动接头连接，竖杆长 ${n} 分米。向${dir===1?'右':'左'}推上端，哪一个更稳固？`
 return {q,a:'有斜撑的框',unit:'',choices:['有斜撑的框','无斜撑的框','一样稳固'],lab,active:true,result:'有斜撑的框更稳固',
 read:'看中间加一根斜杆后，框里出现什么图形。',
 test:['为什么加斜撑有用？','形成两个三角形','颜色更醒目','三条边长固定后，三角形的形状就固定。活动四边形的角却能改变。'],
 steps:[['两框底部固定','每根杆的长度都不变，转动的只是接头。'],['左框变斜，右框不动','右框加了一根斜杆，两边都形成三角形。'],['三角形有稳定性','围栏和屋架常利用这种结构。']],
 scene(v,k){
  const frameAt=(X,d,brace)=>{
   const h=Math.sqrt((n*34)**2-d*d),A=193-h
   return path(`M${X} 193L${X+d} ${A}h129L${X+129} 193Z`,B,9,brace?M:P)+
    (brace?line(X,193,X+129,A,R,8):'')+dot(X,193,8)+dot(X+129,193,8)+dot(X+d,A,8)+dot(X+129+d,A,8)
  }
  return top('活动接头，底边固定')+frameAt(91,dir*83*v,false)+frameAt(378,0,true)+txt(160,241,'左框',K,22)+txt(446,241,k===1?'两个三角形':'右框',G,22)
 }}
})
lesson('polygon',4,geo,'四边形和多边形的内角和','内角和 四边形 五边形 六边形 画对角线',
 [[4],[5],[6]],n=>{
 const pt=i=>[300+114*Math.cos(Math.PI*2*i/n-.64),127+81*Math.sin(Math.PI*2*i/n-.64)]
 const lab=slide('拖动下方黄点，从同一顶点依次连到不相邻的顶点。',109,213,491,213,n-3,n-3,'连下一条')
 lab.label=v=>`已连 ${v} 条对角线`
 const a=180*(n-2),name=['四','五','六'][n-4]+'边形'
 return {q:`把图中的${name}分成三角形。这个${name}的内角和是多少度？`,a,unit:'°',lab,active:true,
 result:`内角和 ${a}°`,read:'数三角形的个数，再把几个平角加起来。',
 test:['为什么从一个顶点连线？','不另添内部的角','能改变原来角的大小','对角线把原来的角分开，没有在图形内部增加一个新顶点。'],
 steps:[[name+'的内角和','找一个顶点作起点，连向不相邻的顶点。'],[`分成 ${n-2} 个三角形`,'每个三角形的内角和是一个平角。'],[`180 × ${n-2} ＝ ${a}（度）`,'原图的角恰好由所有小三角形的角组成。']],
 scene(v,k){
  const [x,y]=pt(0)
  return top(`从红点连对角线　${name}`)+path('M'+Array.from({length:n},(_,j)=>pt(j).join(' ')).join('L')+'Z',K,4,P)+
   rep(n-3,j=>{const [u,w]=pt(j+2);return line(x,y,mix(x,u,v-j),mix(y,w,v-j),R,4)})+
   rep(n,j=>dot(...pt(j),6,j?K:R))+fade(txt(72,135,`${n-2} 个`,G),k)+
   line(109,213,491,213,K,3)+foot(k===1?`内角和 ${a}°`:'每个三角形内角和 180°')
 }}
})
lesson('curve',4,geo,'平移补齐曲边，面积会变吗','图形的运动 平移 曲边 补形 面积 长方形',
 [[7,3],[8,4],[6,5]],(w,h)=>{
 const s=30,L=300-w*s/2,H=131-h*s/2,A=h*s,r=A/2
 const lab=slide('向右拖黄点，把左边的橙色半圆移到同样大的缺口里。',L-r/2,131,L+w*s-r/2,131,w,w,'右移一格')
 lab.label=v=>`移过 ${v} 格`
 return {q:'方格边长是 1 厘米。左边凸出的半圆恰好能补进右边缺口。彩色图形的面积是多少平方厘米？',a:w*h,unit:'平方厘米',lab,
 result:`面积 ${w*h} 平方厘米`,read:'补齐后数长、宽上的单位格，再求面积。',
 test:['平移这块半圆会改变什么？','位置','面积','把原来的部分移到缺口里，没有增加或丢失任何一块。'],
 steps:[['左凸与右凹一样大','切下凸出的半圆，沿格线平移。'],[`长 ${w} 厘米，宽 ${h} 厘米`,'补成完整长方形，按方格数长和宽。'],[`${w} × ${h} ＝ ${w*h}（平方厘米）`,'平移没有改变总面积。']],
 scene(v,k){
  const U=L+w*s
  return top('每一小格边长 1 厘米')+
   path(`M${L} ${H}H${U}a${r} ${r} 0 0 0 0 ${A}H${L}Z`,B,3,'#adb9fb')+
   path(`M${L+v*s} ${H}a${r} ${r} 0 0 0 0 ${A}Z`,R,3,'#ffa37a')+
   rep(w+9,j=>line(L-120+j*30,H,L-120+j*30,H+A,'#22245155',1.2))+rep(h+1,j=>line(60,H+j*s,540,H+j*s,'#22245155',1.2))+
   fade(frame(L-5,H-5,w*s+10,A+10),k)+foot(k===1?`面积 ${w*h} 平方厘米`:'左边这一块向右平移')
 }}
})
lesson('fair',4,stat,'人数不同，怎样比较成绩','平均数 统计 总数 人均 比较 平均水平',
 [[3,7,5,5],[4,6,5,5],[5,4,3,6]],(a,x,b,y)=>{
 const lab=slide('向右拖黄点，让两队把各自的成绩平分给队员，再比较每人的高度。',92,198,508,198,1,1,'两队平分')
 const ans=x>y?'蓝队':'绿队'
 return {q:`蓝队 ${a} 人共投进 ${a*x} 球，绿队 ${b} 人共投进 ${b*y} 球。哪个队平均每人投进的球更多？`,a:ans,unit:'',choices:['蓝队','绿队','一样多'],lab,active:true,result:`${ans}人均进球更多`,
 read:'两队人数不同，比较平分后每个人的高度。',test:['能直接比总进球数吗？','要先看平均每人','总数大就一定赢','各队总数除以各自人数，才能比较人均水平。'],
 steps:[[`蓝 ${a} 人，绿 ${b} 人`,'人数不同，同样的总分未必代表同样的人均成绩。'],[`蓝队 ${a*x} ÷ ${a} ＝ ${x}（球）`,'把总数均分，得到平均数。'],[`绿队 ${b*y} ÷ ${b} ＝ ${y}（球）`,`比较每人的球数，${ans}更多。平均数不要求人人成绩相同。`]],
 scene(v,k){
  return [a,b].map((n,j)=>{
   const col=j?G:B,num=j?y:x,X=j?438:162
   return txt(X,34,`${j?'绿':'蓝'}队　${n*num} 球`,col)+rep(n,i=>{
    const cx=X+(i-(n-1)/2)*47,all=lim(n*v-i)
    return rect(cx-19,151-12*num*all,38,12*num*all,col)+fade(txt(cx,144-12*num,num,col,21),all)+dot(cx,169,6,col)
   })+line(X-121,153,X+121,153,K,3)+rect(X-105,43,8*n*num*(1-v),11,col)
  }).join('')+line(92,198,508,198,K,3)+foot(k===1?`${ans}平均每人更多`:'平分后，每个圆点代表一人')
 }}
})
lesson('quiz',4,rel,'答错一题少得几分','鸡兔同笼 计分 正误 奖分 扣分 假设法',
 [[8,5,3,2],[9,6,2,3],[10,8,4,4]],(n,up,down,errors)=>{
 const goal=n*up-errors*(up+down),lab=slide('先假设全部答对，再向右拖黄点翻成错题，让总分对上题目。',54,172,546,172,n,errors,'改错一题')
 lab.label=v=>`目前 ${n*up-v*(up+down)} 分`
 lab.hint=v=>v<errors?'分数还高，再翻一题。':'分数低了，向左退。'
 return {q:`一共答 ${n} 道题，对一题加 ${up} 分，错一题扣 ${down} 分。起初 0 分，最后得 ${goal} 分。错了几题？`,a:errors,unit:'题',lab,active:true,
 result:`答错 ${errors} 题`,read:'看总分和目标相同时翻成红色的卡片数。',
 test:['改成错题时，分数怎样变化？','先失去加分，再扣分','只扣错题的分','把一张答对卡翻成答错卡，先退掉原来的加分，还要再扣一次。'],
 steps:[[`${up} × ${n} ＝ ${up*n}（分）`,'先算全部答对的最高分。'],[`${up} ＋ ${down} ＝ ${up+down}（分）`,'翻一张卡，核对变动前后差多少。'],[`(${up*n} − ${goal}) ÷ ${up+down} ＝ ${errors}（题）`,'总分少掉的部分里有几份分差，就翻了几张卡。']],
 scene(v,k){return top(`目标 ${goal} 分　当前 ${n*up-Math.round(v)*(up+down)} 分`)+rep(n,j=>{
  const W=492/n,X=54+(j+.5)*W,p=lim(v-j)
  return move(rect(-W*.44,-35,W*.88,70,p>.5?R:B)+txt(0,9,p>.5?'−'+down:'+'+up,F,21),X,97,Math.sin(Math.PI*p)*15)
 })+line(54,172,546,172,K)+foot(k===1?`红色有 ${errors} 张`:`翻一张卡，从 ＋${up} 变成 −${down}`)}
 }
})

// 三上 · 表盘和时间线
lesson('tick',3,life,'秒针走一圈，分针走多少','时分秒 秒针 分针 进率 秒表 刻度',
 [[0,60],[10,120],[20,180]],(m,s)=>{
 const lab={goal:`按住黄色秒针头，顺时针转满 ${s/60} 圈。留意蓝色分针。`,target:s,max:s,
  begin:o=>{o.angle=Math.atan2(o.y-125,o.x-135);o.sec=o.v0;return o.tag==='peg'||Math.abs(Math.hypot(o.x-135,o.y-125)-84)<38},
  move:o=>{if(Math.hypot(o.x-135,o.y-125)<32)return o.sec
   const a=Math.atan2(o.y-125,o.x-135),d=a-o.angle;o.sec=lim(o.sec+Math.atan2(Math.sin(d),Math.cos(d))*30/Math.PI,0,s);o.angle=a;return o.sec},
  tap:o=>o.v0+5,buttons:[['走 5 秒',v=>v+5],['走 1 圈',v=>v+60]],label:v=>`已走 ${v} 秒`,
  replay:[{drag:Array.from({length:s/5+1},(_,j)=>[135+84*Math.sin(j*Math.PI/6),125-84*Math.cos(j*Math.PI/6)])}]}
 return {q:`秒针从 12 出发，走了 ${s} 秒。分针走了几个小格？`,a:s/60,unit:'格',lab,
 result:`${s} 秒，分针走 ${s/60} 格`,read:'数分针离开起点几个小格。',test:['分针走一小格，秒针走了多远？','一整圈','一小格','秒针每秒一小格。一圈正好是 60 秒，也就是 1 分钟。'],
 steps:[['秒针从 12 出发','红针走一格是一秒。虚线记下蓝色分针的起点。'],[`${s} 秒，秒针走 ${s/60} 圈`,'每走一圈，就在右边记一整条。'],[`${s} ÷ 60 ＝ ${s/60}（分）`,`分针每分钟走一小格，走了 ${s/60} 格。`]],
 scene(v,k,manual){
  return dot(135,125,113,K)+dot(135,125,109,F)+rep(60,i=>move(line(0,-105,0,i%5?-99:-92,B,i%5?2:4),135,125,i*6))+
   move(line(0,0,0,-80,K,3,'5 5'),135,125,m*6)+move(line(0,0,0,-77,B,9),135,125,6*m+v/10)+move(line(0,0,0,-84,R,4)+(manual?peg(0,-84):dot(0,-84,6,R)),135,125,v*6)+dot(135,125,7)+
   txt(414,46,'秒针  '+Math.round(v)+' 秒',R,29)+rep(s/60,i=>rect(281,66+i*32,266,22,P)+rect(281,66+i*32,266*lim(v/60-i),22,Y))+
   txt(414,195,'分针  '+m+' 分 → '+(m+Math.floor(v/60))+' 分',B)+txt(414,233,k===1?`分针走了 ${s/60} 格`:'每满一条是 60 秒',G,23)
 }}
})
lesson('endtime',3,life,'知道用时，几点到达','时分秒 时间线 结束时刻 跨整点',
 [[7,45,25],[9,30,45],[13,50,35]],(h,m,d)=>{
 const time=t=>`${h+Math.floor((m+t)/60)}:${String((m+t)%60).padStart(2,'0')}`,n=d/5,a=time(d)
 const lab=slide('向右拖黄点，每格走 5 分钟，走到说好的时长。',54,146,546,146,12,n,'走 5 分')
 lab.label=v=>'经过 '+v*5+' 分'
 return {q:`班车 ${time(0)} 出发，行驶 ${d} 分钟后到达。到达是几点几分？`,a,unit:'',choices:[a,time(d-5),time(d+10)],lab,result:`经过 ${d} 分钟，${a} 到`,read:'从红色整点再数经过了几格。',test:['跨到下一个整点，分钟数从哪儿接着数？','从 0 重新数','从 60 继续写','时钟每走满 60 分，小时数加 1，分钟数重新从 0 开始。'],
 steps:[[time(0)+' 出发',`先数到 ${h+1} 时整，每格是 5 分钟。`],[`到整点用 ${60-m} 分`,`剩下 ${d} − ${60-m} ＝ ${d+m-60} 分，继续往前走。`],[a+' 到达','从到达时刻往回数，能回到出发时刻。']],
 scene(v,k){const X=54+41*v,z=54+41*(60-m)/5
  return top('经过 '+Math.round(v*5)+' 分钟')+line(54,146,546,146,P,11)+line(54,146,X,146,G,11)+rep(13,i=>line(54+i*41,127,54+i*41,149,i*5===60-m?R:K,i*5===60-m?6:3))+
   txt(54,111,time(0),B)+txt(z,191,time(60-m),R)+move(path('M-11 0H11L0 13Z',B,2,B),X,81)+foot(k===1?'到达时刻  '+a:'每小格走 5 分钟')
 }}
})
for(const plus of [true,false]){
 const op=plus?'＋':'−',sign=plus?1:-1
 lesson('oral-'+(plus?'plus':'minus'),3,num,plus?'先加整十，再加个位':'先减整十，再减个位','万以内的加法和减法 口算 两位数 数线',
 plus?[[37,26],[46,38],[29,44]]:[[73,28],[64,37],[91,46]],(a,b)=>{
 const d=b%10,t=b-d,m=a+sign*t,c=m+sign*d,x=plus?58:542,end=600-x,start=x+sign*t*484/b
 const lab=slide(`向${plus?'右':'左'}拉黄点，分两跳${plus?'加':'减'}完 ${b}。`,x,176,end,176,2,2,'再跳一次')
 lab.label=v=>['拆开第二个数','整十数跳完了','个位跳完了'][v]
 return {q:`口算 ${a} ${op} ${b}，先跳 ${t}，再跳个位，最后落在几？`,a:c,unit:'',lab,result:`落在 ${c}，共${plus?'加':'减'}了 ${b}`,read:'先读第一跳的落点，再接着数个位。',test:['第二跳从哪里出发？','第一跳的落点','原来的起点','分两次走完同一段，第二次从第一次的终点接着走。'],
 steps:[[`${b} ＝ ${t} ＋ ${d}`,'先分成整十数和个位数。'],[`${a} ${op} ${t} ＝ ${m}`,'先按十跳，个位数字不变。'],[`${m} ${op} ${d} ＝ ${c}`,'再按个跳，留意跨过的整十数。']],
 scene(v,k){const X=mix(x,start,v)+(end-start)*lim(v-1)
  return top(`${a} ${op} ${t} ${op} ${d}`)+line(58,113,542,113)+rep(b+1,i=>line(x+i*sign*484/b,113,x+i*sign*484/b,(a+i*sign)%10?121:134,(a+i*sign)%10?K:R,2))+
   line(x,113,mix(x,start,v),113,B,8)+line(start,113,mix(start,end,v-1),113,G,8)+txt(x,85,a)+txt(start,85,v>=1?m:'？',B)+txt(end,85,k===1?c:'？',G)+
   dot(X,113-37*Math.abs(Math.sin(v*Math.PI)),10,R)+line(58,176,542,176,P,9)+rep(3,i=>dot(58+i*242,176,6))+
   foot(v<1?`第一跳　${op} ${t}`:k===1?`两跳后到 ${c}`:`第二跳　${op} ${d}`)
 }}
 })
}
lesson('lower',3,num,'估小以后还坐得下吗','估小 估算 下界 三位数加法',
 [[189,147,315],[236,164,382],[258,196,430]],(a,b,N)=>{
 const A=a-a%10,D=b-b%10,T=A+D,s=490/(a+b)
 const lab=slide('向左拖黄点，把两队人数都缩到前一个整十数，和红线比。',540,175,60,175,2,2,'估小一队')
 lab.label=v=>['实际人数','第一队已估小','两队都已估小'][v]
 return {q:`礼堂有 ${N} 个座位。两队分别有 ${a} 人和 ${b} 人，都往小估到整十数，合起来约多少人？够坐吗？`,a:`约 ${T} 人，不够`,unit:'',choices:[`约 ${T} 人，够坐`,`约 ${T} 人，不够`,`约 ${T+20} 人，不够`],lab,result:`约 ${T} 人，不够`,read:'看缩短的人数条是否仍然越过红线。',test:['把人数估小后仍超过座位，实际够坐吗？','一定不够','可能够','实际来的人更多，估小后都坐不下，实际更坐不下。'],
 steps:[[`座位 ${N} 个`,'红线标记座位数，先把实际人数画成两段。'],[`${a} → ${A}，${b} → ${D}`,'都去掉个位的零头，两段都缩短。'],[`${A} ＋ ${D} ＝ ${T}（人）`,`估小后仍多于 ${N} 人，座位不够。`]],
 scene(v,k){const p=mix(a,A,v),q=mix(b,D,v-1),X=55+p*s
  return top(`第一队 ${a} 人　　 第二队 ${b} 人`)+rect(55,72,490,54,P)+rect(55,72,p*s,54,B)+rect(X,72,q*s,54,G)+txt(55+p*s/2,108,Math.round(p),F)+txt(X+q*s/2,108,Math.round(q),F)+line(55+s*N,54,55+s*N,146,R,4)+line(60,175,540,175,K,4)+rep(3,i=>dot(60+i*240,175,6))+foot(k===1?`估小还有 ${T} 人，越过红线`:`红线表示 ${N} 个座位`)
 }}
})


for(const mult of [false,true])lesson(mult?'tens-mul':'tens-change',3,num,mult?'乘上几个十或几个百':'几百几十怎样加减','口算 位值 整十 整百 单位 多位数乘一位数',
 mult?[[30,4,10],[200,3,100],[120,5,10],[230,3,10]]:[[340,280,10],[540,-170,10],[270,350,10],[820,-460,10]],(a,b,u)=>{
 const op=mult?'×':b>0?'＋':'−',w=u===10?'十':'百',A=a/u,D=mult?b:Math.abs(b)/u,T=mult?A*b:A+b/u,c=T*u
 const lab=slide(`向下拉黄点，把整${w}的数换成有几个${w}来算。`,527,75,527,193,2,2,'换一步')
 lab.label=v=>['看末尾的零','按计数单位算','换回原数'][v]
 const eq=`${a} ${op} ${Math.abs(b)}`
 return {q:`${eq} 等于多少？先想几个${w}。`,a:c,unit:'',lab,result:`${T} 个${w}就是 ${c}`,read:`数一数结果有几个${w}。`,test:[`${a} 是几个${w}？`,`${A} 个`,`${a} 个`,`${u} 个一组成一个${w}，所以 ${A} 个${w}才是 ${a}。`],
 steps:[[eq,`${a} 里有 ${A} 个${w}。`],[`${A} ${op} ${D} ＝ ${T}`,mult?`每份 ${A} 个${w}，有 ${D} 份。`:`两个数都用“${w}”作单位。`],[`${T} × ${u} ＝ ${c}`,`算出的 ${T} 仍然表示几个${w}。`]],
 scene(v,k){const card=(x,y,t)=>rect(x-74,y-26,148,54,P)+txt(x,y+10,t,B)
  return top(eq)+card(155,78,a)+card(377,78,Math.abs(b))+txt(266,87,op)+line(527,75,527,193,K)+
   fade(card(155,mix(135,179,v),A+' 个'+w)+card(377,mix(135,179,v),mult?D+' 份':D+' 个'+w)+txt(266,187,op),lim(v))+
   fade(frame(71,142,391,71),v-1)+foot(k===1?`${eq} ＝ ${c}`:v>1?`${T} 个${w}`:`一张计数卡表示 ${u}`)
 }}
})
lesson('inside-zero',3,num,'十位是零，进位去哪里','中间零 乘法 进位 笔算 多位数乘一位数',
 [[206,4],[308,3],[107,6]],(a,b)=>{
 const ones=(a%10)*b,c=Math.floor(ones/10),t=a*b
 const lab=slide('向左拖黄色进位珠，把个位进来的十送到十位。',438,161,302,161,1,1,'送到十位')
 lab.marker=v=>hit('peg',line(mix(438,302,v)-32,161,mix(438,302,v)-55,161,R)+path(`M${mix(438,302,v)-46} 155l-9 6 9 6`,R),mix(438,302,v)-55,127,90,68)
 return {q:`${a} × ${b} 的积是几？留意十位上的 0。`,a:t,unit:'',lab,result:`十位写 ${c}，积为 ${t}`,read:'别忘了十位接住的数。',test:['十位上的 0 乘完，还要做什么？','加上个位的进位','直接写 0','0 乘任何数得 0。个位送来的几十，也要计入十位。'],
 steps:[[`${a%10} × ${b} ＝ ${ones}`,`个位写 ${ones%10}，把 ${c} 个十移给十位。`],[`0 × ${b} ＋ ${c} ＝ ${c}`,'十位本来没有，进来的几个十都要算上。'],[`${a} × ${b} ＝ ${t}`,`百位算 ${Math.floor(a/100)} × ${b}，把三位连起来读。`]],
 scene(v,k){return rep(3,i=>{const x=166+i*136;return rect(x-64,9,128,238,i===1?M:P)+txt(x,41,'百十个'[i]+'位')+txt(x,81,String(a)[i],B,34)+txt(x,230,i===2?ones%10:i===1&&v>=1?c:k===1?String(t)[i]:'？',G,34)})+
  txt(82,120,'×')+txt(438,120,b,K,32)+line(78,132,507,132)+dot(mix(438,302,v),160,22,Y)+txt(mix(438,302,v),168,c,R,28)+txt(94,171,'进位',R,22)}
 }
})
lesson('exact',3,rel,'大小车怎样搭配才装得满','吨 千克 载重 列表法 运输方案 搭配',
 [[18,6,4],[24,6,4],[30,6,4],[20,5,4]],(t,b,s)=>{
 const N=Math.floor(t/b),ok=i=>(t-b*i)%s===0,c=Array.from({length:N+1},(_,i)=>+ok(i)).reduce((a,b)=>a+b)
 const lab=slide('把黄点拖到最右，每增加一辆大车就检查余下货物。数一数绿色栏。',55,185,545,185,N,N,'多用一辆')
 lab.label=v=>`大车 ${v} 辆，余 ${t-b*v} 吨`
 return {q:`有 ${t} 吨货。大车每辆装 ${b} 吨，小车每辆装 ${s} 吨。每辆都装满且正好运完，允许只用一种车。共有几种方案？`,a:c,unit:'种',lab,result:`共 ${c} 种满载方案`,read:'绿色栏中，余下的货正好可以装满若干辆小车，或一吨也没剩。',test:['只用大车就能正好运完，算一种吗？','算','不算','两种车都可以用零辆，从大车用零辆一直试到最多，才不会漏。'],
 steps:[[`大车最多 ${N} 辆`,`大车用 0 辆时，也要试试看。`],[`小车每辆装 ${s} 吨`,`剩下的吨数除以 ${s}，没有余数就可行。`],[`数绿色栏，共 ${c} 种`,'把每个绿色栏的两种车各装多少吨加起来，结果都相同。']],
 scene(v,k){const w=556/(N+1);return top(`大车 ${b} 吨　小车 ${s} 吨　共 ${t} 吨`)+rep(N+1,i=>{
  const X=22+i*w,r=t-i*b
  return rect(X,54,w-5,95,P)+fade(rect(X,54,w-5,95,ok(i)?M:O)+txt(X+w/2,81,'大'+i+'辆',K,22)+txt(X+w/2,111,'余'+r+'吨',B,22)+txt(X+w/2,140,ok(i)?'小'+r/s+'辆':'余'+r%s+'吨',ok(i)?G:R,21),v-i+1)
 })+line(55,185,545,185)+rep(N+1,i=>dot(55+490*i/N,185,6))+foot(k===1?`正好运完的搭配有 ${c} 种`:'绿栏正好满载，橙栏还剩散货')}
 }
})
lesson('max-square',3,geo,'最大正方形受哪条边限制','长方形和正方形 剪纸 四边形 边长',
 [[10,4],[9,5],[11,6],[8,5]],(w,h)=>{
 const s=Math.min(28,160/h),X=300-w*s/2
 const lab=slide('向右拖黄点，给纸的左边留出一个最大的正方形。',X,197,X+w*s,197,w,h,'多留一格')
 lab.label=v=>`左边留 ${v} 厘米`
 lab.hint=v=>v>h?'宽超过高了，往左收一收。':'让蓝色部分的两条邻边一样长。'
 return {q:`长 ${w} 厘米、宽 ${h} 厘米的纸，沿格线剪下最大的正方形。它的边长是多少厘米？`,a:h,unit:'厘米',lab,result:`最大边长 ${h} 厘米`,read:'找蓝色部分两条相等的邻边。',test:['可以选长方形的长作边长吗？','不够高，不能','能','正方形四条边一样长，沿短边的方向最多只能留原来的宽。'],
 steps:[[`纸宽 ${h} 厘米`,'每个小格的边长是一厘米。'],['横向数和纵向一样多的格','裁线左边恰好是一个正方形。'],[`边长 ${h} 厘米`,'再多留一格，横边就比竖边长了。']],
 scene(v,k){return top(`长 ${w} 厘米　宽 ${h} 厘米`)+rect(X,45,w*s,h*s,O,0)+rect(X,45,v*s,h*s,P,0)+rep(w+1,i=>line(X+i*s,45,X+i*s,45+h*s,K,1))+rep(h+1,i=>line(X,45+i*s,X+w*s,45+i*s,K,1))+line(X+v*s,44,X+v*s,208,R,4)+foot(k===1?`两边都是 ${h} 厘米`:'每小格的边长为 1 厘米')}
 }
})
lesson('collection',3,num,'一筐水果的几分之几','分数的简单应用 整体 平均分 几分之几',
 [[12,4,3],[15,5,2],[18,6,5],[20,5,3]],(a,d,t)=>{
 const u=a/d,w=488/d
 const lab=slide(`向右拉黄点，把 ${d} 份水果中的 ${t} 份圈进蓝框。`,56,191,544,191,d,t,'多圈一份')
 lab.label=v=>`圈了 ${v} 份，每份 ${u} 个`
 return {q:`把 ${a} 个梨平均分给 ${d} 个小组，取出全部梨的 ${t}/${d}，取出了几个？`,a:u*t,unit:'个',lab,result:`${t} 份共有 ${u*t} 个梨`,read:'先看一框里有几颗梨，再数框数。',test:['这里的一份是哪个？','一组的梨','一颗梨','分母告诉你平均分成几份，每份里可能有好几个梨。'],
 steps:[[`平均分成 ${d} 份`,'所有梨合起来才是一个整体。'],[`${a} ÷ ${d} ＝ ${u}（个）`,`每份有 ${u} 个，取出这样的 ${t} 份。`],[`${u} × ${t} ＝ ${u*t}（个）`,'数一数蓝框里面的梨，和算出的结果相同吗？']],
 scene(v,k){return top(`${a} 个梨，平均分成 ${d} 份`)+rep(d,i=>{const X=56+i*w;return rect(X+4,48,w-8,121,P)+fade(rect(X+4,48,w-8,121,M),v-i)+rep(u,j=>move(dot(0,3,14,Y)+dot(0,-5,10,Y)+path('M0 -12Q0 -23 9 -19',G,4),X+w/2+(j===2&&u===3?0:j%2?17:-17),u===2?106:85+Math.floor(j/2)*47))})+
  (v?frame(56,43,w*v,132,B):'')+line(56,191,544,191,K)+rep(d+1,i=>dot(56+w*i,191,5))+foot(k===1?`${t} 份里一共有 ${u*t} 个梨`:`取其中的 ${t} 份`)}
 }
})


// 三下 · 纸张分组、商首位、零占位
lesson('div-unit',3,num,'先分整沓，再分单张','整十 整百 口算除法 分一分',
 [[60,3,10],[600,3,100],[120,3,10],[84,2,10],[66,3,10]],(a,d,u)=>{
 const t=Math.floor(a/u),r=a%u,K=t/d,J=r/d
 const lab=slide('把黄点向下拖，按行分纸。先分成沓的纸，再分单张。',548,58,548,195,d,d,'再分一排')
 lab.label=v=>`摆好 ${v} 人的纸`
 return {q:`${a} 张纸，平均给 ${d} 人。每沓 ${u} 张，每人几张？`,a:a/d,unit:'张',lab,result:`每人 ${a/d} 张`,read:'一行给一人，合并整沓和单张。',test:['分完后，一沓里的纸变少了吗？','一沓仍有原来那么多','也要除一次','按沓分，改变的是每人得到几沓，每沓的张数不变。'],
 steps:[[`${t} 沓，散纸 ${r} 张`,`每个蓝包有 ${u} 张，黄色是零散的单张。`],[`${t} ÷ ${d} ＝ ${K}（沓）`,`每人 ${K} 沓，散纸每人 ${J} 张。`],[`${K} × ${u} ＋ ${J} ＝ ${a/d}（张）`,'用每人分的张数乘人数，回到原数。']],
 scene(v,k){return top(`每沓 ${u} 张　另有散纸 ${r} 张`)+rep(d,i=>{const y=55+i*54;return frame(46,y,458,46)+fade(rep(K,j=>rect(60+j*78,y+3,69,39,B)+txt(94+j*78,y+31,u,F,22))+rep(J,j=>rect(391+j*51,y+3,45,39,Y)+txt(413+j*51,y+30,'1')),v-i)})+line(548,58,548,195)+foot(k===1?`每人 ${a/d} 张`:'每一排给一个人')}
 }
})
lesson('div-first',3,num,'商的第一位写在哪儿','笔算除法 首商 位数 试除 最高位',
 [[256,2],[148,6],[375,5],[812,4]],(a,b)=>{
 const first=Math.floor(a/100)>=b,d=first?1:2,t=first?'百位':'十位',q=first?Math.floor(a/100):Math.floor(a/10)
 const lab=pick('点被除数最先够分的那一位，把首商放在它上面。',3,d,i=>[237+i*107,149])
 lab.hint=v=>v===0?'先把百位和除数比一比。':v<d?'这么多还不够分给每人一份。':'从左向右，够分了就停。'
 return {q:`${a} ÷ ${b}，商的第一位写在什么位置？`,a:t,unit:'',choices:['百位','十位','个位'],lab,result:`首商写在${t}，商有${4-d}位`,read:'看看黄框最右边的数位。',test:['百位上的数比除数小时怎么办？','看前两位有几个十','把除数改小','一百可以换成十个十。百位不够平均分，就要和十位合起来分。'],
 steps:[[`先看 ${Math.floor(a/100)} 个百`,`先试能不能给 ${b} 份各分到一个百。`],[`${q} 个${t[0]}够分`,first?'不用接着看十位。':'把百和十合成几十个十。'],[`首商 ${Math.floor(q/b)} 写在${t}`,`商从${t}写到个位，一共 ${4-d} 位。`]],
 scene(v,k){const j=Math.round(v);return top(`从最高位试分给 ${b} 份`)+line(171,100,523,100)+path('M171 100Q171 174 133 190')+txt(116,159,b,K,40)+rep(3,i=>{const x=237+i*107;return hit('c'+(i+1),rect(x-48,108,96,78,i<j?Y:P)+txt(x,161,String(a)[i],K,40)+txt(x,81,j===i+1&&k===1?Math.floor(q/b):'百十个'[i]+'位',B),x-53,45,106,146)})+foot(k===1?`商有 ${4-d} 位`:j?`先看 ${String(a).slice(0,j)} 个${'百十个'[j-1]}`:'先从左边试')}
 }
})
lesson('div-end',3,num,'剩下几元，商末尾还要写零吗','商末尾的0 余数 除法 买东西',
 [[245,8],[283,7],[362,6],[650,5]],(a,b)=>{
 const t=Math.floor(a/b/10),r=a%b
 const lab=slide('向右拖黄点，每次买十支，直到钱不够再买一支。',62,180,538,180,t,t,'买十支')
 lab.label=v=>`还剩 ${a-10*b*v} 元`
 return {q:`一支画笔 ${b} 元，用 ${a} 元最多买几支？`,a:t*10,unit:'支',lab,result:`最多买 ${t*10} 支，剩 ${r} 元`,read:'蓝格一格表示十支，剩下的钱够再买一支吗？',test:['余下的钱不足一支时，商的个位写几？','写 0','不写','几个十和几个一要对齐。个位不够商 1，就在个位写 0 占位。'],
 steps:[[`十支要 ${b*10} 元`,'每次买十支，看看能买几批。'],[`买 ${t} 批，剩 ${r} 元`,`剩下的 ${r} 元比 ${b} 元少。`],[`${a} ÷ ${b} ＝ ${t*10}`+(r?`……${r}`:''),'再拿支数乘单价，加上余钱，核对总额。']],
 scene(v,k){const u=500/t;return top(`每支 ${b} 元　每格 10 支`)+rep(t,i=>rect(50+i*u,69,u-4,66,P)+fade(rect(50+i*u,69,u-4,66,B)+txt(48+i*u+u/2,111,10,F,22),v-i))+line(62,180,538,180)+foot(k===1?`最多买 ${t*10} 支`:`还剩 ${Math.round(a-v*b*10)} 元`)}
 }
})
lesson('join-table',3,stat,'把两班的调查并成一张表','复式统计表 合表 表头 统计 调查',
 [[5,7,6,8,3,6,0],[7,8,5,6,5,3,1],[4,6,9,4,8,6,2]],(a,b,c,d,e,f,z)=>{
 const names=['篮球','足球','跳绳'],q=[a,b,c],r=[d,e,f],ans=q[z]+r[z]
 const lab=slide('拖黄点向上，把二班的数据贴到一班下方，保留一行项目名称。',542,194,542,131,1,1,'并成一表')
 return {q:`两个班调查最喜欢的运动，每人选一项。喜欢${names[z]}的共有多少人？`,a:ans,unit:'人',lab,result:`共 ${ans} 人喜欢${names[z]}`,read:'竖着看同一项目，两行各读一个人数。',test:['两张表能共用一行表头，要看什么？','项目相同且顺序一致','各班人数相同','表头相同且顺序一致，竖着读到的才是同一个项目。'],
 steps:[['先对照两行项目','两张表从左到右的项目完全相同。'],[`读“${names[z]}”这一列`,`一班 ${q[z]} 人，二班 ${r[z]} 人。`],[`${q[z]} ＋ ${r[z]} ＝ ${ans}（人）`,'若问一个班总人数，就要横着读。']],
 scene(v,k){const row=(y,a,c)=>a.map((n,i)=>rect(40+i*115,y,112,41,c,3)+txt(96+i*115,y+29,n,K,23)).join(''),head=y=>row(y,['项目',...names],P)
 return head(18)+row(62,['一班',...q],M)+fade(head(128),1-3*v)+row(mix(172,109,v),['二班',...r],O)+fade(frame(154+115*z,14,114,141,B),v)+foot(k===1?`两班喜欢${names[z]}的有 ${ans} 人`:'每个数字都表示人数')}
 }
})
lesson('times-ten',3,num,'几十盒，先摆几盒','口算乘法 两位数乘整十数 十倍',
 [[12,2],[14,3],[21,4],[16,5]],(a,b)=>{
 const lab=slide('向下拉黄点，每排摆一样多盒，摆满十排。',518,56,518,199,10,10,'多摆一排')
 lab.label=v=>`摆出 ${v*b} 盒`
 return {q:`一盒有 ${a} 个橘子，${b*10} 盒共有几个？`,a:a*b*10,unit:'个',lab,result:`共有 ${a*b*10} 个橘子`,read:'先算一排的个数，再看有几排。',test:['一排的个数算好后，还要乘几？','乘 10','乘盒数','先算的已经是几盒的数量，再把同样的一排摆十次。'],
 steps:[[`一排放 ${b} 盒`,`${b*10} 盒可以摆满十排。`],[`${a} × ${b} ＝ ${a*b}（个）`,'先算出一排里有多少个。'],[`${a*b} × 10 ＝ ${a*b*10}（个）`,'现在有十排，总数就是一排的十倍。']],
 scene(v,k){return top(`每盒 ${a} 个，一排 ${b} 盒`)+rep(10,i=>rep(b,j=>rect(90+j*370/b,47+i*16,370/b-6,13,P,2)+fade(rect(90+j*370/b,47+i*16,370/b-6,13,i===0?R:G,2),v-i)))+line(518,56,518,199)+foot(k===1?`${b*10} 盒有 ${a*b*10} 个`:`摆了 ${Math.round(v)} 排`)}
 }
})
lesson('cartons',3,rel,'先算每箱还是先算瓶数','连乘 两步解决问题 总价 结合',
 [[2,4,6],[3,5,4],[4,3,7]],(n,u,p)=>{
 const lab=slide('往右拉黄点，打开箱子，把每箱的瓶子排成队。',55,192,545,192,1,1,'打开箱子')
 return {q:`每瓶果汁 ${p} 元，每箱 ${u} 瓶，买 ${n} 箱一共多少钱？`,a:n*u*p,unit:'元',lab,result:`共 ${n*u} 瓶，花 ${n*u*p} 元`,read:'数所有瓶子，再乘每瓶的价钱。',test:['先算每一箱多少钱，应选哪两个数？','单价与每箱瓶数','箱数与每箱瓶数','单价乘每箱瓶数得到每箱价格，箱数乘每箱瓶数得到所有瓶数。两条路都能算总价。'],
 steps:[[`每箱 ${u} 瓶，每瓶 ${p} 元`,`按箱算，一箱 ${u*p} 元，最后乘箱数。`],[`${u} × ${n} ＝ ${n*u}（瓶）`,'也可以打开所有箱子，先合并瓶数。'],[`${n*u} × ${p} ＝ ${n*u*p}（元）`,`与 ${u*p} × ${n} 的结果相同。`]],
 scene(v,k){return top(`${n} 箱　每箱 ${u} 瓶　每瓶 ${p} 元`)+rep(n,i=>fade(rect(40+i*520/n,75,520/n-7,83,O),1-v)+rep(u,j=>{
 const x=mix(40+520/n*(i+(j+.5)/u)-4,40+520*(i*u+j+.5)/(n*u),v),y=107-39*Math.sin(v*Math.PI)
 return move(rect(-11,-12,22,47,i%2?B:G)+rect(-6,-23,12,15,K)+rect(-11,3,22,13,Y),x,y)}))+line(55,192,545,192)+foot(k===1?`一共 ${n*u*p} 元`:v===1?`排成一队，共 ${n*u} 瓶`:'按箱和按瓶都可以算')}
 }
})


lesson('surface',3,geo,'两块板，哪块面更大','面积的意义 比较大小 统一单位 正方形',
 [[7,2,5,3],[8,3,5,4],[6,2,4,3]],(a,b,c,d)=>{
 const lab=slide('向右拖黄点，用同样大的正方形铺两块板。',57,191,543,191,a,a,'多铺一列')
 const ans=a*b>c*d?'蓝板':a*b<c*d?'绿板':'一样大'
 return {q:'蓝板更长，绿板更宽。哪一块的面积更大？',a:ans,choices:['蓝板','绿板','一样大'],unit:'',lab,active:true,result:ans==='一样大'?ans:ans+'面积更大',read:'比较铺满两块板的小格总数。',test:['两块板能用大小不同的格子直接比个数吗？','不能','能','比较格数的前提是每小格同样大，还要铺满、不重叠。'],
 steps:[['长度和宽度各有不同','只看某一条边不能比较两个面的大小。'],[`蓝板 ${a} × ${b} ＝ ${a*b} 格`,`绿板 ${c} × ${d} ＝ ${c*d} 格。`],[ans==='一样大'?'两块板一样大':ans+'面积大','数相同单位的个数，个数多的面大。']],
 scene(v,k){return top('两种颜色的小格一样大')+[[a,b],[c,d]].map(([w,h],i)=>{
  const x=152+i*292-w*15,y=112-h*15
  return rect(x,y,w*30,h*30,i?M:P,0)+rep(w,j=>rep(h,l=>fade(rect(x+j*30+1,y+l*30+1,28,28,i?G:B,2),v-j)))
 }).join('')+line(57,191,543,191)+foot(k===1?`蓝板 ${a*b} 格　绿板 ${c*d} 格`:'两边各有几行？每行几格？')}
 }
})
lesson('tiles',3,geo,'一块砖的边长和房间用的单位不同','面积单位 铺砖 解决问题 面积换算',
 [[6,3,5],[4,3,5],[3,2,5],[4,2,4]],(a,b,s)=>{
 const w=a*10/s,h=b*10/s,u=Math.min(480/w,154/h),x=300-w*u/2
 const lab=slide('先按房间的长试铺一排，再向下拖黄点，铺满地面。',558,51,558,193,h-1,h-1,'多铺一排')
 lab.label=v=>`铺好 ${v+1} 排`
 return {q:`房间长 ${a} 米，宽 ${b} 米。用边长 ${s} 分米的正方形地砖正好铺满，要几块？`,a:w*h,unit:'块',lab,result:`共 ${h} 排，需 ${w*h} 块砖`,read:'一排的块数乘排数，就能算出砖数。',test:['房间的长能直接除以地砖边长上的数字吗？','先统一单位','直接除','同一条边要用相同的长度单位来量。米变分米乘十，平方米变平方分米乘一百。'],
 steps:[[`${a} 米 ＝ ${a*10} 分米`,`一排铺 ${a*10} ÷ ${s} ＝ ${w} 块。`],[`${b*10} ÷ ${s} ＝ ${h}（排）`,`房间宽 ${b} 米，改写成 ${b*10} 分米。`],[`${w} × ${h} ＝ ${w*h}（块）`,`每块 ${s*s} 平方分米，共 ${100*a*b} 平方分米，正好等于房间面积。`]],
 scene(v,k){return top(`长 ${a*10} 分米　宽 ${b*10} 分米`)+rect(x,49,w*u,h*u,P,0)+rep(h,i=>rep(w,j=>fade(rect(x+j*u+1,50+i*u,u-2,u-2,i===0?B:G,3),v+1-i)))+line(558,51,558,193)+foot(k===1?`正好铺满 ${w*h} 块`:`每块砖的边长 ${s} 分米`)}
 }
})
lesson('span',3,life,'活动跨月，第一天算不算','月历 跨月 经过天数 首尾 日历',
 [[5,29,3,31],[4,28,5,30],[2,26,4,28],[7,30,4,31]],(m,a,b,d)=>{
 const n=d-a+1+b,u=480/(n+1)
 const lab=slide('向右拉黄点，从开始当天起，圈到结束当天。',60+u,172,540,172,n,n-1,'多圈一天')
 lab.label=v=>`已圈 ${v+1} 天`
 return {q:`2025 年 ${m} 月 ${a} 日至 ${m+1} 月 ${b} 日展出，首尾两天都开放。共开几天？`,a:n,unit:'天',lab,result:`包括首尾共有 ${n} 天`,read:'开始日也开放，别漏掉第一格。',test:['若当天开幕又闭幕，开放几天？','1 天','0 天','从开始到结束之间的间隔，比把开始日也算入的开放天数少一。'],
 steps:[[`从 ${m} 月 ${a} 日算起`,`这一月最后一天是 ${d} 日，第一天已圈上。`],[`${d} − ${a} ＋ 1 ＝ ${d-a+1}（天）`,`下月从 1 日到 ${b} 日，有 ${b} 天。`],[`${d-a+1} ＋ ${b} ＝ ${n}（天）`,'对照日历，一天只数一次。']],
 scene(v,k){const cut=d-a+2;return top(`2025 年　${m} 月 → ${m+1} 月`)+rep(n+2,i=>{const X=60+i*u
 return rect(X-u*.46,65,u*.92,64,i<cut?P:M)+txt(X,107,i<cut?a-1+i:i-cut+1,K,28)+(i?fade(frame(X-u*.47,62,u*.94,70,R),v-i+2):'')})+line(60+(cut-.5)*u,53,60+(cut-.5)*u,143,B)+line(60+u,172,540,172)+foot(k===1?`一共 ${n} 天`:'紫色是本月，绿色是下月')}
 }
})
lesson('overlap',3,rel,'两根竹竿接好后有多长','小数加减法 重叠 相接 长度',
 [[24,32,8],[18,25,6],[26,23,9]],(a,b,c)=>{
 const x=54+490*a/(a+b),u=490/(a+b),d=(a+b-c)/10
 const lab=slide(`向左拉黄点，接好两根竿，让重叠部分长 ${c/10} 米。`,x,144,x-u*(c+3),144,c+3,c,'多叠 0.1 米')
 lab.label=v=>`重叠 ${v/10} 米`
 return {q:`两根竹竿长 ${a/10} 米和 ${b/10} 米，接头重叠 ${c/10} 米。接好后有多长？`,a:d,unit:'米',lab,result:`接好后长 ${d} 米`,read:'从最左端量到最右端，黄色部分只算一次。',test:['两根长度直接相加，接头被算了几次？','两次','一次','每根竿都包含接头，两根相加多算一次，减去一次重叠长度。'],
 steps:[[`${a/10} ＋ ${b/10} ＝ ${(a+b)/10}（米）`,'先让两根的端点相接，暂时没有重合。'],[`重叠 ${c/10} 米`,'右边竹竿往左移，右端也跟着缩短。'],[`${(a+b)/10} − ${c/10} ＝ ${d}（米）`,'只减一次，留下的一次仍是整根的一部分。']],
 scene(v,k){const l=x-v*u,r=544-v*u;return top(`左竿 ${a/10} 米　右竿 ${b/10} 米`)+rect(54,78,x-54,31,B)+rect(l,128,b*u,31,G)+fade(rect(l,73,x-l,93,Y),.64)+line(54,191,r,191)+line(54,181,54,201)+line(r,181,r,201)+foot(k===1?`总长 ${d} 米`:`重叠 ${Math.round(v)/10} 米`)}
 }
})
lesson('choose',3,life,'有零的数字卡组两位数','排列 不重不漏 十位 0不能开头',
 [[1,5],[2,4,6],[1,3,5,7]],(...digits)=>{
 digits.pop()
 const n=digits.length,all=[0,...digits],lab=slide('向右拖黄点，挨个固定十位，列出所有可能的两位数。',64,188,536,188,n,n,'换下一个十位')
 lab.label=v=>`已试 ${v} 个十位`
 return {q:`用 ${all.join('、')} 这些卡片，可以摆出几个没有重复数字的两位数？`,a:n*n,unit:'个',lab,result:`共 ${n*n} 个两位数`,read:'数一数十位能放几张卡，每张卡后面又有多少选法。',test:['0 能放在哪个位？','个位','十位','十位为零就不再是两位数。先固定非零十位，个位仍能选零。'],
 steps:[['十位不能是 0',`有 ${n} 张非零的卡能放在十位。`],[`个位还剩 ${n} 种`,'十位用过的数字不能再用，零可以放到个位。'],[`${n} × ${n} ＝ ${n*n}（个）`,'逐列检查，各列的十位不同，同一列中个位不重复。']],
 scene(v,k){return top('数字卡　'+all.join('　'))+rep(n,i=>{const x=300+(i-(n-1)/2)*112;return rect(x-46,46,92,116,P)+fade(all.filter(a=>a!==digits[i]).map((a,j)=>txt(x,72+j*28,10*digits[i]+a,a===0?R:B)).join(''),v-i)})+line(64,188,536,188)+foot(k===1?`一共 ${n*n} 个`:'红色数的个位是 0')}
 }
})
lesson('lawn',3,rel,'两块草坪怎么铺才够预算','我们的校园 预算 草皮 单价 面积 方案',
 [[8,5,5,8,550],[9,6,4,6,660],[10,6,6,8,750]],(w,h,p,q,m)=>{
 const a=w*h,fee=i=>a*(p*(2-i)+q*i),n=fee(2)<=m?2:fee(1)<=m?1:0
 const lab=slide('向右拖黄点，给两块地逐块换上贵草皮，比较三种总价。',72,187,528,187,2,2,'换一块')
 lab.label=v=>`贵草皮铺 ${v} 块，花 ${fee(v)} 元`
 return {q:`两块草坪各长 ${w} 米、宽 ${h} 米，每块只铺一种草皮。每平方米有 ${p} 元和 ${q} 元两种。预算 ${m} 元，最多几块地能用贵的？`,a:n,unit:'块',lab,result:`预算内最多铺 ${n} 块贵的`,read:'逐个比较三种铺法的总价，最后一笔不超预算的是哪一种？',test:['两块地交换草皮种类，总价变吗？','不变','改变','两块地的面积相同，一贵一便宜时，交换位置不改变总价。'],
 steps:[[`每块 ${w} × ${h} ＝ ${a}（平方米）`,`每块便宜的 ${a*p} 元，贵的 ${a*q} 元。`],[`两块都便宜 ${fee(0)} 元`,`一块贵的要 ${fee(1)} 元，两块都贵要 ${fee(2)} 元。`],[`最多 ${n} 块用贵的`,`总价 ${fee(n)} 元，不超过 ${m} 元。`]],
 scene(v,k){return top(`预算 ${m} 元　每块 ${w} 米 × ${h} 米`)+rep(2,i=>{const x=86+228*i;return rect(x,47,199,79,G)+rect(x,47,199*lim(v-i),79,B)+txt(x+100,96,`${v>=i+.5?q:p} 元/平方米`,F,22)})+rep(3,i=>fade(txt(72+228*i,159,fee(i)+' 元',fee(i)>m?R:G,23),v-i+1))+line(72,187,528,187)+foot(k===1?`最多换 ${n} 块`:'从左往右，依次换 0、1、2 块')}
 }
})


// 四上 · 大数
lesson('group-ten',4,num,'满十为什么要进一','十进制计数法 数位 万 亿 进位',
 [['万','十万',9],['千万','亿',8],['亿','十亿',7],['百亿','千亿',9]],(a,b,c)=>{
 const lab=slide(`沿右档向上拖黄点，添到十颗，观察左档。`,464,191,464,71,10-c,10-c,'添珠')
 const read=n=>n.startsWith('十')?n:'一'+n
 lab.label=v=>`已有 ${v+c} 个${a}`
 return {q:`已经有 ${c} 个${a}，再添 ${10-c} 个${a}，合起来是多少？`,a:read(b),unit:'',choices:[read(b),read(a),'十个'+b],lab,result:'满十进一，合成'+read(b),read:'看进到哪一档，新档上的一颗代表什么？',test:['计数器向左进一档，计数单位有什么变化？','变成原来的十倍','多一个一','同一档的十颗珠，可以换成左边相邻一档的一颗。'],
 steps:[[`右档每颗表示一${a}`,`已经有 ${c} 颗。`],[`${c} ＋ ${10-c} ＝ 10`,'满十颗后在右档清空，向相邻左档进一。'],[`10 个${a} ＝ ${read(b)}`,'不同数位的一颗珠，表示的大小不同。']],
 scene(v,k){const p=lim((v-(10-c)+.48)/.48)
  return top('看相邻两档的珠子')+line(150,48,150,205)+line(371,48,371,205)+line(70,205,444,205,K,6)+
  rep(10,i=>fade(rect(mix(119+221,119,p),mix(189-15*i,189,p)-29*Math.sin(Math.PI*p),62,13,i<c&&p<.5?B:G),c+v-i))+
  txt(150,242,b+'位')+txt(371,242,a+'位')+line(464,71,464,191)+txt(529,139,'＋1',G)}
 }
})
lesson('large',4,num,'比较大数，先看哪里','大数的认识 亿以内 比大小 作物产量',
 [[3512068,3510268],[7286000,7294000],[10983000,10938000],[3046920,3046980]],(a,b)=>{
 const A=String(a),D=String(b),j=[...A].findIndex((n,i)=>n!==D[i]),w=456/A.length,x=300-(A.length-1)*w/2
 const lab=slide('从左往右拖黄点，找最先不同的那一列。',x,193,600-x,193,A.length-1,j,'下一列')
 const ans=a>b?'甲地':'乙地'
 lab.hint=v=>v<j?'这两位相同，还需要继续比。':'已经错过第一个不同的数位，往左回。'
 return {q:`甲地收粮 ${a} 吨，乙地收粮 ${b} 吨。哪里收得多？`,a:ans,choices:['甲地','乙地','一样多'],unit:'',lab,result:ans+'收粮多',read:'看最左边不同的一位，哪个数字大？',test:['同样多位的两个数从哪边开始比？','最高位','个位','高位相差一个单位，低位所有数字合在一起也补不上。'],
 steps:[[`两个数都是 ${A.length} 位`,'位数相同，最高位对齐。'],[`从左第 ${j+1} 位不同`,`甲地这一位是 ${A[j]}，乙地是 ${D[j]}。`],[ans+'收粮多','第一处不同的高位已经决定大小。']],
 scene(v,k){return top('每一列都是相同的数位')+txt(42,85,'甲')+txt(42,145,'乙')+rect(x+w*v-w*.43,50,.86*w,112,Y)+rep(A.length,i=>txt(x+i*w,86,A[i],B,31)+txt(x+i*w,146,D[i],G,31))+line(x,193,600-x,193)+foot(k===1?ans+'更多':'先比位数，再比数字')}
 }
})
lesson('natural',4,num,'有没有最大的自然数','自然数 整数 0 无数个',
 [[99],[9999],[99999999]],a=>{
 const lab=slide('把黄点从这个数拖向右边，多走一步。',300,151,470,151,1,1,'加一')
 return {q:`有人说 ${a} 已经是最大的自然数了。自然数有最大的吗？`,a:'没有',unit:'',choices:['没有','有，就是这个数'],lab,result:'没有最大的自然数',read:'想一想，右边的新数能不能再加一？',test:['最小的自然数是几？','0','1','一个也没有用 0 表示，它也是自然数。任意自然数再加 1，仍是自然数。'],
 steps:[[`从 ${a} 出发`,'数字全是九，也可以继续数。'],[`${a} ＋ 1 ＝ ${a+1}`,'新得到的数更大，位数还增加了一位。'],['没有最大的自然数','无论你说哪个自然数，我都能再加一得到一个更大的。']],
 scene(v,k){return top('数一数，能不能再加 1？')+line(44,151,556,151)+path('M540 139L556 151L540 163')+rep(3,i=>line(130+170*i,140,130+170*i,160)+txt(130+170*i,114,i===2&&v<1?'？':a-1+i,i===2?G:B,24))+dot(300+170*v,151,8,R)+foot(k===1?'还可以接着数':'向右一格，多一个一')}
 }
})
lesson('round-yi',4,num,'约多少亿，要看哪一位','省略亿位后的尾数 四舍五入 近似数',
 [[1248700000],[3750360000],[9691200000]],a=>{
 const q=Math.floor(a/1e8),r=a/1e8-q,n=Math.round(a/1e8),d=+String(a)[2]
 const lab=slide('向左拖黄点，停在亿位右边的第一位，检查该舍还是入。',543,141,57,141,9,7,'向左一位')
 lab.hint=v=>v<7?'从右数到万级的最高位。':'亿位要保留，看它右边。'
 return {q:`把 ${a} 省略亿位后面的尾数，约为多少亿？`,a:n,unit:'亿',lab,result:`千万位是 ${d}，约 ${n} 亿`,read:'看千万位的数是否到了 5。',test:['省略亿位后的尾数要看哪个数位？','千万位','百万位','千万位紧挨亿位的右边，达到 5 就向亿位进 1。'],
 steps:[[`整亿部分是 ${q} 亿`,'先从右往左数八位，分出整亿部分。'],[`千万位是 ${d}`,d<5?'小于 5，舍去尾数。':'达到 5，向亿位进一。'],[`${a} ≈ ${n} 亿`,'得到的是近似数，写约等号。']],
 scene(v,k){return top('亿级　　　　万级　　　　个级')+rect(522-54*v,50,42,61,Y)+rep(10,i=>txt(57+i*54,93,String(a)[i],i<2?B:K,31))+line(138,44,138,119,B)+line(354,44,354,119,G)+line(57,141,543,141)+line(75,192,525,192)+dot(300,192,5)+dot(75+r*450,192,8,R)+txt(75,231,q+' 亿')+txt(525,231,(q+1)+' 亿')+txt(300,231,k===1?n+' 亿':'中点',B)}
 }
})
lesson('memory',4,num,'计算器的记忆键','计算工具 计算器 MR M+ MC 储存 清除',
 [[38,0],[47,1],[65,2],[124,1]],(a,t)=>{
 const keys=['M+','MR','MC'],acts=['把显示的数存入空内存','把内存中的数调到屏幕','清空内存'],X=i=>138+i*162
 const lab=pick('点下方的记忆键，观察显示屏和内存分别发生了什么。',3,t+1,i=>[X(i),173])
 lab.hint=v=>v===0?acts[t]:['M+ 把显示值加进内存。','MR 调出已存的数。','MC 清除内存。'][v-1]
 return {q:`同学在用计算器。想${acts[t]}，需要按哪个键？`,a:keys[t],choices:[...keys],unit:'',lab,result:`按 ${keys[t]}，${acts[t]}`,read:'对照红色内存栏和绿色显示栏。',test:['调出内存中的数会自动清除它吗？','不会','会','MR 只调出，清除要用 MC。M+ 把当前显示的数加进内存。'],
 steps:[[acts[t],'先看看屏幕上和内存里各是多少。'],[`按 ${keys[t]}`,'观察是哪一栏发生变化。'],[acts[t]+'完成','下次要单独存一个新数，先用 MC 清空。']],
 scene(v,k){const j=Math.round(v),m=t?a:0,x=t===1?7:a,n=j===3?0:j===1?m+x:m
 return top(acts[t])+rect(70,52,219,65,M)+rect(311,52,219,65,O)+txt(180,94,'显示　'+(j===2?m:x),G)+txt(420,94,'内存　'+n,R)+keys.map((key,i)=>hit('c'+(i+1),rect(X(i)-66,142,132,58,i===j-1?Y:P)+txt(X(i),181,key,K,29),X(i)-75,131,150,79)).join('')+foot(k===1?`正确使用 ${keys[t]}`:'屏幕和内存分开记录')}
 }
})


lesson('angle-left',4,geo,'还差多少度才拼成大角','角的度量 平角 直角 周角 角的计算',
 [[90,35],[180,115],[360,240],[180,65]],(total,a)=>{
 const C=(d,h)=>[288+h*Math.cos(d*Math.PI/180),138-h*Math.sin(d*Math.PI/180)],arc=(a,b,r,c)=>b-a<.01?'':path(`M${C(a,r)}A${r} ${r} 0 ${b-a>180?1:0} 0 ${C(b,r)}`,c,10)
 const lab=slide('把右边黄点向下拉，补上绿色弧，直到两部分拼成大角。',550,68,550,198,1,1,'补完大角')
 return {q:`把一个 ${total}° 的角分成两部分，其中一部分是 ${a}°。另一部分是多少度？`,a:total-a,unit:'度',lab,result:`还差 ${total-a}°`,read:'总角度去掉红色部分，剩下的就是绿色部分。',test:['共用顶点和一条边的这两部分如何合起来？','把度数相加','把度数相乘','两部分没有重叠，转过的角度可以相加。'],
 steps:[[`整个角 ${total}°`,'从右边的水平射线开始，逆时针量。'],[`红色部分 ${a}°`,'沿原方向继续转，绿色部分是还要补的度数。'],[`${total}° − ${a}° ＝ ${total-a}°`,'把两部分相加，恰好回到整个角。']],
 scene(v,k){const b=a+(total-a)*v;return txt(88,48,total+'°')+txt(88,100,a+'°',R)+txt(88,152,k===1?total-a+'°':'？°',G)+line(288,138,...C(0,105))+line(288,138,...C(total,105))+line(288,138,...C(a,105),R)+line(288,138,...C(b,105),G)+arc(0,a,68,R)+arc(a,b,68,G)+dot(288,138,5)+line(550,68,550,198)+txt(454,90,'起边')+line(441,99,390,133,B,2)}
 }
})
lesson('long-zero',4,num,'因数末尾的零怎么处理','乘法 末尾零 中间零 三位数乘两位数',
 [[160,30],[230,40],[320,20],[106,30]],(a,b)=>{
 const x=a%10===0?a/10:a,y=b/10,t=a%10===0?2:1,lab=slide('向右拖黄点，逐个放回因数末尾的零，观察积扩大几次。',80,186,520,186,t,t,'放回一个零')
 return {q:`${a} × ${b} 等于多少？先找末尾的零。`,a:a*b,unit:'',lab,result:`积是 ${a*b}`,read:'每放回一个末尾的零，积变成原来的十倍。',test:['中间的零也能直接去掉吗？','不能','能','末尾添零表示整个数乘十，中间的零必须留在原数位。'],
 steps:[[`${x} × ${y} ＝ ${x*y}`,'先算去掉末尾零之后的两个数的积。'],[`再乘 ${10**t}`,`两个因数末尾一共去掉了 ${t} 个零。`],[`${a} × ${b} ＝ ${a*b}`,'逐个还原十倍关系，别把原来的积末尾的零漏掉。']],
 scene(v,k){const j=Math.round(v),p=t===2&&j>0?10:1,r=j===t?10:1;return top(`原式　${a} × ${b}`)+txt(300,96,`${x*p} × ${y*r}`,B,33)+txt(300,145,k===1?`${a*b}`:`${x*y} × ${p*r}`,G,30)+line(80,186,520,186)+rep(t+1,i=>dot(80+i*440/t,186,5))+foot(`放回 ${j} 个末尾的 0`)}
 }
})
lesson('parallel-ruler',4,geo,'三角尺沿直线怎么滑','画垂线 过一点 直线外 直线上 垂足',
 [[5,118],[6,0],[4,83]],(n,h)=>{
 const X=96+n*51,lab=slide('沿蓝线向右滑动三角尺，让竖直的边正好通过红点。',96,192,504,192,8,n,'右移一格')
 lab.label=v=>'三角尺移动 '+v+' 格'
 lab.hint=v=>v<n?'竖边还在红点的左侧。':'往左移，竖边要穿过红点。'
 return {q:`过蓝线${h?'外':'上'}的红点作一条与蓝线垂直的直线。两线相交形成的每个角都是几度？`,a:90,unit:'度',lab,result:'两线垂直，夹角 90°',read:'三角尺的哪两条边正好贴住两条线？',test:['平移时哪条边要始终贴住原来的直线？','一条直角边','斜边','三角尺的两条直角边互相垂直。一条贴线，另一条过点。'],
 steps:[['一条直角边贴线','固定方向，保持底边沿蓝线移动。'],['另一条直角边经过红点','沿着这条边画线，延长后和蓝线垂直。'],['每个角都是 90°','两条直线相交成直角，交点叫垂足。']],
 scene(v,k){const x=96+51*v
 return top('让一条直角边始终贴住蓝线')+move(path('M0 0V-138L-63 0Z',G,3,M)+path('M-15 0V-15H0'),x,192)+line(29,192,571,192,B,5)+line(x,192,x,54,G,5)+dot(X,192-h,8,R)+fade(line(X,45,X,220,R,4),k)+foot(k===1?'直角是 90°':'三角尺没有转动')}
 }
})
lesson('rectangle',4,geo,'给底边补出两个直角','画长方形 画正方形 垂线 对边',
 [[8,4],[6,5],[4,4]],(w,h)=>{
 const X=300-w*15,Z=600-X,lab=slide('向上拉黄点，让两条竖边到达题目要求的高度。',Z,207,Z,57,5,h,'再长一格')
 lab.label=v=>'竖边 '+v+' 厘米'
 return {q:`底边长 ${w} 厘米，在两端画两条长 ${h} 厘米的垂线段，方向都向上，再把上端连起来。上边长几厘米？`,a:w,unit:'厘米',lab,result:`上边长 ${w} 厘米`,read:'把上边与底边的格数比一比。',test:['两条竖边要朝哪边画？','都在底边同一侧','方向相反','两条垂直线段等长、在同一侧，连上端后才会与底边平行。'],
 steps:[[`底边长 ${w} 厘米`,'一小格的边长是一厘米。'],[`两端各向上画 ${h} 厘米`,'竖边同样长，都和底边垂直。'],[`上边也是 ${w} 厘米`,w===h?'四边还相等，这个长方形也是正方形。':'数方格验证上下两条对边相等。']],
 scene(v,k){const y=207-v*30;return top(`竖边目标 ${h} 厘米　每格 1 厘米`)+rep(w+1,i=>line(X+30*i,57,X+30*i,207,P,2))+rep(6,i=>line(X,57+30*i,Z,57+30*i,P,2))+line(X,207,Z,207,B,5)+line(X,207,X,y,G,5)+line(Z,207,Z,y,G,5)+fade(line(X,y,Z,y,R,4),v/h)+fade(path(`M${X} 192h15v15M${Z} 192h-15v15`),v)+foot(`底边 ${w} 厘米`)}
 }
})
lesson('trap-kind',4,geo,'两条腰能告诉你什么','梯形 分类 直角梯形 等腰梯形 上底 下底',
 [[1,3],[2,5],[3,2]],(n,s)=>{
 const names=['等腰梯形','直角梯形','两者都不是'],D=[0,3,6,2],lab=slide(['','拖到两腰同样长的地方。','让上底左端在下底左端正上方。','让上底右端在下底右端正上方。'][n]+' 向右拉黄点。',68,72,408,72,10,D[n],'向右一格')
 lab.label=v=>'上底左端在第 '+v+' 格'
 return {q:`上底长 ${s} 厘米，下底长 ${s+6} 厘米，${n===1?'两腰一样长':(n===2?'左':'右')+'腰与底边垂直'}。这样的梯形属于哪一种？`,a:names[+(n!==1)],unit:'',choices:names,lab,result:names[+(n!==1)],read:'比较两条腰，看有没有直角。',test:['梯形有几组对边平行？','只有一组','一定有两组','平行的一组对边叫底，另外两边是腰。两腰相等的是等腰梯形，有直角的是直角梯形。'],
 steps:[['找唯一的一组平行对边','蓝色的上底和下底互相平行。'],['再观察两条绿色的腰',n===1?'左右两边的水平差相同，高也相同，所以两腰相等。':'有一条腰竖直，和水平的底边垂直。'],[names[+(n!==1)],'只看上底和下底长短，还不能区分这两类。']],
 scene(v,k){const L=68+34*v,U=L+34*s,X=68,Z=68+(s+6)*34
 return top(`上底 ${s} 厘米，下底 ${s+6} 厘米`)+rep(12,i=>line(68+34*i,72,68+34*i,193,P,2))+line(L,72,U,72,B,5)+line(X,193,Z,193,B,5)+line(L,72,X,193,G,5)+line(U,72,Z,193,G,5)+
 (near(v,0)?path(`M${X} 174h19v19`,R):near(v,6)?path(`M${Z} 174h-19v19`,R):near(v,3)?line((L+X)/2-12,140,(L+X)/2+12,124,R)+line((U+Z)/2-12,124,(U+Z)/2+12,140,R):'')+foot(k===1?names[+(n!==1)]:'蓝色是底，绿色是腰')}
 }
})


// 四上 · 试商、调商、商变化规律
lesson('trial-first',4,num,'前两位够不够除','两位数除法 试除 首商 位置 商的位数',
 [[478,60],[368,30],[612,18],[159,23]],(a,b)=>{
 const j=Math.floor(a/10)>=b?1:2,t=j===1?'十位':'个位',x=j===1?Math.floor(a/10):a
 const lab=pick('先试前两位。在十位或个位上点一下，选出商的起点。',2,j,i=>[312+i*114,128])
 lab.hint=v=>!v?'先把前两位和除数比较。':v===1?'前两位不够除，再看一位。':'前两位已经够了，别多看一位。'
 return {q:`${a} ÷ ${b} 的商有几位？`,a:3-j,unit:'位',lab,result:`首商在${t}，商有 ${3-j} 位`,read:'从首商一直数到个位。',test:['除数有两位，先从被除数左边看几位？','两位','一位','最高一位小于十，不能除以两位数得到一个整份。先看前两位，不够再看下一位。'],
 steps:[[`先看 ${Math.floor(a/10)} 个十`,j===1?'前两位够分。':'前两位还不够分。'],[`先用 ${x} 试除`,`首商 ${Math.floor(x/b)}，写在${t}。`],[`商有 ${3-j} 位`,`首商写在${t}，后面还要写 ${2-j} 位。`]],
 scene(v,k){const n=Math.round(v);return top('先看前两位，够了就停')+line(129,101,492,101)+path('M129 101Q129 162 97 184')+txt(82,154,b,K,38)+rep(3,i=>{const X=198+114*i,d=rect(X-51,109,102,65,i<2||n===2?Y:P)+txt(X,155,String(a)[i],K,37)+txt(X,83,i===n&&i!==0&&i===j?Math.floor(x/b):'百十个'[i]+'位',i===n&&i!==0?G:B)
 return i?hit('c'+i,d,X-54,43,108,134):d})+foot(k===1?`首商写在${t}，共 ${3-j} 位`:'黄色表示先看的部分')}
 }
})
lesson('trial',4,num,'试出的商多了还是少了','调商 试商 四舍五入 除数是两位数',
 [[430,62],[197,28],[240,26],[281,42]],(a,b)=>{
 const d=Math.round(b/10)*10,j=Math.floor(a/d),q=Math.floor(a/b),r=a-q*b,w=425/((j+1)*b)
 const adj=slide('左右拖黄点，调整试出的组数。不能超过红线，剩下的又要不够一组。',83,186,517,186,2,1,'加一组')
 const p={...adj,max:2,target:q-j+1,init:1,replay:[drag(300,186,300+(q-j)*217,186)]}
 p.label=v=>`试商 ${j+v-1}，积为 ${(j+v-1)*b}`
 p.hint=v=>(j+v-1)*b>a?'用原除数乘，超过总数了。':'看看剩下的还能不能装一组。'
 return {q:`${a} ÷ ${b}，把 ${b} 看成 ${d}，先试商 ${j}。准确的商是多少？只填整数商。`,a:q,unit:'',lab:p,result:`商 ${q}，余 ${r}`,read:'每一段都要用真正的除数来量。',test:['检验试商应该用哪个数乘？',String(b),String(d),'整十数只用来估。积超过被除数说明商大了，余数不小于除数说明商小了。'],
 steps:[[`先试 ${j}，${j} × ${b} ＝ ${j*b}`,j>q?'超过了被除数，减一组。':'剩下的还够一组，加一组。'],[`${q} × ${b} ＝ ${q*b}`,`余 ${r}，比除数 ${b} 小。`],[`${a} ÷ ${b} ＝ ${q}……${r}`,'用商乘除数，再加余数，还原总数。']],
 draw:x=>art(1+(q-j)*lim(x),lim(x-1)),scene:art}
 function art(v,k){const n=j+v-1,r=a-Math.round(n)*b;return top(`每组 ${b}　总数 ${a}`)+rect(61,67,a*w,63,P)+rep(j+1,i=>rect(61+i*w*b,67,(w*b-3)*lim(n-i),63,i>=q?R:B))+line(61+a*w,51,61+a*w,149,R,5)+line(83,186,517,186)+rep(3,i=>dot(83+i*217,186,6)+txt(83+i*217,239,j+i-1+' 组',i===Math.round(v)?B:K))+txt(551,105,r<0?'超'+(-r):'余'+r,r<0||r>=b?R:G,22)}
})
lesson('div-tail',4,num,'商只有几个十，个位怎么写','两位数除法 商末尾0 余数',
 [[940,31],[485,24],[847,42]],(a,b)=>{
 const n=Math.floor(a/b/10),r=a%b
 const lab=slide('把最后剩下的量向右拖，与完整一组的大小比较。',82,186,518,186,1,1,'看剩余')
 return {q:`${a} 件物品，每 ${b} 件装满一盒。最多装满多少盒？`,a:n*10,unit:'盒',lab,result:`装满 ${n*10} 盒，余 ${r} 件`,read:'已经有几个十盒？零散物品够再装一盒吗？',test:['十位有商，个位不够商一，怎么办？','个位写 0','省略个位','商的十位表示几个十，个位不能空着。零头是余数，不是商。'],
 steps:[[`${n} 个十盒装 ${n*b*10} 件`,'先按每十盒为一批来装。'],[`还剩 ${a} − ${n*b*10} ＝ ${r}（件）`,`比 ${b} 件少，不够一盒。`],[`${a} ÷ ${b} ＝ ${n*10}……${r}`,`商是 ${n} 个十和 0 个一。`]],
 scene(v,k){return top(`${a} 件，每盒 ${b} 件`)+rep(n,i=>rect(45+i*305/n,57,305/n-6,59,B)+txt(42+(i+.5)*305/n,95,'10 盒',F,23))+frame(370,57,174,59)+txt(457,94,b+' 件',G)+rect(mix(56,370,v),135,174*r/b,21,R)+line(82,186,518,186)+foot(k===1?`最多装满 ${n*10} 盒`:`红段表示剩下的 ${r} 件`)}
 }
})
lesson('quotient',4,num,'只改一个数，商怎样变','商的变化规律 除数 被除数 分组',
 [[12,3,2,1],[24,3,2,0],[18,3,3,0],[10,2,3,1]],(a,b,r,t)=>{
 const A=t?a*r:a,D=t?b:b*r,n=a/b,q=A/D
 const lab=slide(t?'拉黄点，让物品数量增加，每组大小不变。':'拉黄点，合并原来的小组，物品总数不变。',79,188,521,188,r-1,r-1,t?'再添一排':'扩大小组')
 lab.label=v=>t?`共有 ${a*(v+1)} 个`:`每组 ${b*(v+1)} 个`
 return {q:`已知 ${a} ÷ ${b} ＝ ${n}。只把${t?'被除数':'除数'}乘 ${r}，新的商是多少？`,a:q,unit:'',lab,result:`新商是 ${q}`,read:'数一数虚线框圈成了多少组。',test:[t?'每组大小不变，物品变多，组数怎样变？':'物品总数不变，每组越大，组数怎样变？',t?'增多':'减少',t?'减少':'增多','看清是总量变了，还是每组大小变了。两个数同乘或同除以相同的非零数，商不变。'],
 steps:[[`${a} ÷ ${b} ＝ ${n}`,`原来每组 ${b} 个。`],[`${t?'总量':'每组'}乘 ${r}`,t?'每组一样多，组数也扩大同样的倍数。':'总量不变，要把原来的几组合成一组。'],[`${A} ÷ ${D} ＝ ${q}`,`商从 ${n} 变成 ${q}。`]],
 scene(v,k){const h=Math.round(v)+1,w=494/a
 return top(`初始　${a} ÷ ${b} ＝ ${n}`)+rep(t?r:1,i=>fade(rep(a,z=>dot(53+(z+.5)*w,69+43*i,7,B))+rep(Math.ceil(n/(t?1:h)),j=>frame(53+j*D*w*(t?1:h/r),52+i*43,Math.min(494-j*D*w*(t?1:h/r),b*w*(t?1:h))-3,34)),1+v-i))+line(79,188,521,188)+foot(k===1?`分成 ${q} 组`:t?'每组大小相同':'同一排，重新分组')}
 }
})
lesson('restore',4,num,'同除以后，余数要不要换回来','商不变 余数 还原 简便计算',
 [[840,50],[670,30],[980,60],[760,70]],(a,b)=>{
 const q=Math.floor(a/b),r=a%b,t=r/10
 const lab=slide('向下拉黄点，把剩下的每一捆都拆成单根。',539,74,539,193,1,1,'拆捆')
 return {q:`${a} 根小棒，每 ${b} 根装一包。两个数都除以 10 计算后，原来还剩多少根？`,a:r,unit:'根',lab,result:`余 ${t} 捆，就是 ${r} 根`,read:'看一捆拆开后有几根，再数余下几捆。',test:['简算所得的余数用什么作单位？','捆','根','同除以十相当于改用十根一捆来数。包数没变，余下的整捆还要换回单根。'],
 steps:[[`${a/10} ÷ ${b/10} ＝ ${q}……${t}`,'两边都以捆为单位，一捆十根。'],[`${t} × 10 ＝ ${r}（根）`,'原题问根数，要把捆拆开。'],[`${b} × ${q} ＋ ${r} ＝ ${a}`,'验算能回到原来的总根数。']],
 scene(v,k){return top(`每包 ${b/10} 捆　余 ${t} 捆`)+rep(t,i=>{const X=270+(i-(t-1)/2)*94;return rep(10,j=>line(X+(j-4.5)*(3+5*v),61,X+(j-4.5)*(3+5*v),184,i%2?G:B,3))+fade(rect(X-22,100,44,37,Y),1-v)})+line(539,74,539,193)+foot(k===1?`还剩 ${r} 根`:'每一捆里有十根')}
 }
})


lesson('draw-bar',4,stat,'条形图半格表示多少','条形统计图 一格代表二 半格 涂条 画直条',
 [[5,2],[7,2],[9,2],[6,4]],(a,d)=>{
 const h=d/2,t=a/h
 const lab=slide(`把黄点向上拉，画出 ${a} 人的直条。每一格代表 ${d} 人。`,373,212,373,52,10,t,'加半格')
 lab.label=v=>`直条表示 ${v*h} 人`
 lab.hint=v=>v<t?'还不够高。看看每半格表示几人。':'条画高了，往下移半格再看。'
 return {q:`统计表中，喜欢游泳的有 ${a} 人。每格代表 ${d} 人，应画几格高？`,a:a/d,unit:'格',lab,result:`画 ${a/d} 格，表示 ${a} 人`,read:'先数完整的格，再看是不是多了半格。',test:['每格代表 '+d+' 人，半格呢？',h+' 人',d+' 人','把相邻两个刻度之间的量平均分成两份，就知道半格表示多少。'],
 steps:[[`一格表示 ${d} 人`,'高低从零刻度量起。'],[`半格表示 ${h} 人`,`${a} 人能画 ${Math.floor(a/d)} 个整格，还多 ${h} 人。`],[`直条高 ${a/d} 格`,'从直条顶端水平向左，核对人数。']],
 scene(v,k){return top(`调查表　游泳 ${a} 人`)+rep(6,i=>line(159,212-i*32,488,212-i*32,P,3)+txt(126,220-i*32,i*d,K,22))+line(159,52,159,212)+line(159,212,488,212)+rect(271,212-16*v,102,16*v,B,2)+line(159,212-16*v,373,212-16*v,R,3,'6 5')+txt(323,248,k===1?`${a/d} 格`:'游泳')}
 }
})
lesson('bar-unit',4,stat,'为条形图选择每格的数','条形统计图 刻度 一格表示几个 最大值',
 [[8,5,3],[15,9,6],[35,25,10],[80,30,15]],(a,b,c)=>{
 const units=[1,2,5,10],p=units.findIndex(n=>n*8>=a),X=i=>100+135*i
 const lab=pick('点每格代表的辆数。最高的直条要放得下，还要尽量用满八格。',4,p+1,i=>[X(i),214])
 lab.hint=v=>!v?'看数量最大的那一项。':units[v-1]*8<a?'有直条超出画纸，试更大的刻度。':'试试更小的刻度，图可以更清楚。'
 return {q:`路口经过 ${a} 辆轿车、${b} 辆货车、${c} 辆客车。图最多画八格，在可选刻度中每格至少代表几辆才放得下？`,a:units[p],unit:'辆',lab,result:`每格至少 ${units[p]} 辆`,read:'看最高的一项，乘八后能否容纳它？',test:['决定最小可用刻度，先看哪一项？','数量最多的','数量最少的','最大的数也要画得下。每格代表的数量太小，最高的条就会超出画纸。'],
 steps:[[`最多的是 ${a} 辆`,'用最多的一类检验画纸够不够。'],[`${units[p]} × 8 ＝ ${8*units[p]}（辆）`,'检查给定选项中最小可用的一档。'],[`每格 ${units[p]} 辆`,'每个类别都用同一个刻度，才能直接比较直条的高低。']],
 scene(v,k){const j=Math.round(v),u=j?units[j-1]:0
 return top(`轿车 ${a}　货车 ${b}　客车 ${c}　单位：辆`)+rep(9,i=>line(112,168-i*14,504,168-i*14,P,2))+
 [a,b,c].map((n,i)=>{const H=u?Math.min(n/u,8)*14:0;return rect(155+125*i,168-H,62,H,n>u*8?R:G,1)}).join('')+
 txt(68,66,u?8*u:'？',B)+txt(68,176,'0')+units.map((n,i)=>hit('c'+(i+1),rect(X(i)-57,184,114,61,i===j-1?Y:P)+txt(X(i),224,n+' 辆'),X(i)-64,173,128,84)).join('')}
 }
})
lesson('count-game',4,life,'轮流报数，怎样抢到终点','数学游戏 报数 优化 先手 策略 凑三',
 [[10],[11],[13],[14]],a=>{
 const c=a%3,u=498/a,lab=pick('点选第一步加几。接下来每轮和对手凑成 3，看看能不能停在终点。',2,c,i=>[181+i*238,200])
 lab.hint=v=>v?'这条路线最后一跳会错过终点。':'从终点倒着每次退三格。'
 return {q:`从 0 起，两人轮流加 1 或 2，正好到 ${a} 就赢。你先走，以后每轮与对手凑成 3。第一步应加几？`,a:c,unit:'',lab,result:`先加 ${c}，每轮凑 3`,read:'从终点往回跳三格，起点后第一个停靠点是几？',test:['如果对手加 2，你就加几？','1','2','对方走一格，你走两格。对方走两格，你走一格。这样两步合起来总是三格。'],
 steps:[[`目标 ${a}`,'你先走一步，再轮到对方。'],['每一轮两人合走三格','从终点往回，每隔三格做一个记号。'],[`第一步走 ${c} 格`,'从第一个记号出发，以后每次轮到你走完，就落在下一个记号。']],
 scene(v,k){const j=Math.round(v)
 return top(`终点 ${a}　每轮凑 3`)+line(51,117,549,117)+rep(a+1,i=>dot(51+i*u,117,7,i===a?R:K)+txt(51+i*u,151,i,K,20))+(j?rep(Math.floor((a-j)/3)+1,i=>{const x=51+(j+i*3)*u;return (i?path(`M${x-3*u} 117Q${x-1.5*u} 34 ${x} 117`,B,4):'')+dot(x,117,10,G)}):'')+rep(2,i=>{const x=181+i*238;return hit('c'+(i+1),rect(x-83,171,166,61,j===i+1?Y:P)+txt(x,211,'先加 '+(i+1)),x-89,165,178,80)})}
 }
})

})();
