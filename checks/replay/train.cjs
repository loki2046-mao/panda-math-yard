// Offline checks against the built HTML. PREVIEW=1 selects the local candidate.
'use strict'
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const assert=require('node:assert/strict')
const {parseHTML}=require('linkedom')
const file=process.env.PREVIEW?'.local/preview.html':'release/会动的算式·小学数学.html'
const code=fs.readFileSync(path.resolve(__dirname,'../..',file),'utf8').split('<script>')[1].split('</script>')[0]
assert.match(code,/\bretryItems\b/,'Build with lesson replay support first: '+file)
const storage=new Map()
const program=new vm.Script(code.slice(0,code.lastIndexOf('route()')).replace('scene.innerHTML=trainLandscape','scene.innerHTML=scene.art=trainLandscape')+
 'route();globalThis.get={route,all,phase,paint,retryItems,read:()=>state,id:()=>cur?.id,train:()=>train,setTrain:i=>{train=trainRound(i);paintTrain()},trainRecord,trainStops,trainVariant};})();')
function load(){
 const {document,window}=parseHTML('<html lang="zh"><body><main id="paper"></main></body></html>')
 window.HTMLElement.prototype.scrollIntoView=()=>{}
 window.HTMLTextAreaElement.prototype.setSelectionRange=()=>{}
 const location=new URL('file:///math.html')
 const history={state:null,scrollRestoration:'auto',back(){location.hash=''},
  replaceState(v,_,url){this.state=v;if(url!=null)location.href=new URL(url,location).href}}
 const host={innerWidth:375,innerHeight:812,scrollY:0,scrollTo(){},addEventListener(){}}
 const api={document,location,history,window:host,innerHeight:host.innerHeight,clearTimeout,setTimeout,performance,
  localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)},
  matchMedia:()=>({matches:true}),requestAnimationFrame(){return 1},cancelAnimationFrame(){}}
 program.runInNewContext(api)
 const one=selector=>{const el=document.querySelector(selector);assert(el,'Not found: '+selector);return el}
 const tap=cmd=>one('[data-cmd="'+cmd+'"]').click()
 function input(selector,text){
  const el=one(selector)
  el.value=String(text)
  el.dispatchEvent(new window.Event('input',{bubbles:true}))
 }
 function go(hash){location.hash=hash;api.get.route()}
 return {...api.get,one,document,tap,input,go}
}
let app=load()
function ride(){app.tap('trainAdd')}
function info(){
 const {n,c,count}=app.train(),left=Math.max(0,n-c*count)
 assert.equal(app.document.querySelectorAll('#railArt [id^="rider"]').length,n)
 assert.equal(app.document.querySelectorAll('.railRide [id^="rider"]').length,n-left)
}
;(async()=>{
 info();
 ride();ride();info()
 app.tap('trainTake');app.tap('trainReset')
 assert.equal(app.retryItems().length,0)
 ride();ride();app.tap('trainGo');info()

 const original=app.retryItems()[0]
 assert.equal(original.kind,'train')
 app.tap('trainReset');ride();ride();ride();app.tap('trainGo')
 assert(app.train().won)
 assert.equal(app.retryItems().length,1)
 app=load()
 app.tap('mistakes');app.route()
 app.tap('redo:'+original.key);app.route()
 assert.equal(app.train().i,0)
 assert.equal(app.train().count,0)
 ride();ride();ride();app.tap('trainGo')
 assert.equal(app.retryItems().length,0)
 app.tap('trainNext');ride();ride();ride();ride()

 app.tap('trainGo');assert(app.train().won)
 for(let i=0;i<app.trainStops.length;i++){
  const [n,c,full]=app.trainStops[i],target=full?Math.floor(n/c):Math.ceil(n/c)
  const [v,w,z]=app.trainStops[app.trainVariant(i)]
  assert.equal(z,full);assert.notEqual(n,v)
  assert.notEqual(full?Math.floor(v/w):Math.ceil(v/w),target)
  for(let j=1;j<=4;j++){
   app.setTrain(i)
   for(let k=0;k<j;k++){ride();info()}
   app.tap('trainGo');info()
   assert.equal(app.train().won,j===target)
   if(j!==target){
    const record=app.retryItems()[0]
    app.go('#retry');app.tap('variant:'+record.key);app.route()
    assert.equal(app.train().i,app.trainVariant(i))
    const cap=full?Math.floor(v/w):Math.ceil(v/w)
    for(let k=0;k<cap;k++)ride()
    app.tap('trainGo')
    assert(app.train().won);assert.equal(app.retryItems().length,0)
   }
  }
 }
 console.log('Train PASS: all 12 stops, 48 arrangements, exact and same-rule variation, corrections, refresh, rider counts')
})().catch(e=>{console.error(e);process.exitCode=1})
