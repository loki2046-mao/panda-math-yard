// Practice-only prompts. A solved manipulation is followed by a separate student answer.
function givePracticeClue(id,m){
 const p=m.exam
 if(!p)return
 let clue
 switch(id){
  case 'n-carry-3':clue='个位留下的散珠写在哪儿？把扎好的整捆送到十位，再看看十位有没有新的整捆。';break
  case 'n-regroup-3':clue='看十位借给个位之后还剩几个十。退过位的那一列，要用现在剩下的珠子继续减。';break
  case 'n-mul-1':clue='先数这个数位的整捆和散珠。算左边一位时，别漏掉进过来的整捆。';break
  case 'n-mul-2':clue='左边的整十列和右边的零散列分别有多少格？两块高度相同，别把左边只当成几个一。';break
  case 'n-decimal-simple':clue='先把小数点对齐。看十分位有没有和个位换过珠子，再算个位。';break
  case 'n-like-plus':clue='沿着拼好的彩条从左数到右。蓝格和红格都算，整条原来分的份数有没有变？';break
  case 'n-like-minus':clue='红条盖住的是拿走的那一段。还露着几格蓝色？每一格是整条的几分之一？';break
  case 'l-table':clue='沿着框住的队名向下读，把这个队两场的分数合起来。别把同一行别的队也算进来。';break
  case 'l-seconds':clue='每个满行相当于一分钟。先把这些整分钟换成秒，再看看最后一行还走了多远。';break
  case 'l-ton':clue='先把限载换成千克。数一数完整的货箱，再用箱数乘每箱质量检查有没有超重。';break
  case 'l-match':clue='从每种面包出发，沿线找能搭配的饮料。每条线就是一种早餐，别从另一头重复数。';break
  case 'l-overlap':clue='从左到右分开看，只参加篮球的、两组都参加的、只参加足球的。中间重合的人只能数一次。';break
  case 'p-calendar':clue='先只看日子。十位、个位能不能同时朝前？找出两块上都要写的那个数字。';break
  case 'n-mul-3':clue='先算右边几列，再算左边几捆十列。写第二个积时，最右边的数字应该和哪一位对齐？';break
  case 'n-add-laws':clue='换过位置的黄卡和哪一张凑了整？把还没参加凑整的加数再加进去。';break
  case 'n-mul-laws':clue='先用换到一起的两个因数凑整。还有哪张卡没用过？接着乘它。';break
  case 'n-distribute':clue='指一指拼好后没变的那条边。另一条边由哪两段组成？用拼好的长和宽求整块面积。';break
  case 'n-decimal-plus':clue='从小数点右边最末一列往左算。哪一列凑满一捆，就往左边那一列多添一个单位。';break
  case 'n-decimal-minus':clue='先看百分位借来的珠子来自哪里。往左算时，借出过的那一列还剩多少？';break
  case 'p-grid-four':clue='每个绿点记一个合适的方框位置。看遍所有能当左上角的格子，再数绿点。';break
  case 'g-axes':clue='沿图中的每条折痕想象对折，数不同的折痕。顺着同一条线反过来折，仍是原来的折痕。';break
  case 'g-mirror-grid':clue='先数红点到虚线有几格。从虚线向另一边走同样多的格，最后读绿点所在的列号。';break
  case 'p-stack-compare':clue='沿指定方向看甲、乙，先对齐底边。逐列对比露出来的方格，数量和位置都要检查。';break
  case 'p-tickets':clue='先数实到人数，看看够不够团购门槛。人数达标后，再比较两种买法的总价。';break
  case 'l-bars':clue='从蓝柱顶沿横线向左看。找相邻两个刻度，数每格代表多少分，再读横线的高度。';break
  case 'l-pairbar':clue='只看框里同一班的两根柱。从蓝柱顶到橙柱顶相差几格？用纵轴的刻度把格数换成本数。';break
  case 'l-mean':clue='每挪一块，积木总量不变。把三堆摆平了，只数其中一堆，再用原来的总数验一验。';break
  case 'e-groups':clue='看绿框中每个数都在规定范围内吗？两端也要算。题目要数同学的人数，不用把跳绳次数加起来。';break
  case 'p-meal':clue='先看热量条有没有够到线，再看脂肪条有没有超过线。刚好碰线也符合要求，两条都要检查。';break
  case 'l-parallel':clue='把同时做的时间在横轴上只走一遍。等两件事都做完，再接上只能放在最后的泡茶时间。';break
  case 'l-cakes':clue='沿着每张饼的正面、反面各找一次。数锅用过几轮，每轮同时烙的两面只算一次时间。';break
  case 'p-horse':clue='从上到下读田忌的出场顺序。每一场和同排的齐王马比，检查需要赢的场次够不够。';break
  case 'p-monk':clue='从全是小和尚想起。每换成一个大和尚，要多用几份馒头？把还要补出的份数按这个数分组。';break
  case 'n-unlike-plus':clue='先认出两条都能用的小格。数接在一起的蓝格和红格，把结果写成分数后再检查能不能约分。';break
  case 'n-unlike-minus':clue='对齐小格后，只看没有被红条盖住的蓝色部分。每格是整体的几分之一？写完再检查约分。';break
  case 'p-fish':clue='先在原图找红点。横着数列，竖着数行，按题目分别改变两个数，写坐标时先横后竖。';break
  case 'p56-frame':clue='看拉斜前后，底边没变，绿色的高缩短了多少？减少的面积可以用底乘这段高度差。';break
  case 'p56-tri-slide':clue='顶点换了位置，垂直到底边的绿线有没有变长？用现在的底和高求三角形面积，别忘了取一半。';break
  case 'p56-build':clue='从上面找出每一摞的位置，再从正面、左面确认各摞多高。把前后排各摞的块数合起来。';break
  case 'p56-turn-grid':clue='先找转动中心，再从中心朝红点比画。题目要的是红点现在在哪个方向，不用回答转动的方向。';break
  case 'p-bridge':clue='从车头刚上桥到车尾刚离桥，车头已经越过桥的另一端。它走的总路程里，哪一段才是车长？';break
  case 'p-return':clue='红点折回后和绿点相遇。把两人的路程接起来，能拼成几段单程？再看他们每分钟合走多远。';break
  case 'p56-square':clue='先比左右两图相差几行。每行都摆着同样多的方块，题目问多了多少块，还要用上每行的块数。';break
  case 'p56-tile':clue='看横、竖方向是不是都没有余下的缝。能铺满的方砖中，还能换更大的边长吗？';break
  case 'l-line':clue='从两个时刻对应的点分别向左读温度。找后来比先前多出的那段高度，注意每小格代表多少度。';break
  case 'e-twolines':clue='对准题目指定的那一天，找到蓝点和橙点。读出两地的温度，求同一天这两个读数的差。';break
  case 'p56-plot':clue='只比较相邻两周。把每一段上升的高度都算出来，再取增加最多的那一段。最高的点和最大的增幅要分清。';break
  case 'l-scale':clue='左右一样重时查盘外，不一样重时查较轻的一端。回想每次缩小范围的过程，一共用了几次天平？';break
  case 'e-tier':clue='从全程中去掉起步费已经包括的那段，剩下的才逐千米收费。最后还要把起步费算进去。';break
  case 'e-boxes':clue='贴合处每个盒子各藏住一个面。先挑最大的贴合面，想想两个盒子一共省下几张这样大的纸。';break
  case 'p56-sticks':clue='先数最左边一个方形用掉的棒。往右每添一个方形，红色接缝已经有了，只数新添的棒。';break
  case 'n-negative':clue='先看红珠在零点的哪边，再数它离零点隔了几格。写答案时记得把方向也表示出来。';break
  case 'p-odd':clue='每圈新添的格子正好对应一个奇数。最外圈铺完后成了正方形，看看总共有几行、每行几格。';break
  case 'p-halves':clue='盯住最后还没涂色的那一小段。它每次都变成上一次的一半，写分数时仍用最初的整条作整体。';break
  case 'p-halfstep':clue='看清每个大格分成几个小格，先量出从零到标记点的距离。再根据左右方向决定符号。';break
  case 'p56-below':clue='在同一套刻度上找两地的液面。先看谁的位置更低，再对照上面的地名。';break
  case 'p56-reference':clue='把标准质量对应的蓝线当作零。实测点在哪一侧？先定正负，再量两个读数之间的差。';break
  case 'p56-slices':clue='把拼起来的每层看成原来的圆底。底面积变了吗？再找上下两层底面之间的高度。';break
  case 'p-compass':clue='固定脚在圆心，另一脚在圆周上。把圆规两脚的开口和穿过圆心的整条直径比一比。';break
  case 'p-incircle':clue='找出正方形的哪条线和圆的直径一样长。先辨清哪块在外、哪块在内，再求它们的面积差。';break
  case 'p56-scale-area':clue='先看一行可以排几个原来的长方形，再往下数能排几行。整幅图里有多少个原图，面积就是原来的多少倍。';break
  case 'p56-spin':clue='转动时哪条边始终没动？看它是否垂直于底面，再回到纸片上读出它的长度。';break
  case 'p56-polygon':clue='从同一个顶点连线后，数图里有多少个不重叠的三角形。把它们的内角和合起来。';break
  case 'p-cycle':clue='先看踏板转过几圈，再算链条带过的齿数。用后齿轮的齿数换成车轮圈数，最后乘车轮周长。';break
  case 'p-taxfree':clue='先指被分出去的免税部分。剩下的才是计算税额用的金额，黄色部分占这段的百分之几？';break
  case 'p56-proportion':clue='调到同宽以后，比较两张卡的长边是否完全对齐。也可以把外项积和内项积比一比。';break
  case 'p56-graph':clue='从横轴上题目指定的长度往上找到蓝线，再沿水平虚线往左。看纵轴每一格代表多少元。';break
  case 'p56-scale-line':clue='先沿图上的尺走到红点，再看下排同一位置的实际距离。写之前核对下排的单位。';break
  case 'p-savings':clue='把红线当成每杯接同样长时间得到的水量。一天里有几个这样的时段？只求平均每个龙头的量。';break
  case 'l-pigeon':clue='先让每盒拿到同样多的球。还有剩球时，试想所有盒子都不准多放，能装完吗？再看最高的一盒。';break
  case 'e-balance':clue='先对照甲店打折后和乙店满减后的实付款。问少付多少，比较的是两笔实付款之间的差。';break
  case 'p-runway':clue='先把同样长的直道放一旁。用两条弯道的半径差找一个半圆多出的长度，再看题里经过几个半圆。';break
  case 'p56-lever':clue='从支点向两边数格，把每侧棋子数和那一侧离支点的格数相乘。平衡时两边的积应该相同。';break
  case 'g-perimeter':clue='顺着外边绕回起点。对面的边和它一样长，算过一条长和一条宽，还有谁没算？';break
  case 'g-route':clue='把校门当作出发点。先找操场偏东还是偏西，再看它偏北还是偏南，把两个方向合在一起。';break
  case 'g-shift':clue='沿着红点移动的方向，数新旧位置之间隔了几格。图形本身占的格子不用另加。';break
  case 'g-draw-angle':clue='从左端的刻度开始数。开口变大时盘面数字在变小，题目要填的是终点的盘面读数。';break
  case 'p-4-para-height':clue='先认准蓝色底边，再看连到对边的红线。只数两条平行边之间垂直跨过的小格。';break
  case 'p-4-trap-height':clue='看上底与下底之间的直角记号。沿红线数两底相隔几格，别顺着倾斜的腰量。';break
  case 'p-4-triangle-height':clue='找到和蓝底相对的顶点。从这个顶点沿红线数到蓝底所在的直线，数的是间隔。';break
  case 'p-4-normal-height':clue='红点到蓝线有许多条路。哪一条和蓝线垂直？沿最短的那条路数格。';break
  case 'g-stack':clue='先找挡在前面的那一摞。换到题目指定的方向，重叠起来的格子只数看得见的那一层。';break
  case 'g-trap-area':clue='拼好的大图里，上底和下底接成了一条边。用这条边和高求出的面积，里面装了几块原来的梯形？';break
  case 'g-estimate':clue='先把图形内部完整的小格数好，再看边缘。按题里的估法，几个不满格能合成一个整格？';break
  case 'g-edge':clue='先认出同一个顶点伸出的长、宽、高。再找与它们分别平行的棱，看看每种长度各用几次。';break
  case 'g-cube':clue='每个面都是一样大的正方形。先算一张纸的面积，背面和底面也需要贴纸。';break
  case 'g-capacity':clue='看装满的大格由多少层组成，每层有多少毫升？题目里的每升水都要这样换算。';break
  case 'g-tank':clue='看放进石块前后的水面。只用升高的那段作高，和水箱的内底面积相乘。';break
  case 'g-bearing':clue='返程要站在学校看家。从去时的两个方向分别找到反方向，原来的偏角大小有没有改变？';break
  case 'g-circumference':clue='看轮子上做记号的点。它从接地到再一次接地，地上展开的线对应圆周的哪一段？';break
  case 'g-circle-area':clue='看看拼出的长条。长边上那些弧合起来是圆周的哪一部分？短边和原来圆的哪条线一样长？';break
  case 'g-annulus':clue='大圆整块面积里也包括中间空出来的小圆。分别用各自的半径求面积，再留下环形的部分。';break
  case 'g-cylinder-volume':clue='先找内底的圆，再找从底到盖的内高。想想圆形底面积沿着高叠起来得到的是什么。';break
  case 'g-cone':clue='看同底同高的圆柱杯。要倒满几次圆锥量杯才装满圆柱？把圆柱的体积按这个次数平均分。';break
  case 'r-price':clue='本子的价格相同。先找总价，再看它要平均分给几本，题目只问其中一本。';break
  case 'r-count':clue='每买一本就从总价中拿走一个单价。总价里有几个这样的单价，就能买几本。';break
  case 'r-time':clue='到红线一共走过几段？每段用时一样。试着拿秒数乘每秒的路程，看能不能刚好走到红线。';break
  case 'r-meet':clue='两车从两端同时靠近。每秒缩短的距离里，两辆车各走了多少？整段初始距离里有几份这样的距离？';break
  case 'r-catch':clue='同向开时，前车也在走。比较一秒里两车各走的长度，蓝车多走的部分才是缩短的距离。';break
  case 'r-equation':clue='两边一样重。先从右盘拿走和左盘散珠同样多的数量，剩下的对应什么？';break
  case 'r-equation-two':clue='把两边同时去掉同样多的散珠，剩下的还对应几袋？题里问每袋，只取平分后的一份。';break
  case 'r-divide-sides':clue='把右边的总量分成和左边袋数一样多的份。一个袋子对应一个未知数，检查每份是不是一样多。';break
  case 'r-solve-ratio':clue='左右两张长方形的格数相同。先用已知的两条边求格数，再看另一张每列有几格。';break
  case 'r-direct':clue='先用原来贴纸的总张数和包数，算出每包几张。换了包数，每包的张数会改变吗？';break
  case 'r-inverse':clue='先算出全部贴纸的张数。人数变了，贴纸没有变，把同一批贴纸按现在的人数重新平分。';break
  case 'r-scale':clue='先看图上一厘米在实地是多少厘米，再把实地单位换成千米。题中图长有几厘米，就取几份。';break
  case 'r-work':clue='看两把刷子在同一天各刷了墙的几分之几。把每天完成的两段合起来，看看几天能铺满整面墙。';break
 }
 if(!clue)return
 // Match the current problem, including variants where the same apparatus
 // measures a different quantity. The answer is never read by this function.
 const q=m.exerciseQ||m.q||''
 switch(id){
  case 'n-regroup-3':
   if(/\d0\d\s*[−-]/.test(q))clue='看十位原来够不够借。先追一追那个百换去了哪里，再看个位借走一个十后，十位还剩多少。'
   break
  case 'n-mul-1':
   if(/0\s*×/.test(q))clue='这一排的珠子表示几个十。先为个位留好位置，再看十位乘完，有几个百要送到左边。'
   break
  case 'n-decimal-simple':
   clue=q.includes('＋')?'对齐小数点。十分位凑成的整捆要送到个位，留下的散珠写在哪儿？':'看十分位拆来的珠子。是从哪一位借的？接着算那一列时别忘了它已经借出了一份。'
   break
  case 'n-decimal-minus':
   if(/\d\.0\d/.test(q))clue='十分位原来没有珠子。先看从个位拆出了几个十分之一，再看借给百分位以后还剩下多少。'
   break
  case 'p-calendar':
   if(q.includes('倒过来'))clue='在乙块上找不到日期的个位时，想象把下面一排的数字转半圈，哪张正好能用？'
   if(q.includes('十位用'))clue='只认日期中十位上的数字。往下看两行可选的数字，哪块上有它？'
   break
  case 'g-perimeter':
   if(q.includes('正方形'))clue='手指沿边走一圈，看看经过了几条同样长的边。只算外面一圈，不数里面的小格。'
   break
  case 'g-stack':
   if(q.includes('从上面'))clue='正上方看，每一摞只露出最上面的方块。数有几摞，别把下面挡住的层也加上。'
   if(q.includes('从前面'))clue='从正面看，各摞并排站着。把每一列看得见的格子相加，矮的那列也别漏掉。'
   break
  case 'g-cube':
   if(q.includes('体积'))clue='盯住最下面那层小方块。先数一层有几块，再往上看摆了几层。'
   break
  case 'g-capacity':
   if(q.includes('立方分米'))clue='一个立方分米里有多少层，每层有多少立方厘米？再看题目里有几个这样的大方块。'
   break
  case 'p56-tile':
   if(q.includes('最小'))clue='看拼好的大正方形。哪一个最短的长度既能排下整块砖的长，又能排下整块砖的宽？'
   break
  case 'p-incircle':
   clue=q.includes('内部')?'找穿过正方形的那条蓝色直径。它把正方形分成同样大的三角形，圆里扣掉哪些部分才剩黄色？':'先看正方形的边长和圆的直径。黄色的几个角加起来，是正方形扣去哪个图形？'
   break
  case 'p56-spin':
   if(q.includes('圆锥'))clue='从圆锥顶点沿固定的轴找到底面圆心。回到三角形，哪条直角边对应这段高度？'
   break
 }
 const before=p.practiceHint||p.hint
 p.practiceHint=v=>p.solved(v)?clue:before(v)
}
