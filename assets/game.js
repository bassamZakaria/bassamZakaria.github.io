// Game view: the same content as a quest game, plus an arcade and a boss fight.
// Loaded before app.js; uses its helpers at call time.
const GUI = {
  nav: { route: { en: 'World map', ar: 'الخريطة' }, work: { en: 'Quests', ar: 'المهام' }, arcade: { en: 'Arcade', ar: 'الألعاب' }, side: { en: 'Side quests', ar: 'مهام جانبية' }, skills: { en: 'Skill tree', ar: 'شجرة المهارات' }, contact: { en: 'Final boss', ar: 'الزعيم الأخير' } },
  cls: { en: 'Class: Squad Lead · Fullstack', ar: 'الفئة: قائد فريق · مطور شامل' },
  lv: { en: 'LV', ar: 'المستوى' },
  lvNote: { en: 'one level per year shipping', ar: 'مستوى لكل سنة من الإطلاق' },
  guild: { en: 'Guild', ar: 'النقابة' }, guildV: { en: 'Minly', ar: 'Minly' },
  base: { en: 'Home base', ar: 'المقر' }, baseV: { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' },
  party: { en: 'Can join', ar: 'يمكنه الانضمام' }, partyV: { en: 'Full-time parties: on-site or hybrid in Cairo or Alexandria, remote, or with relocation anywhere; part-time and freelance too', ar: 'فرق بدوام كامل: حضوري أو هجين في القاهرة أو الإسكندرية، أو عن بُعد، أو مع الانتقال إلى أي مكان؛ ودوام جزئي وعمل مستقل أيضاً' },
  start: { en: 'Press start', ar: 'ابدأ اللعب' },
  howH: { en: 'How to play', ar: 'طريقة اللعب' },
  how: [
    { en: 'Walk the world map with ← → (or A and D), or click a world.', ar: 'تجوّل في الخريطة بالمفاتيح ← → (أو A وD)، أو اضغط على عالم.' },
    { en: 'Open quests to read what Bassam built. Each one earns XP and levels you up.', ar: 'افتح المهام لتقرأ ما بناه بسام، وكل مهمة تمنحك نقاط خبرة وترفع مستواك.' },
    { en: 'Play the arcade: two short games based on real projects.', ar: 'العب في صالة الألعاب: لعبتان قصيرتان مبنيتان على مشاريع حقيقية.' },
    { en: 'Beat the final boss in four rounds. One secret is hidden somewhere.', ar: 'اهزم الزعيم الأخير في أربع جولات. وهناك سر مخفي في مكان ما.' },
  ],
  yourXp: { en: 'Your XP', ar: 'نقاط خبرتك' },
  yourLv: { en: 'Your level', ar: 'مستواك' },
  ach: { en: 'Achievements', ar: 'الإنجازات' },
  secret: { en: 'Secret', ar: 'سري' },
  soundOn: { en: 'Sound: on', ar: 'الصوت: يعمل' }, soundOff: { en: 'Sound: off', ar: 'الصوت: مغلق' },
  crt: { en: 'Retro screen', ar: 'الشاشة القديمة' },
  mapH: { en: 'World map', ar: 'خريطة العالم' },
  mapIntro: { en: 'Four worlds cleared, one still to unlock. Walk or click to travel.', ar: 'أربعة عوالم أُنجزت، وواحد ينتظر الفتح. تحرك أو اضغط للسفر.' },
  mapIntroNew: { en: 'Start where Bassam is now and travel back in time. The next world is still locked. Walk or click to travel.', ar: 'ابدأ من حيث يقف بسام الآن وعُد بالزمن إلى الوراء. العالم التالي ما زال مغلقاً. تحرك أو اضغط للسفر.' },
  mapKeys: { en: 'Click the map, then use ← → or A D to walk and Enter to go in. Visit every world for a bonus.', ar: 'اضغط على الخريطة ثم استخدم ← → أو A وD للمشي وEnter للدخول. زُر كل العوالم لتحصل على مكافأة.' },
  orderLabel: { en: 'Play order', ar: 'ترتيب اللعب' },
  newest: { en: 'Newest first', ar: 'الأحدث أولاً' },
  oldest: { en: 'Oldest first', ar: 'الأقدم أولاً' },
  nextWorld: { en: 'Next world', ar: 'العالم التالي' },
  world: { en: 'World', ar: 'العالم' },
  cleared: { en: 'Cleared', ar: 'أُنجز' }, current: { en: 'You are here', ar: 'أنت هنا' }, locked: { en: 'Locked', ar: 'مغلق' },
  questsH: { en: 'Quest log', ar: 'سجل المهام' },
  questsIntro: { en: 'Every world opens with its story, then its quests. Accept a quest to read it and claim the XP.', ar: 'كل عالم يبدأ بقصته ثم مهامه. اقبل المهمة لتقرأها وتحصل على النقاط.' },
  lore: { en: 'World lore', ar: 'قصة العالم' },
  accept: { en: 'Accept quest', ar: 'اقبل المهمة' },
  done: { en: 'Completed', ar: 'مكتملة' },
  main: { en: 'Main quest', ar: 'مهمة رئيسية' },
  wipNote: { en: 'Game mode isn’t finished yet: more quests and fixes are on the way.', ar: 'وضع اللعبة لم يكتمل بعد: المزيد من المهام والإصلاحات في الطريق.' },
  sideH: { en: 'Side quests', ar: 'المهام الجانبية' },
  sideIntro: { en: 'Built outside the guild, for fun and sometimes for money.', ar: 'بُنيت خارج النقابة، للمتعة وأحياناً للمال.' },
  treeH: { en: 'Skill tree', ar: 'شجرة المهارات' },
  treeIntro: { en: 'Each bar counts the quests that used that branch.', ar: 'كل شريط يعد المهام التي استخدمت هذا الفرع.' },
  quests: { en: 'quests', ar: 'مهام' },
  arcadeH: { en: 'Arcade', ar: 'صالة الألعاب' },
  arcadeIntro: { en: 'Two bonus stages, each based on a real project. Hit the goal to earn XP and an achievement.', ar: 'مرحلتان إضافيتان، كل منهما مبنية على مشروع حقيقي. حقق الهدف لتكسب نقاط خبرة وإنجازاً.' },
  basedOn: { en: 'Based on', ar: 'مبنية على' },
  best: { en: 'Best', ar: 'الأفضل' },
  play: { en: 'Play', ar: 'العب' },
  again: { en: 'Play again', ar: 'العب مجدداً' },
  beaten: { en: 'Goal reached', ar: 'تحقق الهدف' },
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
  bossH: { en: 'Final boss: your hiring process', ar: 'الزعيم الأخير: عملية التوظيف لديك' },
  bossIntro: { en: 'Four rounds, four questions about Bassam. Every right answer hits hard. Luckily, one move is always super effective.', ar: 'أربع جولات وأربعة أسئلة عن بسام، وكل إجابة صحيحة ضربة قوية. ولحسن الحظ هناك حركة فعّالة جداً دائماً.' },
  bossName: { en: 'Hiring process', ar: 'عملية التوظيف' },
  round: { en: 'Round', ar: 'الجولة' },
  asks: { en: 'asks', ar: 'يسأل' },
  special: { en: 'Email Bassam', ar: 'راسل بسام' },
  specialNote: { en: 'super effective', ar: 'فعّالة جداً' },
  hit: { en: 'It’s super effective!', ar: 'ضربة فعّالة جداً!' },
  miss: { en: 'It missed!', ar: 'أخطأت الهدف!' },
  fainted: { en: 'You’re out of hearts. Continue?', ar: 'نفدت قلوبك. تكمل؟' },
  cont: { en: 'Continue', ar: 'أكمل' },
  hearts: { en: 'Hearts left', ar: 'القلوب المتبقية' },
  win: { en: 'Super effective! Bassam joined your party.', ar: 'فعّالة جداً! انضم بسام إلى فريقك.' },
  reward: { en: 'Claim your reward', ar: 'احصل على مكافأتك' },
  rematch: { en: 'Fight again', ar: 'قاتل مجدداً' },
  bossDown: { en: 'The hiring process fainted!', ar: 'سقطت عملية التوظيف!' },
  toastXp: { en: 'Quest complete', ar: 'اكتملت المهمة' },
  toastBonus: { en: 'Bonus', ar: 'مكافأة' },
  toastAch: { en: 'Achievement unlocked', ar: 'تم فتح إنجاز' },
  toastLv: { en: 'Level up!', ar: 'ارتفع مستواك!' },
  reset: { en: 'Reset progress', ar: 'إعادة التقدم' },
};

// Achievements. The quest ones are real facts from the content; the bonus ones are about the player.
const ACHIEVEMENTS = [
  { quest: 'opman', icon: '🎬', name: { en: 'Hollywood credits', ar: 'اعتمادات هوليوود' }, desc: { en: 'Built the system behind deliveries for Netflix, Disney, Sony Pictures, Amazon and Apple.', ar: 'بنى النظام خلف التسليم لـ Netflix وDisney وSony Pictures وAmazon وApple.' } },
  { quest: 'live', icon: '🎤', name: { en: 'Crowd control', ar: 'السيطرة على الجمهور' }, desc: { en: '80,000+ viewers watched one Minly Live concert, 60,000+ at the same time; he was part of the team behind it.', ar: 'أكثر من 80 ألف مشاهد تابعوا حفلاً واحداً على Minly Live، منهم أكثر من 60 ألفاً في الوقت نفسه، وكان ضمن الفريق الذي بناها.' } },
  { quest: 'olympus', icon: '💍', name: { en: 'One codebase to rule them all', ar: 'كود واحد يحكم الجميع' }, desc: { en: 'Three developer brands on one white-label platform.', ar: 'ثلاث علامات عقارية على منصة واحدة.' } },
  { quest: 'apps', icon: '📱', name: { en: 'Two platforms', ar: 'منصتان' }, desc: { en: 'Shipped features on Minly’s native iOS (Swift) and Android (Java) apps.', ar: 'أطلق ميزات في تطبيقات Minly الأصلية على iOS (Swift) وأندرويد (Java).' } },
  { quest: 'ora', icon: '⚡', name: { en: 'Home screen hero', ar: 'بطل الشاشة الرئيسية' }, desc: { en: 'Built the ORA app’s server-driven home screen.', ar: 'بنى الشاشة الرئيسية لتطبيق ORA التي يتحكم بها الخادم.' } },
  { quest: 'flow', icon: '🛠️', name: { en: 'Toolsmith', ar: 'صانع الأدوات' }, desc: { en: 'Built Flow alone; its features were merged into Minly’s SDLC platform.', ar: 'بنى Flow وحده، ودُمجت ميزاتها في منصة إدارة التطوير في Minly.' } },
  { quest: 'mezan', icon: '💰', name: { en: 'Shipped and sold', ar: 'أُطلق وبيع' }, desc: { en: 'Built Mezan ERP with AI agents and sold it to CYAG.', ar: 'بنى ميزان بوكلاء الذكاء الاصطناعي وباعه لـ CYAG.' } },
  { quest: 'moderation', icon: '🛡️', name: { en: 'Moderator of two tongues', ar: 'مشرف بلغتين' }, desc: { en: 'Part of the team behind Arabic/English AI chat moderation.', ar: 'ضمن فريق الإشراف الذكي على المحادثات بالعربية والإنجليزية.' } },
  { quest: 'valeo', icon: '🎮', name: { en: 'Origin story', ar: 'قصة البداية' }, desc: { en: 'His graduation project was already a game: Unity 3D, with Valeo Egypt.', ar: 'كان مشروع تخرجه لعبة بالفعل: Unity 3D مع Valeo مصر.' } },
  { key: 'x:explore', icon: '🧭', name: { en: 'Explorer', ar: 'المستكشف' }, desc: { en: 'You walked to every world on the map.', ar: 'زرت كل العوالم على الخريطة.' } },
  { key: 'x:chat', icon: '🧹', name: { en: 'Clean chat', ar: 'محادثة نظيفة' }, desc: { en: 'You scored 200+ in Chat Guard.', ar: 'سجّلت 200 نقطة أو أكثر في حارس المحادثة.' } },
  { key: 'x:ship', icon: '🚚', name: { en: 'On-time delivery', ar: 'تسليم في الموعد' }, desc: { en: 'You delivered 10 orders in Delivery Rush.', ar: 'سلّمت 10 طلبات في سباق التسليم.' } },
  { key: 'x:boss', icon: '🏆', name: { en: 'Hired!', ar: 'تم التوظيف!' }, desc: { en: 'You beat the hiring process.', ar: 'هزمت عملية التوظيف.' } },
  { key: 'x:konami', icon: '🕹️', secret: true, name: { en: 'Old-school', ar: 'من الجيل القديم' }, desc: { en: 'You found the secret code. Retro screen unlocked.', ar: 'وجدت الكود السري، وفُتحت الشاشة القديمة.' } },
];
const achKey = a => a.key || a.quest;
const BONUS_XP = { 'x:explore': 100, 'x:chat': 150, 'x:ship': 150, 'x:boss': 300, 'x:konami': 50 };

/* ---------- storage ---------- */
const gstore = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage off */ } },
};
const GAME_KEY = 'game-progress';
const Order = Object.freeze({ NEW: 'new', OLD: 'old' });
let playOrder = gstore.get('game-order', Order.NEW) === Order.OLD ? Order.OLD : Order.NEW;
const setOrder = o => { playOrder = o; worldIdx = -1; gstore.set('game-order', o); render(); };
// Worlds in play order: newest first starts at the current job and walks back in time.
const worldsInOrder = () => (playOrder === Order.NEW ? [...COMPANIES] : [...COMPANIES].reverse());
const orderSwitch = () => `<div class="switch order-switch" role="group" aria-label="${t(GUI.orderLabel)}">${[Order.NEW, Order.OLD].map(o => `<button type="button" data-order="${o}" aria-pressed="${o === playOrder}">${t(o === Order.NEW ? GUI.newest : GUI.oldest)}</button>`).join('')}</div>`;
const bindOrder = root => root.querySelectorAll('[data-order]').forEach(b => b.onclick = () => setOrder(b.dataset.order));
let claimed = new Set(gstore.get(GAME_KEY, []));
let visited = new Set(gstore.get('game-visited', []));
let best = gstore.get('game-best', {});
let soundOn = gstore.get('game-sound', false) === true;
let crtOn = gstore.get('game-crt', false) === true;
const saveClaimed = () => gstore.set(GAME_KEY, [...claimed]);

/* ---------- XP and levels ---------- */
const allQuests = () => [...COMPANIES.flatMap(c => c.projects.map(p => ({ ...p, world: c.id }))), ...SIDE.map(p => ({ ...p, world: 'side' }))];
const questXp = p => 100 + 25 * (p.points?.length || 0) + (p.impact ? 50 : 0);
const sumBonus = has => Object.entries(BONUS_XP).filter(([k]) => has(k)).reduce((s, [, v]) => s + v, 0);
const totalXp = () => allQuests().reduce((s, p) => s + questXp(p), 0) + sumBonus(() => true);
const myXp = () => allQuests().filter(p => claimed.has(p.id)).reduce((s, p) => s + questXp(p), 0) + sumBonus(k => claimed.has(k));
const levelOf = xp => 1 + Math.floor(xp / 400);
const unlocked = () => ACHIEVEMENTS.filter(a => claimed.has(achKey(a)));

function hudHtml() {
  const xp = myXp(), pct = Math.round((xp / totalXp()) * 100);
  return `<div class="hud-row"><span class="pix">${t(GUI.yourLv)}</span><b class="hud-lv">${t(GUI.lv)} ${levelOf(xp)}</b></div>
    <div class="hud-row"><span class="pix">${t(GUI.yourXp)}</span><b>${xp} / ${totalXp()}</b></div>
    <div class="xpbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="${t(GUI.yourXp)}"><i style="width:${pct}%"></i></div>
    <div class="hud-row"><span class="pix">${t(GUI.ach)}</span><b>${unlocked().length} / ${ACHIEVEMENTS.length}</b></div>`;
}
function updateHud(levelUp) {
  document.querySelectorAll('[data-hud]').forEach(el => {
    el.innerHTML = hudHtml();
    if (levelUp) { el.classList.remove('lvup'); void el.offsetWidth; el.classList.add('lvup'); }
  });
  const ach = document.getElementById('ach-grid'); if (ach) ach.innerHTML = achGrid();
  const tg = document.getElementById('toggles'); if (tg) { tg.innerHTML = togglesHtml(); bindToggles(); }
}
const achGrid = () => ACHIEVEMENTS.map(a => {
  const on = claimed.has(achKey(a));
  const name = on || !a.secret ? t(a.name) : '???';
  const desc = on ? t(a.desc) : a.secret ? t(GUI.secret) : t(GUI.locked);
  return `<div class="ach ${on ? 'on' : ''}" title="${desc}"><span class="ai" aria-hidden="true">${on ? a.icon : a.secret ? '❔' : '🔒'}</span><span><b>${name}</b><small>${desc}</small></span></div>`;
}).join('');

function toast(title, text) {
  const box = document.getElementById('toasts'); if (!box) return;
  const el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status');
  el.innerHTML = `<b class="pix"></b><span></span>`; el.querySelector('b').textContent = title; el.querySelector('span').textContent = text;
  box.appendChild(el); setTimeout(() => el.classList.add('out'), 2600); setTimeout(() => el.remove(), 3200);
}

// One place that hands out XP: quests and bonuses both come through here.
function grant(key, xp, title, label) {
  if (claimed.has(key)) return false;
  const before = levelOf(myXp());
  claimed.add(key); saveClaimed();
  toast(`${title} · +${xp} XP`, label);
  sfx('coin');
  const a = ACHIEVEMENTS.find(x => achKey(x) === key);
  if (a) setTimeout(() => toast(`${a.icon} ${t(GUI.toastAch)}`, t(a.name)), 500);
  const after = levelOf(myXp());
  if (after > before) setTimeout(() => { toast(t(GUI.toastLv), `${t(GUI.lv)} ${after}`); sfx('level'); }, 1000);
  updateHud(after > before);
  return true;
}
const claim = p => grant(p.id, questXp(p), t(GUI.toastXp), t(p.name));
const grantBonus = key => {
  const a = ACHIEVEMENTS.find(x => achKey(x) === key);
  return grant(key, BONUS_XP[key], t(GUI.toastBonus), a ? t(a.name) : '');
};

/* ---------- sound (off by default; tiny square-wave blips) ---------- */
let actx = null;
const SFX = {
  blip: [[660, .05]], step: [[330, .03, 'triangle']], good: [[660, .07], [990, .09]],
  bad: [[220, .12, 'sawtooth'], [150, .16, 'sawtooth']], coin: [[988, .07], [1319, .18]],
  level: [[523, .08], [659, .08], [784, .08], [1047, .22]], win: [[523, .1], [659, .1], [784, .1], [1047, .1], [784, .1], [1047, .3]],
};
function sfx(kind) {
  if (!soundOn) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    let at = actx.currentTime;
    (SFX[kind] || SFX.blip).forEach(([f, d, type = 'square']) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(.05, at); g.gain.exponentialRampToValueAtTime(.0001, at + d);
      o.connect(g); g.connect(actx.destination); o.start(at); o.stop(at + d + .02); at += d * .9;
    });
  } catch { /* no audio */ }
}

/* ---------- toggles, secret code ---------- */
const togglesHtml = () => `<button type="button" class="chipbtn" id="snd" aria-pressed="${soundOn}">${soundOn ? '🔊' : '🔇'} ${t(soundOn ? GUI.soundOn : GUI.soundOff)}</button>${claimed.has('x:konami') ? `<button type="button" class="chipbtn" id="crt" aria-pressed="${crtOn}">📺 ${t(GUI.crt)}</button>` : ''}`;
function bindToggles() {
  const s = document.getElementById('snd'); if (s) s.onclick = () => { soundOn = !soundOn; gstore.set('game-sound', soundOn); updateHud(); sfx('good'); document.getElementById('snd')?.focus(); };
  const c = document.getElementById('crt'); if (c) c.onclick = () => { setCrt(!crtOn); updateHud(); document.getElementById('crt')?.focus(); };
}
const setCrt = on => { crtOn = on; gstore.set('game-crt', on); document.documentElement.classList.toggle('crt', on); };
function secretFound() {
  sfx('level'); confetti();
  if (!grantBonus('x:konami')) { setCrt(!crtOn); updateHud(); return; }
  setCrt(true); updateHud();
}
const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
let kpos = 0;
document.addEventListener('keydown', e => {
  if (typeof isGame !== 'function' || !isGame()) return;
  kpos = e.code === KONAMI[kpos] ? kpos + 1 : (e.code === KONAMI[0] ? 1 : 0);
  if (kpos === KONAMI.length) { kpos = 0; secretFound(); }
});

/* hero */
function gameHero() {
  const years = 9;
  document.documentElement.classList.toggle('crt', crtOn && claimed.has('x:konami'));
  $('hero').innerHTML = `<div class="hero game-hero">
    <div class="char rv">
      <div class="char-top">
        <button type="button" class="portrait" id="portrait"><img src="assets/bassam.jpg" alt="${t(UI.photoAlt)}" width="132" height="132"><span class="lvl pix">${t(GUI.lv)} ${years}</span></button>
        <div>
          <h1 class="pix">${t(UI.name)}</h1>
          <p class="cls">${t(GUI.cls)}</p>
          <p class="lvnote">${t(GUI.lv)} ${years}: ${t(GUI.lvNote)}</p>
        </div>
      </div>
      <dl class="char-stats">
        <dt>${t(GUI.guild)}</dt><dd>${t(GUI.guildV)}</dd>
        <dt>${t(GUI.base)}</dt><dd>${t(GUI.baseV)}</dd>
        <dt>${t(GUI.party)}</dt><dd>${t(GUI.partyV)}</dd>
      </dl>
      <div class="ctas"><a class="btn primary pixbtn" id="press-start" href="#route">▶ ${t(GUI.start)}</a><a class="btn" href="mailto:${EMAIL}">${t(UI.email)}</a><a class="btn" href="${CV_SHORT}" download>${t(UI.cv)}</a></div>
    </div>
    <div class="howto rv">
      <h2 class="pix">${t(GUI.howH)}</h2>
      <ol>${GUI.how.map(h => `<li>${t(h)}</li>`).join('')}</ol>
      <div class="hud-card" data-hud>${hudHtml()}</div>
      <div class="toggles" id="toggles">${togglesHtml()}</div>
      <h3 class="pix small">${t(GUI.ach)}</h3>
      <div class="achs" id="ach-grid">${achGrid()}</div>
      <button type="button" class="linkbtn" id="reset-game">${t(GUI.reset)}</button>
    </div>
  </div>`;
  bindToggles();
  $('press-start').addEventListener('click', () => { sfx('level'); setTimeout(() => $('map')?.focus({ preventScroll: true }), 600); });
  // Touch players can't type the code: tapping the portrait seven times works too.
  let taps = 0, tapT = 0;
  $('portrait').onclick = () => {
    const now = Date.now(); taps = now - tapT < 800 ? taps + 1 : 1; tapT = now; sfx('blip');
    $('portrait').classList.remove('boop'); void $('portrait').offsetWidth; $('portrait').classList.add('boop');
    if (taps >= 7) { taps = 0; secretFound(); }
  };
  $('reset-game').onclick = () => {
    claimed.clear(); saveClaimed(); visited.clear(); gstore.set('game-visited', []); best = {}; gstore.set('game-best', {});
    setCrt(false); render();
  };
}

/* world map: walk with keys, click to travel */
let worldIdx = -1;
function gameRoute() {
  const past = worldsInOrder().map(c => ({ id: c.id, name: c.org, when: c.when, state: c.kind === Kind.NOW ? 'cur' : 'clear' }));
  const next = { id: 'next', name: UI.nextName, when: UI.nextWhen, state: 'lock' };
  const nodes = playOrder === Order.NEW ? [next, ...past] : [...past, next];
  if (worldIdx < 0) worldIdx = nodes.findIndex(n => n.state === 'cur');
  const W = 1000, H = 330, xs = nodes.map((_, i) => 90 + i * ((W - 180) / (nodes.length - 1))), ys = nodes.map((_, i) => (i % 2 ? 80 : 180));
  const path = xs.map((x, i) => `${i ? 'L' : 'M'}${x} ${ys[i]}`).join(' ');
  const label = n => n.state === 'clear' ? GUI.cleared : n.state === 'cur' ? GUI.current : GUI.locked;
  // Coins sit halfway along each stretch of trail and get picked up as the hero walks past.
  const coins = xs.slice(1).map((x, i) => ({ x: (x + xs[i]) / 2, y: (ys[i + 1] + ys[i]) / 2 }));
  $('route').innerHTML = `<div class="wrap">
    <div class="map-head"><h2 class="pix" id="route-h">${t(GUI.mapH)}</h2>${orderSwitch()}</div>
    <p class="intro">${t(playOrder === Order.NEW ? GUI.mapIntroNew : GUI.mapIntro)}</p>
    <div class="map rv" id="map" tabindex="0" aria-label="${t(GUI.mapH)}. ${t(GUI.mapKeys)}">
      <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <path d="${path}" class="trail"/>
        ${coins.map((c, i) => `<g class="coin" data-coin="${i}" transform="translate(${c.x} ${c.y})"><circle r="9"/><text y="4" text-anchor="middle">$</text></g>`).join('')}
        ${nodes.map((n, i) => `<g class="castle ${n.state}${visited.has(n.id) ? ' seen' : ''}" data-castle="${i}" transform="translate(${xs[i]} ${ys[i]})"><circle r="30"/><text y="8" text-anchor="middle">${n.state === 'lock' ? '🔒' : n.state === 'cur' ? '🏰' : '🚩'}</text></g>`).join('')}
      </svg>
      <img class="hero-sprite" id="sprite" src="assets/bassam.jpg" alt="" width="54" height="54">
      <div class="map-labels">${nodes.map((n, i) => `<button type="button" class="world-btn ${n.state}" data-w="${i}" style="left:${(xs[i] / W) * 100}%;top:${((ys[i] + 46) / H) * 100}%">
        <span class="pix">${n.state === 'lock' ? t(GUI.nextWorld) : `${t(GUI.world)} ${past.indexOf(n) + 1}`}</span><b>${t(n.name)}</b><small>${t(label(n))} · ${t(n.when)}</small></button>`).join('')}</div>
    </div>
    <p class="map-keys">${t(GUI.mapKeys)}</p>
  </div>`;
  const map = $('map');
  const go = (i, enter) => {
    const prev = worldIdx;
    worldIdx = Math.max(0, Math.min(nodes.length - 1, i));
    const s = $('sprite'); s.style.left = `${(xs[worldIdx] / W) * 100}%`; s.style.top = `${((ys[worldIdx] - 62) / H) * 100}%`;
    if (prev !== worldIdx) {
      sfx('step'); s.classList.remove('walk'); void s.offsetWidth; s.classList.add('walk');
      const c = map.querySelector(`[data-coin="${Math.min(prev, worldIdx)}"]`);
      if (c && Math.abs(prev - worldIdx) === 1 && !c.classList.contains('got')) { c.classList.add('got'); setTimeout(() => sfx('blip'), 250); }
    }
    map.querySelectorAll('.world-btn').forEach((b, k) => b.classList.toggle('sel', k === worldIdx));
    const n = nodes[worldIdx];
    if (n.state !== 'lock' && !visited.has(n.id)) {
      visited.add(n.id); gstore.set('game-visited', [...visited]);
      map.querySelector(`[data-castle="${worldIdx}"]`)?.classList.add('seen');
      if (past.every(p => visited.has(p.id))) setTimeout(() => grantBonus('x:explore'), 700);
    }
    if (enter) jump(n.id === 'next' ? 'contact' : 'co-' + n.id);
  };
  map.querySelectorAll('.world-btn').forEach(b => b.onclick = () => go(+b.dataset.w, true));
  map.onkeydown = e => {
    const d = { ArrowRight: 1, KeyD: 1, ArrowLeft: -1, KeyA: -1 }[e.code];
    if (d) { go(worldIdx + (lang === Lang.AR ? -d : d)); e.preventDefault(); }
    if (e.key === 'Enter' || e.code === 'Space') { go(worldIdx, true); e.preventDefault(); }
  };
  bindOrder($('route'));
  requestAnimationFrame(() => go(worldIdx));
}

/* quests */
function questCard(p, mainQuest, hTag = 'h4') {
  const done = claimed.has(p.id);
  return `<div class="quest rv ${done ? 'done' : ''}${p.highlight ? ' hl' : ''}" id="p-${p.id}" data-cats="${(p.cats || []).join(' ')}">
    <div class="q-head"><span class="q-badge pix">${mainQuest ? t(GUI.main) : (p.impact ? t(p.impact) : '')}</span><span class="q-xp pix">+${questXp(p)} XP</span></div>
    <${hTag} class="q-h">${t(p.name)}</${hTag}>
    <p class="tag">${t(p.tagline)}</p>
    <details data-quest="${p.id}" ${done ? 'open' : ''}><summary class="pixbtn">${done ? `✓ ${t(GUI.done)}` : `⚔ ${t(GUI.accept)}`}</summary><div class="body">
      ${p.role ? `<p class="myrole">${t(p.role)}</p>` : ''}
      ${videoList(p.videos)}
      ${p.flow ? flowDiagram() : ''}
      ${p.points?.length ? `<ul>${p.points.map(x => `<li>${t(x)}</li>`).join('')}</ul>` : ''}
      <p class="stack">${p.stack}</p>
      <div class="links">${linkList(p.links)}${p.repo && !p.private ? `<a ${ext(`${GITHUB}/${p.repo}`)}>${t(UI.viewCode)}</a>` : ''}${p.live ? `<a ${ext(p.live)}>${t(UI.liveSite)}</a>` : ''}${p.private ? `<span class="private">${t(UI.private)}</span>` : ''}</div>
    </div></details>
  </div>`;
}
function bindQuests(root) {
  root.querySelectorAll('details[data-quest]').forEach(d => d.addEventListener('toggle', () => {
    if (!d.open) return;
    const p = allQuests().find(q => q.id === d.dataset.quest); if (!p || claimed.has(p.id)) return;
    claim(p);
    const card = d.closest('.quest'); card.classList.add('done', 'pop');
    d.querySelector('summary').textContent = `✓ ${t(GUI.done)}`;
  }));
}
function gameWork() {
  const worlds = worldsInOrder();
  $('work').innerHTML = `<div class="wrap">
    <div class="map-head"><h2 class="pix">${t(GUI.questsH)}</h2>${orderSwitch()}</div>
    <p class="intro">${t(GUI.questsIntro)}</p>
    ${worlds.map((c, i) => `<div class="company world" id="co-${c.id}">
      <div class="lore rv">
        <span class="pix world-no">${t(GUI.world)} ${i + 1} · ${t(c.when)}</span>
        <h3 class="pix">${t(c.org)}</h3>
        <p class="role">${t(c.role)} · ${t(c.place)}</p>
        <p class="about"><b>${t(GUI.lore)}:</b> ${t(c.about)}</p>
        <div class="links">${linkList(c.links)}</div>
        ${c.videos ? `<div class="co-videos">${videoList(c.videos)}</div>` : ''}
        ${collapseBtn(c)}
      </div>
      <div data-scope="${c.id}" ${bodyAttrs(c)}>${projectList(c, items => `<div class="quests">${items.map(p => questCard(p, p.id === c.projects[0].id, cardTag(c, p))).join('')}</div>`)}</div>
    </div>`).join('')}
  </div>`;
  bindQuests($('work'));
  bindOrder($('work'));
}
function gameSide() {
  $('side').innerHTML = `<div class="wrap"><h2 class="pix">${t(GUI.sideH)}</h2><p class="intro">${t(GUI.sideIntro)}</p>
    ${sideGroups(items => `<div class="quests">${items.map(p => questCard(p, false)).join('')}</div>`)}</div>`;
  bindQuests($('side'));
}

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
  { id: 'chat', icon: '🛡️', quest: 'moderation', goal: 200, run: runChat },
  { id: 'ship', icon: '📦', quest: 'opman', goal: 10, run: runShip },
];
let active = null;
const stopGame = () => { if (active) { active.stop(); active = null; } };
document.addEventListener('keydown', e => {
  if (!active || e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.target.closest?.('input, textarea, select, #map')) return;
  if (active.key(e)) e.preventDefault();
});

function renderArcade() {
  stopGame();
  const el = $('arcade'); if (!el) return;
  if (!isGame()) { el.innerHTML = ''; return; }
  el.innerHTML = `<div class="wrap"><h2 class="pix" id="arcade-h">${t(GUI.arcadeH)}</h2><p class="intro">${t(GUI.arcadeIntro)}</p>
    <div class="cabinets">${MINIS.map(cabHtml).join('')}</div></div>`;
  MINIS.forEach(m => bindTitle(m));
}
function cabHtml(m) {
  const s = GUI.minis[m.id], q = allQuests().find(p => p.id === m.quest);
  return `<div class="cab rv" id="cab-${m.id}">
    <div class="cab-head"><span class="cab-icon" aria-hidden="true">${m.icon}</span>
      <div class="cab-title"><h3 class="pix">${t(s.name)}</h3><p class="cab-based">${t(GUI.basedOn)}: <a href="#p-${m.quest}" data-jump="p-${m.quest}">${t(q.name)}</a></p></div>
      <span class="cab-best pix" data-best>${t(GUI.best)} ${best[m.id] || 0}</span></div>
    <p class="cab-how">${t(s.how)}</p>
    <div class="screen" data-screen>${titleScreen(m)}</div>
    <div class="pad" data-pad></div>
  </div>`;
}
const titleScreen = m => `<div class="title-scr"><span class="big" aria-hidden="true">${m.icon}</span><p class="pix goal">${t(GUI.minis[m.id].goal)}</p>
  <button type="button" class="btn primary pixbtn" data-play>▶ ${t(GUI.play)}</button>${claimed.has('x:' + m.id) ? `<p class="won-mark pix">★ ${t(GUI.beaten)}</p>` : ''}</div>`;
const bindTitle = m => { const b = $('cab-' + m.id).querySelector('[data-play]'); if (b) b.onclick = () => startMini(m); };

function startMini(m) {
  stopGame();
  const cab = $('cab-' + m.id);
  sfx('level');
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
  sfx(won ? 'win' : 'bad');
  if (won) { confetti(); grantBonus('x:' + m.id); }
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
    if (ok === true) { score += 10 * mult(); combo++; sfx('good'); }
    if (ok === false) { combo = 0; score = Math.max(0, score - 5); sfx('bad'); bump(cab, 'shake'); }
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
    o.innerHTML = `<div class="parcel${fresh ? ' slide' : ''}"><span class="pix o-no">📦 ${t(S.order)} #${delivered + 1}</span><b class="o-film" dir="ltr">“${ord.film}”</b><small>${t(S.for)} <b dir="ltr">${ord.studio}</b></small><ul class="steps">${steps.join('')}</ul></div>`;
  };
  const miss = text => { score = Math.max(0, score - 3); fb(text, false); sfx('bad'); bump(cab, 'shake'); upd(); };
  const press = k => {
    if (over) return;
    if (k === 'subs' || k === 'dub') {
      if (!ord.needs.has(k)) return miss(t(S.notNeeded));
      if (ord.done.has(k)) return;
      ord.done.add(k); score += 2; sfx('blip'); fb('', null);
    } else if (k === 'qc') {
      if (ord.qc) return;
      if ([...ord.needs].some(x => !ord.done.has(x))) return miss(t(S.qcFail));
      ord.qc = true; score += 2; sfx('blip'); fb('', null);
    } else {
      if (!ord.qc) return miss(t(S.noQc));
      delivered++; score += 10 + Math.max(0, Math.round(6 - (ord.t0 - left)));
      fb(`${t(S.shipped)} ${ord.studio} 🎬`, true); sfx('coin');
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

/* skill tree */
function gameSkills() {
  const qs = allQuests();
  const branches = CATS.filter(c => c.id !== 'all').map(c => ({ ...c, n: qs.filter(p => (p.cats || []).includes(c.id)).length }));
  const max = Math.max(...branches.map(b => b.n));
  $('skills').innerHTML = `<div class="wrap"><h2 class="pix">${t(GUI.treeH)}</h2><p class="intro">${t(GUI.treeIntro)}</p>
    <div class="tree">${branches.map(b => `<div class="branch rv"><div class="b-head"><b>${t(b.label)}</b><span class="pix">${b.n} ${t(GUI.quests)}</span></div>
      <div class="pips" aria-hidden="true">${Array.from({ length: max }, (_, i) => `<i class="${i < b.n ? 'on' : ''}" style="--d:${i * 60}ms"></i>`).join('')}</div></div>`).join('')}</div>
    <div class="skills">${SKILLS.map(g => `<div class="skill-group rv"><h3>${t(g.group)}</h3><div class="tags">${g.items.map(i => `<span>${t(i)}</span>`).join('')}</div></div>`).join('')}</div></div>`;
}

/* ---------- final boss: four rounds of questions about Bassam ---------- */
const BOSS_ROUNDS = [
  { icon: '📄', name: { en: 'CV screen', ar: 'فرز السير الذاتية' } },
  { icon: '💻', name: { en: 'Technical interview', ar: 'المقابلة التقنية' } },
  { icon: '🏗️', name: { en: 'System design', ar: 'تصميم الأنظمة' } },
  { icon: '🤝', name: { en: 'Culture fit', ar: 'التوافق الثقافي' } },
];
// a[0] is the right answer; options are shuffled on screen. Every right answer is a fact from the page.
const BOSS_QS = [
  { q: { en: 'How long has Bassam been shipping products?', ar: 'منذ متى يطلق بسام المنتجات؟' }, a: [{ en: '9+ years', ar: 'أكثر من 9 سنوات' }, { en: '2 years', ar: 'سنتان' }, { en: '25 years', ar: '25 سنة' }], why: { en: 'From Pixelogic in 2017 to Minly today.', ar: 'من Pixelogic في 2017 حتى Minly اليوم.' } },
  { q: { en: 'Olympus runs three real-estate brands on how many codebases?', ar: 'كم قاعدة كود تشغّل علامات Olympus العقارية الثلاث؟' }, a: [{ en: 'One', ar: 'واحدة' }, { en: 'Three', ar: 'ثلاث' }, { en: 'Seven', ar: 'سبع' }], why: { en: 'Grova, Noor Khuzam and ORA share one white-label platform.', ar: 'Grova ونور خزام وORA على منصة واحدة.' } },
  { q: { en: 'What powers the moderation in Minly’s live chat?', ar: 'ما الذي يشغّل الإشراف على محادثات Minly المباشرة؟' }, a: [{ en: 'AWS Lambda and OpenAI, with admins in the loop', ar: 'AWS Lambda وOpenAI، مع مراجعة المشرفين' }, { en: 'A spreadsheet and a lot of coffee', ar: 'جدول بيانات وكثير من القهوة' }, { en: 'Nothing, the chat is read-only', ar: 'لا شيء، المحادثة للقراءة فقط' }], why: { en: 'It flags messages in Arabic and English; admins review what gets flagged.', ar: 'يرصد الرسائل بالعربية والإنجليزية، ويراجع المشرفون ما يُرصد.' } },
  { q: { en: 'How many viewers watched one Minly Live concert?', ar: 'كم مشاهداً تابع حفلاً واحداً على Minly Live؟' }, a: [{ en: '80,000+', ar: 'أكثر من 80 ألفاً' }, { en: '~600', ar: 'نحو 600' }, { en: '~8,000', ar: 'نحو 8 آلاف' }], why: { en: 'He was part of the team behind Minly Live.', ar: 'كان ضمن الفريق الذي بنى Minly Live.' } },
  { q: { en: 'Where else could fans watch Minly’s first online concert live?', ar: 'أين أيضاً شاهد الجمهور أول حفلة أونلاين لـ Minly مباشرة؟' }, a: [{ en: 'In cinemas across Saudi Arabia', ar: 'في دور سينما في السعودية' }, { en: 'On a billboard in Times Square', ar: 'على لوحة إعلانية في تايمز سكوير' }, { en: 'Nowhere, it was audio only', ar: 'لا مكان، كانت صوتاً فقط' }], why: { en: 'Bassam set up the live broadcast in multiple cinemas there.', ar: 'جهّز بسام البث المباشر في عدة دور سينما هناك.' } },
  { q: { en: 'Who followed deliveries in Pixelogic’s Operation Manager?', ar: 'من كان يتابع التسليمات في Operation Manager لدى Pixelogic؟' }, a: [{ en: 'Netflix, Disney, Sony Pictures, Amazon and Apple', ar: 'Netflix وDisney وSony Pictures وAmazon وApple' }, { en: 'Only the office printer', ar: 'طابعة المكتب فقط' }, { en: 'Nobody, it was all email', ar: 'لا أحد، كان كل شيء بالبريد' }], why: { en: 'He built it; partners followed delivery progress.', ar: 'بناه بنفسه، وتابع الشركاء تقدم التسليم.' } },
  { q: { en: 'What happened to Flow, which he built alone?', ar: 'ماذا حدث لـ Flow التي بناها وحده؟' }, a: [{ en: 'Its features were merged into Minly’s SDLC platform', ar: 'دُمجت ميزاتها في منصة إدارة التطوير في Minly' }, { en: 'A food delivery app', ar: 'تطبيق توصيل طعام' }, { en: 'A cryptocurrency', ar: 'عملة رقمية' }], why: { en: 'He started it alone, on the side.', ar: 'بدأها وحده إلى جانب عمله.' } },
  { q: { en: 'How many residents does the ORA notifications pipeline reach?', ar: 'كم ساكناً تصلهم إشعارات تطبيق ORA؟' }, a: [{ en: '50,000+', ar: 'أكثر من 50 ألفاً' }, { en: 'About 100', ar: 'نحو 100' }, { en: 'Just the admins', ar: 'المشرفون فقط' }], why: { en: '100,000+ push, SMS and WhatsApp messages a month.', ar: 'أكثر من 100 ألف رسالة شهرياً عبر الإشعارات وSMS وواتساب.' } },
  { q: { en: 'What was his graduation project?', ar: 'ما كان مشروع تخرجه؟' }, a: [{ en: 'A Unity 3D game with Valeo Egypt', ar: 'لعبة Unity 3D مع Valeo مصر' }, { en: 'A cooking blog', ar: 'مدونة طبخ' }, { en: 'A calculator', ar: 'آلة حاسبة' }], why: { en: 'Grade: Excellent. The love of games started early.', ar: 'التقدير: امتياز. حب الألعاب بدأ مبكراً.' } },
  { q: { en: 'What happened to Mezan ERP, his side project?', ar: 'ماذا حدث لنظام ميزان ERP، مشروعه الجانبي؟' }, a: [{ en: 'Built with AI agents, then sold to CYAG', ar: 'بُني بوكلاء الذكاء الاصطناعي ثم بيع لـ CYAG' }, { en: 'It stayed in a drawer', ar: 'بقي في الدرج' }, { en: 'It became a music app', ar: 'صار تطبيق موسيقى' }], why: { en: 'A side project that ended in a sale.', ar: 'مشروع جانبي انتهى ببيعه.' } },
  { q: { en: 'How does the ORA app’s home screen change without an app release?', ar: 'كيف تتغير الشاشة الرئيسية لتطبيق ORA دون إصدار جديد؟' }, a: [{ en: 'The server sends the layout', ar: 'الخادم يرسل التصميم' }, { en: 'Someone updates every phone by hand', ar: 'شخص يحدّث كل هاتف يدوياً' }, { en: 'It never changes', ar: 'لا تتغير أبداً' }], why: { en: 'He built the server-driven home screen.', ar: 'بنى الشاشة الرئيسية التي يتحكم بها الخادم.' } },
];
let boss = null;
function gameContact() {
  $('contact').innerHTML = `<div class="wrap"><div class="boss rv">
    <h2 class="pix">${t(GUI.bossH)}</h2>
    <p>${t(GUI.bossIntro)}</p>
    <div class="boss-arena">
      <div class="fighter" id="player"><img src="assets/bassam.jpg" alt="${t(UI.photoAlt)}" width="96" height="96"><b class="pix">${t(GUI.lv)} 9</b><span class="hearts" id="hearts"></span></div>
      <div class="vs pix">VS</div>
      <div class="fighter enemy" id="enemy"><span class="boss-icon" id="boss-icon" aria-hidden="true">📋</span><b class="pix">${t(GUI.bossName)}</b>
        <div class="hp" role="progressbar" aria-label="HP" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100"><i id="boss-hp" style="width:100%"></i></div><span class="round pix" id="round"></span></div>
    </div>
    <div class="dialog" id="dialog" role="status"></div>
    <div class="moves" id="moves"></div>
    <div class="reward" id="reward" hidden><p class="win pix">${t(GUI.win)}</p><p class="pix small-t">${t(GUI.reward)}</p>
      <div class="ctas"><a class="btn primary" href="mailto:${EMAIL}?subject=${encodeURIComponent('You joined our party')}">${t(UI.email)}</a><a class="btn" ${ext(BOOK)}>${ICON.calendar}${t(UI.book)}</a><a class="btn" ${ext(LINKEDIN)}>LinkedIn</a>${cvBtns()}</div>
      <button type="button" class="linkbtn" id="rematch">${t(GUI.rematch)}</button></div>
    <div class="ctas boss-ctas" id="boss-ctas"><a class="btn" ${ext(BOOK)}>${ICON.calendar}${t(UI.book)}</a><a class="btn" ${ext(LINKEDIN)}>LinkedIn</a>${cvBtns()}</div>
  </div></div>`;
  $('foot').innerHTML = footHtml();
  $('rematch').onclick = startBoss;
  startBoss();
}
function startBoss() {
  boss = { round: 0, hp: 100, hearts: 3, deck: shuffle(BOSS_QS.map((_, i) => i)), busy: false, won: false };
  $('reward').hidden = true; $('boss-ctas').hidden = false; $('moves').hidden = false;
  $('enemy').classList.remove('faint');
  drawBoss(); ask();
}
function drawBoss() {
  const r = BOSS_ROUNDS[Math.min(boss.round, 3)];
  $('boss-hp').style.width = `${boss.hp}%`;
  $('boss-hp').parentElement.setAttribute('aria-valuenow', boss.hp);
  $('boss-icon').textContent = boss.won ? '😵' : r.icon;
  $('round').textContent = boss.won ? '' : `${t(GUI.round)} ${boss.round + 1}/4 · ${t(r.name)}`;
  $('hearts').innerHTML = Array.from({ length: 3 }, (_, i) => `<i class="${i < boss.hearts ? 'on' : ''}">♥</i>`).join('');
  $('hearts').setAttribute('aria-label', `${t(GUI.hearts)}: ${boss.hearts}`);
}
const specialMove = () => `<a class="btn move special" id="special" href="mailto:${EMAIL}?subject=${encodeURIComponent('You joined our party')}">📧 ${t(GUI.special)} <small>${t(GUI.specialNote)}</small></a>`;
function bindSpecial() { $('special').addEventListener('click', () => bossWin()); }
function ask() {
  if (!boss.deck.length) boss.deck = shuffle(BOSS_QS.map((_, i) => i));
  const item = BOSS_QS[boss.deck.pop()];
  boss.busy = false;
  $('dialog').innerHTML = `<span class="pix who">${t(GUI.bossName)} ${t(GUI.asks)}:</span> <span class="q"></span>`;
  $('dialog').querySelector('.q').textContent = t(item.q);
  const opts = shuffle(item.a.map((a, i) => ({ a, right: i === 0 })));
  $('moves').innerHTML = opts.map((o, i) => `<button type="button" class="btn move" data-i="${i}">${t(o.a)}</button>`).join('') + specialMove();
  $('moves').querySelectorAll('[data-i]').forEach(b => b.onclick = () => pick(opts[+b.dataset.i].right, item, b));
  bindSpecial();
}
function pick(right, item, btn) {
  if (boss.busy || boss.won) return; boss.busy = true;
  $('moves').querySelectorAll('[data-i]').forEach(b => { b.disabled = true; });
  btn.classList.add(right ? 'right' : 'wrong');
  const say = (head, cls) => { $('dialog').innerHTML = `<b class="pix ${cls}"></b> <span></span>`; $('dialog').querySelector('b').textContent = head; $('dialog').querySelector('span').textContent = t(item.why); };
  if (right) {
    boss.hp = Math.max(0, boss.hp - 25); sfx('good'); bump($('enemy'), 'hit'); say(t(GUI.hit), 'good');
    drawBoss();
    setTimeout(() => { if (boss.hp <= 0) return bossWin(); boss.round++; drawBoss(); ask(); }, 1500);
  } else {
    boss.hearts--; sfx('bad'); bump($('player'), 'hurt'); say(t(GUI.miss), 'bad');
    drawBoss();
    setTimeout(() => {
      if (boss.hearts > 0) return ask();
      $('dialog').innerHTML = `<b class="pix bad">${t(GUI.fainted)}</b>`;
      $('moves').innerHTML = `<button type="button" class="btn move" id="cont">↻ ${t(GUI.cont)}</button>${specialMove()}`;
      $('cont').onclick = () => { boss.hearts = 3; drawBoss(); ask(); };
      bindSpecial();
    }, 1700);
  }
}
function bossWin() {
  if (boss.won) return;
  boss.won = true; boss.hp = 0; drawBoss();
  $('enemy').classList.add('faint');
  $('dialog').innerHTML = `<b class="pix good">${t(GUI.bossDown)}</b>`;
  $('moves').hidden = true; $('boss-ctas').hidden = true; $('reward').hidden = false;
  sfx('win'); confetti();
  window.gtag?.('event', 'boss_beaten');
  grantBonus('x:boss');
}
