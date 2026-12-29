// Grade 5 and 6 extensions. Independent examples for the teaching goals
// mapped under checks/pep/56.tsv. Nothing here embeds pages from the books.
;(()=>{
'use strict'
const B='#343fcb',G='#16866a',R='#e85332',Y='#ffdd62',I='#222451',P='#dfe6ff',A='#bcebdc',W='#fffdf6',D='#afb7d8',N='none',PI=Math.PI
const each=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''), clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),u=(t,i=0)=>clamp(t-i),mix=(a,b,t)=>a+(b-a)*t,ix=Math.round,num=x=>+x.toFixed(7)
const money=x=>x.toFixed(2)
const text=(x,y,s,c=I,z=23)=>'<text x="'+x+'" y="'+(y+.34*z)+'" font-size="'+z+'" font-weight="650" text-anchor="middle" fill="'+c+'">'+s+'</text>'
const line=(x,y,a,b,c=I,w=3,d='none')=>'<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-dasharray="'+d+'"/>'
const rect=(x,y,w,h,c=P,s=B,r=4,l=2.5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+l+'"/>'
const dot=(x,y,r,c=Y,s=I,w=2.5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>'
const poly=(pts,c=P,s=I,w=2.4)=>'<polygon points="'+pts.join(' ')+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linejoin="round"/>'
const wrap=(s,attr)=>'<g '+attr+'>'+s+'</g>'
const hit=(key,s)=>wrap(s,'data-hit="'+key+'"'),show=(s,t)=>t<=0?'':wrap(s,'opacity="'+u(t)+'"'),shift=(s,x,y=0)=>wrap(s,'transform="translate('+x+' '+y+')"')
const knob=(x,y)=>hit('knob',dot(x,y,16,W,R,2)+dot(x,y,10,R,W,2)+dot(x,y,29,'transparent',N))
const rule=(x,y,w,steps,top=8,c=B)=>line(x,y,x+w,y,c)+each(steps+1,i=>line(x+w*i/steps,y,x+w*i/steps,y-top,c,2))
const unitBar=(x,y,w,h,n,v,c=G)=>rect(x,y,w,h,W,I,1)+rect(x,y,w*u(v/n),h,c,N,0)+each(n-1,j=>line(x+w*(j+1)/n,y,x+w*(j+1)/n,y+h,I,1.8))
const fraction=(x,y,a,b,c=B,z=21)=>text(x,y-14,a,c,z)+line(x-15,y,x+15,y,c,2)+text(x,y+14,b,c,z)
const calc=(a,b)=>b?calc(b,a%b):Math.abs(a),frac=(a,b)=>{const k=calc(a,b);return b===k?a/k:(a/k)+'/'+(b/k)}
const drag=(x,y,a,b=y)=>[{drag:[[x,y],[a,b]]}],taps=(x,y,n=1)=>Array.from({length:n},()=>({tap:[x,y]}))
const arithmetic='数与运算',geo='图形与几何',relations='数量关系',stats='统计与概率',reason='生活与推理'
// Labels and hints are updated both during dragging and on release. The
// same SVG construction drives the worked solution and a fresh exercise.
function course(id,g,d,title,tags,examples,make){
 add('p56-'+id,g,d,title,tags,n=>{
   const ex=examples[n%examples.length],data=make(...ex)
   const {q,a,unit='',steps,scene,ask,yes,no,why,goal,tab,explain,labels,hints,replay,choices,kind,draw,exam,lab={}}=data
   const max=lab.max??steps.length-1,init=lab.init??0,target=lab.target??max
   const status=(f,v)=>typeof f==='function'?f(v):f[ix(clamp(v,0,f.length-1))]
   const path=replay[0].drag,span=path&&[path[1][0]-path[0][0],path[1][1]-path[0][1]]
   const get=o=>span?o.v0+(target-init)*((o.x-o.x0)*span[0]+(o.y-o.y0)*span[1])/(span[0]**2+span[1]**2):o.v0+(o.x-o.x0)/300*max
   const map=lab.move||get
   const p={min:0,max,init,step:1,goal,tab,replay,buttons:[],
     draw:v=>scene(v,false),label:v=>status(labels,v),hint:v=>status(hints,v),
     solved:v=>Math.abs(v-target)<.015,tap:o=>o.v0>=max?0:o.v0+1,...lab,
     move:o=>clamp(map(o),lab.min??0,max)}
   const m={q,a,steps,unit,lab:p,action:goal,kind:kind||(choices?'logic':'math'),explainTab:explain,insight:why,
    draw:draw||(x=>scene(x*max/(steps.length-1),true)),checkpoint:{ask,choices:(ask.length+n)%2?[no,yes]:[yes,no],answer:yes,why}}
   if(choices)m.choices=choices
   if(exam)m.exam={...p,reset:'重新摆',hint:v=>p.solved(v)?'看操作后的图，再答题。':p.hint(v),...exam}
   return m
 })
}

// Money and measurement keep the unit visible while the decimal moves.
course('bundles',5,arithmetic,'小数乘整数，先换成角','小数乘法 人民币 元角 计数单位 相同加数',[[2.4,3],[1.6,4],[3.7,3],[1.8,5]],(price,n)=>{
 const c=ix(price*10),a=c*n/10,w=480/n
 const scene=t=>text(300,29,'每本 '+price+' 元，共 '+n+' 本')+each(n,i=>{
   const x=60+(i+.5)*w,y=mix(109,94,u(t))
   return rect(x-w*.41,y-43,w*.82,86,i%2?A:Y,I,7)+line(x-w*.31,y-43,x-w*.31,y+43,I,2)+
    show(text(x+4,y,price+' 元',I,21),1-u(2*t))+show(text(x+4,y,c+' 角',I,21),u(2*t,1))+
    show(line(x-w*.39,y+61,x+w*.39,y+61,B,6),n*u(t,1)-i)
 })+show(text(300,209,t<2.5?ix(u(t,1)*n)*c+' 角':a+' 元',G,30),u(t,1))
 return {q:'笔记本每本 '+price+' 元。买 '+n+' 本要付多少元？',a,unit:'元',
  steps:[['每本 '+price+' 元','每本价钱一样，可以把相同的几个数写成乘法。'],[price+' × 10 ＝ '+c,'1 元能换 10 角，先把单价换成角。'],[c+' × '+n+' ＝ '+c*n,'本数没变，算出来的总价也以角为单位。'],[c*n+' ÷ 10 ＝ '+a,'每 10 角换回 1 元，剩下几角就是零点几元。']],
  goal:'点一下本子，把元换成角。再点两次，合起来、换回元。',tab:'换零钱',scene,labels:['看单价','换成角','合计','换回元'],hints:['先换每一本的单价。','把几本的价钱加在一起。','现在的单位是角，还要换成元。','本数不动，单价和总价一起换单位。'],replay:taps(300,112,3),
  ask:'换算单价以后，本数也要乘 10 吗？',yes:'不用',no:'也乘 10',why:'换的是价格的计量单位，本数没有变化。'}
})
course('split-decimal',5,arithmetic,'小数除以整数，余下的再分','小数除法 除数是整数 个位不够商1 添零 整数部分 商的小数点',[[5.6,4],[3,4],[2.7,6],[7,4],[9,4]],(a,n)=>{
 const ones=Math.floor(a/n),tenth=ix((a-ones*n)*10),rest=tenth/10,d=Math.floor(tenth/n),r=tenth%n,e=r*10/n,ans=num(a/n)
 const rows=t=>each(n,i=>{
  const w=510/n,x=45+(i+.5)*w
  return rect(x-w*.46,79,w*.92,91,P,B,6)+text(x,147,'第'+(i+1)+'袋',I,n>5?17:21)+
    show(text(x,108,t<1.7?ones:t<2.7?ones+'.'+d:ans,B,n>5?19:26),u(t))
 })
 const scene=t=>text(300,29,a+' 千克平均装成 '+n+' 袋')+rows(t)+
   show(text(300,219,t<1.6?'还剩 '+rest+' 千克':t<2.6?tenth+' 个十分之一，余 '+r+' 个':r?r*10+' 个百分之一也分完了':'刚好分完',G,23),u(t))
 return {q:a+' 千克糖平均装进 '+n+' 个袋子。每袋有多少千克？',a:ans,unit:'千克',
  steps:[['先分整千克','从整数部分开始。每一袋都要分得一样多。'],[a+' ÷ '+n+' ＝ '+ones+' 余 '+rest,ones?'把商的小数点和被除数的小数点对齐。':'不够每袋 1 千克，就在个位写 0，再点小数点。'],[tenth+' ÷ '+n+' ＝ '+d+' 余 '+r,'剩下 '+rest+' 千克，就是 '+tenth+' 个十分之一千克，再平均分。'],[a+' ÷ '+n+' ＝ '+ans,r?'还剩 '+r+' 个十分之一，再换成 '+r*10+' 个百分之一，每袋再得 '+e+' 个。':'余数已经是 0，验一验，每袋的数乘袋数等于总量。']],
  tab:'分一分',goal:'点袋子，先分整千克，再分十分之一，最后检查剩下的。',scene,
  labels:['还没分','先分整数','分到十分位','分完了'],hints:['每袋能分到整千克吗？','剩下的换成更小的单位再分。','如果还有剩余，就接着分。','看看每袋的质量是不是一样。'],replay:taps(285,106,3),
  ask:'添一个 0 继续除，原来的量变大了吗？',yes:'没有变',no:'变大 10 倍',why:'小数末尾添 0 表示改用更小的单位来数。原来的量完全一样。'}
})
course('nearest',5,arithmetic,'积与商的近似数','小数乘除法 保留两位小数 四舍五入 钱数 精确到分 约等号',[[3.15,1.3,0],[10,3,1],[2.63,1.4,0],[11,8,1]],(a,b,div)=>{
 const exact=div?a/b:a*b,base=Math.floor(exact*100+1e-7),d=Math.floor(exact*1000+1e-7)%10,price=((base+Number(d>=5))/100).toFixed(2),exp=a+(div?' ÷ ':' × ')+b
 const at=74+452*d/10,more=div&&b===3?'…':''
 const scene=t=>text(300,31,exp+' ＝ '+(Math.floor(exact*1000+1e-6)/1000).toFixed(3)+more,I,27)+
   rule(74,146,452,10,14)+line(300,91,300,165,G,3,'5 6')+text(300,77,'中点',G,21)+
   text(74,174,(base/100).toFixed(2),B)+text(526,174,((base+1)/100).toFixed(2),B)+
   knob(mix(74,at,u(t)),146)+show(text(300,223,'千分位是 '+d,R,23),u(t)-u(2*t,2))+
   show(line(at,122,mix(at,d<5?74:526,u(t,1)),122,R,6)+text(300,223,'约 '+price+' 元',G,25),u(2*t,3))
 return {q:(div?a+' 元买 '+b+' 支同价铅笔。平均每支约多少元？':'每千克 '+a+' 元的土豆买 '+b+' 千克，约付多少元？')+'保留两位小数。',a:price,unit:'元',
  steps:[[exp+' ＝ '+(Math.floor(exact*1000+1e-6)/1000).toFixed(3)+more,'要保留百分位，就多算一位，看到千分位。'],['千分位是 '+d,'从左端再走 '+d+' 小格，每格 0.001 元。'+(d===5?'正好到中点，按四舍五入取较大的数。':d<5?'还没到中点。':'已经超过中点。')],[exp+' ≈ '+price,d<5?'去掉百分位后面的数字。':'百分位加 1，写成保留两位的小数。']],
  goal:'按住红点往右拉，先看千分位，再看看该取哪一端。',scene,tab:'比远近',labels:['看两端','看千分位','保留两位'],hints:['每小格表示 0.001 元。','到中点或越过中点时，取右端。','四舍五入后用约等号。'],replay:drag(74,146,524),
  ask:'保留两位小数要看哪一位？',yes:'千分位',no:'十分位',why:'从小数点右边数，第三位决定第二位是否进 1。'}
})

course('unit-factor',5,arithmetic,'乘或除以后，数怎样变','积与因数关系 商与被除数关系 小数估算 与1比较 大小规律',[[6,.5,0],[4,.5,1],[4,1.5,0],[6,1.5,1]],(a,b,d)=>{
 const out=num(d?a/b:a*b),s=383/Math.max(out,a),exp=a+(d?' ÷ ':' × ')+b
 const choices=['变大','变小','不变'],ans=choices[Number(out<a)]
 const scene=t=>text(300,33,exp+' 和 '+a+' 比',I,28)+
  text(67,94,'原来',B)+unitBar(123,70,a*s,48,a,a,P)+line(123+a*s,64,123+a*s,200,B,3,'5 5')+
  text(67,161,d?'商':'积',G)+unitBar(123,141,s*mix(a,out,u(t)),40,1,1,A)+knob(123+s*mix(a,out,u(t)),161)+
  show(text(300,226,'相当于原来的 '+(d?frac(ix(10),ix(10*b)):b)+' 倍',G,22),u(t,1))
 return {q:a+' '+(d?'除以':'乘')+' '+b+'，和 '+a+' 相比，结果怎样变化？',a:ans,choices,
  steps:[['和 1 比一比',b<1?'这个数比 1 小。':'这个数比 1 大。'],[exp+' ＝ '+out,d?(b<1?'一份不足 1，分出的份数反而更多。':'每份比 1 大，同样的总量分成的份数更少。'):(b<1?'乘一个不到 1 的数，只取原来的一部分。':'除了原来的 1 份，还要多取一部分。')],[out+(out>a?' ＞ ':' ＜ ')+a,'绿色条和原来的蓝色条从同一点起，谁更长谁就更大。']],
  goal:'点绿色条末端，和蓝色条比较。再点一下，看变化的倍数。',tab:'比长短',scene,
  labels:['一样长','对齐左端','比较两条'],hints:['先猜会变长还是变短。','看看有没有超过蓝色虚线。','乘数和除数都要跟 1 比。'],replay:[{tap:[123+a*s,161]},{tap:[123+out*s,161]}],
  ask:'正数除以 0.5 后，结果会怎样？',yes:'变成原来的两倍',no:'变成原来的一半',why:'1 里面有两个 0.5。除以 0.5，就是看里面有几个一半。'}
})
course('fit',5,relations,'小数商取整，看要装还是能做','小数除法 进一法 去尾法 解决问题 按实际取近似值',[[7.5,2,1],[7.5,2,0],[9.6,3,1],[10.5,3,0]],(a,b,up)=>{
 const n=Math.floor(a/b),rem=num(a-n*b),k=n+up,w=452/(n+1),part=rem/b
 const scene=t=>text(300,25,up?'每瓶最多 '+b+' 升':'每根要 '+b+' 米')+each(n+1,j=>{
   const x=74+j*w,f=j===n?part:1,filled=f*(j===n?u(t,1):u(t*n-j))
   const body=up?rect(x+15,85,w-30,109,W,I,11)+rect(x+w/2-18,63,36,21,P,I,4)+
    rect(x+18,190-99*filled,w-36,99*filled,A,N,6):
    rect(x+5,103,w-10,45,W,I,2)+rect(x+7,105,(w-14)*filled,41,Y,N,1)
   return body+show(text(x+w/2,222,(j===n?rem:b)+(up?' 升':' 米'),j===n?R:G,22),5*filled)+
    (j===n?show(text(x+w/2,42,up?'另装一瓶':'不够一根',R,21),u(t,2)):'')
 })
 return {q:up?a+' 升果汁装瓶，每瓶最多装 '+b+' 升。全部装完至少用多少瓶？':a+' 米长的绳子，每 '+b+' 米剪成一根。最多得到多少根这样的绳子？',a:k,unit:up?'瓶':'根',
  steps:[[a+' ÷ '+b+' ＝ '+num(a/b),'先看整份有多少，还有没有剩余。'],[b+' × '+n+' ＝ '+(b*n),'排好完整的 '+n+' 份。'],[a+' − '+b*n+' ＝ '+rem,'看最后这一点。'+(up?'果汁必须全装走。':'这段长度不够做完整的一根。')],[up?n+' ＋ 1 ＝ '+k:'只能做 '+k+' 根',up?'哪怕只剩一点，也要再用一个瓶子。':'剩下的小数部分不能算作一根。']],
  scene,goal:up?'点瓶子装满整瓶，再点一下装余下的，最后数用过的瓶子。':'点绳子剪出整根，再看看剩余长度够不够一根。',tab:up?'装一装':'剪一剪',
  labels:['先估一估','完整的份','还有剩余','看实际需要'],hints:['点一下，先排满完整的份。','再点一下，把剩余的放在右边。','最后这一份能不能算？','用实际需要决定取整方法。'],replay:taps(120,132,3),
  ask:'有小数部分时，一定要四舍五入吗？',yes:'看题目要求',no:'一定要',why:'全部装完时不足一瓶也要瓶子。剪整根时长度不够的那段要舍去。'}
})
course('fair',5,stats,'怎样让游戏公平','可能性 公平游戏 掷骰子 等可能 设计规则',[[1],[2],[4]],a=>{
 const die=(x,i,c)=>rect(x-34,90,68,68,c,I,10)+[[0],[1,7],[1,0,7],[1,3,5,7],[1,3,5,7,0],[1,2,3,5,6,7]][i].map(v=>dot(x+(v===0?0:v<4?-17:17),124+(v===0?0:(v%4-2)*17),5,I,N)).join('')
 const scene=t=>text(300,26,'每个点数出现的机会相同')+each(6,i=>die(80+88*i,i,i<t-.5?Y:A))+
  line(36,174,564,174,D,3)+knob(36+88*t,174)+text(156,224,'甲有 '+ix(t)+' 种',B)+text(444,224,'乙有 '+(6-ix(t))+' 种',G)
 return {q:'掷一颗均匀的骰子。原来前 '+a+' 个点数算甲赢，其余算乙赢。要让两人机会相同，至少要把几种点数改判给另一方？',a:Math.abs(3-a),unit:'种',
  steps:[['共 6 种结果','每个面朝上的机会一样。'],['6 ÷ 2 ＝ 3','把六个等可能的结果平分给两人。'],[Math.max(a,3)+' − '+Math.min(a,3)+' ＝ '+Math.abs(3-a),'原先甲有 '+a+' 种，要改成 3 种。公平表示每一次获胜的机会一样，短时间内赢的次数可以不同。']],
  goal:'左右拖分界点，让黄色和绿色点数卡一样多。',kind:'chart',tab:'定规则',scene,draw:x=>scene(mix(a,3,u(x))),
  labels:v=>'甲 '+ix(v)+' 种，乙 '+(6-ix(v))+' 种',hints:v=>v<2.9?'黄色可再多一张。':v>3.1?'绿色机会偏少。':'两人各分到一半的机会。',lab:{init:a,max:6,target:3,move:o=>(o.x-36)/88,tap:o=>(o.x-36)/88},replay:drag(36+88*a,174,300),
  ask:'规则公平，掷六次就一定各赢三次吗？',yes:'不一定',no:'一定',why:'公平说的是机会相等。实际每次出现哪个点数，事先不能确定。'}
})

// Six, second semester. The vertical direction on the thermometer is
// deliberate; "down" on the screen corresponds to a smaller temperature.
const signed=x=>x>0?'+'+x:String(x).replace('-','−')
course('below',6,arithmetic,'零上和零下，哪个温度更低','负数 正数 0 温度计 负数大小 比较',[[3,7],[6,2],[5,8],[8,4]],(a,b)=>{
 const scale=y=>123-y*10,first='甲地',second='乙地',low=a>b?first:second
 function tube(x,n,k,name){
   const y=scale(n)
   return rect(x-14,29,28,195,W,I,14)+rect(x-8,y,16,225-y,k,N,4)+dot(x,225,17,k,I)+
    each(17,i=>line(x+15,43+10*i,x+(i%4?24:34),43+10*i,I,2)+(i%4?'':text(x+55,43+10*i,signed(8-i),I,19)))+
    text(x-76,68,name,k)+text(x-76,111,signed(ix(n))+' ℃',k,22)
 }
 const scene=t=>wrap(line(48,123,553,123,D,2,'6 5')+tube(178,-a,B,first)+tube(454,t,G,second)+knob(454,scale(t)),'transform="translate(0 -10) scale(1 .85)"')+line(52,225,548,225,D,5)+each(17,i=>line(52+i*31,219,52+i*31,231,I,2)+(i%4?'':text(52+i*31,246,signed(i-8),I,17)))+knob(300+31*t,225)
 return {q:'甲地零下 '+a+' ℃，乙地零下 '+b+' ℃。哪个地方更冷？',a:low,choices:[first,second,'一样冷'],
  steps:[['0 ℃ 是分界点','从 0 往上数是零上，往下数是零下。'],['乙地是 '+signed(-b)+' ℃','从 0 往下移 '+b+' 小格，不把负号漏掉。'],[signed(-a)+(a>b?' ＜ ':' ＞ ')+signed(-b),'液面更低的地方温度更低。两个温度都在 0 ℃ 以下。']],
  scene,draw:x=>scene(mix(0,-b,u(x))),tab:'降温',goal:'向左拖下方红点，把乙地调到零下 '+b+' ℃，比较两边的液面。',kind:'measure',
  labels:t=>'乙地 '+signed(ix(t))+' ℃',hints:t=>ix(t)===-b?'看谁在零下更远。':ix(t)>-b?'再降一点，越往下越冷。':'往上回一点。',replay:drag(424,225,300-31*b),lab:{min:-8,max:8,target:-b,init:4,move:o=>o.v0+(o.y0>=199?(o.x-o.x0)/31:(o.y0-o.y)/8.5),tap:o=>o.y0>=199?(o.x-300)/31:(94.55-o.y)/8.5},exam:{reset:'调回去'},
  ask:'0 是正数还是负数？',yes:'都不是',no:'正数',why:'零把正数和负数分开。零下离零越远，温度越低。'}
})
course('reference',6,arithmetic,'把标准记作零','负数 基准 相对位置 海拔 误差 正负数',[[200,-4],[250,3],[100,-2],[500,5]],(base,d)=>{
 const X=300+39*d
 const scene=k=>text(300,31,'标准质量 '+base+' 克')+
  rule(66,140,468,12,14)+each(7,i=>text(66+78*i,169,base+2*i-6,I,20))+
  line(300,78,300,188,B,3,'5 5')+text(300,61,'记作 0',B)+knob(300+39*k,140)+
  text(300,220,'实测 '+(base+ix(k))+' 克',G)
 return {q:'一袋面粉的标准质量是 '+base+' 克。多出 1 克记作 +1 克。实际有 '+(base+d)+' 克，应该记作多少克？',a:d,unit:'克',kind:'measure',
  steps:[['标准记作 0','0 表示正好达标，袋子里仍然有面粉。'],['实测 '+(base+d)+' 克','看红点在标准线哪边，左边偏轻，右边偏重。'],[(base+d)+' − '+base+' ＝ '+signed(d),'用符号表示方向，用数字表示相差多少。']],
  scene,draw:t=>scene(d*u(t)),goal:'把红点对准 '+(base+d)+' 克，数一数它和蓝线相差几格。',tab:'对标准',labels:k=>'称到 '+(base+ix(k))+' 克',hints:k=>ix(k)===d?'低于标准记负数，高于标准记正数。':'每一小格是 1 克。',lab:{init:0,min:-6,max:6,target:d,move:o=>(o.x-300)/39,tap:o=>(o.x-300)/39},replay:drag(300,140,X),exam:{},
  ask:'偏差记为 0 就是空袋子吗？',yes:'正好达标',no:'一克也没有',why:'实际质量减去标准质量为 0，两者相等。'}
})
course('sale',6,relations,'每满就减，还是整单打折','百分数 折扣 比较优惠 购物 每满 折上折',[[230,30,8],[280,40,7],[340,25,8],[420,30,7]],(price,off,pct)=>{
 const n=Math.floor(price/100),d=price*pct/10,last=price-off*n,gap=Math.abs(last-d),w=456/price
 const scene=t=>text(300,24,'标价 '+price+' 元')+
  text(43,80,'甲',B)+rect(76,57,456,46,W,I)+rect(76,57,w*mix(price,d,u(t)),46,P,B)+text(240,80,pct+' 折',I)+
  text(43,151,'乙',G)+rect(76,128,456,46,W,I)+each(n,i=>rect(76+100*i*w,128,(100-off*u(t,1))*w,46,A,G)+text(76+(50-off*u(t,1)/2+100*i)*w,151,100-ix(off*u(t,1)),I,20))+
  text(76+(price+n*100)*w/2,151,price%100,I,19)+show(text(300,222,'甲付 '+d+' 元　乙付 '+last+' 元',G),u(t,2))
 return {q:'球鞋标价 '+price+' 元。甲店打'+pct+'折，乙店每满 100 元减 '+off+' 元。两家实付相差多少元？',a:gap,unit:'元',
  steps:[[price+' 元','两家标价相同，优惠规则不同。'],[price+' × '+pct*10+'% ＝ '+d,'甲店整单按同一个折扣收费。'],[price+' − '+n+' × '+off+' ＝ '+last,'乙店可减 '+n+' 次。剩下的 '+price%100+' 元不足一档，照原价付。'],[Math.max(d,last)+' − '+Math.min(d,last)+' ＝ '+gap,(d<last?'甲':'乙')+'店更便宜，比较的是实付价。']],
  tab:'算优惠',scene,goal:'点价签看甲店折扣，再点分好的整百段，最后比较实付价。',labels:['看标价','甲店打折','乙店满减','比实付价'],hints:['看蓝条。','绿色每一段是 100 元。','右端零头没有减。','两笔实付相差多少？'],replay:[{tap:[166,79]},...taps(145,151,2)],
  ask:'每满 100 减一次，买 205 元能减几次？',yes:'2 次',no:'只减 1 次',why:'205 里有两个完整的 100，剩余 5 元不参加满减。'}
})
// The ten columns above the water line make it possible to see which
// product stays fixed, and the curve is sampled from y = k / x.
course('water',6,relations,'换个容器，水会有多深','反比例 图像 底面积 高 乘积一定',[[120,20],[180,30],[240,40]],(V,b)=>{
 const Y=x=>170-1200/x,X=x=>272+5.9*x
 const scene=t=>{
  const a=10+t,x=X(a),y=Y(a),w=62*Math.sqrt(a/10),h=1210/a,f=V/a
  const deep=Math.abs(num(f)-num(+f.toFixed(1)))<1e-6?'＝ '+num(f):'≈ '+f.toFixed(1)
  return text(124,19,'水深 '+deep+' cm',G,21)+rect(124-w/2,40,w,132,W,I,1)+rect(126-w/2,170-h,w-4,h,A,N,0)+
   line(124-w/2,170-h,124+w/2,170-h,G,4)+
   line(272,30,272,170,I)+line(272,170,573,170,I)+text(307,15,'深度 / cm',I,19)+text(482,189,'底面积 / cm²',I,19)+
   each(40,i=>line(X(10+i),Y(10+i),X(11+i),Y(11+i),B,3))+
   line(x,y,x,170,R,2,'4 4')+line(272,y,x,y,G,2,'4 4')+dot(x,y,8,R,I)+
   line(52,217,548,217,D,8)+line(52,217,52+12.4*t,217,R,7)+
   each(9,i=>dot(52+62*i,217,4,W,B,2)+(i%2?'':text(52+62*i,244,10+i*5,I,19)))+knob(52+12.4*t,217)
 }
 return {q:'把 '+V+' 立方厘米水倒进直筒杯。杯内底面积从 10 平方厘米变为 '+b+' 平方厘米，水有多深？',a:V/b,unit:'厘米',
  steps:[['体积保持不变','把同一份水换到宽一点的杯子里，水不会增加或减少。'],['底面积 × 水深 ＝ '+V,'杯底变大，水深变小。每组量相乘都是水的体积。'],[V+' ÷ '+b+' ＝ '+V/b,'在曲线上读出这一组数据，再用乘法检查。']],
  goal:'拖下方红点，把底面积调到 '+b+' 平方厘米，看水面和曲线。',tab:'换杯子',scene,draw:x=>scene((b-10)*u(x/2)),labels:t=>'底面积 '+ix(10+t)+' 平方厘米',hints:t=>ix(t+10)===b?'乘积不变，两种量成反比例。':'杯底越宽，水越浅。',lab:{max:40,step:5,target:b-10,move:o=>o.v0+(o.x-o.x0)/12.4,tap:o=>o.y>=195?clamp((o.x-52)/12.4,0,40):o.v0+5},replay:drag(52,217,52+12.4*(b-10)),
  ask:'两个量一个增加、另一个减少，就一定成反比例吗？',yes:'还要看积是否固定',no:'一定',why:'读过和没读的页数也一增一减，却是和固定。反比例要看乘积。'}
})

course('proportion',6,relations,'两个比能组成比例吗','比例 意义 内项 外项 交叉相乘 基本性质',[[3,2,6,4],[4,3,8,5],[5,3,10,6],[4,2,7,4]],(a,b,c,d)=>{
 const same=a*d===b*c,ans=same?'能':'不能',k=28
 const scene=t=>{
   const q=u(t),x=mix(515-a*k,45,q),s=k*mix(1,d/b,q)
   return rect(45,210-d*k,c*k,d*k,A,G,0)+
    rect(x,210-b*s,a*s,b*s,'#ffdd624a',R,0,4)+text(45+c*k/2,235,c+' ∶ '+d,G)+
    text(x+a*s/2,210-b*s-15,a+' ∶ '+b,R)+
    show(text(472,83,'外项积 '+a*d,R,24)+text(472,137,'内项积 '+b*c,G,24),u(t,1))
 }
 return {q:'两张卡片的长与宽分别为 '+a+'∶'+b+' 和 '+c+'∶'+d+'。这两个比能组成比例吗？',a:ans,choices:['能','不能'],
  steps:[['顺序都为长比宽','两张卡片的前项都表示长，后项都表示宽。'],['按相同宽度比较','把小卡片按比例放大到同样宽，再看长边能否完全重合。'],[a+' × '+d+(same?' ＝ ':' ≠ ')+b+' × '+c,'外项相乘得 '+a*d+'，内项相乘得 '+b*c+'。两积'+(same?'相等，两个比相等。':'不相等，两个比也不相等。')]],
  scene,tab:'叠卡片',goal:'把黄色小卡往左拖到绿卡上，比较同宽时的长度，再看两组乘积。',labels:['两张卡','按宽对齐','验算两积'],hints:['观察各自的长和宽。','两条右边合起来了吗？','对应比值相等才能组成比例。'],replay:drag(453,170,110),exam:{},
  ask:'只知道两张卡片的长不同，就能断定不能组成比例吗？',yes:'还得比长宽比',no:'可以断定',why:'同样形状的长方形按比例放大，长变了，长宽比却没变。'}
})
course('graph',6,relations,'沿正比例图像读数','正比例 折线 坐标 总价 单价 过原点 读图',[[3,5],[4,7],[2,6]],(p,n)=>{
 const scene=t=>{
  const x=77+44*t,y=208-21*t
  return text(105,18,'总价 / 元',I,20)+text(507,231,'长度 / 米',I,20)+
   each(9,i=>line(77+44*i,40,77+44*i,208,D,1)+line(77,208-21*i,429,208-21*i,D,1)+
    text(77+44*i,231,i,I,20)+(i%2===0?text(53,208-21*i,p*i,I,19):''))+
   line(77,208,429,40,B,4)+line(x,208,x,y,R,3,'5 5')+line(77,y,x,y,G,3,'5 5')+dot(x,y,7,R)+knob(x,208)+
   text(512,73,'每米',I)+text(512,103,p+' 元',B,25)+text(512,160,num(ix(t)*p)+' 元',G)
 }
 return {q:'彩绳按米卖，图上蓝线表示总价和长度的关系。买 '+n+' 米要多少钱？',a:n*p,unit:'元',kind:'chart',
  steps:[['横轴是米，纵轴是元','图像经过原点，不买时总价为零。'],['每米 '+p+' 元','取蓝线上一点，总价除以对应的非零长度，单价不变。'],[p+' × '+n+' ＝ '+p*n,'从横轴上对应的米数往上找蓝线，再向左读总价。']],
  scene,draw:t=>scene(t<=1?t:mix(1,n,u(t,1))),tab:'读直线',goal:'沿横轴拖红点，停在 '+n+' 米。顺虚线往上、往左读。',labels:t=>'买 '+ix(t)+' 米',hints:t=>ix(t)===n?'顺着绿色虚线看左侧读数。':'先找横轴上的长度。',lab:{max:8,target:n,move:o=>(o.x-77)/44,tap:o=>(o.x-77)/44},replay:drag(77,208,77+n*44),exam:{},
  ask:'一条直线没有经过原点，能表示正比例吗？',yes:'不能',no:'能',why:'正比例的总价是固定单价乘长度。长度为 0 时总价必须是 0。'}
})
course('scale-line',6,relations,'线段比例尺怎么读','数值比例尺 地图 线段比例尺 厘米 千米',[[2,3],[5,4],[3,2]],(k,n)=>{
 const scene=t=>text(300,31,'图上的尺，每一大格是 1 厘米')+
  each(5,i=>rect(75+i*90,112,90,30,i%2?W:B,I,0))+
  each(6,i=>text(75+90*i,167,k*i,I,22))+
  line(75,93,75+t*90,93,R,4)+knob(75+t*90,93)+text(300,222,'地面距离　'+ix(t)*k+' 千米',G)
 return {q:'这幅图上每 1 厘米代表 '+k+' 千米。这段路在图上有 '+n+' 厘米，实际长多少千米？',a:n*k,unit:'千米',
  steps:[['看相邻刻度','先读第一格对应的实际距离。'],[k+' × 100000 ＝ '+k*1e5,'1 千米是 100000 厘米，所以数值比例尺为 1∶'+k*1e5+'。'],[n+' × '+k+' ＝ '+n*k,'每厘米对应的地面长度相同，数几格就取几份。']],
  scene,draw:t=>scene(t<=1?t:mix(1,n,u(t,1))),goal:'拖动尺条上方的红点，从零量出 '+n+' 个大格。',tab:'量地图',labels:t=>'图上 '+ix(t)+' 厘米',hints:t=>ix(t)===n?'下方单位是千米。':'一个大格是一份。',lab:{max:5,target:n,move:o=>(o.x-75)/90,tap:o=>(o.x-75)/90},replay:drag(75,93,75+n*90),exam:{},
  ask:'写成数值比例尺前，两个长度要不要统一单位？',yes:'要',no:'不用',why:'相同单位才能约去，不能直接把厘米和千米的数值相比。'}
})
course('scale-area',6,geo,'边长放大，面积变几倍','放缩 周长 面积倍数 对应边 新图 旧图',[[2,3],[3,2],[4,2]],(k,w)=>{
 const m=Math.min(450/w,154/2)/k,x=300-m*k*w/2,y=211
 const scene=t=>{
  const z=1+t
  return text(300,24,'长和宽都变成原来的 '+ix(z)+' 倍')+
   rect(x,y-2*m*z,m*w*z,m*2*z,P,B,0)+each(k*k,i=>{
     const a=i%k,b=Math.floor(i/k)
     return show(rect(x+a*w*m,y-2*m*(b+1),w*m,2*m,i?A:Y,I,0)+text(x+(a+.5)*w*m,y-(2*b+1)*m,i+1,I,20),u(z-Math.max(a,b)))
   })+knob(x+w*m*z,y-2*m*z)+text(300,240,'一小块和原图一样大',G,21)
 }
 return {q:'长方形的长和宽都放大到原来的 '+k+' 倍。新图面积是原来的几倍？',a:k*k,unit:'倍',kind:'shape',
  steps:[['一块是原图','保留原图作比较，每块大小一样。'],['每行 '+k+' 块','长放大到 '+k+' 倍，一行可以铺这么多块。'],[k+' × '+k+' ＝ '+k*k,'宽也变为 '+k+' 倍，所以有 '+k+' 行。面积要数所有的块。']],
  scene,goal:'把右上角的红点往右上方拉到 '+k+' 倍。数一数铺了几行，每行几块。',tab:'铺原图',labels:t=>'边长 '+(1+ix(t))+' 倍',hints:t=>ix(t)+1===k?'看看横向的份数与竖向的份数。':'两条边一起放大。',lab:{max:k-1,move:o=>(o.x-x)/(w*m)-1,tap:o=>o.v0+1},replay:drag(x+w*m,y-2*m,x+w*m*k,y-2*m*k),exam:{},
  ask:'长宽都变成原来的三倍，周长也要乘九吗？',yes:'周长乘三',no:'周长乘九',why:'周长是边长相加，面积要把两个方向的倍数相乘。'}
})

const ellipse=(x,y,r,d,c=W,s=I)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+d+'" fill="'+c+'" stroke="'+s+'" stroke-width="2.6"/>'
function drum(x,y,r,h,c=P){
 const d=.28*r
 return ellipse(x,y,r,d,c)+rect(x-r,y-h,r*2,h,c,N,0)+line(x-r,y-h,x-r,y,I)+line(x+r,y-h,x+r,y,I)+ellipse(x,y-h,r,d,Y)
}
course('spin',6,geo,'绕一条直边转，谁是高','圆柱 圆锥 旋转体 直角三角形 长方形 轴 顶点 高',[ [3,5,0],[4,5,1],[5,3,0],[3,4,1] ],(r,h,cone)=>{
 const R0=r*28,H=h*28,kind=cone?'圆锥':'圆柱',shape=cone?'直角三角形':'长方形'
 const scene=t=>{
  const alpha=PI*t,x=230,y=201,dy=R0*.22*Math.sin(alpha),dx=R0*Math.cos(alpha),top=y-H
  const panel=[[x,y],[x+dx,y+dy],...(cone?[]:[[x+dx,top+dy]]),[x,top]]
  const body=cone?poly([[x-R0,y],[x,top],[x+R0,y]],P,I)+ellipse(x,y,R0,.22*R0,A):drum(x,y,R0,H)
  return show(body,.74*u(t/2))+each(14,j=>{
    const b=2*PI*j/14,X=x+R0*Math.cos(b),Y0=y+.22*R0*Math.sin(b)
    return show(line(x,y,X,Y0,B,1.7),.6*u(t*7-j))
  })+poly(panel,'#ffdd62c9',I)+line(x,y,x+dx,y+dy,G,5)+line(x,top,x,y,R,5)+dot(x,top,5,R)+
   text(485,79,'红边 '+h+' 厘米',R)+text(485,132,'绿边 '+r+' 厘米',G)+show(text(485,195,kind,B,26),u(t,1))
 }
 return {q:'把'+shape+'绕红色直边转一整圈，形成的'+kind+'高几厘米？',a:h,unit:'厘米',kind:'shape',scene,
  steps:[['红边固定','这条边是旋转轴，绿色边和它垂直。'],['绿边扫出一个圆','绿边外端绕着轴转，从中心到圆边的距离是半径。'],['高是 '+h+' 厘米',cone?'顶点到底面圆心的距离就是高。不能沿斜边量。':'上下两个圆的圆心都落在轴上，两圆心的距离就是高。']],
  goal:'点黄色纸片转半圈，再点一下转完。看看哪条边一直不动。',tab:'转纸片',labels:['找转轴','转半圈','转一圈'],hints:['先找红边。','绿边扫过半个底面。','看红线的两个端点。'],replay:[{tap:[245,180]},{tap:[211,180]}],exam:{},
  ask:'转动时，绿边的长度对应什么？',yes:'底面半径',no:'底面直径',why:'绿边一端就在圆心，另一端描出底面的一圈。'}
})
course('open-tin',6,geo,'敞口笔筒用多少纸','圆柱 无盖 表面积 进一法 取近似值',[[3,8],[4,9],[5,7]],(r,h)=>{
 const side=num(6.28*r*h),base=num(3.14*r*r),total=num(side+base),ans=Math.ceil(total/10)*10
 const scene=t=>{
  const scale=Math.min(10,266/(2*PI*r)),w=2*PI*r*scale,H=h*scale,sideScale=Math.min(65/r,143/h),R0=r*sideScale,H0=h*sideScale
  return drum(110,195,R0,H0)+ellipse(110,195-H0,R0-4,.25*R0,I,B)+text(110,234,'上面敞开',R,21)+
   show(rect(238,57,w*u(t),H,P,B,1)+text(366,30,'侧面',B),u(t))+
   show(dot(mix(110,238+w/2,u(t,1)),204,r*scale,A,G)+text(478,208,'一个底',G),u(t,1))+show(text(365,156,'备纸 '+ans+' cm²',B,18),u(t,2))
 }
 return {q:'无盖圆柱笔筒外面贴纸，底面半径 '+r+' 厘米，高 '+h+' 厘米。侧面和底面都贴，纸按每 10 平方厘米购买，至少买多少平方厘米？（π 取 3.14）',a:ans,unit:'平方厘米',
  steps:[['上面没有盖子','先弄清楚哪些面要贴。'],['6.28 × '+r+' × '+h+' ＝ '+side,'沿高剪开，长方形的长是底面周长，宽是高。'],['3.14 × '+r+' × '+r+' ＝ '+base,'只加一个圆形底面。'],[side+' ＋ '+base+' ＝ '+total,'纸要够用，最小的整十数应取 '+ans+' 平方厘米。']],
  scene,tab:'选纸片',goal:'点笔筒三次，展开侧面、取圆底、把备料面积向上凑到整十。',labels:['找敞口','铺侧面','取圆底','按整十备纸'],hints:['口朝上，里面能放笔。','还有底面。','只取一张圆纸。','备料向上凑到整十。'],replay:taps(113,133,3),
  ask:'有小数零头，按整十购买可以向下舍去吗？',yes:'不够贴，要进一档',no:'总能舍去',why:'备料至少要覆盖实际面积，向下舍去会缺纸。'}
})
course('cuts',6,geo,'截木料多出几个面','圆柱 截面 表面积 增加 横切',[[3,2],[4,3],[2,4]],(k,r)=>{
 const S=num(3.14*r*r),gain=num(2*(k-1)*S)
 const scene=t=>{
  const w=290/k,X=92
  return each(k,i=>{
   const x=X+w*i+55*u(t)*i
   const cap=(cx,c)=>ellipse(cx,131,15,57,c)
   return cap(x,i?Y:P)+rect(x,74,w,114,P,N,0)+line(x,74,x+w,74)+line(x,188,x+w,188)+cap(x+w,i===k-1?A:Y)+
    (i>0?show(cap(x,Y)+text(x-28,45,'＋2',R),u(t)):'')
  })+show(text(300,230,(k-1)+' 刀，共 '+2*(k-1)+' 个新圆面',G),u(t,1))
 }
 return {q:'底面半径 '+r+' 厘米的圆柱木料，垂直于轴切成 '+k+' 段。表面积增加多少平方厘米？忽略锯口损耗，π 取 3.14。',a:gain,unit:'平方厘米',
  steps:[[k+' − 1 ＝ '+(k-1),'一刀把一段变成两段。每多一段，才多一刀。'],[(k-1)+' × 2 ＝ '+2*(k-1),'每道切口露出左右两个圆。原来的两端不算新增。'],['3.14 × '+r+' × '+r+' ＝ '+S,'每个切面都和底面一样大。'],[S+' × '+2*(k-1)+' ＝ '+gain,'只增加切面，原来的侧面总面积不变。']],
  scene,tab:'拉开木段',goal:'把木段往右拉开，数一数切口处新出现的黄圆面。',labels:['切口','分开看','数新面','算增加量'],hints:['一刀增加几段？','一个切口两边都有圆面。','每个圆面一样大。','只加新露出的面。'],replay:drag(340,130,534),lab:{move:o=>o.v0+3*(o.x-o.x0)/194},
  ask:'切成四段要切几刀？',yes:'三刀',no:'四刀',why:'一开始就有一段，每多切一刀才多一段。'}
})
// The calibrated bottle has a narrow cylindrical neck. Its section is
// one quarter of the main section, so the fluid volume stays invariant
// at the upright and inverted measurement stops.
course('bottle',6,geo,'把瓶子倒过来量容积','不规则瓶 容积 水 空气 圆柱 体积转化',[[2,4,6],[3,5,7],[2,6,8]],(r,w,h)=>{
 const base=num(3.14*r*r),ans=num((w+h)*base),s=148/(h+w),H=(h+w-1)*s,L=4*s
 // Rotate a copy of the first reading. While turning, bisect the water
 // level using circular segments of the two coaxial cylinders. Horizontal
 // water stays horizontal; both stopped measurements use exact heights.
 function bottle(cx,f){
  const a=57,b=a/2,top=(240-H-L)/2,y=top+L,bot=y+H
  const angle=f*PI,S=Math.sin(angle),C=Math.cos(angle)
  const pos=([dx,v])=>[cx+dx*C-(v-120)*S,120+dx*S+(v-120)*C]
  const shape=[[-b,top],[b,top],[b,y],[a,y],[a,bot],[-a,bot],[-a,y],[-b,y]].map(pos)
  const lid=[[-b-3,top-5],[b+3,top-5],[b+3,top+5],[-b-3,top+5]].map(pos)
  let level=f===0?bot-w*s:240-bot+h*s
  if(f>0&&f<1){
   let lo=0,hi=240
   for(let i=0;i<15;i++){
    const h0=(lo+hi)/2
    let vol=0
    for(const [origin,R0,height] of [[top,b,L],[y,a,H]]){
     for(let j=0;j<64;j++){
      const mid=120+(origin+(j+.5)*height/64-120)*C
      const v=clamp((h0-mid)/(S*R0),-1,1)
      vol+=height*(R0/a)**2*(Math.acos(v)-v*Math.sqrt(1-v*v))/(64*PI)
     }
    }
    if(vol>w*s)lo=h0
    else hi=h0
   }
   level=(lo+hi)/2
  }
  const fill=[],edge=[]
  shape.forEach((p,i)=>{
    const q=shape[(i+1)%shape.length]
    if(p[1]>=level)fill.push(p)
    if((p[1]>=level)!==(q[1]>=level)){
      const cut=[mix(p[0],q[0],(level-p[1])/(q[1]-p[1])),level]
      fill.push(cut);edge.push(cut)
    }
  })
  return poly(fill,A,N,0)+poly(shape,N,I)+poly(lid,Y,I)+(edge.length===2?line(...edge[0],...edge[1],f===1?R:G,4):'')
 }
 const scene=t=>bottle(114,0)+text(114,239,'水高 '+w+' 厘米',G,21)+show(bottle(472,u(t)),u(t*5))+
   show(text(472,239,'空高 '+h+' 厘米',R,21),u(t*5,4))+
   show(rect(250,48,90,h*s,Y,I,0)+rect(250,48+h*s,90,w*s,A,I,0)+text(295,48+h*s/2,'空气',I,21)+text(295,48+h*s+w*s/2,'水',I,21),u(t,1))+show(text(295,224,ans+' mL',G,19),u(t,2))
 return {q:'瓶身内半径 '+r+' 厘米。正放时下部水柱高 '+w+' 厘米，倒置后上部空气柱高 '+h+' 厘米，两段都在等宽瓶身里。瓶子容积多少毫升？（π 取 3.14）',a:ans,unit:'毫升',
  steps:[['正放量水','水在等宽瓶身里，先记下水柱高。'],['倒置量空气','拧紧瓶盖再倒置，水的体积和空气的体积都不变。'],[w+' ＋ '+h+' ＝ '+(w+h),'两次量到的是同底的两个圆柱，放在一起刚好代表整个容积。'],[base+' × '+(w+h)+' ＝ '+ans,'底面积是 3.14 × '+r+' × '+r+'。1 立方厘米等于 1 毫升。']],
  scene,tab:'倒过来',goal:'点左瓶看右侧瓶子倒转。再点两次，合并水柱和空气柱，算容积。',labels:['正放','倒置','拼起来','换成毫升'],hints:['绿色是水。','现在量空气，不要再量水。','等底才能把高度相加。','空气和水一起装满瓶子。'],replay:taps(118,157,3),
  ask:'倒置后为什么要读空白部分？',yes:'它是剩下的容积',no:'水的体积变小了',why:'同一瓶水倒置后体积没变。正放量水、倒置量空气，刚好没有重复。'}
})

course('guarantee',6,reason,'至少摸几次才保证同色','鸽巢问题 抽屉原理 分类 最坏情况 摸球',[[2],[3],[4]],n=>{
 const colors=[R,B,G,Y],X=i=>300+(i-(n-1)/2)*98
 const scene=t=>each(n,i=>rect(X(i)-40,36,80,135,W,D,9)+dot(X(i),21,11,colors[i])+show(dot(X(i),mix(215,134,u(t-i)),24,colors[i]),4*u(t-i)))+
   show(dot(X(0),mix(215,72,u(t-n)),24,colors[0]),u(5*(t-n)))+
   text(300,232,t<=n?'先让每个颜色都不重复':'换成哪种颜色都会重复',I,22)
 return {q:'袋子中有 '+n+' 种颜色的小球，每种 5 个。不看颜色，拿出后不放回。至少摸几个能保证有两个同色？',a:n+1,unit:'个',kind:'logic',
  steps:[['按颜色分格','每个颜色都有自己的位置。'],['先摸 '+n+' 个','最不容易重复的情况，是每格仅有一个。'],[n+' ＋ 1 ＝ '+(n+1),'无论下一个球是什么颜色，都得放到已经有球的格里。']],
  scene,draw:x=>scene(x<=1?n*x:n+u(x,1)),tab:'分颜色',goal:'点一次放一个球。先让颜色都不同，最后看看还能不能避开重复。',labels:t=>'已经摸了 '+ix(t)+' 个',hints:t=>t<n?'先让每种颜色占一格。':t<n+1?'再摸一个，想想还能是新颜色吗？':'示例落在第一格，其余格也会有重复。',replay:taps(X(0),122,n+1),lab:{max:n+1},
  ask:'只摸两个，有可能同色，算不算保证同色？',yes:'不算',no:'算',why:'保证的意思是无论出现哪一种情况都成立。'}
})
course('connect',6,reason,'每对点连一次，能连几条','数学思考 点与线段 组合 不重复 规律 数形',[[6],[5],[8],[7]],n=>{
 const xy=i=>[162+99*Math.sin(i*PI*2/n),130-99*Math.cos(i*PI*2/n)]
 const scene=t=>each(n,i=>each(i,j=>{
   const [x,y]=xy(i),[a,b]=xy(j),k=u(t-i+1)
   return show(line(x,y,mix(x,a,k),mix(y,b,k),i===Math.ceil(t)?R:B,3),k*10)
 }))+each(n,i=>dot(...xy(i),9,i<=t?Y:P))+
  text(423,74,'接入第 '+(ix(t)+1)+' 个点')+text(423,132,'新连 '+ix(t)+' 条',R)+text(423,188,'共 '+ix(t)*(ix(t)+1)/2+' 条',B)
 return {q:'圆周上标 '+n+' 个不同的点，每两个点之间连一条线段。共能连多少条？',a:n*(n-1)/2,unit:'条',kind:'logic',
  steps:[['第一点单独放','从一个点开始，先没有线段。'],['第 '+n+' 点增加 '+(n-1)+' 条','新点分别连向每个旧点。旧点之间不再重复连。'],[Array.from({length:n-1},(_,j)=>j+1).join('＋')+' ＝ '+n*(n-1)/2,'把每次新增的条数加起来，就没有重复或遗漏。']],
  scene,draw:t=>scene((n-1)*u(t)),lab:{max:n-1},tab:'连线',goal:'每点一次，顺时针加入一个点，看红线每次多几条。',labels:t=>'加入 '+(ix(t)+1)+' 个点',hints:t=>t<n-1?'数一数新连的红线。':'同一对点来回连只算一条。',replay:taps(163,114,n-1),
  ask:'再加入一个新点，会增加几条线段？',yes:'原有几点就加几条',no:'总是加一条',why:'每个旧点和新点之间恰好能连一条。'}
})
course('polygon',6,geo,'分三角形求多边形内角和','凸多边形 内角和 对角线 数学思考',[[5],[6],[7],[8]],n=>{
 const p=i=>[156+105*Math.sin(i*2*PI/n),131-105*Math.cos(i*2*PI/n)]
 const scene=t=>poly(Array.from({length:n},(_,i)=>p(i)),W,I)+each(n-2,i=>show(poly([p(0),p(i+1),p(i+2)],i%2?A:Y,I),u(t-i)))+
  knob(...p(0))+text(441,75,n+' 边形',B,25)+text(441,134,Math.floor(t)+' 个三角形')+text(441,192,'每个 180°',G)
 return {q:'一个凸'+['','','','','','五','六','七','八'][n]+'边形的内角和是多少度？',a:(n-2)*180,unit:'°',kind:'shape',
  steps:[['选定一个顶点','从同一个顶点出发，连接所有不相邻的顶点。'],[n+' − 2 ＝ '+(n-2),'这一个点和它两侧的邻点不用再连。每添一条对角线，多一块三角形。'],[(n-2)+' × 180 ＝ '+(n-2)*180,'全部小三角形的角放回去，正好拼出原图的每一个内角。']],
  scene,draw:t=>scene((n-2)*u(t)),lab:{max:n-2},tab:'分一分',goal:'反复点红点，按顺序铺满三角形，不在图形内部另找顶点。',labels:t=>'铺了 '+ix(t)+' 块',hints:t=>t<n-2?'点红点，再添一块。':'这些三角形一共有多少度？',replay:taps(156,26,n-2),exam:{},
  ask:'从六边形一个顶点出发，能分成几个三角形？',yes:'4 个',no:'6 个',why:'从同一个顶点画三条对角线，分成四个三角形。'}
})
course('lever',6,reason,'挂在哪一格能平衡','综合实践 杠杆 反比例 棋子 重量 支点 距离',[[4,3,3],[3,4,2],[2,5,5],[2,6,4]],(a,b,c)=>{
 const target=a*b/c
 const scene=t=>{
   const angle=clamp(2*(t*c-a*b),-10,10),rig=(x,n)=>wrap(line(0,0,0,31,I,2)+rect(-33,31,66,50,P,I,8)+each(n,j=>dot(-18+j%3*18,68-Math.floor(j/3)*18,7,Y,I,1.5)),'transform="translate('+x+' 0) rotate('+(-angle)+')"')
   const bar=rect(-256,-6,512,12,Y,I,3)+each(13,j=>line((j-6)*40,-9,(j-6)*40,10,I,2)+(j===6?'':text((j-6)*40,-25,Math.abs(6-j),I,19)))+
     rig(-b*40,a)+rig(40*t,c)+knob(40*t,0)
   return poly([[300,91],[268,199],[332,199]],A,I)+wrap(bar,'transform="translate(300 91) rotate('+angle+')"')+dot(300,91,6,B,I)+
    text(300,235,'左 '+a+' × '+b+'　　右 '+c+' × '+ix(t),B)
 }
 return {q:'两侧袋子质量忽略不计，棋子一样重。左边第 '+b+' 格挂 '+a+' 个棋子。右边 '+c+' 个棋子挂第几格能平衡？',a:target,unit:'格',
  steps:[['从支点数距离','同样多的棋子挂得越远，这一端越容易沉下去。'],[a+' × '+b+' ＝ '+a*b,'棋子一样重，比较两边的棋子数乘格数。'],[a*b+' ÷ '+c+' ＝ '+target,'左边保持不动，右边棋子个数与格数的乘积一定，两者成反比例。']],
  scene,draw:x=>scene(mix(1,target,u(x/2))),lab:{min:1,max:6,init:1,target,move:o=>(o.x-300)/40,tap:o=>(o.x-300)/40},tab:'调平衡',goal:'往右拖红点，移动右边的小袋，让横杆水平。',labels:t=>'右边第 '+ix(t)+' 格',hints:t=>ix(t)===target?'看两边乘积是不是相同。':t<target?'左边沉，右袋再往外移。':'右边沉，右袋往支点靠近。',replay:drag(340,84,300+target*40,91),exam:{},
  ask:'右边棋子数量加倍，离支点的格数要怎样调？',yes:'减半',no:'也加倍',why:'要维持平衡，同侧棋子数量乘距离不变。'}
})

// Five, first semester. Make each estimate an actual bound.
course('budget',5,relations,'带的钱一定够吗','小数乘法 估算 往大估 往小估 预算',[[3.7,2.6,3,16],[4.4,3.8,2,10],[6.3,4.5,2,20],[5.7,2.7,3,16]],(a,b,n,p)=>{
 const up=a*n+b<p,f=up?Math.ceil:Math.floor,aa=f(a),bb=f(b),sum=aa*n+bb,s=430/Math.max(p,sum,a*n+b)
 const scene=t=>{
   const x=60,y=115,j=u(t),w=mix(a,aa,j)*s,k=mix(b,bb,j)*s
   return text(300,26,'买 '+n+' 本和 1 支，共有 '+p+' 元')+
    text(155,68,'每本 '+num(w/s)+' 元',B)+text(440,68,'每支 '+num(k/s)+' 元',G)+
    each(n,i=>rect(x+i*w,y,w,44,P,B,1))+rect(x+n*w,y,k,44,A,G,1)+line(x+p*s,89,x+p*s,181,R,4,'8 6')+
    text(x+p*s,197,p+' 元',R,21)+show(text(300,238,'估算总价 '+sum+' 元',I,23),u(t,1))
 }
 return {q:n+' 本笔记本每本 '+a+' 元，再买一支 '+b+' 元的笔。带 '+p+' 元够吗？',choices:['够','不够'],a:up?'够':'不够',
  steps:[['先看预算 '+p+' 元','每一种商品都要算，红线是最多能花的钱。'],[aa+' × '+n+' ＋ '+bb+' ＝ '+sum,up?'每种单价都往大估，估出的总价比实际贵。':'每种单价都往小估，估出的总价比实际便宜。'],[sum+(up?' ≤ ':' ＞ ')+p,up?'就算多估了也能买，实际一定买得起。':'少算了仍然超出预算，实际一定买不起。']],
  goal:'点价格条，把两种单价都往'+(up?'大':'小')+'估。再点一下，跟红色预算线比。',scene,tab:'估价钱',labels:['原价',up?'多估':'少估','比较预算'],hints:['蓝色是本子，绿色是笔。','要判断一定够不够，别随意四舍五入。',up?'实际没有估的贵。':'实际比估的贵。'],replay:taps(180,134,2),
  ask:'往大估超过预算，能直接判断不够吗？',yes:'还不能',no:'一定不够',why:'实际总价低于估价。上界和下界都不能判断时，需要算得更准。'}
})
course('smart',5,arithmetic,'同样的单价，合起来算','小数乘法 乘法分配律 简算 凑整',[[1.8,6,4],[2.35,3,7],[1.25,8,2],[4.6,7,3]],(p,a,b)=>{
 const n=a+b,ans=num(p*n),exp=p+' × '+a+' ＋ '+p+' × '+b
 const scene=t=>text(300,34,exp,I,29)+each(n,i=>{
   const j=i<a?0:1,x=44+46*i+52*(1-u(t))*j+26*u(t)
   return rect(x,84,43,74,j?A:P,I,6)+line(x+10,85,x+10,157,I,1.5)
 })+text(300,192,'每本都是 '+p+' 元',B)+show(text(300,231,p+' × （'+a+' ＋ '+b+'）',G,25),u(t,1))
 return {q:'两组各买 '+a+' 本和 '+b+' 本，每本都是 '+p+' 元。一共付多少元？',a:ans,unit:'元',
  steps:[[exp,'两笔钱分开算，都要乘同一个单价。'],[a+' ＋ '+b+' ＝ '+n,'两组合在一起，单价不变，本数相加。'],[p+' × '+n+' ＝ '+ans,'用乘法分配律倒过来算，先凑成整十本。']],
  goal:'把右边的绿本子往左拖，和蓝本子并在一起。',tab:'合起来',scene,draw:x=>scene(x),lab:{max:1},labels:['分开买','合起来买'],hints:['看两个乘法里相同的数。','单价只写一次，两组本数相加。'],replay:drag(536,128,456),
  ask:'单价不同，能这样合并本数算总价吗？',yes:'不能',no:'能',why:'要能提出相同的单价，才可以直接乘合起来的本数。'}
})
course('eleven',5,arithmetic,'除以十一，找到循环节','循环小数 计算器 探索规律 两位循环节',[[5],[7],[8],[9]],n=>{
 const pair=i=>String(i*9).padStart(2,'0')
 const scene=t=>each(4,i=>{
   const a=i<3?i+1:n,x=25,y=16+i*60
   return rect(x,y,550,49,i===3?A:P,I,7,1.8)+text(113,y+24,a+' ÷ 11 ＝',I,23)+text(218,y+24,'0.')+
   (i<3||t>1.15?each(3,k=>text(261+k*58,y+24,pair(a),k?I:B,26))+text(432,y+24,'…')+show(text(506,y+24,'9×'+a,G,21),u(t)):text(320,y+24,'？',R,26))
 })
 return {q:'看前三行的规律。'+n+' ÷ 11 得到的商，最短的循环节是多少？',a:n*9,
  steps:[['看小数点后两位','除以 11 的前三行，都是两个数字一组，反复出现。'],['09、18、27……','把每一组当作一个两位的数字串，数值正好是被除数的 9 倍。'],[n+' × 9 ＝ '+n*9,'把分子和分母同时乘 9，分母变为 99。除到百分位又回到相同的余数。']],
  goal:'点蓝色算式看每组数字的来历，猜好以后再点绿色行验算。',scene,tab:'找规律',labels:['找重复','看倍数','验证'],hints:['别漏了 09 中的 0。','试着预测最后一行。','余数重复，就会不断写出同一组数字。'],replay:[{tap:[300,41]},{tap:[300,215]}],
  ask:'1 ÷ 11 的循环节写 9 就行吗？',yes:'要写 09',no:'只要 9',why:'0.090909… 中，0 和 9 都属于重复部分。'}
})
course('sample',5,stats,'用多组记录猜球色','可能性 摸球 放回 重复试验 统计 频数',[[[7,6,4,9]],[[2,3,6,2]],[[5,8,7,6]],[[3,4,3,5]]],rows=>{
 const total=rows.reduce((a,b)=>a+b,0),a=total>20?'黄球':'绿球'
 const scene=t=>{
  const k=clamp(1+ix(t),1,4),sum=rows.slice(0,k).reduce((a,b)=>a+b,0)
  return text(300,21,'每组摸 10 次，每次放回摇匀')+each(4,i=>show(text(80,65+i*40,'第 '+(i+1)+' 组',I,21)+each(10,j=>dot(167+40*j,65+i*40,14,j<rows[i]?Y:A,I,2)),1+t-i))+
  text(175,233,'黄色 '+sum+' 次',I,22)+text(425,233,'绿色 '+(10*k-sum)+' 次',G,22)
 }
 return {q:'同一个袋子里只有黄球和绿球，大小相同。4 组摸到的黄球次数分别为 '+rows.join('、')+'，每组都摸 10 次。推测哪种球可能更多？',a,choices:['黄球','绿球'],
  steps:[['都是摸后放回','每组摸的次数一样，放回去再摇匀，袋子里两色球的数量不变。'],['合并前两组','单看一组可能有偶然性。'],['比较各组差异','有的组和多数人不一样，也要算进去。'],['黄色 '+total+' 次，绿色 '+(40-total)+' 次',a+'出现得更多，由此推测袋里这种球较多，不能据此断定。']],
  goal:'连续点三次，把后三组的记录逐行加进来。',tab:'合记录',scene,labels:t=>'共摸 '+(1+ix(t))*10+' 次',hints:t=>t<2.9?'多看几组，别只根据一次作判断。':'这里只能作推测，每次仍可能摸到另一种。',replay:taps(346,65,3),
  ask:'记录里摸得更多，下次一定能摸到吗？',yes:'只是机会可能大',no:'一定摸到',why:'放回后两色球都有机会。记录越多，推测通常越有根据。'}
})
course('dice',5,stats,'两个骰子的点数和','掷一掷 可能性 有序搭配 列表 同和',[[7],[5],[9],[8]],n=>{
 const cnt=i=>6-Math.abs(i-7)
 const scene=t=>{
  const s=ix(t)
  return text(148,18,'蓝骰点数 →',B,20)+each(6,i=>text(68+i*35,46,i+1,B,21)+text(30,76+i*31,i+1,R,21)+
   each(6,j=>rect(51+j*35,61+i*31,34,30,i+j+2===s?Y:W,D,3,1)+text(68+j*35,76+i*31,i+j+2,i+j+2===s?I:'#646998',19)))+
   text(430,45,'左列是红骰点数',R,21)+text(430,94,'和为 '+s+' 的搭配',I,23)+
   each(6,i=>dot(331+39*i,141,13,i<cnt(s)?Y:P,I,2))+text(430,183,cnt(s)+' 种',B,25)+line(319,223,541,223,D,6)+knob(319+(t-2)*22.2,223)
 }
 return {q:'同时掷一红一蓝两颗均匀骰子，点数和为 '+n+' 的搭配共有几种？',a:cnt(n),unit:'种',
  steps:[['共有 6 × 6 种','红骰的每个点数，都能配蓝骰的六个点数。'],['找和为 '+n+' 的格','横看蓝色，竖看红色，换一下顺序通常是另一格。'],[cnt(n)+' 种搭配','每格的机会一样，但各条斜线上格数不同，不能只比和的种数。']],
  goal:'拖右下红点，把和调到 '+n+'，数表中黄色斜线上的格子。',tab:'数搭配',scene,draw:x=>scene(mix(2,n,u(x))),kind:'chart',labels:v=>'点数和 '+ix(v),hints:v=>ix(v)===n?'黄色格逐一对应不同搭配。':'观察和相邻的两条斜线，格数会变。',lab:{min:2,max:12,init:2,target:n,move:o=>o.v0+(o.x-o.x0)/22.2,tap:o=>o.x>287&&o.y>185?2+(o.x-319)/22.2:o.v0===12?2:o.v0+1},replay:drag(319,223,319+(n-2)*22.2),
  ask:'点数和是 2 与 7，出现机会一样吗？',yes:'7 的机会更大',no:'机会一样',why:'和为 2 只有双 1，和为 7 的搭配从 1 和 6 到 6 和 1，共有六种。'}
})

course('square',5,relations,'a² 和 2a 怎样摆','用字母表示数 平方 正方形面积 周长 倍数 代入',[[4],[3],[5],[2]],a=>{
 const scene=(t,step=0)=>{
   const n=ix(t)
   return text(150,24,'a² 是 a 行',B)+text(435,24,'2a 是 2 行',G)+
    each(n,i=>each(n,j=>rect(150-(n/2-j)*26,45+i*26,25,25,P,B,2,1.4)))+
    each(2,i=>each(n,j=>rect(435-(n/2-j)*26,45+i*26,25,25,A,G,2,1.4)))+
    text(435,125,'每行都是 '+n+' 个',G,21)+text(435,163,'正方形周长 4a',I,20)+
    text(150,202,n+' × '+n+(step>=1?' ＝ '+n*n:''),B)+text(435,202,'2 × '+n+(step>=2?' ＝ '+n*2:''),G)+line(90,236,510,236,D,6)+knob(90+(t-1)*84,236)
 }
 return {q:'当 a ＝ '+a+' 时，a² 比 2a 多多少？',a:a*a-2*a,
  steps:[['a ＝ '+a,'两边每行都摆 '+a+' 个。'],['a² ＝ '+a*a,'平方表示两个一样的数相乘，左边有 '+a+' 行。'],['2a ＝ '+2*a,'2a 表示两个 a 相加，所以右边固定两行。'],[a*a+' − '+2*a+' ＝ '+(a*a-2*a),'行数相同时两边一样多。']],
  goal:'拖下方红点，让每行摆 '+a+' 个。比较两边有几行。',scene,tab:'摆方阵',labels:t=>'a ＝ '+ix(t),hints:t=>ix(t)===2?'这时左右恰好都是两行。':'看看左边行数有没有变。',lab:{min:1,max:6,init:1,target:a,tap:o=>o.v0===6?1:o.v0+1,move:o=>o.v0+(o.x-o.x0)/84},draw:x=>scene(mix(1,a,u(x)),x),replay:drag(90,236,90+(a-1)*84),exam:{},
  ask:'a² 总比 2a 大吗？',yes:'不一定',no:'一定',why:'代入 1，两项是 1 和 2。代入 2，两项相等。代入 3，平方才比两倍大。'}
})
course('range',5,relations,'字母可以填多大','用字母表示数 取值范围 剩余 总量 代入',[[600,3],[400,4],[450,3],[800,4]],(T,n)=>{
 const v=T/n/50
 const scene=t=>{
   const total=ix(t)*50*n,p=clamp((T-total)/T),z=clamp(t/v)
   return text(300,22,'剩下（'+T+' − '+n+'x）毫升')+rect(42,59,134,119,W,I)+rect(46,174-110*p,126,110*p,A,N,0)+
    text(109,202,total>T?'不够分':T-total+' 毫升',total>T?R:G,21)+each(n,i=>{
     const x=209+i*92
     return rect(x,69,74,109,W,total>T?R:I)+rect(x+3,175-97*z,68,97*z,P,N,0)+text(x+37,198,'x',I,21)
    })+line(68,231,532,231,D,6)+knob(68+t*464/6,231)
 }
 return {q:'把 '+T+' 毫升果汁倒进 '+n+' 个小杯，每杯都倒 x 毫升。x 最大是多少？',a:T/n,unit:'毫升',
  steps:[['一共倒出 '+n+'x 毫升','小杯装得一样多，先算总共倒出去多少。'],[n+'x ≤ '+T,'倒出量不能超过原来的总量。'],[T+' ÷ '+n+' ＝ '+T/n,'大杯恰好倒空，每小杯就分到了最大量。']],
  goal:'拖红点，试着把大杯刚好分完。小杯边框变红表示不够分。',tab:'试容量',scene,labels:t=>'每杯计划 '+ix(t)*50+' 毫升',hints:t=>ix(t)>v?'每杯都要这么多，原来的果汁不够。':ix(t)===v?'没有剩下，也没有短缺。':'还可以多倒一些。',lab:{max:6,target:v,move:o=>o.v0+6*(o.x-o.x0)/464},draw:x=>scene(v*u(x/2)),replay:drag(68,231,68+v*464/6),
  ask:'x 在这里可以随便填一个正数吗？',yes:'要看总量',no:'任意正数',why:'字母代表的数要符合实际。剩下的果汁量不能小于零。'}
})
course('merge',5,relations,'几份和几份合起来','合并同类项 解方程 乘法分配律 两个未知数 和倍',[[3,2,7],[1,4,8],[2,4,6],[1,3,12]],(a,b,x)=>{
 const n=a+b,h=n*x,w=436/n
 const scene=t=>text(300,34,a+'x ＋ '+b+'x ＝ '+h,I,28)+each(n,i=>{
  const first=i<a,y=first?75:mix(154,75,u(t)),s=first?0:-a*w*(1-u(t)),cx=82+i*w+s
  return rect(cx,y,w-4,59,first?P:A,I,5)+text(cx+w/2-2,y+28,t>1.65?x:'x',t>1.65?R:I,25)
 })+show(text(300,193,n+' 个同样大的包，合计 '+h+' 个',G),u(t))
 return {q:'蓝队领了 '+a+' 包，绿队领了 '+b+' 包，一共 '+h+' 枚徽章。每包同样多，每包几枚？',a:x,unit:'枚',
  steps:[[a+'x ＋ '+b+'x ＝ '+h,'设每包 x 枚。两队各有自己的包数。'],['（'+a+' ＋ '+b+'）x ＝ '+h,'每一包同样多，按分配律把包数相加。'],[h+' ÷ '+n+' ＝ '+x,'总数不变，平均分成 '+n+' 份就行。']],
  goal:'点绿包并到蓝包右边。数好包数，再点一次拆开。',tab:'合包数',scene,labels:['按队分','合并项','求每包'],hints:['同一个 x 代表每包的数量。','x 前的数是合起来的包数。','把两队的徽章加起来检查总数。'],replay:[{tap:[119,180]},{tap:[120,102]}],
  ask:'3x 和 2x 合起来写成什么？',yes:'5x',no:'5x²',why:'3 个 x 加 2 个 x，共 5 个 x。这里没有把 x 和 x 相乘。'}
})
course('sticks',5,reason,'并排摆正方形，哪条边共用','小棒 找规律 字母表示数 共边 递推',[[5],[6],[4],[7]],n=>{
 const scene=t=>text(300,28,'每边 1 根小棒')+line(62,85,62,151,B,7)+each(7,i=>{
  const x=62+68*i,k=t-i
  return show(line(x,85,x+68,85,B,7)+line(x+68,85,x+68,151,B,7)+line(x,151,x+68,151,B,7),k)+
   (i?show(line(x,85,x,151,R,7),k):'')
 })+text(300,192,'第一个 4 根，以后每次加 3 根',I,21)+line(96,230,504,230,D,6)+knob(96+68*(t-1),230)
 return {q:'相邻正方形共用一条边，一排摆 '+n+' 个，要用几根小棒？',a:n*3+1,unit:'根',
  steps:[['先摆 1 个','单独摆一个，四条边各要一根。'],['再摆 1 个只加 3 根','红色的那根前一个已经摆过，不能重复。'],['4 ＋ 3 × '+(n-1)+' ＝ '+(3*n+1),'第一个以后还有 '+(n-1)+' 个，也可以算成 3n ＋ 1。']],
  goal:'拖红点添正方形，摆到 '+n+' 个，留意变红的共用边。',tab:'搭小棒',scene,draw:x=>scene(x<=1?1+x:mix(2,n,u(x,1))),labels:t=>ix(t)+' 个正方形',hints:t=>t<1.5?'先摆四条边。':'每增加一个，数数要添几根蓝棒。',lab:{init:1,min:1,max:7,target:n,tap:o=>o.v0===7?1:o.v0+1,move:o=>o.v0+(o.x-o.x0)/68},replay:drag(96,230,96+68*(n-1)),exam:{},
  ask:'摆 n 个正方形，总共要几根？',yes:'3n ＋ 1',no:'4n',why:'也可以先竖一根，再给每个正方形添上边、右边和下边三根。'}
})
course('equation',5,relations,'有未知数就是方程吗','方程的意义 等式 不等式 天平 未知数',[[3,5],[4,3],[6,4]],(a,x)=>{
 const k=a+x,ans='x ＋ '+a+' ＝ '+k,scene=t=>{
  const d=(x-t)*6,y=120+d,h=120-d
  return text(300,23,'左盘 '+a+' 克和未知的 x 克')+poly([[264,228],[300,120],[336,228]],P,I)+line(99,y,501,h,I,6)+dot(300,120,8,Y)+
   rect(75,y-60,60,54,A,I)+text(105,y-33,'x')+rect(143,y-49,46,43,P,I)+text(166,y-28,a)+rect(414,h-56,88,50,Y,I)+text(458,h-31,ix(t)+a)+
   text(300,173,ix(t)===x?'＝':ix(t)<x?'＞':'＜',R,28)+line(366,209,546,209,D,6)+knob(366+30*t,209)+text(456,242,'右盘 '+(ix(t)+a)+' 克',G,20)
 }
 return {q:'左盘放 x 克和 '+a+' 克，右盘放 '+k+' 克，天平平衡。哪一个式子是方程？',a:ans,choices:[ans,'x ＋ '+a+' ＞ '+k,x+' ＋ '+a+' ＝ '+k],kind:'logic',
  steps:[['看天平两边','左边有未知质量，用字母 x 表示。'],['平衡才用等号','左边低说明左边较重，往右盘加砝码试一试。'],[ans,'等号两边同样重，式子中还有未知数，所以是方程。']],
  goal:'拖右盘下方红点调砝码，让两边平衡。',tab:'调天平',scene,labels:t=>'右盘 '+(ix(t)+a)+' 克',hints:t=>ix(t)===x?'平衡了。两个条件都满足吗？':ix(t)<x?'左边低，右盘再重一些。':'右边低，右盘减轻一点。',lab:{max:6,target:x,move:o=>o.v0+(o.x-o.x0)/30},draw:t=>scene(x*u(t/2)),replay:drag(366,209,366+30*x),
  ask:'5 ＋ 3 ＝ 8 也属于方程吗？',yes:'只是等式',no:'是方程',why:'等式有等号，方程还要有未知数。单有字母而没有等号也不行。'}
})
course('unknown',5,relations,'减数是 x，怎样还原','解方程 等式的性质 未知减数 同加x 检验',[[18,7],[24,9],[32,15]],(a,b)=>{
 const x=a-b,l=462/a,w=l*b,z=x*l
 const scene=t=>text(300,28,a+' − x ＝ '+b,I,26)+rect(69,57,462-w*u(t,1),54,P,I)+show(text(300,84,a),1-u(t))+
  show(rect(69,142,w,54,A,I)+text(69+w/2,169,b),1-u(t,1))+
  shift(rect(69+w,142,z,54,Y,I)+text(69+w+z/2,169,t>1.63?x:'x'),-w*u(t,1),39*(1-u(t)))+
  show(rect(69,57,w,54,A,I)+text(69+w/2,84,b)+text(69+w+z/2,84,'x'),u(t)-u(2*t,2))+
  show(rect(69,57,z,54,Y,I)+text(69+z/2,84,a+' − '+b),u(2*t,3))+
  show(text(300,226,'两边各去掉 '+b,G),u(t,1))
 return {q:'盒里有 '+a+' 颗球，拿走 x 颗后还剩 '+b+' 颗。x 是多少？',a:x,unit:'颗',
  steps:[[a+' − x ＝ '+b,'黄色表示拿走的部分，绿色是剩下的。'],[a+' ＝ '+b+' ＋ x','两边都加上 x。左边恢复原数，右边补回拿走的部分。'],['x ＝ '+a+' − '+b+' ＝ '+x,'两边同时减去剩余的 '+b+'。代回去，'+a+' 减 '+x+' 正好是 '+b+'。']],
  goal:'点黄色的 x 补回原数。再点绿色，把相同的余量都去掉。',tab:'补回去',scene,labels:['拿走 x','两边加 x','去掉余量'],hints:['先还原一整条。','上下两条一样长。','拿走量等于原来减剩下。'],replay:[{tap:[69+w+z/2,207]},{tap:[121,171]}],
  ask:'等式两边可以同时加 x 吗？',yes:'可以',no:'不能',why:'同一个 x 代表同一个数，左右加同样多，等式依然成立。'}
})
course('brackets',5,relations,'先把括号当成一份','解方程 括号 等量关系 两步 总价',[[3,4,7],[2,6,9],[4,3,5]],(k,b,x)=>{
 const n=b+x,a=n*k,w=448/k
 const scene=t=>text(300,27,k+'（x ＋ '+b+'）＝ '+a,I,27)+each(k,i=>{
  let y=67+38*u(t)*(i?-.5:1),p=mix(76+i*w,300-w/2,i?0:u(t*1.4,.4)),z=w*(1-u(t,1)*b/n)-8
  return show(rect(p,y,z,68,W,I)+rect(p,y,(w-8)*x/n,68,P,I)+text(p+(w-8)*x/n/2,y+34,'x',B)+show(text(p+z*(x+b/2)/n,y+34,b,G,21),1-u(t,1)),i?1-u(2.4*t):1)
 })+show(text(300,207,t>1.6?'只留下 x':'每套 '+n+' 元',G),u(t))
 return {q:k+' 套礼物共 '+a+' 元，每套一本书和一支 '+b+' 元的笔。每本书多少元？',a:x,unit:'元',
  steps:[[k+'（x ＋ '+b+'）＝ '+a,'每套都含一本书和一支笔，所以整个括号才是一套的价钱。'],['x ＋ '+b+' ＝ '+n,'两边同除以 '+k+'，只剩一套。'],['x ＝ '+n+' − '+b+' ＝ '+x,'去掉笔的钱，得到一本书的价钱。']],
  goal:'点任意一套，先算一套多少钱。再点一次，从这一套里去掉笔。',tab:'拆套装',scene,labels:['共几套','留一套','留下书'],hints:['括号是整套的价格。','现在只扣掉一支笔。','乘回套数，再验算。'],replay:[{tap:[119,97]},{tap:[300,135]}],
  ask:'总价除以套数后，得到什么？',yes:'一套的价钱',no:'一本书的价钱',why:'每一套都带一支笔，求出一套的价钱以后，还要去掉笔的价钱。'}
})
course('frame',5,geo,'把长方形框拉斜','平行四边形 面积 周长不变 底和高 斜边',[[8,5,4],[7,5,3],[9,5,4]],(a,b,h)=>{
 const s=31,dx=Math.sqrt(b*b-h*h),scene=t=>{
  const k=dx*u(t),l=Math.sqrt(b*b-k*k),x=78+k*s,y=213-l*s
  return poly([[78,213],[78+a*s,213],[x+a*s,y],[x,y]],P,B,6)+line(x,y,x,213,G,3,'6 4')+
   text(78+a*s/2,238,'底 '+a,I,21)+text(59+(x-78)*.35,(y+213)/2,'边 '+b,I,21)+text(x+56,(y+213)/2,'高 '+(+l.toFixed(1)),G,21)+knob(x,y)+
   show(text(300,26,'周长一直是 '+2*(a+b)+' 厘米',B,22),u(t))
 }
 return {q:'一个 '+a+' 厘米 × '+b+' 厘米的活动木框被拉斜，底仍是 '+a+' 厘米，高变成 '+h+' 厘米。面积减少多少平方厘米？',a:(b-h)*a,unit:'平方厘米',
  steps:[[a+' × '+b+' ＝ '+a*b,'原来边和底垂直，边长就是高。'],[a+' × '+h+' ＝ '+a*h,'四根木条没变长，可绿色的高变短了。'],[a*b+' − '+a*h+' ＝ '+(b-h)*a,'周长没变，面积却减少了。']],
  goal:'把上方红点向右拖到头，看绿线和斜边谁变短。',tab:'拉木框',scene,labels:['长方形','平行四边形'],hints:['注意绿色的高。','斜边长没变，不能拿它当高。'],lab:{max:1,step:.05,end:o=>o.v>.88?1:o.v},draw:x=>scene(u(x)),replay:drag(78,58,78+dx*s,213-h*s),exam:{},
  ask:'形变后，周长变短了吗？',yes:'没有',no:'变短了',why:'周长由四根固定木条决定。面积取决于底和对应的垂直高度。'}
})

// Short sequences keep each transition reversible. A child may touch
// the model itself or use the shared single-step controls.
function seq(id,g,d,title,tags,examples,make){
 course(id,g,d,title,tags,examples,(...args)=>{
   let [q,a,unit,tab,goal,scene,steps,check,replay,extra={}]=make(...args)
   const [ask,yes,no,why]=check
   return {q,a,unit,tab,goal,scene,steps:steps.map(([s,t])=>[s,t]),ask,yes,no,why,replay,
    labels:steps.map(([s,t,l])=>l),hints:steps.map(([s,t,l,h])=>h||t),...extra}
 })
}
seq('tri-slide',5,geo,'顶点沿平行线滑动','三角形 面积 等底等高 平行线 形变',[[6,4],[8,3],[7,4]],(a,h)=>{
 const y=204-h*40,l=150,w=a*40,scene=t=>{
  let x=l+u(t)*w
  return line(36,y,564,y,D,3)+line(36,204,564,204,D,3)+poly([[l,204],[l+w,204],[x,y]],P,B,3)+
   line(x,y,x,204,G,3,'5 6')+text(83,(204+y)/2,'高 '+h,G)+text(l+w/2,235,'底 '+a)+knob(x,y)
 }
 return ['三角形底 '+a+' 厘米，高 '+h+' 厘米。顶点沿着与底平行的直线滑到另一端后，面积是多少？',a*h/2,'平方厘米','移顶点','把红点沿上方直线拖到右端，留意绿色的高。',scene,
  [['底 '+a+' 厘米','底边两个端点没动。','固定底边'],['高 '+h+' 厘米','两条平行线之间的垂直距离处处相等。','换顶点'],[a+' × '+h+' ÷ 2 ＝ '+a*h/2,'底和高都没有改变，面积就没有改变。','比较面积']],
  ['三角形的斜边变了，面积一定变吗？','不一定','一定','判断面积看底和对应的高。'],drag(l,y,l+w),{lab:{max:1,step:.05,end:o=>o.v>.93?1:o.v},draw:x=>scene(u(x/2)),exam:{}}]
})
seq('digits',5,arithmetic,'数位和为什么管用','3的倍数 9的倍数 整百 整十 余数',[[2,3,1],[3,2,3],[4,1,4],[5,2,4]],(a,b,c)=>{
 const n=a*100+b*10+c,k=a+b+c
 const scene=t=>text(300,25,'把 '+n+' 按数位拆开',I,25)+each(3,i=>{
  const d=[a,b,c][i],m=[100,10,1][i],x=120+180*i
  return rect(x-78,58,156,95,W,I)+text(x,80,d+' × '+m,B,21)+show(text(x,127,i===2?c:d+' × '+(m-1)+' ＋ '+d,G,19),u(t))+
  show(text(mix(x,251+49*i,u(t,1)),195,d,R,27),u(t))
 })+show(text(300,230,'只剩各位上的数',I,20),u(t,1))
 return ['判断 '+n+' 是不是 3 的倍数。先拿走整组的 99 和 9，剩下的数相加是多少？',k,'','拆数位','点百位和十位的算式，看看拿走几组 3 以后还剩什么。',scene,
  [[n+' ＝ '+a*100+' ＋ '+b*10+' ＋ '+c,'每个十和百都可以拆开。','看数位'],['100 ＝ 99 ＋ 1','99 和 9 都能被 3 整除，每一个百、每一个十各剩 1。','去整组'],[a+' ＋ '+b+' ＋ '+c+' ＝ '+k,'余下的 '+k+(k%3?' 不能':' 能')+'被 3 整除，所以 '+n+(k%3?' 不是':' 是')+' 3 的倍数。','加剩余']],
  ['能用同样的办法检验 9 的倍数吗？','也可以','不能','99 和 9 也都是 9 的倍数，去掉它们不影响余数。'],[{tap:[120,82]},{tap:[300,82]}]]
})
seq('sieve',5,arithmetic,'把合数一批批筛掉','100以内质数表 质数 合数 筛法 因数',[[1,10],[11,20],[21,30],[31,40]],(a,b)=>{
 const p=[2,3,5,7],drop=(i,j)=>i===1||p.slice(0,j).some(k=>i>k&&i%k===0)
 const kept=Array.from({length:b-a+1},(_,i)=>a+i).filter(i=>!drop(i,4))
 const scene=(t,lecture=false)=>each(100,j=>{
  const i=j+1,x=56+j%10*32,y=22+Math.floor(j/10)*24,dim=drop(i,ix(t))
  return rect(x-15,y-11,30,22,i>=a&&i<=b?(lecture&&t===4&&!dim?A:Y):W,D,3,1)+text(x,y,i,dim?'#8f93aa':I,17)+(dim?line(x-11,y+7,x+11,y-7,R,2):'')
 })+text(465,48,lecture&&t===4?'留下 '+kept.length+' 个':ix(t)?'保留 '+p[ix(t)-1]:'先去掉 1',B,23)+text(465,98,lecture&&t===4?kept.join('、'):ix(t)?'划去它更大的倍数':'1 只有一个因数',I,19)+text(465,169,lecture&&t===4?'数绿格':'数黄色一行',G,22)+text(465,209,a+' 到 '+b,I,23)
 const steps=[['不算 1','1 只有一个因数，既不是质数，也不是合数。','去掉 1'],...p.map(v=>['保留 '+v,'把 '+v+' 的倍数里比它大的数划去，它们有别的因数。','筛 '+v])]
 steps[4]=['质数个数 ＝ '+kept.length,'保留 7，再划掉比 7 大的 7 的倍数。这一行剩下 '+kept.join('、')+'，共 '+kept.length+' 个。','数绿格']
 return [a+' 到 '+b+' 的自然数中，有几个质数？',kept.length,'个','筛质数','点百数表四次，依次筛掉 2、3、5、7 的更大倍数。数黄色行剩下的数。',scene,steps,
  ['划去 2 的倍数时，2 本身要划去吗？','不能划','也划去','2 只有 1 和 2 两个因数，是质数。100 以内的合数至少有一个不超过 10 的质因数。'],taps(207,100,4),{draw:x=>scene(x,true)}]
})
seq('prime-parts',5,arithmetic,'短除法拆质因数','质因数 分解质因数 短除法 合数',[[12,2,2,3],[30,2,3,5],[45,3,3,5],[42,2,3,7]],(n,a,b,c)=>{
 const scene=t=>each(3,i=>{
  let x=165+i*37,y=55+i*68
  return show(text(x,y,[n,n/a,c][i],I,28)+(i<2?show(text(x-71,y,[a,b][i],G,26)+line(x-41,y-22,x-41,y+28,B)+line(x-41,y+28,x+42,y+28,B),t-i):''),1+t-i)
 })+text(439,59,'从小的质数试除',B,21)+show(text(439,120,a+' × '+(t<1.5?n/a:b+' × '+c),G,25),t)+show(text(439,187,'都不能再拆了',I,20),u(t,1))
 return ['把 '+n+' 分解成质因数，最大的质因数是多少？',c,'','短除法','先点上面的数除一次，再点下面的商，直到每个因数都是质数。',scene,
 [[n+' 是合数','先试能不能被 2、3 等小质数整除。','找因数'],[n+' ÷ '+a+' ＝ '+n/a,'把能整除它的质数写在左边，下面写商。','写下商'],[n+' ＝ '+a+' × '+b+' × '+c,'商也是质数时就可以停下。左边和最后的商相乘，验算能不能得到原数。','都为质数']],
 ['分解时要把 1 写进去吗？','不要','要','1 不是质数。反复出现的相同质因数也要一个个保留。'],[{tap:[165,55]},{tap:[202,123]}]]
})
seq('parity',5,arithmetic,'合起来还会落单吗','奇数 偶数 和的奇偶性 配对',[[5,7],[7,6],[4,6],[6,5]],(a,b)=>{
 const n=a+b,scene=t=>{
  let s=''
  for(let i=0;i<n;i++){
   const j=i<a?i:i-a,h=i<a?157:443,k=u(t,1),x=mix(h-66+44*(j%4)+((j%2)?-5:5)*u(t),300-24*Math.floor((n-1)/2)+48*Math.floor(i/2),k),y=mix(82+43*Math.floor(j/4),82+33*(i%2),k)
   s+=dot(x,y,15,i<a?Y:A,I)
  }
  return text(158,28,a+' 颗',I)+text(443,28,b+' 颗',G)+s+
   show(text(300,186,'各剩 '+a%2+' 颗、'+b%2+' 颗',R),u(t)-u(t,1))+show(text(300,213,'合并后剩 '+n%2+' 颗',B),u(t,1))
 }
 return ['把 '+a+' 颗黄珠和 '+b+' 颗绿珠合在一起，总数是奇数还是偶数？',n%2?'奇数':'偶数','','配成对','点珠子，先各自两两配对。再点一次，把落单的也放到一起。',scene,
 [[a+' ＋ '+b,'每两颗算一对。','分开摆'],[a%2+' ＋ '+b%2+' 颗落单','原来成对的不会影响最后还剩几颗。','找余数'],['共 '+n+' 颗',n%2?'只有一边落单，合起来还是奇数。':'没有剩下，或者两颗落单的正好配成一对，和是偶数。','合起来']],
 ['两个奇数相加会怎样？','得到偶数','得到奇数','一边落单一颗，合起来就多了一对。'],taps(179,82,2),{choices:['奇数','偶数']}]
})
seq('tile',5,relations,'铺整砖，找因数还是倍数','最大公因数 最小公倍数 地砖 正方形 整除',[[12,8,0],[9,6,0],[10,5,0],[3,2,1],[4,3,1],[5,2,1]],(a,b,big)=>{
 const gcd=calc(a,b),k=big?a*b/gcd:gcd,m=big?12:6
 const scene=t=>{
  let v=ix(t),w=big?v:a,h=big?v:b,l=big?a:v,r=big?b:v,s=Math.min(26,213/Math.max(a,b,m)),x=173-w*s/2,y=130-h*s/2
  return rect(x,y,w*s,h*s,'#ffddcd',R,1)+each(Math.floor(w/l),i=>each(Math.floor(h/r),j=>rect(x+i*l*s,y+j*r*s,l*s,r*s,A,G,2,1.6)))+
   text(432,40,big?'大正方形边长':'小砖边长',I,22)+text(432,82,v+' 分米',B,26)+text(432,129,'横余 '+w%l+'，竖余 '+h%r,I,21)+
   line(316,191,548,191,D,6)+knob(316+232*(t-1)/(m-1),191)+text(430,233,'粉色是没铺满的地方',R,19)
 }
 return [big?'每块砖 '+a+' 分米 × '+b+' 分米，全部同向摆，铺满一个正方形。正方形边长最小是多少分米？':a+' 分米 × '+b+' 分米的地面，用整块正方形砖铺满。砖的边长是整分米数，最大是多少？',k,'分米','铺地砖','移动右侧红点，找横竖都没有剩余的'+(big?'最小':'最大')+'边长。',scene,
  [[a+' 和 '+b,big?'每块砖尺寸不变，试着让大正方形容纳整行、整列。':'地面固定，小方砖的边要能同时整分长和宽。','看固定量'],[big?'找公倍数':'找公因数','红色的空隙哪怕只剩一边，也不满足要求。','试铺'],[k+' 分米',big?'两边都是它们的倍数，并且这是最小的正公倍数。':'两边都能被它整除，并且没有更大的公因数。','检查余量']],
  ['固定砖的大小，拼最小正方形，用哪一个？','最小公倍数','最大公因数','大边长装得下整数块小砖，所以大边长是小砖长和宽的公倍数。'],drag(316,191,316+232*(k-1)/(m-1)),{lab:{min:1,init:1,max:m,target:k,move:o=>o.v0+(o.x-o.x0)*(m-1)/232,tap:o=>o.v0===m?1:o.v0+1},draw:x=>scene(mix(1,k,u(x/2))),labels:v=>'边长 '+ix(v)+' 分米',hints:v=>ix(v)===k?'两个方向都正好铺满。':'两个方向都要检查，别忘了题目中的最大或最小。',exam:{}}]
})

// Oblique projection. Opposite faces at fixed depth stay parallel.
function brick(x,y,w,h,d,c=P){
 return poly([[x,y-h],[x+d,y-h-.62*d],[x+w+d,y-h-.62*d],[x+w,y-h]],Y,I,1.7)+
  poly([[x+w,y-h],[x+w+d,y-h-.62*d],[x+w+d,y-.62*d],[x+w,y]],A,I,1.7)+rect(x,y-h,w,h,c,I,0,1.7)
}
seq('build',5,geo,'按三张视图补积木','观察物体 三视图 俯视图 正视图 左视图 逆向搭建 遮挡',[[2,1],[3,1],[2,2],[3,2]],(back,b)=>{
 const scene=t=>{
  let k=ix(t),s=38,x=71,y=220
  let out=text(151,21,'在左摞后面补块',B,20)+each(k,i=>brick(x+37,y-23-i*s,s,s,37,'#ffafa0'))+
   each(3,i=>brick(x,y-i*s,s,s,37))+each(b,i=>brick(x+38,y-i*s,s,s,37))+knob(x+62,y-39-t*s)+
   text(146,244,'后排 '+k+' 块',R,20)
  const grid=(cx,cy,z,heights,c)=>each(heights.length,i=>each(heights[i],j=>rect(cx+i*z,cy-z-j*z,z,z,c,I,0,1.8)))
  return out+text(319,39,'正面',B,21)+grid(291,147,28,[3,b],P)+text(424,39,'左面',G,21)+grid(396,147,28,[back,3],A)+
   text(529,39,'上面',B,21)+grid(501,147,28,[2,1],Y)+text(424,177,'左视图左列是后排',G,19)+
   text(424,216,'三张图都要符合',I,22)
 }
 return ['按右边三个方向的图补左边这堆积木，每摞都从地面搭起。前排两摞不动，一共需要几块？',3+b+back,'块','补积木','向上拖后排红点，搭出左视图要求的高度。正面和上面也要符合。',scene,
  [['先看上面','俯视图告诉我们后排只放一摞，放在前排左边那摞的后面。','看位置'],['再看正面','前排左侧有三块高，把后面不超过三层的积木挡住了。','看遮挡'],['3 ＋ '+b+' ＋ '+back+' ＝ '+(3+b+back),'左视图的左列能看出后排高度。把三摞块数加起来。','核对左面']],
  ['只看正面能确定后排的高度吗？','不能','能','正视图显示各列最高处。被挡住的地方要再用其他视图判断。'],drag(133,181,133,181-38*back),{kind:'measure',lab:{max:3,target:back,move:o=>o.v0+(o.y0-o.y)/38},labels:v=>'后排 '+ix(v)+' 块',hints:v=>ix(v)===back?'正面、左面、上面都吻合了。':ix(v)<back?'后排还没达到左视图左列的高度。':'左视图左列不需要这么高。',draw:x=>scene(back*u(x/2)),exam:{}}]
})
seq('paint',5,geo,'涂了几面，拆开逐层数','探索图形 表面涂色 正方体 顶点 棱 面 内部',[[3,2],[4,1],[5,0],[4,3],[5,2]],(n,k)=>{
 const c=[P,A,Y,'#ff9987'],a=[(n-2)**3,6*(n-2)**2,12*(n-2),8][k],f=['内部','面的中间','棱上除去两端','八个顶点'][k]
 const scene=t=>{
  const r=108/n,m=u(t)
  let s=text(300,22,'每条棱排 '+n+' 个，找 '+k+' 面涂色的小块')
  for(let z=0;z<n;z++){
   const x=mix(235+z*12,(600-n*116)/2+116*z,m),y=mix(121-z*13,60,m)
   const F=(i,j)=>(i===0||i===n-1?1:0)+(j===0||j===n-1?1:0)+(z===0||z===n-1?1:0)
   s+=show(each(n,i=>each(n,j=>rect(x+j*r,y+i*r,r,r,F(i,j)===k?c[k]:W,F(i,j)===k?B:D,1,1.5))),m)+
    show(text(x+54,193,'层 '+(z+1),I,19),u(m*2,1))+show(brick(215+z*8,222-z*148/n,148,148/n,42,'#ffbd9f'),1-m)
  }
  return s+show(rect(219,219,22,22,c[k],B)+text(326,230,'有 '+k+' 面涂色',I,21),m-u(2*t,2))+show(text(300,229,'位置在'+f,G,22),u(2*t,3))
 }
 return ['每条棱用 '+n+' 个小方块拼成一个实心大正方体，外面全涂色。恰有 '+k+' 个面涂色的小方块有多少个？',a,'个','拆开看','点大正方体，把每层摊开。看蓝框的位置，再点一次归类。',scene,
  [['先涂外面','只涂大正方体的六个外表面。拆开后露出的面没有涂色。','先涂外层'],['分成 '+n+' 层','从底层到顶层排开。左右两端的整层还多贴着一个外表面。','摊开每层'],[['（'+n+' − 2）³','6 × '+(n-2)+'²','12 × '+(n-2),'8'][k]+' ＝ '+a,['每个方向都去掉最外的两层。','每个面去掉周围一圈，有六个这样的面。','每条棱去掉两个顶点，再乘十二。','每个顶点恰有三个面相交。'][k],'看位置']],
  ['一条棱上的两个端点，算两面涂色吗？','端点涂了三面','算两面','顶点同时接触三个外表面，不能把它再算到只有两面涂色的那一组。'],[{tap:[298,129]},{tap:[248,120]}]]
})
seq('cube-unit',5,geo,'一行十个，一层多少个','立方分米 立方厘米 体积单位 千进率 1升 毫升',[[2],[4],[3],[5]],n=>{
 const scene=t=>{
   const s=14,step=u(t,1),layers=1+9*u(t,2)
   return text(300,23,'每个小方块的棱长是 1 厘米')+each(10,z=>each(10,j=>each(10,i=>{
    const x=66+i*s+(9-j)*8,y=239-z*s-(9-j)*5,opacity=Math.min(layers-z,z?1:1+9*step-j,1+9*u(t)-i)
    if(opacity<=0||(i<9&&z<Math.floor(layers)-1&&j<9))return ''
    return show(brick(x,y,s,s,8),opacity)
   })))+text(438,81,t<.5?'1 个小方块':t<1.5?'排成一行':t<2.5?'铺满一层':'叠成十层',B,23)+
   text(438,138,t<.5?'1 cm³':t<1.5?'10 cm³':t<2.5?'100 cm³':'1 dm³',G,26)+show(text(438,190,'1 升 ＝ 1 立方分米',I,18),u(t,2))
 }
 return [n+' 立方分米等于多少立方厘米？',n*1000,'立方厘米','铺一层','连点小方块三次，排一行、铺一层、叠十层。',scene,
  [['1 分米 ＝ 10 厘米','大正方体的每条棱能放十个小方块。','看一块'],['一行 10 个','先把长度方向排满。','排一行'],['10 × 10 ＝ 100','一层要排十行。','铺一层'],[n+' × 1000 ＝ '+n*1000,'一百个一层，十层就是一千个。再乘题里的立方分米数。','叠十层']],
  ['长度扩大 10 倍，正方体体积扩大几倍？','1000 倍','10 倍','长、宽、高都乘十，正方体的体积要乘三次十。'],taps(146,184,3)]
})
seq('carton',5,geo,'四角剪去，折无盖纸盒','长方体 表面积 容积 无盖 侧面 展开图 剪角',[[18,14,3],[20,16,4],[24,15,3]],(a,b,c)=>{
 const w=a-2*c,d=b-2*c,scale=202/b
 const scene=t=>{
   const l=w*scale,h=d*scale,p=c*scale,x=184-l/2,y=131-h/2,v=u(t,1),z=Math.sin(v*PI/2),q=Math.cos(v*PI/2)
   function pt(i,j,k=0){return [x+i+z*(j-h/2)*.34,y+j-z*(j-h/2)*.31-z*k]}
   return poly([pt(0,0),pt(0,-p*q,p),pt(l,-p*q,p),pt(l,0)],A,G)+
    poly([pt(0,0),pt(l,0),pt(l,h),pt(0,h)],Y,I)+
    each(2,i=>poly([pt(l*i,0),pt(l*i+(i?1:-1)*p*q,0,p),pt(l*i+(i?1:-1)*p*q,h,p),pt(l*i,h)],P,B))+
    poly([pt(0,h),pt(l,h),pt(l,h+p*q,p),pt(0,h+p*q,p)],A,G)+
    each(4,i=>show(rect(x+(i%2?l:-p),y+(i<2?-p:h),p,p,'#ffc4b6',R,1),1-u(t)))+
    text(473,58,a+' × '+b+' 厘米',B,22)+text(473,103,'剪角边长 '+c,I,21)+
    show(text(473,151,'底 '+w+' × '+d,G,23),u(t))+show(text(473,196,'高 '+c,R,23),u(t,1))
 }
 return ['长 '+a+' 厘米、宽 '+b+' 厘米的纸片，四角各剪去边长 '+c+' 厘米的正方形，折成无盖盒。容积是多少立方厘米？纸厚忽略。',w*d*c,'立方厘米','折纸盒','点红角剪下四角，再点底面把四边折起来。',scene,
  [['先看四个角','底面是中间黄色的长方形，蓝色和绿色留作侧面。','看纸片'],[a+' − '+c+' × 2 ＝ '+w,'底的长和宽都从两头各去掉一次剪角边长。底宽是 '+d+' 厘米。','剪角'],[w+' × '+d+' × '+c+' ＝ '+w*d*c,'折起的边有 '+c+' 厘米高。用底面积乘高求容积。','折边']],
  ['求用纸面积时，盒口算进去吗？','不算','也算','盒口没有盖，实际用纸就是一块底和四个侧面，也等于原纸减去四个小正方形。'],[{tap:[184-a*scale/2+c*scale/2,30+c*scale/2]},{tap:[180,130]}]]
})
seq('turn-grid',5,geo,'定住顶点，转动三角形','图形的运动 方格 旋转 画图 垂直 对应点',[[4,2,1],[3,2,-1],[4,3,-1],[3,3,1]],(a,b,d)=>{
 const name=d===1?'顺时针':'逆时针',x=230,y=130,h=23,ans=d===1?'正下方':'正上方'
 const scene=t=>{
  const c=Math.cos(t*PI/2),s=d*Math.sin(t*PI/2)
  const O=[x,y],A=[x+a*h*c,y+a*h*s],E=[A[0]+b*h*s,A[1]-b*h*c]
  return each(13,i=>line(92+23*i,15,92+23*i,245,D,1))+each(11,i=>line(92,i*23+15,368,i*23+15,D,1))+
   poly([O,[x+a*h,y],[x+a*h,y-b*h]],Y,I,2)+poly([O,A,E],'#bcebdcad',G,3)+dot(x,y,6,I)+text(206,145,'O',I,20)+knob(...A)+
   text(480,61,name,G,23)+text(480,109,ix(90*t)+'°',R,28)+text(480,161,'离 O 点',I,21)+text(480,197,a+' 格',I,22)
 }
 return ['红点原来在 O 点右边 '+a+' 格。三角形绕 O 点'+name+'旋转 90° 后，红点在 O 点的哪一侧？',ans,'','转一转','从红点沿圆弧'+name+'拖，转到 90°。看新旧两条边的位置。',scene,
  [['O 点不动','红点在 O 的正右方，先数它和 O 之间的格数。','找中心'],['沿'+name+'方向','三角形的两条边跟着转相同角度。','转动中'],['转过 90°','新旧连线互相垂直，到 O 的距离仍是 '+a+' 格。','找对应点']],
  ['旋转时哪个点一直留在原地？','中心 O','红点','所有其他点都会绕中心画圆弧，到中心的距离不变。'],drag(x+a*h,y,x,y+d*a*h),{choices:['正上方','正下方','正左方'],kind:'shape',labels:t=>ix(t*90)+'°',hints:v=>v>.99?'沿着原来的方向转了四分之一圈。':'黄三角形留在起点。',lab:{max:1,step:1/6,move:o=>2*clamp(Math.atan2((o.y-o.y0)*d+a*h*Math.sin(o.v0*PI/2),o.x-o.x0+a*h*Math.cos(o.v0*PI/2)),0,PI/2)/PI,tap:o=>o.v0===1?0:o.v0+1/3},exam:{}}]
})

seq('share',5,arithmetic,'每张切开，再合成一个人的份','分数与除法 平均分 每人几张 单位1',[[3,4],[2,3],[3,5],[2,5]],(a,b)=>{
 const scene=t=>each(a,i=>each(b,j=>{
  let l=146/b,x=300-a*87+16+i*174+j*l,y=74
  return rect(mix(x,300-a*l/2+i*l,j?0:u(t,1)),mix(y,165,j?0:u(t,1)),l-1,65,j?Y:A,j?I:G,1,1.6)
 }))+show(text(300,235,'每张都取一小份',G,21),u(t,1))
 return [a+' 张同样大的饼，平均分给 '+b+' 个人。每人分得多少张？用分数表示。',frac(a,b),'张','分一分','点饼，看看每人从每张饼中拿多少。再点绿色小块，把一个人的合起来。',t=>{
  return text(300,29,a+' 张饼平均分给 '+b+' 人')+(t<1?each(a,i=>rect(300-a*87+16+i*174,74,146,65,Y,I,1))+show(scene(t),t):scene(t))
 },[['先看 1 张饼','每张都要分给同样多的人。','整张'],['1 ÷ '+b+' ＝ 1/'+b,'每人从每张都取一小份。','均分'],[a+' ÷ '+b+' ＝ '+a+'/'+b,'把 '+a+' 份合起来，单位是张。若问占所有饼的几分之几，则是 1/'+b+'。','取一人的份']],
 ['这里分母对应什么？','分给的人数','原有几张饼','除数对应分母，不能等于零。'],taps(300-a*87+29,108,2)]
})
seq('part',5,relations,'谁是谁的几分之几','单位1 比较量 标准量 分数与除法',[[3,5],[4,6],[5,8],[6,4]],(a,b)=>{
 const scene=t=>each(2,i=>text(68,67+i*80,i?'绿队':'黄队',I,22)+each(i?b:a,j=>dot(156+j*54,67+i*80,20,i?A:Y,I)))+
  show(line(130,179,130+54*b,179,G,5)+text(300,220,'把绿队的 '+b+' 人看作单位“1”',G,21),u(t)-u(2*t,2))+
  show(text(300,217,a+' ÷ '+b+' ＝ '+frac(a,b),B,26),u(2*t,3))
 return ['黄队 '+a+' 人，绿队 '+b+' 人。黄队人数是绿队的几分之几？写成最简分数。',frac(a,b),'','定标准','点绿队，把它看作一整份。再点黄队，看它占这样的几份。',scene,
 [['黄队 '+a+' 人','要比较的是黄队。','找比较量'],['绿队 '+b+' 人','谁在“的几分之几”前面，谁就是这里的标准。','定单位 1'],[a+' ÷ '+b+' ＝ '+frac(a,b),'比较量除以标准量。比较的结果没有人数单位。','求分率']],
 ['如果改问绿队是黄队的几分之几，要换什么？','交换比较量和标准量','不需交换','两种问法的标准量不同，所以相除的次序相反。'],[{tap:[156,147]},{tap:[156,67]}]]
})
seq('fraction-left',5,arithmetic,'一整条减去两段','分数加减混合运算 括号 连减 剩余部分 通分',[[3,4],[2,5],[4,6],[3,6]],(a,b)=>{
 const d=a*b/calc(a,b),l=d/a,r=d/b,f=frac(d-l-r,d)
 const scene=t=>text(300,31,'1 − 1/'+a+' − 1/'+b,I,28)+unitBar(60,80,480,67,d,0)+
  show(rect(60,80,480/a,67,Y,N,0)+rect(60+480/a,80,480/b,67,A,N,0),u(t))+
  show(rect(60+480*(l+r)/d,80,480*(d-l-r)/d,67,P,N,0),u(t,1))+
  each(d+1,i=>line(60+480*i/d,80,60+480*i/d,147,I,1.7))+text(300,183,'每小格是 1/'+d,G)+show(text(300,225,'蓝色是剩下的部分',B,20),u(t,1))
 return ['一根彩带先用去全长的 1/'+a+'，又用去全长的 1/'+b+'。还剩全长的几分之几？',f,'','量剩余','点彩带标出用过的两段，再点一下看剩余部分。',scene,
 [['1 ＝ '+d+'/'+d,'两次都以原来的整条为标准，先把它等分成 '+d+' 格。','统一份数'],['1/'+a+' ＋ 1/'+b+' ＝ '+frac(l+r,d),'连续减去两段，也可以先把已用的 '+l+' 格和 '+r+' 格加起来。','合并两段'],['1 − '+frac(l+r,d)+' ＝ '+f,'从一整条中去掉全部用过的份数。','看剩余']],
 ['1 − a − b 可以改写成哪一种？','1 − (a ＋ b)','1 − (a − b)','合计用掉的量，括号里面要相加。'],taps(186,109,2)]
})
seq('juice',5,relations,'兑水再喝，喝掉多少果汁','分数加减混合运算 混合液 单位1 加水',[[2],[3],[4]],b=>{
 const first=1/b,f=frac(b+1,2*b),second=frac(b-1,2*b),water=frac(1,2*b)
 const scene=t=>{
  const k=u(t),j=u(t,1),l=u(t,2),p=(1-first*k)*(1-.5*l),w=first*j*(1-.5*l)
  function cup(x,y,g,h,name){return rect(x,y,123,142,W,I,9)+rect(x+4,y+138-134*g,115,134*g,Y,N,0)+rect(x+4,y+138-134*(g+h),115,134*h,P,N,0)+text(x+62,y+166,name,I,21)}
  return text(300,22,'黄色是果汁，蓝色是水（成分示意）',I,21)+cup(41,58,p,w,'原杯')+cup(239,58,first*k,0,'第一次喝下')+cup(436,58,(1-first)*.5*l,first*.5*l,'第二次喝下')
 }
 return ['一杯纯果汁，先喝 1/'+b+' 杯，再加水至满杯，搅匀后喝掉半杯。两次共喝了多少杯纯果汁？',f,'杯','看成分','点原杯三次，先喝、加水、再喝。分别看看两次喝下的黄色部分。',scene,
 [['整杯都是果汁','右边两杯记录已经喝进去的量。色条只表示成分，实际已经搅匀。','原杯'],['第一次喝 1/'+b+' 杯','第一杯喝下的都是纯果汁。','先喝'],['还剩 '+frac(b-1,b)+' 杯果汁','补的是水，原杯里果汁的量没增加。','兑满水'],['1/'+b+' ＋ '+second+' ＝ '+f,'搅匀后喝半杯，两种成分各喝一半。第二次是 '+second+' 杯果汁和 '+water+' 杯水。','再喝一半']],
 ['第二次喝的半杯都是果汁吗？','还含有水','全是果汁','搅匀后，喝掉混合物的一半，也就喝掉其中每种成分的一半。'],taps(108,134,3)]
})
seq('call',5,reason,'队员接力，几分钟通知完','怎样通知最快 翻倍 一对一 通知问题',[[7],[15],[24],[31]],n=>{
 const k=Math.ceil(Math.log2(n+1)),scene=t=>{
  const now=Math.min(n+1,2**ix(t))
  return text(300,21,'每分钟每人能通知 1 位新队员')+each(n+1,i=>{
   const turn=i?1+Math.floor(Math.log2(i)):0
   return dot(90+(i%8)*60,64+Math.floor(i/8)*45,18,i?turn<=t+.5?A:W:Y,I,2)+text(90+(i%8)*60,64+Math.floor(i/8)*45,i?turn<=t+.5?turn:'·':'队',I,18)
  })+text(300,239,'含队长 '+now+' 人，已通知 '+(now-1)+' 位队员',G,21)
 }
 const steps=Array.from({length:k+1},(_,i)=>i?['第 '+i+' 分钟，新增 '+Math.min(2**(i-1),n+1-2**(i-1))+' 人','上一轮已有 '+2**(i-1)+' 人知道。'+(i===k?'剩下的人都收到任务了。':'每个人再通知一位，知道消息的总人数翻倍。'),'第 '+i+' 分钟']:['只有队长知道','圆中的数字表示第几分钟接到通知。接到后，从下一分钟开始帮忙通知。','准备'])
 return ['队长要通知 '+n+' 名队员，每人每分钟只能通知 1 人，收到的人下一分钟起也能帮忙。最快几分钟通知完？',k,'分钟','传消息','每点一次过 1 分钟。让已经知道消息的人都参与，直到所有圆点亮起。',scene,steps,
 ['最初知道消息的队长算在队员人数里吗？','不算','也算','去掉队长，才是已经接到通知的队员人数。'],taps(91,64,k)]
})
seq('plot',5,stats,'拖动折线图上缺的点','折线统计图 描点 连线 最高 增加最多',[[[3,8,6,9]],[[2,6,5,8]],[[4,7,5,6]]],vals=>{
 const [a,b,c,d]=vals,scene=t=>{
  const pts=[a,t,c,d],x=i=>160+i*112,y=k=>212-k*18
  return text(300,21,'四周参赛队数　'+vals.join('、')+' 支',I,22)+each(5,i=>text(89,y(i*2),i*2,I,18)+line(116,y(i*2),542,y(i*2),D,1.3))+
   each(4,i=>text(x(i),239,'第 '+(i+1)+' 周',I,19)+(i?line(x(i-1),y(pts[i-1]),x(i),y(pts[i]),B,4):'')+dot(x(i),y(pts[i]),6,B,B))+knob(x(1),y(t))
 }
 return ['四周参赛队数依次为 '+vals.join('、')+' 支。增加最多的那一周比前一周多几支？',b-a,'支','补折线','把第二周红点向上拖到 '+b+' 支。比较各周比上一周多了多少。',scene,
 [['一格 2 支','点的高度是队数。奇数要放在两条水平线的正中间。','读刻度'],[b+' − '+a+' ＝ '+(b-a),'先找相邻两周向上升得最多的线段。','看上升'],[d+' − '+c+' ＝ '+(d-c),'第三周少了。第四周虽回升，但没有第二周增加得多。','比较增量'],['最大增幅 ＝ '+(b-a)+' 支','绿线跨了 '+(b-a)+' 支，橙线跨了 '+(d-c)+' 支。第二周增加最多，第四周总数最多。','比高度差']],
 ['折线图最高点就是增加最多的一周吗？','不一定','一定','最高点看总数。增加多少要看和前一个点相比的高度差。'],drag(272,212,272,212-18*b),{kind:'chart',lab:{max:9,target:b,move:o=>o.v0+(o.y0-o.y)/18,tap:o=>(212-o.y)/18},labels:v=>'第 2 周 '+ix(v)+' 支',hints:v=>ix(v)===b?'比较上升幅度。':'先查第二周的数据，再对刻度。',draw:x=>{
   const rise=(cx,base,top,color,t)=>{
    const y=212-base*18,y2=y-(top-base)*18*t
    return show(line(cx-105,y,cx+10,y,color,2,'4 5')+line(cx,y,cx,y2,color,5)+line(cx-9,y2,cx+9,y2,color,3)+text(cx+26,(y+y2)/2,'+'+(top-base),color,19),t)
   }
   return scene(b*u(x))+rise(272,a,b,G,u(x,1))+rise(496,c,d,R,u(x,2))
 },exam:{}}]
})
seq('weigh',5,reason,'不够三等分，怎样称才稳','找次品 最少保证 次数 偏重 分组 天平',[[8],[10],[15],[28]],n=>{
 const counts=[n]
 while(counts.at(-1)>1)counts.push(Math.ceil(counts.at(-1)/3))
 const k=counts.length-1
 const heaps=i=>{let n=counts[i],v=Math.round(n/3);return [v,v,n-2*v]}
 const scene=t=>{
   let j=Math.floor(t),v=heaps(Math.min(j,k-1)),big=Math.max(...v)
   return text(300,25,'剩 '+counts[ix(t)]+' 个候选',I,24)+
   (j===k?dot(300,128,36,Y,I)+text(300,126,'1',I,31)+text(300,217,'只剩这个',G):
   each(3,i=>{
    const x=118+i*182
    return rect(x-78,66,156,128,v[i]===big?Y:P,I,9)+text(x,85,['左盘','右盘','盘外'][i],I,20)+
     each(v[i],b=>dot(x-51+b%5*26,123+Math.floor(b/5)*29,10,A,I,2))+text(x,176,v[i]+' 个',I,19)
   })+text(300,228,'按最多的那组继续找',B,21))
 }
 const steps=counts.map((v,i)=>i?[counts[i-1]+' → '+v,'上秤两组一样多，已知次品偏重。'+(v===1?'能确定是哪一个了。':'即使落在最大组，最多剩 '+v+' 个。'),'第 '+i+' 次']:['分三组','左重、右重、平衡共有三种结果，尽量让每种结果留下的候选都少。','准备分组'])
 return [n+' 个零件中只有 1 个比其他的重。天平至少称几次能保证找出来？',k,'次','分三组','逐次点黄色那组，即使每次落在最大的组里，也要能找出次品。',scene,steps,
 ['如果第一次两边平衡，接下来查哪里？','盘外','左盘','偏重的次品会让天平倾斜。平衡时，偏重的一定在盘外。'],Array.from({length:k},(_,i)=>({tap:[118+182*heaps(i).indexOf(counts[i+1]),137]}))]
})

// Grade 6. Marks on the model name the reference quantity, not just
// the numerator. The reference changes on a second comparison.
seq('decimal-part',6,arithmetic,'小数的几分之几','小数乘分数 先除后乘 化小数',[[2.4,3,4],[1.8,2,5],[3.2,5,8],[1.5,3,4]],(p,a,b)=>{
 const one=num(p/b),s=480/b,ans=num(p*a/b)
 const scene=t=>text(300,26,'整条 '+p+' 米',B,26)+unitBar(60,68,480,45,b,b,P)+
   show(each(b,i=>text(60+(i+.5)*s,136,one,I,18)),u(t))+show(unitBar(60,166,480,43,b,a*u(t,1),A),u(t,1))+show(text(300,236,'取 '+a+' 份',G,20),u(t,1))
 return ['一条布长 '+p+' 米，做靠垫用去了它的 '+a+'/'+b+'。用了多少米？',ans,'米','量布料','点蓝布，把它均分成 '+b+' 份，再点一次取 '+a+' 份。',scene,
 [[p+' × '+a+'/'+b,'总长度是小数，也能照样平均分。','找整条'],[p+' ÷ '+b+' ＝ '+one,'分母表示平均分成几份，先求每份有多长。','求一份'],[one+' × '+a+' ＝ '+ans,'取 '+a+' 份。也能把分数化成 '+num(a/b)+'，再乘 '+p+'。','取几份']],
 ['先算小数除以分母，求出什么？','一份的长度','用了的总长度','分母管分几份，分子管取几份。'],taps(170,91,2)]
})
seq('frac-law',6,arithmetic,'分数也能用分配律','分数乘法 简算 乘法分配律 去括号',[[12,3,4],[20,4,5],[18,3,6]],(n,a,b)=>{
 const l=n/a,r=n/b
 const scene=t=>text(300,28,n+' ×（1/'+a+' ＋ 1/'+b+'）',I,28)+
  each(2,i=>each(n,j=>{let x=67+j*466/n,y=84+i*72,k=i?r:l,q=i?A:Y
   return show(dot(mix(x,130+(j+(i?l:0))*33,j<k?u(t,1):0),mix(y,155,u(t,1)),10,j<k?q:P,I,1.5),j<k?1:1-u(t,1))}))+
  show(text(300,211,t<1.5?'每一项都乘 '+n:'把两段合在一起',G),u(t))
 return ['怎样简便地算 '+n+' ×（1/'+a+' ＋ 1/'+b+'）？写出得数。',l+r,'','拆括号','点两排圆点，分别数出相应份数，再点一次把两部分合并。',scene,
 [[n+' ×（1/'+a+' ＋ 1/'+b+'）','把每排 '+n+' 个点看作整体。','先看整体'],[n+' ÷ '+a+' ＋ '+n+' ÷ '+b,'括号里的两项都乘 '+n+'。这里分母都能整除它。','分开算'],[l+' ＋ '+r+' ＝ '+(l+r),'两段的数量再相加。','再相加']],
 ['分配时，只乘括号里的第一项行吗？','两项都要乘','可以','同一个总量分别取两种分率，因此两个分数都要乘总量。'],taps(129,84,2)]
})
seq('chain',6,relations,'一部分里面再取几分之几','分数连乘 连续分率 单位1 中间量',[[48,2,3,1,4],[60,3,5,2,3],[80,3,4,2,5]],(n,a,b,c,d)=>{
 const first=n*a/b,ans=first*c/d,w=460*a/b
 const scene=t=>text(300,25,'一共 '+n+' 盆',I,24)+unitBar(70,57,460,44,b,a*u(t),Y)+
  show(line(70,102,70,156,G,2,'6 5')+line(70+w,102,70+w,156,G,2,'6 5')+text(70+w/2,131,first+' 盆花',I,21)+
   unitBar(70,158,w,43,d,c*u(t,1),A),u(t))+show(text(300,232,'再取花的 '+c+'/'+d,G),u(t,1))
 return ['有 '+n+' 盆植物，其中 '+a+'/'+b+' 是花。花里有 '+c+'/'+d+' 是月季。月季有多少盆？',ans,'盆','换整体','先点上条选出花，再点下条，从花里选出月季。',scene,
  [['整体是 '+n+' 盆','第一步的分率对应全部植物。','看总量'],[n+' × '+a+'/'+b+' ＝ '+first,'黄色部分是所有花，接着把这段看成新的整体。','取第一段'],[first+' × '+c+'/'+d+' ＝ '+ans,'只把黄色这段再平均分，绿色部分才是月季。','再取一段']],
  ['第二个分率是相对于谁的？','所有花','所有植物','两个分率的整体不同。第二次选的范围已经缩小了。'],[{tap:[157,81]},{tap:[142,178]}]]
})
seq('change',6,relations,'比原来少几分之几，怎么算','分数增减 已知结果求原数 逆向 数量关系',[[40,1,4,1,0],[60,2,5,-1,0],[36,1,3,-1,1],[80,1,5,-1,1]],(n,a,b,sign,back)=>{
 const out=n*(b+sign*a)/b,q=sign>0?'多':'少',p=a+'/'+b,w=420/Math.max(b,b+sign*a),f=frac(b+sign*a,b)
 const scene=t=>text(64,62,'原来')+text(64,150,'现在')+unitBar(124,39,b*w,46,b,b,P)+
   show(unitBar(124,128,w*(b+sign*a),45,b+sign*a,b+sign*a,A),u(t))+
   show(line(124+w*(sign>0?b:b-a),107,124+w*(sign>0?b+a:b),107,R,7)+text(300,217,'现在是原来的 '+f,G),u(t,1))
 return [(back?'现在有 '+out:'原来有 '+n)+' 本书，现在比原来'+q+' '+p+'。'+(back?'原来有多少本？':'现在有多少本？'),back?n:out,'本','找原量','点原条画出现在的数量。再点一次，比较相差几格。',scene,
 [['原量是 '+b+' 份','“比原来”表示分数对应的是原来的量。','找标准'],['1 '+(sign>0?'＋':'−')+' '+p+' ＝ '+f,'先判断现在的数量相当于原来的几分之几。','合并份数'],[back?out+' ÷ '+f+' ＝ '+n:n+' × '+f+' ＝ '+out,back?'知道变化后的数量，要除以它占原量的分率。':'原量已知，直接乘对应分率。','辨乘除']],
 ['比原来少四分之一，还剩原来的多少？','3/4','1/4','“少了”只指相差的那部分。把它从一整个原量中去掉，才得到剩下的量。'],[{tap:[181,64]},{tap:[176,149]}]]
})
seq('hour',6,arithmetic,'不到一小时，怎么求每小时','除以一个分数 倒数 统一时间 路程 速度',[[6,2,3],[12,3,4],[10,2,5],[15,3,5]],(s,a,b)=>{
 const l=460/b,part=s/a
 const scene=t=>text(300,28,'每小格表示 1/'+b+' 小时',I,23)+unitBar(70,59,460,52,b,a,Y)+
  text(70+l*a/2,134,s+' 千米',I,23)+each(b,i=>show(rect(70+i*l,159,l,45,i<a?A:P,I,2)+text(70+(i+.5)*l,181,part),u(t,i<a?0:1)))+show(text(300,232,'补成 1 小时',G),u(t,1))
 return ['按同样速度，骑车 '+a+'/'+b+' 小时走 '+s+' 千米。平均每小时多少千米？',part*b,'千米','补够一小时','点黄色时间条，求一格的路程。再点一下补够一小时。',scene,
 [[s+' ÷ '+a+'/'+b,'一小时里有 '+b+' 格，已知的是其中 '+a+' 格。','看时间'],[s+' ÷ '+a+' ＝ '+part,'先除以分子，求出每小格时间能走多少千米。','求一格'],[s+' × '+b+'/'+a+' ＝ '+part*b,'再乘分母才满一小时。先除以 '+a+' 再乘 '+b+'，相当于乘原分数的倒数。','满一小时']],
 ['把已有的路程除以分子，算出的是？','一个小格的路程','一小时的路程','总路程先平均分给已走的几格，再把一小时的格数补齐。'],taps(163,79,2)]
})
seq('split-sum',6,relations,'知道总分，怎么分上下半场','分数除法 和倍 两个未知数 比 份数',[[2,3,8],[3,5,6],[1,2,12],[3,4,7]],(a,b,k)=>{
 const n=(a+b)*k,l=462/(a+b)
 const scene=t=>text(300,22,'两场合计 '+n+' 分')+text(63,83,'上场',B,20)+text(63,161,'下场',G,20)+
  unitBar(104,61,b*l,44,b,b,P)+unitBar(104+l*b*u(t,1),139-78*u(t,1),a*l,44,a,a,A)+
  show(text(300,219,t>1.6?'合起来 '+(a+b)+' 份':'上半场分成 '+b+' 份，下半场占 '+a+' 份',I,21),u(t))
 return ['一场比赛共得 '+n+' 分，下半场得分是上半场的 '+a+'/'+b+'。上半场得了几分？',b*k,'分','拼两段','点下半场看两段各有几份，再点一次把上下两段接成总分。',scene,
 [['下半场是上半场的 '+a+'/'+b,'把上半场当标准，分成等长的 '+b+' 份。','定标准'],[n+' ÷ '+(a+b)+' ＝ '+k,'上下半场一共 '+(a+b)+' 份，先求每份的分数。','求一份'],[k+' × '+b+' ＝ '+k*b,'上半场是 '+b+' 份，下半场 '+k*a+' 分，相加和总分相等。','还原上半场']],
 ['分母表示哪一段的份数？','上半场','上下半场合计','“下半场是上半场的”把上半场当作单位一。'],taps(134,159,2)]
})
seq('ratio-part',6,relations,'比里有分数或小数','化简比 小数比 分数比 同乘公分母',[[1,3,1,2,0],[2,5,3,4,0],[2,10,6,10,1],[3,10,4,10,1]],(a,b,c,d,dec)=>{
 const k=b*d/calc(b,d),l=k*a/b,r=k*c/d,g=calc(l,r),L=l/g,H=r/g,expr=(dec?a/b:a+'/'+b)+' ∶ '+(dec?c/d:c+'/'+d),ans=L+' ∶ '+H
 const scene=t=>text(300,28,'原来的比　'+expr,I,25)+each(2,i=>{
   let j=i?r:l
   return unitBar(64,75+i*76,392,43,t<.5?(i?d:b):t<1.5?k:k/g,(t<.5?(i?c:a):t<1.5?j:j/g),i?A:P)+show(text(509,96+76*i,ix(mix(j,j/g,u(t,1))),I,24),u(t))
 })+text(300,229,t<.5?'两条一样长':t<1.5?'两项同时乘 '+k:'同除以 '+g,G,20)
 return ['把 '+expr+' 化成最简单的整数比。',ans,'','化整数比','点两条带，换成相同小格。再点一次，看还能不能同时约小。',scene,
 [[expr,'比的两项先换成整数。'],[l+' ∶ '+r,'前后两项同时乘 '+k+'，比值没有变。'],[ans,'整数比再同时除以最大公因数 '+g+'。']].map((s,i)=>[...s,['读原比','同乘','化简'][i]]),
 ['两项同时乘同一个正数，比值改变吗？','不变','改变','比值是前项除以后项，两项扩大同样的倍数，商不变。'],taps(157,94,2),{choices:[ans,H+' ∶ '+L,L+' ∶ '+(H+1)]}]
})
seq('allocate3',6,relations,'三组按人数比分任务','按比分配 连比 三项比 分份',[[2,3,4,6],[3,4,5,4],[2,4,3,8]],(a,b,c,x)=>{
 const n=a+b+c,q=n*x,w=480/n
 const scene=t=>text(300,29,'共 '+q+' 张，人数比 '+a+' ∶ '+b+' ∶ '+c)+each(n,i=>{
  let j=i<a?0:i<a+b?1:2
  return rect(50+i*w+j*10,83,w-3,58,[P,Y,A][j],I)+show(text(50+i*w+j*10+w/2,112,x,G),u(t,1))
 })+show(text(300,195,'总份数是 '+n,I,24),u(t))
 return ['甲、乙、丙三组人数比为 '+a+' ∶ '+b+' ∶ '+c+'，按人数分 '+q+' 张贴纸，乙组应得几张？',b*x,'张','分三组','点色块，把三组份数合计，再点一次平均分贴纸。',scene,
 [[a+' ＋ '+b+' ＋ '+c+' ＝ '+n,'比的三项都计入总份数。','合份数'],[q+' ÷ '+n+' ＝ '+x,'每一小份分到的贴纸一样多。','均分'],[x+' × '+b+' ＝ '+x*b,'乙组是中间黄色的 '+b+' 份。','选乙组']],
 ['要直接乘一个分数求乙组，这个分数的分母取什么？','三组总份数','乙组份数','先把三项比相加，再用对应的那一项作分子。'],taps(175,111,2)]
})

seq('route',6,geo,'原路返回，方向怎么变','位置与方向 路线 相对 东偏北 西偏南 距离',[[30,3,4],[45,4,3],[30,5,3]],(angle,p1,p2)=>{
 const r=angle*PI/180,z=[95,203],a=[95+p1*50,203],b=[a[0]+50*p2*Math.cos(r),203-50*p2*Math.sin(r)]
 const scene=t=>{
   const [f,to]=[[z,a],[a,b],[b,a],[a,z]][Math.min(3,Math.floor(t))],v=t>=4?1:t%1,at=[mix(f[0],to[0],v),mix(f[1],to[1],v)]
   return text(79,29,'北 ↑',B,23)+line(...z,...a,D,6)+line(...a,...b,D,6)+line(...a,b[0]+24,a[1],D,2,'5 5')+line(...b,a[0]-10,b[1],D,2,'5 5')+
    text(95,233,'家',I,21)+text(a[0],233,'路口',I,21)+text(b[0],b[1]-24,'图书馆',I,21)+text((95+a[0])/2,177,p1+' km',B,20)+
    text((a[0]+b[0])/2+60,(a[1]+b[1])/2+12,p2+' km',B,20)+text(291,27,['正东','东偏北 ','西偏南 ','正西'][Math.min(3,Math.floor(t))]+(t>=1&&t<3?angle+'°':''),G,23)+
    line(...f,...at,G,5)+dot(...at,12,Y,R,4)
 }
 const ans='西偏南 '+angle+'°'
 return ['从家向东走 '+p1+' 千米到路口，再沿东偏北 '+angle+'° 走 '+p2+' 千米到图书馆。原路返回时，从图书馆到路口往哪个方向走？',ans,'','走来回','点路线四次，先去图书馆，再原路走回来。留意每一段的起点。',scene,
  [['从家出发','先往正东走到路口。','起点'],['走了 '+p1+' 千米','现在从路口的正东方向向北偏。','换起点'],['到达图书馆','返回时用图书馆作观察点，先找正西。','开始返回'],[ans,'原来东、北两个方向分别换成西、南，偏角和距离都没变。','回到路口'],['再走正西方向','回家的第二段是出门时的第一段反过来走。','回家']],
  ['换成反过来的方向，偏角会怎样？','大小不变','增加 90°','东西方向线互相平行，从相反的方向量回去，偏角相同。'],taps(a[0],203,4),{choices:[ans,'西偏北 '+angle+'°','东偏南 '+angle+'°'],kind:'shape'}]
})
seq('arc',6,geo,'半圆弧长和半圆周长','圆的周长 半圆 直径 半个圆 靠墙围栏',[[4,0],[5,1],[8,0],[6,1]],(r,wall)=>{
 const C=num(3.14*r),ans=num(C+(wall?0:2*r))
 const scene=t=>{
   const arc=Math.PI*u(t),points=Array.from({length:41},(_,i)=>[300-156*Math.cos(i*arc/40),194-156*Math.sin(i*arc/40)])
   return '<path d="M144 194 A156 156 0 0 1 456 194 Z" fill="'+P+'" stroke="'+I+'" stroke-width="3"/>'+
    line(300,194,300,38,D,3,'4 6')+text(369,126,'半径 '+r,B,22)+
    '<polyline points="'+points.join(' ')+'" fill="none" stroke="'+G+'" stroke-width="7"/>'+
    line(144,194,456,194,wall?I:D,wall?9:3)+
    (wall?'':show(line(456,194,456-312*u(t,1),194,R,7),u(t,1)))+
    text(300,231,wall?'靠墙，不装栏杆':'底边也要装栏杆',wall?I:R,22)+dot(...points[40],10,Y,G)
 }
 return ['一个半圆形花坛半径 '+r+' 米，'+(wall?'直径一边靠墙，只沿弧装栏杆':'四周都装栏杆')+'。需要多少米栏杆？π 取 3.14。',ans,'米','绕半圆','点半圆沿弧走。再点一次，判断下面的直边要不要算。',scene,
  [['先找弧和直边','一个半圆的边界由一段弧和一条直径组成。','看边界'],['3.14 × '+r+' ＝ '+C,'半圆弧长是整圆周长的一半。','量弧长'],[wall?'只需 '+C+' 米':C+' ＋ '+2*r+' ＝ '+ans,wall?'直径一侧靠墙，题目只要弧上的栏杆。':'底边也要围，别漏掉一条直径。','算用料']],
  ['半圆的周长就是整圆周长的一半吗？','还要加直径','正好一半','半圆弧只是曲线部分，半圆周长还包括直边。'],taps(264,110,2)]
})
seq('percent-of',6,relations,'百分数还原成人数','百分率 求一个数的百分之几 整体 实际数量',[[200,35],[400,15],[300,42]],(n,p)=>{
 const scene=t=>each(100,i=>rect(57+(i%10)*21,25+Math.floor(i/10)*21,20,20,i<p*u(t)?A:W,B,2,1.3))+
  text(422,43,'全校 '+n+' 人',I,23)+text(422,90,'参加 '+p+'%',G,23)+show(text(422,146,'1 格代表 '+n/100+' 人',I,22),u(t))+
  show(text(422,199,p+' 格共 '+n*p/100+' 人',G,23),u(t,1))
 return ['全校 '+n+' 人，参加运动会的人占 '+p+'%。参加的有多少人？',n*p/100,'人','还原人数','点百格图，先看要涂几格，再点一次把格数换成人数。',scene,
  [['全体是 100%','一百个小格表示全校。','看总数'],[n+' ÷ 100 ＝ '+n/100,'一格等于全体的百分之一。','算一格'],[n/100+' × '+p+' ＝ '+n*p/100,'用每格对应的人数乘格数，也可以直接用总人数乘百分比。','算人数']],
  ['两个学校参加比例一样，人数就相同吗？','还要看总人数','一定相同','总人数不同，每一格代表的人数也不同。'],taps(132,91,2)]
})
seq('double',6,relations,'先降再涨，回到原价了吗','百分数 连续变化 先降再涨 折上折 连续打折',[[20,20],[10,10],[20,-10],[30,-20]],(a,b)=>{
 const m=100-a,n=num(m*(1+b/100)),s=b>0?'涨':'降'
 const scene=t=>each(3,i=>{
  const h=[100,m,n][i],y=51+78*i
  return show(text(71,y,['原价','第一次','第二次'][i],I,20)+rect(127,y-20,h*3.6,40,[P,Y,A][i],I,2)+text(544,y,h+' 元',G,21),1+t-i)
 })+line(487,23,487,236,B,2,'6 6')
 return ['原价 100 元，先降 '+a+'%，再按新价格'+s+Math.abs(b)+'%。最后比原价便宜百分之几？',num(100-n),'%','换价格','点原价，先降一次。再点黄色条，用新价格计算第二次变化。',scene,
 [['原价看作 100%','蓝色虚线表示原价。','原价'],['100 × '+m+'% ＝ '+m,'第一次按原价降。','先降价'],[m+' × '+(100+b)+'% ＝ '+n,'这一次以 '+m+' 元为起点。最后少了 '+num(100-n)+' 元，再除以原价，得到 '+num(100-n)+'%。','再'+s+'价']],
 ['两次变化的百分率可以直接相加减吗？','不能','可以','第二次以第一次变动后的价钱为整体，前后的标准不同。'],[{tap:[276,45]},{tap:[238,128]}]]
})
seq('base-change',6,relations,'从今年的量反推去年','成数 增产 减少 百分数 已知现量求原量 单位1',[[80,2],[120,-3],[150,1],[200,-2]],(a,d)=>{
 const n=a*(10+d)/10,s=d>0?'增':'减',w=420/Math.max(10,10+d)
 const scene=t=>text(64,65,'去年')+text(64,150,'今年')+unitBar(120,129,w*(10+d),43,10+d,10+d,A)+
  show(unitBar(120,44,10*w,43,10,10,P),u(t))+text(300,206,'今年 '+n+' 吨',G,21)+show(text(300,237,'每份 '+a/10+' 吨',B,21),u(t,1))
 return ['果园今年收 '+n+' 吨，比去年'+s+'产 '+Math.abs(d)+' 成。去年收多少吨？',a,'吨','倒推去年','点今年的绿条，找出去年对应的十份。再点一次看每份多重。',scene,
  [[s+'产 '+Math.abs(d)+' 成','一成是十分之一。改变的份数按去年算。','找去年'],['今年有 '+(10+d)+' 份','去年是十份，今年比去年'+(d>0?'多':'少')+Math.abs(d)+' 份。','找对应份数'],[n+' ÷ '+(10+d)*10+'% ＝ '+a,'先求一份，再乘十。也可以用今年的数量除以它占去年的百分率。','还原十份']],
  ['今年比去年减产两成，今年是去年的多少？','80%','20%','减少的是原来的百分之二十，剩下百分之八十。'],taps(247,144,2)]
})
seq('pie',6,stats,'把统计表补成一整个圆','扇形统计图 百分比 圆心角 数据与图表',[[40,10,14],[50,20,15],[60,15,30]],(n,a,b)=>{
 const p=100*a/n,q=100*b/n,r=100-p-q
 function arc(start,len,c){
  const point=k=>[159+101*Math.sin(k*PI/50),129-101*Math.cos(k*PI/50)]
  if(len<=0)return ''
  return '<path d="M159 129 L'+point(start)+' A101 101 0 '+(len>50?1:0)+' 1 '+point(start+len)+' Z" fill="'+c+'" stroke="'+I+'" stroke-width="2"/>'
 }
 const scene=t=>dot(159,129,101,W,I)+arc(0,p,Y)+arc(p,q*u(t),A)+arc(p+q,r*u(t,1),P)+
   text(426,28,'全班 '+n+' 人',I,23)+each(3,i=>rect(306,72+i*59,24,24,[Y,A,P][i],I)+text(445,85+i*59,['跳绳 '+a+' 人','乒乓球 '+b+' 人','其他 '+(n-a-b)+' 人'][i]+(i<=t?'　'+[p,q,r][i]+'%':''),I,21))
 return ['全班 '+n+' 人，只选一项。选跳绳 '+a+' 人、乒乓球 '+b+' 人，其他项目占百分之几？',r,'%','补扇形','点绿色图例，把第二组放进圆里，再点蓝色图例补齐。',scene,
  [[a+' ÷ '+n+' ＝ '+p+'%','整个圆表示全班。黄色扇形表示跳绳。','跳绳'],[b+' ÷ '+n+' ＝ '+q+'%','第二项也用全班人数作分母。','乒乓球'],['100% − '+p+'% − '+q+'% ＝ '+r+'%','每人只选一项，不会重复。三部分相加正好是百分之百。','剩余']],
  ['整圆代表哪一组？','全班所有人','人数最多那组','每个扇形代表一部分，所有扇形合成整体。'],[{tap:[319,143]},{tap:[319,201]}]]
})
seq('pascal',6,reason,'杨辉三角，下面的数从哪来','数与形 杨辉三角 数字规律',[[4,2],[5,2],[6,3]],(r,j)=>{
 function cell(i,k){return k===0||k===i?1:cell(i-1,k-1)+cell(i-1,k)}
 const x=(i,k)=>300+60*(k-i/2),y=i=>24+35*i,a=cell(r-1,j-1),b=cell(r-1,j)
 const scene=t=>show(each(2,k=>line(x(r-1,j-1+k),y(r-1),x(r,j),y(r),R,4)),u(t))+
  each(r+1,i=>each(i+1,k=>{
  let main=i===r&&k===j,h=i===r-1&&(k===j-1||k===j)
  return rect(x(i,k)-22,y(i)-15,44,30,main?Y:h&&t>.4?A:P,I,8,1.4)+text(x(i,k),y(i),main&&t<1.7?'?':cell(i,k),I,20)
 }))
 return ['第 '+(r+1)+' 行从左数第 '+(j+1)+' 个黄色格填几？',a+b,'','找上一行','点问号，找出它左上和右上两个数，再点一次验算。',scene,
  [['两边都是 1','从上往下看，先看每行最左和最右的数。','看两端'],['看 '+a+' 和 '+b,'中间的每个数来自上一行斜上方的两个数。','连两格'],[a+' ＋ '+b+' ＝ '+(a+b),'用同样的方法，还能继续写下一行。','填数字']],
  ['中间的数该看哪里？','上一行相邻两数','同一行左右两数','从上往下相加，边上始终是 1。'],taps(x(r,j),y(r),2)]
})

seq('weighted',6,stats,'两组人数不同，怎样求平均','平均数 按人数 分组统计 总量 频数',[[3,4,2,9],[2,6,4,3],[3,8,1,4]],(a,b,c,d)=>{
 const n=a+c,s=a*b+c*d,h=s/n,w=480/n,scene=t=>{
  const k=u(t),l=u(t,1)
  return text(300,22,'每柱代表一人，单位是本')+each(n,i=>{
   const x=60+(i+.5)*w,y=i<a?b:d,p=mix(y,h,l)
   return rect(x-24,212-p*15,48,p*15,i<a?P:A,I,2)+text(x,194-p*15,+p.toFixed(1),I,20)
  })+line(56,212,544,212,I)+show(line(56,212-h*15,544,212-h*15,R,3,'6 5'),l)+
  text(300,239,k<.5?'甲组 '+a+' 人，乙组 '+c+' 人':'两组合计 '+n+' 人，共 '+s+' 本',I,20)
 }
 return ['甲组 '+a+' 人每人读 '+b+' 本，乙组 '+c+' 人每人读 '+d+' 本。两组同学平均每人读几本？',h,'本','移多补少','点柱子先合计人数和本数。再点一次，把每人的柱子补到一样高。',scene,
  [['一人一柱','每个人读的本数，和该组人数都要考虑。','读图'],[a+' × '+b+' ＋ '+c+' × '+d+' ＝ '+s,'用每组人数乘每人读书量，再加起来。','算总数'],[s+' ÷ '+n+' ＝ '+h,'总本数除以总人数。就像把所有书重新平均分给每个人。','求平均']],
  ['可以把两组的平均数加起来除以 2 吗？','人数不同不能直接算','总是能','两组人数不同，组内每个人都需要计入。同样高的两柱表示两人，不能只算一个。'],taps(125,171,2)]
})
seq('travel',6,reason,'往返里程和出行减排','综合实践 绿色出行 碳排放 单程 往返 路程',[[3,5,120],[4,6,100],[5,4,150]],(s,d,c)=>{
 const dist=s*2*d,out=dist*c/1000
 const scene=t=>{
   const x=90+420*(u(t)-u(t,1))
   return text(300,21,'单程 '+s+' 千米')+text(86,63,'家')+text(511,63,'学校')+
    line(90,98,510,98,D,6)+line(90,134,510,134,D,6)+line(90,98,90+420*u(t),98,B,6)+line(510,134,510-420*u(t,1),134,G,6)+dot(x,98+36*u(t,1),13,Y,I)+
    each(d,i=>rect(103+68*i,166,57,38,t>=2&&i<(1+(d-1)*u(t,2))?A:W,I,5)+text(132+68*i,185,'日'+(i+1),I,18))+
    text(300,234,'题设每千米少排 '+c+' 克',G,21)
 }
 return ['上学单程 '+s+' 千米，连续 '+d+' 天往返各一次。假设每千米比原来少排 '+c+' 克二氧化碳，共少排多少千克？',out,'千克','走往返','点路线看去程和回程，再点日期，累计 '+d+' 天。',scene,
  [['先数每天的趟数','一天去一次、回一次。题中给的系数只用于这道题的估算。','看单程'],['去程 '+s+' 千米','只算去程会漏掉回来的路。','去学校'],[s+' × 2 ＝ '+2*s,'每天的往返里程要算两趟。','回家'],[dist+' × '+c+' ÷ 1000 ＝ '+out,d+' 天一共 '+dist+' 千米。乘每千米减少的克数，再除以一千换成千克。','累计']],
  ['系数单位是克，最后换成千克该怎样？','除以 1000','乘 1000','1 千克等于 1000 克，换成较大的单位，数值要缩小。'],[{tap:[220,98]},{tap:[224,134]},{tap:[152,178]}]]
})
seq('trip',6,reason,'算旅行账，几天住几晚','综合实践 北京之旅 日程 预算 住宿 往返',[[3,3,80,220],[2,4,110,190],[3,2,65,260]],(n,d,p,r)=>{
 const ticket=n*2*p,bed=(d-1)*r
 const scene=t=>text(300,26,n+' 人出游 '+d+' 天，共住一间')+each(d,i=>{
  let w=456/d
  return rect(72+w*i,63,w-5,58,P,I,8)+text(70+w*(i+.5),92,'第'+(i+1)+'天',I,20)+
    (i?rect(31+w*i,138,82,36,A,G,6)+text(72+w*i,156,'一晚',G,19):'')
 })+show(text(161,213,'车票 '+ticket+' 元',B,21),u(t))+show(text(436,213,'房费 '+bed+' 元',G,21),u(t,1))
 return [n+' 人出游 '+d+' 天，首日出发、末日返回。车票每人单程 '+p+' 元，共住一间房，每晚 '+r+' 元。车票和房费共多少元？',bed+ticket,'元','列行程','点日程算全家的往返车票，再点两天之间的绿格，数清住几晚。',scene,
  [[d+' 天住 '+(d-1)+' 晚','最后一天回家，不需要再付一晚房费。','排日程'],[p+' × '+n+' × 2 ＝ '+ticket,'单程票按人数算，往返还要乘二。','算车票'],[ticket+' ＋ '+r+' × '+(d-1)+' ＝ '+(bed+ticket),'一家人共住一间，房费按房间数和夜数算。','加房费']],
  ['三人住同一个房间，单晚房价要乘 3 吗？','不用','要乘','车票按人次，房价按房间和住宿夜数。'],[{tap:[123,90]},{tap:[72+456/d,152]}]]
})
})();
