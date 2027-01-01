const SlideKind = Object.freeze({ TITLE: 'title', NUMBERS: 'numbers', ABOUT: 'about', HOW: 'how', COMPANY: 'company', GROUP: 'group', SIDE: 'side', SKILLS: 'skills', ARCADE: 'arcade', LIFE: 'life', NEXT: 'next' });

const SUI = {
  deck: { en: 'Career slideshow', ar: 'عرض المسيرة' },
  slide: { en: 'slide', ar: 'شريحة' },
  of: { en: '{i} of {n}', ar: '{i} من {n}' },
  prev: { en: 'Previous slide', ar: 'الشريحة السابقة' },
  next: { en: 'Next slide', ar: 'الشريحة التالية' },
  play: { en: 'Play slideshow', ar: 'تشغيل العرض' },
  pause: { en: 'Pause slideshow', ar: 'إيقاف العرض' },
  full: { en: 'Full screen', ar: 'ملء الشاشة' },
  chapters: { en: 'Chapters', ar: 'الفصول' },
  start: { en: 'Start the story', ar: 'ابدأ القصة' },
  keys: { en: 'Use the arrow keys, swipe, or press play.', ar: 'استخدم الأسهم أو اسحب أو اضغط تشغيل.' },
  intro: { en: 'Intro', ar: 'البداية' },
  about: { en: 'About', ar: 'عنّي' },
  work: { en: 'Projects', ar: 'المشاريع' },
  skills: { en: 'Skills', ar: 'المهارات' },
  arcade: { en: 'Arcade', ar: 'الألعاب' },
  life: { en: 'Life', ar: 'الحياة' },
  nextCh: { en: 'Next', ar: 'التالي' },
  numbersH: { en: 'The short version, in numbers', ar: 'النسخة المختصرة، بالأرقام' },
  close: { en: 'Close', ar: 'إغلاق' },
  nextH: { en: 'Next chapter: your team', ar: 'الفصل التالي: فريقك' },
  sep: { en: ', ', ar: '، ' },
};

const TONE = { aast: '#7BD389', pixelogic: '#F5B83D', crossworkers: '#5AB8FF', minly: '#FF5C8A' };
const AUTOPLAY_MS = 9000;
const narrow = matchMedia('(max-width: 640px)');

let slides = [];
let cur = 0;
let curId = '';
let playing = false;
let autoTimer = null;

const allProjects = () => [...COMPANIES.flatMap(c => c.projects), ...SIDE];
const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);

const tile = p => `<button type="button" class="tile${p.highlight ? ' hl' : ''}" id="p-${p.id}" data-open="${p.id}" aria-haspopup="dialog">
  ${p.impact ? `<span class="t-impact">${t(p.impact)}</span>` : ''}<b class="t-name">${t(p.name)}</b><span class="t-tag">${t(p.tagline)}</span></button>`;
const tiles = list => `<div class="tiles">${list.map(tile).join('')}</div>`;
const heading = (text, ch) => `${ch ? `<p class="s-ch">${ch}</p>` : ''}<h2 class="s-h" tabindex="-1">${text}</h2>`;
const ghost = text => `<span class="s-ghost" aria-hidden="true">${text}</span>`;

function titleSlide() {
  return `<div class="s-grid s-title">
    <div class="s-main">
      <p class="s-ch">${t(UI.kicker)}</p>
      <h1 class="s-h s-name" tabindex="-1">${t(UI.name)}</h1>
      <p class="s-role">${t(UI.role)}</p>
      <p class="s-lead">${t(UI.seeking)}</p>
      <div class="ctas"><button type="button" class="btn primary" data-go="1">${t(SUI.start)}</button><a class="btn" href="mailto:${EMAIL}">${t(UI.email)}</a><a class="btn" href="${CV_SHORT}" download>${t(UI.cv)}</a></div>
      <p class="s-keys">${t(SUI.keys)}</p>
    </div>
    <figure class="s-portrait"><img src="assets/bassam.jpg" alt="${t(UI.photoAlt)}" width="520" height="520"></figure>
  </div>`;
}

function numbersSlide() {
  return `${heading(t(SUI.numbersH))}
    <div class="s-stats">${STATS.map(s => `<div class="s-stat"><b data-count="${s.n}" data-prefix="${s.prefix || ''}" data-suffix="${s.suffix}">${s.prefix || ''}${s.n}${s.suffix}</b><span>${t(s.label)}</span></div>`).join('')}</div>
    <p class="s-lead s-pitch">${t(UI.pitch)}</p>`;
}

function aboutSlide() {
  const [lead, ...rest] = ABOUT.paras;
  return `<div class="s-grid">
    <div class="s-main">${heading(t(ABOUT.h))}<p class="s-lead">${t(lead)}</p>${rest.map(p => `<p>${t(p)}</p>`).join('')}</div>
    <dl class="s-facts">${ABOUT.facts.map(f => `<div><dt>${t(f.k)}</dt><dd>${t(f.v)}</dd></div>`).join('')}</dl>
  </div>`;
}

const iconCards = list => `<div class="s-cards">${list.map(x => `<div class="s-card"><span class="s-ico" aria-hidden="true">${x.icon}</span><h3>${t(x.h)}</h3><p>${t(x.p)}</p></div>`).join('')}</div>`;

function companySlide(c) {
  const side = c.groups
    ? `<div class="s-media">${videoList(c.videos)}</div>`
    : tiles(c.projects);
  return `<div class="s-grid">
    <div class="s-main">
      ${heading(t(c.org), `${t(c.when)}${t(SUI.sep)}${t(c.place)}`)}
      <p class="s-role">${t(c.role)}</p>
      <p class="s-about">${t(c.about)}</p>
      <div class="links">${linkList(c.links)}</div>
    </div>
    ${side}
  </div>`;
}

function groupSlides(c) {
  const used = c.groups.filter(g => c.projects.some(p => p.group === g.id));
  const seen = new Set();
  return used.flatMap(g => {
    if (g.part && seen.has(g.part)) return [];
    if (g.part) seen.add(g.part);
    const members = g.part ? used.filter(x => x.part === g.part) : [g];
    const head = g.part || g;
    const body = members.map(m => `${members.length > 1 ? `<h3 class="s-sub">${t(m.title)}</h3><p class="s-subintro">${t(m.intro)}</p>` : ''}${tiles(c.projects.filter(p => p.group === m.id))}`).join('');
    return [{ id: `${c.id}-${g.id}`, html: `${heading(t(head.title), t(c.org))}<p class="s-intro">${t(head.intro)}</p>${body}` }];
  });
}

function sideSlide() {
  const body = SIDE_GROUPS.filter(g => SIDE.some(p => p.group === g.id))
    .map(g => `<h3 class="s-sub">${t(g.title)}</h3>${tiles(SIDE.filter(p => p.group === g.id))}`).join('');
  return `${heading(t(UI.sideH))}<p class="s-intro">${t(UI.sideIntro)}</p>${body}`;
}

function skillsSlide() {
  return `${heading(t(UI.skillsH))}<p class="s-intro">${t(UI.skillsIntro)}</p>
    <dl class="s-skills">${SKILLS.map(g => `<div><dt>${t(g.group)}</dt><dd>${g.items.map(i => `<span>${t(i)}</span>`).join('')}</dd></div>`).join('')}</dl>`;
}

function nextSlide() {
  return `<div class="s-next">
    ${heading(t(SUI.nextH))}
    <p class="s-lead">${t(UI.contactText)}</p>
    <div class="ctas">${contactBtns()}${cvBtns()}</div>
    <p class="s-mail"><a href="mailto:${EMAIL}">${EMAIL}</a></p>
  </div>`;
}

function buildSlides() {
  const list = [];
  const add = (kind, id, chapter, tone, html, mark = '') => list.push({ kind, id, chapter, tone, html, mark });
  add(SlideKind.TITLE, 'intro', SUI.intro, 'var(--signal)', titleSlide());
  add(SlideKind.NUMBERS, 'numbers', SUI.intro, 'var(--signal)', numbersSlide());
  add(SlideKind.ABOUT, 'about', SUI.about, '#A58BFF', aboutSlide());
  add(SlideKind.HOW, 'how', SUI.about, '#A58BFF', `${heading(t(ABOUT.howH))}${iconCards(ABOUT.how)}`);
  [...COMPANIES].reverse().forEach(c => {
    const ch = { en: String(c.pr), ar: String(c.pr) };
    add(SlideKind.COMPANY, `co-${c.id}`, ch, TONE[c.id], companySlide(c), c.pr);
    if (c.groups) groupSlides(c).forEach(g => add(SlideKind.GROUP, g.id, ch, TONE[c.id], g.html, c.pr));
  });
  add(SlideKind.SIDE, 'side', SUI.work, '#B48CFF', sideSlide());
  add(SlideKind.SKILLS, 'skills', SUI.skills, '#5AB8FF', skillsSlide());
  add(SlideKind.ARCADE, 'arcade', SUI.arcade, '#FF5C8A', `${heading(t(GUI.arcadeH))}<p class="s-intro">${t(GUI.arcadeIntro)}</p>${arcadeHtml()}`);
  add(SlideKind.LIFE, 'life', SUI.life, '#7BD389', `${heading(t(LIFE.h))}<p class="s-intro">${t(LIFE.intro)}</p>${iconCards(LIFE.items)}`);
  add(SlideKind.NEXT, 'contact', SUI.nextCh, 'var(--signal)', nextSlide(), '?');
  return list;
}

function scrubberHtml() {
  return slides.map((s, i) => {
    const first = i === 0 || t(slides[i - 1].chapter) !== t(s.chapter);
    return `<button type="button" class="seg${first ? ' ch' : ''}" data-go="${i}" style="--tone:${s.tone}" aria-label="${t(SUI.slide)} ${i + 1}: ${esc(slideTitle(i))}">
      <i></i>${first ? `<span aria-hidden="true">${t(s.chapter)}</span>` : ''}</button>`;
  }).join('');
}
const slideTitle = i => document.querySelector(`#s-${slides[i].id} .s-h`)?.textContent || t(slides[i].chapter);

function renderStory() {
  stopGame();
  const deck = $('deck');
  panel.before(askBtn);
  slides = buildSlides();
  deck.hidden = false;
  deck.setAttribute('role', 'region');
  deck.setAttribute('aria-roledescription', 'carousel');
  deck.setAttribute('aria-label', t(SUI.deck));
  deck.style.setProperty('--auto', `${AUTOPLAY_MS}ms`);
  deck.innerHTML = `<div class="stage" id="stage">${slides.map((s, i) => `<section class="slide k-${s.kind}" id="s-${s.id}" data-i="${i}" style="--tone:${s.tone}" role="group" aria-roledescription="${t(SUI.slide)}">${s.mark ? ghost(s.mark) : ''}<div class="s-in">${s.html}</div></section>`).join('')}</div>
    <div class="player" role="group" aria-label="${t(SUI.chapters)}">
      <button type="button" class="pl-btn" id="pl-prev" aria-label="${t(SUI.prev)}"><span aria-hidden="true">‹</span></button>
      <button type="button" class="pl-btn pl-play" id="pl-play" aria-pressed="${playing}" aria-label="${t(playing ? SUI.pause : SUI.play)}"><span aria-hidden="true">${playing ? '❚❚' : '▶'}</span></button>
      <button type="button" class="pl-btn" id="pl-next" aria-label="${t(SUI.next)}"><span aria-hidden="true">›</span></button>
      <div class="scrub" id="scrub"></div>
      <span class="pl-count" id="pl-count" aria-hidden="true"></span>
      ${document.fullscreenEnabled ? `<button type="button" class="pl-btn" id="pl-full" aria-label="${t(SUI.full)}"><span aria-hidden="true">⛶</span></button>` : ''}
    </div>
    <p class="sr" id="s-live" aria-live="polite"></p>`;
  deck.querySelector('.player').append(askBtn);
  $('scrub').innerHTML = scrubberHtml();
  slides.forEach((s, i) => $(`s-${s.id}`).setAttribute('aria-label', t(SUI.of).replace('{i}', i + 1).replace('{n}', slides.length) + ': ' + slideTitle(i)));
  $('pl-prev').onclick = () => go(cur - 1, false);
  $('pl-next').onclick = () => go(cur + 1, false);
  $('pl-play').onclick = () => setPlaying(!playing);
  if ($('pl-full')) $('pl-full').onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
  bindArcade();
  const fromHash = location.hash.startsWith('#s-') ? slides.findIndex(s => `#s-${s.id}` === location.hash) : -1;
  const keep = slides.findIndex(s => s.id === curId);
  cur = -1;
  go(keep >= 0 ? keep : Math.max(0, fromHash), false);
  QA.forEach(q => console.assert(storyTarget(q.target), 'QA target without a slide', q.target));
  wireStory();
}

function clearStory() {
  const deck = $('deck'); if (!deck) return;
  setPlaying(false);
  stopGame();
  panel.before(askBtn);
  if (location.hash.startsWith('#s-')) history.replaceState(null, '', location.pathname + location.search);
  deck.hidden = true; deck.innerHTML = '';
}

function go(i, focus = true) {
  if (!slides.length) return;
  i = Math.max(0, Math.min(slides.length - 1, i));
  if (i === cur) return;
  const prev = cur;
  if (prev >= 0 && slides[prev].kind === SlideKind.ARCADE) stopGame();
  if (prev >= 0) {
    const old = $(`s-${slides[prev].id}`);
    if (old.querySelector('.yt-frame')) old.querySelector('.s-in').innerHTML = slides[prev].html;
  }
  cur = i; curId = slides[i].id;
  document.querySelectorAll('#stage > .slide').forEach((el, k) => {
    el.classList.toggle('on', k === i);
    el.classList.toggle('past', k < i);
    el.classList.toggle('far', Math.abs(k - i) > 1 && k !== prev);
    el.inert = k !== i;
  });
  document.querySelectorAll('#scrub .seg').forEach((b, k) => {
    b.classList.toggle('done', k < i);
    if (k === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    b.tabIndex = narrow.matches ? -1 : 0;
    b.classList.remove('on'); if (k === i) { void b.offsetWidth; b.classList.add('on'); }
  });
  $('deck').style.setProperty('--tone', slides[i].tone);
  $('pl-count').textContent = t(SUI.of).replace('{i}', i + 1).replace('{n}', slides.length);
  const had = document.activeElement;
  $('pl-prev').disabled = i === 0;
  $('pl-next').disabled = i === slides.length - 1;
  if (had?.disabled) (had.id === 'pl-prev' ? $('pl-next') : $('pl-prev')).focus();
  $('scrub').toggleAttribute('aria-hidden', narrow.matches);
  $('s-live').textContent = focus ? '' : `${t(SUI.of).replace('{i}', i + 1).replace('{n}', slides.length)}: ${slideTitle(i)}`;
  const el = $(`s-${slides[i].id}`);
  el.querySelector('.s-in').scrollTop = 0;
  el.querySelectorAll('[data-count]').forEach(countUp);
  if (focus) el.querySelector('.s-h')?.focus({ preventScroll: true });
  if (prev >= 0 || location.hash.startsWith('#s-')) try { history.replaceState(null, '', `${location.pathname}${location.search}#s-${slides[i].id}`); } catch { /* sandboxed preview */ }
  if (playing) schedule();
  if (playing && i === slides.length - 1) setPlaying(false);
}

function schedule() {
  clearTimeout(autoTimer);
  autoTimer = setTimeout(() => go(cur + 1, false), AUTOPLAY_MS);
}
function setPlaying(on) {
  playing = on;
  clearTimeout(autoTimer);
  $('deck')?.classList.toggle('playing', on);
  $('s-live')?.setAttribute('aria-live', on ? 'off' : 'polite');
  const b = $('pl-play');
  if (b) { b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', t(on ? SUI.pause : SUI.play)); b.firstElementChild.textContent = on ? '❚❚' : '▶'; }
  if (!on) return;
  if (cur >= slides.length - 1) go(0, false);
  schedule();
}

const storyTarget = id => $(`s-${id}`) || $(id)?.closest('.slide');
function storyJump(id) {
  const target = $(`s-${id}`) || $(id);
  const slide = target?.closest('.slide'); if (!slide) return;
  go(+slide.dataset.i);
  if (target !== slide) { target.classList.remove('flash'); void target.offsetWidth; target.classList.add('flash'); target.scrollIntoView({ block: 'nearest', behavior: reduceMotion.matches ? 'auto' : 'smooth' }); }
}

function openSheet(id, from) {
  const p = allProjects().find(x => x.id === id); if (!p) return;
  setPlaying(false);
  let d = $('sheet');
  if (!d) {
    d = document.createElement('dialog'); d.id = 'sheet'; d.className = 'sheet'; d.setAttribute('aria-labelledby', 'sheet-h');
    document.body.appendChild(d);
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
    d.addEventListener('close', () => { d.innerHTML = ''; d._from?.focus({ preventScroll: true }); });
  }
  d._from = from;
  const code = p.repo && !p.private ? `<a ${ext(`${GITHUB}/${p.repo}`)}>${t(UI.viewCode)}</a>` : '';
  const live = p.live ? `<a ${ext(p.live)}>${t(UI.liveSite)}</a>` : '';
  d.innerHTML = `<button type="button" class="sheet-x" aria-label="${t(SUI.close)}">×</button><div class="sheet-in" tabindex="0">
    ${p.impact ? `<span class="t-impact">${t(p.impact)}</span>` : ''}
    <h2 id="sheet-h">${t(p.name)}</h2>
    <p class="s-lead">${t(p.tagline)}</p>
    ${p.role ? `<p class="s-role">${t(p.role)}</p>` : ''}
    ${videoList(p.videos)}
    ${p.flow ? flowDiagram() : ''}
    ${p.points?.length ? `<ul>${p.points.map(x => `<li>${t(x)}</li>`).join('')}</ul>` : ''}
    <p class="stack">${p.stack}</p>
    <div class="links">${linkList(p.links)}${live}${code}${p.private ? `<span class="private">${t(UI.private)}</span>` : ''}</div>
  </div>`;
  d.querySelector('.sheet-x').onclick = () => d.close();
  d.showModal();
}

const ACTIVE_TAGS = 'a, button, summary, input, textarea, select, [contenteditable], iframe';
function wireStory() {
  const deck = $('deck');
  if (deck.dataset.wired) return;
  deck.dataset.wired = '1';
  deck.addEventListener('click', e => {
    const g = e.target.closest('[data-go]'); if (g) { go(+g.dataset.go, !g.classList.contains('seg')); return; }
    const o = e.target.closest('[data-open]'); if (o) openSheet(o.dataset.open, o);
  });
  document.addEventListener('keydown', e => {
    if (!isStory() || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || active) return;
    if ($('sheet')?.open || e.target.closest?.('.panel, .pop-menu, input, textarea, select')) return;
    const back = lang === Lang.AR ? 'ArrowRight' : 'ArrowLeft', fwd = lang === Lang.AR ? 'ArrowLeft' : 'ArrowRight';
    const onControl = e.target.closest?.(ACTIVE_TAGS);
    const sc = $(`s-${slides[cur].id}`).querySelector('.s-in');
    const atEnd = sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 2, atTop = sc.scrollTop <= 0;
    const pageFwd = e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey && !onControl);
    const pageBack = e.key === 'PageUp' || (e.key === ' ' && e.shiftKey && !onControl);
    if ((pageFwd && !atEnd) || (pageBack && !atTop)) {
      e.preventDefault();
      sc.scrollBy({ top: (pageFwd ? 1 : -1) * sc.clientHeight * 0.85, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      return;
    }
    let to = null;
    if (e.key === fwd || pageFwd) to = cur + 1;
    else if (e.key === back || pageBack) to = cur - 1;
    else if (e.key === 'Home' && !onControl) to = 0;
    else if (e.key === 'End' && !onControl) to = slides.length - 1;
    if (to === null) return;
    e.preventDefault();
    go(to);
  });
  let x0 = null, y0 = 0;
  deck.addEventListener('touchstart', e => {
    x0 = active || e.touches.length > 1 || e.target.closest('.cab, .scrub') ? null : e.touches[0].clientX;
    y0 = e.touches[0].clientY;
  }, { passive: true });
  deck.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    const forward = lang === Lang.AR ? dx > 0 : dx < 0;
    go(cur + (forward ? 1 : -1));
  });
  deck.addEventListener('scroll', e => { if (playing && e.target.classList?.contains('s-in') && e.target.scrollTop > 0) setPlaying(false); }, true);
  deck.addEventListener('focusin', e => { if (playing && e.target.closest('.stage')) setPlaying(false); });
  narrow.addEventListener('change', () => { if (!isStory()) return; const c = cur; cur = -1; go(c, false); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && playing) setPlaying(false); });
}
