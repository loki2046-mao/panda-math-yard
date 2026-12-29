// node checks/replay/parking.cjs — source-level checks with the existing local DOM harness.
'use strict'
const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const {parseHTML}=require('linkedom')
const read=file=>fs.readFileSync(path.resolve(__dirname,'../..',file),'utf8')
const frame={},saved=[],passed=[]
let receive
const api={
 window:{addEventListener(type,fn){assert.equal(type,'message');receive=fn}},
 $:id=>id==='original'?frame:null,
 saveRetry:(q,reason)=>saved.push([q,reason]),passRetry:(key,independent)=>passed.push([key,independent])
}
vm.runInNewContext(read('school/parking-retry.js'),api)
const {parkingRecord,parkingStart}=api
const wheels=new vm.Script(read('lesson/wheels.js'))
const src='goto(1);/*YARD_PARKING_START*/function practice(){mountWheels(host,{worksheet:true,parking:/*YARD_PARKING*/null,onAttempt:send})}'
function open(record=null,variant=false){
 const {document,window}=parseHTML('<html><body></body></html>')
 window.HTMLElement.prototype.scrollIntoView=()=>{}
 window.HTMLTextAreaElement.prototype.setSelectionRange=()=>{}
 const scope={document,host:document.body,innerHeight:640,matchMedia:()=>({matches:false}),
   goto(n){if(n===4)scope.practice()},
   send(data){receive({source:scope,data})}}
 frame.contentWindow=scope
 scope.window=scope
 vm.createContext(scope)
 wheels.runInContext(scope)
 vm.runInContext(parkingStart(src,record,variant),scope)
 if(!record){
   assert(!document.querySelector('.wh-question'))
   scope.goto(4)
 }
 const field=name=>document.querySelector('[data-wh="'+name+'"]')
 const press=name=>field(name).click()
 const submit=(bikes,cars,work='')=>{
   field('bikes').value=String(bikes);field('cars').value=String(cars);field('work').value=work
   press('submit')
 }
 const question=()=>document.querySelector('.wh-question').textContent
 return {press,submit,field,question}
}
const first=parkingRecord({total:12,wheels:38})
assert.equal(first.key,'chicken-12-38')
const fake={type:'yard:parking',total:12,wheels:38,result:'答数',independent:false}
receive({data:fake})
let page=open()
receive({source:{},data:fake})
for(const data of [{...fake,result:'pass',independent:'true'},{...fake,result:'?'},{...fake,wheels:37},{...fake,type:'other'}])
 receive({source:frame.contentWindow,data})
for(const params of [null,{}, {total:'12',wheels:38},{total:12,wheels:'38'},{total:11,wheels:35},
 {total:9,wheels:22},{total:10,wheels:22},{total:10,wheels:38}]){
 assert.equal(parkingRecord(params),null)
 assert.equal(parkingStart(src,{...first,params},false),src)
}
assert.equal(parkingStart(src,{...first,key:'chicken-12-40'}),src)
const poison='</script>unexpected'
assert(!parkingStart(src,{...first,q:poison,params:{...first.params,extra:poison}}).includes(poison))
page.submit('',6);page.submit('abc',6)
assert.equal(saved.length+passed.length,0)
page.submit(6,6)
assert.match(page.field('result').textContent,/再练一次/)
assert.equal(saved[0][0].key,first.key)
assert.equal(saved[0][1],'答数')
page.press('again');page.submit(5,7)
assert.deepEqual(passed.pop(),[first.key,false])
page.press('new')
const changed=page.question().match(/[0-9]+/g).map(Number)
const count=changed[1]/2-changed[0]
page.submit(changed[0]-count,count)
assert.deepEqual(passed.pop(),['chicken-'+changed.join('-'),true])
page=open(first);page.press('hint');page.press('prev');page.submit(5,7)
assert.deepEqual(passed.pop(),[first.key,false])
page=open(first);page.submit(5,7,'2+3=6')
assert.equal(saved.pop()[1],'算式')
page.submit(5,7,'2+3=5')
assert.deepEqual(passed.pop(),[first.key,false])
page=open(first);page.field('work').value='2+2=3';page.press('math');page.submit(5,7)
assert.deepEqual(passed.pop(),[first.key,false])
assert.equal(saved.length,1)
const keys=new Set()
for(const total of [10,11,12])for(let cars=2;cars<=total-2;cars++){
 const record=parkingRecord({total,wheels:total*2+cars*2})
 keys.add(record.key)
 page=open(record)
 assert.equal(page.question(),record.q)
 page.submit(total-cars,cars)
 assert.deepEqual(passed.pop(),[record.key,true])
 assert.notEqual(open(record,true).question(),record.q)
}
assert.equal(keys.size,24)
console.log('PASS parking: 24 exact replays and variants, wrong answers, hints, independent results and invalid messages')
