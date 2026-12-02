// Paragi HQ: camera, levels, labels, panels, search, voice, minimap.
import { World, layout, st, STATUS, BALL_Y, THREE } from './world.js';
import { speak, stopSpeaking, voiceName } from './voice.js';

const body = document.body;
const DEMO = !!body.dataset.demo;
const API = body.dataset.api + (DEMO ? '?demo=1' : '');
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);

// tiny DOM helper (no innerHTML with data; the strict CSP blocks inline styles anyway)
function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  kids.flat(9).forEach(c => { if (c == null || c === false) return; el.append(c.nodeType ? c : document.createTextNode(String(c))); });
  return el;
}
const svg = (markup) => { const t = document.createElement('template'); t.innerHTML = markup.trim(); return t.content.firstChild; };

const LOGO = `<svg class="logo" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="chr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#9aa1ad"/><stop offset=".55" stop-color="#f4f6fa"/><stop offset=".8" stop-color="#6d7380"/><stop offset="1" stop-color="#d9dde4"/></linearGradient></defs><path d="M32 3 57 17.5v29L32 61 7 46.5v-29Z" fill="none" stroke="url(#chr)" stroke-width="2"/><path d="M23 47V17h12.5c6.5 0 10.5 3.8 10.5 9.6S42 36.3 35.5 36.3H29.5V47Z M29.5 22.6v8.3h5.6c2.9 0 4.6-1.6 4.6-4.15s-1.7-4.15-4.6-4.15Z" fill="url(#chr)" fill-rule="evenodd"/></svg>`;

const LEVELS = ['Sphere', 'Map', 'District', 'Project', 'Detail'];
const LEVEL_DIST = [null, 760, 300, 110, 64]; // camera distance used when you click a level (map distance is set from the map size)
const levelOf = d => (d > 480 ? 1 : d > 150 ? 2 : d > 72 ? 3 : 4);
const MIN_D = 18; let MAX_D = 1150;

const S = { data: null, gh: null, nodes: null, mode: 'sphere', sel: null, filter: null, level: 0 };
const world = new World($('#gl'));

// ---------------- camera
// Two kinds of motion: scripted flights (eased, time-based, with an arc over long distances) for clicks and level jumps,
// and a damped follow for direct input (wheel, drag, keys). Any direct input takes over from a flight smoothly.
const SPHERE_T = new THREE.Vector3(0, BALL_Y - 9, 0);
const BALL_C = new THREE.Vector3(0, BALL_Y, 0);
const cam = { t: SPHERE_T.clone(), d: 130, yaw: 0.5, pitch: 0.16 };
const SPHERE_D = innerWidth < innerHeight ? 118 : 82;
const goal = { t: SPHERE_T.clone(), d: SPHERE_D, yaw: 0.5, pitch: 0.16 };
let glide = 5, flight = null, lastInput = performance.now();
const lerp = (a, b, k) => a + (b - a) * k;
const clamp01 = x => Math.max(0, Math.min(1, x));
const sstep = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const snap = () => ({ t: cam.t.clone(), d: cam.d, yaw: cam.yaw, pitch: cam.pitch });
function applyCam() {
  const c = world.camera, cp = Math.cos(cam.pitch);
  c.position.set(cam.t.x + cam.d * cp * Math.sin(cam.yaw), cam.t.y + cam.d * Math.sin(cam.pitch), cam.t.z + cam.d * cp * Math.cos(cam.yaw));
  c.lookAt(cam.t);
  world.groundMat.uniforms.uTarget.value.copy(cam.t);
}
function setCam(st) { cam.t.copy(st.t); cam.d = st.d; cam.yaw = st.yaw; cam.pitch = st.pitch; }
function syncGoal() { goal.t.copy(cam.t); goal.d = cam.d; goal.yaw = cam.yaw; goal.pitch = cam.pitch; }
function stepCam(dt) {
  if (flight) {
    flight.t0 ??= performance.now();
    flight.t = Math.min(1, (performance.now() - flight.t0) / 1000 / flight.dur); // wall-clock, so a slow frame never stretches a move
    if (flight.path) setCam(flight.path(flight.t));
    else {
      const k = ease(flight.t), A = flight.from, B = flight.to;
      cam.t.lerpVectors(A.t, B.t, k);
      cam.d = Math.exp(lerp(Math.log(A.d), Math.log(B.d), k)) + flight.arc * Math.sin(Math.PI * k);
      cam.pitch = lerp(A.pitch, B.pitch, k) - flight.arcP * Math.sin(Math.PI * k);
      cam.yaw = A.yaw + wrap(B.yaw - A.yaw) * k;
    }
    flight.tick && flight.tick(flight.t);
    if (flight.t >= 1) { const f = flight; flight = null; syncGoal(); f.done && f.done(); }
    applyCam(); return;
  }
  const k = REDUCED ? 1 : 1 - Math.exp(-dt * glide);
  cam.t.lerp(goal.t, k); cam.d += (goal.d - cam.d) * k; cam.pitch += (goal.pitch - cam.pitch) * k;
  cam.yaw += wrap(goal.yaw - cam.yaw) * k;
  applyCam();
}
function takeOver() { lastInput = performance.now(); if (flight && !flight.locked) { flight = null; syncGoal(); } return !flight; }
const portrait = () => Math.min(2.2, Math.max(1, 0.95 / (innerWidth / innerHeight))); // fit the map on tall screens
const pitchFor = d => (d > 480 ? 1.0 : d > 150 ? 0.88 : d > 72 ? 0.78 : 0.95);
function flyTo(pos, d, opts = {}) {
  lastInput = performance.now();
  if (flight?.locked) return;
  const to = { t: pos.clone(), d, pitch: opts.pitch ?? pitchFor(d), yaw: opts.yaw ?? (flight ? flight.to?.yaw ?? cam.yaw : goal.yaw) };
  goal.t.copy(to.t); goal.d = to.d; goal.pitch = to.pitch; goal.yaw = to.yaw; S.userTilt = false;
  if (REDUCED) { setCam(to); applyCam(); flight = null; opts.done && opts.done(); return; }
  const from = snap(), horiz = Math.hypot(from.t.x - to.t.x, from.t.z - to.t.z);
  const zoomSpan = Math.abs(Math.log(to.d / from.d));
  const arc = Math.max(0, horiz * 0.5 - Math.max(from.d, to.d) * 0.45);
  const dur = opts.dur ?? Math.min(2.4, 0.85 + 0.32 * Math.log2(1 + horiz / 60 + zoomSpan * 1.5));
  flight = { from, to, t: 0, dur, arc, arcP: arc > 0 ? -0.12 : 0, done: opts.done };
}

// keep the map centred in the space the panel leaves free (eased, so the view never jumps)
const off = { x: 0, y: 0, tx: 0, ty: 0 };
function viewOffset() {
  const W = innerWidth, P = document.getElementById('panel');
  const open = S.mode === 'map' && P && P.getClientRects().length && !body.classList.contains('nopanel');
  off.tx = open && W > 760 ? (P.offsetWidth + 18) / 2 : 0;
  off.ty = open && W <= 760 ? P.offsetHeight / 2 - 30 : 0;
}
function stepOffset(dt) {
  const k = REDUCED ? 1 : 1 - Math.exp(-dt * 4);
  off.x += (off.tx - off.x) * k; off.y += (off.ty - off.y) * k;
  const c = world.camera, W = innerWidth, H = innerHeight;
  if (Math.abs(off.x) + Math.abs(off.y) > 0.3) c.setViewOffset(W, H, off.x, off.y, W, H); else if (c.view) c.clearViewOffset();
  c.updateProjectionMatrix();
}

// ---------------- sphere <-> map: one continuous move. Dive into the ball, the map builds out from the core, rise above it.
let revealT = 0;
function enterMap(then) {
  if (S.mode === 'map') { then && then(); return; }
  S.mode = 'map'; body.classList.remove('sphere'); body.classList.add('map', 'travel'); viewOffset();
  select(null);
  const A = snap(), B = { t: new THREE.Vector3(0, 0, 0), d: LEVEL_DIST[1], pitch: 1.0, yaw: A.yaw + 0.85 };
  const inside = 18, r0 = revealT;
  const path = t => {
    const a = ease(sstep(0, 0.34, t)), b = ease(sstep(0.3, 1, t));
    return {
      t: new THREE.Vector3().lerpVectors(A.t, BALL_C, a).lerp(B.t, b),
      d: b > 0 ? Math.exp(lerp(Math.log(inside), Math.log(B.d), b)) : Math.exp(lerp(Math.log(A.d), Math.log(inside), a)),
      pitch: lerp(lerp(A.pitch, 0.32, a), B.pitch, b),
      yaw: A.yaw + (B.yaw - A.yaw) * (0.15 * a + 0.85 * b),
    };
  };
  if (REDUCED) { setCam(path(1)); world.setReveal(1); revealT = 1; syncGoal(); body.classList.remove('travel'); then && then(); return; }
  setTimeout(() => softFlash(), 2800 * 0.3);
  flight = { path, t: 0, dur: 2.8, locked: true, to: B,
    tick: t => { revealT = lerp(r0, 1, sstep(0.28, 0.92, t)); world.setReveal(revealT); },
    done: () => { body.classList.remove('travel'); then && then(); } };
}
function enterSphere() {
  if (S.mode === 'sphere') return;
  S.mode = 'sphere'; body.classList.add('sphere', 'travel'); body.classList.remove('map'); viewOffset();
  select(null);
  const A = snap(), B = { t: SPHERE_T.clone(), d: SPHERE_D, pitch: 0.16, yaw: A.yaw - 0.85 }, inside = 18, r0 = revealT;
  const path = t => {
    const a = ease(sstep(0, 0.66, t)), b = ease(sstep(0.62, 1, t));
    return {
      t: new THREE.Vector3().lerpVectors(A.t, BALL_C, a).lerp(B.t, b),
      d: b > 0 ? Math.exp(lerp(Math.log(inside), Math.log(B.d), b)) : Math.exp(lerp(Math.log(A.d), Math.log(inside), a)),
      pitch: lerp(lerp(A.pitch, 0.32, a), B.pitch, b),
      yaw: A.yaw + (B.yaw - A.yaw) * (0.85 * a + 0.15 * b),
    };
  };
  if (REDUCED) { setCam(path(1)); world.setReveal(0); revealT = 0; syncGoal(); body.classList.remove('travel'); return; }
  setTimeout(() => softFlash(), 2400 * 0.64);
  flight = { path, t: 0, dur: 2.4, locked: true, to: B,
    tick: t => { revealT = lerp(r0, 0, sstep(0.1, 0.7, t)); world.setReveal(revealT); },
    done: () => body.classList.remove('travel') };
}
function softFlash() { const f = $('#flash'); if (!f) return; f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); }

// ---------------- input
const cv = world.canvas;
const ndc = (x, y) => { const r = cv.getBoundingClientRect(); return [((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1]; };
function zoomAt(factor, cx, cy) {
  if (S.mode === 'sphere') {
    if (!takeOver()) return;
    goal.d = Math.min(SPHERE_D * 1.9, goal.d * factor); glide = 5;
    if (goal.d < 44) enterMap();
    return;
  }
  if (!takeOver()) return;
  const nd = Math.max(MIN_D, Math.min(MAX_D * 1.08, goal.d * factor));
  if (nd > MAX_D) { enterSphere(); return; }
  if (cx != null) {
    const p = world.groundAt(...ndc(cx, cy));
    if (p) { const k = 1 - nd / goal.d; goal.t.x += (p.x - goal.t.x) * k; goal.t.z += (p.z - goal.t.z) * k; }
  }
  goal.t.y = 0; goal.d = nd; if (!S.userTilt) goal.pitch = pitchFor(nd); glide = 5.5;
}
cv.addEventListener('wheel', e => { e.preventDefault(); const dy = e.deltaMode === 1 ? e.deltaY * 30 : e.deltaY; zoomAt(Math.exp(Math.max(-60, Math.min(60, dy)) * 0.0022), e.clientX, e.clientY); }, { passive: false });

const ptr = new Map(); let drag = null, moved = false, pinch = null;
const vel = { x: 0, z: 0, yaw: 0, pitch: 0 }; // inertia after a drag
const clampPitch = p => (S.mode === 'sphere' ? Math.max(-0.85, Math.min(1.2, p)) : Math.max(0.1, Math.min(1.48, p)));
function stepInertia(dt) {
  if (drag || flight || REDUCED) return;
  const f = Math.exp(-dt * 3.2);
  if (Math.abs(vel.x) + Math.abs(vel.z) > 0.5) { goal.t.x += vel.x * dt; goal.t.z += vel.z * dt; cam.t.x += vel.x * dt; cam.t.z += vel.z * dt; vel.x *= f; vel.z *= f; } else vel.x = vel.z = 0;
  if (Math.abs(vel.yaw) > 0.002) { goal.yaw += vel.yaw * dt; vel.yaw *= f; } else vel.yaw = 0;
  if (Math.abs(vel.pitch) > 0.002) { goal.pitch = clampPitch(goal.pitch + vel.pitch * dt); vel.pitch *= f; } else vel.pitch = 0;
  const lim = (S.nodes?.extent || 600) * 1.3, r = Math.hypot(goal.t.x, goal.t.z); if (r > lim) { goal.t.x *= lim / r; goal.t.z *= lim / r; }
}
cv.addEventListener('pointerdown', e => {
  cv.setPointerCapture(e.pointerId); ptr.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = false; takeOver();
  if (ptr.size === 1) drag = { x: e.clientX, y: e.clientY, orbit: S.mode === 'sphere' || !(e.button === 2 || e.button === 1 || e.shiftKey), p: world.groundAt(...ndc(e.clientX, e.clientY)) };
  if (ptr.size === 2) { const [a, b] = [...ptr.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), ang: Math.atan2(b.y - a.y, b.x - a.x) }; drag = null; }
});
cv.addEventListener('pointermove', e => {
  if (!ptr.has(e.pointerId)) { hover(e); return; }
  const prev = ptr.get(e.pointerId); ptr.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (ptr.size === 2 && pinch) {
    const [a, b] = [...ptr.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y), ang = Math.atan2(b.y - a.y, b.x - a.x);
    const my = (a.y + b.y) / 2; zoomAt(pinch.d / d, (a.x + b.x) / 2, my); goal.yaw -= wrap(ang - pinch.ang);
    const mx = (a.x + b.x) / 2;
    if (pinch.mx != null && S.mode === 'map') { const p0 = world.groundAt(...ndc(pinch.mx, pinch.my)), p1 = world.groundAt(...ndc(mx, my)); if (p0 && p1) { goal.t.x += p0.x - p1.x; goal.t.z += p0.z - p1.z; } }
    pinch = { d, ang, my, mx }; moved = true; return;
  }
  if (!drag) return;
  const dx = e.clientX - prev.x, dy = e.clientY - prev.y;
  if (Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) > 4) moved = true;
  if (flight) return;
  if (drag.orbit) { goal.yaw -= dx * 0.0055; vel.yaw = lerp(vel.yaw, -dx * 0.0055 * 60, 0.35); vel.x = vel.z = 0; vel.pitch = lerp(vel.pitch, dy * 0.0045 * 60, 0.35); goal.pitch = clampPitch(goal.pitch + dy * 0.0045); S.userTilt = true; glide = 9; return; }
  if (drag.p) { // grab the ground: keep the grabbed point under the pointer
    const q = world.groundAt(...ndc(e.clientX, e.clientY));
    if (q) { const mx = drag.p.x - q.x, mz = drag.p.z - q.z, now = performance.now(), dtm = Math.max(8, now - (drag.tm || now - 16)) / 1000; drag.tm = now;
      vel.x = lerp(vel.x, mx / dtm, 0.35); vel.z = lerp(vel.z, mz / dtm, 0.35); vel.yaw = 0;
      goal.t.x += mx; goal.t.z += mz; cam.t.x += mx; cam.t.z += mz; applyCam(); glide = 8; }
  }
});
const up = e => { ptr.delete(e.pointerId); if (ptr.size < 2) pinch = null; if (!ptr.size) { if (!moved && drag && e.type === 'pointerup') { vel.x = vel.z = vel.yaw = 0; pick(e.clientX, e.clientY); } else if (drag && !drag.orbit && performance.now() - (drag.tm || 0) > 90) vel.x = vel.z = vel.yaw = 0; drag = null; } };
cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
cv.addEventListener('contextmenu', e => e.preventDefault());
cv.addEventListener('dblclick', e => { if (S.mode === 'sphere') return enterMap(); S.userTilt = false; select(null); flyTo(new THREE.Vector3(), LEVEL_DIST[1]); });

addEventListener('keydown', e => {
  if (e.target.closest('input,textarea')) { if (e.key === 'Escape') e.target.blur(); return; }
  const k = e.key; takeOver();
  if (k === '/') { e.preventDefault(); $('#q').focus(); }
  else if (k === '+' || k === '=') zoomAt(0.7);
  else if (k === '-' || k === '_') zoomAt(1 / 0.7);
  else if (k === 'Home') { S.mode === 'map' ? (flyTo(new THREE.Vector3(), LEVEL_DIST[1]), select(null)) : enterMap(); }
  else if (k === 'Escape') { if (S.sel) up1(); else if (S.mode === 'map') enterSphere(); }
  else if (k === 'Enter' && S.mode === 'sphere') enterMap();
  else if ('wasdqeWASDQE'.includes(k) && k.length === 1 && S.mode === 'map') {
    const c = k.toLowerCase(), s2 = goal.d * 0.15, f = new THREE.Vector3(-Math.sin(goal.yaw), 0, -Math.cos(goal.yaw)), r = new THREE.Vector3(Math.cos(goal.yaw), 0, -Math.sin(goal.yaw));
    if (c === 'q') goal.yaw += 0.25; else if (c === 'e') goal.yaw -= 0.25; else goal.t.addScaledVector(c === 'w' ? f : c === 's' ? f.negate() : c === 'd' ? r : r.negate(), s2);
    glide = 5;
  }
  else if (k.startsWith('Arrow') && S.mode === 'map') {
    const s = goal.d * 0.12, f = new THREE.Vector3(-Math.sin(goal.yaw), 0, -Math.cos(goal.yaw)), r = new THREE.Vector3(Math.cos(goal.yaw), 0, -Math.sin(goal.yaw));
    goal.t.addScaledVector(k === 'ArrowUp' ? f : k === 'ArrowDown' ? f.negate() : k === 'ArrowRight' ? r : r.negate(), s); glide = 6;
  }
});

// ---------------- picking: nearest node on screen to the pointer
const scr = new THREE.Vector3();
function toScreen(p, y = 0) { scr.set(p.x, p.y + y, p.z).project(world.camera); const r = cv.getBoundingClientRect(); return { x: (scr.x + 1) / 2 * r.width + r.left, y: (1 - scr.y) / 2 * r.height + r.top, on: scr.z < 1 && scr.z > -1 }; }
function nearest(x, y) {
  if (S.mode === 'sphere') {
    const b = toScreen(new THREE.Vector3(0, BALL_Y, 0)); return Math.hypot(b.x - x, b.y - y) < 200 ? { type: 'ball' } : null;
  }
  let best = null, bd = Infinity;
  const test = (n, rad, y0) => { const s = toScreen(n.pos, y0); if (!s.on) return; const d = Math.hypot(s.x - x, s.y - y); const lim = Math.max(16, rad); if (d < lim && d < bd) { bd = d; best = n; } };
  const pxPerUnit = innerHeight / (2 * Math.tan(20 * Math.PI / 180) * cam.d);
  if (S.level >= 3) S.nodes.kids.forEach(n => test(n, 1.8 * pxPerUnit, n.h));
  if (!best || S.level < 4) S.nodes.projects.forEach(n => test(n, n.r * 1.1 * pxPerUnit, n.h || 4));
  if (!best) { const b = toScreen(new THREE.Vector3(0, BALL_Y, 0)); if (Math.hypot(b.x - x, b.y - y) < Math.max(24, 14 * pxPerUnit)) best = { type: 'ball' }; }
  if (!best) S.nodes.districts.forEach(n => test(n, n.r * 0.9 * pxPerUnit, 0));
  return best;
}
function pick(x, y) {
  const n = nearest(x, y);
  if (!n) return;
  if (n.type === 'ball') { S.mode === 'sphere' ? enterMap() : (flyTo(new THREE.Vector3(), LEVEL_DIST[1]), select(null)); return; }
  focus(n);
}
function hover(e) { if (e.pointerType !== 'mouse') return; const n = nearest(e.clientX, e.clientY); S.hover = n; cv.classList.toggle('pointing', !!n); }
function hoverLift(dt) {
  if (!S.nodes || S.mode !== 'map') return;
  const k = REDUCED ? 1 : 1 - Math.exp(-dt * 8);
  S.nodes.projects.forEach(pn => {
    const on = S.hover === pn || S.sel === pn || (S.sel?.type === 'kid' && S.sel.project === pn);
    const y = pn.obj.position.y, ty = on ? 1.8 : 0;
    if (Math.abs(ty - y) > 0.001) pn.obj.position.y = y + (ty - y) * k;
  });
}

// fly to a node at the right depth and open its panel
function focus(n, opts = {}) {
  if (S.mode === 'sphere') { enterMap(() => focus(n, opts)); return; }
  const d = n.type === 'district' ? Math.max(LEVEL_DIST[2], n.r * 3.1) : n.type === 'project' ? LEVEL_DIST[3] * (n.lead ? 1.12 : 1) : LEVEL_DIST[4];
  const yaw = n.type === 'kid' ? Math.atan2(n.pos.x - n.project.pos.x, n.pos.z - n.project.pos.z) : undefined; // from outside the ring, looking back at the project
  flyTo(n.pos, d, { yaw });
  select(n);
}
function up1() { // one level up from the selection
  const n = S.sel; if (!n) return;
  if (n.type === 'kid') focus(n.project); else if (n.type === 'project') focus(n.district); else { select(null); flyTo(new THREE.Vector3(), LEVEL_DIST[1]); }
}

// ---------------- labels (HTML, projected each frame, faded by depth)
const labelsEl = $('#labels');
let labels = [];
function buildLabels() {
  labelsEl.replaceChildren(); labels = [];
  const add = (node, el, y, show) => { el.addEventListener('click', ev => { ev.stopPropagation(); node.type === 'sat' ? enterMap(() => focus(node.dn)) : node.type === 'ball' ? (flyTo(new THREE.Vector3(), LEVEL_DIST[1]), select(null)) : focus(node); }); labelsEl.append(el); labels.push({ node, el, y, show }); };
  S.nodes.districts.forEach(dn => {
    const d = dn.ref, ps = dn.projects.map(p => p.ref);
    const counts = ['needs', 'run', 'build', 'idle'].map(k => [k, ps.filter(p => p.status === k).length]).filter(x => x[1]);
    const nNeed = ps.filter(p => p.status === 'needs').length, nRun = ps.filter(p => p.status === 'run').length;
    const live = nNeed ? [h('i', null, `${nNeed} need${nNeed === 1 ? 's' : ''} you`), ` · ${ps.length} project${ps.length === 1 ? '' : 's'}`]
      : [h('i', null, `${ps.length} project${ps.length === 1 ? '' : 's'}`), nRun ? ` · ${nRun} running` : ''];
    const el = h('button', { class: 'lb lb-d', type: 'button', title: d.tag, 'data-st': nNeed ? 'needs' : 'ok' }, h('b', null, d.name), h('span', { class: 'lb-l' }, ...live));
    add({ ...dn, pos: dn.pos.clone(), type: 'district', real: dn }, el, 34, (lv, d) => (S.mode === 'map' && !inside(dn) ? fade(d, 400, 560, 2600, 3000) : 0));
    // satellite label in sphere mode
    const sl = h('button', { class: 'lb lb-s', type: 'button' }, h('i', { class: 'dot s-' + (counts[0]?.[0] || 'idle') }), d.name);
    add({ type: 'sat', dn, sat: true }, sl, 0, () => (S.mode === 'sphere' && world.reveal < 0.3 ? 1 : 0));
  });
  S.nodes.projects.forEach(pn => {
    const p = pn.ref;
    const el = h('button', { class: 'lb lb-p' + (pn.lead ? ' lead' : ''), type: 'button', 'data-st': p.status }, h('i', { class: 'dot s-' + p.status }), h('b', null, p.name), h('small', null, st(p.status).l));
    add(pn, el, pn.h + 2.5, (lv, d) => (S.mode !== 'map' ? 0 : fade(d, 8, 22, pn.lead ? 420 : 560, pn.lead ? 560 : 760) * filt(p.status)));
  });
  S.nodes.kids.forEach(kn => {
    const k = kn.ref;
    const el = h('button', { class: 'lb lb-k2', type: 'button' }, h('i', { class: 'dot s-' + k.status }), h('span', null, k.name));
    add(kn, el, kn.h + 1, (lv, d) => (S.mode !== 'map' ? 0 : fade(d, 4, 8, 70, 115) * filt(kn.project.ref.status)));
  });
  const ballEl = h('button', { class: 'lb lb-ball', type: 'button' }, h('span', { class: 'lb-k' }, 'Core'), h('b', null, 'Overview'));
  add({ type: 'ball', pos: new THREE.Vector3(0, BALL_Y + 24, 0) }, ballEl, 0, (lv, d) => (S.mode === 'map' ? fade(d, 30, 80, 2000, 2400) : 0));
}
const fade = (d, a, b, c, e) => (d < a || d > e ? 0 : d < b ? (d - a) / (b - a) : d > c ? 1 - (d - c) / (e - c) : 1);
const filt = s => (!S.filter || S.filter === s ? 1 : 0.15);
const tmp = new THREE.Vector3();
// ---------------- edge markers: anything off screen gets a chip at the edge of the view
const edgeEls = new Map();
const NS = 'http://www.w3.org/2000/svg';
let calloutSvg = null;
function edgeMarkers() {
  const box = $('#edges'); if (!box) return;
  const W = innerWidth, H = innerHeight, phone = W <= 760;
  const pw = !phone && !body.classList.contains('nopanel') ? $('#panel').offsetWidth + 24 : 0;
  const L = phone ? 12 : 150, R = W - pw - 16, T = phone ? 130 : 86, B = H - (phone ? 150 : 110);
  const cx = (L + R) / 2, cy = (T + B) / 2;
  const active = S.mode === 'map' && (S.level === 2 || S.level === 3) && !phone;
  S.nodes.districts.forEach(dn => {
    let el = edgeEls.get(dn);
    if (!el) { el = h('button', { class: 'edge off', type: 'button', onclick: () => focus(dn) }, h('span', { class: 'ar' }), dn.ref.name); box.append(el); edgeEls.set(dn, el); }
    if (!active || inside(dn)) { el.classList.add('off'); return; }
    tmp.set(dn.pos.x, 4, dn.pos.z).project(world.camera);
    let x = (tmp.x + 1) / 2 * W, y = (1 - tmp.y) / 2 * H;
    const behind = tmp.z > 1;
    if (!behind && x > L && x < R && y > T && y < B) { el.classList.add('off'); return; }
    // compass direction in the camera's frame: ahead is up, behind is down, left and right as you see them
    const v = tmp.set(dn.pos.x, 0, dn.pos.z).applyMatrix4(world.camera.matrixWorldInverse);
    let dx = v.x, dy = v.z * 0.6;
    const k = Math.min(Math.abs((R - L) / 2 / (dx || 1e-6)), Math.abs((B - T) / 2 / (dy || 1e-6)));
    const w = el.offsetWidth || 90, hh = el.offsetHeight || 24;
    x = Math.min(R - w / 2, Math.max(L + w / 2, cx + dx * k)); y = Math.min(B - hh / 2, Math.max(T + hh / 2, cy + dy * k));
    el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,-50%)`;
    el.firstChild.style.transform = `rotate(${(Math.atan2(dy, dx) * 180 / Math.PI + 90).toFixed(0)}deg)`;
    el.classList.remove('off');
  });
}
// ---------------- callout: a fine line from the open card to the thing it describes
function callout() {
  if (!calloutSvg) { calloutSvg = document.createElementNS(NS, 'svg'); calloutSvg.id = 'callout'; calloutSvg.setAttribute('aria-hidden', 'true'); document.body.append(calloutSvg); }
  const n = S.sel, P = $('#panel');
  if (!n || S.mode !== 'map' || innerWidth <= 760 || body.classList.contains('nopanel')) { calloutSvg.replaceChildren(); return; }
  tmp.set(n.pos.x, (n.h || 2) + (n.type === 'district' ? 6 : 1), n.pos.z).project(world.camera);
  if (tmp.z > 1) { calloutSvg.replaceChildren(); return; }
  const x = (tmp.x + 1) / 2 * innerWidth, y = (1 - tmp.y) / 2 * innerHeight, r = P.getBoundingClientRect();
  const px = r.left, py = r.top + 46;
  if (x > px - 20) { calloutSvg.replaceChildren(); return; }
  const mk = (tag, at) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); return e; };
  const ex = Math.max(x + 24, px - 60);
  calloutSvg.replaceChildren(
    mk('polyline', { points: `${x.toFixed(1)},${y.toFixed(1)} ${ex.toFixed(1)},${py.toFixed(1)} ${px.toFixed(1)},${py.toFixed(1)}` }),
    mk('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 7 }), mk('circle', { class: 'c2', cx: x.toFixed(1), cy: y.toFixed(1), r: 2 }));
}
// ---------------- ticker: one line that reads out what's selected
function ticker() {
  const t = $('#ticker'); if (!t || !S.data) return;
  const n = S.sel, ps = S.data.projects;
  let head, line;
  if (!n) { head = 'Paragi HQ'; line = `${ps.filter(p => p.status === 'needs').length} need you · ${ps.filter(p => p.status === 'run').length} running · ${ps.length} projects · ${S.nodes.kids.filter(k => k.ref.kind === 'thread').length} Claude threads`; }
  else if (n.type === 'district') { const pp = n.projects.map(p => p.ref); head = n.ref.name; line = `${pp.length} projects · ${pp.filter(p => p.status === 'needs').length} need you · ${n.ref.tag || ''}`; }
  else if (n.type === 'project') { head = n.ref.name; line = [st(n.ref.status).l, n.ref.next ? 'Next: ' + n.ref.next : n.ref.now].filter(Boolean).join(' · '); }
  else { head = n.project.ref.name; line = [n.ref.name, st(n.ref.status).l].join(' · '); }
  t.replaceChildren(h('b', null, head), line);
}

function inside(dn) { const s = S.sel; return !!s && (s === dn || s.district === dn || s.project?.district === dn); }
function placeLabels() {
  const W = innerWidth, H = innerHeight, camPos = world.camera.position;
  const satPos = new THREE.Vector3();
  const placed = []; let kidShown = 0;
  for (const L of labelOrder()) {
    let o = L.show(S.level, 0), p;
    if (L.node.type === 'sat') { if (!o) { hide(L); continue; } L.node.dn.sat.getWorldPosition(satPos); p = satPos; }
    else p = L.node.pos;
    tmp.set(p.x, p.y + L.y, p.z);
    const d = tmp.distanceTo(camPos);
    if (L.node.type !== 'sat') o = L.show(S.level, d) * (L.node.type === 'ball' ? 1 : sstep(0.55, 1, world.reveal) || (S.mode === 'map' ? 0 : 1));
    if (o < 0.02) { hide(L); continue; }
    tmp.project(world.camera);
    if (tmp.z > 1 || tmp.x < -1.2 || tmp.x > 1.2 || tmp.y < -1.2 || tmp.y > 1.2) { hide(L); continue; }
    let x = (tmp.x + 1) / 2 * W; const y = (1 - tmp.y) / 2 * H;
    if (L.node.type === 'district') { L.w = L.el.offsetWidth + 6; x = Math.min(W - L.w / 2 - (W < 760 ? 58 : 8), Math.max(L.w / 2 + 8, x)); } // keep district names on screen
    if (L.node.type !== 'ball' && L.node.type !== 'sat' && (y < 96 || y > H - 70)) { hide(L); continue; }
    // simple declutter for the small labels
    if (L.node.type === 'kid') {
      const near = Math.hypot(L.node.pos.x - cam.t.x, L.node.pos.z - cam.t.z);
      if ((near > 26 && S.sel !== L.node) || kidShown >= 14) { hide(L); continue; }
      kidShown++;
    }
    if (L.node.type === 'kid' || L.node.type === 'project') {
      const w = L.w || 120, hh = L.node.type === 'kid' ? 22 : 30, box = [x - w / 2, y - hh, x + w / 2, y];
      if (placed.some(q => box[0] < q[2] && box[2] > q[0] && box[1] < q[3] && box[3] > q[1]) && !(S.sel === L.node)) { hide(L); continue; }
      placed.push(box);
    }
    const sel = S.sel && (S.sel === L.node || S.sel === L.node.real);
    L.el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,-100%)`;
    L.el.style.opacity = sel ? 1 : o.toFixed(3);
    L.el.classList.toggle('sel', !!sel);
    if (L.hidden) { L.hidden = false; L.el.classList.remove('off'); if (!L.w) L.w = L.el.offsetWidth + 6; }
  }
}
function labelOrder() { if (!labelOrder.c || labelOrder.n !== labels.length) { labelOrder.c = [...labels].sort((a, b) => rank(a) - rank(b)); labelOrder.n = labels.length; } return labelOrder.c; }
const rank = L => ({ district: 0, ball: 1, sat: 1, project: 2, kid: 3 }[L.node.type] ?? 4) + (L.node.lead ? -0.5 : 0);
function hide(L) { if (!L.hidden) { L.hidden = true; L.el.style.opacity = 0; L.el.classList.add('off'); } }

// ---------------- UI shell
const ui = $('#ui');
function shell() {
  ui.replaceChildren(
    h('div', { id: 'flash' }),
    h('div', { class: 'vignette' }),
    h('header', { class: 'top' },
      h('a', { class: 'brand', href: '/', title: 'Back to the dashboard' }, body.dataset.mark ? h('img', { class: 'logo', src: body.dataset.mark, alt: '' }) : svg(LOGO), h('span', { class: 'wm' }, h('b', null, 'PARAGI'), h('i', null, 'HQ'))),
      h('nav', { class: 'crumb', id: 'crumb', 'aria-label': 'Where you are' }),
      h('div', { class: 'chips' }, h('span', { class: 'chip', id: 'fresh' }), h('span', { class: 'chip', id: 'ghchip' }), DEMO ? h('span', { class: 'chip demo' }, 'Demo figures') : null,
        h('button', { class: 'chip ov-btn', type: 'button', 'aria-pressed': 'false', onclick: () => { const show = body.classList.contains('nopanel'); S.ovOpen = show && !S.sel ? true : S.ovOpen; if (!show) S.ovOpen = false; setPanel(show); } }, 'Overview'),
        h('button', { class: 'chip tune-btn', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'tune', onclick: toggleTune }, 'Tune'),
        h('a', { class: 'chip exit', href: '/' }, 'Dashboard'))),
    tunePanel(),
    h('div', { id: 'edges', 'aria-hidden': 'false' }),
    h('div', { class: 'ticker', id: 'ticker', 'aria-live': 'polite' }),
    h('nav', { class: 'levels', id: 'levels', 'aria-label': 'Zoom level' }, LEVELS.map((l, i) => h('button', { type: 'button', 'data-l': i, onclick: () => goLevel(i) }, h('i', null, '0' + i), h('span', null, l)))),
    h('div', { class: 'zoom' }, h('button', { type: 'button', 'aria-label': 'Zoom in', onclick: () => zoomAt(0.7) }, '+'), h('button', { type: 'button', 'aria-label': 'Zoom out', onclick: () => zoomAt(1 / 0.7) }, '−'),
      h('button', { type: 'button', 'aria-label': 'Overview', onclick: () => (S.mode === 'map' ? (flyTo(new THREE.Vector3(), LEVEL_DIST[1]), select(null)) : enterMap()) }, svg('<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2 18 6.5v7L10 18 2 13.5v-7Z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="10" cy="10" r="2.4" fill="currentColor"/></svg>'))),
    h('canvas', { id: 'mm', width: 360, height: 360, 'aria-label': 'Minimap: tap to fly there' }),
    h('aside', { class: 'panel', id: 'panel', 'aria-live': 'polite' }),
    h('div', { class: 'intro', id: 'intro' }, h('span', { class: 'k' }, 'Paragi Ltd · Command map'), h('h1', null, 'PARAGI HQ'), h('p', { id: 'introLine' }), h('button', { type: 'button', class: 'enter', onclick: () => enterMap() }, 'Enter the map'), h('span', { class: 'hint' }, 'Scroll in to enter · drag to spin')),
    h('form', { class: 'ask', id: 'ask', role: 'search', onsubmit: onAsk },
      h('span', { class: 'ask-ic' }, svg('<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="10" cy="10" r="2.6" fill="currentColor"/></svg>')),
      h('input', { id: 'q', type: 'search', autocomplete: 'off', placeholder: 'Search every project, thread, skill and link   /', 'aria-label': 'Search Paragi HQ', oninput: onSearch, onkeydown: onSearchKey }),
      h('span', { class: 'ask-note', title: 'The AI brain plugs in here later' }, 'AI brain: not connected'),
      h('ul', { class: 'results', id: 'results', role: 'listbox' })),
    h('div', { class: 'toast', id: 'toast', role: 'status' }),
    h('div', { class: 'hint-map', id: 'hint' }, h('span', null, h('b', null, 'Drag'), ' turn'), h('span', null, h('b', null, 'Right-drag'), ' move'), h('span', null, h('b', null, 'Scroll'), ' zoom'), h('span', null, h('b', null, 'Double-click'), ' home')),
  );
  $('#mm').addEventListener('click', mmClick);
}

function goLevel(i) {
  if (i === 0) return enterSphere();
  if (S.mode === 'sphere') return enterMap(() => i > 1 && goLevel(i));
  const t = i === 1 ? new THREE.Vector3() : goal.t.clone();
  flyTo(t, LEVEL_DIST[i]);
  if (i === 1) select(null);
}

// ---------------- path (breadcrumb) and level bar
function context() {
  if (S.mode === 'sphere') return [];
  const t = goal.t; const near = (arr, lim) => { let b = null, bd = lim; arr.forEach(n => { const d = Math.hypot(n.pos.x - t.x, n.pos.z - t.z); if (d < bd) { bd = d; b = n; } }); return b; };
  let dn = null, pn = null, kn = null;
  const sel = S.sel;
  if (sel) { kn = sel.type === 'kid' ? sel : null; pn = kn ? kn.project : sel.type === 'project' ? sel : null; dn = pn ? pn.district : sel.type === 'district' ? sel : null; }
  if (!dn && S.level >= 2) dn = near(S.nodes.districts, 1e9);
  if (!pn && S.level >= 3 && dn) pn = near(dn.projects, 60);
  return [dn, pn, kn].filter(Boolean);
}
let lastCrumb = '';
function updateNav() {
  const lv = S.mode === 'sphere' ? 0 : levelOf(cam.d);
  if (lv !== S.level) { S.level = lv; document.querySelectorAll('#levels button').forEach(b => b.classList.toggle('on', +b.dataset.l === lv)); body.dataset.level = lv; }
  const path = context();
  const key = S.mode + path.map(n => n.id).join('/');
  if (key === lastCrumb) return; lastCrumb = key;
  const c = $('#crumb');
  c.replaceChildren(h('button', { type: 'button', onclick: () => (S.mode === 'map' ? (flyTo(new THREE.Vector3(), LEVEL_DIST[1]), select(null)) : enterMap()) }, S.mode === 'sphere' ? 'Core' : 'All projects'),
    ...path.flatMap(n => [h('span', { class: 'sep' }, '/'), h('button', { type: 'button', onclick: () => focus(n) }, n.ref.name)]));
}

// ---------------- panel
const ago = iso => { if (!iso) return ''; const m = Math.round((Date.now() - Date.parse(iso)) / 60000); if (m < 60) return m <= 1 ? 'just now' : m + ' min ago'; const hr = Math.round(m / 60); if (hr < 48) return hr + ' h ago'; return Math.round(hr / 24) + ' days ago'; };
const fmt = iso => new Date(iso).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/London' });
const chipSt = (s, label) => h('span', { class: 'tag s-' + s }, h('i', { class: 'dot s-' + s }), label || st(s).l);
const row = (k, v, cls) => (v ? h('div', { class: 'row' + (cls ? ' ' + cls : '') }, h('dt', null, k), h('dd', null, v)) : null);
const ext = (u, t, cls = 'btn') => h('a', { class: cls, href: u, target: '_blank', rel: 'noopener noreferrer' }, t, h('span', { class: 'arr' }, '↗'));
const byPid = () => Object.fromEntries(S.nodes.projects.map(p => [p.id, p]));

// ---------------- Tune: pick the look. Saved on this device only.
const TUNES = [
  { id: 'midnight', name: 'Midnight', tint: '#a9bcd6', note: 'Soft steel blue' },
  { id: 'champagne', name: 'Champagne', tint: '#d8c6a0', note: 'Warm gold-grey' },
  { id: 'jade', name: 'Jade', tint: '#9fcfbf', note: 'Calm green' },
  { id: 'pearl', name: 'Pearl', tint: '#e4e7ee', note: 'Bright chrome' },
];
const tune = Object.assign({ id: 'midnight', glow: 0.75, gain: 0.92 }, (() => { try { return JSON.parse(localStorage.getItem('hqTune') || '{}'); } catch { return {}; } })());
function applyTune() {
  const t = TUNES.find(x => x.id === tune.id) || TUNES[0];
  world.setTune({ tint: t.tint, glow: tune.glow, gain: tune.gain });
  document.documentElement.style.setProperty('--acc', t.tint);
  body.dataset.tune = t.id;
  document.querySelectorAll('#tune .sw').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === t.id));
  try { localStorage.setItem('hqTune', JSON.stringify(tune)); } catch {}
}
function toggleTune() { const open = $('#tune').classList.toggle('open'); document.querySelector('.tune-btn').setAttribute('aria-expanded', open); }
function tunePanel() {
  const slider = (label, key, min, max) => h('label', { class: 'tr' }, h('span', null, label),
    h('input', { type: 'range', min, max, step: '0.01', value: String(tune[key]), oninput: e => { tune[key] = +e.target.value; applyTune(); } }));
  return h('div', { class: 'tune', id: 'tune', role: 'dialog', 'aria-label': 'Tune the look' },
    h('div', { class: 'th' }, h('b', null, 'Tune'), h('button', { type: 'button', class: 'ic', 'aria-label': 'Close', onclick: toggleTune }, '×')),
    h('div', { class: 'sws' }, TUNES.map(t => h('button', { type: 'button', class: 'sw', 'data-id': t.id, onclick: () => { tune.id = t.id; applyTune(); } }, h('i', { class: 'sw-' + t.id }), h('span', null, t.name), h('em', null, t.note)))),
    slider('Glow', 'glow', '0.3', '1.3'), slider('Brightness', 'gain', '0.7', '1.1'),
    h('button', { type: 'button', class: 'treset', onclick: () => { Object.assign(tune, { id: 'midnight', glow: 0.75, gain: 0.92 }); document.querySelectorAll('#tune input').forEach((el, i) => (el.value = i ? tune.gain : tune.glow)); applyTune(); } }, 'Reset'));
}

function setPanel(show) { body.classList.toggle('nopanel', !show); viewOffset(); const b = document.querySelector('.ov-btn'); if (b) b.setAttribute('aria-pressed', show); }
function select(n) {
  S.sel = n;
  if (innerWidth > 760) setPanel(!!n || S.ovOpen);
  stopSpeaking();
  lastCrumb = '';
  const P = $('#panel');
  P.classList.toggle('open', true);
  if (innerWidth <= 760) P.classList.toggle('min', !n); // phone: the overview sheet starts tucked away so the map shows
  body.classList.toggle('sheetmin', P.classList.contains('min'));
  P.replaceChildren(...(n ? (n.type === 'district' ? districtPanel(n) : n.type === 'project' ? projectPanel(n) : kidPanel(n)) : overviewPanel()).flat().filter(Boolean));
  viewOffset();
  if (!n && S.data) counts();
  ticker();
  P.scrollTop = 0;
  document.querySelectorAll('#counts button').forEach(b => b.setAttribute('aria-pressed', S.filter === b.dataset.k));
}
const head = (kicker, title, sub, extra) => h('div', { class: 'ph' }, h('span', { class: 'pk' }, kicker), h('h2', null, title), sub ? h('p', { class: 'ps' }, sub) : null, extra,
  h('div', { class: 'pact' }, h('button', { type: 'button', class: 'ic', title: 'Read this out', 'aria-label': 'Read this out', onclick: e => speakPanel(e.currentTarget) }, svg('<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 8v4h3l4 3V5L6 8Z" fill="currentColor"/><path d="M13 7.5a3.5 3.5 0 0 1 0 5M15 5a7 7 0 0 1 0 10" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>')),
    S.sel ? h('button', { type: 'button', class: 'ic', title: 'Up a level', 'aria-label': 'Up a level', onclick: up1 }, '↑') : null,
    h('button', { type: 'button', class: 'ic desk', title: 'Hide panel', 'aria-label': 'Hide panel', onclick: () => { S.ovOpen = false; setPanel(false); } }, '×'),
    h('button', { type: 'button', class: 'ic mob', 'aria-label': 'Show or hide details', onclick: () => { body.classList.toggle('sheetmin', $('#panel').classList.toggle('min')); viewOffset(); } }, '▾')));
const sec = (title, ...kids) => h('section', { class: 'sec' }, h('h3', null, title), ...kids);
const listBtn = (items) => h('ul', { class: 'lst' }, items.map(([s, title, sub, on]) => h('li', null, h('button', { type: 'button', onclick: on }, h('i', { class: 'dot s-' + s }), h('b', null, title), sub ? h('em', null, sub) : null))));

function overviewPanel() {
  const ps = S.data.projects, cnt = k => ps.filter(p => p.status === k).length;
  const needs = S.nodes.projects.filter(p => p.ref.status === 'needs');
  const metrics = ps.flatMap(p => p.metrics.map(m => ({ ...m, p })));
  const allKids = S.nodes.kids;
  const updates = allKids.filter(k => k.ref.kind === 'update').sort((a, b) => Date.parse(b.ref.at) - Date.parse(a.ref.at));
  const ideas = allKids.filter(k => k.ref.kind === 'idea');
  const threads = allKids.filter(k => k.ref.kind === 'thread');
  const gh = S.gh;
  return [
    head('Overview', `${cnt('needs')} projects need you`, `${cnt('run')} running, ${cnt('build')} testing, ${cnt('idle')} with no report, across ${ps.length} projects in ${S.data.districts.length} districts. ${threads.length} Claude threads on the map.`),
    h('div', { class: 'counts', id: 'counts', role: 'group', 'aria-label': 'Show only projects with this status' }),
    staleNote(),
    sec('Needs you', listBtn(needs.map(p => ['needs', p.ref.name, p.ref.wait, () => focus(p)]))),
    sec('Districts', listBtn(S.nodes.districts.map(d => { const pp = d.projects.map(p => p.ref); const n = pp.filter(p => p.status === 'needs').length; return [n ? 'needs' : pp.some(p => p.status === 'run') ? 'run' : 'idle', d.ref.name, `${pp.length} project${pp.length > 1 ? 's' : ''}${n ? `, ${n} need you` : ''}`, () => focus(d)]; }))),
    sec('Numbers', h('div', { class: 'nums' }, metrics.map(m => h('button', { type: 'button', class: 'num', onclick: () => focus(byPid()[m.p.id]) }, h('b', null, m.label), h('strong', { class: m.tone || '' }, m.value), h('em', null, m.note)))), h('p', { class: 'fine' }, S.data.note)),
    sec('Next 7 days', h('ul', { class: 'cal' }, S.data.calendar.map(c => h('li', null, h('time', null, c.day, c.time ? h('br') : null, c.time), h('b', null, c.what), h('em', null, c.note))))),
    sec('Latest updates', listBtn(updates.slice(0, 8).map(k => ['log', k.ref.name, `${k.project.ref.name} · ${fmt(k.ref.at)}`, () => focus(k)]))),
    sec('Ideas to review', listBtn(ideas.map(k => [k.ref.status, k.ref.name, k.ref.ask || k.ref.detail, () => focus(k)]))),
    sec('GitHub', gh && gh.repos?.length ? listBtn(gh.repos.slice(0, 8).map(r => [r.pulls.length ? 'open' : 'commit', r.name, `${r.pulls.length} open PR${r.pulls.length === 1 ? '' : 's'} · pushed ${ago(r.pushed_at)}`, () => { const k = S.nodes.kids.find(x => x.ref.kind === 'repo' && x.ref.name === r.name); const p = S.nodes.projects.find(x => x.id === 'gh-' + r.name.toLowerCase()); (k || p) && focus(k || p); }]))
      : h('p', { class: 'fine' }, gh?.error || 'Loading GitHub…')),
    h('p', { class: 'src' }, 'Source: ', S.data.source, '. Read-only: nothing here can change a bot, money or a setting.'),
  ];
}
function staleNote() {
  if (!S.data.stale) return null;
  return h('div', { class: 'stale' }, h('b', null, 'Snapshot is ', Math.round(S.data.age_hours / 24), ' days old.'), ' Project details are from ', fmt(S.data.snapshot), '. GitHub items are live.');
}
function districtPanel(dn) {
  const d = dn.ref, lead = dn.projects[0];
  const ps = dn.projects.map(p => p.ref);
  return [
    head(`District · ${dn.projects.length} project${dn.projects.length > 1 ? 's' : ''}`, d.name, d.tag),
    h('div', { class: 'bars' }, ['needs', 'run', 'build', 'idle'].map(k => { const n = ps.filter(p => p.status === k).length; return n ? h('span', { class: 'bar s-' + k, 'data-n': n }, h('i', { class: 'dot s-' + k }), `${n} ${st(k).l.toLowerCase()}`) : null; })),
    lead ? sec('Lead', h('p', null, lead.ref.now)) : null,
    sec('Projects', listBtn(dn.projects.map(p => [p.ref.status, p.ref.name, p.ref.wait || p.ref.next || p.ref.now, () => focus(p)]))),
    h('p', { class: 'src' }, 'Scroll in on any pad to see its threads, skills and links.'),
  ];
}
function projectPanel(pn) {
  const p = pn.ref, P = byPid();
  const out = (S.data.feeds || []).filter(f => f.from === p.id && P[f.to]).map(f => h('button', { type: 'button', class: 'pill', onclick: () => focus(P[f.to]) }, f.label, ' → ', P[f.to].ref.name));
  const inn = (S.data.feeds || []).filter(f => f.to === p.id && P[f.from]).map(f => h('button', { type: 'button', class: 'pill', onclick: () => focus(P[f.from]) }, f.label, ' ← ', P[f.from].ref.name));
  const groups = {};
  pn.kids.forEach(k => (groups[k.ref.kind] = groups[k.ref.kind] || []).push(k));
  const KN = { repo: 'GitHub repos', pr: 'Open pull requests', engine: 'Engines', schedule: 'Scheduled runs', thread: 'Claude threads', agent: 'Planned agents', idea: 'Ideas', commit: 'Recent commits', update: 'Updates', skill: 'Skills', link: 'Links' };
  return [
    head(`${pn.district.ref.name} · ${pn.lead ? 'District lead' : 'Project'}`, p.name, null, chipSt(p.status)),
    h('dl', { class: 'dl' }, row('Now', p.now), row('Best result', p.best), row('Next step', p.next), row('Waiting on', p.wait, 'w')),
    p.metrics.length ? h('div', { class: 'nums' }, p.metrics.map(m => h('div', { class: 'num' }, h('b', null, m.label), h('strong', { class: m.tone || '' }, m.value), h('em', null, m.note)))) : null,
    out.length || inn.length ? sec('Flows', h('div', { class: 'pills' }, out, inn)) : null,
    h('div', { class: 'acts' }, p.claude ? ext(p.claude, 'Open Claude project') : h('span', { class: 'btn ghost off', title: 'Paste this project’s Claude link to add it' }, 'Claude link not added yet'), p.links.map(l => ext(l.url, l.label, 'btn ghost'))),
    ...Object.entries(groups).map(([k, ks]) => sec(`${KN[k] || k} · ${ks.length}`, listBtn(ks.slice(0, k === 'skill' ? 12 : 30).map(kn => [kn.ref.status, kn.ref.name, kn.ref.kind === 'thread' ? `${st(kn.ref.status).l}${kn.ref.at ? ' · ' + ago(kn.ref.at) : ''}` : kn.ref.role, () => focus(kn)])))),
    h('p', { class: 'src' }, 'Source: ', p.source, p.live ? ' · GitHub live' : ` · snapshot ${fmt(S.data.snapshot)}`),
  ];
}
function kidPanel(kn) {
  const k = kn.ref, P = byPid();
  const shared = (k.shared || []).filter(id => P[id]);
  return [
    head(`${kn.project.ref.name} · ${k.role || k.kind}`, k.name, null, chipSt(k.status)),
    h('dl', { class: 'dl' }, row('What', k.detail), row('To do', k.ask, 'w'), row('Group', k.group), row('Last active', k.at ? `${fmt(k.at)} (${ago(k.at)})` : null)),
    shared.length ? sec('Also used by', h('div', { class: 'pills' }, shared.map(id => h('button', { type: 'button', class: 'pill', onclick: () => focus(P[id]) }, P[id].ref.name)))) : null,
    k.items?.length ? sec(k.itemsTitle || 'Items', listBtn(k.items.map(it => [it.status || 'log', it.name, it.sub, () => window.open(it.url, '_blank', 'noopener')]))) : null,
    h('div', { class: 'acts' }, k.url ? ext(k.url, k.urlLabel || (k.kind === 'thread' ? 'Open thread in Claude' : k.kind === 'pr' ? 'Open pull request' : k.kind === 'commit' ? 'Open commit' : k.kind === 'repo' ? 'Open repo' : 'Open')) : null,
      h('button', { type: 'button', class: 'btn ghost', onclick: () => focus(kn.project) }, 'Back to ', kn.project.ref.name)),
    h('p', { class: 'src' }, k.live ? 'GitHub, live' : `Snapshot ${fmt(S.data.snapshot)}`),
  ];
}

// voice: point first, then numbers, then a next step
function speakPanel(btn) {
  const n = S.sel, ps = S.data.projects;
  let t;
  if (!n) { const needs = ps.filter(p => p.status === 'needs'); t = `${needs.length} projects need you: ${needs.map(p => p.name).join(', ')}. ${ps.filter(p => p.status === 'run').length} are running. Next: ${S.data.calendar[0]?.what || 'the board review'}.`; }
  else if (n.type === 'district') { const pp = n.projects.map(p => p.ref); t = `${n.ref.name}. ${pp.length} projects. ${pp.filter(p => p.status === 'needs').length} need you. ${n.projects[0]?.ref.now || ''}`; }
  else if (n.type === 'project') { const p = n.ref; t = `${p.name}: ${st(p.status).l}. ${p.now} ${p.best ? 'Best result: ' + p.best : ''} ${p.next ? 'Next step: ' + p.next : ''} ${p.wait ? 'Waiting on: ' + p.wait : ''}`; }
  else { const k = n.ref; t = `${k.name}. ${st(k.status).l}. ${k.detail || ''} ${k.ask || ''}`; }
  btn.classList.add('on');
  speak(t.replace(/−/g, 'minus '), () => btn.classList.remove('on'));
}

// ---------------- status filters
function counts() {
  const ps = S.data.projects;
  if (!$('#counts')) return;
  $('#counts').replaceChildren(...['needs', 'run', 'build', 'idle'].map(k => h('button', { type: 'button', 'data-k': k, 'aria-pressed': S.filter === k, onclick: () => { S.filter = S.filter === k ? null : k; applyFilter(); select(S.sel); } },
    h('i', { class: 'dot s-' + k }), h('b', null, ps.filter(p => p.status === k).length), h('span', null, st(k).l))));
}
function applyFilter() {
  S.nodes.projects.forEach(pn => { const on = !S.filter || pn.ref.status === S.filter; pn.obj.visible = true; pn.edges.material.opacity = on ? 0.9 : 0.12; pn.halo.material.opacity = on ? 0.9 : 0.1; pn.body.material.opacity = on ? 0.18 : 0.03; });
  document.querySelectorAll('#counts button').forEach(b => b.setAttribute('aria-pressed', S.filter === b.dataset.k));
}
const dimChrome = new THREE.MeshStandardMaterial({ color: '#202228', metalness: 0.9, roughness: 0.5 });

// ---------------- search (local) and the AI placeholder
let results = [], ri = 0;
function index() {
  const items = [];
  S.nodes.districts.forEach(n => items.push({ n, t: n.ref.name, s: 'District', k: n.ref.name + ' ' + n.ref.tag }));
  S.nodes.projects.forEach(n => items.push({ n, t: n.ref.name, s: n.district.ref.name, k: [n.ref.name, n.ref.now, n.ref.next, n.ref.wait].join(' ') }));
  S.nodes.kids.forEach(n => items.push({ n, t: n.ref.name, s: `${n.project.ref.name} · ${n.ref.kind}`, k: [n.ref.name, n.ref.detail, n.ref.role].join(' ') }));
  return items;
}
let IDX = [];
function onSearch(e) {
  const q = e.target.value.trim().toLowerCase();
  const R = $('#results');
  if (!q) { R.replaceChildren(); results = []; return; }
  const words = q.split(/\s+/);
  results = IDX.map(it => { const t = it.t.toLowerCase(), k = (it.k || '').toLowerCase(); let sc = 0; for (const w of words) { if (t.startsWith(w)) sc += 6; else if (t.includes(w)) sc += 4; else if (k.includes(w)) sc += 1; else return null; } return [sc - (it.n.type === 'kid' ? ({ thread: 0.2, pr: 0.2, repo: 0.1, update: 1.5, commit: 1.5 }[it.n.ref.kind] ?? 0.5) : 0), it]; })
    .filter(Boolean).sort((a, b) => b[0] - a[0]).slice(0, 8).map(x => x[1]);
  ri = 0; drawResults();
}
function drawResults() {
  $('#results').replaceChildren(...results.map((it, i) => h('li', { role: 'option', 'aria-selected': i === ri }, h('button', { type: 'button', onmousedown: ev => { ev.preventDefault(); go(it); } }, h('i', { class: 'dot s-' + (it.n.ref.status || 'idle') }), h('b', null, it.t), h('em', null, it.s)))));
}
function onSearchKey(e) {
  if (e.key === 'ArrowDown') { e.preventDefault(); ri = Math.min(results.length - 1, ri + 1); drawResults(); }
  if (e.key === 'ArrowUp') { e.preventDefault(); ri = Math.max(0, ri - 1); drawResults(); }
}
function go(it) { $('#q').value = ''; $('#results').replaceChildren(); results = []; $('#q').blur(); focus(it.n); }
async function onAsk(e) {
  e.preventDefault();
  if (results[ri]) return go(results[ri]);
  const q = $('#q').value.trim(); if (!q) return;
  if (STATIC) return toast('The AI brain isn\u2019t connected yet. I searched the map instead.');
  try {
    const r = await fetch(body.dataset.ask, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ q }), credentials: 'same-origin' });
    const j = await r.json(); toast(j.answer || 'No answer.');
  } catch { toast('Could not reach the server.'); }
}
let toastT; function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 4200); }

// ---------------- minimap
const MM = { s: 1 };
function drawMinimap() {
  const c = $('#mm'); if (!c || !S.nodes || !c.getClientRects().length) return;
  const x = c.getContext('2d'), W = c.width, E = S.nodes.extent * 1.08; MM.s = W / (2 * E);
  const P = (p) => [W / 2 + p.x * MM.s, W / 2 + p.z * MM.s];
  x.clearRect(0, 0, W, W);
  x.save();
  x.strokeStyle = 'rgba(230,235,245,.12)'; x.lineWidth = 1;
  for (let r = 1; r <= 3; r++) { x.beginPath(); x.arc(W / 2, W / 2, W / 2 * r / 3.2, 0, 7); x.stroke(); }
  S.nodes.districts.forEach(d => {
    const [cx, cy] = P(d.pos); x.beginPath();
    x.arc(cx, cy, d.r * MM.s, 0, Math.PI * 2);
    x.fillStyle = 'rgba(20,22,28,.85)'; x.fill(); x.strokeStyle = S.sel && (S.sel === d || S.sel.district === d || S.sel.project?.district === d) ? 'rgba(255,255,255,.95)' : 'rgba(230,235,245,.45)'; x.stroke();
    x.beginPath(); x.moveTo(cx, cy); x.lineTo(W / 2, W / 2); x.strokeStyle = 'rgba(255,255,255,.18)'; x.stroke();
  });
  S.nodes.projects.forEach(p => { const [px, py] = P(p.pos); x.fillStyle = st(p.ref.status).c; x.globalAlpha = filt(p.ref.status); x.beginPath(); x.arc(px, py, p.lead ? 4.5 : 3, 0, 7); x.fill(); });
  x.globalAlpha = 1;
  x.fillStyle = '#fff'; x.beginPath(); x.arc(W / 2, W / 2, 4, 0, 7); x.fill();
  // view footprint
  const fp = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => world.groundAt(a, b));
  if (fp.every(Boolean)) { x.beginPath(); fp.forEach((q, i) => { const [px, py] = P(q); i ? x.lineTo(px, py) : x.moveTo(px, py); }); x.closePath(); x.strokeStyle = 'rgba(255,255,255,.8)'; x.lineWidth = 1.5; x.stroke(); x.fillStyle = 'rgba(255,255,255,.05)'; x.fill(); }
  const [tx, ty] = P(cam.t); x.strokeStyle = '#fff'; x.beginPath(); x.moveTo(tx - 5, ty); x.lineTo(tx + 5, ty); x.moveTo(tx, ty - 5); x.lineTo(tx, ty + 5); x.stroke();
  x.restore();
}
function mmClick(e) {
  if (S.mode === 'sphere') return enterMap();
  const c = e.currentTarget, r = c.getBoundingClientRect(), W = c.width;
  const px = (e.clientX - r.left) / r.width * W, py = (e.clientY - r.top) / r.height * W;
  const p = new THREE.Vector3((px - W / 2) / MM.s, 0, (py - W / 2) / MM.s);
  const d = S.nodes.districts.find(d => d.pos.distanceTo(p) < d.r);
  d ? focus(d) : flyTo(p, Math.min(goal.d, LEVEL_DIST[2]));
}

// ---------------- data: snapshot + live GitHub merged into one map
function mergeGitHub(data, gh) {
  if (!gh || !gh.repos?.length) return data;
  const out = JSON.parse(JSON.stringify(data));
  const byId = Object.fromEntries(out.projects.map(p => [p.id, p]));
  const repoKids = (r, pid) => {
    const kids = [{ id: `${pid}.repo.${r.name}`, kind: 'repo', name: r.name, status: r.pulls.length ? 'open' : 'commit', role: 'GitHub repo', detail: r.description || `${r.language || 'Code'} · pushed ${ago(r.pushed_at)}`, at: r.pushed_at, url: r.url, live: true,
      items: r.commits.map(c => ({ name: c.message, sub: `${c.sha} · ${ago(c.at)}`, url: c.url, status: 'commit' })), itemsTitle: 'Recent commits' }];
    r.pulls.forEach(p => kids.push({ id: `${pid}.pr.${r.name}.${p.number}`, kind: 'pr', name: `#${p.number} ${p.title}`, status: p.draft ? 'draft' : 'open', role: `Pull request · ${r.name}`, at: p.updated_at, url: p.url, live: true }));
    return kids;
  };
  const loose = [];
  gh.repos.forEach(r => { const p = r.project && byId[r.project]; if (p) p.children.push(...repoKids(r, p.id)); else loose.push(r); });
  if (loose.length) {
    out.districts.push({ id: 'code', name: 'Code', tag: 'GitHub repos not yet on a project', lead: null });
    loose.slice(0, 12).forEach(r => {
      const recent = Date.now() - Date.parse(r.pushed_at) < 7 * 864e5;
      out.projects.push({ id: 'gh-' + r.name.toLowerCase(), name: r.name, district: 'code', big: false, status: recent ? 'run' : 'idle', now: r.description || `GitHub repo (${r.language || 'code'}).`, best: null, next: r.pulls.length ? `${r.pulls.length} open pull request${r.pulls.length > 1 ? 's' : ''} to review.` : null, wait: null,
        links: [{ label: 'Open on GitHub', url: r.url }], claude: null, source: `GitHub, live (${ago(gh.fetched_at)})`, live: true, metrics: [], children: repoKids(r, 'gh-' + r.name.toLowerCase()) });
    });
  }
  return out;
}

function freshChips() {
  const f = $('#fresh');
  f.replaceChildren(...[h('i', { class: 'dot ' + (S.data.stale ? 's-build' : 's-run') }), `Snapshot ${fmt(S.data.snapshot)}`, S.data.stale ? h('b', null, ` · ${Math.round(S.data.age_hours / 24)}d old`) : null].filter(Boolean));
  f.classList.toggle('warn', !!S.data.stale);
  f.title = S.data.stale ? 'Project details are older than 2 days. GitHub items are live.' : 'Project details are up to date.';
  const g = $('#ghchip'), gh = S.gh;
  if (!gh) { g.replaceChildren(h('i', { class: 'dot s-idle' }), 'GitHub…'); return; }
  g.replaceChildren(...[h('i', { class: 'dot ' + (gh.ok ? 's-run' : 's-needs') }), gh.ok ? `GitHub live · ${gh.repos.length} repos` : 'GitHub offline', gh.ok && !gh.authenticated ? h('b', null, ' · public only') : null].filter(Boolean));
  g.title = gh.ok ? `Fetched ${fmt(gh.fetched_at)}${gh.authenticated ? '' : '. Add GITHUB_TOKEN in Render to include private repos.'}` : (gh.error || 'GitHub unreachable');
}

const STATIC = (() => { const el = document.getElementById('hq-static'); return el ? JSON.parse(el.textContent) : null; })(); // review preview only
async function getJSON(u, ms = 6000) {
  if (STATIC) return u.includes('github') ? STATIC.github : STATIC.map;
  const c = new AbortController(); const t = setTimeout(() => c.abort(), ms);
  try { const r = await fetch(u, { credentials: 'same-origin', signal: c.signal }); if (r.status === 401) { location.href = '/login?next=/hq/'; return null; } return r.ok ? await r.json() : null; } catch { return null; } finally { clearTimeout(t); }
}

function rebuild() {
  edgeEls.clear(); $('#edges')?.replaceChildren();
  const merged = mergeGitHub(S.raw, S.gh);
  S.data = merged;
  const selId = S.sel?.id;
  S.nodes = layout(merged);
  LEVEL_DIST[1] = Math.max(560, S.nodes.extent * (innerWidth / innerHeight > 2 ? 2.45 : 2.85)) * portrait(); MAX_D = LEVEL_DIST[1] * 1.45;
  world.build(merged, S.nodes);
  world.setReveal(S.mode === 'map' ? 1 : 0);
  buildLabels(); counts(); applyFilter(); freshChips();
  IDX = index();
  const again = selId && [...S.nodes.districts, ...S.nodes.projects, ...S.nodes.kids].find(n => n.id === selId);
  select(again || null);
  $('#introLine').textContent = `${merged.projects.length} projects · ${S.nodes.kids.filter(k => k.ref.kind === 'thread').length} Claude threads · ${merged.districts.length} districts`;
}

async function boot() {
  shell();
  applyTune();
  body.classList.add('sphere');
  const resize = () => { world.resize(innerWidth, innerHeight); viewOffset(); off.x = off.tx; off.y = off.ty; }; addEventListener('resize', resize); resize();
  applyCam();
  const [raw, gh] = await Promise.all([getJSON(API), getJSON(body.dataset.gh, 3500)]);
  if (!raw) { toast('Could not load the map data.'); return; }
  S.raw = raw; S.gh = gh;
  rebuild();
  if (!gh) setTimeout(refreshGitHub, 4000);
  setInterval(refreshGitHub, 5 * 60 * 1000);
  setInterval(async () => { const r = await getJSON(API); if (r && r.snapshot !== S.raw.snapshot) { S.raw = r; rebuild(); } else if (r) { S.raw.age_hours = r.age_hours; S.raw.stale = r.stale; S.data.stale = r.stale; S.data.age_hours = r.age_hours; freshChips(); } }, 10 * 60 * 1000);
  // deep links for screenshots and bookmarks: #map, #d=fiby, #p=studio, #k=<child id>
  const hsh = decodeURIComponent(location.hash.slice(1));
  if (hsh) {
    const [k, v] = hsh.split('=');
    const all = { d: S.nodes.districts, p: S.nodes.projects, k: S.nodes.kids };
    const n = all[k]?.find(x => x.id === v);
    if (k === 'map' || n) { enterMap(() => n && focus(n)); }
  }
  requestAnimationFrame(loop);
  window.__hq = { S, cam, goal, focus, enterMap, enterSphere, world, voiceName };
}
async function refreshGitHub() {
  const gh = await getJSON(body.dataset.gh, 8000);
  if (!gh) return;
  const changed = JSON.stringify((gh.repos || []).map(r => [r.name, r.pulls.length, r.commits[0]?.sha])) !== JSON.stringify((S.gh?.repos || []).map(r => [r.name, r.pulls.length, r.commits[0]?.sha]));
  S.gh = gh; changed ? rebuild() : freshChips();
}

let last = performance.now(), mmT = 0;
function loop(t) {
  requestAnimationFrame(loop);
  const dt = Math.min(0.05, (t - last) / 1000); last = t;
  if (document.hidden) return;
  if (S.mode === 'map' && !flight && performance.now() - lastInput > 20000 && !REDUCED) goal.yaw += dt * 0.025; // idle drift
  stepOffset(dt);
  stepInertia(dt);
  hoverLift(dt);
  stepCam(dt);
  world.tick(dt, S.mode === 'sphere', cam.d);
  world.render();
  updateNav();
  placeLabels(); edgeMarkers(); callout();
  if ((mmT += dt) > 0.1) { mmT = 0; drawMinimap(); }
}

// logged out: the ball spins and scans while the login card asks who you are
function bootLocked() {
  { const t = TUNES.find(x => x.id === tune.id) || TUNES[0]; world.setTune({ tint: t.tint, glow: tune.glow, gain: tune.gain }); document.documentElement.style.setProperty('--acc', t.tint); }
  body.classList.add('sphere');
  const resize = () => world.resize(innerWidth, innerHeight); addEventListener('resize', resize); resize();
  const T = new THREE.Vector3(0, BALL_Y - (innerWidth < 760 ? 20 : 15), 0); cam.t.copy(T); goal.t.copy(T);
  cam.d = 260; cam.pitch = 0.5; goal.d = innerWidth < 760 ? 120 : 80; goal.pitch = 0.1; glide = 1.2; applyCam();
  const form = $('#gate');
  form?.addEventListener('submit', () => { form.classList.add('busy'); $('#gateStatus').textContent = 'Verifying…'; goal.d = 60; glide = 2; });
  setTimeout(() => form?.classList.add('in'), REDUCED ? 0 : 900);
  setTimeout(() => form?.querySelector('input[name=username]')?.focus({ preventScroll: true }), 1500);
  let l = performance.now();
  const lp = t => { requestAnimationFrame(lp); const dt = Math.min(0.05, (t - l) / 1000); l = t; if (document.hidden) return; goal.yaw += dt * 0.05; stepCam(dt); world.tick(dt, true, cam.d); world.render(); };
  requestAnimationFrame(lp);
}

if (!World.prototype || !(() => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } })()) {
  document.body.classList.add('nogl');
  ui.append(h('div', { class: 'nogl-msg' }, h('h1', null, 'PARAGI HQ'), h('p', null, 'This browser cannot draw the 3D map (WebGL 2 is off). Try Chrome, Edge, Safari or Firefox.')));
} else if (body.classList.contains('locked')) bootLocked(); else boot();
