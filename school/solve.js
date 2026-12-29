// In a transfer problem keep the objects, axes and givens. Invite a count
// where the worked example would print its total. Never edit SVG geometry.
const readTheDrawing={
 'p-calendar':[/^把乙块的 6 倒过来当 9$|^十位需要 3，只有甲块能放前面$|^6 倒过来，还能表示 9$/,'比一比两块上的数字'],
 'p56-scale-line':[/地面距离\s+\d+ 千米/,'地面距离是多少千米？'],
 'p56-tile':[/^\d+ 分米$/,'？分米'],
 'p56-lever':[/右 (\d+) × \d+/,'右 $1 × □'],
 'g-length':[/已经量了 \d+ 厘米/,'一共多少厘米？'],
 'g-millimeter':[/^[\d.]+ (毫米|米|厘米)$/,'？ $1'],
 'g-kilometer':[/已经量了 \d+ 米/,'一共多少米？'],
 'p-4-boats':[/租金共 \d+ 元/,'算一算总租金'],
 'p56-bundles':[/^[\d.]+ 元$/,'？元'],
 'p56-dice':[/^\d+ 种$/,'几种？'],
 'p56-open-tin':[/备纸 \d+ cm²/,'备纸 □ cm²'],
 'p56-bottle':[/^[\d.]+ mL$/,'□ mL'],
 'p56-pie':[/^(其他 .+人)\s+[\d.]+%$/,'$1　□%'],
 'l-mean':[/^\d+ 块$/,'？块'],
 'p-monk':[/^\d+ 大 ＋ \d+ 小/,'几大＋几小'],
 'e-boxes':[/^藏住 \d+$/,'藏住两面'],
 'r-together':[/绳子上有 \d+ 颗扣子/,'绳上共有几颗扣子？'],
 'r-left':[/绳子上有 \d+ 颗扣子/,'绳上还剩几颗扣子？'],
 'r-pack':[/满了 \d+ 袋/,'满了几袋？'],
 'r-floor':[/满了 \d+ 盒/,'满了几盒？'],
 'r-times':[/共 \d+ 枚/,'共几枚？'],
 'r-factor':[/圈了 \d+ 组/,'圈了几组？'],
 'r-base':[/每份 \d+ 枚/,'每份几枚？'],
 'r-unitary':[/一共 \d+ 支/,'一共几支？'],
 'r-letter':[/一共 \d+ 支/,'一共几支？'],
 'r-price':[/^\d+元$/,'？元'],
 'r-cost':[/合计 \d+ 元/,'合计多少元？'],
 'r-sum-diff':[/乙班 \d+ 本/,'乙班几本？'],
 'r-sum-times':[/乙班 \d+ 本/,'乙班几本？'],
 'r-diff-times':[/乙班 \d+ 本/,'乙班几本？'],
 'r-distance':[/蓝车开了 \d+ 米/,'蓝车开了几米？'],
 'r-speed':[/每秒 \d+ 米/,'每秒几米？'],
 'r-meeting-speed':[/每秒 \d+ 米/,'每秒几米？'],
 'r-time':[/^\d+ 秒　/,'几秒？　'],
 'r-meet':[/^\d+ 秒　/,'几秒？　'],
 'r-catch':[/^\d+ 秒　/,'几秒？　'],
 'r-surplus':[/^\d+ 人　/,'几人？　'],
 'r-direct':[/共 \d+ 张贴纸/,'共几张贴纸？'],
 'r-inverse':[/每人 \d+ 张，分完了/,'分完了，每人几张？'],
 'r-scale':[/实际 [\d.]+ 千米/,'实际几千米？'],
 'r-solve-ratio':[/^(内项积 \d+ × )\d+ /,'$1□ '],
 'r-harvest':[/收了 \d+ 筐/,'收了几筐？'],
 'r-tax':[/一共 \d+ 枚/,'一共几枚？'],
 'p56-part':[/ ÷ (\d+) ＝ \d+\/\d+/,' ÷ $1 ＝ □'],
 'p56-water':[/水深 ＝ [\d.]+ cm/,'水深 ＝ □ cm'],
 'p56-connect':[/^共 \d+ 条$/,'共几条？'],
 'p56-percent-of':[/格共 \d+ 人/,'格共几人？'],
 'p-odd':[/([=＝] )\d+|一共 \d+ 块/,(_,eq)=>eq?eq+'□':'一共几块？'],
 'p-4-calc':[/ ＝ \d+$/,' ＝ □'],
 'p-fish':[/现在 \([^)]+\)/,'现在 (□, □)'],
 'p-halves':[/还剩 1\/\d+/,'还剩几分之几？']
}
const lookAgain={
 'l-sort':'数一数这一类','l-ton':'看车上有几箱','l-match':'数不同的连线','g-axes':'只数能重合的折痕',
 'g-mirror-grid':'从对称轴往另一边数','l-bars':'数几格，再看一格几分','e-groups':'数圈内的人数','g-volume':'先数一层，再数层数',
 'p56-range':'每杯一样多','p56-tile':'量一条砖边','l-maybe':'比较两色球的个数','l-scale':'数一数称过几次',
 'p56-call':'从第一轮开始数','p56-weigh':'数一数分了几轮','g-scale':'数新图的短边','p56-guarantee':'数第一次重色时的球',
 'p56-lever':'从支点往右数','g-length':'先把米换成厘米','g-millimeter':'先把单位换成厘米','g-kilometer':'先把千米换成米',
 'g-protractor':'从红线对准的零开始读','g-straight':'把剩下的角补回去'
}
function reserveAnswer(id,m){
 const bag=['p56-split-decimal','p56-merge','p56-unknown','p56-weighted','r-equation','r-equation-two','r-divide-sides','g-radius','r-inverse'].includes(id)
 const field=id==='p56-graph'?[new RegExp('^'+m.a+' 元$'),'总价？']:readTheDrawing[id]
 const p=m.exam||m.lab
 if(lookAgain[id]){
   const label=p.practiceLabel||p.label
   p.practiceLabel=v=>p.solved(v)?lookAgain[id]:label(v)
 }
 if(!field&&!bag)return m
 const draw=p.draw
 function readout(t){
   if(bag&&t===String(m.a))return '□'
   return field?t.replace(field[0],field[1]):t
 }
 p.draw=(v,...args)=>{
   const art=draw(v,...args)
   if(!p.solved(v))return art
   return art.replace(/(<text\b[^>]*>)([^<]+)(<\/text>)/g,(_,start,t,end)=>start+readout(t)+end)
 }
 return m
}
