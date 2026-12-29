'use strict';
const $=id=>document.getElementById(id);
const all=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const glyph=(id,v='')=>'<svg class="ic '+v+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><use href="#i-'+id+'"/></svg>';
const marks={
  right:'M5 12H19M13 6L19 12 13 18', left:'M19 12H5M11 6L5 12 11 18',chev:'M9 5L16 12 9 19',
  replay:'M3 4V10H9M3 10A9 9 0 1 1 4 17', undo:'M9 4L3 10 9 16M4 10H14Q21 10 21 17V19',
  close:'M5 5L19 19M19 5L5 19',pause:'M8 5V19M16 5V19',play:'M6 4L19 12 6 20Z',
  ok:'M4 12L9 17 20 6',pencil:'M4 15L16 3Q18 1 20 4Q22 6 20 8L8 20 3 21ZM14 5L19 10M4 15L8 20',
  light:'M9 18C9 14 5 14 5 9A7 7 0 1 1 19 9C19 14 15 14 15 18ZM10 21H14',
  print:'M6 8V3H18V8M6 17H3V8H21V17H18M6 14H18V21H6ZM17 11H18',
  hand:'M7 11V5A2 2 0 0 1 11 5V10V9A2 2 0 0 1 15 9V10Q18 8 19 12Q22 11 22 15L20 21H10L3 14Q2 10 7 13ZM3 5L1 4M15 4L17 2',
  book:'M2 4Q7 2 12 5Q17 2 22 4V20Q17 18 12 21Q7 18 2 20ZM12 5V21',
  spark:'M11 3Q12 11 19 12Q12 13 11 21Q10 13 3 12Q10 11 11 3ZM19 3V7M17 5H21'
};
const foot=(x,extra=false)=>'<g transform="translate('+x+',0)"><path d="M-3 29V37Q-8 39 -6 42Q-5 44 4 43Q7 43 6 38L3 29Z" fill="'+(extra?'#fe955a':'#fff5df')+'" stroke-width="2.2"/></g>';
$('defs').innerHTML='<defs>'+Object.entries(marks).map(([k,v])=>'<g id="i-'+k+'"><path d="'+v+'"/></g>').join('')+`
<g id="panda" stroke="#463427" stroke-linejoin="round" stroke-width="2.45">
 <path d="M7 32Q-3 1 8 3Q15 4 23 12Q32 9 41 12Q55 -2 59 6Q62 12 57 33Z" fill="#d35638"/>
 <path d="M11 23L8 10L19 17M45 17L56 10L53 25" stroke="none" fill="#653d27"/>
 <path d="M4 35C4 20 15 9 32 9S60 21 60 35Q60 54 32 54Q4 54 4 35Z" fill="#eb6c42"/>
 <path d="M6 36Q13 22 24 37Q32 32 40 37Q50 22 58 36Q53 52 32 52T6 36" stroke="none" fill="#fff2cd"/>
 <path d="M18 23l5 -3M41 20l5 3" stroke="#fff1ca" stroke-linecap="round" stroke-width="5"/>
 <g fill="#42342f"><ellipse cx="19" cy="32" rx="2" ry="3"/><ellipse cx="45" cy="32" rx="2" ry="3"/><path d="M29 37Q32 35 35 37L32 39Z"/></g>
 <path d="M27 41Q28 44 32 41Q36 44 37 41" fill="none" stroke-linecap="round"/>
</g>
<g id="bird" stroke="#503927" stroke-width="2.45" stroke-linecap="round" stroke-linejoin="round">
 <ellipse cy="42" rx="34" ry="4" fill="#507343" opacity=".21" stroke="none"/>
 <path d="M-12 28V37L-18 39Q-21 44 -15 43H-6V28M7 28V43H17Q21 40 18 39L13 37V28" fill="#ee8a38"/>
 <path d="M26 11Q50 -2 45 8L41 13Q51 14 43 21Q35 28 26 20Z" fill="#ffce53"/>
 <path d="M-34 11C-31 -6 -29 -25 0 -25C24 -25 27 -9 34 7C44 32 21 35 0 35C-24 35 -42 29 -34 11Z" fill="#ffda5d"/>
 <path d="M-29 5Q-27 -17 -8 -20" fill="none" stroke="#fff1a6" stroke-width="5"/>
 <ellipse cy="22" rx="20" ry="11.4" fill="#ffe990" stroke="none"/>
 <path d="M-10 -24Q-20 -37 -7 -34Q-5 -44 2 -41Q8 -39 5 -32Q18 -38 14 -29L9 -23Q0 -26 -10 -24Z" fill="#f66c42"/>
 <path d="M-28 4Q-46 7 -43 17Q-41 22 -36 20Q-34 27 -27 22L-23 17M27 4Q46 7 43 17Q42 22 36 20Q35 26 27 22L23 17" fill="#ffc94c"/>
 <g fill="#463329" stroke="none" class="eyes"><ellipse cx="-14" cy="-1" rx="3.3" ry="4.4"/><ellipse cx="14" cy="-1" rx="3.3" ry="4.4"/></g>
 <path d="M-23 6H-19M19 6H23" stroke="#ff9971" stroke-width="5"/>
 <path d="M-7 5Q0 -2 7 5L1 11Q-2 11 -7 5Z" fill="#f38432" stroke-width="2"/>
</g>
<g id="bunny" stroke="#523e31" stroke-width="2.45" stroke-linecap="round" stroke-linejoin="round">
 <ellipse cy="42" rx="36" ry="4" opacity=".21" fill="#537b43" stroke="none"/>
 <circle cx="35" cy="19" r="8" fill="#fffbef"/>
 <path d="M-20 -15C-46 -52 -24 -60 -14 -44L-4 -21L6 -21Q11 -50 23 -51Q40 -50 21 -16C51 3 34 35 15 34H-16C-43 33 -43 3 -20 -15Z" fill="#fffaf0"/>
 <path d="M-24 -41L-15 -24M22 -41L16 -24" stroke="#ffbcae" stroke-width="6"/>
 <path d="M-26 23Q-23 15 -16 21M26 23Q23 15 16 21" fill="none" stroke="#e6ccb1"/>
 `+foot(-23)+foot(24)+foot(-8,true)+foot(8,true)+`
 <path d="M-28 10Q-19 1 -8 12H10Q20 1 27 10" fill="#fffaf0" stroke="none"/>
 <g class="eyes" fill="#463329" stroke="none"><ellipse cx="-14" cy="0" rx="3.4" ry="4.4"/><ellipse cx="14" cy="0" rx="3.4" ry="4.4"/></g>
 <path d="M-22 8H-18M19 8H23" stroke="#f9a69e" stroke-width="5"/>
 <path d="M-3 5Q0 2 3 5L0 8Z" fill="#db856b" stroke-width="1.9"/><path d="M-6 10Q-5 14 0 9Q4 14 6 10" fill="none" stroke-width="2"/>
</g>
<g id="tree">
 <path d="M0 -19V3" stroke="#94602c" stroke-width="4"/><path d="M-13 -9Q-24 -15 -16 -28Q-13 -48 -2 -48Q10 -50 14 -32Q24 -17 13 -9Q1 -4 -13 -9" fill="#709b57"/>
 <path d="M-12 -12Q-22 -19 -12 -32Q-10 -45 -2 -46Q6 -45 4 -33Q10 -16 -12 -12" fill="#98b96b"/>
</g>
<path id="grass" d="M-6 -3Q-2 -4 -1 0Q0 -9 3 -7L2 0Q5 -4 8 -3" fill="none" stroke="#7eac57" stroke-width="2.4" stroke-linecap="round"/>
<g id="daisy"><path d="M0 -1Q-1 4 0 9" stroke="#659753" stroke-width="2"/><circle cy="-3.5" r="3" fill="#fffdf3"/><circle cy="3.5" r="3" fill="#fffdf3"/><circle cx="3.5" r="3" fill="#fffdf3"/><circle cx="-3.5" r="3" fill="#fffdf3"/><circle r="2.8" fill="#f6ad37"/></g>
</defs>`;
const pandaIcon='<svg class="panda" viewBox="0 0 64 58" aria-hidden="true"><use href="#panda"/></svg>';
function pasture(){
 return `<svg class="pasture" viewBox="0 0 640 400" aria-hidden="true" preserveAspectRatio="none">
 <rect width="640" height="400" fill="#dff2fa"/>
 <circle fill="#fee397" cx="480" cy="40" r="29"/>
 <path fill="#fffdf6" d="M94 39Q88 27 108 28Q125 1 145 23Q164 20 169 33Q196 39 171 40Z M301 25Q300 17 315 18Q326 0 340 16Q356 13 358 22Q376 28 346 27H307Z M508 34Q522 15 537 29Q560 26 556 37Z"/>
 <path fill="#bddaa1" d="M0 75Q135 5 255 66Q383 13 571 67L640 37V128H0Z"/>
 <path fill="#a3ca76" d="M0 53Q25 55 158 74Q244 28 374 80Q460 78 552 55Q613 44 640 62V162H0Z"/>
 <path fill="#daebb1" d="M0 91Q260 49 640 95V400H0Z"/>
 <path fill="#e2efbc" d="M0 117Q310 79 640 105V189Q241 239 0 200ZM0 297Q246 255 640 294V400H0Z"/>
 <g transform="translate(535 13)">
 <path d="M0 72V36L30 10L60 40V72Z" fill="#e17e52"/>
 <path d="M60 72V35H89V72Z" fill="#c66547"/>
 <path d="M28 9H66L94 38H58Z" fill="#915438"/>
 <path d="M-4 39L27 9Q31 6 35 10L62 38" fill="none" stroke="#975339" stroke-width="7" stroke-linecap="round"/>
 <path d="M17 71V47H42V71M16 48L41 71M41 48L17 71" fill="#ba5d42" stroke="#fff2d9" stroke-width="3"/>
 <rect x="23" y="26" width="12" height="12" fill="#6a5143" stroke="#fff3ce" stroke-width="3"/>
 </g>
 <use href="#tree" transform="translate(34 90) scale(1.6)"/><use href="#tree" transform="translate(69 87) scale(.89)"/>
 <use href="#tree" transform="translate(631 90) scale(1.3)"/>
 <g stroke="#e3c194" stroke-linejoin="round" stroke-width="1.2" fill="#fff1cd">
 <path d="M-10 78H194V85H-10M454 78H660V85H454"/>
 ${all(11,i=>'<path transform="translate('+(i<6?i*35+5:(i-6)*35+473)+' 0)" d="M0 94V69L5 64L10 69V94Z"/>')}
 </g>
 ${[19,148,315,495,622,32,566,237,437,190,380,616,10].map((x,i)=>'<use href="#grass" transform="translate('+x+' '+[136,312,133,167,213,361,385,235,373,128,245,319,252][i]+')"/>').join('')}
 ${[[32,114],[47,120],[491,88],[14,286],[626,360],[610,365],[302,246],[161,202],[21,351]].map(([x,y])=>'<use href="#daisy" x="'+x+'" y="'+y+'"/>').join('')}
 </svg>`
}
function critter(hare,cls=''){
 return '<svg class="creature '+cls+'" aria-hidden="true" viewBox="-52 -54 104 104"><use href="#'+(hare?'bunny':'bird')+'"/></svg>'
}
const xs=[89,243,397,551],cx=i=>xs[i%4],cy=i=>i<4?146:286;
function showYard(){
 return '<div class="pen" id="pen">'+pasture()+all(8,i=>'<button class="pet" data-animal="'+i+'" style="left:'+cx(i)/6.4+'%;top:'+cy(i)/4+'%;--angle:'+[-3,1,2,-2,1,3,-1,2][i]+'deg"></button>')+'</div>'
}
