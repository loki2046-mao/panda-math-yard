// Regression checks on the source models. No browser, server or rebuild needed.
'use strict'
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict')
const bank=new Map()
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../school/numbers.js'),'utf8'),{
  add:(id,grade,domain,title,tags,make)=>bank.set(id,make)
})
let variants=0,taps=0
function each(id,count,check){
  const make=bank.get('n-'+id)
  const seen=new Set()
  for(let i=0;i<count;i++){
    const m=make(i),p=m.lab
    assert(!p.solved(p.init),id+' solved at start')
    assert(!seen.has(m.q),m.q)
    seen.add(m.q)
    assert(!/NaN|undefined/.test(m.draw(0)+p.draw(p.init)))
    check(m,p,i)
    variants++
  }
  assert.equal(make(count).q,make(0).q,'update the variant count for '+id)
}
function tap(p,v,x,y,tag=''){
  const o={x,y,x0:x,y0:y,v0:v,v,tag,moved:false}
  assert.notEqual(p.begin?.(o),false,'rejected '+tag)
  taps++
  return Math.round(p.tap(o))
}
const text=(s,y)=>Array.from(s.matchAll(/<text [^>]*y="([\d.]+)"[^>]*>([^<]*)<\/text>/g)).filter(r=>+r[1]===y).map(r=>r[2]).join('')
const digits=(s,y)=>Array.from(s.matchAll(/<text x="([\d.]+)" y="([\d.]+)"[^>]*>([0-9])<\/text>/g))
  .filter(r=>+r[2]===y).sort((a,b)=>a[1]-b[1]).map(r=>r[3]).join('')
for(const id of ['compare-place','decimal-compare'])each(id,4,(m,p,i)=>{
  const [a,b]=m.q.match(/\d+\.?\d*/g).map(Number),op=a>b?'＞':'＜'
  assert.equal(m.a,op)
  for(const img of [p.draw(p.init),m.draw(0)]){
    const A=text(img,94),B=text(img,151)
    assert.equal(A.length,B.length)
    assert.equal(A.indexOf('.'),B.indexOf('.'))
    assert.equal(+A,a);assert.equal(+B,b)
    const j=[...A].findIndex((v,k)=>v!==B[k])
    assert(p.solved(j))
    if(i===3){
      assert.equal(j,0)
      assert.equal(B[0],' ')
      assert.match(m.steps[1][0],/整数部分/)
      assert(!m.steps[1][0].includes('1＞9'))
    }else assert.equal(m.steps[1][0],A[j]+op+B[j])
  }
})
each('read-large',3,(m,p,i)=>{
  const s=m.q.match(/\d+/)[0],g=p.draw(p.init)
  assert.equal(digits(g,105),s)
  assert.equal(m.a,['五千一百万三千零二','二百六十万零四十','三亿零四百零五万零六'][i])
  const chosen=[[5,6],[3,4],[5,6,7]][i]
  const xs=Array.from(g.matchAll(/<text x="([\d.]+)" y="105"/g),r=>+r[1])
  xs.forEach((x,j)=>{
    const v=tap(p,p.init,x,105,'place'+j)
    assert.equal(v,j);assert.equal(p.solved(v),chosen.includes(j))
    assert.equal(Math.round(p.move({v0:p.init,x0:xs[p.init],x})),v)
  })
})
each('write-large',3,(m,p)=>{
  const [a,b,c]=m.q.match(/\d+/g),expected=a+b.padStart(4,'0')+c.padStart(4,'0')
  assert.equal(String(m.a),expected)
  const initial=p.draw(p.init)
  assert.equal(digits(initial,130),a+b+c)
  const xs=Array.from(initial.matchAll(/<rect x="([\d.]+)" y="79" width="52"/g),r=>+r[1]+26)
  assert.equal(xs.length,expected.length-a.length-b.length-c.length)
  let v=p.init
  for(let j=xs.length-1;j>=0;j--){
    const next=tap(p,v,xs[j],130,String(j))
    assert.equal(tap(p,next,xs[j],130,String(j)),v)
    assert.equal(p.solved(next),j===0)
    v=next
  }
  assert.equal(digits(p.draw(v),130),expected)
  for(let n=0;n<xs.length;n++)v=p.buttons[1][1](v)
  assert.equal(v,p.init)
  for(let n=0;n<xs.length;n++)v=p.buttons[0][1](v)
  assert(p.solved(v))
})
each('wan',4,(m,p)=>{
  const power=m.unit==='万'?4:8
  assert.equal(+m.q.match(/\d+/)[0],m.a*10**power)
  assert(p.solved(power))
})
for(const id of ['div-1','zero-quotient'])each(id,4,(m,p)=>{
  const [a,b]=m.q.match(/\d+/g).map(Number)
  assert.equal(a/b,m.a)
  const q=Math.floor(m.a/10)%10
  assert.equal(q===0,id==='zero-quotient')
  assert(p.solved(tap(p,p.init,q?56+(q-.5)*491/p.max:28,168)))
  assert.equal(p.goal.includes('百位分完'),q===0)
})
for(const id of ['minus','borrow','tenths'])each(id,4,(_,p)=>{
  for(let i=1;i<=p.max;i++){
    const [x,y,tag]=id==='tenths'?[155,20+20*i,'grid']:[300+((p.max+1)/2-i)*50,98,'take'+i]
    const first=tap(p,p.init,x,y,tag)
    assert.equal(first,i)
    assert.equal(tap(p,first,x,y,tag),i)
  }
})
console.log({variants,taps})
