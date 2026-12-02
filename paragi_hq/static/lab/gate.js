/* Paragi HQ sign-in: the holo ball turns slowly behind the login card. No project data is on this page. */
(function () {
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function rgb() { var v = getComputedStyle(document.documentElement).getPropertyValue('--hud-rgb').split(',').map(function (x) { return (+x || 0) / 255; }); return v.length === 3 ? v : [0.5, 0.78, 1]; }
  try { var t = localStorage.getItem('hq_lab_tune'); if (t) document.documentElement.style.setProperty('--hud-rgb', t); } catch (e) {}
  var el = document.getElementById('pg-intro');
  if (el) {
    var done = function () { if (!el.parentNode) return; el.classList.add('skip'); setTimeout(function () { el.remove(); }, 400); };
    ['click', 'keydown', 'touchstart'].forEach(function (ev) { addEventListener(ev, done, { once: true, passive: true }); });
    setTimeout(function () { el.remove(); }, 3500);
  }
  if (!window.OracleGalaxy) return;
  try {
    var G = new OracleGalaxy({ site: [], radar: [], mkSub: '', esc: function (s) { return String(s); }, rgb: rgb, motion: function () { return reduce ? 0 : 1; } });
    if (!G.gl) return;
    G.active = true; G.mount(document.getElementById('ho-stage'), true); G.intro && G.intro();
  } catch (e) { /* the card works without the ball */ }
})();
