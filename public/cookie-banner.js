/* Cookie banner for Aroheina.Online (plain HTML pages).
   Injects the banner markup itself, so pages only need one <script> tag.
   Replace GTM-XXXXXXX with your container ID. */
(function () {
  var GTM_ID = 'GTM-NNGH7RT5';
  var KEY = 'cookie-consent';
  var MAX_AGE = 365 * 24 * 60 * 60 * 1000; // 12 months

  function getChoice() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY));
      if (v && Date.now() - v.t < MAX_AGE) return v.c;
    } catch (e) {}
    return null;
  }
  function setChoice(c) {
    try { localStorage.setItem(KEY, JSON.stringify({ c: c, t: Date.now() })); } catch (e) {}
  }

  function loadGTM() {
    if (window.__gtmLoaded) return;
    window.__gtmLoaded = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
    document.head.appendChild(s);
  }

  function clearCookies() {
    var host = location.hostname;
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (/^(_ga|_gid|_clck|_clsk|MUID|CLID|ANONCHK|SM|MR)/.test(n)) {
        ['', host, '.' + host].forEach(function (d) {
          document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' +
            (d ? '; domain=' + d : '');
        });
      }
    });
  }

  function init() {
    var banner = document.createElement('div');
    banner.id = 'cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Cookie consent');
    banner.hidden = true;
    banner.innerHTML =
      '<p>I\u2019d like to use Google Analytics and Microsoft Clarity cookies to see how ' +
      'this site is used. Nothing is loaded unless you accept. ' +
      '<a href="/privacy/#cookies">Privacy and cookie details</a></p>' +
      '<div class="cb-actions">' +
      '<button type="button" id="cb-accept" class="cb-btn cb-accept">Accept</button>' +
      '<span class="cb-or">or</span>' +
      '<button type="button" id="cb-reject" class="cb-btn cb-reject">Reject</button>' +
      '</div>';
    document.body.appendChild(banner);

    document.getElementById('cb-accept').addEventListener('click', function () {
      setChoice('yes'); banner.hidden = true; loadGTM();
    });
    document.getElementById('cb-reject').addEventListener('click', function () {
      var wasYes = getChoice() === 'yes';
      setChoice('no'); banner.hidden = true; clearCookies();
      if (wasYes) location.reload();
    });

    var link = document.getElementById('cookie-settings');
    if (link) link.addEventListener('click', function (e) {
      e.preventDefault(); banner.hidden = false;
    });

    var choice = getChoice();
    if (choice === 'yes') loadGTM();
    else if (!choice) banner.hidden = false;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
