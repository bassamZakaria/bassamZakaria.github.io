// Google Analytics 4: counts visits, when they happen, where they came from and whether they look human.
// No ads, no ad signals, nothing that identifies a person.
// Visitors in the EU, EEA, UK and Switzerland are asked first (a small bar); nobody else sees a bar.
// Open the site once with ?me=1 in a browser to stop counting your own visits there (?me=0 undoes it).
(function () {
  var ID = 'G-HV3TK151Q0';
  var q = location.search;
  try {
    if (/[?&]me=1\b/.test(q)) localStorage.setItem('no-track', '1');
    if (/[?&]me=0\b/.test(q)) localStorage.removeItem('no-track');
    if (localStorage.getItem('no-track') === '1') return;
  } catch (e) { /* storage blocked: track as normal */ }
  if (location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/.test(location.hostname)) return;

  window.dataLayer = window.dataLayer || [];
  var base = {};
  // GA drops custom params given to set/config (the automatic page_view has none), so every other event carries them itself.
  function gtag() { if (arguments[0] === 'event') arguments[2] = Object.assign({}, base, arguments[2]); window.dataLayer.push(arguments); }
  window.gtag = gtag;

  var ASK = ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH'];
  var NO_ADS = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
  var choice = null;
  try { choice = localStorage.getItem('analytics-consent'); } catch (e) { /* ignore */ }
  gtag('consent', 'default', Object.assign({ analytics_storage: 'denied', region: ASK }, NO_ADS));
  gtag('consent', 'default', Object.assign({ analytics_storage: 'granted' }, NO_ADS));
  if (choice) gtag('consent', 'update', { analytics_storage: choice === 'yes' ? 'granted' : 'denied' });
  gtag('set', 'allow_google_signals', false);

  // Where the visit came from, in plain words: cv, linkedin, github, google, ai, email, other site or direct.
  // CV and profile links carry ?utm_source=...; otherwise the referring site decides. (Browsers never
  // expose a visitor's other tabs or history; the referring page is all a site can see.)
  var src = (/[?&]utm_source=([^&#]+)/.exec(q) || [])[1];
  var ref = '';
  try { ref = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : ''; } catch (e) { /* ignore */ }
  if (ref === location.hostname) ref = '';
  var cameFrom = src ? decodeURIComponent(src).toLowerCase()
    : /(^|\.)(linkedin\.com|lnkd\.in)$/.test(ref) ? 'linkedin'
    : /(^|\.)github\.(com|io)$/.test(ref) ? 'github'
    : /(^|\.)(google|bing|duckduckgo|yahoo|yandex|ecosia)\./.test(ref) ? 'search'
    : /(chatgpt\.com|openai\.com|perplexity\.ai|claude\.ai|gemini\.google|copilot\.microsoft|you\.com|deepseek|grok)/.test(ref) ? 'ai'
    : /(mail\.google|outlook\.|mail\.yahoo|proton\.me)/.test(ref) ? 'email'
    : ref ? ref : 'direct';

  // Who it looks like. Known crawlers and AI fetchers name themselves; automated browsers often set
  // navigator.webdriver. Everyone else counts as human only after a real interaction.
  // An AI agent driving a normal browser can still look human: this is a best guess, not proof.
  var ua = navigator.userAgent || '';
  var visitor = /ChatGPT|GPTBot|OAI-SearchBot|Claude|anthropic|Perplexity|Google-Extended|Gemini|Bytespider|CCBot|Amazonbot|Applebot|cohere|YouBot|Diffbot|meta-externalagent/i.test(ua) ? 'ai_agent'
    : /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|lighthouse|pagespeed|gtmetrix|python|curl|wget|httpclient|axios|node-fetch|go-http|java\//i.test(ua) ? 'bot'
    : (navigator.webdriver || /HeadlessChrome|PhantomJS|Puppeteer|Playwright/i.test(ua) || (navigator.languages && navigator.languages.length === 0)) ? 'automated'
    : 'unverified';
  // Only real visits reach Analytics: bots send nothing, and a visit is sent only on its first real interaction.
  if (visitor !== 'unverified') return;

  base = { came_from: cameFrom, visitor_type: 'human' };
  gtag('js', new Date());
  gtag('config', ID, { page_location: location.href });

  var t0 = Date.now(), done = false;
  var onUse = function (e) {
    // Browsers fire a still pointermove when the page changes under a resting cursor; real moves have movement.
    if (done || !e.isTrusted || (e.type === 'pointermove' && !e.movementX && !e.movementY)) return;
    done = true;
    ['pointermove', 'pointerdown', 'keydown', 'touchstart', 'wheel'].forEach(function (k) { removeEventListener(k, onUse, true); });
    gtag('event', 'human_check', { via: e.type, seconds_to_act: Math.round((Date.now() - t0) / 1000) });
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  };
  ['pointermove', 'pointerdown', 'keydown', 'touchstart', 'wheel'].forEach(function (k) { addEventListener(k, onUse, { capture: true, passive: true }); });

  // Email clicks aren't counted automatically (CV downloads and outbound links are).
  document.addEventListener('click', function (e) {
    var dl = e.target.closest && e.target.closest('a[download], a[href$=".pdf"]');
    if (dl && !window.google_tag_manager) gtag('event', 'file_download', { link_url: dl.href, file_name: dl.href.split('/').pop() });
    var a = e.target.closest && e.target.closest('a[href^="mailto:"]');
    if (a) gtag('event', 'email_click', { link_text: (a.textContent || '').trim().slice(0, 60) });
  });

  // The bar only shows for European time zones, and only until the visitor answers.
  var tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { /* ignore */ }
  if (choice || !/^(Europe\/|Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe))/.test(tz)) return;

  function showBar() {
    var m = /[?&]lang=(\w+)/.exec(location.search), saved = null;
    try { saved = localStorage.getItem('lang'); } catch (e) { /* ignore */ }
    var ar = m ? m[1] === 'ar' : (saved === 'ar' || document.documentElement.lang === 'ar');
    var bar = document.createElement('div');
    bar.className = 'consent-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', ar ? 'ملفات تعريف الارتباط' : 'Cookies');
    bar.innerHTML = '<p></p><div><button type="button" data-c="yes"></button><button type="button" data-c="no"></button></div>';
    bar.querySelector('p').textContent = ar
      ? 'يستخدم هذا الموقع ملفات Google Analytics لعدّ الزيارات فقط، بلا إعلانات. هل توافق؟'
      : 'This site uses Google Analytics cookies only to count visits. No ads. OK?';
    bar.querySelector('[data-c="yes"]').textContent = ar ? 'موافق' : 'Accept';
    bar.querySelector('[data-c="no"]').textContent = ar ? 'رفض' : 'Decline';
    bar.addEventListener('click', function (e) {
      var c = e.target.getAttribute && e.target.getAttribute('data-c');
      if (!c) return;
      try { localStorage.setItem('analytics-consent', c); } catch (err) { /* ignore */ }
      gtag('consent', 'update', { analytics_storage: c === 'yes' ? 'granted' : 'denied' });
      bar.remove();
    });
    document.body.appendChild(bar);
  }
  if (document.body) showBar(); else document.addEventListener('DOMContentLoaded', showBar);
})();
