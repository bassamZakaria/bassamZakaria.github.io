const GUI = {
  arcadeH: { en: 'Arcade', ar: 'صالة الألعاب' },
  arcadeIntro: { en: 'Two short games, each based on a real project I worked on. Can you hit the goal?', ar: 'لعبتان قصيرتان، كل منهما مبنية على مشروع حقيقي عملت عليه. هل تصل إلى الهدف؟' },
  basedOn: { en: 'Based on', ar: 'مبنية على' },
  best: { en: 'Best', ar: 'الأفضل' },
  play: { en: 'Play', ar: 'العب' },
  again: { en: 'Play again', ar: 'العب مجدداً' },
  score: { en: 'Score', ar: 'النقاط' },
  combo: { en: 'Combo', ar: 'سلسلة' },
  over: { en: 'Time!', ar: 'انتهى الوقت!' },
  newBest: { en: 'New best!', ar: 'رقم قياسي جديد!' },
  minis: {
    chat: {
      name: { en: 'Chat Guard', ar: 'حارس المحادثة' },
      how: { en: 'Live-chat messages fly in during a concert, in Arabic and English. Allow the good ones, flag spam and abuse. Every flag goes to a human admin, like in the real system.', ar: 'رسائل المحادثة المباشرة تتدفق أثناء الحفلة بالعربية والإنجليزية. اسمح بالجيدة، وأبلغ عن الرسائل المزعجة والمسيئة. كل بلاغ يذهب إلى مشرف بشري، كما في النظام الحقيقي.' },
      goal: { en: 'Score 200 in 30 seconds', ar: 'اجمع 200 نقطة في 30 ثانية' },
      win: { en: 'The admins approve. Clean chat!', ar: 'وافق المشرفون. محادثة نظيفة!' },
      lose: { en: 'The admins need 200 points. One more round?', ar: 'يحتاج المشرفون إلى 200 نقطة. جولة أخرى؟' },
    },
    ship: {
      name: { en: 'Delivery Rush', ar: 'سباق التسليم' },
      how: { en: 'Studio orders arrive. Do the tasks each order needs, pass QC, then deliver. The film titles are made up; the partners are real.', ar: 'تصل طلبات الاستوديوهات. نفّذ المهام التي يحتاجها كل طلب، ثم مراجعة الجودة، ثم التسليم. أسماء الأفلام من الخيال، أما الشركاء فحقيقيون.' },
      goal: { en: 'Deliver 10 orders in 45 seconds', ar: 'سلّم 10 طلبات في 45 ثانية' },
      win: { en: 'Every partner got their files on time!', ar: 'استلم كل الشركاء ملفاتهم في الموعد!' },
      lose: { en: 'The partners are waiting for 10 orders. Try again?', ar: 'ينتظر الشركاء 10 طلبات. تحاول مجدداً؟' },
    },
  },
  chatUI: {
    label: { en: 'Live chat', ar: 'المحادثة المباشرة' },
    allow: { en: 'Allow', ar: 'اسمح' }, flag: { en: 'Flag', ar: 'أبلغ' },
    okAllow: { en: 'Allowed. Nice message.', ar: 'تم السماح. رسالة لطيفة.' },
    okFlag: { en: 'Flagged and sent to an admin.', ar: 'تم الإبلاغ وأُرسلت إلى مشرف.' },
    badAllow: { en: 'Oops, that one should have been flagged.', ar: 'عذراً، كان يجب الإبلاغ عن هذه.' },
    badFlag: { en: 'That one was a real fan. Let it through.', ar: 'كان معجباً حقيقياً. اسمح له.' },
    slipped: { en: 'Too slow, the spam slipped through.', ar: 'تأخرت، ومرت الرسالة المزعجة.' },
    passed: { en: 'Too slow, but that one was fine.', ar: 'تأخرت، لكنها كانت رسالة جيدة.' },
  },
  shipUI: {
    delivered: { en: 'Delivered', ar: 'سُلّمت' },
    order: { en: 'Order', ar: 'طلب' }, for: { en: 'for', ar: 'لـ' },
    subs: { en: 'Subtitles', ar: 'ترجمة' }, dub: { en: 'Dubbing', ar: 'دبلجة' }, qc: { en: 'QC', ar: 'الجودة' }, ship: { en: 'Deliver', ar: 'سلّم' },
    qcStep: { en: 'Quality check', ar: 'مراجعة الجودة' }, shipStep: { en: 'Delivery', ar: 'التسليم' },
    notNeeded: { en: 'This order doesn’t need that.', ar: 'هذا الطلب لا يحتاج ذلك.' },
    qcFail: { en: 'QC failed: a task is still open.', ar: 'فشلت المراجعة: هناك مهمة لم تنتهِ.' },
    noQc: { en: 'Rejected: run QC before delivery.', ar: 'مرفوض: راجع الجودة قبل التسليم.' },
    shipped: { en: 'Delivered to', ar: 'سُلّم إلى' },
  },
};

const gstore = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage off */ } },
};
let best = gstore.get('game-best', {});

/* ---------- arcade ---------- */
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Chat Guard: live-chat lines as fans would type them, in both languages. bad = should be flagged.
const CHAT_MSGS = [
  { av: '🎧', text: 'Love this song ❤️' }, { av: '🌴', text: 'Greetings from Riyadh! 👋' }, { av: '🌙', text: 'صوتك رائع 😍' },
  { av: '🎤', text: 'Encore! Encore!' }, { av: '🔥', text: 'أحلى حفلة 🔥🔥' }, { av: '📺', text: 'Where can I watch the replay?' },
  { av: '🎶', text: 'ممكن أغنية قديمة؟' }, { av: '🥹', text: 'My mom is watching with me' }, { av: '✨', text: 'First time on Minly Live, this is amazing' },
  { av: '🌊', text: 'تحية من الإسكندرية 🌊' }, { av: '🙏', text: 'Please say hi to Sara!' }, { av: '👌', text: 'الصوت واضح جداً' },
  { av: '💃', text: 'Dancing in my living room right now' }, { av: '🎉', text: 'كل سنة وانت طيب يا نجم' },
  { av: '🤖', bad: true, text: 'FREE followers 👉 bit.ly/fr33-f0llow' }, { av: '💸', bad: true, text: 'اربح آيفون مجاناً، اضغط هنا 👉 bit.ly/win-now' },
  { av: '😤', bad: true, text: 'You sing like a broken kettle, just quit' }, { av: '📞', bad: true, text: 'كلمني واتساب 0100 000 0000 لعروض الربح' },
  { av: '🪙', bad: true, text: 'Cheap coins!!! DM me now' }, { av: '😠', bad: true, text: 'اسكت، صوتك مزعج جداً' },
  { av: '📈', bad: true, text: 'Crypto x100 GUARANTEED, join my group' }, { av: '👎', bad: true, text: 'Everyone report this loser' },
  { av: '🔁', bad: true, text: 'spam spam spam spam spam spam' }, { av: '🎰', bad: true, text: 'راهن الآن واربح 1000 دولار' },
];
const STUDIOS = ['Netflix', 'Disney', 'Sony Pictures', 'Amazon', 'Apple'];
const FILMS = ['Moon Harbor', 'The Last Lighthouse', 'Desert Run', 'Neon Garden', 'Ocean of Glass', 'Paper Kings', 'Midnight Train', 'Star Bakery', 'Echo Valley', 'Silent Comet', 'Copper Sky', 'The Quiet Fox'];
const LANGS = [{ en: 'Arabic', ar: 'عربية' }, { en: 'French', ar: 'فرنسية' }, { en: 'German', ar: 'ألمانية' }, { en: 'Spanish', ar: 'إسبانية' }, { en: 'Japanese', ar: 'يابانية' }, { en: 'Turkish', ar: 'تركية' }];

const MINIS = [
  { id: 'chat', icon: '🛡️', quest: 'moderation', run: runChat },
  { id: 'ship', icon: '📦', quest: 'opman', run: runShip },
];
let active = null;
const stopGame = () => { if (active) { active.stop(); active = null; } };
document.addEventListener('keydown', e => {
  if (!active || e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.target.closest?.('input, textarea, select')) return;
  if (active.key(e)) e.preventDefault();
});

const arcadeHtml = () => `<div class="cabinets">${MINIS.map(cabHtml).join('')}</div>`;
const bindArcade = () => MINIS.forEach(bindTitle);
function cabHtml(m) {
  const s = GUI.minis[m.id], q = COMPANIES.flatMap(c => c.projects).find(p => p.id === m.quest);
  return `<div class="cab" id="cab-${m.id}">
    <div class="cab-head"><span class="cab-icon" aria-hidden="true">${m.icon}</span>
      <div class="cab-title"><h3 class="pix">${t(s.name)}</h3><p class="cab-based">${t(GUI.basedOn)}: <a href="#p-${m.quest}" data-jump="p-${m.quest}">${t(q.name)}</a></p></div>
      <span class="cab-best pix" data-best>${t(GUI.best)} ${best[m.id] || 0}</span></div>
    <p class="cab-how">${t(s.how)}</p>
    <div class="screen" data-screen>${titleScreen(m)}</div>
    <div class="pad" data-pad></div>
  </div>`;
}
const titleScreen = m => `<div class="title-scr"><span class="big" aria-hidden="true">${m.icon}</span><p class="pix goal">${t(GUI.minis[m.id].goal)}</p>
  <button type="button" class="btn primary pixbtn" data-play>▶ ${t(GUI.play)}</button></div>`;
const bindTitle = m => { const b = $('cab-' + m.id).querySelector('[data-play]'); if (b) b.onclick = () => startMini(m); };

function startMini(m) {
  stopGame();
  const cab = $('cab-' + m.id);
  active = m.run(cab, (score, won) => finishMini(m, cab, score, won));
  window.gtag?.('event', 'arcade_play', { game: m.id });
  cab.classList.add('running');
  cab.querySelector('[data-pad] button')?.focus({ preventScroll: true });
}
function finishMini(m, cab, score, won) {
  active = null; cab.classList.remove('running');
  const s = GUI.minis[m.id], rec = score > (best[m.id] || 0);
  if (rec) { best[m.id] = score; gstore.set('game-best', best); }
  cab.querySelector('[data-best]').textContent = `${t(GUI.best)} ${best[m.id] || 0}`;
  cab.querySelector('[data-pad]').innerHTML = '';
  cab.querySelector('[data-screen]').innerHTML = `<div class="title-scr end ${won ? 'won' : ''}" role="status">
    <p class="pix big-t">${t(GUI.over)}</p><p class="final pix">${t(GUI.score)}: ${score}${rec ? ` · ${t(GUI.newBest)}` : ''}</p>
    <p>${t(won ? s.win : s.lose)}</p><button type="button" class="btn primary pixbtn" data-play>↻ ${t(GUI.again)}</button></div>`;
  if (won) confetti();
  bindTitle(m);
  cab.querySelector('[data-play]').focus({ preventScroll: true });
}
const bump = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
function gameTop(cells) { return `<div class="g-top pix">${cells.map(([label, attr, val]) => `<span>${label} <b ${attr}>${val}</b></span>`).join('')}</div>`; }

function runChat(cab, done) {
  const S = GUI.chatUI, scr = cab.querySelector('[data-screen]'), pad = cab.querySelector('[data-pad]');
  scr.innerHTML = `${gameTop([[t(GUI.score), 'data-s', 0], [`${t(GUI.combo)} ×`, 'data-c', 1], ['⏱', 'data-t', 30]])}
    <ol class="chat" aria-label="${t(S.label)}" data-chat></ol><div class="mbar" aria-hidden="true"><i data-mb></i></div><p class="g-fb" data-fb role="status"></p>`;
  pad.innerHTML = `<button type="button" class="btn move ok" data-a="allow">✓ ${t(S.allow)} <kbd>A</kbd></button><button type="button" class="btn move no" data-a="flag">⚑ ${t(S.flag)} <kbd>F</kbd></button>`;
  const q = s => scr.querySelector(s), chat = q('[data-chat]');
  const deck = shuffle(CHAT_MSGS.slice());
  let score = 0, combo = 0, left = 30, n = 0, cur = null, mt = 0, mtMax = 3, over = false;
  const mult = () => Math.min(4, 1 + Math.floor(combo / 3));
  const upd = () => {
    q('[data-s]').textContent = score; q('[data-c]').textContent = mult(); q('[data-t]').textContent = Math.max(0, Math.ceil(left));
    q('[data-mb]').style.width = `${Math.max(0, (mt / mtMax) * 100)}%`;
  };
  const fb = (text, ok) => { const f = q('[data-fb]'); f.textContent = text; f.className = `g-fb ${ok === true ? 'good' : ok === false ? 'bad' : ''}`; };
  const next = () => {
    cur = deck[n % deck.length]; n++;
    if (n % deck.length === 0) shuffle(deck);
    mtMax = Math.max(1.5, 3.4 - n * .12); mt = mtMax;
    const li = document.createElement('li'); li.className = 'msg cur';
    li.innerHTML = '<span class="av" aria-hidden="true"></span><span class="tx" dir="auto"></span><span class="vd" aria-hidden="true"></span>';
    li.querySelector('.av').textContent = cur.av; li.querySelector('.tx').textContent = cur.text;
    chat.appendChild(li); while (chat.children.length > 5) chat.firstElementChild.remove();
  };
  // ok: true = right call, false = wrong call, null = no score (a fine message timed out).
  const verdict = (flagged, ok, note) => {
    const li = chat.lastElementChild; li.classList.remove('cur'); li.classList.add(flagged ? 'flagged' : 'allowed');
    if (ok === true) { score += 10 * mult(); combo++; }
    if (ok === false) { combo = 0; score = Math.max(0, score - 5); bump(cab, 'shake'); }
    li.querySelector('.vd').textContent = flagged ? '⚑' : '✓';
    if (ok === false) li.classList.add('wrong');
    fb(note, ok); next(); upd();
  };
  const act = flag => { if (over) return; const ok = flag === !!cur.bad; verdict(flag, ok, t(ok ? (flag ? S.okFlag : S.okAllow) : (flag ? S.badFlag : S.badAllow))); };
  const end = () => { if (over) return; over = true; clearInterval(tick); done(score, score >= 200); };
  const tick = setInterval(() => {
    left -= .1; mt -= .1;
    if (left <= 0) { upd(); return end(); }
    if (mt <= 0) verdict(false, cur.bad ? false : null, t(cur.bad ? S.slipped : S.passed));
    upd();
  }, 100);
  pad.querySelectorAll('[data-a]').forEach(b => b.onclick = () => act(b.dataset.a === 'flag'));
  next(); upd();
  return {
    stop: () => { over = true; clearInterval(tick); },
    key: e => { if (e.code === 'KeyA') { act(false); return true; } if (e.code === 'KeyF') { act(true); return true; } return false; },
  };
}

function runShip(cab, done) {
  const S = GUI.shipUI, scr = cab.querySelector('[data-screen]'), pad = cab.querySelector('[data-pad]');
  const TASKS = [['subs', '🗨', '1'], ['dub', '🎙', '2'], ['qc', '🔍', '3'], ['ship', '🚚', '4']];
  scr.innerHTML = `${gameTop([[t(S.delivered), 'data-d', 0], [t(GUI.score), 'data-s', 0], ['⏱', 'data-t', 45]])}
    <div class="belt" aria-hidden="true"></div><div class="order" data-order></div><p class="g-fb" data-fb role="status"></p>`;
  pad.innerHTML = TASKS.map(([k, ic, key]) => `<button type="button" class="btn move" data-k="${k}">${ic} ${t(S[k])} <kbd>${key}</kbd></button>`).join('');
  const q = s => scr.querySelector(s);
  let score = 0, delivered = 0, left = 45, over = false, ord = null, films = shuffle(FILMS.slice()), fi = 0;
  const upd = () => { q('[data-d]').textContent = delivered; q('[data-s]').textContent = score; q('[data-t]').textContent = Math.max(0, Math.ceil(left)); };
  const fb = (text, ok) => { const f = q('[data-fb]'); f.textContent = text; f.className = `g-fb ${ok ? 'good' : ok === false ? 'bad' : ''}`; };
  const newOrder = () => {
    const needs = [['subs'], ['dub'], ['subs', 'dub']][Math.floor(Math.random() * 3)];
    const pickLang = () => LANGS[Math.floor(Math.random() * LANGS.length)];
    ord = { film: films[fi++ % films.length], studio: STUDIOS[Math.floor(Math.random() * STUDIOS.length)], needs: new Set(needs), done: new Set(), qc: false, t0: left, subs: pickLang(), dub: pickLang() };
    draw(true);
  };
  const chip = (k, ic, label, state) => `<li class="${state}"><span aria-hidden="true">${state === 'ok' ? '✓' : ic}</span> ${label}</li>`;
  const draw = fresh => {
    const steps = [];
    if (ord.needs.has('subs')) steps.push(chip('subs', '🗨', lang === Lang.AR ? `ترجمة ${ord.subs.ar}` : `${ord.subs.en} subtitles`, ord.done.has('subs') ? 'ok' : ''));
    if (ord.needs.has('dub')) steps.push(chip('dub', '🎙', lang === Lang.AR ? `دبلجة ${ord.dub.ar}` : `${ord.dub.en} dubbing`, ord.done.has('dub') ? 'ok' : ''));
    steps.push(chip('qc', '🔍', t(S.qcStep), ord.qc ? 'ok' : ''));
    steps.push(chip('ship', '🚚', t(S.shipStep), ''));
    const o = q('[data-order]');
    o.innerHTML = `<div class="parcel${fresh ? ' enter' : ''}"><span class="pix o-no">📦 ${t(S.order)} #${delivered + 1}</span><b class="o-film" dir="ltr">“${ord.film}”</b><small>${t(S.for)} <b dir="ltr">${ord.studio}</b></small><ul class="steps">${steps.join('')}</ul></div>`;
  };
  const miss = text => { score = Math.max(0, score - 3); fb(text, false); bump(cab, 'shake'); upd(); };
  const press = k => {
    if (over) return;
    if (k === 'subs' || k === 'dub') {
      if (!ord.needs.has(k)) return miss(t(S.notNeeded));
      if (ord.done.has(k)) return;
      ord.done.add(k); score += 2; fb('', null);
    } else if (k === 'qc') {
      if (ord.qc) return;
      if ([...ord.needs].some(x => !ord.done.has(x))) return miss(t(S.qcFail));
      ord.qc = true; score += 2; fb('', null);
    } else {
      if (!ord.qc) return miss(t(S.noQc));
      delivered++; score += 10 + Math.max(0, Math.round(6 - (ord.t0 - left)));
      fb(`${t(S.shipped)} ${ord.studio} 🎬`, true);
      upd(); return newOrder();
    }
    draw(false); upd();
  };
  const end = () => { if (over) return; over = true; clearInterval(tick); done(score, delivered >= 10); };
  const tick = setInterval(() => { left -= .1; if (left <= 0) { upd(); return end(); } upd(); }, 100);
  pad.querySelectorAll('[data-k]').forEach(b => b.onclick = () => press(b.dataset.k));
  newOrder(); upd();
  return {
    stop: () => { over = true; clearInterval(tick); },
    key: e => { const i = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Numpad1', 'Numpad2', 'Numpad3', 'Numpad4'].indexOf(e.code); if (i < 0) return false; press(TASKS[i % 4][0]); return true; },
  };
}

