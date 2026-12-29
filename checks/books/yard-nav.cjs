// Offline DOM regression for the built page. No requests, browser or saved files.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict')
const {parseHTML}=require('linkedom')
const file=process.env.PREVIEW?'.local/preview.html':'release/会动的算式·小学数学.html'
const html=fs.readFileSync(path.resolve(__dirname,'../..',file),'utf8')
const code=html.split('<script>')[1].split('</script>')[0]
const {document,window}=parseHTML('<html lang="zh"><body><main id="paper"></main></body></html>')
window.HTMLElement.prototype.scrollIntoView=()=>{}
// linkedom implements the getter but not the HTMLSelectElement.value setter.
const proto=window.HTMLSelectElement.prototype
const value=Object.getOwnPropertyDescriptor(proto,'value')
if(!value.set)Object.defineProperty(proto,'value',{get:value.get,set(v){
 for(const item of this.options)item.toggleAttribute('selected',item.value===v)
}})
const storage=new Map(),location=new URL('file:///math.html')
const host={innerWidth:375,innerHeight:812,scrollY:0,scrollTo(x,y){this.scrollY=y??x.top??0},addEventListener(){}}
const history={
 state:null,scrollRestoration:'auto',
 replaceState(value,title,url){this.state=value;if(url!=null)location.href=new URL(url,location).href},
 back(){location.hash=''}
}
const api={window:host,document,history,location,innerHeight:host.innerHeight,
 localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},
 matchMedia:()=>({matches:true}),clearTimeout,setTimeout,requestAnimationFrame(fn){fn(0);return 1},cancelAnimationFrame(){}}
vm.runInNewContext(code.slice(0,code.lastIndexOf('route()'))+'route();globalThis.get={route,all,gradeOK,doms,playIndex,editions,byVolume,pageQuery};})();',api)
const {all,gradeOK,doms,route}=api.get
const many=s=>Array.from(document.querySelectorAll(s))
function one(s){const el=document.querySelector(s);assert(el,'Missing '+s);return el}
const cmd=k=>'[data-cmd="'+k+'"]'
const tap=k=>one(cmd(k)).click()
function search(value){
 const input=one('#query')
 input.value=value
 input.dispatchEvent(new window.Event('input',{bubbles:true}))
}
const entries=(scope='')=>many(scope+'.rows .entry').map(el=>el.dataset.cmd)
function checkDirectory(grade){
 const expected=Array.from(all).filter(m=>gradeOK(m,grade))
 const actual=entries('#catalogBody ')
 assert.equal(new Set(actual).size,actual.length,'duplicate course for grade '+grade)
 assert.deepEqual(actual.sort(),expected.map(m=>'open:'+m.id).sort(),'coverage for grade '+grade)
 const topics=new Map(expected.map(m=>['open:'+m.id,m.domain]))
 let domain
 for(const el of many('#catalogBody [data-cmd^="domain:"], #catalogBody .rows .entry')){
  const key=el.dataset.cmd
  if(key.startsWith('domain:'))domain=doms[Number(key.split(':')[1])]
  else assert.equal(topics.get(key),domain,'misplaced '+key+' in grade '+grade)
 }
 return actual.length
}
function expanded(i){
 const state=one(cmd('domain:'+i)).getAttribute('aria-expanded')
 assert(['true','false'].includes(state),'invalid disclosure state for '+i)
 return state==='true'
}
function count(n){
 const text=one('#farmCount').textContent.replace(/\s/g,'')
 assert.match(text,new RegExp('(?:^|[^0-9])'+n+'(?:[^0-9]|$)'),'farm count '+text)
 return text
}
assert.equal(all.length,465)
one('#catalogBody[hidden]')
const total=checkDirectory(0)
assert.equal(many('[data-cmd^="pet:"]').length,8)
one('#trainStation')
tap('switchPlay:farm')
const initial=count(16)
for(let i=0;i<3;i++){tap('pet:'+i);count(18+i*2)}
tap('pet:1');count(20)
tap('restartFarm');assert.equal(count(16),initial)

tap('directory');one('#catalogBody:not([hidden])')
tap('directory');one('#catalogBody[hidden]')
const sizes={}
for(const grade of [1,3,4,5,6,2]){
 tap('grade:'+grade)
 one('#catalogBody:not([hidden])')
 sizes[grade]=checkDirectory(grade)
}
assert.equal(many('.familyTools .storyStart').length,2)
assert.match(one(cmd('domain:1')).textContent,/图形与几何/)
for(const i of [0,1])if(!expanded(i))tap('domain:'+i)
assert(expanded(0)&&expanded(1))
tap('domain:1');assert(expanded(0)&&!expanded(1))
tap('domain:1');assert(expanded(0)&&expanded(1))

search('鸡兔')
assert(entries().includes('open:chicken'),'search should include courses outside grade 2')
one('.rows .entry'+cmd('open:chicken')).click()
assert.equal(location.hash,'#chicken')
route()
tap('star')
assert.deepEqual(JSON.parse(storage.get('math-yard-local-1')).stars,['chicken'])
tap('home');assert.equal(location.hash,'');route()
assert.equal(one('#query').value,'鸡兔')
search('')
one('#catalogBody:not([hidden])')
one(cmd('grade:2')+'[aria-pressed="true"]')
assert(expanded(0)&&expanded(1),'clearing search lost topic state')
checkDirectory(2)
tap('fav')
// Chicken and rabbits came from a cross-grade search, not a second-grade lesson.
one(cmd('recordGrade:2')+'[aria-pressed="true"]')
assert.deepEqual(entries(),[])
tap('recordGrade:0')
assert.deepEqual(entries(),['open:chicken'])
tap('reset')
assert(expanded(0)&&expanded(1))
host.scrollY=417
one('#topic1 .entry').click();route();tap('home');route()
assert.equal(host.scrollY,417)
const {playIndex,byVolume,editions,pageQuery}=api.get
for(const v of ['第 32 页','P32','p.32','３２页','二年级上册第32页'])assert.equal(pageQuery(v).page,32,v)
for(const v of ['32','0页','一拃','3年级','2的倍数','24时计时法','32页数数'])assert.equal(pageQuery(v),null,v)
search('第 32 页')
assert.equal(one('#findVolume').value,'2c')
tap('lookup');assert.match(location.hash,/^#book-2c-32$/);route()
assert.equal(one('#leaf').getAttribute('value'),'32')
tap('unbook');route();assert.equal(one('#query').value,'第 32 页')
search('P999');tap('lookup');assert.match(one('#findNote').textContent,/没有核实/)
for(const e of editions){
 const b=e.books[0],idx=1,n=b.units[idx][0]
 search('P'+n)
 const series=one('#findSeries');series.value=e.id;series.onchange()
 one('#findVolume').value=b.key
 tap('lookup');assert.equal(location.hash,'#guide-'+e.id+'-'+b.key+'-'+idx)
 route();assert.match(one('.lessonGroup h2').textContent,/.+/)
 tap('unbook');route();assert.equal(one('#query').value,'P'+n)
}
search('');tap('directory')
const park=one('#parkAll')
park.open=true;park.ontoggle()
const ids=many('.labLink').map(b=>b.dataset.cmd.slice(8)).sort()
assert.deepEqual(ids,Array.from(playIndex,q=>q.id).sort())
one('#parkAll details[data-group="2"]').setAttribute('open','')
host.scrollY=768
one('#parkAll details[data-group="2"] .labLink').click()
route();tap('unplay');route()
assert.equal(host.scrollY,768)
assert.equal(one('#parkAll').open,true)
one('#parkAll details[open][data-group="2"]')
console.log({file,total,sizes,farm:'16 → 18 → 20 → 22 → 20 → 16',searchReturn:true,favorite:true,activities:ids.length,books:editions.length+1})
