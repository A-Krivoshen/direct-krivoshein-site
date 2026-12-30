(function () {
  'use strict';
  var KEY = 'krv-cookie-ok';
  var banner = document.getElementById('krv-cookie');
  var okBtn = document.getElementById('krv-cookie-ok');
  var noBtn = document.getElementById('krv-cookie-no');
  var choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) {}

  function hide() {
    if (!banner) return;
    banner.classList.remove('is-visible');
    banner.setAttribute('hidden', '');
  }
  function show() {
    if (!banner) return;
    banner.removeAttribute('hidden');
    banner.classList.add('is-visible');
  }

  /* Metrika and Webvisor start only after «Понятно». */
  function loadMetrika() {
    var id = window.__KRV_METRIKA_ID;
    if (!id || window.__krvMetrikaLoaded) return;
    window.__krvMetrikaLoaded = true;
    var src = 'https://mc.yandex.ru/metrika/tag.js?id=' + id;
    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
      m[i].l = 1 * new Date();
      for (var j = 0; j < document.scripts.length; j++) {
        if (document.scripts[j].src === r) return;
      }
      k = e.createElement(t);
      a = e.getElementsByTagName(t)[0];
      k.async = 1;
      k.src = r;
      a.parentNode.insertBefore(k, a);
    })(window, document, 'script', src, 'ym');
    try {
      ym(id, 'init', {
        ssr: true,
        webvisor: true,
        clickmap: true,
        accurateTrackBounce: true,
        trackLinks: true
      });
    } catch (e) {}
  }

  if (choice === '1') {
    hide();
    loadMetrika();
  } else if (choice === '0') {
    hide();
  } else {
    show();
  }
  if (okBtn) {
    okBtn.addEventListener('click', function () {
      try { localStorage.setItem(KEY, '1'); } catch (e) {}
      hide();
      loadMetrika();
    });
  }
  if (noBtn) {
    noBtn.addEventListener('click', function () {
      try { localStorage.setItem(KEY, '0'); } catch (e) {}
      hide();
    });
  }
})();
