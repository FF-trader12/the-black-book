// Paragi Workshop: drive (or walk) onto the lift and upgrade a car.
// Paint, wheels, brake calipers, aero, lowered suspension, exhaust, engine stage and tyres.
// Each person's upgrades are kept in their own browser under their login (pl_garage_<name>),
// and a short kit code rides on the presence heartbeat so other people see your car as you built it.
import * as THREE from 'three';
import { buildCar, disposeCar, MODELS, PAINTS } from './cars.js';

export const CALS = [null, '#111111', '#d4ab62', '#c0261c', '#ffd400', '#2ec4ff', '#4fd12a'];
const AERO = ['stock', 'none', 'duck', 'wing'], RIMS = [null, 'dark', 'chrome', 'gold', 'carbon'];

// a 7 digit kit code: aero, rims, lowered, exhaust, engine, tyres, calipers
export function encodeKit(up) {
  const u = up || {};
  return [Math.max(0, AERO.indexOf(u.aero || 'stock')), Math.max(0, RIMS.indexOf(u.rim || null)), u.low ? 1 : 0, u.exh || 0, u.eng || 0, u.tyre || 0, Math.max(0, CALS.indexOf(u.cal || null))].join('');
}
export function decodeKit(k) {
  if (!/^[0-9]{7}$/.test(k || '')) return {};
  const d = [...k].map(Number); const u = { aero: AERO[d[0]] || 'stock', low: d[2] ? 1 : 0, exh: Math.min(2, d[3]), eng: Math.min(3, d[4]), tyre: Math.min(2, d[5]) };
  if (RIMS[d[1]]) u.rim = RIMS[d[1]]; if (CALS[d[6]]) u.cal = CALS[d[6]];
  return u;
}

const ROWS = [
  { id: 'paint', label: 'Paint' },
  { id: 'rim', label: 'Wheels', opts: [[null, 'Stock'], ['dark', 'Gloss black'], ['chrome', 'Chrome'], ['gold', 'Gold'], ['carbon', 'Carbon']] },
  { id: 'cal', label: 'Brake calipers', swatch: true, opts: CALS.map((c, i) => [c, i ? '' : 'Stock']) },
  { id: 'aero', label: 'Aero kit', opts: [['stock', 'Stock'], ['none', 'Clean'], ['duck', 'Ducktail'], ['wing', 'Big wing']] },
  { id: 'low', label: 'Suspension', opts: [[0, 'Road'], [1, 'Lowered']] },
  { id: 'exh', label: 'Exhaust', opts: [[0, 'Stock'], [1, 'Sport'], [2, 'Straight pipe']] },
  { id: 'eng', label: 'Engine', opts: [[0, 'Stock'], [1, 'Stage 1'], [2, 'Stage 2'], [3, 'Stage 3']] },
  { id: 'tyre', label: 'Tyres', opts: [[0, 'Road'], [1, 'Sport'], [2, 'Slicks']] },
];

export function makeWorkshop(ctx, estate) {
  const { el, toast, camera, TOUCH } = ctx;
  const W = estate.WORKSHOP, LIFT = W.lift;
  const key = () => 'pl_garage_' + String((ctx.meName && ctx.meName()) || 'guest').toLowerCase();
  const load = () => { try { return JSON.parse(localStorage.getItem(key()) || '{}') || {}; } catch { return {}; } };
  const save = (id, pi, up) => { try { const all = load(); all[id] = { p: pi, k: encodeKit(up) }; localStorage.setItem(key(), JSON.stringify(all)); } catch { /* private mode */ } };

  // rebuild a car with a new spec, in place
  function rebuild(old, pi, up) {
    const info = old.userData.car;
    const neu = buildCar({ model: info.mi, paint: pi, env: estate.env, logo: estate.logoImg, lite: false, up });
    if (estate.CARS.includes(old)) estate.swapCar(old, neu);
    else { neu.position.copy(old.position); neu.rotation.copy(old.rotation); if (old.parent) old.parent.add(neu); old.parent && old.parent.remove(old); }
    disposeCar(old); return neu;
  }

  // apply everyone's saved upgrades once the garage is built (one car per frame, so it never stutters)
  let applied = null, queue = [];
  function applySaved() {
    const k = key(); if (applied === k || !estate.built) return; applied = k; const all = load();
    queue = estate.CARS.filter((c) => { const s = all[c.userData.car.id]; return s && (s.p !== c.userData.car.pi || s.k !== encodeKit(c.userData.car.up)); });
  }
  function drainQueue(skip) { const c = queue.shift(); if (!c || c === skip || !estate.CARS.includes(c)) return; const s = load()[c.userData.car.id]; if (s) rebuild(c, s.p, decodeKit(s.k)); }

  // ------------------------------------------------ the panel
  const panel = el('div', 'dv-shop'); panel.hidden = true; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Paragi Workshop');
  const head = el('div', 'dv-shop-h'); const title = el('b', '', 'PARAGI WORKSHOP'); const carName = el('span', 'dv-shop-car', '');
  const pick = el('div', 'dv-shop-pick'); const prev = el('button', 'pl-btn', '‹'); const next = el('button', 'pl-btn', '›'); [prev, next].forEach((b) => { b.type = 'button'; });
  pick.append(prev, carName, next); head.append(title, pick);
  const stats = el('div', 'dv-shop-stats'); const body = el('div', 'dv-shop-body');
  const foot = el('div', 'dv-shop-f'); const bStock = el('button', 'pl-btn', 'Back to stock'); const bDone = el('button', 'pl-btn dv-shop-done', TOUCH ? 'Done' : 'Done (U)'); [bStock, bDone].forEach((b) => { b.type = 'button'; }); foot.append(bStock, bDone);
  panel.append(head, stats, body, foot);
  const shopBtn = el('button', 'pl-btn dv-enter dv-shop-btn', ''); shopBtn.type = 'button'; shopBtn.hidden = true;
  document.body.append(panel, shopBtn);

  const S = { open: false, mode: null, car: null, preview: null, pi: 0, up: {}, t: 0, back: null, hint: null };
  const statBar = (label, v) => { const r = el('p'); const bar = el('span', 'dv-bar'); const f = el('i'); f.style.setProperty('--v', Math.round(Math.min(1, v) * 100) + '%'); bar.append(f); r.append(el('small', '', label), bar); return r; };
  function drawStats() {
    const M = MODELS[S.car.userData.car.mi], u = S.up;
    const wing = u.aero === 'wing' || ((!u.aero || u.aero === 'stock') && M.wing), duck = u.aero === 'duck' || ((!u.aero || u.aero === 'stock') && M.ducktail);
    const grip = (M.grip || 1) * [1, 1.1, 1.22][u.tyre || 0] * (wing ? 1.04 : duck ? 1.02 : 1);
    stats.replaceChildren(
      statBar('Power', M.accel * (1 + .09 * (u.eng || 0)) / 15), statBar('Top speed', M.top * (1 + .04 * (u.eng || 0)) / 115),
      statBar('Grip', grip / 1.65), statBar('Handling', (grip / 1.65) * .8 + (u.low ? .2 : .08)), statBar(innerWidth <= 760 ? 'Pops' : 'Pops and bangs', .25 + (u.exh || 0) * .37));
  }
  function drawRows() {
    body.replaceChildren();
    for (const row of ROWS) {
      const r = el('div', 'dv-shop-row'); r.append(el('small', '', row.label)); const opts = el('div', 'dv-shop-opts');
      const list = row.id === 'paint' ? PAINTS.map((p, i) => [i, '', '#' + p.c.toString(16).padStart(6, '0'), p.name]) : row.opts.map(([v, l]) => [v, l, row.swatch && v ? v : null, l || v]);
      list.forEach(([v, l, sw, tip]) => {
        const cur = row.id === 'paint' ? S.pi : S.up[row.id] == null ? (row.id === 'aero' ? 'stock' : row.id === 'rim' || row.id === 'cal' ? null : 0) : S.up[row.id];
        const b = el('button', 'dv-chip' + (sw ? ' sw' : '') + (cur === v ? ' on' : ''), l); b.type = 'button'; b.title = tip || ''; b.setAttribute('aria-label', row.label + ': ' + (tip || 'Stock'));
        if (sw) b.style.setProperty('--c', sw);
        b.addEventListener('click', () => { b.blur(); choose(row.id, v); }); opts.append(b);
      });
      r.append(opts); body.append(r);
    }
  }
  function label() { const i = S.car.userData.car; carName.textContent = `${i.model.name} · ${PAINTS[S.pi].name}`; }
  function apply() {
    const target = S.mode === 'walk' ? S.preview : S.car;
    const neu = rebuild(target, S.pi, { ...S.up });
    if (S.mode === 'walk') S.preview = neu; else { S.car = neu; if (S.mode === 'drive') ctx.onSwap(neu); }
    save(S.car.userData.car.id, S.pi, S.up); label(); drawStats(); drawRows();
  }
  function choose(id, v) {
    if (id === 'paint') S.pi = v; else if (v == null || (id === 'aero' && v === 'stock')) delete S.up[id]; else S.up[id] = v;
    apply();
    if (id === 'exh' && v) toast(v === 2 ? 'Straight pipe: big pops and flames on lift-off.' : 'Sport exhaust: louder pops.');
    if (id === 'eng' && v) toast(`Engine stage ${v}: more power and top speed.`);
  }
  bStock.addEventListener('click', () => { bStock.blur(); S.up = {}; apply(); toast('Back to stock.'); });
  bDone.addEventListener('click', () => close());
  const step = (d) => { if (S.mode !== 'walk') return; const n = estate.CARS.length; const i = (estate.CARS.indexOf(S.car) + d + n) % n; showPreview(estate.CARS[i]); };
  prev.addEventListener('click', () => { prev.blur(); step(-1); }); next.addEventListener('click', () => { next.blur(); step(1); });

  function showPreview(c) {
    // walking in: a copy of one of the garage cars sits on the lift; changes are saved to the real one
    if (S.preview) { estate.root.remove(S.preview); disposeCar(S.preview); }
    S.car = c; const info = c.userData.car; S.pi = info.pi; S.up = { ...(info.up || {}) };
    S.preview = buildCar({ model: info.mi, paint: S.pi, env: estate.env, logo: estate.logoImg, lite: false, up: S.up });
    S.preview.position.set(LIFT.x, .12, LIFT.z); S.preview.rotation.y = -Math.PI / 2; estate.root.add(S.preview);
    label(); drawStats(); drawRows();
  }
  function open(mode, c) {
    if (S.open) return; S.open = true; S.mode = mode; S.t = 0; panel.hidden = false; shopBtn.hidden = true; ctx.body.classList.add('in-shop');
    S.back = { pos: camera.position.clone(), yaw: ctx.cam.yaw, pitch: ctx.cam.pitch }; S.fov0 = camera.fov;
    pick.classList.toggle('walk', mode === 'walk');
    if (mode === 'walk') showPreview(c || estate.CARS[0]);
    else { S.car = c; S.pi = c.userData.car.pi; S.up = { ...(c.userData.car.up || {}) }; label(); drawStats(); drawRows(); }
  }
  function close() {
    if (!S.open) return; S.open = false; panel.hidden = true; ctx.body.classList.remove('in-shop'); if (camera.fov !== S.fov0) { camera.fov = S.fov0; camera.updateProjectionMatrix(); }
    if (S.mode !== 'drive') {
      // put the real car in the garage into the new spec, then take the copy off the lift
      const real = S.car, info = real.userData.car;
      if (S.mode === 'walk') { if (info.pi !== S.pi || encodeKit(info.up) !== encodeKit(S.up)) rebuild(real, S.pi, { ...S.up }); estate.root.remove(S.preview); disposeCar(S.preview); S.preview = null; }
      camera.position.copy(S.back.pos); ctx.cam.yaw = S.back.yaw; ctx.cam.pitch = S.back.pitch;
      toast(S.mode === 'walk' ? 'Saved. Your car is waiting in the garage.' : 'Saved. Hop in and drive it off the lift.');
    } else { ctx.onClose(); toast('Saved to your garage. Drive off the lift when you are ready.'); }
    S.mode = null;
  }
  const onLift = (x, z, r = 3.4) => Math.hypot(x - LIFT.x, z - LIFT.z) < r;

  // the camera circles the car while the panel is open
  const look = new THREE.Vector3();
  function camTick(dt) {
    S.t += dt; const a = -Math.PI / 2 + .9 + Math.sin(S.t * .25) * .75 + ctx.orbitYaw(), c = S.mode === 'walk' ? S.preview : S.car;
    const wide = innerWidth > 900 && !TOUCH ? 1.6 : 0; // keep the car clear of the panel on the right
    const sheet = TOUCH || innerWidth <= 760; // on a phone the panel is a sheet along the bottom, so lift the car into the top half
    camera.position.set(c.position.x + Math.sin(a) * 6.2, sheet ? 3.4 : 2.1, c.position.z + Math.cos(a) * 6.2);
    look.set(c.position.x, sheet ? -2.4 : .7, c.position.z); camera.lookAt(look);
    const fov = sheet ? 92 : S.fov0; if (Math.abs(camera.fov - fov) > .1) { camera.fov += (fov - camera.fov) * Math.min(1, dt * 6); camera.updateProjectionMatrix(); }
    if (wide) { camera.updateMatrixWorld(); const rx = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0); camera.position.addScaledVector(rx, wide); }
  }

  let hintT = 0;
  return {
    get open() { return S.open; }, close, encodeKit, decodeKit,
    toggle(drivingCar, speed) { if (S.open) { close(); return true; } const p = drivingCar ? drivingCar.position : camera.position; if (!estate.built || !onLift(p.x, p.z, drivingCar ? 3.6 : 4.2)) return false; if (drivingCar && speed > 2) { toast('Stop on the lift first.'); return true; } const parked = drivingCar ? null : estate.CARS.find((c) => onLift(c.position.x, c.position.z, 2.6)); open(drivingCar ? 'drive' : parked ? 'park' : 'walk', drivingCar || parked); return true; },
    // runs every frame; returns true while the panel owns the camera
    tick(dt, drivingCar, speed) {
      if (estate.built) { applySaved(); if (queue.length) drainQueue(drivingCar); }
      if (S.open) { camTick(dt); return true; }
      hintT -= dt; if (hintT > 0) return false; hintT = .2;
      const p = drivingCar ? drivingCar.position : camera.position;
      const show = estate.built && estate.root.visible && onLift(p.x, p.z, drivingCar ? 3.6 : 4.2) && (!drivingCar || speed < 2);
      if (show !== !shopBtn.hidden) { shopBtn.hidden = !show; if (show) shopBtn.textContent = drivingCar ? `🔧 Upgrade this car${TOUCH ? '' : ' (U)'}` : `🔧 Upgrade a car${TOUCH ? '' : ' (U)'}`; }
      return false;
    },
    hideHint() { shopBtn.hidden = true; },
    onShopBtn(fn) { shopBtn.addEventListener('click', () => { shopBtn.blur(); fn(); }); },
    // what other people see: the kit code for my car
    kit(c) { return encodeKit(c.userData.car.up); },
  };
}
