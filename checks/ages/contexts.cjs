// Navigation regression in memory. No browser, HTTP, or writes to a real profile.
'use strict'
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const assert=require('node:assert/strict')
const {parseHTML}=require('linkedom')
const file=process.env.PREVIEW?'.local/preview.html':'release/会动的算式·小学数学.html'
const js=fs.readFileSync(path.resolve(__dirname,'../..',file),'utf8').split('<script>')[1].split('</script>')[0]
const boot=new vm.Script(js.slice(0,js.lastIndexOf('route()'))+'route();globalThis.api={route,retryItems};})();')
const names=['all','junior','junior','middle','middle','senior','senior']
const store=new Map()
let checks=0
function page(hash=''){
 const {document,window}=parseHTML('<html lang="zh"><body><main id="paper"></main></body></html>')
 window.HTMLElement.prototype.scrollIntoView=()=>{}
 const location=new URL('file:///math.html'+hash)
 const prior=[]
 const history={state:null,scrollRestoration:'auto',
  replaceState(value,_,url){this.state=value;if(url!=null)location.href=new URL(url,location).href},
  back(){location.hash=prior.pop()??''}}
 const events={addEventListener(){},scrollTo(){},innerWidth:390,innerHeight:844,scrollY:0}
 const context={document,window:events,location,history,innerHeight:844,clearTimeout,setTimeout,performance,
  matchMedia:()=>({matches:true}),requestAnimationFrame:()=>1,cancelAnimationFrame(){},
  localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)}}
 boot.runInNewContext(context)
 function one(selector){
   const el=document.querySelector(selector)
   assert(el,'Missing '+selector+' on '+location.hash)
   return el
 }
 function expect(level,where){
   const node=one('#paper')
   const tag=(where||location.hash||'HOME')+' '+level
   assert.equal(node.dataset.level,String(level),'grade at '+tag)
   assert.equal(node.dataset.band,names[level],'band at '+tag)
   checks++
 }
 function tap(cmd){one('[data-cmd="'+cmd+'"]').click()}
 function follow(cmd,hash,level){
   const prev=location.hash
   const n=prior.length
   tap(cmd)
   assert.equal(location.hash,hash,cmd+' from '+prev)
   if(prior.length===n)prior.push(prev)
   context.api.route()
   expect(level,cmd+' → '+hash)
 }
 function input(selector,value){
   const field=one(selector)
   field.value=value
   field.dispatchEvent(new window.Event('input',{bubbles:true}))
 }
 function search(text,level){input('#query',text);expect(level,'search '+text)}
 return {expect,tap,one,follow,search,input,retries:context.api.retryItems}
}

// One reused course must follow its actual context, even without a hash change on grade selection.
const home=page()
home.expect(0)
for(const g of [1,2,3,4,5,6,2]){
 home.tap('grade:'+g)
 home.expect(g,'directory')
 if([2,3,5,6].includes(g)){
  const row=home.one('#catalogBody [data-cmd="open:p-design"]')
  const domain=row.closest('.unit').querySelector('[data-cmd^="domain:"]')
  if(domain.getAttribute('aria-expanded')==='false')domain.click()
  home.follow('open:p-design','#p-design',g)
  home.follow('home','',g)
 }
}
for(const [text,g] of [['六年级 花砖',6],['3年级 花砖',3]]){
 home.search(text,g)
 home.follow('open:p-design','#p-design',g)
 home.follow('home','',g)
 assert.equal(home.one('#query').value,text)
 home.search('',2)
}
home.tap('directory')
home.expect(0,'closed catalog')

// Textbook editions can map a shared lesson to a grade absent even from its topic index.
const pep=page('#book-2c-26')
pep.expect(2)
pep.follow('open:r-cost','#r-cost',2)
pep.follow('home','#book-2c-26',2)
const guide=page('#guide-bsd-6b-2')
guide.expect(6)
guide.follow('open:p-design','#p-design',6)
guide.follow('home','#guide-bsd-6b-2',6)
const games=page('#guide-bsd-6a-2')
games.expect(6)
games.follow('playlab:12-140','#play-12-140',6)
games.follow('unplay','#guide-bsd-6a-2',6)
// A fresh URL must not inherit the last saved volume.
for(const [hash,g] of [['#play-12-140',2],['#play-new-5',3],['#r-cost',4],['#p-design',2],['#g-cylinder-wall',6],['#play-books-15',2],['#chicken',4],['#train',2],['',0]]){
 page(hash).expect(g,'direct '+hash)
}

// Keep separate textbook contexts through a full reload, both retry buttons, and return.
function saveNumber(app){
 app.tap('phase:4')
 app.input('#answer','99887766')
 app.tap('check')
}
pep.follow('open:r-cost','#r-cost',2)
saveNumber(pep)
const upper=page('#g-cylinder-wall')
saveNumber(upper)
const mix=page('#retry')
mix.expect(0)
assert.equal(mix.retries().length,2)
for(const [id,g] of [['r-cost',2],['g-cylinder-wall',6]]){
 const rec=mix.retries().find(r=>r.id===id)
 assert(rec,'Expected saved exercise '+id)
 for(const mode of ['redo','variant']){
  mix.follow(mode+':'+rec.key,'#'+mode+'-'+rec.key,g)
  mix.follow('home','#retry',0)
 }
}
console.log({file,checks,grades:6,search:true,book:true,guide:true,play:true,mixedRetry:true})
