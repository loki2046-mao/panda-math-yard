// Static/Node inspection of the single-file deliverable, no browser or network.
// YARD_SVGS=1 writes SVG frames to stdout.
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const path=require('node:path')
const root=path.resolve(__dirname,'..')
const raw=fs.readFileSync(path.join(root,process.env.PREVIEW?'.local/preview.html':'release/会动的算式·小学数学.html'),'utf8')
const main=raw.split('<script>')[1].split('</script>')[0]
assert(!/https?:\/\/[^/\s]+\/[^'"]*\.(png|js|css)|\b(?:fetch|XMLHttpRequest)\(/.test(main))
const stub={addEventListener(){}}
const scope={document:{...stub,getElementById(){return stub}},window:stub,history:{},matchMedia:()=>({matches:true})}
const code=main.slice(0,main.lastIndexOf('route()'))+'globalThis.api={blanks,all,same,inspect,formulaPad,byId};})();'
vm.runInNewContext(code,scope)
const {blanks,all,same,inspect,formulaPad,byId}=scope.api
assert.equal(byId.size,all.length)
assert(byId.get('chicken'))
for(const k of '0123456789＋−×÷＝（）./%')assert(formulaPad().includes('>'+k+'</button>'),k)
for(const expr of ['3/4÷1/8＝6','1/3＋2/3＝1','80×75%＝60','（5＋7）×2＝24','21÷（5−2）＝7'])assert.match(inspect(expr).msg,/1 行等式两边相等/,expr)
for(const expr of ['3/4÷1/8＝5','1/3＋2/3＝2','80×75%＝59','4÷0＝1'])assert.equal(inspect(expr).wrong,true,expr)
assert(!same('2.300',2.3,'最简小数'))
assert(!same('4/6','2/3','填最简分数'))
assert(same('5/10','1/2'))
assert(same('−４',-4))
const summary={topics:all.length,grades:[0,0,0,0,0,0],domains:{},tasks:0,probes:0,holes:0,items:0,frames:0}
const notes=[],manifest=[]
function validSVG(id,k,phase,s){
 assert(s.length>0&&!/NaN|undefined|Infinity|<script|onload=|(?:width|height|r)="-\d/.test(s),id+' @ '+k+' '+phase+' '+s.slice(0,100))
 if(process.env.YARD_SVGS)process.stdout.write(JSON.stringify([id,k,phase,s])+'\n')
 summary.frames++
}
for(const m of all){
 assert(m.grade>=1&&m.grade<=6&&m.title&&m.tags)
 summary.grades[m.grade-1]++
 summary.domains[m.domain]=(summary.domains[m.domain]||0)+1
 if(m.id==='chicken'){manifest.push([m.grade,m.domain,m.title,'原教具','独立分组',m.id]);continue}
 const seen=new Set()
 for(let j=0;j<24;j++){
  const q=m.make(j)
  assert(typeof q.q==='string'&&q.q.length&&q.a!=null&&q.steps.length>=3,m.id)
  const initial=q.draw(0),sig=JSON.stringify([q.q,q.choices,initial])
  if(seen.has(sig))continue
  seen.add(sig)
  if(q.choices){
   assert.equal(q.choices.filter(s=>String(s)===String(q.a)).length,1,m.id+' '+q.a)
   assert.equal(new Set(q.choices.map(String)).size,q.choices.length)
  }else{
   assert.match(String(q.a),/^-?\d+(?:[./]\d+)?$/,m.id)
   assert(same(String(q.a),q.a,q.q),m.id)
   assert(!same('9999999999',q.a,q.q))
  }
  for(const step of q.steps)assert(step.length>=2&&String(step[0]).length&&step[1]&&!/undefined|NaN/.test(step.join('')),m.id)
  const frames=new Set()
  for(let i=0;i<=4*(q.steps.length-1);i++){
    const s=q.draw(i/4)
    validSVG(m.id,j,i/4,s);frames.add(s)
  }
  assert(frames.size>1,m.id+' no motion')
  const lab=q.lab
  assert(lab,m.id+' missing lab')
  const {goal,buttons=[],min=0,max,init=0,step=1}=lab,cp=q.checkpoint
  assert(goal&&max>min&&init>=min&&init<=max&&step>0,m.id+' '+j+' ranges '+[min,max,init,step])
  assert(cp&&cp.ask&&cp.why&&q.insight&&cp.choices.length>=2&&cp.choices.filter(v=>String(v)===String(cp.answer)).length===1,m.id+' '+j+' checkpoint '+JSON.stringify(cp))
  const sample=new Set([min,init,max,min+.13*(max-min),min+.5*(max-min),min+.87*(max-min)])
  if(q.laboratoryTime)sample.add(q.laboratoryTime(q.steps.length-1))
  for(const [k,x] of buttons){
    const v=typeof x==='function'?x(init):x
    assert(Number.isFinite(v)&&k,m.id+' '+k+' '+v)
    sample.add(Math.min(max,Math.max(min,v)))
  }
  const count=Math.round((max-min)/step)
  let ok=false
  for(let k=0;k<=Math.min(42000,count);k++){
    const v=+(min+step*k).toFixed(6)
    if(lab.solved(v)){sample.add(v);ok=true;break}
  }
  if(!ok)notes.push([m.id,j,'unreachable?'])
  const plots=new Set()
  for(const v of sample){
    const svg=lab.draw(v)
    validSVG(m.id,j,'lab'+v,svg)
    plots.add(svg)
    const nearest=Math.min(max,Math.max(min,+(min+step*Math.round((v-min)/step)).toFixed(6)))
    for(const fn of [lab.hint,lab.label]){
     const txt=fn(nearest)
     assert(typeof txt==='string'&&!/undefined|NaN|Infinity/.test(txt),m.id+' '+j+' '+v+' '+txt)
    }
    if(q.exam)validSVG(m.id,j,'exercise'+v,q.exam.draw(v))
  }
  assert(plots.size>1,m.id+' '+j+' static lab')
  const tags=[...new Set(['',...Array.from(lab.draw(init).matchAll(/data-hit=["']([^"']+)["']/g),x=>x[1])])].slice(0,5)
  for(const [x,y] of [[99,46],[224,173],[516,199]])for(const tag of tags){
    const o={x,y,x0:x,y0:y,v:init,v0:init,moved:false,tag}
    if(lab.begin?.(o)===false)continue
    const probe=n=>{if(n!=null)assert(Number.isFinite(n),m.id+' '+j+' bad gesture '+tag+' '+n);summary.probes++}
    probe(lab.tap?.({...o}))
    o.moved=true;o.x+=47;o.y-=25
    const next=lab.move?.(o);probe(next)
    if(next!=null)o.v=Math.min(max,Math.max(min,next))
    validSVG(m.id,j,'drag',lab.draw(o.v,o))
    probe(lab.end?.(o))
  }
  summary.holes+=blanks(q).reduce((n,p)=>n+1+(p.rest!=null),0)
  if(q.play){
    const p=q.play
    assert(p.max>0&&p.target<=p.max&&p.target>=0&&p.init>=0&&p.init<=p.max,m.id)
    for(let k=0;k<=p.max;k++){
     validSVG(m.id,j,'p'+k,p.draw(k))
     assert(typeof p.hint(k)==='string',m.id)
    }
  }
 }
 assert(seen.size>=3,m.id+' only '+seen.size)
 summary.items+=seen.size
 const play=m.make(0).lab
 if(play)summary.tasks++
 manifest.push([m.grade,m.domain,m.title,seen.size,play.goal.replaceAll('|','｜'),m.id])
}
if(!process.env.YARD_SVGS) {
 const md=['# 小学数学教具索引','','[首页和动手玩](release/会动的算式·小学数学.html)','','下面列的是可换题的课程。书页实验独立收在「动手玩」里。年级表示建议的查找入口。每个教具都有分步图解、过程回放和换题练习。题数按题干、选项和初图去重，包含讲解例题。原鸡兔同笼另有随机停车场练习，不计入题数。','','| 年级 | 主题 | 考点 | 题数 | 动手方式 |','|---|---|---|---:|---|',...manifest.map(([g,d,t,n,h,id])=>'| '+g+' | '+d+' | ['+t+'](release/会动的算式·小学数学.html#'+id+') | '+n+' | '+h+' |')].join('\n')
 if(!process.env.PREVIEW)fs.writeFileSync(path.join(root,'考点目录.md'),md+'\n')
 console.log(summary,notes.slice(0,20));assert.equal(notes.length,0)
}
