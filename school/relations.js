/* 数量关系。按建议年级提供入口，部分为拓展题型。每个模型的数值、点位、列式共用一组参数。 */
;(() => {
  'use strict';
  const blue='#343fcb', red='#e85332', ink='#222451', mint='#16866a', gold='#ffdd62', pale='#e6e8fb', cream='#fffdf6';
  const options=(choices,seed)=>{
    const k=seed%choices.length;
    return [...choices.slice(k),...choices.slice(0,k)];
  };
  const one=t=>Math.max(0,Math.min(1,t)), mix=(a,b,t)=>a+(b-a)*t;
  const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const group=(s,o=1)=>o<=0?'':`<g opacity="${one(o)}">${s}</g>`;
  const line=(x,y,X,Y,c=ink,w=3,d='')=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${d||'none'}"/>`;
  const box=(x,y,w,h,c,r=7)=>w<=0||h<=0?'':`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(w/2,h/2,r)}" fill="${c}"/>`;
  const dot=(x,y,r,c)=>r<=0?'':`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const txt=(x,y,s,c=ink,size=24)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-size="${size}" font-weight="650">${s}</text>`;
  const tag=s=>txt(300,31,s,ink,24), end=(s,t=1)=>group(txt(300,243,s,blue,25),t);
  const bead=(x,y,c,r=15)=>dot(x,y,r,c)+dot(x-r*.3,y-r*.38,r*.21,'#ffffffa6');
  const rink=(x,y,w,h,c=blue)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" stroke="${c}" stroke-width="3" stroke-dasharray="6 6" fill="none"/>`;
  const seg=(x,y,w,n,c,h=40)=>times(n,i=>box(x+i*w/n+2,y,w/n-4,h,c,5));
  const play=(label,unit,max,target,draw,hint,init=0)=>({label,unit,max,target,draw,hint,init});
  // 坐标与场景参数共用。小任务只接收手指选择的数量，讲解保留原本的逐式时间轴。
  const hot=(name,body,x,y,w,h)=>`<g data-hit="${name}">${body}${w?box(x,y,w,h,'transparent',0):''}</g>`;
  const shift=(body,x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})">${body}</g>`;
  const path=(d,c=ink,w=3,fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" fill="${fill}"/>`;
  const bound=(v,min,max)=>Math.min(max,Math.max(min,v));
  const near=(a,b)=>Math.abs(a-b)<.001;
  const peg=(x,y,c=gold)=>shift(dot(0,0,20,ink)+dot(0,0,17,c)+path('M-9 0H9M-5-5L-10 0L-5 5M5-5L10 0L5 5',ink,2.4),x,y);
  const buttonBead=(x,y,c)=>shift(dot(0,2,19,ink)+dot(0,0,18,c)+dot(0,0,13,'#ffffff33')+
    dot(-5,0,3.2,ink)+dot(5,0,3.2,ink)+line(-5,0,5,0,cream,2.1),x,y);
  const stamp=(x,y,c)=>shift(box(-18,-20,36,40,c,4)+box(-14,-16,28,32,cream,1)+
    path('M-12 12L-3-3L2 3L7-6L12 12Z',c,1,c)+dot(-7,-9,4,gold)+
    times(4,i=>dot(-18,i*9-14,2,cream)+dot(18,i*9-14,2,cream)),x,y);
  const flower=(x,y,c)=>shift(times(6,i=>dot(Math.cos(i*Math.PI/3)*10,Math.sin(i*Math.PI/3)*10,7,c))+dot(0,0,7,gold),x,y);
  const slot=(x,y,w,h,c=pale)=>box(x,y+4,w,h,'#c9cdeb',11)+box(x,y,w,h,c,11);
  const ribbon=(X,y,w,chunks,c)=>times(chunks,i=>box(X+i*w/chunks+1.5,y,w/chunks-3,36,c,5));
  function topic(id,grade,title,tags,sets,f){
    add('r-'+id,grade,'数量关系',title,tags,n=>{const args=sets[n%sets.length];return equip(id,f(...args),args);});
  }
  // 小数目的实物模型。保留每个物体，挪开后仍能追溯去向。
  [true,false].forEach(join=>topic(join?'together':'left',1,join?'两堆合起来':'拿走后还剩多少',
    join?'合并 一共 加法 两部分':'剩余 减法 部分与整体',[[5,3],[6,4],[7,2]],(u,v)=>{
      const all=u+v, w=48, start=300-(all-1)*w/2;
      const show=(p,k=0)=>tag(join?'把两种扣子串到一根线上':'把拿走的扣子放进下方的盒子')+
        line(start-21,94,start+(all-1)*w+21,94,'#c1c6e9',6)+
        group(rink(300-v*w/2-4,146,v*w+8,55,red),join?1-p:p)+
        times(u,i=>bead(start+i*w,94,blue,19))+
        times(v,i=>{
          const t=one((join?p:1-p)*v-i);
          return bead(mix(300+(i-(v-1)/2)*w,start+(u+i)*w,t),mix(174,94,t),red,19);
        })+group(rink(start-25,65,(join?all:u)*w+2,58,mint),k)+end(join?`一共 ${all} 颗`:`还剩 ${u} 颗`,k);
      return {
        q:join?`盒里有 ${u} 颗蓝扣子和 ${v} 颗红扣子，一共有几颗？`:`一串扣子有 ${all} 颗，拿走其中 ${v} 颗红扣子，还剩几颗？`,
        a:join?all:u,unit:'颗',action:join?'拖动红扣子，把两堆合在一起。':'拖动红扣子，让它们离开绳子。',
        steps:join?[[`蓝扣子 ${u} 颗`,'先数绳子上的蓝扣子。'],[`再串 ${v} 颗`,'从蓝扣子后面接着往下数。'],[`${u} ＋ ${v} ＝ ${all}（颗）`,'两部分合在一起，就是总数。']]:
          [[`原有 ${all} 颗`,'先把绳子上的扣子都数一遍。'],[`拿走 ${v} 颗`,'盒里的红扣子不再算进绳子里。'],[`${all} − ${v} ＝ ${u}（颗）`,'从总数中减去拿走的，得到剩下的。']],
        draw:x=>show(one(x),one(x-1))
      };
    }));
  topic('compare',1,'谁比谁多几颗','比较 比多少 一一对应 求差',[[7,4],[9,5],[8,6]],(a,b)=>{
    const show=(p,k=0)=>tag('一颗蓝珠配一颗红珠')+
      txt(57,90,'蓝珠',blue)+txt(57,184,'红珠',red)+
      times(a,i=>bead(123+51*i,82,blue,17))+
      times(b,i=>{
        const X=123+51*i;
        return group(line(X,107,X,151,mint,3,'4 6'),p)+bead(mix(123+51*(i+a-b),X,p),176,red,17);
      })+group(rink(98+b*51,53,51*(a-b),58,mint),k)+end(`蓝珠多 ${a-b} 颗`,k);
    return {q:`蓝珠有 ${a} 颗，红珠有 ${b} 颗。蓝珠比红珠多几颗？`,a:a-b,unit:'颗',
      steps:[[`蓝 ${a} 颗，红 ${b} 颗`,'先找出哪种珠子多。'],[`配成 ${b} 对`,'从左边对齐，一颗蓝珠配一颗红珠。'],[`${a} − ${b} ＝ ${a-b}（颗）`,'没有配对的蓝珠，就是多出来的。']],
      draw:x=>show(one(x),one(x-1)),action:'把两排珠子对齐，看哪几颗没有配上。'};
  });
  topic('more-less',1,'比一个数多几或少几','比谁多 比谁少 参照量 加减法',[[5,3],[7,-2],[6,4],[8,-2]],(a,d)=>{
    const m=d>0, b=a+d, k=Math.abs(d), w=43, z=m?'多':'少', op=m?'＋':'−';
    const show=(n,p=1,done=false)=>tag(`小文比小青${z} ${k} 枚`)+txt(68,88,'小青')+txt(68,178,'小文')+
      times(a,i=>bead(134+i*w,80,blue))+
      times(a,i=>dot(134+i*w,170,15,pale)+dot(134+i*w,170,10,cream)+group(bead(134+i*w,170,mint),n-i))+
      times(10-a,i=>group(bead(134+(a+i)*w,170,red),n-a-i))+
      group(line(134+(a-.5)*w,50,134+(a-.5)*w,196,ink,2,'4 6'),p)+end(`${done?'小文有':'试摆了'} ${Math.round(n)} 枚`);
    return {q:`小青有 ${a} 枚邮票，小文比小青${z} ${k} 枚。小文有几枚？`,a:b,unit:'枚',
      steps:[[`先摆 ${a} 枚`,'先摆得和小青一样多。'],[`再${m?'添上':'拿掉'} ${k} 枚`,`题中说的是小文${z}，所以要${m?'往后添':'从末尾拿掉'}。`],[`${a} ${op} ${k} ＝ ${b}（枚）`,'回头看一看，两排是不是正好差这么多？']],
      action:'跟着虚线，把第二排添长或缩短。',draw:x=>show(a+d*one(x),one(x-1),x>=2),
      play:play('小文的邮票','枚',10,b,n=>show(n),n=>n===a?'两排一样多。':`小文${n>a?'多':'少'} ${Math.abs(n-a)} 枚。`,a)};
  });
  function child(x,y,color,special=false){
    return box(x-15,y+6,30,26,color,11)+dot(x,y-6,16,ink)+dot(x,y-3,14,'#ffd499')+
      box(x-17,y-19,34,9,color,4)+box(x-17,y-13,40,5,color,2)+
      dot(x-5,y-3,2.1,ink)+dot(x+5,y-3,2.1,ink)+
      (special?dot(x,y+18,6,ink):'');
  }
  [false,true].forEach(rank=>topic(rank?'rank':'queue',rank?2:1,rank?'从两头数第几':'排队别漏自己',
    '排队 序数 一共 前后 位置 重复计数',[[4,3],[3,5],[5,4]],(a,b)=>{
      const all=a+b+1, w=505/all, X=i=>300+w*(i-(all-1)/2);
      function show(x){
        const p=one(x), k=one(x-1);
        return tag('队首在左　　小禾戴黄帽')+
          times(all,i=>child(X(i),125,i===a?gold:i<a?blue:red,i===a))+
          line(X(0)-15,71,X(0)-15+(X(a-(rank?0:1))-X(0)+30)*p,71,blue,5)+
          group(txt((X(0)+X(a-(rank?0:1)))/2,59,rank?`第 ${a+1} 个`:`前面 ${a} 人`,blue,22),p)+
          line(X(all-1)+15,174,X(all-1)+15-(X(all-1)-X(a+(rank?0:1))+30)*p,174,red,5)+
          group(txt((X(all-1)+X(a+(rank?0:1)))/2,202,rank?`第 ${b+1} 个`:`后面 ${b} 人`,red,22),p)+
          group(rink(X(a)-21,85,42,78,mint),k)+end(rank?'小禾算了两次，减去一次':'小禾也在队里，加上她自己',k);
      }
      return {q:rank?`小禾从前数第 ${a+1}，从后数第 ${b+1}。这队共有多少人？`:`小禾前面有 ${a} 人，后面有 ${b} 人。这队共有多少人？`,
        a:all,unit:'人',draw:show,action:'从队伍两头往中间数，看黄帽子算了几次。',
        steps:rank?[[`前数第 ${a+1}，后数第 ${b+1}`,'两个“第几”都要数到小禾。'],[`${a+1} ＋ ${b+1} ＝ ${all+1}`,'看两段线，黄帽子落在两段里。'],[`${all+1} − 1 ＝ ${all}（人）`,'减去重复算的那一次。']]:
          [[`前 ${a} 人，后 ${b} 人`,'先找到小禾。'],[`${a} ＋ ${b} ＝ ${all-1}（人）`,'前后两段都没把她数进去。'],[`${all-1} ＋ 1 ＝ ${all}（人）`,'把中间的小禾也算上。']]};
    }));
  // 分物品：按份轮流发、满一组再开下一组、余数怎样处理。
  ['share','pack','ceil','floor'].forEach((id,j)=>topic(id,2,
    ['平均分后每人有几颗','每袋装同样多，求袋数','至少用几个盒子','最多装满几盒'][j],
    ['平均分 等分除 每份','包含除 每份 分组','有余数 进一法 至少','有余数 去尾法 最多'][j],
    j<2?[[3,4,0],[4,5,0],[5,3,0]]:[[3,4,2],[4,5,1],[2,5,3]],(g,m,r)=>{
      const n=g*m+r, c=g+(r?1:0), ans=[m,g,g+1,g][j], W=510/c;
      const q=[`${n} 颗糖平均分给 ${g} 个小朋友，每人分几颗？`,`${n} 颗糖，每 ${m} 颗装一袋，可以装几袋？`,
        `每盒最多装 ${m} 颗糖，装下全部 ${n} 颗糖至少要几个盒子？`,`每盒要装 ${m} 颗，${n} 颗糖最多能装满几个盒子？`][j];
      function show(v,k=0){
        return tag(`一共 ${n} 颗糖`)+times(c,i=>group(rink(45+i*W+6,115,W-12,83,i===g?red:blue),
          !j?1:one(v-i*m)))+
          times(n,i=>{
            const col=j?Math.floor(i/m):i%g, pos=j?i%m:Math.floor(i/g);
            const X=45+(col+.5)*W+(pos%3-1)*25,Y=140+Math.floor(pos/3)*32;
            const t=one(v-i), oldX=300+(i-(n-1)/2)*Math.min(28,520/n);
            return bead(mix(oldX,X,t),mix(71,Y,t)-Math.sin(t*Math.PI)*16,i>=g*m?red:mint,10.5);
          })+end([`每人 ${m} 颗`,`装了 ${g} 袋`,`剩下 ${r} 颗还要 1 盒`,`剩下 ${r} 颗，装不满了`][j],k);
      }
      const steps=[[`共有 ${n} 颗糖`,!j?`准备 ${g} 个盘子，每人一个。`:`每 ${m} 颗放在一起。`],
        [`${n} ÷ ${j?m:g} ＝ ${j?g:m}${r?' 余 '+r:''}`,!j?'每次每人分一颗，数数分了几轮。':`一共装满 ${g} ${j===1?'袋':'盒'}。`],
        [[`${m} × ${g} ＝ ${n}（颗）`,`${g} × ${m} ＝ ${n}（颗）`,`${g} ＋ 1 ＝ ${g+1}（盒）`,`最多 ${g} 盒`][j],
          ['把每人分到的糖合起来，正好是原来的总数。','每一袋都一样多，刚好分完。','没装满的那一盒也得带走。','题目问装满几盒，最后的几颗不够一盒。'][j]]];
      return {q,a:ans,unit:['颗','袋','盒','盒'][j],steps,draw:x=>show(n*one(x),one(x-1)),action:!j?'把糖轮流发给每个小朋友。':'把糖挨个装起来，看看最后一组。',
        play:play('已分出去','颗',n,!j?g:g*m,v=>show(v),v=>!j?v===g?'每人都得到了 1 颗。':`先让每人得到 1 颗。还没分的有 ${n-v} 颗。`:v===g*m?`刚好装满 ${g} 组，还剩 ${r} 颗。`:`试试只装完整的组，桌上还剩 ${n-v} 颗。`)};
    }));
  // 倍的三种问法。把同一份当作尺子，逐组覆盖第二行。
  ['times','factor','base'].forEach((id,j)=>topic(id,3,
    ['求一个数的几倍','一个数是另一个数的几倍','已知几倍求一份'][j],
    '倍数 一倍量 几倍量 包含除 线段图',[[3,4],[4,2],[5,3],[2,5]],(b,m)=>{
      const n=b*m,a=[n,m,b][j],w=440/n;
      function show(v,k=0){
        return tag(['每组和上面一样多','一组和小禾同样多','下面是同样大的几组'][j])+
          txt(63,89,'小禾')+txt(63,176,'小米')+
          (j===2?group(txt(126+b*w/2,88,'？',blue,30),1-k):'')+
          group(times(b,i=>bead(126+w*(i+.5),81,blue,12)),j===2?k:1)+
          times(n,i=>group(bead(126+w*(i+.5),168,mint,12),j?1:one(v*b-i)))+
          times(m,i=>group(rink(126+i*b*w+3,141,b*w-6,54,blue),v-i))+
          end(`${m} 组，每组 ${b} 枚`,k);
      }
      return {
        q:[`小禾有 ${b} 枚棋子，小米的棋子是小禾的 ${m} 倍。小米有几枚？`,`小米有 ${n} 枚棋子，小禾有 ${b} 枚。小米的棋子是小禾的几倍？`,
        `小米有 ${n} 枚棋子，是小禾的 ${m} 倍。小禾有几枚？`][j],a,unit:j===1?'倍':'枚',
        steps:[ [j===2?`一共 ${n} 枚`:`一份 ${b} 枚`,'小禾有的棋子，就是一份。'],
          [j===1?`每 ${b} 枚圈一组`:`小米有 ${m} 份`,j===2?'把小米的棋子按倍数平均分。':'让每一组都和小禾的棋子一样多。'],
          [[`${b} × ${m} ＝ ${n}（枚）`,`${n} ÷ ${b} ＝ ${m}`,`${n} ÷ ${m} ＝ ${b}（枚）`][j],
            ['把几份合起来就得到了总数。','圈出了几组，就是几倍。倍数没有单位。','一组的枚数就是小禾的棋子数。'][j]]],
        action:'用一份的长度，在第二排从左往右圈。',draw:x=>show(m*one(x),one(x-1)),
        play:j===2?undefined:play('已圈出','组',m,m,v=>show(v),v=>v===m?`一共 ${m} 组，每组 ${b} 枚。`:
          j===1?'照上面一组的个数，圈完下面的棋子。':`试着摆出 ${m} 组同样多的棋子。`)};
    }));
  function boxes(v,max,each,unit,symbol='本',highlight=false){
    const w=494/max;
    return times(max,i=>{
      const cx=53+w*(i+.5);
      const art=symbol==='盒'?(each==='？'?box(cx-21,92,42,32,blue)+txt(cx,116,'？',cream,22):times(each,j=>line(cx+(j-(each-1)/2)*9,93,cx+(j-(each-1)/2)*9,121,[blue,red,mint][j%3],6))):
        box(cx-w*.31,88,w*.62,37,i%2?mint:blue,6)+box(cx-w*.31+5,114,w*.62-6,7,cream,2);
      return group(box(cx-w*.44,74,w*.88,102,highlight&&i===0?gold:pale,10)+
        art+txt(cx,157,each+unit,ink,21),v-i);
    })+txt(300,208,v?Math.floor(v)+symbol:'',ink,22);
  }
  ['price','cost','count'].forEach((id,j)=>topic(id,4,['求单价','求总价','求购买数量'][j],
    '购物 单价 数量 总价 乘除法 价格',[[4,3],[6,5],[3,2],[5,4]],(p,m)=>{
      const total=p*m, a=[p,total,m][j], unit=j===2?'本':'元';
      const draw=x=>{
        const w=490/m,reveal=one(x-1);
        const header=[`${m} 本共 ${total} 元`,`每本 ${p} 元，买 ${m} 本`,`带了 ${total} 元，每本 ${p} 元`][j];
        const summary=[`把 ${total} 元平均分给 ${m} 本`,`${m} 本要付 ${m} 份 ${p} 元`,`每 ${p} 元能买 1 本`][j];
        return tag(header)+line(55,166,545,166,'#ba8154',6)+
          group(box(55,179,490,27,gold,4)+txt(300,201,`共 ${total} 元`,ink,21),j===1?0:1-one(4*x))+
          times(m,i=>{
            const cx=55+(i+.5)*w,shown=j===1?one(1+x*(m-1)-i):one(x*m-i);
            const price=j===0&&x<2?'？':p;
            return group(box(cx-30,57,60,69,i%2?mint:blue)+box(cx-24,65,48,16,cream,2)+
                box(cx-22,114,51,6,cream,2),j===0?1:shown)+
              group(txt(cx,154,`${price} 元`,ink,22),shown)+
              group(box(55+i*w+2,179,w-4,27,gold,4),shown);
          })+
          group(rink(51,52,(j===0?w:490)+8,161,red),reveal)+
          end(x===2?[`每本 ${p} 元`,`共花 ${total} 元`,`正好买 ${m} 本`][j]:summary);
      };
      return {q:[`${m} 本同样的练习本一共 ${total} 元，每本多少钱？`,
          `练习本每本 ${p} 元。买 ${m} 本一共要花多少钱？`,`练习本每本 ${p} 元，${total} 元正好能买几本？`][j],
        a,unit,steps:[[[`${m} 本共 ${total} 元`,`每本 ${p} 元，买 ${m} 本`,`共 ${total} 元，每本 ${p} 元`][j],'一本的钱叫单价，买了几本是数量，合起来的钱叫总价。'],
          [['单价 ＝ 总价 ÷ 数量','总价 ＝ 单价 × 数量','数量 ＝ 总价 ÷ 单价'][j],
            ['把总钱数平均分给每一本。','有几本，就要付几份同样多的钱。','看总钱数里有几个这样的单价。'][j]],
          [[`${total} ÷ ${m} ＝ ${p}（元）`,`${p} × ${m} ＝ ${total}（元）`,`${total} ÷ ${p} ＝ ${m}（本）`][j],`核对一下，${m} 本书刚好花 ${total} 元。`]],
        draw,action:!j?'把总价平分给每一本。':'摆上练习本，让每本都对着自己的价钱。',
        play:j?play('买几本','本',7,m,v=>tag(`每本 ${p} 元`)+boxes(v,7,p,'元')+end(`共花 ${v*p} 元`),
          v=>j===2?`试着刚好用完 ${total} 元。`:`照题目摆出 ${m} 本，看看总价怎么变。`):undefined};
    }));
  topic('unitary',3,'先求一份再求几份','归一 每份 单一量 乘除两步',[[3,4,5],[4,6,3],[2,5,6]],(m,b,k)=>{
    const total=m*b, a=k*b;
    return {q:`${m} 盒同样的彩笔共有 ${total} 支。照这样，${k} 盒有多少支？`,a,unit:'支',
      steps:[[`${m} 盒共 ${total} 支`,'盒数变了，每盒的支数不变。'],[`${total} ÷ ${m} ＝ ${b}（支）`,'先把原来的总支数平均分开，留下一盒。'],[`${b} × ${k} ＝ ${a}（支）`,`再摆出 ${k} 份同样多的彩笔。`]],
      draw:x=>tag('每盒的支数不变')+boxes(x<1?mix(m,1,x):mix(1,k,x-1),Math.max(m,k),x<1?'？':b,'支','盒',true)+
        end(x===0?`共 ${total} 支`:x<2?'先找一盒':`共 ${a} 支`),
      action:'先缩到一盒，再把同样的一盒复制几次。'};
  });
  topic('fixed-total',3,'总量不变再分组','归总 两步问题 份数 装箱',[[3,4,2],[4,5,2],[4,6,3]],(m,b,k)=>{
    const n=m*b,a=n/k,W=480/n;
    const show=(v,k2)=>tag('同一批橘子，换一种装法')+times(n,i=>bead(60+(i+.5)*W,120,red,Math.min(13,W*.38)))+
      times(m,i=>group(rink(60+i*b*W+2,85,b*W-4,70,blue),1-v))+
      times(a,i=>group(rink(60+i*k*W+2,85,k*W-4,70,mint),k2*a-i))+
      txt(300,193,k2>0?`每袋 ${k} 个`:v===1?`一共 ${n} 个`:`${m} 袋，每袋 ${b} 个`)+end(`重新装成 ${a} 袋`,k2);
    return {q:`橘子每袋装 ${b} 个，正好装 ${m} 袋。改成每袋装 ${k} 个，可以装几袋？`,a,unit:'袋',
      steps:[[`${m} 袋，每袋 ${b} 个`,'换装法不会改变橘子的总个数。'],[`${b} × ${m} ＝ ${n}（个）`,'先拆掉原来的袋子，算出总数。'],[`${n} ÷ ${k} ＝ ${a}（袋）`,`重新每 ${k} 个圈一袋。`]],
      draw:x=>show(one(x),one(x-1)),action:'拆掉原来的分组，再用新袋子圈一遍。'};
  });
  // 用长度表示数量。和差先截掉多的一段，和倍与差倍把总量或差额化成同样长的份。
  ['sum-diff','sum-times','diff-times'].forEach((id,j)=>topic(id,4,
    ['和差问题','和倍问题','差倍问题'][j],'线段图 和差倍 求较小数 拓展',
    [[8,3,4],[6,4,2],[9,5,6]],(b,m,d)=>{
      const high=j?b*m:b+d, gap=high-b, sum=high+b, p=425/high, w=p*b;
      const q=[`甲、乙两班一共借了 ${sum} 本书。甲班比乙班多借 ${gap} 本。乙班借了几本？`,
        `甲、乙两班一共借了 ${sum} 本书。甲班借的本数是乙班的 ${m} 倍。乙班借了几本？`,
        `甲班比乙班多借 ${gap} 本书，借的本数是乙班的 ${m} 倍。乙班借了几本？`][j];
      function draw(x){
        const k=one(x), l=one(x-1), X=119;
        let pic=tag(j===2?`两班相差 ${gap} 本`:`两班一共 ${sum} 本`)+
          txt(60,95,'乙班')+txt(60,180,'甲班')+
          box(X,68,w,39,blue)+box(X,153,w,39,blue)+
          line(X+w,54,X+w,201,ink,2,'5 7')+
          txt(X+w/2,96,l===1?b:'？',cream,24);
        if(!j){
          pic+=box(X+w+4,153-31*k,425-w-4,39,red)+txt(X+w+(425-w)/2+2,180-31*k,gap,cream,23)+
            group(rink(X-6,61,w+11,139,mint),k);
        }else{
          pic+=times(m-1,i=>box(X+w*(1+i)+4*k,153,w-4*k,39,red))+
            group(j===1?rink(X-6,60,437,140,mint):rink(X+w+1,144,w*(m-1)+6,57,mint),k);
        }
        return pic+end([ `剪去 ${gap} 本，剩下两份一样多`,`${sum} 本对应 ${m+1} 份`,`${gap} 本对应 ${m-1} 份`][j],k);
      }
      return {q,a:b,unit:'本',steps:[['乙班看作 1 份',j?`甲班就有同样长的 ${m} 份。`:'把两条线段的左端对齐。'],
        [[`${sum} − ${gap} ＝ ${2*b}（本）`,`${m} ＋ 1 ＝ ${m+1}（份）`,`${m} − 1 ＝ ${m-1}（份）`][j],
          ['先把甲班多的那一截剪去。','合起来的本数，对应两班份数的和。','多出来的本数，只对应两班相差的份数。'][j]],
        [[`${2*b} ÷ 2 ＝ ${b}（本）`,`${sum} ÷ ${m+1} ＝ ${b}（本）`,`${gap} ÷ ${m-1} ＝ ${b}（本）`][j],'平均分成同样的份，一份就是乙班借的本数。']],
        action:['剪去多出来的部分，看看剩下几份。','圈出两班合起来的份数。','把两班相同的部分对齐，圈出差。'][j],draw};
    }));
  function toy(X,Y,col,dir=1,travel=0){
    const angle=travel/8;
    const wheels=[-18,18].map(dx=>dot(dx,4,9,ink)+dot(dx,4,5,cream)+
      line(dx-4*Math.cos(angle),4-4*Math.sin(angle),dx+4*Math.cos(angle),4+4*Math.sin(angle),ink,2.5)).join('');
    return `<g transform="translate(${X} ${Y}) scale(${dir} 1)">`+
      box(-32,11,64,5,'#22245122',2)+
      `<path d="M-32 3V-14Q-32-18-28-18L-23-28Q-21-32-16-32H5Q9-32 12-28L21-17L29-15Q33-14 33-9V3Z" fill="${col}" stroke="${ink}" stroke-width="2.5"/>`+
      box(-20,-27,15,10,cream,2)+'<path d="M0-27H6L15-17H0Z" fill="#fffdf6"/>'+
      line(23,-9,31,-9,gold,4)+line(-30,-9,-26,-9,cream,3)+wheels+'</g>';
  }
  ['distance','speed','time'].forEach((id,j)=>topic(id,4,['路程有多远','每秒走多远','需要几秒'][j],
    '行程 路程 速度 时间 匀速',[[3,5],[4,6],[2,4],[5,3]],(v,t)=>{
      const s=v*t,a=[s,v,t][j],unit=['米','米/秒','秒'][j];
      function show(u,k=0,trial=false){
        const span=trial?8:t, w=480/span, z=60+u*w;
        const summary=trial?`${u} 秒走了 ${v*u} 米`:k===1?[`全程 ${s} 米`,`每秒 ${v} 米`,`用了 ${t} 秒`][j]:
          [`每段 ${v} 米，一共 ${t} 段`,`全程 ${s} 米，平均分成 ${t} 段`,`全程 ${s} 米，每 ${v} 米一段`][j];
        return tag([`每秒 ${v} 米，共 ${t} 秒`,`${t} 秒走 ${s} 米`,`全程 ${s} 米，每秒 ${v} 米`][j])+
          line(60,135,540,135,pale,12)+line(60,135,z,135,mint,12)+
          times(span+1,i=>group(line(60+i*w,126,60+i*w,151,ink,3),i===0||trial?1:one(u-i+1)))+
          toy(z,114,blue,1,z-60)+
          times(span,i=>{
            const shown=one(u-i),cx=60+(i+.5)*w;
            return group(line(cx-w/2+4,160,cx+w/2-4,160,blue,4)+
              txt(cx,192,j===1&&k<1?'？米':`${v} 米`,blue,21),shown);
          })+
          group(rink(57,151,j===1?w+6:486,54,red),k)+end(summary);
      }
      return {q:'玩具车匀速行驶，'+[`每秒走 ${v} 米，${t} 秒走多少米？`,`${t} 秒走 ${s} 米。平均每秒走多少米？`,`每秒走 ${v} 米，走 ${s} 米要几秒？`][j],
        a,unit,steps:[[[`每秒 ${v} 米，共 ${t} 秒`,`${t} 秒走 ${s} 米`,`每秒 ${v} 米，共 ${s} 米`][j],'匀速行驶，每过一秒走同样长的一段。'],
          [['路程 ＝ 速度 × 时间','速度 ＝ 路程 ÷ 时间','时间 ＝ 路程 ÷ 速度'][j],
            [`车子开了 ${t} 秒，有 ${t} 段一样长的路。`,`把全程平均分成 ${t} 段。`,`每 ${v} 米做个记号，一段就是一秒。`][j]],
          [[`${v} × ${t} ＝ ${s}（米）`,`${s} ÷ ${t} ＝ ${v}（米/秒）`,`${s} ÷ ${v} ＝ ${t}（秒）`][j],'把速度和时间相乘，能还原全程。']],
        action:'让小车向前走，每过一秒留一个记号。',draw:x=>show(t*one(x),one(x-1)),
        play:j===1?undefined:play('小车行驶','秒',8,t,vv=>show(vv,1,true),vv=>j===2?`试着刚好走到 ${s} 米。`:`试试开到第 ${t} 秒。`)};
    }));
  [false,true].forEach(chase=>topic(chase?'catch':'meet',4,chase?'同向追及':'相向相遇',
    '行程问题 速度和 速度差 距离 拓展',[[3,1,24],[5,2,21],[4,2,30]],(a,b,s)=>{
      const speed=chase?a-b:a+b,t=s/speed, max=t+2, d=chase?1:-1;
      function show(v,k=0){
        const w=454/(Math.max(s,max*a,s+d*b*max)), A=73+a*w*v,B=73+(s+d*b*v)*w;
        const left=Math.abs(s-speed*v), gap=left<1e-7?0:Math.max(.1,Math.round(left*10)/10);
        return tag(`蓝车每秒 ${a} 米　红车每秒 ${b} 米`)+
          line(73,104,527,104,pale,9)+line(73,181,527,181,pale,9)+
          line(73,104,A,104,blue,9)+line(73+s*w,181,B,181,red,9)+
          line(A,104,A,202,blue,2,'5 5')+line(B,181,B,202,red,2,'5 5')+
          toy(A,85,blue,1,A-73)+toy(B,162,red,d,b*w*v)+
          line(Math.min(A,B),200,Math.max(A,B),200,ink,4)+dot(A,200,5,blue)+dot(B,200,5,red)+
          group(dot(A,200,10,mint),k)+end(gap===0?`第 ${t} 秒，正好${chase?'追上':'相遇'}！`:`现在相距 ${gap} 米`);
      }
      return {q:`两车相距 ${s} 米，同时沿直道${chase?'向右出发，蓝车在后':'相向出发'}。蓝车每秒 ${a} 米，红车每秒 ${b} 米。几秒后${chase?'蓝车追上红车':'两车相遇'}？`,
        a:t,unit:'秒',steps:[[`起初相距 ${s} 米`,chase?'两车同向，前面的红车也在跑。':'两车都朝对方开。'],
          [`${a} ${chase?'−':'＋'} ${b} ＝ ${speed}（米/秒）`,chase?'同向走，红车也往前走。蓝车多走的部分才让间距缩短。':'相向走，两车各走一段，两段合起来就是间距缩短的长度。'],
          [`${s} ÷ ${speed} ＝ ${t}（秒）`,`每秒缩短 ${speed} 米。起初的 ${s} 米里有几个 ${speed} 米，就要走几秒。`]],
        draw:x=>show(x<=1?x:mix(1,t,x-1),one(x-1)),action:'先走一秒，再看两条虚线何时重合。',
        play:play('出发后','秒',max,t,v=>show(v,v===t?1:0),v=>v===t?'两辆车到达同一位置！':v<t?'让两车的虚线重合。':'已经错过了，往回拖。')};
    }));
  function sapling(x,y,p){
    return group(line(x,y,x,y-44*p,'#945c32',7)+dot(x,y-50*p,18*p,mint)+dot(x-4,y-57*p,8*p,'#7fc898'),p);
  }
  topic('trees',5,'直路两端怎么栽','植树问题 间隔 两端都栽 一端栽 两端不栽 拓展',
    [[6,4,2],[7,5,0],[5,6,1],[7,3,2],[6,6,0],[8,4,1]],(n,g,h)=>{
      const s=n*g, a=n-1+h, w=472/n, mode=['两端都不栽','只在左端栽，右端不栽','两端都栽'][h];
      function draw(x){
        const p=one(x),k=one(x-1);
        return tag(mode)+line(64,141,536,141,pale,9)+
          times(n,i=>group(box(67+i*w,157,w-6,36,i%2?blue:mint,5)+txt(64+(i+.5)*w,183,i+1,cream,22),n*p-i))+
          times(n+1,i=>{
            const X=64+i*w, planted=(i!==0||h>0)&&(i!==n||h===2);
            return dot(X,141,6,ink)+(planted?sapling(X,132,k):group(txt(X,112,'×',red,28),k));
          })+end(k===1?`${n} 段，栽 ${a} 棵`:`全长 ${s} 米，每段 ${g} 米`);
      }
      return {q:`小路长 ${s} 米，在一侧每隔 ${g} 米栽一棵树，${mode}。共栽几棵？`,a,unit:'棵',
        steps:[[`每隔 ${g} 米`,'先从左端起，把路分成同样长的段。'],[`${s} ÷ ${g} ＝ ${n}（段）`,'数一数下面的色块。除出来的是间隔数。'],
          [[`${n} − 1 ＝ ${a}（棵）`,`${n} 段栽 ${n} 棵`,`${n} ＋ 1 ＝ ${a}（棵）`][h],
            ['只栽中间的点，比间隔少一个。','每段只取左端的点，正好一段一棵。','每段左端各栽一棵，还要加上最后的右端。'][h]]],
        draw,action:'先数下面的间隔，再看看哪些点要栽树。'};
    });
  topic('circle-trees',5,'围成一圈有几个间隔','封闭植树 环形 首尾重合 间隔 拓展',[[8,5],[6,4],[10,3]],(n,g)=>{
    const s=n*g;
    function draw(x){
      const p=one(x),k=one(x-1),A=i=>Math.PI*2*i/n-Math.PI/2;
      const X=i=>300+74*Math.cos(A(i)),Y=i=>130+74*Math.sin(A(i));
      return tag('从黄点出发，走一圈回到原地')+
        `<ellipse cx="300" cy="130" rx="74" ry="74" fill="none" stroke="${pale}" stroke-width="13"/>`+
        times(n,i=>group(`<path d="M${X(i)} ${Y(i)} A74 74 0 0 1 ${X(i+1)} ${Y(i+1)}" fill="none" stroke="${i%2?mint:blue}" stroke-width="10"/>`,n*p-i))+
        times(n,i=>group(bead(X(i),Y(i),i?red:gold,13),i?n*k-i+1:1))+
        txt(300,137,k===1?`${n} 盏灯`:`周长${s}米`,ink,21)+end('最后一个点和起点重合',k);
    }
    return {q:`沿周长 ${s} 米的环形步道等距安装地灯，灯与灯相隔 ${g} 米。共装几盏？`,a:n,unit:'盏',
      steps:[[`一圈 ${s} 米`,'在起点亮起第一盏灯。'],[`${s} ÷ ${g} ＝ ${n}（段）`,'沿环道走完最后一段时，又回到了起点。'],[`${n} 段装 ${n} 盏`,'每段起点有一盏。终点的灯已经数过了。']],
      action:'沿着环道画一圈，让首尾共用一盏灯。',draw};
    });
  topic('letter',5,'用字母表示数量','用字母表示数 代入求值 关系式',[[4,3],[3,6],[5,2]],(a,b)=>{
    const n=a*b;
    return {q:`每盒有 a 支铅笔，${b} 盒一共有 ${b}a 支。当 a ＝ ${a} 时，共有几支？`,a:n,unit:'支',
      steps:[[`${b} × a ＝ ${b}a`,`这 ${b} 盒的每一盒都有 a 支。`],[`a ＝ ${a}`,'把每一处的 a 都换成同一个数。'],[`${b} × ${a} ＝ ${n}（支）`,'数字与数字相乘时，乘号得写出来。']],
      draw:x=>tag(`${b}a 表示 ${b} 个 a 相加`)+times(b,i=>{
        const X=300+(i-(b-1)/2)*83,t=one(x*b-i);
        return box(X-36,64,72,109,pale)+box(X-29,76,58,84,blue)+
          group(txt(X,128,'a',cream,31),1-2*t)+group(txt(X,128,a,gold,31),2*t-1);
      })+end(`共 ${n} 支`,x-1),action:'逐个把盒子上的字母换成给出的数。'};
    });
  [false,true].forEach(two=>topic(two?'equation-two':'equation',5,two?'列方程解两步问题':'等式两边同时减',
    '等量关系 解方程 天平 等式的性质 未知数',[[3,4,2],[4,5,3],[2,6,4]],(m,b,d)=>{
      const g=two?m:1,s=g*b+d;
      function show(x){
        const k=one(x-1),split=one((x-1)*2),lift=one(1.6*x-.6);
        return tag(x<1?`${two?m:''}x ＋ ${d} ＝ ${s}`:x<2?`${two?m:''}x ＝ ${s-d}`:`x ＝ ${b}`)+
          line(70,167,530,167,ink,7)+dot(300,167,13,gold)+line(300,181,300,205,ink,7)+box(259,200,82,9,ink)+
          group(box(434-24*g,119,48*g,43,mint)+txt(434,149,x<.2?s:s-d,cream,25),1-2*split)+
          times(g,i=>{
            const l=166+(i-(g-1)/2)*50,r=l+268;
            return group(box(l-22,119,44,43,blue)+txt(l,149,'x',cream,27)+
              group(box(r-22,119,44,43,mint)+txt(r,149,b,cream,25),2*split-1),i?1-one(k*2-1):1);
          })+[166,434].map((X,i)=>group(box(X-37,63-15*lift,74,43,red)+txt(X,93-15*lift,'＋'+d,cream),i?(x>=.2?1-lift:0):1-lift)).join('')+
          end(x===0?'两边表示同样多的弹珠':x<1?'两边同时拿掉红色部分':two?'左右再平均分成同样多份':'只剩一个未知数');
      }
      return {q:two?`${g} 袋弹珠，每袋一样多。再加上散装的 ${d} 颗，共有 ${s} 颗。每袋有几颗？`:`一袋弹珠和散装的 ${d} 颗合起来共有 ${s} 颗。袋里有几颗？`,a:b,unit:'颗',
        steps:[[`${two?m:''}x ＋ ${d} ＝ ${s}`,'设每袋有 x 颗，两边表示的总数相同。'],
          [`${two?m:''}x ＝ ${s} − ${d} ＝ ${s-d}`,'两边都拿掉相同的散珠，天平仍然平衡。'],
          [two?`x ＝ ${s-d} ÷ ${g} ＝ ${b}`:`${b} ＋ ${d} ＝ ${s}`,two?`两边同时除以 ${g}，只看一袋。`:'把解代回去，看看总数是否相同。']],
        draw:show,action:'左右两边一起操作，保持天平平衡。',
        play:play('每袋装','颗',9,b,v=>{
          const total=g*v+d,tilt=43*(s-total)/Math.max(s,g*9+d-s);
          return tag(`左边 ${g} 袋加 ${d} 颗　右边 ${s} 颗`)+
            line(300,146,300,204,ink,8)+box(260,200,80,9,ink)+
            line(91,146-tilt,509,146+tilt,ink,7)+dot(300,146,12,gold)+
            [total,s].map((z,i)=>{
              const X=i?481:119,Y=146+(i?tilt:-tilt);
              return line(X-49,Y,X+49,Y,ink,5)+box(X-46,Y-52,92,48,i?mint:blue)+txt(X,Y-19,z+' 颗',cream);
            }).join('')+end(total===s?'天平平衡了':total>s?'左边重了':'右边重了');
        },v=>v===b?'两边一样多了。':'调一调每袋的颗数，让天平平衡。')};
    }));
  // 比、比例和比例尺。用相同的方格表示一个单位，两个量可以同时放大。
  topic('ratio',6,'化成最简单的整数比','比的基本性质 最大公因数 化简比',[[2,3,4],[3,5,3],[4,5,2]],(a,b,g)=>{
    const m=a*g,n=b*g,w=412/n,ans=a+'∶'+b;
    function draw(x){
      const p=one(x),k=one(x-1);
      return tag(`蓝珠和红珠的个数比是 ${m} ∶ ${n}`)+[a,b].map((z,j)=>{
        const y=84+j*86;
        return times(z*g,i=>bead(96+(i+.5)*w,y,j?red:blue,Math.min(w*.31,14)))+
          times(z,i=>group(rink(96+i*g*w+2,y-25,g*w-4,50,mint),p*z-i))+
          group(txt(551,y+8,z+'组'),k);
      }).join('')+end(`最简比　${ans}`,k);
    }
    return {q:`蓝珠有 ${m} 颗，红珠有 ${n} 颗。蓝珠与红珠的个数比化成最简单的整数比是多少？`,a:ans,unit:'',
      choices:options([ans,b+'∶'+a,m+'∶'+n,a+'∶'+(b+1)],a),
      steps:[[`${m} ∶ ${n}`,'先确定顺序，蓝珠在前，红珠在后。'],[`最大公因数是 ${g}`,`两排都每 ${g} 颗圈成一组。`],[`${m} ∶ ${n} ＝ ${ans}`,'比的前项和后项同时除以最大公因数，比值不变。']],
      draw,action:'两排用同样大小的圈，数一数组数。'};
    });
  topic('allocate',6,'按比分配','比 总份数 一份量 按比例分配',[[2,3,6],[3,4,5],[5,3,4]],(a,b,g)=>{
    const m=a+b,n=m*g,w=470/m;
    const show=(v,p,k)=>tag(`共 ${n} 朵　　红花 ∶ 蓝花 ＝ ${a} ∶ ${b}`)+
      box(65,91,470,67,pale)+times(m,i=>group(box(67+i*w,91,w-4,67,i<v?red:blue)+group(txt(65+(i+.5)*w,133,g,cream,25),k),p*m-i))+
      group(rink(64,83,v*w+2,83,ink),v&&p)+end(`红花 ${v*g} 朵　蓝花 ${(m-v)*g} 朵`,k);
    return {q:`红花和蓝花共 ${n} 朵，数量比是 ${a}∶${b}。红花有多少朵？`,a:a*g,unit:'朵',
      steps:[[`${a} ＋ ${b} ＝ ${m}（份）`,'先确定两种花一共有几份。'],[`${n} ÷ ${m} ＝ ${g}（朵）`,'总数要平均分给所有份。'],[`${g} × ${a} ＝ ${a*g}（朵）`,`只取红花的 ${a} 份。`]],
      draw:x=>show(a,1,0)+times(m,i=>group(txt(65+(i+.5)*w,133,g,cream,25),x*m-i))+
        group(line(65,175,65+a*w*one(x-1),175,red,5),x-1)+
        end(x===2?`红花 ${a*g} 朵　蓝花 ${b*g} 朵`:x>=1?`${m} 份平均分，每份 ${g} 朵`:`红花 ${a} 份，蓝花 ${b} 份`),
      action:'把总数分成相等的份，找出红花占的部分。',
      play:play('红花占','份',m,a,v=>show(v,1,0),v=>`红花占 ${v} 份，蓝花占 ${m-v} 份，试试配出题中的比。`)};
    });
  topic('solve-ratio',6,'解比例','比例的基本性质 内项 外项 交叉相乘',[[2,3,4],[3,5,3],[5,6,2]],(a,b,g)=>{
    const m=b*g,n=a*g;
    function draw(x){
      const p=one(x),k=one(x-1);
      return tag(x===0?'两个比相等':'蓝色是外项，红色是内项')+group(line(124,109,474,109,blue,6),p)+
        group(line(230,166,370,166,red,6),p)+
        [a,'∶',b,'＝',k===1?n:'x','∶',m].map((z,i)=>{
          const shift=([0,6].includes(i)?-1:[2,4].includes(i)?1:0);
          const X=[124,177,230,300,370,421,474][i],Y=137+shift*28*p;
          return (shift?dot(X,Y,24,shift<0?blue:red):'')+txt(X,Y+9,z,shift?cream:ink,26);
        }).join('')+end(k===1?`${b} × ${n} ＝ ${a} × ${m} ＝ ${a*m}`:`内项积 ＝ 外项积　${b}x ＝ ${a} × ${m}`,p);
    }
    return {q:`已知 ${a}∶${b} ＝ x∶${m}，求 x 的值。`,a:n,unit:'',
      steps:[[`${a} ∶ ${b} ＝ x ∶ ${m}`,'两个比相等才叫比例。两头的是外项，靠近等号的是内项。'],[`${b}x ＝ ${a} × ${m} ＝ ${a*m}`,'两个内项的积等于两个外项的积。'],[`x ＝ ${a*m} ÷ ${b} ＝ ${n}`,'两边除以和 x 相乘的数。']],
      action:'把两头的外项提起来，中间的内项放在一起。',draw};
    });
  [false,true].forEach(inverse=>topic(inverse?'inverse':'direct',6,inverse?'反比例看乘积':'正比例看比值',
    '正比例 反比例 对应量 乘积 比值 比例应用',inverse?[[3,8,6],[4,9,6],[2,12,8]]:[[3,4,5],[4,5,6],[2,3,4]],(m,v,k)=>{
      const a=inverse?m*v/k:k*v,total=m*v;
      function compare(x){
        const progress=one(x),check=one(x-1),qty=m+(k-m)*progress,each=inverse?a:v;
        const relation=inverse?'人数 × 每人张数 ＝ 总张数':'总张数 ÷ 包数 ＝ 每包张数';
        const row=(y,num,part,from)=>{
          const w=442/Math.max(m,k);
          return txt(71,y+32,from?'原来':'现在',ink,23)+times(k,i=>{
            const cx=137+(i+.5)*w,paint=one(num-i);
            const value=from||x===2||!inverse?part:'？';
            return group(box(cx-w/2+2,y,w-4,46,from?blue:mint)+txt(cx,y+31,value,cream,23),paint);
          });
        };
        const keep=inverse?`共 ${total} 张，全部平分`:`每包 ${v} 张，包包一样多`;
        return tag(x===0?(inverse?`${m} 人平分，每人 ${v} 张`:`${m} 包一共 ${total} 张`):keep)+
          row(56,m,inverse||x>0?v:'？',true)+
          group(row(139,qty,each,false),one(x*4))+
          group(rink(132,133,452,59,red),check)+
          end(x===2?(inverse?`${k} × ${a} ＝ ${total}，总张数没变`:`${a} ÷ ${k} ＝ ${v}，每包张数没变`):relation);
      }
      return {q:inverse?`一批贴纸，${m} 人平均分，每人 ${v} 张。改由 ${k} 人平均分，每人几张？`:
          `${m} 包同样的贴纸共有 ${total} 张。照这样，${k} 包共有几张？`,
        a,unit:'张',steps:inverse?[[`${m} × ${v} ＝ ${total}（张）`,'人数和每人张数的乘积不变。'],[`${k}x ＝ ${total}`,`设现在每人分 x 张。${k} 人正好分完，总张数还是 ${total} 张。`],[`x ＝ ${total} ÷ ${k} ＝ ${a}`,'用总张数除以现在的人数。']]:
          [[`${total} ÷ ${m} ＝ ${v}（张）`,'总张数与包数的比值不变。'],[`x ÷ ${k} ＝ ${v}`,`设现在一共有 x 张。${k} 包平均分，每包仍有 ${v} 张。`],[`x ＝ ${v} × ${k} ＝ ${a}`,'用每包的张数乘现在的包数。']],
        draw:compare,action:inverse?'增加人数，观察每人分到的贴纸。':'增加包数，观察总张数怎样变化。',
        play:inverse?undefined:play('买几包','包',8,k,u=>tag(`每包 ${v} 张`)+boxes(u,8,v,'张','包')+end(`共 ${u*v} 张`),u=>u===k?'总张数与包数的比值没有变。':`调到 ${k} 包，看总张数怎样变化。`,m)};
    }));
  topic('scale',6,'从地图量出实际距离','比例尺 图上距离 实际距离 单位换算',[[5,2],[3,5],[6,3]],(m,d)=>{
    const scale=d*100000,a=d*m;
    function show(v,k=0){
      return tag(`比例尺 1 ∶ ${scale}`)+box(59,63,482,52,gold)+
        times(9,i=>line(60+60*i,63,60+60*i,80,ink,3)+txt(60+60*i,106,i,ink,21))+
        line(60,139,60+v*60,139,blue,9)+dot(60,139,8,ink)+dot(60+v*60,139,8,ink)+
        times(8,i=>group(box(62+i*60,162,56,34,mint,3)+txt(90+i*60,187,d,cream,22),one(v-i)*k))+
        end(k===1?`实际 ${Math.round(v*d)} 千米`:`图上 ${v} 厘米`);
    }
    return {q:`地图比例尺为 1∶${scale}，两地在图上相距 ${m} 厘米。实际距离是多少千米？`,a,unit:'千米',
      steps:[[`1 厘米对应 ${scale} 厘米`,'比例尺的前后两项用相同的单位。'],[`${scale} 厘米 ＝ ${d} 千米`,'每十万厘米就是一千米。'],[`${d} × ${m} ＝ ${a}（千米）`,'图上有几厘米，实际就有几份这样长的距离。']],
      draw:x=>show(m,one(x-1))+group(rink(54,120,72,34,red),one(x)*(1-one(x-1))),action:'用尺子量出图上距离，再把每厘米换成实际距离。',
      play:play('量出的长度','厘米',8,m,v=>show(v,1),v=>`把蓝线拉到刻度 ${m}。`)};
    });
  [false,true].forEach(back=>topic(back?'fraction-whole':'fraction-part',6,back?'已知几分之几求总数':'一个数的几分之几',
    '分数应用 单位1 分率 具体量 分数乘除法',[[3,5,6],[2,3,8],[3,4,7],[4,7,5]],(a,b,z)=>{
      const n=b*z,p=a*z;
      function show(x){
        const k=one(x),r=one(x-1),w=474/b;
        return tag(`红色占全部的 ${a}/${b}`)+box(63,96,474,54,pale)+
          times(b,i=>group(box(65+i*w,96,w-4,54,i<a?red:blue)+txt(63+w*(i+.5),132,z,cream,25),k*b-i))+
          group(txt(63+a*w/2,76,`${p} 颗`,red),back?1:r)+
          line(63,164,537,164,ink,3)+line(63,156,63,172)+line(537,156,537,172)+
          txt(300,203,back&&r<1?'一共有多少颗？':`共 ${n} 颗`)+
          end(`每份 ${z} 颗`,k);
      }
      return {q:back?`红珠有 ${p} 颗，占所有珠子的 ${a}/${b}。一共有几颗珠子？`:
        `盒中共有 ${n} 颗珠子，红珠占其中的 ${a}/${b}。红珠有几颗？`,a:back?n:p,unit:'颗',
        steps:[[back?`${a} 份是 ${p} 颗`:`${b} 份是 ${n} 颗`,'把全部看成单位“1”，分母表示平均分成几份。'],
          [back?`${p} ÷ ${a} ＝ ${z}（颗）`:`${n} ÷ ${b} ＝ ${z}（颗）`,'从已知的那部分出发，求出一份有几颗。'],
          [back?`${p} ÷ (${a}/${b}) ＝ ${n}（颗）`:`${n} × (${a}/${b}) ＝ ${p}（颗）`,back?`一份 ${z} 颗，求全部就取 ${b} 份。`:`一份 ${z} 颗，红珠占 ${a} 份。`]],
        draw:show,action:'把全部平均分成小格，分清已知的是哪几格。',
        play:play('红色占','份',b,a,v=>tag(`全部分为 ${b} 份`)+
          seg(60,91,480,b,blue,69)+seg(60,91,480*v/b,v,red,69)+
          end(`红色占全部的 ${v}/${b}`),v=>v===a?'涂对了！':`试着把全部的 ${a}/${b} 涂成红色。`)};
    }));
  topic('rate',6,'求百分率','百分数应用 发芽率 及格率 部分占总体',[[20,18],[25,20],[50,48]],(n,z)=>{
    const a=100*z/n,cols=n===20?10:n===25?5:10,rows=n/cols,w=n===20?40:26;
    const draw=x=>tag(`种下 ${n} 粒，发芽 ${z} 粒`)+
      times(n,i=>{
        const X=300+(i%cols-(cols-1)/2)*w,Y=125+(Math.floor(i/cols)-(rows-1)/2)*w;
        return bead(X,Y,i<z?mint:red,w*.37)+group(dot(X,Y,w*.17,gold),i<z?one(x*z-i):0);
      })+end(`发芽率 ${a}%`,x-1);
    return {q:`播下 ${n} 粒种子，有 ${z} 粒发芽。这批种子的发芽率是百分之几？`,a,unit:'%',
      steps:[[`总数 ${n} 粒`,'算发芽率，分母要用播下的所有种子。'],[`${z} ÷ ${n} ＝ ${a/100}`,'把已经发芽的数量除以总数。'],[`${a/100} ＝ ${a}%`,'化成百分数，表示相当于每一百粒里有多少粒发芽。']],
      draw,action:'给发芽的种子点亮黄芯，看它们占全部的多少。'};
    });
  [true,false].forEach(grow=>topic(grow?'increase':'decrease',6,grow?'比原来增加百分之几':'比原来减少百分之几',
    '百分数应用 增长率 降幅 单位1 变化率',[[40,10],[50,20],[80,30]],(b,p)=>{
      const d=b*p/100,n=grow?b+d:b-d,common=Math.min(b,n),w=415/Math.max(n,b);
      function draw(x){
        const k=one(x),h=one(x-1);
        return tag('和原来比，原来的数量是 100%')+txt(65,91,'原来')+txt(65,178,'现在')+
          box(127,62,b*w,41,blue)+box(127,149,n*w,41,mint)+
          box(127+common*w,grow?149:62,d*w*k,41,red,5)+
          txt(195,91,b,cream)+txt(195,178,n,cream)+
          group(line(127+common*w,54,127+common*w,199,ink,2,'4 6'),k)+
          group(txt(127+(common+d/2)*w,grow?178:91,d,cream,22),k)+
          group(rink(121,55,b*w+12,55,ink),h)+
          group(line(127,116,127+d*w*h,116,red,5),h)+
          end(h===1?`${d} ÷ ${b} ＝ ${p}%，${grow?'增加':'减少'}了 ${p}%`:`相差 ${d} 本，和原来的 ${b} 本比较`,k);
      }
      const z=grow?'增加':'减少';
      return {q:`图书角原来有 ${b} 本书，现在有 ${n} 本。现在比原来${z}了百分之几？`,a:p,unit:'%',
        steps:[[`原来的 ${b} 本是 100%`,'先找比较的标准。和谁比，就把谁当作单位“1”。'],
          [`${Math.max(b,n)} − ${common} ＝ ${d}（本）`,`两条线段相差的部分是${z}的本数。`],
          [`${d} ÷ ${b} ＝ ${p}%`,`比较的是${z}的部分与原来的本数。`]],
        draw,action:'把两段左边对齐，找出变化的那部分。'};
    }));
  topic('discount',6,'打折后的价格','折扣 百分数应用 原价 现价',[[80,8],[120,7],[60,9]],(n,z)=>{
    const v=n/10,a=v*z;
    function show(g,k=0,showValue=1){
      return tag(`原价 ${n} 元`)+seg(50,86,500,10,pale,74)+times(10,i=>group(box(52+50*i,86,46,74,blue,6)+
        group(txt(75+i*50,131,v,cream,22),showValue),g-i))+txt(300,198,showValue===0?'原价分成十份':`付原价的 ${Math.round(g*10)}%`)+end(`应付 ${Math.round(v*g)} 元`,k);
    }
    return {q:`书包原价 ${n} 元，现在打 ${z} 折。买一个要付多少钱？`,a,unit:'元',
      steps:[[`原价是 100%`,'把原价平均分成十份。'],[`${z} 折 ＝ ${10*z}%`,`付其中的 ${z} 份。浅色部分才是省下的钱。`],
        [`${n} × ${10*z}% ＝ ${a}（元）`,'原价乘要付的百分比，得到现价。']],
      draw:x=>show(mix(10,z,one(x)),one(x-1),one(x)),action:'拖去省下的几份，看看要付几份。',
      play:play('保留原价','折',10,z,g=>show(g,1),g=>`试着调到 ${z} 折。蓝色表示要付的钱。`,10)};
    });
  topic('work',6,'两人合作需要多久','工程问题 工作效率 工作总量 合作 单位1 拓展',[[6,12],[4,12],[10,15],[3,6]],(a,b)=>{
    const days=a*b/(a+b);
    function show(v,k=0){
      const left=470*Math.min(v/a,1),right=470*Math.min(v/b,1);
      return tag('把全部工作看作 1')+txt(152,81,`甲每天做 1/${a}`,blue,23)+txt(444,81,`乙每天做 1/${b}`,mint,23)+
        box(65,105,470,58,pale)+box(65,105,left,58,blue)+box(535-right,105,right,58,mint)+
        times(days-1,i=>group(line(65+(i+1)*470/a,106,65+(i+1)*470/a,162,cream,3)+
          line(535-(i+1)*470/b,106,535-(i+1)*470/b,162,cream,3),v-i-1))+
        end(k===1?`${days} 天刚好做完`:'从两头同时开始做');
    }
    return {q:`一面墙，甲单独刷完要 ${a} 天，乙单独刷完要 ${b} 天。两人效率不变，一起刷要几天？`,a:days,unit:'天',
      steps:[[`甲每天 1/${a}，乙每天 1/${b}`,'整面墙看作一份，分别用一除以各自需要的天数。'],
        [`1/${a} ＋ 1/${b} ＝ 1/${days}`,'同时刷一天，完成的工作量合在一起。'],[`1 ÷ (1/${days}) ＝ ${days}（天）`,'整面墙除以两人一天能刷的份额。']],
      draw:x=>show(x<1?x:mix(1,days,x-1),one(x-1)),action:'让两人从两头刷墙，看颜色何时接上。',
      play:play('一起刷','天',days+2,days,v=>show(Math.min(days,v),v>=days?1:0),v=>v===days?'正好刷完整面墙。':v>days?'已经刷完了，往回找刚好接上的那天。':'让墙上的浅色部分刚好消失。')};
    });
  // 两次分配中，剩下和缺少的都属于两种分法的差额。
  topic('surplus',4,'一盈一亏求人数','盈亏问题 分配 剩下 不够 总差 份数 拓展',
    [[3,4,2,3],[3,5,4,8],[5,6,3,4],[2,4,5,11]],(a,b,r,d)=>{
      const count=(r+d)/(b-a),sum=count*a+r,max=count*b,w=448/max;
      function picture(x){
        const p=one(x),k=one(x-1),L=115,turn=L+(sum-r)*w,split=L+sum*w;
        return tag('两次分的是同一袋糖')+txt(57,89,'先分')+txt(57,179,'再分')+
          box(L,60,turn-L,39,blue)+box(turn,60,r*w,39,gold,2)+
          box(L,150,split-L,39,blue)+box(split,150,d*w,39,red,2)+
          txt(190,88,`每人 ${a} 颗`,cream,22)+txt(190,178,`每人 ${b} 颗`,cream,22)+
          txt(turn+r*w/2,87,r,ink,21)+txt(split+d*w/2,178,d,cream,21)+
          line(split,47,split,201,ink,2,'4 5')+
          group(box(turn,110,r*w,28,gold,3)+box(split,110,d*w,28,red,3),p)+
          times(count-1,i=>group(line(turn+(i+1)*w*(b-a),108,turn+(i+1)*w*(b-a),140,ink,3),k*count-i))+
          end(k===1?`每人多分 ${b-a} 颗，刚好分成 ${count} 份`:`把多出的 ${r} 颗和缺的 ${d} 颗合起来`,p);
      }
      return {q:`一袋糖分给同一组小朋友，每人分 ${a} 颗剩 ${r} 颗，每人分 ${b} 颗又缺 ${d} 颗。这组有几个小朋友？`,a:count,unit:'个',
        steps:[[`${b} − ${a} ＝ ${b-a}（颗）`,'第二次每个小朋友都多分了这么多。'],
          [`${r} ＋ ${d} ＝ ${r+d}（颗）`,'先用完剩下的，还要补上不够的，这两段合起来就是总差。'],
          [`${r+d} ÷ ${b-a} ＝ ${count}（个）`,`总差除以每人多分的颗数。代回去，两种分法都是 ${sum} 颗糖。`]],
        draw:picture,action:'找出剩下的和不够的两段，再按每人多分的数切开。'};
    });
  topic('divide-sides',5,'等式两边同时除','等式的性质 解方程 等式两边同时除以同一个非零数',
    [[3,6],[4,5],[5,7],[2,9]],(m,a)=>{
      const n=m*a,w=416/m;
      function show(x){
        const p=one(x),k=one(x-1);
        return tag(x<1?`${m}x ＝ ${n}`:x<2?`两边同时除以 ${m}`:'保留对应的一份')+
          txt(58,91,'左边')+txt(58,180,'右边')+
          times(m,i=>{
            const X=133+(i+.5)*w;
            return group(box(X-w*.5+2,58,w-4,48,blue)+txt(X,92,'x',cream,27),i?1-k:1);
          })+group(box(135,147,412,48,mint)+txt(341,181,n,cream,26),1-2*p)+
          times(m,i=>{
            const X=133+(i+.5)*w;
            return group(box(X-w*.5+2,147,w-4,48,mint)+txt(X,181,a,cream,26),one(2*p-1)*(i?1-k:1));
          })+group(rink(127,50,w+12,153,red),k)+end(`x ＝ ${a}`,k);
      }
      return {q:`解方程 ${m}x ＝ ${n}。x 等于多少？`,a,unit:'',
        steps:[[`${m}x ＝ ${n}`,`左边的 ${m} 个 x 一共是 ${n}。`],
          [`${m}x ÷ ${m} ＝ ${n} ÷ ${m}`,'等式两边同时除以同一个非零数，等式仍然成立。'],
          [`x ＝ ${a}`,`只看一份。代回原式，${m} × ${a} ＝ ${n}。`]],
        draw:show,action:'把右边分成和左边一样多的份，再各留一份。',
        play:play('每份的值','',10,a,v=>tag(`试着让 ${m} 个 x 加起来等于 ${n}`)+
          times(m,i=>box(77+450*i/m,68,450/m-4,53,blue)+txt(75+450*(i+.5)/m,104,v,cream,27))+
          box(75,147,450,21,pale)+box(75,147,45*v,21,mint)+line(75+a*45,137,75+a*45,179,red,4)+
          end(`${m} × ${v} ＝ ${m*v}`),v=>v===a?'刚好到红线！':'红线表示等号右边的数。')};
    });
  topic('meeting-speed',5,'相遇后反求速度','行程问题 相向而行 相遇 设未知数 列方程 路程和',
    [[3,4,5],[4,3,6],[5,2,4]],(t,v,a)=>{
      const s=(a+v)*t,dist=v*t,ux=464/s;
      function show(x){
        const p=one(x),k=one(x-1),X=68+p*a*t*ux,Y=532-p*dist*ux;
        return tag(`起初相距 ${s} 米，${t} 秒后相遇`)+
          line(68,135,532,135,pale,14)+line(68,135,X,135,blue,14)+line(Y,135,532,135,red,14)+
          toy(X,112,blue,1,X-68)+toy(Y,165,red,-1,532-Y)+
          group(txt((68+X)/2,65,k===1?`${t*a} 米`:`${t}x 米`,blue)+txt((532+Y)/2,206,`${dist} 米`,red),one(5*p-4))+
          times(t-1,i=>group(line(68+(i+1)*a*ux,128,68+(i+1)*a*ux,142,cream,3)+
            line(532-(i+1)*v*ux,128,532-(i+1)*v*ux,142,cream,3),p*t-i-1))+
          group(line(X,77,X,197,ink,2,'4 5'),one(5*p-4))+
          group(rink(62,121,ux*a+6,29,blue),k)+
          end(k===1?`蓝车每秒 ${a} 米`:p===1?`蓝车 ${s} − ${dist} ＝ ${s-dist}（米），平分 ${t} 段`:'蓝车路程 ＋ 红车路程 ＝ 全程');
      }
      return {q:`两辆玩具车相距 ${s} 米，同时相向匀速行驶，${t} 秒后相遇。红车每秒走 ${v} 米，蓝车每秒走多少米？`,a,unit:'米/秒',
        steps:[[`${t}x ＋ ${v} × ${t} ＝ ${s}`,'设蓝车每秒行驶 x 米，两车走的路程合起来是全程。'],
          [`${t}x ＝ ${s} − ${dist} ＝ ${s-dist}`,'先把红车走的路程减去，剩下的是蓝车走的路程。'],
          [`x ＝ ${s-dist} ÷ ${t} ＝ ${a}`,'蓝车走的路程除以两车共同的行驶时间。']],
        draw:show,action:'让两车开到相遇点，分清哪段路程已经知道。'};
    });
  topic('ratio-value',6,'比值是多少','求比值 比的前项 后项 除法 比和比值',
    [[6,4],[9,12],[10,4],[7,14]],(a,b)=>{
      const ratio=a/b,max=Math.max(a,b),w=432/max;
      const show=x=>tag(`蓝带长 ${a} 厘米，红带长 ${b} 厘米`)+
        txt(66,89,'前项')+txt(66,180,'后项')+
        box(123,60,a*w,43,blue)+box(123,151,b*w,43,red)+
        times(max-1,i=>group(line(123+(i+1)*w,61,123+(i+1)*w,102,cream,2),i<a-1?one(x):0)+
          group(line(123+(i+1)*w,152,123+(i+1)*w,193,cream,2),i<b-1?one(x):0))+
        times(Math.ceil(ratio),i=>group(rink(122+i*b*w,53,Math.min(b,a-i*b)*w+2,57,mint),one(x-1)*Math.ceil(ratio)-i))+
        group(line(123,136,123+(a%b)*w,136,mint,5),x-1)+
        group(line(123+b*w,45,123+b*w,204,ink,3,'4 6'),x)+
        end(x===2?`蓝带是红带的 ${ratio} 倍`:`${Math.floor(ratio)} 整份，另有 ${a%b} 厘米，占红带的 ${a%b}/${b}`,x-1);
      return {q:`蓝带长 ${a} 厘米，红带长 ${b} 厘米。蓝带长度与红带长度的比值是多少？`,a:ratio,unit:'',
        steps:[[`${a} ∶ ${b}`,'蓝带在前，红带在后。先确认两个长度的单位相同。'],[`${a} ∶ ${b} ＝ ${a} ÷ ${b}`,'求比值，用前项除以后项。'],
          [`${a} ÷ ${b} ＝ ${ratio}`,'比值是一个数，表示蓝带是红带的多少倍。']],
        draw:show,action:'用红带当一份，看看蓝带有多少份。'};
    });
  [false,true].forEach(scale=>topic(scale?'map-ratio':'map-length',6,scale?'求地图的比例尺':'求图上距离',
    '比例尺 单位换算 图上距离 实际距离 地图',[[3,2],[5,4],[4,3],[6,5]],(m,u)=>{
      const d=m*u,n=u*100000,w=462/m;
      function show(x){
        const p=one(x),k=one(x-1);
        return tag(scale?`图上 ${m} 厘米对应实际 ${d} 千米`:`实际 ${d} 千米　比例尺 1 ∶ ${n}`)+
          txt(57,89,'实际')+txt(57,177,'图上')+
          box(111,57,462,45,mint)+txt(342,89,p<1?`${d} 千米`:`${d*100000} 厘米`,cream,24)+
          times(m-1,i=>group(line(111+(i+1)*w,104,111+(i+1)*w,139,ink,2,'4 4'),k*m-i))+
          group(txt(111+w/2,133,`${u} 千米`,mint,20),k)+
          box(111,146,462,45,pale)+
          times(m,i=>group(box(113+i*w,146,w-4,45,blue)+txt(111+w*(i+.5),176,'1 厘米',cream,21),scale?1:k*m-i))+
          group(rink(108,49,w+6,150,red),k)+
          end(scale?`比例尺 1 ∶ ${n}`:`图上距离 ${m} 厘米`,k);
      }
      const correct='1∶'+n;
      return {q:scale?`实际相距 ${d} 千米的两地，在图上相距 ${m} 厘米。地图的比例尺是多少？`:
          `两地相距 ${d} 千米，画在比例尺为 1∶${n} 的地图上，两地相距多少厘米？`,
        a:scale?correct:m,unit:scale?'':'厘米',choices:scale?options([correct,n+'∶1','1∶'+(n/10),'1∶'+(n*10)],u):undefined,
        steps:[[`${d} 千米 ＝ ${d*100000} 厘米`,'先把实际距离和图上距离的单位统一为厘米。'],
          [scale?`${m} ∶ ${d*100000}`:`图上距离 ＝ 实际距离 × 比例尺`,scale?'图上距离写在比的前面，实际距离写在后面。':`图上每一厘米，代表实际 ${n} 厘米。`],
          [scale?`比例尺 ＝ 1 ∶ ${n}`:`${d*100000} ÷ ${n} ＝ ${m}（厘米）`,
            scale?`比的前后两项同时除以 ${m}，让前项变成 1。`:'看实际距离里包含几个这样长的分段。']],
        draw:show,action:'把实际距离换算成厘米，再把上下两段对齐。'};
    }));
  topic('harvest',6,'增产后的收成','成数 百分数应用 增产 求现有数量 农业',
    [[60,2],[80,2.5],[120,3],[40,1.5]],(n,z)=>{
      const p=z*10,a=n+n*p/100,label='一二三'[Math.floor(z)-1]+'成'+(Number.isInteger(z)?'':'五');
      const show=(c,k=0)=>tag(`去年收了 ${n} 筐`)+
        txt(58,91,'去年')+txt(58,174,'今年')+seg(111,59,340,10,blue,45)+seg(111,142,340,10,blue,45)+
        times(3,i=>box(453+i*34,142,30*one(c-i),45,red,5))+
        line(451,51,451,199,ink,2,'4 6')+end(k===1?`今年一共收了 ${a} 筐`:c===0?'先把去年的收成平均分成十份':`红色占去年收成的 ${Math.round(10*c)}%`);
      return {q:`果园去年收了 ${n} 筐苹果，今年比去年增产${label}。今年收了多少筐？`,a,unit:'筐',
        steps:[[`${label} ＝ ${p}%`,'去年收成看成十份。一成是百分之十，半成是百分之五。'],
          [`${n} × ${p}% ＝ ${a-n}（筐）`,'红色部分表示今年比去年增加的收成。'],
          [`${n} ＋ ${a-n} ＝ ${a}（筐）`,'把增加的筐数加回去年收的筐数。']],
        draw:x=>show(z*one(x),one(x-1)),action:'在去年的十份后面，添上今年增加的部分。',
        play:play('增加','个半成',6,z*2,v=>show(v/2),v=>v===2*z?`增产 ${label}，就是增加 ${p}%。`:`每次加半成，试试添到 ${label}。`)};
    });
  // 题中税率、利率均为虚构的课堂规则，不引用现实政策或金融产品。
  topic('tax',6,'按给定税率算税额','百分数应用 税率 应纳税额 计税金额',
    [[300,4],[500,3],[400,5],[200,6]],(n,p)=>{
      const a=n*p/100;
      function show(rate,k=0){
        return tag(rate===0?'模拟商店　先按每百枚分组':`每 100 枚游戏币中标出 ${rate} 枚`)+
          times(n/100,i=>{
            const X=300+(i-(n/100-1)/2)*102;
            return box(X-46,54,92,101,pale,11)+
              times(100,j=>dot(X-36+8*(j%10),67+8*Math.floor(j/10),3.3,j<rate?red:blue))+
              group(txt(X,193,`${rate} 枚`,red,22),k);
          })+end(k===1?`合计 ${a} 枚`:'每个方框代表 100 枚游戏币');
      }
      return {q:`模拟商店规定，对全部营业额按 ${p}% 收税。营业额是 ${n} 枚游戏币，应交几枚游戏币？`,a,unit:'枚',
        steps:[[`税率 ${p}%`,`按游戏规则，每 100 枚游戏币取出 ${p} 枚作为税款。`],
          [`${n} ÷ 100 ＝ ${n/100}`,'先看全部营业额里有几个一百。'],
          [`${n} × ${p}% ＝ ${a}（枚）`,'把每一百枚中标红的数量合起来，就是税额。']],
        draw:x=>show(Math.round(p*one(x)),one(x-1)),action:'每组标出相同数量的游戏币，再把红点加起来。',
        play:play('模拟税率','%',10,p,v=>show(v),v=>v===p?`每 100 枚中有 ${p} 枚标成了红色。`:'照游戏规定调节每组红点的数量。')};
    });
  topic('interest',6,'单利下的本金和利息','百分数应用 利率 利息 本金 本息和 单利',
    [[500,4,2],[300,5,3],[800,3,2],[400,2,4]],(n,p,y)=>{
      const oneYear=n*p/100,a=n+oneYear*y;
      const show=(v,k=0)=>tag(`本金固定为 ${n} 枚　年利率 ${p}%`)+
        box(48,80,148,84,blue)+txt(122,113,'本金',cream,23)+txt(122,147,n,cream,25)+
        times(4,i=>group(box(209+i*88,80,78,84,mint)+txt(248+i*88,113,`第${i+1}年`,cream,21)+
          txt(248+i*88,147,'＋'+oneYear,cream,23),v-i))+
        end(k===1?`本息共 ${n+oneYear*v} 枚`:'每年的利息都以最初的本金计算');
      return {q:`课堂游戏中，本金 ${n} 枚金币，年利率 ${p}%，按单利计算。${y} 年后本金和利息合计多少枚？`,
        a,unit:'枚',steps:[[`${n} × ${p}% ＝ ${oneYear}（枚）`,'按题目约定，每年的利息都用原来的本金计算。'],
          [`${oneYear} × ${y} ＝ ${oneYear*y}（枚）`,'有几年，就有几份相同的利息。'],
          [`${n} ＋ ${oneYear*y} ＝ ${a}（枚）`,'题目问本息合计，最后还要加上本金。']],
        draw:x=>show(y*one(x),one(x-1)),action:'每过一年，增加一份相同的利息。',
        play:play('经过','年',4,y,v=>show(v,1),v=>v===y?'蓝色是本金，绿色是这些年的利息。':`先走过 ${y} 年，观察每年增加的数量。`)};
    });
  topic('original-price',6,'从折后价倒推原价','百分数应用 折扣 现价 原价 单位1 逆推',
    [[8,12],[6,15],[7,20],[9,8]],(z,v)=>{
      const paid=z*v,n=10*v;
      function draw(x){
        const p=one(x),k=one(x-1);
        return tag(`打 ${z} 折后付了 ${paid} 元`)+
          line(50,87,50+50*z,87,mint,4)+txt(50+25*z,73,`${paid} 元`,mint)+
          times(10,i=>{
            const X=75+50*i;
            return box(X-23,103,46,59,pale)+group(box(X-23,103,46,59,i<z?blue:mint)+
              group(txt(X,141,v,cream,23),p),i<z?1:k*(10-z)-(i-z));
          })+line(50,180,550,180,ink,3)+end(k===1?`原价 ${n} 元`:'原价是完整的十份');
      }
      return {q:`运动鞋打 ${z} 折后售价 ${paid} 元。这双鞋原价多少元？`,a:n,unit:'元',
        steps:[[`${z} 折 ＝ 原价的 ${10*z}%`,`原价分成十份，已付的 ${paid} 元只占 ${z} 份。`],
          [`${paid} ÷ ${z} ＝ ${v}（元）`,'把已付的钱平均分开，先找到一份。'],
          [`${paid} ÷ ${10*z}% ＝ ${n}（元）`,`已付价占原价的 ${z*10}%，反过来用除法。也可按每份 ${v} 元算足十份。`]],
        draw,action:'把折后价平均分开，再补回省掉的几份。'};
    });

  function equip(id,m,vals){
    const [a,b,c,d]=vals, ans=m.a, is=(...ids)=>ids.includes(id), round=Math.round;
    m.kind='relation';
    const ask=(reason,question,right,...wrong)=>{
      m.insight=reason;
      m.checkpoint={ask:question,choices:options([right,...wrong],id.length+a+b),answer:right,why:reason};
    };
    const bench=(goal,max,target,draw,label,hint,move,tap,extra={})=>{
      const trim=v=>bound(v,extra.min||0,max), tidy=v=>Math.round(trim(v)*10)/10;
      const lab={goal,min:0,max,step:1,init:0,draw:(v,o)=>draw(trim(v),o),
        label:v=>label(tidy(v)),hint:v=>hint(round(trim(v))),
        solved:v=>near(v,target),move:o=>trim(move(o)),tap:o=>trim(tap?tap(o):move(o)),...extra};
      m.lab=lab;
      return lab;
    };
    const countAt=(L,w)=>o=>(o.x-L)/w+.5;
    const adjust=(left,right,n=1)=>[[left,v=>v-n],[right,v=>v+n]];
    const dx=w=>o=>o.v0+(o.x-o.x0)/w;
    const tapStep=o=>o.v0+1;
    // Physical identity matters on touch. Picking the far token moves that same
    // token; the teaching replay always starts with the original order.
    const ordered=n=>{
      const order=Array.from({length:n},(_,i)=>i);
      function begin(o){
        const index=Number(o.tag.slice(1)),rank=order.indexOf(index);
        if(!o.tag.startsWith('p')||rank<0)return false;
        const from=rank<o.v0?o.v0-1:o.v0;
        [order[from],order[rank]]=[order[rank],order[from]];
        o.delta=rank<o.v0?-1:1;
        return true;
      }
      return {order,begin};
    };
    if(is('together','left')){
      const join=id==='together',total=a+b,first=300-(total-1)*24;
      const X=i=>first+(a+i)*48,U=i=>300+(i-(b-1)/2)*49;
      const tray=ordered(b);
      const render=(v,o,manual=true)=>{
        const remain=round(join?a+v:total-v);
        return tag('绳子上有 '+remain+' 颗扣子')+
          line(33,86,567,86,'#b69e71',5)+dot(32,86,7,ink)+dot(568,86,7,ink)+
          slot(300-27*b-24,141,54*b+48,69,'#ffecd1')+
          times(a,i=>buttonBead(first+i*48,86,blue))+
          times(b,i=>dot(X(i),86,11,cream)+dot(X(i),86,7,pale)+dot(U(i),174,15,'#efd3ad'))+
          times(b,i=>{
            const t=one(v-(manual?tray.order.indexOf(i):i)),q=join?t:1-t;
            const x=mix(U(i),X(i),q),y=mix(174,86,q)-Math.sin(q*Math.PI)*17;
            return hot('p'+i,buttonBead(x,y,red),x-23,y-24,46,48);
          })+end(near(v,b)?(join?'串好了！':'红扣子都收好了'):(manual?(join?'盒子 → 绳子':'绳子 → 盒子'):join?'蓝扣子在绳上，红扣子在盒里':'红扣子是要收走的部分'));
      };
      const move=o=>o.v0+bound((join?-1:1)*(o.y-o.y0)/88,o.delta===1?0:-1,o.delta===-1?0:1);
      bench(join?'把盒里的红扣子一颗颗拖到绳子上，也可以直接点它。':'把红扣子往下拖进盒子，看看绳子上还剩几颗。',b,b,render,
        v=>(join?'串上':'收走')+round(v)+' 颗',v=>v===b?(join?'从蓝扣子后面接着数，两种颜色都算。':'只数绳子上留下的蓝扣子。'):'点红扣子可拿回或放上。',
        move,o=>o.v0+(o.delta||1),{begin:tray.begin,buttons:adjust('拿回一颗',join?'串上一颗':'收走一颗')});
      ask(join?'题目问一共有几颗，两种颜色的扣子都要算。':'拿走的红扣子已经进了盒子，不能再算进绳子里的数量。',
        join?'蓝扣子已经数完，下一颗从几开始数？':'要找剩下几颗，数哪里？',
        join?String(a+1):'绳子上',join?String(a):'盒子里',join?'1':'两边一起');
      m.draw=x=>render(b*one(x),null,false)+group(rink(first-23,57,(join?total:a)*48-2,58,mint),x-1);
    }
    if(id==='compare'){
      const diff=a-b,w=50,L=118;
      const draw=v=>{
        const q=diff-v;
        return tag('一颗红珠对一颗蓝珠')+txt(55,88,'蓝珠',blue)+txt(55,176,'红珠',red)+
          times(a,i=>bead(L+i*w,80,blue,18))+
          times(b,i=>group(line(L+i*w,104,L+i*w,143,mint,3,'5 6'),1-q))+
          hot('row',slot(L+q*w-24,143,b*w,51,'#fce2d9')+times(b,i=>bead(L+(q+i)*w,168,red,17)),
            L+q*w-25,129,b*w,79)+group(rink(L+b*w-24,52,diff*w,56,mint),1-q)+
          end(q<.01?'看看没配上的蓝珠':'←　红珠一起向左滑');
      };
      bench('按住下面整排红珠向左拖，让最左边的两颗珠子对齐。',diff,diff,draw,
        v=>'左移 '+round(v)+' 格',v=>v===diff?'只数没有连线的蓝珠。':'没排齐之前，先别急着比。',dx(-w),tapStep,{buttons:[['往左一格',v=>v+1]]});
      ask('一样多的部分正好一一配对，多出的就是没有伙伴的珠子。','哪一部分表示“多几颗”？','没配上的蓝珠','连好的珠子','所有红珠');
    }
    if(id==='more-less'){
      const L=115,w=47;
      const draw=v=>tag(`小文比小青${b>0?'多':'少'} ${Math.abs(b)} 枚`)+txt(55,89,'小青')+txt(55,175,'小文')+
        times(a,i=>stamp(L+w*i,81,blue))+line(L+(a-.5)*w,51,L+(a-.5)*w,195,ink,2,'4 6')+
        times(10,i=>hot('s'+i,box(L+w*i-18,148,36,42,pale)+group(stamp(L+w*i,168,i>=a?red:mint),v-i),L+w*i-23,136,46,68))+
        end(round(v)===a?'先摆成两行一样多':`小文${round(v)>a?'多':'少'} ${Math.abs(round(v)-a)} 枚`);
      bench('点下排任意邮票格，或拖到最后一枚。让小文的邮票符合题目。',10,ans,draw,
        v=>`小文有 ${round(v)} 枚`,v=>v===ans?'沿着虚线数，差得正好。':v<ans?'少了，再向右添一点。':'多了，向左退一点。',countAt(L-w/2,w),null,{init:a,buttons:adjust('拿掉一枚','添上一枚')});
      ask('以小青为准，先摆一样多，再看小文要添还是要拿掉。','先照谁的邮票摆一排？','小青','小文');
      m.draw=x=>draw(a+b*one(x))+group(rink(L+Math.min(a,ans)*w-23,139,Math.abs(b)*w,59),x-1);
    }
    if(is('queue','rank')){
      const rank=id==='rank',N=a+b+1,w=508/N,X=i=>300+(i-(N-1)/2)*w;
      const draw=v=>{
        const i=round(v);
        return tag('队首在左　　给小禾戴上黄帽')+
          times(N,j=>hot('kid'+j,child(X(j),128,j===i?gold:j<i?blue:red,j===i)+(j===0?txt(X(j),198,'队首',blue,21):j===N-1?txt(X(j),198,'队尾',red,21):''),X(j)-w/2,65,w,143))+
          shift(path('M-14-10H14L0 7Z',ink,2,gold),X(v),77)+
          end(rank?`前数第 ${i+1}　　后数第 ${N-i}`:`前面 ${i} 人　　后面 ${N-i-1} 人`);
      };
      bench(rank?'从队首数到小禾，点她戴上黄帽，再从队尾倒着数一次。':'点队伍中的小朋友，把黄帽子放在小禾头上。',N-1,a,draw,
        v=>'当前第 '+(round(v)+1)+' 个',v=>v===a?(rank?'从两头都数到了她。':'前后人数都对了，小禾也要算。'):v<a?'前面人数还不够。':'太靠后了，往队首挪。',o=>(o.x-X(0))/w);
      ask(rank?'“第几个”包括小禾自己，两头数到她会重复一次。':'“前面”和“后面”都没有数到中间的小禾。',rank?'两边报数相加，小禾被数了几次？':'把前面和后面的人相加，漏了谁？',rank?'2 次':'小禾',rank?'1 次':'队首',rank?'0 次':'队尾');
    }

    // 行程的拖动坐标就是路程。两车共享时间，不允许把其中一辆单独拉到终点。
    if(is('meet','catch')){
      const chase=id==='catch',dir=chase?1:-1,close=a-dir*b,t=c/close,max=t+2,w=468/(Math.max(c,max*a,c+dir*b*max));
      const draw=(v,manual=true)=>{
        const A=66+a*w*v,B=66+(c+dir*b*v)*w,dist=Math.abs(c-v*close),hit=near(v,t);
        const elapsed=round(v*10)/10,gap=round(dist*10)/10;
        const status=hit?`${t} 秒　刚好${chase?'追上':'相遇'}，相距 0 米`:
          near(v,1)?`1 秒　${chase?'追近':'靠近'} ${close} 米，还差 ${c-close} 米`:
          v===0?`出发前　相距 ${c} 米`:
          `${near(elapsed,v)?'':'约 '}${elapsed} 秒　${v>t?'已错开':'还差'} ${gap===0?'不到 0.1':near(gap,dist)?gap:'约 '+gap} 米`;
        const lens=(X,Y,col,tagName,sign,travel)=>hot(tagName,
          (manual?group(dot(X,Y,31,gold),.26):'')+toy(X,Y,col,sign,travel),X-41,Y-37,82,60);
        return txt(143,30,`蓝车　${a} 米/秒 →`,blue,23)+txt(457,30,`红车　${b} 米/秒 ${chase?'→':'←'}`,red,23)+
          box(22,42,556,150,'#eaf0ee',18)+line(34,117,566,117,'#b7c8cb',3,'12 10')+
          [101,180].map(y=>line(50,y,550,y,'#bbc3d9',5)).join('')+
          line(66,101,A,101,blue,6)+line(66+c*w,180,B,180,red,6)+
          times(Math.floor(v),i=>dot(66+a*w*i,101,3.4,cream)+dot(66+(c+dir*b*i)*w,180,3.4,cream))+
          line(A,101,A,201,blue,2.5,'4 5')+line(B,180,B,201,red,2.5,'4 5')+
          lens(A,86,blue,'blue',1,A-66)+lens(B,164,red,'red',dir,v*b*w)+
          line(A,201,B,201,ink,3)+dot(A,201,6,blue)+dot(B,201,6,red)+
          (hit?group(dot(A,201,11,mint)+path(`M${A-5} 201l4 4 7-9`,cream,2.4)): '')+
          end(status);
      };
      const move=o=>o.tag==='blue'?o.v0+(o.x-o.x0)/(a*w):o.tag==='red'?o.v0+(o.x-o.x0)/(b*dir*w):(o.x-66)/(a*w);
      bench(`拖动蓝车，或点「走一秒」。让两车的虚线正好叠在一起。`,max,t,draw,v=>`经过 ${v} 秒`,
        v=>v===t?'间距变成 0 米了！':v>t?'两车已经错开，往回拖。':chase?`蓝车每秒追近 ${a} − ${b} 米，红车也在往前走。`:
          `两车都在接近，每过一秒就近了 ${a} ＋ ${b} 米。`,move,
        o=>o.tag?o.v0+1:move(o),{buttons:adjust('退一秒','走一秒')});
      ask(chase?`同向走一秒，红车也前进了 ${b} 米。蓝车多走的那一段才是追近的距离。`:
        '相向时，两车每一秒都在缩短中间那一段，所以速度要相加。','一秒内两车接近了多少米？',
        close+' 米',(a+dir*b)+' 米',a+' 米');
      m.draw=x=>draw(x<=1?x:mix(1,t,x-1),false);
    }
    if(is('distance','speed','time','meeting-speed')){
      const pair=id==='meeting-speed',second=pair||id==='speed',t=pair?a:b,speed=pair?c:a,n=t*speed,
        max=second?Math.max(8,speed+2):8,total=pair?n+b*t:n,
        step=460/Math.max(second?max*t:max*speed,total),scale=step*(second?t:speed);
      function track(v){
        const X=67+v*scale,goal=67+n*step;
        const read=z=>Math.abs(z-round(z*10)/10)<1e-7?round(z*10)/10:'约 '+round(z*10)/10;
        const distance=read(v*(second?t:speed));
        return tag(second?`试开 ${t} 秒 · 调整蓝车每秒走多远`:`每秒前进 ${speed} 米`)+
          box(31,62,538,109,'#e9efed',15)+line(55,134,545,134,'#becad4',6)+
          line(67,134,X,134,blue,6)+(second?
            times(t-1,i=>line(67+v*step*(i+1),130,67+v*step*(i+1),138,cream,3)):
            times(max+1,i=>line(67+i*scale,137,67+i*scale,151,ink,2.5)))+
          line(goal,66,goal,175,red,3,'5 6')+
          (pair?line(goal,180,67+step*total,180,red,6)+toy(goal,173,red,-1,b*t*step):
            shift(path('M0 3V-33L29-22L0-12Z',ink,2,gold),goal,89))+
          hot('car',toy(X,118,blue,1,X-67),X-43,73,86,65)+
          txt(300,211,pair?`红车 ${b} × ${t} ＝ ${b*t}（米），碰头处画红线`:
            id==='distance'?`目标　开满 ${t} 秒`:`终点　${n} 米`,ink,22)+
          end(second?`每秒 ${read(v)} 米　${t} 秒走 ${distance} 米`:`${read(v)} 秒　蓝车开了 ${distance} 米`);
      }
      const target=second?speed:t;
      bench(second?`拖蓝车调速度，让它在 ${t} 秒后停在红线。`:
        `拖动蓝车，每一格是一秒。${id==='distance'?'试试开满 '+t+' 秒。':'在红线处停车。'}`,max,target,track,
        v=>second?`速度 ${v} 米/秒`:`开了 ${v} 秒`,v=>v===target?'车身中心对上红线了。':v>target?'开过头了，往回退。':'小车还没到红线。',
        o=>o.tag?o.v0+(o.x-o.x0)/scale:(o.x-67)/scale,o=>o.tag?o.v0+1:(o.x-67)/scale,
        {buttons:second?adjust('慢一点','快一点'):adjust('退一秒','走一秒')});
      if(pair)ask('两车走的时间完全一样，先把红车的路程从总路程里去掉。','从总路程减去红车走的路程，得到什么？','蓝车的路程','蓝车的速度','两车的速度和');
      else if(second)ask('平均每秒走多少米，就把全程按秒数平分。','要把路程平均分成几份？',t+' 份',n+' 份');
      else if(id==='distance')ask('每过一秒车都前进同样长的一段。把走过的几段合起来才是全程。','每秒走的米数该怎样用？','乘秒数','加秒数','除以秒数');
      else ask('每走完一段就过去一秒。数清全程里有几段，就知道要几秒。','要找用时，需要数什么？','走了几段','每段几米','共有几米');
    }
    if(is('share','pack','floor','ceil')){
      const share=id==='share',floor=id==='floor',N=a*b+c,containers=a+(c?1:0),w=514/containers;
      const target=floor?a*b:N,tray=ordered(N);
      const draw=(v,o,manual=true,finish=0)=>{
        const n=round(v),loose=N-n,full=Math.floor(n/b);
        const status=share?(finish===1?`每人 ${b} 颗，${a} 人共 ${N} 颗`:`已分 ${n} 颗　桌上剩 ${loose} 颗`):!c?`满了 ${full} 袋　桌上剩 ${loose} 颗`:
          finish===1?(floor?`余 ${c} 颗不够一盒，只算 ${a} 盒`:`满 ${a} 盒，另 ${c} 颗再用 1 盒`):
          `满了 ${full} 盒　${n>b*a?'末盒 '+(n-b*a)+' 颗　':''}桌上剩 ${loose} 颗`;
        return tag(share?'轮流发糖，每人每轮一颗':!manual&&!v?`共 ${N} 颗，每${c?'盒最多':'袋'}装 ${b} 颗`:`每${c?'盒最多':'袋'}装 ${b} 颗糖`)+
          hot('stash',slot(32,48,536,52,'#fbeace'),29,44,542,65)+
          times(containers,i=>{
            const L=43+i*w;
            return group(hot('dish'+i,slot(L+5,120,w-10,81,i===a?'#ffecd5':pale)+
              (i===a?rink(L+5,120,w-10,81,red):''),L,111,w,100),share?1:one(v-b*i));
          })+
          times(N,i=>{
            const col=share?i%a:Math.floor(i/b),row=share?Math.floor(i/a):i%b;
            const X=43+(col+.5)*w+(row%3-1)*24,Y=145+Math.floor(row/3)*31,t=one(v-i);
            const origin=manual?tray.order[i]:i;
            const x=mix(300+(origin-(N-1)/2)*Math.min(31,492/N),X,t),y=mix(74,Y,t)-Math.sin(Math.PI*t)*21;
            return hot(t>=1?'undo':'p'+origin,bead(x,y,i>=a*b&&t>.5?red:mint,10.6),x-12,y-16,24,32);
          })+group(rink(37,112,(share?1:a)*w+12,100,mint),finish)+
          (floor?group(rink(300+((a*b)-(N-1)/2)*Math.min(31,492/N)-16,54,(c-1)*Math.min(31,492/N)+32,40,red),finish):'')+
          end(status);
      };
      bench(share?'点上面的糖，按顺序发给每个人。也可以点「发一轮」。':
        floor?'点糖装盒，把能装满的都装好。最后散着的糖留在桌上。':
        '点糖或点「装一组」。把全部糖都装进去，看看最后一组。',N,target,draw,
        v=>share?'发完 '+Math.floor(round(v)/a)+' 轮':'装入 '+round(v)+' 颗',
        v=>v===target?(share?'每人一样多，看看任意一个盘子。':floor?'桌上剩的糖不够装满一盒。':c?'最后一盒没满，也得带走。':'刚好装完，一颗不剩。'):
          v>target?'最后一盒还没满，先把它拿回来。':share?'每人发一颗，才轮到下一轮。':'每组先装够，再开下一组。',
        o=>o.v0+bound((o.y-o.y0)/86,-1,1),o=>o.v0+(o.tag==='undo'?-1:1),{begin:o=>o.tag.startsWith('p')?tray.begin(o):true,buttons:[['退一颗',v=>v-1],[share?'发一轮':'装一组',v=>floor&&v<a*b?Math.min(a*b,v+b):v+(share?a:b)]]});
      if(share)ask('每人发一颗才算一轮。发了几轮，每个人就分到几颗。','平均分最重要的是哪件事？','每人一样多','第一个人先拿满');
      else if(id==='pack')ask('一袋装几颗已知，要数的是一共装了多少袋。','商表示什么？','袋数','每袋的颗数');
      else ask(floor?'问题要数装满的盒子，剩下的糖凑不够一整盒。':'问题要带走全部糖，剩一颗也得再用一盒。','最后一盒没装满，算吗？',floor?'不算':'要算',floor?'要算':'不算');
      m.draw=x=>draw(a*b*one(x)+(floor?0:c)*one(x-1),null,false,one(x-1));
    }

    if(is('times','factor','base')){
      const base=id==='base',copies=id==='times',total=a*b,N=base?Math.max(6,a+1):Math.max(6,b+1);
      const w=458/(base?Math.max(total,N):a*N);
      function draw(v){
        const n=round(v),length=base?v:a*v,covered=base?total:length;
        const share=base?n:a,units=base?(share?Math.floor(total/share):0):n;
        return tag(base?`试着把 ${total} 枚分成 ${b} 份`:copies?`照上面摆 ${b} 组`:'圈出小米的全部棋子')+
          txt(55,84,'小禾')+txt(55,167,'小米')+
          times(base?N:a,i=>group(bead(107+(i+.5)*w,76,blue,Math.min(15,w*.38)),base?v-i:1))+
          times(copies?a*N:total,i=>group(bead(107+(i+.5)*w,159,mint,Math.min(15,w*.38)),copies?covered-i:1))+
          times(base?units:N,i=>group(rink(109+share*w*i,132,share*w-4,54,red),base?1:v-i))+
          hot('knob',line(107+w*length,base?76:159,107+w*length,117,ink,2)+peg(107+w*length,117),107+w*length-27,87,54,60)+
          end(base?`每份 ${n} 枚　${units} 组　余 ${share?total%share:total} 枚`:`圈了 ${n} 组，共 ${a*n} 枚`);
      }
      const target=base?a:b;
      bench(base?'拖上面黄点改变每份的枚数。下面要分成指定组数，不能有剩余。':
        copies?'拖下排的黄点，照着上排复制出题目要求的份数。':'拖下排黄点，每次圈出和小禾一样多的棋子，刚好圈完。',N,target,draw,
        v=>base?'每份 '+round(v)+' 枚':'圈出 '+round(v)+' 组',
        v=>v===target?'每一组都和小禾一样多。':base?v<target?'每一份还小了。':'每一份太多了。':v<target?'继续向右拖。':'圈多了，往左退。',o=>(o.x-107)/(w*(base?1:a)),null,{buttons:adjust(base?'少一枚':'少一组',base?'多一枚':'多一组')});
      ask('“小米是小禾的几倍”里，小禾的棋子数是一份。',base?'要求小禾的枚数，要找什么？':copies?'要求小米的枚数，要找什么？':'几倍表示什么？',base?'每份多少枚':copies?'几份的总数':'有几份',base?'一共有几份':copies?'其中一份':'一份有几枚');
    }
    if(is('price','cost','count','unitary','fixed-total')){
      const price=id==='price',howMany=id==='count',fixed=id==='fixed-total',pencils=id==='unitary',sell=!fixed&&!pencils;
      const total=a*b,target=price?a:fixed?ans:pencils?c:b,N=Math.max(7,target+1),w=504/N;
      function draw(v){
        const n=round(v),paid=price?b*n:fixed?c*n:pencils?b*n:a*n;
        const remain=total-paid;
        return tag(price?`${b} 本分摊 ${total} 元，试着定单价`:fixed?`${total} 个橘子，每袋 ${c} 个`:pencils?`每盒 ${b} 支`:`每本 ${a} 元${howMany?'　带了 '+total+' 元':''}`)+
          line(35,167,565,167,'#ba8154',8)+line(44,175,556,175,'#f2cc92',6)+
          times(price?b:N,i=>{
            const W=price?105:w,X=price?300+(i-(b-1)/2)*W:48+w*(i+.5);
            const f=price?1:one(v-i);
            let art;
            if(sell){
              art=box(-23,-62,49,65,ink,6)+box(-22,-65,46,62,i%2?mint:blue,5)+box(-17,-59,37,16,cream,2)+
                line(-15,-57,-15,-45,gold,3)+box(-18,-8,42,6,cream,2)+txt(0,-18,price?n+'元':a+'元',cream,19);
            }else if(pencils)art=times(b,j=>shift(path('M-3-12V-59L0-66L3-59V-12Z',ink,1,[red,blue,mint,gold][j%4]),(j-(b-1)/2)*8,0,0))+
                box(-24,-36,48,36,blue,5)+txt(0,-10,b+'支',cream,19);
            else art=path('M-24-50H24L20-4Q0 5-20-4Z',ink,2,'#ffdfac')+
              times(c,j=>bead((j-(c-1)/2)*13,-36-Math.sin(j)*8,red,8));
            return hot('item'+i,box(X-W*.42,78,W*.84,85,pale,7)+
              group(shift(art,X,160-42*(1-f),-8*Math.sin(Math.PI*f)),f),X-W*.49,53,W*.98,135);
          })+(price?times(N,i=>hot('coin'+i,group(bead(48+w*(i+.5),195,i<v?gold:pale,16),1),48+i*w,180,w,44)):
            hot('tag',peg(48+v*w,194),48+v*w-30,167,60,56))+
          end(sell?`合计 ${paid} 元`:pencils?`一共 ${paid} 支`:`已装 ${paid} 个　${remain>=0?'余 '+remain+' 个':'还缺 '+(-remain)+' 个'}`);
      }
      const names=price?['单价','元']:fixed?['袋数','袋']:pencils?['盒数','盒']:['本数','本'];
      const goal=price?'点下面的金币调每本的价钱，看总价刚好相同时单价是多少。':
        fixed?'点格子重新装袋，让所有橘子都装好，一颗不缺。':
        pencils?'点格子摆出新盒数，检查每盒的支数变没变。':
        howMany?'拖动货架下的黄点买练习本，把钱刚好花完。':'点空格把本子摆上货架，凑齐题目中的本数。';
      const pointer=o=>(o.x-48)/w+(o.tag==='tag'?0:.5);
      bench(goal,N,target,draw,v=>names[0]+' '+round(v)+names[1],v=>v===target?(price?`每本 ${a} 元，${b} 本正好 ${total} 元。`:howMany?`每本 ${a} 元，钱刚好花完。`:
          fixed?'一袋一袋重新分，橘子没有多也没有少。':pencils?`每盒 ${b} 支，一共 ${c} 盒。`:`${b} 本要付 ${b} 份 ${a} 元。`):
          v>target?'多了，往回收一点。':'还没到，往右加一点。',
        pointer,o=>price&&o.y<175?o.v0+1:pointer(o),{min:1,init:1,buttons:adjust('少一'+names[1],'多一'+names[1])});
      if(sell)ask('先认清题目已知的是一本的钱、几本，还是总共的钱。',price?'把总价平均分给每本，得到什么？':howMany?'用带的钱除以一本的价钱，得到什么？':'每一本的钱都一样，应该怎样求总价？',
        price?'单价':howMany?'本数':'单价乘本数',price?'本数':howMany?'单价':'单价加本数');
      else ask(fixed?'只换了袋子，橘子的总个数没变。':'同样的彩笔，每盒支数一样。',fixed?'重新装袋后什么没变？':'盒数变了，什么没变？',fixed?'橘子总数':'每盒支数',fixed?'每袋个数':'全部支数');
    }
    if(is('sum-diff','sum-times','diff-times','surplus')){
      const surplus=id==='surplus',diff=id==='diff-times',equal=id==='sum-diff',N=Math.max(12,ans+3);
      const expect=surplus?c+d:diff?(b-1)*a:equal?2*a+c:(b+1)*a;
      const f=x=>surplus?(b-a)*x:diff?(b-1)*x:equal?x*2+c:(b+1)*x;
      const draw=v=>{
        const h=f(v),t=round(v),known=f(t),w=422/f(N);
        const msg=surplus?`两次总共相差 ${expect} 颗`:diff?`甲比乙多 ${expect} 本`:`合起来要有 ${expect} 本`;
        return tag(msg)+txt(65,88,surplus?'总差':diff?'相差':'合计')+
          box(133,60,expect*w,40,mint,5)+txt(65,176,surplus?'分给':diff?'多出':'试拼')+
          (surplus?group(ribbon(133,149,h*w,Math.max(1,t),blue),v):diff?ribbon(133,149,h*w,b-1,red):
            box(133,149,v*w,36,blue,4)+box(133+v*w,149,v*w,36,red,4)+
            (equal?box(133+2*v*w,149,c*w,36,gold,4):ribbon(133+2*v*w,149,(b-1)*v*w,b-1,red)))+
          line(133+expect*w,47,133+expect*w,197,ink,2.5,'4 5')+
          hot('tab',peg(133+h*w,136),103+h*w,108,60,65)+
          end(surplus?`${t} 人　共多分 ${known} 颗`:`乙班 ${t} 本　${diff?'相差':'合计'} ${known} 本`);
      };
      const step=(f(1)-f(0))*422/f(N);
      bench(surplus?'拖黄点改变人数，让每个人多拿的糖合起来正好等于总差。':
        diff?'试着调一份的本数，让多出来的几份刚好对齐绿色线段。':'拖黄点改变乙班的本数。让两班拼起来正好等于绿色总数。',
        N,ans,draw,v=>surplus?`试分给 ${round(v)} 人`:`乙班 ${round(v)} 本`,v=>v===ans?'两条线刚好一样长。':v<ans?'下方还短，向右添。':'下方太长，往左退。',o=>(o.x-133-f(0)*422/f(N))/step,null,{init:1,min:1});
      if(surplus)ask('第一次剩下的先分完，第二次还要补上不够的，所以两段都算进总差。','哪两段合起来是总差？','剩下的和缺少的','两次每人分的数量');
      else if(equal)ask('先把多出的那一截剪掉，剩下的两段才能平均分。','先减去相差的本数，是为了什么？','让两班一样多','求两班的总数');
      else ask(diff?'题里的本数是多出来的部分，先从甲班份数里去掉和乙班相同的一份。':'题目给的是两班总数，甲班的份数之外还要加上乙班的一份。','题目给的本数对应几份？',String(diff?b-1:b+1),String(diff?b+1:b-1),String(b));
    }

    if(id==='trees'){
      const w=464/a;
      const bits=[0,1,3,2],flag=(v,bit)=>mix(bits[Math.floor(v)]&bit?1:0,bits[Math.ceil(v)]&bit?1:0,v%1);
      const toggle=(v,bit)=>bits.indexOf(bits[round(v)]^bit);
      function draw(v){
        const L=flag(v,1),R=flag(v,2);
        return tag(`中间已经栽了 ${a-1} 棵　看看两个端点`)+
          line(68,148,532,148,'#c89e6d',10)+
          times(a,i=>box(70+i*w,165,w-4,30,i%2?mint:blue)+txt(68+(i+.5)*w,188,i+1,cream,21))+
          times(a-1,i=>sapling(68+w*(i+1),141,1))+
          [L,R].map((p,i)=>{
            const X=i?532:68;
            return hot(i?'right':'left',rink(X-34,49,68,104,red)+sapling(X,141,p)+
              group(dot(X,100,22,gold)+txt(X,109,'＋',ink,27),1-p),X-45,43,90,116);
          }).join('')+end(`左端${L>.5?'有':'无'}树　　右端${R>.5?'有':'无'}树`);
      }
      const left=v=>toggle(v,1),right=v=>toggle(v,2);
      bench('中间的树已栽好。按题目点路两头的虚线框，种上或移走端点的树。',3,c,draw,v=>'一共 '+(a-1+round(flag(v,1))+round(flag(v,2)))+' 棵',
        v=>v===c?'两个端点都符合要求。':'注意，两端各有一个位置。',dx(150),
        o=>o.x<300?left(o.v0):right(o.v0),{init:c?0:2,hideRange:true,buttons:[['切换左端',left],['切换右端',right]]});
      ask('路长除以间距，数出来的是一段段空地。两端种不种，还会改变树的棵数。','路长除以间距，先得到什么？','间隔数','树的棵数');
    }
    if(id==='circle-trees'){
      const angle=i=>i*2*Math.PI/a-Math.PI/2,L=i=>300+75*Math.cos(angle(i)),T=i=>127+75*Math.sin(angle(i));
      const show=v=>txt(97,103,'从黄灯',blue)+txt(97,139,'顺时针走',blue)+path('M152 115Q157 56 209 44M196 40L209 44L203 57',blue)+
        `<circle cx="300" cy="127" r="75" fill="none" stroke="${pale}" stroke-width="16"/>`+
        times(a,i=>group(path(`M${L(i)} ${T(i)}A75 75 0 0 1 ${L(i+one(v-i))} ${T(i+one(v-i))}`,mint,8),v-i))+
        times(a,i=>hot('pt'+i,dot(L(i),T(i),13,ink)+dot(L(i),T(i),10,i===0||v>=i?gold:cream),
          L(i)-22,T(i)-22,44,44))+dot(L(v),T(v),19,red)+dot(L(v),T(v),13,gold)+
        txt(300,141,`${round(v*b)} 米`)+txt(498,111,'已走过')+txt(498,149,`${round(v)} 段`,blue)+
        end(near(v,a)?'回到第一盏灯，不再添一盏':'每走一段，点亮下一盏');
      bench('顺时针拖橙色圆点走完整圈，或点「走一段」。观察最后一盏灯在哪。',a,a,show,
        v=>`走了 ${round(v*b)} 米`,v=>v===a?'最后一步又走回了起点。':'还没有绕完一圈。',o=>{
          const turn=(x,y)=>Math.atan2(x-300,127-y)/(2*Math.PI);
          const last=o.lastTurn??turn(o.x0,o.y0),now=o.lastTurn=turn(o.x,o.y);
          const d=(now-last+1.5)%1-.5;
          return Math.max(0,Math.min(a,(o.v??o.v0)+d*a));
        },o=>o.tag?.startsWith('pt')?(+o.tag.slice(2)||(o.v0>=a-1?a:1)):o.v0+1,{buttons:adjust('退一段','走一段')});
      ask('一圈的终点就是起点，同一盏灯只能数一次。','走完最后一段，再装一盏灯吗？','不用，回到起点了','要再加一盏');
    }
    if(id==='letter'){
      const w=510/b;
      const draw=v=>tag(`同时改变 ${b} 个盒子中的 a`)+
        times(b,i=>{
          const X=300+(i-(b-1)/2)*w;
          return slot(X-36,82,72,101)+
            times(6,j=>group(shift(path('M-4-17V-85L0-94L4-85V-17Z',ink,1.6,[blue,mint,red,gold][j%4]),X+(j-2.5)*10,167+(1-one(v-j))*54),v-j))+
            box(X-36,125,72,59,blue)+txt(X,163,'a='+round(v),cream);
        })+end(`${b} 个 ${round(v)}，一共 ${b*round(v)} 支`);
      bench(`把一盒的支数调到 a ＝ ${a}，看看其他盒子里发生了什么。`,6,a,draw,v=>`a ＝ ${round(v)}`,
        v=>v===a?'每个 a 代表同样的支数。':'点盒子，每盒同时多一支。',o=>o.v0+(o.y0-o.y)/22,tapStep,{buttons:adjust('各减一支','各添一支')});
      ask(`${b}a 是 ${b} 份同样的 a，数字和字母相邻时省略了乘号。`,`${b}a 表示什么？`,`${b} × a`,`${b} ＋ a`,`${b} ÷ a`);
    }
    if(is('equation','equation-two','divide-sides')){
      const bags=id==='equation'?1:a,loose=id==='divide-sides'?0:c,total=bags*b+loose;
      const draw=v=>{
        const actual=bags*v+loose,angle=(actual-total)*-7/Math.max(bags*b,bags*(10-b)),A=angle*Math.PI/180;
        const L=300-187*Math.cos(A),R=600-L,y=154-187*Math.sin(A),z=308-y;
        return tag(loose?`左盘 ${bags} 袋和 ${loose} 颗散珠　右盘 ${total} 颗`:`左盘 ${bags} 个 x　右盘 ${total}`)+
          path('M271 207L300 142L329 207Z',ink,3,gold)+box(247,205,106,8,ink)+
          line(L,y,R,z,ink,8)+dot(300,154,14,blue)+dot(300,154,5,cream)+
          line(L-89,y,L+89,y,ink,6)+line(R-84,z,R+84,z,ink,6)+
          hot('left',times(bags,i=>{
            const X=L+(i-(bags-1)/2)*Math.min(51,166/bags),w=Math.min(46,154/bags);
            return box(X-w/2,y-55,w,51,blue,6)+txt(X,y-21,round(v),cream,22);
          })+times(loose,i=>bead(L+(i-(loose-1)/2)*25,y-70,red,10)),L-95,y-86,190,95)+
          box(R-45,z-60,90,56,mint)+txt(R,z-23,total,cream,28)+
          end(near(actual,total)?'两边一样重，等式成立':actual>total?'左边重了，往上减一点':'左边轻了，往下加一点');
      };
      bench('上下拖动左盘的蓝色小袋，改变每袋的数。让天平横梁变平。',10,ans,draw,
        v=>`每袋 ${round(v)}　左盘共 ${round(v)*bags+loose}`,v=>v===b?'把这个数代回去，看看两边是否一样。':'向下拖增加，向上拖减少。',
        o=>o.v0+(o.y-o.y0)/13,o=>o.x<300?o.v0+1:o.v0-1,{buttons:adjust('每袋减一','每袋加一')});
      if(!loose)ask('把左右按同样的份数平均分，每边只取一份仍相等。除数不能是 0。','要留下一个 x，两边应该怎样做？','都除以袋数','只有左边除','都减去袋数');
      else ask('左边先去掉散珠，右边也要拿掉一样多的珠子，天平才不会歪。','左边拿掉散珠，右边怎么办？','减去同样的数','保持不动','加上同样的数');
    }
    if(is('ratio','ratio-value')){
      const simple=id==='ratio',M=simple?a*c:a,N=simple?b*c:b,w=436/Math.max(M,N);
      const draw=v=>{
        const n=round(v),unit=simple?n:N;
        const row=(length,Y,col,caption)=>txt(63,Y+8,caption,col)+
          (simple?times(length,i=>bead(122+w*(i+.5),Y,col,Math.min(14,w*.35))):box(122,Y-18,length*w,36,col))+
          (simple?times(Math.ceil(length/unit),i=>{
            const full=(i+1)*unit<=length;
            return rink(123+i*unit*w,Y-25,Math.min(length-i*unit,unit)*w-2,50,full?mint:red);
          }):times(length-1,i=>line(122+(i+1)*w,Y-16,122+(i+1)*w,Y+16,cream,2)));
        return tag(simple?'两种珠子每组的颗数要一样':'下方红带当作一份')+row(M,80,blue,simple?'蓝珠':'蓝带')+row(N,169,red,simple?'红珠':'红带')+
          hot('grip',line(122+v*w,46,122+v*w,207,ink,2,'4 5')+peg(122+v*w,125),96+v*w,97,52,55)+
          end(simple?`蓝珠余 ${M%n} 颗　红珠余 ${N%n} 颗`:`量到 ${n} 厘米　红带长 ${N} 厘米`);
      };
      bench(simple?'拖黄点改变每组的颗数。两排都分完，而且每组尽可能大。':'拖黄点，让竖线对准蓝带末端，再和下方的一整份比一比。',
        Math.max(M,N),simple?c:M,draw,v=>simple?`每组 ${round(v)} 颗`:`尺子读数 ${round(v)} 厘米`,
        v=>simple?v===c?'最大的公因数找到了。':M%v||N%v?'红框是不满一组的珠子。':'两排都能分完，再试试更大的组。':
          v===M?(M>N?'超过一整份，比值大于 1。':'不够一整份，比值小于 1。'):'对齐蓝带末端。',o=>(o.x-122)/w,null,{min:1,init:simple?1:N});
      if(simple)ask('两项同时除以同一个非零数，比值不变。用最大公因数能一次化到最简。','比的前项除以 2，后项怎么办？','也除以 2','保持不变','乘 2');
      else ask('求比值要分清顺序，前项除以后项，红带是比较标准。','求蓝带与红带的比值，谁做除数？','红带长度','蓝带长度');
    }
    if(is('allocate','fraction-part','fraction-whole')){
      const flowers=id==='allocate',n=flowers?a+b:b,W=480/n;
      const draw=v=>tag(flowers?`全部花分成 ${n} 份`:`整体平均分成 ${n} 份`)+
        times(n,i=>{
          const X=60+(i+.5)*W,t=one(v-i);
          return hot('part'+i,box(X-W/2+2,62,W-4,120,'#e0ebfa')+group(box(X-W/2+2,62,W-4,120,'#ffe1cc'),t)+
            times(c,j=>{
              const cx=X+(j%2-.5)*25,cy=82+Math.floor(j/2)*26;
              const icon=color=>flowers?shift(flower(0,0,color),cx,cy).replace('rotate(0)','scale(.66)'):bead(cx,cy,color,10.3);
              return icon(blue)+group(icon(red),t);
            }),X-W/2,52,W,142);
        })+hot('cut',line(60+v*W,50,60+v*W,190,ink,3)+peg(60+v*W,190),33+v*W,154,54,62)+
        end(flowers?`红花 ${round(v)} 份　蓝花 ${n-round(v)} 份`:`红珠占全体的 ${round(v)}/${n}`);
      bench(flowers?'向右拖黄点，分出红、蓝两种花，配成题目里的比。':
        '点格子或拖动黄点，让红珠占全部的指定分数。',n,a,draw,v=>'红色 '+round(v)+' 份',v=>v===a?
        (id==='fraction-whole'?'题目给的数量只占红色部分。':'红色部分选对了。'):v<a?'红色还不够。':'红色多了。',o=>(o.x-60)/W,null,{buttons:adjust('减一份','添一份')});
      if(flowers)ask('红花和蓝花合在一起才是总数。总份数应该把两种花的份数相加。','求一份，拿总数除以什么？','红蓝总份数','只除红花份数','只除蓝花份数');
      else ask('分母表示把全部平均分成几份，分子表示红珠占其中几份。',id==='fraction-whole'?'已知的红珠对应几份？':'已知的珠子总数对应几份？',
        String(id==='fraction-whole'?a:b),String(id==='fraction-whole'?b:a));
    }

    if(id==='solve-ratio'){
      const total=a*b*c,W=202/(Math.max(ans+2,b*c)),h=147/b;
      const draw=v=>{
        const units=round(v);
        const square=(x,r,n,col)=>times(r,j=>times(Math.ceil(n),i=>group(box(x+W*i+1,186-h*(j+1)+1,W-2,h-2,col,3),n-i)));
        return tag('两个长方形的格子数要一样多')+
          square(43,a,b*c,blue)+square(344,b,v,mint)+
          line(42,188,252,188,ink,3)+line(343,188,550,188,ink,3)+
          hot('tab',peg(344+v*W,190),315+v*W,161,58,58)+
          txt(149,238,`外项积 ${a} × ${b*c} ＝ ${total}`,blue,21)+
          txt(449,238,`内项积 ${b} × ${units} ＝ ${b*units}`,mint,21);
      };
      bench('拖动黄点改变右边的列数 x，让两边的方格总数相同。',ans+2,ans,draw,v=>'x ＝ '+round(v),
        v=>v===ans?'内项积等于外项积。':v<ans?'右边少了，添一列试试。':'右边多了，往左拖。',o=>o.tag==='tab'?o.v0+(o.x-o.x0)/W:(o.x-344)/W,o=>(o.x-344)/W,{init:1,min:1,buttons:adjust('少一列','多一列')});
      ask('两头的外项相乘，中间的内项相乘。两个积相等，比例才成立。','x 要和哪一个数相乘？',String(b),String(a),String(b*c));
    }
    if(is('direct','inverse')){
      const inverse=id==='inverse',total=a*b;
      const draw=v=>{
        const n=round(v),each=inverse?Math.floor(total/n):b,left=inverse?total%n:0;
        return tag(inverse?`同一批贴纸，共 ${total} 张`:`每包都装 ${b} 张贴纸`)+
          times(8,i=>{
            const X=69+i*66,t=one(v-i);
            return hot('pack'+i,box(X-27,89,54,84,pale,6)+group(
              (inverse?child(X,76,blue):stamp(X,76,blue))+box(X-27,111,54,62,mint)+txt(X,151,each,cream,24),t),
              X-32,45,64,137);
          })+peg(36+66*v,188)+
          end(inverse?`每人 ${each} 张${left?'，余 '+left+' 张':'，分完了'}`:`共 ${b*n} 张贴纸`);
      };
      bench(inverse?`拖黄点改成 ${c} 人平分，看看每人分几张，余下几张。`:`点贴纸包或拖黄点，摆成 ${c} 包，观察总张数。`,8,c,draw,
        v=>round(v)+(inverse?' 人':' 包'),v=>v===c?(inverse?`${c} 人正好分完，${c} × ${ans} 还是 ${total} 张。`:`${ans} ÷ ${c} 还是每包 ${b} 张。`):inverse&&total%v?`还有 ${total%v} 张没分。只有正好分完，人数乘每人张数才等于总数。`:`先调到 ${c} ${inverse?'人':'包'}。`,
        o=>(o.x-36)/66,null,{min:1,init:a,buttons:adjust(inverse?'少一人':'少一包',inverse?'多一人':'多一包')});
      ask(inverse?'总张数固定，每次都平均分完，人数与每人张数的乘积不变，所以这两种量成反比例。':'总张数与包数的比值始终等于每包张数，所以总张数和包数成正比例。',
        inverse?'正好分完时，什么保持不变？':'总张数随着包数变化，什么不变？',inverse?'人数与每人张数的积':'总张数与包数的比值',inverse?'每人分得的张数':'两者的乘积');
    }
    if(is('map-length','map-ratio','scale')){
      const length=id==='map-length',ratio=id==='map-ratio',N=8,L=74,w=56;
      const draw=v=>{
        const X=L+w*v,t=round(v),left=L,right=L+a*w;
        return tag(ratio?`两地实际相距 ${a*b} 千米`:`图上每 1 厘米，实际 ${b} 千米`)+
          box(38,49,524,87,'#e3eed6',17)+path('M60 80C160 130 250 50 325 78S495 139 551 76','#b1d6ee',18)+
          times(3,i=>shift(path('M-20 10L0-16L22 10Z','#86af8a',2,'#c4dabb'),182+i*122,67))+
          line(L,113,right,113,mint,5,'5 7')+
          [left,right].map(z=>shift(path('M0 0Q-27-27-14-37C-7-44 7-44 14-37Q27-27 0 0Z',ink,2,red)+dot(0,-26,7,cream),z,112)).join('')+
          box(51,144,495,52,gold,6)+times(N+1,i=>line(L+w*i,145,L+w*i,158,ink,3)+txt(L+w*i,187,i,ink,22))+
          line(L,134,X,134,blue,7)+
          hot('tip',line(X,107,X,160,blue,2)+peg(X,134),X-31,96,62,101)+
          end(ratio?`图上量到 ${t} 厘米`:length?`实际走了 ${t*b} 千米`:`图上 ${t} 厘米　实际 ${t*b} 千米`);
      };
      bench(length?'拖动尺子上的黄点，量出题目中实际距离对应的线段。':'把尺子的黄点拖到第二枚红色图钉正下方，读出刻度。',N,a,draw,
        v=>`尺上 ${round(v)} 厘米`,v=>v===a?(ratio?'先把实际距离换成厘米，才能写比。':'两枚图钉之间刚好量完。'):v<a?'尺子还没量到终点。':'量过头了，向左退。',
        o=>(o.x-L)/w,null,{buttons:adjust('退一厘米','进一厘米')});
      ask('比例尺比较两段长度，单位不同不能直接写成比。先统一单位，图上距离放前面。','图上用厘米，实际距离用千米，先做什么？','统一成厘米','直接把数字相比');
    }
    if(is('rate','tax')){
      const tax=id==='tax',N=tax?10:a,target=b;
      function draw(v){
        const n=round(v);
        if(tax)return tag(`每框一百枚　共 ${a} 枚游戏币`)+times(a/100,i=>{
          const X=300+(i-(a/100-1)/2)*109;
          return slot(X-50,52,100,109)+times(100,j=>{
            const tx=X+(j%10-4.5)*9,ty=67+9*Math.floor(j/10);
            return dot(tx,ty,3.6,blue)+group(dot(tx,ty,4.3,red),v-j);
          });
        })+line(68,191,532,191,ink,3)+times(11,j=>dot(68+46.4*j,191,5,ink))+peg(68+46.4*v,191)+end(`每框取出 ${n} 枚　一共 ${n*a/100} 枚`);
        const cols=a===25?5:10,W=48,rows=a/cols;
        return tag(`种了 ${a} 粒种子`)+times(a,i=>{
          const X=300+(i%cols-(cols-1)/2)*W,Y=134+(Math.floor(i/cols)-(rows-1)/2)*32;
          const t=one(v-i);
          return hot('seed'+i,shift(box(-19,-4,38,11,'#cba475',5)+bead(0,-6,'#b36a29',6)+
            group(line(0,-4,0,-4-12*t,mint,3)+path('M0-12Q-16-9-14-21Q-4-23 0-12M0-14Q13-12 14-23Q3-24 0-14',mint,1,'#70be72'),t),X,Y),X-23,Y-25,46,32);
        })+end(`发芽 ${n} 粒　没发芽 ${a-n} 粒`);
      }
      const select=o=>{
        if(tax)return (o.x-68)/46.4;
        const cols=a===25?5:10;
        const row=bound(round((o.y-127)/32+(a/cols-1)/2),0,a/cols-1);
        return row*cols+bound(round((o.x-300)/48+(cols-1)/2),0,cols-1)+1;
      };
      bench(tax?'拖下面黄点调到题定税率。留意每一框的红点同时变多。':'从左到右、从上到下发芽。点最后一颗发芽的种子，凑出题中的发芽数。',
        N,target,draw,v=>tax?`税率 ${round(v)}%`:`发芽 ${round(v)} 粒`,
        v=>v===target?(tax?'把几框的红点加在一起。':'别把未发芽的种子从总数里去掉。'):v<target?'还差一点。':'多了，往前退。',select,o=>!tax&&o.tag?+o.tag.slice(4)+1:select(o),
        {buttons:tax?adjust('少取 1%','多取 1%'):adjust('少一粒','多一粒')});
      if(tax)ask('游戏规则指定对全部营业额征收。每个百分数都要先认清是对哪个量说的。','题目的百分数是对什么说的？','全部营业额','已经交的税额');
      else ask('只要播下过就计入总数。发芽率的分子才只算发芽的种子。','没有发芽的种子计入总数吗？','计入','不计入');
    }
    if(is('increase','decrease','harvest')){
      const up=id!=='decrease',harvest=id==='harvest',rate=harvest?b*10:b;
      const target=a*(100+(up?rate:-rate))/100,N=round(a*1.4),W=426/N,step=harvest?a/20:1;
      function draw(v){
        const n=harvest?a+step*round((v-a)/step):round(v),above=v>=a;
        const last=137+W*v;
        return tag(harvest?`去年收了 ${a} 筐`:`原来有 ${a} 本`)+
          txt(70,88,harvest?'去年':'原来')+txt(70,172,harvest?'今年':'现在')+
          box(137,57,W*a,42,blue)+box(137,141,v*W,42,mint)+
          box(137+Math.min(v,a)*W,above?141:57,Math.abs(v-a)*W,42,red)+
          (harvest?times(8,i=>line(137+W*a*(1+.05*(i+1)),124,137+W*a*(1+.05*(i+1)),137,ink,2)): '')+
          line(137+W*a,44,137+W*a,200,ink,2.5,'5 5')+hot('tip',peg(last,163),last-30,121,60,85)+
          end(harvest?`增产 ${round((n-a)*100/a)}%　收了 ${n} 筐`:n===a?'和原来一样多':`比原来${above?'多':'少'} ${Math.abs(n-a)} 本`);
      }
      bench(harvest?'把下排黄点往右拖，每格加半成。调到题目要求的成数。':'拖下排黄点，把藏书变成现在的本数，找出相差的部分。',
        N,target,draw,v=>`现在 ${round(v)} ${harvest?'筐':'本'}`,v=>v===target?'红色是变化的量，和原来的量相比。':v<target?'再向右添一点。':'向左退一点。',
        o=>o.tag==='tip'?o.v0+(o.x-o.x0)/W:(o.x-137)/W,o=>(o.x-137)/W,{min:harvest?a:0,init:a,step,buttons:harvest?adjust('少半成','多半成',step):adjust('少一本','多一本')});
      ask('“比原来”说明原来的数量是比较标准。增减的数量要和原来的数量比。',harvest?'增产半成，相当于增加多少？':'求变化百分比，哪个数是分母？',
        harvest?'5%':'原来本数',harvest?'50%':'现在本数',harvest?'0.5%':'相差本数');
    }
    if(is('discount','original-price')){
      const reverse=id==='original-price',z=reverse?a:b,n=reverse?a*b:a,side=48;
      function draw(v){
        const k=round(v);
        return tag(reverse?`付了 ${n} 元，先找到它占哪几份`:`原价 ${n} 元　划掉不用付的几份`)+
          times(10,i=>{
            const X=60+(i+.5)*side,p=one(v-i),Y=98+(1-p)*53;
            return hot('bill'+i,shift(slot(-21,-37,42,74,'#ececff')+group(box(-21,-37,42,74,blue),p)+
              txt(0,8,reverse?'？':n/10,p>.5?cream:ink,21),X,Y,5*(1-p)),X-24,53,48,145);
          })+hot('coupon',line(60+v*48,50,60+v*48,199,ink,2,'5 4')+peg(60+v*48,195),32+v*48,164,56,60)+
          end(`要付 ${k} 份　省下 ${10-k} 份`);
      }
      bench('拖动黄点，留下该付的蓝色部分。浅色票是省下的。',10,z,draw,v=>round(v)===10?'原价全付':round(v)===0?'全免':round(v)+' 折',
        v=>v===z?(reverse?'现在知道这笔钱平均分给几份了。':'蓝色这些加起来才是现价。'):'几折就保留原价的几份。',o=>(o.x-60)/48,
        o=>o.tag?.startsWith('bill')?Number(o.tag.slice(4))+1:(o.x-60)/48,{init:10,buttons:adjust('少付一份','多付一份')});
      ask('打折说的是要付的钱占原价的比例，省下的是另外那一部分。',`打 ${z} 折要付原价的多少？`,z*10+'%',(10-z)*10+'%');
    }
    if(is('work','interest')){
      const wall=id==='work',target=wall?ans:c,N=wall?target+2:4,w=wall?458:416;
      const draw=v=>{
        const t=wall?Math.min(target,v):v;
        if(!wall)return tag(`本金 ${a} 枚　每年按 ${b}% 算利息`)+
          box(24,72,119,83,blue)+txt(84,106,'本金',cream,21)+txt(84,138,a,cream)+
          times(4,i=>{
            const X=207+102*i,p=one(v-i);
            return hot('year'+i,box(X-45,72,90,83,pale)+group(box(X-45,72,90,83,mint),p)+
              txt(X,106,`第${i+1}年`,p>.5?cream:ink,21)+group(txt(X,138,'+'+a*b/100,cream),p),X-50,59,100,114);
          })+line(150,190,558,190,ink,3)+peg(150+102*v,190)+end(`本金没变　累计利息 ${round(v)*a*b/100} 枚`);
        const l=71+t*w/a,r=529-t*w/b;
        const brush=(X,col,dir)=>hot(dir===1?'left':'right',shift(box(-10,-44,20,88,ink,8)+box(-8,-42,16,84,col,8)+
          path(`M0 43v8h${dir*20}v18`,ink,4)+box(dir*20-6,60,12,24,gold),X,116),X-31,60,62,136);
        return tag(`甲 ${a} 天刷完　乙 ${b} 天刷完`)+
          box(71,66,w,99,pale)+box(71,66,l-71,99,blue)+box(r,66,529-r,99,mint)+
          times(Math.floor(t),i=>line(71+i*w/a,66,71+i*w/a,164,cream,2)+line(529-i*w/b,66,529-i*w/b,164,cream,2))+
          brush(l,blue,-1)+brush(r,mint,1)+end(t===target?'整面墙已经刷完了':'两把刷子同时工作，剩下浅色部分');
      };
      const pointer=o=>!wall?(o.x-150)/102:o.tag==='right'?(529-o.x)*b/w:(o.x-71)*a/w;
      bench(wall?'拖任意一把刷子往中间刷，找到两把刷子第一次碰到的那天。':'点年份或拖黄点，走过题目中的年数。看看每年的利息是否一样。',
        N,target,draw,v=>`已过 ${v} ${wall?'天':'年'}`,v=>v===target?(wall?'两把刷子刚刚碰在一起。':'别漏掉原来的本金。'):v>target?'过头了，往回退。':'继续往前试。',
        pointer,o=>wall?o.v0+1:o.tag?.startsWith('year')?Number(o.tag.slice(4))+1:pointer(o),{buttons:adjust(wall?'退一天':'退一年',wall?'刷一天':'过一年')});
      if(wall)ask('工作天数不相加。甲刷一块的同时，乙也在刷，合起来才是一天的进度。','两人合作一天，可以直接相加的是什么？','每天刷的份额','单独刷完的天数');
      else ask('题目约定按单利计算，利息不并入下一年的本金。','第二年的利息按什么来算？','原来的本金','本金加第一年利息');
    }
    // 操作量和所求量可能不同。例题收束到所求量，换题只引导读图。
    const result=(what,why,read)=>{
      const p=m.lab,{label,hint,solved}=p;
      const value=ans+(m.unit&&m.unit!=='%'?' ':'')+m.unit;
      p.label=v=>solved(v)?what+' '+value:label(v);
      p.hint=v=>solved(v)?why:hint(v);
      p.practiceLabel=v=>solved(v)?(m.choices?'操作完成，选一选':'操作完成，读图作答'):label(v);
      p.practiceHint=v=>solved(v)?read:hint(v);
    };
    switch(id){
      case 'together':result('一共有',`绳上有 ${a} 颗蓝扣子，又串上 ${b} 颗红扣子。`,'把绳上两种颜色的扣子合起来数。');break;
      case 'left':result('还剩',`从 ${a+b} 颗里收走了 ${b} 颗红扣子，绳上只剩蓝扣子。`,'只数还留在绳子上的扣子。');break;
      case 'compare':result('蓝珠比红珠多',`连线的 ${b} 对一样多，绿框里没配上的才是多出来的。`,'数绿框里没配上的蓝珠。');break;
      case 'more-less':result('小文有',`小青有 ${a} 枚，小文比她${b>0?'多':'少'} ${Math.abs(b)} 枚。`,'数一数下排小文的邮票。');break;
      case 'queue':result('全队一共',`前面 ${a} 人，后面 ${b} 人，还要加上戴黄帽的小禾。`,'前后的人数都没算到小禾，别漏了她。');break;
      case 'rank':result('全队一共',`前数第 ${a+1}，后数第 ${b+1}，黄帽子数了两次，要减一次。`,'两头报数都数到了黄帽子，别重复。');break;
      case 'share':result('每人分到',`每人每轮得一颗，发了 ${b} 轮，每个盘子里都有 ${b} 颗。`,'只数一个盘子里有几颗。');break;
      case 'pack':result('可以装',`每袋装 ${b} 颗，刚好装完 ${a*b} 颗。数下面的整袋。`,'下排每组是一袋，数一数袋子。');break;
      case 'ceil':result('至少要',`装满 ${a} 盒后还剩 ${c} 颗。要全部带走，红框这盒也算。`,'所有糖都要装下，别漏了没装满的那盒。');break;
      case 'floor':result('最多装满',`桌上还剩 ${c} 颗，不够 ${b} 颗，只算下面的满盒。`,'只数下方装满的盒子，桌上的不够一盒。');break;
      case 'times':result('小米有',`每圈 ${a} 枚，下面 ${b} 圈合起来就是小米的棋子。`,'数小米这一排所有棋子的枚数。');break;
      case 'factor':result('小米是小禾的',`每圈都和小禾的 ${a} 枚一样多。圈出几组就是几倍。`,'看下排圈出几组，填写倍数。');break;
      case 'base':result('小禾有',`下面 ${a*b} 枚平分成 ${b} 组，一组就和小禾一样多。`,'只看一组有几枚。');break;
      case 'price':result('每本',`${a*b} 元平均分给 ${b} 本，价签上就是一本的钱。`,'看一本练习本的价签。');break;
      case 'cost':result('一共要付',`每本 ${a} 元，把 ${b} 本的价钱加起来。`,'看货架上所有本子的价钱合起来是多少。');break;
      case 'count':result('正好能买',`每 ${a} 元买一本，正好把 ${a*b} 元花完。`,'数一数钱用完时货架上有几本。');break;
      case 'unitary':result('共有',`现在有 ${c} 盒，每盒还是 ${b} 支，把它们合起来。`,'把现在每盒里的彩笔支数合起来。');break;
      case 'fixed-total':result('可以装',`橘子仍有 ${a*b} 个，现在每 ${c} 个装一袋。`,'橘子刚好分完，数下方有几袋。');break;
      case 'sum-diff':result('乙班借了',`去掉黄色的 ${c} 本，剩下两份一样多，蓝色是乙班。`,'先去掉多的一段，再找乙班那一份。');break;
      case 'sum-times':result('乙班借了',`红色有 ${b} 份，蓝色一份，合起来是 ${b+1} 份。`,'乙班只占蓝色那一份。');break;
      case 'diff-times':result('乙班借了',`甲比乙多出的 ${b-1} 份对齐了总差，乙班占一份。`,'先把相差的本数平分成多出的几份。');break;
      case 'surplus':result('小朋友共有',`每人多拿 ${b-a} 颗，合起来刚好是总差 ${c+d} 颗。`,'数下面有多少个同样大的小格，每格对应一个人。');break;
      case 'distance':result('行驶了',`每秒 ${a} 米，蓝线上的 ${b} 段就是 ${b} 秒的路程。`,'题目要填蓝线的长度，单位是米。');break;
      case 'speed':result('速度是',`把 ${a*b} 米平均分成 ${b} 段，一段就是一秒走的路。`,'蓝线每一段是一秒，求一段有多少米。');break;
      case 'time':result('需要',`每段 ${a} 米，整条蓝线有几段就走了几秒。`,'数一数到红线共走了几段。');break;
      case 'meet':case 'catch':result(id==='meet'?'两车相遇用时':'蓝车追上用时',`两条虚线重合了。相距的 ${c} 米，每秒缩短 ${id==='meet'?a+b:a-b} 米。`,'看两条虚线重合时经过了几秒。');break;
      case 'meeting-speed':result('蓝车速度',`红车走了 ${a*b} 米，剩下 ${a*c} 米是蓝车 ${a} 秒的路程。`,'从全程扣除红车的路程，再求蓝车每秒走多远。');break;
      case 'trees':result('共栽',`中间有 ${a-1} 棵，${['两端都不种。','左端再种一棵。','两端各加一棵。'][c]}`,'中间的树和按要求栽的端点树都要数。');break;
      case 'circle-trees':result('共装',`绕一圈走了 ${a} 段，每段起点一盏。终点又回到了黄灯。`,'每段起点一盏灯，最后回到第一盏。');break;
      case 'letter':result('共计',`把每盒的 a 换成 ${a}，再把 ${b} 盒合起来。`,'把所有盒子里的铅笔合起来数。');break;
      case 'equation':case 'equation-two':result(id==='equation'?'袋里有':'每袋有',`去掉 ${c} 颗散珠，剩下的是${id==='equation'?'一袋的数量。':' '+a+' 袋的总数。'}`,'天平平衡了，读一个蓝袋里的数量。');break;
      case 'divide-sides':result('x ＝',`左边 ${a} 个相同的 x 与右边 ${a*b} 平衡，取其中一份。`,'每个蓝块是一个 x，读单个蓝块。');break;
      case 'ratio':result('最简整数比',`每 ${c} 颗圈一组，蓝珠 ${a} 组，红珠 ${b} 组，蓝在前。`,'按蓝在前、红在后，比较两排的组数。');break;
      case 'ratio-value':result('比值是',`红带长 ${b} 厘米，把它当一份，用蓝带的 ${a} 厘米除以它。`,'红带是一份，用蓝带长度除以红带长度。');break;
      case 'allocate':result('红花有',`一共 ${a+b} 份，每份 ${c} 朵，只取红花的 ${a} 份。`,'把所有红色格子里的花合起来数。');break;
      case 'solve-ratio':result('x ＝',`左右都有 ${a*b*c} 格，右边有 ${b} 行，列数就是 x。`,'当两边格子数相同时，读右边的列数。');break;
      case 'direct':result('一共有',`新摆了 ${c} 包，每包还是 ${b} 张。`,'把每包的张数合起来。');break;
      case 'inverse':result('每人分到',`总共 ${a*b} 张，${c} 人刚好分完。看每个孩子下方的数字。`,'看一个小朋友下面的数字。');break;
      case 'scale':result('实际相距',`图上每厘米代表 ${b} 千米，蓝线共 ${a} 厘米。`,'从图上厘米数换算实际千米数。');break;
      case 'map-length':result('图上相距',`实际每 ${b} 千米用图上 1 厘米表示，读蓝线的长度。`,'读图上的厘米数。');break;
      case 'map-ratio':result('比例尺是',`图上 ${a} 厘米对应实际 ${a*b} 千米，统一单位再化简。`,'图上长度在前，换成相同单位再化简。');break;
      case 'fraction-part':result('红珠有',`每份 ${c} 颗，只数红色的 ${a} 份。`,'只数红珠占的那几份。');break;
      case 'fraction-whole':result('珠子共有',`红珠占 ${a} 份，每份 ${c} 颗，红蓝合起来一共 ${b} 份。`,'先从红珠求出每份颗数，再算全部。');break;
      case 'rate':result('发芽率为',`发芽 ${b} 粒，要和播下的全部 ${a} 粒相比。`,'用发芽粒数除以播下的总粒数，化成百分数。');break;
      case 'increase':case 'decrease':result(id==='increase'?'增加了':'减少了',`红色部分相差 ${a*b/100} 本，用它除以原来的 ${a} 本。`,'用相差的本数除以原来的本数，再化成百分数。');break;
      case 'discount':result('应付',`原价平均分成十份，只需付蓝色的 ${b} 份。`,'只把蓝色票上的钱合起来。');break;
      case 'original-price':result('原价是',`蓝色的 ${a} 份共 ${a*b} 元。每份 ${b} 元，补足十份。`,'先求蓝色的一份多少钱，再补齐十份。');break;
      case 'harvest':result('今年收了',`去年 ${a} 筐，再加上红色的 ${ans-a} 筐。`,'把增加的部分加回去年的收成。');break;
      case 'tax':result('应交',`每框取 ${b} 枚，把 ${a/100} 框的红点合起来。`,'把各框的红点合起来数。');break;
      case 'interest':result('本息合计',`每年利息 ${a*b/100} 枚，把 ${c} 年的利息加回本金。`,'蓝色本金和绿色利息都要算。');break;
      case 'work':result('合作需',`两把刷子同时刷，第一次接上时正好刷完整面墙。`,'两把刷子第一次相接时过去了几天？');break;
    }
    const scene=m.draw;
    m.draw=x=>scene(x).replace(/ data-hit="[^"]+"/g,'');
    return m;
  }
})();
