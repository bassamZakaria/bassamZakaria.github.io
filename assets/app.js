const Lang = Object.freeze({ EN: 'en', AR: 'ar' });
const View = Object.freeze({ RECRUITER: 'recruiter', ENGINEER: 'engineer', GAME: 'game' });
const Theme = Object.freeze({ LIGHT: 'light', DARK: 'dark' });

const UI = {
  skip: { en: 'Skip to work', ar: 'انتقل إلى الخبرة' },
  moved: { en: 'This portfolio has moved. Open the new site', ar: 'انتقل هذا الموقع. افتح الموقع الجديد' },
  kicker: { en: 'Cairo · On-site · Remote · Relocation', ar: 'القاهرة · حضوري · عن بُعد · انتقال' },
  photoAlt: { en: 'Photo of Bassam Zakaria', ar: 'صورة بسام زكريا' },
  playVideo: { en: 'Play video', ar: 'تشغيل الفيديو' },
  name: { en: 'Bassam Zakaria', ar: 'بسام زكريا' },
  role: { en: 'Senior Software Engineer · Squad Lead · Full-Stack Engineer · Product Engineer · web, back-end, mobile & cloud', ar: 'مهندس برمجيات أول · قائد فريق · مهندس Full-Stack · مهندس منتج · الويب والخلفية والموبايل والسحابة' },
  seekingK: { en: 'Looking for', ar: 'أبحث عن' },
  seeking: { en: 'Senior, Staff or Lead engineering roles, including Product Engineer and Forward Deployed Engineer.', ar: 'أدوار هندسية بمستوى Senior أو Staff أو قيادية، ومنها Product Engineer وForward Deployed Engineer.' },
  pitch: { en: 'I build products end to end and work directly with clients to find the problem behind each request. 9+ years, from Minly Live, MENA’s first interactive online concert platform (80,000+ viewers in one concert, 60,000+ concurrent), to a white-label real-estate platform that runs three developer brands from one codebase, and before that the media systems behind deliveries for Netflix, Disney and Sony Pictures. Today I lead a squad at Minly and own the real-estate website.', ar: 'أبني المنتجات من البداية للنهاية وأعمل مباشرة مع العملاء لفهم المشكلة وراء كل طلب. أكثر من 9 سنوات، من Minly Live، أول منصة حفلات تفاعلية عبر الإنترنت في المنطقة (أكثر من 80 ألف مشاهد في حفل واحد، منهم أكثر من 60 ألفاً في الوقت نفسه)، إلى منصة عقارية تخدم ثلاث علامات من قاعدة كود واحدة، وقبل ذلك الأنظمة التي تقف وراء عمليات التسليم لـ Netflix وDisney وSony Pictures. أقود اليوم فريقاً في Minly وأنا مسؤول عن الموقع العقاري.' },
  langBtn: { en: 'عربي', ar: 'English' },
  views: { [View.RECRUITER]: { en: 'Recruiter', ar: 'التوظيف' }, [View.ENGINEER]: { en: 'Engineer', ar: 'المهندسون' }, [View.GAME]: { en: 'Game', ar: 'اللعبة' } },
  themeToDark: { en: 'Switch to dark theme', ar: 'التبديل إلى الوضع الداكن' },
  themeToLight: { en: 'Switch to light theme', ar: 'التبديل إلى الوضع الفاتح' },
  viewLabel: { en: 'Choose a view', ar: 'اختر طريقة العرض' },
  viewBtn: { en: 'View', ar: 'العرض' },
  viewNotes: { [View.RECRUITER]: { en: 'The clear, quick version', ar: 'النسخة الواضحة والسريعة' }, [View.ENGINEER]: { en: 'PRs, pipelines and commits', ar: 'طلبات الدمج وخطوط الإنتاج' }, [View.GAME]: { en: 'Just for fun: play my career', ar: 'للمتعة فقط: العب مسيرتي' } },
  menu: { en: 'Sections', ar: 'الأقسام' },
  wip: { en: 'In progress', ar: 'قيد التطوير' },
  modesH: { en: 'Three ways to read this page', ar: 'ثلاث طرق لقراءة هذه الصفحة' },
  nav: { about: { en: 'About', ar: 'عنّي' }, route: { en: 'Career', ar: 'المسيرة' }, work: { en: 'Work', ar: 'الخبرة' }, side: { en: 'Projects', ar: 'المشاريع' }, skills: { en: 'Skills', ar: 'المهارات' }, contact: { en: 'Contact', ar: 'تواصل' } },
  navEng: { about: { en: 'README', ar: 'README' }, route: { en: 'Pipeline', ar: 'خط الإنتاج' }, work: { en: 'Pull requests', ar: 'طلبات الدمج' }, side: { en: 'Repos', ar: 'المستودعات' }, skills: { en: 'package.json', ar: 'package.json' }, contact: { en: 'Merge', ar: 'الدمج' } },
  email: { en: 'Email me', ar: 'راسلني' },
  book: { en: 'Book a call', ar: 'احجز مكالمة' },
  cv: { en: 'Download CV', ar: 'تحميل السيرة الذاتية' },
  cvShort: { en: 'CV (1 page)', ar: 'السيرة الذاتية (صفحة)' },
  cvLong: { en: 'Detailed CV (2 pages)', ar: 'السيرة المفصّلة (صفحتان)' },
  label: { en: 'Shipping label', ar: 'ملصق الشحنة' },
  tracking: { en: 'Tracking no.', ar: 'رقم التتبع' },
  from: { en: 'From', ar: 'من' }, fromV: { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' },
  now: { en: 'Currently at', ar: 'حالياً في' }, nowV: { en: 'Minly, leading a squad', ar: 'Minly، أقود فريقاً' },
  to: { en: 'Open to', ar: 'متاح لـ' }, toV: { en: 'Full-time: on-site or hybrid in Cairo or Alexandria, remote, or with relocation (Gulf, EU, beyond). Part-time and freelance too. EU Blue Card eligible.', ar: 'دوام كامل: حضوري أو هجين في القاهرة أو الإسكندرية، أو عن بُعد، أو مع الانتقال (الخليج وأوروبا وغيرهما). ودوام جزئي وعمل مستقل أيضاً. مؤهل للبطاقة الزرقاء الأوروبية.' },
  status: { en: 'Status', ar: 'الحالة' }, statusV: { en: 'Open to the next stop', ar: 'متاح للمحطة التالية' },
  routeH: { en: 'Career, tracked', ar: 'المسار المهني' },
  routeIntro: { en: 'Every stop on the route so far. Tap one to jump to it.', ar: 'كل المحطات حتى الآن. اضغط على أي محطة للانتقال إليها.' },
  routeHEng: { en: 'Career pipeline', ar: 'خط الإنتاج المهني' },
  routeIntroEng: { en: 'Each job is a stage. The current one is still running. The last one needs your approval.', ar: 'كل وظيفة مرحلة. المرحلة الحالية ما زالت تعمل، والأخيرة تنتظر موافقتك.' },
  nextName: { en: 'Your team', ar: 'فريقك' }, nextStop: { en: 'Next stop', ar: 'المحطة التالية' }, nextWhen: { en: 'You decide', ar: 'القرار لك' },
  stage: { aast: { en: 'init', ar: 'init' }, pixelogic: { en: 'build', ar: 'build' }, crossworkers: { en: 'test', ar: 'test' }, minly: { en: 'deploy', ar: 'deploy' }, next: { en: 'review: you', ar: 'review: أنت' } },
  workH: { en: 'Where I’ve worked, and what I built', ar: 'أين عملت، وماذا بنيت' },
  workIntro: { en: 'Each company starts with a short intro, then every project I worked on. Open a card for the details.', ar: 'تبدأ كل شركة بتعريف قصير، ثم كل مشروع عملت عليه. افتح أي بطاقة لترى التفاصيل.' },
  workHEng: { en: 'Pull requests', ar: 'طلبات الدمج' },
  workIntroEng: { en: 'My career as PRs. Click a commit to read the diff (in plain English, promise).', ar: 'مسيرتي على شكل طلبات دمج. اضغط على أي commit لقراءة التفاصيل.' },
  aboutCo: { en: 'About the company', ar: 'عن الشركة' },
  hideProjects: { en: 'Hide projects', ar: 'إخفاء المشاريع' },
  showProjects: { en: 'Show {n} projects', ar: 'عرض المشاريع ({n})' },
  showProject: { en: 'Show project', ar: 'عرض المشروع' },
  projectsAt: { en: 'Projects', ar: 'المشاريع' },
  details: { en: 'Details', ar: 'التفاصيل' },
  stackL: { en: 'Stack', ar: 'التقنيات' },
  private: { en: 'Private code', ar: 'الكود خاص' },
  viewCode: { en: 'View code', ar: 'عرض الكود' },
  liveSite: { en: 'Live site', ar: 'الموقع' },
  chip: { now: { en: 'Now', ar: 'الآن' }, done: { en: 'Delivered', ar: 'تم التسليم' }, school: { en: 'Graduated', ar: 'تخرّج' } },
  merged: { en: 'Merged', ar: 'تم الدمج' }, open: { en: 'Open', ar: 'مفتوح' },
  wantsMerge: { en: 'bassam wants to merge {n} commits into', ar: 'bassam يريد دمج {n} commits في' },
  mergedInto: { en: 'bassam merged {n} commits into', ar: 'bassam دمج {n} commits في' },
  checksH: { en: 'All checks have passed', ar: 'نجحت كل الفحوص' },
  checksRun: { en: 'Some checks are still running', ar: 'بعض الفحوص ما زالت تعمل' },
  stillRunning: { en: 'deploying continuously since 2021', ar: 'نشر مستمر منذ 2021' },
  sideH: { en: 'Projects', ar: 'المشاريع' },
  sideIntro: { en: 'Things I build outside work. The code is on GitHub unless it says private.', ar: 'ما أبنيه خارج العمل. الكود متاح على GitHub ما لم يُذكر أنه خاص.' },
  sideHEng: { en: 'Repositories', ar: 'المستودعات' },
  skillsH: { en: 'Skills', ar: 'المهارات' },
  skillsIntro: { en: 'What I use, grouped by where it lives.', ar: 'ما أستخدمه، مقسّماً حسب مكانه.' },
  skillsHEng: { en: 'package.json', ar: 'package.json' },
  contactH: { en: 'Ready for delivery?', ar: 'جاهز للتسليم؟' },
  contactText: { en: 'If your team needs someone who can lead a squad, talk to clients and still ship the hard parts, I’d love to hear from you. Email is the fastest way to reach me.', ar: 'إذا كان فريقك يحتاج شخصاً يقود فريقاً ويتحدث مع العملاء ويبني الأجزاء الصعبة بنفسه، يسعدني أن أسمع منك. البريد الإلكتروني هو الأسرع.' },
  mergeH: { en: 'This branch has no conflicts with your base branch', ar: 'لا توجد تعارضات مع فرعك الأساسي' },
  mergeP: { en: 'Merging is blocked: waiting for a review from you. Approving opens an email to me.', ar: 'الدمج متوقف: بانتظار مراجعتك. الموافقة تفتح رسالة بريد إليّ.' },
  mergeBtn: { en: 'Approve & merge', ar: 'موافقة ودمج' },
  footer: { en: 'Plain HTML, CSS and JS on GitHub Pages. No frameworks were harmed.', ar: 'HTML وCSS وJS على GitHub Pages، بلا أطر عمل.' },
  ask: { en: 'Ask me about my work', ar: 'اسألني عن عملي' },
  askShort: { en: 'Ask me', ar: 'اسألني' },
  askHint: { en: 'Pick a question; the page jumps to where it happened.', ar: 'اختر سؤالاً وستنتقل الصفحة إلى مكانه.' },
  askHello: { en: 'Hi! I’m a scripted guide to Bassam’s work. What would you like to know?', ar: 'مرحباً! أنا دليل مُعدّ مسبقاً لأعمال بسام. ماذا تريد أن تعرف؟' },
  close: { en: 'Close', ar: 'إغلاق' },
  flow: {
    fan: { en: 'Fan sends a message', ar: 'معجب يرسل رسالة' }, api: { en: 'WebSocket API', ar: 'واجهة WebSocket' },
    lambda: { en: 'Moderation Lambda', ar: 'Lambda الإشراف' }, model: { en: 'OpenAI GPT', ar: 'OpenAI GPT' },
    admin: { en: 'Admin reviews flag', ar: 'مشرف يراجع' }, decide: { en: 'Allow or block', ar: 'سماح أو حظر' },
    room: { en: 'Chat room', ar: 'غرفة المحادثة' }
  },
};

let lang = Lang.EN;
let view = View.RECRUITER;
const filters = {};
const collapsed = {};
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const t = v => (v == null ? '' : typeof v === 'string' ? v : v[lang] ?? v.en);
const ext = href => `href="${href}" target="_blank" rel="noopener"`;
const $ = id => document.getElementById(id);
const isEng = () => view === View.ENGINEER;
const isGame = () => view === View.GAME;
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };

const LOGO = '<svg class="logo" viewBox="0 0 30 30" aria-hidden="true"><rect x="2" y="5" width="26" height="22" rx="3" fill="#F2B705" stroke="#13203A" stroke-width="2"/><path d="M2 12h26" stroke="#13203A" stroke-width="2"/><rect x="12" y="5" width="6" height="7" fill="#13203A"/></svg>';
const TRUCK = '<svg viewBox="0 0 46 40" aria-hidden="true"><rect x="2" y="8" width="26" height="20" rx="3" fill="#F2B705" stroke="#13203A" stroke-width="2"/><path d="M28 14h8l7 7v7H28z" fill="#E8ECF2" stroke="#13203A" stroke-width="2" stroke-linejoin="round"/><circle cx="11" cy="31" r="4" fill="#13203A"/><circle cx="35" cy="31" r="4" fill="#13203A"/><path d="M8 14h10" stroke="#13203A" stroke-width="2"/></svg>';

const HOME = 'https://bassamzakaria.vercel.app';
function movedHref() {
  const u = new URL(location.pathname + location.search + location.hash, HOME);
  [...u.searchParams.keys()].filter(k => k.startsWith('utm_')).forEach(k => u.searchParams.delete(k));
  lang === Lang.AR ? u.searchParams.set('lang', 'ar') : u.searchParams.delete('lang');
  u.searchParams.set('utm_source', 'github_pages');
  return u.href;
}
function renderMoved() {
  const a = $('moved');
  if (!location.hostname.endsWith('.github.io')) return;
  a.href = movedHref();
  a.onclick = () => { a.href = movedHref(); };
  a.innerHTML = `<span>${t(UI.moved)}</span><b aria-hidden="true">${lang === Lang.AR ? '←' : '→'}</b><small dir="ltr">bassamzakaria.vercel.app</small>`;
  a.hidden = false;
}

/* ---------- bar ---------- */
const NAV_KEYS = ['about', 'route', 'work', 'side', 'contact'];
function renderBar() {
  const n = isGame() ? GUI.nav : isEng() ? UI.navEng : UI.nav;
  const themeLabel = t(theme() === Theme.DARK ? UI.themeToLight : UI.themeToDark);
  const links = (isGame() ? ['route', 'work', 'arcade', 'side', 'contact'] : NAV_KEYS).map(k => `<a href="#${k}">${t(n[k])}</a>`).join('');
  const views = Object.values(View).map(v => `<button type="button" role="menuitemradio" aria-checked="${v === view}" data-view-btn="${v}">
      <b>${t(UI.views[v])}</b><small>${t(UI.viewNotes[v])}</small></button>`).join('');
  $('bar').innerHTML = `<div class="wrap">
    <a class="brand" href="#top" aria-label="${t(UI.name)}">${LOGO}<span>${t(UI.name)}</span></a>
    <nav class="nav" aria-label="${t(UI.menu)}">${links}</nav>
    <div class="pop" data-pop="view">
      <button class="pill view-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-label="${t(UI.viewLabel)}: ${t(UI.views[view])}">
        <span class="k">${t(UI.viewBtn)}</span><span>${t(UI.views[view])}</span><span class="car" aria-hidden="true">▾</span></button>
      <div class="pop-menu views-menu" role="menu" hidden>${views}</div>
    </div>
    <div class="tools">
      <button class="tool" id="theme" type="button" aria-label="${themeLabel}" title="${themeLabel}">${theme() === Theme.DARK ? '☀' : '☾'}</button>
      <button class="tool" id="lang" type="button" lang="${lang === Lang.EN ? 'ar' : 'en'}">${t(UI.langBtn)}</button>
    </div>
    <div class="pop menu-pop" data-pop="nav">
      <button class="pill tool-menu" type="button" aria-haspopup="true" aria-expanded="false" aria-label="${t(UI.menu)}"><span aria-hidden="true">☰</span></button>
      <nav class="pop-menu nav-menu" aria-label="${t(UI.menu)}" hidden>${links}</nav>
    </div>
  </div>`;
  const bar = $('bar');
  const close = except => bar.querySelectorAll('.pop').forEach(p => { if (p === except) return; p.querySelector('.pop-menu').hidden = true; p.querySelector('button').setAttribute('aria-expanded', 'false'); });
  bar.querySelectorAll('.pop').forEach(p => {
    const btn = p.querySelector('button'), menu = p.querySelector('.pop-menu');
    btn.onclick = e => { e.stopPropagation(); close(p); menu.hidden = !menu.hidden; btn.setAttribute('aria-expanded', String(!menu.hidden)); if (!menu.hidden) menu.querySelector('button, a')?.focus(); };
    menu.onclick = e => { if (e.target.closest('a, button')) close(); };
  });
  bar.querySelectorAll('[data-view-btn]').forEach(b => b.onclick = () => setView(b.dataset.viewBtn));
  $('lang').onclick = () => setLang(lang === Lang.EN ? Lang.AR : Lang.EN);
  $('theme').onclick = () => setTheme(theme() === Theme.DARK ? Theme.LIGHT : Theme.DARK);
  if (!bar.dataset.wired) {
    bar.dataset.wired = '1';
    document.addEventListener('click', e => { if (!e.target.closest('.pop')) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && bar.querySelector('.pop-menu:not([hidden])')) { close(); bar.querySelector('.view-btn')?.focus(); } });
  }
}

const footHtml = () => `<div class="wrap"><p>© Bassam Zakaria · ${t(UI.footer)}</p></div>`;

/* ---------- why this game exists (game view only) ---------- */
function renderFun() {
  $('fun').hidden = !isGame();
  if (!isGame()) { $('fun').innerHTML = ''; return; }
  const used = GAMIFY.used.map(u => {
    const action = u.view ? `<span class="fun-now">▶ ${t(GAMIFY.playing)}</span>` : `<a class="btn" href="#${u.target}" data-jump="${u.target}">${t(GAMIFY.open)}</a>`;
    return `<div class="fun-used rv${u.highlight ? ' hl' : ''}">${u.highlight ? `<span class="impact">${t(u.highlight)}</span>` : ''}<h4>${t(u.h)}</h4><p>${t(u.p)}</p>${action}</div>`;
  }).join('');
  $('fun').innerHTML = `<div class="wrap">
    <h2 class="pix">${t(GAMIFY.hGame)}</h2>
    <p class="wip-banner" role="note"><b>${t(UI.wip)}</b> ${t(GUI.wipNote)}</p>
    <p class="intro fun-intro">${t(GAMIFY.intro)}</p>
    <div class="fun-ideas">${GAMIFY.ideas.map(x => `<div class="fun-idea rv"><span class="fi" aria-hidden="true">${x.icon}</span><h3>${t(x.h)}</h3><p>${t(x.p)}</p></div>`).join('')}</div>
    <h3 class="fun-sub">${t(GAMIFY.usedH)}</h3>
    <div class="fun-uses">${used}</div>
    <p class="fun-outro">${t(GAMIFY.outro)}</p>
  </div>`;
}

/* ---------- about me + off the clock (all views) ---------- */
const sectionH = o => `<h2${isGame() ? ' class="pix"' : ''}>${t(isGame() ? o.hGame : isEng() ? o.hEng : o.h)}</h2>`;
const cardsHtml = list => `<div class="fun-ideas">${list.map(x => `<div class="fun-idea rv"><span class="fi" aria-hidden="true">${x.icon}</span><h3>${t(x.h)}</h3><p>${t(x.p)}</p></div>`).join('')}</div>`;
function renderAbout() {
  $('about').innerHTML = `<div class="wrap">
    ${sectionH(ABOUT)}
    <div class="about-grid">
      <div class="about-text rv">${ABOUT.paras.map(p => `<p>${t(p)}</p>`).join('')}</div>
      <aside class="about-facts rv" aria-labelledby="facts-h"><h3 id="facts-h">${t(ABOUT.factsH)}</h3>
        <dl>${ABOUT.facts.map(f => `<div><dt><span aria-hidden="true">${f.icon}</span> ${t(f.k)}</dt><dd>${t(f.v)}</dd></div>`).join('')}</dl>
        <div class="ctas">${cvBtns()}</div>
      </aside>
    </div>
    <h3 class="fun-sub">${t(ABOUT.howH)}</h3>
    ${cardsHtml(ABOUT.how)}
  </div>`;
}
function renderLife() {
  $('life').innerHTML = `<div class="wrap">
    ${sectionH(LIFE)}
    <p class="intro">${t(LIFE.intro)}</p>
    ${cardsHtml(LIFE.items)}
  </div>`;
}

/* ---------- view switcher ---------- */
const ICON = Object.freeze({
  package: '<svg class="ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8 12 3 3 8v8l9 5 9-5V8Z"/><path d="m3 8 9 5 9-5M12 13v8M7.5 5.5l9 5"/></svg>',
  terminal: '<svg class="ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M13 15h4"/></svg>',
  gamepad: '<svg class="ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 11h4M8 9v4M15 12h.01M18 10h.01"/><path d="M17.3 5H6.7a4 4 0 0 0-3.96 3.43l-.86 6.04A2.7 2.7 0 0 0 6.5 16.9L8 15h8l1.5 1.9a2.7 2.7 0 0 0 4.62-2.43l-.86-6.04A4 4 0 0 0 17.3 5Z"/></svg>',
  calendar: '<svg class="ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>',
});
const VIEW_ICON = { [View.RECRUITER]: ICON.package, [View.ENGINEER]: ICON.terminal, [View.GAME]: ICON.gamepad };
function renderModes() {
  $('modes').innerHTML = `<div class="modes" role="group" aria-label="${t(UI.modesH)}">
    <span class="modes-h">${t(UI.modesH)}</span>
    <div class="modes-row">${Object.values(View).map(v => `<button type="button" class="mode" data-mode="${v}" aria-pressed="${v === view}" aria-label="${t(UI.views[v])}: ${t(UI.viewNotes[v])}">
      <span class="mi" aria-hidden="true">${VIEW_ICON[v]}</span>
      <span class="mt"><b>${t(UI.views[v])}</b><small>${t(UI.viewNotes[v])}</small></span></button>`).join('')}</div>
  </div>`;
  $('modes').querySelectorAll('[data-mode]').forEach(b => b.onclick = () => {
    const y = $('modes').getBoundingClientRect().top, m = b.dataset.mode;
    setView(m);
    scrollBy({ top: $('modes').getBoundingClientRect().top - y, behavior: 'instant' });
    $('modes').querySelector(`[data-mode="${m}"]`)?.focus({ preventScroll: true });
  });
}

/* ---------- hero ---------- */
const cvBtns = () => `<a class="btn" href="${CV_SHORT}" download>${t(UI.cvShort)}</a><a class="btn" href="${CV_LONG}" download>${t(UI.cvLong)}</a>`;
const contactBtns = () => `<a class="btn primary" href="mailto:${EMAIL}">${t(UI.email)}</a><a class="btn" ${ext(BOOK)}>${ICON.calendar}${t(UI.book)}</a><a class="btn" ${ext(LINKEDIN)}>LinkedIn</a><a class="btn" ${ext(GITHUB)}>GitHub</a>`;

function renderHero() {
  if (isGame()) return gameHero();
  const left = `<div class="rv">
      ${isEng() ? `<div class="badges">
        <span class="badge"><span>build</span><span>passing</span></span>
        <span class="badge b"><span>experience</span><span>9+ years</span></span>
        <span class="badge y"><span>brands</span><span>3 · 1 repo</span></span>
        <span class="badge p"><span>license</span><span>hire-me</span></span>
      </div>
      <div class="avatar-row"><img class="avatar" src="assets/bassam.jpg" alt="${t(UI.photoAlt)}" width="72" height="72"><span class="mono handle">@bassamZakaria</span></div>` : `<span class="kicker">${t(UI.kicker)}</span>`}
      <h1>${t(UI.name)}</h1>
      <p class="role">${t(UI.role)}</p>
      <p class="pitch">${t(UI.pitch)}</p>
      <p class="seeking"><b>${t(UI.seekingK)}:</b> ${t(UI.seeking)}</p>
      <div class="ctas">${contactBtns()}<a class="btn" href="${CV_SHORT}" download>${t(UI.cv)}</a></div>
    </div>`;
  const right = isEng()
    ? `<div class="term rv" aria-label="Terminal"><div class="tbar"><i></i><i></i><i></i></div><pre id="term" aria-live="off"></pre></div>`
    : `<div class="label-card rv">
        <div class="head"><span>${t(UI.label)}</span></div>
        <div class="label-top"><img class="label-photo" src="assets/bassam.jpg" alt="${t(UI.photoAlt)}" width="104" height="104"><div class="label-id"><b>${t(UI.name)}</b></div></div>
        <dl>
          <dt>${t(UI.from)}</dt><dd>${t(UI.fromV)}</dd>
          <dt>${t(UI.now)}</dt><dd>${t(UI.nowV)}</dd>
          <dt>${t(UI.to)}</dt><dd>${t(UI.toV)}</dd>
          <dt>${t(UI.status)}</dt><dd><span class="dot-live" aria-hidden="true"></span>${t(UI.statusV)}</dd>
        </dl>
      </div>`;
  $('hero').innerHTML = `<div class="hero">${left}${right}</div>
    <div class="stats">${STATS.map(s => `<div class="stat rv"><b data-count="${s.n}" data-prefix="${s.prefix || ''}" data-suffix="${s.suffix}">${s.prefix || ''}${s.n}${s.suffix}</b><span>${t(s.label)}</span></div>`).join('')}</div>`;
  if (isEng()) typeTerminal();
}

let termTimer = null;
function typeTerminal() {
  clearTimeout(termTimer);
  const el = $('term'); if (!el) return;
  const top = COMPANIES[0].projects.slice(0, 4).map(p => `<span class="y">${p.sha}</span> ${p.commit}`);
  const lines = [
    '<span class="p">$</span> whoami',
    '<span class="s">bassam-zakaria</span> <span class="c"># senior software engineer & squad lead</span>',
    '<span class="p">$</span> git log --oneline --author=bassam | head -4',
    ...top,
    '<span class="p">$</span> cat status.json',
    '{ <span class="k">"at"</span>: <span class="s">"Minly"</span>, <span class="k">"based"</span>: <span class="s">"Cairo"</span>,',
    '  <span class="k">"open_to"</span>: [<span class="s">"full-time"</span>, <span class="s">"on-site"</span>, <span class="s">"hybrid"</span>, <span class="s">"remote"</span>, <span class="s">"relocation"</span>, <span class="s">"freelance"</span>] }',
    '<span class="p">$</span> npm run hire',
    '<span class="m">&gt; waiting for a reviewer…</span> <span class="c">(that’s you)</span>',
  ];
  if (reduceMotion.matches) { el.innerHTML = lines.join('\n'); return; }
  let i = 0; el.innerHTML = '';
  const step = () => {
    el.innerHTML = lines.slice(0, i + 1).join('\n') + '<span class="caret"></span>';
    i++; if (i < lines.length) termTimer = setTimeout(step, lines[i - 1].includes('$') ? 650 : 220);
  };
  step();
}

/* ---------- route / pipeline ---------- */
function routeStops() {
  const past = [...COMPANIES].reverse().map(c => ({ id: c.id, kind: c.kind, name: c.org, role: c.role, when: c.when, label: isEng() ? UI.stage[c.id] : c.stop }));
  return [...past, { id: 'next', kind: 'next', name: UI.nextName, when: UI.nextWhen, label: isEng() ? UI.stage.next : UI.nextStop }];
}
function nodeIcon(s) {
  if (isEng()) return { school: '✓', done: '✓', now: '⟳', next: '?' }[s.kind];
  return { school: '✓', done: '✓', now: '●', next: lang === Lang.AR ? '←' : '→' }[s.kind];
}
function renderRoute() {
  if (isGame()) return gameRoute();
  const stops = routeStops();
  $('route').innerHTML = `<div class="wrap">
    <h2 id="route-h">${t(isEng() ? UI.routeHEng : UI.routeH)}</h2>
    <p class="intro">${t(isEng() ? UI.routeIntroEng : UI.routeIntro)}</p>
    <div class="route rv" id="track">
      <span class="fill" id="fill"></span>
      ${isEng() ? '' : `<span class="truck" id="truck">${TRUCK}</span>`}
      ${stops.map((s, i) => `<button type="button" class="stop ${s.kind === 'school' ? 'done' : s.kind}" data-i="${i}" data-go="${s.id === 'next' ? 'contact' : 'co-' + s.id}">
        <span class="node" aria-hidden="true">${nodeIcon(s)}</span>
        <span class="st">${t(s.label)}</span><span class="sn">${t(s.name)}</span>${s.role ? `<span class="srole">${t(s.role)}</span>` : ''}<span class="sw">${t(s.when)}</span>
      </button>`).join('')}
    </div></div>`;
  $('track').querySelectorAll('.stop').forEach(b => b.onclick = () => { moveTruck(+b.dataset.i); jump(b.dataset.go); });
}
function stopCenter(i) {
  const track = $('track'), stop = track.querySelectorAll('.stop')[i];
  if (!stop) return 0;
  const tr = track.getBoundingClientRect(), r = stop.getBoundingClientRect();
  const x = (r.left + r.width / 2) - tr.left;
  return lang === Lang.AR ? tr.width - x : x;
}
function moveTruck(i) {
  const track = $('track'); if (!track) return;
  const stops = track.querySelectorAll('.stop');
  if (!stops[i]) return;
  stops.forEach((s, k) => s.classList.toggle('on', k === i));
  const fill = $('fill'), truck = $('truck');
  const vertical = matchMedia('(max-width: 760px)').matches;
  const start = stopCenter(0);
  if (vertical) { fill.style.width = ''; fill.style.height = `${stops[i].offsetTop + 6}px`; return; }
  fill.style.height = ''; fill.style.width = `${Math.max(0, stopCenter(i) - start)}px`;
  if (truck) truck.style.insetInlineStart = `${stopCenter(i)}px`;
}
const nowIndex = () => routeStops().findIndex(s => s.kind === Kind.NOW);

/* ---------- work ---------- */
const mark = c => (c.org.en.length <= 4 ? c.org.en : c.org.en.split(' ').map(w => w[0]).join('').slice(0, 2));
const PLAY = '<svg viewBox="0 0 68 48" aria-hidden="true"><path d="M66.5 7.7a8.6 8.6 0 0 0-6-6C55.2.3 34 .3 34 .3s-21.2 0-26.5 1.4a8.6 8.6 0 0 0-6 6C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.6 8.6 0 0 0 6 6C12.8 47.7 34 47.7 34 47.7s21.2 0 26.5-1.4a8.6 8.6 0 0 0 6-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z" fill="#FF0033"/><path d="M45 24 27 14v20z" fill="#fff"/></svg>';
const videoList = vids => (vids || []).map(v => `<figure class="yt-wrap"><button type="button" class="yt" data-yt="${v.id}" aria-label="${t(UI.playVideo)}: ${t(v.title)}">
  <img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360" onerror="this.remove()"><span class="yt-play">${PLAY}</span></button>
  <figcaption>${t(v.title)} · <a ${ext(`https://www.youtube.com/watch?v=${v.id}`)}>YouTube</a></figcaption></figure>`).join('');
document.addEventListener('click', e => {
  const b = e.target.closest('.yt'); if (!b) return;
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0`;
  f.title = b.getAttribute('aria-label'); f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
  f.className = 'yt-frame'; b.replaceWith(f);
});
const toggleLabel = c => !collapsed[c.id] ? t(UI.hideProjects) : c.projects.length === 1 ? t(UI.showProject) : t(UI.showProjects).replace('{n}', c.projects.length);
const collapseBtn = c => `<button class="btn co-toggle" type="button" data-collapse="${c.id}" aria-controls="body-${c.id}" aria-expanded="${!collapsed[c.id]}">${toggleLabel(c)}</button>`;
const bodyAttrs = c => `id="body-${c.id}"${collapsed[c.id] ? ' hidden' : ''}`;
function setCollapsed(id, v) {
  collapsed[id] = v;
  const c = COMPANIES.find(x => x.id === id);
  const b = document.querySelector(`[data-collapse="${id}"]`); if (b) { b.setAttribute('aria-expanded', String(!v)); b.textContent = toggleLabel(c); }
  const body = $('body-' + id); if (body) body.hidden = v;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-collapse]'); if (!b) return;
  setCollapsed(b.dataset.collapse, !collapsed[b.dataset.collapse]);
});
document.addEventListener('click', e => { const a = e.target.closest('[data-jump]'); if (!a) return; e.preventDefault(); jump(a.dataset.jump); });
const linkList = links => (links || []).map(l => `<a ${ext(l.href)}>${t(l.label)}</a>`).join('');

function flowDiagram() {
  const f = UI.flow;
  const n = (x, y, label) => `<g class="n"><rect x="${x}" y="${y}" width="132" height="40" rx="9"/><text x="${x + 66}" y="${y + 24}" text-anchor="middle">${t(label)}</text></g>`;
  return `<div class="flowd" role="img" aria-label="${t(f.fan)} → ${t(f.api)} → ${t(f.lambda)} → ${t(f.model)} → ${t(f.admin)} → ${t(f.decide)} → ${t(f.room)}">
    <svg viewBox="0 0 640 200" direction="ltr">
      <path id="fp" class="e" d="M146 40 H170 M302 40 H326 M458 40 H482 M548 60 V130 M482 150 H458 M326 150 H302 M170 150 H80 V60"/>
      ${n(14, 20, f.fan)}${n(170, 20, f.api)}${n(326, 20, f.lambda)}${n(482, 20, f.model)}
      ${n(482, 130, f.admin)}${n(326, 130, f.decide)}${n(170, 130, f.room)}
      <circle class="pkt" r="6"><animateMotion dur="7s" repeatCount="indefinite" path="M80 40 H548 V150 H80 Z"/></circle>
    </svg></div>`;
}

function cardRecruiter(p, c) {
  const code = p.private ? `<span class="private">${t(UI.private)}</span>` : '';
  const body = `${videoList(p.videos)}
      ${p.flow ? flowDiagram() : ''}
      ${p.points.length ? `<ul>${p.points.map(x => `<li>${t(x)}</li>`).join('')}</ul>` : ''}
      <p class="stack">${p.stack}</p>
      <div class="links">${linkList(p.links)}${code}</div>`;
  return `<div class="card rv${p.flow ? ' wide' : ''}${p.highlight ? ' hl' : ''}" id="p-${p.id}" data-cats="${p.cats.join(' ')}">
    <div class="top">
      <span class="impact">${t(p.impact)}</span>
      <${cardTag(c, p)}>${t(p.name)}</${cardTag(c, p)}>
      <p class="tag">${t(p.tagline)}</p>
      <p class="myrole">${t(p.role)}</p>
    </div>
    <details><summary>${t(UI.details)}</summary><div class="body">${body}</div></details>
  </div>`;
}

function commitRow(p, extra = '') {
  const [type, ...rest] = p.commit.split(':');
  return `<details class="commit" id="p-${p.id}" data-cats="${(p.cats || []).join(' ')}">
    <summary><span class="msg"><b>${type}:</b>${rest.join(':')}</span><span class="sha">${p.sha}</span>
      <span class="sub">${t(p.name)} · ${t(p.impact || p.stack)}</span></summary>
    <div class="body">
      <p>${t(p.tagline)}</p>
      ${videoList(p.videos)}
      ${p.flow ? flowDiagram() : ''}
      ${p.points.length ? `<ul>${p.points.map(x => `<li>${t(x)}</li>`).join('')}</ul>` : ''}
      <p class="stack">${p.stack}</p>
      <div class="links">${linkList(p.links)}${extra}${p.private ? `<span class="private">${t(UI.private)}</span>` : ''}</div>
    </div></details>`;
}

function filterBar(id, projects) {
  if (projects.length < 5) return '';
  const used = new Set(projects.flatMap(p => p.cats));
  const cur = filters[id] || 'all';
  return `<div class="filters" role="group" aria-label="Filter">${CATS.filter(c => c.id === 'all' || used.has(c.id)).map(c => `<button type="button" data-filter="${id}:${c.id}" aria-pressed="${c.id === cur}">${t(c.label)}</button>`).join('')}</div>`;
}
function applyFilter(id) {
  const cur = filters[id] || 'all';
  document.querySelectorAll(`[data-scope="${id}"] [data-cats]`).forEach(el => { el.hidden = (cur !== 'all' && !el.dataset.cats.split(' ').includes(cur)); });
  document.querySelectorAll(`[data-scope="${id}"] .pgroup`).forEach(g => { g.hidden = ![...g.querySelectorAll('[data-cats]')].some(el => !el.hidden); });
  document.querySelectorAll(`[data-filter^="${id}:"]`).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter.endsWith(':' + cur))));
}

function companyRecruiter(c) {
  const chip = `<span class="chip ${c.kind}">${t(UI.chip[c.kind])}</span>`;
  return `<div class="company" id="co-${c.id}">
    <div class="co-head rv">
      <div class="co-mark${mark(c).length > 2 ? ' long' : ''}" aria-hidden="true">${mark(c)}</div>
      <div>
        <div class="chips">${chip}<span class="chip">${t(c.when)}</span><span class="chip">${t(c.place)}</span></div>
        <h3>${t(c.org)}</h3>
        <p class="role">${t(c.role)}</p>
        <p class="about"><span class="sr">${t(UI.aboutCo)}: </span>${t(c.about)}</p>
        <div class="links">${linkList(c.links)}</div>
        ${c.videos ? `<div class="co-videos">${videoList(c.videos)}</div>` : ''}
        ${collapseBtn(c)}
      </div>
    </div>
    <div data-scope="${c.id}" ${bodyAttrs(c)}>
      ${filterBar(c.id, c.projects)}
      ${projectList(c, items => `<div class="grid">${items.map(p => cardRecruiter(p, c)).join('')}</div>`)}
    </div>
  </div>`;
}

function companyEngineer(c) {
  const open = c.kind === Kind.NOW;
  const n = c.projects.length;
  const state = open ? `<span class="state open">● ${t(UI.open)}</span>` : `<span class="state">⇄ ${t(UI.merged)}</span>`;
  const meta = (open ? t(UI.wantsMerge) : t(UI.mergedInto)).replace('{n}', n);
  const checks = c.checks.map((k, i) => {
    const running = open && i === c.checks.length - 1;
    return `<div class="ch"><span class="ic ${running ? 'run' : 'ok'}">${running ? '' : '✓'}</span>${t(k)}</div>`;
  }).join('');
  const comments = c.comments.map(m => `<div class="comment"><div class="who"><b>${m.who}</b> commented</div><p>${t(m)}</p></div>`).join('');
  return `<div class="company" id="co-${c.id}">
    <div class="pr rv">
      <div class="pr-head">
        <p class="pr-title">feat(career): ${t(c.role)} @ ${t(c.org)} <span class="num">#${c.pr}</span></p>
        ${state}<span class="pr-meta">${meta} <code>${c.id}:main</code> ← <code>bassam:${c.id}</code> · ${t(c.when)}${open ? ` · ${t(UI.stillRunning)}` : ''}</span>
        ${collapseBtn(c)}
      </div>
      <div class="pr-body">
        <div data-scope="${c.id}">
          <p class="pr-desc">${t(c.about)}</p>
          <div class="links" style="margin-bottom:14px">${linkList(c.links)}</div>
          ${c.videos ? `<div class="co-videos">${videoList(c.videos)}</div>` : ''}
          <div ${bodyAttrs(c)}>
            ${filterBar(c.id, c.projects)}
            ${projectList(c, items => `<div class="commits">${items.map(p => commitRow(p)).join('')}</div>`)}
          </div>
        </div>
        <aside>
          <div class="checks"><div class="ch-h">${t(open ? UI.checksRun : UI.checksH)}</div>${checks}</div>
          ${comments}
        </aside>
      </div>
    </div>
  </div>`;
}

function renderWork() {
  if (isGame()) return gameWork();
  $('work').innerHTML = `<div class="wrap">
    <h2>${t(isEng() ? UI.workHEng : UI.workH)}</h2>
    <p class="intro">${t(isEng() ? UI.workIntroEng : UI.workIntro)}</p>
    ${COMPANIES.map(isEng() ? companyEngineer : companyRecruiter).join('')}
  </div>`;
  $('work').querySelectorAll('[data-filter]').forEach(b => b.onclick = () => {
    const [id, cat] = b.dataset.filter.split(':'); filters[id] = cat; applyFilter(id);
  });
  COMPANIES.forEach(c => applyFilter(c.id));
}

/* ---------- side projects ---------- */
const groupedList = (groups, items, list, hTag) => {
  const sub = hTag === 'h3' ? 'h4' : 'h5';
  const block = (g, tag) => `<div class="pgroup"><${tag} class="pg-h${isGame() ? ' pix' : ''}">${t(g.title)}</${tag}><p class="pg-intro">${t(g.intro)}</p>${list(items.filter(p => p.group === g.id))}</div>`;
  const used = groups.filter(g => items.some(p => p.group === g.id));
  console.assert(items.every(p => groups.some(g => g.id === p.group)), 'project without a known group');
  return used.map((g, i) => {
    if (!g.part) return block(g, hTag);
    if (used.findIndex(x => x.part === g.part) !== i) return '';
    const kids = used.filter(x => x.part === g.part).map(x => block(x, sub)).join('');
    return `<div class="pgroup ppart"><${hTag} class="pg-h${isGame() ? ' pix' : ''}">${t(g.part.title)}</${hTag}><p class="pg-intro">${t(g.part.intro)}</p>${kids}</div>`;
  }).join('');
};
const sideGroups = list => groupedList(SIDE_GROUPS, SIDE, list, 'h3');
const cardTag = (c, p) => !c?.groups ? 'h4' : c.groups.find(g => g.id === p.group)?.part ? 'h6' : 'h5';
const projectList = (c, list) => c.groups ? groupedList(c.groups, c.projects, list, 'h4') : list(c.projects);
function renderSide() {
  if (isGame()) return gameSide();
  const codeLink = p => p.private ? `<span class="private">${t(UI.private)}</span>` : `<a ${ext(`${GITHUB}/${p.repo}`)}>${t(UI.viewCode)}</a>`;
  const live = p => p.live ? `<a ${ext(p.live)}>${t(UI.liveSite)}</a>` : '';
  const list = items => isEng()
    ? `<div class="commits rv">${items.map(p => commitRow({ ...p, impact: { en: p.stack, ar: p.stack }, private: false }, live(p) + codeLink(p))).join('')}</div>`
    : `<div class="grid">${items.map(p => `<div class="card rv" id="p-${p.id}">
        <div class="top"><h4 class="card-h">${t(p.name)}</h4><p class="tag">${t(p.tagline)}</p></div>
        <details><summary>${t(UI.details)}</summary><div class="body">
          ${p.points.length ? `<ul>${p.points.map(x => `<li>${t(x)}</li>`).join('')}</ul>` : ''}
          <p class="stack">${p.stack}</p><div class="links">${live(p)}${codeLink(p)}</div>
        </div></details></div>`).join('')}</div>`;
  const body = sideGroups(list);
  $('side').innerHTML = `<div class="wrap"><h2>${t(isEng() ? UI.sideHEng : UI.sideH)}</h2><p class="intro">${t(UI.sideIntro)}</p>${body}</div>`;
}

/* ---------- skills ---------- */
function renderSkills() {
  if (isGame()) return gameSkills();
  if (isEng()) {
    const esc = s => s.replace(/"/g, '\\"');
    const groups = SKILLS.map(g => `    <span class="k">"${esc(t(g.group))}"</span>: [${g.items.map(i => `<span class="s">"${esc(t(i))}"</span>`).join(', ')}]`).join(',\n');
    $('skills').innerHTML = `<div class="wrap"><h2>${t(UI.skillsHEng)}</h2><p class="intro">${t(UI.skillsIntro)}</p>
<pre class="pkgjson rv">{
  <span class="k">"name"</span>: <span class="s">"bassam-zakaria"</span>,
  <span class="k">"version"</span>: <span class="s">"9.0.0+"</span>,
  <span class="k">"description"</span>: <span class="s">"Senior engineer, squad lead, ships the hard parts"</span>,
  <span class="k">"dependencies"</span>: {
${groups}
  },
  <span class="k">"devDependencies"</span>: { <span class="k">"coffee"</span>: <span class="s">"*"</span>, <span class="k">"code-review"</span>: <span class="s">"^always"</span> },
  <span class="k">"scripts"</span>: { <span class="k">"hire"</span>: <span class="s">"mailto:${EMAIL}"</span>, <span class="k">"call"</span>: <span class="s">"<a ${ext(BOOK)}>book-a-call</a>"</span> }  <span class="c">// npm run hire</span>
}</pre></div>`;
    return;
  }
  $('skills').innerHTML = `<div class="wrap"><h2>${t(UI.skillsH)}</h2><p class="intro">${t(UI.skillsIntro)}</p>
    <div class="skills">${SKILLS.map(g => `<div class="skill-group rv"><h3>${t(g.group)}</h3><div class="tags">${g.items.map(i => `<span>${t(i)}</span>`).join('')}</div></div>`).join('')}</div></div>`;
}

/* ---------- contact ---------- */
function renderContact() {
  if (isGame()) return gameContact();
  const inner = isEng()
    ? `<div class="merge-box rv"><span class="big" aria-hidden="true">✓</span><div>
        <h3>${t(UI.mergeH)}</h3><p>${t(UI.mergeP)}</p></div>
        <div class="ctas" style="grid-column:1/-1"><button class="merge-btn" id="merge" type="button">${t(UI.mergeBtn)}</button><a class="btn" ${ext(LINKEDIN)}>LinkedIn</a><a class="btn" ${ext(GITHUB)}>GitHub</a>${cvBtns()}</div></div>`
    : `<div class="deliver rv"><div><h2>${t(UI.contactH)}</h2><p>${t(UI.contactText)}</p>
        <div class="ctas">${contactBtns()}</div></div>
        <div class="ctas" style="flex-direction:column;align-items:stretch">${cvBtns()}<a class="btn" href="mailto:${EMAIL}">${EMAIL}</a></div></div>`;
  $('contact').innerHTML = `<div class="wrap">${inner}</div>`;
  $('foot').innerHTML = footHtml();
  const m = $('merge'); if (m) m.onclick = () => { confetti(); setTimeout(() => { location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Approved: let’s talk')}`; }, reduceMotion.matches ? 0 : 900); };
}

function confetti() {
  if (reduceMotion.matches) return;
  const c = document.createElement('canvas'); c.className = 'confetti'; document.body.appendChild(c);
  const x = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
  const colors = ['#3FB950', '#A371F7', '#2F81F7', '#D29922', '#F2B705'];
  const bits = Array.from({ length: 160 }, () => ({ x: innerWidth / 2, y: innerHeight * .7, vx: (Math.random() - .5) * 16, vy: -Math.random() * 16 - 6, s: Math.random() * 6 + 4, c: colors[Math.floor(Math.random() * colors.length)], r: Math.random() * 6 }));
  let f = 0;
  (function tick() {
    x.clearRect(0, 0, c.width, c.height);
    bits.forEach(b => { b.vy += .45; b.x += b.vx; b.y += b.vy; b.r += .2; x.save(); x.translate(b.x, b.y); x.rotate(b.r); x.fillStyle = b.c; x.fillRect(-b.s / 2, -b.s / 2, b.s, b.s * .6); x.restore(); });
    if (++f < 110) requestAnimationFrame(tick); else c.remove();
  })();
}

/* ---------- ask panel ---------- */
const panel = $('panel'), askBtn = $('ask'), answerEl = $('answer'), qs = $('qs');
let typing = null;
function renderAsk() {
  askBtn.innerHTML = `<i aria-hidden="true"></i><span class="ask-l">${t(UI.ask)}</span><span class="ask-s" aria-hidden="true">${t(UI.askShort)}</span>`;
  askBtn.setAttribute('aria-label', t(UI.ask));
  $('panel-h').textContent = t(UI.ask);
  $('panel-hint').textContent = t(UI.askHint);
  $('close').setAttribute('aria-label', t(UI.close));
  clearInterval(typing); typing = null;
  answerEl.innerHTML = `<p>${t(UI.askHello)}</p>`;
  qs.innerHTML = '';
  QA.forEach(item => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'q'; b.textContent = t(item.q);
    b.onclick = () => answer(item, b); qs.appendChild(b);
  });
}
function setPanel(open) { panel.hidden = !open; askBtn.setAttribute('aria-expanded', String(open)); if (open) qs.querySelector('.q')?.focus(); }
function answer(item, btn) {
  if (typing) return;
  btn.classList.add('seen');
  answerEl.innerHTML = `<p class="aq"></p><p class="typing"></p>`;
  answerEl.querySelector('.aq').textContent = t(item.q);
  const m = answerEl.querySelector('.typing'), text = t(item.a);
  const done = () => { clearInterval(typing); typing = null; m.textContent = text; m.classList.remove('typing'); setTimeout(() => jump(isGame() && item.game ? item.game : item.target), 400); };
  if (reduceMotion.matches) return done();
  let i = 0; typing = setInterval(() => { i += 3; m.textContent = text.slice(0, i); if (i >= text.length) done(); }, 16);
}
function jump(id) {
  const el = $(id); if (!el) return;
  const co = el.closest('.company'); if (co && collapsed[co.id.slice(3)]) setCollapsed(co.id.slice(3), false);
  if (el.tagName === 'DETAILS') el.open = true;
  const card = el.closest('.card'); const det = card?.querySelector('details'); if (det) det.open = true;
  const scope = el.closest('[data-scope]'); if (scope && el.hidden) { const id = scope.dataset.scope; filters[id] = 'all'; applyFilter(id); }
  el.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });
  el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
}

/* ---------- motion ---------- */
let io = null;
function observe() {
  io?.disconnect();
  io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    if (e.target.id === 'track') setTimeout(() => moveTruck(nowIndex()), 200);
    e.target.querySelectorAll?.('[data-count]').forEach(countUp);
    if (e.target.matches('[data-count]')) countUp(e.target);
    io.unobserve(e.target);
  }), { threshold: .15 });
  document.querySelectorAll('.rv').forEach(el => io.observe(el));
}
// The real number always stays in the page text (agents and screen readers read it);
// the count-up is drawn by CSS on top, so nobody ever reads a half-counted value.
let countOk = null;
function canCount() {
  if (countOk !== null) return countOk;
  try { CSS.registerProperty({ name: '--cv', syntax: '<integer>', inherits: false, initialValue: '0' }); countOk = true; }
  catch (e) { countOk = e && e.name === 'InvalidModificationError'; }
  return countOk;
}
function countUp(el) {
  if (el.dataset.done) return; el.dataset.done = '1';
  if (reduceMotion.matches || !canCount()) return;
  el.style.setProperty('--target', el.dataset.count);
  el.classList.add('counting');
  el.addEventListener('animationend', () => el.classList.remove('counting'), { once: true });
}

/* ---------- state ---------- */
function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === Lang.AR ? 'rtl' : 'ltr';
  syncHead();
  document.documentElement.dataset.view = view;
  document.querySelector('.skip').textContent = t(UI.skip);
  renderMoved(); renderBar(); renderModes(); renderHero(); renderAbout(); renderRoute(); renderWork(); renderSide(); renderArcade(); renderFun(); renderSkills(); renderLife(); renderContact(); renderAsk();
  observe();
}
const HEAD = {
  en: { url: 'https://bassamzakaria.vercel.app/', title: 'Bassam Zakaria · Senior Software Engineer, Squad Lead, Full-Stack & Product Engineer', desc: 'Senior software engineer and squad lead, full-stack and product engineer in Cairo. 9+ years building products across web, back-end, mobile and cloud, working directly with clients.' },
  ar: { url: 'https://bassamzakaria.vercel.app/?lang=ar', title: 'بسام زكريا · مهندس برمجيات أول وقائد فريق ومهندس Full-Stack ومهندس منتج', desc: 'بسام زكريا، مهندس برمجيات أول وقائد فريق ومهندس Full-Stack ومهندس منتج في القاهرة، يبني منتجات للويب والخلفية والموبايل والسحابة، ويعمل مباشرة مع العملاء. خبرة تزيد على 9 سنوات.' },
};
function syncHead() {
  const h = HEAD[lang] || HEAD.en;
  document.title = h.title;
  const set = (sel, attr, val) => { const el = document.querySelector(sel); if (el) el.setAttribute(attr, val); };
  set('link[rel="canonical"]', 'href', h.url);
  set('meta[name="description"]', 'content', h.desc);
  set('meta[property="og:url"]', 'content', h.url);
  set('meta[property="og:title"]', 'content', h.title);
}
function syncUrl() {
  const u = new URL(location.href);
  lang === Lang.AR ? u.searchParams.set('lang', 'ar') : u.searchParams.delete('lang');
  view === View.RECRUITER ? u.searchParams.delete('view') : u.searchParams.set('view', view);
  try { history.replaceState(null, '', u); } catch { /* sandboxed preview */ }
}
function theme() { return document.documentElement.dataset.theme === Theme.DARK ? Theme.DARK : Theme.LIGHT; }
function setTheme(th) { document.documentElement.dataset.theme = th; store.set('theme', th); renderBar(); }
function setView(v) { if (v === view) return; view = v; store.set('view', v); syncUrl(); render(); }
function setLang(l) { lang = l; store.set('lang', l); syncUrl(); render(); }

const params = new URLSearchParams(location.search);
lang = params.get('lang') === 'ar' ? Lang.AR : params.has('lang') ? Lang.EN : (store.get('lang') === 'ar' ? Lang.AR : Lang.EN);
view = Object.values(View).includes(params.get('view')) ? params.get('view') : View.RECRUITER;
askBtn.onclick = () => setPanel(panel.hidden);
$('close').onclick = () => { setPanel(false); askBtn.focus(); };
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { setPanel(false); askBtn.focus(); } });
addEventListener('resize', () => { const tr = $('track'); if (tr?.classList.contains('in')) moveTruck([...tr.querySelectorAll('.stop')].findIndex(s => s.classList.contains('on'))); });
render();
