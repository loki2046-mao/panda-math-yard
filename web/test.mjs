// Offline. Exercise the actual Worker, visit.js, SQL triggers and disabled configuration.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {webcrypto} from 'node:crypto'
import {DatabaseSync} from 'node:sqlite'
import {runInNewContext} from 'node:vm'
import worker, {shanghaiDay} from './worker.mjs'

const read = name => readFileSync(new URL(name,import.meta.url),'utf8')
const schema = read('schema.sql')
const client = read('visit.js')
const cfg = JSON.parse(read('wrangler.example.jsonc'))
assert.equal(cfg.vars.VISIT_ORIGINS, '')
assert.equal(cfg.assets.directory,'./site')
assert.deepEqual(cfg.assets.run_worker_first,['/math/api/*'])
const reportSQL = "SELECT t.site,COALESCE(d.uv,0) AS todayUV,COALESCE(d.pv,0) AS todayPV,t.uv AS totalUV,t.pv AS totalPV FROM panda_math_totals t LEFT JOIN panda_math_daily d ON d.site=t.site AND d.day=date('now','+8 hours')"
const AI='https://a.example.org', CN='https://b.example.org', path='/math/api/visit'
assert.equal(shanghaiDay(Date.parse('2026-12-31T15:59:59.999Z')),'2026-12-31')
assert.equal(shanghaiDay(Date.parse('2026-12-31T16:00:00.000Z')),'2027-01-01')

const db = new DatabaseSync(':memory:')
db.exec('CREATE TABLE untouched (n INTEGER); INSERT INTO untouched VALUES(7)')
db.exec(schema)
const rows = sql => db.prepare(sql).all().map(o=>({...o}))
const value = sql => Object.values(db.prepare(sql).get())[0]
const dump = () => rows('SELECT * FROM panda_math_totals ORDER BY site').map(x=>[x.site,x.uv,x.pv])
assert.deepEqual(dump(),[])
assert.equal(value("SELECT count(*) FROM sqlite_master WHERE name<>'untouched' AND name NOT LIKE 'panda_math_%'"),0)
const visitor='a'.repeat(32), event='b'.repeat(32)
const ID=n=>n.toString(16).padStart(32,'0')
const pair=(n,who=visitor)=>JSON.stringify({visitor:who,event:ID(n)})
const env={
  VISIT_ORIGINS:AI+' '+CN,
  LIMITER:{limit:async ({key})=>({success:key==='192.0.2.7'})},
  DB:{
    prepare:sql=>({bind:(...params)=>({sql,params})}),
    async batch(statements){
      return statements.map(({sql,params})=>({results:db.prepare(sql).all(...params)}))
    }
  }
}
async function check(code, {
  method='POST', origin=CN, type='text/plain;charset=UTF-8',
  body=JSON.stringify({visitor,event}), route=path, extra={}, bindings=env, host=origin===CN?CN:AI
}={}) {
  const headers={'Content-Type':type,'CF-Connecting-IP':'192.0.2.7',...extra}
  if (origin!==null) headers.Origin=origin
  const resp=await worker.fetch(new Request(host+route,{method,headers,body:method==='POST'?body:null}),bindings)
  assert.equal(resp.status,code,[code,method,origin,route].join(' '))
  assert.equal(resp.headers.get('Cache-Control'),'no-store')
  assert.equal(resp.headers.get('Access-Control-Allow-Origin'),[AI,CN].includes(origin)&&route===path&&host===origin&&!!bindings.VISIT_ORIGINS ? origin : null)
  assert.equal(await resp.text(),'')
  if(code===204&&method==='POST'){
    assert.equal(resp.headers.get('Access-Control-Expose-Headers'),'X-Math-Visits')
    const counters=JSON.parse(resp.headers.get('X-Math-Visits'))
    const host=new URL(origin).hostname
    const [{site,todayUV,todayPV,totalUV,totalPV}]=rows(reportSQL.replace("date('now','+8 hours')","'"+shanghaiDay()+"'")).filter(r=>r.site===host)
    assert.deepEqual(counters,{day:shanghaiDay(),todayUV,todayPV,totalUV,totalPV})
  }else assert.equal(resp.headers.get('X-Math-Visits'),null)
  return resp
}
await check(404,{route:'/math/api/other'})
await check(404,{route:'/rivals/api/visit'})
for(const origin of [null,'null','https://www.a.example.org',CN+'.invalid','http://b.example.org',AI+':443'])await check(403,{origin})
await check(403,{bindings:{...env,VISIT_ORIGINS:''}})
await check(403,{origin:CN,host:AI})
await check(405,{method:'GET'})
await check(405,{method:'OPTIONS',extra:{'Access-Control-Request-Method':'PUT'}})
assert.equal((await check(204,{method:'OPTIONS',extra:{'Access-Control-Request-Method':'POST'}})).headers.get('Access-Control-Allow-Methods'),'POST')
await check(415,{type:'application/json'})
for(const body of [null,'','{','null','x'.repeat(257),JSON.stringify({visitor,event,answer:12}),JSON.stringify({visitor,event:2}),JSON.stringify({visitor,event:'x'.repeat(32)})]) await check(400,{body})
await check(400,{extra:{'Content-Length':'257'}})
await check(429,{extra:{'CF-Connecting-IP':'192.0.2.9'}})
await check(503,{bindings:{...env,DB:{prepare(){throw Error('mock database outage')}}}})
assert.equal(value('SELECT count(*) FROM panda_math_events'),0)
const clock=Date.now
try {
  Date.now=()=>Date.parse('2026-12-31T15:59:59.999Z')
  await check(204)
  await check(204) // Retry with same event.
  await check(204,{body:pair(1)})
  await check(204,{body:pair(2,ID(123))})
  await check(204,{origin:AI}) // Same raw values, different host.
  assert.deepEqual(dump(),[['a.example.org',1,1],['b.example.org',2,3]])
  const saved=rows('SELECT * FROM panda_math_events')
  assert.equal(saved.length,4)
  assert.equal(new Set(saved.map(r=>r.visitor)).size,3)
  for (const record of saved) {
    assert.equal(record.day,'2026-12-31')
    assert.deepEqual(Object.keys(record).sort(),['day','event','site','visitor'])
    for (const key of [record.visitor,record.event]) {
      assert.match(key,/^[a-f0-9]{32}$/)
      assert.ok(![visitor,event,ID(1),ID(2),ID(123)].includes(key))
    }
  }
  Date.now=()=>Date.parse('2026-12-31T16:00:00Z')
  await check(204) // Lost acknowledgement before midnight.
  await check(204,{body:pair(3)})
  await check(204,{body:pair(4)})
  db.exec(schema)
  assert.deepEqual(dump(),[['a.example.org',1,1],['b.example.org',2,5]])
  assert.deepEqual(rows('SELECT * FROM panda_math_daily ORDER BY day,site'),[
    {site:'a.example.org',day:'2026-12-31',uv:1,pv:1},
    {site:'b.example.org',day:'2026-12-31',uv:2,pv:3},
    {site:'b.example.org',day:'2027-01-01',uv:1,pv:2}
  ])
  Date.now=()=>Date.parse('2027-01-03T00:00:00Z')
  await check(204,{body:pair(5)})
  assert.equal(value("SELECT count(*) FROM panda_math_events WHERE day='2026-12-31'"),4)
  Date.now=()=>Date.parse('2027-01-04T00:00:00Z')
  await check(204,{body:pair(6)})
  for(const table of ['events','today'])assert.equal(value("SELECT count(*) FROM panda_math_"+table+" WHERE day='2026-12-31'"),0)
  assert.equal(value("SELECT sum(pv) FROM panda_math_daily WHERE day='2026-12-31'"),4)
  assert.equal(value('SELECT n FROM untouched'),7)
  assert.equal(rows(reportSQL).length,2)
} finally {
  Date.now=clock
  db.close()
}

// Run the real tracking script in an isolated context. No browser, sockets or real timers.
function browser({origin=CN,enabled=true,pathname='/math/',hidden=false,prerender=false,frame=false,local=new Map(),session=new Map(),statuses=[]}={}) {
  const listeners=new Map(), sends=[], delayed=[]
  const storage=m=>({getItem:k=>m.get(k),setItem:(k,v)=>m.set(k,v)})
  const elements={mathTraffic:{hidden:true},visitState:{hidden:false},todayUV:{},todayPV:{},totalUV:{},totalPV:{}}
  const document={
    currentScript:enabled?{dataset:{count:"enabled"}}:null,
    getElementById:id=>elements[id],
    prerendering:prerender,visibilityState:hidden?'hidden':'visible',
    addEventListener:(name,callback)=>listeners.set(name,callback),
    removeEventListener:name=>listeners.delete(name)
  }
  const context={document,location:{origin,pathname},crypto:webcrypto,AbortController,
    localStorage:storage(local),sessionStorage:storage(session),
    setTimeout(fn,ms){if(ms!==12000)delayed.push({fn,ms})},clearTimeout(){},
    async fetch(url,opts){
      assert.equal(url,origin+path)
      sends.push({url,opts})
      const status=statuses.shift()??204
      if(status===0)throw Error('mock timeout')
      return {status,ok:status===204,headers:new Headers({'X-Math-Visits':'{"todayUV":2,"todayPV":5,"totalUV":12,"totalPV":15}'})}
    }}
  context.window=context.self=context
  context.top=frame?{}:context
  runInNewContext(client,context)
  runInNewContext(client,context)
  const signal=name=>listeners.get(name)?.()
  return {document,sends,delayed,signal,elements}
}
const flush=()=>new Promise(resolve=>setImmediate(resolve))
const local=new Map()
const b=browser({local,hidden:true,prerender:true,statuses:[0,429,204]})
assert.equal(b.sends.length,0)
b.document.visibilityState='visible'
b.signal('visibilitychange')
assert.equal(b.sends.length,0)
b.document.prerendering=false
b.signal('prerenderingchange')
b.signal('visibilitychange')
await flush()
assert.equal(b.sends.length,1)
for (const ms of [1800,7000]) {
  const task=b.delayed.shift()
  assert.equal(task.ms,ms)
  await task.fn()
}
assert.equal(b.delayed.length,0)
assert.equal(b.sends.length,3)
assert.equal(b.elements.mathTraffic.hidden,false)
assert.equal(b.elements.visitState.hidden,true)
assert.deepEqual(['todayUV','todayPV','totalUV','totalPV'].map(k=>b.elements[k].textContent),['2','5','12','15'])
assert.equal(new Set(b.sends.map(s=>s.opts.body)).size,1)
const opts=b.sends[0].opts
assert.equal(opts.method,'POST')
assert.equal(opts.credentials,'omit')
assert.equal(opts.mode,'same-origin')
assert.equal(opts.referrerPolicy,'no-referrer')
assert.equal(opts.redirect,'error')
const first=JSON.parse(opts.body)
assert.deepEqual(Object.keys(first).sort(),['event','visitor'])
assert.equal(local.get('panda_math.visitor.v1'),first.visitor)
assert.match(first.visitor,/^[a-f0-9]{32}$/)
const second=JSON.parse(browser({local,origin:CN,pathname:'/math'}).sends[0].opts.body)
assert.equal(first.visitor,second.visitor)
assert.notEqual(first.event,second.event)
const backup=new Map()
assert.equal(browser({local:null,session:backup,origin:AI,pathname:'/math/index.html'}).sends.length,1)
assert.equal(backup.size,1)
assert.equal(browser({local:null,session:null}).sends.length,1)
for(const bad of [{frame:true},{origin:'null'},{origin:'http://a.example.org'},{enabled:false},{pathname:'/math/b'},{pathname:'/rivals/'},{pathname:'/'}])
  assert.equal(browser(bad).sends.length,0)
const noRetry=browser({statuses:[403]})
await flush()
assert.equal(noRetry.delayed.length,0)
assert.equal(noRetry.elements.mathTraffic.hidden,true)
assert.match(noRetry.elements.visitState.textContent,/暂时/)
console.log('PASS Worker, SQL, Beijing dates, PV/UV, same-origin policy, storage fallback, visibility and retries (all offline)')
