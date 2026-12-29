// 一、二年级。与原教具共用操作台、过程书写和练习检查。
;(()=>{
  const N='数与运算',R='数量关系',G='图形与几何',S='统计与概率',L='生活与推理'
  const ink='#222451',blue='#343fcb',red='#d9472b',green='#14785e',yellow='#ffdd62',white='#fffefb',ice='#e9ecff',mint='#cdf2e3',peach='#ffe3d7',gray='#adb6d7'
  const cap=(v,m=1)=>Math.max(0,Math.min(m,v)),mix=(a,b,v)=>a+(b-a)*cap(v),round=Math.round
  const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
  const rect=(x,y,w,h,c=white,r=9,stroke='none',sw=2)=>'<rect x="'+x+'" y="'+y+'" width="'+Math.max(0,w)+'" height="'+Math.max(0,h)+'" rx="'+r+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>'
  const line=(x,y,X,Y,c=ink,w=3)=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>'
  const circle=(x,y,r,c,stroke='none',w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+Math.max(0,r)+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'
  const bead=(x,y,c,r=15)=>circle(x,y,r,c)+circle(x-r*.28,y-r*.32,r*.21,'#ffffffa8')
  const poly=(p,c,d=ink)=>'<polygon points="'+p+'" fill="'+c+'" stroke="'+d+'" stroke-width="2.6" stroke-linejoin="round"/>'
  const txt=(x,y,s,size=25,c=ink)=>'<text x="'+x+'" y="'+y+'" dominant-baseline="central" text-anchor="middle" font-weight="750" font-size="'+size+'" fill="'+c+'">'+s+'</text>'
  const top=s=>txt(300,24,s,25),bottom=(s,col=green)=>txt(300,234,s,25,col)
  const at=(x,y,g,angle=0)=>'<g transform="translate('+x+' '+y+') rotate('+angle+')">'+g+'</g>'
  const fade=(v,s)=>v<=0?'':v>=1?s:'<g opacity="'+v+'">'+s+'</g>'
  const hit=(tag,s)=>'<g data-hit="'+tag+'">'+s+'</g>'
  const handle=(x,y)=>hit('grip',circle(x,y,21,yellow,ink)+line(x-4,y-8,x-4,y+8)+line(x+4,y-8,x+4,y+8)+rect(x-33,y-33,66,66,'transparent'))
  const pill=(x,y,label,w,c=yellow)=>rect(x-w/2,y-25,w,50,c,14,ink)+txt(x,y,label,24)
  const tap=(x,y,n=1)=>Array.from({length:n},()=>({tap:[x,y]})),drag=(x,y,X,Y)=>[{drag:[[x,y],[X,Y]]}]
  const rail=(x,span,max,y=false)=>{
    const calc=o=>cap(((y?o.y:o.x)-x)*max/span,max)
    return {tap:o=>round(calc(o)),move:calc}
  }
  // 每个模型的参数都来自同一组数据。练习工具保留问题，演示播放时才显示结论。
  function lesson(g,id,d,title,tags,sets,make){
    add('p-'+id,g,d,title,tags,n=>{
      const m=make(n>0,...sets[n%sets.length])
      const [ask,answer,...others]=m.test
      const options=[answer,...others].map(String)
      if((title.length+n)%2===1)options.reverse()
      m.checkpoint={ask,answer:String(answer),choices:options,why:m.insight}
      m.unit=m.unit||''
      m.kind=m.kind||({[N]:'math',[G]:'shape',[L]:'logic',[S]:'chart',[R]:'relation'})[d]
      m.action=m.action||m.lab.goal
      // 点击独立对象时，状态码并非连续数量。用短暂的亮度变化确认，不途经其他选择。
      const p=m.lab
      if(['find','shop','pairs','filter','time-choice','pick-op','latin','place-shift','necklace'].includes(id)){
        const paint=p.draw
        p.hideRange=true
        p.discrete=true
        p.duration=180
        p.draw=(v,o,tween)=>tween?fade(.78+.22*tween.t,paint(round(v))):paint(round(v))
      }
      m.exam={...p,reset:'重来',label:v=>p.solved(v)?'观察结果':p.label(v),hint:v=>p.solved(v)?'看图中发生的变化，自己试着回答。':p.hint(v)}
      delete m.test
      return m
    })
  }
  function lab(tab,goal,max,aim,draw,label,hint,ops){
    return {tab,goal,min:0,max,init:0,step:1,solved:v=>Math.abs(v-aim)<.001,draw,label:v=>label(round(v)),hint:v=>hint(round(v)),...ops}
  }
  // 一幅图中的两部分：总数已知时，可以遮住其中一份，再反过来验证。
  lesson(1,'missing',R,'看不见的有几颗','缺少的加数 括号里填几 一图四式 总数 部分 加减关系 逆运算',
    [[8,3],[9,5],[10,4],[7,2]],(practice,a,b)=>{
      const rest=a-b,x=i=>300+(i-(a-1)/2)*48,edge=x(b)-24,width=48*rest
      const image=v=>{
        const slide=cap(v/rest)
        return top('整排共有 '+a+' 颗珠子')+rect(x(0)-24,82,a*48,68,ice,14,ink)+
          rep(a,i=>bead(x(i),116,i<b?blue:red,17))+
          hit('lid',rect(edge,76-32*slide,width,80*(1-slide),yellow,10,ink)+
            fade(1-slide,txt(edge+width/2,116-70*slide,'？',33)))+
          handle(edge+width/2,158-99*slide)+
          txt((x(0)+x(b-1))/2,183,b+' 颗',24,blue)
      }
      const insight='把露出来的从总数里去掉，就得到盖住的。把两部分再合起来，应该正好等于总数。'
      return {q:'有 '+a+' 颗珠子，能看见 '+b+' 颗。纸片下面有几颗？',a:rest,unit:'颗',insight,
        test:['要从哪个数里减？','总数','露出的颗数'],
        steps:[[b+'＋（　）＝'+a,'露出的和盖住的两部分合起来才是整排。'],[a+'−'+b+'＝'+rest,'从整排中去掉看得见的蓝珠，剩下的就是红珠。'],[b+'＋'+rest+'＝'+a,'重新合起来检查，一颗也没少。']],
        draw:t=>image(rest*cap(t))+bottom(t<.5?'看见的 ＋ 盖住的 ＝ 总数':t<1.6?a+' − '+b+' ＝ '+rest:b+' ＋ '+rest+' ＝ '+a),
        lab:lab('揭一揭','把黄扣向上推开，或点一下纸片。只数刚露出来的红珠。',rest,rest,
          v=>image(v)+bottom(b+' ＋ ？ ＝ '+a),v=>v===rest?(practice?'红珠露出来了':'盖住了 '+rest+' 颗'):'先猜，再揭开',
          v=>v===rest?insight:'想一想，蓝珠和什么合起来是整排？',
          {move:o=>cap(o.v0+(o.y0-o.y)*rest/99,rest),tap:o=>o.v0?0:rest,begin:o=>o.x>=edge-25&&o.y>31&&o.y<196,replay:drag(edge+width/2,158,edge+width/2,50)})}
    })
  // 同一列小车先后增减。逐个追踪每一个球，不按画面上物体总数作答。
  ;[[1,'changes','连加、连减和加减混合',[[4,3,-2],[9,-2,-3],[2,3,4],[7,-4,2]]],
    [2,'twosteps','两位数的连加、连减和混合',[[34,19,-26],[86,-24,-17],[25,38,16],[52,-16,28]]]
  ].forEach(([grade,id,title,sets])=>lesson(grade,id,N,title,'两步计算 连加 连减 加减混合 从左往右 两位数 解决问题',sets,(practice,a,b,c)=>{
    const mid=a+b,end=mid+c,sg=n=>n<0?'−'+(-n):'＋'+n,act=n=>n<0?'拿走 '+(-n):'放入 '+n
    const step1=a+sg(b),step2=mid+sg(c),multi=grade===2
    const draw=(v,reveal=false)=>{
      const p=cap(v),q=cap(v-1),n=round(a+b*p+c*q)
      let g=top('原有 '+a+' 颗，先'+act(b)+' 颗，再'+act(c)+' 颗')+
        rect(34,67,532,94,ice,20,ink)+rep(2,i=>circle(127+346*i,172,17,ink)+circle(127+346*i,172,8,white))
      if(!multi){
        const arr=Array.from({length:a},(_,i)=>[i,0,blue])
        for(const [d,t] of [[b,1],[c,2]]){
          if(d>0)for(let j=0;j<d;j++)arr.push([arr.filter(x=>!x[3]).length,t,t===1?green:red])
          else for(let j=0;j<-d;j++)arr.filter(x=>!x[3]).at(-1)[3]=t
        }
        g+=arr.map(([i,entered,col,left])=>{
          const enter=entered?cap(v-entered+1):1,exit=left?cap(v-left+1):0
          const z=enter*(1-exit)
          return fade(z,bead(77+i*50+72*(1-enter)-72*exit,114-46*(1-z),col,18))
        }).join('')
      }else{
        const tens=Math.floor(n/10),ones=n%10
        g+=rep(tens,i=>rect(56+i*29,78,24,72,blue,4)+rep(9,j=>line(56+i*29,85+j*7,79+i*29,85+j*7,ice,1)))+
          line(322,77,322,149,gray)+rep(ones,i=>bead(350+44*(i%5),95+36*Math.floor(i/5),green,14))
      }
      return g+rep(2,i=>pill(173+i*254,222,act(i?c:b)+' 颗',218,v>=i+.96?mint:i===Math.floor(v)?yellow:white))+
        (reveal&&v>=.98?rect(222,49,156,39,white,12,blue)+txt(300,68,(v<1.98?mid:end)+' 颗',23,blue):'')
    }
    const insight='每次变化都接着上一次的结果。第二次拿放，要看第一次过后车里有多少。'
    return {q:'小车里原有 '+a+' 颗球，先'+act(b)+' 颗，再'+act(c)+' 颗。现在有几颗？',a:end,unit:'颗',insight,
      test:['第二次变化从哪里开始算？','第一次变化后的数','最初的数'],
      steps:[[step1+sg(c),multi?'蓝色一条代表十颗，绿色是一颗一颗的球。先看车里原有多少。':'先看车里原有多少。拿走用减，放入用加。'],[step1+'＝'+mid,'先'+act(b)+' 颗。现在车里有 '+mid+' 颗。'],[step2+'＝'+end,'在 '+mid+' 颗的基础上再'+act(c)+' 颗，得到现在的数量。']],
      draw:t=>draw(t,true),
      lab:lab('装一装','依次点亮下面两张黄卡。看清每次车里多了还是少了。',2,2,v=>draw(v),
        v=>v===2?(practice?'两次都完成了':'车里有 '+end+' 颗'):v?'再看第二次变化':'先看原有的球',
        v=>v===2?insight:multi?'每根蓝条表示十颗，散球一颗一颗数。':'点黄卡，球会跟着这次操作移动。',
        {begin:o=>o.y>184,move:o=>o.v0,tap:o=>o.x<300?1:o.v0>=1?2:0,replay:[...tap(173,222),...tap(427,222)]})}
  }))

  // 以朝向为参照。改变队伍的朝向，不交换队员的位置。
  lesson(1,'front',G,'面向哪里，哪边是前','位置 前后 队伍 朝向 参照物',
    [[1,1],[-1,1],[1,-1],[-1,-1]],(practice,side,dir)=>{
      const bird=(x,c,facing)=>{
        const right=facing>=0?1:-1,k=Math.abs(facing)
        return at(x,124,circle(0,15,34,c,ink)+circle(0,-15,29,c,ink)+
          poly((right*20*k)+',-13 '+(right*46*k)+',-5 '+(right*20*k)+',1',yellow)+
          circle(right*k*11,-21,5,white)+circle(right*k*12,-21,3,ink)+circle(-9*right*k,18,19,'#ffffff88')+
          line(-12,49,-12,60)+line(12,49,12,60))
      }
      const left=dir===-1,ans=side===dir?'前面':'后面'
      const draw=v=>{
        const facing=(v-1)*dir
        return top('队伍要朝'+(left?'左':'右')+'走')+line(32,186,568,186,gray,4)+
          bird(300,red,facing)+bird(300+side*168,blue,facing)+bird(300-side*168,green,facing)+
          at(300,221,line(-65,0,65,0,blue,7)+poly('47,-14 71,0 47,14',blue,blue),left?180:0)
      }
      const insight='鸟嘴指向前方。蓝鸟位置没变，红鸟转了身，前面和后面就交换了。'
      return {q:'蓝鸟在红鸟的'+(side>0?'右':'左')+'边。三只鸟都转身朝'+(left?'左':'右')+'走时，蓝鸟在红鸟的哪一边？',
        a:ans,choices:['前面','后面'],insight,test:['要看红鸟的什么来认前方？','鸟嘴的朝向','身体的颜色'],
        steps:[['找红鸟','先看中间的红鸟，记住蓝鸟站的位置。'],['转过身','队伍原地转身，谁都没有换位置。'],[ans,'红鸟面向'+(left?'左':'右')+'，蓝鸟在它的'+ans+'。']],
        draw:t=>draw(t),lab:lab('转一转','把红鸟向箭头方向拨，或点红鸟让队伍转身。留意鸟嘴。',2,2,draw,
          v=>v===2?'都转过身了':v?'正在转身':'先找红鸟',
          v=>v===2?'沿着鸟嘴的方向是前面，背后是哪边？':'只转方向，不用挪动位置。',
          {move:o=>cap(o.v0+(o.x-o.x0)*dir/60,2),tap:o=>o.v0===2?0:2,begin:o=>Math.abs(o.x-300)<70&&o.y>50,replay:tap(300,128)})}
    })
  // 十换一不改变总量。从右起十份并成一个更大的单位。
  ;[[1,'hundred','十个十是一百',[[10,7],[10,9],[10,6]]],
    [2,'tenfold','一千和一万有多大',[[100,8],[1000,7],[100,9],[1000,6]]]
  ].forEach(([grade,id,title,sets])=>lesson(grade,id,N,title,'计数单位 十个一 十个十 百 千 万 满十进一 整十 整百 整千 进率',sets,(practice,unit,k)=>{
    const word={10:'十',100:'百',1000:'千'}[unit],higher={10:'百',100:'千',1000:'万'}[unit]
    const max=10-k,goal=unit*10
    const pack=(x,y,c)=>{
      let out=rect(x-22,y,44,118,c,7)
      if(unit===10)out+=rep(10,j=>line(x-14+j*3.1,y+8,x-14+j*3.1,y+110,white,1.5))+rect(x-22,y+49,44,19,yellow,3)
      else if(unit===100)out+=rep(10,j=>rep(10,i=>rect(x-19+i*3.9,y+7+j*10.5,2.8,8.8,white,0)))
      else out+=rep(10,j=>rect(x-17,y+6+j*10.7,34,8.8,white,1))
      return out
    }
    const draw=v=>top('每'+(unit===10?'捆有 10 根':'块代表 '+unit)+'，凑足 10 '+(unit===10?'捆':'块'))+
      rep(10,i=>{
        const x=57+54*i,t=cap(k+v-i)
        return rect(x-22,65,44,118,ice,6,gray)+fade(t,pack(x,65+28*(1-t),i<k?blue:green))
      })+fade(v-max+1,rect(23,53,554,142,'none',14,green,5))+
      bottom(k+round(v)===10?'十份正好合成一个更大的单位':'已经有 '+(k+round(v))+' 个'+word)
    const insight='从右往左，每凑满十个同样的单位，就可以换成左边一位的一个单位。数量没有变。'
    return {q:'已有 '+k+' 个'+word+'，再添 '+max+' 个'+word+'，合起来是多少？',a:goal,insight,
      test:['一'+higher+'里有几个'+word+'？','10 个','1 个'],
      steps:[[k+' 个'+word,'蓝色的每一份都表示 '+unit+'。先按份数。'],[k+'＋'+max+'＝10','添上绿色的部分，数一数是不是正好十份。'],['10 个'+word+'＝'+goal,'把十份框在一起。十个'+word+'可以合成一'+higher+'。']],
      draw:t=>draw(t<=1?t*max:max)+(t>1?fade(t-1,pill(300,123,'1 个'+higher,190)):''),lab:lab('凑一凑','从蓝色的右边开始，往右抹满所有空位。也可以点最后一格。',max,max,draw,
        v=>v===max?(practice?'十份凑齐了':'合成 1 个'+higher):'还要 '+(max-v)+' 份',
        v=>v===max?insight:'每添一份，就多一个'+word+'。',{...rail(57+54*(k-1),54*max,max),begin:o=>o.y>43&&o.y<206,replay:tap(543,121)})}
  }))
  lesson(1,'grid',N,'在百数表里找邻居','100以内的数 数的顺序 百数表 同列 同行 前一个 后一个 多10 少10',
    [[34,1,1],[57,-1,1],[76,1,-1],[64,-1,-1]],(practice,from,x,y)=>{
      const mid=from+x,end=mid+10*y,where=x<0?'左':'右',next=y<0?'上':'下',eq=(a,d)=>a+(d<0?'−':'＋')+Math.abs(d)+'＝'+(a+d)
      const draw=(v,reveal=false)=>{
        const cx=300+105*x*cap(v),cy=129+57*y*cap(v-1)
        return top('百数表的一部分，每行有 10 个数')+rep(15,i=>{
          const dx=i%5-2,dy=Math.floor(i/5)-1,n=from+dx+10*dy
          return rect(250+105*dx,103+57*dy,100,52,n===from?ice:n===end?peach:white,8,gray)+
            txt(300+105*dx,129+57*dy,n===end&&!(reveal&&v>1.92)?'？':n,27,n===end?red:ink)
        })+hit('cursor',rect(cx-47,cy-24,94,48,'none',6,green,5))+bottom('先向'+where+'一格，再向'+next+'一格')
      }
      const insight='同一行相邻数相差 1。同一列往下整整跨过 10 个数，往上就少 10。'
      return {q:'绿框从 '+from+' 出发，向'+where+'走一格，再向'+next+'走一格，到了哪个数？',a:end,insight,
        test:['同一列往下一格，多多少？','10','1'],
        steps:[['起点 '+from,'先看同一行，从左往右依次多 1。'],[eq(from,x),'向'+where+'一格，数就'+(x>0?'多':'少')+' 1。'],[eq(mid,10*y),'同一列向'+next+'一格，数就'+(y>0?'多':'少')+' 10。']],
        draw:t=>draw(t,true),
        lab:lab('走一走','先点起点'+where+'边相邻的一格，再点这格'+next+'面的问号。',2,2,v=>draw(v),
          v=>v===2?(practice?'到了问号格':'到了 '+end):v?'先到 '+mid:'从 '+from+' 出发',
          v=>v===2?insight:v?'现在沿着这一列走。':'先在同一行里走。',
          {tap:o=>Math.abs(o.x-300-105*x)<53&&Math.abs(o.y-129)<28?1:o.v0>=1&&Math.abs(o.x-300-105*x)<53&&Math.abs(o.y-129-57*y)<29?2:o.v0,
          move:o=>o.v0<1?cap(x*(o.x-o.x0)/105):1+cap(y*(o.y-o.y0)/57),replay:[...tap(300+105*x,129),...tap(300+105*x,129+57*y)]})}
    })

  // 一格一票。每张票离开待投区后才进入一栏，票的总数不变。
  lesson(2,'votes',S,'剩下的票能改变结果吗','投票 调查 统计表 数据收集 整理 最多 最少 可能结果',
    [[9,5,2],[8,5,3],[7,6,3]],(practice,a,b,k)=>{
      const z=b+k,choices=['蓝队多','两队一样多','绿队多'],answer=choices[Math.sign(z-a)+1],count=a+b+k
      const mark=(x,y,c)=>rect(x-16,y-19,32,38,c,5,ink)+line(x-8,y,x-2,y+7,white,4)+line(x-2,y+7,x+9,y-8,white,4)
      const draw=v=>top('每人一票　全班 '+count+' 人')+
        rep(2,j=>txt(60,78+60*j,j?'绿队':'蓝队',24,j?green:blue)+
          rep(10,i=>rect(100+i*40,59+60*j,32,38,ice,5))+
          rep(j?b:a,i=>mark(116+i*40,78+60*j,j?green:blue))+
          txt(548,78+60*j,j?b+round(v):a,28,j?green:blue))+
        txt(88,211,'待投',24)+rep(k,i=>{
          const t=cap(v-i)
          return hit('vote',mark(mix(195+58*i,116+40*(i+b),t),mix(211,138,t),t>.5?green:red))
        })+pill(467,211,'投给绿队',160)
      const insight='每人只投一票。剩下的全给绿队，就能看到绿队最多能得几票，再和蓝队比较。'
      return {q:'蓝队 '+a+' 票，绿队 '+b+' 票。如果剩下 '+k+' 票全投给绿队，结果怎样？',a:answer,choices,insight,
        test:['要看绿队最多能得多少票，剩下的票怎么投？','全投给绿队','全投给蓝队'],
        steps:[['每格代表一票','一个人只能投一票。先看两队各有多少票。'],[b+'＋'+k+'＝'+z,'剩下的 '+k+' 票全部投给绿队，蓝队的票数不变。'],[answer,'蓝队有 '+a+' 票，绿队有 '+z+' 票。比较两行的长度。']],
        draw:t=>draw(k*cap(t))+fade(t-1,rect(97,55,Math.max(a,z)*40,107,'none',8,ink,3)),
        lab:lab('投一投','点待投的票，或点黄按钮。把剩下的票全部投给绿队。',k,k,draw,
          v=>v===k?'票都投完了':'还剩 '+(k-v)+' 票',
          v=>v===k?'一列一列配对，看哪一队还有多出来的票。':'红票还没有计入任何一队。',
          {begin:o=>o.y>174,move:o=>o.v0+cap((o.y0-o.y)/68),tap:o=>Math.min(o.v0+1,k),replay:tap(467,211,k)})}
    })
  // 圈行求商。同一批物品既可以问一共有几排，也可以问每排几个。
  lesson(2,'division',N,'一句口诀怎样求两个商','表内除法 乘法口诀求商 被除数 除数 商 乘除互逆 7 8 9',
    [[4,3],[7,8],[9,3],[5,6],[8,4]],(practice,d,k)=>{
      const n=d*k,ph=154/k,w=Math.min(44,290/d),x=i=>180+(i-(d-1)/2)*w,y=i=>54+ph*(i+.5)
      const draw=(v,second=false,play=false)=>{
        const i=round(v),done=i===k,question=play&&done
        return top('一排 '+d+' 颗　共 '+n+' 颗')+
          rep(k,j=>rect(29,54+j*ph,302*cap(v-j),ph-2,mint,6)+
            rep(d,t=>bead(x(t),y(j),t<d*cap(v-j)?green:blue,Math.min(ph*.38,w*.36))))+
          handle(332,54+ph*v)+txt(463,75,'被除数 ÷ 除数',23)+
          txt(463,124,second?n+' ÷ '+k+' ＝ '+d:n+' ÷ '+d+' ＝ '+(question?k:'？'),26,blue)+
          txt(463,174,second?'商是每排颗数':'商是排数',23,green)+
          bottom(second?k+' 排，每排 '+d+' 颗':done&&!play?'正好圈完，数一数几排':n+' − '+d*i+' ＝ '+(n-d*i)+' 颗未圈')
      }
      const insight='总数作被除数。除以每排颗数，商是排数。除以排数，商就是每排的颗数。'
      return {q:n+' 颗珠子，每排 '+d+' 颗，正好排几排？再想想，用这幅图还能写出哪道除法。',a:k,unit:'排',insight,
        test:['如果已知排数，用总数除以排数，得到什么？','每排颗数','总颗数'],
        steps:[[n+'÷'+d,'先圈第一排，看看每圈一排少几颗。'],[d+'×'+k+'＝'+n,'想 '+d+' 乘几等于 '+n+'。圈到最后一排，正好全部圈完。'],[n+'÷'+d+'＝'+k,'用总数除以每排的颗数，求出排数。'],[n+'÷'+k+'＝'+d,'再倒过来，用总数除以排数。这次求的是每排几颗。']],
        draw:t=>draw(k*cap(t),t>2.6,t>1.45),
        lab:lab('圈一圈','往下拖黄扣，一次圈一整排。也可以点最后一排。',k,k,v=>draw(v),
          v=>v===k?(practice?'正好圈完了':'一共 '+k+' 排'):'还有 '+(n-v*d)+' 颗没圈',
          v=>v===k?'想一想，每排颗数乘几能还原总数？':'每往下圈一排，就少 '+d+' 颗没圈。',
          {begin:o=>o.x<364,...rail(54,154,k,true),tap:o=>cap(Math.ceil((o.y-54)/ph),k),replay:drag(332,54,332,214)})}
    })
  lesson(2,'extra',N,'多一排还是少几个','乘加 乘减 同样多 不完整的一组 乘法口诀 加法 解决问题',
    [[5,3,2],[4,4,3],[6,2,4],[7,3,5]],(practice,d,k,r)=>{
      const total=k*d+r,lack=d-r,dy=146/(k+1),sx=53,x=i=>300+(i-(d-1)/2)*sx,y=i=>55+(i+.5)*dy
      const draw=v=>top(k+' 排每排 '+d+' 颗，最后一排 '+r+' 颗')+
        rect(x(0)-25,55,sx*d-3,k*dy,mint,10,green)+
        rep(k*d+r,i=>bead(x(i%d),y(Math.floor(i/d)),i<k*d?blue:red,dy*.36))+
        rep(lack,i=>{
          const px=x(i+r),py=y(k)
          return circle(px,py,dy*.35,ice,gray)+fade(v-i,at(px,py,line(-8,-8,8,8,red,4)+line(8,-8,-8,8,red,4)))
        })+bottom(v<.1?'最后一排空了几个位置？':'画叉的格子里没有珠子')
      const insight='只把完整几排相乘，零散的另加。也可以假想每排都满，再减掉空位。两种算法数的是同一批珠子。'
      return {q:'前 '+k+' 排每排 '+d+' 颗，最后一排只有 '+r+' 颗。共有多少颗珠子？',a:total,unit:'颗',insight,
        test:['把最后一排也当成满排来算，得数会怎样？','偏大','偏小'],
        steps:[[d+'×'+k+'＝'+(d*k),'绿色框里的各排数量相同，每排都有 '+d+' 颗。'],[d+'×'+k+'＋'+r+'＝'+total,'加上框外的红珠，这一排没有装满。'],[d+'×'+(k+1)+'−'+lack+'＝'+total,'也可先按整排算。空着的 '+lack+' 格要减掉。']],
        draw:t=>draw(lack*cap(t-1))+fade(t,rect(x(0)-25,55+k*dy,sx*d-3,dy,'none',8,red,3)),
        lab:lab('标空位','点最后一排空格，每点一次划掉一个空位。再想想怎样用乘减计算。',lack,lack,draw,
          v=>v===lack?'空位都找到了':'划去 '+v+' 格',
          v=>v===lack?insight:'红珠是真的，浅色的空位没有珠子。',
          {begin:o=>o.y>=y(k)-26&&o.y<=y(k)+27&&o.x>=x(r)-26&&o.x<=x(d-1)+26,
          move:o=>cap(o.v0+(o.x-o.x0)/sx,lack),tap:o=>Math.min(lack,o.v0+1),replay:tap(x(r),y(k),lack)})}
    })
  lesson(2,'order',N,'连乘和除法谁先算','混合运算 同级乘除 从左往右 综合算式 分步 脱式 先分后合',
    [[12,3,2],[20,5,3],[24,4,2],[18,6,4]],(practice,n,d,k)=>{
      const each=n/d,end=each*k,s=510/d
      const draw=v=>{
        const split=cap(v),take=cap(v-1)
        return top(n+' ÷ '+d+' × '+k)+rep(d,i=>{
          const x=45+(i+.5)*s,y=117+(i<k?28:-23)*take
          return fade(split,rect(x-s*.44,y-53,s*.88,107,i<k&&take>.6?mint:ice,12,i<k&&take>.6?green:gray))+
            rep(each,j=>bead(mix(300+((i*each+j)%9-4)*45,x+(j%2-.5)*28,split),mix(80+Math.floor((i*each+j)/9)*41,y+(Math.floor(j/2)-Math.floor((each-1)/2)/2)*29,split),i>=k&&take>.5?gray:blue,12))
        })+bottom(v<.5?'先确定平均分几份':v<1.5?'每一份同样多':'取下方绿色的 '+k+' 份')
      }
      const insight='乘法和除法同级，没括号时从左往右算。除法先算出一份有几颗，乘法再算要取的几份。'
      return {q:n+' 颗珠子平均分给 '+d+' 人，其中 '+k+' 人共分到几颗？用 '+n+'÷'+d+'×'+k+' 计算。',a:end,unit:'颗',insight,
        test:['只有乘除法且没括号，从哪头算？','从左往右','总是先乘'],
        steps:[[n+'÷'+d+'×'+k,'先读问题。要知道几个人的份量，先求每个人的。'],[n+'÷'+d+'＝'+each,'每人分到 '+each+' 颗。没有做的乘法保留下来。'],[each+'×'+k+'＝'+end,'把绿色的 '+k+' 份合起来。']],
        draw:t=>draw(t),lab:lab('分一分','先点珠子把它们平均分，再点一份，看前面几份合到一起。',2,2,draw,
          v=>v===0?'原有 '+n+' 颗':v===1?'各份一样多':practice?'选好需要的份数':'共 '+end+' 颗',
          v=>v===1?'再点一次，要用的是 '+k+' 个人的份数。':insight,
          {begin:o=>o.y>45&&o.y<205,tap:o=>Math.min(2,o.v0+1),move:o=>o.v0+cap((o.y-o.y0)/55),replay:[...tap(300,80),...tap(45+s/2,117)]})}
    })
  lesson(2,'batches',R,'先求剩下的，再分批','两步解决问题 有括号的混合运算 总量 剩余 平均分 线段图',
    [[42,18,6],[54,19,7],[63,23,8],[80,44,9]],(practice,n,d,k)=>{
      const rest=n-d,ans=rest/k,w=508/n,x=46+d*w
      const draw=v=>{
        const t=cap(v),u=cap(v-1)
        return top('一共要做 '+n+' 个')+rect(46,61,508,60,ice,6,blue)+
          rect(46,61,w*d,60,peach,6,red)+txt(46+w*d/2,90,'已做 '+d,23,red)+
          txt((x+554)/2,90,'还有多少？',23)+
          fade(t,line(48,63,x-2,117,red,4))+
          rep(ans,i=>fade(t,rect(x+i*w*k,61+82*t,w*k-4*u,60,mint,5,green)+fade(u,txt(x+(i+.5)*w*k,91+82*t,k,25,green))))+
          bottom('每批做 '+k+' 个，只分没做的部分')
      }
      const insight='先把已做的从计划里扣掉，只把剩余的分批。括号把先算的减法圈在一起。'
      return {q:'要做 '+n+' 个面包，已经做了 '+d+' 个。剩下的每批做 '+k+' 个，还要做几批？',a:ans,unit:'批',insight,
        test:['等分之前，先求哪一段？','没做的','已经做的'],
        steps:[['先找没做的','长条表示总量，红色是已经做好的。'],[n+'−'+d+'＝'+rest,'拿走红色部分，没做的是右边这一段。'],['（'+n+'−'+d+'）÷'+k+'＝'+ans,'按每批 '+k+' 个分组，数清有几组。']],
        draw:t=>draw(t),lab:lab('分一分','先点红色段划去已做的，再点右下方绿色条，标出每批的个数。',2,2,draw,
          v=>v===0?'先扣除已做的':v===1?'只分剩下的':practice?'分批完成':'还要 '+ans+' 批',
          v=>v===1?'再点一下绿色的部分。':insight,
          {begin:o=>o.y>40&&o.y<214,tap:o=>o.v0>=1&&o.x>x-10?2:o.x<x+10?1:o.v0,move:o=>o.v0+cap((o.y-o.y0)/60),replay:[...tap((x+46)/2,91),...tap((x+554)/2,171)]})}
    })

  lesson(2,'remainder',N,'余数和除法竖式','试商 商 余数 乘回去 竖式 有余数除法 余数小于除数',
    [[23,5],[34,6],[29,4],[36,7],[24,6]],(practice,n,d)=>{
      const k=Math.floor(n/d),r=n%d,max=k+1,w=310/(d*max)
      const draw=(v,mask=false)=>{
        const q=round(v),used=q*d,left=n-used
        return txt(190,30,'一组 '+d+' 颗，试装 '+q+' 组',25)+
          rep(max,i=>rect(33+i*w*d,81,d*w-2,68,ice,5,gray)+fade(v-i,rect(33+i*w*d,81,d*w-2,68,i<k?mint:peach,5,i<k?green:red)))+
          rep(n,j=>circle(33+(j+.5)*w,115,w*.37,j<v*d?green:blue))+line(33+n*w,68,33+n*w,160,red,4)+
          line(33,183,343,183,gray,5)+handle(33+d*w*v,183)+
          txt(502,32,q||'？',28,q>k?red:blue)+line(454,60,553,60)+
          '<path d="M454 60 Q454 95 438 108" fill="none" stroke="'+ink+'" stroke-width="3"/>'+
          txt(418,86,d,29)+txt(502,86,n,29)+txt(502,130,q?used:'',29,green)+
          line(450,155,551,155)+txt(502,181,left<0?'超了':q&&!mask?left:'',27,left<0?red:blue)+
          bottom(!q?'黄扣每向右一格，多装一组':left<0?'装到红线外，商试大了':left>=d?'剩下的还够装一组':left?'剩下的不足一组':'正好装完',q===k?green:ink)
      }
      const insight='竖式上面写商。下面的乘积表示已装的数量，总数减去它才是余数。余数要比除数小。'
      return {q:n+' 颗珠子，每 '+d+' 颗一组，尽量分完后，还剩几颗？填余数。',a:r,unit:'颗',insight,
        test:['试商之后，剩下的刚好又够一组，怎么办？','商再加 1','直接写余数'],
        steps:[[n+'÷'+d,'红线表示珠子总量。试着把黄扣拉到最右端，看装得下吗。'],[d+'×'+max+'＝'+d*max,'这一组超出红线，商试大了。少试一组。'],[d+'×'+k+'＝'+d*k,'上面的 '+k+' 是商，乘回去得已装的 '+d*k+' 颗。'],[n+'−'+d*k+'＝'+r,'余下的比 '+d+' 小，不够再装一组。'],[n+'÷'+d+'＝'+k+'……'+r,'检查乘积加余数，正好回到总数 '+n+'。']],
        draw:t=>draw(t<1?t*max:max-cap(t-1))+fade(t-2,rect(463,160,78,43,'none',6,green,3))+fade(t-3,rect(463,11,78,43,'none',6,blue,3)),
        lab:lab('试一试','拖黄扣找最大的整组数。右边竖式上面是商，最下面是余数。',max,k,
          v=>draw(v,practice),v=>v===k?(practice?'整组装好了':'商 '+k+'，余 '+r):'试商 '+v,
          v=>v>k?'乘积比总数大，要减少一组。':v<k?'试试再多装一组。':'想一想，竖式最后该用总数减去什么？',
          {...rail(33,310,max),begin:o=>o.x<376&&o.y>53,replay:drag(33,183,33+k*d*w,183)})}
    })
  lesson(2,'pattern-cycle',L,'用余数找第几面旗','按规律摆 周期 余数为0 第几 循环 重复',
    [[14,3],[12,3],[17,4],[20,4]],(practice,n,d)=>{
      const k=Math.floor(n/d),rem=n%d,loc=rem||d,colors=[blue,red,green,'#cf8600'],names=['蓝旗','红旗','绿旗','黄旗'].slice(0,d)
      const draw=v=>top('每 '+d+' 面一组，找第 '+n+' 面')+
        rep(n,i=>{
          const x=64+(i%(d*3))*470/(d*3-1),y=65+Math.floor(i/(d*3))*81,j=Math.floor(i/d)
          const w=470/(d*3-1)
          return (i%d===0?fade(v-j,rect(x-17,y-10,(d-1)*w+45,62,mint,7,green)):'')+
            line(x,y,x,y+41,ink,3)+(i===n-1?txt(x+12,y+15,'？',24,red):poly(x+','+y+' '+(x+30)+','+(y+12)+' '+x+','+(y+24),colors[i%d],colors[i%d]))
        })+bottom(round(v)===k?(rem?'看整组外的第 '+rem+' 面':'正好圈完，看最后一组末尾'):'已圈 '+round(v)+' 个完整的组')
      const insight='余数是几就看下一组的第几面。余数是 0，说明刚好到一组的末尾，要看这一组的最后一面。'
      return {q:'按 '+names.join('、')+' 不断重复。第 '+n+' 面是什么旗？',a:names[loc-1],choices:names,insight,
        test:['刚好分完没有余数，应该看哪一面？','一组的末尾','下一组的第一面'],
        steps:[['每组 '+d+' 面','从头找重复的小组，每面旗在一组中的位置不变。'],[n+'÷'+d+'＝'+k+(rem?'……'+rem:''),'先圈出能圈满的组。问号也占一个位置。'],[names[loc-1],rem?'还有 '+rem+' 面，对照第一组的第 '+rem+' 面。':'没有余数，对照第一组的最后一面。']],
        draw:t=>draw(k*cap(t))+fade(t-1,rect(47+(loc-1)*470/(d*3-1),53,47,66,'none',6,red,4)),
        lab:lab('圈一圈','点旗子，每次从前往后圈一组。不要漏数问号的位置。',k,k,draw,
          v=>v===k?'整组圈完了':'圈了 '+v+' 组',v=>v===k?insight:'每次圈 '+d+' 面，问号也当作一面。',
          {begin:o=>o.y>43&&o.y<211,tap:o=>Math.min(k,o.v0+1),move:o=>cap(o.v0+(o.x-o.x0)/72,k),replay:tap(70,80,k)})}
    })

  lesson(2,'abacus',N,'算盘上的一颗上珠值多少','算盘 梁 档 上珠 下珠 靠梁 珠算 拨数 数位',
    [[563,1],[782,1],[236,2],[891,0]],(practice,n,j)=>{
      const digits=[...String(n)].map(Number),want=digits[j],place=['百','十','个'][j],value=10**(2-j),cx=i=>115+135*i,x=cx(j)
      const draw=v=>{
        const up=cap(v),down=Math.max(0,v-1)
        return rect(41,3,420,253,'#fff4cc',12,ink,4)+rep(3,i=>{
          const a=i===j?up:+(digits[i]>=5),b=i===j?down:digits[i]%5
          const z=cx(i),bead=(y,c)=>rect(z-32,y-9,64,18,c,9,ink)
          return (i===j?rect(z-56,9,112,242,'#fff0a4'):'')+line(z,13,z,211,ink,4)+bead(25+39*a,a>.5?red:gray)+
            rep(4,k=>bead(139+21*k-40*cap(b-k),b>k+.5?blue:gray))+txt(z,231,['百','十','个'][i]+'位',23)
        })+rect(43,74,415,15,ink,3)+txt(526,43,'上珠',23,red)+txt(526,75,'记 5',23,red)+txt(526,137,'下珠',23,blue)+txt(526,169,'记 1',23,blue)+txt(526,226,'靠梁算',22)
      }
      const aim=want-4,shown=t=>t?4+t:0
      const insight='只有靠近横梁的珠子才计数。上珠一颗记 5，下珠一颗记 1，还要看所在的数位。'
      return {q:'用算盘拨出 '+n+'，黄色是'+place+'位。这一档的一颗上珠表示多少？',a:5*value,insight,
        test:['下珠离开横梁，还算进去吗？','不算','算'],
        steps:[['先定个位','最右边定作个位，左一档是十位，再左一档是百位。'],['上珠记 5','把上珠往下拨到梁边。记的是这一档的五个单位。'],['5＋'+(want-5)+'＝'+want,'再把 '+(want-5)+' 颗下珠靠梁。'],['5×'+value+'＝'+(5*value),'只问那颗上珠。在'+place+'位，一颗上珠表示 '+(5*value)+'。']],
        draw:t=>draw(t<=1?t:1+(want-5)*cap(t-1))+fade(t-2,circle(x,62,38,'none',red,4)),
        lab:lab('拨算盘','先点黄色档的上珠，再点下面的珠子，每点一次加一颗下珠。拨到 '+want+'。',5,aim,
          v=>draw(v),v=>v?'这一档记 '+shown(v):'先拨一颗上珠',
          v=>v===aim?insight:v>aim?'下珠太多，往回退。':v?'想一想，还差几颗下珠？':'上珠要往下靠梁。',
          {begin:o=>Math.abs(o.x-x)<62&&o.y<226,tap:o=>o.y<82?1:o.v0?Math.min(5,o.v0+1):0,
            move:o=>o.v0?cap(o.v0+(o.y0-o.y)/27,5):cap((o.y-o.y0)/36),replay:[...tap(x,25),...tap(x,156,want-5)]})}
    })
  lesson(2,'read4',N,'万以内的零怎样读写','读数 写数 数位顺序表 占位 中间零 末尾零',
    [[3060,'三千零六十','三千六十','三千零六十零'],[5004,'五千零四','五千零零四','五千四'],[7200,'七千二百','七千二百零','七千零二十'],[4096,'四千零九十六','四千九十六','四千九百六十']],(practice,n,a,b,c)=>{
      const s=String(n),zs=[0,1,2,3].filter(i=>s[i]==='0'),last=s.search(/0+$/),z=zs.length
      const draw=v=>top('空着的档也有自己的位置')+rep(4,i=>{
        const x=99+i*134,t=s[i]==='0'?cap(v-zs.indexOf(i)):1
        return rect(x-59,48,118,154,s[i]==='0'?peach:ice)+txt(x,76,'千百十个'[i]+'位',23)+
          rect(x-41,105,82,78,white,10,s[i]==='0'?red:gray)+fade(t,txt(x,147-12*(1-t),s[i],38,s[i]==='0'?red:blue))
      })+bottom(round(v)===z?(last<0?'中间的零连着只读一次':last===zs[0]?'末尾的零只写不读':'中间的零要读，末尾的零不读'):'从左往右，先补空档')
      const insight='写数时哪一位空着就写 0 占位。读数时中间连续几个 0 只读一次，末尾的 0 不读。'
      return {q:n+' 应该怎么读？',a,choices:n===5004?[a,c,b]:n===7200?[c,b,a]:[b,a,c],insight,test:['个位空着，需要写 0 吗？','需要','不用'],
        steps:[['先找数位','从最高位读到个位，没摆珠子的数位留着。'],['空档补 0','中间和末尾的空格都必须补齐，才不会错位。'],[a,insight]],
        draw:t=>draw(z*cap(t))+fade(t-1,line(47,194,553,194,green,4)),
        lab:lab('填一填','按从左到右的顺序，点红框补上 0，再读一遍。',z,z,draw,
          v=>v===z?'四位都写好了':'还缺 '+(z-v)+' 位',v=>v===z?insight:'看红框上方，这里是什么数位？',
          {begin:o=>o.y>86&&o.y<202,tap:o=>Math.abs(o.x-99-zs[o.v0]*134)<64?o.v0+1:o.v0,move:o=>o.v0,
            replay:zs.map(i=>({tap:[99+134*i,143]}))})}
    })
  lesson(2,'near',N,'用接近的整百整千数说个大概','近似数 准确数 估数 数线 最接近',
    [[782,100],[3105,1000],[6890,1000],[933,100]],(practice,n,d)=>{
      const left=Math.floor(n/d)*d,right=left+d,part=(n-left)/d,ans=part>.5?right:left,aim=ans===right?10:0,x=83+434*part
      const draw=v=>top('红线标出准确数，比较两段的长度')+line(83,137,517,137,gray,4)+
        line(83,137,x,137,blue,7)+line(x,137,517,137,green,7)+
        rep(11,i=>line(83+43.4*i,124,83+43.4*i,148,ink,2))+line(x,79,x,151,red,4)+txt(x,62,n,26,red)+
        txt(83,178,left,27,blue)+txt(517,178,right,27,green)+handle(83+43.4*v,112)+bottom('每小格表示 '+d/10)
      const insight='近似数用于说个大概。两个整'+(d===100?'百':'千')+'数中，哪端离准确数更近，就取哪端。'
      return {q:'图书馆有 '+n+' 本书，最接近哪个整'+(d===100?'百':'千')+'数？',a:ans,unit:'本',insight,
        test:['近似数描述什么？','大约有多少','一定正好有多少'],steps:[['找相邻整'+(d===100?'百':'千')+'数','先找到 '+left+' 和 '+right+'。'],[n+'−'+left+'＝'+(n-left),'向左到 '+left+' 相差 '+(n-left)+'。'],[right+'−'+n+'＝'+(right-n),'往右相差 '+(right-n)+'。两段中较短的一段通往更接近的数。'],[n+' ≈ '+ans,insight]],
        draw:t=>draw(t<=1?5-5*t:t<=2?10*(t-1):mix(10,aim,t-2)),
        lab:lab('比远近','点离红线更近的端点，或把黄扣拖过去。',10,aim,draw,
          v=>v===aim?'选对了端点':'比较左右两段',v=>v===aim?insight:'看红线到哪一端的格数少。',{...rail(83,434,10),init:5,replay:tap(aim?517:83,138)})}
    })
  lesson(2,'whole',N,'整百、整千数加减','口算 同一计数单位 整百整千 满十 退位',
    [[8,6,100],[15,-8,100],[4,3,1000],[9,-6,1000]],(practice,a,b,d)=>{
      const q=a*d+(b<0?'−':'＋')+Math.abs(b)*d,n=a+b,max=Math.abs(b),unit=d===100?'百':'千'
      const draw=v=>top('每块表示一'+unit+'，每排放十块')+
        rep(20,i=>{
          const x=42+i%10*52,y=63+Math.floor(i/10)*60,on=cap(a+(b>0?v:-v)-i)
          return rect(x,y,46,52,ice,6)+fade(on,rect(x,y+10*(1-on),46,52,i>=a?green:blue,6)+
            rep(4,j=>line(x+9+j*9,y+10,x+9+j*9,y+42,white,2)))+
            (b<0&&i<a?fade(1-on,line(x+6,y+45,x+40,y+7,red,4)):'')
        })+bottom((b<0?'去掉 ':'添上 ')+round(v)+' 个'+unit)
      const insight='先看每块代表什么。把同样的计数单位合起来或拿走一部分，最后把单位带回得数。'
      return {q:q+' 等于多少？',a:n*d,insight,test:['这一幅图的一块表示多少？',String(d),'1'],
        steps:[[q,'先用 '+a+' 块表示 '+a*d+'。'],[a+(b<0?'−':'＋')+max+'＝'+n,(b<0?'拿走':'再放')+max+' 个'+unit+'，数一数还亮着几块。'],[q+'＝'+n*d,n+' 个'+unit+'就是 '+n*d+'。']],
        draw:t=>draw(max*cap(t))+fade(t-1,rect(36,56,530,64,'none',9,green,3)),
        lab:lab('移一移','点方格，每次'+(b<0?'划去':'添上')+'一块。一共要'+(b<0?'划去':'添上')+max+' 块。',max,max,draw,v=>v===max?'按块数一数':'已操作 '+v+' 块',
          v=>v===max?insight:'每动一块，数量就变化 '+d+'。',{begin:o=>o.y>46&&o.y<195,tap:o=>Math.min(max,o.v0+1),move:o=>o.v0+(o.x-o.x0)/52,replay:tap(64,90,max)})}
    })
  lesson(2,'budget',R,'不用算准，判断钱够不够','估算 估大 估小 人民币 购物 整百 和的范围',
    [[238,327,500],[319,246,700],[164,275,300],[419,169,700]],(practice,a,b,c)=>{
      const ok=a+b<c,d=ok?Math.ceil:Math.floor,z=d(a/100)*100,w=d(b/100)*100,dir=ok?'大':'小',a1=ok?'够':'不够',ratio=490/Math.max(c,z+w,a+b)
      const draw=v=>{
        const A=mix(a,z,cap(v)),B=mix(b,w,cap(v-1))
        return top('两件商品一共能用 '+c+' 元')+
          rect(46,62,c*ratio,43,mint,6,green)+txt(46+c*ratio/2,83,'预算 '+c+' 元',24)+
          rect(46,139,A*ratio,54,ice,5,blue)+rect(46+A*ratio,139,B*ratio,54,peach,5,red)+
          txt(46+A*ratio/2,166,round(A),24,blue)+txt(46+(A+B/2)*ratio,166,round(B),24,red)+
          line(46+c*ratio,52,46+c*ratio,202,ink,3)+bottom('试着把两个价格都估'+dir+'到整百元')
      }
      const insight=ok?'两个价格都往大估，合起来仍不超过预算，实际一定够。':'两个价格都往小估，合起来已经用完预算，实际一定不够。'
      return {q:'两件商品分别要 '+a+' 元和 '+b+' 元。带 '+c+' 元够吗？先估一估。',a:a1,choices:['够','不够'],insight,
        test:['想证实钱一定'+a1+'，可以把价格都怎样估？','估'+dir,ok?'估小':'估大'],steps:[
          ['对齐左端','绿色是能花的钱。下面的两段是实际价格。'],[a+(ok?'＜':'＞')+z,'把第一件的价格往'+dir+'估到 '+z+' 元。'],[z+'＋'+w+'＝'+(z+w),insight]],
        draw:t=>draw(t),lab:lab('估一估','先点左边蓝色价格条，再点右边橙色价格条，看看估完后到哪里。',2,2,draw,
          v=>v===2?'对比预算线':'已估 '+v+' 件',v=>v===2?'想想实际总价比估出的数大还是小。':'两次都要往同一方向估。',
          {begin:o=>o.y>=114&&o.y<214,tap:o=>o.x<=46+mix(a,z,o.v0)*ratio?1:o.v0?2:0,move:o=>o.v0+cap((o.x-o.x0)/80),
            replay:[...tap(46+a*ratio/2,165),...tap(46+(z+b/2)*ratio,165)]})}
    })

  lesson(2,'mass',L,'看清秤上的一小格','质量 克 千克 g kg 量程 指针秤 读数',
    [[100,'克',7],[1,'千克',3],[50,'克',8],[2,'千克',4]],(practice,d,u,k)=>{
      const point=(v,r)=>[300-r*Math.cos(Math.PI*v/10),194-r*Math.sin(Math.PI*v/10)]
      const draw=v=>{
        const [x,y]=point(v,118)
        return txt(472,24,'单位 '+u+'（'+(u==='克'?'g':'kg')+'）',23)+
          '<path d="M156 194 A144 144 0 0 1 444 194" fill="'+ice+'" stroke="'+ink+'" stroke-width="4"/>'+
          rep(11,i=>{
            const [x,y]=point(i,142),[a,b]=point(i,i%5?126:116),[tx,ty]=point(i,177)
            return line(x,y,a,b,ink,3)+(i%5?'':txt(tx,ty,d*i,24))
          })+line(...point(k,140),...point(k,158),green,9)+
          line(300,194,x,y,red,6)+circle(300,194,11,ink)+handle(x,y)+bottom('从 0 到 '+d*5+' 有 5 小格')
      }
      const pick=o=>Math.atan2(Math.max(0,194-o.y),300-o.x)*10/Math.PI
      const insight='先看单位和相邻两个有数字的刻度。用它们的差除以中间的格数，才知道每小格代表多少。'
      return {q:'把指针拨到绿色短线。按这台秤的刻度，物品有多重？',a:k*d,unit:u,insight,
        test:['两条相邻刻度线之间算几格？','一格','两格'],
        steps:[['从 0 开始','这台秤的单位是'+u+'。先找到 0。'],[d*5+'÷5＝'+d,'数两个刻度之间的格子，每格是 '+d+' '+u+'。'],[d+'×'+k+'＝'+k*d,'指针从 0 走了 '+k+' 格，看单位后再写读数。']],
        draw:t=>draw(t<=1?t*5:mix(5,k,t-1)),lab:lab('读秤','把黄扣沿弧线拖到绿刻度，或直接点绿色短线，再读数。',10,k,draw,
          v=>v===k?(practice?'指针对齐了':d*k+' '+u):'从零走了 '+v+' 格',
          v=>v===k?insight:'起点是零，不算第一格。',{begin:o=>o.y>=38&&o.y<221,tap:pick,move:pick,replay:tap(...point(k,145))})}
    })
  lesson(2,'latin',L,'横着看一行，竖着看一列','数学广角 方格推理 排除法 不重复 四宫格 行列',
    [[0],[1],[3],[2]],(practice,shift)=>{
      const d=(x,y)=>(x+y+shift)%4+1,a=d(1,1)
      const draw=v=>rep(16,i=>{
        const j=i%4,k=Math.floor(i/4),x=130+58*j,y=44+57*k
        const target=i===5,visible=[0,2,4,7,8,9,11,14,15].includes(i),n=round(v)
        return rect(x-28,y-27,55,54,target?yellow:j===1?mint:k===1?ice:white,7,gray)+
          txt(x,y,target?n||'？':visible?d(j,k):'',29,!target&&visible&&(j===1||k===1)&&d(j,k)===n?red:ink)
      })+txt(458,37,'试填黄格',25)+rep(4,i=>pill(407+i%2*100,103+84*Math.floor(i/2),i+1,83,round(v)===i+1?yellow:ice))
      const insight='同一行和同一列都不能重复。先排掉横行里出现的两个数，再从竖列中排掉一个数。'
      const pick=o=>1+Number(o.x>457)+2*Number(o.y>144)
      return {q:'每行每列都要有 1 到 4，各用一次。黄格只能填几？',a,insight,
        test:['行里没出现，列里已经出现的数能填吗？','不能','能'],
        steps:[['先横看','蓝色这一行已有 '+d(0,1)+' 和 '+d(3,1)+'，先排除这两个数。'],['再竖看','绿色这一列已有 '+d(1,2)+'，也不能再用。'],['只剩 '+a,'把它填回去，与行、列中已有的数逐个比较。']],
        draw:t=>draw(t<1?d(0,1):t<2?d(1,2):a)+fade(1-cap(t),rect(100,71,233,59,'none',7,blue,4))+fade(cap(t)*cap(2-t),rect(157,14,60,231,'none',7,green,4)),
        lab:lab('试填','点右边的候选数放进黄格。若同行或同列重复，原来的数会变红。',4,a,draw,
          v=>v===a?'行列都合适':v?'再看红色数字':'先排除横行',
          v=>v===a?insight:'蓝底看一行，绿底看一列。两个条件都要满足。',{hideRange:true,begin:o=>o.x>352&&o.y>62,tap:pick,move:pick,end:pick,
            buttons:[[1,1],[2,2],[3,3],[4,4]].map(([a,b])=>[String(a),b]),replay:tap(407+(a-1)%2*100,103+84*Math.floor((a-1)/2))})}
    })

  // 记下每一张已选卡片。轻点能单独撤销，滑过空白不改变选择。
  const tally=m=>m?1+tally(m&(m-1)):0
  const mark=(o,i)=>i<0?o.v0:round(o.v0)^(1<<i)
  const tile=(x,y,square,c,r=18)=>square?rect(x-r,y-r,r*2,r*2,c,4,ink):circle(x,y,r,c,ink)
  lesson(1,'find',N,'散着的图形怎样数清','准备课 数数 圈一圈 点数 一一对应 5以内',
    [[[0,3,5,7],1],[[1,4,6],0],[[0,2,3,5,6],0],[[1,7],1],[[4],0]],(practice,indices,square)=>{
      const k=indices.length,all=2**k-1,name=square?'正方形':'圆',pts=[[67,78],[202,94],[336,74],[492,88],[102,177],[269,166],[395,168],[538,165]]
      const where=o=>indices.findIndex(i=>Math.hypot(pts[i][0]-o.x,pts[i][1]-o.y)<50)
      const scene=(mask,t)=>top('只找'+name+'，颜色可以不同')+rep(8,i=>{
        const j=indices.indexOf(i),[x,y]=pts[i],done=t==null?(round(mask)>>j)&1:cap(t-j)
        return hit('card'+i,fade(j<0?0:done,circle(x,y,33,mint,green,3))+tile(x,y,j<0?!square:square,i%3===0?red:i%3===1?yellow:blue,20)+
          (t!=null&&j>=0?fade(done,txt(x+40,y-20,j+1,25,green)):'')+rect(x-40,y-38,80,76,'transparent'))
      })
      const insight='每点一个就给它画个圈。检查还有没有漏圈的，最后报的那个数就是一共的个数。'
      return {kind:'numbers',q:'图里一共有几个'+name+'？',a:k,unit:'个',insight,test:['同样形状但颜色不同，要数吗？','要数','不用数'],
        steps:[['先找'+name,'排除另一种形状，颜色不用管。'],['一个圈配一个数','先看上面一排，再看下面一排。'],['一共有 '+k+' 个','回头看看，每个'+name+'都只圈了一次。']],
        draw:t=>scene(0,t*k/2)+bottom(t<1.9?'照着顺序数，不跳格':'一共 '+k+' 个'),
        lab:lab('圈一圈','点每一个'+name+'画上绿圈，再点一次能取消。',all,all,
          v=>scene(v)+bottom(round(v)===all?'圈齐了，数一数绿圈':'上排找完，再看下排'),
          v=>practice?(v===all?'全找到了':'只看形状'):'已圈 '+tally(v)+' 个',v=>v===all?insight:'只点'+name+'，看一看两排是否都找全了。',
          {begin:o=>where(o)>=0,tap:o=>mark(o,where(o)),move:o=>o.v0,replay:indices.flatMap(i=>tap(...pts[i]))})}
    })
  lesson(1,'facts',N,'同一张图写四道算式','一图四式 加数 和 被减数 减数 差 想加算减 5以内 退位减法',
    [[3,2],[4,3],[6,4],[7,6],[8,3],[9,5],[7,1],[2,1],[9,2],[8,4]],(practice,a,b)=>{
      const n=a+b,dx=Math.min(59,490/(n-1)),cx=i=>300+(i-(n-1)/2)*dx
      const eq=[a+' ＋ '+b+' ＝ '+n,b+' ＋ '+a+' ＝ '+n,n+' − '+a+' ＝ '+b,n+' − '+b+' ＝ '+a]
      const draw=(s,show)=>{
        const swap=cap(s),u=cap(s-1)-cap(s-2),w=cap(s-2),k=round(s),rest=k===2?b:a
        return top(k===0?'两组放一起':k===1?'左右交换，珠子不变':k===2?'盖住蓝珠':'改盖红珠')+
          rep(n,i=>bead(cx(i+(i<a?b:-a)*swap),116+(i<a?-34:34)*Math.sin(swap*Math.PI),i<a?blue:red,Math.min(19,dx*.42)))+
          fade(1-2.1*Math.sin(swap*Math.PI),txt(cx((a-1)/2+b*swap),67,a+' 颗',24,blue)+txt(cx(a+(b-1)/2-a*swap),67,b+' 颗',24,red))+
          fade(u,rect(cx(b)-dx*.5,90,a*dx,52,yellow,12,ink))+fade(w,rect(cx(0)-dx*.5,90,b*dx,52,yellow,12,ink))+
          rep(4,i=>hit('fact'+i,pill(114+124*i,182,['合并','交换','盖蓝','盖红'][i],114,k===i?yellow:ice)))+
          bottom(show?eq[k]:k<2?'两组一共有几颗？':'还看得见几颗？')
      }
      const insight='两个加数换个位置，和不变。从和里减去任意一个加数，就剩下另一个。'
      return {q:'图中有 '+a+' 颗蓝珠和 '+b+' 颗红珠。要算 '+n+'−'+b+'，会剩几颗？',a,unit:'颗',insight,
        test:['算减法时，被减数是哪一个？','总数','红珠数'],
        steps:[[eq[0],'蓝珠数和红珠数是两个加数，一共有 '+n+' 颗。'],[eq[1],'交换左右两组，和还是 '+n+'。'],[eq[2],'从总数减去蓝珠的颗数，只剩红珠。'],[eq[3],'改成减去红珠。差就是蓝珠的颗数。']],
        draw:t=>draw(t,true),lab:lab('盖一盖','试一下交换两组，再点「盖蓝」「盖红」。最后盖住要减的 '+b+' 颗。',3,3,
          v=>draw(v,false),v=>['先合并','交换左右','减去蓝珠','减去红珠'][v],v=>v===3?insight:v===2?'这次减去的是 '+a+'。换一组试试。':'两组换个位置，总数会变吗？',
          {...rail(114,372,3),begin:o=>o.y>139,replay:[1,2,3].flatMap(i=>tap(114+124*i,182))})}
    })
  lesson(1,'between',R,'两头要不要算进去','中间有几个 排队 第几 从第几页读到第几页 间隔',
    [[4,10,0],[6,11,1],[8,12,0],[11,17,1]],(practice,a,b,inc)=>{
      const n=b-a+1,count=n-2+2*inc,cx=i=>300+(i-(n-1)/2)*74
      const scene=v=>top(inc?'两端的页都要读':'只点两人中间的位置')+rep(n,i=>{
        const edge=i===0||i===n-1,h=!inc&&edge?0:cap(v-i+1-inc)
        return at(cx(i),129-10*h,(inc?rect(-32,-46,64,92,edge?peach:ice,6,edge?red:blue)+line(-19,24,19,24,gray):circle(0,-24,16,edge?red:blue)+rect(-30,-6,60,47,edge?peach:ice,14,edge?red:blue))+
          txt(0,inc?-7:16,a+i,27)+fade(h,circle(0,65,10,green)))
      })
      const insight=inc?'从起始页翻到末页，翻的次数少算了起始页，所以页数还要加一。':'两个序号相减已经不含前面的人，却还包含后面的人。只算中间就再减一。'
      return {q:inc?'从第 '+a+' 页读到第 '+b+' 页，首尾两页都读了，共读几页？':'同一排里，小树排第 '+a+'，云云排第 '+b+'。两人中间有几人？',a:count,unit:inc?'页':'人',insight,
        test:['两端算进答案吗？',inc?'两端都算':'都不算',inc?'都不算':'两端都算'],
        steps:[['先看两头',inc?'第 '+a+' 页和第 '+b+' 页都要读。':'先排除两端的红色小人。'],[b+' − '+a+' ＝ '+(b-a),inc?'每翻一页就走一个间隔。':'相减算到了最后一个人，多算了他。'],[(b-a)+(inc?' ＋ 1':' − 1')+' ＝ '+count,insight]],
        draw:t=>scene(count*t/2)+bottom(t<1.8?'绿色圆点标出要算的':'一共 '+count+(inc?' 页':' 人')),
        lab:lab('逐个点',inc?'从起始页起，向右拖到末页，点亮读过的每一页。':'从第一个蓝衣人向右拖，停在最后一个蓝衣人。',count,count,
          v=>scene(v)+bottom(inc?'红边的页也读了':'别把两位红衣人算进去'),v=>v===count?'已标全':'从左向右看',v=>v===count?insight:'手指落到哪儿，绿点就记到哪儿。',
          {...rail(cx(-inc),74*count,count),replay:drag(cx(1-inc),130,cx(n-2+inc),130)})}
    })
  lesson(1,'original',R,'送出去的放回去','原来有多少 逆向思考 拿走与剩下 加法解决问题',
    [[6,7],[8,4],[5,9],[7,8]],(practice,a,b)=>{
      const pos=i=>[92+48*(i%5),101+49*Math.floor(i/5)]
      const scene=v=>txt(187,26,'还剩 '+a+' 颗',25,blue)+txt(455,26,'刚送出 '+b+' 颗',25,red)+rect(37,52,302,169,ice,22,blue)+rect(364,52,206,169,peach,22,red)+
        rep(a,i=>bead(...pos(i),blue,18))+rep(b,i=>{const p=cap(v-i),[x,y]=pos(a+i);return bead(mix(404+59*(i%3),x,p),mix(85+51*Math.floor(i/3),y,p)-40*Math.sin(p*Math.PI),red,18)})
      const insight='“送出”说的是刚才发生的事。求原来的数量，要把送出的放回去，加上现在剩的。'
      return {q:'送出 '+b+' 颗糖后还剩 '+a+' 颗。原来有几颗？',a:a+b,unit:'颗',insight,
        test:['求原来要怎样做？','把送出的放回去','再送出一次'],
        steps:[['剩下 '+a+' 颗','蓝糖还在盒里，红糖已经送给别人了。'],[a+' ＋ '+b+' ＝ '+(a+b),insight],[(a+b)+' − '+b+' ＝ '+a,'再模拟送一次，剩下的数量正好和题目一样。']],
        draw:t=>scene(b*(1-Math.abs(t-1)))+txt(300,240,t<.5?'回到送糖之前':t<1.5?'原来有 '+(a+b)+' 颗':'再送一次检查',24,green),
        lab:lab('放回去','从右边的红糖向左拖，把送出去的糖都还原到蓝盒里。',b,b,
          v=>scene(v)+txt(300,240,'还原到送糖前',24,green),v=>v===b?'全部放回':'已放回 '+v+' 颗',v=>v===b?insight:'蓝糖还在，不动它，只把红糖往回移。',
          {move:o=>cap(o.v0+(o.x0-o.x)*b/245,b),tap:o=>o.x>347?Math.min(b,o.v0+1):Math.max(0,o.v0-1),replay:drag(469,108,188,108)})}
    })

  lesson(1,'split',N,'把四五颗珠分到两盘','5以内 组成 分与合 有序 不重复',
    [[4,1],[5,2],[5,3],[4,2]],(practice,n,k)=>{
      const draw=v=>top('两盘都要有珠子')+rect(28,58,248,145,ice,38,blue)+rect(324,58,248,145,peach,38,red)+
        rep(n,i=>{const t=cap(v+1-i);return bead(mix(350+61*(i-1),62+59*i,t),132-49*Math.sin(Math.PI*t),t>.5?blue:red,21)})+
        bottom('左盘 '+(round(v)+1)+' 颗，合起来还是 '+n+' 颗')
      const insight='左盘每多一颗，右盘就少一颗。两盘都要有，所以从左边一颗开始，到右边只剩一颗为止。'
      // 初态在另一端，保留两边均非空的所有合法分法。
      return {kind:'numbers',q:n+' 颗珠子分给两盘。左盘摆 '+k+' 颗，右盘有几颗？',a:n-k,unit:'颗',insight,
        test:['左盘再多一颗，右盘会怎样？','少一颗','也多一颗'],
        steps:[['一共 '+n+' 颗','先让右边只有一颗。'],['左盘 '+k+' 颗','从左边每次移动一颗到右边。'],[k+' ＋ '+(n-k)+' ＝ '+n,'一边一边数，再合起来看是不是原来的数量。']],
        draw:t=>draw(mix(n-2,k-1,t)),
        lab:lab('分一分','点左盘，把一颗移到右边。点右盘可以移回。让左盘有 '+k+' 颗。',n-2,k-1,draw,
          v=>'左盘 '+(v+1)+' 颗',v=>v===k-1?insight:v>k-1?'左盘还有多的，点左盘。':'点右盘，还一颗给左盘。',
          {init:n-2,tap:o=>cap(o.v0+(o.x<300?-1:1),n-2),move:o=>cap(o.v0+(o.x0-o.x)/145,n-2),replay:tap(145,130,n-1-k)})}
    })
  lesson(1,'easyten',N,'给后面的大数凑十','20以内 进位加法 凑十 小数加大数 交换加数 5加几',
    [[4,9],[3,8],[5,7],[5,8]],(practice,a,b)=>{
      const k=10-b,x=i=>271+i%5*61,y=i=>94+Math.floor(i/5)*66
      const draw=v=>top(a+' ＋ '+b+'　把蓝框补成十')+rep(10,i=>rect(x(i)-28,y(i)-28,56,56,ice,10,blue)+
        (i<b?bead(x(i),y(i),blue,19):''))+rep(a,i=>{
        const t=cap(v-i)
        return bead(mix(154-61*(i%2),x(b+i),t),mix(75+54*Math.floor(i/2),y(b+i),t)-18*Math.sin(t*Math.PI),red,19)
      })+bottom('只移动补满十格需要的红珠')
      const insight='十格框还空几格，就从前面的数拆出几。满框当成十，剩下的红珠别漏掉。'
      return {q:a+' ＋ '+b+'，先给 '+b+' 凑十，和是多少？',a:a+b,insight,
        test:['框满后还要加哪部分？','框外剩的红珠','全部红珠'],steps:[[b+' ＋ '+k+' ＝ 10','右边有 '+b+' 个蓝珠，还差 '+k+' 颗。'],[a+' ＝ '+k+' ＋ '+(a-k),'把左边红珠拆成两份，先移进 '+k+' 颗。'],['10 ＋ '+(a-k)+' ＝ '+(a+b),insight]],
        draw:t=>draw(k*cap(t)),lab:lab('凑成十','把红珠向右拖进蓝框，或点红珠，一次送进一颗。',k,k,draw,
          v=>v===k?'正好一框':v>k?'送多了':'还空 '+(k-v)+' 格',v=>v===k?insight:v>k?'十格已经满了，把多送的退回来。':'数数空格，先想需要几颗。',
          {move:o=>cap(o.v0+(o.x-o.x0)/105,k),tap:o=>cap(o.v0+(o.x<214?1:-1),k),replay:tap(152,78,k)})}
    })
  lesson(1,'cube',G,'拆开两层找缺块','立体图形 小正方体 拼搭 积木 遮挡 大正方体',
    [[1],[2],[3]],(practice,k)=>{
      const box=(x,y,c)=>at(x,y,poly('0,-26 45,-4 0,18 -45,-4',white)+poly('-45,-4 0,18 0,63 -45,41',c)+poly('0,18 45,-4 45,41 0,63',c===blue?ice:mint))
      const draw=v=>{
        const open=cap(v),fill=cap(v-1,4-k)
        return top(open<.45?'要搭成每边两块的正方体':'下层已满，看看上层空哪儿')+
          rep(2,j=>{const x=300+(j?140:-140)*open,y=111-45*j+(j?40:-5)*open
            return rep(4,i=>at(x+([0,-45,45,0][i]),y+[0,22,22,44][i],
              j&&i>=k?poly('0,19 45,41 0,63 -45,41',yellow,red)+fade(fill-i+k,box(0,-27*(1-cap(fill-i+k)),green)):box(0,0,blue)))})+
          (open>.5?txt(160,236,'下层',25,blue)+txt(440,236,'上层',25,green):bottom('从前面看，后排可能被挡住'))
      }
      const insight='每层前排两块、后排两块。底层即使被挡住也要算。找缺块时，只补上层的空位。'
      return {q:'把图里的积木补成每条棱摆两块的大正方体，还缺几块？',a:4-k,unit:'块',insight,
        test:['后排被挡住的积木算吗？','要算','不算'],
        steps:[['先拆层','上层挪到右边，别漏掉底层被挡住的方块。'],['每层 2 ＋ 2 ＝ 4','黄色是空位。上层已有 '+k+' 块。'],['4 − '+k+' ＝ '+(4-k),'只在空位补绿块，补好两层块数一样多。']],
        draw:t=>draw(t<1?t:1+(t-1)*(4-k)),lab:lab('拆一拆','点积木把两层分开，再点右边黄色空位，每点一下补一块。',5-k,5-k,draw,
          v=>v===0?'还没拆开':v===5-k?'两层都满了':'黄色是空位',v=>v===5-k?insight:v?'上层的前后两排都要摆满。':'把上层移开，就能看见下层的后排。',
          {begin:o=>o.y>38&&o.y<222&&(o.v0?o.x>325:Math.abs(o.x-300)<134),tap:o=>Math.min(o.v0+1,5-k),move:o=>cap(o.v0+(o.x-o.x0)/110,5-k),
            replay:[...tap(300,120),...Array.from({length:4-k},(_,j)=>({tap:[440+[0,-45,45,0][k+j],147+[0,22,22,44][k+j]]}))]})}
    })
  lesson(1,'resort',S,'换一种方法分，合起来呢','分类 整理 颜色 形状 统计 同一组 不同标准 总量不变',
    [[8,3,5],[9,5,4],[10,6,3],[7,4,5]],(practice,n,b,s)=>{
      const items=Array.from({length:n},(_,i)=>[(i+2)%n<b,(i+n-2)%n<s])
      const point=(i,d)=>[210+60*items.slice(0,i).filter(u=>u[d]===items[i][d]).length,86+(items[i][d]?0:87)]
      const draw=v=>{
        const d=round(v)===2?1:0
        return top(v<.5?'看同一批卡片':d?'只按形状分':'只按颜色分')+
          fade(v,rep(2,i=>rect(22,52+i*87,552,67,i?peach:ice,18)+txt(94,85+i*87,(d?['正方形','圆']:['蓝色','红色'])[i])))+
          rep(n,i=>{
            const [x,y]=point(i,0),[xx,yy]=point(i,1)
            return tile(mix(mix(131+i%5*85,x,v),xx,v-1),mix(mix(94+Math.floor(i/5)*86,y,v),yy,v-1),items[i][1],items[i][0]?blue:red)
          })+rep(2,i=>pill(189+i*222,233,['按颜色','按形状'][i],190,round(v)===i+1?yellow:white))
      }
      const insight='分类标准变了，每类的数量可能变。只要每张卡都分到一处，合起来的总数就一样。'
      return {q:'先按颜色再按形状分。按形状分好后，两组卡片合起来有几张？',a:n,unit:'张',insight,
        test:['换标准后，哪一个不变？','卡片总数','每组张数'],
        steps:[['每张只放一次','每张卡既有颜色，也有形状。一次只看一种特点。'],[b+' ＋ '+(n-b)+' ＝ '+n,'上面是蓝卡，下面是红卡。'],[s+' ＋ '+(n-s)+' ＝ '+n,insight]],
        draw,lab:lab('分一分','先点「按颜色」，再点「按形状」，看看哪些卡片换了组。',2,2,draw,
          v=>['先找颜色','再找形状','现在按形状分'][v],v=>v===2?insight:v?'同色的图形一定相同吗？':'找一找，蓝卡里有圆吗？',
          {begin:o=>o.y>194,tap:o=>o.x<300?1:o.v0?2:0,move:o=>o.v0,replay:[...tap(189,232),...tap(411,232)]})}
    })
  lesson(1,'triangle',G,'两块三角形能拼成什么','平面图形 拼图 三角形 七巧板 正方形 对角线',
    [[0,57],[90,58],[180,59],[270,56]],(practice,angle,h)=>{
      const draw=v=>top('两块三角形一样大')+at(195+105*cap(v-1),128,poly('-'+h+',-'+h+' '+h+',-'+h+' -'+h+','+h,ice,blue),angle)+
        at(405-105*cap(v-1),128,poly('-'+h+',-'+h+' '+h+',-'+h+' -'+h+','+h,yellow),angle+180*cap(v))+
        bottom(v<.5?'两条长边在哪儿？':v<1.6?'转半圈，长边相对':'检查外圈有几条一样长的边')
      const insight='两块沿最长的边拼合，共用的斜边藏在里面。外圈四条边一样长，四角都方方正正。'
      return {q:'把这两块三角形的最长边贴在一起，拼成什么图形？',a:'正方形',choices:angle%180?['正方形','圆','三角形']:['圆','三角形','正方形'],insight,
        test:['拼好后，中间的斜线是外面的边吗？','不是','是'],
        steps:[['找长边','蓝块不动，找到两块各自最长的边。'],['黄块转半圈','把两条长边转到能够贴合的方向。'],['正方形',insight]],
        draw,lab:lab('拼一拼','点黄块转半圈，再把它向左拖到蓝块旁。也可以再点一次。',2,2,draw,
          v=>['先转半圈','沿长边拼合','已经合上'][v],v=>v===2?insight:v?'把黄块往左移，贴住蓝块。':'注意两块现在朝向同一边。',
          {begin:o=>o.x>250&&o.y>36&&o.y<213,tap:o=>Math.min(o.v0+1,2),move:o=>cap(o.v0+(o.x0-o.x)/107,2),replay:[...tap(405,128),...drag(405,128,298,128)]})}
    })

  lesson(1,'packs',R,'够一袋再装走','100以内 连减 相同的数 减几次 装满几个 剩下',
    [[24,10],[17,5],[29,8],[18,6]],(practice,n,d)=>{
      const k=Math.floor(n/d),r=n%d,step=510/n
      const draw=v=>top(n+' 颗，每袋装满 '+d+' 颗')+
        rep(4,i=>rect(20+142*i,109,134,94,v>i?mint:ice,21,v>i?green:gray))+
        rep(n,i=>{
          const j=Math.floor(i/d),p=cap(v-j),q=i%d,w=d>5?5:d
          return bead(mix(45+(i+.5)*step,87+142*j+(q%w-(w-1)/2)*25,p),mix(72,(d>5?134:157)+41*Math.floor(q/w),p),p>.5?green:blue,mix(step*.42,11,p))
        })+bottom('桌上还剩 '+(n-d*round(v))+' 颗')
      const insight='把同样多的珠子反复拿走，拿够一袋才算一次。剩下的比一袋少就要停。'
      return {q:n+' 颗珠子，每袋要装 '+d+' 颗，最多能装满几袋？',a:k,unit:'袋',insight,
        test:['还不够装满一袋时，还能再算一整袋吗？','不能','能'],
        steps:[['每袋 '+d+' 颗','先从桌上取出一袋需要的颗数。'],[n+' − '+d+' ＝ '+(n-d),'第一袋装好了，接着从剩下的珠子里取。'],[n+(' − '+d).repeat(k)+' ＝ '+r,'一共减了 '+k+' 次，'+(r?'还剩 '+r+' 颗，不够再装满。':'正好装完。')]],
        draw:t=>draw(t<1?t:mix(1,k,t-1)),lab:lab('装一装','从左到右点空袋。每装满一袋，看桌上还够不够下一袋。',k,k,draw,
          v=>v===k?'不能再装满一袋了':'下一袋需要 '+d+' 颗',v=>v===k?insight:'每装满一袋，桌上就少 '+d+' 颗。',
          {begin:o=>o.y>87&&o.y<219,tap:o=>Math.abs(o.x-87-142*o.v0)<71?Math.min(k,o.v0+1):o.v0,move:o=>o.v0,replay:Array.from({length:k},(_,i)=>({tap:[87+142*i,153]}))})}
    })
  lesson(1,'discs',N,'圆片搬家，能摆出几个数','摆一摆 想一想 数位 和不变 十位 个位 有序枚举',
    [[3],[4],[2],[5]],(practice,n)=>{
      const num=i=>i*10+n-i
      const draw=(v,demo=false)=>top('固定 '+n+' 个圆片，每次只挪一个')+
        rep(2,i=>rect(87+i*230,48,196,145,i?peach:ice,16,i?red:blue)+txt(185+i*230,71,i?'个位':'十位'))+
        rep(n,i=>{
          const t=cap(v-i)
          return bead(mix(415+(i%3-1)*51,185+(i%3-1)*51,t),115+Math.floor(i/3)*47-18*Math.sin(t*Math.PI),t>.5?blue:red,17)
        })+
        rep(n+1,i=>{
          const x=300+(i-n/2)*82
          return rect(x-36,204,72,48,round(v)===i?yellow:ice,12)+txt(x,228,i<=round(v)?num(i):'·',27)
        })
      const insight='十位从零个圆片一直摆到全部圆片，每种都留下记录。个位没有圆片时，仍要在个位写 0。'
      return {q:n+' 个圆片全用上，放在十位和个位。连一位数一起算，一共能表示几个不同的数？',a:n+1,unit:'个',kind:'numbers',insight,
        test:['最初都放在个位，这个一位数要算吗？','要算','不要算'],
        steps:[['先记下 '+n,'先把所有圆片放在个位。'],[n+' → '+num(1),'每次把一个圆片从个位移到十位。十位多一个十，个位少一个一。'],['一共 '+(n+1)+' 个数','开始的一种也算上。最后个位空了，写出 '+num(n)+'。']],
        draw:t=>draw(t<1?t:mix(1,n,t-1)),lab:lab('摆一摆','每次点一下个位，把一个圆片移到十位。记录从第一种到最后一种。',n,n,draw,
          v=>v===n?'个位空了':'当前表示 '+num(v),v=>v===n?insight:'别跳着摆，每次只挪一个，下面会记下每个数。',
          {begin:o=>o.y>41&&o.y<204,tap:o=>cap(o.v0+(o.x>300?1:-1),n),move:o=>cap(o.v0+(o.x0-o.x)/230,n),replay:tap(419,116,n)})}
    })
  lesson(1,'place-shift',N,'添两个一，还是两个十','100以内 两位数加整十数 减一位数 计数器 不进位 不退位',
    [[34,2,1],[53,-2,10],[25,3,10],[67,-3,1],[20,6,1],[84,-4,1]],(practice,n,delta,u)=>{
      const c=Math.abs(delta),more=delta>0,word=more?'加':'减',ask=word+' '+c+' 个'+(u===10?'十':'一'),goal=u===10?1:2
      const draw=(v,demo=false)=>top('从 '+n+' 开始，'+ask)+rep(2,j=>{
        const a=j?n%10:Math.floor(n/10),x=186+j*228,on=1-cap(Math.abs(v-j-1))
        return rect(x-97,49,194,154,on>.5?yellow:ice,15)+txt(x,70,j?'个位':'十位')+line(x,98,x,191,ink,4)+
          rep(9,i=>fade(a+delta*on-i,rect(x-37,180-i*11,74,10,i<a?blue:green,5)))
      })+bottom(demo&&round(v)===goal?'拨好以后是 '+(n+u*delta):round(v)===1?'十位每颗算十':round(v)===2?'个位每颗算一':'在哪一档拨 '+c+' 颗？')
      const insight='同一颗珠子放在十位表示十，放在个位表示一。先看要改变几个十还是几个一，另一档不用动。'
      return {q:n+' '+(more?'＋':'−')+' '+u*c+'。'+(u===1?'只改个位':'只改十位')+'后是多少？',a:n+delta*u,insight,
        test:['十位的一颗珠和个位的一颗珠表示相同的数吗？','表示的数不同','表示的数相同'],
        steps:[['先看 '+n,'左边是十位，右边是个位。'],[ask,'在'+(u===10?'十':'个')+'位上'+(more?'添':'去')+' '+c+' 颗。'],[n+(more?' ＋ ':' − ')+u*c+' ＝ '+(n+delta*u),'把两档重新合起来读，另一档的个数没变。']],
        draw:t=>draw(t<.5?0:goal,t>1.8),lab:lab('选一档','点十位或个位，让计数器按题意'+word+' '+c+' 颗。可换一档，比较变化。',2,goal,
          v=>draw(v),v=>['还没拨','动了十位','动了个位'][v],v=>v===goal?insight:v?'这档的每颗珠子代表多少？':'看清要'+ask+'。',
          {begin:o=>o.y>39&&o.y<219,tap:o=>o.x<300?1:2,move:o=>o.x<300?1:2,replay:tap(goal===1?186:414,156)})}
    })
  lesson(1,'shop',L,'挑两件正好用完钱','人民币 购物 两件 刚好 付钱 有序尝试',
    [[8,0,1],[11,0,2],[18,2,3],[15,1,3]],(practice,n,i,j)=>{
      const prices=[3,5,8,10],names=['尺','笔','本','夹'],sum=m=>prices.reduce((t,p,i)=>t+(m&(1<<i)?p:0),0),cx=i=>96+136*i,mask=1<<i|1<<j
      const draw=v=>top('有 '+n+' 元，只选两件不同文具')+rep(4,i=>{
        const on=round(v)&1<<i,x=cx(i),y=50+(on?21:0)
        return hit('goods'+i,rect(x-58,y,116,126,on?mint:ice,13,on?green:blue)+txt(x,y+35,names[i],29)+pill(x,y+87,prices[i]+' 元',90,on?yellow:white))
      })+bottom('选中 '+tally(round(v))+' 件，合计 '+sum(round(v))+' 元')
      const insight='固定第一件商品，用手里的钱减去它的价格，看剩下的钱能不能正好买到另一件。'
      return {q:'用 '+n+' 元正好买两件不同的文具。选中的两件里，较贵的一件多少元？',a:prices[j],unit:'元',insight,
        test:['两件合计少于手里的钱，算正好吗？','不算','算'],
        steps:[['先挑一件','先试试 '+prices[i]+' 元的'+names[i]+'。'],[n+' − '+prices[i]+' ＝ '+prices[j],'看看剩下的钱能买哪一件。'],[prices[i]+' ＋ '+prices[j]+' ＝ '+n,'一共正好用完，较贵的一件要 '+prices[j]+' 元。']],
        draw:t=>draw(t<.5?0:t<1.6?1<<i:mask),
        lab:lab('挑一挑','点两件文具，合计正好 '+n+' 元。再点绿色的可以放回。',15,mask,draw,
          v=>sum(v)+' 元',v=>v===mask?insight:tally(v)===2?sum(v)>n?'超过了，换一件便宜些的。':'还有剩余，换一件更贵的。':'选两件，看看合计。',
          {begin:o=>o.y>40&&o.y<210,tap:o=>{const k=cap(round((o.x-96)/136),3);return tally(o.v0)>=2&&!(o.v0&1<<k)?(1<<k):mark(o,k)},move:o=>o.v0,replay:[...tap(cx(i),110),...tap(cx(j),110)]})}
    })
  lesson(1,'filter',R,'先找出用不到的条件','解决问题 多余条件 提取信息 剩下 不相关 选择',
    [[14,8,4,1],[16,9,3,2],[13,7,5,0],[12,5,2,1]],(practice,n,m,k,pos)=>{
      const cards=[['一共要折',n+' 只'],['已经折好',m+' 只']]
      cards.splice(pos,0,['一起动手',k+' 人'])
      const cx=i=>115+i*185
      const draw=v=>top('还要折多少只纸船？')+rep(3,i=>{
        const t=cap(1-Math.abs(v-i-1)),x=cx(i)
        return at(x,124+14*t,rect(-84,-62,168,124,t>.5?ice:mint,14,ink)+txt(0,-24,cards[i][0],24)+txt(0,25,cards[i][1],31,blue)+
          fade(t,line(-65,47,65,-46,red,6)))
      })+bottom('留下能用来算纸船数量的两张卡')
      const insight='问题问的是还缺多少只船。用目标只数减去折好的只数就够了，不需要知道有几个人。'
      return {q:k+' 人一起折纸船。共要折 '+n+' 只，已经折好 '+m+' 只，还要折几只？',a:n-m,unit:'只',insight,
        test:['求还缺几只，先找哪个量？','目标只数','人数'],
        steps:[['先看所求','只问还要折的纸船有几只。'],['划去人数','人数说的是谁来做，不算在纸船只数里。'],[n+' − '+m+' ＝ '+(n-m),insight]],
        draw:t=>draw(t<.5?0:pos+1),lab:lab('划一划','点一下用不到的卡片，划掉它。还可以换选另一张。',3,pos+1,draw,
          v=>v===0?'先看问题':v===pos+1?'选对了':'再看看单位',v=>v===pos+1?insight:v?'这张说的是几只船，不能少。':'问的是船，不是人。',
          {begin:o=>o.y>50&&o.y<205,tap:o=>cap(round((o.x-115)/185),2)+1,move:o=>o.v0,replay:tap(cx(pos),122)})}
    })
  lesson(1,'paren',N,'剪两回，能不能合起来剪','小括号 连减 算式 先算括号里面 剩余 彩带',
    [[18,5,4],[20,6,5],[16,4,3],[15,5,3]],(practice,n,a,b)=>{
      const w=480/n,r=n-a-b
      const draw=v=>{
        const u=cap(v),h=cap(v-1)
        return top('整条 '+n+' 厘米，先剪 '+a+' 厘米，再剪 '+b+' 厘米')+rect(60,97,r*w,49,ice,4,blue)+
          rep(2,i=>{
            const t=i?u:h,x=60+(r+(i?b:0))*w+24*t,l=(i?a:b)*w
            return rect(x,97-32*t,l,49,i?peach:yellow,4,ink)+txt(x+l/2,121-32*t,i?a:b,25)
          })+fade(h,line(84+r*w,132,564,132,green,4)+txt(324+r*w/2,165,'合在一起',23,green))+
          bottom(h>.5?n+' − （'+a+' ＋ '+b+'）':n+' − '+a+' − '+b)
      }
      const insight='把两次剪掉的长度先加起来，用小括号包住这一步，再从总长度减去。合起来剪和分两次剪，留下的一样长。'
      return {q:'彩带长 '+n+' 厘米，先剪下 '+a+' 厘米，再剪下 '+b+' 厘米。还剩几厘米？',a:r,unit:'厘米',insight,
        test:['减去两次剪掉的总长度，括号里面先算什么？','相加','相减'],
        steps:[[n+' − '+a+' − '+b,'从右端先后剪下两段。'],[a+' ＋ '+b+' ＝ '+(a+b),'把剪掉的两段靠在一起，先求合计。'],[n+' − （'+a+' ＋ '+b+'）＝ '+r,insight]],
        draw:t=>draw(2*cap(t)),lab:lab('剪一剪','点最右边的粉色带，再点黄色带。把剪下的两段拼好。',2,2,draw,
          v=>['先找粉色段','再剪黄色段','两段拼好了'][v],v=>v===2?insight:'每点一段，看看剪掉几厘米。',
          {begin:o=>o.y>52&&o.y<176,tap:o=>o.v0===0&&o.x>=60+(r+b)*w-9?1:o.v0===1&&o.x>60+r*w-12&&o.x<60+(r+b)*w+10?2:o.v0,
            move:o=>o.v0,replay:[...tap(540-a*w/2,119),...tap(60+(r+b/2)*w,119)]})}
    })

  lesson(2,'unit',G,'同一张桌子，怎么量出两个数','统一长度单位 一拃 一庹 测量 估测 量一量 比一比',
    [[4,6],[5,8],[3,5],[6,9]],(practice,a,b)=>{
      const strip=(n,y,c,v)=>rep(n,i=>{
        const w=440/n,t=cap(v-i)
        return rect(107+i*w,y,w-2,48,ice,4,gray)+fade(t,rect(107+i*w,y,t*(w-2),48,c,4)+txt(107+(i+.5)*w,y+24,i+1,24,white))
      })
      const draw=v=>top('量的是同一段桌边')+line(107,50,547,50,ink,9)+line(107,50,107,203,ink)+line(547,50,547,203,ink)+
        txt(56,96,'长拃')+txt(56,170,'短拃')+strip(a,72,blue,a)+strip(b,146,green,v)+handle(107+440*v/b,146)+bottom('一拃接一拃，中间不留缝')
      const insight='同样长的桌边，一拃短的人要量更多次。用统一的厘米或米记录长度，大家才能直接比较。'
      return {q:'用短拃量同一张桌子的边，比用长拃多量几次？',a:b-a,unit:'次',insight,
        test:['两次要直接比较测量数字，什么要相同？','单位的长度','测量的人名'],
        steps:[['先量 '+a+' 拃','上面一行从桌边的左端一直铺到右端。'],['再量 '+b+' 拃','下面换成短一些的手拃。起点和终点都不变。'],[b+' − '+a+' ＝ '+(b-a),insight]],
        draw:t=>draw(b*cap(t)),lab:lab('铺一铺','沿下排向右拖黄扣，用较短的一拃铺到桌边的另一头。',b,b,draw,
          v=>v===b?'两次都量到右端':'短拃已量 '+v+' 次',v=>v===b?insight:'上下一样长。看看下排还差几格。',{...rail(107,440,b),replay:drag(107,146,549,146)})}
    })
  lesson(2,'segment',G,'沿尺子画一段指定长度','厘米 cm 线段 两个端点 画线 零刻度 长度单位',
    [[0,4],[2,5],[3,3],[1,6]],(practice,a,b)=>{
      const x=i=>60+60*i
      const draw=v=>top('模拟尺　每个大格代表 1 厘米')+rect(29,119,542,89,yellow,8,ink)+
        rep(81,i=>line(60+i*6,119,60+i*6,i%10===0?152:i%5===0?142:132,ink,i%10===0?3:1))+
        rep(9,i=>txt(x(i),176,i,26))+line(x(a),83,x(a+v),83,blue,6)+circle(x(a),83,8,red)+
        line(x(a),92,x(a),119,red)+line(x(a+v),83,x(a+v),119,green)+handle(x(a+v),83)+bottom('数走过的格子，不把起点算一格')
      const insight='线段是直的，有两个端点。长度取决于两端隔了多少格。只有从刻度 0 起画，末端读数才正好等于长度。'
      return {q:'从刻度 '+a+' 向右画 '+b+' 厘米长的线段。右端对准哪个刻度？',a:a+b,insight,
        test:['一厘米对应什么？','相邻两条厘米刻线之间的一格','任意一条刻线'],
        steps:[['找刻度 '+a,'确定起点，再沿着尺子直直地画。'],['跨过 '+b+' 大格','每跨一格就多一厘米。'],[a+' ＋ '+b+' ＝ '+(a+b),'在这里点上另一个端点，量回去正好 '+b+' 厘米。']],
        draw:t=>draw(b*cap(t)),lab:lab('画一画','从黄扣向右拖，走过 '+b+' 个大格后停下。也可以点尺子。',8-a,b,draw,
          v=>'已画 '+v+' 厘米',v=>v===b?insight:v>b?'长了，往左缩几格。':'从起点往右数间隔。',{...rail(x(a),60*(8-a),8-a),replay:drag(x(a),83,x(a+b),83)})}
    })
  lesson(2,'direct',N,'不进位、不退位也要对齐','100以内 两位数 笔算加法 笔算减法 竖式 对位 一位数 末尾零',
    [[43,5],[26,42],[76,-31],[67,-27],[54,-3],[29,-24]],(practice,a,b)=>{
      const op=b>0?'＋':'−',r=a+b,t=n=>Math.floor(Math.abs(n)/10),u=n=>Math.abs(n)%10,expr=a+' '+op+' '+Math.abs(b)
      const draw=(v,stage=0)=>{
        const shifted=(v-1)*72
        return rep(2,i=>rect(142+72*i,12,70,226,i?ice:mint,9)+txt(177+72*i,38,i?'个位':'十位',23)+txt(177+72*i,82,i?u(a):t(a),36))+
          txt(59,138,op,34)+hit('row',rect(140+shifted,110,146,56,yellow,14,ink)+
            (t(b)?txt(177+shifted,138,t(b),35):'')+txt(249+shifted,138,u(b),35))+
          line(49,176,326,176,ink,4)+fade(stage,txt(249,210,u(r),35,green))+fade(stage-1,t(r)?txt(177,210,t(r),35,green):'')+
          txt(451,59,expr,33)+txt(451,128,round(v)===1?'个位对齐了':'看个位在哪一列',24,round(v)===1?green:red)+
          txt(451,192,stage>1.5?t(a)+op+t(b)+'＝'+t(r):stage>.5?u(a)+op+u(b)+'＝'+u(r):'把黄行拖到位',25)
      }
      const insight='从个位算起，同一列里的数才表示相同的单位。个位算得 0 也要写出来，最高位没有十就不用写 0。'
      return {q:expr+' 等于多少？先把第二行对齐，再算。',a:r,insight,
        test:['下方末尾那个数字应该对准哪里？','个位','十位'],
        steps:[['对齐个位','第二行的 '+u(b)+' 表示 '+u(b)+' 个一，要放在 '+u(a)+' 的下方。'],[u(a)+op+u(b)+'＝'+u(r),'个位这一列先算，写下 '+u(r)+'。'],[expr+' ＝ '+r,'十位算 '+t(a)+op+t(b)+'，得到 '+t(r)+' 个十。'+(r<10?'只剩个位，不写前面的零。':'个位写在右边。')]],
        draw:v=>draw(cap(v*2),v),
        lab:lab('对一对','把黄色一行向右拖一格，让下面的个位落在上面个位的正下方。',2,1,v=>draw(v),
          v=>v===1?'同位对齐':'看末尾的数字',v=>v===1?insight:v?'太靠右了，往左挪一格。':'把 '+u(b)+' 放到 '+u(a)+' 下方。',
          {begin:o=>o.y>86&&o.y<176,move:o=>cap(o.v0+(o.x-o.x0)/72,2),tap:o=>o.v0===0?1:o.v0===1?2:1,replay:drag(177,137,249,137)})}
    })
  lesson(2,'sumdiff',R,'知道相差，怎样求一共','比一个数多或少几 连续两问 解决问题 两步 线段图',
    [[18,-6],[24,7],[15,8],[29,-9]],(practice,a,b)=>{
      const n=a+b,k=Math.abs(b),word=b>0?'多':'少',op=b>0?'＋':'−',w=453/(n+a)
      const draw=(v,show=false)=>{
        const t=cap(v),z=cap(v-1),x=104+w*a*z,y=160-72*z
        return top('第二队比第一队'+word+' '+k+' 人')+txt(55,88,'一队',23)+fade(1-z,txt(55,160,'二队',23))+
          rect(104,63,w*a,50,ice,8,blue)+txt(104+w*a/2,88,a+' 人')+
          rect(x,y-25,w*(a+b*t),50,mint,8,green)+txt(x+w*(a+b*t)/2,y,show&&v>=1?n+' 人':'？',25)+
          fade(t-z,line(104+Math.min(a,n)*w,195,104+Math.max(a,n)*w,195,red,5)+line(104+a*w,122,104+a*w,195,red,2))+
          fade(z,line(104,152,557,152,green,4)+txt(330,182,'两队合起来',25,green))+
          bottom(v<.5?'先和第一队摆得一样长':v<1.5?'红线只表示相差的人数':'两队人数合起来，别再加相差数')
      }
      const insight='相差的人数和第二队的人数是两回事。先求出第二队有几人，再加上第一队的人数。'
      return {q:'第一队 '+a+' 人，第二队比第一队'+word+' '+k+' 人。两队共有多少人？',a:a+n,unit:'人',insight,
        test:['第一步算出来的是什么？','第二队人数','两队合计'],steps:[['先看第一队','第一队是用来比较的，先画出同样长的一条。'],[a+op+k+'＝'+n,'绿色条要比第一队'+(b>0?'长':'短')+' '+k+' 人。'],[a+'＋'+n+'＝'+(a+n),insight]],
        draw:t=>draw(t,true),lab:lab('接一接','先点绿色条，让它比第一队'+word+' '+k+' 人。再点一下，把两条首尾接起来。',2,2,v=>draw(v),
          v=>['先比较','再合并','两队接好了'][v],v=>v===2?insight:'相差的 '+k+' 人只是两条没有对齐的部分。',
          {begin:o=>o.y>45&&o.y<215,tap:o=>Math.min(2,o.v0+1),move:o=>o.v0?cap(1+(o.x-o.x0)/170,2):cap((o.x-o.x0)*Math.sign(b)/(w*k)),replay:tap(144,157,2)})}
    })
  lesson(2,'square-edge',G,'拿三角尺的直角来比','初步认识角 直角 锐角 钝角 角的顶点 边 画角 三角尺',
    [[60],[90],[120],[38],[135]],(practice,degrees)=>{
      const name=degrees===90?'直角':degrees<90?'锐角':'钝角',where=degrees===90?'正好重合':degrees<90?'落在直角里面':'落在直角外面',rad=degrees*Math.PI/180
      const draw=v=>{
        const x=mix(72,317,v/2)
        return top('顶点重合，一条边也要重合')+at(x,205,poly('0,0 0,-137 185,0',yellow)+poly('35,-25 35,-78 107,-25',white)+
          line(0,-20,20,-20,red,3)+line(20,-20,20,0,red,3))+
          line(317,205,550,205,blue,5)+line(317,205,317+154*Math.cos(rad),205-154*Math.sin(rad),blue,5)+
          circle(317,205,8,blue)+circle(x,205,10,red)+bottom(v<1.8?'把红点和蓝点对齐':'沿三角尺的竖边看张口')
      }
      const insight='先把顶点和一条边分别对齐。另一条边在直角里面是锐角，重合是直角，超出直角且不到平角是钝角。'
      return {q:'图中的蓝色角属于哪一种？',a:name,choices:['锐角','直角','钝角'],insight,
        test:['两条边画长些，角的大小会变化吗？','不变','变大'],
        steps:[['先找顶点','两条直边从同一点伸出，蓝色点就是顶点。'],['把直角贴上去','三角尺红色顶点贴到蓝点，底边对齐水平边。'],[name,'另一条蓝边'+where+'，所以它是'+name+'。']],
        draw:t=>draw(2*cap(t)),lab:lab('比一比','拖黄色三角尺向右，让红点贴住蓝点。看另一条蓝边有没有超过直角。',2,2,draw,
          v=>v===2?'顶点已对齐':'把红点向右移',v=>v===2?insight:'沿着水平线移动，顶点和一条边都要重合。',
          {move:o=>cap(o.v0+(o.x-o.x0)*2/245,2),tap:o=>o.v0===2?0:2,replay:drag(87,194,332,194)})}
    })

  lesson(2,'chant',N,'每次多一组，自己编口诀','表内乘法 一二三四五六七八九 乘法口诀 乘数 积 乘法表',
    [[5,4],[2,2],[3,3],[4,3],[6,5],[7,6],[8,7],[9,8],[1,1],[9,9]],(practice,d,k)=>{
      const n=k*d,ch='零一二三四五六七八九',phrase=ch[k]+ch[d]+(n<10?'得'+ch[n]:(n>10&&n<20?'':ch[Math.floor(n/10)])+'十'+(n%10?ch[n%10]:''))
      const w=Math.min(40,155/d),h=Math.min(52,329/k),x=i=>191+(i-(k-1)/2)*h
      const draw=(v,demo=false)=>top('一列 '+d+' 颗，摆出 '+k+' 列')+rep(k,i=>{
        const t=cap(v-i)
        return rect(x(i)-h*.44,52,h*.88,155,t>.5?mint:ice,6)+rep(d,j=>fade(t,bead(x(i),129+(j-(d-1)/2)*w+12*(1-t),i===k-1?red:blue,Math.min(h,w)*.36)))
      })+txt(468,77,'两个乘数',23)+txt(468,128,round(v)+' × '+d,33,blue)+txt(468,177,'积是'+(demo&&round(v)===k?n:'？'),26)+
        bottom(demo&&round(v)===k?phrase:'每多一列，就多 '+d+' 颗')
      const insight='每次多摆一列，积就多 '+d+'。两个乘数换个位置，积不变，所以 '+k+'×'+d+' 和 '+d+'×'+k+' 用同一句口诀。'
      return {q:k+' × '+d+' 的积是多少？边摆边想是哪句口诀。',a:n,insight,
        test:['再多一列，积会多几？',String(d),String(d+1)],steps:[['每列 '+d+' 颗','一列量好了，接下来每一列都摆这么多。'],[k+' 个 '+d,'从左到右，数一数摆了几列。'],[phrase,'把两个乘数和积编成口诀，'+k+' × '+d+' ＝ '+n+'。']],
        draw:t=>draw(k*cap(t),t>1.5),lab:lab('编口诀','从左到右拖，摆满 '+k+' 列。也可以直接点最后一列。',k,k,v=>draw(v),
          v=>v+' 列，每列 '+d+' 颗',v=>v===k?insight:'观察每添一列，多了几颗珠子。',
          {begin:o=>o.x<380,move:o=>cap((o.x-x(0))/h+1,k),tap:o=>cap(round((o.x-x(0))/h)+1,k),replay:tap(x(k-1),129)})}
    })
  lesson(2,'pick-op',R,'相同的两个数，加还是乘','乘法意义 几个几 同数连加 区分 加法 乘法 解决问题',
    [[4,5,1],[3,6,0],[5,3,0],[6,4,1]],(practice,a,b,mul)=>{
      const count=mul?a*b:a+b,phrase=mul?a+' 排，每排 '+b+' 颗':'一排 '+a+' 颗，另一排 '+b+' 颗',word=mul?'乘':'加'
      const draw=v=>{
        const group=round(v)===2,h=145/a
        return top(phrase)+fade(v,group?rep(a,i=>rep(b,j=>bead(70+j*49,53+(i+.5)*h,i%2?green:blue,Math.min(h*.36,17)))):
          rep(a,i=>bead(70+i*49,88,blue,18))+rep(b,i=>bead(70+i*49,157,red,18)))+
          (v<.1?txt(196,125,'试着点右边的算式',25,blue):'')+
          rep(2,i=>pill(464,90+i*77,a+(i?' × ':' ＋ ')+b,172,round(v)===i+1?yellow:ice))+
          bottom(v<.5?'题目说的是两排，还是每排一样多？':group?a+' 个 '+b+' 连加':'把两排直接合起来')
      }
      const insight='加法里，两个数都表示颗数。乘法里，一个数表示有几排，另一个数表示每排几颗。'
      return {q:phrase+'，一共有几颗珠子？先选合适的算式。',a:count,unit:'颗',insight,
        test:['“每排一样多”还需要知道什么才能算总数？','排数','颜色'],
        steps:[['先读单位','看清 '+a+' 是说排数，还是说一排里面的颗数。'],['用'+word+'法',mul?'有 '+a+' 个相同的 '+b+'，可以用乘法。':'两排的数量分别是 '+a+' 和 '+b+'，直接合起来。'],[a+(mul?' × ':' ＋ ')+b+' ＝ '+count,insight]],
        draw:t=>draw(t<.5?0:mul?2:1),lab:lab('选一选','点右边的两个算式试摆珠子。留下和题意一致的那幅图。',2,mul?2:1,draw,
          v=>v===2?'按组摆':v?'分两排摆':'先看排数',v=>v===(mul?2:1)?insight:v?'对照题目再看看有几排。':'先看每个数后面跟着什么字。',
          {begin:o=>o.x>356,tap:o=>o.y>128?2:1,move:o=>o.y>128?2:1,replay:tap(464,mul?167:90)})}
    })
  lesson(2,'view-pair',G,'正面一样，侧面也一样吗','观察物体 不同角度 正方体 长方体 前面 侧面 可能性',
    [[105,66],[97,148],[116,80],[110,141]],(practice,h,d)=>{
      const answer=d<h?'蓝盒':'绿盒'
      const draw=v=>top(v<.1?'两个盒子的正面一样大':v>1.9?'现在看到两个盒子的侧面':'换到右边观察')+
        rep(2,i=>{
          const a=h*Math.cos(v*Math.PI/4),b=(i?d:h)*Math.sin(v*Math.PI/4),x=164+i*272-(a+b)/2,y=128-h/2
          return rect(x,y,a,h,i?mint:ice,0,ink)+rect(x+a,y,b,h,i?green:blue,0,ink)+txt(164+i*272,224,i?'绿盒':'蓝盒',25,i?green:blue)
        })
      const insight='正面能看出宽和高，看不出盒子前后有多长。正方体和长方体都可能有一个正方形的面。要换个方向才知道。'
      return {q:'蓝色正方体与绿色长方体的正面一样大。换到右边看，哪个盒子的侧面更宽？',a:answer,choices:['蓝盒','绿盒','一样宽'],insight,
        test:['只看到一个正方形的面，就能断定是正方体吗？','不能','能'],
        steps:[['看正面','两盒的正面重合时一样大。'],['换个方向','向右绕过去，深色的面慢慢露出来。'],[answer+'更宽','盒子的高度没变。侧面宽的是'+answer+'。']],
        draw,lab:lab('转一转','把两个盒子向左拖，直到只看到深色的右侧面。也可以点一下切换。',2,2,draw,
          v=>['看正面','看到两个面','看右侧面'][v],v=>v===2?insight:'看正面时，能知道前后有多长吗？',
          {move:o=>cap(o.v0+(o.x0-o.x)/100,2),tap:o=>o.v0===2?0:2,replay:drag(422,116,222,116)})}
    })
  lesson(2,'time-choice',L,'找一个合适的时刻','时分 钟面 先后顺序 作息 活动安排 认识时间',
    [[490,555,[470,525,570]],[615,690,[645,580,705]],[515,595,[500,610,560]],[535,620,[650,570,515]]],(practice,a,b,c)=>{
      const fmt=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0'),ans=c.findIndex(n=>n>a&&n<b),cx=i=>118+i*182
      const dial=(x,n,sel)=>{
        const hand=(m,r,color)=>line(x,116,x+r*Math.sin(m*2*Math.PI),116-r*Math.cos(m*2*Math.PI),color,5)
        return circle(x,116,65,sel?yellow:white,sel?red:blue,4)+rep(12,i=>{
          const p=i*Math.PI/6
          return circle(x+55*Math.sin(p),116-55*Math.cos(p),i%3===0?5:2,ink)
        })+hand(n/720,31,blue)+hand(n/60,48,red)+circle(x,116,5,ink)
      }
      const draw=v=>{
        const i=round(v)-1,n=c[i]
        return top(fmt(a)+' 出门　　'+fmt(b)+' 回家')+rep(3,j=>dial(cx(j),c[j],j===i))+
          line(50,212,550,212,gray,4)+line(150,212,450,212,green,9)+txt(150,238,fmt(a),23)+txt(450,238,fmt(b),23)+
          (n?circle(50+cap(100+300*(n-a)/(b-a),500),212,11,red,white,2):'')
      }
      const insight='先从时针读出已经走过几时，再从分针数出几分。要比出门晚，还要比回家早，两个条件都要满足。'
      return {q:'同一天 '+fmt(a)+' 出门，'+fmt(b)+' 回家。哪一个时刻可能正在公园玩？',a:fmt(c[ans]),choices:c.map(fmt),insight,
        test:['只要晚于出门时间就可以吗？','还要早于回家','可以'],
        steps:[['先看两个时刻','绿线表示出门到回家的这段时间。'],['排除 '+fmt(c.find(n=>n<a)),'这个时刻还没出门。'],[fmt(c[ans]),'排除已经回家的时刻，剩下的在两个时刻之间。']],
        draw:t=>draw(t<.5?0:t<1.5?c.findIndex(n=>n<a)+1:ans+1),
        lab:lab('对时间','点一个钟面，红点会落在时间线上。选出落在绿色线段里面的钟。',3,ans+1,draw,
          v=>v?'已选第 '+v+' 个钟面':'先看绿线',v=>v===ans+1?insight:v?c[v-1]<a?'还没出门。':'已经回家了。':'红色是分针，蓝色是时针。',
          {begin:o=>o.y>38&&o.y<197,tap:o=>cap(round((o.x-118)/182),2)+1,move:o=>o.v0,replay:tap(cx(ans),116)})}
    })
  lesson(2,'pairs',L,'两人握手，换个顺序算几次','搭配 组合 数学广角 连线 不重不漏 顺序',
    [[['安安','小雨','阿文'],'握手'],[['乐乐','小竹','小禾'],'合影'],[['果果','小贝','阿秋'],'对弈']],(practice,names,act)=>{
      const points=[[112,182],[300,76],[488,182]],edges=[[0,1],[1,2],[0,2]],centers=edges.map(([i,j])=>points[i].map((n,k)=>(n+points[j][k])/2))
      const draw=v=>top('每两人'+act+'一次')+rep(3,i=>{
        const [a,b]=edges[i],yes=round(v)&1<<i
        return line(...points[a],...points[b],yes?green:gray,yes?8:4)
      })+rep(3,i=>pill(...points[i],names[i],125,ice))+rep(3,i=>hit('pair'+i,circle(...centers[i],24,round(v)&1<<i?mint:yellow,ink)+txt(...centers[i],round(v)&1<<i?'✓':'＋',27)))+bottom('一条线代表这一对')
      const insight='两人交换前后还是同一对。先固定一个人，找出和他有关的两对，再看另外两人之间还有哪一对。'
      return {q:names.join('、')+'每两人'+act+'一次。共要'+act+'几次？',a:3,unit:'次',insight,
        test:['同一对调换次序，要再算一次吗？','不用','要'],
        steps:[['先固定 '+names[1],'先找出和'+names[1]+'有关的两条线。'],['先记 2 对','两边的绿线代表两对。'],['2 ＋ 1 ＝ 3','还要把'+names[0]+'和'+names[2]+'配在一起，只记一次。']],
        draw:t=>draw(t<.4?0:t<.8?1:t<1.6?3:7),lab:lab('连一连','点线上黄色的加号，给每一对连一次。再点绿色对勾能取消。',7,7,draw,
          v=>v===7?'连齐了':v?'还有没连的':'先固定一个人',v=>v===7?insight:'一个人连完，再看另外两人之间。',
          {begin:o=>centers.some(([x,y])=>Math.hypot(o.x-x,o.y-y)<51),tap:o=>mark(o,centers.findIndex(([x,y])=>Math.hypot(o.x-x,o.y-y)<51)),move:o=>o.v0,replay:centers.map(tap=>({tap}))})}
    })

  // 1 上。先确定两队的人数差，提防把同一位转队的小朋友算了两次。
  lesson(1,'level',R,'拔河两队怎样调得一样多','公平 比较多少 移多补少 两队 调整 一一配对',
    [[4,3],[5,1],[5,2],[5,3],[4,2]],(practice,a,b)=>{
      const each=Math.floor((a+b)/2),spare=(a+b)%2,k=a-each,max=k+1
      const xy=(i,row)=>[140+68*i,86+row*92]
      const kid=(x,y,c)=>at(x,y,circle(0,-12,15,'#ffdfb8',ink)+circle(-5,-13,2,ink)+circle(5,-13,2,ink)+
        rect(-16,5,32,24,c,7,ink)+line(-15,8,-25,18,ink,4)+line(15,8,25,18,ink,4))
      const draw=v=>{
        const n=round(v)
        return top(spare?'请一人当裁判，再调整两队':'从多的队调一人到少的队')+txt(53,89,'甲队')+txt(53,181,'乙队')+
          rep(5,i=>line(140+68*i,56,140+68*i,211,ice,48))+
          (spare?rect(498,68,86,126,yellow,16,ink)+txt(541,169,'裁判',24):'')+
          rep(b,i=>kid(...xy(i,1),green))+
          rep(a,i=>{
            const j=a-1-i,t=cap(v-j),bench=spare&&j===0,[x,y]=xy(i,0),[X,Y]=bench?[541,111]:xy(b+j-spare,1)
            return kid(mix(x,X,t),mix(y,Y,t)-15*Math.sin(t*Math.PI),t<.5?blue:bench?red:green)
          })+bottom(n===k?'每一列都能一一配对':n>k?'下面一队多出来了':'看一看，哪一列还没有配成对？')
      }
      const insight='一人换队，上面少一人，下面同时多一人，两队的差就少两人。'+(spare?'多出一人不能成对，可以请他做裁判。':'')
      const action=spare?'先请甲队一人当裁判。':'先看两排一样长吗？'
      return {q:'甲队 '+a+' 人，乙队 '+b+' 人。'+(spare?'请甲队一人当裁判，再':'只在两队间')+'调人，让两队人数相同。最后每队几人？',a:each,unit:'人',insight,
        test:['从甲队去一人到乙队，乙队会怎样？','多一人','不变'],
        steps:[['先配对','同一列各有一人就配成一对，甲队还多 '+(a-b)+' 人。'],[spare?'留一人当裁判':'调一人',''+(spare?'请一人离开比赛队伍，站到裁判位。':'甲队少一人，乙队多一人，再看没有配上的有几人。')],['每队 '+each+' 人',k===spare?'现在每个人都能配成一对了。':'把多出的部分分给两队。'+insight]],
        draw:t=>draw(t<=1?t:mix(1,k,t-1)),
        lab:lab('调一调',action+'点甲队，每次调一人，直到两排一样长。点乙队可撤回。',max,k,draw,
          v=>v===k?'两队一样长':v>k?'调多了':'再看看空位',v=>v===k?insight:v>k?'点乙队，让一人回到甲队。':spare&&!v?'先空出一名裁判。':'看每一列，只有一人的那列还没配成对。',
          {begin:o=>o.y>40&&o.y<219,tap:o=>cap(o.v0+(o.y<133?1:-1),max),move:o=>cap(o.v0+(o.y-o.y0)/92,max),replay:Array.from({length:k},(_,i)=>({tap:xy(a-1-i,0)}))})}
    })
  lesson(1,'delay-date',L,'推迟几天，往哪边数','推迟 提前 日历 数日期 几天后 几天前 起点',
    [[13,3],[18,-4],[14,5],[19,-3]],(practice,a,b)=>{
      const k=Math.abs(b),dir=Math.sign(b),word=b>0?'推迟':'提前',way=b>0?'后':'前',max=k+1,cx=i=>78+(i%7)*74,cy=i=>89+Math.floor(i/7)*72
      const draw=v=>top('原定 '+a+' 日，'+word+' '+k+' 天')+rep(14,i=>{
        const d=i+8,j=(d-a)*dir,t=cap(v-j+1)
        return rect(cx(i)-33,cy(i)-30,66,60,j===0?peach:ice,10,j===0?red:gray)+
          (j>0?fade(t,rect(cx(i)-31,cy(i)-28,62,56,mint,10,green)):'' )+txt(cx(i),cy(i),d,27)+
          (j>0?fade(t,circle(cx(i)+22,cy(i)+18,6,green)):'')
      })+bottom('红框是原定日期，每走一天添一个绿点')
      const find=o=>cap(round((o.x-78)/74),6)+(o.y>=125?15:8)
      const insight='原来的日期是起点，不能先算一天。'+(b>0?'推迟要往后数，从次日算第一天。':'提前要往前数，从前一天算第一天。')+'到一行末端，接着按日期数。'
      return {q:'读书会原定本月 '+a+' 日，后来'+word+' '+k+' 天。改在几日？',a:a+b,unit:'日',insight,
        test:['原定的那天算走了几天？','0 天','1 天'],
        steps:[['起点 '+a+' 日','红框标出原定日期，这时还没有移动。'],['第 1 天到 '+(a+dir)+' 日',word+'要向'+way+'数，先找到紧邻的日期。'],[a+(b>0?' ＋ ':' − ')+k+' ＝ '+(a+b),insight]],
        draw:t=>draw(t<=1?t:mix(1,k,t-1)),
        lab:lab('数日期','从红框旁的日期开始，往'+way+'逐日点 '+k+' 下。数绿点，别数红框。',max,k,draw,
          v=>'走了 '+v+' 天',v=>v===k?insight:v>k?'走过了，点上一步的日期。':'接着找第 '+(v+1)+' 天。跨行时留意下一个日期。',
          {begin:o=>o.y>46&&o.y<204,tap:o=>{const j=(find(o)-a)*dir;return Math.abs(o.v0-j)<=1?cap(j,max):o.v0},move:o=>o.v0,
            replay:Array.from({length:k},(_,i)=>{const z=a+(i+1)*dir-8;return {tap:[cx(z),cy(z)]}})})}
    })
  // 1 下。环上给定前十颗的颜色，最后两处要接回第一颗。
  lesson(1,'necklace',L,'给手链补上两颗珠','找规律 重复组 闭合图形 手链 项链 缺两颗',
    [[[1,1,2]],[[2,3,3,2]],[[2,3,1]],[[1,1,2,2]]],(practice,p)=>{
      const cols=[white,yellow,blue,red],names=['','黄','蓝','红'],color=i=>p[i%p.length],answer=Number(color(10)===2)+Number(color(11)===2)
      const aim=color(10)*3+color(11),point=i=>[176+122*Math.sin(i*Math.PI/6),132-96*Math.cos(i*Math.PI/6)]
      const values=v=>v<4?[v,0]:[Math.floor((v-1)/3),(v-1)%3+1]
      const draw=(v,t=0)=>{
        const s=values(round(v))
        return '<ellipse cx="176" cy="132" rx="122" ry="96" fill="none" stroke="'+ink+'" stroke-width="4"/>'+
          rep(12,i=>{
            const [x,y]=point(i),c=i<10?color(i):s[i-10]
            return (i<p.length?fade(t,circle(x,y,24,mint,green)):'' )+circle(x,y,19,c?cols[c]:white,ink,2)+
              (c?bead(x-4,y-5,cols[c],9):txt(x,y,i===10?'①':'②',26,ink))
          })+txt(176,118,'从上往右',23)+txt(176,151,'顺时针 ↻',23,green)+
          rep(3,i=>hit('choice'+i,rect(352,20+77*i,213,65,ice,18,ink)+circle(402,52+77*i,19,cols[i+1],ink)+txt(489,52+77*i,names[i+1]+'珠',26)))
      }
      const insight='先找反复出现的一小组，顺着圈补上两颗。别在第二个空停住，再绕回最上面，看接头处还合不合规律。'
      return {q:'这串手链掉了两颗珠子。照原来的颜色规律补好，其中要补几颗蓝珠？',a:answer,unit:'颗',insight,
        test:['填完最后一格还要看哪里？','接回第一颗的地方','不用再看'],
        steps:[['从最上面出发','向右绕一圈，观察颜色从哪里开始重复。'],[p.map(i=>names[i]).join('、')+' 为一组','绿色小圈标出一组。第一个空格应该补'+names[color(10)]+'珠。'],['补'+names[color(10)]+'、'+names[color(11)],'顺着走到第二个空格，再接回最上面检查。共补 '+answer+' 颗蓝珠。']],
        draw:t=>draw(t<.5?0:t<1.5?color(10):aim,t),
        lab:lab('补珠子','先点右边一种颜色填①，再点颜色填②。填错后再点就能从①重来。',12,aim,v=>draw(v),
          v=>v===aim?'接好了':v>=4?'检查接头':v?'再填第二颗':'先填第一颗',v=>v===aim?insight:v>=4?'从最上面顺着走，每一组的顺序相同吗？再点颜色重试。':'沿着圈，找到反复出现的一小组。',
          {begin:o=>o.x>=330,tap:o=>{const c=1+cap(round((o.y-52)/77),2);return o.v0>0&&o.v0<4?o.v0*3+c:c},move:o=>o.v0,
            replay:[10,11].map(i=>({tap:[449,52+(color(i)-1)*77]}))})}
    })

  // 先从只有一个缺数的边入手。新填的顶点也是相邻边的已知数。
  ;[[1,'three-sides','三条边怎样凑成相同的和',[[10,1,2,5],[10,2,3,6],[12,4,3,2],[12,2,4,5]]],
    [2,'hundred-sides','每边的整百数怎样凑成一千五百',[[15,2,4,3],[15,3,4,6],[15,5,2,4],[15,4,5,2]]]
  ].forEach(([grade,id,title,sets])=>lesson(grade,id,N,title,'三角填数 每条边和相等 不重复 整百加减 数学思考',sets,(practice,s,a,b,m)=>{
    const u=grade===2?100:1,k=s*u,A=a*u,B=b*u,M=m*u,C=k-B-M,X=k-A-B,Y=k-A-C
    const ans=[C,X,Y],cand=ans.slice().sort((a,b)=>a-b),digit=x=>cand.indexOf(x)+1,aim=ans.reduce((v,q)=>v*3+digit(q),0)
    const coords=[[176,42],[46,213],[176,213],[306,213],[111,127],[241,127]],sides=[[1,2,3],[0,1,4],[0,3,5]]
    const unpack=v=>v>0?[...unpack(Math.floor((v-1)/3)),cand[(v-1)%3]]:[]
    const draw=v=>{
      const filled=unpack(round(v)),n=filled.length,all=[A,B,M,...filled]
      return rep(3,i=>{const [a,b]=sides[i],c=i<n?filled[i]===ans[i]?green:red:i===n?blue:gray
        return line(...coords[a],...coords[i===0?3:b],c,6)
      })+rep(6,i=>{
        const [x,y]=coords[i],empty=i>=3+n
        return circle(x,y,31,empty?i===3+n?yellow:ice:white,i===3+n?blue:ink,3)+txt(x,y,empty?['①','②','③'][i-3]:all[i],26)
      })+txt(464,28,'每边合计 '+k,24)+rep(3,i=>pill(465,81+69*i,cand[i],158,filled.includes(cand[i])?ice:yellow))
    }
    const insight='先选一条已经有两个数的边，从目标和里减去这两个数。顶点是两条边共用的，右边要用到底边刚填的数。'
    const formula=(a,b,c)=>k+'−'+a+'−'+b+'＝'+c
    return {q:'每条边上三个数合计都是 '+k+'，六个数互不相同。先补①和②，再看右边中间的③填几？',a:Y,insight,
      test:['右下角的数还要用在哪条边？','右边','左边'],
      steps:[['先看底边','从已经给了两个数的边想起。要补的数和这两个数合起来是 '+k+'。'],[formula(B,M,C),'底边的右端是 '+C+'。它还要在右边再用一次。'],[formula(A,B,X),'左边知道顶点和左下角，缺中间的一个数。'],[formula(A,C,Y),'右边看顶点和新补的右下角。最后逐边相加，都应得到 '+k+'。']],
      draw:t=>draw(ans.slice(0,round(t)).reduce((v,q)=>v*3+digit(q),0)),
      lab:lab('填三边','按①②③顺序点右边数字，每张用一次。填满后再点可重新开始。',39,aim,draw,
        v=>v===aim?'三边都对了':v>=13?'有红边要重试':'现在填'+['①','②','③'][unpack(v).length],
        v=>{const arr=unpack(v);return v===aim?insight:arr.some((n,i)=>n!==ans[i])?'红边的和不等于 '+k+'。填满后点数字可以重来。':'看看蓝边，已经知道哪两个数？'},
        {discrete:true,hideRange:true,duration:160,begin:o=>o.x>353&&o.y>46,tap:o=>{
          const d=1+cap(round((o.y-81)/69),2),v=o.v0>=13?0:o.v0
          return unpack(v).includes(cand[d-1])?v:v*3+d
        },move:o=>o.v0,replay:ans.map(n=>({tap:[465,81+69*(digit(n)-1)]}))})}
  }))
  // 通过卡片位置反馈，标出所有满足条件的式子。每张卡只归入一组。
  ;[[1,'sum-cards','哪几张卡的和相同',[
    [13,[[8,5],[7,5],[4,9],[8,6],[4,8],[6,7]]],
    [12,[[8,6],[7,5],[4,9],[8,4],[4,7],[6,7]]],
    [14,[[8,6],[7,5],[5,9],[8,4],[6,8],[7,7]]],
    [15,[[8,6],[9,6],[7,9],[8,5],[6,8],[8,7]]]
  ]],[2,'compare-cards','得数比五十大还是小',[
    [50,[[34,18],[72,-24],[18,29],[81,-29],[90,-46],[28,23]]],
    [50,[[23,19],[75,-22],[29,18],[88,-39],[42,9],[70,-16]]],
    [50,[[76,-29],[29,19],[73,-18],[35,19],[94,-47],[21,24]]],
    [50,[[42,16],[64,-21],[28,27],[74,-16],[89,-34],[26,21]]]
  ]]].forEach(([grade,id,title,sets])=>lesson(grade,id,N,title,'分类 比较大小 按得数分组 得数相同 进位加法 退位减法 算式卡片',sets,(practice,k,cards)=>{
    const big=grade===2,rule=big?'比 '+k+' 大':'等于 '+k,good=([a,b])=>big?a+b>k:a+b===k,aim=cards.reduce((m,c,i)=>m+(good(c)?1<<i:0),0)
    const expr=([a,b])=>a+(b>0?'＋':'−')+Math.abs(b),cx=i=>112+188*(i%3),cy=i=>94+92*Math.floor(i/3)
    const pick=o=>cap(round((o.x-112)/188),2)+(o.y>139?3:0)
    const draw=(v,demo=false)=>top('找出得数'+rule+'的算式')+rep(6,i=>{
      const [a,b]=cards[i],on=round(v)&1<<i
      return hit('card'+i,rect(cx(i)-83,cy(i)-38,166,76,on?mint:white,13,on?green:gray,3)+txt(cx(i),cy(i)-9,expr(cards[i]),28,on?green:ink)+
        (demo?txt(cx(i),cy(i)+20,'＝ '+(a+b),23):on?line(cx(i)-26,cy(i)+20,cx(i)+26,cy(i)+20,green,4):''))
    })+txt(300,243,'绿色的卡片分在同一组',23,green)
    const insight=big?'用进位或退位算出得数，再和五十比。看加数或被减数的十位，不能代替看最终得数。':'加数不一样，和也可能相同。先算一张，再一张一张和目标数比，别漏掉调换位置的加数。'
    return {q:'下面六张卡片中，有几张的得数'+rule+'？',a:tally(aim),unit:'张',insight,
      test:['只看算式的第一个数能判断吗？','还要看算出来的数','可以'],
      steps:[['每张都先算','先看上排，再看下排。'+(big?'遇到减法要看个位够不够减。':'可以先凑成十。')],[expr(cards[0])+'＝'+(cards[0][0]+cards[0][1]),'上排第一张'+(good(cards[0])?'符合条件，标绿。':'不合条件，保持白色。')],['共 '+tally(aim)+' 张','检查所有卡片。绿色卡片的得数都'+rule+'，白色都不符合。']],
      draw:t=>draw(t<.5?0:t<1.5?aim&7:aim,t>=.5),
      lab:lab('挑卡片','点得数'+rule+'的卡片，把它们标绿。重复点同一张能撤销。',63,aim,v=>draw(v),
        v=>v===aim?'分类完成':v&~aim?'绿色里有错':'检查还有哪张',v=>v&~aim?'再算一遍 '+expr(cards.find((card,i)=>!good(card)&&v&1<<i))+'，这张要不要撤销？':v===aim?insight:'一行一行地找，别漏掉下面那排。',
        {hideRange:true,discrete:true,duration:160,begin:o=>o.y>44&&o.y<232,tap:o=>mark(o,pick(o)),move:o=>o.v0,
          replay:cards.flatMap((card,i)=>good(card)?tap(cx(i),cy(i)):[])})}
  }))

  lesson(1,'pattern-code',L,'把图形的规律换成数','找规律 摆小棒 数量 重复组 按规律接着画',
    [[[4,3]],[[3,4]],[[3,4,5]],[[4,5,3]],[[5,3,4]]],(practice,cycle)=>{
      const sides=i=>cycle[i%cycle.length],cx=i=>60+i*80,answer=sides(6),names={3:'三角形',4:'正方形',5:'五边形'}
      const shape=(i,k)=>{
        const pt=j=>[cx(i)+31*Math.cos((j*2+(k===4?.5:0))*Math.PI/k-Math.PI/2),94+31*Math.sin((j*2+(k===4?.5:0))*Math.PI/k-Math.PI/2)]
        return rep(k,j=>line(...pt(j),...pt(j+1),i%cycle.length===0?blue:green,6)+circle(...pt(j),4,ink))
      }
      const draw=(v,show=false)=>top('一条边用一根小棒')+rep(7,i=>{
        const d=cap(v-i),visible=i<6||show,x=cx(i)
        return (visible?shape(i,sides(i)):circle(x,94,33,ice,gray)+txt(x,94,'？',28))+
          rect(x-29,145,58,53,i===6?peach:ice,11)+
          (i===6?txt(x,172,show?answer:'？',27,red):fade(d,txt(x,171-11*(1-d),sides(i),28,blue)))
      })+bottom(v<5.9?'把图形和它的小棒根数一一对应':'读一读，哪几个数在反复出现？')
      const insight='一根小棒摆一条边。把图形变成一串数，找出重复的一组，再从这一组的开头接着摆。'
      return {q:'每个图形单独用小棒摆成。照这个顺序接着摆，问号处要用几根？',a:answer,unit:'根',insight,
        test:['数小棒时要数图形的什么？','边','颜色'],
        steps:[['一条边一根','先看最左边的'+names[sides(0)]+'，数它有几条边。'],[cycle.join('、')+' 一组','把图形下面的数读一遍，和图形顺序对照。'],['下一个是'+names[answer],'完整的一组重复后，下一组仍从 '+answer+' 根开始。']],
        draw:t=>draw(6*cap(t),t>1.6),lab:lab('数一数','从左向右逐个点图形，记下每个图形用了几根小棒。也可以向右拖。',6,6,v=>draw(v),
          v=>v===6?'六个都记好了':'记下 '+v+' 个数',v=>v===6?insight:'看看第一根小棒在哪儿，沿着边数一圈。',
          {begin:o=>o.y>41&&o.y<212,tap:o=>Math.abs(o.x-cx(o.v0))<41?Math.min(6,o.v0+1):o.v0,move:o=>cap((o.x-60)/80+1,6),replay:Array.from({length:6},(_,i)=>({tap:[cx(i),94]}))})}
    })
  lesson(1,'block-run',L,'每次添一列还是去一列','数量规律 递增 递减 图形找规律 方格 数列 接着摆',
    [[3,1],[2,-1],[4,1],[3,-1]],(practice,h,d)=>{
      const growing=d>0,word=growing?'添':'去',cmp=growing?'多':'少',start=growing?1:5,count=i=>start+i*d
      const draw=v=>top('前三幅照同一个规律变化')+rep(4,i=>{
        const n=i===3?v:count(i),x=32+i*140
        return rect(x-5,49,126,159,i===3?peach:ice,10,i===3?red:gray)+
          rep(5,j=>fade(n-j,rep(h,t=>rect(x+4+j*22,163-t*24,20,21,i===3?green:blue,3))))+
          txt(x+58,72,i===3?'第 4 幅':n*h+' 格',24)
      })+bottom('看看每一列有几格')
      const insight='先比相邻两幅，数一数每次变化了几格。从第一幅到第四幅，前后共变了三次。'
      const target=count(3)
      return {q:'照前三幅的规律摆好第四幅。第四幅比第一幅'+cmp+'几格？',a:3*h,unit:'格',insight,
        test:['第一幅到第四幅，一共变了几次？','3 次','4 次'],
        steps:[['看相邻两幅','每列 '+h+' 格。后一幅总比前一幅'+cmp+'一列。'],[h*count(2)+(growing?' ＋ ':' − ')+h+' ＝ '+h*target,'从第三幅接着'+word+'一列，得到第四幅。'],[h+' ＋ '+h+' ＋ '+h+' ＝ '+3*h,'从第一幅到第四幅变了三次，共'+cmp+' '+3*h+' 格。']],
        draw:t=>draw(mix(count(2),target,t)),lab:lab('接着摆','橙框里先放了第三幅的样子。点橙框的左半边去一列，点右半边添一列。',5,target,draw,
          v=>'橙框 '+v+' 列',v=>v===target?insight:v>target?'橙框里的列数多了，点左边。':'还差一列或几列，点右边添上。',
          {init:count(2),begin:o=>o.x>=433&&o.y>42&&o.y<217,tap:o=>cap(o.v0+(o.x<510?-1:1),5),move:o=>cap(o.v0+(o.x-o.x0)/30,5),replay:tap(growing?551:470,151)})}
    })

})();
