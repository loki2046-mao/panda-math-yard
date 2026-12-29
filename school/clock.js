// The clock's only physical state is elapsed minutes. The hands share one gear train.
;(()=>{
 const X=151,Y=130,tau=Math.PI*2,blue='#343fcb',red='#d04524',ink='#222451',paper='#fffdf6',green='#087560'
 const mod=(v,k)=>((v%k)+k)%k, round=Math.round, clamp=x=>Math.max(0,Math.min(x,1))
 const pt=(a,r)=>[X+Math.sin(a*tau)*r,Y-Math.cos(a*tau)*r]
 const circle=(x,y,r,c,stroke='none',w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'
 const line=([x,y],[a,b],c,w)=>'<path d="M'+x+' '+y+'L'+a+' '+b+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>'
 const t=(x,y,z,c=ink,s=22)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'" font-size="'+s+'" font-weight="680">'+z+'</text>'
 const format=(n,day=false)=>{n=mod(round(n),day?1440:720);return (Math.floor(n/60)||(!day?12:0))+':'+String(n%60).padStart(2,'0')}
 const ring=Array.from({length:60},(_,i)=>line(pt(i/60,113),pt(i/60,i%5?108:103),i%5?'#9294af':ink,i%5?1.8:3)+(i%5?'':t(pt(i/60,89)[0],pt(i/60,89)[1]+7,i/5||12))).join('')
 const arc=(v,d,r,c)=>{
   if(d<=.01)return ''
   const a=v/60,b=a+Math.min(d,59.999)/60
   return '<path d="M'+pt(a,r)+' A'+r+' '+r+' 0 '+(d>30?1:0)+' 1 '+pt(b,r)+'" fill="none" stroke="'+c+'" stroke-width="6" stroke-linecap="round"/>'
 }
 function face(v,arcs,active,grabbable=true){
   function hand(isLong){
     const end=pt(mod(v,isLong?60:720)/(isLong?60:720),isLong?72:45),c=isLong?red:blue,name=isLong?'minute':'hour'
     return '<g data-hit="'+name+'">'+line([X,Y],end,c,isLong?6:10)+circle(...end,active===name?14:11,c,paper,2.5)+
       (grabbable?circle(...end,3,paper)+line([X,Y],end,'transparent',27)+circle(...end,23,'transparent'):'')+'</g>'
   }
   return '<g class="clockFace">'+circle(X,Y+3,121,'#c2c8f7')+circle(X,Y,119,paper,ink,3)+ring+'</g><g class="clockHands">'+arcs+hand(true)+hand(false)+circle(X,Y,7,'#ffdf5f',ink,3)
 }
 const dial=(id,h,m=0,b=0)=>{
   const elapsed=id==='elapsed',day=id==='day',minutes=id==='minutes',hours=id==='hours'
   const start=elapsed?h*60+m:day?720:minutes?h*60:(h-1)*60
   const middle=elapsed?(h+1)*60:day?720+60*h/2:minutes?h*60+5:start+35
   const end=elapsed?middle+b:day?720+h*60:h*60+m
   const fmt=n=>format(n,day),period=day||elapsed?1440:720
   const match=v=>elapsed?v===end:mod(round(v)-end,period)===0
   const total=end-start,first=middle-start
   const target=day?(h>=7?'晚上 ':'下午 ')+h+' 时':fmt(end)
   function render(v,o,mode='lab'){
     const n=round(v),a=mod(n,60),delta=n-start,showing=mode==='lesson',practice=mode==='test'
     const today=mod(n,1440),mid=today===0?'午夜':today<360?'凌晨':today<720?'上午':today===720?'正午':today<1140?'下午':'晚上'
     const diff=Math.abs(delta<0?delta:delta-total)
     const pieces=[Math.floor(diff/1440),Math.floor(diff%1440/60),diff%60]
     const offset=(delta<0?'早了 ':'多走 ')+pieces.map((n,i)=>n?n+[' 天',' 时',' 分'][i]:'').filter(Boolean).join(' ')
     const outside=delta<0||delta>total
     const elapsedText=outside?offset:practice?'分成两段数':Math.min(first,delta)+' 分 ＋ '+Math.max(0,delta-first)+' 分'
     const arcs=elapsed?arc(start,Math.min(first,v-start),119,red)+arc(middle,Math.min(b,v-middle),119,green):arc(0,mod(v,60),119,red)
     let right=''
     if(window.innerWidth<=520){
       const text=practice&&!elapsed?target:fmt(n)
       const msg=practice&&!elapsed?(day?mid:hours?(a?'分针应指向 12':'分针正指向 12'):'一大格是 5 分'):day?mid:a?'长针走了 '+a+' 格':'长针正指向 12'
       const sub=elapsed?elapsedText:msg
       const ratio=first/total,w=213
       const textWidth=Array.from(sub).reduce((w,ch)=>w+(/[0-9 ]/.test(ch)?0.55:1),0)
       const targetOnly=practice&&!elapsed
       right=(targetOnly?t(23,275,'目标',ink,18):'')+t(23,targetOnly?311:296,text,blue,practice&&day?24:37)+line([100,270],[100,321],'#d1d5e3',2)+t(224,elapsed?283:296,sub,elapsed&&outside?red:ink,Math.min(22,Math.floor(214/textWidth)))
       if(elapsed){
         const left=118,cut=left+ratio*w
         right+=line([left,314],[left+w,314],'#e0e1f9',10)
         if(delta>0)right+=line([left,314],[left+clamp(delta/total)*w,314],red,10)
         if(delta>first)right+=line([cut,314],[left+clamp(delta/total)*w,314],green,10)
         right+=line([cut,303],[cut,324],ink,2.5)
       }
     }else if(practice&&!elapsed){
       right=t(436,46,'请拨到',ink,22)+t(436,111,target,blue,day?35:48)+t(436,178,day?(n%720===0?mod(n,1440)===720?'正午':'午夜':mid):hours?'整时长针指向 12':'看短针停在哪两数之间',ink,22)+t(436,223,'自己拨好，再检查',green,21)
     }else{
       right=t(436,44,elapsed?fmt(start)+' → '+fmt(end):day?(mod(n,720)===0?mod(n,1440)===720?'正午':'午夜':mid)+' · 24 时计时法':showing?'钟面读数':'目标  '+target,ink,24)+
       t(436,111,fmt(v),ink,53)
       if(elapsed){
         const l=108,k=137,x=306,y=142
         const slice=(x,w,f,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="18" rx="7" fill="#e3e6fa"/><rect x="'+x+'" y="'+y+'" width="'+w*clamp(f)+'" height="18" rx="7" fill="'+c+'"/>'
         const part=total?first/total*(l+k):l
         right+=slice(x,part,delta/first,red)+slice(x+part+6,l+k-part,(delta-first)/b,green)+
            t(x+part,187,fmt(middle),ink,18)+t(436,231,elapsedText,outside?red:ink,24)
       }else{
         right+=t(436,169,'长针  ·  '+(a?'走了 '+a+' 小格':'正指向 12'),red,22)+
          t(436,222,'短针  ·  '+(a?'已过 ':'正指向 ')+(Math.floor(mod(n,720)/60)||12),blue,22)
       }
     }
     return face(v,arcs,o?.hand,!showing)+right+'</g>'
   }
   const question=elapsed?'从 '+fmt(start)+' 到 '+target+'，一共过了几分钟？':day?target+'，用 24 时计时法表示是几时？':minutes?'从 '+h+' 时整出发，长针走到 '+m/5+'，现在是几时几分？':'从 '+fmt(start)+' 开始，长针转一圈，钟面是几时整？'
   const goal=elapsed?'拖红色长针，先到 '+fmt(middle)+'，再到 '+target+'。也能抓住蓝色短针拨。':day?'从中午 12 时出发。把蓝色短针往前拨到'+target+'，看电子钟。':'抓住针尖的圆点，拨到 '+target+'。红色长针管分，蓝色短针管时。'
   const hint=v=>match(v)?elapsed?'看两段颜色。跨过整点，前后两段都要算。':day?'同一个刻度走第二遍，电子钟比上午多 12 小时。':minutes?'一大格里有 5 个小格。看，短针也离开了 '+h+'。':'分针刚好指向 12，短针正好指到 '+h+'。':
     elapsed?(v<start?(mod(v-end,720)===0?'同样的钟面，倒拨到了更早的一圈。试试「回到起点」。':'拨早了。顺时针拨，或点「回到起点」。'):v<middle?'长针还差 '+(middle-v)+' 小格到 12。':v===middle?'整点到了。短针也走到了 '+(h+1)+'，继续走绿色这段。':v<end?'过了整点，长针再走 '+(end-v)+' 个小格。':mod(v-end,720)===0?'钟面相同，时针多走了 '+(v-end)/720+' 圈。往回拨试试。':'过了终点，可以继续转或往回拨。'):
     day&&mod(v-end,720)===0?'这是上午的时刻，短针再走一圈。':hours&&mod(v,60)!==0?'还没到整时。把长针拨回 12，看看短针的位置。':
     '长针走一大格是 5 分。短针走一大格，长针要走一整圈。'
   const angle=o=>Math.atan2(o.x-X,Y-o.y)/tau
   const dist=(o,t,r)=>Math.hypot(o.x-pt(t,r)[0],o.y-pt(t,r)[1])
   // One day describes the dial for sampling. The actual motion and elapsed
   // duration stay unwrapped, including before midnight and after many turns.
   const lab={min:0,max:1440,freeDial:true,step:1,init:start,hideRange:true,goal,
    question:elapsed||day?question:'你能把钟拨到 '+target+' 吗？',
    draw:render,label:v=>match(v)?'拨对了！':elapsed&&v===middle?'第一段走完了':'长针数分，短针看时',hint,solved:match,
    buttons:[['− 1 时',v=>v-60],['− 1 分',v=>v-1],['＋ 1 分',v=>v+1],['＋ 1 时',v=>v+60]],
    begin:o=>{
       const radius=Math.hypot(o.x-X,o.y-Y)
       if(radius>128||radius<9)return false
       const dM=dist(o,mod(o.v0,60)/60,72),dH=dist(o,mod(o.v0,720)/720,45)
       o.hand=o.preferred||(Math.min(dM,dH)<24?(dM<dH?'minute':'hour'):o.tag||(radius<57?'hour':'minute'))
       // Keep the exact spot grabbed under the fingertip. A small offset
       // otherwise turns into a large error on the short hand.
       const isHour=o.hand==='hour',tip=isHour?pt(mod(o.v0,720)/720,45):pt(mod(o.v0,60)/60,72)
       const onKnob=(isHour?dH:dM)<=15
       o.grabX=onKnob?o.x-tip[0]:0;o.grabY=onKnob?o.y-tip[1]:0
       o.px=o.x-X-o.grabX;o.py=o.y-Y-o.grabY
       o.last=Math.atan2(o.px,-o.py)/tau;o.turn=0
    },
    move:o=>{
      const px=o.x-X-o.grabX,py=o.y-Y-o.grabY,now=Math.atan2(px,-py)/tau
      const near=Math.hypot(px,py)<13
      // The angle of a sweep across the axle is undefined. Keep the previous
      // turn count and re-anchor on the far side, without jumping half a turn.
      const cutsHub=(px*o.px+py*o.py<0)&&Math.abs(px*o.py-py*o.px)<13*Math.hypot(px-o.px,py-o.py)
      o.px=px;o.py=py
      const delta=mod(now-o.last+.5,1)-.5
      if(!near&&!o.atHub&&!cutsHub&&Math.abs(delta)<=.250001)o.turn+=delta
      o.atHub=near;o.last=now
      return o.v0+o.turn*(o.hand==='hour'?720:60)
    },
    tap:o=>{
      if(o.tag&&Math.hypot(o.x-X,o.y-Y)<82)return null
      const k=o.hand==='hour'?12:60,d=round(angle(o)*k)
      return o.v0+(mod(d-o.v0*(k===12?1/60:1)+k/2,k)-k/2)*(k===12?60:1)
    },
    end:o=>{
      const v=round(o.v),hour=round(v/60)*60
      // Only help land on the hour if the hand approached it from outside
      // the detent. Never swallow a small movement away from the mark.
      if(o.hand==='hour'&&(hours||day)&&Math.abs(v-hour)<=8&&Math.abs(o.v0-hour)>8)return hour
      return v}
   }
   const why=elapsed?'分针回到 12 时已经走完一圈的末尾。不能只拿两个分钟数相减，整点前的路也要算进去。':day?'同一根短针一天走两圈。上午和下午的钟面可以一样，电子钟的小时数相差 12。':minutes?'短针在两个数之间，读它已经走过的那个数。长针每走一小格，短针也跟着走一点。':'长针一圈有 60 小格，短针刚好走一大格。长针指到 12 才是整时。'
   const [ask,answer,no]=elapsed?['长针刚走到 12，已经走过的分钟还算吗？','要加上整点前的那段','从零重新算就行']:day?['上午 3 时和下午 3 时，哪里不同？','电子钟的小时数','指针的位置']:minutes?['短针还没走到下一个数字，小时读哪一个？','已经走过的那个','前面还没到的那个']:['长针从 12 转一圈，又回到 12。短针呢？','向前走一大格','也走一整圈']
   const steps=elapsed?[
     ['先在 '+fmt(middle)+' 处分开','分针过 12 后从零重新数。看红色这段从哪里开始。'],
     ['60 − '+m+' ＝ '+first+'（分）','到 '+fmt(middle)+' 为止，长针从第 '+m+' 小格走到第 60 小格。'],
     [first+' ＋ '+b+' ＝ '+total+'（分）','绿色这段从 0 走到 '+b+'。把红、绿两段接起来。']]:
     day?[['从中午 12 时出发','中午已经走过了 12 小时。'],['12 ＋ '+h,'看短针还要向前走几大格，分针每小时转一圈。'],[(12+h)+' 时','指针和上午 '+h+' 时重合，但一天已经过了 '+(12+h)+' 小时。']]:
     minutes?[['从 '+h+' 时整出发','把分针放在 12，短针正指着 '+h+'。'],['1 大格 ＝ 5 分','长针从 12 走到 1，走了 5 小格。'],[m/5+' × 5 ＝ '+m+'（分）','分针走了 '+m/5+' 个大格。短针还没到 '+(h+1)+'，所以是 '+target+'。']]:
     [['从 '+fmt(start)+' 开始','看红色的长针从 12 出发，蓝色的短针也在慢慢走。'],['还没到整时','短针虽然靠近 '+h+'，长针还没回到 12。'],[h+' 时整','长针正好回到 12，短针刚好到 '+h+'。']]
   const at=x=>start+first*clamp(x)+(end-middle)*clamp(x-1)
   const exam={...lab,reset:'回到起点',draw:(v,o)=>render(v,o,'test'),goal:elapsed?'先拨到整点，再拨到终点。把两段合起来，填在下方。':day?'拨好后，把 24 时计时法的小时数写在下面。':'拖动两根针，或用下方的按钮微调。拨好后点「检查钟面」。',label:v=>elapsed?fmt(v):'长针是分针，短针是时针',hint:()=>'',solved:()=>false}
   return {q:question,a:elapsed?total:day?12+h:minutes?m:h,unit:elapsed?'分钟':minutes?'分':'时',steps,kind:'clock',laboratoryTime:at,
    lab,exam,readback:day,checkDial:elapsed?null:match,exerciseQ:elapsed?question:day?'从中午 12 时向前拨到'+target+'。':'请把钟拨到 '+target+'。',
    whyDial:v=>day&&mod(v-end,720)===0?'针的位置对了，看看是上午还是下午。':mod(v-end,60)!==0?'先找长针。它每走一大格就是 5 分。':'长针的位置对了，再看短针是不是在正确的小时。',insight:why,
    checkpoint:{ask,choices:h%2?[answer,no]:[no,answer],answer,why},
    draw:x=>render(at(x),null,'lesson')}
 }
 for(const [id,grade,name,tags,data] of [
  ['hours',1,'整时与时针','认识钟表 几时 整点 时钟 电子表',[[3],[7],[10],[5],[9]]],
  ['minutes',2,'一格是几分','时分 读钟 时间 分针 认识钟表 时钟',[[4,25],[7,40],[9,15],[2,55]]],
  ['elapsed',3,'跨整点算时间','经过时间 时分秒 时长 几分 时间段 跨小时 钟表 时钟',[[8,45,20],[9,35,5],[3,50,15],[10,40,35]]],
  ['day',3,'24 时计时法','下午 上午 晚上 普通计时法 时间 时钟 钟表',[[3],[7],[2],[5],[8]]]
 ]) add('l-'+id,grade,'生活与推理',name,tags,n=>dial(id,...data[n%data.length]))
})()
