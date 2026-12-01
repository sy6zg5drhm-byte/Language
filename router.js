/* core/router.js — Lingua Journey V1.1 */
const nav85=[];
const roots85=['today','courses','calendar','progress','menu'];
const pages85=new Set([...roots85,'review','lesson','daily70','han70','context68','skills67','smart66','speak66','write66','practice65','writing64','career64','lab','exam','studio','reading','garden','lounge','notes','timer','resources','settings']);
function snapshot85(){return {page,lang,idx,courseLang,readingId,readingLang,hanKey70,hanStep70,scroll:window.scrollY||0}}
function leave85(){practiceDirty=false;if(window.speechSynthesis)window.speechSynthesis.cancel();if(page==='lounge')stopBreath()}
function go(p,previous){if(!pages85.has(p))return;if(p===page){render();return}if(roots85.includes(p))nav85.length=0;else{nav85.push(previous||snapshot85());if(nav85.length>50)nav85.shift()}leave85();page=p;render();window.scrollTo(0,p==='lesson'&&S.last?.y||0)}
function back85(){let v=nav85.pop();if(!v){go('menu');return}leave85();({page,lang,idx,courseLang,readingId,readingLang,hanKey70,hanStep70}=v);render();window.scrollTo(0,v.scroll)}
function openLesson(l,i){if(!data[l]?.[i])return;let previous=snapshot85();if(page==='lesson'&&(lang!==l||idx!==i)){leave85();nav85.push(previous);courseLang=l;lang=l;idx=i;S.last={l,i,y:0};save();render();window.scrollTo(0,0);return}courseLang=l;lang=l;idx=i;S.last={l,i,y:(S.last&&S.last.l===l&&S.last.i===i&&S.last.y)||0};save();go('lesson',previous)}
