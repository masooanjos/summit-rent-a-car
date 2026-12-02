/*
 * Google Consent Mode v2 + Google Tag Manager.
 * Fica em arquivo externo (e não inline no HTML) para respeitar a
 * Content-Security-Policy do .htaccess (script-src 'self', sem 'unsafe-inline').
 * Carregado com defer no <head>, antes dos demais scripts da página.
 */

// Ativa folhas de estilo carregadas de forma assíncrona (sem onload inline, respeitando a CSP)
(function (d) {
  d.querySelectorAll('link[data-async-css]').forEach(function (link) {
    function enable() { link.media = 'all'; }
    if (link.sheet) enable();
    else link.addEventListener('load', enable, { once: true });
  });
})(document);

// Consent Mode: tudo negado por padrão até o aceite no banner
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
(function () {
  var accepted = false;
  try { accepted = localStorage.getItem('summit_consent') === 'accepted'; } catch (e) {}
  var v = accepted ? 'granted' : 'denied';
  gtag('consent', 'default', {
    analytics_storage: v,
    ad_storage: v,
    ad_user_data: v,
    ad_personalization: v,
    functionality_storage: 'granted',
    security_storage: 'granted'
  });
})();

// Google Tag Manager: carrega logo após a renderização inicial ou na primeira interação
(function (w, d, s, l, i) {
  var loaded = false;
  function loadGtm() {
    if (loaded) return;
    loaded = true;
    w[l] = w[l] || [];
    w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var f = d.getElementsByTagName(s)[0], j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : '';
    j.async = true;
    j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
    f.parentNode.insertBefore(j, f);
  }

  if (/gtm_debug|tagassistant/i.test((w.location && w.location.search) + (d.referrer || ''))) {
    loadGtm();
    return;
  }

  var evs = ['pointerdown', 'pointermove', 'keydown', 'touchstart', 'scroll'];
  function onInteract() {
    evs.forEach(function (ev) { w.removeEventListener(ev, onInteract, { passive: true }); });
    loadGtm();
  }
  evs.forEach(function (ev) { w.addEventListener(ev, onInteract, { passive: true, once: true }); });

  function scheduleAfterLoad() {
    w.setTimeout(loadGtm, 4500);
  }
  if (d.readyState === 'complete') scheduleAfterLoad();
  else w.addEventListener('load', scheduleAfterLoad, { once: true });
})(window, document, 'script', 'dataLayer', 'GTM-W9N7584C');
