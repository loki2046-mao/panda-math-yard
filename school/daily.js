// Hands-on stations for time intervals, money, statistics and reasoning.
// Discrete sets (e.g. which pieces have been sorted) animate each piece
// independently, without playing through unrelated selections.
function daily(id,m,args){
 const [a,b,d,h]=args,I='#222451',R='#d74425',B='#343fcb',P='#e1e6ff',Y='#ffdd62',G='#087a67',W='#fffdf6',A='#b5e9d9'
 const rnd=Math.round,cl=(v,k=1,l=0)=>Math.max(l,Math.min(k,v)),abs=Math.abs,lerp=(x,y,p)=>x+(y-x)*p
 const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const t=(x,y,v,c=I,s=23)=>'<text x="'+x+'" y="'+(y+s*.33)+'" fill="'+c+'" text-anchor="middle" font-weight="660" font-size="'+s+'">'+v+'</text>'
 const rect=(x,y,w,k,c=P,s='none',r=7)=>'<rect x="'+x+'" y="'+y+'" rx="'+r+'" width="'+w+'" height="'+k+'" fill="'+c+'" stroke="'+s+'" stroke-width="2.5"/>'
 const dot=(x,y,r,c=Y,s=I)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="2.5"/>'
 const line=(x,y,X,Z,c=I,w=3)=>'<path d="M'+x+' '+y+'L'+X+' '+Z+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>'
 const hit=(key,s)=>'<g data-hit="'+key+'">'+s+'</g>',show=(v,s)=>'<g opacity="'+cl(v)+'">'+s+'</g>'
 const dx=w=>o=>o.v0+(o.x-o.x0)/w,up=w=>o=>o.v0+(o.y0-o.y)/w
 const pointer=(x,y)=>dot(x,y,13,Y,I)+dot(x,y,4,I)
 const btns=(a,b,k=1)=>[[a,v=>v-k],[b,v=>v+k]]
 const kind=['bars','pairbar','pie','line','twolines','table','choose-chart','icons','groups','sort','mean','tally'].includes(id)?'chart':['seconds','coins','moneychange','pay','kg','ton','month','leap','tier','balance','boxes','weekday'].includes(id)?'life':'logic'
 m.kind=kind
 function explain(ask,yes,no,why){
   const options=[String(yes),String(no)]
   if((id.length+ask.length)%2)options.reverse()
   m.insight=why;m.checkpoint={ask,choices:options,answer:String(yes),why}
 }
 const build=(goal,max,target,draw,label,hint,move,tap,opt={})=>{
   m.lab={goal,min:0,max,init:0,step:1,draw,label,hint,solved:v=>v===target,move,tap,...opt}
   const result={
    seconds:'共 '+m.a+' 秒',kg:'合起来是 '+m.a+' 克',coins:'合起来是 '+m.a+' 角',moneychange:'合起来是 '+m.a+' 分',
    pay:'付出 '+b+' 元，找回 '+m.a+' 元',table:'两场合计 '+m.a+' 分',pairbar:'周二多借 '+m.a+' 本',
    mean:'每人 '+m.a+' 块',line:'升高 '+m.a+' ℃',twolines:'甲地高 '+m.a+' ℃',
    logic:'小秋选了'+m.a,leap:'二月有 '+m.a+' 天',month:a+' 月有 '+m.a+' 天',
    pie:'故事书 '+m.a+' 本',tally:'记录了 '+m.a+' 人',icons:'一共 '+m.a+' 票',
    parallel:'最快 '+m.a+' 分钟',cakes:'最少 '+m.a+' 分钟',weekday:'这一天是'+m.a
   }[id]
   if(result){
    m.lab.label=v=>m.lab.solved(v)?result:label(v)
    m.lab.practiceLabel=v=>m.lab.solved(v)?'看图想一想，再作答':label(v)
   }
   return m
 }
 const map=(o,from,w,n)=>cl(Math.floor((o.x-from)/w)+1,n,1)
 const focus=(x,y,w,z,v,i)=>show(1-abs(v-i),rect(x,y,w,z,'#ffdd622c',R))
 const zone=(x,y,w,k)=>o=>o.x>=x&&o.x<=x+w&&o.y>=y&&o.y<=y+k
 function select(goal,labels,correct,draw,pick,feedback,settings={}){
   const actions=labels.map((v,i)=>[String(v),i+1])
   return build(goal,labels.length,correct+1,draw,v=>v?String(labels[v-1]):'点图试一试',v=>v?feedback(v-1):'选中后，看看图里哪里变了。',pick,pick,
     {buttons:actions,hideRange:true,discrete:true,card:true,begin:zone(12,10,575,237),...settings})
 }
 const has=(v,i)=>(rnd(v)>>i)&1,count=v=>rnd(v).toString(2).split('1').length-1
 const blend=(v,i,z)=>z?lerp(has(z.a,i),has(z.b,i),z.t):has(v,i)
 function setOf(goal,n,want,draw,label,hint,filter=()=>true,drop=()=>true){
   const toggle=o=>filter(+o.tag)?o.v0^(1<<+o.tag):o.v0
   const op=i=>['第 '+(i+1)+' 个',v=>filter(i)?v^(1<<i):v]
   return build(goal,(1<<n)-1,want,draw,label,hint,o=>o.v0,toggle,{hideRange:true,discrete:true,
    begin:o=>o.tag!=='',end:o=>drop(o)?toggle(o):o.v0,
    buttons:n<=5?Array.from({length:n},(_,i)=>op(i)):[],tab:'分一分'})
 }
 if(id==='seconds'){
   explain('秒数到 60 时，下一步怎么记？','换成 1 分','还差 40 秒才到 1 分','一分钟只有 60 秒。把每个整分钟先换成一排 60 秒，最后那排不足 60 秒，单独加进去。')
   const end=a*60+b
   const pick=o=>cl(Math.floor((o.y-8)/48),a)*60+cl((o.x-57)/6,60)
   const pull=o=>{
    const row=cl(Math.floor((o.y0-8)/48),a),x=57+6*cl(o.v0-60*row,60)
    return Math.abs(o.x0-x)<20&&Math.abs(o.y-o.y0)<24?row*60+cl((o.x-o.x0+x-57)/6,60):pick(o)
   }
   return build('沿着每行向右拖，装满 '+a+' 行，再多走 '+b+' 秒。',60*(a+1),end,
     v=>many(a+1,i=>{
      const k=cl(v-i*60,60),y=11+i*48
      return rect(57,y,360,35,P)+rect(57,y,k*6,35,i===a?R:B)+many(5,j=>line(117+j*60,y,117+j*60,y+35,W,2))+t(500,y+17,k>=60?'1 分':rnd(k)+' 秒')+(i===Math.min(a,Math.floor(v/60))?pointer(57+6*k,y+17):'')
     }),v=>Math.floor(v/60)+' 分 '+v%60+' 秒',v=>v===end?'一行是 6 个 10 秒。余下的零头放在最后。':v>end?'多走了一些，向左拨。':'每小段 10 秒，每行 60 秒。',pull,pick,{tab:'计一计',buttons:[['退 1 分',v=>v<60?v:v-60],['走 1 分',v=>v+60>60*(a+1)?v:v+60]]})
 }
 if(id==='month'||id==='leap'){
    const month=id==='month',days=[31,28,31,30,31,30,31,31,30,31,30,31]
    if(month){
      explain('7 月是大月，8 月一定是小月吗？','不一定，8 月也是大月','一定，一大一小轮换','7 月、8 月连着都是 31 天。再看二月，它单独占一类，不能靠单双月猜。')
      const pick=o=>cl(Math.floor((o.y-21)/104),1)*6+map(o,27,91,6)
      return select('点月份翻开月历卡。试试 7 月和 8 月，再找题目里的月份。',days.map((_,i)=>(i+1)+' 月'),a-1,
       v=>many(12,i=>{const x=27+91*(i%6),y=19+106*Math.floor(i/6),p=cl(1-abs(v-i-1))
         return rect(x,y,82,91,P,I)+rect(x,y,82,32,p>.5?Y:'#b9c5fa')+t(x+41,y+16,(i+1)+' 月',I,20)+show(1-p,t(x+41,y+62,'？',B,27))+show(p,t(x+41,y+65-6*p,days[i]+' 天',G,22))}),
       pick,i=>'2025 年 '+(i+1)+' 月有 '+days[i]+' 天。'+(i+1===a?'找到了！':i===1?'二月要单独看。':'再找 '+a+' 月。'),{buttons:[],hideRange:false,tab:'翻月历'})
    }
    const k=a%100?4:400
    explain('1900 能被 4 整除，为什么仍是平年？','整百年要再检查 400','凡是整百年都算平年','把公历年份看作一个数。整百年要被 400 整除才算闰年，所以 1900 是平年，2000 是闰年。')
    return select('先判断年份，再点一种检验办法。检查月历会不会多出第 29 天。',['检验 ÷ 4','检验 ÷ 400'],k===4?0:1,v=>{
      const j=rnd(v),q=j===2?400:4,valid=q===k,extra=j&&valid&&a%q===0
      return many(29,i=>show(i===28?(extra?1:0):1,rect(17+i%7*47,20+Math.floor(i/7)*45,42,41,i===28?Y:P)+t(38+i%7*47,41+Math.floor(i/7)*45,i+1,I,21)))+t(468,40,a+' 年二月')+many(2,i=>rect(388,70+i*59,165,47,j===i+1?Y:P,B)+t(470,94+i*59,'÷ '+(i?400:4)))+(j?t(470,217,!valid?'再检查年份':a%q?'余 '+a%q:'刚好整除',valid?G:R):'')
     },o=>o.y<121?1:2,i=>(i?400:4)===k?'检验方法对了。'+(a%k?'有余数，不补第 29 天。':'恰好整除，要补上第 29 天。'):'除数选错了。'+(k===400?'整百年要看 400。':'普通年份先看 4。'),{tab:'查年份',begin:zone(385,65,175,116)})
 }
 if(id==='weekday'){
    const day=v=>'星期'+'一二三四五六日'[(v+a-1)%7]
    explain('沿日历竖着往下走一行，会改变星期几吗？','不会，正好过了 7 天','会，变成下一天','一列都是同一个星期几。整周只往下走，再用剩下的天数向后数。今天记作第 0 天。')
    const at=o=>cl(Math.round((o.y-64)/41)*7+Math.round((o.x-72)/76)-a+1,b)
    return build('点今天正下方的一格，看看过了几天。再找到标着「+'+b+'」的格子。',b,b,
     v=>m.play.draw(rnd(v))+focus(72+(a-1)*76-32,12,64,238,1,1),v=>'过了 '+v+' 天 · '+day(v),
     v=>v===b?'整周跳完后，还多走了 '+b%7+' 天。':v%7===0?'和今天同一列。再走一整周试试。':'看头顶这一列对应星期几。',at,at,{tab:'跳日历',buttons:[['退一周',v=>v<7?v:v-7],['跳一周',v=>v+7>b?v:v+7]]})
 }
 if(['coins','moneychange','kg'].includes(id)){
   const kg=id==='kg',large=kg?'千克':id==='coins'?'元':'角',small=kg?'克':id==='coins'?'角':'分',each=kg?100:1
   explain('拆成更多'+(kg?'小袋':'硬币')+'，'+(kg?'总重量':'钱数')+'变了吗？','没变','变大了','大单位换成小单位，数出来的份数会增多，可每份变小了。'+(kg?'10 袋 100 克正好是 1 千克。':'10 枚 1 '+small+'合起来等于 1 '+large+'。'))
   const label=v=>'换好 '+count(v)+' '+large+' · '+(count(v)*10*each+b)+' '+small+'，另有 '+(a-count(v))+' '+large
   const art=(v,o,z)=>many(a+1,i=>{
     const x=62,y=31+i*49,q=i===a?1:blend(v,i,z)
     return hit(i,show(1-q,rect(38,y-20,362,40,A,G)+t(219,y,'1 '+large,G))+
      many(i===a?b/each:10,j=>show(q,(kg?rect(x-18+j*38,y-19*q,36,38*q,i===a?Y:P,B,4):dot(x+j*37,y,16*q,i===a?'#ffa887':Y))+t(x+j*(kg?38:37),y,each,I,kg?16:18)))+
      t(505,y,i===a?b+' '+small:q>.5?10*each+' '+small:'点开换',i===a?R:B,21))
   })
   const obj=setOf('点开每'+(kg?'袋米':'份钱')+'，把整'+large+'都换成'+small+'。橙黄色的零头留在最后。',a,(1<<a)-1,art,label,
    v=>count(v)===a?'每一排都是 10 份，再带上最下面一排。':'点同一排能合回去。',i=>i<a)
   obj.lab.tab=kg?'称一称':'换一换';obj.lab.buttons=Array.from({length:a},(_,i)=>['第 '+(i+1)+' 排',v=>v^(1<<i)])
   return obj
 }
 if(id==='pay'){
   explain('找零是桌上哪一部分？','没有拿去付书钱的','已经交给店员的','先把付出的整笔钱拆成两份。店员留的正好是书价，另一份要退到你手里。')
   const draw=(v,o,z)=>t(300,22,'每枚 1 元 · 黄色留给你，绿色付给店员',I,22)+many(a,i=>{
      const p=blend(v,i,z),x=99+i%5*100,y=93+Math.floor(i/5)*95-13*p
      return hit(i,dot(x,y,32,p>.5?A:Y)+dot(x,y,24,'none',W)+t(x,y,p>.5?'✓':'1',I,27))
   })
   const obj=setOf('点硬币付书钱。正好付够 '+b+' 元时，数数剩下的黄色硬币。',a,0,draw,v=>'已付 '+count(v)+' 元',
    v=>count(v)===b?'绿色加黄色，应该正好是原来的 '+a+' 元。':count(v)>b?'给多了，点绿色退回。':'还差 '+(b-count(v))+' 元。')
   Object.assign(obj.lab,{tab:'付一付',solved:v=>count(v)===b,buttons:[['拿回一枚',v=>v&(v-1)],['付一枚',v=>v|(v+1)]]})
   return obj
 }
 if(id==='ton'){
   const n=m.a,k=1000/b
   explain('每排能装几箱，先比较什么？','1000 千克和每箱的重量','吨数和箱数','1 吨和 1000 千克说的是同样重。按每排 1 吨排箱子，可以直接看到一排还空多少。')
   const pick=o=>cl(Math.floor((o.y-23)/73),a-1)*k+map(o,40,520/k,k)
   return build('点车厢里的空位，或沿每一排向右拖。装到限载就停。',n,n,
    v=>many(a,i=>rect(33,19+i*76,534,66,P,I)+many(k,j=>{const q=cl(v-i*k-j),x=41+j*520/k,y=25+i*76
     return rect(x,y,520/k-4,53,W)+show(q,rect(x,y-14*(1-q),520/k-4,53,Y,I)+t(x+260/k-2,y+26,b+' kg',I,19))})),
    v=>v+' 箱 · '+v*b+' 千克',v=>v===n?'刚好装满。每一整排都是 1 吨。':'还能装 '+(a*1000-b*v)+' 千克。',pick,pick,{tab:'装一装',buttons:btns('卸一箱','装一箱')})
 }

 if(id==='sort'||id==='groups'){
   const group=id==='groups',n=group?8:12,shapes=['红圆片','蓝方块','绿三角'],name=group?'50 到 59':shapes[a]
   const arr=group?args:Array.from({length:n},(_,j)=>{const i=j*5%12;return i<b?a:(a+1+(i-b)%2)%3})
   const want=arr.map(v=>group?v>=50&&v<=59:v===a),mask=want.reduce((s,p,i)=>s+(p<<i),0)
   explain(group?'59 和 60 都放进中间这一组吗？':'一块图形已经搬到下面，还要再数一次吗？',group?'只收 59':'不用',group?'两个都收':'要',group?'50 和 59 都包含在内，60 属于下一组。拿边界上的数检查一遍，能少漏一人。':'分好类以后，每块只占一个位置。把已数过的搬到下一排，就不用靠记忆避免重复。')
   const draw=(v,o,z)=>rect(24,161,552,91,'#e6f4ed',G)+t(300,148,'放入'+name,G,20)+many(n,j=>{
     const p=blend(v,j,z),x0=group?48+72*j:82+j%6*87,y0=group?63:35+Math.floor(j/6)*60
     const r=want.slice(0,j).filter(Boolean).length
     const move=o?.tag===String(j)&&o.moved
     const from=z?.release?.tag===String(j)?z.release:null
     const tx=300+(r-(m.a-1)/2)*76
     const x=move?cl(o.x,574,26):from?lerp(cl(from.x,574,26),has(v,j)?tx:x0,z.t):lerp(x0,tx,p)
     const y=move?cl(o.y,234,26):from?lerp(cl(from.y,234,26),has(v,j)?206:y0,z.t):lerp(y0,206,p)
     const value=arr[j]
     return hit(j,group?dot(x,y,25,p>.5?G:B,I)+t(x,y,value,W):value===0?dot(x,y,19,R):value===1?rect(x-19,y-19,38,38,B,I,3):'<path d="M'+x+' '+(y-21)+'l23 41h-46Z" fill="'+G+'" stroke="'+I+'" stroke-width="2"/>')
   })
   let note=''
   return setOf('把所有'+(group?' '+name+' 范围内的数':name)+'拖进下方绿框，也可以逐个点。',n,mask,draw,v=>'已收好 '+count(v)+(group?' 人':' 个'),
   v=>note|| (v===mask?'检查一遍，上面还有符合条件的吗？':group?'包含 50、59，遇到 60 就停。':'先看轮廓，再找颜色。'),i=>{note=want[i]?'':group?arr[i]+' 不在这一段。':'这块是'+shapes[arr[i]]+'，换一个。';return want[i]},o=>has(o.v0,+o.tag)?o.y<161:o.y>=155)
 }
 if(id==='tally'||id==='icons'){
   const tally=id==='tally',n=tally?a:b
   explain(tally?'最后一个正字还没写完，怎么算？':'换了图例，花的朵数没变，票数呢？',tally?'有几笔就数几人':'可能变了',tally?'也算五人':'一定不变',tally?'写一笔只记一个人。只有完整的正字才是 5 人，最后几笔要一笔一笔数。':'小图案代表多少要看图例。每朵花下面的点才是一张一张的票。')
   const pick=o=>map(o,300-b*43.5,87,b)
   const strokes=[[0,0,93,0],[47,0,47,93],[47,42,90,42],[11,40,11,93],[0,93,98,93]]
   const drag=o=>{
     const k=Math.min(o.v0,n-1),[x,y,u,w]=strokes[k%5]
     return k+cl((u===x?o.y-70-y:o.x-99-150*Math.floor(k/5)-x)/(u===x?w-y:u-x))
   }
   return build(tally?'顺着黄点提示的方向描下一笔。点一下也能记一人。':'从左向右点花或划过花朵，把每朵代表的票都展开。',n,n,
     v=>{const k=Math.floor(v),[x,y,u,w]=strokes[k%5],X=99+150*Math.floor(k/5)
       return m.play.draw(v)+(tally&&k<n?pointer(X+lerp(x,u,v-k),70+lerp(y,w,v-k))+t(300,218,u===x?'从上向下':'从左向右',G,22):'')},
     v=>tally?Math.floor(v/5)+' 个完整的正字，另有 '+v%5+' 笔':v+' 朵 · '+v*a+' 票',
     v=>tally?v===n?'所有的笔画都描过了。':'数过一笔，就再记一人。':'一朵花对应 '+a+' 票，数一数花下有几个绿点。',
     tally?drag:pick,tally?o=>o.v0+1:pick,{tab:tally?'描一描':'数一数',buttons:tally?btns('撤一笔','记一笔'):btns('收一朵','开一朵')})
 }
 if(id==='bars'){
   explain('纵轴一格不是 1 分时，柱子有几格就得几分吗？','要按每格的分数换算','直接数格就行','想象把纵轴上的数字擦掉，只剩下格子。就算柱高不变，每格的分数变了，得分也会变。')
   const pick=o=>(208-o.y)/36
   return build('上下拖黄点，让横线正好碰到蓝柱的顶，再向左读数。',5,b,v=>{
     const y=208-v*36
     return m.draw(0)+line(64,y,410,y,I,3)+pointer(410,y)
   },v=>v+' 格 · '+v*a+' 分',v=>v===b?'横线和蓝柱顶对齐了，读左边的刻度。':v<b?'线还在蓝柱里面，向上。':'线比蓝柱高了，往下。',pick,pick,{tab:'对刻度',buttons:btns('下一格','上一格')})
 }
 if(['table','pairbar','line','twolines'].includes(id)){
   const table=id==='table',pair=id==='pairbar',one=id==='line',two=id==='twolines',n=table||pair?3:4
   const x=table?232:pair?153:one?122:114,w=table?133:pair?172:one?131:125
   const target=one||two?2:a
   const labels=table?['红队','蓝队','绿队']:pair?['甲班','乙班','丙班']:one?['8 时','10 时','12 时','14 时']:['第一天','第二天','第三天','第四天']
   const pick=o=>cl((o.x-x)/w+1,n,1)
   const prompt=table?'队伍相同的两个分数藏在哪里？':pair?'怎样找出同一个班两天的变化？':one?'升高了几度，要量哪段？':'比较同一天的气温，两个点应当怎样对齐？'
   const why=table?'横着一行比较同一场，竖着一列才是同一支队的两场得分。把一个方向固定，就不会串队。':pair?'先按班级分组，再看颜色。比较同组两根柱子顶部的高度差，可以避开它们共有的部分。':one?'横着走的是时间，竖着走的是温度。把两个点用一横一竖连起来，只有竖的部分是温差。':'横轴表示日期。沿同一条竖线读两个地点，日期相同，只比较两点的高度差。'
   explain(prompt,table?'同一列':pair?'比较同组两柱':'看竖直方向',table?'同一行':pair?'只看同色的柱子':one?'量斜线长度':'看水平方向',why)
   const read=i=>table?[[5+b,9,8][i],[7,6+b,4][i]]:pair?i===a?[2,2+2*b]:[[4,8],[6,10],[2,6]][i]:two?[[3,5,b,7][i],[6,4,a,5][i]]:[args[1],args[i]]
   return select(table||pair?'点选或滑到'+labels[target]+'，把两次数据放在同一个框里。':one?'拖动读数线停在 12 时，看它与 10 时之间的竖直距离。':'沿横轴左右拖，找到第三天，对齐这一天的两个点。',labels,target,
    v=>{const X=x+w*(cl(v,n,1)-1),i=cl(rnd(v)-1,n-1),[f,g]=read(i),y=one?208:206,d=one?18:19
      return m.draw(0)+show(v,table||pair?rect(X-59,14,118,pair?203:226,'#ffdd623b',I):line(X,47,X,210,I,2)+pointer(X,207)+
       (one?line(x+w,y-f*d,X,y-f*d,G,3):'')+line(X,y-f*d,X,y-g*d,G,7)+dot(X,y-f*d,7,Y)+dot(X,y-g*d,7,Y))
    },pick,i=>{const [f,g]=read(i);return (table?'第一场 '+f+' 分，第二场 '+g+' 分。':pair?'周一 '+f+' 本，周二 '+g+' 本。':one?'10 时是 '+f+' ℃，所选时刻是 '+g+' ℃。':'甲地 '+f+' ℃，乙地 '+g+' ℃。')+(i===target?'对齐了。':'再找'+labels[target]+'。')},{init:target===0?2:1,discrete:false,begin:zone(x-w/2,10,w*n,243),tab:table?'读表格':'读图表'})
 }
 if(id==='mean'){
    explain('把积木从高堆搬到矮堆，什么保持不变？','所有积木的总块数','最高的那一堆','一堆拿走 1 块，另一堆刚好添 1 块。总数没有变，最后三堆一样高，每堆就是平均数。')
    const move=o=>o.v0+cl((o.x-o.x0)/176,1,-1)
    return build('把左边的黄色积木拖到中间。每次挪一块，直到三堆一样高。',b,b,m.play.draw,v=>'已移动 '+v+' 块',
     v=>v===b?'看齐了。右边那堆从头到尾都不用动。':'左边比中间多 '+2*(b-v)+' 块。挪一块，差会减少两块。',move,o=>o.v0+(o.x0<213?1:-1),{buttons:btns('放回左边','挪到中间'),tab:'移一移',begin:zone(54,26,342,209)})
 }
 if(id==='pie'){
    explain('蓝色从 25% 变为 30%，其他部分会怎样？','少占 5 个百分点','也多占 5 个百分点','整个圆固定是 100%。把一小片从浅色拨给蓝色，蓝色多占多少，浅色就少占多少。')
    const angle=o=>cl(Math.atan2(Math.max(o.x-154,0),130-o.y)*50/Math.PI,50)
    return build('拖住圆边的黄点，沿右半圈把故事书调到 '+a+'%。',50,a,v=>{
      const r=v*Math.PI/50
      return m.play.draw(rnd(v))+pointer(154+110*Math.sin(r),130-110*Math.cos(r))
     },v=>'故事书 '+v+'% · 其他 '+(100-v)+'%',v=>v===a?'现在整圆对应 '+b+' 本，蓝色只占其中一部分。':'两部分加起来始终是 100%。',o=>angle({x:o.x-(o.gx||0),y:o.y-(o.gy||0)}),angle,{begin:o=>{
       const r=o.v0*Math.PI/50,x=o.x-154-110*Math.sin(r),y=o.y-130+110*Math.cos(r)
       if(Math.hypot(x,y)<32){o.gx=x;o.gy=y;return true}
       return o.x>=136&&Math.hypot(o.x-154,o.y-130)<132},tab:'拨扇形'})
 }
 if(id==='choose-chart'){
   explain('要比较昨天到今天的变化，看哪一种最直观？','折线图','扇形图','折线的方向显示变化，柱子长短比较数量，扇形大小表示占整体的比例。')
   const pick=o=>map(o,4,196,3)
   return select('点一种图，看它最擅长回答哪类问题。',m.choices,a,v=>m.draw(0)+many(3,i=>focus(8+i*196,17,188,222,v,i+1)+show(1-abs(v-i-1),t(102+i*196,48,['比多少','看趋势','看占比'][i],B))),
    pick,i=>['适合比较几组数量的高低。','适合跟着时间看增减。','适合看整体中的每个部分。'][i]+(i===a?'正合题意。':'再想想这次要看什么。'))
 }
 if(id==='maybe'||id==='certain'){
   const maybe=id==='maybe',n=a+b
   m.bag={red:a,blue:b}
   if(maybe)explain('袋里两种颜色都有。连着摸到红球，下次还一定是红球吗？','也可能摸到蓝球','一定是红球','每次放回去再摇匀。只要蓝球还在，下一次就有机会摸到蓝球。')
   else explain('要怎样才能保证一定摸到红球？','袋里有球且全是红球','红球比蓝球多就行','只要混有其他颜色，就不能保证一定摸到红球。')
   const opt=maybe?['红球多','一样多','蓝球多']:['没有红球','两种都有','全是红球']
   const target=maybe?a>b?0:a===b?1:2:a===0?0:b?1:2
   const pick=o=>map(o,24,184,3)
   return select('数一数，点出袋里的情况。再摸几次，看看结果。',opt,target,v=>{
     const p=cl(v)
     return many(n,j=>{const k=j<a?j:j-a
       return dot(lerp(57+j*76,92+k*86,p),lerp(85+33*Math.sin(j*2),j<a?42:128,p),26,j<a?R:B)})+
       many(3,i=>rect(27+i*184,184,172,60,P,B)+focus(27+i*184,184,172,60,v,i+1)+t(113+184*i,214,opt[i]))
   },pick,i=>'袋里有 '+a+' 个红球、'+b+' 个蓝球。'+(i===target?maybe?'每个球的机会相同，比较数量就能判断。':'先查有没有红球，再查有没有别的颜色。':'按颜色排成两行，再数一遍。'),{buttons:[],begin:o=>o.y>158,tab:'分一分'})
 }


 if(id==='repeat'){
   // A period shorter than the supplied pattern must reproduce every shown item.
   const good=k=>Array.from({length:8-k},(_,i)=>i%b%3===(i+k)%b%3).every(Boolean)
   explain('只看开头和下一组的第一个一样，就能定规律吗？','还得检查后面的每一个','可以，只看开头','把整组平移到下一组，所有位置都要相同。最短的一组能一直重复，才找到了重复的节奏。')
   const fig=(j,x,y)=>j===0?dot(x,y,17,R):j===1?rect(x-17,y-17,34,34,B):'<path d="M'+x+' '+(y-20)+'l21 38h-42Z" fill="'+G+'"/>'
   const pick=o=>rnd((o.x-33)/60)
   return build('拖动黄点改变每组的个数。让下面一排和上面逐个对齐，找最短的一组。',4,b,v=>{
     const k=cl(rnd(v),4,1)
     return many(9,i=>{
      const x=59+i*60,ok=i%b%3===i%k%b%3
      return (i===8?t(x,75,'？',I,32):fig((i%b+a)%3,x,75))+rect(x-27,148,54,64,i===8||ok?'#def3e5':'#ffd4cb')+fig((i%k%b+a)%3,x,180)
     })+rect(30,39,60*v,72,'none',B)+pointer(30+60*v,112)
   },v=>v+' 个一组',v=>v===b?'上下一样。看问号下面，和第一组的哪一块一样？':good(v)?'能对上了，能不能再短一些？':'粉底的图形没有对齐，换个组长试试。',pick,pick,{min:1,init:1,tab:'找规律'})
 }
 if(id==='sequence'){
   const k=abs(b),s=Math.sign(b)
   explain('找到第一步跳几格后，还要做什么？','验证每一步都一样','只看开头就行','沿着数列每次走相同的步子。试出来的前三步都对得上，才把同一步用到问号上。')
   const val=i=>a+i*b
   return build('拖黄点试每次'+(s===1?'加':'减')+'几。让蓝色一行和上面的四个数一一相同。',5,k,
    v=>many(5,i=>{const z=val(i),answer=a+s*i*rnd(v)
      return t(70+i*115,42,i===4?'？':z,I,31)+rect(22+i*115,86,96,63,i===4?P:z===answer?A:'#ffe0cd')+t(70+i*115,119,answer,B,28)
    })+line(90,197,510,197)+many(6,i=>t(90+i*84,233,i))+pointer(90+84*v,197),
    v=>'每次'+(s===1?'加 ':'减 ')+v,v=>v===k?'每一步都吻合，再从最后一个已知数往下走。':'先只比较第一步，两个数相差多少？',dx(84),o=>(o.x-90)/84,{tab:'试步长'})
 }
 if(id==='logic'){
   const names=['苹果','梨','桃子']
   explain('小满拿走一种水果后，还能给小夏选这种吗？','不能，三种各用一次','能，随便挑','确定一格就能划掉它所在行和列的其他格。每次都要同时照顾“一人一种”和“不重复”两个条件。')
   const pick=o=>map(o,180,121,3)
   return select('先替小夏选水果。点第二行的格子，看看哪种同时满足两条线索。',names,b,v=>m.draw(0)+many(3,i=>t(241+i*121,83,i===a?'✓':'×',i===a?G:I,29)+
     show(1-abs(v-i-1),rect(190+i*121,120,105,53,i===b?A:'#ffd8cc')+t(241+i*121,146,i===b?'✓':'×',i===b?G:R,29))+
     (rnd(v)===b+1?t(241+i*121,210,i===d?'？':'×',I,26):'')),pick,i=>i===a?'小满已经选了，不能重复。':i===d?'题里说小夏没选'+names[d]+'。':'小夏只能选'+names[b]+'。顺着最后一行找剩下的那一种。',{tab:'排一排',begin:zone(185,115,360,63)})
 }
 if(id==='order'){
    explain('同一对非零数字交换位置，还是原来的数吗？','不是，十位和个位换了','是，数字没变','先固定十位，再依次换个位，可以不重不漏。十位不能放 0，个位可以。')
    const pick=o=>map(o,94,138,3)
    return select('点上方数字卡，把它固定在十位，看看个位有哪些选法。',args,args[0]===0?1:0,
     v=>{const k=rnd(v)-1,z=args[k]
      return many(3,i=>rect(101+i*138,27,118,74,i===k?Y:P,I)+t(160+i*138,65,args[i],B,35))+
       (k<0?t(300,174,'先定十位'):z===0?t(300,174,'0 不能放在十位',R):many(2,i=>rect(139+i*173,145,146,73,A,G)+t(212+i*173,182,z*10+args.filter(q=>q!==z)[i],I,35)))
     },pick,i=>args[i]===0?'0 开头就不是两位数。':'个位可以用剩下的两个数字，再换个十位看。',{solved:v=>!!v&&!!args[v-1],label:v=>v?args[v-1]===0?'0 不能当十位':'十位是 '+args[v-1]+'，个位有两种选法':'先选十位',tab:'排一排',begin:zone(98,23,398,84)})
 }
 if(id==='match'){
   const n=a*b
   explain('换了面包，同一杯饮料还可以搭配吗？','可以，是一种新搭配','不可以，饮料用过了','把每种面包各配一轮饮料。一条线就是一种完整的早餐，只换其中一样也算新的搭配。')
   const A=i=>46+i*84,Z=j=>38+j*60,colors=[B,G,R]
   const link=(v,i,j,k)=>line(138,A(i),lerp(138,468,k),lerp(A(i),Z(j),k),colors[i],4)
   const drop=o=>o.x>411?o.v0|(1<<(o.i*b+cl(rnd((o.y-38)/60),b-1))):o.v0
   const row=(v,i)=>v|(((1<<b)-1)<<(i*b))
   return build('从面包拖到饮料，连出所有不同搭配。点一种面包也可以一次连一排。',(1<<n)-1,(1<<n)-1,
    (v,o,z)=>m.draw(0)+many(a,i=>many(b,j=>{const k=blend(v,i*b+j,z);return k?link(v,i,j,k):''}))+
    (o?.moved?line(138,A(o.i),cl(o.x,475,138),cl(o.y,241,15),colors[o.i],4):''),
    v=>'已配 '+count(v)+' 种早餐',v=>count(v)===n?'每一种面包都连了 '+b+' 条线。':'检查每种面包，哪些饮料还没连？',o=>o.v0,o=>row(o.v0,o.i),
    {hideRange:true,discrete:true,begin:o=>{o.i=cl(rnd((o.y-46)/84),a-1);return o.x<150},end:drop,buttons:Array.from({length:a},(_,i)=>['连面包 '+(i+1),v=>row(v,i)]),tab:'连一连'})
 }
 if(id==='overlap'){
   explain('为什么交叉的地方只减一次？','重复算了两次，保留一次','两边都不要了','两份名单里各有一次同一个名字。划掉一次重复，还要留下一次，才不会把参加两项的人漏掉。')
   return build('把篮球圈往右、足球圈往左推。重合以后看中间出现了谁。',1,1,v=>m.draw(v),v=>v===1?'重合 '+d+' 人':'两张名单',
    v=>v===1?'左右是只参加一项的人，中间这 '+d+' 人只能数一次。':'先对一对名单，同一个人不能记两遍。',o=>o.v0+(o.x0<300?1:-1)*(o.x-o.x0)/40,o=>1-o.v0,{tab:'并一并',begin:o=>Math.hypot(o.x-(o.x<300?190+32*o.v0:410-32*o.v0),o.y-126)<=113,buttons:[['分开名单',0],['找出重名',1]],hideRange:true})
 }
 if(id==='parallel'){
   const cell=430/(a+b+d),time=v=>Math.max(a,b+v)
   explain('烧水和洗杯同时开始，什么时候才能泡茶？','两件事都结束以后','快的那件做完就行','把任务的时间条叠在一起看，哪条伸得最远，哪件事就决定了下一步最早能什么时候开始。')
   return build('把洗杯的时间条向左拖。试试让它完全落在烧水时间里。',a,0,v=>many(3,i=>{
    const n=[a,b,d][i],x=125+[0,v,time(v)][i]*cell,y=27+i*76
    return t(65,y+27,['烧水','洗杯','泡茶'][i])+rect(x,y,n*cell,54,[P,A,Y][i],i===1?G:B)+t(x+n*cell/2,y+27,n,I,22)+(i===1?pointer(x,y+27):'')
   })+line(125+time(v)*cell,12,125+time(v)*cell,242,R,2),v=>'全部完成用 '+(time(v)+d)+' 分钟',
   v=>time(v)===a?'已经最快了。洗杯只要在水烧开前完成，早一点或晚一点都行。':'洗杯没做完，水开了还要等。',dx(cell),o=>(o.x-125)/cell,
   {init:a,begin:zone(105,87,470,90),solved:v=>time(v)===a,tab:'排时间',buttons:[['同时开始',0],['顺着做',a]]})
 }
 if(id==='cakes'){
   explain('第二轮要把甲、乙一起翻面吗？','留一个位置给丙更省时','只能把两张都翻过来','第二轮让丙先烙一面，第三轮乙和丙一起翻面。这样两个锅位每轮都能用上。')
   const names=['乙的反面','丙的正面']
   return select('第一轮烙了甲正和乙正。第二轮先放甲反，再点选另一张，让最后一轮刚好烙完。',names,1,v=>{
    const j=rnd(v)
    return t(132,28,'第二轮')+rect(28,57,217,136,'#c0caff',I,57)+dot(85,125,45,'#ffc793')+t(85,126,'甲反')+dot(188,125,45,j===1?'#ffc793':j===2?Y:W)+t(188,125,['？','乙反','丙正'][j])+
     t(432,28,'留给后面的面')+many(2,i=>rect(286+i*147,74,136,96,j?P:W,I)+t(354+i*147,121,j===1?['丙正','丙反'][i]:j===2?['乙反','丙反'][i]:'？'))+t(300,228,j===1?'同一张饼的两面不能一起烙':j===2?'不同的饼能一起烙':'点下方按钮试摆',j===1?R:G,21)
   },o=>o.v0===1?2:1,i=>i?'最后乙反、丙反能同时下锅。':'最后只剩丙一张，还得分两轮。',{tab:'排锅位',begin:zone(140,65,96,116)})
 }
 if(id==='scale'){
   const side=['左盘','右盘','盘外'],words=['左盘高，左边轻','右盘高，右边轻','两盘一样重']
   const path=a===3?[0]:a===9?[2,0]:[1,2,0]
   const pile=r=>a/3**(r+1),answer=r=>path[Math.min(r,b-1)]
   const why=r=>answer(r)===2?'两边都没有偏轻的零件，去查盘外。':'轻的那盘会升高，较轻的零件就在'+side[answer(r)]+'。'
   const counts=Array.from({length:b+1},(_,i)=>a/3**i).join(' → ')
   // One comparison has three outcomes. Only the still-possible group
   // transfers to the next comparison. The same path drives both activities.
   const X=i=>115+185*i
   const layout=(r,i,k,tilt=1)=>{
     const n=pile(r),c=answer(r)
     return [X(i)+(n===1?0:k%3-1)*39,140+(c===2||i===2?0:i===c?-29:29)*tilt-Math.floor(k/3)*36]
   }
   function weigh(r,pick,progress=1,prev=-1){
     const n=pile(r),c=answer(r),tilt=cl(2*progress-1)
     const y=i=>layout(r,i,0,tilt)[1]+22
     const moved=cl(progress*1.9)
     const from=(i,k)=>prev<0?layout(r,i,k,tilt):layout(prev,answer(prev),i*n+k)
     let art=rect(39,1,522,31,P,'none',12)+t(300,16,'第 '+(r+1)+' 次　每堆 '+n+' 个',B,22)
     art+=line(115,y(0),300,y(1),B,6)+line(207,162,207,199,B,6)+dot(207,162,9,Y)
     return art+many(3,i=>{
       const selected=i===pick,good=pick===c
       return hit('pile'+i,line(X(i)-68,y(i),X(i)+68,y(i),selected?(good?G:R):I,5)+
       many(n,k=>{
         const [x0,y0]=from(i,k),[x1,y1]=layout(r,i,k,tilt)
         return dot(lerp(x0,x1,moved),lerp(y0,y1,moved)-25*Math.sin(moved*Math.PI),15,selected?(good?Y:'#ffbca7'):i===2?'#fae7bf':P)
       })+rect(X(i)-69,205,138,47,selected?(good?A:'#ffdfd4'):P,selected?(good?G:R):'none',10)+
       t(X(i),228,side[i],I,25)+rect(X(i)-85,35,170,218,'transparent'))
     })
   }
   m.steps=[['每堆 '+a/3+' 个','平均分三堆，两堆上秤。先看升高的盘，别忘了还有一堆在盘外。'],
    ...path.map((c,r)=>['第 '+(r+1)+' 次，'+words[c],why(r)+(pile(r)===1?'只剩这一个，找到了！':'把这 '+pile(r)+' 个再平均分成三堆。')]),
    [counts+'，称 '+b+' 次','每次称量只有三种结果，'+(b>1?'少称一次最多区分 '+a/3+' 个零件。':'不称就分不出这三个零件。')]]
   m.draw=x=>{
     const r=Math.min(b-1,Math.max(0,Math.ceil(x)-1)),s=cl(x-r)
     return weigh(r,s>.8?path[r]:-1,r===0?.5+.5*s:s,r-1)
   }
   explain('如果左右两盘平衡，还要查哪一堆？','盘外的一堆','左盘或右盘','两边件数相同，只有一件偏轻。它一上秤，天平就会斜向另一边。')
   // Four positions per round: ready and three rejected selections.
   const choose=(v,i)=>{
     if(v===4*b)return v
     const r=Math.floor(v/4)
     return i===answer(r)?(r+1)*4:4*r+i+1
   }
   const point=o=>choose(o.v0,cl(rnd((o.x-115)/185),2))
   return build('每次点选可能藏着轻零件的一堆。选对后把这一堆再分开，直到只剩一个。',b*4,b*4,(v,o,z)=>{
     const r=Math.min(b-1,Math.floor(rnd(v)/4)),i=rnd(v)%4-1
     const transition=z&&r>Math.floor(z.a/4)
     return weigh(r,v===4*b?answer(r):i,transition?z.t:1,transition?r-1:-1)
   },v=>v===b*4?'找到了！共称 '+b+' 次':v%4?'再看天平的高低':'第 '+(1+v/4)+' 次，保留哪一堆？',
    v=>v===b*4?'剩下的件数逐次减少。'+counts:v%4?why(Math.floor(v/4)):v?'还剩 '+a/3**(v/4)+' 个。再观察一次。':'两盘一样重时，别漏掉盘外。',point,point,
    {buttons:side.map((s,i)=>[s,v=>choose(v,i)]),hideRange:true,discrete:true,tab:'称一称',begin:zone(30,34,540,220),weighPath:path})
 }
 if(id==='pigeon'){
   const last=a-a%b
   explain('怎样让最多的那盒装得尽可能少？','让各盒尽量一样多','先把一盒装满','把球均分到每盒都一样多，再拿起剩下的一个。无论选哪个盒子，那盒都要比刚才多一个。')
   return build('每次每盒放一个。先放完所有整轮，再单独放一个，看看最高的一盒。',a,last+1,m.play.draw,v=>'放了 '+v+' 个 · 还剩 '+(a-v)+' 个',
    v=>v===last?'所有盒子都一样多。再放一球试试。':v>last?'多出来的球放进哪一盒，那一盒都至少有 '+m.a+' 个。':'轮流放，让各盒的球数尽量接近。',dx(520/a),o=>o.v0+1,{buttons:[['放一轮',v=>v>=last?v:Math.min(last,v+b)],['放一球',v=>v+1]],tab:'放一放',solved:v=>v>last})
 }
 if(id==='tier'){
   explain('刚走完起步里程，需要再按每千米付钱吗？','还不用','已经要付了','把付过钱的路段涂黄。只有黄格以外的部分再按千米付费，不能把前面的里程算两次。')
   const at=o=>map(o,35,530/b,b)
   return build('点格子或沿里程向右滑，找到起步费刚好包住的最后一格。',b,a,
    v=>m.play.draw(rnd(v))+pointer(35+530*v/b,147),v=>v+' 千米 · '+(v?d+Math.max(0,v-a)*h:0)+' 元',
    v=>v===a?'恰好是分界。再走一格才加钱。':v>a?'蓝格都超过了起步里程，数数有几格。':'起步范围内的费用不随距离增加。',dx(530/b),at,{tab:'走一走'})
 }
 if(id==='boxes'){
   const pairs=[[a,b],[a,d],[b,d]],big=170/a
   explain('为什么要把贴住的面积算两次？','两个盒子各藏住一面','同一个盒子藏住两面','想象在两面都涂上墨。合起来以后两片墨印都藏在里面，外面不需要再包这两块。')
   const labels=pairs.map(p=>p.join(' × ')),pick=o=>map(o,13,191,3)
   return select('点一对同样的面试贴。哪一对藏住的纸最多？',labels,0,v=>many(3,i=>{
     const p=cl(1-abs(v-i-1)),[u,w]=pairs[i],x=108+191*i,y=115
     return rect(x-u*big/2,y-w*big/2+13*(1-p),u*big,w*big,A,G)+rect(x-u*big/2,y-w*big/2-25*(1-p),u*big,w*big,p>.6?Y:P,B)+t(x,y-21*(1-p),labels[i])+t(x,222,p>.6?'藏住 '+u*w*2:'贴一贴',p>.6?G:I,22)
   }),pick,i=>'一面 '+pairs[i][0]*pairs[i][1]+' 平方厘米，两个盒子各省一面。'+(i===0?'这一对最大。':'看看能不能再多省些。'),{tab:'贴一贴',begin:zone(14,10,573,231)})
 }
 if(id==='balance'){
   const price=[a*b/10,a-d]
   explain('折扣和满减写法不同，怎么比？','比较最后要付的钱','直接比较折数和减的钱','把同样长的原价条各剪掉优惠的部分。剩下越短，最后付的钱越少。')
   return select('点两家商店的价格条，试着找出实际付款更少的一家。',['甲店','乙店'],price[0]<price[1]?0:1,
     v=>many(2,i=>{const y=42+101*i,k=cl(v),chosen=cl(1-abs(v-1-i))
      return t(60,y+30,i?'乙店':'甲店')+rect(113,y,456,59,P)+show(chosen,rect(107,y-6,468,71,'none',R))+rect(113,y,456*lerp(1,price[i]/a,k),59,i?G:B)+t(245,y+30,(k>.99?price[i]:a)+' 元',W)+t(307,y+77,i?'满 100 元减 '+d+' 元':'付原价的 '+b*10+'%',I,20)
     }),o=>o.y<127?1:2,i=>'这家实付 '+price[i]+' 元。'+(price[i]<price[1-i]?'这家更便宜。':'换一家看看。'),{tab:'比价格',begin:o=>o.x>103&&o.x<573&&((o.y>=33&&o.y<=106)||(o.y>=138&&o.y<=212))})
 }
 throw Error('Unknown daily lesson '+id)
}
