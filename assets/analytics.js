// Google Analytics 4: counts visits and when they happen. No ads, no ad signals.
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

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  var ASK = ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH'];
  var NO_ADS = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
  var choice = null;
  try { choice = localStorage.getItem('analytics-consent'); } catch (e) { /* ignore */ }
  gtag('consent', 'default', Object.assign({ analytics_storage: 'denied', region: ASK }, NO_ADS));
  gtag('consent', 'default', Object.assign({ analytics_storage: 'granted' }, NO_ADS));
  if (choice) gtag('consent', 'update', { analytics_storage: choice === 'yes' ? 'granted' : 'denied' });
  gtag('set', 'allow_google_signals', false);
  gtag('js', new Date());
  gtag('config', ID);

  var s = document.createElement('script');
  s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);

  // Email clicks aren't counted automatically (CV downloads and outbound links are).
  document.addEventListener('click', function (e) {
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
