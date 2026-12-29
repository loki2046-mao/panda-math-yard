'use strict';
const $=id=>document.getElementById(id);
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const ink='#222451',blue='#343fcb',fire='#df4628',paper='#fffdf6',gold='#ffdd62',gray='#707396';
const icons={
  arrow:'M4 12H20M13 5L20 12 13 19',
  back:'M20 12H4M11 5L4 12 11 19',
  play:'M6 4L20 12 6 20Z',pause:'M8 5V19M16 5V19',
  again:'M3 4V10H9M3 10A9 9 0 1 1 4 17',
  undo:'M8 5L2 11 8 17M3 11H14Q21 11 21 19',
  print:'M6 8V3H18V8M6 17H3V8H21V17H18M6 14H18V21H6ZM17 11H18',
  point:'M7 11V5A2 2 0 0 1 11 5V11V9A2 2 0 0 1 15 9V10Q18 8 19 12Q22 11 22 15L20 21H10L3 14Q2 10 7 13ZM3 5L1 4M15 4L17 2',
  pen:'M4 15L16 3Q18 1 20 4Q22 6 20 8L8 20 3 21ZM14 5L19 10M4 15L8 20',
  tick:'M4 12L10 18L21 5',close:'M5 5L19 19M5 19L19 5'
};
function ic(n){return '<svg viewBox="0 0 24 24" class="ico" aria-hidden="true"><path d="'+icons[n]+'" stroke="currentColor" stroke-width="2.1" fill="'+(n==='play'?'currentColor':'none')+'" stroke-linecap="round" stroke-linejoin="round"/></svg>'}
const grp=(x,y,body,s=1,o=1,rest='')=>'<g transform="translate('+x+' '+y+') scale('+s+') '+rest+'" opacity="'+o+'">'+body+'</g>';
const txt=(x,y,text,sz=25,c=ink,w=650)=>'<text x="'+x+'" y="'+y+'" font-size="'+sz+'" font-weight="'+w+'" text-anchor="middle" fill="'+c+'" dominant-baseline="central">'+text+'</text>';
const path=(d,c=blue,w=3,add='')=>'<path d="'+d+'" stroke="'+c+'" fill="none" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+add+'/>';
const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
// Two printed punch-out counters. The colored studs underneath represent the legs.
$('assets').innerHTML=`<defs>
<g id="hen" stroke="#222451" stroke-width="2.9" stroke-linejoin="round" stroke-linecap="round">
<path d="M-29 -6Q-28 -26 -10 -28C-23 -42 -6 -43 -4 -36C2 -52 13 -42 10 -36C22 -41 24 -31 14 -26Q30 -19 31 -3C43 5 41 18 32 16Q28 32 3 32Q-24 35 -30 20C-44 19 -44 7 -29 -6Z" fill="#262859" stroke="#282858" stroke-width="10" transform="translate(1,4)" opacity=".18"/>
<path d="M-31 -6Q-28 -26 -10 -28C-23 -42 -6 -43 -4 -36C2 -52 13 -42 10 -36C22 -41 24 -31 14 -26Q30 -19 31 -3C43 5 41 18 32 16Q28 32 3 32Q-24 35 -30 20C-44 19 -44 7 -31 -6Z" fill="#fff" stroke="white" stroke-width="10"/>
<path d="M-7 -22C-24 -32 -15 -43 -6 -35C-4 -49 10 -45 8 -36C19 -42 25 -30 12 -23Z" fill="#f85438"/>
<path d="M-31 -2Q-29 -28 0 -28Q29 -28 32 0C41 24 19 33 -3 32Q-39 31 -31 -2Z" fill="#ffcf30"/>
<path d="M-23 24Q-7 12 0 19Q10 13 25 24Q15 31 0 30Q-16 30 -23 24" fill="#ffe889" stroke="none"/>
<path d="M-26 1Q-45 6 -37 17Q-29 23 -21 12M26 1Q43 6 37 16Q30 22 22 12" fill="#ffbc17"/>
<path d="M-20 -13Q-16 -18 -11 -18" stroke="#fff9b0" stroke-width="4"/>
<path d="M-13 -4v3M13 -4v3" stroke-width="5.5"/>
<path d="M-21 6l4 -1M17 6l4 -1" stroke="#fc8058" stroke-width="5"/>
<path d="M-7 5L0 1L7 5L0 12Z" fill="#fc6936" stroke-width="2.2"/>
</g>
<g id="hare" stroke="#222451" stroke-width="2.9" stroke-linejoin="round" stroke-linecap="round">
<path id="cutrabbit" d="M-22 -15Q-37 -46 -23 -49Q-12 -52 -6 -24L6 -24Q14 -54 26 -48Q35 -44 23 -16Q37 -5 32 14Q28 32 0 32Q-37 32 -32 4Q-31 -9 -22 -15Z" fill="#282858" stroke="#282858" stroke-width="10" transform="translate(1,4)" opacity=".18"/>
<path d="M-22 -15Q-37 -46 -23 -49Q-12 -52 -6 -24L6 -24Q14 -54 26 -48Q35 -44 23 -16Q37 -5 32 14Q28 32 0 32Q-37 32 -32 4Q-31 -9 -22 -15Z" fill="#fff" stroke="white" stroke-width="10"/>
<path d="M-22 -15Q-37 -46 -23 -49Q-12 -52 -6 -24L6 -24Q14 -54 26 -48Q35 -44 23 -16Q37 -5 32 14Q28 32 0 32Q-37 32 -32 4Q-31 -9 -22 -15Z" fill="#f0edff"/>
<path stroke="#ff977e" d="M-21 -39L-15 -24M21 -39L15 -24" stroke-width="6"/>
<path fill="white" stroke="none" d="M-28 15Q-25 1 -10 6Q0 10 10 6Q24 0 28 14Q24 31 0 30Q-24 30 -28 15"/>
<path d="M-13 1v3M13 1v3" stroke-width="5.5"/>
<path d="M-23 10l4 -1M18 10l4 -1" stroke="#ffaeab" stroke-width="5"/>
<path d="M-3 8L3 8L0 11Z" fill="#e05449" stroke-width="2"/>
<path d="M-6 14Q-2 18 0 11Q3 18 6 14" fill="none" stroke-width="2"/>
</g>
</defs>`;
const face=(x,y,rabbit,s=1,rock=0,a=1)=>grp(x,y,'<use href="#'+(rabbit?'hare':'hen')+'"/>',s,a,'rotate('+rock+')');
const dot=(x,y,red=false,r=9,alpha=1)=>grp(x,y,circle(0,1,r,red?'#aa381e':'#252f8d')+circle(0,-1.2,r,red?'#fb5b39':'#4956da')+circle(-r*.25,-r*.45,r*.22,'#ffffff97'),1,alpha);
