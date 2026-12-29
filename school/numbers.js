// 数与运算。每个图只由题目数据和当前进度决定，便于拖动、倒放、逐步核对。
;(() => {
  'use strict';
  const navy='#222451',blue='#343fcb',red='#d54525',green='#138069',sun='#ffdd62',
    mist='#e8eaff',paper='#fffdf6',gray='#737799',peach='#ffe2d1',mint='#d7f4e6';
  const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const clip=x=>Math.max(0,Math.min(x,1)),lerp=(a,b,t)=>a+(b-a)*clip(t);
  const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const txt=(x,y,s,size=26,fill=navy)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" dominant-baseline="central" font-size="'+size+'" font-weight="650" fill="'+fill+'">'+esc(s)+'</text>';
  const box=(x,y,w,h,fill=mist,r=8,stroke='none',sw=2)=>'<rect x="'+x+'" y="'+y+'" width="'+Math.max(0,w)+'" height="'+Math.max(0,h)+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
  const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const line=(x,y,u,v,c=navy,w=3)=>'<line x1="'+x+'" x2="'+u+'" y1="'+y+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>';
  const show=(p,s)=>p<=0?'':p>=1?s:'<g opacity="'+p+'">'+s+'</g>';
  const banner=(s,c=navy)=>txt(300,30,s,25,c);
  const end=(x,s,c=green)=>show(x-1,txt(300,228,s,27,c));
  const gcd=(a,b)=>b?gcd(b,a%b):a, frac=(a,b)=>a%b===0?String(a/b):(a/gcd(a,b))+'/'+(b/gcd(a,b));
  const lesson=(g,id,title,tags,sets,make)=>add('n-'+id,g,'数与运算',title,tags,n=>{const data=sets[n%sets.length];return equip(make(...data),id,data,n>0)});
  const P=(max,target,label,unit,draw,hint,init=0)=>({max,init,target,label,unit,draw,hint});
  const result=(q,a,unit,steps,draw,action,play,choices)=>({q,a,unit,steps,draw,action,...(play?{play}:{}),...(choices?{choices}:{})});
  const pearl=(x,y,c=blue,r=16)=>dot(x,y,r,c)+dot(x-r*.28,y-r*.35,r*.2,'#ffffffb0');
  const rail=(start,stop,v,y=135)=>{
    const d=490/(stop-start),cx=n=>55+(n-start)*d;
    return line(40,y,560,y)+rep(stop-start+1,i=>line(cx(i+start),y-9,cx(i+start),y+9)+txt(cx(i+start),y+35,i+start,22))+
      line(cx(v),y-40,cx(v),y-6,red,3)+dot(cx(v),y-40,12,red);
  };

  // 一年级：从实物、十格框和数轴出发。
  lesson(1,'count','数一数，写出数','点数 认数 10以内 一一对应 数量',[[7],[9],[6],[8],[10]],n=>{
    const dots=v=>rep(n,i=>{const z=clip(v-i),cx=300+(i-(n-1)/2)*55;
      return pearl(cx,122-14*z,z>.5?blue:gray,19)+show(z,txt(cx,165,i+1,26,blue));});
    return result(({7:'这排有几颗珠子？',9:'数一数，这一排有几颗？',6:'从左数到右，一共有几颗珠子？',8:'把这一排小珠子的总数写下来。',10:'这排珠子一共有多少颗？'})[n],n,'颗',[
      ['从左往右','给每颗珠子编号，数过的别再数。'],['先数 5 颗','一边拨一边报数，记住上次停在哪儿。'],['一共 '+n+' 颗','最后报出的数，就是这一排的总数。']],
      x=>banner('一颗珠子配一个数')+dots(x<1?5*x:lerp(5,n,x-1))+end(x,'共 '+n+' 颗'),
      '从左往右拨珠子，一颗一颗数。',P(10,n,'数到','颗',v=>dots(v),v=>v===n?'每颗都有一个数。':v<n?'还有灰色的珠子。':'数过头了。'));
  });
  lesson(1,'ordinal','第几和几个','顺序 排队 左右 序数 基数',[[8,3],[7,5],[9,6],[6,2]],(n,k)=>{
    const beads=(z,dir)=>banner(dir?'从右往左数 ←':'从左往右数 →')+rep(n,i=>{
      const rank=dir?n-i:i+1,cx=300+(i-(n-1)/2)*55;
      return pearl(cx,125,i===k-1?red:blue,19)+show(z-rank+1,txt(cx,176,rank,27,green));});
    const a=n-k+1;
    return result(n+' 颗珠子排成一行，红珠从左数第 '+k+'，从右数第几？',a,'',[
      ['左起第 '+k+'','先找到这颗红珠。'],['右边有 '+(n-k)+' 颗','换个方向，从最右边开始数。'],[(n-k)+'＋1＝'+a,'把红珠自己也数上，就是从右数的位置。']],
      x=>x<.5?beads(k*(1-2*x),false):beads(x<1?(x-.5)*2*(a-1):a-1+clip(x-1),true)+end(x,'从右数第 '+a+' 颗'),
      '换个方向，数到红珠就停。',P(n,a,'右起第','颗',v=>beads(v,true),v=>v===a?'刚好到红珠。':v<a?'再往左数。':'红珠已经数过了。'));
  });
  lesson(1,'compare','比较多少','大于号 小于号 等于号 一一对应 比大小',[[8,5],[4,6],[7,7],[9,6]],(a,b)=>{
    const op=a>b?'＞':a<b?'＜':'＝',m=Math.min(a,b);
    return result('蓝珠有 '+a+' 颗，红珠有 '+b+' 颗，'+a+' ○ '+b+' 该填什么符号？',op,'',[
      [a+' ○ '+b,'蓝珠排在上面，红珠排在下面。'],['配成 '+m+' 对','把两排左端对齐，一蓝一红配成一对。'],
      [a+op+b,a===b?'正好一一对应，两边一样多。':'开口朝数量多的那边，尖尖朝数量少的那边。']],
      x=>banner('蓝珠和红珠一一配对')+rep(m,i=>show(x,box(68+i*53,62,41,125,mint,19)))+
      rep(a,i=>pearl(88+i*53,89))+rep(b,i=>pearl(lerp(512-(b-i-1)*53,88+i*53,x),161,red))+
      end(x,a===b?'两排一样多':(a>b?'蓝珠':'红珠')+'多 '+Math.abs(a-b)+' 颗'),
      '对齐两排珠子，看看哪一排还有剩下的。',null,['＞','＜','＝']);
  });
  lesson(1,'parts','数的分与合','分解 组成 10以内 几和几',[[9,4],[8,2],[10,6],[7,4],[6,4]],(n,k)=>{
    const a=n-k,draw=v=>banner('一共 '+n+' 颗')+rep(n,i=>pearl(300+46*(i-(n-1)/2)+(i<v?-23:23),120,i<v?blue:red))+
      txt(175,185,'蓝 '+v,26,blue)+txt(425,185,'红 '+(n-v),26,red);
    return result(n+' 颗珠子分成两组，左边放 '+k+' 颗，右边放几颗？',a,'颗',[
      ['共 '+n+' 颗','总数不变，两边可以有不同的分法。'],['分出 '+k+' 颗','把左边的涂成蓝色。'],[k+'＋'+a+'＝'+n,'再把两组并起来，看看总数对不对。']],
      x=>draw(Math.round(k*clip(x)))+end(x,k+' 和 '+a+' 合成 '+n),'移动分界，让左边有 '+k+' 颗。',P(n,k,'左边','颗',draw,v=>v===k?'数一数右边还剩几颗。':'左边要放 '+k+' 颗。'));
  });
  function tenTray(n,m,single=false){
    const target=10-n,spacing=49,cx=i=>79+i*spacing;
    return v=>box(43,57,514,70,paper,12,navy)+rep(9,i=>line(cx(i)+24.5,60,cx(i)+24.5,124,i===4?navy:mist,i===4?4:2))+
      rep(n,i=>pearl(cx(i),92,blue,17))+
      rep(m,i=>{const t=clip(v-i);return pearl(lerp(300+(i-(m-1)/2)*spacing,cx(n+i),t),lerp(173,92,t),red,17)})+
      banner((single?'合在一起':'先凑满一框')+'　还空 '+Math.max(0,target-Math.floor(v+.001))+' 格');
  }
  for(const cross of [false,true]){
    lesson(1,cross?'bridge':'plus',cross?'凑十法进位加法':'加法的意义',cross?'20以内 进位加法 9加几 8加几 凑十':'10以内 合并 添上 加法',
      cross?[[8,5],[9,7],[7,6],[6,5]]:[[4,3],[6,2],[5,4],[3,2]],(n,m)=>{
      const draw=tenTray(n,m,!cross),k=cross?10-n:m,a=n+m;
      return result('算一算，'+n+'＋'+m+' 等于多少？',a,'',[
        [n+'＋'+m,'蓝珠在框里，红珠在框外。'],
        [cross?m+'＝'+k+'＋'+(m-k):n+'＋'+m+'＝'+a,cross?'蓝珠离 10 差 '+k+'，先从红珠中拿 '+k+' 颗。':'把红珠放进空格，接着蓝珠往下数。'],
        [cross?'10＋'+(m-k)+'＝'+a:a+'−'+m+'＝'+n,cross?'一整框是 10，再加上框外的红珠。':'拿走刚放进去的红珠，正好还原。']],
        x=>draw(k*(cross?clip(x):1-Math.abs(x-1)))+end(x,cross?'一框和 '+(m-k)+' 颗':'还剩 '+n+' 颗'),
        cross?'把红珠移进空格，先凑满十。':'把框外的红珠移进框里。',
        P(k,k,'移入','颗',draw,v=>v===k?(cross?'满十了，框外还有几颗？':'把两种颜色的珠子一起数。'):'再移一颗试试。'));
    });
  }
  for(const borrow of [false,true]){
    lesson(1,borrow?'borrow':'minus',borrow?'破十法退位减法':'减法的意义',borrow?'20以内 十几减几 退位 破十法':'10以内 拿走 减法',
      borrow?[[13,8],[15,7],[12,9],[14,6]]:[[9,3],[7,2],[8,6],[6,6]],(n,m)=>{
      const base=borrow?10:n,cx=i=>300+(i-(base-1)/2)*50;
      const draw=v=>banner(borrow?'先从 10 里面拿':'拿走的珠子移到下面')+
        rep(base,i=>{const t=clip(v-(base-1-i));return dot(cx(i),91,18,mist)+pearl(cx(i),91+(borrow?15:80)*t,t>.5?red:blue)+(borrow?show(t,line(cx(i)-17,130,cx(i)+17,82,navy)):'')})+
        rep(n-base,i=>pearl(cx(i),171,green));
      return result(n+'−'+m+' 等于多少？',n-m,'',[
        [borrow?n+'＝10＋'+(n-10):'有 '+n+' 颗',borrow?'把十几分成一个十和几个一，绿珠先不动。':'减号告诉我们要拿走一部分。'],
        [base+'−'+m+'＝'+(base-m),'拿走 '+m+' 颗红珠，数数蓝珠还剩几颗。'],
        [borrow?(base-m)+'＋'+(n-10)+'＝'+(n-m):(n-m)+'＋'+m+'＝'+n,borrow?'把没有拿走的蓝珠和绿珠加起来。':'把剩下的和拿走的合起来，检查总数。']],
        x=>draw(m*clip(x))+end(x,'还剩 '+(n-m)+' 颗'),borrow?'把要减去的珠子划掉。':'把要减去的珠子移到下方。',
        P(base,m,'拿走','颗',draw,v=>v===m?'红珠不算，剩下的有几颗？':'要拿走 '+m+' 颗。'));
    });
  }
  // 数位表与计数器。相邻两档之间相差十倍。
  const places=['个','十','百','千','万','十万','百万','千万','亿','十亿','百亿','千亿'];
  function counter(n,focus=-1,progress=1){
    const s=String(n),w=Math.min(125,528/s.length);
    return rep(s.length,i=>{
      const x=300+(i-(s.length-1)/2)*w,on=i===focus,v=+s[i];
      return box(x-w/2+2,10,w-4,240,on?'#fff1ad':mist,10)+txt(x,36,places[s.length-i-1]+'位',23,on?red:navy)+
        line(x,65,x,200,gray,3)+rep(v,j=>box(x-24,185-j*15-(on?4*clip(progress*v-j):0),48,13,on&&progress*v>j?red:blue,6))+
        txt(x,224,v,30,on?red:blue);
    });
  }
  for(const [g,id,title,sets] of [
    [1,'tens','十和一，认识百以内的数',[[26,0],[48,0],[63,1],[90,0],[17,1]]],
    [2,'thousands','万以内的数位与组成',[[3026,0],[5840,1],[4175,2],[603,0]]]
  ]){
    lesson(g,id,title,'数位顺序 计数单位 十位 百位 千位 读数 写数 11到20',sets,(n,i)=>{
      const d=String(n),p=places[d.length-i-1],m=10**(d.length-i-1);
      return result(n+' 的'+p+'位上的数字表示多少？',+d[i]*m,'',[
        ['从右往左数','从个位开始，依次是十位、百位、千位……'],
        [p+'位上是 '+d[i],'看黄色这一档，每颗珠子表示 '+m+'。'],
        [d[i]+' 个'+p+'是 '+(+d[i]*m),'数字放的位置不同，表示的大小也不同。']],
        x=>counter(n,x<.25?-1:Math.round(lerp(d.length-1,i,x)),clip(x-1)), '从右往左找指定的数位。',
        P(d.length-1,d.length-1-i,'从个位左移','档',v=>counter(n,d.length-1-v),v=>'现在是'+places[v]+'位。',i===d.length-1?1:0));
    });
  }
  lesson(1,'jump','整十数加减与两位数口算','100以内 口算 进位加 退位减 整十数 加减法',[[36,7],[53,-8],[27,6],[78,-9],[20,30],[70,-40]],(a,b)=>{
    const z=a+b,neg=b<0,split=a%10?(neg?-(a%10):10-a%10):b/Math.abs(b)*10;
    const m=a+split,lo=Math.min(a,z),hi=Math.max(a,z),scale=Math.abs(b)>=10?10:1;
    const fmt=v=>(v<0?'−':'＋')+Math.abs(v);
    const draw=v=>banner(neg?'减法往左走':'加法往右走')+rail(lo/scale,hi/scale,v/scale,136).replace(/>(\d+)<\/text>/g,(_,n)=>'>'+(+n*scale)+'</text>')+txt(300,231,'走到 '+Number(v.toFixed(0)),26,green);
    return result(a+fmt(b)+' 等于多少？',z,'',[
      [a+fmt(b),'从 '+a+' 出发，数轴上每格是 '+scale+'。'],[a+fmt(split)+'＝'+m,'先走到相邻的整十数。'],
      [m+fmt(b-split)+'＝'+z,'还要走 '+Math.abs(b-split)+'，别把刚才走过的再算一次。']],
      x=>draw(x<=1?lerp(a,m,x):lerp(m,z,x-1)),'拖动数轴上的红点，分两次走完。');
  });


  // 竖式。进位和退位由逐位计算得到，不把整道题的结果盖在图上。
  function columns(a,b,op,dp=0){
    const plus=op==='＋',mul=op==='×',z=mul?a*b:plus?a+b:a-b;
    const fmt=u=>dp?(u/10**dp).toFixed(dp):String(u);
    const digits=v=>String(v).padStart(dp+1,'0').split('').reverse(),A=digits(a),B=digits(b),Z=digits(z);
    const size=Math.max(A.length,B.length,Z.length);
    const pos=i=>300+((size-1)/2-i)*78+(dp?(i<dp?10:-10):0);
    const name=i=>i>=dp?places[i-dp]+'位':['','十分位','百分位'][dp-i];
    const steps=[[fmt(a)+op+fmt(b),dp?'先对齐小数点，没有数字的末位可补 0。':mul?'把一位数写在个位下面，从个位开始乘。':'相同数位对齐，从个位算起。']];
    const carries=[0];
    for(let i=0;i<A.length;i++){
      let a0=+(A[i]||0),b0=mul?b:+(B[i]||0),c=carries[i],v=mul?a0*b0+c:plus?a0+b0+c:a0-b0-c;
      const up=v<0?1:Math.floor(v/10);carries.push(up);
      const expr=mul||plus?a0+op+b0+(c?'＋'+c:'')+'＝'+v:
        a0+(v<0?'＋10':'')+(c?'−1':'')+'−'+b0+'＝'+(v<0?v+10:v);
      steps.push([expr,name(i)+(mul||plus?up?'写 '+v%10+'，向前一位进 '+up+'。':'写 '+v+'。':
        (c?'已经借出去 1。':'')+(up?'不够减，向高一位借 1 当 10。':'够减，直接减。'))]);
    }
    steps.push([fmt(a)+op+fmt(b)+'＝'+Number(fmt(z)),mul?'把每一位的积合起来。':plus?'把各位上的得数连起来读。':'用差加上减数，能回到被减数。']);
    const draw=x=>{
      const active=Math.min(size-1,Math.max(0,x-1)),hue=mul?green:blue;
      let body=show(x,box(pos(active)-34,8,68,239,'#fff0b5',10));
      for(let i=0;i<size;i++){
        const u=pos(i);
        body+=txt(u,27,name(i),21,gray)+txt(u,73,A[i]??'',38)+txt(u,147,B[i]??'',38,hue);
        if(i&&carries[i]&&i<A.length){
          const cross=!mul&&!plus&&i===1&&A[i]==='0',source=!mul&&!plus&&i===2&&A[1]==='0'&&carries[1];
          body+=show(source?x:x-i+1,txt(u,111,cross?'10−1':(mul||plus?'＋':'−')+carries[i],21,red));
        }
        if(i<Z.length)body+=show(x-i,txt(u,219,Z[i],39,green));
      }
      if(dp)for(const y of [86,160,233])body+=show(y===233?x-dp+1:1,dot((pos(dp)+pos(dp-1))/2,y,5,red));
      return body+txt(pos(size-1)-68,145,op,37,hue)+line(pos(size-1)-96,181,pos(0)+40,181);
    };
    return result('列竖式算一算，'+fmt(a)+op+fmt(b)+' 等于多少？',Number(fmt(z)),'',steps,draw,'拖动黄色数位框，由右向左算。');
  }
  for(const [g,id,title,op,sets] of [
    [2,'carry','两位数进位加法','＋',[[38,27],[49,35],[57,26],[26,58]]],
    [2,'regroup','两位数退位减法','−',[[52,27],[73,46],[64,38],[81,57]]],
    [3,'carry-3','万以内的连续进位加法','＋',[[358,467],[647,385],[785,169],[539,287]]],
    [3,'regroup-3','连续退位与隔位退位','−',[[402,175],[631,259],[705,386],[900,478]]],
    [3,'mul-1','多位数乘一位数','×',[[128,4],[206,7],[340,6],[157,8]]]
  ])lesson(g,id,title,'竖式 笔算 进位 退位 '+op,sets,(a,b)=>columns(a,b,op));

  function arrayRows(r,c,rows,cols=c){
    const d=Math.min(46,460/c,154/r);
    return rep(r,j=>rep(c,i=>{
      const cx=300+(i-(c-1)/2)*d,cy=126+(j-(r-1)/2)*d;
      return dot(cx,cy,d*.36,mist)+show(Math.min(rows-j,cols-i),pearl(cx,cy,j%2?green:blue,d*.33));
    }));
  }
  lesson(2,'groups','乘法的意义','几个几 同数连加 乘法算式',[[3,4],[4,2],[5,3],[6,5]],(r,c)=>{
    const paint=v=>banner('每排 '+c+' 颗')+arrayRows(r,c,v);
    return result('每排 '+c+' 颗，一共 '+r+' 排，有多少颗珠子？',r*c,'颗',[
      ['每排 '+c+' 颗','每排一样多，可以按排数。'],[Array(r).fill(c).join('＋'),'有 '+r+' 个 '+c+' 连加。'],
      [c+'×'+r+'＝'+r*c,'把相同加数的个数写成乘数。']],
      x=>paint(lerp(1,r,x))+end(x,r+' 个 '+c+'，共 '+r*c+' 颗'),'添上整排的珠子，看看总数怎么变。',
      P(r,r,'摆好','排',v=>paint(v)+txt(300,227,'已摆 '+v*c+' 颗'),v=>v===r?'看看有几个相同的加数。':'每次添 '+c+' 颗。'));
  });
  lesson(2,'table','乘法口诀','九九乘法表 表内乘法 口诀 7 8 9',[[7,8],[6,9],[4,8],[7,9],[5,6]],(r,c)=>{
    const zh='零一二三四五六七八九',prod=r*c;
    return result(r+'×'+c+' 等于多少？',prod,'',[
      [r+'×'+(c-1)+'＝'+r*(c-1),'先想相邻的那句口诀。'],[r*(c-1)+'＋'+r,'每一列都有 '+r+' 颗，补回一列。'],
      [r+'×'+c+'＝'+prod,zh[r]+zh[c]+zh[Math.floor(prod/10)]+'十'+(prod%10?zh[prod%10]:'')+'。']],
      x=>banner(r+' 行，'+c+' 列')+arrayRows(r,c,r,c-1+clip(x))+end(x,'一共 '+prod+' 颗'),
      '添上最后一列，想想相邻的口诀。');
  });
  for(const [id,title,kind,sets] of [
    ['share','平均分：每份有几个',0,[[12,3],[15,5],[18,3],[20,4]]],
    ['divide','表内除法：能分几组',1,[[18,6],[24,4],[16,4],[21,7]]],
    ['rest','有余数的除法',2,[[17,5],[23,4],[13,3],[22,6]]]
  ])lesson(2,id,title,'除法 口诀 平均分 余数 除数 分组',sets,(n,d)=>{
    const k=Math.floor(n/d),m=n%d,c=kind?d:k,r=kind?k:d,a=kind===2?m:k;
    const w=Math.min(98,508/r),gap=Math.min(20,121/c);
    const draw=v=>banner(kind?'每盒装 '+d+' 颗':'平均分进 '+d+' 个盒子')+
      rep(r,j=>box(300+(j-r/2)*w+6,89,w-12,137,mist,12,blue))+
      rep(n,i=>{
        const t=clip(v-i),col=kind?Math.floor(i/c):i%r,row=kind?i%c:Math.floor(i/r);
        return pearl(lerp(300+(i-(n-1)/2)*21,300+(col-(r-1)/2)*w,t),lerp(62,211-row*gap,t),
          i>=k*d&&v>=k*d?red:blue,8.5);
      });
    const q=kind===0?n+' 颗珠子平均分进 '+d+' 个盒子，每盒几颗？':
      n+' 颗珠子，每盒装 '+d+' 颗，'+(kind===2?'装满尽可能多的盒子后，还剩几颗？':'能装满几盒？');
    return result(q,a,kind===1?'盒':'颗',[
      [n+'÷'+d,kind?'一盒装满再装下一盒。':'每个盒子轮流放一颗，保证同样多。'],
      [d+'×'+k+'＝'+d*k,'数一数，盒子里一共装了 '+k*d+' 颗。'],
      ...(m?[[n+'−'+d*k+'＝'+m,'桌上还剩 '+m+' 颗。若还够 '+d+' 颗，就得继续装一盒。']]:[]),
      [n+'÷'+d+'＝'+k+(m?'……'+m:''),m?'剩下 '+m+' 颗，比 '+d+' 少，装不满下一盒。':kind?'正好分完，数一数装了多少盒。':'没有剩余，看看一个盒子里有几颗。']],
      x=>draw(d*k*clip(x))+show(x-1,txt(300,244,m?(x<2.5?'还剩 '+m+' 颗':d+' × '+k+' ＋ '+m+' ＝ '+n):'正好分完',21,green)),'把珠子装进盒里，留意最后能不能正好分完。',
      P(k*d,k*d,'已装','颗',draw,v=>v===k*d?'数一数盒子内外的珠子。':kind?'每 '+d+' 颗装满一盒。':'一轮分 '+d+' 颗。'));
  });
  // 方格乘法：面积模型按另一因数的数位拆成两块。
  for(const [g,id,title,sets] of [
    [3,'mul-2','两位数乘两位数',[[23,14],[31,26],[42,17],[35,23]]],
    [4,'mul-3','三位数乘两位数',[[124,24],[203,15],[315,38],[248,26]]]
  ])lesson(g,id,title,'笔算乘法 部分积 口算 乘法分配律',sets,(a,b)=>{
    const one=b%10,ten=b-one,t=ten/10,partial=a*t,cut=54+238*ten/b;
    const draw=x=>{
      // 同一颜色标明同一部分积。第二行从十位写起，淡色的 0 用来解释位值。
      const cell=(n,y,last=0,c=navy)=>rep(String(n).length,i=>{
        const j=String(n).length-1-i;
        return txt(563-(j+last)*39,y,String(n)[i],30,c);
      });
      const a1=clip(x),a2=clip(x-1),label=x<.5?b+' 拆成 '+ten+' 和 '+one:
        x<1.5?a+' × '+one+' ＝ '+a*one:x<2.5?partial+' 个十':x<3.5?partial+' 个十是 '+10*partial:'两块面积相加';
      return txt(25,115,a,22)+txt((54+cut)/2,43,ten,26,blue)+txt((292+cut)/2,43,one,26,red)+
        box(54,66,238,100,paper,4,navy)+box(cut,67,291-cut,98*a1,sun,1)+box(55,67,cut-55,98*a2,mist,1)+
        line(cut,66,cut,166)+txt(158,219,label,24,x<1.5?red:blue)+
        show(a1-a2,box(545,7,36,123,'#fff2b4',8))+show(a2-clip(x-3),box(506,7,36,167,mist,8))+
        cell(a,25)+txt(345,65,'×',29)+txt(524,65,t,31,blue)+txt(563,65,one,31,red)+line(326,88,587,88)+
        show(a1,cell(a*one,134-18*a1,0,red))+
        show(a2,cell(partial,175-18*a2,1,blue))+show(x-2,txt(563,157,'0',28,gray))+
        show(x-3,line(326,187,587,187)+cell(a*b,220,0,green));
    };
    return result(a+'×'+b+'，把 '+b+' 拆开，积是多少？',a*b,'',[
      [b+'＝'+ten+'＋'+one,'把长方形分成两块。两块都高 '+a+'，一块宽 '+ten+'，另一块宽 '+one+'。'],
      [a+'×'+one+'＝'+a*one,'先算黄色这一块。乘的是 '+one+' 个一，第一行的末位写在个位。'],
      [a+'×'+t+'＝'+partial,'蓝色的 '+t+' 在十位，表示 '+t+' 个十。这里算出的是 '+partial+' 个十，所以末位 '+partial%10+' 要对准十位。'],
      [a+'×'+ten+'＝'+a*ten,'浅灰色的 0 帮你读出这一行的大小。列竖式时可以留空，但前面的数字不能往右挪。'],
      [a*ten+'＋'+a*one+'＝'+a*b,'相同数位对齐相加，两块拼成原来的长方形。']],
      draw,'看右边两行的末位，分别对准哪一位。');
  });
  for(const [g,id,title,sets] of [
    [3,'div-1','除数是一位数的笔算',[[156,3],[248,4],[315,5],[168,7]]],
    [4,'div-2','除数是两位数的试商',[[336,14],[483,21],[576,24],[728,28]]]
  ])lesson(g,id,title,'除法 笔算 试商 商 竖式',sets,(n,d)=>{
    const tens=Math.floor(n/10),a=Math.floor(tens/d),rest=tens-a*d,b=rest*10+n%10,k=b/d;
    const ones=n%10;
    return result('用竖式算 '+n+'÷'+d+'，商是多少？',n/d,'',[
      [tens+'÷'+d,'百位的 '+Math.floor(n/100)+' 不够分成 '+d+' 份，把百和十合起来，先分 '+tens+' 个十。'],
      [tens+'−'+d+'×'+a+'＝'+rest,'每份分到 '+a+' 个十，商的 '+a+' 对齐十位。还剩 '+rest+' 个十。'],
      [rest?rest+'×10＋'+ones+'＝'+b:'落下个位的 '+ones,rest?'余下的 '+rest+' 个十换成 '+rest*10+' 个一，再加上个位的 '+ones+' 个一。':'十位正好分完了，接着分个位。'],
      [b+'÷'+d+'＝'+k,'现在分的是 '+b+' 个一。每份得到 '+k+' 个一，所以 '+k+' 对齐个位。'],
      [n+'÷'+d+'＝'+n/d,'用乘法验算。'+n/d+'×'+d+'＝'+n+'，正好回到被除数。']],
      x=>{
        const row=(num,y,c=navy,right=349)=>rep(String(num).length,i=>txt(right-(String(num).length-i-1)*42,y,String(num)[i],29,c));
        const down=clip(x-1),phase=x<1.5?'先分十':x<2.5?'换成一':'再分一';
        return txt(102,68,phase,24,blue)+txt(102,112,x<1.5?tens+' 个十':b+' 个一',24,navy)+
          box(245,51,80,39,mist)+txt(190,71,d,29)+line(231,45,383,45)+line(231,45,217,89)+row(tens,71,navy,307)+txt(349,71,ones,29)+
          show(x,txt(307,21,a,29,blue)+row(a*d,105,blue,307)+line(245,126,328,126)+(rest?row(rest,145,navy,307):show(1-down,row(0,145,navy,307))))+
          show(down,txt(349,lerp(97,145,down),ones,28,red)+txt(487,112,rest+' 个十',24,blue)+txt(487,150,'换成 '+rest*10+' 个一',22,green))+
          show(x-2,txt(349,21,k,29,red)+row(b,181,red)+line(249,201,369,201))+
          show(x-3,txt(349,224,'0',26,green));
      },'看到余数后，先把余下的十换成一，再落下个位。');
  });
  // 算式结构：每一步把当前要计算的那组数折叠成结果。
  function chain(g,id,title,tags,sets,build){
    lesson(g,id,title,tags,sets,(...args)=>{
      const [q,a,rows]=build(...args);
      const draw=x=>rows.map(([formula],j)=>{
        const fade=clip(1-Math.abs(x-j)); if(!fade)return '';
        return show(fade,box(38,98+(j-x)*70,524,64,j===rows.length-1?mint:mist,14)+
          txt(300,130+(j-x)*70,formula,Math.min(34,Math.floor(500/formula.length)),j===rows.length-1?green:blue));
      }).join('')+banner('第 '+(Math.round(x)+1)+' 步')+rep(rows.length,i=>dot(300+(i-(rows.length-1)/2)*29,228,7,Math.round(x)>=i?blue:mist));
      return result(q,a,'',rows,draw,'逐步改写算式，观察先算哪一部分。');
    });
  }
  chain(3,'priority','四则混合运算顺序','先乘除后加减 脱式计算',[[6,3,5],[18,7,4],[13,8,6]],(a,b,c)=>[
    a+'＋'+b+'×'+c+' 等于多少？',a+b*c,[[a+'＋'+b+'×'+c,'先圈出乘法，前面的加数不要丢。'],[a+'＋'+b*c,'先算 '+b+'×'+c+'。'],['＝'+(a+b*c),'现在只剩加法。']]]);
  chain(3,'parentheses','小括号改变顺序','混合运算 脱式计算 括号',[[6,3,5],[8,7,4],[13,8,6]],(a,b,c)=>[
    '（'+a+'＋'+b+'）×'+c+' 等于多少？',(a+b)*c,[['（'+a+'＋'+b+'）×'+c,'括号里的数要先合在一起。'],[(a+b)+'×'+c,'括号里的和算好了，再做乘法。'],['＝'+((a+b)*c),'如果没有小括号，顺序就变了。']]]);


  // 数字卡按数级分组，先确定单位，再添占位的零。
  const bigBoard=(groups,x)=>rep(groups.length,i=>{
    const cx=300+(i-(groups.length-1)/2)*181,on=clip(x-i);
    return box(cx-83,63,166,119,[mist,peach,mint][i],13)+
      txt(cx,93,(['个级','万级','亿级'])[groups.length-1-i],23,gray)+
      show(on,txt(cx,140,groups[i],37,blue));
  });
  lesson(4,'read-large','大数的读法','万以上的数 数级 亿级 中间的零 读数',
    [['51003002','五千一百万三千零二','五千一百万零三千零二','五千一百万三千二百',
      [['5100 万读作五千一百万','万级末尾的两个 0 不读，读完五千一百再带上“万”。'],['3002 读作三千零二','3 和 2 中间的两个 0 连在一起，只读一个“零”。']]],
     ['2600040','二百六十万零四十','二百六十万四千','二十六万零四十',
      [['260 万读作二百六十万','万级末尾的 0 不读，再带上“万”。'],['0040 接着读零四十','前两个 0 连在一起，接着万级读一个“零”。末尾的 0 不读。']]],
     ['304050006','三亿零四百零五万零六','三亿四千零五万零六','三亿零四百五十万零六',
      [['先读三亿','从最高的亿级开始。'],['万级的 0405 读零四百零五万','开头的 0 要读，4 和 5 中间的 0 也要读。最后带上“万”。'],['0006 接着读零六','三个 0 连在一起，接着万级只读一个“零”。']]]],
    (s,a,b,c,groups)=>{
      const parts=s.match(/\d{1,4}(?=(?:\d{4})*$)/g);
      const steps=[['从右往左分级','每四位一级。分好级后，从最高级开始读。'],...groups,[a,'把各级连起来读。每级末尾的零不读。']];
      return result('数字 '+s+' 怎么读？',a,'',steps,x=>banner(s)+bigBoard(parts,x)+end(x-parts.length+1,a),'从最高级开始，一组一组读。',null,[b,a,c]);
    });
  lesson(4,'write-large','大数的写法','万以上的数 写数 数级 补零 亿级',[[3,26,8],[7,403,15],[6,70,520]],(a,b,c)=>{
    const parts=[String(a),String(b).padStart(4,'0'),String(c).padStart(4,'0')],v=Number(parts.join(''));
    return result(a+' 个亿、'+b+' 个万和 '+c+' 个一合起来是多少？',v,'',[
      ['亿级、万级、个级','每一级先留出位置。从最高的一级开始写。'],[a+' 亿','最高一级从第一个非零数字写起。'],
      [b+' 万 → '+parts[1],'万级要写足四位，在 '+b+' 前补 '+(4-String(b).length)+' 个 0。'],
      [c+' 个一 → '+parts[2],'个级也要写足四位，在 '+c+' 前补 '+(4-String(c).length)+' 个 0。'],
      [String(v),'把这三级按顺序连起来，补上的 0 都要写。']],
      x=>banner('每四位为一级')+bigBoard(parts,x)+end(x-2,String(v)),'按四位一级把数字摆好。');
  });
  lesson(4,'wan','改写成整万或整亿','数的改写 精确数 计数单位 万 亿',[[28,4],[315,4],[7,8],[43,8]],(v,k)=>{
    const n=v*10**k,u=k===4?'万':'亿';
    return result(n+' 里面有多少个'+u+'？',v,u,[
      ['1'+u+'＝'+10**k,'看清要用的计数单位。'],['末尾去掉 '+k+' 个 0','这里正好是整'+u+'数。'],[n+'＝'+v+u,'添上新单位，数的大小没有变。']],
      x=>banner('每 '+10**k+' 是 1 '+u)+show(1-clip(x*3),txt(300,124,n,36,navy))+show(clip(2*x-.7),txt(300-13*k,124,v,36,blue))+show(clip(2*x-.7)*(1-clip((x-1)*2)),txt(300+13*String(v).length,124,'0'.repeat(k),36,gray))+
        show((x-1.5)*2,txt(300-13*k+26*(String(v).length/2+1),124,u,32,red))+end(x,v+' 个'+u),
      '圈出末尾的一组零，换成更大的单位。');
  });
  // 先按个位或小数点对齐。空位保留为空格，不能拿别的数位顶上来比。
  function comparisonColumns(a,b){
    const [A,B]=[String(a),String(b)].map(n=>n.split('.'));
    const integers=Math.max(A[0].length,B[0].length),decimals=Math.max(A[1]?.length||0,B[1]?.length||0);
    const aligned=([units,tail=''])=>units.padStart(integers)+(decimals?'.'+tail.padEnd(decimals,'0'):'');
    const s=aligned(A),t=aligned(B),wide=A[0].length!==B[0].length,first=[...s].findIndex((v,i)=>v!==t[i]);
    return {s,t,wide,first,units:integers-1,high:A[0].length,low:B[0].length};
  }
  function compareDigits(a,b,d=0){
    const {s:A,t:B,wide,first:index,units,high,low}=comparisonColumns(a,b);
    const op=a>b?'＞':a<b?'＜':'＝',j=index<0?A.length-1:index;
    const align=d?'小数点对齐':'个位对齐';
    function draw(v){
      const cx=i=>300+(i-(A.length-1)/2)*55;
      return banner(wide?align+'，先看整数部分有几位':d?'先对齐小数点':'先比位数，再从高位比')+box(cx(v)-25,58,50,130,'#fff1ad')+
        rep(A.length,i=>txt(cx(i),94,A[i],36,blue)+txt(cx(i),151,B[i],36,red));
    }
    return result(a+' ○ '+b+'，圆圈里填哪个符号？',op,'',[
      [align,wide?(d?'小数点左边是整数部分。':'从个位向左排，每一列的数位要相同。')+'数一数两边各有几位。':d?'小数部分短的可以在末尾补 0，大小不变。':'这两个数位数一样，从最高位开始比较。'],
      [wide?'整数部分有 '+high+' 位和 '+low+' 位':index<0?'每位都相同':A[j]+op+B[j],
        wide?'上下两排最高位不同。整数部分位数多的那个数更大。':index<0?'每一位都一样，所以这两个数相等。':'在第一个不同的数位上，数字大的那个数更大。'],
      [a+op+b,'较大的数在数轴上更靠右。']],
      x=>draw(lerp(wide?units:0,j,x))+end(x,a+op+b),wide?'对齐后看两排最左边，哪一排多出了数位？':'把黄色框移到两数第一个不同的数位。',
      j>0&&index>=0?P(A.length-1,j,'向右移','格',draw,v=>v===j?'这里的数字不一样。':'从左边找第一处不同。'):null,['＞','＜','＝']);
  }
  lesson(2,'compare-place','多位数比大小','整数比较 万以内 读数 数位',[[3705,3750],[4287,4188],[802,809],[1000,999]],(a,b)=>compareDigits(a,b));
  lesson(4,'decimal-compare','小数比大小','小数性质 补零 小数位数',[[2.7,2.68],[5.04,5.4],[3.21,3.219],[10.5,9.75]],(a,b)=>compareDigits(a,b,3));
  for(const [g,id,title,sets] of [
    [4,'round-big','整万近似数',[[36500,10000],[72800,10000],[95000,10000]]],
    [4,'round-decimal','小数的近似数',[[3.46,0.1],[2.14,0.1],[6.75,0.1],[0.89,0.1]]]
  ])lesson(g,id,title,'四舍五入 取近似值 估算 省略尾数',sets,(n,u)=>{
    const L=Math.floor(n/u+1e-7),p=Math.round((n/u-L)*100)/100,z=L+Number(p>=.5),fix=x=>Number((x*u).toFixed(2));
    const v=fix(z),big=u>=1;
    const draw=x=>banner(big?'每一小格是 1000':'每一小格是 0.01')+
      line(67,126,533,126)+rep(11,i=>line(67+i*46.6,116,67+i*46.6,136,i===5?red:navy))+
      txt(67,167,fix(L))+txt(300,167,fix(L+.5),24,red)+txt(533,167,fix(L+1))+
      txt(67+466*p,65,n,24,blue)+pearl(67+466*lerp(p,z-L,x-1),101,blue,10)+end(x,n+' ≈ '+(big?z+'万':v));
    return result(big?n+' 省略万位后面的尾数，约是多少万？':n+' 保留一位小数，约是多少？',big?z:v,big?'万':'',[
      [fix(L)+' 到 '+fix(L+1),'先找左右相邻的两个候选值。'],['中点是 '+fix(L+.5),'看要保留的数位右边第一位，满 5 向前进 1。'],
      [n+' ≈ '+(big?z+'万':v),p>=.5?'到达或超过中点，向右取。':'没有到达中点，向左取。']],draw,'在数轴上找到中点，再判断往哪边取。');
  });

  // 改变顺序时保留每张数卡的颜色，让被交换的两个数可追踪。
  for(const [id,title,mul,sets] of [
    ['add-laws','加法交换律与结合律',false,[[38,25,62],[26,53,74],[47,16,53]]],
    ['mul-laws','乘法交换律与结合律',true,[[25,7,4],[125,3,8],[5,13,2]]]
  ])lesson(4,id,title,'简便计算 凑整 运算律',sets,(a,b,c)=>{
    const op=mul?'×':'＋',pair=mul?a*c:a+c,z=mul?pair*b:pair+b,question=[a,b,c].join(op);
    return result('怎样简便地算 '+question+'？填最后的得数。',z,'',[
      [question,'找一对能凑整的数。'],[[a,c,b].join(op),'交换后两个数的位置，结果不变。'],
      ['（'+a+op+c+'）'+op+b,'把前两个数结合，先算出 '+pair+'。'],[pair+op+b+'＝'+z,'再和剩下的数一起算。']],
      x=>{
        const t=clip(x),dy=Math.sin(t*Math.PI)*58;
        return show(x-1,box(42,77,331,105,'none',18,blue,3))+[a,b,c].map((n,i)=>{
          const u=i===0?115:i===1?lerp(300,485,t):lerp(485,300,t),v=130+(i===1?-dy:i===2?dy:0);
          return box(u-56,v-32,112,64,[mist,peach,sun][i])+txt(u,v,n,33);
        }).join('')+txt(207,130,op)+txt(392,130,op)+end(x-1,pair+op+b+'＝'+z);
      },'让能凑整的两张卡片挨在一起。');
  });
  lesson(4,'distribute','乘法分配律','简算 乘法运算律 拆分 合并',[[25,4,3],[8,10,2],[13,5,5],[24,4,6]],(a,b,c)=>{
    const cut=440*b/(b+c);
    return result(a+'×'+b+'＋'+a+'×'+c+' 的和是多少？',a*(b+c),'',[
      [a+'×'+b+'＋'+a+'×'+c,'两块长方形的高都一样。'],[a+'×（'+b+'＋'+c+'）','拼起来后，高不变，宽是两段宽的和。'],
      [a+'×'+(b+c)+'＝'+a*(b+c),'相同的因数只写一次。']],
      x=>{
        const gap=20*(1-clip(x));
        return txt(30,129,a)+box(80-gap,72,cut,112,mist,2,blue)+box(80+cut+gap,72,440-cut,112,peach,2,red)+
          txt(80+cut/2-gap,44,b)+txt(300+cut/2+gap,44,c)+txt(80+cut/2-gap,130,a*b,28,blue)+txt(300+cut/2+gap,130,a*c,28,red)+
          end(x,'总宽 '+(b+c)+'，面积 '+a*(b+c));
      },'合并同样高的两块，看看哪个因数没有变。');
  });
  chain(4,'division-rule','商不变的规律','同时扩大 缩小 除法 简算',[[360,40],[4800,600],[810,90]],(a,b)=>{
    const u=b%100?10:100;
    return [a+'÷'+b+' 的商是多少？',a/b,[[a+'÷'+b,'找出两个数末尾共同的零。'],['（'+a+'÷'+u+'）÷（'+b+'÷'+u+'）','被除数和除数同时除以相同的非零数。'],[a/u+'÷'+b/u+'＝'+a/b,'商不变，计算更简单。']]];
  });

  // 十格条与百格板。分数、小数、百分数共用同样大的 1。
  function hundred(v){
    return rep(100,i=>{const x=56+(i%10)*20,y=31+Math.floor(i/10)*20;
      return box(x,y,18,18,mist,2)+show(v-i,box(x,y,18,18,i<10*Math.floor(v/10)?blue:green,2));
    });
  }
  for(const [g,id,title,sets] of [
    [3,'tenths','认识一位小数',[[3],[7],[6],[4]]],
    [4,'hundredths','小数的意义与计数单位',[[26],[43],[68],[51]]],
    [6,'percent','百分数的意义',[[37],[62],[85],[48]]]
  ])lesson(g,id,title,'小数 分数 十分之一 百分之一 百分率 百分比 百格图',sets,n=>{
    const d=g===3?10:100,percent=g===6,a=percent?n:n/d;
    const draw=v=>hundred(v*(100/d))+txt(422,80,d===10?'一行是 1/10':'一格是 1/100',25)+txt(422,134,'涂了 '+Math.floor(v)+(d===10?' 行':' 格'),27,blue);
    return result('把整块板看作 1，平均分成 '+d+' 份，取 '+n+' 份。用'+(percent?'百分数':'小数')+'表示是多少？',a,percent?'%':'',[
      ['1 ÷ '+d+' ＝ 1/'+d,'每份一样大，整块板的大小始终不变。'],[n+' 个 1/'+d,'按份涂色，数到 '+n+' 份就停。'],
      [n+'/'+d+'＝'+a+(percent?'%':''),percent?'百分之几就写成几个百分之一，再用 % 表示。':'分母是 '+d+'，用'+(d===10?'一':'两')+'位小数表示。']],
      x=>draw(lerp(1,n,x))+show(x-1,txt(422,189,a+(percent?'%':''),35,green)),
      '让蓝绿色部分占 '+n+' 份。',P(d,n,'涂色',d===10?'行':'格',draw,v=>v===n?'涂色部分占整块板的几分之几？':'每一份一样大。'));
  });
  for(const [g,id,title,op,dp,sets] of [
    [3,'decimal-simple','一位小数加减法','＋',1,[[17,8],[23,14,'−'],[35,19],[48,17,'−']]],
    [4,'decimal-plus','小数加法','＋',2,[[235,126],[340,75],[158,286]]],
    [4,'decimal-minus','小数减法','−',2,[[305,128],[560,315],[700,236]]]
  ])lesson(g,id,title,'小数点对齐 竖式 小数计算',sets,(a,b,o)=>columns(a,b,o||op,dp));
  lesson(4,'decimal-zero','小数的性质','补零 去零 化简小数 小数末尾',[[6,0],[23,2],[5,3]],(a,b)=>{
    const v=b+a/(a>=10?100:10),s=v.toFixed(3),trimmed=String(v);
    return result('把 '+s+' 写成最简小数，是多少？',v,'',[
      [s,'先看哪些零在小数的末尾。'],['只去掉末尾的 0','小数中间的零以及整数部分的零不能随意去掉。'],[s+'＝'+v,'末尾添上或去掉零，小数大小不变。']],
      x=>banner('小数点的位置没有变')+rep(s.length,i=>{const cx=300+(i-(s.length-1)/2)*71;
        return show(i>=trimmed.length?1-clip(x):1,box(cx-31,86,62,78,i>=trimmed.length?sun:mist)+txt(cx,125,s[i],39));})+end(x,trimmed),
      '让末尾的零离开，比较小数的大小。');
  });
  lesson(4,'shift','小数点移动','扩大到原来的10倍 100倍 1000倍 缩小到十分之一 小数点移动规律',[[123,1,2],[456,2,-1],[783,1,-2],[263,1,1]],(digits,point,shift)=>{
    const value=idx=>Number((digits*10**(idx-3)).toFixed(4)),n=value(point),a=value(point+shift),op=shift>0?'×':'÷',m=10**Math.abs(shift);
    const paint=v=>{
      const px=i=>300+(i-1)*70;
      return banner('看小数点落在哪一位后面')+rep(5,i=>{
        const idx=i-2;
        return txt(px(idx+.5),126,idx<0?'0':String(digits)[idx],40,idx<Math.min(0,v-1)?'none':navy);
      })+dot(px(v),145,10,sun)+dot(px(v),145,5,red);
    };
    return result(n+op+m+' 等于多少？',a,'',[
      [n+op+m,'先看是乘还是除。'],['向'+(shift>0?'右':'左')+'移 '+Math.abs(shift)+' 位','每移动一位，相邻数位之间就差 10 倍。'],
      [n+op+m+'＝'+a,'数位不够就补零，结果写成通常的形式。']],
      x=>paint(point+shift*clip(x))+end(x,String(a)),
      '移动小数点，看每个数字所在的数位变化。',P(Math.abs(shift),Math.abs(shift),'已移','位',v=>paint(point+Math.sign(shift)*v),v=>v===Math.abs(shift)?'位置正确。':'从起点向'+(shift>0?'右':'左')+'移动。'));
  });


  // 小数乘除。先让位值变成整数，再用缩放倍数解释小数点的位置。
  lesson(5,'decimal-times','小数乘小数','积的小数位数 小数乘法 估算',[[1.2,0.4],[2.3,1.5],[3.6,0.7],[0.8,0.9]],(a,b)=>{
    const A=Math.round(a*10),B=Math.round(b*10),z=A*B/100;
    return result(a+'×'+b+' 等于多少？',z,'',[
      [a+'×'+b,'两个因数各有一位小数。'],[A+'×'+B+'＝'+A*B,'每个因数都乘 10，积就扩大到原来的 100 倍。'],
      [A*B+'÷100＝'+z,'算出的 '+A*B+' 是原来积的 100 倍，要除以 100。'+(A*B<100?'个位不够写，在小数点左边补 0。':'把小数点向左移两位。')]],
      x=>banner('看两个因数和积怎么一起变')+[a,b,z].map((v,i)=>{
        const back=i===2,k=back?100:10,cx=105+195*i,p=clip(back?x-1:x);
        const head=back?184-65*p:119+65*p,col=back?green:blue;
        return box(cx-71,56,142,62,back?mint:mist)+show(back?x-1:1,txt(cx,85,v,32,navy))+
          show(x,txt(cx,212,Math.round(v*k),31,col))+
          show(p,line(cx-49,back?184:119,cx-49,head,col,3)+
            line(cx-57,head+(back?8:-8),cx-49,head,col,3)+line(cx-41,head+(back?8:-8),cx-49,head,col,3)+
            txt(cx+9,151,back?'÷100':'×10',24,col));
      }).join('')+txt(202,87,'×')+txt(398,87,'＝')+show(x,txt(202,212,'×')+txt(398,212,'＝')),
      '先把两个因数变成整数，再把积缩回去。');
  });
  lesson(5,'decimal-divide','除数是小数的除法','小数除法 商不变 小数点移动',[[4.8,0.6],[2.1,0.7],[6.24,1.2],[3.75,0.15]],(a,b)=>{
    const k=b<.2?100:10,A=Number((a*k).toFixed(2)),B=Math.round(b*k),z=Number((A/B).toFixed(2));
    return result(a+'÷'+b+' 的商是多少？',z,'',[
      [a+'÷'+b,'先看除数有几位小数。'],[A+'÷'+B,'两个数同时乘 '+k+'，商不变，除数变成整数。'],
      [A+'÷'+B+'＝'+z,'把商乘原来的除数，看看能不能得到被除数。']],
      x=>[a,b].map((v,i)=>{
        const cx=175+250*i;
        return box(cx-90,17,180,56,mist)+txt(cx,45,v,32)+show(x,txt(cx,106,'×'+k,24,red)+
          txt(cx,lerp(130,161,x),[A,B][i],33,blue));
      }).join('')+txt(300,46,'÷')+show(x,txt(300,162,'÷'))+end(x,z+' × '+b+' ＝ '+a),
      '同时移动两个小数点，让除数成为整数。');
  });
  lesson(5,'repeat','循环小数与循环节','商的近似数 重复 数字 无限小数',[[1,3,'3'],[2,11,'18'],[4,11,'36'],[7,11,'63']],(a,b,period)=>{
    const seq=period.repeat(8).slice(0,8),k=period.length,r=a*10%b;
    const turns=Array.from({length:k},(_,i)=>{
      const prev=i?r:a,after=prev*10%b;
      return [prev*10+'÷'+b+'＝'+seq[i]+'……'+after,'将 '+prev+' 换成 '+prev*10+' 个更小的单位。商写 '+seq[i]+'，余 '+after+'。'];
    });
    return result(a+'÷'+b+'＝0.'+seq+'…，最短的循环节是什么？',Number(period),'',[
      [a+'＜'+b,'整数部分商 0，余 '+a+'。想一想，继续除时下一位的数字由什么决定？'],
      ...turns,['余数又是 '+a,'和最开始的余数相同，接下来每一步都会照原样重复。'],
      ['循环节是 '+period,'找能不断重复的最短一组数字。']],
      x=>banner(x<k+1?'看余数怎样决定下一位':'余数相同，下一轮就一样')+txt(76,115,'0.',36)+rep(8,i=>{
        const cx=138+i*55,again=i>=k,light=again?(x-k)*8/k-Math.floor(i/k):x-i;
        return show(light,box(cx-26,79,52,68,Math.floor(i/k)%2?mist:sun)+txt(cx,115,seq[i],36));
      })+show(x-k,txt(568,115,'…'))+
        txt(300,187,x<1?'开始时余 '+a:x<2&&k===2?'余 '+r:'余数回到 '+a,24,blue)+
        show(x-k-1,txt(300,230,'最短循环节　'+period,25,green)),
      '一位一位继续除，观察余数会不会回到起点。');
  });

  // 因数与倍数。每个数字都经过同一条整除规则筛选。
  function sieve(n,test,p,cols=10){
    const rows=Math.ceil(n/cols),h=Math.min(59,193/rows),w=520/cols;
    return rep(n,i=>{
      const u=i+1,cx=40+(i%cols+.5)*w,y=54+(Math.floor(i/cols)+.5)*h,on=clip(p*n-i);
      return box(cx-w*.45,y-h*.43,w*.9,h*.86,mist)+show(on,test(u)?box(cx-w*.45,y-h*.43,w*.9,h*.86,sun):'')+
        txt(cx,y,u,Math.min(24,h*.66),test(u)&&on>0?navy:on>.8?gray:navy);
    });
  }
  lesson(5,'factor','找一个数的因数','整除 因数 因数对 一对一对找',[[12],[16],[18],[20],[24]],n=>{
    const ds=Array.from({length:n},(_,i)=>i+1).filter(i=>n%i===0);
    const draw=x=>banner('用 1 到 '+n+' 逐个试除')+sieve(n,v=>n%v===0,x/2,Math.ceil(n/2));
    return result(n+' 有多少个不同的正因数？',ds.length,'个',[
      [n+'÷1＝'+n,'从 1 开始试，能整除就涂色。'],['成对找，不重复','一个因数乘另一个因数，正好等于 '+n+'。'],[ds.join('、'),'数一数涂色的数，共 '+ds.length+' 个。']],
      draw,'从 1 开始逐个试除，能整除的格子会亮起来。',
      P(n,n,'试到','',v=>draw(v*2/n),v=>!v?'从 1 开始。':n%v===0?n+'÷'+v+'＝'+n/v+'，能整除。':'除不尽，跳过。'));
  });
  lesson(5,'multiple','找一个数的倍数','倍数 整除 非零倍数',[[4,6],[3,5],[5,4],[6,5]],(n,k)=>{
    const v=k*n;
    return result(n+' 的第 '+k+' 个正倍数是多少？',v,'',[
      [n+'×1＝'+n,'从 1 倍开始，不把 0 算进去。'],[n+'×'+(k-1)+'＝'+(v-n),'每次向后跳 '+n+' 格。'],[n+'×'+k+'＝'+v,'倍数可以继续往后找，没有最大的倍数。']],
      x=>banner('每次增加 '+n)+sieve(30,i=>i%n===0,lerp(n,v-n,x)/30+n*clip(x-1)/30),
      '每隔 '+n+' 格点亮一个数，找到指定的倍数。',
      P(30,v,'数到','',i=>sieve(30,j=>j%n===0,i/30),i=>'点亮了 '+Math.floor(i/n)+' 个正倍数。'));
  });
  lesson(5,'even-odd','奇数和偶数','2的倍数 2的倍数特征 2 的倍数特征 单数 双数 零 0',[[15],[18],[9],[12],[0]],n=>{
    const a=n%2?'奇数':'偶数',r=Math.floor(n/2);
    return result(n+' 是奇数还是偶数？',a,'',[
      ['两颗一组','看看能不能正好两两配对。'],[n+'÷2＝'+r+(n%2?'……1':''),n%2?'有一颗没找到同伴。':'没有余数，能被 2 整除。'],
      [n+' 是'+a,n===0?'0 除以 2 得 0，0 也是偶数。':'个位是 0、2、4、6、8 的整数都是偶数。']],
      x=>banner(n+' 颗珠子配对')+rep(r,i=>show(x*r-i,box(300+(i-(r-1)/2)*55-23,63,46,122,mint,20,green)))+
        rep(n,i=>pearl(300+(Math.floor(i/2)-(r-1)/2)*55,91+(i%2)*65,i===2*r&&x>.8?red:blue))+end(x,a),
      '把珠子两两配对，看看有没有落单的。',null,['奇数','偶数']);
  });
  for(const [d,sets] of [[3,[[123,124,125],[341,342,343],[712,713,714]]],[5,[[118,120,122],[345,346,347],[721,724,725]]]]){
    lesson(5,'divisible-'+d,d+' 的倍数特征','整除 个位 数字和 倍数',sets,(...nums)=>{
      const a=nums.find(n=>n%d===0),sum=n=>String(n).split('').reduce((v,c)=>v+Number(c),0),rule=d===3?'看各位数字之和':'看个位是不是 0 或 5';
      return result(nums.join('、')+' 中哪个是 '+d+' 的倍数？',a,'',[
        [rule,'把三个数并排放好。'],[d===3?nums.map(sum).join('、'):nums.map(n=>n%10).join('、'),d===3?'各位数字的和能被 3 整除，原数就是 3 的倍数。':'个位是 0 或 5 的整数能被 5 整除。'],
        [a+'÷'+d+'＝'+a/d,'用除法检查，余数是 0。']],
        x=>banner(rule)+nums.map((n,i)=>{
          const cx=110+i*190;
          return box(cx-80,68,160,76,mist)+rep(3,j=>txt(cx+(j-1)*36,106,String(n)[j],34,x>.45&&(d===3||j===2)?red:navy))+
            show(x,txt(cx,174,d===3?String(n).split('').join('＋')+'＝'+sum(n):'个位 '+n%10,23,blue))+
            show(x-1,n===a?txt(cx,223,'能整除',25,green):'');
        }).join(''),'找出判断倍数时要看的数字。',null,nums.map(String));
    });
  }
  lesson(5,'prime','质数和合数','素数 合数 因数 1既不是质数也不是合数',[[13],[15],[1],[17],[21],[2]],n=>{
    const ds=Array.from({length:n},(_,i)=>i+1).filter(i=>n%i===0),a=n===1?'都不是':ds.length===2?'质数':'合数';
    return result(n+' 是质数、合数，还是都不是？',a,'',[
      ['先找因数','用正整数试除，找出所有能整除它的数。'],[ds.join('、'),'共有 '+ds.length+' 个正因数。'],
      [n===1?'1 只有一个正因数':n+' 是'+a,'正整数中，只有两个正因数的是质数，超过两个的是合数。']],
      x=>banner('试除 '+n)+sieve(Math.max(n,10),v=>n%v===0,clip(x),Math.max(n,10)>18?11:9),
      '找齐涂色的格子，再按因数的个数分类。',null,['质数','合数','都不是']);
  });
  for(const multi of [false,true]){
    lesson(5,multi?'lcm':'gcd',multi?'最小公倍数':'最大公因数',multi?'公倍数 倍数 通分':'公因数 因数 约分',multi?[[4,6],[6,9],[5,4],[3,8]]:[[12,18],[16,24],[12,16],[18,24]],(a,b)=>{
      const z=multi?a*b/gcd(a,b):gcd(a,b),test=(k,v)=>multi?k%v===0:v%k===0;
      const candidates=Array.from({length:24},(_,i)=>i+1).filter(k=>test(k,a)&&test(k,b));
      const draw=x=>banner('蓝 '+a+'　红 '+b+'　黄色表示共有')+
        rep(24,i=>{const k=i+1,cx=52+45*(i%12),cy=97+Math.floor(i/12)*88,both=test(k,a)&&test(k,b);
          return box(cx-20,cy-30,40,60,mist)+show(x-1,both?box(cx-20,cy-30,40,60,sun):'')+
            txt(cx,cy,k,22)+show(x,test(k,a)?dot(cx,cy-21,4.5,blue):'')+
            show(x-1,test(k,b)?dot(cx,cy+21,4.5,red):'');});
      return result(a+' 和 '+b+' 的'+(multi?'最小公倍数':'最大公因数')+'是多少？',z,'',[
        ['对照 1 到 24','用两种颜色做记号。'],['先标 '+a+' 的'+(multi?'倍数':'因数'),'每个符合的数上面放一个蓝点。'],
        [candidates.join('、'),'再给符合 '+b+' 的数加红点，带两种点的就是共同的。'],[String(z),multi?'最小的正公倍数是第一个黄色数。':'最后一个黄色数是最大的公因数。']],
        draw,'叠上蓝点和红点，找两种标记都有的数。');
    });
  }


  // 分数条始终把同样长的一条当作 1。分母改变，只移动分割线。
  const F=(a,b)=>a+'/'+b;
  function bar(y,a,b,color=blue,alpha=1){
    const width=414;
    return box(50,y,width,47,mist,2)+box(50,y,width*clip(a/b),47,color,2)+
      rep(b-1,i=>show(alpha,line(50+(i+1)*width/b,y,50+(i+1)*width/b,y+47,paper,3)))+
      box(50,y,width,47,'none',2,navy);
  }
  function barLabel(y,label,c=navy){return txt(526,y+23,label,26,c)}
  function cuts(y,b,x,color=navy){return rep(b-1,i=>show(x,line(50+(i+1)*414/b,y,50+(i+1)*414/b,y+47,color,2)))}
  lesson(3,'fraction','认识几分之一和几分之几','分子 分母 平均分 分数初步认识',[[3,5],[1,4],[5,8],[2,3]],(a,b)=>{
    const draw=v=>banner('整条彩带看作 1')+bar(95,v,b)+txt(300,181,'平均分成 '+b+' 份');
    return result('一条彩带平均分成 '+b+' 份，取其中 '+a+' 份，占整条的几分之几？',F(a,b),'',[
      ['平均分成 '+b+' 份','分母写总份数，前提是每一份一样大。'],['每份是 1/'+b,'分子写取了几份。'],[a+' 个 1/'+b+' 是 '+F(a,b),'读作'+b+'分之'+a+'。']],
      x=>draw(x<=1?x:lerp(1,a,x-1))+show(x-1,barLabel(95,F(a,b),blue)),
      '让蓝色覆盖 '+a+' 份。',P(b,a,'涂色','份',draw,v=>v===a?'下面写总份数，上面写取了几份。':'只涂题目要的份数。'));
  });
  lesson(5,'frac-unit','分数单位','单位1 一个整体 分数单位 几个几分之一',[[5,8],[4,7],[3,10]],(a,b)=>{
    const draw=v=>banner('每一小格的大小相同')+bar(92,v,b)+barLabel(92,F(v,b),blue);
    return result(F(a,b)+' 的分数单位是多少？',F(1,b),'',[
      [F(a,b),'先看分母，单位“1”被平均分成 '+b+' 份。'],['这里取了 '+a+' 份','把涂色的部分一份一份拿走，只留一份。'],
      ['1/'+b,'这样的一份就是它的分数单位。']],
      x=>draw(Math.round(lerp(a,1,x/2)))+end(x,'每一份都是 1/'+b),'只保留一小格，读出它表示的分数。',
      P(b,1,'保留','份',draw,v=>v===1?'这就是一个分数单位。':'试试只留一份。',a));
  });
  lesson(5,'improper','假分数与带分数','真分数 假分数化带分数 整数部分',[[7,4],[8,3],[8,5],[13,6]],(a,b)=>{
    const whole=Math.floor(a/b),rest=a%b;
    return result('把 '+F(a,b)+' 化成带分数，整数部分是几？',whole,'',[
      ['每 '+b+' 份是 1','分子比分母大，要用不止一条完整的彩带。'],
      [a+'÷'+b+'＝'+whole+'……'+rest,'看看能涂满几条，还剩几份。'],[F(a,b)+'＝'+whole+' 又 '+F(rest,b),'商是整数部分，余数作分子，分母不变。']],
      x=>rep(3,i=>bar(18+i*64,clip((a*clip(x)-i*b)/b)*b,b,i<whole?blue:green)+
          show(i>whole?0:x-1,barLabel(18+i*64,i<whole?'1':F(rest,b),i<whole?blue:green)))+end(x,whole+' 个整条，另有 '+F(rest,b)),
      '每涂满一条就得到一个整数。');
  });
  for(const reduce of [false,true]){
    lesson(5,reduce?'reduce':'equivalent',reduce?'约分到最简分数':'分数的基本性质',
      '等值分数 分子分母 同乘同除 约分 扩分',[[2,3,4],[3,5,3],[1,4,3],[3,4,2]],(p,q,k)=>{
        const [a,b,c,d]=reduce?[p*k,q*k,p,q]:[p,q,p*k,q*k],op=reduce?'÷':'×';
        return result(reduce?'把 '+F(a,b)+' 约成最简分数。':'把 '+F(a,b)+' 改写成分母是 '+d+' 的分数，分子是多少？',reduce?F(c,d):c,'',[
          [F(a,b),'上下两条一样长，蓝色部分也要保持一样长。'],[b+op+k+'＝'+d,reduce?'分子和分母的最大公因数是 '+k+'。':'把每一份都再平均分成 '+k+' 份。'],
          [F(a,b)+'＝'+F(c,d),'分子和分母同时'+(reduce?'除以':'乘')+k+'，分数大小不变。']],
          x=>banner('两条的蓝色一样长')+bar(68,a,b)+barLabel(68,F(a,b))+
            bar(151,p,q,blue)+cuts(151,q*k,reduce?1-clip(x):clip(x),paper)+show(x-1,barLabel(151,F(c,d),green)),
          reduce?'把相邻的小份合成大份。':'细分下面的彩带，保持蓝色长度不变。');
    });
  }
  lesson(5,'denominator','通分','最小公倍数 同分母 异分母 分数性质',[[1,3,1,4],[2,3,3,5],[3,4,1,6],[1,2,2,5]],(a,b,c,d)=>{
    const m=b*d/gcd(b,d),f=a*m/b,g=c*m/d;
    return result('把 '+F(a,b)+' 和 '+F(c,d)+' 通分，最小公分母是多少？',m,'',[
      ['分母是 '+b+' 和 '+d,'每份大小不同，先找合适的小格。'],[m+' 是最小公倍数',(m===b?'上条每份保持不变':'上条每一份切成 '+m/b+' 格')+'，'+(m===d?'下条每份保持不变':'下条每一份切成 '+m/d+' 格')+'。现在每小格都占整条的 1/'+m+'。'],
      [F(f,m)+' 和 '+F(g,m),'蓝色有 '+a+'×'+m/b+'＝'+f+' 格，红色有 '+c+'×'+m/d+'＝'+g+' 格。彩带长度没变。']],
      x=>banner('用同一把尺子量两条彩带')+bar(68,a,b)+bar(150,c,d,red)+
        cuts(68,m,clip(x),paper)+cuts(150,m,clip(x),paper)+
        barLabel(68,x<1.5?F(a,b):F(f,m),blue)+barLabel(150,x<1.5?F(c,d):F(g,m),red),
      '把两条都分成同样大小的小格。');
  });
  for(const hard of [false,true]){
    lesson(hard?5:3,hard?'compare-frac':'compare-parts',hard?'异分母分数比大小':'同分子或同分母比大小',
      '分数比较 分数条 通分 单位1',hard?[[2,3,3,4],[3,5,1,2],[3,4,5,8],[1,3,3,8]]:[[2,5,4,5],[1,3,1,6],[3,7,1,7],[1,8,1,4]],
      (a,b,c,d)=>{
        const m=b*d/gcd(b,d),f=a*m/b,g=c*m/d,op=f>g?'＞':'＜';
        return result(F(a,b)+' ○ '+F(c,d)+'，圆圈里填什么符号？',op,'',[
          [F(a,b)+' ○ '+F(c,d),'用同样长的两条彩带表示相同的整体。'],
          [hard?F(f,m)+' ○ '+F(g,m):b===d?'分母相同':'分子都是 1',hard?'先通分，每份一样大。':b===d?'每份一样大，取的份数越多，分数越大。':'整体相同，平均分的份数越多，每份越小。'],
          [F(a,b)+op+F(c,d),'比较两段彩色部分的长度。']],
          x=>banner('两个整体同样大')+bar(60,a,b)+bar(147,c,d,red)+barLabel(60,hard&&x>=1?F(f,m):F(a,b),blue)+barLabel(147,hard&&x>=1?F(g,m):F(c,d),red)+
            (hard?cuts(60,m,x,paper)+cuts(147,m,x,paper):'')+line(50+414*a/b,62,50+414*a/b,lerp(106,197,x),navy,2)+end(x,F(a,b)+op+F(c,d)),
          '让两条彩带左端对齐，比较两段的长度。',null,['＞','＜','＝']);
      });
  }
  for(const hard of [false,true])for(const minus of [false,true]){
    const op=minus?'−':'＋';
    const sets=hard?(minus?[[3,4,1,3],[5,6,1,4],[2,3,1,5],[7,8,1,2]]:[[1,3,1,4],[2,5,1,3],[1,6,1,2],[1,4,1,8]]):
      (minus?[[5,7,2,7],[7,8,4,8],[4,5,2,5]]:[[2,7,3,7],[2,5,1,5],[1,8,4,8]]);
    lesson(hard?5:3,(hard?'unlike-':'like-')+(minus?'minus':'plus'),(hard?'异':'同')+'分母分数'+(minus?'减法':'加法'),
      '分数加减法 通分 分数单位',sets,(a,b,c,d)=>{
        const m=b*d/gcd(b,d),f=a*m/b,g=c*m/d,v=f+(minus?-g:g),answer=frac(v,m);
        const draw=x=>{
          const t=clip(x-1),cut=hard?clip(x):0,reduce=answer!==F(v,m);
          const first=hard&&cut>.5?F(f,m):F(a,b),second=hard&&cut>.5?F(g,m):F(c,d);
          return bar(48,a,b)+show(1-t,barLabel(48,first,blue))+bar(141,0,d)+show(1-t,barLabel(141,second,red))+
            box(50+414*(minus?f-g:f)/m*t,141-93*t,414*g/m,47,minus?peach:red,2)+
            cuts(48,b,1,paper)+cuts(141,d,1,paper)+cuts(48,m,cut,paper)+cuts(141,m,cut,paper)+
            (minus?show(t,line(50+414*(f-g)/m,95,50+414*f/m,48,red,4)):'')+
            show(t,txt(300,228,reduce&&x>2.5?F(v,m)+' ＝ '+answer:'每格 1/'+m+'，合计 '+v+' 格',24,green));
        };
        return result(F(a,b)+op+F(c,d)+' 等于多少？'+(hard?'填最简分数。':'用分数表示。'),answer,'',[
          [F(a,b)+op+F(c,d),hard?'每份大小不同，要先通分。':'分母相同，表示每一份一样大。'],
          [hard?F(f,m)+op+F(g,m):f+op+g+'＝'+v,hard?(m===b?'上条每份保持不变':'上条每份分成 '+m/b+' 格')+'，'+(m===d?'下条每份保持不变':'下条每份分成 '+m/d+' 格')+'。每格都是 1/'+m+'，只算格数。':'每份都是 1/'+m+'，只算份数。'],
          [F(f,m)+op+F(g,m)+'＝'+F(v,m),(minus?'拿掉':'添上')+g+' 份，'+(minus?'剩下':'合起来')+' '+v+' 份，分母仍是 '+m+'。'],
          ...(answer===F(v,m)?[]:[[F(v,m)+'＝'+answer,'分子分母同时除以 '+gcd(v,m)+'，化成最简分数。']])],
          draw,minus?'把第二条的彩色部分移到上面，划掉同样长的一段。':'把第二段接到第一段的末尾。');
    });
  }
  lesson(5,'decimal-fraction','分数与小数互化','分数与除法 除法关系 有限小数',[[3,4],[2,5],[7,10],[1,4]],(a,b)=>{
    const count=100*a/b;
    return result('把 '+F(a,b)+' 化成小数，是多少？',a/b,'',[
      [F(a,b)+'＝'+a+'÷'+b,'分子相当于被除数，分母相当于除数。'],[F(a,b)+'＝'+F(count,100),'也可以把整块板分成 100 个小格。'],
      [F(count,100)+'＝'+a/b,'反过来，把小数写成百分之几再约分。']],
      x=>hundred(count*clip(x))+txt(428,82,F(a,b),32,blue)+show(x,txt(428,135,F(count,100),28,green))+
         show(x-1,txt(428,187,a/b,29,green)),'把涂色的一部分换算成百分之一的小格。');
  });
  lesson(6,'times-integer','分数乘整数','分数乘法 同分母连加',[[1,5,3],[2,9,4],[1,6,4],[2,7,3]],(a,b,k)=>{
    const answer=frac(a*k,b);
    const draw=v=>banner('每次增加 '+F(a,b))+bar(89,0,b)+rep(k,i=>box(50+414*i*a/b,89,414*a/b*clip(v-i),47,i%2?red:blue,1))+cuts(89,b,1,paper)+
      box(50,89,414,47,'none',2,navy)+txt(300,181,'已经放入 '+Math.floor(v)+' 段');
    return result(F(a,b)+'×'+k+' 等于多少？填最简分数。',answer,'',[
      [F(a,b)+'×'+k,'乘整数表示几个相同的分数相加。'],[Array(k).fill(F(a,b)).join('＋'),'每段都是 '+a+' 个 1/'+b+'。'],
      [a+'×'+k+'÷'+b+'＝'+answer,'分子乘整数，分母不变，最后约分。']],
      x=>draw(lerp(1,k,x))+end(x,'占整条的 '+answer),'把同样长的几段依次接起来。',
      P(k,k,'接上','段',draw,v=>'一共涂了 '+v*a+' 小格。'));
  });
  lesson(6,'times-fraction','分数乘分数','面积模型 一个数的几分之几 分数乘法',[[2,3,3,4],[3,5,1,2],[3,4,2,3],[2,5,3,4]],(a,b,c,d)=>{
    const ans=frac(a*c,b*d);
    const draw=(p,v)=>box(81,32,310,194,paper,1,navy)+box(81,32,310*a/b*p,194,'#b2bbff',0)+
      box(81,32,310,194*v/d,'#ffdf8e99',0)+box(81,32,310*a/b*p,194*v/d,green,0)+
      rep(b-1,i=>line(81+310*(i+1)/b,32,81+310*(i+1)/b,226,navy,2))+
      rep(d-1,i=>line(81,32+194*(i+1)/d,391,32+194*(i+1)/d,navy,2))+
      txt(488,79,'先取 '+F(a,b),24,blue)+txt(488,124,'再取 '+F(c,d),24,red);
    return result(F(a,b)+' 的 '+F(c,d)+' 是多少？填最简分数。',ans,'',[
      ['先取 '+F(a,b),'竖着分成 '+b+' 列，涂其中 '+a+' 列。'],['再取其中的 '+F(c,d),'横着分成 '+d+' 行，取其中 '+c+' 行，重合部分变绿。'],
      [F(a*c,b*d),'整张有 '+b+'×'+d+'＝'+b*d+' 格，绿色有 '+a+'×'+c+'＝'+a*c+' 格。分母数整张，分子数重叠。'],
      [F(a,b)+'×'+F(c,d)+'＝'+ans,gcd(a*c,b*d)>1?'分子分母同时除以 '+gcd(a*c,b*d)+'，约成最简分数。':'分子和分母只有公因数 1，已经是最简分数。']],
      x=>draw(1,c*clip(x))+show(x-1,txt(488,174,F(a*c,b*d),27,green))+show(x-2,txt(488,219,ans===F(a*c,b*d)?'已最简':'＝ '+ans,23,green)),'横着取几行，看看绿色部分占整张纸的多少。',
      P(d,c,'横向取','行',v=>draw(1,v),v=>'重合了 '+a*v+' 小格。'));
  });
  lesson(6,'inverse','倒数','乘积为1 分数 0没有倒数',[[3,5],[4,7],[5,2],[1,8]],(a,b)=>{
    return result(F(a,b)+' 的倒数是多少？用分数或整数表示。',frac(b,a),'',[
      [F(a,b),'两个数的乘积是 1，就互为倒数。'],['交换分子与分母','非零分数可以这样交换，0 没有倒数。'],
      [F(a,b)+'×'+frac(b,a)+'＝1','把原数和它的倒数相乘检验。']],
      x=>{
        const t=clip(x),dx=53*Math.sin(Math.PI*t);
        return banner('谁和它相乘等于 1？')+line(260,129,340,129)+txt(300+dx,lerp(88,169,t),a,36,red)+txt(300-dx,lerp(169,88,t),b,36,blue)+end(x,'倒数是 '+frac(b,a));
      },'让分子和分母绕过分数线交换位置。');
  });
  lesson(6,'divide-integer','分数除以整数','平均分 分数除法 乘倒数',[[3,4,2],[2,5,3],[4,7,2],[3,5,2]],(a,b,k)=>{
    const ans=frac(a,b*k);
    const draw=v=>bar(58,a,b)+barLabel(58,F(a,b),blue)+cuts(58,b*k,v,paper)+
      show(v,bar(151,a,b*k,green)+barLabel(151,F(a,b*k),green));
    return result(F(a,b)+' 平均分成 '+k+' 份，一份是多少？填最简分数。',ans,'',[
      [F(a,b)+'÷'+k,'把已有的一段平均分。'],[F(a,b)+'×1/'+k,'求其中的一份，就是取原来这段的 1/'+k+'。'],
      [F(a,b)+'×1/'+k+'＝'+ans,'分母乘 '+k+'，分子不变，最后化成最简分数。']],
      x=>draw(clip(x))+end(x,'每份是整个单位的 '+ans),'把每一小格再平分，只取其中一份。');
  });
  lesson(6,'divide-fraction','除以一个分数','分数除法 包含除 乘倒数',[[3,4,1,8],[2,3,1,6],[4,5,2,5],[3,5,1,5]],(a,b,c,d)=>{
    const k=a*d/(b*c),pieces=a*d/b;
    const draw=(v,p=1)=>banner('每小段长 '+F(c,d))+bar(64,a,b)+barLabel(64,p<.5?F(a,b):F(pieces,d),blue)+cuts(64,d,p,paper)+
      rep(k,i=>{const w=414*c/d,u=50+i*w;return show(v-i,box(u,145,w-2,44,i%2?sun:peach,3,red)+txt(u+w/2,167,i+1,23));});
    return result(F(a,b)+' 里面有几个 '+F(c,d)+'？',k,'个',[
      [F(a,b)+'÷'+F(c,d),'把除数当作小尺子，看看能量几次。'],
      [b===d?'蓝条占 '+pieces+' 格':F(a,b)+'＝'+F(pieces,d),'把整条平均分成 '+d+' 格，蓝色占 '+pieces+' 格。现在一格是 1/'+d+'。'],
      [pieces+'÷'+c+'＝'+k,'每把小尺子长 '+c+' 格，'+pieces+' 格里能放下 '+k+' 把。'],
      [F(a,b)+'×'+frac(d,c)+'＝'+k,'把长度换成小格数，就是乘 '+d+'。每 '+c+' 格分一组，就再除以 '+c+'。合起来是乘除数的倒数 '+frac(d,c)+'。']],
      x=>draw(k*clip(x-1),clip(x))+show(x-2,txt(300,230,'先 × '+d+'　再 ÷ '+c+'　合起来 × '+frac(d,c),24,green)),
      '把一把把小尺子首尾相接，量到蓝条末尾。',
      P(Math.floor(d/c),k,'放入','段',drawWithLimit,v=>v===k?'正好量完。':v<k?'还没到蓝条末尾。':'超过了蓝条。'));
    function drawWithLimit(v){
      return draw(v)+rep(Math.max(0,v-k),i=>box(50+(i+k)*414*c/d,145,414*c/d-2,44,peach,3,red));
    }
  });
  lesson(6,'convert-pct','百分数、小数与分数互化','百分比 分母100 约分 百分率',[[35],[75],[40],[12],[65]],n=>{
    return result('把 '+n+'% 化成最简分数。',frac(n,100),'',[
      [n+'%＝'+F(n,100),'百分号表示以 100 为分母。'],[n+'%＝'+n/100,'写成小数，就是把百分号前的数除以 100。'],
      [F(n,100)+'＝'+frac(n,100),'分子和分母同时除以 '+gcd(n,100)+'，化成最简分数。']],
      x=>hundred(n)+txt(422,74,n+'%',32,blue)+show(x,txt(422,130,n/100,30,red))+show(x-1,txt(422,186,frac(n,100),30,green)),
      '保持涂色面积，切换三种数的写法。');
  });
  lesson(6,'negative','负数和数轴','正数 负数 相反意义的量 零 方向',[[3],[5],[2],[4]],n=>{
    return result('在数轴上，从 0 向左走 '+n+' 格，每格表示 1，到了哪个数？',-n,'',[
      ['起点是 0','0 既不是正数，也不是负数。'],['向左走 1 格到 −1','0 的左边是负数，右边是正数。'],
      ['向左 '+n+' 格到 −'+n,'离 0 越远的负数越小。']],
      x=>banner('每一格表示 1')+rail(-5,5,-(x<=1?x:lerp(1,n,x-1)))+end(x,'位置是 −'+n),
      '从 0 向左走，找到指定的位置。',
      P(5,n,'向左','格',v=>rail(-5,5,-v),v=>v===0?'停在原点。':'你到了 −'+v+'。'));
  });

  // 零的意义由空盘、空组和乘除互逆分别说明。
  lesson(1,'zero','认识 0 与加减法','零 空集 0的认识 0的加减法 一个也没有',[[5,'＋'],[7,'−'],[6,'−',true],[4,'＋'],[3,'−',true]],(a,op,all=false)=>{
    const b=all?a:0,z=all?0:a;
    const draw=v=>banner(all?'把左盘的珠子拿走':'右盘是空的')+
      box(34,65,238,114,paper,40,blue)+box(328,65,238,114,paper,40,red)+
      rep(a,i=>{const t=clip(v-i);return pearl(lerp(153,447,t)+(i%4-1.5)*47,98+Math.floor(i/4)*47,t>.5?red:blue,17);})+
      txt(153,215,'左盘',23,blue)+txt(447,215,all?'拿走的':'右盘',23,red);
    return result(a+op+b+' 等于多少？',z,'',[
      ['左盘 '+a+' 颗','先数左边的珠子。'],
      [all?'拿走 '+a+' 颗':'右盘 0 颗',all?'全部拿走，看看左盘。':op==='＋'?'把右盘的珠子加进来，一颗也没增加。':'要拿走 0 颗，一颗都不动。'],
      [a+op+b+'＝'+z,all?'一颗也没有，用 0 表示。':'加上或减去 0，原来的数量不变。']],
      x=>draw(all?a*clip(x):0)+show(x,txt(447,121,all?'':'0',35,red))+show(x-1,txt(300,121,all?'→':op,29,navy)),
      all?'把左盘清空。':'观察空盘，看看数量有没有变化。');
  });
  lesson(1,'teen','十几是怎样组成的','11到20 11～20 认识20以内的数 十个一 一个十 捆小棒',[[14],[17],[12],[19],[11]],n=>{
    const draw=v=>banner('一捆是 10 根')+
      rep(n,i=>{const t=clip(v/10);return box(lerp(300+(i-(n-1)/2)*28,i<10?95+i*11:255+(i-10)*30,t),70,8,115,i<10?blue:green,4)})+
      show(v/10,box(83,109,130,33,sun,10,red)+txt(148,125,'10',23,red));
    return result(({14:'这里一共有多少根小棒？',17:'蓝色和绿色小棒加起来有几根？',12:'把这一排小棒的总数写下来。',19:'数一数，这里有多少根小棒？',11:'一共摆出了多少根小棒？'})[n],n,'根',[
      ['满 10 根捆一捆','先把蓝色小棒收在一起。'],['1 个十和 '+(n-10)+' 个一','整捆的放左边，零散的放右边。'],
      ['10＋'+(n-10)+'＝'+n,'先读十，再读剩下的几个一。']],
      x=>draw(10*clip(x))+end(x,'共 '+n+' 根'),'把蓝色的十根小棒捆在一起。');
  });
  lesson(3,'zero-times','有零的乘法','0乘任何数 乘0 因数是0 空组 连加',[[3],[4],[5],[6]],n=>{
    const draw=x=>banner(n+' 个空盒，每盒 0 颗')+rep(n,i=>{
      const u=300+(i-(n-1)/2)*88;
      return box(u-36,74,72,82,paper,14,navy)+show(clip(x*n-i),txt(u,115,'0',32,blue));
    })+end(x,'合起来还是 0 颗');
    return result(n+' 个盒子，每盒有 0 颗珠子，合起来有多少颗？',0,'颗',[
      ['每盒 0 颗','一个盒子都没有装珠子。'],[Array(n).fill(0).join('＋')+'＝0','把几个 0 加起来，总数还是 0。'],
      ['0×'+n+'＝0','一个因数是 0，积就是 0。']],draw,'依次打开盒子，看看有没有珠子。');
  });
  lesson(3,'zero-divide','为什么除数不能是 0','0 的除法 0除以非零数 除数为零 没有意义 0÷0 乘除互逆',
    [[7,0],[0,6],[0,0],[9,0],[0,4]],(a,b)=>{
      const bad=b===0,none=a>0&&bad,answer=bad?'没有意义':'0';
      const reason=none?'不论商填几，乘 0 都不能得到 '+a+'。':bad?'任何数乘 0 都得 0，商不能唯一确定。':'只有 0 乘 '+b+' 得 0。';
      return result('算式 '+a+'÷'+b+' 应该怎样判断？',answer,'',[
        ['□×'+b+'＝'+a,'从乘法倒着想，商乘除数要等于被除数。'],
        ['试填 0、1、2、3',reason],[a+'÷'+b+(bad?' 没有意义':'＝0'),bad?'所以 0 不能作除数。':'0 除以一个非零数，商是 0。']],
        x=>banner('商 × 除数 ＝ 被除数')+rep(4,i=>{
          const u=115+(i%2)*280+45,y=90+Math.floor(i/2)*69;
          return box(u-117,y-27,234,54,mist)+txt(u-45,y,i+'×'+b+'＝',26)+
            show(clip(x*4-i),txt(u+47,y,i*b,28,i*b===a?green:red));
        })+end(x,bad?'除数不能为 0':'只有商是 0 才满足'),
        '把不同的数填进方框，检查乘积。',null,['0','1','没有意义']);
    });
  for(const division of [false,true]){
    lesson(3,division?'estimate-div':'estimate-mul',division?'除法估算':'乘法估算',
      '估算 近似数 口算 乘除估算 多位数',division?[[182,3],[238,4],[354,6],[404,8]]:[[198,4],[304,3],[397,2],[503,6]],(a,b)=>{
        const ref=division?Math.round(a/(10*b))*10*b:Math.round(a/100)*100;
        const op=division?'÷':'×',z=division?ref/b:ref*b,u=division?10*b:100,px=300+220*(a-ref)/u;
        return result('估算 '+a+op+b+'，先把 '+a+(division?' 看成最近的、能被 '+b+' 整除的整十数。':' 看成最接近的整百数。')+'结果约是多少？',z,'',[
          ['找附近好算的数',division?'试试哪个整十数既接近被除数，又能被除数整除。':'找离第一个因数最近的整百数。'],
          [a+' ≈ '+ref,'只调整第一个数，'+b+' 保持不变。'],
          [a+op+b+' ≈ '+ref+op+b+'＝'+z,'估算值比准确值略'+(ref>a?'大':'小')+'，所以要用约等号。']],
          x=>banner(division?'每个刻度都能被 '+b+' 整除':'蓝点靠近哪一个整百数？')+
            line(64,125,536,125)+rep(3,i=>line(80+i*220,116,80+i*220,135)+txt(80+i*220,162,ref+(i-1)*u,28))+
            pearl(lerp(px,300,x),105,blue,12)+txt(px,70,a,25,blue)+end(x,ref+op+b+'＝'+z),
          '把蓝点移到最近的刻度，换成好算的数。');
      });
  }
  lesson(4,'product-rule','积的变化规律','积的变化规律 扩大 缩小 乘法 因数变化',[[3,4,2],[2,6,3],[4,5,2],[3,3,4]],(a,b,k)=>{
    const draw=v=>{
      const step=Math.min(40,494/(b*k));
      return banner(a+' 行，列数变成原来的 '+Math.round(v)+' 倍')+
        rep(k,j=>rep(a*b,i=>{
          const col=i%b,row=Math.floor(i/b);
          const cx=300+((j-(k-1)/2)*b+(col-(b-1)/2))*step,cy=126+(row-(a-1)/2)*step;
          return dot(cx,cy,step*.34,mist)+show(v-j,pearl(cx,cy,j%2?green:blue,step*.34));
        }));
    };
    return result('已知 '+a+'×'+b+'＝'+a*b+'。第一个因数不变，第二个因数变成原来的 '+k+' 倍，新的积是多少？',a*b*k,'',[
      [a+'×'+b+'＝'+a*b,'先记住第一组有多少颗。'],[b+'×'+k+'＝'+b*k,'行数不变，每一行的颗数变成原来的 '+k+' 倍。'],
      [a*b+'×'+k+'＝'+a*b*k,'一个因数不变，另一个因数变成几倍，积也变成几倍。']],
      x=>draw(1+(k-1)*clip(x))+end(x,a+'×'+b*k+'＝'+a*b*k),
      '把同样大小的点阵接在右边。',P(k-1,k-1,'新增','组',v=>draw(v+1),v=>'现在共有 '+(v+1)+' 组，每组 '+a*b+' 颗。'));
  });
  lesson(3,'zero-quotient','商中间为什么写 0','除法 占位 商中间有0 不够除 零 竖式',[[612,3],[816,4],[824,4],[515,5]],(a,b)=>{
    const z=a/b,h=Math.floor(a/100),t=Math.floor(a/10)%10,p=a%100;
    return result(a+'÷'+b+' 等于多少？',z,'',[
      [h+'÷'+b+'＝'+h/b,'先分百位，商的百位写 '+h/b+'。'],[t+'＜'+b,'十位不够每份分到一个十，要在商的十位写 0 占位。'],
      [p+'÷'+b+'＝'+p/b,'剩下的十换成一，和个位合起来继续分。'],[a+'÷'+b+'＝'+z,'中间的 0 不能省，否则数位就变了。']],
      x=>txt(70,104,'被除数',22)+txt(70,188,'商',22)+rep(3,i=>{
        const u=195+i*140;
        return txt(u,43,['百位','十位','个位'][i],24)+box(u-58,75,116,56,i===1?peach:mist)+txt(u,103,String(a)[i],31)+
          box(u-58,157,116,56,i===1?sun:mint)+show(clip(x*2-i),txt(u,185,String(z)[i],31,i===1?red:green));
      })+show(x-1,line(315,139,498,139,red,4)),'对齐数位，留意商的十位。');
  });
  chain(4,'brackets','中括号与四则运算','中括号 小括号 四则混合运算 顺序',[[48,14,6,2],[84,29,5,2],[96,19,7,2]],(a,b,c,d)=>{
    const v=b-c,j=v/d;
    return [a+'÷［（'+b+'−'+c+'）÷'+d+'］ 等于多少？',a/j,[
      [a+'÷［（'+b+'−'+c+'）÷'+d+'］','从最里面的小括号开始。'],[a+'÷［'+v+'÷'+d+'］','再算中括号里面的除法。'],[a+'÷'+j,'最后才算最外面的除法。'],['＝'+a/j,'按顺序检查有没有漏掉运算符号。']]];
  });
  lesson(6,'mix-fraction','分数混合运算','分数四则运算 先乘后加 分数乘法 通分',[[1,3,1,2,1,2],[1,4,2,3,1,2],[1,6,3,5,1,3],[1,5,5,6,1,2]],(a,b,c,d,e,f)=>{
    const den=d*f,top=c*e,m=den*b/gcd(den,b),l=a*m/b,r=top*m/den,q=F(a,b)+'＋'+F(c,d)+'×'+F(e,f),ans=frac(l+r,m);
    return result(q+' 等于多少？填最简分数。',ans,'',[
      [q,'先算乘法，第一项不动。'],[F(a,b)+'＋'+frac(top,den),'红条缩短到原来的 '+F(e,f)+'。'],
      [F(l,m)+'＋'+F(r,m),'把两个加数都化成分母为 '+m+' 的分数。'],['＝'+ans,'合并两段，再把结果写成最简分数。']],
      x=>bar(51,a,b)+barLabel(51,F(a,b),blue)+bar(142,0,d)+
        box(50+414*a/b*clip(x-2),142-91*clip(x-2),414*lerp(c/d,top/den,x),47,red,2)+
        cuts(142,d,1-clip(x),paper)+cuts(51,m,x-1,paper)+cuts(142,m,x-1,paper)+
        show(1-clip(x-2),barLabel(142,x<1?F(c,d):frac(top,den),red))+end(x-1,'合起来占 '+ans),
      '先缩短红条，分成同样大小的格，再接到蓝条后面。');
  });

  // 直接操作教具。档位代表真实数量、位置或选择，整档之外只做视觉插值。
  // 第 0 题用于示范。练习保留同样的教具与手势，把读数和最后一步留给孩子。
  function equip(m,id,args,practice){
    const [a,b,c,d,e,f]=args,I=Math.round,abs=Math.abs;
    const cap=(n,max)=>Math.max(0,Math.min(n,max));
    const hit=(key,s)=>'<g data-hit="'+key+'">'+s+'</g>';
    const pad=(x,y,w,h)=>box(x,y,w,h,'transparent',0);
    const ring=(x,y,r,color=blue)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+color+'" stroke-width="2.5" stroke-dasharray="5 5"/>';
    const tag=(x,y,s,color=navy,w=155)=>box(x-w/2,y-22,w,44,'#fff9dd',12)+txt(x,y,s,24,color);
    const handle=(x,y,vertical=false)=>hit('grip',dot(x,y,20,'#f1bc48')+dot(x,y-3,19,sun)+
      (vertical?line(x-9,y-6,x+9,y-6,navy,3)+line(x-9,y+1,x+9,y+1,navy,3):line(x-4,y-11,x-4,y+7,navy,3)+line(x+4,y-11,x+4,y+7,navy,3))+pad(x-28,y-30,56,60));
    const note=(s,c=green)=>txt(300,229,s,24,c);
    const num=y=>Number(y.toFixed(6));
    function item(goal,max,target,draw,label,hint,opts={}){
      const {init=0,...settings}=opts;
      const read=(fn,v)=>typeof fn==='function'?fn(I(v)):fn;
      return {goal,min:0,max,step:1,init,draw,label:v=>read(label,v),
        hint:v=>read(hint,v),solved:v=>abs(v-target)<.02,...settings};
    }
    function conclude(kind,lab,insight,question,answer,distractor,why=insight){
      const choices=[...new Set([String(answer),...[distractor].flat().map(String)])];
      if((id.length+String(question).length+String(answer).length)%2)choices.reverse();
      const verbs=[
        ['拨一拨','看数位','tens thousands'],
        ['拨一拨','看落点','jump negative'],
        ['数一数','看次序','count ordinal'],
        ['移一移','看凑十','bridge'],
        ['拿一拿','看破十','borrow'],
        ['分一分','看分法','share divide rest parts'],
        ['摆一摆','看点阵','groups table product-rule'],
        ['试一试','看竖式','carry regroup carry-3 regroup-3 mul-1 decimal-simple decimal-plus decimal-minus zero-quotient'],
        ['试商','看竖式','div-1 div-2'],
        ['拆一拆','看分块','mul-2 mul-3 distribute'],
        ['选一选','看顺序','priority parentheses brackets mix-fraction'],
        ['读零','看读法','read-large'],
        ['补零','看写法','write-large'],
        ['换单位','看改写','wan'],
        ['移一移','看变化','decimal-times decimal-divide shift division-rule decimal-zero add-laws mul-laws'],
        ['比一比','看大小','compare-place decimal-compare compare-parts compare-frac compare'],
        ['试一试','看估算','estimate-mul estimate-div round-big round-decimal'],
        ['涂一涂','看份数','tenths hundredths fraction frac-unit improper percent times-fraction'],
        ['量一量','看分法','divide-integer divide-fraction'],
        ['拼一拼','看分合','like-minus like-plus unlike-minus unlike-plus times-integer'],
        ['找一找','看图解','factor multiple prime gcd lcm even-odd divisible-3 divisible-5 repeat'],
        ['换一换','看变化','inverse equivalent reduce denominator decimal-fraction convert-pct']
      ];
      const labels=verbs.find(row=>row[2].split(' ').includes(id));
      if(labels){lab.tab=labels[0];m.explainTab=labels[1];}
      m.kind=kind;m.lab=lab;m.insight=insight;
      m.checkpoint={ask:question,answer:String(answer),choices,why};
      return m;
    }
    const axis=(start,width,max)=>({
      move:o=>cap(o.v0+(o.x-o.x0)*max/width,max),tap:o=>cap(I((o.x-start)*max/width),max)
    });
    const scene=(label,g)=>banner(label)+g;
    const legacy=m.draw;
    // 卡片只用于需要判断、分类或定位的题，按卡片位置触发，不替学生顺次播放答案。
    function choose(goal,caption,options,index,explain,drawTop){
      const n=options.length,w=536/n,x=i=>32+w*(i+.5);
      const pick=o=>cap(Math.floor((o.x-32)/w)+1,n);
      return item(goal,n,index+1,v=>{
        const j=I(v)-1;
        return (drawTop?drawTop(j,v):banner(caption))+
          rep(n,i=>{
            const t=clip(1-abs(v-i-1)),y=179-9*t;
            return hit('pick'+i,box(x(i)-w*.45,y-32,w*.9,71,'#d6d9ec',14)+box(x(i)-w*.45,y-37,w*.9,69,
              t>.5?sun:mist,14,t>.5?navy:blue)+txt(x(i),y-2,options[i],Math.min(30,Math.floor((w*.83)/String(options[i]).length)),navy));
          })+show(v,note(j===index?'选对了，看看理由':'换一张试试',j===index?green:red));
      },v=>v?'选了 '+options[v-1]:'点一张卡片',v=>v?explain[v-1]:caption,{
        discrete:true,card:true,begin:o=>o.y>117&&o.y<227&&o.x>=30&&o.x<570,move:pick,tap:pick,end:pick
      });
    }
    if(id==='bridge'||id==='plus'){
      const full=id==='bridge',k=full?10-a:b,p=a+b;
      const top=i=>66+i*52,bottom=i=>300+(i-(b-1)/2)*60;
      m.q='十格盒里有 '+a+' 颗蓝珠，盒外有 '+b+' 颗红珠。合起来一共有几颗？';
      m.steps=[
        [a+'＋'+b,'盒子一排有 10 个位置。蓝珠不动，先看还有几个空格。'],
        [full?'10−'+a+'＝'+k:a+'＋'+b+'＝'+p,full?'盒子正好缺 '+k+' 颗。只拿这几颗，别把红珠全倒进去。':'每放一颗，就从 '+a+' 往后数一个数。'],
        ...(full?[[b+'＝'+k+'＋'+(b-k),'放进去的 '+k+' 颗和外面剩的 '+(b-k)+' 颗，就是原来的 '+b+' 颗红珠。']]:[]),
        [full?'10＋'+(b-k)+'＝'+p:p+'−'+b+'＝'+a,full?'一整盒不用重数，接着数盒外的就行。':'把红珠拿出来检查，盒里应该只剩原来的蓝珠。']
      ];
      // 操作时记住选中的是哪一颗、落在哪一格。回放独立采用自然顺序。
      const beads=Array.from({length:b},(_,i)=>i),slots=Array.from({length:10-a},(_,i)=>i);
      function swap(arr,i,j){[arr[i],arr[j]]=[arr[j],arr[i]]}
      const slotAt=o=>I((o.x-top(a))/52);
      function place(o){
        const rank=slots.indexOf(slotAt(o));
        if(rank<o.v0||o.v0>=k)return o.v0;
        swap(slots,rank,o.v0);
        return o.v0+1;
      }
      function tray(v,o,replay=false){
        const r=I(v),moving=o?.moved&&o?.bead!==undefined?o.bead:-1;
        let s=scene(r===k?(full?'十格正好装满':'红珠全部入盒'):'一盒最多装 10 颗',
          box(38,52,524,66,paper,14,navy,3)+rep(9,i=>line(92+i*52,56,92+i*52,115,i===4?navy:'#ced0e9',i===4?4:2))+
          rep(a,i=>pearl(top(i),85,blue,18))+
          rep(10-a,i=>hit('slot',ring(top(a+i),85,17,i<k?green:gray)+pad(top(a+i)-24,55,48,60))));
        for(let rank=0;rank<b;rank++){
          const i=replay?rank:beads[rank],slot=replay?rank:slots[rank]??rank,t=clip(v-rank);
          if(i===moving)continue;
          const x=lerp(bottom(i),top(a+slot),t),y=lerp(179,85,t)-24*Math.sin(Math.PI*t);
          s+=hit('bead'+i,pearl(x,y,red,19)+pad(x-28,y-29,56,58));
        }
        if(moving>=0)s+=pearl(cap(o.x-21,558)+21,cap(o.y-21,218)+21,red,20);
        s+=note(practice&&!replay?(full?'先凑满一盒，再数盒外的红珠':'把蓝珠、红珠合起来数'):'盒里 '+(a+r)+' 颗　　盒外 '+(b-r)+' 颗',r===k?green:navy);
        return s;
      }
      m.draw=x=>tray(full?k*clip(x-1):k*(1-abs(x-1)),null,true)+
        (full?show(Math.min(clip(x),1-clip(x-1)),txt(300,137,'还空 '+k+' 格',21,green)):'');
      const lab=item(full?'把红珠拖进上面的空格，凑满一盒。也可以直接点红珠。':'把下面的红珠都放进盒子。点一下放一颗，点盒里的红珠可退回。',k,k,tray,
        v=>v===k?(practice?(full?'凑满一盒了':'两种珠子合好了'):full?'10＋'+(b-k)+'＝'+p:'一共 '+p+' 颗'):'已移入 '+v+' 颗',
        v=>v===k?(full?'已经进盒的红珠算在 10 颗里，只要再加盒外的。':'蓝珠和红珠都算，一颗只数一次。'):'空格还放得下 '+(10-a-v)+' 颗。',
        {hideRange:true,buttons:[['放一颗',v=>Math.min(k,v+1)],['退一颗',v=>Math.max(0,v-1)]],
          begin:o=>{
            if(o.y<131)return true;
            const i=/^bead/.test(o.tag)?Number(o.tag.slice(4)):I((o.x-bottom(0))/60);
            const rank=beads.indexOf(i);
            if(rank<o.v0||o.v0>=k||o.y>214)return false;
            swap(beads,rank,o.v0);o.bead=i;return true;
          },
          move:o=>o.bead===undefined?o.v0:o.v0+clip((o.y0-o.y)/90),
          end:o=>o.bead!==undefined&&o.y>=37&&o.y<=131?place(o):o.v0,
          tap:o=>{
            if(o.bead!==undefined)return Math.min(k,o.v0+1);
            const rank=slots.indexOf(slotAt(o));
            if(rank<0||o.y<37||o.y>131)return o.v0;
            if(rank>=o.v0)return place(o);
            swap(slots,rank,o.v0-1);swap(beads,rank,o.v0-1);
            return o.v0-1;
          }});
      return conclude('math',lab,full?'挪珠子只改变位置。凑成 10 以后，盒外只加剩下的红珠。':'两种颜色合在一起，一颗只数一次。',full?'装满后，原来的 '+b+' 颗红珠里还剩几颗在盒外？':'开始时盒里有几颗？',full?b-k:a,full?b:a+b);
    }
    if(id==='count'||id==='ordinal'||id==='parts'){
      const rank=id==='ordinal',split=id==='parts',k=split?b:rank?a-b+1:a;
      const width=rank?-50:50,origin=300-width*(a-1)/2,coord=i=>origin+i*width;
      function row(v){
        const t=I(v);
        return banner(split?'黄扣两边合起来有 '+a+' 颗':rank?'从右边出发，遇到红珠就停':'从左边出发，数过的会亮起')+
          line(31,129,569,129,'#c4c7dc',5)+rep(a,i=>{
            const z=clip(v-i),x=coord(i),y=129-21*z;
            return hit('bead'+i,pearl(x,y,rank&&i===k-1?red:split?(z>.5?blue:red):(z>.5?blue:gray),18)+
              (practice?'':show(z,txt(x,173,i+1,23,blue)))+pad(x-24,78,48,112));
          })+handle(coord(v-.5),73)+note(practice?(split?'左边 '+t+' 颗　数一数右边':rank?'从右数，红珠也要算进去':'一边拨，一边报数'):
            split?'左边 '+t+' 颗　右边 '+(a-t)+' 颗':t?'数到第 '+t+' 颗':'拨动黄扣开始数');
      }
      const lab=item(split?'拖动黄扣，把 '+b+' 颗珠子分到左边。':rank?'从最右边数。拖黄扣或点红珠，找到它从右起的位置。':'从左到右点珠子，或拉动黄扣，数完整排。',a,k,row,
        v=>v===k?(practice?(split?'分好了，数右边':rank?'数到红珠了':'数完整排了'):split?'右边 '+(a-k)+' 颗':rank?'右起第 '+k+' 颗':'一共 '+a+' 颗'):
          split?'左边 '+v+' 颗':v?(practice?'接着数':'已数 '+v+' 颗'):'还没开始',
        v=>v===k?(split?'两边的珠子合起来，应该和原来一样多。':rank?'最后一个数就是红珠的位置。':'最后报到的数就是总数。'):v>k?'往回拨一点。':rank?'从右端往左数。':'再往右移一格。',
        {...axis(coord(-.5),width*a,a),tap:o=>cap(I((o.x-origin)/width)+1,a)});
      return conclude('numbers',lab,split?'分界可以移动，两边的颗数加起来始终一样。':rank?'从左、从右各数一次，红珠被数了两次。':'一颗配一个数，数到最后一颗时就停。',split?'把分界往右挪一格，左边会怎样？':rank?'从右数到红珠，红珠自己要算进去吗？':'每颗珠子应该被数几次？',split?'多 1 颗':rank?'要算进去':'一次',split?'少 1 颗':rank?'不用算':'两次');
    }
    if(id==='compare'){
      const n=Math.min(a,b),goal=4;
      const display=v=>banner('两排的第一颗对齐，才好比较')+
        rep(n,j=>show(v-3,box(53+55*j,56,54,148,mint,24,green)))+
        rep(a,j=>pearl(80+j*55,91,blue,18))+
        rep(b,j=>hit('lower',pearl(80+55*j+24*(4-v),169,red,18)))+
        handle(80+24*(4-v),221)+line(80,50,80,66,navy,2);
      m.draw=x=>display(4*clip(x));
      return conclude('numbers',item('把红珠往左拖，先对齐最左边的两颗。能配几对？',4,goal,display,
        v=>v===4?'两排对齐了':'先让左端对齐',v=>v===4?'看哪边还有珠子没有同伴。':'抓住下面一排往左挪。',{...axis(176,-96,4),tap:o=>o.x<132?4:cap(o.v0+1,4)}),
        '拉长珠子之间的距离不会增加数量。把两排配成对，多出的就是差。','一对珠子里有几颗蓝珠？','1 颗','2 颗');
    }
    if(id==='minus'||id==='borrow'){
      const base=id==='borrow'?10:a;
      const draw=v=>{
        const k=I(v),cx=j=>300+(j-(base-1)/2)*50;
        return banner(id==='borrow'?'从这一整排的 10 颗里拿':'从右往左，拿走的珠子会变红')+
          rep(base,i=>{const t=clip(v-base+i+1),x=cx(i);return hit('take'+(base-i),ring(x,98,16,gray)+
            pearl(x,98+67*t,t>.4?red:blue,17)+pad(x-25,63,50,132));})+
          rep(a-base,i=>pearl(cx(i),221,green,15))+handle(cx(base-v-.5),59)+
          txt(a-base?421:300,222,'已拿走 '+k+' 颗',24,navy);
      };
      const lab=item('把黄扣往左拖，拿走 '+b+' 颗。从右边数，点第几颗就拿走几颗。',base,b,draw,
        v=>v===b?(practice?'拿够了，数剩下的':'还剩 '+(a-b)+' 颗'):'拿走 '+v+' 颗',
        v=>v===b?(a>base?'没拿走的蓝珠和下排的绿珠合起来，才是剩下的。':'红珠已经拿走了，只数蓝珠。'):v>b?'拿多了，退回一点。':'还要拿走 '+(b-v)+' 颗。',{
          ...axis(300+25*base,-50*base,base),tap:o=>/^take/.test(o.tag)?Number(o.tag.slice(4)):o.v0});
      const spare=a-base;
      return conclude('math',lab,spare?'从一整排里减掉 '+b+'，另一边的 '+spare+' 颗还在。':'拿走的和剩下的合起来，应该和原来一样多。',spare?'为什么最后要加回 '+spare+'？':'拿走的红珠算在剩下的里面吗？',spare?'绿珠没有被拿走':'不算',spare?'要再拿走一次':'算');
    }
    if(id==='tens'||id==='thousands'){
      const j=b,k=Number(String(a)[j]),len=String(a).length,p=places[len-j-1],u=10**(len-j-1),at=Math.min(125,528/len),cx=300+(j-(len-1)/2)*at;

      function board(v){
        const seed=String(a),k=I(v);
        return rep(len,i=>{
          const x=300+(i-(len-1)/2)*at,n=i===j?v:+seed[i];
          return hit('digit'+i,box(x-at*.48,7,at*.96,246,i===j?'#fff0ae':mist,10)+txt(x,31,places[len-i-1]+'位',22)+
            line(x,55,x,198,gray,3)+rep(9,h=>show(n-h,box(x-24,185-15*h,48,12,i===j?red:blue,5)))+
            txt(x,226,I(n),29,i===j?red:navy));
        })+handle(cx+at*.28,193-v*15,true);
      }
      const lab=item('把黄色这档补回去，让计数器显示 '+a+'。向上拨珠，向下退珠。',9,k,board,
        v=>v===k?(practice?'数位拨好了':p+'位的 '+k+' 表示 '+k*u):p+'位有 '+v+' 颗',
        v=>v===k?(practice?'一颗代表 '+u+'，这一档合起来是多少？':'这一档每颗代表 '+u+'，共 '+k+' 个 '+u+'。'):v<k?'还没到题目里的数字。':'再放下几颗。',{
          move:o=>cap(o.v0+(o.y0-o.y)/15,9),tap:o=>cap(I((203-o.y)/15),9)});
      return conclude('numbers',lab,'同一颗珠子，放在不同的数位，代表的大小不同。',p+'位上一颗珠子表示多少？',u,u*10);
    }
    if(id==='teen'){
      const stickAt=o=>cap((o.x-(300-(a-1)*14+4.5))/28+1,10);
      const draw=v=>banner('把散的小棒收成一捆')+rep(a,i=>{
        const t=clip(v-i);
        const sx=300+(i-(a-1)/2)*28,ex=74+i*12;
        const start=lerp(sx,270+(i-10)*30,clip(v/10));
        return box(i<10?lerp(sx,ex,t):start,74-12*Math.sin(t*Math.PI),9,112,i<10?blue:green,4);
      })+show(v-9,tag(131,128,'1 个十',red,149))+note(I(v)===10?'绿色的有几个一？':'已收 '+I(v)+' 根');
      return conclude('numbers',item('从蓝色小棒开始，向右扫过 10 根，把它们捆成一个十。',10,10,draw,
        v=>v===10?(practice?'捆成一个十了':'共 '+a+' 根'):'收好 '+v+' 根',
        v=>v===10?(practice?'数数散着的几根，想想十位与个位各写几。':'1 个十和 '+(a-10)+' 个一，合起来是 '+a+'。'):'一捆要满 10 根。',{begin:o=>o.y>=54&&o.y<=202,move:stickAt,tap:o=>I(stickAt(o))}),
        '十几的十位写 1，表示一捆十根。散着的几根写在个位。','十位上的 1 表示几根小棒？',10,1);
    }
    if(['carry','regroup','carry-3','regroup-3','decimal-simple','decimal-plus','decimal-minus'].includes(id)){
      const take=id.includes('regroup')||id==='decimal-minus'||c==='−';
      const dp=id==='decimal-simple'?1:id.startsWith('decimal-')?2:0;
      const place=dp===2?'百分位':dp===1?'十分位':'个位',up=dp===2?'十分位':dp===1?'个位':'十位';
      const A=a%10,B=b%10,loan=take&&A<B,carry=!take&&A+B>=10,start=A+(loan?10:0),left=take?start-B:A+B;
      const col=n=>(n/10**dp).toFixed(dp);
      const cx=i=>282+(i%10)*30,cy=i=>i<10?86:150;
      function tray(v){
        const removed=Math.max(0,v-Number(loan)),v0=I(removed),waiting=loan&&v<.5;
        const now=waiting?A:take?start-v0:A+v0;
        const right=(n,y)=>rep(col(n).length,i=>{
          const pos=col(n).length-1-i;
          return txt(181-29*pos,y,col(n)[i],31,pos===0?red:navy);
        });
        let g=txt(123,42,place,25,red)+right(a,98)+right(b,139)+txt(57,139,take?'−':'＋',29,blue)+
          line(43,170,205,170)+box(157,184,48,48,'#fff1bc')+txt(181,209,v0===B?left%10:'？',30,blue);
        g+=txt(416,29,take?(loan?(waiting?'点黄条，借 1 换成 10 颗':'绿色的 10 颗是借来的'):'红线划掉要拿走的'):'数满十颗就扎成一捆',23,navy);
        g+=rep(20,i=>ring(cx(i),cy(i),11,i<10?blue:gray));
        g+=rep(A,i=>pearl(cx(i),cy(i),blue,12));
        if(loan){
          const t=clip(v),from=dp===1?123:152,high=dp===2?94:123;
          // 退位会改变借出那一列。隔着 0 时先拆上一级，留下 9 份。
          const mark=(x,val,progress)=>show(progress,line(x-9,105,x+9,89,red,3)+txt(x,69,val,21,green));
          if(across)g+=mark(high,Math.floor(a/100)-1,clip(t*2));
          g+=mark(from,across?9:Math.floor(a/10)%10-1,across?clip(t*2-1):t);
          g+=show(1-t,hit('borrow',box(281,125,272,52,sun,13,navy,2)+txt(417,151,'向'+(across?dp?'个位':'百位':up)+'借 1',25,navy)))+
            rep(10,i=>show(t,pearl(lerp(from,cx(A+i),t),lerp(99,cy(A+i),t)-39*Math.sin(t*Math.PI),green,12)));
        }
        if(take)g+=rep(start,i=>show(removed-i,line(cx(start-1-i)-10,cy(start-1-i)-11,cx(start-1-i)+10,cy(start-1-i)+11,red,5)));
        else g+=rep(9,i=>{const t=clip(v-i);return show(t,pearl(cx(A+i),cy(A+i)+39*(1-t),red,12));});
        const bundle=take?0:clip(v-(10-A)+1);
        g+=show(bundle,box(262,55,310,60,'none',14,green,3)+txt(dp===1?123:152,70,'+1',21,green));
        g+=txt(410,213,waiting?A+' 不够减 '+B:start+(take?' − ':' ＋ ')+v0+' ＝ '+now,30,now===left?green:navy);
        return g;
      }
      const offset=Number(loan),max=offset+(take?Math.min(start,9):9);
      const across=loan&&Math.floor(a/10)%10===0;
      if(across){
        m.steps[0][1]=dp?'十分位是 0。从个位借 1，拆成 10 个十分之一。':'十位是 0，先向百位借 1 个百，换成 10 个十。';
        m.steps[1][1]=dp?'再把 1 个十分之一换成 10 个百分之一。十分位还剩 9。':'再把 1 个十换成 10 个一，十位还剩 9。';
        m.steps[2][1]=up+'换来了 10，借出 1 后只剩 9。用 9 减去这一位的 '+Math.floor(b/10)%10+'。';
      }
      const lab=item((loan?'先点黄条，给'+place+'借来 10 颗。':'先算'+place+'。')+(take?'点珠子划去 ':'从左往右拖出 ')+B+' 颗，看看这一位写几。',max,B+offset,tray,
        v=>v===B+offset?(practice?'这一位算好了':place+'写 '+left%10):v<offset?'还没借位':take?'划掉 '+(v-offset)+' 颗':'添上 '+v+' 颗',v=>v<offset?(across?m.steps[0][1]:place+'不够减，去左边借一个。'):v===B+offset?(carry?'一整捆进到'+up+'，这里写 '+left%10+'。':across?up+'借出 1 后，还剩 9。':loan?'在'+up+'记下借出的 1。':'这一位写 '+left%10+'。'):v>B+offset?'多了，退一步。':take?'还要划掉 '+(B+offset-v)+' 颗。':'下面这一位是 '+B+'，先添够。',{
        move:o=>cap(o.v0+(o.x-o.x0)*(take?-1:1)/31,max),tap:o=>Math.min(max,o.v0+1)});
      return conclude('math',lab,across?m.steps[0][1]+m.steps[1][1]:loan?'从左边借 1，'+up+'少一个，'+place+'才多十个。':carry?'满十后只把整捆送到'+up+'，散着的写在'+place+'。':dp?'小数点对齐后，才能把相同大小的计数单位放在一起算。':'先对齐相同数位，再从最右边一位算起。',
        across?up+'借出 1 后还剩几？':loan?'借走 1 以后，'+up+'要怎么办？':place+'最后写哪个数字？',across?'9':loan?'少 1':left%10,across?'0':loan?'保持不变':carry?left:(left+1)%10);
    }
    if(['groups','table','mul-1','product-rule'].includes(id)){
      const table=id==='table',single=id==='mul-1',scale=id==='product-rule';
      const factor=single?(a%10||Math.floor(a/10)%10):b,rows=single?b:a;
      const units=single?(a%10?'个位':'十位'):'',target=scale?c:table?b:rows;
      const initial=scale?1:table?b-1:0;
      const max=scale?Math.min(5,c+1):table?9:Math.min(9,rows+1);
      const cols=scale?max*b:table?9:factor,rr=scale||table?rows:max;
      const step=Math.min(46,480/cols,158/rr);
      const draw=v=>{
        const colCount=scale?b*v:table?v:factor,rowCount=table||scale?rows:v;
        const total=I(v)*(scale?b*a:table?a:factor);
        let g=banner(scale?'每块都有 '+a*b+' 个点':table?'每列 '+a+' 颗':single?units+'的 '+factor+' 要乘 '+b:'每排 '+b+' 颗');
        g+=rep(rr,i=>rep(cols,j=>{
          const x=300+(j-(cols-1)/2)*step,y=126+(i-(rr-1)/2)*step;
          const t=clip(Math.min(colCount-j,rowCount-i));
          return dot(x,y,.34*step,mist)+show(t,pearl(x,y+(1-t)*5,((scale?Math.floor(j/b):table?j:i)%2)?green:blue,step*.33));
        }));
        if(scale)g+=rep(Math.max(0,max-1),i=>line(300+((i+1)*b-cols/2)*step,126-rr*step/2,300+((i+1)*b-cols/2)*step,126+rr*step/2,gray,1.5));
        return g+note((scale?'每块 ':table?'每列 ':'每排 ')+(scale?b*a:table?a:factor)+' × '+I(v)+' ＝ '+(practice&&!single?'？':total),navy);
      };
      const options=table||scale?axis(300-cols*step/2,cols*step,max):{move:o=>cap(o.v0+(o.y-o.y0)/step,max),tap:o=>cap(Math.ceil((o.y-126)/step+rr/2),max)};
      const un=scale?'块':table?'列':'排';
      const lab=item((scale?'向右拖出 '+c+' 块同样的点阵。':table?'补出第 '+b+' 列，看看多了几颗。':'向下拖出 '+rows+' 排，每排 '+factor+' 颗。')+'也可以点要摆到的那一'+un+'。',max,target,draw,
        v=>v===target?(practice?'点阵摆好了':single?units+'写 '+factor*b%10:'共 '+m.a+' 颗'):'已摆 '+v+' '+un,
        v=>v===target?(single?factor*b>=10?'满十进一，要向前一位进 '+Math.floor(factor*b/10)+'。':'这一位的积不到十，不用进位。':scale?'每一块都一样大，原来的积乘块数。':table?'补一列，就是在原来的总数上再加 '+a+'。':'一排有 '+b+' 颗，一共 '+a+' 排，就是 '+a+' 个 '+b+'。'):v>target?'多摆了 '+(v-target)+' '+un+'，退回一点。':'还差 '+(target-v)+' '+un+'。',{...options,init:initial});
      return conclude('math',lab,scale?'一整块有 '+a*b+' 颗。放大的是块数，不能把两个因数都乘 '+c+'。':table?'相邻两句口诀相差一整列，只加 '+a+'。':single?
        (a%10?'个位上的乘积满十，十位的乘积还要加上进位。':'个位是 0，先在个位写 0，再算十位。'):'一排是一个加数，几排就是几个相同的加数。',
        scale?'再添加一整块，积会增加几？':table?'再加一列，多几颗？':single?units+'的乘积要向前进几？':'每多一排，多几颗？',
        scale?a*b:table?a:single?Math.floor(factor*b/10):b,scale?a:table?1:single?Math.floor(factor*b/10)+1:b+1);
    }
    if(['share','divide','rest'].includes(id)){
      const r=Math.floor(a/b),rem=a%b,share=id==='share',boxes=share?b:r,per=share?r:b,goal=r*b;
      const gap=Math.min(151,516/boxes),xAt=i=>300+(i-(boxes-1)/2)*gap;
      const sx=i=>300+(i-(a-1)/2)*Math.min(34,524/a),bin=i=>share?i%boxes:Math.floor(i/per),slot=i=>share?Math.floor(i/boxes):i%per;
      const beads=Array.from({length:a},(_,i)=>i);
      const draw=(v,o)=>{
        const k=I(v);
        let g=banner(share?'按盒轮流分，每盒一样多':'每盒最多装 '+per+' 颗');
        g+=rep(boxes,i=>box(xAt(i)-gap*.45,108,gap*.90,122,i===bin(k)&&k<goal?'#fff2bb':mist,16,i===bin(k)&&k<goal?red:blue,2));
        g+=rep(a,i=>{
          const u=clip(v-i),x=sx(beads[i]);
          if(i>=goal)return hit('p'+i,pearl(x,72,k===goal?red:blue,10.5));
          const j=slot(i),target=xAt(bin(i))+(j%2-.5)*28,ty=207-Math.floor(j/2)*26;
          if(o?.moved&&i===o.moveIndex)return '';
          return hit('p'+i,pearl(lerp(x,target,u),lerp(72,ty,u)-22*Math.sin(Math.PI*u),blue,10.5));
        });
        if(o?.moved&&o.moveIndex!==undefined)g+=pearl(cap(o.x-14,572)+14,cap(o.y-14,232)+14,blue,13);
        return g;
      };
      const lab=item(share?'把上面的珠子拖进黄色盒子。一轮每盒一颗，点盒子可放完一轮。':'把珠子拖进黄色盒子，或点盒子补满这一盒。'+(rem?'看看最后还剩几颗。':'数一数装满了几盒。'),goal,goal,draw,
        v=>v===goal?(practice?(share?'每盒一样多了':rem?'剩下的不够一盒':'盒子装满了'):share?'每盒 '+r+' 颗':rem?'还剩 '+rem+' 颗':'装满 '+r+' 盒'):'上面还剩 '+(a-v)+' 颗',
        v=>v===goal?(rem?'剩下的红珠比一盒少，不能再装满一盒。':share?'每盒一样多，数一盒就知道每盒分到了几颗。':'每盒装 '+per+' 颗。数装满的盒子，就是在数有几个 '+per+'。'):share?'从左往右，每一盒轮流分一颗。':'一盒有 '+per+' 个位置。',{
          begin:o=>{
            if(o.y0>=109)return true;
            if(o.v0>=goal||o.y0<42)return false;
            const id=I((o.x0-sx(0))/(sx(1)-sx(0))),rank=beads.indexOf(id);
            if(rank<o.v0)return false;
            o.moveIndex=o.v0;
            [beads[o.v0],beads[rank]]=[beads[rank],beads[o.v0]];
            return true;
          },
          move:o=>o.moveIndex===undefined?o.v0:o.v0+clip((o.y-75)/60),
          end:o=>o.moveIndex!==undefined&&o.y>=100&&abs(o.x-xAt(bin(o.moveIndex)))<=gap/2?o.v0+1:o.v0,
          tap:o=>Math.min(goal,o.y<109?o.v0+1:b*(Math.floor(o.v0/b)+1))});
      return conclude('math',lab,share?'每个盒子分到的数量一样多，才叫平均分。':rem?'余数要比每盒能装的少。要是够一盒，就得接着装。':'除法可以数一数总数里藏着几个同样大的组。',
        share?'一轮要分几颗？':rem?'余数可以等于 '+b+' 吗？':'再装满一盒需要几颗？',share?b:rem?'不可以':b,share?b+1:rem?'可以':b+1);
    }
    if(id==='mul-2'||id==='mul-3'||id==='distribute'){
      const dist=id==='distribute',whole=dist?b+c:b,goal=dist?0:b-b%10;
      function draw(v){
        const w=464/whole,p=dist?b:v,x=68+w*p,gap=dist?v*24:0;
        return banner(dist?'同样高的两片拼成一块':'先把宽 '+whole+' 拆成整十数和几个一')+
          txt(28,128,a,23)+box(68-gap,70,p*w,112,mist,4,blue)+box(x+gap,70,464-p*w,112,peach,4,red)+
          rep(whole-1,i=>show(!dist&&i+1!==I(p)?.6:0,line(68+(i+1)*w,73,68+(i+1)*w,179,paper,2)))+
          line(x,55,x,189,navy,3)+handle(x,120)+note(I(p)+' ＋ '+(whole-I(p))+' ＝ '+whole);
      }
      const lab=dist?item('把右边一块往左推，拼成一个长方形。观察高度。',1,0,draw,
        v=>v?'两块分开':'拼好了',v=>v?'看两块的高度是不是一样。':'高没变，两个宽可以相加。',{init:1,move:o=>clip(o.v0+(o.x-o.x0)/45),tap:o=>1-o.v0}):
        item('拖动黄扣，把左边分成整十，右边只留个位。',whole,goal,draw,
          v=>'左 '+v+'　右 '+(whole-v),v=>v===goal?'左块是 '+a+'×'+goal+'，右块是 '+a+'×'+b%10+'。哪块要从十位写起？':v>goal?'右边留得太少了。':'左边还可以多分。',{init:Math.floor(b/2),...axis(68,464,whole)});
      return conclude('math',lab,dist?'合并前先找相同的因数。两块的高度相同，才能把宽直接相加。':'用十位去乘，乘到的是几个十，第二行的末位要和十位对齐。',
        dist?'拼起来后，哪个量没变？':b+' 的十位表示多少？',dist?'高':goal,dist?'宽':b%10);
    }
    if(['div-1','div-2','zero-quotient'].includes(id)){
      const zero=id==='zero-quotient',num=zero?Math.floor(a/10)%10:Math.floor(a/10),q=Math.floor(num/b),max=Math.min(9,q+3),xmax=max*b;
      const draw=v=>{
        const fit=b*I(v)<=num,span=491/xmax;
        return banner(zero?'十位上只有 '+num+' 个十':'看前两位，先分 '+num+' 个十')+
          box(56,61,span*num,43,mist,5,blue)+txt(300,123,'试商 '+I(v)+'，要用去 '+I(v)*b+' 个十',24,navy)+
          box(6,147,44,43,I(v)===0?mint:paper,8,blue)+txt(28,169,'0',23,blue)+
          rep(max,i=>box(56+b*span*i,149,b*span-3,39,clip(v-i)>.001?fit?mint:peach:paper,6,gray)+
            show(v-i,txt(56+b*span*(i+.5),168,b,22,fit?green:red)))+
          line(56+span*num,51,56+span*num,98,blue,4)+
          note(fit?'还剩 '+(num-b*I(v))+' 个十':'多用了 '+(b*I(v)-num)+' 个十',fit?green:red);
      };
      const goal=zero?'百位分完了。十位的 '+num+' 个十，平均分给 '+b+' 人。每人能分几个整十？在下排点出十位的商。':
        '把 '+num+' 个十平均分给 '+b+' 人。点下排第几格，就给每人分几个十。试出每人最多能分几个整十。';
      const lab=item(goal,max,q,draw,
        v=>'十位商 '+v,v=>v===q?(zero?'每人连 1 个十也分不到，十位要写 0。':num-q*b?'剩 '+(num-q*b)+' 个十，换成 '+(num-q*b)*10+' 个一再分。':'十位正好分完了，接着分个位。'):v>q?'试大了，少放一组。':'还能再放下一组。',{begin:o=>o.y>=129&&o.y<=207,move:o=>cap((o.x-56)*max/491+.5,max),tap:o=>o.x<56?0:cap(Math.floor((o.x-56)*max/491)+1,max),init:q?0:1});
      return conclude('math',lab,zero?'这一位不够分，要用 0 占住十位，再把剩下的十换成一。':'商不能选得太小。余数如果还够再分一组，就要把商调大。',zero?'十位不够分，能把它空着不写吗？':'试商以后，剩下的数应该怎样？',zero?'要写 0':'比除数小',zero?'直接跳过':'比除数大');
    }
    if(id==='jump'||id==='negative'){
      const negative=id==='negative',u=negative?1:abs(b)>=10?10:1;
      const low=negative?-5:Math.max(0,Math.min(a,a+b)-u),high=negative?5:Math.max(a,a+b)+u;
      const max=(high-low)/u,j=((negative?0:a)-low)/u,target=(m.a-low)/u;
      const scale=v=>low+I(v)*u;
      const draw=v=>{
        const cx=n=>53+494*n/max;
        return banner(negative?'零点在中间，先看方向':'红珠从 '+a+' 出发，每格 '+u)+
          line(35,144,565,144)+line(cx(j),144,cx(v),144,green,8)+
          rep(max+1,i=>line(cx(i),132,cx(i),155,i===j?blue:navy)+txt(cx(i),181,practice&&i!==j?'':scale(i),24,i===j?blue:navy))+
          line(cx(v),111,cx(v),136,red,3)+hit('cursor',pearl(cx(v),97,red,16)+pad(cx(v)-27,64,54,77))+
          note('走了 '+abs(I(v)-j)+(practice?' 格，每格是 '+u:' 格，停在 '+scale(v)));
      };
      const lab=item(negative?'按住红珠，从 0 往左走 '+a+' 格。':'拖动红珠，从 '+a+(b>0?' 往右走 ':' 往左走 ')+abs(b)/u+' 格，读出落点。',max,target,draw,
        v=>practice?(v===target?'找到落点了':v===j?'在起点':v<j?'向左走':'向右走'):'现在是 '+scale(v),v=>v===target?'方向和步数都对了。':v>target?'还要往左。':'还要往右。',{...axis(53,494,max),init:j});
      return conclude(negative?'numbers':'math',lab,negative?'看正负先看在 0 的哪边。0 左边越远，数越小。':'起点不算一步。每走过一段才算一格。',negative?'从 0 出发，向右还是向左能找到负数？':'刚出发，还没移动，走了几格？',negative?'向左':'0 格',negative?'向右':'1 格');
    }
    if(['priority','parentheses','brackets','mix-fraction'].includes(id)){
      const bracket=id==='brackets',paren=id==='parentheses',fraction=id==='mix-fraction';
      const pieces=bracket?[a+'÷…',b+'−'+c,'…÷'+d]:fraction?[F(a,b)+'＋…',F(c,d)+'×'+F(e,f)]:[a+'＋'+b,b+'×'+c];
      const index=paren?0:1,top=m.steps[0][0];
      const why=bracket?'中括号里还有一层小括号，先把最里面的数算出来。':paren?'加法被小括号包住，要先把这两个数合成一份。':'没有括号，先找乘除，暂时保留前面的加数。';
      const lab=choose('点出第一步该算的那一段。','哪一段能先合并？',pieces,index,pieces.map((_,i)=>i===index?why:'再看看括号和运算符的位置。'),
        (i,v)=>txt(300,42,top,31)+show(v,txt(300,97,i===index?m.steps[1][0]:'先想清运算顺序',25,i===index?green:red)));
      return conclude('math',lab,why,bracket||paren?'括号内外都有运算，先看哪里？':'加法和乘法在同一行，没有括号，先算什么？',bracket||paren?'括号里面':'乘法',bracket||paren?'括号外面':'加法');
    }
    if(id==='compare-place'||id==='decimal-compare'){
      const dec=id==='decimal-compare';
      const {s,t,wide,first:j,units,high,low}=comparisonColumns(a,b),n=s.length,w=440/n,cx=i=>300+(i-(n-1)/2)*w;
      const draw=v=>banner(wide?(dec?'小数点对齐，先看整数部分':'个位对齐，再看哪排多出一位'):'找从左数第一对不同的数字')+
        box(cx(v)-w*.425,57,.85*w,131,'#ffefac',12)+
        rep(n,i=>hit('place'+i,txt(cx(i),94,s[i],35,blue)+txt(cx(i),151,t[i],35,red)+pad(cx(i)-w/2,55,w,138)))+
        handle(cx(v),222);
      const lab=item(wide?'点一列，让黄框停在只有一排有数字的最高位。':'拖动黄色框，停在从左往右第一处不同的数字上。',n-1,j,draw,
        v=>s[v]==='.'?'小数点':s[v]===' '?'下排多一位':t[v]===' '?'上排多一位':s[v]+' 和 '+t[v],
        v=>wide?(v===j?'上排整数部分有 '+high+' 位，下排有 '+low+' 位。':'先向左找，哪一列只有一个数字？'):
          v===j?'比较这一列，就能确定大小。':v<j?'这一列相同，再往右。':'往左看看，有一列已经不同了。',
        {...axis(cx(0),w*(n-1),n-1),init:j===0?Math.max(1,units):0});
      if(wide)return conclude('numbers',lab,(dec?'先对齐小数点。':'先对齐个位。')+'整数部分的位数不一样，位数多的数更大。不能把不同数位上的数字直接比大小。',
        '这两排的最高位不同，要先看什么？','整数部分的位数','最左边两个数字的大小');
      return conclude('numbers',lab,dec?'先对齐小数点。小数末尾补 0 不会改变大小。':'高一位上的一个单位，抵得过低一位上的十个单位。先比高位。','第一处不同的数字出现在同一列，下一步怎么办？','直接比这列','再比最后一列');
    }
    if(id==='read-large'){
      // 一个连续零段可以从其中任意一位选中；不能跨越数级合并零段。
      const s=a,split=s.length-4,n=s.length,units=s.slice(-4);
      const start=split+units.indexOf('0'),len=units.match(/0+/)[0].length;
      const w=482/n,cx=i=>59+(i+.5)*w+Math.floor((i+(4-n%4)%4)/4)*15-(Math.ceil(n/4)-1)*7.5;
      const at=x=>{
        if(x<=cx(0))return 0;
        for(let i=1;i<n;i++)if(x<=cx(i))return i-1+(x-cx(i-1))/(cx(i)-cx(i-1));
        return n-1;
      };
      const solved=v=>I(v)>=start&&I(v)<start+len;
      const draw=v=>{
        const pos=I(v),selected=solved(v);
        const x=lerp(cx(Math.floor(v)),cx(Math.min(n-1,Math.floor(v)+1)),v%1);
        return rep(Math.ceil(n/4),i=>{
          const hi=n-i*4-1,lo=Math.max(hi-3,0),L=cx(lo)-w/2;
          return box(L,16,(hi-lo+1)*w,130,[mint,mist,peach][i],14)+txt((cx(lo)+cx(hi))/2,46,['个级','万级','亿级'][i],25);
        })+rep(n,i=>hit('place'+i,
          box(cx(i)-w*.44,76,w*.88,59,(selected?solved(i):i===pos)?sun:paper,8)+
          txt(cx(i),105,s[i],33,s[i]==='0'?red:blue)+pad(cx(i)-w/2,66,w,81)))+
          handle(x,173)+note(selected?len+' 个 0 连着，读一个“零”':pos<split?'往右找个级里的 0':'这个位置要读“零”吗？',selected?green:navy);
      };
      const lab=item('个级里，哪一串 0 要读一个“零”？点其中一个 0，或把黄扣拖过去。',n-1,start,draw,
        v=>solved(v)?'这串 0 只读一次':['个级','万级','亿级'][Math.floor((n-v-1)/4)]+'的 '+s[v],
        v=>solved(v)?e.at(-1)[1]:v<split?'先看最右边的四位。':s[v]!=='0'?'这一位是 '+s[v]+'。找红色的 0。':'个级末尾的 0 不读。再往左找。',
        {solved,tap:o=>I(at(o.x)),move:o=>at(cx(o.v0)+o.x-o.x0)});
      return conclude('numbers',lab,e.at(-1)[1],'读到个级 '+units+'，一共要念几个“零”？','1 个',len+' 个');
    }
    if(id==='write-large'){
      // 每格各自记住是否已补 0，点击任意空格可独立放入或取回。
      const wan=String(b),units=String(c),missing=4-wan.length,total=missing+4-units.length,full=(1<<total)-1;
      const cells=[],labels=['亿级','万级','个级'];
      const centres=[68,229,460];
      const parts=[String(a),wan.padStart(4,' '),units.padStart(4,' ')];
      parts.forEach((part,i)=>[...part].forEach((digit,j)=>{
        if(digit===' ')cells.push(centres[i]+(j-1.5)*53);
      }));
      const present=(v,i)=>!!(I(v)&(1<<i)),size=v=>cells.filter((x,i)=>present(v,i)).length;
      const point=o=>o.y<78||o.y>182?-1:cells.findIndex(x=>abs(x-o.x)<26.5);
      const draw=(v,o,tween)=>{
        let index=0;
        return rep(3,i=>{
          const width=i?222:82,cx=centres[i];
          return box(cx-width/2,23,width,165,[peach,mist,mint][i],14)+txt(cx,54,labels[i],25)+
            rep(parts[i].length,j=>{
              const x=cx+(j-(parts[i].length-1)/2)*53,digit=parts[i][j];
              if(digit!==' ')return box(x-24,91,48,77,paper,9)+txt(x,130,digit,35,blue);
              const k=index++,progress=tween?lerp(+present(tween.a,k),+present(tween.b,k),tween.t):+present(v,k);
              return hit(String(k),box(x-24,91,48,77,progress>.5?sun:paper,9,red,2)+
                show(progress,txt(x,130-22*(1-progress),'0',35,red))+pad(x-26,79,52,102));
            });
        })+note(I(v)===full?'三个数级都写好了':'还空着 '+(total-size(v))+' 格',I(v)===full?green:navy);
      };
      const lab=item('点红框补 0，让万级和个级都写足四位。再点一次，可以擦掉这个 0。',full,full,draw,
        v=>'已补 '+size(v)+' 个 0',v=>v===full?'从左往右读一遍，补的 0 都在原数字的前面。':
          (v&((1<<missing)-1))!==((1<<missing)-1)?'万级的 '+b+' 要靠右写，前面补 0。':'个级也要写足四位。'+c+' 前还缺几位？',
        {discrete:true,hideRange:true,begin:o=>point(o)>=0,
          tap:o=>{const i=point({x:o.x0??o.x,y:o.y0??o.y});return i<0?o.v0:o.v0^(1<<i)},
          move:o=>{const i=point(o);return i<0?o.v:I(o.v)|(1<<i)},
          buttons:[['补一个 0',v=>Math.min(full,v|(v+1))],['擦掉一个 0',v=>v?v^(1<<Math.floor(Math.log2(v))):0]]});
      return conclude('numbers',lab,'万级和个级都留四位。先靠右写，再在左边补 0。补在右边会改变数的大小。',
        b+' 万写进万级的四格，应该怎么写？',wan.padStart(4,'0'),wan.padEnd(4,'0'));
    }
    if(id==='wan'){
      const s=String(a*10**b),focus=b,max=s.length-1,u=b===8?'亿':'万';
      const w=Math.min(62,490/s.length),cx=i=>300+w*(s.length/2-i);
      const display=v=>{
        const t=I(v);
        return banner('把末尾的 0 换成单位“'+u+'”')+
          rep(s.length,i=>{
            const x=cx(i+.5);
            return box(x-w*.45,69,w*.9,78,i<t?mist:peach)+txt(x,108,s[s.length-i-1],29,i<t?blue:red);
          })+line(cx(v),53,cx(v),185,navy,3)+handle(cx(v),185)+
          note(t===focus?(practice?'看红色的数，再添上“'+u+'”':s+' ＝ '+a+u):t?'右边 '+s.slice(-t)+'，有 '+t+' 位':'先找最右边的 0',t===focus?green:navy);
      };
      const lab=item('从右向左拖黄扣，隔出用“'+u+'”作单位时要去掉的末尾 0。',max,focus,display,
        v=>v===focus?(practice?'分好数级了':a+' 个'+u):'隔出 '+v+' 位',v=>v===focus?'去掉这 '+focus+' 个 0，左边的数写上“'+u+'”。':v>focus?'扣子越过了要保留的数字。':'想一想，1 '+u+' 写成数字时，1 后面有几个 0？',axis(cx(0),-w*max,max));
      return conclude('numbers',lab,'这里是整'+u+'数。去掉末尾 '+focus+' 个 0 后，要写上“'+u+'”，数的大小才不变。','把整'+u+'数改写成用“'+u+'”作单位，要去掉末尾几个 0？',focus+' 个',(focus===4?8:4)+' 个');
    }
    if(['round-big','round-decimal','estimate-mul','estimate-div'].includes(id)){
      const rounding=id.startsWith('round'),div=id==='estimate-div';
      const u=rounding?b:div?10*b:100;
      const near=rounding?num(Math.round(a/b+1e-7)*b):Math.round(a/u)*u;
      const l=rounding?num(Math.floor(a/b+1e-8)*u):near-u,r=rounding?num(l+u):near+u;
      const k=rounding?1:2,mid=num((l+r)/2),value=t=>num(l+u*t),pos=t=>75+450*t/k,goal=I((near-l)/u),start=(a-l)/u;
      const panel=v=>banner(rounding?'黄签标出 '+a+'，中点是 '+mid:'把 '+a+' 换成一个接近的数')+
        line(75,139,525,139)+rep(k+1,j=>line(pos(j),126,pos(j),152)+txt(pos(j),180,value(j),25))+
        (rounding?line(300,120,300,154,red)+txt(300,181,mid,23,red):'')+
        line(pos(start),92,pos(start),139,gray,2)+tag(pos(start),67,a,blue,Math.min(107,24*String(a).length+24))+
        hit('ball',pearl(pos(v),120,red,15))+show(abs(v-start)*3,note(practice&&rounding?'读一读红珠所在的刻度':'红珠在 '+value(I(v)),navy));
      const opts=axis(75,450,k);
      const lab=item(rounding?'把红珠拨到离黄签最近的刻度。正好在中点，取右端。':'点离黄签最近的刻度，用它替换原数再算。',k,goal,panel,
        v=>v===goal?(practice?'选好了刻度':rounding?'约是 '+m.a+m.unit:'用 '+near+' 估算'):'候选 '+value(v),
        v=>v===goal?(rounding?(id==='round-big'?'所选刻度是整万数，答数要用“万”作单位。':'读出这个刻度，保留一位小数。'):'换成这个数，再按题目要求计算。'):'看看黄签到两边哪段更短。',{...opts,init:rounding?1-goal:0});
      return conclude('numbers',lab,rounding?'只看保留数位右边紧挨的一位。它是 5、6、7、8 或 9，就向前进一。':'估算只替换一个接近的数。估得偏大还是偏小，要看替换前后的大小。','用近似数表示结果，应该写哪个符号？','≈','＝');
    }
    if(id==='add-laws'||id==='mul-laws'){
      const mul=id==='mul-laws',op=mul?'×':'＋',z=mul?a*c:a+c;
      const paint=v=>{
        const t=clip(v),dy=Math.sin(Math.PI*t)*43;
        return banner('把适合凑整的两个数放在一起')+[a,b,c].map((n,i)=>{
          const u=i===0?115:i===1?lerp(300,485,t):lerp(485,300,t),y=127+(i===1?-dy:i===2?dy:0);
          return hit('card'+i,box(u-59,y-30,118,65,[mist,peach,sun][i],14,navy)+txt(u,y+2,n,31));
        }).join('')+txt(207,128,op)+txt(392,128,op)+note(v>.5?a+op+c+'＝'+z:'黄卡能和谁凑整？');
      };
      const lab=item('把最右边的黄卡拖到中间，或点一下交换位置。',1,1,paint,
        v=>v?'凑成 '+z:'找好搭档',v=>v?'再算剩下的那个数。':'先想什么数和 '+a+' 能凑整。',{...axis(485,-185,1),tap:o=>1-o.v0});
      return conclude('math',lab,'只在连'+(mul?'乘':'加')+'中交换数的位置。先凑整是为了让后面的口算更轻松。','把黄卡移到中间，最后得数会变吗？','不变','会变');
    }
    if(id==='division-rule'||id==='decimal-times'||id==='decimal-divide'||id==='shift'){
      const prod=id==='decimal-times',plain=id==='division-rule',solo=id==='shift',scale=plain?(b%100?1:2):solo?abs(c):prod?1:(b<.2?2:1);
      const dir=plain||solo&&c<0?-1:1;
      const start=solo?num(a*10**(b-3)):a,ref=solo?0:b;
      function row(w,y,v){
        const val=num(w*10**(dir*I(v))),s=String(w).replace('.',''),count=String(w).split('.')[0].length;
        const px=j=>300+(j-s.length/2)*52;
        return rep(s.length+5,i=>{
          const j=i-2,vis=j>=Math.min(0,count+dir*I(v)-1)&&j<Math.max(s.length,count+dir*I(v));
          if(!vis)return '';
          return txt(px(j+.5),y,s[j]||'0',32,j<0||j>=s.length?gray:navy);
        })+hit('cursor',dot(px(count+dir*v),y+13,9,red)+ring(px(count+dir*v),y+13,16,red))+
          txt(508,y,practice&&solo?'？':val,24,green);
      }
      const panel=v=>banner((solo?'小数点':'两个小数点一起')+'往'+(dir>0?'右':'左')+'移动')+row(start,solo?124:82,v)+
        (solo?'':row(ref,157,v))+note((dir>0?'乘 ':'除以 ')+10**I(v)+(prod?'　积乘 '+10**(2*I(v)):''),navy);
      const max=scale;
      const lab=item('拖动红色小数点向'+(dir>0?'右':'左')+'移动 '+scale+' 位，观察'+(solo?'数字的大小。':prod?'积会变成原来的几倍。':'除数变成多少。'),max,scale,panel,
        v=>v===scale&&solo?(practice?'小数点移好了':'现在是 '+m.a):'移动 '+v+' 位',v=>v===scale?(prod?'两个因数各乘 10，积乘几？':'现在可以重新读数了。'):'每移动一位，计数单位相差 10 倍。',{move:o=>cap(o.v0+(o.x-o.x0)/52*dir,max),tap:o=>Math.min(max,o.v0+1)});
      if(solo)return conclude('numbers',lab,'小数点每向右移动一位，数就乘 10。每向左移动一位，数就除以 10。','向'+(dir>0?'右':'左')+'移一位相当于什么？',dir>0?'乘 10':'除以 10',dir>0?'除以 10':'乘 10');
      return conclude('math',lab,prod?'两个因数都乘 10，算出的积要除以 100 才是原来的积。':'除数和被除数同时乘或除以同一个非零数，商不变。',prod?'两个因数各乘 10，积变成原来的几倍？':'只移动除数的小数点，商还能保持不变吗？',prod?'100 倍':'不能',prod?'10 倍':'能');
    }
    if(id==='decimal-zero'){
      const s=(b+a/(a>=10?100:10)).toFixed(3),k=s.length-String(m.a).length;
      const panel=v=>banner('只擦掉末尾多余的零')+rep(s.length,i=>{
        const x=300+(i-(s.length-1)/2)*77;
        return hit('erase'+i,show(clip(s.length-i-v),box(x-32,85,64,82,i>=s.length-k?sun:mist)+txt(x,126,s[i],36)));
      })+note('擦掉 '+I(v)+' 个 0',navy);
      return conclude('numbers',item('点一下擦掉最右边的 0，或从右向左擦过多余的零。',k,k,panel,
        v=>practice&&v===k?'末尾的零去掉了':'现在是 '+s.slice(0,s.length-v),v=>v===k?'小数变短，大小没变。':'只去掉小数末尾的 0。',{move:o=>cap(o.v0+(o.x0-o.x)/77,k),tap:o=>Math.min(k,o.v0+1)}),
        '0.60 和 0.6 相等。0.06 里的 0 占着十分位，拿掉它就成了 0.6。','0.06 里十分位上的 0 可以去掉吗？','不可以','可以');
    }
    if(id==='repeat'){
      const seq=c.repeat(8).slice(0,8),k=c.length;
      const panel=v=>{
        const count=I(v)+1;
        return banner('试着用一段数字铺满后面的位置')+txt(55,105,'0.',33)+
          rep(8,i=>txt(126+56*i,106,seq[i],33,blue))+
          box(98,71,(v+1)*56,69,'none',8,green,3)+handle(98+56*(v+1),155)+
          rep(8,i=>txt(126+56*i,212,seq[i%count],32,seq[i]===seq[i%count]?green:red));
      };
      const lab=item('拖动黄扣，框出能不断重复的最短一段。下面一排红色表示没对上。',3,k-1,panel,
        v=>'试 '+(v+1)+' 位',v=>v===k-1?'上下两排一致，而且不能再短。':v>k-1?'试试更短的片段。':'还有数字没有对齐。',{init:2,...axis(154,168,3)});
      return conclude('numbers',lab,'能反复出现的片段可能有好几种，循环节要取其中最短的一段。','0.333… 的最短循环节是什么？','3','33');
    }
    if(['tenths','hundredths','percent','decimal-fraction','convert-pct'].includes(id)){
      const rows=id==='tenths',percent=id==='percent'||id==='convert-pct',fracOnly=id==='decimal-fraction';
      const k=fracOnly?100*a/b:a,max=rows?10:100;
      const draw=v=>{
        const n=I(v),count=rows?10*n:n,u=rows?10:100;
        return hundred(rows?10*v:v)+hit('grid',pad(49,24,212,212))+
          txt(421,50,rows?'一整行是 1/10':'每一格是 1/100',23,navy)+
          tag(423,105,'涂了 '+n+(rows?' 行':' 格'),blue,218)+
          txt(421,161,n+'/'+u,29,green)+txt(421,211,practice&&id!=='convert-pct'?(percent?'？%':'小数是？'):percent?count+'%':num(n/u),30,navy);
      };
      function pick(o){
        const row=cap(Math.floor((o.y-30)/20),9),col=cap(Math.ceil((o.x-55)/20),10);
        return rows?cap(Math.ceil((o.y-30)/20),10):10*row+col;
      }
      const lab=item(rows?'从上往下涂 '+k+' 行。点第几行，就涂满前几行。':
        fracOnly?'试着把左边的方格板涂出 '+F(a,b)+'。点最后一格，或按键增减。':
        '点左边的方格板，涂到第 '+k+' 格。一整行是 10 格。',max,k,draw,
        v=>v===k?(practice?'涂好了，换个写法':id==='convert-pct'?'约分得 '+m.a:percent?'占 '+m.a+'%':'写成小数是 '+m.a):rows?'已涂 '+v+' 行':Math.floor(v/10)+' 整行和 '+v%10+' 格',
        v=>v===k?(id==='convert-pct'?'先写成分母为 100 的分数，再用公因数约分。':percent?'每小格是百分之一，涂几格就占百分之几。':rows?'一整行就是十分之一，行数写在十分位。':'数整行和散格，分别写在十分位和百分位。'):v<k?'还可以往后涂。':'涂多了，退几格。',{
          begin:o=>o.x<275,move:pick,tap:pick,end:pick,hideRange:true,
          buttons:rows?[['少一行',v=>Math.max(0,v-1)],['多一行',v=>Math.min(10,v+1)]]:
            [['−10',v=>Math.max(0,v-10)],['−1',v=>Math.max(0,v-1)],['＋1',v=>Math.min(100,v+1)],['＋10',v=>Math.min(100,v+10)]]});
      return conclude('numbers',lab,rows?'10 个同样大的十分之一，才能拼成一个完整的 1。':'同一张板，按行数是十分之一，按格数是百分之一。每行正好有 10 小格。',
        rows?'涂满一整行，占这块板的多少？':'涂满一整行，相当于多少小格？',rows?'1/10':'10 格',rows?'1/100':'1 格');
    }
    if(['factor','multiple','prime','gcd','lcm'].includes(id)){
      const single=id==='factor'||id==='prime',prime=id==='prime',multi=id==='multiple'||id==='lcm',common=!single&&id!=='multiple';
      const count=single?Math.max(4,a):common?24:30,cols=count>24?10:count>16?8:count>9?Math.ceil(count/2):count,rows=Math.ceil(count/cols),
        ww=510/cols,hh=154/rows;
      const divides=(v,k)=>v>0&&(multi?v%k===0:k%v===0);
      const proper=v=>v>1&&v<a&&divides(v,a);
      const options=Array.from({length:count},(_,i)=>i+1);
      const target=prime?(options.find(proper)||0):single?options.filter(v=>v<a&&divides(v,a)).at(-1):m.a;
      const pass=v=>prime?(target===0?v===0:proper(v)):v===target;
      const pick=o=>cap(Math.floor((o.y-57)/hh),rows-1)*cols+cap(Math.floor((o.x-45)/ww),cols-1)+1;
      const draw=v=>{
        const selected=I(v);
        const title=common?'蓝点看 '+a+'，红点看 '+b:multi?'蓝点标的是 '+a+' 的正倍数':'蓝点标的是 '+a+' 的因数';
        return banner(title)+rep(count,i=>{
          const k=i+1,x=45+(i%cols+.5)*ww,y=54+(Math.floor(i/cols)+.5)*hh;
          const fill=abs(v-k)<.5?sun:mist;
          return hit('pick'+k,box(x-ww*.45,y-hh*.45,ww*.9,hh*.9,fill,8)+txt(x,y,k,24,navy)+
            (divides(k,a)?dot(x-12,y-hh*.33,4,blue):'')+(common&&divides(k,b)?dot(x+12,y-hh*.33,4,red):''));
        })+note(selected===0?(prime?'没找到别的因数':'点一个数试一试'):
          common?(divides(selected,a)?'蓝色符合':'蓝色不符')+'　'+(divides(selected,b)?'红色符合':'红色不符'):
          (multi?selected+' ÷ '+a:a+' ÷ '+selected)+' ＝ '+Math.floor(multi?selected/a:a/selected)+
           (divides(selected,a)?'':' …… '+(multi?selected%a:a%selected)),pass(selected)?green:navy);
      };
      const goal=prime?'除了 1 和它自己，'+a+' 还有别的因数吗？点出一个，找不到就点「没有」。':
        single?'先点出小于 '+a+' 的最大因数，再把全部蓝点数一遍。':
        common?'在带两种颜色的格子里，点出'+(multi?'最小':'最大')+'的那个。':'从小到大，点出第 '+b+' 个有蓝点的数。';
      const solvedText=prime?(practice?'按因数个数判断':a===1?'1 两者都不是':a+' 是'+m.a):single?(practice?'找到了，数蓝点':'共 '+m.a+' 个因数'):
        practice?'读出黄格里的数':common?(multi?'最小公倍数是 ':'最大公因数是 ')+m.a:'第 '+b+' 个正倍数是 '+m.a;
      const lab=item(goal,count,target,draw,v=>pass(v)?solvedText:v===0?(prime?'没有其他因数':'从 1 开始试'):'你选了 '+v,
        v=>pass(v)?(prime?(a===1?'1 只有一个正因数，既不是质数，也不是合数。':target===0?'只有 1 和它自己两个因数。':'它有两个以上的因数。'):single?'选中的是一个因数。数全部蓝点，1 和 '+a+' 自己也要算进去。':common?(multi?'同时有两个点的格子里，取最小的数。':'同时有两个点的格子里，取最大的数。'):'每次增加 '+a+'，从第一个蓝点开始数。'):
          common?divides(v,a)&&divides(v,b)?(multi?'再找一个更小的。':'再找一个更大的。'):'要同时有蓝点和红点。':
          prime?'蓝点里，找一个既不是 1 又不是它自己的数。':multi?'每数过 '+a+' 格就有一个蓝点。':'比 '+a+' 小，还要能整除 '+a+'。',{
          solved:v=>pass(I(v)),init:prime?1:0,begin:o=>o.y>=45&&o.y<=215,tap:o=>Math.min(count,pick(o)),move:o=>Math.min(count,pick(o)),hideRange:true,
          buttons:[['前一个数',v=>Math.max(1,v-1)],...(prime?[['没有',0]]:[]),['后一个数',v=>Math.min(count,v+1)]]});
      return conclude('numbers',lab,prime?'1 只有一个正因数。质数恰好有两个正因数，合数有两个以上。':
        single?'只要除尽，除数和商就配成一对因数。碰到相同的数只计一次。':
        common?'同一格里要同时有两种颜色。只出现一个点，说明它只符合一个条件。':'找正倍数从 1 倍开始，每次增加同样多。',
        prime?'1 是质数吗？':single?'一个数本身是它的因数吗？':common?'只有蓝点，能选吗？':'正倍数有最后一个吗？',
        prime?'不是':single?'是':common?'不能':'没有',prime?'是':single?'不是':common?'可以':'有');
    }
    if(id==='even-odd'){
      const odd=a%2!==0,max=Math.max(1,Math.floor(a/2)),pairs=Math.floor(a/2);
      const draw=v=>banner('两颗珠子一对')+rep(a,i=>{
        const cx=300+(Math.floor(i/2)-(Math.ceil(a/2)-1)/2)*53;
        return (i%2||i===pairs*2?'':show(v-i/2,box(cx-23,62,46,124,mint,18,green)))+
          pearl(cx,94+i%2*61,i===pairs*2&&v>=pairs?red:blue,16);
      })+note('还没配对的有 '+(a-2*I(v))+' 颗');
      const lab=a===0?choose('空盘里还有落单的珠子吗？点一张卡片。','0 颗珠子',['没有','还有 1 颗'],0,['一颗也没有，余数是 0。','盘子里没有东西。'],()=>banner('空盘里没有珠子')+box(175,60,250,56,paper,24,navy)):
        item('在珠子上从左往右拖，给每一对都套上绿圈。',max,pairs,draw,v=>v===pairs?(practice?'配对完成':a+' 是'+m.a):'配成 '+v+' 对',
          v=>v===pairs?(odd?'有一颗落单，不能平均分成两份。':'一颗都没剩。'):'两颗才是一对。',
          {move:o=>cap(o.v0+(o.x-o.x0)/53,max),tap:o=>Math.min(max,o.v0+1)});
      return conclude('numbers',lab,'两两配对后，只会剩 0 颗或 1 颗。没有落单的，就是偶数。','能被 2 整除的数是哪一种？','偶数','奇数');
    }
    if(id.startsWith('divisible-')){
      const mod=Number(id.slice(-1)),sum=n=>[...String(n)].reduce((r,k)=>r+Number(k),0),j=args.indexOf(m.a);
      const explain=args.map(n=>mod===3?n+' 的各位数字和是 '+sum(n)+'，'+(n%3?'不能':'能')+'被 3 整除。':
        n+' 的个位是 '+n%10+'，'+(n%5?'不能':'能')+'被 5 整除。');
      const lab=choose('点选能被 '+mod+' 整除的数字卡片，看看哪些位起作用。','仔细区分三个数。',args,j,explain,
        i=>i<0?banner(mod===3?'个位、十位、百位都要看':'只观察每张卡片的个位'):
          banner(mod===3?'把各位数字相加':'看个位')+
          txt(300,87,mod===3?[...String(args[i])].join('＋')+'＝'+sum(args[i]):'个位是 '+args[i]%10,31,blue));
      return conclude('numbers',lab,mod===3?'一捆十个，拿掉 9 个还剩 1 个。一百拿掉 99 也剩 1 个，所以可以看数字和。':'整十数总能按 5 个一组分完，只需检查剩下的个位。',
        '判断能不能被 '+mod+' 整除，要看什么？',mod===3?'各位数字之和':'个位',mod===3?'只看个位':'各位数字之和');
    }
    // 分数条。黄扣沿格线移动，蓝、红两部分始终使用同样长的单位“1”。
    const strip=(y,n,k,fill=blue,start=0)=>{
      const w=494/n;
      return box(53,y,494,53,mist,5)+box(53+w*start,y,w*k,53,fill,4)+
        rep(n-1,i=>line(53+w*(i+1),y,53+w*(i+1),y+53,paper,3))+box(53,y,494,53,'none',4,navy,2);
    };
    if(id==='fraction'||id==='frac-unit'||id==='times-integer'||id==='divide-fraction'||id==='divide-integer'){
      const unit=id==='frac-unit',times=id==='times-integer',measure=id==='divide-fraction',divide=id==='divide-integer';
      const denom=measure?d:divide?b*c:b,chunk=measure?c:times?a:1;
      const goal=unit?1:times?c:measure?m.a:a;
      const width=494*chunk/denom,limit=Math.floor(denom/chunk),init=unit?a:0;
      const target=times?goal*chunk/denom:a/b;
      const title=measure?'蓝条里能放几段 '+F(c,d)+'？':times?'每段是 '+F(a,b):divide?'从蓝条中取 '+c+' 等份里的 1 份':unit?'只留一个分数单位':'把整条彩带看作 1';
      const draw=v=>{
        const raw=I(v);
        let out=banner(title);
        if(times||measure||divide)out+=strip(60,b,a)+
          show(times?1:0,rep(c-1,i=>box(53+494*a/b*(i+1),60,494*a/b,53,'none',2,blue)))+
          (divide?rep(denom-1,i=>line(53+494*(i+1)/denom,60,53+494*(i+1)/denom,113,gray,1.4)):'');
        const yy=times||measure||divide?143:97;
        out+=strip(yy,denom,v*chunk,measure||divide?green:blue);
        if(divide)out+=rep(c-1,j=>line(53+(j+1)*494*a/(b*c),61,53+(j+1)*494*a/(b*c),114,red,4));
        if(measure||times)out+=rep(Math.floor(v),j=>box(53+j*width,yy,width,53,'none',2,navy,3));
        if(measure||divide||times)out+=line(53+494*target,56,53+494*target,196,red,3);
        const reading=times||measure?'放了 '+raw+' 段　占整条 '+F(raw*chunk,denom):'涂了 '+raw+' 格　占整条 '+F(raw,denom);
        return out+handle(53+width*v,yy+26)+note(practice?(measure?'数一数量了几段':times?'数接好的几段共占几格':'数整条分了几格，再数涂了几格'):reading);
      };
      const lab=item(measure?'拖动下方黄扣，用小尺子一段一段地量，到蓝条末端停。':times?'往右拖黄扣，接出 '+c+' 段，每段和第一段一样长。':divide?'把黄扣拉到上方第一条红线，量出其中一份。':unit?'把黄扣往左拉，只留一小格。':'向右拖黄扣，涂出 '+a+' 份。',limit,goal,draw,
        v=>v===goal?(practice?(measure?'量到末端了':times?'接好了':'选好了'):measure?'可以放 '+m.a+' 段':unit?'分数单位是 '+m.a:'占整条 '+m.a):
          times||measure?'放入 '+v+' 段':'保留 '+v+' 格',
        v=>v===goal?(unit?'每份是 1 除以 '+b+'。':measure?'正好量完，看看一共有几段。':'对照整条，分母要写什么？'):v>goal?'多了，往左收一点。':'再往右拉一格。',{...axis(53,width*limit,limit),init});
      return conclude(times||measure||divide?'math':'numbers',lab,
        measure?'这道题的商在数放了几段，所以用除数当小尺子。':times?'一样长的几段相加，每格大小不变，分母也不变。':
        divide?'把一段再分给 '+c+' 份，取一份就是乘 1/'+c+'。':'分母数的是整条里有多少等份，分子数的是取了多少份。',
        measure?'每次拿来量的是什么？':times?'接上下一段，分母要改吗？':divide?'把原来的量分成 '+c+' 份，只取一份，等于乘多少？':'把整条平均分成 '+b+' 份，每一份是？',
        measure?F(c,d):times?'不用':divide?'1/'+c:'1/'+b,measure?F(a,b):times?'要改':divide?c:b);
    }
    if(id==='improper'){
      const full=Math.floor(a/b),max=b*3;
      const panel=v=>banner('每涂满 '+b+' 格就是 1 个整条')+rep(3,i=>strip(54+i*68,b,cap(v-b*i,b),i%2?green:blue));
      function pick(o){return cap(Math.floor((o.y-52)/68),2)*b+cap(Math.ceil((o.x-53)*b/494),b)}
      const lab=item('从第一条开始，点到第 '+a+' 格。看看涂满了几条，还剩几格。',max,a,panel,
        v=>v===a?(practice?'已涂够，数整条':'整数部分是 '+full):'涂了 '+v+' 格',
        v=>practice?'只数涂满的整条，没涂满的部分用分数表示。':'满 '+Math.floor(v/b)+' 条，另有 '+v%b+' 格。',{move:pick,tap:pick,end:pick});
      return conclude('numbers',lab,'带分数前面写完整的条数。没涂满的那条，仍然按原来的分母来读。','每涂满一条用几格？',b,a);
    }
    if(id==='equivalent'||id==='reduce'||id==='denominator'){
      const pair=id==='denominator',reduce=id==='reduce',goal=pair?m.a:reduce?b:b*c;
      const max=pair?Math.min(24,goal+5):b*c+2;
      const numerator=a,denom=b;
      const groups=(y,z,n,v,col)=>box(53,y,494,49,mist,2)+box(53,y,494*z/n,49,col,1)+
        rep(n-1,i=>line(53+494*(i+1)/n,y,53+494*(i+1)/n,y+11,paper,3))+
        rep(max-1,i=>i+1<v?line(53+494*(i+1)/v,y+13,53+494*(i+1)/v,y+47,paper,3):'')+
        box(53,y,494,49,'none',2,navy);
      const draw=v=>{
        const r=v+1;
        return banner(pair?'同一把尺，两条都要量到整格':'红蓝两段一样长，改变切法')+
          strip(57,reduce?b*c:b,reduce?a*c:a)+groups(139,pair?c:numerator,pair?d:denom,r,red)+
          (pair?rep(max-1,i=>i+1<r?line(53+494*(i+1)/r,57,53+494*(i+1)/r,110,gray,2):''):'')+
          line(55,225,545,225,gray,2)+handle(55+490*v/(max-1),225);
      };
      const lab=item(pair?'拖黄扣换一把尺。找能把两种小格都量成整格的最少份数。':reduce?'从右往左拖黄扣。保持同样的长度，把下条分成尽量少的整格。':
        '拖黄扣，把下条重新分成 '+goal+' 份。看红色占几份。',max-1,goal-1,draw,
        v=>v+1===goal?(practice?'格子对齐了':pair?'公分母是 '+m.a:reduce?'约分得 '+m.a:'分子是 '+m.a):'每条分 '+(v+1)+' 份',v=>{
          const n=v+1;
          if(n===goal)return pair?'两种分母都能整除它。':practice?'红色部分的格数写在分子上，整条格数写在分母上。':'红色占 '+(a*n/b)+' 个小格。';
          if(pair)return n%b||n%d?'这把尺还不能同时对齐。':'试试分得更少。';
          return n*a%b?'红色的边还在格子中间。':n<goal?'再细分几格。':'可以把格子合得更大。';
        },{...axis(55,490,max-1),init:reduce?b*c-1:pair?0:b-1});
      return conclude('numbers',lab,pair?'新分母要是两个旧分母的公倍数。最小的那个能让计算轻松些。':
        '重新分格，只改变一格有多大。要保持彩色长度不变，分子和分母得一起变。',pair?'新分母至少需要满足哪条条件？':'把分母乘 2，保持分数大小不变，分子怎么变？',
        pair?'是两个分母的公倍数':'也乘 2',pair?'比两个分母大就行':'保持不变');
    }
    if(id==='compare-parts'||id==='compare-frac'){
      const n=b*d/gcd(b,d),first=a*n/b,second=c*n/d;
      const draw=v=>{
        const x=53+494*v/n;
        return banner('两条一样长，先对齐左边')+strip(54,b,a)+strip(147,d,c,red)+
          line(x,48,x,203,green,4)+handle(x,126)+note(I(v)===first?'看红条与绿色线的位置':'把绿线移到蓝色的右端',navy);
      };
      const lab=item('把绿色标线拖到蓝色部分的右端。看红色部分有没有越过线。',n,first,draw,
        v=>v===first?'已经对齐':'对齐蓝条',v=>v===first?(second>first?'红条更长，它表示的份额更大。':'蓝条更长，红条还没到标线。'):v<first?'再往右。':'往左回一点。',
        axis(53,494,n));
      return conclude('numbers',lab,'先保证两个整体同样大，再比较涂色长度。切得细不等于取得多。','把一条纸多分成几份，纸的总长度会变吗？','不会','会');
    }
    if(['like-minus','like-plus','unlike-plus','unlike-minus'].includes(id)){
      const minus=id.endsWith('minus'),hard=id.startsWith('unlike'),n=b*d/gcd(b,d),k=a*n/b,l=c*n/d;
      const start=minus?k-l:k,end=k+(minus?-l:l),w=494/n;
      function join(v,o){
        const t=clip(v),done=t>.985;
        let x=lerp(53,53+w*start,t),y=lerp(148,60,t)-15*Math.sin(Math.PI*t);
        if(o?.moved&&o?.tag==='piece'){x=cap(53+o.x-o.x0,592-l*w);y=cap(148+o.y-o.y0,202);}
        const split=hard?clip(t*3):1;
        const caption=done?(practice?'每格是 1/'+n+(minus?'，数剩下的蓝格':'，数蓝格和红格'):'每格是 1/'+n+'，现在有 '+end+' 格'):minus?'红条盖在蓝条的末端':'让红条接在蓝条右边';
        const title=hard?(split<.5?F(a,b)+' 和 '+F(c,d)+' 的一份有多大？':F(k,n)+' 和 '+F(l,n)+' 都按 1/'+n+' 计数'):'分母相同，每格一样大';
        return banner(title)+
          strip(60,b,a)+show(split,rep(n-1,i=>line(53+w*(i+1),60,53+w*(i+1),113,paper,3)))+
          box(53+w*start,55,l*w,63,'none',6,green,3)+
          hit('piece',box(x,y,l*w,53,minus&&done?peach:red,4,navy)+
            rep(c-1,i=>line(x+494*(i+1)/d,y,x+494*(i+1)/d,y+53,paper,3))+
            show(split,rep(l-1,i=>line(x+w*(i+1),y,x+w*(i+1),y+53,paper,3)))+
            (minus&&done?line(x+6,y+46,x+w*l-6,y+7,red,4):'')+pad(x-4,y-5,l*w+8,64))+
          note(caption,done?green:navy);
      }
      const lab=item(minus?'把红条拖进蓝条末端的绿框，盖住要减去的部分。也可以点红条。':'把红条拖到上面的绿框里，紧接蓝条。也可以点红条。',1,1,join,
        v=>v?(practice?(minus?'盖好了，数蓝格':'拼好了，数两段'):(minus?'剩下 ':'合起来是 ')+m.a):'移动红条',v=>v?'最后检查分子和分母有没有大于 1 的公因数。':(n===b?'蓝条每份不变':'蓝条每份切成 '+n/b+' 格')+'，'+(n===d?'红条每份不变':'红条每份切成 '+n/d+' 格')+'。移动时看两边的格子。',{
          begin:o=>{if(o.v0===0&&o.y>124&&o.x<69+l*w)o.tag='piece';return true;},
          move:o=>clip(o.v0+(o.y0-o.y)/88),
          end:o=>o.tag==='piece'&&o.v0===0?(abs((o.x-o.x0)-w*start)<Math.max(38,w/2)&&o.y<137?1:0):I(o.v),
          tap:o=>1-o.v0,hideRange:true,buttons:[[minus?'盖掉一段':'接上红条',1],['分开',0]]});
      if(!hard)lab.hint=v=>I(v)?'只数'+(minus?'没被盖住的蓝色':'蓝色加红色')+'，分母不用改。':'每格都是 1/'+b+'。';
      return conclude('math',lab,hard?'先用通分把每格变成一样大。只有单位相同，才能直接加减份数。':
        '两条都按 '+b+' 等份切，移动一段不会改变每小格的大小，所以分母不动。',hard?'相加减前，两条的每格要怎样？':'移动红条以后，分母应当怎样？',hard?'一样长':'保持不变',hard?'越短越好':'跟着分子变');
    }
    if(id==='times-fraction'){
      const draw=v=>{
        const top=46,h=168,left=89,w=327;
        return box(left,top,w,h,paper,3,navy)+box(left,top,w*a/b,h,'#bdc6ff',1)+box(left,top,w,h*v/d,'#ffe18d99',1)+
          box(left,top,w*a/b,h*v/d,green,1)+
          rep(b-1,i=>line(left+w*(i+1)/b,top,left+w*(i+1)/b,top+h,navy,2))+
          rep(d-1,i=>line(left,top+h*(i+1)/d,left+w,top+h*(i+1)/d,navy,2))+
          txt(left+w*a/b/2,21,a+' 列',22,blue)+
          line(63,top+h*v/d,440,top+h*v/d,red,3)+handle(63,top+h*v/d,true)+
          txt(505,92,'取 '+I(v)+' 行',24,red)+txt(505,139,'重叠',24,green)+txt(505,178,practice?'几格？':a*I(v)+' 格',24,green);
      };
      const lab=item('把左边黄扣向下拉，选出前 '+c+' 行。只数变绿的重合部分。',d,c,draw,
        v=>v===c?(practice?'数绿色的格子':'绿色占 '+m.a):'选了 '+v+' 行',v=>v===c?'整张图有 '+b*d+' 格，绿色格数作分子，再看能不能约分。':v>c?'行数多了。':'蓝色部分先别动。',{
          move:o=>cap(o.v0+(o.y-o.y0)*d/168,d),tap:o=>cap(Math.ceil((o.y-46)*d/168),d)});
      return conclude('math',lab,'这里的“的”是再取一次。先取蓝条，再从蓝条里取几行，所以只算两层重叠的格子。','分母要数哪一部分？','整张图的总格数','只有绿色格数');
    }
    if(id==='inverse'){
      const draw=v=>{
        const dx=62*Math.sin(v*Math.PI);
        return banner('让这两个数的乘积变成 1')+txt(143,99,a,32,blue)+line(111,130,175,130)+txt(143,161,b,32,red)+
          txt(207,130,'×',32)+line(268,130,354,130)+hit('up',box(284+dx,66+74*v,54,53,mist,11)+txt(311+dx,93+74*v,a,30,blue))+
          hit('down',box(284-dx,140-74*v,54,53,peach,11)+txt(311-dx,167-74*v,b,30,red))+
          txt(426,130,'＝',32)+txt(482,130,v>.98?'1':'？',34,green)+note(v>.98?'分子和分母可以约掉':'向下拖蓝卡，和红卡换位置',navy);
      };
      return conclude('math',item('把右边的蓝卡往下拖，让分子和分母交换位置。',1,1,draw,
        v=>v?'两数相乘得 1':'试着交换',v=>v?'用乘积检验一下。':'点一下也能交换。',{
          move:o=>clip(o.v0+(o.y-o.y0)/75*(o.y0>130?-1:1)*(o.v0?-1:1)),tap:o=>1-o.v0,hideRange:true,buttons:[['交换两张卡',v=>1-v]]}),
        '倒数要靠乘积来认。任何数和 0 相乘都是 0，所以 0 没有倒数。','互为倒数的两个数相乘等于几？','1','0');
    }
    if(id==='zero'){
      const all=!!c;
      if(all){
        const lab=item('把左盘里的珠子拖到右盘，直到左盘空了。点一次也能挪一颗。',a,a,v=>legacy(v/a),
          v=>v===a&&practice?'左盘空了':'左盘剩 '+(a-v)+' 颗',v=>v===a?(practice?'左盘一个也没有，该写什么数？':'一个也没有，写 0。'):'两盘合起来总共有 '+a+' 颗。',{
            move:o=>cap(o.v0+(o.x-o.x0)/240,a),tap:o=>cap(o.v0+(o.x<300?1:-1),a)});
        return conclude('math',lab,'原来有几颗就拿走几颗，盘子里不再有珠子了。','空盘里的珠子数用什么表示？','0','1');
      }
      const lab=choose(b==='＋'?'点选右盘能添进来的珠子数。':'右盘放拿走的珠子。点选拿走了几颗。','看看空盘，再看看左盘。',['0 颗','1 颗',a+' 颗'],0,
        [b==='＋'?'右盘是空的，一颗也没添，左盘的颗数不变。':'右盘是空的，一颗也没拿走，左盘的颗数不变。','右盘连一颗也没有。','那是左盘原有的颗数。'],
        ()=>box(62,26,208,76,mist,34,blue)+rep(a,i=>pearl(104+i%4*40,47+Math.floor(i/4)*32,blue,12))+box(332,26,208,76,paper,34,red));
      const picked=lab.label;
      lab.label=v=>I(v)===1?(practice?(b==='＋'?'没有增加':'没有拿走'):a+b+'0＝'+a):picked(v);
      return conclude('math',lab,'加上 0 没有增加，减掉 0 也没有拿走。原来的数不变。','减去 0 后，珠子数会变吗？','不变','变少');
    }
    if(id==='zero-times'){
      const draw=v=>banner('逐个打开盒子，数一数里面有什么')+
        rep(a,i=>{const x=300+(i-(a-1)/2)*85,t=clip(v-i);
          return box(x-33,119,66,63,mist,9,blue)+txt(x,151,'0',25,blue)+
            box(x-36,109-40*t,72,79-61*t,sun,8,navy,2);
        })+note(I(v)===a?'每个盒子都是空的':'打开了 '+I(v)+' 个盒子');
      return conclude('math',item('拖过所有盒子，把它们一个个打开。',a,a,draw,
        v=>v===a?(practice?'每个盒子都是空的':'共 0 颗'):'开了 '+v+' 盒',v=>v===a?'把每盒的珠子数加起来，别把盒子个数当成珠子数。':'还没打开的盒子不要漏掉。',{
          move:o=>cap(o.v0+(o.x-o.x0)/85,a),tap:o=>cap(o.v0+1,a)}),
        '盒子多，只代表组数多。每组都没有珠子，合在一起还是 0。','再添一个空盒，珠子会多吗？','不会','会增加 1 颗');
    }
    if(id==='zero-divide'){
      const answer=b?0:a?2:1,options=['只有 0','很多个','一个都没有'];
      return conclude('numbers',choose('看三组试算。点下面的卡片，判断方框里有多少种填法。',
        '哪些数乘 '+b+' 能得到 '+a+'？',options,answer,
        [b?'只有 0 乘 '+b+' 得 0。':a?'0 乘 0 也得不到 '+a+'。':'1 乘 0 也能得到 0。',b?'换成 1，就得不到 0。':a?'任何数乘 0 都得不到 '+a+'。':'不止这三个数有用。',a?'任何数乘 0 都得不到 '+a+'。':'试试填 0。'],
        ()=>banner('□ × '+b+' ＝ '+a)+rep(3,i=>txt(106+i*194,92,i+'×'+b+'＝'+i*b,25,i*b===a?green:navy))),
        '除法需要唯一的商。用 0 作除数，逆着想乘法，要么一个都找不到，要么不止一个。','0 能作除数吗？','不能','能');
    }
    throw new Error('Missing lab: '+id);
  }
})();
