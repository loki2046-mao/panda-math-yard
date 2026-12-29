// Keep the backup local. A preview and an explicit second click precede any merge.
;(()=>{
 const file=$('recordFile'),tools=$('recordActions'),confirm=$('recordConfirm'),msg=$('recordMessage')
 if(!file||typeof progressSnapshot!=='function')return
 let pending=null
 const say=s=>{msg.textContent=s}
 const pick=data=>{pending=data;confirm.hidden=!data;tools.hidden=!!data}
 const count=d=>'收藏 '+d.saved.stars.length+' 课、练对 '+d.saved.solved.length+' 课、错题 '+d.retries.length+' 道'
 $('recordSave').onclick=()=>{
  try{
   const data=progressSnapshot()
   const date=new Date()
   const key=[date.getFullYear(),date.getMonth()+1,date.getDate()].map(n=>String(n).padStart(2,'0')).join('-')
   const a=document.createElement('a')
   const url=URL.createObjectURL(new Blob([JSON.stringify({app:'math-yard',...data})],{type:'application/json'}))
   a.href=url;a.download='会动的算式-学习记录-'+key+'.json'
   document.body.append(a);a.click();a.remove()
   setTimeout(()=>URL.revokeObjectURL(url),30000)
   say('已生成备份，'+count(data)+'。请确认文件已下载到设备。')
  }catch{say('这个浏览器无法下载备份，请先保留本页面。')}
 }
 $('recordPick').onclick=()=>{file.value='';file.click()}
 file.onchange=async()=>{
  const item=file.files?.[0]
  if(!item)return
  try{
   if(!item.size||item.size>4000000)throw Error()
   const data=JSON.parse(await item.text())
   if(data?.app!=='math-yard'||data.version!==1||![data.saved?.stars,data.saved?.solved,data.retries].every(Array.isArray))throw Error()
   say('文件中有'+count(data)+'。合并只补充缺少的记录，保留这台设备已有的内容。')
   pick(data)
  }catch{pick(null);say('无法读取这个文件。请选择从本站下载的学习记录文件。')}
 }
 $('recordCancel').onclick=()=>{pick(null);say('已取消，现有记录没有变化。')}
 $('recordMerge').onclick=()=>{
  if(!pending)return
  try{
   const result=mergeProgress(pending)
   say('新增收藏 '+result.stars+' 课、练对 '+result.solved+' 课、错题 '+result.retries+' 道。'+(result.stored?'':'浏览器未能完整保存，请保留备份文件。'))
  }catch{say('无法合并，请核对备份文件。')}
  pick(null)
 }
})()
