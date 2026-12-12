const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const palettes=[['#bd9aff','#8b55fb','#4c2b9a'],['#83ecff','#22b9de','#195d9f'],['#d4ff91','#9ddb49','#527d25'],['#ffc588','#fa8e4e','#a33f3c'],['#ffa6e2','#db53cc','#882879'],['#9eaaff','#6069f7','#3b3585']]
function block(x,y,w,h,p,detail=''){
let [t,l,r]=p,d=w/2
return `<g transform="translate(${x} ${y})" stroke="#110e27" stroke-width="1.6" stroke-linejoin="round"><path fill="${l}" d="M0 0l-${w} -${d}v${h}l${w} ${d}z"/><path fill="${r}" d="M0 0l${w} -${d}v${h}l-${w} ${d}z"/><path fill="${t}" d="M0 0l${w} -${d}l-${w} -${d}l-${w} ${d}z"/><path d="M-${w} -${d}L0 0 ${w} -${d}" stroke="white" opacity=".55" fill="none"/>${detail}</g>`}
function rack(x,y,w,n,i=0){
let p=palettes[i],dark=['#645689','#37285d','#251a47']
return block(x,y,w+5,9,dark)+repeat(n,j=>block(x,y-10-j*24,w,20,j===n-1?p: ['#9273df','#6146ac','#342563'],`<g stroke="none" transform="skewY(26.565)"><rect x="-${w-4}" y="4" width="${w-8}" height="12" rx="2" fill="#17102f"/>${repeat(3,k=>`<rect class="led" style="animation-delay:-${k+j*.25}s" x="-${w-8-k*7}" y="8" width="4" height="4" fill="#cbff78"/>`)}<rect x="-19" y="9" width="10" height="2" fill="#a689ff"/></g><g transform="skewY(-26.565)" stroke="#1b1037" stroke-width="3">${repeat(6,k=>`<path d="M${7+k*5} 6v9"/>`)}</g>`))}
function wires(paths,c){return paths.map(d=>`<path d="${d}" stroke="#241d41" stroke-width="7"/><path d="${d}" stroke="${c}" stroke-width="2" opacity=".7"/><path d="${d}" class="flow" stroke="white" stroke-width="3" stroke-dasharray="8 112"/>`).join('')}
function heroArt(){return `<svg class="art" aria-hidden="true" viewBox="0 0 600 354"><defs><filter id="glow"><feGaussianBlur stdDeviation="13"/></filter><pattern id="mesh" width="60" height="30" patternUnits="userSpaceOnUse"><path d="M0 15L30 0 60 15 30 30Z" fill="none" stroke="#a784ff" opacity=".18"/></pattern></defs><path fill="url(#mesh)" d="M0 208L310 53 600 198 290 353Z"/><ellipse cx="294" cy="218" rx="192" ry="52" fill="#8351ff" opacity=".42" filter="url(#glow)"/><g fill="none">${wires(['M-10 183l119 60 108-54 90 45 74-37 114 57 114-57','M-5 220l123 62 77-39 150 75 206-103','M72 123l175 88-58 29 113 57 243-122','M205 355l151-76-124-62 202-101 99 49'],'#ac84ff')}${wires(['M45 267l80-40 170 85 195-98 64 32','M208 168l92 46 162-81'],'#bdf974')}</g>
${rack(165,211,48,3)}${rack(432,197,47,2)}
${block(299,268,90,13,['#9f78ff','#6946b7','#41277e'])}${rack(299,249,75,4)}
<g class="float"><circle cx="299" cy="77" r="41" fill="#bdff71" opacity=".42" filter="url(#glow)"/>${block(299,80,37,41,palettes[2],'<path stroke="#314418" stroke-width="4" fill="none" d="M-12 6l-13 5 13 17M12 6l13 5-13 17"/>')}</g>
${[[90,105],[492,108],[408,272],[218,304],[81,209]].map(([x,y],i)=>block(x,y,9,10,palettes[i%2?2:0])).join('')}
${repeat(24,i=>`<path class="led" style="animation-delay:-${i*.23}s" d="M${61+i*97%475} ${38+i*61%245}h8m-4 -4v8" stroke="${i%3?'#c9b2ff':'#ccff82'}" stroke-width="2"/>`)}</svg>`}
function cover(i){
let p=palettes[i],b=(x,y,w,h)=>block(x,y,w,h,p)
let icon=[()=>rack(180,109,44,3),()=>repeat(3,k=>`<g transform="translate(180 ${91-k*24})" stroke="#131329" stroke-width="2"><path fill="${p[1]}" d="M-40 0v15a40 16 0 0 0 80 0V0"/><ellipse rx="40" ry="16" fill="${p[0]}"/><path d="M15 21l14-4" stroke="white" stroke-width="3"/></g>`),()=>b(180,103,46,10)+b(180,84,46,10)+b(180,65,46,10),()=>b(180,48,26,27)+b(143,87,26,27)+b(217,87,26,27),()=>b(150,70,29,34)+b(210,70,29,34),()=>repeat(4,k=>b(131+k*32,91-k*18,15,20+k*15))][i]()
return `<div class="cover"><svg viewBox="0 0 360 136" aria-hidden="true"><g fill="none" opacity=".62">${wires(['M-30 64H74l34 17h144l45-23h103','M-30 93H65l38 19h34l42-21h87l27-14h100','M60 44h46l44 22h80l43-22h53'],p[1])}</g>${repeat(14,k=>`<rect x="${(k*61+37)%350}" y="${(k*39+15)%122}" width="3" height="3" fill="${p[0]}"/>`)}<g class="float" style="animation-delay:-${i*.6}s">${icon}</g></svg><span>${level(i)}</span></div>`}

