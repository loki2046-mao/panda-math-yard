// Offline checks against the built HTML. PREVIEW=1 selects the local candidate.
'use strict'
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const assert=require('node:assert/strict')
const {parseHTML}=require('linkedom')
const file=process.env.PREVIEW?'.local/preview.html':'release/会动的算式·小学数学.html'
const code=fs.readFileSync(path.resolve(__dirname,'../..',file),'utf8').split('<script>')[1].split('</script>')[0]
assert.match(code,/\bretryItems\b/,'Build with lesson replay support first: '+file)
const storage=new Map()
const program=new vm.Script(code.slice(0,code.lastIndexOf('route()')).replace('svg.innerHTML=g===1?tenRiders','svg.innerHTML=svg.art=g===1?tenRiders')+
 'route();globalThis.get={route,all,phase,paint,retryItems,read:()=>state,id:()=>cur?.id,grade:()=>grade,openerValues,openers};})();')
function load(){
 const {document,window}=parseHTML('<html lang="zh"><body><main id="paper"></main></body></html>')
 window.HTMLElement.prototype.scrollIntoView=()=>{}
 window.HTMLTextAreaElement.prototype.setSelectionRange=()=>{}
 const location=new URL('file:///math.html')
 const history={state:null,scrollRestoration:'auto',back(){location.hash=''},
  replaceState(v,_,url){this.state=v;if(url!=null)location.href=new URL(url,location).href}}
 const host={innerWidth:375,innerHeight:812,scrollY:0,scrollTo(){},addEventListener(){}}
 const api={DOMPoint:class{constructor(x,y){Object.assign(this,{x,y})}matrixTransform(){return this}},document,location,history,window:host,innerHeight:host.innerHeight,clearTimeout,setTimeout,performance,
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

const app=load()
function drag(g,[x,y],[tx,ty],target){
 const svg=app.one('#openDiagram')
 svg.getScreenCTM=()=>({inverse:()=>({})})
 svg.setPointerCapture=id=>assert.equal(id,1)
 const at=t=>({target:svg,button:0,pointerId:1,clientX:x+(tx-x)*t,clientY:y+(ty-y)*t})
 svg.onpointerdown(at(0))
 for(let i=1;i<=12;i++){
  svg.onpointermove(at(i/12))
  assert(!/NaN|undefined|Infinity/.test(svg.art),'bad diagram')
 }
 svg.onpointerup(at(1))
 console.log('grade',g,app.one('#openValue').textContent)
 assert.equal(app.openerValues.get(g),target)
}
app.tap('grade:3');drag(3,[366,102],[234,146],1);drag(3,[234,146],[366,102],0)
app.tap('grade:4');drag(4,[482,212],[417,73],10);drag(4,[417,73],[300,30],18)
app.tap('grade:5');drag(5,[176,153],[436,153],7);drag(5,[436,153],[176,153],0)
app.tap('grade:6');drag(6,[145,200],[145,52],2);drag(6,[96,100],[534,100],3);drag(6,[454,120],[18,120],0)
console.log('PASS: drag at diagram coordinates, transformed by identity matrix')
