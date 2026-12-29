// Applying the same representations to collected data and everyday decisions.
;(()=>{
const B='#343fcb',R='#d74425',M='#222451',Y='#ffdd62',G='#087a67',L='#d9ddff',D='统计与概率',T='生活与推理'
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join(''),clip=t=>Math.max(0,Math.min(1,t))
const text=(x,y,v,color=M,size=24)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" font-weight="650" fill="'+color+'">'+v+'</text>'
const rect=(x,y,w,h,f,s='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" fill="'+f+'" stroke="'+s+'" stroke-width="2"/>'
const line=(x,y,a,b,s=M,w=3)=>'<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round"/>'
const dot=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>'
const appear=(t,s)=>'<g opacity="'+clip(t)+'">'+s+'</g>'
function reg(id,g,d,t,tags,data,fn){add('e-'+id,g,d,t,tags,n=>{const args=data[n%data.length];return daily(id,fn(...args),args)})}
reg('icons',2,D,'一幅图代表几个','象形统计图 统计图 图例 读图 数据收集',[[2,4],[3,5],[5,3],[4,6]],(v,n)=>{
 const draw=u=>text(300,40,'每朵花代表 '+v+' 票')+many(n,i=>{
  const x=300+(i-(n-1)/2)*87
  return many(5,j=>dot(x+18*Math.sin(j*Math.PI*.4),103+18*Math.cos(j*Math.PI*.4),13,clip(u-i)>.5?R:B))+dot(x,103,12,Y)+appear(u-i,many(v,j=>dot(x+(j-(v-1)/2)*15,171,6,G))+text(x,215,v,G))})
 return {q:'图中是小组投票结果。按图例算，这一组一共得了几票？',a:n*v,unit:'票',action:'逐朵展开，别把花的朵数当票数。',draw:x=>draw(n*clip(x))+appear(x-1,line(44,235,556,235,G)),
 steps:[['1 朵代表 '+v+' 票','先认清图例。'],[n+' 朵花，'+n+' 个 '+v,'数一数，一朵花下面对应几个点？'],[n+' × '+v+' ＝ '+n*v+'（票）','每朵代表的票数都一样。']],
 play:{max:n,init:0,target:n,draw,label:'展开',unit:'朵',hint:u=>'已经展开 '+u*v+' 票。'}}
})
reg('groups',4,D,'分段整理数据','分组统计 分类 区间 数据收集整理 不重不漏',[[50,51,49,40,59,61,60,55],[41,50,52,47,68,60,64,53],[55,58,57,42,59,60,63,50]],(...a)=>{
 let count=a.filter(v=>v>=50&&v<=59).length
 return {q:'图中是八位同学一分钟跳绳的次数。跳了 50 到 59 次（含两端）的有几人？',unit:'人',a:count,action:'先画出范围，再把每个人放进自己的组。',draw:x=>many(3,j=>rect(12+j*195,102,187,140,j===1?'#fff4b7':'#eff0f9')+text(106+195*j,132,(40+j*10)+'～'+(49+j*10),j===1?R:B,22))+many(a.length,i=>{
   const k=Math.floor(a[i]/10)-4,t=clip(x*1.45-i*.1),r=a.slice(0,i).filter(v=>Math.floor(v/10)===4+k).length
   const p=48+i*72,xx=p+t*(48+k*195+r%3*57-p),y=51+t*(115+Math.floor(r/3)*49)
   return dot(xx,y,22,k===1&&x>1?R:B)+text(xx,y+8,a[i],'white',22)
 }),steps:[['50 ≤ 次数 ≤ 59','50 和 59 都要计入，60 不在这一组。'],['分组后每人只数一次','先看十位，再找中间的格子。'],['这一组有 '+count+' 人','数橙色圆片，再检查三组人数合计为 8。']]}
})
reg('twolines',5,D,'复式折线统计图','图例 变化 趋势 比较 温度',[[3,6],[5,7],[2,8],[7,8]],(a,b)=>{
 const pts=[[3,5,b,7],[6,4,a,5]]
 return {q:'图中是甲、乙两地连续四天的午间气温。第三天甲地比乙地高多少摄氏度？',a:b-a,unit:'℃',action:'把两条线在同一天的点对齐。',
 draw:x=>text(73,27,'℃')+text(215,27,'蓝线：甲地',B,21)+text(424,27,'橙线：乙地',R,21)+many(9,i=>line(66,206-i*19,558,206-i*19,L,1.5)+text(43,212-i*19,i,M,17))+many(4,i=>text(114+i*125,242,'第'+(i+1)+'天',M,22))+
 many(2,j=>many(4,i=>{const xx=114+i*125,yy=206-pts[j][i]*19;return (i?line(xx-125,206-pts[j][i-1]*19,xx,yy,j?R:B,4):'')+dot(xx,yy,7,j?R:B)}))+
 appear(x,line(364,48,364,211,M,2))+appear(x-1,line(364,206-b*19,364,206-a*19,G,7)+text(389,214-b*19,b,B)+text(389,214-a*19,a,R)),
 steps:[['同一天，两个点','先看图例，蓝色表示甲地，橙色表示乙地。'],['甲地 '+b+' ℃，乙地 '+a+' ℃','沿着第三天的竖线读数。'],[b+' − '+a+' ＝ '+(b-a)+'（℃）','求同一天的温差，不能去减前一天的温度。']]}
})
reg('choose-chart',6,D,'选择合适的统计图','条形 折线 扇形 数据表示',[[0,'想比较各班捐书量的多少'],[1,'想看一天里气温随时间的变化趋势'],[2,'想看各项支出占总支出的比例']],(i,goal)=>{
 const opts=['条形统计图','折线统计图','扇形统计图']
 return {q:goal+'，最适合用哪种统计图？',a:opts[i],unit:'',choices:opts,action:'三种图各看什么？',draw:x=>
 many(3,j=>rect(8+j*196,17,188,222,j===i&&x>1.5?'#fff1b3':'#eff1ff')+text(102+j*196,216,opts[j],M,21)+appear(x,text(102+j*196,54,['多少','趋势','占比'][j],B)))+
 many(4,j=>rect(40+j*34,176-[59,91,43,75][j],23,[59,91,43,75][j],B))+
 many(4,j=>{const h=[160,97,130,83];return (j?line(232+(j-1)*43,h[j-1],232+j*43,h[j],G,4):'')+dot(232+j*43,h[j],7,G)})+
 dot(493,127,54,B)+'<path d="M493 127V73A54 54 0 0 1 547 127Z" fill="#ffdd62"/>',
 steps:[['先看想比较什么','比较数量多少常用条形图。'],['变化看折线，占比看扇形','折线强调连续变化，扇形强调部分与整体。'],[opts[i],goal+'，这种图最能突出要点。']]}
})
reg('moneychange',1,T,'角和分的换算','元角分 分币 人民币 购物',[[2,3],[4,6],[1,5],[3,2]],(a,b)=>({
 q:a+' 角 '+b+' 分一共是多少分？',unit:'分',a:10*a+b,action:'把每一角拆成十分。',draw:x=>many(a+1,i=>text(116,42+48*i,i<a?'1 角':b+' 分',i<a?B:R)+many(i<a?10:b,j=>appear(i<a?x*10-j:1,dot(207+j*35,34+i*48,13,i<a?Y:R)))+appear(x-1,text(545,42+48*i,(i<a?10:b)+' 分',M,22))),
 steps:[['1 角 ＝ 10 分','先把单位换成分。'],[a+' 角 ＝ '+10*a+' 分','每一排黄色圆片表示 1 角。'],[10*a+' ＋ '+b+' ＝ '+(10*a+b)+'（分）','再加原有的几分。']]
}))
reg('weekday',3,T,'日期推算星期几','周期 年月日 日历 余数 时间',[[1,16],[3,23],[5,9],[7,12]],(w,n)=>{
 const day=j=>'星期'+'一二三四五六日'[(j-1)%7],ans=(w+n-1)%7+1
 const draw=v=>many(7,j=>text(72+76*j,34,'一二三四五六日'[j],M,22))+many(n+1,i=>{const pos=w-1+i,z=72+pos%7*76,y=64+Math.floor(pos/7)*41
 return rect(z-31,y-21,62,39,i===v?Y:i<v?L:'#f1f0eb')+text(z,y+7,i===0?'今天':'+'+i,i===v?R:M,20)})
 return {q:'今天是'+day(w)+'，再过 '+n+' 天是星期几？',a:day(ans),unit:'',choices:[1,2,3,4,5,6,7].map(day),action:'整整过七天，星期几会变吗？',draw:x=>draw(Math.round((n-n%7)*clip(x)+n%7*clip(x-1))),
 steps:[['7 天一个星期','今天是起点，明天才是过了 1 天。'],[n+' ÷ 7 ＝ '+Math.floor(n/7)+' 余 '+n%7,'整周之后仍是'+day(w)+'。'],[day(ans),'再往后数 '+n%7+' 天。']],
 play:{max:n,init:0,target:n,label:'从今天往后数',unit:'天',draw,hint:v=>'落在'+day(w+v)+'。'}}
})
reg('tier',5,T,'分段计费','出租车 起步价 阶梯费用 生活应用',[[3,7,8,2],[2,9,6,3],[3,6,10,2.5],[4,8,9,1.5]],(base,n,fee,d)=>{
 const draw=v=>many(n,i=>rect(35+i*530/n,85,530/n-4,54,i<v?i<base?Y:L:'#f5f4ef',M)+text(33+(i+.5)*530/n,120,i+1,M,22))+text(300,46,'共走 '+v+' 千米')+
 text(300,190,'起步 '+fee+' 元，超过 '+base+' 千米后每千米 '+d+' 元',B,23)+text(300,238,'超出 '+Math.max(0,v-base)+' 千米',G)
 return {q:'一辆车前 '+base+' 千米共收 '+fee+' 元，超过部分每千米 '+d+' 元。坐 '+n+' 千米共付多少元？',unit:'元',a:fee+(n-base)*d,action:'先走完起步里程，再按格子数超出的部分。',draw:x=>draw(Math.round(base+(n-base)*clip(x)))+appear(x-1,line(31+base*530/n,76,31+base*530/n,148,R,5)),
 steps:[[n+' − '+base+' ＝ '+(n-base)+'（千米）','黄色部分已含在起步价里。'],[(n-base)+' × '+d+' ＝ '+(n-base)*d+'（元）','蓝色部分才需要另按里程算。'],[fee+' ＋ '+(n-base)*d+' ＝ '+(fee+(n-base)*d)+'（元）','别忘了加回起步价。']],
 play:{max:n,init:0,target:base,draw,label:'找到起步价的分界',unit:'千米',hint:v=>v>base?'已经开始另计费了。':'黄色是起步价覆盖的部分。'}}
})
reg('boxes',5,T,'包装怎样更省纸','表面积 最优方案 两个长方体 拼组',[[5,4,2],[6,5,3],[8,6,4],[9,4,3]],(a,b,h)=>{
 const area=2*(a*b+(a+b)*h),d=200/a,H=h*d*.6
 const pack=(y,p)=>'<g transform="translate(166 '+y+')">'+rect(0,0,200,H,p,B)+'<path d="M0 0L64 -34H264L200 0ZM200 0V'+H+'L264 '+(H-34)+'V-34Z" stroke="#343fcb" stroke-width="2" fill="#b2bffb"/></g>'
 return {q:'把两个相同的长方体盒子拼成一个长方体。每个盒子长 '+a+' 厘米、宽 '+b+' 厘米、高 '+h+' 厘米。最多能比单独包装节省多少平方厘米？不计接缝。',a:a*b*2,unit:'平方厘米',action:'把最大的两个面贴在一起。',draw:x=>pack(161,L)+appear(x,'<path d="M166 161l64 -34h200l-64 34Z" fill="#ffcf37"/>')+pack(53+(161-H-53)*clip(x-1),'#fedc85')+text(470,123,'长 '+a,B)+text(470,154,'宽 '+b,B)+text(470,185,'高 '+h,B)+appear(x-1,line(166,161,366,161,R,6)),
 steps:[['选面积最大的面','拼在一起时，两块相贴的面不用包装。'],[a+' × '+b+' ＝ '+a*b+'（平方厘米）','取最长的两条边，算出最大面的面积。'],[a*b+' × 2 ＝ '+a*b*2+'（平方厘米）','两个盒子各省一个这样的面。']]}
})
reg('balance',6,T,'用百分数比较方案','折扣 满减 购物 优惠 比较价格',[[120,8,20],[160,8,40],[150,9,20],[200,8,30]],(p,d,s)=>{
 const a=p*d/10,b=p-s
 return {q:'原价 '+p+' 元。甲店打'+d+'折，乙店满 100 元只减一次 '+s+' 元。买一件，选较便宜的能比另一家少付多少元？',unit:'元',a:Math.abs(a-b),action:'两家都从原价算，比较实付的两段。',
 draw:x=>many(2,i=>{const u=[a,b][i],y=57+i*99,z=clip(x*2-i);return text(65,y+31,i?'乙店':'甲店')+rect(116,y,440,46,L)+rect(116,y,440*(1-(p-u)/p*z),46,i?G:B)+text(232,y+32,z===1?u+' 元':p+' 元','white')})+appear(x-1,line(116+440*a/p,131,116+440*b/p,131,R,8)),
 steps:[['甲：'+p+' × '+d*10+'% ＝ '+a+'（元）','打'+d+'折，就是按原价的 '+d*10+'% 付钱。'],['乙：'+p+' − '+s+' ＝ '+b+'（元）','这件商品达到满减门槛。'],[Math.max(a,b)+' − '+Math.min(a,b)+' ＝ '+Math.abs(a-b)+'（元）',(a<b?'甲':'乙')+'店实付更少。']]}
})
})()
