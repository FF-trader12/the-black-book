/* Background: faint glowing candlesticks drifting by, echoing the Paragi brand art. */
(function () {
  "use strict";
  const c = document.getElementById("fx");
  if (!c) return;
  const ctx = c.getContext("2d");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = 0, h = 0, dpr = 1, candles = [], dust = [], offset = 0, last = 0;
  const STEP = 18;

  function seed() {
    candles = [];
    let p = 0.5;
    const n = Math.ceil(w / STEP) + 4;
    for (let i = 0; i < n; i++) candles.push(next(p)), p = candles[candles.length - 1].c;
    dust = Array.from({ length: Math.round(w * h / 140000) }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: Math.random() * .9 + .2, s: Math.random() * .2 + .04, a: Math.random() * .25 + .05,
    }));
  }
  function next(prev) {
    const drift = (0.5 - prev) * 0.04 + 0.006;
    const o = prev, cl = Math.min(.92, Math.max(.08, o + drift + (Math.random() - .5) * 0.07));
    return { o, c: cl, hi: Math.max(o, cl) + Math.random() * .03, lo: Math.min(o, cl) - Math.random() * .03 };
  }
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = c.clientWidth; h = c.clientHeight;
    c.width = w * dpr; c.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
  }
  function y(v) { return h * 0.95 - v * h * 0.55; }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    // dust
    for (const d of dust) {
      ctx.globalAlpha = d.a; ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.283); ctx.fill();
    }
    // candles
    ctx.lineWidth = 1;
    candles.forEach((k, i) => {
      const x = i * STEP - offset;
      const fade = Math.min(1, x / (w * 0.5)) * 0.08 + 0.01;
      ctx.globalAlpha = Math.max(0, fade);
      ctx.strokeStyle = "#fff"; ctx.fillStyle = k.c >= k.o ? "rgba(255,255,255,0.9)" : "rgba(160,162,170,0.6)";
      ctx.beginPath(); ctx.moveTo(x + 4, y(k.hi)); ctx.lineTo(x + 4, y(k.lo)); ctx.stroke();
      const top = y(Math.max(k.o, k.c)), bh = Math.max(2, Math.abs(y(k.o) - y(k.c)));
      ctx.fillRect(x, top, 8, bh);
    });
    // trend line glow
    ctx.globalAlpha = 0.07; ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.2; ctx.shadowColor = "#fff"; ctx.shadowBlur = 12;
    ctx.beginPath();
    candles.forEach((k, i) => { const x = i * STEP - offset + 4, yy = y((k.o + k.c) / 2) - 18; i ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); });
    ctx.stroke(); ctx.shadowBlur = 0; ctx.globalAlpha = 1;
  }
  function tick(t) {
    const dt = Math.min(64, t - (last || t)); last = t;
    offset += dt * 0.012;
    if (offset >= STEP) { offset -= STEP; candles.shift(); candles.push(next(candles[candles.length - 1].c)); }
    for (const d of dust) { d.y -= d.s * dt * 0.03; if (d.y < -4) { d.y = h + 4; d.x = Math.random() * w; } }
    draw();
    if (!document.hidden) requestAnimationFrame(tick); else last = 0;
  }
  window.addEventListener("resize", () => { resize(); draw(); });
  document.addEventListener("visibilitychange", () => { if (!document.hidden && !still) requestAnimationFrame(tick); });
  resize(); draw();
  if (!still) requestAnimationFrame(tick);
})();
