/* core/art.js — soft-3D artwork: hero (sphere · orbit · star) and the garden plants */
function heroArt(){
return `<svg class="heroart" viewBox="0 0 240 210" aria-hidden="true" focusable="false">
<defs>
 <radialGradient id="hSph" cx="34%" cy="28%" r="78%"><stop offset="0" stop-color="#fff"/><stop offset=".22" stop-color="#E0FAFF"/><stop offset=".58" stop-color="#9FE2EE"/><stop offset="1" stop-color="#80A4D4"/></radialGradient>
 <radialGradient id="hMoon" cx="34%" cy="28%" r="80%"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#C9C5F2"/><stop offset="1" stop-color="#7B75C9"/></radialGradient>
 <linearGradient id="hRing" x1="0" x2="1"><stop offset="0" stop-color="#7B75C9"/><stop offset=".55" stop-color="#B3B0EC"/><stop offset="1" stop-color="#9FE2EE"/></linearGradient>
 <linearGradient id="hStar" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#B8B3F1"/></linearGradient>
 <filter id="hBlur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>
</defs>
<ellipse cx="118" cy="190" rx="58" ry="9" fill="#5F59B0" opacity=".22" filter="url(#hBlur)"/>
<g transform="rotate(-20 120 100)">
 <path d="M26 100A94 28 0 0 1 214 100" fill="none" stroke="url(#hRing)" stroke-width="9" stroke-linecap="round" opacity=".7"/>
</g>
<circle cx="120" cy="100" r="56" fill="url(#hSph)"/>
<ellipse cx="102" cy="72" rx="20" ry="11" fill="#fff" opacity=".55" transform="rotate(-28 102 72)"/>
<circle cx="120" cy="100" r="56" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.5"/>
<g transform="rotate(-20 120 100)">
 <path d="M26 100A94 28 0 0 0 214 100" fill="none" stroke="url(#hRing)" stroke-width="9" stroke-linecap="round"/>
 <path d="M26 100A94 28 0 0 0 214 100" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round" transform="translate(0 -2.5)"/>
 <circle cx="178" cy="123" r="13" fill="url(#hMoon)"/>
 <ellipse cx="174" cy="118" rx="5" ry="3" fill="#fff" opacity=".6"/>
</g>
<path d="M206 22l4.6 11.4L222 38l-11.4 4.6L206 54l-4.6-11.4L190 38l11.4-4.6z" fill="url(#hStar)" stroke="#fff" stroke-opacity=".7"/>
<path d="M44 40l2.6 6.4L53 49l-6.4 2.6L44 58l-2.6-6.4L35 49l6.4-2.6z" fill="url(#hStar)" opacity=".9"/>
<circle cx="64" cy="160" r="5" fill="url(#hSph)"/>
</svg>`}

/* ---- garden: realistic-ish ceramic pot + plant per language ---- */
const PLANT_NAMES={de:'Hoa cúc trắng',en:'Lavender',zh:'Cosmos hồng'};
function plantSVG(l,stage){
 const u='p'+l, hs=[0,16,36,52,64][stage], top=92-hs;
 const leaf=(x,y,a,s=1,narrow=false)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s} ${narrow?.42*s:s})"><path d="M0 0C7-7 19-7 27 0 19 7 7 7 0 0z" fill="url(#${u}L)"/><path d="M2 0H24" stroke="#fff" stroke-opacity=".45" stroke-width="1"/></g>`;
 const narrow=l!=='de';
 let g='';
 const lv=(n)=>{let o='';for(let k=0;k<n;k++){let y=90-(hs*(k+1)/(n+1)),side=k%2?1:-1;o+=leaf(60,y,side<0?-155+k*5:-25-k*5,.8+k*.04,narrow)}return o};
 const stem=(x2,h)=>`<path d="M60 92C58 ${92-h*.35} ${x2+2} ${92-h*.7} ${x2} ${92-h}" fill="none" stroke="url(#${u}S)" stroke-width="3.2" stroke-linecap="round"/>`;
 if(stage===0){g=`<ellipse cx="60" cy="90.5" rx="5" ry="3" fill="#8A6F5A"/><ellipse cx="59" cy="89.8" rx="2" ry="1" fill="#C9AE96" opacity=".8"/>`}
 else if(l==='en'&&stage>=2){
  const tops=[[60,hs],[48,hs-10],[72,hs-6]];
  g=tops.map(([x,h])=>stem(x,h)).join('')+lv(stage===2?2:3);
  if(stage>=3){g+=tops.map(([x,h],t)=>{let n=stage===3?3:8,o='';for(let k=0;k<n;k++){let y=92-h-k*3.4+(stage===3?10:0),dx=(k%2?2.2:-2.2);o+=`<ellipse cx="${x+dx}" cy="${y}" rx="${stage===3?2:2.7}" ry="${stage===3?2.6:3.7}" fill="url(#${u}F)" transform="rotate(${k%2?18:-18} ${x+dx} ${y})"/>`}return o}).join('')}
 } else {
  g=(stage>=1?stem(60,hs):'')+(stage===1?leaf(60,top+4,-150,.55,narrow)+leaf(60,top+4,-30,.55,narrow):lv(stage===2?2:stage===3?3:4));
  if(stage===3){g+=l==='de'?`<circle cx="60" cy="${top-2}" r="5.5" fill="#fff"/><path d="M54 ${top} q6 8 12 0 l-2 -3 h-8z" fill="#7FC9A3"/>`:`<ellipse cx="60" cy="${top-3}" rx="5" ry="6.5" fill="url(#${u}F)"/><path d="M54 ${top} q6 7 12 0z" fill="#7FC9A3"/>`}
  if(stage===4){
   if(l==='de'){let p='';for(let k=0;k<14;k++)p+=`<ellipse cx="0" cy="-12" rx="4.3" ry="11.5" transform="rotate(${k*360/14})" fill="url(#${u}F)" stroke="#E4E9F5" stroke-width=".5"/>`;
    g+=`<g transform="translate(60 ${top-4})">${p}<circle r="7" fill="url(#${u}C)"/><circle r="7" fill="none" stroke="#E2A93B" stroke-opacity=".5"/></g>`}
   else{let p='';for(let k=0;k<8;k++)p+=`<path d="M0 0C-9-7-11-20-7-25L-3.2-21.5 0-25 3.2-21.5 7-25C11-20 9-7 0 0z" transform="rotate(${k*45})" fill="url(#${u}F)" stroke="#fff" stroke-opacity=".5" stroke-width=".6"/>`;
    g+=`<g transform="translate(60 ${top-4})">${p}<circle r="5" fill="url(#${u}C)"/></g>`}
  }
 }
 const pot={de:['#FFFFFF','#D9DBF3'],en:['#FFFFFF','#D4EEF5'],zh:['#FFFFFF','#F9DCE8']}[l];
 const y0=[58,46,30,10,0][stage];
 return `<svg viewBox="0 ${y0} 120 ${150-y0}" role="img" aria-label="${PLANT_NAMES[l]}: giai đoạn ${stage}/4">
<defs>
 <linearGradient id="${u}P" x1="0" x2="1"><stop offset="0" stop-color="${pot[0]}"/><stop offset=".55" stop-color="${pot[1]}"/><stop offset="1" stop-color="#B9BEDF"/></linearGradient>
 <linearGradient id="${u}R" x1="0" x2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="${pot[1]}"/></linearGradient>
 <linearGradient id="${u}S" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#5DAE86"/><stop offset="1" stop-color="#9ADBB8"/></linearGradient>
 <linearGradient id="${u}L" x1="0" x2="1"><stop offset="0" stop-color="#6DBE98"/><stop offset="1" stop-color="#B5E8CC"/></linearGradient>
 <radialGradient id="${u}F" cx="40%" cy="30%" r="80%">${l==='de'?'<stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#E9EEF9"/>':l==='en'?'<stop offset="0" stop-color="#C9C2F5"/><stop offset="1" stop-color="#7B75C9"/>':'<stop offset="0" stop-color="#FFD3E3"/><stop offset=".6" stop-color="#F29DBF"/><stop offset="1" stop-color="#D8709C"/>'}</radialGradient>
 <radialGradient id="${u}C" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#FFF1B8"/><stop offset="1" stop-color="#F0B546"/></radialGradient>
 <filter id="${u}B"><feGaussianBlur stdDeviation="3"/></filter>
</defs>
<ellipse cx="60" cy="141" rx="36" ry="5" fill="#5F59B0" opacity=".22" filter="url(#${u}B)"/>
<g class="sway">${g}</g>
<path d="M31 96h58l-7 35c-.7 3.7-3.8 6.3-7.6 6.3H45.6c-3.800 0-6.900-2.600-7.600-6.300z" fill="url(#${u}P)"/>
<path d="M44 100c-1 10 0 22 3 32" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round" fill="none"/>
<rect x="26" y="88" width="68" height="13" rx="6.500" fill="url(#${u}R)"/>
<ellipse cx="60" cy="90.500" rx="29" ry="3.500" fill="#8A7A72" opacity=".85"/>
</svg>`}
