// Only the two numbers printed in the question cross the frame boundary.
function parkingRecord(params){
 const {total,wheels}=params||{}
 if(![10,11,12].includes(total)||!Number.isInteger(wheels))return null
 const cars=wheels/2-total
 if(!Number.isInteger(cars)||cars<2||cars>total-2)return null
 return {id:'chicken',trial:0,key:'chicken-'+total+'-'+wheels,kind:'parking',params:{total,wheels},
   q:'停车场里有自行车和小汽车共 '+total+' 辆，一共 '+wheels+' 个轮子。两种车各有几辆？'}
}
function parkingStart(srcdoc,record,variant){
 const clean=parkingRecord(record?.params)
 if(!clean||record.key!==clean.key||record.id!==clean.id||record.kind!==clean.kind)return srcdoc
 // Re-create a numeric seed. Never interpolate stored strings, even the displayed question.
 const seed=JSON.stringify({...clean.params,variant:!!variant})
 return srcdoc.replace('/*YARD_PARKING*/null',seed).replace('/*YARD_PARKING_START*/','goto(4);')
}
window.addEventListener('message',e=>{
 const frame=$('original')?.contentWindow
 if(!frame||e.source!==frame||e.data?.type!=='yard:parking')return
 const record=parkingRecord(e.data)
 const {result,independent}=e.data
 if(!record||typeof independent!=='boolean')return
 if(result==='pass'){
  passRetry(record.key,independent)
  if(e.data.replayVariant===true&&retryLaunch?.variant&&retryLaunch.record.kind==='parking')passRetry(retryLaunch.record.key,independent)
 }
 else if(!independent&&(result==='答数'||result==='算式'))saveRetry(record,result)
})
