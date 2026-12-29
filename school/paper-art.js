// Drawn for the workbook. All line art is local and decorative.
function storyArt(hand){
 const ink='#433a2c'
 const fleck='<path d="M166 15v20m-10-10h20M23 99v14m-7-7h14" stroke-width="4" stroke="#db8b20" transform="rotate(-6 90 80)"/>'
 let drawing
 if(hand){
  drawing=`<path d="M21 107L31 93Q33 83 40 75Q44 69 40 62L26 38C19 26 32 18 42 28L62 53Q66 57 68 50L76 18C79 6 94 9 92 20L86 53Q86 56 90 53L116 21C123 12 136 20 130 30L105 65 148 43C159 38 165 51 156 57L116 81 153 78C165 77 165 91 155 94L115 104Q99 126 76 129L65 148 22 137Z" fill="#ffcb93"/>
  <path d="M57 68Q77 73 72 95" fill="none" stroke="#b36542" stroke-width="2.7"/>
  <path d="M79 102Q84 82 96 82M102 87l7 4" stroke="#b36542" fill="none" stroke-width="2.7"/>
  <path d="M10 136l9-35 61 30-12 19Z" fill="#528a73"/><path d="M20 112l48 25" stroke="#ffdc74" stroke-width="7"/>
  <g stroke="#ad4423" stroke-width="2.8" fill="#c54c28">
  <circle cx="33" cy="28" r="4.3"/><circle cx="123" cy="22" r="4.3"/><path d="M32 20l-1-11m91 6-1-11M31 15l90-6"/>
  </g>`
 }else{
  drawing='<g transform="rotate(-8 91 77)"><path d="M30 19H143Q151 19 151 27V121Q151 129 143 129H30Q21 129 21 120V27Q21 19 30 19Z" fill="#f4b346"/><path d="M30 29H141V119H30Z" fill="#fffcf1"/>'
  for(let row=0;row<4;row++){
   const y=42+22*row
   drawing+='<path d="M30 '+y+'h111" stroke="#715e45" stroke-width="2.2"/>'
   for(let col=0;col<5;col++){
    const x=44+col*20,color=['#c34d2e','#438472','#d99522','#56889a'][row]
    drawing+='<g class="countBead" style="--n:'+col+'"><ellipse cx="'+x+'" cy="'+y+'" rx="8" ry="9.5" fill="'+color+'" stroke-width="2.2"/><circle cx="'+(x-2.6)+'" cy="'+(y-3.5)+'" fill="#fff6df" r="2" stroke="none"/></g>'
   }
  }
  drawing+='</g><g transform="rotate(14 153 108)"><path d="M150 69h20v55l-10 19-10-19Z" fill="#e86944"/><path d="M150 124l10 19 10-19Z" fill="#fbe3ad"/><path d="M155 136h10l-5 7Z" fill="#403b31"/><path d="M150 83h20m-10 5v29" stroke="#ffe8c0" stroke-width="4.6"/></g>'
 }
 return '<svg class="storyFigure" aria-hidden="true" viewBox="0 0 185 155" stroke="'+ink+'" stroke-linejoin="round" stroke-linecap="round" stroke-width="3.4"><path d="M13 96C-8 32 68 4 115 17C180 19 186 111 132 134C97 153 29 143 13 96Z" fill="'+(hand?'#f9e8b6':'#dfeadf')+'" stroke="none"/>'+drawing+fleck+'</svg>'
}
