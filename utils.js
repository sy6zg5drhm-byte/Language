/* core/utils.js — Lingua Journey V1.1 */
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const date=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,today=()=>date(new Date()),plus=(n)=>{let d=new Date();d.setDate(d.getDate()+n);return date(d)};
function endTime(t,m){let [h,n]=t.split(':').map(Number),v=h*60+n+m;return String(Math.floor(v/60)%24).padStart(2,'0')+':'+String(v%60).padStart(2,'0')}
function pageHead(n,eyebrow,title,sub=''){return `<header class="pagehead"><div class="idx"><i>${n}</i>${esc(eyebrow)}</div><h2>${title}</h2>${sub?`<p>${sub}</p>`:''}</header>`}
function minutesOf(t){let [h,m]=t.split(':').map(Number);return h*60+m}
const GEM={de:'violet',en:'blue',zh:'rose'};
function langGem(l,sm=true){return `<span class="gem ${sm?'sm ':''}${GEM[l]||'violet'}">${{de:'DE',en:'EN',zh:'中'}[l]||''}</span>`}
