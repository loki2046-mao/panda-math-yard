/* 三、四年级。提示只读当前题和教具位置，重来、换题和用教具试试都能重新推断。
   每一行依次为课号、起手时可检验的猜想、可选的收尾依据。 */
;(()=>{
'use strict'
const focus=new Map(`
n-carry-3|都添好后，除去一整捆还剩几颗？|十个一换一个十。算十位时，别漏掉这整捆。
n-regroup-3|十位没有珠子，先拆哪一位？|先拆一个百，换出十个十。再拆一个十给个位。
n-mul-1|每凑满一捆，进位数就多几？|每满十颗就换成左边一位的一个单位，满几个十就进几。
n-mul-2|右边剩几列才正好表示个位？|左块每十列算一组，乘出的是几个十，末位写在十位。
n-div-1|再多给每人一个十，够分吗？
n-priority|如果先加，第一个数也要跟着乘。这里有括号吗？|先乘，只有后两个数要相乘。要让前面的加数也参与乘法，就得加上括号。
n-parentheses|遮住括号外面的数，里面是一份什么？|括号里的和是一整份。算好一份，才能知道几份合起来是多少。
n-tenths|涂完一行，还差几行才是整个 1？
n-decimal-simple|一颗代表 1，还是代表 0.1？
n-fraction|取走一格，整条原来分的份数变了吗？
n-compare-parts|先看两条都从哪儿起，再猜哪段涂色更长。
n-like-plus|红条接上去后，每格会变窄吗？
n-like-minus|盖住的格还要数吗？整条还分几份？
n-zero-times|开一个空盒，珠子总数增加了几颗？
n-zero-divide|倒过来想乘法，方框能只填一个数吗？
n-estimate-mul|替换后每组多了还是少了？|每组都按新数去算。每组多估一点，总数也会偏大，少估则偏小。
n-estimate-div|最近的整十数能刚好分完吗？|先找能分完的整十数，再比谁更接近。这样既好算又接近原来的商。
n-zero-quotient|每个人都能拿到一个整十吗？
p-3-upper|故意多算几个人，还能坐下吗？
p-3-reverse|记住开头的数，反算后能对上吗？
p-3-one-minus|整条还没剪时，一共有几格？
p-3-remainder|只数每个人手里的，漏了哪里？
p-3-oral-plus|跳完整十后，个位上的数字变了吗？
p-3-oral-minus|先退整十。再退几个一，会跨过整十吗？
p-3-lower|少算几个人后，还会越过座位线吗？
p-3-tens-change|暂时盖住末尾的零。现在数的是什么？|加减的是几捆十，最后要把每捆都换回十个一。
p-3-tens-mul|一组里有几捆？有几组这样的捆？
p-3-inside-zero|十位写着零，算出的积十位也一定是零吗？
p-3-collection|先看一份，里面有一个梨还是好几个？
p-3-div-unit|一排给一个人。一个蓝包里有几张？
p-3-div-first|先看百位，每份能分到一个百吗？
p-3-div-end|每次买十支。到最后，余钱还能单买一支吗？
p-3-times-ten|先摆一排，再猜十排是几盒。
g-millimeter|从 0 到 1，数刻度线还是数小格？|两个相邻刻度之间才是一格。0 是起点，不能当作走完了一格。
g-kilometer|黄色短段的单位和前面整段的一样吗？
g-route|走完第一段先停一下。现在能看出终点方向吗？
g-lines|看两头，哪些是固定的，哪些还能往外伸？
g-perimeter|走完两条边，到起点了吗？
g-notch|剪掉一个角，面积变小，周长也变小吗？
g-area|先猜一行有几格，铺完一行再数行数。
g-area-unit|一条边分成十份，整块会只有十格吗？
g-shortest|上去的一段缩短时，下来的一段会怎样？
p-3-opposite|站到小桥上，东西和南北会怎样变？
p-3-same-area|数一数，改成两排后哪些边藏起来了？
p-3-max-square|如果横着再多留一格，还能是正方形吗？
p-3-surface|长的那块一定大吗？先选一块试试。
p-3-tiles|第一排已经铺好。沿着长摆，能放几块砖？
r-times|先指一指，谁的棋子算一整份？
r-factor|下面每圈的枚数，应该和谁一样多？
r-base|每份多放一枚，能分成的整组会更多吗？
r-unitary|盒数变多，每盒也要多放几支吗？
r-fixed-total|每袋装得少了，要用的袋子会怎样变？
p-3-exact|一辆大车也不用，能全部装满运完吗？
p-3-cartons|先算一箱的钱，和先数所有瓶子，求出的总价一样吗？
p-3-overlap|接头多叠一点，接好后的总长会怎样？
p-3-lawn|只换一块要多花多少？剩下的钱够再换一块吗？
l-table|先用手指挡住另两队。剩下的两格该怎么合？
p-3-join-table|换了班级，项目名称还能共用一行吗？
l-elapsed|长针走到 12 以前，路程要算进去吗？
l-day|下午和上午指针重合，电子钟也会一样吗？
l-seconds|每排有几个十秒？最后一排还差多少才满？
l-month|7 月和 8 月能都是大月吗？翻开两张比一比。
l-leap|先看年份的末两位。是整百年吗？
l-ton|先装一排。它有多少千克？相当于几吨？
l-match|只换饮料，能配几份不同的早餐？
l-overlap|两个组都参加的同学，合圈后应该站在哪里？
e-weekday|今天算第 0 天。往下跳一行，星期几会变吗？
p-calendar|一个方块能同时亮出两个面上的数字吗？
p-3-code|用手指把号码分成三段。少写一个零，位置会乱吗？
p-3-midnight|过了午夜，钟上的 24 时会变成什么？
p-3-round-robin|甲队碰乙队，和乙队碰甲队算几场？
p-3-tick|盯住分针。秒针走半圈，它会走一整格吗？
p-3-endtime|先找整点。再数到站前还要走几格。
p-3-span|展出的第一天开门吗？数日期，还是数中间的空？
p-3-choose|零能站在十位吗？换到个位呢？
n-mul-3|把两块分开后，哪块的积要从十位写起？|整十这一块，每组都有十列。即使乘的是十位上一个数字，算出的也是几个十。
n-div-2|再分一轮还能人人有份吗？要是剩了几个十，该怎么办？
n-read-large|先把个级单独读一遍，哪几个零在两个数中间？
n-write-large|万级的数字靠左还是靠右？两种写法读起来一样吗？
n-wan|末尾有好几个零。换单位时每个零都要去掉吗？
n-decimal-compare|位数多的小数一定大吗？先对齐小数点。
n-round-big|先猜更接近左边还是右边的整万数。
n-round-decimal|先找两刻度的正中间，黄签在它哪一边？
n-add-laws|先找一对能凑成整十或整百的数。|把这两个加数挨着放。只交换了次序，一个也没少，和就不变。
n-mul-laws|哪两个数先乘，可以得到末尾有零的数？|同样的三个因数连乘，先乘哪两个都行。先凑整，后面更好算。
n-distribute|哪条边的长度相同？拼完后哪条边变长了？
n-division-rule|只动上面一个数，能保证商不变吗？|两行一起缩小，等于一起改用整捆来数。每组和总数换了同样的单位，组数不变。
n-hundredths|一行能换成几个散格？一行占整板的几分之几？
n-decimal-plus|十颗百分之一，合起来要进到哪一位？
n-decimal-minus|百分位不够减，先去检查左边哪一位？
n-decimal-zero|如果零在小数点后面的中间，还能随便擦掉吗？
n-shift|盯住同一个数字。点移一格，它到了哪一位？
n-product-rule|先猜摆两块时，是哪一个因数变了？
n-brackets|把中括号看成一整块，里面还有哪一层？
p-grid-four|方框往右挪一格，哪些数留下了？哪些换了？
p-4-abacus|同在十位，上珠靠梁和下珠靠梁增加的一样多吗？
p-4-million|把十摞纸叠起来，纸张数和厚度会一起变吗？
p-4-calc|多按一个 1，结果多出一个什么数字？
p-4-inverse-sum|红段移走后，还剩哪一段？合起来能回到总长吗？
p-4-inverse-product|先看一行放几个。把各行合回去，个数会变吗？
p-4-sub-law|两段读过的页数接起来，是书里的哪一部分？
p-4-div-law|一盒有几包？所有盒子里一共有几包？
p-4-change|两次花的钱能凑成整元吗？先对齐小数点。
p-4-decimal-read|把零遮住再读，零后面的数字还在原来的位置吗？
p-4-metric|整米先不动。短短的一厘米是一米的几分之几？
p-4-decimal-wan|改写和取近似数，哪一步才会改变原数的大小？
p-4-align|只把末尾对齐，十分位会对着哪一位？
p-4-dec-law|先看小数部分，哪两个加数能凑成一个整的 1？
p-4-group-ten|右档再添几颗能凑十？凑十后看左档。
p-4-large|两个数位数一样多，要先看左边还是右边？
p-4-natural|把你想到的最大数写下来。往右再走一步呢？
p-4-round-yi|亿位旁边是哪一位？再往右看一位会选错吗？
p-4-memory|屏幕和内存有两处。你想让哪一处的数改变？
p-4-long-zero|先找末尾连续的零。夹在中间的零能拿走吗？
p-4-trial-first|先把前两位读作几个十，能分出一个整十的商吗？
p-4-trial|红线外冒头了吗？如果没冒头，还够放一组吗？
p-4-div-tail|已经装了几个十盒？最后一点能再装满一盒吗？
p-4-quotient|先看总数和每组个数，哪一个保持不变？
p-4-restore|现在剩下的是几捆，题目问的是几根？
g-protractor|先估角比直角大还是小。量好后再比一比。
g-straight|原来转了半圈还是一整圈？先定总数，再找剩下的。
g-parallel|先找两线交点，找不到就看看间隔变不变。
g-triangle-sum|三个顶点碰在一起，最外面的两条边会排成什么？
g-triangle-sides|两短棒相加刚好等于长棒，里面能留出空地吗？
g-triangles|三角形中有一个锐角，够不够给它分类？
g-shift|两个图中间的空白，和红点走过的路一样长吗？
g-axes|同一道折痕，反过来折算新的一条吗？
g-quads|只发现一组平行，就能马上认定是梯形吗？
g-hectare|一个格子表示多大的地？先算完一行再往下铺。
g-tri-by-side|先猜哪两边等长。排成一排后，看右端能不能对齐。
g-copy-segment|圆规两脚张开后，搬动时能改变开口吗？
g-draw-angle|注意左端标的是 180°。盘上的数会越来越大吗？
g-mirror-grid|从红点走到虚线用了几格？再往右走同样远。
p-stack-compare|先猜高出的一块会挡住谁。转正后，哪几个格子重合？
p-4-para-height|底边不动，倾斜的边能直接当高吗？|两条平行边之间有许多条高。每条都垂直于底，长度相等。
p-4-trap-height|两条腰长短可以不同。上下两底之间的宽度呢？|从上底到下底，垂直走过的距离才是高。沿斜腰走会更远。
p-4-triangle-height|从底边的对面找顶点。它能向这条底作几条高？|从对面的顶点向底边作垂线，顶点到垂足的这段就是对应的高。
p-4-normal-height|先停在斜着的位置，再往右滑。哪一段最短？|红点到直线上有许多条线段，垂直的那一条最短，用它的长度表示距离。
p-4-brace|一起推动两个框，哪一个框里的角会变？
p-4-polygon|连一条对角线，哪两个角被分成了两块？
p-4-curve|把凸出的部分搬过去，是添了一块还是换了位置？
p-4-angle-left|已涂的弧和没涂的弧，合起来要有多大？
p-4-parallel-ruler|只把尺边贴住蓝线就够了吗？还要经过哪个点？
p-4-rectangle|两根竖线向上长得一样快，上面两点会靠得更近吗？
p-4-trap-kind|先认出两条底。剩下的两边满足什么条件？
r-price|每本多花一元，所有本子合起来只多花一元吗？
r-cost|每加一本，总价就增加多少元？
r-count|每拿一本，余钱要减少多少？试到刚好花完。
r-sum-diff|先遮住多出来的那一截。剩下两段能对齐吗？
r-sum-times|甲班占几份？两班合起来要不要再算乙班的一份？
r-diff-times|把两班同样多的那一份遮住，露出几份？
r-distance|先开一秒。下一秒还走这么远吗？
r-speed|时间不动。每秒多走一米，终点会向哪边移？
r-time|先开一秒，看看全程有几段这样长的路。
r-meet|先走一秒。两辆车都在帮忙缩短空隙吗？
r-catch|先走一秒。蓝车前进的路，全都用来缩短间距了吗？
r-surplus|从有剩到不够，先要用掉哪些糖？还要再补多少？
p-tickets|同样换成团体票，大人和孩子都少付钱吗？
p-4-boats|先试只租大船，再去掉一艘，让小船补位。哪种便宜？
p-4-quiz|先翻错一道。总分只减少扣掉的分数吗？
l-bars|先看左边相邻两个刻度。每格都表示一分吗？
l-pairbar|先找到班级，再看颜色。两根柱子的哪一截才要数？
l-mean|从左边挪一块到中间，两堆的差会小几块？
e-groups|先找范围两头的数。刚好到上限的要不要放进去？
p-meal|热量够了，脂肪也一定符合吗？两条都检查。
p-4-fair|先猜总数多的队能不能赢。再比每个人分到的球数。
p-4-draw-bar|一整格代表几个人？多出半格能表示几个人？
p-4-bar-unit|先看最高的那根柱。八格合起来够它用吗？
l-parallel|洗杯稍晚一点开始，水烧好后一定得等吗？
l-cakes|第二轮就让两张都烙完，第三张的两面来得及吗？
p-horse|田忌的马都跑不过齐王的上等马。让谁去跑这一场？
p-monk|先把一个馒头分成三份。每换一人，究竟多用几份？|小和尚吃一份，大和尚吃九份。原来的一份已经给过了，换一人只要再补八份。
p-4-count-game|从终点向后跳三格。对手走一步，你要补几步？
`.trim().split('\n').map(s=>{const [id,...pair]=s.split('|');return [id,pair]}))

const nums=s=>(s.match(/\d+(?:\.\d+)?/g)||[]).map(Number)
function teach(id,m){
 const p=m.lab
 if(!p)return m
 const originalGoal=p.goal
 let [first,end]=focus.get(id),mid,stage
 const q=m.q,[a,b,c,d,e]=nums(q)
 const why=s=>{m.insight=s;m.checkpoint.why=s;return s}
 const last=s=>{m.steps.at(-1)[1]=s;return s}
 const direction=(v,low,high)=>v<p.target?low:high
 switch(id){
 case 'n-regroup-3':
  if(Math.floor(a/10)%10){first='个位不够减。把十位的一颗拆开，个位能多几颗？';end='十位少一个十，个位多十个一。记得用借出以后的十位再减。'}
  break
 case 'n-mul-1':
  if(a%10)break
  first='个位的积已经是零了。图里的一颗代表几个一？'
  p.goal='个位先写 0。向下拖出 '+b+' 排，每排有 '+Math.floor(a/10)%10+' 个十。'
  end='每十个十换一个百。十位乘出的整百要进到百位。'
  break
 case 'n-mul-2':case 'n-mul-3':{
  const tens=b-b%10
  mid=v=>v<tens?'左边再添 '+(tens-v)+' 列，就能留下 '+b%10+' 个一在右边了。':'左块除了整十还多出 '+(v-tens)+' 列，把零散的列还给右块。'
  end='左边 '+tens+' 列是 '+tens/10+' 个十。'+a+' × '+tens/10+' 算出的是几个十，末位要和十位对齐。'
  break
 }
 case 'n-zero-divide':
  if(!a&&!b)end='乘 0 都会得到 0，填哪个数都行。商必须是一个确定的数，所以这个除法没有意义。'
  break
 case 'n-estimate-mul':case 'n-estimate-div':
  m.checkpoint.why='估算时把原来的数换成了附近的数，所以写约等号。换过以后的简便算式才用等号。'
  m.insight=id==='n-estimate-mul'?'保留原来的组数。每组多估或少估一点，合起来也会偏大或偏小。':'先找能整除的整十数，再选最接近原来总数的那个。'
  break
 case 'p-3-upper':case 'p-3-lower':
  mid=()=>id==='p-3-upper'?'第一队多留了座位。第二队也多留一点，看看会不会超过红线。':'第一队先少算一些。第二队也往小估，看看还能不能越过红线。'
  if(id==='p-3-upper'&&a===Math.ceil(b/10)*10+Math.ceil(c/10)*10)
   last('估大后刚好坐满，实际人数更少，一定够坐。')
  break
 case 'p-3-oral-plus':case 'p-3-oral-minus':{
  const sign=id==='p-3-oral-plus'?1:-1,x=a+sign*Math.floor(b/10)*10
  mid=()=>'现在落在 '+x+'。从这里再向'+(sign>0?'右':'左')+'跳 '+b%10+' 格，别回到起点。'
  break
 }
 case 'p-3-tens-change':case 'p-3-tens-mul':{
  const u=q.includes('个百')?'百':'十'
  mid=()=>'先看有几个'+u+'。算出的数还带着“'+u+'”这个单位。'
  if(id==='p-3-tens-mul')end='一份有 '+a/(u==='十'?10:100)+' 个'+u+'，有 '+b+' 份。每份都按同样的单位来数。'
  break
 }
 case 'p-3-div-unit':{
  const extra=a%c
  p.goal='向下拖黄点，一排给一个人。'+(extra?'蓝包和黄纸都要分得一样多。':'每个蓝包有 '+c+' 张，按整包平均分。')
  mid=v=>'摆好 '+v+' 排，还要再摆 '+(b-v)+' 排。对一对，各排的纸一样多吗？'
  break
 }
 case 'p-3-cartons':
  end='按箱算，每箱 '+a*b+' 元。按瓶算，一共 '+b*c+' 瓶。两次算的都是同一批果汁。'
  break
 case 'p-3-div-first':
  end=Math.floor(a/100)>=b?'每份够分到整百，就把第一个商写在百位。':'每份分不到一个百，把百换成十，和原有的十合起来分。'
  break
 case 'p-3-collection':
  mid=v=>direction(v,'分子告诉你要取几份。还差 '+(p.target-v)+' 份。','圈多了。往左退，每次退一整份。')
  break
 case 'p-3-div-end':
  mid=v=>'已经买了 '+v*10+' 支。再买十支要 '+10*a+' 元，余钱够吗？'
  break
 case 'p-3-times-ten':
  mid=v=>'一排 '+b/10+' 盒。已经有 '+v+' 排，再摆 '+(10-v)+' 排。'
  break
 case 'p-3-surface':{
  const [x,y]=nums(m.steps[1][0]),[w,h]=nums(m.steps[1][1])
  stage=v=>'铺过 '+v+' 列'
  mid=v=>'蓝板铺出 '+Math.min(x,v)*y+' 格，绿板铺出 '+Math.min(w,v)*h+' 格。还没铺满，先别下结论。'
  end='同样大的方格，蓝板铺满要 '+x*y+' 格，绿板铺满要 '+w*h+' 格。比格数就能比面积。'
  break
 }
 case 'p-3-tiles':
  p.goal='先数第一排有几块，再向下拖黄点铺满地面。'
  mid=v=>'每排 '+(a*10/c)+' 块。铺了 '+(v+1)+' 排，还有 '+(p.max-v)+' 排。'
  break
 case 'p-3-exact':
  mid=v=>{const r=a-v*b;return r%c?'余下 '+r+' 吨再用小车运，还剩 '+r%c+' 吨，装不满一车。':'余下 '+r+' 吨刚好装满 '+r/c+' 辆小车。记下一种。'}
  break
 case 'p-3-overlap':
  mid=v=>direction(v,'重叠还不够。再向左移，注意右端也跟着左移。','接头压得太长，往右拉回去一点。')
  break
 case 'p-3-lawn':{
  const cost=i=>a*b*((2-i)*c+i*d)
  mid=()=>cost(1)>e?'一块贵的就超了预算。再试两块，比较三笔钱。':'一块贵的还剩 '+(e-cost(1))+' 元。再换一块要多付 '+(cost(2)-cost(1))+' 元，够吗？'
  end='按从便宜到贵排列，三笔总价是 '+[0,1,2].map(cost).join('、')+' 元。找不超过 '+e+' 元的最后一笔。'
  break
 }
 case 'p-calendar':{
  const turn=q.includes('倒过来'),side=q.includes('十位用')
  p.replay=[82,224,366,510].map(x=>({tap:[x,93]}))
  first=turn?'乙块缺少 9。哪一个数字转半圈能帮忙？':side?'先看十位，哪个日期块上能找到这个数字？':'十位和个位要同时朝前。能只在一块上写这个数字吗？'
  p.goal='按顺序点月份、十位、个位和星期。'+(turn?'看乙块为什么翻转。':side?'留意甲块放在了哪里。':'两块都要有这个数字吗？')
  mid=v=>['','月份就位了。对着下面两行数，找十位。','十位用了甲块，个位要用另一块。','还差星期。星期日藏在底座上。'][v]
  end=turn?'乙块的 6 转半圈，就能当作 9，省出一个面。':side?'只有甲块上有 3，摆 31 时要让它站在十位。':'要同时看见两个 '+m.a+'，甲乙两块上都得有 '+m.a+'。'
  break
 }
 case 'p-3-code':
  mid=v=>v===1?'这是年级，只占一位。往右找两个一组的数字。':'这是队员的序号。班级在它的左边。'
  break
 case 'p-3-tick':
  mid=v=>v%60?'再走 '+(60-v%60)+' 秒，秒针就转完这一圈。盯住蓝针。':'刚走完 '+v/60+' 圈。蓝针离虚线有几小格了？'
  break
 case 'p-3-endtime':
  mid=v=>direction(v,'还剩 '+(p.target-v)*5+' 分钟。再走几格？','多走了 '+(v-p.target)*5+' 分钟。向左退。')
  break
 case 'p-3-span':
  mid=v=>direction(v,'起始那天已经圈上了。看下一格是哪一天。','已经过了闭展日，往左退一天。')
  break
 case 'p-3-choose':
  mid=v=>'十位固定后，个位要避开用过的卡片。检查有没有漏掉 0。'
  break
 case 'n-shift':
  end=q.includes('÷')?'每左移一位，同一个数字表示的大小就变成原来的十分之一。':'每右移一位，同一个数字表示的大小就变成原来的十倍。'
  break
 case 'p-4-million':
  mid=v=>'纸张数已经乘了 '+v+' 次 10。每张一样厚，厚度也要跟着乘。'
  break
 case 'p-4-inverse-product':
  mid=v=>'圈出的 '+v+' 行里，每行一样多吗？继续把剩下的也按行圈好。'
  break
 case 'p-4-div-law':
  stage=v=>'打开 '+v+' 盒'
  mid=v=>'已经露出 '+v*c+' 包。全部打开后，数一数共有几包要平分。'
  break
 case 'p-4-decimal-read':
  mid=()=> '小数点右边逐位读，试试把 0 漏掉，后面的数会不会换位置。'
  break
 case 'p-4-group-ten':
  mid=()=> '同一档满十颗才换。再添一颗，盯住它左边的一档。'
  break
 case 'p-4-long-zero':
  mid=v=>'还原了 '+v+' 个末尾的零。哪个因数还要乘十？'
  break
 case 'p-4-natural':
  end=why('一个也没有时用 0 表示，0 是最小的自然数。每个自然数加 1 都能得到更大的自然数。')
  break
 case 'p-4-trial-first':
  end=m.a===1?'前两位只有 '+Math.floor(a/10)+' 个十，凑不够 '+b+' 个十。改从个位开始写商。':'前两位有 '+Math.floor(a/10)+' 个十，够分出整十。十位写首商，个位还要接着分。'
  last(m.a===1?'首商直接写在个位，商只有这一位。':'商从十位写起，再写到个位，一共两位。')
  break
 case 'p-4-trial':{
  const check=v=>{const group=m.a+v-p.target,r=a-group*b
   return r<0?'用原除数 '+b+' 乘，多了 '+(-r)+'。向左减少一组。':r>=b?'还剩 '+r+'，够再装 '+b+' 个。向右加一组。':'还剩 '+r+'，小于 '+b+'，又没有超过总数。这次试商合适。'}
  first=check(p.init);end=check(p.target);mid=check
  break
 }
 case 'p-4-quotient':{
  const total=q.includes('只把被除数')
  first=total?'每组不变，东西多了，组数会怎样变？':'总数不变，每组要装更多，组数会怎样变？'
  mid=()=>total?'每组大小没变，再增加一批，数数多了几组。':'看看一个新框能装下几个原来的小组。'
  end=why(total?'每组大小不变，物品变为原来的 '+d+' 倍，组数也变为原来的 '+d+' 倍。':'总数不变。原来 '+d+' 组合成现在 1 组，原来的组数要除以 '+d+'。')
  break
 }
 case 'g-triangle-sides':{
  const gap=a+b-c
  first='先猜猜两根短棒摆平以后，能重叠、刚好接上，还是差一截？'
  mid=()=>gap>0?'摊平时重叠了 '+gap+' 厘米。把两根往上抬，试着让尖端刚好碰上。':gap===0?'两个尖端刚好接上。如果立起来，尖端还碰得到吗？':'平放都差 '+(-gap)+' 厘米。立起来能让这段空隙消失吗？'
  end=a+' ＋ '+b+(gap===0?' ＝ '+c+'，只能排成直线，中间没有围出空地。':gap>0?' ＞ '+c+'，两棒立起后可以接在一起，围出空地。':' ＜ '+c+'，两棒摊平都接不上，没法围起来。')
  break
 }
 case 'g-axes':
  end=q.includes('等边')?'从任意一个顶点折向对边中点，两半都能重合。换一个顶点就换了一条折痕。':q.includes('正方形')?'横着、竖着对折都行。两条对角线也都能让两半完全重合。':'长和宽不一样。沿对角线折，长边会比宽边多出一段，不能重合。'
  break
 case 'l-mean':
  mid=v=>'左边还剩 '+(a-v)+' 块，中间现在有 '+(b+v)+' 块。一边少一块，另一边多一块，差就少两块。'
  end='每挪一块，左边少一块，中间多一块。'+(a+b+c)+' 块一直没变，三堆一样高时每堆就是平均数。'
  break
 case 'p-4-bar-unit':
  end='八格最多表示 '+8*m.a+' 辆，数量最多的 '+Math.max(a,b,c)+' 辆也能画下。这是能用的最小刻度。'
  break
 case 'l-seconds':
  mid=v=>v>m.a?'已经超过题目里的时长了，往回退一点。':v<60*a?'还剩 '+(60-v%60)+' 秒就能填满这一行。一整行相当于一分钟。':'整分钟装好了。最后一行还要填 '+(m.a-v)+' 秒。'
  end='前 '+a+' 行有 '+a*60+' 秒。余下的 '+b+' 秒不足一行，只把这几秒加上去。'
  break
 case 'g-draw-angle':
  why('这道题从标着 180° 的左端出发。角每张开一格，盘面读数就少 10°，要分清张开的角和终点刻度。')
  break
 case 'p-stack-compare':
  end=m.steps.at(-1)[1]
  break
 case 'p-4-polygon':
  mid=v=>'每连一条线就多分出一块。已经分成 '+(v+1)+' 块，检查还有哪块没有分成三角形。'
  break
 case 'p-4-curve':
  mid=()=> '半圆还没完全填进缺口，移动时留意半圆的大小有没有变。'
  break
 case 'p-4-rectangle':
  mid=v=>direction(v,'两端都要升到 '+b+' 厘米，还差 '+(p.target-v)+' 格。','竖边太长。两端一起往下降一格试试。')
  break
 case 'p-4-trap-kind':{
  // 两底相差六格。左腰竖直在偏移 0 格处，右腰竖直在偏移 6 格处。
  const left=q.includes('左腰'),right=q.includes('右腰')
  const start=left?3:0,target=left?0:right?6:3
  p.init=start;p.target=target;p.solved=v=>Math.abs(v-target)<1e-5
  p.goal='把上底的黄点向'+(left?'左':'右')+'拖，'+(left?'对齐左端，看左腰。':right?'对齐右端，看右腰。':'让两条绿色的腰一样长。')
  p.replay=[{drag:[[68+34*start,72],[68+34*target,72]]}]
  p.buttons=[['往左一格',v=>v-1],['往右一格',v=>v+1]]
  m.draw=x=>m.scene(start+(target-start)*Math.min(x,1),Math.max(0,x-1))
  p.tap=o=>Math.min(p.max,Math.max(0,o.v0+(o.v0<target?1:-1)))
  mid=v=>(v<target?'再往右':'再往左')+'挪一格，'+(left?'比较两条底的左端。':right?'比较两条底的右端。':'比较左右两边空出的格数。')
  end=left||right?(left?'左':'右')+'腰把两条底垂直连起来，能看到两个直角。':'两边各空出三格，左右两腰一样长。'
  break
 }
 case 'p-tickets':
  p.goal='数一数人头。先点「分别买」，再点「看团购」，比较两笔总价。'
  p.replay=[{key:'tool:0'},{key:'tool:1'}]
  mid=()=>a+b<10?'数数空位。实际人数够十人吗？':'每个大人省 4 元，每个孩子多花 4 元。哪种人更多？'
  end=a+b<10?'人数不到十人，不能用团体票价。':'团体票每位大人省 4 元，每个孩子多付 4 元。大人和孩子一对一配好，哪边还有剩？'
  break
 case 'p-horse':
  p.goal='点下面一组出场顺序，或点跑道换一组。蓝马是齐王的，试到田忌的绿马赢两场。'
  end='下等马去跑赢不了的一场，上等马对中等马，中等马对下等马，各赢一场。'
  break
 case 'p-monk':
  mid=v=>'大和尚用 '+9*v+' 份，小和尚用 '+(a-v)+' 份。再换一人，用掉的总份数会多几份？'
  break
 }
 const tune=(tool,exam=false)=>{
  const raw=tool.hint,practice=tool.practiceHint,started=tool.init
  const help=(fn,v,hidden)=>{
   if(tool.solved(v))return !hidden&&end?end:fn(v)
   if(v===started)return first
   return mid?.(v)||fn(v)
  }
  tool.hint=v=>help(raw,v,exam)
  if(practice)tool.practiceHint=v=>help(practice,v,true)
  if(stage){
   const label=tool.label
   tool.label=v=>tool.solved(v)?label(v):stage(v)
  }
 }
 tune(p)
 if(m.exam&&m.exam!==p&&m.exam.init===p.init&&m.exam.max===p.max&&m.exam.goal===originalGoal){
  m.exam.goal=p.goal
  if(p.replay)m.exam.replay=p.replay
  tune(m.exam,true)
 }
 if(m.action===originalGoal)m.action=p.goal
 return m
}
for(const t of all){
 if((t.grade!==3&&t.grade!==4)||!t.make||!focus.has(t.id))continue
 const make=t.make
 t.make=n=>teach(t.id,make(n))
}

// 课程载入后，首帧的「看手势」和触摸复查都指在实际可移动的部件上。
if(typeof pageExperiments!=='undefined'){
 const drag=(x,y,X,Y)=>({drag:[[x,y],[X,Y]]}),tap=(x,y)=>({tap:[x,y]})
 const examples={
  67:[drag(84,141,269,141),drag(269,141,516,141),{key:2}],
  69:[drag(186,100,360,100),drag(360,100,389,100)],
  71:[drag(183,50,265,132),drag(265,132,183,214),drag(183,214,101,132)],
  72:[drag(432,85,276,175),drag(380,85,328,175)],
  137:[drag(151,105,286,105),drag(286,105,331,105),drag(331,105,466,105),drag(466,105,556,105)],
  179:[tap(64,72),tap(64,126),tap(64,180)],
  183:[drag(73,79,529,79),drag(529,79,73,79)],
  188:[drag(104,194,180,194),drag(180,194,300,194),drag(300,194,470,194)],
  309:[0,1,2,3].map(i=>tap(72+57*i,94))
 }
 for(const [i,replay] of Object.entries(examples)){
  const p=pageExperiments.get('34-'+i)
  if(p)p.replay=replay
 }
}
})()
