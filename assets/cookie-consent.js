/*
  Cookie consent bar — LGPD (Lei 13.709/2018).
  Shared by index.html and privacidade.html. No external dependencies.
  Stores the visitor's choice in localStorage and broadcasts a
  'rc:cookie-consent' event so pages can react (e.g. only load the
  Google Maps embed once non-essential cookies are accepted).
*/
(function(){
  "use strict";

  var STORAGE_KEY = 'rc_cookie_consent';
  var EVENT_NAME = 'rc:cookie-consent';

  var TXT = {
    pt: {
      msg: 'Usamos cookies essenciais para o funcionamento do site. Mediante seu consentimento, também usamos recursos de terceiros (como o mapa do Google) que podem definir cookies próprios. Saiba mais na nossa',
      accept: 'Aceitar todos',
      essential: 'Somente essenciais',
      policy: 'Política de Privacidade'
    },
    en: {
      msg: 'We use essential cookies for the site to work. With your consent, we also use third-party features (like the Google map) that may set their own cookies. Learn more in our',
      accept: 'Accept all',
      essential: 'Essential only',
      policy: 'Privacy Policy'
    }
  };

  function currentLang(){
    return (document.documentElement.lang || 'pt').toLowerCase().indexOf('en') === 0 ? 'en' : 'pt';
  }

  function readConsent(){
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch(e){ return null; }
  }

  function writeConsent(status){
    var data = { status: status, ts: Date.now() };
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch(e){}
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: data }));
    return data;
  }

  var banner = null;

  function injectStyles(){
    if (document.getElementById('rccStyles')) return;
    var css =
      '#rcCookieBar{position:fixed;left:0;right:0;bottom:0;z-index:55;transform:translateY(110%);opacity:0;transition:transform .5s cubic-bezier(.2,.7,.2,1),opacity .5s ease;pointer-events:none}' +
      '#rcCookieBar.rcc-open{transform:translateY(0);opacity:1;pointer-events:auto}' +
      '.rcc-inner{max-width:1100px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;gap:14px 24px;padding:20px 24px;background:rgba(13,9,4,.97);backdrop-filter:blur(16px);border-top:1px solid rgba(201,162,75,.3);box-shadow:0 -20px 50px -20px rgba(0,0,0,.6)}' +
      '.rcc-msg{flex:1 1 320px;margin:0;font-family:"Lora",serif;font-size:13.5px;line-height:1.6;color:#c9b9a1}' +
      '.rcc-msg .rcc-link{font-family:inherit;font-size:inherit;color:#e6c877;text-decoration:underline}' +
      '.rcc-msg .rcc-link:hover{color:#f6e4a1}' +
      '.rcc-actions{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-left:auto}' +
      '.rcc-btn{font-family:"Jost",sans-serif;font-size:12.5px;letter-spacing:.04em;text-transform:uppercase;border-radius:999px;padding:11px 20px;cursor:pointer;white-space:nowrap;min-height:44px}' +
      '.rcc-btn-outline{background:none;border:1px solid rgba(201,162,75,.5);color:#e9dfd0}' +
      '.rcc-btn-outline:hover{border-color:#e6c877;color:#f6e4a1}' +
      '.rcc-btn-gold{border:none;background:linear-gradient(135deg,#f6e4a1,#c9a24b 55%,#9a7729);color:#1a1206;font-weight:500;box-shadow:0 10px 28px -12px rgba(201,162,75,.65)}' +
      '.rcc-btn-gold:hover{filter:brightness(1.07)}' +
      '@media(max-width:640px){.rcc-inner{padding:16px 18px calc(16px + env(safe-area-inset-bottom,0px))}.rcc-actions{width:100%;margin-left:0}.rcc-btn{flex:1 1 auto;text-align:center}}';
    var style = document.createElement('style');
    style.id = 'rccStyles';
    style.textContent = css;
    document.head.appendChild(style);
  }

  function buildBanner(){
    if (banner) return banner;
    var wrap = document.createElement('div');
    wrap.id = 'rcCookieBar';
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('aria-label', 'Cookies');
    wrap.innerHTML =
      '<div class="rcc-inner">' +
        '<p class="rcc-msg"><span class="rcc-msg-text"></span> <a class="rcc-link" href="./privacidade.html#cookies"></a>.</p>' +
        '<div class="rcc-actions">' +
          '<button type="button" class="rcc-btn rcc-btn-outline" data-choice="essential"></button>' +
          '<button type="button" class="rcc-btn rcc-btn-gold" data-choice="all"></button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(wrap);
    banner = wrap;
    wrap.querySelectorAll('[data-choice]').forEach(function(btn){
      btn.addEventListener('click', function(){
        writeConsent(btn.getAttribute('data-choice'));
        hideBanner();
      });
    });
    return wrap;
  }

  function renderText(){
    if (!banner) return;
    var t = TXT[currentLang()];
    banner.querySelector('.rcc-msg-text').textContent = t.msg;
    banner.querySelector('.rcc-link').textContent = t.policy;
    banner.querySelector('[data-choice="essential"]').textContent = t.essential;
    banner.querySelector('[data-choice="all"]').textContent = t.accept;
  }

  function showBanner(){
    injectStyles();
    buildBanner();
    renderText();
    requestAnimationFrame(function(){ banner.classList.add('rcc-open'); });
  }

  function hideBanner(){
    if (banner) banner.classList.remove('rcc-open');
  }

  function init(){
    var existing = readConsent();
    if (existing) {
      window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: existing }));
    } else {
      showBanner();
    }
    document.addEventListener('click', function(e){
      var btn = e.target.closest && e.target.closest('.langbtn[data-lang]');
      if (btn) renderText();
    });
  }

  window.RC_CONSENT = {
    get: readConsent,
    set: writeConsent,
    reset: function(){ try { localStorage.removeItem(STORAGE_KEY); } catch(e){} },
    openPreferences: showBanner
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
