// The Paragi jet: a long-range business jet parked outside the hangar at Paragi Aviation.
// Walk up to the airstair and press F (or tap) to board, taxi to the runway, take off and fly over the estate.
// Built from code (no downloaded models), merged by material, one draw call per material.
// Flight is arcade: throttle, pitch and bank; it turns by banking, stalls if too slow, and lands on any flat ground.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

function cv(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; }
function texOf(c, srgb = true) { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }

export const JET = { len: 20.4, span: 19.2, gearH: 2.25, cockpit: new THREE.Vector3(.4, 2.8, 7.3), stair: new THREE.Vector3(3.9, 0, 5.6) };
// fuselage radius along its length (z: tail -10.2 .. nose +10.2)
const PROF = [[10.2, .02], [10.05, .28], [9.7, .5], [9.1, .74], [8.3, .95], [7.3, 1.08], [6.2, 1.15], [0, 1.16], [-3.2, 1.15], [-5, 1.06], [-6.6, .86], [-8, .6], [-9.3, .34], [-10.2, .12]];
const rAt = (z) => { for (let i = 0; i < PROF.length - 1; i++) { const [z0, r0] = PROF[i], [z1, r1] = PROF[i + 1]; if (z <= z0 && z >= z1) return r0 + (r1 - r0) * (z0 - z) / (z0 - z1); } return 0; };
const CY = 2.25; // fuselage centre height when the gear is down

let SH = null;
function shared(env, logoImg) {
  if (SH) return SH;
  const phys = (o) => new THREE.MeshPhysicalMaterial({ envMap: env, envMapIntensity: 1.2, ...o });
  const reg = texOf(cv(512, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#20232a'; g.font = 'bold 92px Inter, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('G-PRGI', w / 2, h / 2 + 4); }));
  const word = texOf(cv(1024, 160, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#b8924e'; g.font = '600 112px Cinzel, "Times New Roman", serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('P A R A G I', w / 2, h / 2 + 6); }));
  const panel = texOf(cv(512, 256, (g, w, h) => {
    g.fillStyle = '#0d0f13'; g.fillRect(0, 0, w, h);
    const scr = (x, y, sw, sh, draw) => { g.save(); g.translate(x, y); g.fillStyle = '#05080d'; g.fillRect(0, 0, sw, sh); g.strokeStyle = '#2b2f37'; g.lineWidth = 4; g.strokeRect(0, 0, sw, sh); draw(sw, sh); g.restore(); };
    scr(14, 30, 150, 120, (sw, sh) => { const q = g.createLinearGradient(0, 0, 0, sh); q.addColorStop(0, '#2a6fc9'); q.addColorStop(.5, '#2a6fc9'); q.addColorStop(.5, '#7a4a20'); q.addColorStop(1, '#7a4a20'); g.fillStyle = q; g.fillRect(6, 6, sw - 12, sh - 12); g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(sw / 2 - 30, sh / 2); g.lineTo(sw / 2 + 30, sh / 2); g.stroke(); g.strokeStyle = '#ffd400'; g.lineWidth = 4; g.beginPath(); g.moveTo(sw / 2 - 18, sh / 2 + 6); g.lineTo(sw / 2, sh / 2); g.lineTo(sw / 2 + 18, sh / 2 + 6); g.stroke(); });
    scr(180, 30, 150, 120, (sw, sh) => { g.strokeStyle = '#7fe0b4'; g.lineWidth = 2; g.beginPath(); g.arc(sw / 2, sh * .9, sh * .7, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); g.fillStyle = '#ff6ad5'; g.beginPath(); g.moveTo(sw / 2, sh * .3); g.lineTo(sw / 2 + 30, sh * .15); g.lineTo(sw / 2 + 60, sh * .2); g.lineWidth = 2; g.strokeStyle = '#ff6ad5'; g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(sw / 2, sh * .62); g.lineTo(sw / 2 - 7, sh * .75); g.lineTo(sw / 2 + 7, sh * .75); g.fill(); });
    scr(346, 30, 150, 120, (sw, sh) => { g.fillStyle = '#d4ab62'; g.font = '600 18px Inter, sans-serif'; ['N1 92.4', 'ITT 712', 'FUEL 4.8T', 'OIL 82'].forEach((t, i) => g.fillText(t, 14, 30 + i * 24)); });
    g.fillStyle = '#20242c'; for (let i = 0; i < 22; i++) g.fillRect(20 + i * 21, 176, 14, 10); g.fillStyle = '#7fe0b4'; for (let i = 0; i < 22; i += 3) g.fillRect(22 + i * 21, 178, 10, 3);
  }));
  const seatT = texOf(cv(128, 128, (g, w, h) => { g.fillStyle = '#e6dccb'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(120,100,80,.35)'; g.lineWidth = 2; for (let y = 8; y < h; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } }));
  SH = {
    paint: phys({ color: 0xf4f3ef, metalness: .15, roughness: .22, clearcoat: 1, clearcoatRoughness: .04 }),
    belly: phys({ color: 0x2a2d33, metalness: .5, roughness: .3, clearcoat: .8 }),
    gold: phys({ color: 0xc89d52, metalness: 1, roughness: .2, clearcoat: .6 }),
    wing: phys({ color: 0xd9dce1, metalness: .55, roughness: .3, clearcoat: .5 }),
    glass: phys({ color: 0x0a0d12, metalness: .4, roughness: .02, clearcoat: 1, envMapIntensity: 2.2 }),
    chrome: phys({ color: 0xe6e8ec, metalness: 1, roughness: .1, envMapIntensity: 1.5 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x0b0c0f, roughness: .6, metalness: .4 }),
    frame: new THREE.MeshStandardMaterial({ color: 0x16171b, roughness: .5, metalness: .3, side: THREE.DoubleSide }),
    tyre: new THREE.MeshStandardMaterial({ color: 0x141416, roughness: .9 }),
    steel: new THREE.MeshStandardMaterial({ color: 0x9aa0a8, roughness: .35, metalness: .9 }),
    cabin: new THREE.MeshStandardMaterial({ color: 0x2a2620, roughness: .7 }), // the inner skin faces inwards, seen only from the seats
    seat: new THREE.MeshStandardMaterial({ map: seatT, roughness: .6 }),
    panel: new THREE.MeshBasicMaterial({ map: panel }),
    reg: new THREE.MeshStandardMaterial({ map: reg, transparent: true, roughness: .4, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }),
    word: new THREE.MeshStandardMaterial({ map: word, transparent: true, metalness: .6, roughness: .3, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }),
    logo: null,
  };
  if (logoImg) { const lt = new THREE.Texture(logoImg); lt.colorSpace = THREE.SRGBColorSpace; lt.needsUpdate = true; if (!logoImg.complete) logoImg.addEventListener('load', () => { lt.needsUpdate = true; }); SH.logo = new THREE.MeshStandardMaterial({ map: lt, transparent: true, alphaTest: .2, metalness: .8, roughness: .2, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }); }
  const dot = cv(64, 64, (g) => { const q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.25, 'rgba(255,255,255,.4)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); });
  SH.dot = texOf(dot);
  return SH;
}

// a band of the fuselage skin between two angles round it (0 = top, +PI/2 = left side), for windscreens and stripes
function band(z0, z1, a0, a1, off, segZ = 16, segA = 8) {
  const pos = [], idx = [];
  for (let i = 0; i <= segZ; i++) { const z = z0 + (z1 - z0) * i / segZ, r = rAt(z) + off; for (let j = 0; j <= segA; j++) { const a = a0 + (a1 - a0) * j / segA; pos.push(Math.sin(a) * r, CY + Math.cos(a) * r * 1.04, z); } }
  for (let i = 0; i < segZ; i++) for (let j = 0; j < segA; j++) { const p = i * (segA + 1) + j, q = p + segA + 1; idx.push(p, p + 1, q, p + 1, q + 1, q); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  // keep normals pointing out
  const n = g.attributes.normal; if (n.getX(0) * pos[0] + n.getY(0) * (pos[1] - CY) < 0) { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; } g.computeVertexNormals(); }
  return g;
}
// a flat planform (wing, tailplane) from [x, z] points, given thickness, laid flat at height y
function planform(pts, thick) {
  const sh = new THREE.Shape(); pts.forEach(([x, z], i) => (i ? sh.lineTo(x, z) : sh.moveTo(x, z)));
  const g = new THREE.ExtrudeGeometry(sh, { depth: thick, bevelEnabled: true, bevelThickness: thick * .45, bevelSize: thick * .5, bevelSegments: 2, curveSegments: 4 });
  g.rotateX(Math.PI / 2); return g;
}

export function buildJet(opts = {}) {
  const S = shared(opts.env, opts.logo); const lite = !!opts.lite;
  const G = { frame: [], paint: [], belly: [], gold: [], wing: [], glass: [], chrome: [], dark: [], steel: [], cabin: [], seat: [], panel: [], reg: [], word: [], logo: [] };
  // fuselage: a lathe of the profile, slightly taller than wide
  const lathe = new THREE.LatheGeometry(PROF.slice().reverse().map(([z, r]) => new THREE.Vector2(r, z)), lite ? 20 : 40); lathe.rotateX(Math.PI / 2); lathe.scale(1, 1.04, 1); lathe.translate(0, CY, 0); // the lathe axis (y) becomes the length (z), nose forward
  G.paint.push(lathe);
  G.belly.push(band(-6.5, 8.6, Math.PI - .55, Math.PI + .55, .006, 30, 6)); // dark belly fairing
  // the cheat line: a gold stripe down each side and a thin second line
  for (const sd of [1, -1]) { G.gold.push(band(-8.6, 9.3, sd * 1.86, sd * 1.92, .008, 40, 1)); G.gold.push(band(-8.2, 9.0, sd * 1.97, sd * 1.99, .008, 40, 1)); }
  // windscreen and cockpit side windows
  G.glass.push(band(7.15, 8.75, -1.05, 1.05, .01, 10, 12));
  for (const sd of [1, -1]) G.glass.push(band(6.45, 7.1, sd * .75, sd * 1.25, .01, 4, 3));
  // the cabin windows: big ovals, seven a side
  if (!lite) {
    const oval = new THREE.CircleGeometry(.5, 20); oval.scale(.36, .5, 1);
    for (const sd of [1, -1]) for (let i = 0; i < 7; i++) { const z = 4.7 - i * 1.12; if (sd > 0 && z > 4.6) continue; const r = rAt(z) + .012, a = sd * 1.42; const w = oval.clone(); w.rotateY(sd * Math.PI / 2 - sd * 0); w.rotateZ(sd * -(Math.PI / 2 - a) * 0); w.translate(Math.sin(a) * r, CY + Math.cos(a) * r * 1.04, z); G.glass.push(w); const rim = new THREE.RingGeometry(.25, .29, 20); rim.scale(.72, 1, 1); rim.rotateY(sd * Math.PI / 2); rim.translate(Math.sin(a) * (r + .002), CY + Math.cos(a) * r * 1.04, z); G.chrome.push(rim); }
  }
  // the door (left side, front) outline
  G.dark.push(band(5.1, 5.13, .4, 2.15, .012, 1, 6)); G.dark.push(band(6.02, 6.05, .4, 2.15, .012, 1, 6)); G.dark.push(band(5.1, 6.05, .38, .42, .012, 4, 1));
  // wings: low, swept, with winglets and a fairing where they meet the body
  const wpts = [[1.05, 2.1], [9.2, -2.4], [9.55, -2.5], [9.55, -3.55], [6, -2.75], [1.05, -2.2], [-1.05, -2.2], [-6, -2.75], [-9.55, -3.55], [-9.55, -2.5], [-9.2, -2.4], [-1.05, 2.1]];
  const wing = planform(wpts, .12); wing.translate(0, 1.42, 0); G.wing.push(wing);
  const fair = new THREE.SphereGeometry(1, lite ? 12 : 24, 10); fair.scale(1.25, .5, 3.6); fair.translate(0, 1.25, -.3); G.belly.push(fair);
  for (const sd of [1, -1]) {
    const wl = new THREE.Shape(); wl.moveTo(0, 0); wl.lineTo(1.0, 1.6); wl.lineTo(1.5, 1.6); wl.lineTo(1.05, 0); wl.lineTo(0, 0);
    const g = new THREE.ExtrudeGeometry(wl, { depth: .08, bevelEnabled: false }); g.rotateY(Math.PI / 2); g.translate(sd * 9.56 - .04, 1.42, -2.45); G.paint.push(g);
    // winglet tip in gold
    const t = new THREE.BoxGeometry(.1, .08, .5); t.translate(sd * 9.56, 3.02, -3.65); G.gold.push(t);
    // flap track fairings under the wing
    for (const f of [2.6, 5.2]) { const ft = new THREE.SphereGeometry(.5, 8, 6); ft.scale(.22, .22, 1.6); ft.translate(sd * f, 1.3, -2.6 - f * .2); G.wing.push(ft); }
  }
  // T-tail: a swept fin with the real logo, and the tailplane on top
  const fin = new THREE.Shape(); fin.moveTo(-5.6, .95); fin.lineTo(-8.6, 4.9); fin.lineTo(-10.0, 4.9); fin.lineTo(-10.0, .15); fin.lineTo(-5.6, .95);
  const fg = new THREE.ExtrudeGeometry(fin, { depth: .26, bevelEnabled: true, bevelThickness: .06, bevelSize: .06, bevelSegments: 2 }); fg.rotateY(-Math.PI / 2); fg.translate(.13, CY, 0); G.paint.push(fg);
  const tp = planform([[0, -8.75], [3.6, -9.85], [3.6, -10.5], [0, -10.25], [-3.6, -10.5], [-3.6, -9.85]], .1); tp.translate(0, CY + 4.95, 0); G.paint.push(tp);
  const finCap = new THREE.BoxGeometry(.34, .12, 1.5); finCap.translate(0, CY + 4.98, -9.3); G.gold.push(finCap);
  if (S.logo) for (const sd of [1, -1]) { const lg = new THREE.PlaneGeometry(1.6, 1.6); lg.rotateY(sd * Math.PI / 2); lg.translate(sd * .23, CY + 2.8, -8.5); G.logo.push(lg); }
  // registration on the rear body and PARAGI along the cabin
  for (const sd of [1, -1]) { const rg = new THREE.PlaneGeometry(2.4, .6); rg.rotateY(sd * Math.PI / 2); rg.translate(sd * (rAt(-6.6) + .02), CY + .25, -6.6); G.reg.push(rg); const wd = new THREE.PlaneGeometry(4.2, .66); wd.rotateY(sd * Math.PI / 2); wd.translate(sd * (rAt(1) + .02), CY + .78, .8); G.word.push(wd); }
  // engines: two pods on the rear body, chrome intake lips, dark fans, exhaust cones
  const engines = [];
  for (const sd of [1, -1]) {
    const ex = sd * 2.05, ey = CY + .55, ez = -6.3;
    const pod = new THREE.LatheGeometry([[.48, -1.85], [.62, -1.2], [.66, .6], [.6, 1.6], [.42, 1.9]].map(([r, z]) => new THREE.Vector2(r, z)), lite ? 14 : 28); pod.rotateX(Math.PI / 2); pod.translate(ex, ey, ez); G.paint.push(pod);
    const lip = new THREE.TorusGeometry(.5, .07, 10, lite ? 16 : 32); lip.translate(ex, ey, ez + 1.9); G.chrome.push(lip);
    const fan = new THREE.CircleGeometry(.47, lite ? 12 : 24); fan.translate(ex, ey, ez + 1.75); G.dark.push(fan);
    const spin = new THREE.ConeGeometry(.14, .3, 12); spin.rotateX(Math.PI / 2); spin.translate(ex, ey, ez + 1.85); G.chrome.push(spin);
    const noz = new THREE.CylinderGeometry(.46, .4, .5, lite ? 12 : 24, 1, true); noz.rotateX(Math.PI / 2); noz.translate(ex, ey, ez - 2.05); G.steel.push(noz);
    const cone = new THREE.ConeGeometry(.24, .7, 12); cone.rotateX(-Math.PI / 2); cone.translate(ex, ey, ez - 2.3); G.dark.push(cone);
    const pyl = new THREE.BoxGeometry(1.1, .28, 1.9); pyl.translate(sd * 1.35, ey - .02, ez); G.paint.push(pyl);
    const stripe = new THREE.TorusGeometry(.665, .03, 6, lite ? 16 : 32); stripe.translate(ex, ey, ez + .3); G.gold.push(stripe);
    engines.push(new THREE.Vector3(ex, ey, ez - 2.4));
  }
  // nose cone tip and the little antennae
  const ant = new THREE.BoxGeometry(.04, .32, .3); ant.translate(0, CY + 1.3, 2); G.dark.push(ant);
  const ant2 = ant.clone(); ant2.translate(0, 0, -5); G.dark.push(ant2);
  // inside: the cockpit (seen from the pilot's seat) and a cream leather cabin
  if (!lite) {
    const shellIn = new THREE.LatheGeometry(PROF.filter(([z]) => z < 9.2 && z > -5.2).map(([z, r]) => new THREE.Vector2(r - .05, z)), 24, Math.PI + 1.15, Math.PI * 2 - 2.3); shellIn.rotateX(Math.PI / 2); shellIn.scale(1, 1.04, 1); shellIn.translate(0, CY, 0); G.cabin.push(shellIn);
    for (const a of [-1.05, -.35, .35, 1.05]) G.frame.push(band(7.15, 8.75, a - .03, a + .03, -.02, 10, 1)); G.frame.push(band(8.7, 8.78, -1.1, 1.1, -.02, 1, 10)); G.frame.push(band(7.12, 7.2, -1.1, 1.1, -.02, 1, 10));
    const floor = new THREE.PlaneGeometry(1.8, 13); floor.rotateX(-Math.PI / 2); floor.translate(0, CY - .72, 1.5); G.cabin.push(floor);
    const fl2 = floor.clone(); fl2.scale(1, 1, 1); G.dark.push(new THREE.BoxGeometry(1.8, .02, 13).translate(0, CY - .74, 1.5));
    const dash = new THREE.BoxGeometry(1.7, .32, .5); dash.translate(0, CY - .02, 8.38); G.frame.push(dash);
    const glare = new THREE.BoxGeometry(1.6, .08, .35); glare.translate(0, CY + .22, 8.35); G.dark.push(glare);
    const pnl = new THREE.PlaneGeometry(1.5, .38); pnl.rotateY(Math.PI); pnl.rotateX(.4); pnl.translate(0, CY + .03, 8.08); G.panel.push(pnl); // faces the pilots
    for (const sd of [1, -1]) { const yoke = new THREE.TorusGeometry(.13, .02, 6, 16, Math.PI); yoke.rotateZ(Math.PI); yoke.translate(sd * .42, CY - .02, 7.85); G.steel.push(yoke); const col = new THREE.CylinderGeometry(.025, .025, .5); col.rotateX(Math.PI / 2); col.translate(sd * .42, CY - .14, 8.1); G.dark.push(col); }
    const ped = new THREE.BoxGeometry(.3, .5, .4); ped.translate(0, CY - .45, 7.7); G.dark.push(ped);
    const thr = new THREE.BoxGeometry(.04, .18, .04); for (const sd of [-.05, .05]) G.chrome.push(thr.clone().translate(sd, CY - .12, 7.6));
    for (const sd of [1, -1]) { const s = new THREE.BoxGeometry(.5, .14, .55); s.translate(sd * .42, CY - .45, 7.15); G.seat.push(s); const b = new THREE.BoxGeometry(.5, .75, .12); b.rotateX(-.15); b.translate(sd * .42, CY - .02, 6.85); G.seat.push(b); }
    // cabin club seats facing each other and a walnut table
    for (const z of [3.6, 1.6, -.6]) for (const sd of [1, -1]) for (const f of [1, -1]) { const s = new THREE.BoxGeometry(.62, .2, .62); s.translate(sd * .5, CY - .5, z + f * .55); G.seat.push(s); const b = new THREE.BoxGeometry(.62, .7, .14); b.translate(sd * .5, CY - .05, z + f * .86); G.seat.push(b); }
    for (const z of [3.6, 1.6, -.6]) { const t = new THREE.BoxGeometry(.5, .05, .7); t.translate(.62, CY - .2, z); G.gold.push(t); }
    const bulk = new THREE.BoxGeometry(2, 1.8, .06); bulk.translate(0, CY, 6.4); void bulk;
  }
  const mats = { frame: S.frame, paint: S.paint, belly: S.belly, gold: S.gold, wing: S.wing, glass: S.glass, chrome: S.chrome, dark: S.dark, steel: S.steel, cabin: S.cabin, seat: S.seat, panel: S.panel, reg: S.reg, word: S.word, logo: S.logo };
  const jet = new THREE.Group(); jet.userData.dyn = 1; jet.name = 'jet';
  const body = new THREE.Group(); body.userData.dyn = 1; jet.add(body); // pitches and rolls
  for (const [k, list] of Object.entries(G)) {
    if (!list.length || !mats[k]) continue;
    const geo = mergeGeometries(list.map((g) => { let q = g.index ? g.toNonIndexed() : g; for (const a of Object.keys(q.attributes)) if (!['position', 'normal', 'uv'].includes(a)) q.deleteAttribute(a); if (!q.attributes.uv) q.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(q.attributes.position.count * 2), 2)); if (!q.attributes.normal) q.computeVertexNormals(); return q; }));
    const m = new THREE.Mesh(geo, mats[k]); m.castShadow = ['paint', 'wing', 'belly'].includes(k); m.userData.dyn = 1; m.userData.part = k; body.add(m);
  }
  // the wing and fin are extruded shapes: draw them from both sides so no face goes missing from below
  S.wing.side = THREE.DoubleSide;
  // landing gear: nose leg and two main legs with twin wheels; they fold away in flight
  const gear = new THREE.Group(); gear.userData.dyn = 1; body.add(gear);
  const leg = (x, z, twin, r) => { const st = new THREE.Mesh(new THREE.CylinderGeometry(.07, .08, CY - r - .6), S.steel); st.position.set(x, (CY - .6 + r) / 2, z); gear.add(st); for (const w of twin ? [-.22, .22] : [0]) { const t = new THREE.Mesh(new THREE.CylinderGeometry(r, r, .22, 18), S.tyre); t.rotation.z = Math.PI / 2; t.position.set(x + w, r, z); gear.add(t); const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * .5, r * .5, .24, 12), S.steel); hub.rotation.z = Math.PI / 2; hub.position.copy(t.position); gear.add(hub); } };
  leg(0, 7.2, true, .3); leg(1.75, -.9, true, .4); leg(-1.75, -.9, true, .4);
  gear.traverse((o) => { o.userData.dyn = 1; });
  // the airstair: folds out of the door, left side, front
  const stair = new THREE.Group(); stair.userData.dyn = 1; body.add(stair);
  if (!lite) {
    const n = 7, top = new THREE.Vector3(1.2, CY - .72, 5.58), bot = new THREE.Vector3(3.7, .05, 5.58);
    for (let i = 0; i < n; i++) { const f = (i + .5) / n; const st = new THREE.Mesh(new THREE.BoxGeometry(.32, .06, .86), S.dark); st.position.lerpVectors(top, bot, f); stair.add(st); }
    const len = top.distanceTo(bot), ang = Math.atan2(top.y - bot.y, bot.x - top.x);
    for (const zz of [-.47, .47]) { const side = new THREE.Mesh(new THREE.BoxGeometry(len, .22, .04), S.paint); side.position.set((top.x + bot.x) / 2, (top.y + bot.y) / 2, 5.58 + zz); side.rotation.z = -ang; stair.add(side); const rail = new THREE.Mesh(new THREE.CylinderGeometry(.02, .02, len), S.gold); rail.rotation.z = Math.PI / 2 - ang; rail.position.set((top.x + bot.x) / 2, (top.y + bot.y) / 2 + .85, 5.58 + zz); stair.add(rail); }
    const carpet = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.1), new THREE.MeshStandardMaterial({ color: 0x7a1414, roughness: .9 })); carpet.rotation.x = -Math.PI / 2; carpet.position.set(5.0, .03, 5.58); stair.add(carpet);
    stair.traverse((o) => { o.userData.dyn = 1; });
  }
  // lights: red on the left wingtip, green on the right, white strobes, a red beacon on top
  const glow = (x, y, z, col, sc) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: S.dot, color: col, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); s.position.set(x, y, z); s.scale.set(sc, sc, 1); s.userData.dyn = 1; body.add(s); return s; };
  const nav = [glow(9.6, 1.5, -3.0, 0xff2a1a, 1.4), glow(-9.6, 1.5, -3.0, 0x2aff7a, 1.4)];
  const strobes = [glow(9.6, 1.5, -3.4, 0xffffff, 2.6), glow(-9.6, 1.5, -3.4, 0xffffff, 2.6), glow(0, CY + 5.1, -10.4, 0xffffff, 2.2)];
  const beacon = glow(0, CY + 1.25, -1.5, 0xff2010, 1.8);
  const landing = [glow(0, .9, 7.3, 0xfff3dd, 2.2)];
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(22, 22), new THREE.MeshBasicMaterial({ map: (() => { const t = texOf(cv(128, 128, (g, w, h) => { const q = g.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2); q.addColorStop(0, 'rgba(0,0,0,.55)'); q.addColorStop(.6, 'rgba(0,0,0,.25)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h); })); return t; })(), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = .03; shadow.userData.dyn = 1; jet.add(shadow);
  jet.userData.jet = { body, gear, stair, nav, strobes, beacon, landing, engines, shadow };
  return jet;
}

// ------------------------------------------------------------------ boarding and flying
export function makeJet(ctx, estate) {
  const { camera, cam, keys, body: pageBody, toast, el, EYE } = ctx;
  const TOUCH = matchMedia('(pointer: coarse)').matches || ctx.SMALL;
  const A = estate.AIRFIELD;
  let jet = null, flying = false;
  const st = { x: A.park.x, y: 0, z: A.park.z, h: A.park.h, p: 0, r: 0, v: 0, thr: 0, gear: true, ground: true, vy: 0, t: 0, warn: 0 };
  let camMode = 'chase'; const camPos = new THREE.Vector3(), look = new THREE.Vector3(), q = new THREE.Quaternion(), eu = new THREE.Euler();
  const touch = { up: 0, down: 0, left: 0, right: 0, thrUp: 0, thrDn: 0 };

  function ensure() {
    if (jet || !estate.built) return jet;
    jet = buildJet({ env: estate.env, logo: estate.logoImg, lite: false }); estate.root.add(jet); place(); return jet;
  }
  function place() { jet.position.set(st.x, st.y, st.z); jet.rotation.set(0, st.h, 0); const J = jet.userData.jet; eu.set(-st.p, 0, st.r, 'YXZ'); J.body.rotation.copy(eu); J.shadow.position.y = .03 - st.y; J.shadow.material.opacity = Math.max(0, 1 - st.y / 60); J.shadow.visible = st.y < 60; }

  // ---- HUD
  const hud = el('div', 'jt-hud'); hud.hidden = true;
  const box = el('div', 'jt-box'); const spd = el('b', '', '0'); const alt = el('b', '', '0'); const thrBar = el('span', 'jt-thr'); const thrFill = el('i'); thrBar.append(thrFill); const gearEl = el('small', 'jt-gear', 'GEAR DOWN');
  const col = (lab, v, unit) => { const c = el('div', 'jt-col'); c.append(el('small', '', lab), v, el('small', 'jt-u', unit)); return c; };
  box.append(col('SPEED', spd, 'KT'), col('ALTITUDE', alt, 'FT'), (() => { const c = el('div', 'jt-col jt-tc'); c.append(el('small', '', 'THRUST'), thrBar, gearEl); return c; })());
  const tip = el('div', 'jt-tip', '');
  const btns = el('div', 'dv-btns jt-btns'); const K = (k) => (TOUCH ? '' : ' (' + k + ')');
  const bCam = el('button', 'pl-btn', '◎ Chase view' + K('C')); const bGear = el('button', 'pl-btn', '⚙ Gear' + K('G')); const bOut = el('button', 'pl-btn dv-out', '⏏ Get off' + K('F'));
  [bCam, bGear, bOut].forEach((b) => { b.type = 'button'; b.addEventListener('click', () => b.blur()); btns.append(b); });
  const help = el('div', 'dv-keys on jt-keys');
  [['W / S', 'More or less thrust'], ['↑ ↓', 'Nose up or down'], ['A D / ← →', 'Bank (steer on the ground)'], ['Space', 'Brakes'], ['G', 'Gear up or down'], ['C', 'Cockpit or chase view'], ['F', 'Get off (when stopped)']].forEach(([k, v]) => { const r = el('p'); r.append(el('kbd', '', k), el('span', '', v)); help.append(r); });
  const pad = el('div', 'dv-pad jt-pad'); pad.hidden = !TOUCH;
  const mk = (cls, label, key) => { const b = el('button', 'dv-t ' + cls, label); b.type = 'button'; const on = (e) => { e.preventDefault(); touch[key] = 1; b.classList.add('on'); try { b.setPointerCapture(e.pointerId); } catch { /* */ } }; const off = (e) => { e.preventDefault(); touch[key] = 0; b.classList.remove('on'); }; b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('lostpointercapture', off); b.addEventListener('contextmenu', (e) => e.preventDefault()); return b; };
  const stick = el('div', 'jt-stick'); stick.append(mk('jt-u1', '▲', 'up'), mk('jt-l', '◀', 'left'), mk('jt-r', '▶', 'right'), mk('jt-d', '▼', 'down'));
  const thrPad = el('div', 'jt-thrpad'); thrPad.append(mk('jt-tu', 'THRUST +', 'thrUp'), mk('jt-td', 'THRUST −', 'thrDn'));
  pad.append(stick, thrPad);
  hud.append(box, tip, btns, help, pad);
  const boardBtn = el('button', 'pl-btn dv-enter jt-board', '✈ Board the Paragi jet' + K('F')); boardBtn.type = 'button'; boardBtn.hidden = true;
  document.body.append(hud, boardBtn);
  boardBtn.addEventListener('click', () => board()); bOut.addEventListener('click', () => leave()); bCam.addEventListener('click', () => cycleCam()); bGear.addEventListener('click', () => toggleGear());
  setTimeout(() => help.classList.remove('on'), 9000);

  function cycleCam() { camMode = camMode === 'chase' ? 'cockpit' : 'chase'; bCam.textContent = (camMode === 'chase' ? '◎ Chase view' : '◉ Cockpit') + K('C'); }
  function toggleGear() { if (st.ground) { toast('The gear stays down on the ground.'); return; } st.gear = !st.gear; jet.userData.jet.gear.visible = st.gear; gearEl.textContent = st.gear ? 'GEAR DOWN' : 'GEAR UP'; tone(st.gear ? 300 : 420); }

  // ---- sound: a turbine whine and a roar that follow the thrust
  const snd = { ac: null, n: null };
  function audio() {
    if (snd.ac || !(ctx.soundOn && ctx.soundOn())) return snd.ac; const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    const ac = new AC(); const master = ac.createGain(); master.gain.value = 0; master.connect(ac.destination);
    const buf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = ac.createBufferSource(); src.buffer = buf; src.loop = true; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 400; const roarG = ac.createGain(); roarG.gain.value = .3; src.connect(lp).connect(roarG).connect(master); src.start();
    const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 6; bp.frequency.value = 2400; const hissG = ac.createGain(); hissG.gain.value = .08; src.connect(bp).connect(hissG).connect(master);
    const wh = ac.createOscillator(); wh.type = 'sine'; wh.frequency.value = 900; const whG = ac.createGain(); whG.gain.value = .03; wh.connect(whG).connect(master); wh.start();
    snd.ac = ac; snd.n = { master, lp, roarG, bp, hissG, wh, whG }; return ac;
  }
  function tone(f) { const ac = snd.ac; if (!ac) return; const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f; g.gain.setValueAtTime(.06, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + .25); o.connect(g).connect(snd.n.master); o.start(); o.stop(ac.currentTime + .3); }
  function soundTick() {
    const ac = snd.ac; if (!ac) return; const n = snd.n, t = ac.currentTime, on = flying && ctx.soundOn && ctx.soundOn();
    n.master.gain.setTargetAtTime(on ? .5 : 0, t, .3); const p = st.thr;
    n.lp.frequency.setTargetAtTime(250 + p * 900 + st.v * 2, t, .2); n.roarG.gain.setTargetAtTime(.15 + p * .5, t, .3);
    n.wh.frequency.setTargetAtTime(700 + p * 1900, t, .4); n.whG.gain.setTargetAtTime(.012 + p * .03, t, .3); n.hissG.gain.setTargetAtTime(.03 + p * .08 + Math.min(.1, st.v / 2000), t, .3);
  }

  // ---- boarding
  let nearT = 0, near = false;
  function stairWorld() { const s = JET.stair.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), st.h); return { x: st.x + s.x, z: st.z + s.z }; }
  function board() {
    if (flying || !ensure()) return; flying = true; near = false; boardBtn.hidden = true;
    ctx.onFly(true); pageBody.classList.add('driving', 'flying'); hud.hidden = false;
    jet.userData.jet.stair.visible = false; st.v = 0; st.thr = 0; st.vy = 0; st.p = 0; st.r = 0; st.ground = st.y < .1; st.gear = true; jet.userData.jet.gear.visible = true;
    camPos.set(st.x - Math.sin(st.h) * 34, 9, st.z - Math.cos(st.h) * 34);
    const ac = audio(); if (ac) ac.resume();
    toast(TOUCH ? 'Welcome aboard. THRUST + to taxi, ◀ ▶ to steer. Line up on the runway, full thrust, then ▲ to lift off.' : 'Welcome aboard. W for thrust, A and D to steer. Line up on the runway, full thrust, then ↑ to lift off at 130 knots.');
  }
  function leave() {
    if (!flying) return; if (!st.ground || st.v > 1.5) { toast('Land and stop first. Space is the brakes.'); return; }
    flying = false; hud.hidden = true; pageBody.classList.remove('driving', 'flying'); jet.userData.jet.stair.visible = true; st.thr = 0;
    const p = stairWorld(); camera.position.set(p.x + Math.sin(st.h + Math.PI / 2) * 1.2, EYE, p.z + Math.cos(st.h + Math.PI / 2) * 1.2); cam.foot = 0; cam.fly = null; cam.yaw = st.h + Math.PI * .5; cam.pitch = -.05;
    if (camera.fov !== ctx.fov0) { camera.fov = ctx.fov0; camera.updateProjectionMatrix(); }
    ctx.onFly(false); soundTick();
  }

  // ---- flight
  const G = 9.81, VR = 67, VSTALL = 58; // rotate speed and stall speed, m/s (about 130 and 113 knots)
  function physics(dt) {
    const up = keys.arrowup || touch.up ? 1 : 0, dn = keys.arrowdown || touch.down ? 1 : 0;
    const lt = keys.a || keys.arrowleft || touch.left ? 1 : 0, rt = keys.d || keys.arrowright || touch.right ? 1 : 0;
    const tu = keys.w || touch.thrUp ? 1 : 0, td = keys.s || touch.thrDn ? 1 : 0, brk = keys[' '] ? 1 : 0;
    st.thr = Math.max(0, Math.min(1, st.thr + (tu - td) * dt * .45));
    const drag = .00042 * st.v * st.v * (st.gear ? 1.35 : 1) + (st.ground ? .25 + brk * 7 : 0);
    st.v = Math.max(0, st.v + (st.thr * 9.5 - drag - (st.ground ? 0 : Math.sin(st.p) * G * .6)) * dt);
    const lift = Math.max(0, Math.min(1, (st.v - VSTALL * .75) / (VSTALL * .25)));
    if (st.ground) {
      // taxi and take-off roll: steer the nose wheel, rotate at VR
      const steer = (lt - rt) * (st.v < 20 ? .5 : .12); st.h += steer * Math.min(1, st.v / 4) * dt; st.r *= Math.exp(-dt * 6);
      if (st.v > VR && up) st.p = Math.min(.2, st.p + dt * .35); else st.p = Math.max(0, st.p - dt * .5);
      if (st.p > .08 && st.v > VR) { st.ground = false; st.vy = 2; tone(520); }
      st.y = 0;
    } else {
      // in the air: pitch with the stick, bank to turn, the nose drops if too slow
      st.p += ((up - dn) * .55 - (1 - lift) * .35) * dt; st.p = Math.max(-.6, Math.min(.55, st.p));
      const rollIn = rt - lt; st.r += (rollIn * 1.25 - (rollIn ? 0 : st.r * 1.1)) * dt; st.r = Math.max(-1.1, Math.min(1.1, st.r));
      st.h -= Math.tan(st.r) * G / Math.max(30, st.v) * dt * lift;
      const vyT = st.v * Math.sin(st.p) * lift - (1 - lift) * 14; st.vy += (vyT - st.vy) * Math.min(1, dt * 2.5);
      st.y += st.vy * dt;
      const gnd = estate.hillAt(st.x, st.z);
      if (st.y > 2600) { st.y = 2600; st.p = Math.min(st.p, 0); }
      if (st.y <= gnd) {
        const hard = st.vy < -7 || Math.abs(st.r) > .35 || st.p < -.15;
        st.y = gnd; st.ground = true; st.vy = 0; st.p = Math.max(0, st.p); st.r = 0;
        if (gnd > 1) { st.v *= .3; toast('Too close to the hills. Pulled up to safety.'); st.y = gnd + 120; st.ground = false; st.p = .1; }
        else if (hard) { st.v *= .5; toast('Hard landing! Keep the wings level and come in gently.'); }
        else toast(estate.onAirfield(st.x, st.z) ? 'Smooth landing. Welcome back to Paragi Aviation.' : 'Landed on the grass. Taxi back to the runway when ready.');
        if (!st.gear) { st.gear = true; jet.userData.jet.gear.visible = true; gearEl.textContent = 'GEAR DOWN'; }
      }
    }
    st.x += Math.sin(st.h) * Math.cos(st.p) * st.v * dt; st.z += Math.cos(st.h) * Math.cos(st.p) * st.v * dt;
    // keep to the world: turn back near the edge of the map
    const R = Math.hypot(st.x, st.z); if (R > 3200) { st.warn -= dt; if (st.warn <= 0) { toast('Edge of the map. Turning back.'); st.warn = 6; } const want = Math.atan2(-st.x, -st.z); let d = want - st.h; d = Math.atan2(Math.sin(d), Math.cos(d)); st.h += d * dt * .6; }
    // walls on the ground (hangar, tower) stop you while taxiing
    if (st.ground) for (const c of estate.near(st.x, st.z)) { if (c.r) continue; if (st.x > c.x0 - 1 && st.x < c.x1 + 1 && st.z > c.z0 - 1 && st.z < c.z1 + 1) { st.x -= Math.sin(st.h) * st.v * dt * 1.2; st.z -= Math.cos(st.h) * st.v * dt * 1.2; st.v = 0; } }
  }
  function camTick(dt) {
    const J = jet.userData.jet;
    if (camMode === 'cockpit') {
      J.body.updateWorldMatrix(true, false); const p = J.body.localToWorld(JET.cockpit.clone()); camera.position.copy(p);
      q.setFromEuler(eu.set(-st.p, st.h, st.r, 'YXZ')); const f = new THREE.Vector3(0, -.2, 1).applyQuaternion(q); camera.up.set(0, 1, 0).applyQuaternion(q); camera.lookAt(p.clone().add(f)); camera.up.set(0, 1, 0);
      const fov = ctx.fov0 + 6; if (Math.abs(camera.fov - fov) > .1) { camera.fov = fov; camera.updateProjectionMatrix(); }
      return;
    }
    const dist = 32 + Math.min(14, st.v * .06), hgt = 8.5 + (st.ground ? 0 : 2);
    const want = new THREE.Vector3(st.x - Math.sin(st.h) * dist, st.y + hgt, st.z - Math.cos(st.h) * dist);
    camPos.lerp(want, 1 - Math.exp(-dt * (st.ground ? 3 : 2.2))); camPos.y = Math.max(camPos.y, estate.hillAt(camPos.x, camPos.z) + 1.5);
    camera.position.copy(camPos); look.set(st.x + Math.sin(st.h) * 12, st.y + 3, st.z + Math.cos(st.h) * 12); camera.lookAt(look);
    const fov = ctx.fov0 + Math.min(14, st.v * .05); if (Math.abs(camera.fov - fov) > .05) { camera.fov += (fov - camera.fov) * Math.min(1, dt * 2); camera.updateProjectionMatrix(); }
  }
  let hudT = 0;
  function hudTick(dt) {
    hudT -= dt; if (hudT > 0) return; hudT = .08;
    spd.textContent = String(Math.round(st.v * 1.944)); alt.textContent = String(Math.round(Math.max(0, st.y) * 3.281 / 10) * 10); thrFill.style.setProperty('--t', Math.round(st.thr * 100) + '%');
    tip.textContent = st.ground ? (st.v < 1 && st.thr < .05 ? (TOUCH ? 'Hold THRUST + to taxi. ◀ ▶ steer.' : 'W for thrust, A and D to steer. The runway is straight ahead.') : st.v < VR ? `Rolling. Lift off at ${Math.round(VR * 1.944)} knots.` : (TOUCH ? 'Hold ▲ to lift off.' : 'Hold ↑ to lift off.')) : st.v < VSTALL ? 'Too slow! Nose down and add thrust.' : st.y < 60 && st.gear ? 'Climbing. Gear up with G.' : '';
  }
  function lightsTick(t) {
    const J = jet.userData.jet; const s = (t % 1.2) < .06; J.strobes.forEach((o) => { o.material.opacity = s ? 1 : 0; }); J.beacon.material.opacity = .4 + .6 * Math.max(0, Math.sin(t * 6)); J.landing[0].material.opacity = flying && st.gear ? .9 : 0;
  }
  addEventListener('keydown', (e) => {
    if (e.target.closest && e.target.closest('input,textarea')) return; const k = e.key.toLowerCase();
    if (k === 'f' && !e.metaKey && !e.ctrlKey) { if (flying) leave(); else if (near && !(ctx.nearCar && ctx.nearCar())) board(); return; }
    if (!flying) return; if (k === 'c') cycleCam(); if (k === 'g') toggleGear();
    if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) e.preventDefault();
  });

  // the Jet button: fly over to the hangar
  function goJet() {
    if (flying) return; estate.build(); const p = camera.position.clone(); const stand = new THREE.Vector3(A.park.x + 12, EYE, A.park.z + 14);
    const curve = new THREE.CatmullRomCurve3([p, new THREE.Vector3(p.x, Math.max(p.y + 20, 40), p.z - 20), new THREE.Vector3(A.park.x + 40, 60, A.park.z + 120), new THREE.Vector3(stand.x + 10, 9, stand.z + 20), stand], false, 'centripetal');
    cam.fly = { curve, t: 0, dur: ctx.REDUCED ? .01 : 5.5, look: new THREE.Vector3(A.park.x, 3, A.park.z), yaw0: cam.yaw, pitch0: cam.pitch, k: 'grounds', then: () => { cam.foot = 0; toast('Paragi Aviation. Walk up to the steps and press F to board.'); } };
  }
  const top = document.querySelector('.pl-top [data-pl=view]'); if (top) { const b = el('button', 'pl-btn pl-wide jt-go', '✈ Jet'); b.type = 'button'; b.title = 'Fly to Paragi Aviation and the private jet'; b.addEventListener('click', goJet); top.before(b); }
  const menu = document.getElementById('pl-menu'); if (menu) { const b = el('button', '', '✈ Private jet'); b.type = 'button'; b.addEventListener('click', goJet); menu.prepend(b); }

  return {
    get flying() { return flying; }, get near() { return near; }, st, board, leave, goJet, get obj() { return jet; },
    // what other people see while I fly
    presence() { if (!flying) return null; return { car: { m: 'jet', p: '', x: +st.x.toFixed(1), z: +st.z.toFixed(1), y: +st.y.toFixed(1), h: +st.h.toFixed(3), a: +st.p.toFixed(3), b: +st.r.toFixed(3), v: +Math.min(120, st.v).toFixed(1) } }; },
    // runs every frame; true while flying (then this owns the camera)
    tick(dt, t, walking) {
      if (!estate.built) return false; ensure(); lightsTick(t);
      if (!flying) {
        if (!walking) { if (!boardBtn.hidden) boardBtn.hidden = true; near = false; return false; }
        nearT -= dt; if (nearT <= 0) { nearT = .2; const s = stairWorld(), p = camera.position; const n = estate.root.visible && !cam.fly && Math.hypot(p.x - s.x, p.z - s.z) < 4.5; if (n !== near) { near = n; boardBtn.hidden = !n; } }
        return false;
      }
      const d = Math.min(dt, .05); physics(d); place(); camTick(d); hudTick(d); soundTick();
      return true;
    },
  };
}
