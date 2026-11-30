// Game view: the same content as a quest game. Loaded before app.js; uses its helpers at call time.
const GUI = {
  nav: { route: { en: 'World map', ar: 'الخريطة' }, work: { en: 'Quests', ar: 'المهام' }, infra: { en: 'Dungeons', ar: 'الزنازين' }, side: { en: 'Side quests', ar: 'مهام جانبية' }, skills: { en: 'Skill tree', ar: 'شجرة المهارات' }, contact: { en: 'Final boss', ar: 'الزعيم الأخير' } },
  cls: { en: 'Class: Squad Lead · Full-stack', ar: 'الفئة: قائد فريق · مطور شامل' },
  lv: { en: 'LV', ar: 'المستوى' },
  lvNote: { en: 'one level per year shipping', ar: 'مستوى لكل سنة من الإطلاق' },
  guild: { en: 'Guild', ar: 'النقابة' }, guildV: { en: 'Minly', ar: 'Minly' },
  base: { en: 'Home base', ar: 'المقر' }, baseV: { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' },
  party: { en: 'Can join', ar: 'يمكنه الانضمام' }, partyV: { en: 'Full-time parties, remote or with relocation anywhere; part-time and freelance too', ar: 'فرق بدوام كامل، عن بُعد أو مع الانتقال إلى أي مكان؛ ودوام جزئي وعمل مستقل أيضاً' },
  start: { en: 'Press start', ar: 'ابدأ اللعب' },
  howH: { en: 'How to play', ar: 'طريقة اللعب' },
  how: [
    { en: 'Pick a world on the map, or use the ← → keys.', ar: 'اختر عالماً من الخريطة، أو استخدم المفاتيح ← →.' },
    { en: 'Open quests to read what Bassam built. Each one earns you XP.', ar: 'افتح المهام لتقرأ ما بناه بسام، وكل مهمة تمنحك نقاط خبرة.' },
    { en: 'Unlock all the achievements, then beat the final boss.', ar: 'افتح كل الإنجازات، ثم اهزم الزعيم الأخير.' },
  ],
  yourXp: { en: 'Your XP', ar: 'نقاط خبرتك' },
  ach: { en: 'Achievements', ar: 'الإنجازات' },
  mapH: { en: 'World map', ar: 'خريطة العالم' },
  mapIntro: { en: 'Four worlds cleared, one still to unlock. Click a world to travel there.', ar: 'أربعة عوالم أُنجزت، وواحد ينتظر الفتح. اضغط على عالم للسفر إليه.' },
  mapIntroNew: { en: 'Start where Bassam is now and travel back in time. The next world is still locked. Click a world to travel there.', ar: 'ابدأ من حيث يقف بسام الآن وعُد بالزمن إلى الوراء. العالم التالي ما زال مغلقاً. اضغط على عالم للسفر إليه.' },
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
  reward: { en: 'Reward', ar: 'المكافأة' },
  main: { en: 'Main quest', ar: 'مهمة رئيسية' },
  sideH: { en: 'Side quests', ar: 'المهام الجانبية' },
  sideIntro: { en: 'Built outside the guild, for fun and sometimes for money.', ar: 'بُنيت خارج النقابة، للمتعة وأحياناً للمال.' },
  infraH: { en: 'Dungeon maps', ar: 'خرائط الزنازين' },
  infraIntro: { en: 'Where the requests go when nobody is watching. The glowing dot is a request on its way there and back.', ar: 'إلى أين تذهب الطلبات عندما لا يراقبها أحد. النقطة المضيئة طلب في رحلة ذهاب وعودة.' },
  treeH: { en: 'Skill tree', ar: 'شجرة المهارات' },
  treeIntro: { en: 'Each bar counts the quests that used that branch.', ar: 'كل شريط يعد المهام التي استخدمت هذا الفرع.' },
  quests: { en: 'quests', ar: 'مهام' },
  bossH: { en: 'Final boss: your hiring process', ar: 'الزعيم الأخير: عملية التوظيف لديك' },
  bossIntro: { en: 'It has many rounds and a lot of HP. Luckily, one move is super effective.', ar: 'لديه جولات كثيرة وطاقة كبيرة، لكن لحسن الحظ هناك حركة فعّالة جداً.' },
  bossName: { en: 'Hiring process', ar: 'عملية التوظيف' },
  attack: { en: 'Use “Email Bassam”', ar: 'استخدم “راسل بسام”' },
  win: { en: 'Super effective! Bassam joined your party.', ar: 'فعّالة جداً! انضم بسام إلى فريقك.' },
  toastXp: { en: 'Quest complete', ar: 'اكتملت المهمة' },
  toastAch: { en: 'Achievement unlocked', ar: 'تم فتح إنجاز' },
  reset: { en: 'Reset progress', ar: 'إعادة التقدم' },
};

// Achievements: unlocked when the visitor completes the linked quest. All are real facts from the content.
const ACHIEVEMENTS = [
  { quest: 'opman', icon: '🎬', name: { en: 'Hollywood credits', ar: 'اعتمادات هوليوود' }, desc: { en: 'Built the system behind deliveries for Netflix, Disney, Sony Pictures, Amazon and Apple.', ar: 'بنى النظام خلف التسليم لـ Netflix وDisney وSony Pictures وAmazon وApple.' } },
  { quest: 'live', icon: '🎤', name: { en: 'Crowd control', ar: 'السيطرة على الجمهور' }, desc: { en: 'About 60,000 fans watched Minly Live through his front-end.', ar: 'نحو 60 ألف معجب شاهدوا Minly Live عبر واجهته.' } },
  { quest: 'olympus', icon: '💍', name: { en: 'One codebase to rule them all', ar: 'كود واحد يحكم الجميع' }, desc: { en: 'Three developer brands on one white-label platform.', ar: 'ثلاث علامات عقارية على منصة واحدة.' } },
  { quest: 'apps', icon: '📱', name: { en: '100K club', ar: 'نادي الـ 100 ألف' }, desc: { en: '100K+ Android installs on the Minly app.', ar: 'أكثر من 100 ألف تثبيت لتطبيق Minly على أندرويد.' } },
  { quest: 'ora', icon: '⚡', name: { en: 'Speedrunner', ar: 'سباق السرعة' }, desc: { en: 'Mentored the engineer who cut an app’s startup from 10 s to under 1 s.', ar: 'أرشد المهندس الذي خفّض تشغيل التطبيق من 10 ثوانٍ إلى أقل من ثانية.' } },
  { quest: 'flow', icon: '🛠️', name: { en: 'Toolsmith', ar: 'صانع الأدوات' }, desc: { en: 'Built Flow alone; it became the base of the platform that replaced Jira and ClickUp.', ar: 'بنى Flow وحده، وصار أساس المنصة التي حلت محل Jira وClickUp.' } },
  { quest: 'mezan', icon: '💰', name: { en: 'Shipped and sold', ar: 'أُطلق وبيع' }, desc: { en: 'Built Mezan ERP with AI agents and sold it to CYAG.', ar: 'بنى ميزان بوكلاء الذكاء الاصطناعي وباعه لـ CYAG.' } },
  { quest: 'moderation', icon: '🛡️', name: { en: 'Moderator of two tongues', ar: 'مشرف بلغتين' }, desc: { en: 'Part of the team behind Arabic/English AI chat moderation.', ar: 'ضمن فريق الإشراف الذكي على المحادثات بالعربية والإنجليزية.' } },
  { quest: 'valeo', icon: '🎮', name: { en: 'Origin story', ar: 'قصة البداية' }, desc: { en: 'His graduation project was already a game: Unity 3D, with Valeo Egypt.', ar: 'كان مشروع تخرجه لعبة بالفعل: Unity 3D مع Valeo مصر.' } },
];

const GAME_KEY = 'game-progress';
const Order = Object.freeze({ NEW: 'new', OLD: 'old' });
let playOrder = Order.NEW;
try { if (localStorage.getItem('game-order') === Order.OLD) playOrder = Order.OLD; } catch { /* storage off */ }
const setOrder = o => { playOrder = o; worldIdx = -1; try { localStorage.setItem('game-order', o); } catch { /* storage off */ } render(); };
// Worlds in play order: newest first starts at the current job and walks back in time.
const worldsInOrder = () => (playOrder === Order.NEW ? [...COMPANIES] : [...COMPANIES].reverse());
const orderSwitch = () => `<div class="switch order-switch" role="group" aria-label="${t(GUI.orderLabel)}">${[Order.NEW, Order.OLD].map(o => `<button type="button" data-order="${o}" aria-pressed="${o === playOrder}">${t(o === Order.NEW ? GUI.newest : GUI.oldest)}</button>`).join('')}</div>`;
const bindOrder = root => root.querySelectorAll('[data-order]').forEach(b => b.onclick = () => setOrder(b.dataset.order));
let claimed = new Set();
try { claimed = new Set(JSON.parse(localStorage.getItem(GAME_KEY) || '[]')); } catch { /* storage off */ }
const saveClaimed = () => { try { localStorage.setItem(GAME_KEY, JSON.stringify([...claimed])); } catch { /* storage off */ } };

const allQuests = () => [...COMPANIES.flatMap(c => c.projects.map(p => ({ ...p, world: c.id }))), ...SIDE.map(p => ({ ...p, world: 'side' }))];
const questXp = p => 100 + 25 * (p.points?.length || 0) + (p.impact ? 50 : 0);
const totalXp = () => allQuests().reduce((s, p) => s + questXp(p), 0);
const myXp = () => allQuests().filter(p => claimed.has(p.id)).reduce((s, p) => s + questXp(p), 0);
const unlocked = () => ACHIEVEMENTS.filter(a => claimed.has(a.quest));

function hudHtml() {
  const pct = Math.round((myXp() / totalXp()) * 100);
  return `<div class="hud-row"><span class="pix">${t(GUI.yourXp)}</span><b>${myXp()} / ${totalXp()}</b></div>
    <div class="xpbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="${t(GUI.yourXp)}"><i style="width:${pct}%"></i></div>
    <div class="hud-row"><span class="pix">${t(GUI.ach)}</span><b>${unlocked().length} / ${ACHIEVEMENTS.length}</b></div>`;
}
function updateHud() {
  document.querySelectorAll('[data-hud]').forEach(el => { el.innerHTML = hudHtml(); });
  const ach = document.getElementById('ach-grid'); if (ach) ach.innerHTML = achGrid();
}
const achGrid = () => ACHIEVEMENTS.map(a => {
  const on = claimed.has(a.quest);
  return `<div class="ach ${on ? 'on' : ''}" title="${on ? t(a.desc) : t(GUI.locked)}"><span class="ai" aria-hidden="true">${on ? a.icon : '🔒'}</span><span><b>${t(a.name)}</b><small>${on ? t(a.desc) : t(GUI.locked)}</small></span></div>`;
}).join('');

function toast(title, text) {
  const box = document.getElementById('toasts'); if (!box) return;
  const el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status');
  el.innerHTML = `<b class="pix">${title}</b><span></span>`; el.querySelector('span').textContent = text;
  box.appendChild(el); setTimeout(() => el.classList.add('out'), 2600); setTimeout(() => el.remove(), 3200);
}

function claim(p) {
  if (claimed.has(p.id)) return;
  claimed.add(p.id); saveClaimed();
  toast(`${t(GUI.toastXp)} · +${questXp(p)} XP`, t(p.name));
  const a = ACHIEVEMENTS.find(x => x.quest === p.id);
  if (a) setTimeout(() => toast(`${a.icon} ${t(GUI.toastAch)}`, t(a.name)), 500);
  updateHud();
}

/* hero */
function gameHero() {
  const years = 9;
  $('hero').innerHTML = `<div class="hero game-hero">
    <div class="char rv">
      <div class="char-top">
        <div class="portrait"><img src="assets/bassam.jpg" alt="${t(UI.photoAlt)}" width="132" height="132"><span class="lvl pix">${t(GUI.lv)} ${years}</span></div>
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
      <div class="ctas"><a class="btn primary pixbtn" href="#route">▶ ${t(GUI.start)}</a><a class="btn" href="mailto:${EMAIL}">${t(UI.email)}</a><a class="btn" href="${CV_SHORT}" download>${t(UI.cv)}</a></div>
    </div>
    <div class="howto rv">
      <h2 class="pix">${t(GUI.howH)}</h2>
      <ol>${GUI.how.map(h => `<li>${t(h)}</li>`).join('')}</ol>
      <div class="hud-card" data-hud>${hudHtml()}</div>
      <h3 class="pix small">${t(GUI.ach)}</h3>
      <div class="achs" id="ach-grid">${achGrid()}</div>
      <button type="button" class="linkbtn" id="reset-game">${t(GUI.reset)}</button>
    </div>
  </div>`;
  $('reset-game').onclick = () => { claimed.clear(); saveClaimed(); render(); };
}

/* world map */
let worldIdx = -1;
function gameRoute() {
  const past = worldsInOrder().map(c => ({ id: c.id, name: c.org, when: c.when, state: c.kind === Kind.NOW ? 'cur' : 'clear' }));
  const next = { id: 'next', name: UI.nextName, when: UI.nextWhen, state: 'lock' };
  const nodes = playOrder === Order.NEW ? [next, ...past] : [...past, next];
  if (worldIdx < 0) worldIdx = nodes.findIndex(n => n.state === 'cur');
  const W = 1000, H = 330, xs = nodes.map((_, i) => 90 + i * ((W - 180) / (nodes.length - 1))), ys = nodes.map((_, i) => (i % 2 ? 80 : 180));
  const path = xs.map((x, i) => `${i ? 'L' : 'M'}${x} ${ys[i]}`).join(' ');
  const label = n => n.state === 'clear' ? GUI.cleared : n.state === 'cur' ? GUI.current : GUI.locked;
  $('route').innerHTML = `<div class="wrap">
    <div class="map-head"><h2 class="pix" id="route-h">${t(GUI.mapH)}</h2>${orderSwitch()}</div>
    <p class="intro">${t(playOrder === Order.NEW ? GUI.mapIntroNew : GUI.mapIntro)}</p>
    <div class="map rv" id="map" tabindex="0" aria-label="${t(GUI.mapH)}">
      <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <path d="${path}" class="trail"/>
        ${nodes.map((n, i) => `<g class="castle ${n.state}" transform="translate(${xs[i]} ${ys[i]})"><circle r="30"/><text y="8" text-anchor="middle">${n.state === 'lock' ? '🔒' : n.state === 'cur' ? '🏰' : '🚩'}</text></g>`).join('')}
      </svg>
      <img class="hero-sprite" id="sprite" src="assets/bassam.jpg" alt="" width="54" height="54">
      <div class="map-labels">${nodes.map((n, i) => `<button type="button" class="world-btn ${n.state}" data-w="${i}" style="left:${(xs[i] / W) * 100}%;top:${((ys[i] + 46) / H) * 100}%">
        <span class="pix">${n.state === 'lock' ? t(GUI.nextWorld) : `${t(GUI.world)} ${past.indexOf(n) + 1}`}</span><b>${t(n.name)}</b><small>${t(label(n))} · ${t(n.when)}</small></button>`).join('')}</div>
    </div>
  </div>`;
  const go = (i, jumpTo) => {
    worldIdx = Math.max(0, Math.min(nodes.length - 1, i));
    const s = $('sprite'); s.style.left = `${(xs[worldIdx] / W) * 100}%`; s.style.top = `${((ys[worldIdx] - 62) / H) * 100}%`;
    $('map').querySelectorAll('.world-btn').forEach((b, k) => b.classList.toggle('sel', k === worldIdx));
    if (jumpTo) jump(nodes[worldIdx].id === 'next' ? 'contact' : 'co-' + nodes[worldIdx].id);
  };
  $('map').querySelectorAll('.world-btn').forEach(b => b.onclick = () => go(+b.dataset.w, true));
  $('map').onkeydown = e => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (d) { go(worldIdx + (lang === Lang.AR ? -d : d)); e.preventDefault(); }
    if (e.key === 'Enter') go(worldIdx, true);
  };
  bindOrder($('route'));
  requestAnimationFrame(() => go(worldIdx));
}

/* quests */
function questCard(p, mainQuest) {
  const done = claimed.has(p.id);
  return `<article class="quest rv ${done ? 'done' : ''}" id="p-${p.id}" data-cats="${(p.cats || []).join(' ')}">
    <div class="q-head"><span class="q-badge pix">${mainQuest ? t(GUI.main) : (p.impact ? t(p.impact) : '')}</span><span class="q-xp pix">+${questXp(p)} XP</span></div>
    <h4>${t(p.name)}</h4>
    <p class="tag">${t(p.tagline)}</p>
    <details data-quest="${p.id}" ${done ? 'open' : ''}><summary class="pixbtn">${done ? `✓ ${t(GUI.done)}` : `⚔ ${t(GUI.accept)}`}</summary><div class="body">
      ${p.role ? `<p class="myrole">${t(p.role)}</p>` : ''}
      ${videoList(p.videos)}
      ${p.flow ? flowDiagram() : ''}
      ${p.points?.length ? `<ul>${p.points.map(x => `<li>${t(x)}</li>`).join('')}</ul>` : ''}
      <p class="stack">${p.stack}</p>
      <div class="links">${linkList(p.links)}${p.repo && !p.private ? `<a ${ext(`${GITHUB}/${p.repo}`)}>${t(UI.viewCode)}</a>` : ''}${p.live ? `<a ${ext(p.live)}>${t(UI.liveSite)}</a>` : ''}${p.private ? `<span class="private">${t(UI.private)}</span>` : ''}</div>
    </div></details>
  </article>`;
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
      </div>
      <div class="quests" data-scope="${c.id}">${c.projects.map((p, k) => questCard(p, k === 0)).join('')}</div>
    </div>`).join('')}
  </div>`;
  bindQuests($('work'));
  bindOrder($('work'));
}
function gameSide() {
  $('side').innerHTML = `<div class="wrap"><h2 class="pix">${t(GUI.sideH)}</h2><p class="intro">${t(GUI.sideIntro)}</p>
    <div class="quests">${SIDE.map(p => questCard(p, false)).join('')}</div></div>`;
  bindQuests($('side'));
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

/* final boss */
function gameContact() {
  $('contact').innerHTML = `<div class="wrap"><div class="boss rv">
    <h2 class="pix">${t(GUI.bossH)}</h2>
    <p>${t(GUI.bossIntro)}</p>
    <div class="boss-arena">
      <div class="fighter"><img src="assets/bassam.jpg" alt="${t(UI.photoAlt)}" width="96" height="96"><b class="pix">${t(GUI.lv)} 9</b></div>
      <div class="vs pix">VS</div>
      <div class="fighter enemy"><span class="boss-icon" aria-hidden="true">📋</span><b class="pix">${t(GUI.bossName)}</b>
        <div class="hp"><i id="boss-hp" style="width:100%"></i></div></div>
    </div>
    <div class="ctas"><button type="button" class="btn primary pixbtn" id="attack">⚔ ${t(GUI.attack)}</button><a class="btn" ${ext(LINKEDIN)}>LinkedIn</a>${cvBtns()}</div>
    <p class="win pix" id="win" hidden>${t(GUI.win)}</p>
  </div></div>`;
  $('foot').innerHTML = `<div class="wrap">© Bassam Zakaria · ${t(UI.footer)}</div>`;
  $('attack').onclick = () => {
    $('boss-hp').style.width = '0%'; document.querySelector('.enemy').classList.add('hit');
    setTimeout(() => { $('win').hidden = false; confetti(); }, reduceMotion.matches ? 0 : 700);
    setTimeout(() => { location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('You joined our party')}`; }, reduceMotion.matches ? 300 : 1800);
  };
}
