const HEX = /^[0-9a-f]{32}$/
const MAX = 256
export const shanghaiDay = (time=Date.now())=>new Date(time+8*3600000).toISOString().slice(0,10)

async function digest(site, key, value) {
  const data = new TextEncoder().encode('panda_math-v1:'+site+':'+key+':'+value)
  const a = new Uint8Array(await crypto.subtle.digest('SHA-256',data))
  return Array.from(a.slice(0,16), b=>b.toString(16).padStart(2,'0')).join('')
}

async function visit(request) {
  if(!request.body || Number(request.headers.get('Content-Length'))>MAX) return null
  const reader=request.body.getReader()
  const bytes=new Uint8Array(MAX)
  let size=0
  for (;;) {
    const {done,value}=await reader.read()
    if (done) break
    if (size+value.byteLength>MAX) { await reader.cancel(); return null }
    bytes.set(value,size)
    size+=value.byteLength
  }
  try {
    const data=JSON.parse(new TextDecoder().decode(bytes.subarray(0,size)))
    if (!data || Object.keys(data).sort().join(',')!=='event,visitor') return null
    for (const id of [data.event,data.visitor]) if(typeof id!=='string'||!HEX.test(id))return null
    return data
  } catch { return null }
}

export default {
  async fetch(request,env) {
    const headers = new Headers({'Cache-Control':'no-store','Vary':'Origin','X-Content-Type-Options':'nosniff'})
    const reply = status=>new Response(null,{headers,status})
    const path=new URL(request.url).pathname
    if(path!=='/math/api/visit')return reply(404)
    const verb='POST',origin=request.headers.get('Origin')
    const allowed = (env.VISIT_ORIGINS || '').split(/\s+/).filter(Boolean)
    if (!origin || !origin.startsWith('https://') || origin !== new URL(request.url).origin ||
        !allowed.includes(origin)) return reply(403)
    if(origin)headers.set('Access-Control-Allow-Origin',origin)
    if(request.method==='OPTIONS') {
      const method=request.headers.get('Access-Control-Request-Method')
      if(method&&method!==verb)return reply(405)
      headers.set('Access-Control-Allow-Methods',verb)
      headers.set('Access-Control-Allow-Headers','Content-Type')
      headers.set('Access-Control-Max-Age','86400')
      headers.set('Vary','Origin, Access-Control-Request-Method, Access-Control-Request-Headers')
      return reply(204)
    }
    if(request.method!==verb)return reply(405)
    if(request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase()!=='text/plain')return reply(415)
    try {
      // Edge rate limiter only. No IP, query, user agent, referrer, or raw IDs in D1.
      const key=request.headers.get('CF-Connecting-IP')||'unknown'
      if (!(await env.LIMITER.limit({key})).success) return reply(429)
      const data=await visit(request)
      if(!data)return reply(400)
      const site=new URL(origin).hostname
      const [event,visitor]=await Promise.all([digest(site,'event',data.event),digest(site,'visitor',data.visitor)])
      // Same transaction as the visit. The footer only receives this site's four totals.
      const day=shanghaiDay()
      const [,result]=await env.DB.batch([
        env.DB.prepare('INSERT INTO panda_math_events(event,site,visitor,day) VALUES(?,?,?,?) ON CONFLICT(event) DO NOTHING')
          .bind(event,site,visitor,day),
        env.DB.prepare('SELECT COALESCE(d.uv,0) AS todayUV,COALESCE(d.pv,0) AS todayPV,t.uv AS totalUV,t.pv AS totalPV FROM panda_math_totals t LEFT JOIN panda_math_daily d ON d.site=t.site AND d.day=? WHERE t.site=?')
          .bind(day,site)
      ])
      const totals=result.results[0]
      if(totals){
        headers.set('Access-Control-Expose-Headers','X-Math-Visits')
        headers.set('X-Math-Visits',JSON.stringify({day,...totals}))
      }
      return reply(204)
    } catch { return reply(503) }
  }
}
