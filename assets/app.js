const Lang = Object.freeze({ EN: 'en', AR: 'ar' });
const View = Object.freeze({ RECRUITER: 'recruiter', ENGINEER: 'engineer', GAME: 'game' });
const Theme = Object.freeze({ LIGHT: 'light', DARK: 'dark' });

const UI = {
  skip: { en: 'Skip to work', ar: 'انتقل إلى الخبرة' },
  kicker: { en: 'Cairo · On-site · Remote · Relocation', ar: 'القاهرة · حضوري · عن بُعد · انتقال' },
  photoAlt: { en: 'Photo of Bassam Zakaria', ar: 'صورة بسام زكريا' },
  playVideo: { en: 'Play video', ar: 'تشغيل الفيديو' },
  name: { en: 'Bassam Zakaria', ar: 'بسام زكريا' },
  role: { en: 'Senior Software Engineer & Squad Lead · Full-Stack Developer (Frontend & Backend)', ar: 'مهندس برمجيات أول وقائد فريق · مطوّر Full-Stack (واجهات وخلفية)' },
  seekingK: { en: 'Looking for', ar: 'أبحث عن' },
  seeking: { en: 'Senior, Staff or Lead engineering roles, including Product Engineer and Forward Deployed Engineer.', ar: 'أدوار هندسية بمستوى Senior أو Staff أو قيادية، ومنها Product Engineer وForward Deployed Engineer.' },
  pitch: { en: 'I build web and mobile products and lead the teams that ship them. 9+ years, from the systems behind Hollywood’s localization to a real-estate platform that runs three developer brands from one codebase. Today I lead a squad at Minly.', ar: 'أبني منتجات الويب والموبايل وأقود الفرق التي تطلقها. أكثر من 9 سنوات، من الأنظمة التي تدير ترجمة أعمال هوليوود إلى منصة عقارية تخدم ثلاث علامات من قاعدة كود واحدة. أقود اليوم فريقاً في Minly.' },
  langBtn: { en: 'عربي', ar: 'English' },
  views: { [View.RECRUITER]: { en: 'Recruiter', ar: 'التوظيف' }, [View.ENGINEER]: { en: 'Engineer', ar: 'المهندسون' }, [View.GAME]: { en: 'Game', ar: 'اللعبة' } },
  themeToDark: { en: 'Switch to dark theme', ar: 'التبديل إلى الوضع الداكن' },
  themeToLight: { en: 'Switch to light theme', ar: 'التبديل إلى الوضع الفاتح' },
  viewLabel: { en: 'Choose a view', ar: 'اختر طريقة العرض' },
  viewBtn: { en: 'View', ar: 'العرض' },
  viewNotes: { [View.RECRUITER]: { en: 'The clear, quick version', ar: 'النسخة الواضحة والسريعة' }, [View.ENGINEER]: { en: 'PRs, pipelines and commits', ar: 'طلبات الدمج وخطوط الإنتاج' }, [View.GAME]: { en: 'Just for fun: play my career', ar: 'للمتعة فقط: العب مسيرتي' } },
  menu: { en: 'Sections', ar: 'الأقسام' },
  modesH: { en: 'Three ways to read this page', ar: 'ثلاث طرق لقراءة هذه الصفحة' },
  viewIcons: { recruiter: '📦', engineer: '⌨️', game: '🎮' },
  nav: { about: { en: 'About', ar: 'عنّي' }, route: { en: 'Career', ar: 'المسيرة' }, work: { en: 'Work', ar: 'الخبرة' }, infra: { en: 'Infra', ar: 'البنية التحتية' }, side: { en: 'Side projects', ar: 'مشاريع جانبية' }, skills: { en: 'Skills', ar: 'المهارات' }, contact: { en: 'Contact', ar: 'تواصل' } },
  navEng: { about: { en: 'README', ar: 'README' }, route: { en: 'Pipeline', ar: 'خط الإنتاج' }, work: { en: 'Pull requests', ar: 'طلبات الدمج' }, infra: { en: 'infra/', ar: 'infra/' }, side: { en: 'Repos', ar: 'المستودعات' }, skills: { en: 'package.json', ar: 'package.json' }, contact: { en: 'Merge', ar: 'الدمج' } },
  email: { en: 'Email me', ar: 'راسلني' },
  book: { en: 'Book a call', ar: 'احجز مكالمة' },
  cv: { en: 'Download CV', ar: 'تحميل السيرة الذاتية' },
  cvShort: { en: 'CV (1 page)', ar: 'السيرة الذاتية (صفحة)' },
  cvLong: { en: 'Detailed CV (2 pages)', ar: 'السيرة المفصّلة (صفحتان)' },
  label: { en: 'Shipping label', ar: 'ملصق الشحنة' },
  tracking: { en: 'Tracking no.', ar: 'رقم التتبع' },
  from: { en: 'From', ar: 'من' }, fromV: { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' },
  now: { en: 'Currently at', ar: 'حالياً في' }, nowV: { en: 'Minly, leading a squad', ar: 'Minly، أقود فريقاً' },
  to: { en: 'Can ship to', ar: 'يمكن الشحن إلى' }, toV: { en: 'Full-time: on-site or hybrid in Cairo or Alexandria, remote, or with relocation (Gulf, EU, beyond). Part-time and freelance too. EU Blue Card eligible.', ar: 'دوام كامل: حضوري أو هجين في القاهرة أو الإسكندرية، أو عن بُعد، أو مع الانتقال (الخليج وأوروبا وغيرهما). ودوام جزئي وعمل مستقل أيضاً. مؤهل للبطاقة الزرقاء الأوروبية.' },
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
  projectsAt: { en: 'Projects', ar: 'المشاريع' },
  details: { en: 'Details', ar: 'التفاصيل' },
  showAll: { en: 'Show all {n} projects', ar: 'اعرض كل المشاريع ({n})' },
  showFewer: { en: 'Show fewer', ar: 'اعرض أقل' },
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
  infraH: { en: 'Infrastructure and DevOps', ar: 'البنية التحتية وDevOps' },
  infraIntro: { en: 'How the systems I work on run in the cloud and ship to production. Pick a system; the dot follows a request all the way there and back.', ar: 'كيف تعمل الأنظمة التي أعمل عليها في السحابة وكيف تُنشر. اختر نظاماً، والنقطة تتبع الطلب ذهاباً وإياباً.' },
  infraHEng: { en: 'infra/', ar: 'infra/' },
  infraIntroEng: { en: 'The infrastructure behind the PRs above. Pick a file; the dot is a request doing a round trip.', ar: 'البنية التحتية خلف طلبات الدمج أعلاه. اختر ملفاً، والنقطة طلب يقوم برحلة كاملة.' },
  noteLabel: { en: 'Note', ar: 'ملاحظة' },
  myPart: { en: 'My part', ar: 'دوري' },
  mineChip: { en: 'Mine end to end', ar: 'من عملي بالكامل' },
  teamChip: { en: 'Team system', ar: 'نظام فريق' },
  howItWorks: { en: 'How it works', ar: 'كيف يعمل' },
  scrollHint: { en: 'Scroll sideways to see the whole diagram.', ar: 'مرّر أفقياً لرؤية المخطط كاملاً.' },
  legend: { edge: { en: 'Network & security', ar: 'الشبكة والأمان' }, compute: { en: 'Compute', ar: 'الحوسبة' }, data: { en: 'Data & queues', ar: 'البيانات والطوابير' }, ext: { en: 'People & outside systems', ar: 'المستخدمون والأنظمة الخارجية' } },
  sideH: { en: 'Side projects', ar: 'مشاريع جانبية' },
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
  hireFor: { en: 'Hire me for', ar: 'وظّفني في' },
  ask: { en: 'Ask me about my work', ar: 'اسألني عن عملي' },
  askShort: { en: 'Ask me', ar: 'اسألني' },
  askHint: { en: 'Pick a question; the page jumps to where it happened.', ar: 'اختر سؤالاً وستنتقل الصفحة إلى مكانه.' },
  askHello: { en: 'Hi! I’m a scripted guide to Bassam’s work. What would you like to know?', ar: 'مرحباً! أنا دليل مُعدّ مسبقاً لأعمال بسام. ماذا تريد أن تعرف؟' },
  close: { en: 'Close', ar: 'إغلاق' },
  flow: {
    fan: { en: 'Fan sends a message', ar: 'معجب يرسل رسالة' }, api: { en: 'WebSocket API', ar: 'واجهة WebSocket' },
    lambda: { en: 'Moderation Lambda', ar: 'Lambda الإشراف' }, model: { en: 'GPT + AR/EN model', ar: 'GPT + نموذج عربي/إنجليزي' },
    admin: { en: 'Admin reviews flag', ar: 'مشرف يراجع' }, decide: { en: 'Allow or block', ar: 'سماح أو حظر' },
    room: { en: 'Chat room', ar: 'غرفة المحادثة' }, learns: { en: 'learns from the decision', ar: 'يتعلم من القرار' },
  },
};

let lang = Lang.EN;
let view = View.RECRUITER;
const filters = {};
const expanded = {};
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const t = v => (v == null ? '' : typeof v === 'string' ? v : v[lang] ?? v.en);
const ext = href => `href="${href}" target="_blank" rel="noopener"`;
const $ = id => document.getElementById(id);
const isEng = () => view === View.ENGINEER;
const isGame = () => view === View.GAME;
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };

const LOGO = '<svg class="logo" viewBox="0 0 30 30" aria-hidden="true"><rect x="2" y="5" width="26" height="22" rx="3" fill="#F2B705" stroke="#13203A" stroke-width="2"/><path d="M2 12h26" stroke="#13203A" stroke-width="2"/><rect x="12" y="5" width="6" height="7" fill="#13203A"/></svg>';
const TRUCK = '<svg viewBox="0 0 46 40" aria-hidden="true"><rect x="2" y="8" width="26" height="20" rx="3" fill="#F2B705" stroke="#13203A" stroke-width="2"/><path d="M28 14h8l7 7v7H28z" fill="#E8ECF2" stroke="#13203A" stroke-width="2" stroke-linejoin="round"/><circle cx="11" cy="31" r="4" fill="#13203A"/><circle cx="35" cy="31" r="4" fill="#13203A"/><path d="M8 14h10" stroke="#13203A" stroke-width="2"/></svg>';

/* ---------- bar ---------- */
const NAV_KEYS = ['about', 'route', 'work', 'infra', 'side', 'contact'];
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

const footHtml = () => `<div class="wrap"><nav class="hire" aria-label="${t(UI.hireFor)}"><b>${t(UI.hireFor)}:</b> ${HIRE_LINKS.map(l => `<a href="${l.href}">${t(l.label)}</a>`).join('')}</nav><p>© Bassam Zakaria · ${t(UI.footer)}</p></div>`;

/* ---------- why gamification (all views) ---------- */
function renderFun() {
  const h = isGame() ? GAMIFY.hGame : isEng() ? GAMIFY.hEng : GAMIFY.h;
  const used = GAMIFY.used.map(u => {
    const action = u.view
      ? (isGame() ? `<span class="fun-now">▶ ${t(GAMIFY.playing)}</span>` : `<button class="btn primary" type="button" data-mode="game">🎮 ${t(GAMIFY.tryGame)}</button>`)
      : `<a class="btn" href="#${u.target}" data-jump="${u.target}">${t(GAMIFY.open)}</a>`;
    return `<div class="fun-used rv"><h4>${t(u.h)}</h4><p>${t(u.p)}</p>${action}</div>`;
  }).join('');
  $('fun').innerHTML = `<div class="wrap">
    <h2${isGame() ? ' class="pix"' : ''}>${t(h)}</h2>
    <p class="intro fun-intro">${t(GAMIFY.intro)}</p>
    <div class="fun-ideas">${GAMIFY.ideas.map(x => `<div class="fun-idea rv"><span class="fi" aria-hidden="true">${x.icon}</span><h3>${t(x.h)}</h3><p>${t(x.p)}</p></div>`).join('')}</div>
    <h3 class="fun-sub">${t(GAMIFY.usedH)}</h3>
    <div class="fun-uses">${used}</div>
    <p class="fun-outro">${t(GAMIFY.outro)}</p>
  </div>`;
  $('fun').querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { setView(b.dataset.mode); scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' }); });
  $('fun').querySelectorAll('[data-jump]').forEach(a => a.onclick = e => { e.preventDefault(); jump(a.dataset.jump); });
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

/* ---------- view switcher (top of page) ---------- */
function renderModes() {
  $('modes').innerHTML = `<div class="modes" role="group" aria-label="${t(UI.modesH)}">
    <span class="modes-h">${t(UI.modesH)}</span>
    <div class="modes-row">${Object.values(View).map(v => `<button type="button" class="mode" data-mode="${v}" aria-pressed="${v === view}" aria-label="${t(UI.views[v])}: ${t(UI.viewNotes[v])}">
      <span class="mi" aria-hidden="true">${UI.viewIcons[v]}</span>
      <span class="mt"><b>${t(UI.views[v])}</b><small>${t(UI.viewNotes[v])}</small></span></button>`).join('')}</div>
  </div>`;
  $('modes').querySelectorAll('[data-mode]').forEach(b => b.onclick = () => setView(b.dataset.mode));
}

/* ---------- hero ---------- */
const cvBtns = () => `<a class="btn" href="${CV_SHORT}" download>${t(UI.cvShort)}</a><a class="btn" href="${CV_LONG}" download>${t(UI.cvLong)}</a>`;
const contactBtns = () => `<a class="btn primary" href="mailto:${EMAIL}">${t(UI.email)}</a><a class="btn" ${ext(BOOK)}>📅 ${t(UI.book)}</a><a class="btn" ${ext(LINKEDIN)}>LinkedIn</a><a class="btn" ${ext(GITHUB)}>GitHub</a>`;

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
        <div class="head"><span>${t(UI.label)}</span><span>BZ-2017-CAI</span></div>
        <div class="label-top"><img class="label-photo" src="assets/bassam.jpg" alt="${t(UI.photoAlt)}" width="104" height="104"><div class="barcode" aria-hidden="true"></div></div>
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
  const past = [...COMPANIES].reverse().map(c => ({ id: c.id, kind: c.kind, name: c.org, when: c.when, label: isEng() ? UI.stage[c.id] : c.stop }));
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
        <span class="st">${t(s.label)}</span><span class="sn">${t(s.name)}</span><span class="sw">${t(s.when)}</span>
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
const linkList = links => (links || []).map(l => `<a ${ext(l.href)}>${t(l.label)}</a>`).join('');

function flowDiagram() {
  const f = UI.flow;
  const n = (x, y, label) => `<g class="n"><rect x="${x}" y="${y}" width="132" height="40" rx="9"/><text x="${x + 66}" y="${y + 24}" text-anchor="middle">${t(label)}</text></g>`;
  return `<div class="flowd" role="img" aria-label="${t(f.fan)} → ${t(f.api)} → ${t(f.lambda)} → ${t(f.model)} → ${t(f.admin)} → ${t(f.decide)} → ${t(f.room)}">
    <svg viewBox="0 0 640 200" direction="ltr">
      <path id="fp" class="e" d="M146 40 H170 M302 40 H326 M458 40 H482 M548 60 V130 M482 150 H458 M326 150 H302 M170 150 H80 V60"/>
      <path class="e" d="M392 130 C392 110 392 85 392 60" style="stroke:var(--signal)"/>
      <text x="400" y="100" style="font-size:11px;fill:var(--muted)">${t(f.learns)}</text>
      ${n(14, 20, f.fan)}${n(170, 20, f.api)}${n(326, 20, f.lambda)}${n(482, 20, f.model)}
      ${n(482, 130, f.admin)}${n(326, 130, f.decide)}${n(170, 130, f.room)}
      <circle class="pkt" r="6"><animateMotion dur="7s" repeatCount="indefinite" path="M80 40 H548 V150 H80 Z"/></circle>
    </svg></div>`;
}

function cardRecruiter(p, c) {
  const code = p.private ? `<span class="private">${t(UI.private)}</span>` : '';
  const extra = c && c.featured && !c.featured.includes(p.id) ? ' data-extra' : '';
  const flat = !p.videos && !p.flow && p.points.length <= 1;
  const body = `${videoList(p.videos)}
      ${p.flow ? flowDiagram() : ''}
      ${p.points.length ? (flat ? `<p class="point">${t(p.points[0])}</p>` : `<ul>${p.points.map(x => `<li>${t(x)}</li>`).join('')}</ul>`) : ''}
      <p class="stack">${p.stack}</p>
      <div class="links">${linkList(p.links)}${code}</div>`;
  return `<div class="card rv${p.flow ? ' wide' : ''}" id="p-${p.id}" data-cats="${p.cats.join(' ')}"${extra}>
    <div class="top">
      <span class="impact">${t(p.impact)}</span>
      <h4>${t(p.name)}</h4>
      <p class="tag">${t(p.tagline)}</p>
      <p class="myrole">${t(p.role)}</p>
    </div>
    ${flat ? `<div class="body flat">${body}</div>` : `<details><summary>${t(UI.details)}</summary><div class="body">${body}</div></details>`}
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
  const open = expanded[id] || cur !== 'all';
  document.querySelectorAll(`[data-scope="${id}"] [data-cats]`).forEach(el => { el.hidden = (cur !== 'all' && !el.dataset.cats.split(' ').includes(cur)) || (!open && el.hasAttribute('data-extra')); });
  document.querySelectorAll(`[data-more="${id}"]`).forEach(b => {
    const co = COMPANIES.find(x => x.id === id);
    b.parentElement.hidden = cur !== 'all';
    b.textContent = expanded[id] ? t(UI.showFewer) : t(UI.showAll).replace('{n}', co.projects.length);
    b.setAttribute('aria-expanded', String(!!expanded[id]));
  });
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
      </div>
    </div>
    <div data-scope="${c.id}">
      ${filterBar(c.id, c.projects)}
      <div class="grid">${c.projects.map(p => cardRecruiter(p, c)).join('')}</div>
      ${c.featured ? `<div class="more-row"><button class="btn more" type="button" data-more="${c.id}" aria-expanded="false"></button></div>` : ''}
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
      </div>
      <div class="pr-body">
        <div data-scope="${c.id}">
          <p class="pr-desc">${t(c.about)}</p>
          <div class="links" style="margin-bottom:14px">${linkList(c.links)}</div>
          ${c.videos ? `<div class="co-videos">${videoList(c.videos)}</div>` : ''}
          ${filterBar(c.id, c.projects)}
          <div class="commits">${c.projects.map(p => commitRow(p)).join('')}</div>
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
  $('work').querySelectorAll('[data-more]').forEach(b => b.onclick = () => {
    const id = b.dataset.more; expanded[id] = !expanded[id]; applyFilter(id);
    if (!expanded[id]) $('co-' + id)?.querySelector('.grid')?.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });
    observe();
  });
  COMPANIES.forEach(c => applyFilter(c.id));
}

/* ---------- infrastructure ---------- */
let infraSel = INFRA[0].id;
const CW = 150, RH = 104, NW = 132, NH = 54, PADX = 80, PADY = 86;
const px = ([x, y]) => [PADX + x * CW, PADY + y * RH];
function trimSeg(a, b, atStart) {
  const [x1, y1] = a, [x2, y2] = b, horiz = Math.abs(x2 - x1) >= Math.abs(y2 - y1);
  const d = horiz ? NW / 2 + (atStart ? 0 : 3) : NH / 2 + (atStart ? 0 : 3);
  const sx = Math.sign(x2 - x1), sy = Math.sign(y2 - y1);
  return atStart ? (horiz ? [x1 + sx * d, y1] : [x1, y1 + sy * d]) : (horiz ? [x2 - sx * d, y2] : [x2, y2 - sy * d]);
}
function infraSvg(sys) {
  const pos = Object.fromEntries(sys.nodes.map(n => [n[0], [n[1], n[2]]]));
  const maxX = Math.max(...sys.nodes.map(n => n[1])), maxY = Math.max(...sys.nodes.map(n => n[2]));
  const W = PADX * 2 + maxX * CW, H = PADY + maxY * RH + 46;
  const pt = v => px(typeof v === 'string' ? pos[v] : v);
  const segLen = ([a, b]) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const edges = sys.edges.map(([a, b, o = {}]) => {
    const A = pos[a], B = pos[b];
    const via = o.via || (A[0] !== B[0] && A[1] !== B[1] ? [[B[0], A[1]]] : []);
    const pts = [A, ...via, B].map(p => px(p));
    pts[0] = trimSeg(pts[0], pts[1], true);
    pts[pts.length - 1] = trimSeg(pts[pts.length - 2], pts[pts.length - 1], false);
    const d = 'M' + pts.map(p => p.join(' ')).join(' L');
    let lab = '';
    if (o.label) {
      const segs = pts.slice(1).map((p, i) => [pts[i], p]);
      const [s1, s2] = segs.reduce((m, sg) => (segLen(sg) > segLen(m) ? sg : m));
      const mx = (s1[0] + s2[0]) / 2, my = (s1[1] + s2[1]) / 2, vert = s1[0] === s2[0];
      lab = `<text class="el" x="${vert ? mx + 8 : mx}" y="${vert ? my + 4 : my - 7}" text-anchor="${vert ? 'start' : 'middle'}">${t(o.label)}</text>`;
    }
    return `<path class="ed${o.dash ? ' dash' : ''}${o.learn ? ' learn' : ''}" d="${d}" marker-end="url(#ia-${sys.id})"/>${lab}`;
  }).join('');
  const lanes = (sys.lanes || []).map(l => `<text class="lane" x="${PADX - NW / 2}" y="${px([0, l.y])[1] - NH / 2 - 9}">${t(l.label)}</text>`).join('');
  const nodes = sys.nodes.map(([id, x, y, kind, title, sub]) => {
    const [cx, cy] = px([x, y]);
    return `<g class="nd k-${kind}"><rect x="${cx - NW / 2}" y="${cy - NH / 2}" width="${NW}" height="${NH}" rx="10"/><text class="nt" x="${cx}" y="${cy - 4}" text-anchor="middle">${title}</text><text class="ns" x="${cx}" y="${cy + 14}" text-anchor="middle">${t(sub)}</text></g>`;
  }).join('');
  const fpts = sys.flow.map(pt);
  const len = fpts.slice(1).reduce((sum, p, i) => sum + segLen([fpts[i], p]), 0);
  const fpath = 'M' + fpts.map(p => p.join(' ')).join(' L');
  const pkt = reduceMotion.matches ? '' : `<circle class="pkt" r="7"><animateMotion dur="${(len / 150).toFixed(1)}s" repeatCount="indefinite" path="${fpath}"/></circle>`;
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" role="img" aria-label="${t(sys.title)}" direction="ltr">
    <defs><marker id="ia-${sys.id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" class="ah"/></marker></defs>
    ${lanes}${edges}${nodes}${pkt}</svg>`;
}
const tabName = s => t(s.title).split(/[:(]/)[0].trim();
function renderInfra() {
  const sys = INFRA.find(s => s.id === infraSel) || INFRA[0];
  const tabs = INFRA.map(s => `<button type="button" role="tab" id="tab-${s.id}" aria-selected="${s.id === sys.id}" aria-controls="infra-panel" tabindex="${s.id === sys.id ? 0 : -1}" data-infra="${s.id}">${isEng() ? `<span class="mono">${s.file}</span>` : tabName(s)}</button>`).join('');
  const legend = Object.entries(UI.legend).map(([k, v]) => `<span><i class="sw k-${k}"></i>${t(v)}</span>`).join('');
  const note = isEng()
    ? `<div class="note eng"><b>&gt; [!NOTE]</b><p>${t(INFRA_NOTE)}</p></div>`
    : `<div class="note"><b>${t(UI.noteLabel)}</b><p>${t(INFRA_NOTE)}</p></div>`;
  const plan = isEng() ? `<p class="plan mono"><span class="p">$</span> terraform plan · <span class="okc">Plan: ${sys.nodes.length} to add, 0 to change, 0 to destroy.</span></p>` : '';
  $('infra').innerHTML = `<div class="wrap">
    <h2${isGame() ? ' class="pix"' : ''}>${t(isGame() ? GUI.infraH : isEng() ? UI.infraHEng : UI.infraH)}</h2>
    <p class="intro">${t(isGame() ? GUI.infraIntro : isEng() ? UI.infraIntroEng : UI.infraIntro)}</p>
    ${note}
    <div class="itabs" role="tablist" aria-label="${t(UI.infraH)}">${tabs}</div>
    <div class="ipanel" id="infra-panel" role="tabpanel" aria-labelledby="tab-${sys.id}">
      <div class="chips"><span class="chip ${sys.mine ? 'now' : 'done'}">${t(sys.mine ? UI.mineChip : UI.teamChip)}</span></div>
      <h3>${t(sys.title)}</h3>
      <p class="isum">${t(sys.summary)}</p>
      ${plan}
      <div class="ifig" tabindex="0" aria-label="${t(UI.scrollHint)}">${infraSvg(sys)}</div>
      <div class="ilegend">${legend}</div>
      <div class="icols">
        <div><h4>${t(UI.howItWorks)}</h4><ul>${sys.points.map(p => `<li>${t(p)}</li>`).join('')}</ul></div>
        <div><div class="mypart"><b>${t(UI.myPart)}</b><p>${t(sys.part)}</p></div>
          <p class="stack">${sys.stack}</p><div class="links">${linkList(sys.links)}</div></div>
      </div>
    </div>
  </div>`;
  const btns = [...$('infra').querySelectorAll('[data-infra]')];
  btns.forEach((b, i) => {
    b.onclick = () => { infraSel = b.dataset.infra; renderInfra(); $('tab-' + infraSel).focus(); };
    b.onkeydown = e => {
      const dir = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!dir) return;
      const step = lang === Lang.AR ? -dir : dir;
      btns[(i + step + btns.length) % btns.length].click(); e.preventDefault();
    };
  });
}

/* ---------- side projects ---------- */
function renderSide() {
  if (isGame()) return gameSide();
  const codeLink = p => p.private ? `<span class="private">${t(UI.private)}</span>` : `<a ${ext(`${GITHUB}/${p.repo}`)}>${t(UI.viewCode)}</a>`;
  const live = p => p.live ? `<a ${ext(p.live)}>${t(UI.liveSite)}</a>` : '';
  const body = isEng()
    ? `<div class="commits rv">${SIDE.map(p => commitRow({ ...p, impact: { en: p.stack, ar: p.stack }, private: false }, live(p) + codeLink(p))).join('')}</div>`
    : `<div class="grid">${SIDE.map(p => `<div class="card rv" id="p-${p.id}">
        <div class="top"><h3 class="card-h">${t(p.name)}</h3><p class="tag">${t(p.tagline)}</p></div>
        <details><summary>${t(UI.details)}</summary><div class="body">
          ${p.points.length ? `<ul>${p.points.map(x => `<li>${t(x)}</li>`).join('')}</ul>` : ''}
          <p class="stack">${p.stack}</p><div class="links">${live(p)}${codeLink(p)}</div>
        </div></details></div>`).join('')}</div>`;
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
  const done = () => { clearInterval(typing); typing = null; m.textContent = text; m.classList.remove('typing'); setTimeout(() => jump(item.target), 400); };
  if (reduceMotion.matches) return done();
  let i = 0; typing = setInterval(() => { i += 3; m.textContent = text.slice(0, i); if (i >= text.length) done(); }, 16);
}
function jump(id) {
  const el = $(id); if (!el) return;
  if (el.tagName === 'DETAILS') el.open = true;
  const card = el.closest('.card'); const det = card?.querySelector('details'); if (det) det.open = true;
  const scope = el.closest('[data-scope]'); if (scope && el.hidden) { const id = scope.dataset.scope; filters[id] = 'all'; if (el.hasAttribute('data-extra')) expanded[id] = true; applyFilter(id); }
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
  renderBar(); renderModes(); renderHero(); renderAbout(); renderRoute(); renderWork(); renderInfra(); renderSide(); renderArcade(); renderFun(); renderSkills(); renderLife(); renderContact(); renderAsk();
  observe();
}
const HEAD = {
  en: { url: 'https://bassamzakaria.github.io/', title: 'Bassam Zakaria · Senior React & Node.js Engineer, Squad Lead', desc: 'Bassam Zakaria, senior React, Next.js and Node.js engineer and squad lead in Cairo. 9+ years in web, mobile, media software and ERP. Open to on-site, hybrid and remote roles.' },
  ar: { url: 'https://bassamzakaria.github.io/?lang=ar', title: 'بسام زكريا · مهندس برمجيات أول وقائد فريق', desc: 'بسام زكريا، مهندس برمجيات أول وقائد فريق في القاهرة، بخبرة تزيد على 9 سنوات في بناء منتجات الويب والموبايل باستخدام React وNext.js وReact Native وNestJS.' },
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
