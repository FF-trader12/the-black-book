/* Paragi HQ sign-in: the holo ball turns slowly behind the login card. No project data is on this page. */
(function () {
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function rgb() { var v = getComputedStyle(document.documentElement).getPropertyValue('--hud-rgb').split(',').map(function (x) { return (+x || 0) / 255; }); return v.length === 3 ? v : [0.5, 0.78, 1]; }
  try { var t = localStorage.getItem('hq_lab_tune'); if (t) document.documentElement.style.setProperty('--hud-rgb', t); } catch (e) {}
  var el = document.getElementById('pg-intro');
  if (el) {
    var done = function () { if (!el.parentNode) return; el.classList.add('skip'); setTimeout(function () { el.remove(); }, 500); };
    ['click', 'keydown', 'touchstart'].forEach(function (ev) { addEventListener(ev, done, { once: true, passive: true }); });
    setTimeout(function () { el.remove(); }, 4100);
  }
  if (!window.OracleGalaxy) return;
  try {
    var G = new OracleGalaxy({ site: [], radar: [], mkSub: '', esc: function (s) { return String(s); }, rgb: rgb, motion: function () { return reduce ? 0 : 1; } });
    if (!G.gl) return;
    G.active = true; G.mount(document.getElementById('ho-stage'), true); setTimeout(function () { G.intro && G.intro(); }, el && el.parentNode && !reduce ? 2650 : 0);
  } catch (e) { /* the card works without the ball */ }
})();
/* lock screen: live clock, a drifting candlestick tape, any tap or key brings up the password card */
(function () {
  var sb = document.getElementById('pg-standby'); if (!sb) return;
  var clk = document.getElementById('sb-clock'), dt = document.getElementById('sb-date');
  function tick() { var d = new Date(); clk.textContent = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); dt.textContent = d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }); }
  tick(); setInterval(tick, 10000);
  var tape = sb.querySelector('.sb-tape'), n = Math.ceil(innerWidth / 12), v = 30;
  for (var i = 0; i < n; i++) {
    var b = document.createElement('b'), up = Math.random() > 0.35; v = Math.max(8, Math.min(80, v + (up ? 1 : -1) * (2 + Math.random() * 6)));
    if (!up) b.className = 'dn';
    b.style.setProperty('height', (6 + Math.random() * 18) + 'px'); b.style.setProperty('margin-bottom', v + 'px');
    b.style.setProperty('animation-delay', (-Math.random() * 3.2).toFixed(2) + 's');
    tape.appendChild(b);
  }
  function wake() { if (document.body.classList.contains('wake')) return; document.body.classList.add('wake'); var u = document.querySelector('.pg-gate input[name=username]'); if (u) setTimeout(function () { u.focus(); }, 300); }
  sb.addEventListener('click', wake); addEventListener('keydown', wake, { once: true });
})();
