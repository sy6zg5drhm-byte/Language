/* app/app.js — page registry + render() (navigation, tab bar, page host) */
const TABS=[['today','home','Hôm nay'],['courses','book','Bài học'],['calendar','calendar','Lịch'],['progress','chart','Tiến độ'],['menu','grid','Menu']];
const PAGES={
  today:{view:homeView},
  courses:{view:lessonsPage,after:()=>drawLessons()},
  calendar:{view:calendarView},
  progress:{view:progressView},
  menu:{view:menuView},
  review:{view:reviewView},
  notes:{view:notesView},
  timer:{view:timerView},
  resources:{view:resourcesView},
  settings:{view:settingsView},
  lesson:{view:lessonView,cls:'lessonbody',after:()=>{applyTrans();updateLessonProgress()}},
  reading:{view:readingView},
  garden:{view:gardenView},
  lounge:{view:loungeView},
  studio:{view:studioView,after:()=>initHan()},
  writing64:{view:writing64,after:()=>initHan()},
  career64:{view:careerView64},
  lab:{view:labView},
  exam:{view:examView},
  daily70:{view:dailyView70},
  han70:{view:hanView70,after:()=>init70()},
  context68:{view:view68},
  skills67:{view:skills67},
  smart66:{view:smart66},
  speak66:{view:communication66},
  write66:{view:communication66},
  practice65:{view:view65}
};
function renderChrome(){
  document.body.classList.toggle('dark',!!S.dark);
  let m=document.querySelector('meta[name=theme-color]');if(m)m.content=S.dark?'#141830':'#EAF7ED';
  let t=$('themeBtn');if(t){t.innerHTML=icon(S.dark?'sun':'moon');t.setAttribute('aria-label',S.dark?'Chuyển sang giao diện sáng':'Chuyển sang giao diện tối')}
  $('nav').innerHTML=`<div class="tabbar" role="tablist">${TABS.map(([p,ic,n])=>`<button role="tab" aria-selected="${page===p}" class="${page===p?'active':''}" onclick="go('${p}')">${icon(ic)}<span>${n}</span></button>`).join('')}</div>`;
}
function render(){
  renderChrome();
  const cfg=PAGES[page]||PAGES.today;
  const back=roots85.includes(page)?'':`<button class="backbtn" onclick="back85()" aria-label="Quay lại trang trước">${icon('back')}Quay lại</button>`;
  $('app').innerHTML=back+cfg.view();
  $('app').className=cfg.cls||'';
  $('app').dataset.page=page;
  if(cfg.after)cfg.after();
}
