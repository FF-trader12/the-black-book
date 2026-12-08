// Driving: get into any car in Paragi Motors and take it round the Paragi Circuit or anywhere on the estate.
// Arcade physics (grip, drift on the handbrake, weight transfer you can see), a chase camera and a cockpit view,
// on-screen controls for phones, a lap timer, and an engine made in code with Web Audio (no sound files).
import * as THREE from 'three';
import { EDGE, TRACK_W } from './estate.js';
import { buildCar, MODELS, PAINTS } from './cars.js';
import { makeWorkshop, decodeKit } from './workshop.js';
import { makeJet, buildJet } from './jet.js';

const L_WB = 2.69; // wheelbase
const GEARS = [0, 17, 29, 41, 54, 67, 81, 99]; // top speed of each gear (m/s), scaled by the model
const PULL = [0, 1.3, 1.15, 1.0, .88, .78, .68, .58];
const BEST_KEY = 'pl_best_lap', CAM_KEY = 'pl_car_cam', SND_KEY = 'pl_car_sound';
const fmtLap = (s) => (s == null ? '--:--.---' : `${Math.floor(s / 60)}:${(s % 60).toFixed(3).padStart(6, '0')}`);

export function makeDrive(ctx, estate) {
  const { scene, camera, cam, keys, body, toast, el, EYE } = ctx;
  const TOUCH = matchMedia('(pointer: coarse)').matches || ctx.SMALL;
  let car = null; // the car you are in
  const st = { x: 0, z: 0, h: 0, vF: 0, vL: 0, yaw: 0, steer: 0, gear: 1, rpm: 900, shift: 0, aF: 0, aL: 0, roll: 0, pitch: 0, slip: 0, ti: null, lap: null, cps: 0, last: null, best: null, rel: 0, bump: 0 };
  try { st.best = Number(localStorage.getItem(BEST_KEY)) || null; } catch { /* private mode */ }
  let camMode = 'chase'; try { camMode = localStorage.getItem(CAM_KEY) || 'chase'; } catch { /* */ }
  const touch = { gas: 0, brake: 0, left: 0, right: 0, hb: 0 };
  const orbit = { yaw: 0, pitch: 0, hold: 0, drag: null };
  const camPos = new THREE.Vector3(), camLook = new THREE.Vector3(), tmp = new THREE.Vector3();

  // ------------------------------------------------ the HUD
  const hud = el('div', 'dv-hud'); hud.setAttribute('aria-live', 'off'); hud.hidden = true;
  hud.innerHTML = '';
  const speedo = el('div', 'dv-speedo'); const spN = el('b', 'dv-sp', '0'); const spU = el('small', 'dv-unit', 'MPH'); const gearEl = el('i', 'dv-gear', 'N'); const rpmBar = el('span', 'dv-rpm'); const rpmFill = el('span', 'dv-rpm-fill'); rpmBar.append(rpmFill); const kmh = el('small', 'dv-kmh', '0 km/h');
  speedo.append(rpmBar, gearEl, spN, spU, kmh);
  const lapBox = el('div', 'dv-lap'); const lapNow = el('b', '', fmtLap(null)); const lapLast = el('span', '', 'Last ' + fmtLap(null)); const lapBest = el('span', '', 'Best ' + fmtLap(st.best)); const lapTip = el('small', '', 'Cross the start line on the main straight to start a lap');
  lapBox.append(el('small', 'dv-lap-h', 'PARAGI CIRCUIT · 4.6 KM'), lapNow, lapLast, lapBest, lapTip);
  const btns = el('div', 'dv-btns');
  const bCam = el('button', 'pl-btn', ''); const bSnd = el('button', 'pl-btn', ''); const K = (k) => (TOUCH ? '' : ' (' + k + ')'); const bReset = el('button', 'pl-btn', '⟲ Reset' + K('R')); const bOut = el('button', 'pl-btn dv-out', '⏏ Get out' + K('F'));
  [bCam, bSnd, bReset, bOut].forEach((b) => { b.type = 'button'; b.addEventListener('click', () => b.blur()); btns.append(b); });
  const keysHelp = el('div', 'dv-keys');
  keysHelp.innerHTML = '';
  [['W / ↑', 'Accelerate'], ['S / ↓', 'Brake, then reverse'], ['A D / ← →', 'Steer'], ['Space', 'Handbrake (drift)'], ['C', 'Cockpit / chase / far view'], ['Drag', 'Look around'], ['H', 'Horn'], ['M', 'Sound on or off'], ['R', 'Back on the track'], ['F', 'Get out']].forEach(([k, v]) => { const row = el('p'); row.append(el('kbd', '', k), el('span', '', v)); keysHelp.append(row); });
  const keysToggle = el('button', 'pl-btn dv-keys-btn', '⌨ Controls'); keysToggle.type = 'button';
  const mini = el('canvas', 'dv-mini'); mini.width = 220; mini.height = 220; mini.setAttribute('aria-hidden', 'true');
  hud.append(speedo, lapBox, btns, keysHelp, keysToggle, mini);
  // phone controls
  const pad = el('div', 'dv-pad'); pad.hidden = !TOUCH;
  const mk = (cls, label, key) => { const b = el('button', 'dv-t ' + cls, label); b.type = 'button'; b.setAttribute('aria-label', key); const on = (e) => { e.preventDefault(); touch[key] = 1; b.classList.add('on'); try { b.setPointerCapture(e.pointerId); } catch { /* */ } }; const off = (e) => { e.preventDefault(); touch[key] = 0; b.classList.remove('on'); }; b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('lostpointercapture', off); b.addEventListener('contextmenu', (e) => e.preventDefault()); return b; };
  const steerBox = el('div', 'dv-steer'); steerBox.append(mk('dv-left', '◀', 'left'), mk('dv-right', '▶', 'right'));
  const pedals = el('div', 'dv-pedals'); pedals.append(mk('dv-hb', 'HB', 'hb'), mk('dv-brake', 'BRAKE', 'brake'), mk('dv-gas', 'GAS', 'gas'));
  pad.append(steerBox, pedals); hud.append(pad);
  // the "get in" button that shows when you walk up to a car
  const enterBtn = el('button', 'pl-btn dv-enter', ''); enterBtn.type = 'button'; enterBtn.hidden = true;
  document.body.append(hud, enterBtn);
  let nearCar = null;
  enterBtn.addEventListener('click', () => { if (nearCar) enter(nearCar); });
  bOut.addEventListener('click', () => exit());
  bReset.addEventListener('click', () => reset());
  bCam.addEventListener('click', () => cycleCam());
  bSnd.addEventListener('click', () => setSound(!sound.on));
  keysToggle.addEventListener('click', () => keysHelp.classList.toggle('on'));
  // the workshop next door: drive or walk onto the lift to upgrade a car
  const glass = () => { if (car) car.userData.car.shell.children.forEach((m) => { if (m.userData.part === 'glass') m.visible = camMode !== 'cockpit'; }); };
  const shop = makeWorkshop({ el, toast, camera, TOUCH, cam, body, meName: ctx.meName, orbitYaw: () => orbit.yaw, onSwap: (neu) => { car = neu; FL.owner = null; FL.t = 0; }, onClose: () => { glass(); snapCam(); } }, estate);
  const shopKey = () => shop.toggle(car, Math.abs(st.vF));
  // the private jet at Paragi Aviation
  const jet = makeJet({ camera, cam, keys, body, toast, el, EYE, SMALL: ctx.SMALL, REDUCED: ctx.REDUCED, fov0: ctx.fov0, soundOn: () => sound.on, nearCar: () => nearCar || car, onFly: (on) => { if (on) loadSound(); ctx.onDrive(on); } }, estate);
  shop.onShopBtn(shopKey);
  function camLabel() { bCam.textContent = { chase: '◎ Chase view', far: '◎ Far view', cockpit: '◉ Cockpit' }[camMode] + K('C'); }
  function cycleCam() { const o = ['chase', 'cockpit', 'far']; camMode = o[(o.indexOf(camMode) + 1) % o.length]; try { localStorage.setItem(CAM_KEY, camMode); } catch { /* */ } camLabel(); if (car) car.userData.car.shell.children.forEach((m) => { if (m.userData.part === 'glass') m.visible = camMode !== 'cockpit'; }); }
  camLabel();

  // ------------------------------------------------ sound, all made in code
  const sound = { on: true, ac: null, n: {} };
  // sound on or off is your own setting: kept for your login, whichever car you take, and never shared with anyone else
  const sndKey = () => { const n = ctx.meName && ctx.meName(); return n ? SND_KEY + '_' + String(n).toLowerCase() : SND_KEY; };
  const loadSound = () => { try { const v = localStorage.getItem(sndKey()); sound.on = v == null ? localStorage.getItem(SND_KEY) !== '0' : v !== '0'; } catch { /* private mode */ } };
  loadSound();
  function sndLabel() { bSnd.textContent = (sound.on ? '🔊 Sound' : '🔇 Sound off') + K('M'); }
  sndLabel();
  function audio() {
    if (sound.ac || !sound.on) return sound.ac;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    const ac = new AC(); sound.ac = ac; const n = sound.n;
    n.master = ac.createGain(); n.master.gain.value = 0; n.master.connect(ac.destination);
    const comp = ac.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; comp.connect(n.master);
    // engine: three oscillators through a soft clipper and a filter that opens with the revs
    n.eng = ac.createGain(); n.eng.gain.value = .0; n.filt = ac.createBiquadFilter(); n.filt.type = 'lowpass'; n.filt.Q.value = 3;
    const shaper = ac.createWaveShaper(); const curve = new Float32Array(1024); for (let i = 0; i < 1024; i++) { const x = i / 512 - 1; curve[i] = Math.tanh(x * 2.6); } shaper.curve = curve;
    n.oscs = [['sawtooth', 1, .5], ['square', .5, .35], ['sawtooth', 2.01, .18], ['triangle', 3, .12]].map(([type, mul, g]) => { const o = ac.createOscillator(); o.type = type; const gg = ac.createGain(); gg.gain.value = g; o.connect(gg); gg.connect(shaper); o.start(); return { o, mul }; });
    shaper.connect(n.filt); n.filt.connect(n.eng); n.eng.connect(comp);
    // noise for intake, tyres, wind and pops
    const buf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const noise = (type, f, q) => { const s = ac.createBufferSource(); s.buffer = buf; s.loop = true; const fl = ac.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = ac.createGain(); g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(comp); s.start(); return { g, fl }; };
    n.intake = noise('bandpass', 900, .8); n.squeal = noise('bandpass', 1900, 9); n.wind = noise('lowpass', 500, .5); n.buf = buf; n.comp = comp;
    return ac;
  }
  function setSound(on) { sound.on = on; try { localStorage.setItem(sndKey(), on ? '1' : '0'); } catch { /* */ } sndLabel(); if (on) { audio(); if (sound.ac) sound.ac.resume(); } else if (sound.ac) sound.ac.suspend(); }
  // a bang: a low thump, a sharp crack and a short rattle, straight to the speakers (not squashed by the engine's compressor)
  function pop(vol = .5, f = 600, dur = .08) {
    const ac = sound.ac; if (!ac || !sound.on || ac.state !== 'running') return; const n = sound.n, t = ac.currentTime;
    if (!n.bang) { n.bang = ac.createGain(); n.bang.gain.value = 1; const sh = ac.createWaveShaper(); const c = new Float32Array(512); for (let i = 0; i < 512; i++) { const x = i / 256 - 1; c[i] = Math.tanh(x * 4); } sh.curve = c; n.bang.connect(sh); sh.connect(n.master); }
    const v = Math.min(1, vol * 1.6);
    const o = ac.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(140 + Math.random() * 40, t); o.frequency.exponentialRampToValueAtTime(38, t + .12);
    const og = ac.createGain(); og.gain.setValueAtTime(v * .9, t); og.gain.exponentialRampToValueAtTime(.001, t + .16); o.connect(og); og.connect(n.bang); o.start(t); o.stop(t + .18);
    const s1 = ac.createBufferSource(); s1.buffer = n.buf; const fl = ac.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.value = f * 2.2 + 600; fl.Q.value = .7;
    const g = ac.createGain(); g.gain.setValueAtTime(v * .8, t); g.gain.exponentialRampToValueAtTime(.001, t + dur + .04); s1.connect(fl); fl.connect(g); g.connect(n.bang); s1.start(t, Math.random()); s1.stop(t + dur + .06);
    if (vol > .3) for (let k = 1; k <= 2; k++) { const tk = t + .045 * k + Math.random() * .03; const s2 = ac.createBufferSource(); s2.buffer = n.buf; const f2 = ac.createBiquadFilter(); f2.type = 'bandpass'; f2.frequency.value = 900 + Math.random() * 900; f2.Q.value = 1.4; const g2 = ac.createGain(); g2.gain.setValueAtTime(v * .35 / k, tk); g2.gain.exponentialRampToValueAtTime(.001, tk + .05); s2.connect(f2); f2.connect(g2); g2.connect(n.bang); s2.start(tk, Math.random()); s2.stop(tk + .07); }
  }
  let hornNodes = null;
  function horn(on) { const ac = sound.ac; if (!ac || !sound.on) return; if (on && !hornNodes) { const g = ac.createGain(); g.gain.value = .12; g.connect(sound.n.comp); hornNodes = [415, 520].map((f) => { const o = ac.createOscillator(); o.type = 'square'; o.frequency.value = f; o.connect(g); o.start(); return o; }); hornNodes.g = g; } else if (!on && hornNodes) { hornNodes.forEach((o) => o.stop()); hornNodes.g.disconnect(); hornNodes = null; } }
  function soundTick(thr) {
    const ac = sound.ac; if (!ac || !sound.on) return; const n = sound.n, t = ac.currentTime, v = Math.abs(st.vF);
    const on = car && !document.hidden ? 1 : 0; n.master.gain.setTargetAtTime(on * .55, t, .15);
    const f = st.rpm / 60 * 3; n.oscs.forEach(({ o, mul }) => o.frequency.setTargetAtTime(f * mul, t, .03));
    const load = st.shift > 0 ? .25 : thr ? 1 : .45; n.filt.frequency.setTargetAtTime(300 + st.rpm * .35 * (.5 + load * .5), t, .05); n.eng.gain.setTargetAtTime(.22 + load * .2, t, .05);
    n.intake.g.gain.setTargetAtTime(thr ? .05 + st.rpm / 9000 * .12 : .02, t, .05); n.intake.fl.frequency.setTargetAtTime(500 + st.rpm * .25, t, .05);
    n.squeal.g.gain.setTargetAtTime(Math.min(.35, Math.max(0, st.slip - 3.5) * .05), t, .04); n.squeal.fl.frequency.setTargetAtTime(1700 + Math.sin(t * 13) * 120, t, .05);
    n.wind.g.gain.setTargetAtTime(Math.min(.3, v * v / 9000), t, .2); n.wind.fl.frequency.setTargetAtTime(300 + v * 12, t, .2);
  }

  // ------------------------------------------------ getting in and out
  function enter(c) {
    if (car) return; car = c; const info = c.userData.car;
    st.x = c.position.x; st.z = c.position.z; st.h = c.rotation.y; st.vF = 0; st.vL = 0; st.yaw = 0; st.steer = 0; st.gear = 1; st.rpm = 900; st.ti = null; st.lap = null; st.cps = 0; st.rel = null;
    ctx.onDrive(true); body.classList.add('driving'); hud.hidden = false; enterBtn.hidden = true; camLabel();
    cycleCam(); cycleCam(); cycleCam(); // re-apply glass visibility for the saved view
    camPos.set(st.x + Math.sin(st.h) * 2, 3.2, st.z + Math.cos(st.h) * 2);
    loadSound(); sndLabel(); if (!sound.on && sound.ac) sound.ac.suspend();
    if (sound.on) { const ac = audio(); if (ac) { ac.resume(); setTimeout(() => pop(.35, 300, .25), 50); } }
    if (info.mats.tail) info.mats.tail.material = info.mats.tail.material; // lights stay on
    toast(`You're in the ${info.model.name}. ${TOUCH ? 'Use the pedals and arrows on screen.' : 'W to go, S to brake, A and D to steer, Space to drift, C for the cockpit, F to get out.'}`);
  }
  function exit() {
    if (!car) return; if (shop.open) shop.close(); const c = car; car = null; horn(false); FL.t = 0; FL.crackle = 0; if (FL.parts) { FL.parts.forEach((m) => { m.visible = false; }); FL.parts.glow.material.opacity = 0; } c.userData.car.tailMat.color.setRGB(1.6, .08, .05);
    // step out on the driver's side (right-hand drive)
    const sx = -Math.cos(c.rotation.y), sz = Math.sin(c.rotation.y);
    const px = c.position.x + sx * 1.9, pz = c.position.z + sz * 1.9;
    camera.position.set(px, EYE, pz); cam.foot = 0; cam.fly = null; cam.yaw = c.rotation.y + Math.PI; cam.pitch = -.08;
    c.userData.car.shell.children.forEach((m) => { if (m.userData.part === 'glass') m.visible = true; });
    hud.hidden = true; body.classList.remove('driving'); ctx.onDrive(false);
    if (camera.fov !== ctx.fov0) { camera.fov = ctx.fov0; camera.updateProjectionMatrix(); }
    if (sound.ac) sound.n.master.gain.setTargetAtTime(0, sound.ac.currentTime, .2);
  }
  function reset() { if (!car) return; const tn = estate.trackNear(st.x, st.z, null); const p = estate.spawnOnTrack(tn.i); st.x = p.x; st.z = p.z; st.h = p.ry; st.vF = st.vL = st.yaw = 0; st.rel = null; st.ti = null; snapCam(); toast('Back on the circuit.'); }
  function snapCam() { camPos.set(st.x - Math.sin(st.h) * 6.2, 1.9, st.z - Math.cos(st.h) * 6.2); }

  // ------------------------------------------------ input
  addEventListener('keydown', (e) => {
    if (e.target.closest && e.target.closest('input,textarea')) return; const k = e.key.toLowerCase();
    if (jet.flying) { if (k === 'm') setSound(!sound.on); return; }
    if (k === 'u' && !e.metaKey && !e.ctrlKey && shopKey()) { e.preventDefault(); return; }
    if (k === 'escape' && shop.open) { shop.close(); return; }
    if (shop.open && !car) return;
    if (k === 'f' && !e.metaKey && !e.ctrlKey) { if (car) exit(); else if (nearCar) enter(nearCar); }
    if (!car || shop.open) return;
    if (k === 'c' && !e.metaKey && !e.ctrlKey) cycleCam(); if (k === 'r' && !e.metaKey && !e.ctrlKey) reset(); if (k === 'm') setSound(!sound.on); if (k === 'h') horn(true);
    if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) e.preventDefault();
  });
  addEventListener('keyup', (e) => { if (e.key.toLowerCase() === 'h') horn(false); });
  const cvs = ctx.renderer.domElement;
  cvs.addEventListener('pointerdown', (e) => { if (!car && !shop.open) return; orbit.drag = { x: e.clientX, y: e.clientY }; });
  addEventListener('pointermove', (e) => { if ((!car && !shop.open) || !orbit.drag) return; orbit.yaw -= (e.clientX - orbit.drag.x) * .006; orbit.pitch = Math.max(-.5, Math.min(.6, orbit.pitch + (e.clientY - orbit.drag.y) * .004)); orbit.drag = { x: e.clientX, y: e.clientY }; orbit.hold = 1.6; });
  addEventListener('pointerup', () => { orbit.drag = null; });
  document.addEventListener('visibilitychange', () => { if (sound.ac) { if (document.hidden) sound.ac.suspend(); else if (sound.on && car) sound.ac.resume(); } });

  // ------------------------------------------------ physics
  function collide() {
    const fx = Math.sin(st.h), fz = Math.cos(st.h); let hit = 0;
    for (const off of [-1.45, 0, 1.45]) {
      const cx = st.x + fx * off, cz = st.z + fz * off, R = 1.0;
      for (const c of estate.near(cx, cz)) {
        let nx, nz, pen;
        if (c.r) { const dx = cx - c.x, dz = cz - c.z, d = Math.hypot(dx, dz); if (d >= c.r + R || d < 1e-4) continue; nx = dx / d; nz = dz / d; pen = c.r + R - d; }
        else { const qx = Math.max(c.x0, Math.min(cx, c.x1)), qz = Math.max(c.z0, Math.min(cz, c.z1)); const dx = cx - qx, dz = cz - qz, d = Math.hypot(dx, dz); if (d >= R) continue; if (d < 1e-4) { const l = cx - c.x0, r = c.x1 - cx, b = cz - c.z0, t = c.z1 - cz, m = Math.min(l, r, b, t); nx = m === l ? -1 : m === r ? 1 : 0; nz = m === b ? -1 : m === t ? 1 : 0; pen = m + R; } else { nx = dx / d; nz = dz / d; pen = R - d; } }
        st.x += nx * pen; st.z += nz * pen;
        // take out the speed going into the wall, keep a little bounce
        const vx = fx * st.vF + Math.cos(st.h) * st.vL, vz = fz * st.vF - Math.sin(st.h) * st.vL; const vn = vx * nx + vz * nz;
        if (vn < 0) { const nvx = vx - nx * vn * 1.3, nvz = vz - nz * vn * 1.3; st.vF = (nvx * fx + nvz * fz) * .92; st.vL = (nvx * Math.cos(st.h) - nvz * Math.sin(st.h)) * .8; hit = Math.max(hit, -vn); }
      }
    }
    // the edge of the estate: the hills
    const r = Math.hypot(st.x, st.z); if (r > EDGE) { st.x *= EDGE / r; st.z *= EDGE / r; st.vF *= .9; hit = Math.max(hit, 2); }
    if (hit > 4) { pop(Math.min(.9, hit / 20), 220, .35); st.bump = Math.min(1, hit / 25); }
  }
  function surface() {
    const tn = estate.trackNear(st.x, st.z, st.ti); st.ti = tn.i;
    if (Math.abs(tn.lat) < TRACK_W / 2 + 1.2) return { grip: 1, drag: 0, tn, on: true };
    if (Math.abs(tn.lat) < TRACK_W / 2 + 3.6) return { grip: .8, drag: .6, tn, on: true };
    if (Math.abs(st.x) < 62 && st.z > -40 && st.z < 70) return { grip: .95, drag: .1, tn }; // the palace court and paving
    if (Math.abs(st.x) < 6 && st.z > 60 && st.z < 300) return { grip: 1, drag: 0, tn }; // the drive
    if (Math.abs(st.x - estate.GARAGE.x) < 22 && Math.abs(st.z - estate.GARAGE.z) < 14) return { grip: 1, drag: 0, tn };
    if (estate.onAirfield(st.x, st.z)) return { grip: 1, drag: 0, tn }; // the runway and apron
    if (Math.abs(st.x - estate.WORKSHOP.x + 4) < 16 && Math.abs(st.z - estate.WORKSHOP.z) < 9) return { grip: 1, drag: 0, tn }; // the workshop and its apron
    return { grip: .62, drag: 2.2, tn, grass: true };
  }
  function physics(dt) {
    const info = car.userData.car, U = info.up || {}, M0 = info.model;
    // workshop upgrades: engine stages add pull and top speed, tyres add grip, lowered suspension rolls less
    const M = { top: M0.top * (1 + .04 * (U.eng || 0)), accel: M0.accel * (1 + .09 * (U.eng || 0)), grip: (M0.grip || 1) * [1, 1.1, 1.22][U.tyre || 0] * (info.aero === 'wing' ? 1.04 : info.aero === 'duck' ? 1.02 : 1) };
    const thr = keys.w || keys.arrowup || touch.gas ? 1 : 0, brk = keys.s || keys.arrowdown || touch.brake ? 1 : 0, hb = keys[' '] || touch.hb ? 1 : 0;
    const sIn = (keys.a || keys.arrowleft || touch.left ? 1 : 0) - (keys.d || keys.arrowright || touch.right ? 1 : 0);
    const sf = surface(); const v = st.vF, av = Math.abs(v), top = M.top * (sf.grass ? .55 : 1);
    // steering: less lock at speed, eases in and out
    const lock = .5 / (1 + av / 11) + .02; st.steer += (sIn * lock - st.steer) * Math.min(1, dt * (sIn ? (Math.sign(sIn) !== Math.sign(st.steer) && st.steer ? 6 : 2.4) : 6));
    // gears and revs
    const gTop = (g) => GEARS[g] * M.top / 97;
    if (v < -.5) { st.gear = -1; } else if (st.gear < 1) st.gear = 1;
    if (st.gear >= 1) { st.rpm = 1000 + Math.min(1.05, av / gTop(st.gear)) * 7600; if (st.rpm > 8300 && st.gear < 7 && st.shift <= 0) { st.gear++; st.shift = .14; pop(.8, 700, .09); flame(.22, 1); } else if (st.rpm < 4200 && st.gear > 1) st.gear--; }
    else st.rpm = 1000 + Math.min(1, av / 12) * 4000;
    if (!thr && st.gear >= 1) st.rpm = Math.max(st.rpm, 950);
    if (av < .3 && thr) st.rpm = Math.min(8000, st.rpm + 4000 * dt);
    st.shift -= dt;
    // longitudinal
    let a = 0;
    if (thr && st.shift <= 0) { if (v >= -.5) a += M.accel * PULL[Math.max(1, st.gear)] * Math.max(0, 1 - Math.pow(Math.max(0, v) / top, 2)); else a += 16; }
    if (brk) { if (v > .8) a -= 17; else if (!thr) a -= v > -12 ? 7 : 0; }
    if (hb) a -= Math.sign(v) * 6;
    a -= Math.sign(v) * (.25 + sf.drag + (thr ? 0 : 1.1)) + v * Math.abs(v) * .00035;
    if (!thr && !brk && av < .4) { st.vF = 0; a = 0; }
    if (v > top && a > 0) a = -sf.drag - 2;
    const v0 = st.vF; st.vF += a * dt; if (brk && v0 > 0 && st.vF < 0 && !thr) st.vF = 0;
    if (thr && v0 < 0 && st.vF > 0) st.vF = 0;
    st.aF = (st.vF - v0) / Math.max(dt, 1e-4);
    // lateral: tyres pull the car back into line; the handbrake lets go of the back
    const grip = (hb ? 1.4 : 8.5) * (M.grip || 1) * sf.grip;
    const yawTarget = st.vF * Math.tan(st.steer) / L_WB;
    st.yaw += (yawTarget * (hb ? 1.6 : 1) - st.yaw) * Math.min(1, dt * (hb ? 3 : 6) * sf.grip);
    const vL0 = st.vL; st.vL *= Math.exp(-grip * dt);
    // turning moves the velocity sideways relative to the car (that's what lets it slide)
    st.vL -= st.vF * st.yaw * dt * (hb ? .65 : .12);
    st.aL = (st.vL - vL0) / Math.max(dt, 1e-4) + st.vF * st.yaw;
    st.h += st.yaw * dt;
    st.slip = Math.abs(st.vL) + (brk && av > 8 ? 3 : 0) + (thr && st.gear === 1 && av < 9 ? 3.5 : 0);
    const fx = Math.sin(st.h), fz = Math.cos(st.h), lx = Math.cos(st.h), lz = -Math.sin(st.h);
    st.x += (fx * st.vF + lx * st.vL) * dt; st.z += (fz * st.vF + lz * st.vL) * dt;
    collide();
    laps(sf);
    return thr;
  }
  // ------------------------------------------------ laps: start line, three checkpoints, then the line again
  function laps(sf) {
    if (!sf.on && sf.tn.dist > TRACK_W) { lapTip.textContent = 'Off the circuit · R puts you back on it'; return; }
    const NS = estate.NS, rel = ((sf.tn.i - estate.startI) % NS + NS) % NS; const prev = st.rel; st.rel = rel; if (prev == null) return;
    const now = performance.now() / 1000;
    for (let k = 1; k <= 3; k++) if (!(st.cps & (1 << k)) && rel > NS * k / 4 && rel < NS * k / 4 + 25 && st.lap != null) st.cps |= (1 << k);
    if (prev > NS * .9 && rel < NS * .1) { // crossed the line going forward
      if (st.lap != null && st.cps === 14) { const t = now - st.lap; st.last = t; lapLast.textContent = 'Last ' + fmtLap(t); if (!st.best || t < st.best) { st.best = t; try { localStorage.setItem(BEST_KEY, String(t)); } catch { /* */ } lapBest.textContent = 'Best ' + fmtLap(t); toast('New best lap: ' + fmtLap(t)); } }
      st.lap = now; st.cps = 0; lapTip.textContent = 'Lap started · go'; estate.START_LIGHTS.forEach((m) => m.material.color.setHex(0x22ff66)); setTimeout(() => estate.START_LIGHTS.forEach((m) => m.material.color.setHex(0x220404)), 1500);
    } else if (prev < NS * .1 && rel > NS * .9) { st.lap = null; st.cps = 0; lapTip.textContent = 'Wrong way · turn round for a lap'; }
    if (st.lap != null) { lapNow.textContent = fmtLap(now - st.lap); if (lapTip.textContent.startsWith('Off')) lapTip.textContent = 'Sector ' + (1 + [2, 4, 8].filter((b) => st.cps & b).length) + ' of 4'; }
  }

  // ------------------------------------------------ show the car where the physics put it
  // ------------------------------------------------ exhaust flames: a bang on every upshift, crackle when you lift off at high revs
  const FL = { t: 0, pow: 0, crackle: 0, lastThr: 0, parts: null, owner: null };
  const flameTex = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 128; const g = c.getContext('2d'); const gr = g.createRadialGradient(32, 20, 2, 32, 40, 60); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.18, 'rgba(160,200,255,.95)'); gr.addColorStop(.35, 'rgba(255,170,60,.9)'); gr.addColorStop(.7, 'rgba(255,70,10,.45)'); gr.addColorStop(1, 'rgba(255,40,0,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(32, 52, 22, 52, 0, 0, Math.PI * 2); g.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  function flameParts(c) {
    if (FL.owner === c) return FL.parts; if (FL.parts) FL.parts.forEach((m) => m.parent && m.parent.remove(m));
    const info = c.userData.car, mat = new THREE.MeshBasicMaterial({ map: flameTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false });
    FL.parts = []; info.exhausts.forEach((p) => { for (let k = 0; k < 2; k++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.26, .8), mat); m.geometry.translate(0, -.4, 0); m.rotation.x = Math.PI / 2; m.rotation.y = k * Math.PI / 2; m.position.copy(p); m.visible = false; m.userData.dyn = 1; info.shell.add(m); FL.parts.push(m); } });
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex, color: 0xffa040, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); glow.position.copy(info.exhausts[0]).setX(0).add(new THREE.Vector3(0, 0, -.25)); glow.scale.set(.9, .9, 1); glow.userData.dyn = 1; info.shell.add(glow); FL.parts.glow = glow;
    FL.owner = c; return FL.parts;
  }
  function flame(dur, pow) { FL.t = Math.max(FL.t, dur); FL.pow = Math.max(FL.pow, pow); }
  function flameTick(dt, thr) {
    const EX = (car.userData.car.up || {}).exh || 0;
    if (FL.lastThr && !thr && st.rpm > 5200 - EX * 600) { FL.crackle = 1.4 + EX * .9; flame(.18 + EX * .06, 1 + EX * .3); pop(.75 + EX * .12, 500, .1); }
    FL.lastThr = thr;
    if (FL.crackle > 0) { FL.crackle -= dt; if (!thr && Math.random() < dt * (9 + EX * 6)) { flame(.06 + Math.random() * .08, .5 + Math.random() * .5); pop(.3 + Math.random() * .4, 350 + Math.random() * 500, .06); } if (thr) FL.crackle = 0; }
    const parts = flameParts(car); FL.t -= dt; const on = FL.t > 0, k = on ? FL.pow * (.7 + Math.random() * .5) : 0;
    parts.forEach((m) => { m.visible = on; if (on) m.scale.set(.8 + k * .5, .6 + k * (1 + Math.random() * .6), 1); });
    parts.glow.material.opacity = on ? .4 * k : 0;
    if (!on) FL.pow = 0;
  }
  function lightsTick(brk) {
    const info = car.userData.car; const b = brk && st.vF > .5 ? 3.2 : 1.3;
    info.tailMat.color.setRGB(b, .05 * b, .03 * b); info.tails.forEach((sp) => { sp.material.opacity = brk && st.vF > .5 ? .9 : .35; sp.scale.setScalar(brk ? .8 : .5); });
  }

  function pose(dt) {
    const c = car, info = c.userData.car;
    c.position.set(st.x, 0, st.z); c.rotation.y = st.h;
    // the body leans out of corners and squats under power
    st.roll += (Math.max(-.07, Math.min(.07, st.aL * ((car.userData.car.up || {}).low ? .0035 : .006))) - st.roll) * Math.min(1, dt * 6);
    st.pitch += (Math.max(-.045, Math.min(.045, -st.aF * .0032)) - st.pitch) * Math.min(1, dt * 6);
    info.shell.rotation.set(st.pitch, 0, -st.roll); info.shell.position.y = info.base + Math.sin(performance.now() / 70) * .002 * Math.min(1, Math.abs(st.vF) / 30);
    info.wheels.forEach((w) => { w.spin.rotation.x += st.vF / w.r * dt; if (w.front) w.steer.rotation.y = st.steer * 1.0; });
  }
  function camTick(dt) {
    const fx = Math.sin(st.h), fz = Math.cos(st.h), v = Math.abs(st.vF);
    orbit.hold -= dt; if (orbit.hold <= 0 && !orbit.drag) { orbit.yaw *= Math.exp(-dt * 2.5); orbit.pitch *= Math.exp(-dt * 2.5); }
    const fovT = ctx.fov0 + Math.min(16, v * .17) - (camMode === 'cockpit' ? -4 : 0);
    if (Math.abs(camera.fov - fovT) > .05) { camera.fov += (fovT - camera.fov) * Math.min(1, dt * 3); camera.updateProjectionMatrix(); }
    const shake = (st.bump + Math.max(0, v - 55) * .0012) * (camMode === 'cockpit' ? .5 : 1); st.bump *= Math.exp(-dt * 5);
    if (camMode === 'cockpit') {
      tmp.set(-.34, 1.07, -.3); const p = car.userData.car.shell.localToWorld(tmp.clone());
      camera.position.copy(p); const yaw = st.h + orbit.yaw * 1.4; camLook.set(p.x + Math.sin(yaw) * 10, p.y - .5 + orbit.pitch * 6, p.z + Math.cos(yaw) * 10);
      camera.position.x += (Math.random() - .5) * shake * .05; camera.position.y += (Math.random() - .5) * shake * .05;
      camera.lookAt(camLook); camPos.copy(camera.position); return;
    }
    const far = camMode === 'far'; const dist = (far ? 10.5 : 6.2) + Math.min(2, v * .02), hgt = (far ? 3.6 : 1.9) + orbit.pitch * 4;
    const yaw = st.h + orbit.yaw; // look a little into the slide
    const want = tmp.set(st.x - Math.sin(yaw) * dist, hgt, st.z - Math.cos(yaw) * dist);
    const k = orbit.drag || orbit.hold > 0 ? 1 - Math.exp(-dt * 14) : 1 - Math.exp(-dt * (4 + v * .04));
    camPos.lerp(want, k); camPos.y = Math.max(.5, camPos.y);
    // keep the camera out of walls: walk back from the car until a wall is in the way
    const hx = st.x, hz = st.z, dx = camPos.x - hx, dz = camPos.z - hz, dl = Math.hypot(dx, dz); let ok = dl;
    for (let d = 1.2; d <= dl; d += .35) { const qx = hx + dx / dl * d, qz = hz + dz / dl * d; if (estate.near(qx, qz).some((c) => !c.r && qx > c.x0 - .3 && qx < c.x1 + .3 && qz > c.z0 - .3 && qz < c.z1 + .3)) { ok = Math.max(1.2, d - .4); break; } }
    if (ok < dl) { camPos.x = hx + dx / dl * ok; camPos.z = hz + dz / dl * ok; camPos.y = Math.max(camPos.y, 1.6); }
    camera.position.copy(camPos); camera.position.x += (Math.random() - .5) * shake * .15; camera.position.y += (Math.random() - .5) * shake * .15;
    camLook.set(st.x + fx * 3, .95, st.z + fz * 3); camera.lookAt(camLook);
  }
  // ------------------------------------------------ the HUD each frame and the circuit map
  let hudT = 0;
  function hudTick(dt) {
    hudT -= dt; if (hudT > 0) return; hudT = .06;
    const v = Math.abs(st.vF); spN.textContent = String(Math.round(v * 2.23694)); kmh.textContent = Math.round(v * 3.6) + ' km/h';
    gearEl.textContent = st.gear < 0 ? 'R' : v < .3 && !(keys.w || touch.gas) ? 'N' : String(st.gear); rpmFill.style.setProperty('--r', (Math.min(1, (st.rpm - 800) / 7800) * 100).toFixed(1) + '%'); rpmBar.classList.toggle('red', st.rpm > 7700);
    drawMini();
  }
  let miniBase = null;
  function drawMini() {
    const g = mini.getContext('2d'), W = mini.width; const sc = W / 1100, ox = W / 2, oz = W / 2 - 0;
    const P = (x, z) => [ox + x * sc, oz + (z - 0) * sc];
    if (!miniBase) { miniBase = document.createElement('canvas'); miniBase.width = miniBase.height = W; const b = miniBase.getContext('2d'); b.fillStyle = 'rgba(8,8,10,.7)'; b.beginPath(); b.arc(W / 2, W / 2, W / 2 - 2, 0, 7); b.fill(); b.strokeStyle = 'rgba(212,171,98,.5)'; b.lineWidth = 1.5; b.stroke(); b.strokeStyle = '#cfd3da'; b.lineWidth = 3; b.beginPath(); estate.S.forEach((s, i) => { const [x, y] = P(s.x, s.z); i ? b.lineTo(x, y) : b.moveTo(x, y); }); b.closePath(); b.stroke(); const s0 = estate.S[estate.startI]; const [sx, sy] = P(s0.x, s0.z); b.fillStyle = '#d4ab62'; b.fillRect(sx - 3, sy - 3, 6, 6); const [hx, hy] = P(0, 0); b.fillStyle = 'rgba(212,171,98,.8)'; b.fillRect(hx - 5, hy - 4, 10, 8); const [lx, ly] = P(-215, 175); b.fillStyle = 'rgba(70,130,170,.8)'; b.beginPath(); b.arc(lx, ly, 62 * sc, 0, 7); b.fill(); }
    g.clearRect(0, 0, W, W); g.drawImage(miniBase, 0, 0);
    // other drivers
    (ctx.othersCars ? ctx.othersCars() : []).forEach((o) => { const [x, y] = P(o.car.x, o.car.z); g.fillStyle = '#7fc8ff'; g.beginPath(); g.arc(x, y, 3.5, 0, 7); g.fill(); });
    const [cx, cy] = P(st.x, st.z); g.save(); g.translate(cx, cy); g.rotate(-st.h + Math.PI); g.fillStyle = '#ff6a12'; g.beginPath(); g.moveTo(0, -6); g.lineTo(4.5, 5); g.lineTo(-4.5, 5); g.closePath(); g.fill(); g.restore();
  }

  // ------------------------------------------------ walking up to a car
  let nearT = 0;
  function nearTick(dt) {
    nearT -= dt; if (nearT > 0) return; nearT = .2;
    let best = null, bd = 2.4; const p = camera.position;
    // distance from you to the car's body (a 2 x 4.6 m box), not to its middle
    if (estate.built && estate.root.visible && !cam.fly) for (const c of estate.CARS) { const dx = p.x - c.position.x, dz = p.z - c.position.z, h = c.rotation.y, lx = dx * Math.cos(h) - dz * Math.sin(h), lz = dx * Math.sin(h) + dz * Math.cos(h); const d = Math.hypot(Math.max(0, Math.abs(lx) - 1), Math.max(0, Math.abs(lz) - 2.3)); if (d < bd) { bd = d; best = c; } }
    if (best !== nearCar) { nearCar = best; enterBtn.hidden = !best; if (best) enterBtn.textContent = `🏎 Drive the ${best.userData.car.model.name} · ${best.userData.car.paint.name}${TOUCH ? '' : ' (F)'}`; }
  }

  // ------------------------------------------------ the Garage button: fly over the roof to Paragi Motors
  function goGarage() {
    if (car) return; estate.build(); const G = estate.GARAGE, p = camera.position.clone(); const door = new THREE.Vector3(G.x - G.w / 2 - 6, EYE, G.z);
    const curve = new THREE.CatmullRomCurve3([p, new THREE.Vector3(p.x, Math.max(p.y + 14, 28), p.z + 2), new THREE.Vector3(G.x - 10, 34, G.z + 40), new THREE.Vector3(door.x - 14, 7, G.z + 10), door], false, 'centripetal');
    cam.fly = { curve, t: 0, dur: ctx.REDUCED ? .01 : 4.5, look: new THREE.Vector3(G.x, 1.4, G.z), yaw0: cam.yaw, pitch0: cam.pitch, k: 'grounds', then: () => { cam.foot = 0; toast('Paragi Motors. Walk up to any car and press F, or tap it.'); } };
  }
  const top = document.querySelector('.pl-top [data-pl=view]'); if (top) { const b = el('button', 'pl-btn pl-wide dv-garage', '🏎 Garage'); b.type = 'button'; b.title = 'Fly to Paragi Motors, the supercar garage'; b.addEventListener('click', goGarage); top.before(b); }
  const menu = document.getElementById('pl-menu'); if (menu) { const b = el('button', '', '🏎 Garage and circuit'); b.type = 'button'; b.addEventListener('click', goGarage); menu.prepend(b); }

  // ------------------------------------------------ other people's cars (from the presence heartbeat)
  const ghosts = new Map(); let ghostT = 0;
  function ghostTick(dt) {
    const list = ctx.othersCars ? ctx.othersCars() : []; ghostT -= dt;
    if (ghostT <= 0) { ghostT = .5; const seen = new Set();
      list.forEach(({ name, car: c }) => { const key = name.toLowerCase(); seen.add(key); let gh = ghosts.get(key); const sig = c.m + '|' + c.p + '|' + (c.k || '');
        if (c.m === 'jet' && (!gh || gh.sig !== 'jet')) { if (gh) estate.root.remove(gh.obj); const obj = buildJet({ env: scene.environment, logo: estate.logoImg, lite: true }); obj.userData.jet.stair.visible = false; obj.position.set(c.x, c.y || 0, c.z); obj.rotation.y = c.h; estate.root.add(obj); gh = { obj, sig: 'jet', to: c }; ghosts.set(key, gh); }
        else if (c.m !== 'jet' && (!gh || gh.sig !== sig)) { if (gh) estate.root.remove(gh.obj); const mi = Math.max(0, MODELS.findIndex((m) => m.id === c.m)), pi = Math.max(0, PAINTS.findIndex((q) => q.name === c.p)); const obj = buildCar({ model: mi, paint: pi, env: scene.environment, lite: true, up: decodeKit(c.k) }); obj.position.set(c.x, 0, c.z); obj.rotation.y = c.h; estate.root.add(obj); gh = { obj, sig, to: c }; ghosts.set(key, gh); }
        gh.to = c; });
      for (const [k, gh] of ghosts) if (!seen.has(k)) { estate.root.remove(gh.obj); ghosts.delete(k); } }
    const kk = 1 - Math.exp(-dt * 6);
    for (const gh of ghosts.values()) { const o = gh.obj, c = gh.to; o.position.x += (c.x - o.position.x) * kk; o.position.z += (c.z - o.position.z) * kk; let d = c.h - o.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); o.rotation.y += d * kk; if (o.userData.jet) { o.position.y += ((c.y || 0) - o.position.y) * kk; const b = o.userData.jet.body; b.rotation.set(-(c.a || 0), 0, c.b || 0, 'YXZ'); o.userData.jet.gear.visible = (c.y || 0) < 40; continue; } o.userData.car.wheels.forEach((w) => { w.spin.rotation.x += c.v / w.r * dt; }); }
  }

  return {
    get driving() { return !!car || jet.flying; }, shop, jet, get cam() { return camMode; },
    // the driver's window sill (right-hand drive), for a cigar seen from the chase camera
    cigarSpot(out) { if (!car) return null; return car.userData.car.shell.localToWorld(out.set(-.95, 1.0, -.2)); }, heading() { return st.h; }, enter, exit, goGarage, st, place(x, z, h) { st.x = x; st.z = z; st.h = h; st.vF = st.vL = st.yaw = 0; st.rel = null; st.ti = null; snapCam(); },
    // where other people should see me: the driver's seat
    presence() { if (jet.flying) return jet.presence(); if (!car) return null; const info = car.userData.car; return { car: { m: info.model.id, p: info.paint.name, x: +st.x.toFixed(2), z: +st.z.toFixed(2), h: +st.h.toFixed(3), v: +st.vF.toFixed(1), k: shop.kit(car) } }; },
    seatPos() { return jet.flying ? { x: jet.st.x, y: jet.st.y, z: jet.st.z } : car ? { x: st.x, y: 0, z: st.z } : null; },
    tick(dt) {
      if (estate.built) ghostTick(dt);
      if (jet.tick(dt, performance.now() / 1000, !car && !shop.open)) return true;
      if (shop.tick(dt, car, car ? Math.abs(st.vF) : 0)) { if (car) { st.vF = st.vL = st.yaw = 0; soundTick(0); } return true; }
      if (!car) { nearTick(dt); return false; }
      const thr = physics(dt); pose(dt); flameTick(dt, thr); lightsTick(keys.s || keys.arrowdown || touch.brake); camTick(dt); hudTick(dt); soundTick(thr);
      return true;
    },
  };
}
