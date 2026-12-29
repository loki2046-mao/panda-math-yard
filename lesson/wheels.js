/* Parking-lot transfer exercise. No requests, no persistent state. */
;(function () {
  'use strict';

  // A tiny four-operation calculator. Never run input as code. Unknown explanations
  // and symbolic equations are left for the learner or their teacher to check.
  function calc(src) {
    let p = 0;
    const check = n => {
      if (!Number.isFinite(n) || Math.abs(n) > 1e7) throw Error('range');
      return n;
    };
    function primary(depth) {
      if (depth > 12) throw Error('depth');
      if (src[p] === '-') { p++; return -primary(depth + 1); }
      if (src[p] === '(') {
        p++;
        const n = sum(depth + 1);
        if (src[p++] !== ')') throw Error('open');
        return n;
      }
      const t = /^(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)/.exec(src.slice(p));
      if (!t) throw Error('number');
      p += t[0].length;
      return check(Number(t[0]));
    }
    function product(depth) {
      let n = primary(depth);
      while (src[p] === '*' || src[p] === '/') {
        const o = src[p++], b = primary(depth);
        if (o === '/' && b === 0) throw Error('zero');
        n = check(o === '*' ? n * b : n / b);
      }
      return n;
    }
    function sum(depth) {
      let n = product(depth);
      while (src[p] === '+' || src[p] === '-') {
        const o = src[p++], b = product(depth);
        n = check(o === '+' ? n + b : n - b);
      }
      return n;
    }
    const out = sum(0);
    if (p !== src.length) throw Error('unknown');
    return out;
  }
  function inspect(work) {
    let checked = 0, unknown = 0, bare = '';
    const rows = work.split(/[\n;；]/), inline=/[;；]/.test(work);
    // Use offsets in the original text. Normalisation may change its length.
    function mistake(i,reason){
      const start=rows.slice(0,i).reduce((n,line)=>n+line.length+1,0);
      const number='第 '+(i+1)+(inline?' 个算式':' 行');
      const expr=rows[i].trim();
      const label=expr.length<=18?'「'+expr+'」':'';
      return {wrong:true,start,end:start+rows[i].length,msg:number+label+reason};
    }
    for (let i = 0; i < rows.length; ++i) {
      if (!rows[i].trim()) continue;
      if (/[①-⑳⁰¹²³⁴-⁹]/.test(rows[i])) { unknown++; continue; }
      const row = rows[i].normalize('NFKC').replace(/\s/g, '').replace(/^([\u4e00-\u9fa5]+:)/, '')
        .replace(/\((?:辆|个|只|个车轮|个轮子)\)/g, '').replace(/(辆|个|只)$/, '')
        .replace(/[。]$/, '').replace(/[×✕·]/g, '*').replace(/÷/g, '/')
        .replace(/([0-9)])(?:x|X)(?=[0-9(])/g, '$1*').replace(/[−﹣—]/g, '-');
      if (row.length > 140 || !/^[0-9.+*/=()-]+$/.test(row)) { unknown++; continue; }
      const parts = row.split('=');
      if (parts.length === 1 && !/[+*/-]/.test(row)) { unknown++; continue; }
      let vs;
      try { vs = parts.map(calc); }
      catch (err) {
        if (err.message === 'zero') return mistake(i,'的除数不能是 0。');
        unknown++;
        continue;
      }
      if (vs.some(v => Math.abs(v - vs[0]) > 1e-9)) {
        return mistake(i,'等号两边不相等。');
      }
      if (parts.length > 1) checked++;
      else bare = '第 ' + (i+1) + ' 行算得 ' + (Number.isInteger(vs[0]) ? vs[0] : '约 ' + Number(vs[0].toFixed(4))) + '。';
    }
    const mark = checked ? checked+(inline?' 道等式两边相等。':' 行等式两边相等。') : '';
    return {wrong:false, msg:mark + bare + (unknown ? '有些写法暂时读不懂，请自己核对。' : '')};
  }

  // A pair of illustrations, also used as the switchable vehicles in hint 2.
  const bike = '<g stroke="#284940" stroke-linecap="round" stroke-linejoin="round" fill="none">'+
    '<g stroke-width="4.5"><circle cx="25" cy="46" r="19" fill="#fdfaf0"/><circle cx="94" cy="46" r="19" fill="#fdfaf0"/></g>'+
    '<g stroke-width="1" opacity=".33"><path d="M25 28v36M7 46h36M94 28v36M76 46h36M13 33l24 26m-24 0 24-26M82 33l24 26m-24 0 24-26"/></g>'+
    '<path d="M25 46L46 22L57 46H25M56 46L84 22H46" stroke="#198866" stroke-width="5"/>'+
    '<path d="M40 12l7 12M94 46L80 8h13" stroke-width="4.3"/><path d="M33 11h15" stroke-width="7"/>'+
    '<path d="M57 46l6 9h6" stroke-width="3"/><circle cx="57" cy="46" r="5" fill="#fead47" stroke-width="2"/>'+
    '<circle cx="94" cy="46" r="3" fill="#284940"/><circle cx="25" cy="46" r="3" fill="#284940"/></g>';
  const car = '<g stroke="#43382b" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.6">'+
    '<path d="M11 52Q2 52 5 35Q7 29 22 28L33 12Q36 7 46 7H67Q74 7 79 13L92 29Q111 30 113 38L115 47Q115 53 107 53Z" fill="#ff965d"/>'+
    '<path d="M28 28L38 15Q40 12 46 12H54V28ZM61 12H68Q71 12 74 15L85 28H61Z" fill="#fffcdf"/>'+
    '<path d="M9 46H110" stroke="#ffcb8d" stroke-width="5"/><path d="M64 34h7"/>'+
    '<rect x="104" y="34" width="9" height="7" rx="3" fill="#ffe38c"/><rect x="4" y="33" width="7" height="8" rx="3" fill="#dc5937"/>'+
    '<circle cx="29" cy="52" r="13" fill="#384b46"/><circle cx="90" cy="52" r="13" fill="#384b46"/>'+
    '<circle cx="29" cy="52" r="6.2" fill="#fffadc"/><circle cx="90" cy="52" r="6.2" fill="#fffadc"/></g>';
  function scene() {
    return '<svg class="wh-scene" viewBox="0 0 460 188" aria-label="树荫下的停车场，一辆自行车和一辆小汽车" role="img">'+
      '<rect width="460" height="188" rx="20" fill="#f1f3df"/>'+
      '<circle cx="365" cy="41" r="23" fill="#ffda79"/>'+
      '<path d="M73 43Q62 40 69 34Q73 30 80 32Q83 20 94 20Q111 19 115 33Q133 29 134 40Q135 44 124 44Z M250 37Q239 35 247 28Q252 25 257 27Q266 11 281 19Q290 21 291 28Q306 23 309 33Q308 37 298 37Z" fill="#fffdf5"/>'+
      '<path d="M0 113Q17 81 74 90T188 89Q218 79 267 91T374 82Q428 69 460 97V137H0Z" fill="#cedfb8"/>'+
      '<g stroke="#769674" stroke-width="1.7" stroke-linecap="round"><path d="M21 116V86M431 111V69"/>'+
      '<path d="M35 112V76M413 113V57M405 85l8 10 13-12" stroke="#6e805b" stroke-width="4"/>'+
      '<path d="M7 86Q4 74 17 62Q23 39 40 45Q58 47 58 64Q77 79 58 91Q44 97 35 89Q16 100 7 86ZM387 77Q381 62 394 47Q397 29 415 31Q431 32 435 49Q460 69 440 85Q430 92 414 84Q396 95 387 77Z" fill="#9fc288"/>'+
      '<path d="M35 107V69m-8 9 8 7 10-13M413 110V61m-9 8 9 10 13-14" stroke-width="3" stroke="#54775a" fill="none"/></g>'+
      '<path d="M0 111Q160 108 260 111T460 111V168Q460 188 440 188H20Q0 188 0 168Z" fill="#e2e5d4"/>'+
      '<path d="M0 154H460M71 115L56 153M229 116L216 154M399 115L386 153" stroke="#fffef3" stroke-width="4"/>'+
      '<path d="M223 54V129" stroke="#36554a" stroke-width="4"/><rect x="204" y="30" width="38" height="38" rx="7" fill="#256957" stroke="#214438" stroke-width="2"/>'+
      '<path d="M218 59V39H225A6 6 0 0 1 225 51H218" fill="none" stroke="#fffbe8" stroke-width="4" stroke-linecap="round"/>'+
      '<g fill="#587065" opacity=".2"><ellipse cx="142" cy="138" rx="56" ry="5"/><ellipse cx="317" cy="139" rx="78" ry="6"/></g>'+
      '<g transform="translate(89 79) scale(.9)">'+bike+'</g><g transform="translate(245 60) scale(1.2)">'+car+'</g>'+
      '<g font-size="15" font-weight="600" fill="#344d43" text-anchor="middle"><text x="142" y="176">自行车 · 2 个轮子</text><text x="318" y="176">小汽车 · 4 个轮子</text></g></svg>';
  }
  const digit = s => s.trim().normalize('NFKC');
  const button = (act,label,cls) => '<button type="button" class="wh-btn '+(cls||'')+'" data-wh="'+act+'">'+label+'</button>';
  const pencil='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.8"><path d="M4 15L16 3Q17 2 18 3L21 6Q22 7 21 8L9 20L3 21ZM14 5L19 10M4 15L9 20M12 21H22"/></svg>';
  const bulb='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.8"><path d="M9 16Q9 15 7 13A7 7 0 1 1 17 13Q15 15 15 16ZM9 19H15M11 22H13"/></svg>';

  window.mountWheels = function mountWheels(el,options) {
    const opts=options||{};
    const worksheet=!!opts.worksheet;
    function formulaPad(){
      if(!worksheet)return '<div class="wh-flex wh-pad"><div class="wh-keys">'+['×','÷','（','）'].map(x=>button('op',x)).join('')+'</div>'+button('math','核对算式','wh-link')+'</div>';
      const keys=['1','2','3','＋','−','4','5','6','×','÷','7','8','9','（','）','退格','0','换行','＝'];
      return '<div class="wh-keypad" role="group" aria-label="算式键盘">'+keys.map(k=>{
        if(k==='退格')return button('erase',k,'wh-edit');
        if(k==='换行')return button('newline',k,'wh-edit');
        return button('op',k,/\d/.test(k)?'wh-digit':k==='＝'?'wh-equals':'wh-operator');
      }).join('')+'</div>'+button('math','核对算式','wh-link');
    }
    function input(name,label,cls=''){
      const hint=worksheet?(cls?'填数字':'点这里填数字'):'?';
      const key=(name==='cars'||name==='fill4')?'done':'next';
      return '<input class="wh-input '+cls+'" aria-label="'+label+'" inputmode="numeric" enterkeyhint="'+key+'" pattern="[0-9]*" autocomplete="off" maxlength="3" placeholder="'+hint+'" data-wh="'+name+'">';
    }
    function answerRow(name,title,vehicle){
      const field=input(name,title+'的辆数');
      if(!worksheet)return '<label>'+title+' '+field+' 辆</label>';
      return '<label class="wh-write-row"><svg viewBox="0 0 120 72" aria-hidden="true">'+vehicle+'</svg>'+
        '<span>'+title+'</span><span class="wh-entry">'+field+pencil+'</span><span>辆</span></label>';
    }
    const root=document.createElement('section');
    root.className='wh-lesson';
    el.replaceChildren(root);
    const $=id=>root.querySelector('[data-wh="'+id+'"]');
    let total=12, cars=7, bikes, wheels, level=0, peak=0, switches, blanks, done=false, lastChange=0;
    let missed=false,replayVariant=!!opts.parking?.variant;
    function changeQuestion(){
      const old=total;
      total=[10,11,12].filter(n=>n!==old)[Math.floor(Math.random()*2)];
      cars=2+Math.floor(Math.random()*(total-3));
      peak=0;missed=false;
    }
    // A reset clears the paper, not a hint or correction already seen on this question.
    function report(result){
      if(result!=='pass')missed=true;
      if(!opts.onAttempt)return '';
      opts.onAttempt({type:'yard:parking',total,wheels,result,replayVariant,independent:!peak&&!missed});
      return result==='pass'?'':' 已放进「再练一次」。';
    }
    if(opts.parking){
      total=opts.parking.total;
      cars=opts.parking.wheels/2-total;
      if(opts.parking.variant)changeQuestion();
    }
    function feedback(where,msg,ok) {
      const node=$(where);
      node.textContent=msg;
      node.classList.toggle('wh-positive',!!ok);
    }
    function drawQuestion() {
      bikes=total-cars;wheels=2*bikes+4*cars;level=0;done=false;
      switches=Array(total).fill(false);blanks=['','','','',''];
      const answers='<div class="wh-answers">'+answerRow('bikes','自行车',bike)+answerRow('cars','小汽车',car)+'</div>';
      const work='<div class="wh-work"><label class="wh-label" for="wh-formulas">草稿纸 <small>选填</small></label>'+
        '<textarea id="wh-formulas" data-wh="work" maxlength="550" rows="3" spellcheck="false" autocomplete="off" placeholder="'+(worksheet?'点下方按键，或在这里直接输入':'每行写一道算式，也可以在纸上算好，直接填下面的答案。')+'"></textarea>'+
        formulaPad()+
        '<div class="wh-msg" data-wh="mathmsg" role="status"></div></div>';
      const draft='<details class="wh-draft" data-wh="draft"><summary>'+pencil+'写算式（选填）</summary>'+work+'</details>';
      root.innerHTML='<section class="wh-pane wh-story" aria-label="停车场练习题">'+
        '<div class="wh-flex"><span class="wh-kicker"><b>P</b> 停车场</span>'+button('back','← 回看板书','wh-link')+'</div>'+
        '<div class="wh-question">停车场里有自行车和小汽车共 <strong>'+total+'</strong> 辆，一共 <strong>'+wheels+'</strong> 个轮子。两种车各有几辆？</div>'+
        '<div data-wh="helper"></div></section>'+
        '<section class="wh-pane wh-book" aria-label="解答和检查">'+
        '<div class="wh-flex wh-bookhead"><h3>'+pencil+'我的解答</h3>'+button('again','重做','wh-link')+'</div>'+
        (worksheet?answers+draft:work+answers)+
        '<div data-wh="result" class="wh-result" role="status"></div><div data-wh="next">'+button('submit','检查答案','wh-main')+'</div></section>';
      if(worksheet)$('draft').addEventListener('toggle',e=>{
        if(e.target.open && e.target.isConnected){
          const target=$('mathmsg').textContent ? e.target : $('next');
          target.scrollIntoView({block:'nearest'});
        }
      });
      showHelper();
    }
    function drawVehicle(i){
      const a=switches[i];
      return '<svg viewBox="0 0 120 72" aria-hidden="true">'+(a?car:bike)+'</svg>'+
        '<span class="wh-wheels" aria-hidden="true"><i></i><i></i>'+(a?'<i></i><i></i>':'')+'</span>';
    }
    function drawGrid() {
      return '<div class="wh-note">一个圆点就是一个轮子。点自行车换成小汽车，数数多了几个橙色点？</div>'+
        '<div class="wh-grid">'+switches.map((v,i)=>'<button class="wh-slot" type="button" aria-label="车位 '+(i+1)+'，'+(v?'小汽车，4个轮子':'自行车，2个轮子')+'" aria-pressed="'+v+'" data-wh="swap" data-slot="'+i+'">'+drawVehicle(i)+'</button>').join('')+'</div>'+
        '<div class="wh-rolling" role="status" data-wh="rolling"></div>';
    }
    function updateGrid(change) {
      const n=switches.filter(Boolean).length, w=2*total+n*2, d=wheels-w;
      $('rolling').innerHTML='<span>'+w+' 个轮子'+(change?' <em class="wh-jump">'+(change>0?'＋2':'−2')+'</em>':'')+'</span><b>'+(d===0?'正好！':d>0?'还差 '+d+' 个':'多了 '+(-d)+' 个')+'</b>';
    }
    function sums() {
      return [
        ['全是自行车',total+' × 2',total*2,'个'],
        ['还差',wheels+' − '+total*2,2*cars,'个'],
        ['每换一辆多','4 − 2',2,'个'],
        ['小汽车',2*cars+' ÷ 2',cars,'辆'],
        ['自行车',total+' − '+cars,bikes,'辆']
      ];
    }
    function drawRows(full){
      const auto=['假设全是自行车时的轮数','还差的轮数','每换一辆多出的轮数','小汽车数','自行车数'];
      const starts=[total+' × 2',wheels+' − ①','4 − 2','② ÷ ③',total+' − ④'];
      const tag=worksheet&&!full?'label':'div';
      return '<div class="wh-sums">'+sums().map((row,i)=>
        '<'+tag+' class="wh-line"><span>'+(full?'':'①②③④⑤'[i])+' '+row[0]+'</span><b>'+(full?row[1]:starts[i])+' =</b>'+
        (full?'<strong>'+row[2]+'</strong>':input('fill'+i,auto[i],'wh-short'))+'<span>'+row[3]+'</span></'+tag+'>').join('')+'</div>'+
        (full?'<div class="wh-proof">验算　'+bikes+' ＋ '+cars+' ＝ '+total+'（辆）<br>　　　 '+bikes+' × 2 ＋ '+cars+' × 4 ＝ '+wheels+'（个）</div><div class="wh-note">答：自行车有 '+bikes+' 辆，小汽车有 '+cars+' 辆。</div>':
        '<div class="wh-flex">'+button('verify','检查填空','wh-slim')+'<span class="wh-small">圈号代表那一行的结果</span></div><div data-wh="blankmsg" class="wh-msg" role="status"></div>');
    }
    function showHelper() {
      let body;
      if(level===0)body=scene();
      if(level===1)body='<div class="wh-note">先假设这 '+total+' 辆全是自行车。比题里的轮子少了多少个？</div>'+scene();
      if(level===2)body=drawGrid();
      if(level>=3)body=drawRows(level===4);
      const tag=['','试着假设','换车看看','补全算式','完整解法'][level];
      const names=['给我一点提示','动手换车','试着填一填','看完整解法','收起解法'];
      $('helper').innerHTML=(level?'<div class="wh-tag">'+bulb+'提示 '+level+' / 4　'+tag+'</div>':'')+
        body+'<div class="wh-helpbar">'+(level?button('prev',level===1?'收起提示':'上一步','wh-link'):'')+
        button('hint',(level?'':bulb)+names[level]+(level&&level<4?' →':''),'wh-soft')+'</div>';
      if(level===2)updateGrid(0);
      if(level===3)blanks.forEach((v,i)=>{$('fill'+i).value=v});
    }
    function checkRows(){
      const rows=sums();
      const clues=['先算每辆车两个轮子的情况。','用题里的轮子数减去第一行。','一辆小汽车比一辆自行车多几个轮子？','差的轮子里能分出几组？','用全部车的辆数减去小汽车的辆数。'];
      let first=-1;
      blanks.forEach((v,i)=>{
        const ok=/^\d+$/.test(digit(v))&&+digit(v)===rows[i][2];
        $('fill'+i).setAttribute('aria-invalid',String(!ok&&!!v));
        if(!ok&&first===-1)first=i;
      });
      if(first===-1){
        feedback('blankmsg','五行都算对了！',true);
        if(worksheet)$('blankmsg').insertAdjacentHTML('beforeend',button('use','把结果填到下面 →','wh-link'));
        else feedback('blankmsg','五行都算对了。把两种车的数量填到答题区吧。',true);
      }else{
        const empty=!digit(blanks[first]);
        feedback('blankmsg','第 '+(first+1)+' 行'+(empty?'还没填。':'再想想。')+clues[first]);
        if(worksheet){
          $('fill'+first).setAttribute('aria-invalid','true');
          $('fill'+first).focus();
        }
      }
    }
    function scratch(solo){
      const text=$('work').value;
      const review=inspect(text);
      feedback('mathmsg',text.trim()?review.msg:solo?'可以在这里写一行等式，也可以直接填答数。':'',!review.wrong);
      return review;
    }
    function selectMistake(review,event){
      const t=$('work');
      $('draft').open=true;
      const touch=event.pointerType==='touch' || (!event.pointerType && matchMedia('(pointer:coarse)').matches);
      if(!touch)t.focus({preventScroll:true});
      t.setSelectionRange(review.start,review.end);
      if(touch){
        // Keep the onsite keypad visible without raising the system keyboard.
        const line=t.value.slice(0,review.start).split('\n').length-1;
        t.scrollTop=Math.max(0,line-1)*parseFloat(getComputedStyle(t).lineHeight);
      }
      feedback('mathmsg',review.msg+'点按键重写这道算式。');
      $('draft').scrollIntoView({block:'nearest'});
    }
    function check(event){
      const x=digit($('bikes').value),y=digit($('cars').value);
      const missing=!/^\d+$/.test(x)?'bikes':!/^\d+$/.test(y)?'cars':'';
      if(missing){
        const title=missing==='bikes'?'自行车':'小汽车';
        feedback('result',digit($(missing).value)?title+'的辆数要填整数。':'请填'+title+'的辆数。');
        $(missing).setAttribute('aria-invalid','true');
        $(missing).focus();
        return;
      }
      const review=scratch(false);
      const n=+x+ +y,w=2*x+4*y;
      if(n!==total || w!==wheels){
        const clue=n!==total?'你一共停了 '+n+' 辆车，题目里有 '+total+' 辆。先把总辆数对齐。':
          '辆数对了。'+(+x)+' × 2 ＋ '+(+y)+' × 4 ＝ '+w+'，轮子'+(w<wheels?'还差 ':'多了 ')+Math.abs(w-wheels)+' 个，试着换一种车。';
        feedback('result',clue+report('答数'));
        if(worksheet)$('next').scrollIntoView({block:'nearest'});
        return;
      }
      if(review.wrong){
        feedback('result','两种车的辆数都对了！还有一行算式需要再看看。'+report('算式'));
        if(worksheet)selectMistake(review,event);
        return;
      }
      if(done)return;
      done=true;
      const lead=peak===4?'对照解法核对好了！':peak?'借助提示，答数对了！':'答数对了！';
      feedback('result',lead+' '+bikes+' ＋ '+cars+' ＝ '+total+' 辆，'+bikes+' × 2 ＋ '+cars+' × 4 ＝ '+wheels+' 个轮子。',true);
      $('next').innerHTML=button('new','换个数字，再试一次 →','wh-main');
      if(worksheet)$('next').scrollIntoView({block:'nearest'});
      report('pass');
      if(typeof opts.onFinish==='function')opts.onFinish();
    }
    function clearAnswer() {
      if(done){done=false;$('next').innerHTML=button('submit','检查答案','wh-main');}
      $('result').textContent='';
    }
    function focusIfHidden(node){
      const top=node.getBoundingClientRect().top;
      if(top<0||top>window.innerHeight-130)node.scrollIntoView({block:'start',behavior:'auto'});
    }
    function pressKey(btn,event){
      const t=$('work'), key=btn.dataset.wh;
      let start=t.selectionStart;
      const end=t.selectionEnd;
      const insertion=key==='erase'?'':key==='newline'?'\n':btn.textContent;
      // A tap on a key should not summon a second keyboard on the phone.
      if(!worksheet || (event.detail && event.pointerType==='mouse'))t.focus({preventScroll:true});
      if(key==='erase' && start===end){
        if(!start)return;
        start-=Array.from(t.value.slice(0,start)).pop().length;
      }
      if(t.value.length-(end-start)+insertion.length>t.maxLength){
        feedback('mathmsg','草稿写满了，删掉几个字再写吧。');
        return;
      }
      t.setRangeText(insertion,start,end,'end');
      t.dispatchEvent(new Event('input',{bubbles:true}));
      if(t.selectionEnd===t.value.length)t.scrollTop=t.scrollHeight;
    }
    root.addEventListener('mousedown',e=>{
      if(e.target.closest('.wh-keypad') && document.activeElement===$('work'))e.preventDefault();
    });
    root.addEventListener('input',e=>{
      const k=e.target.dataset.wh||'';
      if(e.target.matches('.wh-input'))e.target.removeAttribute('aria-invalid');
      if(k.startsWith('fill')){blanks[Number(k.slice(4))]=e.target.value;e.target.removeAttribute('aria-invalid');$('blankmsg').textContent='';}
      if(k==='work'||k==='bikes'||k==='cars'){clearAnswer();if(k==='work')$('mathmsg').textContent='';}
    });
    root.addEventListener('keydown',e=>{
      if(e.key!=='Enter'||e.isComposing)return;
      const k=e.target.dataset.wh;
      if(k==='bikes'||k==='cars'){
        e.preventDefault();
        if(k==='bikes'&&$('bikes').value)$('cars').focus();
        else if(!done)check(e);
      }else if(k&&k.startsWith('fill')){
        e.preventDefault();
        const next=Number(k.slice(4))+1;
        if(next<5)$('fill'+next).focus();else checkRows();
      }
    });
    root.addEventListener('click',e=>{
      const btn=e.target.closest('button[data-wh]');
      if(!btn||!root.contains(btn))return;
      const id=btn.dataset.wh;
      if(id==='back'){if(typeof opts.onBack==='function')opts.onBack();return;}
      if(id==='again'||id==='new'){
        if(id==='new'){replayVariant=false;changeQuestion();}
        drawQuestion();focusIfHidden(root);return;
      }
      if(id==='op'||id==='erase'||id==='newline')return pressKey(btn,e);
      if(id==='hint'||id==='prev'){
        level=id==='prev'?Math.max(0,level-1):(level+1)%5;
        peak=Math.max(peak,level);
        showHelper();focusIfHidden($('helper'));return;
      }
      if(id==='swap'){
        const i=Number(btn.dataset.slot);
        switches[i]=!switches[i];btn.setAttribute('aria-pressed',String(switches[i]));
        btn.setAttribute('aria-label','车位 '+(i+1)+'，'+(switches[i]?'小汽车，4个轮子':'自行车，2个轮子'));
        btn.innerHTML=drawVehicle(i);
        const now=Date.now();
        if(now-lastChange>30){btn.classList.remove('wh-pop');void btn.offsetWidth;btn.classList.add('wh-pop');}
        lastChange=now;updateGrid(switches[i]?2:-2);return;
      }
      if(id==='use'){
        clearAnswer();
        for(const [key,n] of [['bikes',4],['cars',3]]){
          $(key).value=digit(blanks[n]);$(key).removeAttribute('aria-invalid');
        }
        $('bikes').closest('.wh-answers').scrollIntoView({block:'center'});
        root.querySelector('[data-wh="submit"]').focus({preventScroll:true});
      }
      if(id==='submit')check(e);
      if(id==='math'){
        const review=scratch(true);
        if(review.wrong)missed=true;
        if(worksheet && review.wrong)selectMistake(review,e);
        else $('mathmsg').scrollIntoView({block:'nearest'});
      }
      if(id==='verify')checkRows();
    });
    drawQuestion();
    return ()=>root.remove();
  };
})();
