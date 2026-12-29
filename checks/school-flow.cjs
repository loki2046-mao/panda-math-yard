// Lightweight isolated DOM regression (not a real browser).
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict')
const {parseHTML}=require('linkedom')
const {document,window}=parseHTML('<html><head></head><body><main id="paper"></main></body></html>')
window.HTMLElement.prototype.scrollIntoView=()=>{}
const raw=fs.readFileSync(path.resolve(__dirname,process.env.PREVIEW?'../.local/preview.html':'../release/会动的算式·小学数学.html'),'utf8')
const script=raw.split('<script>')[1].split('</script>')[0]
const host={addEventListener(){},scrollTo(){}}
const api={document,window:host,matchMedia:()=>({matches:true}),history:{},location:{hash:''},clearTimeout, setTimeout, cancelAnimationFrame(){},localStorage:{getItem(){return null},setItem(){}}}
const code=script.slice(0,script.lastIndexOf('route()'))+
 'route();globalThis.get={all,route,phase,paint,blanks,verify,reason,another,checkAnswer,read:()=>state,marks:()=>saved.solved};})();'
vm.runInNewContext(code,api)
const {all,route,phase,paint,blanks,verify,reason,another,checkAnswer,read,marks}=api.get
assert.equal(document.querySelectorAll('.entry').length,all.length)
let count=0,variants=0,presses=0
for(const m of all){
 if(m.id==='chicken')continue
 try{
  api.location.hash='#'+m.id
  route()
  const s=read()
  assert(document.getElementById('drawing').childNodes.length)
  paint(s.base.lab.init);assert(document.getElementById('amount').textContent)
  const control=document.querySelector('.piece')||document.querySelector('[data-cmd="plus"]')
  if(control){
    control.click()
    document.querySelector('[data-cmd="rewind"]').click()
    assert.equal(s.manual,s.base.lab.init)
    presses++
  }
  phase(2)
  for(let j=0;j<s.base.steps.length;j++){
    paint(j)
    assert.equal(document.getElementById('why').textContent,s.base.steps[j][1])
  }
  phase(3)
  assert.equal(document.querySelectorAll('.written').length,s.base.steps.length)
  const cp=s.base.checkpoint
  for(let i=0;i<cp.choices.length;i++){
    reason(i)
    assert.equal(document.getElementById('reason').classList.contains('positive'),cp.choices[i]===cp.answer)
  }
  const holes=blanks(s.base)
  if(holes.length){
    verify()
    assert(!document.getElementById('noteresult').classList.contains('positive'))
    for(const h of holes){
      document.querySelector('[data-step="'+h.index+'"]').value=h.answer
      if(h.rest!=null){
        const second=document.querySelector('[data-step="'+h.index+'r"]')
        second.value='99999';verify()
        assert.equal(second.getAttribute('aria-invalid'),'true')
        second.value=h.rest
      }
    }
    s.judge=null
    verify()
    assert(!document.getElementById('noteresult').classList.contains('positive'))
    reason(cp.choices.findIndex(x=>String(x)!==String(cp.answer)))
    verify()
    assert(!document.getElementById('noteresult').classList.contains('positive'))
    reason(cp.choices.findIndex(x=>String(x)===String(cp.answer)))
    verify()
    assert(document.getElementById('noteresult').classList.contains('positive'))
  }
  phase(4)
  const key=o=>JSON.stringify([o.q,o.choices,o.draw(0)])
  const used=new Set([key(s.base)])
  const size=new Set(Array.from({length:24},(_,i)=>key(m.make(i)))).size
  for(let i=0;i<size-1;i++){
    if(i)another()
    const a=s.ex
    assert(!used.has(key(a)),m.id+' repeats the example or trial')
    used.add(key(a))
    if(!a.exam){s.assist=true;phase(4);paint(a.lab.init);s.assist=false;phase(4)}
    assert.equal(!!document.getElementById('work'),!a.choices&&!a.checkDial)
    if(a.choices){
      s.chosen=a.choices.findIndex(x=>String(x)!==String(a.a))
    }else s.answer='9999999999'
    checkAnswer();assert(!s.passed)
    if(a.choices)s.chosen=a.choices.findIndex(x=>String(x)===String(a.a))
    else if(a.checkDial){paint(a.laboratoryTime(a.steps.length-1));if(a.readback){checkAnswer();assert(!s.passed);s.answer=String(a.a)}}
    else s.answer=String(a.a)
    checkAnswer();assert(s.passed,m.id+' failed its exact answer')
    assert(document.getElementById('response').textContent.includes('答对'))
    s.step=0;phase(2,true)
    paint(a.steps.length-1)
    assert.equal(document.getElementById('why').textContent,a.steps[a.steps.length-1][1])
    phase(4);assert(read().passed)
    variants++
  }
  count++
 }catch(e){console.error('FAILED',m.id);throw e}
}
assert.equal(marks().length,count)
console.log({count,variants,presses,solved:marks().length})
