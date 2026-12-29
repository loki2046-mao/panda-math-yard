(() => {
 'use strict'
 if (document.currentScript?.dataset?.count !== 'enabled' || !location.origin.startsWith('https://') ||
     !/^\/math(?:\/(?:index\.html)?)?$/.test(location.pathname) ||
     self !== top || window.__pandaMathVisit || !window.crypto?.getRandomValues || !window.fetch) return
 window.__pandaMathVisit=true
 const api=location.origin+'/math/api/'
 const random=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('')
 const options={mode:'same-origin',credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer'}
 function showVisits(response){
   const box=document.getElementById?.('mathTraffic'),label=document.getElementById?.('visitState')
   if(!box||!label)return
   const keys=['todayUV','todayPV','totalUV','totalPV']
   try{
     const values=JSON.parse(response.headers.get('X-Math-Visits'))
     if(!keys.every(k=>Number.isSafeInteger(values[k])&&values[k]>=0))throw Error()
     for(const k of keys)document.getElementById(k).textContent=values[k].toLocaleString('zh-CN')
     box.hidden=false;label.hidden=true
   }catch{
     label.textContent='暂时读不到本站访问统计'
   }
 }
 async function request(path,extra={}) {
   const controller=new AbortController()
   const timeout=setTimeout(()=>controller.abort(),12000)
   try {return await fetch(api+path,{...options,...extra,signal:controller.signal})}
   finally {clearTimeout(timeout)}
 }
 function report(){
   if(document.prerendering||document.visibilityState!=='visible')return
   document.removeEventListener('visibilitychange',report)
   document.removeEventListener('prerenderingchange',report)
   let visitor=random()
   for(const store of ['localStorage','sessionStorage']) {
     try {
       const key='panda_math.visitor.v1',prev=window[store].getItem(key)
       if(/^[a-f0-9]{32}$/.test(prev||''))visitor=prev
       else window[store].setItem(key,visitor)
       break
     } catch {}
   }
   const body=JSON.stringify({visitor,event:random()})
   let retry=0
   async function send(){
     let again=true
     try{
       const r=await request('visit',{method:'POST',body,keepalive:true,headers:{'Content-Type':'text/plain;charset=UTF-8'}})
       if(r.ok){showVisits(r);return}
       again=!r.ok && (r.status>=500||r.status===408||r.status===429)
     }catch{}
     if(again&&retry<2){setTimeout(send,[1800,7000][retry++]);return}
     showVisits(null)
   }
   send()
 }
 document.addEventListener('visibilitychange',report)
 document.addEventListener('prerenderingchange',report)
 report()
})()
