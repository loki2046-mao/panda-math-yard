// Load the delivered page in LinkeDOM. The test store is in memory and starts in the pre-grade format.
'use strict'
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const assert=require('node:assert/strict')
const {parseHTML}=require('linkedom')
const file=process.env.PREVIEW?'.local/preview.html':'release/会动的算式·小学数学.html'
const js=fs.readFileSync(path.resolve(__dirname,'../..',file),'utf8').split('<script>')[1].split('</script>')[0]
const boot=new vm.Script(js.slice(0,js.lastIndexOf('route()'))+'route();globalThis.api={route,all,mark,saveRetry,trainRecord,parkingRecord,storyRecord,retryItems};})();')
const store=new Map([['math-yard-local-1',JSON.stringify({stars:['g-cylinder-wall'],solved:['n-bridge'],last:''})]])
function start(hash=''){
 const {document,window}=parseHTML('<html lang="zh"><body><main id="paper"></main></body></html>')
 window.HTMLElement.prototype.scrollIntoView=()=>{}
 const location=new URL('file:///math.html'+hash)
 const history={state:null,scrollRestoration:'auto',back(){location.hash=''},replaceState(v,_,url){this.state=v;if(url!=null)location.href=new URL(url,location).href}}
 const context={document,window:{addEventListener(){},scrollTo(){},innerWidth:390,innerHeight:844,scrollY:0},location,history,innerHeight:844,clearTimeout,setTimeout,performance,
  matchMedia:()=>({matches:true}),requestAnimationFrame:()=>1,cancelAnimationFrame(){},
  localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)}}
 boot.runInNewContext(context)
 const one=sel=>{const el=document.querySelector(sel);assert(el,'Missing '+sel+' on '+location.hash);return el}
 const tap=cmd=>one('[data-cmd="'+cmd+'"]').click()
 const go=hash=>{location.hash=hash;context.api.route()}
 const years=(...years)=>{
  assert.deepEqual(Array.from(document.querySelectorAll('.recordGroup'),e=>+e.dataset.year),years)
  assert.equal(document.querySelectorAll('.recordGrades button').length,7)
  assert.equal(document.querySelectorAll('.recordGrades [aria-pressed=true]').length,1)
 }
 return {...context.api,one,tap,go,years,Event:window.Event}
}
let p=start('#book-2c-26')
// r-cost is ordinarily fourth grade but here it came from the second-grade book.
p.tap('open:r-cost');p.route()
assert.equal(p.one('#paper').dataset.level,'2')
p.tap('star');p.mark('r-cost')
p.tap('phase:4');p.one('#answer').value='999999'
p.one('#answer').dispatchEvent(new p.Event('input',{bubbles:true}))
p.tap('check')
p.go('');p.go('#chicken');p.saveRetry(p.parkingRecord({total:10,wheels:26}),'答数')
p.go('#train');p.saveRetry(p.trainRecord(0),'接车厢')
p=start()
p.tap('grade:2')
for(const kind of ['fav','solved']){
 p.tap(kind);p.years(2)
 assert.equal(p.one('.recordGrades [aria-pressed=true]').dataset.cmd,'recordGrade:2')
 p.tap('recordGrade:0');p.years(...(kind==='fav'?[2,6]:[1,2]))
 p.tap('open:r-cost');p.route()
 assert.equal(p.one('#paper').dataset.level,'2')
 p.tap('home');p.route()
 for(let n=1;n<=6;n++){
  p.tap('recordGrade:'+n)
  p.years(...([2,kind==='fav'?6:1].includes(n)?[n]:[]))
 }
 p.tap('reset')
 assert.equal(p.one('#paper').dataset.level,'2')
}
p.tap('mistakes');p.route();p.years(2)
p.tap('recordGrade:0');p.years(2,4)
p.tap('recordGrade:6');p.years()
assert.match(p.one('.retryHow').textContent,/六年级/)
p.tap('recordGrade:2')
p.tap('emptyRetry');p.years()
assert.deepEqual(Array.from(p.retryItems(),r=>r.kind),['parking'])
p.tap('undoRetry');p.years(2)
p.tap('recordGrade:0');p.years(2,4)
p=start('#retry')
assert.equal(p.retryItems().length,3)
p.years(2,4)
p.go('#redo-no-longer-present')
p.tap('recordGrade:4');p.years(4)
const ids=['n-bridge','p-design','p-3-same-area','g-protractor','g-parallelogram','g-cylinder-wall']
for(const id of ids){
 p.go('#'+id)
 if(p.one('[data-cmd="star"]').getAttribute('aria-pressed')!=='true')p.tap('star')
 p.mark(id)
}
p=start()
for(const kind of ['fav','solved']){
 p.tap(kind);p.years(1,2,3,4,5,6)
 for(const [i,id] of ids.entries()){
  p.tap('recordGrade:'+(i+1));p.years(i+1)
  p.one('.recordGroup [data-cmd="open:'+id+'"]')
 }
 p.tap('recordGrade:0');p.years(1,2,3,4,5,6)
}
console.log('PASS: six filters and all, selected year, old grades, shared textbook year, reopening, grade-scoped removal, undo and restoration')
