// Paragi Motors: procedural supercars, built from code (no downloaded models, so no licences and no brand logos).
// The body is lofted from cross-sections along the car, panel by panel, so every crease stays sharp like a real wedge
// supercar. Wheel arches are carved out of the sides, then glass, lights, intakes, wheels and a cabin go on top.
// Each car merges its parts by material, so a whole car is a couple of dozen draw calls.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

// ------------------------------------------------------------------ the models and the paint
export const MODELS = [
  { id: 'vento', name: 'Paragi Vento V12', tag: 'Grand tourer · 6.5 V12 · 0-60 2.8s', top: 94, accel: 10.5, wing: false, scale: [1, 1, 1] },
  { id: 'saetta', name: 'Paragi Saetta', tag: 'Track weapon · fixed wing · 0-60 2.5s', top: 92, accel: 11.8, wing: true, scale: [1.01, .96, 1.02], grip: 1.25 },
  { id: 'nera', name: 'Paragi Nera GT', tag: 'Low and wide · twin turbo · 0-60 2.6s', top: 97, accel: 11, wing: false, scale: [1.04, .95, 1.04], ducktail: true },
];
export const PAINTS = [
  { name: 'Verde Mantis', c: 0x4fd12a, m: .5, r: .28, cal: 0x111111, rim: 'dark' },
  { name: 'Arancio Paragi', c: 0xff6a12, m: .5, r: .28, cal: 0x111111, rim: 'dark' },
  { name: 'Giallo Sole', c: 0xffc61a, m: .45, r: .3, cal: 0x111111, rim: 'dark' },
  { name: 'Nero Opaco', c: 0x16171a, m: .2, r: .62, cal: 0xd4ab62, rim: 'gold', matte: true },
  { name: 'Bianco Perla', c: 0xeef0f2, m: .25, r: .3, cal: 0xc0261c, rim: 'dark', pearl: true },
  { name: 'Blu Midnight', c: 0x1b2f6b, m: .75, r: .26, cal: 0xd4ab62, rim: 'chrome' },
  { name: 'Rosso Corsa', c: 0xc8101c, m: .55, r: .26, cal: 0xffd400, rim: 'dark' },
  { name: 'Viola Pasifae', c: 0x5a1f8a, m: .8, r: .24, cal: 0x111111, rim: 'chrome' },
  { name: 'Grigio Titans', c: 0x6c7178, m: .8, r: .35, cal: 0x2ec4ff, rim: 'dark' },
];

// ------------------------------------------------------------------ shape keys (z: rear -2.32 .. front 2.32, metres)
const ZK = [-2.32, -2.0, -1.6, -1.1, -.6, -.15, .3, .75, 1.2, 1.7, 2.1, 2.32];
const KEYS = {
  hw: [.93, .98, 1.01, 1.02, 1.0, .98, .97, .99, 1.0, .98, .92, .82], // half width at the shoulder
  y0: [.27, .18, .14, .13, .13, .13, .13, .13, .13, .13, .13, .17], // underside
  ys: [.76, .83, .87, .87, .8, .74, .72, .76, .85, .76, .55, .43], // shoulder crease
  yb: [.8, .87, .91, .94, .93, .9, .86, .8, .74, .66, .54, .44], // belt line next to the cabin
  yt: [.82, .89, .94, 1.01, 1.1, 1.14, 1.02, .82, .75, .67, .55, .45], // centre line on top
  cwb: [.82, .84, .82, .78, .76, .76, .78, .8, .82, .8, .74, .68], // cabin base half width
  cwt: [.74, .76, .7, .6, .55, .55, .6, .67, .7, .7, .64, .6], // roof edge half width
};
function interp(keys) { // Catmull-Rom through the keys
  return (z) => {
    if (z <= ZK[0]) return keys[0]; if (z >= ZK[ZK.length - 1]) return keys[keys.length - 1];
    let i = 0; while (z > ZK[i + 1]) i++;
    const t = (z - ZK[i]) / (ZK[i + 1] - ZK[i]), p0 = keys[Math.max(0, i - 1)], p1 = keys[i], p2 = keys[i + 1], p3 = keys[Math.min(keys.length - 1, i + 2)];
    return .5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);
  };
}
const F = Object.fromEntries(Object.entries(KEYS).map(([k, v]) => [k, interp(v)]));
export const WHEEL = { zf: 1.36, zr: -1.33, y: .355, rf: .345, rr: .36, track: .86, wf: .27, wr: .33 };
const ARCH = [[WHEEL.zf, .395], [WHEEL.zr, .41]]; // snug arches: a real supercar shows only a finger's gap over the tyre

// the cross-section at z: 8 points from the underside centre round to the roof centre (right half)
function section(z, mod) {
  const hw = F.hw(z) * mod.sx, y0 = F.y0(z), ys = F.ys(z) * mod.sy, yb = F.yb(z) * mod.sy, yt = F.yt(z) * mod.sy;
  const cwb = Math.min(F.cwb(z) * mod.sx, hw - .06), cwt = Math.min(F.cwt(z) * mod.sx, cwb - .03);
  const edge = yb + (yt - yb) * .8;
  const P = [[0, y0], [hw - .12, y0], [hw - .015, y0 + .15], [hw, ys - .09], [hw - .055, ys], [cwb, yb], [cwt, Math.max(edge, yb + .004)], [0, yt]];
  for (const [wz, R] of ARCH) { const dz = z - wz; if (Math.abs(dz) >= R) continue; const ya = WHEEL.y + Math.sqrt(R * R - dz * dz); for (const k of [1, 2, 3]) if (P[k][1] < ya) P[k][1] = ya; }
  if (P[4][1] < P[3][1] + .02) P[4][1] = P[3][1] + .02;
  return P;
}

// one panel: the strip between section points k and k+1, from z0 to z1. u0/u1 trim it across, off pushes it out.
function strip(k, z0, z1, n, mod, o = {}) {
  const sub = o.sub || 1, bulge = o.bulge || 0, pos = [], idx = [], uv = [];
  const u0 = o.u0 || (() => 0), u1 = o.u1 || (() => 1), off = o.off || 0;
  for (let i = 0; i <= n; i++) {
    const z = z0 + (z1 - z0) * i / n, P = section(z, mod), a = P[k], b = P[k + 1];
    const nx = b[1] - a[1], ny = a[0] - b[0], nl = Math.hypot(nx, ny) || 1; // outward normal of the chord
    const ua = u0(z), ub = u1(z);
    for (let j = 0; j <= sub; j++) {
      const u = ua + (ub - ua) * j / sub, w = 4 * u * (1 - u) * bulge;
      const x = a[0] + (b[0] - a[0]) * u + nx / nl * (w + off), y = a[1] + (b[1] - a[1]) * u + ny / nl * (w + off);
      pos.push(x, y, z); uv.push(z, u);
    }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < sub; j++) { const a = i * (sub + 1) + j, b = a + sub + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  return mirror(g);
}
// add the left half: copy with x flipped and the winding reversed
function mirror(g) {
  g.computeVertexNormals();
  const m = g.clone(); const p = m.attributes.position, nn = m.attributes.normal;
  for (let i = 0; i < p.count; i++) { p.setX(i, -p.getX(i)); nn.setX(i, -nn.getX(i)); }
  const ix = m.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; }
  const out = mergeGeometries([g.toNonIndexed(), m.toNonIndexed()]); return out;
}
function cap(z, mod, flip) { // close the nose or the tail with a fan
  const P = section(z, mod), pts = [...P, ...P.slice().reverse().map(([x, y]) => [-x, y])];
  const cy = P.reduce((s, p) => s + p[1], 0) / P.length, pos = [];
  for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1]; if (flip) pos.push(0, cy, z, b[0], b[1], z, a[0], a[1], z); else pos.push(0, cy, z, a[0], a[1], z, b[0], b[1], z); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Array(pos.length / 3 * 2).fill(0), 2)); return g;
}
// a point on panel k at (z, u), lifted off the surface by `off`
function onPanel(k, z, u, mod, off = 0) { const P = section(z, mod), a = P[k], b = P[k + 1], nx = b[1] - a[1], ny = a[0] - b[0], nl = Math.hypot(nx, ny) || 1; return new THREE.Vector3(a[0] + (b[0] - a[0]) * u + nx / nl * off, a[1] + (b[1] - a[1]) * u + ny / nl * off, z); }

// ------------------------------------------------------------------ the paint's own reflections
// A car only looks real when its paint mirrors long, crisp lights. The rooms' generic environment is a soft grey box,
// so the cars get their own small HDR "photo studio": a dark dome with long softbox strips overhead and along the sides,
// and a bright horizon line that runs down the flanks. Drawn once in code (no download) and shared by every car.
function studioEnv() {
  const W = 512, H = 256, d = new Float32Array(W * H * 4);
  const box = (u, v, u0, u1, v0, v1, k, soft = .004) => { const e = (a, lo, hi) => Math.min(1, Math.max(0, (a - lo) / soft), Math.max(0, (hi - a) / soft)); return k * e(u, u0, u1) * e(v, v0, v1); };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const u = x / W, v = y / H; // v 0 = straight up, .5 = horizon
    let r, g, b;
    if (v < .5) { const t = v / .5; r = .012 + t * t * .06; g = .013 + t * t * .065; b = .016 + t * t * .075; } else { const t = (v - .5) / .5; r = .05 * (1 - t) + .008; g = .048 * (1 - t) + .008; b = .045 * (1 - t) + .008; }
    const hz = Math.exp(-Math.pow((v - .5) / .012, 2)); r += hz * .9; g += hz * .85; b += hz * .8; // the horizon line
    let L = 0;
    for (const uc of [.0, .25, .5, .75]) { L += box((u - uc + 1.5) % 1 - .5 + .5, v, .44, .56, .06, .12, 9) + box((u - uc + 1.5) % 1 - .5 + .5, v, .42, .58, .16, .19, 5); } // overhead strips
    for (const uc of [.125, .375, .625, .875]) L += box((u - uc + 1.5) % 1 - .5 + .5, v, .485, .515, .2, .44, 6); // tall side softboxes
    L += box(u, v, 0, 1, .015, .03, 2.5, .01); // a ring light near the top
    const warm = Math.exp(-Math.pow((u - .3) / .06, 2) - Math.pow((v - .4) / .08, 2)) * 1.4; // a warm lamp to one side
    r += L + warm; g += L + warm * .7; b += L * 1.05 + warm * .4;
    const i = (y * W + x) * 4; d[i] = r; d[i + 1] = g; d[i + 2] = b; d[i + 3] = 1;
  }
  const t = new THREE.DataTexture(d, W, H, THREE.RGBAFormat, THREE.FloatType); t.mapping = THREE.EquirectangularReflectionMapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}

// ------------------------------------------------------------------ textures drawn once
let SHARED = null;
function cv(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; }
function texOf(c, rx = 1, ry = 1, srgb = true) { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t; }
function shared(roomEnv, logoImg) {
  if (SHARED) return SHARED;
  const S = {}; const env = studioEnv(); void roomEnv;
  const hex = texOf(cv(128, 128, (g, w, h) => { g.fillStyle = '#050506'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2a2b30'; g.lineWidth = 3; const r = 10, dx = r * 1.5, dy = r * Math.sqrt(3); for (let x = 0, c = 0; x < w + r; x += dx, c++) for (let y = (c % 2) * dy / 2; y < h + r; y += dy) { g.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); g.stroke(); } }), 6, 6);
  const carbon = texOf(cv(64, 64, (g, w, h) => { for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) { const on = ((x + y) / 8) % 2; const gr = g.createLinearGradient(x, y, x + (on ? 8 : 0), y + (on ? 0 : 8)); gr.addColorStop(0, '#0c0d10'); gr.addColorStop(.5, '#2a2c33'); gr.addColorStop(1, '#0c0d10'); g.fillStyle = gr; g.fillRect(x, y, 8, 8); } }), 14, 14);
  const disc = texOf(cv(256, 256, (g, w, h) => { g.fillStyle = '#5a5c60'; g.fillRect(0, 0, w, h); g.translate(w / 2, h / 2); g.strokeStyle = 'rgba(30,30,32,.8)'; g.lineWidth = 2; for (let i = 0; i < 24; i++) { g.rotate(Math.PI / 12); g.beginPath(); g.moveTo(40, 0); g.quadraticCurveTo(80, 16, 120, 6); g.stroke(); } g.fillStyle = '#1a1a1c'; for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2, rr = 60 + (i % 3) * 18; g.beginPath(); g.arc(Math.cos(a) * rr, Math.sin(a) * rr, 3, 0, 7); g.fill(); } }), 1, 1);
  // tyre: u runs round the tyre, v across the profile (inner wall .0-.33, tread .44-.56, outer wall .67-1)
  const tread = texOf(cv(1024, 256, (g, w, h) => {
    g.fillStyle = '#131315'; g.fillRect(0, 0, w, h);
    const ty = (v) => (1 - v) * h; g.fillStyle = '#1c1c1f'; g.fillRect(0, ty(.6), w, ty(.4) - ty(.6)); // tread band
    g.fillStyle = '#070708'; for (let x = 0; x < w; x += 16) { g.fillRect(x, ty(.585), 5, ty(.415) - ty(.585)); } for (const v of [.47, .53]) g.fillRect(0, ty(v) - 3, w, 6);
    g.fillStyle = '#0c0c0d'; g.fillRect(0, ty(.905), w, 3); g.fillRect(0, ty(.765), w, 2); // moulded rings on the outer wall
    g.fillStyle = '#27282c'; g.font = '700 22px Inter, Arial, sans-serif'; g.textBaseline = 'middle';
    for (const x0 of [0, w / 2]) { g.fillText('PARAGI  CORSA', x0 + 30, ty(.835)); g.font = '600 14px Inter, Arial, sans-serif'; g.fillText('285/30 ZR21  ·  RACE COMPOUND', x0 + 260, ty(.835)); g.font = '700 22px Inter, Arial, sans-serif'; }
  }), 1, 1, false);
  const leather = texOf(cv(128, 128, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); for (let i = 0; i < 1800; i++) { g.fillStyle = `rgba(${Math.random() > .5 ? 255 : 0},${Math.random() > .5 ? 255 : 0},${Math.random() > .5 ? 255 : 0},.06)`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); } g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 2; for (let y = 16; y < h; y += 22) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } }), 2, 2, false);
  const plate = texOf(cv(512, 112, (g, w, h) => { g.fillStyle = '#f2c230'; g.fillRect(0, 0, w, h); g.strokeStyle = '#111'; g.lineWidth = 6; g.strokeRect(6, 6, w - 12, h - 12); g.fillStyle = '#111'; g.font = 'bold 78px "Charles Wright", Inter, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PARAGI', w / 2, h / 2 + 4); }));
  const screen = texOf(cv(256, 96, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#04070c'); gr.addColorStop(1, '#0b1626'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffb24a'; g.lineWidth = 6; g.beginPath(); g.arc(60, 54, 34, Math.PI * .8, Math.PI * 2.2); g.stroke(); g.fillStyle = '#ffd59a'; g.font = '600 26px Inter, sans-serif'; g.fillText('PARAGI', 120, 46); g.font = '16px Inter, sans-serif'; g.fillStyle = '#8fb4d8'; g.fillText('STRADA · SPORT · CORSA', 120, 72); }));
  const flake = texOf(cv(256, 256, (g, w, h) => { g.fillStyle = 'rgb(128,128,255)'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { g.fillStyle = `rgb(${100 + Math.random() * 56 | 0},${100 + Math.random() * 56 | 0},255)`; g.fillRect(Math.random() * w, Math.random() * h, 1, 1); } }), 6, 6, false);
  const peel = texOf(cv(128, 128, (g, w, h) => { g.fillStyle = 'rgb(128,128,255)'; g.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { const x = Math.random() * w, y = Math.random() * h, r = 3 + Math.random() * 6; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${Math.random() > .5 ? 150 : 106},${Math.random() > .5 ? 150 : 106},255,.5)`); q.addColorStop(1, 'rgba(128,128,255,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); } }), 3, 3, false);
  S.tex = { hex, carbon, disc, tread, leather, plate, screen, flake, peel };
  const phys = (o) => new THREE.MeshPhysicalMaterial({ envMap: env, envMapIntensity: 1, ...o });
  S.m = {
    under: new THREE.MeshStandardMaterial({ color: 0x050506, roughness: .9 }),
    carbon: phys({ map: carbon, color: 0x6a6a70, metalness: .35, roughness: .34, clearcoat: 1, clearcoatRoughness: .06, envMapIntensity: .3 }),
    trim: phys({ color: 0x0a0a0c, metalness: .5, roughness: .35, clearcoat: .6, envMapIntensity: .35 }),
    mesh: new THREE.MeshStandardMaterial({ map: hex, color: 0xffffff, roughness: .7, metalness: .3 }),
    glass: phys({ color: 0x06080b, metalness: .3, roughness: .02, clearcoat: 1, envMapIntensity: 1.1 }),
    louvre: phys({ color: 0x050607, metalness: .1, roughness: .04, transparent: true, opacity: .8, clearcoat: 1, envMapIntensity: .8 }),
    lens: phys({ color: 0x101216, metalness: .6, roughness: .05, clearcoat: 1, envMapIntensity: 1 }),
    head: new THREE.MeshBasicMaterial({ color: new THREE.Color(1, .98, .94).multiplyScalar(2.4) }),
    tail: new THREE.MeshBasicMaterial({ color: new THREE.Color(1, .05, .03).multiplyScalar(1.6) }),
    tailOff: new THREE.MeshStandardMaterial({ color: 0x3a0606, roughness: .2, metalness: .3 }),
    amber: new THREE.MeshBasicMaterial({ color: new THREE.Color(1, .55, .1).multiplyScalar(1.4) }),
    chrome: phys({ color: 0xe6e8ec, metalness: 1, roughness: .08, envMapIntensity: .9 }),
    exhaust: phys({ color: 0x2b2420, metalness: 1, roughness: .3 }),
    tyre: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .86, map: tread }),
    wall: new THREE.MeshStandardMaterial({ color: 0x1b1b1e, roughness: .8 }),
    disc: new THREE.MeshStandardMaterial({ map: disc, metalness: .9, roughness: .38 }),
    rimDark: phys({ color: 0x24262b, metalness: .9, roughness: .28, clearcoat: .6 }),
    rimChrome: phys({ color: 0xd9dce2, metalness: 1, roughness: .1, envMapIntensity: .8 }),
    rimGold: phys({ color: 0xc89d52, metalness: 1, roughness: .22, clearcoat: .5 }),
    seat: new THREE.MeshStandardMaterial({ color: 0x3a2a22, roughness: .55, map: leather }),
    alcantara: new THREE.MeshStandardMaterial({ color: 0x2a2a2e, roughness: .9, emissive: 0x0a0a0c }),
    harness: new THREE.MeshStandardMaterial({ color: 0xb8121a, roughness: .7 }),
    screen: new THREE.MeshBasicMaterial({ map: S.tex.screen }),
    plate: new THREE.MeshStandardMaterial({ map: plate, roughness: .4 }),
    shadow: new THREE.MeshBasicMaterial({ map: texOf(cv(128, 256, (g, w, h) => { const gr = g.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w * .5); gr.addColorStop(0, 'rgba(0,0,0,.85)'); gr.addColorStop(.6, 'rgba(0,0,0,.5)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.setTransform(1, 0, 0, 2, 0, -h / 2); g.fillStyle = gr; g.fillRect(0, 0, w, h); }), 1, 1, false), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }),
  };
  S.m.mesh.map.repeat.set(10, 10);
  if (logoImg) { const lt = new THREE.Texture(logoImg); lt.colorSpace = THREE.SRGBColorSpace; lt.needsUpdate = true; S.m.logo = new THREE.MeshStandardMaterial({ map: lt, transparent: true, metalness: .7, roughness: .25, alphaTest: .2 }); }
  S.wheelGeo = {}; for (let st = 0; st < 3; st++) S.wheelGeo[st] = { f: wheelGeos(WHEEL.rf, WHEEL.wf, st), r: wheelGeos(WHEEL.rr, WHEEL.wr, st) };
  S.paint = new Map(); S.env = env;
  SHARED = S; return S;
}
function paintMat(S, p) {
  if (S.paint.has(p.name)) return S.paint.get(p.name);
  const m = new THREE.MeshPhysicalMaterial({ color: p.c, metalness: p.m, roughness: p.r, clearcoat: p.matte ? 0 : 1, clearcoatRoughness: .02, envMap: S.env, envMapIntensity: p.matte ? .35 : .75, ...(p.matte ? {} : { normalMap: S.tex.flake, normalScale: new THREE.Vector2(.05, .05), clearcoatNormalMap: S.tex.peel, clearcoatNormalScale: new THREE.Vector2(.025, .025) }), ...(p.pearl ? { sheen: .6, sheenColor: new THREE.Color(0xc8e0ff), sheenRoughness: .3, iridescence: .25 } : {}) });
  S.paint.set(p.name, m); return m;
}

// ------------------------------------------------------------------ wheels (shared by every car)
function wheelGeos(r, w, style = 0) { // style 0: ten twisted spokes, 1: five split Y spokes, 2: fifteen-spoke turbine
  const rimR = r * .77, hw = w / 2;
  // tyre: a low, rounded profile turned about the axle
  const prof = [[rimR - .005, -hw + .02], [rimR + .02, -hw], [r - .03, -hw], [r - .006, -hw + .02], [r, -hw + .05], [r, hw - .05], [r - .006, hw - .02], [r - .03, hw], [rimR + .02, hw], [rimR - .005, hw - .02]];
  const tyre = new THREE.LatheGeometry(prof.map(([a, b]) => new THREE.Vector2(a, b)), 48); tyre.rotateZ(-Math.PI / 2);
  // rim: a deep barrel with a polished lip, the spokes dished in towards the hub, and a centre lock
  const barrel = new THREE.LatheGeometry([[rimR, -hw + .02], [rimR + .012, -hw + .03], [rimR - .01, -hw + .05], [rimR - .02, hw - .06], [rimR + .012, hw - .03], [rimR + .016, hw - .01], [rimR - .004, hw]].map(([a, b]) => new THREE.Vector2(a, b)), 48); barrel.rotateZ(-Math.PI / 2);
  const parts = [barrel];
  // one spoke: tapers towards the rim and leans out towards the hub, so the face of the wheel is dished
  const spoke = (ang, wd, th, lean) => { const L = rimR - .05, s = new THREE.BoxGeometry(th, L, wd), pa = s.attributes.position; for (let i = 0; i < pa.count; i++) { const y = pa.getY(i) + L / 2; pa.setZ(i, pa.getZ(i) * (1.25 - .5 * y / L)); pa.setX(i, pa.getX(i) - y / L * lean); } s.translate(hw - .04, L / 2 + .045, 0); s.rotateX(ang); return s; };
  if (style === 0) for (let i = 0; i < 10; i++) { const s = spoke(i / 10 * Math.PI * 2, .028, .024, -.02); s.rotateX(.09 * (i % 2 ? 1 : -1)); parts.push(s); }
  else if (style === 1) for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; parts.push(spoke(a, .05, .03, -.025)); for (const d of [-1, 1]) { const s = new THREE.BoxGeometry(.022, .12, .03); s.translate(0, rimR - .09, 0); s.rotateX(a + d * .2); s.translate(hw - .045, 0, 0); parts.push(s); } }
  else for (let i = 0; i < 15; i++) { const s = spoke(i / 15 * Math.PI * 2, .016, .02, -.03); s.rotateX(.22); parts.push(s); }
  const hub = new THREE.CylinderGeometry(.06, .07, .05, style === 2 ? 15 : 10); hub.rotateZ(Math.PI / 2); hub.translate(hw - .05, 0, 0); parts.push(hub);
  const nut = new THREE.CylinderGeometry(.032, .032, .03, 6); nut.rotateZ(Math.PI / 2); nut.translate(hw - .02, 0, 0); parts.push(nut);
  const rim = mergeGeometries(parts.map((g) => (g.index ? g.toNonIndexed() : g)).map((g) => { if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Array(g.attributes.position.count * 2).fill(0), 2)); g.computeVertexNormals(); return g; }));
  const disc = new THREE.CylinderGeometry(rimR - .045, rimR - .045, .03, 32); disc.rotateZ(Math.PI / 2);
  const caliper = new RoundedBoxGeometry(.06, .2, .12, 2, .02); caliper.translate(.03, 0, 0);
  const cal = caliper.clone(); cal.translate(0, rimR - .11, -.06); // the caliper sits at the top rear of the disc
  return { tyre, rim, disc, cal };
}

// ------------------------------------------------------------------ one car
export function buildCar(opts) {
  const S = shared(opts.env, opts.logo); const model = MODELS[opts.model % MODELS.length], paint = PAINTS[opts.paint % PAINTS.length];
  const mod = { sx: model.scale[0], sy: model.scale[1] };
  // workshop upgrades (all optional): up = { aero: 'stock'|'none'|'duck'|'wing', rim: 'dark'|'chrome'|'gold'|'carbon', low: 0|1, cal: '#rrggbb', eng, tyre, exh }
  const up = opts.up || {}; const aero = up.aero && up.aero !== 'stock' ? up.aero : model.wing ? 'wing' : model.ducktail ? 'duck' : 'none';
  const lo = !!opts.lite, N = lo ? 40 : 90;
  const body = paintMat(S, paint);
  const G = { body: [], under: [], carbon: [], trim: [], mesh: [], glass: [], louvre: [], lens: [], head: [], tail: [], amber: [], chrome: [], exhaust: [], seat: [], alc: [], screen: [], plate: [], logo: [], harness: [] };
  const Z0 = -2.32, Z1 = 2.32;
  // body panels
  G.under.push(strip(0, Z0, Z1, N, mod));
  G.under.push(strip(1, Z0, Z1, N, mod));
  G.body.push(strip(2, Z0, Z1, N, mod));
  G.body.push(strip(3, Z0, Z1, N, mod));
  G.body.push(strip(4, Z0, Z1, N, mod, { sub: 2, bulge: .012 }));
  G.body.push(strip(5, Z0, Z1, N, mod, { sub: 2, bulge: .02 }));
  const roofMat = paint.matte || paint.c === 0x16171a ? 'body' : 'body';
  G[roofMat].push(strip(6, Z0, Z1, N, mod, { sub: 4, bulge: .035 }));
  G.body.push(cap(Z1, mod, false)); G.body.push(cap(Z0, mod, true));
  // glass: windscreen, side windows, the louvred engine cover
  const sm = (a, b, z, w = .08) => Math.min(1, Math.max(0, (z - a) / w), Math.max(0, (b - z) / w));
  G.glass.push(strip(6, -.08, .74, 24, mod, { sub: 4, bulge: .035, off: .004, u0: () => 0, u1: (z) => 1 }));
  G.glass.push(strip(5, -.95, .58, 30, mod, { sub: 2, bulge: .02, off: .004, u0: (z) => .1 + (1 - sm(-.95, .58, z, .25)) * .5, u1: (z) => .93 - (1 - sm(-.95, .58, z, .2)) * .3 }));
  G.louvre.push(strip(6, -2.0, -.55, 26, mod, { sub: 4, bulge: .035, off: .003, u0: () => .08, u1: () => 1 }));
  // engine cover slats (hexagon-ish ribs across the louvre glass)
  for (let i = 0; i < 7; i++) { const z = -1.9 + i * .2, a = onPanel(6, z, .1, mod, .02), b = onPanel(6, z, .98, mod, .03); const w = a.x * 2; const g = new THREE.BoxGeometry(w, .016, .035); g.translate(0, (a.y + b.y) / 2 + .005, z); G.body.push(g); }
  // side intake ahead of the rear wheel and the scoop on the shoulder
  G.mesh.push(strip(3, -.92, -.18, 14, mod, { off: .003, u0: (z) => .15 + (z + .92) * .3, u1: () => .95 }));
  G.mesh.push(strip(4, -1.0, -.45, 12, mod, { off: .003, u0: () => .1, u1: (z) => .35 + (z + 1) * 1.1 }));
  G.carbon.push(strip(2, -.9, .92, 24, mod, { off: .004, u0: () => 0, u1: () => .28 })); // carbon side skirt
  // panel gaps: door shut lines and the bonnet
  for (const z of [.62, -.72]) for (const k of [2, 3, 4, 5]) G.trim.push(strip(k, z, z + .007, 1, mod, { off: .002 }));
  G.trim.push(strip(6, 1.98, 1.986, 1, mod, { off: .002, sub: 4, bulge: .035, u1: () => .9 }));
  // headlights: dark lens on the nose facet and a Y of light inside
  G.lens.push(strip(3, 1.7, 2.24, 12, mod, { off: .003, u0: (z) => .25 + (z - 1.7) * .4, u1: () => 1 }));
  G.lens.push(strip(4, 1.7, 2.24, 12, mod, { sub: 2, off: .003, u0: () => 0, u1: (z) => .55 - (z - 1.7) * .5 }));
  G.head.push(strip(4, 1.76, 2.2, 10, mod, { off: .007, u0: () => .06, u1: () => .16 }));
  G.head.push(strip(3, 1.76, 2.2, 10, mod, { off: .007, u0: () => .82, u1: () => .92 }));
  G.head.push(strip(3, 1.96, 2.22, 6, mod, { off: .007, u0: (z) => .82 - (z - 1.96) * 2.2, u1: (z) => .9 - (z - 1.96) * 2.2 }));
  G.head.push(strip(4, 1.96, 2.2, 6, mod, { off: .007, u0: (z) => .16 + (z - 1.96) * 1.2, u1: (z) => .24 + (z - 1.96) * 1.2 }));
  G.amber.push(strip(3, 2.1, 2.2, 2, mod, { off: .005, u0: () => .45, u1: () => .62 }));
  // the nose: splitter, intakes
  const zN = 2.31;
  const P0 = section(zN, mod);
  const spl = new THREE.BoxGeometry(P0[1][0] * 2 + .02, .018, .16); spl.translate(0, .135, zN - .01); G.carbon.push(spl);
  // intakes cut into the nose face: a big angular duct each side and a slim centre one, each with a carbon frame and a slat
  { const zf = Z1 + .004, sy = mod.sy, sx = mod.sx;
    const poly = (pts, z, list) => { const sh = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x * sx, y * sy))); const g = new THREE.ShapeGeometry(sh); g.translate(0, 0, z); list.push(g); };
    const duct = [[.13, .19], [.6, .19], [.69, .27], [.64, .36], [.22, .335], [.12, .27]];
    for (const sd of [-1, 1]) {
      const pts = duct.map(([x, y]) => [x * sd, y]); if (sd < 0) pts.reverse();
      const cx = .4, cy = .27; poly(pts.map(([x, y]) => [x + (x - cx * sd) * .07, y + (y - cy) * .12]), zf, G.carbon); // the frame, a touch larger
      poly(pts, zf + .002, G.mesh);
      for (const fx of [.3, .46]) { const fin = new THREE.BoxGeometry(.016, .15, .05); fin.rotateZ(sd * -.25); fin.translate(sd * fx * sx, .265 * sy, zf); G.carbon.push(fin); }
    }
    poly([[-.1, .19], [.1, .19], [.08, .26], [-.08, .26]], zf + .002, G.mesh);
  }
  // the badge: the real Paragi mark on the bonnet tip
  { const a = onPanel(6, 2.16, .02, mod, .006), b = onPanel(6, 2.04, .02, mod, .006); const g = new THREE.PlaneGeometry(.17, .17); g.rotateX(-Math.PI / 2 + Math.atan2(b.y - a.y, a.z - b.z) * -1); g.translate(0, (a.y + b.y) / 2 + .004, (a.z + b.z) / 2); G.logo.push(g); }
  // the tail: light bar, Y lights, mesh panel, exhausts, diffuser, plate
  const zT = -2.325, PT = section(Z0, mod), tw = PT[3][0];
  { const g = new THREE.BoxGeometry(tw * 1.7, .022, .02); g.translate(0, PT[4][1] - .07, zT); G.tail.push(g); }
  for (const s of [-1, 1]) {
    const yy = PT[4][1] - .07; const bars = [[0, .11, 0], [.06, .05, .9], [.06, -.05, -.9]];
    bars.forEach(([dx, dy, rot]) => { const g = new THREE.BoxGeometry(.13, .024, .02); g.rotateZ(rot * s); g.translate(s * (tw - .18 + dx), yy + dy - .06, zT - .002); G.tail.push(g); });
    const hb = new THREE.BoxGeometry(.3, .2, .02); hb.translate(s * (tw - .18), yy - .06, zT + .006); G.lens.push(hb);
  }
  { const g = new THREE.BoxGeometry(tw * 1.5, .2, .03); g.translate(0, PT[0][1] + .2, zT + .004); G.mesh.push(g); }
  for (const s of [-1, 1]) { const ex = new THREE.CylinderGeometry(.06, .06, .16, 6, 1, true); ex.rotateX(Math.PI / 2); ex.rotateZ(Math.PI / 6); ex.translate(s * .11, PT[0][1] + .22, zT - .03); G.exhaust.push(ex); const rim = new THREE.TorusGeometry(.06, .008, 4, 6); rim.rotateZ(Math.PI / 6); rim.translate(s * .11, PT[0][1] + .22, zT - .11); G.chrome.push(rim); }
  { const d = new THREE.BoxGeometry(tw * 1.6, .03, .5); d.rotateX(-.2); d.translate(0, .19, zT + .3); G.carbon.push(d); for (let i = -2; i <= 2; i++) { const f = new THREE.BoxGeometry(.012, .08, .42); f.translate(i * .24, .215, zT + .3); G.carbon.push(f); } }
  { const g = new THREE.PlaneGeometry(.52, .11); g.translate(0, PT[0][1] + .46, zT - .004); g.rotateY(Math.PI); g.translate(0, 0, 2 * zT - .008); G.plate.push(g); }
  // mirrors on carbon stalks
  for (const s of [-1, 1]) { const p = onPanel(5, .5, .15, mod); const m = new RoundedBoxGeometry(.2, .09, .13, 2, .035); m.translate(s * (p.x + .16), p.y + .02, .5); G.body.push(m); const st = new THREE.BoxGeometry(.12, .02, .03); st.translate(s * (p.x + .05), p.y, .5); G.carbon.push(st); const gl = new THREE.PlaneGeometry(.15, .07); gl.rotateY(Math.PI); gl.translate(s * (p.x + .16), p.y + .02, .432); G.chrome.push(gl); }
  // wing or ducktail
  if (aero === 'wing') {
    const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(.1, .05, .3, .05, .42, .01); sh.lineTo(.42, -.005); sh.bezierCurveTo(.3, .015, .1, .0, 0, -.02);
    const w = new THREE.ExtrudeGeometry(sh, { depth: 1.9, bevelEnabled: false, curveSegments: 8 }); w.rotateY(-Math.PI / 2); w.translate(.95, 1.17 * mod.sy, -2.32); G.carbon.push(w);
    for (const s of [-1, 1]) { const u = new THREE.BoxGeometry(.03, .24, .18); u.translate(s * .45, 1.06 * mod.sy, -2.15); G.carbon.push(u); const e = new THREE.BoxGeometry(.012, .14, .5); e.translate(s * .96, 1.17 * mod.sy, -2.12); G.carbon.push(e); }
  } else if (aero === 'duck') { const d = new THREE.BoxGeometry(tw * 1.8, .03, .18); d.rotateX(.25); d.translate(0, PT[7][1] + .02, -2.22); G.carbon.push(d); }
  else { const d = new THREE.BoxGeometry(tw * 1.6, .02, .1); d.translate(0, PT[6][1] + .01, -2.27); G.trim.push(d); }
  // the cabin you see through the glass: seats, dash, wheel, the centre screen
  if (!lo) {
    for (const s of [-1, 1]) {
      const seat = new RoundedBoxGeometry(.46, .1, .5, 2, .04); seat.translate(s * .34, .32, -.42); G.seat.push(seat);
      const back = new RoundedBoxGeometry(.46, .62, .1, 2, .045); back.rotateX(-.32); back.translate(s * .34, .64, -.72); G.seat.push(back);
      for (const b of [-1, 1]) { const bo = new RoundedBoxGeometry(.07, .5, .12, 2, .03); bo.rotateX(-.32); bo.translate(s * .34 + b * .2, .62, -.68); G.alc.push(bo); }
    }
    const dash = new RoundedBoxGeometry(1.42, .16, .4, 2, .05); dash.translate(0, .72, .45); G.alc.push(dash);
    const tun = new RoundedBoxGeometry(.24, .22, 1.0, 2, .05); tun.translate(0, .36, -.05); G.carbon.push(tun);
    const scr = new THREE.PlaneGeometry(.26, .1); scr.rotateX(-.6); scr.translate(0, .72, .2); G.screen.push(scr);
    const sw = new THREE.TorusGeometry(.17, .022, 8, 24); sw.rotateX(-.35); sw.translate(-.34, .74, .12); G.alc.push(sw);
    const hub = new THREE.CylinderGeometry(.055, .055, .04, 6); hub.rotateX(Math.PI / 2 - .35); hub.translate(-.34, .74, .12); G.carbon.push(hub);
    const cl = new THREE.PlaneGeometry(.32, .09); cl.rotateX(-.7); cl.translate(-.34, .82, .32); G.screen.push(cl);
  }
  // the finishing details: wipers, flush door handles, chrome window line, side badges, roof fin, projector lamps,
  // reverse and fog lamps, and inside: door cards, pedals, paddles, race harnesses, vents and a start button
  const rod = (a, b, r, list) => { const d = b.clone().sub(a), L = d.length(); const g = new THREE.CylinderGeometry(r, r, L, 6); g.translate(0, L / 2, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); g.translate(a.x, a.y, a.z); list.push(g); };
  for (const sd of [-1, 1]) {
    { const cw = section(.69, mod)[6][0], at6 = (x) => { const p = onPanel(6, .69, Math.max(0, Math.min(1, 1 - Math.abs(x) / cw)), mod, .016); p.x = x; return p; }; const x0 = sd > 0 ? .02 : -.6; rod(at6(x0), at6(x0 + .56), .007, G.trim); }
    const h = onPanel(4, -.5, .55, mod, .006); const dh = new RoundedBoxGeometry(.02, .028, .17, 2, .008); dh.translate(sd * h.x, h.y, -.5); G.chrome.push(dh);
    const bp = section(1.05, mod)[3]; const bg = new THREE.PlaneGeometry(.1, .1); bg.rotateY(sd * Math.PI / 2); bg.translate(sd * (bp[0] + .004), bp[1] - .05, 1.05); if (S.m.logo) G.logo.push(bg);
    const pr = onPanel(4, 2.0, .35, mod, .0); const ring = new THREE.TorusGeometry(.034, .006, 6, 16); ring.translate(sd * pr.x, pr.y, 2.0); G.chrome.push(ring); const lensD = new THREE.CircleGeometry(.03, 14); lensD.translate(sd * pr.x, pr.y, 2.002); G.head.push(lensD);
  }
  // a chrome line along the bottom of the side windows
  G.chrome.push(strip(5, -.9, .55, 28, mod, { sub: 2, bulge: .02, off: .007, u0: (z) => .085 + (1 - sm(-.95, .58, z, .25)) * .5, u1: (z) => .1 + (1 - sm(-.95, .58, z, .25)) * .5 }));
  { const yt = section(-.45, mod)[7][1]; const fin = new RoundedBoxGeometry(.05, .06, .2, 2, .02); fin.translate(0, yt + .025, -.45); G.body.push(fin); }
  { const PT2 = section(Z0, mod); const rv = new THREE.BoxGeometry(.12, .035, .02); rv.translate(0, PT2[0][1] + .1, -2.335); G.tail.push(rv); for (const sd of [-1, 1]) { const w = new THREE.BoxGeometry(.08, .03, .02); w.translate(sd * .32, PT2[0][1] + .1, -2.335); G.head.push(w); } }
  if (!lo) {
    for (const sd of [-1, 1]) {
      const dc = new RoundedBoxGeometry(.04, .32, 1.1, 2, .015); dc.translate(sd * .72, .52, -.15); G.alc.push(dc); const pull = new THREE.BoxGeometry(.02, .02, .22); pull.translate(sd * .69, .62, .05); G.chrome.push(pull);
      // harness straps over each seat
      for (const b of [-.12, .12]) { const st2 = new THREE.BoxGeometry(.045, .62, .012); st2.rotateX(-.32); st2.translate(sd * .34 + b, .62, -.65); G.harness.push(st2); }
      const lap = new THREE.BoxGeometry(.36, .045, .012); lap.translate(sd * .34, .4, -.28); G.harness.push(lap);
      const vent = new THREE.TorusGeometry(.035, .008, 6, 14); vent.rotateX(-.2); vent.translate(sd * .55, .76, .27); G.chrome.push(vent);
    }
    for (let i = 0; i < 3; i++) { const pd = new THREE.BoxGeometry(.05, .08, .015); pd.rotateX(-.5); pd.translate(-.46 + i * .1, .3, .78); G.chrome.push(pd); }
    for (const sd of [-1, 1]) { const pad = new THREE.BoxGeometry(.03, .1, .012); pad.translate(-.34 + sd * .2, .76, .1); G.carbon.push(pad); }
    const sb = new THREE.CylinderGeometry(.018, .018, .012, 12); sb.rotateX(Math.PI / 2 - .4); sb.translate(0, .52, .22); G.tail.push(sb);
    const sel = new RoundedBoxGeometry(.05, .07, .09, 2, .015); sel.translate(0, .5, .05); G.chrome.push(sel);
  }
  // black wheel-arch liners, so you never see into the body through the arches
  for (const [wz, R] of ARCH) for (const sd of [-1, 1]) { const g = new THREE.CylinderGeometry(R - .008, R - .008, .3, 20, 1, true, 0, Math.PI); g.rotateZ(Math.PI / 2); g.translate(sd * (WHEEL.track * mod.sx - .03), WHEEL.y, wz); G.under.push(g); }
  const tailMat = S.m.tail.clone(); // its own, so the brake lights glow on this car only
  const mats = { harness: S.m.harness, body, under: S.m.under, carbon: S.m.carbon, trim: S.m.trim, mesh: S.m.mesh, glass: S.m.glass, louvre: S.m.louvre, lens: S.m.lens, head: S.m.head, tail: tailMat, amber: S.m.amber, chrome: S.m.chrome, exhaust: S.m.exhaust, seat: S.m.seat, alc: S.m.alcantara, screen: S.m.screen, plate: S.m.plate, logo: S.m.logo };
  const car = new THREE.Group(); car.userData.dyn = 1; car.name = 'car';
  const shell = new THREE.Group(); shell.userData.dyn = 1; car.add(shell); // rolls and pitches over the wheels
  for (const [k, list] of Object.entries(G)) {
    if (!list.length || !mats[k]) continue;
    const geo = mergeGeometries(list.map((g) => { let q = g.index ? g.toNonIndexed() : g; if (!q.attributes.uv) q.setAttribute('uv', new THREE.Float32BufferAttribute(new Array(q.attributes.position.count * 2).fill(0), 2)); if (!q.attributes.normal) q.computeVertexNormals(); return q; }));
    const m = new THREE.Mesh(geo, mats[k]); m.castShadow = !['glass', 'head', 'tail', 'screen', 'logo', 'plate'].includes(k); m.receiveShadow = false; m.userData.dyn = 1; m.userData.part = k;
    if (k === 'glass') m.renderOrder = 2;
    shell.add(m);
  }
  // wheels: spin group (tyre, rim, disc) inside a steer group, caliper fixed to the steer group
  const rimK = up.rim || paint.rim; const rimMat = rimK === 'gold' ? S.m.rimGold : rimK === 'chrome' ? S.m.rimChrome : rimK === 'carbon' ? S.m.carbon : S.m.rimDark;
  const calMat = new THREE.MeshPhysicalMaterial({ color: up.cal ? new THREE.Color(up.cal) : paint.cal, metalness: .2, roughness: .3, clearcoat: 1 });
  const wheels = [];
  for (const [zc, front] of [[WHEEL.zf, true], [WHEEL.zr, false]]) for (const s of [-1, 1]) {
    const WG = S.wheelGeo[opts.model % 3], geo = front ? WG.f : WG.r; const r = front ? WHEEL.rf : WHEEL.rr; const tw2 = WHEEL.track * mod.sx + (front ? 0 : .02);
    const steer = new THREE.Group(); steer.position.set(s * tw2, r, zc); steer.scale.x = s; steer.userData.dyn = 1;
    const spin = new THREE.Group(); spin.userData.dyn = 1; steer.add(spin);
    const ty = new THREE.Mesh(geo.tyre, S.m.tyre); ty.castShadow = true; spin.add(ty);
    const rm = new THREE.Mesh(geo.rim, rimMat); spin.add(rm);
    if (!lo) { const dc = new THREE.Mesh(geo.disc, S.m.disc); spin.add(dc); const cl = new THREE.Mesh(geo.cal, calMat); steer.add(cl); }
    [ty, rm].forEach((m) => { m.userData.dyn = 1; });
    car.add(steer); wheels.push({ steer, spin, front, r });
  }
  // a soft contact shadow, since moving cars don't get the baked sun shadow
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 5.4), S.m.shadow); sh.rotation.x = -Math.PI / 2; sh.position.y = .015; sh.userData.dyn = 1; sh.renderOrder = 1; car.add(sh);
  // glows round the lamps (one sprite each) and the exhaust tips for the flames
  if (!S.glowTex) { const c = cv(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.25, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }); S.glowTex = new THREE.CanvasTexture(c); }
  const glowAt = (x, y, z, col, sc, op) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: S.glowTex, color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending })); sp.position.set(x, y, z); sp.scale.set(sc, sc, 1); sp.userData.dyn = 1; shell.add(sp); return sp; };
  const hp = onPanel(4, 2.02, .2, mod, .03); const heads = [-1, 1].map((sd) => glowAt(sd * hp.x, hp.y, 2.05, 0xfff4e0, .55, .55));
  const tails = [-1, 1].map((sd) => glowAt(sd * (tw - .18), PT[4][1] - .13, zT - .05, 0xff2a1a, .5, .35));
  const exhausts = [-1, 1].map((sd) => new THREE.Vector3(sd * .11, PT[0][1] + .22, zT - .14));
  const base = up.low ? -.03 : 0; shell.position.y = base; // lowered suspension sits the body down over the wheels
  car.userData.car = { base, up, aero, mi: opts.model % MODELS.length, pi: opts.paint % PAINTS.length, model, paint, wheels, shell, mats: { tail: shell.children.find((m) => m.userData.part === 'tail') }, tailMat, heads, tails, exhausts };
  return car;
}

// free a car's own geometry and materials (the wheels and common materials are shared, so they stay)
export function disposeCar(car) {
  const S = SHARED; const keepG = new Set(), keepM = new Set();
  if (S) { for (const st of Object.values(S.wheelGeo || {})) for (const set of Object.values(st)) for (const g of Object.values(set)) if (g && g.isBufferGeometry) keepG.add(g); for (const m of Object.values(S.m || {})) keepM.add(m); }
  car.traverse((o) => {
    if (o.geometry && !keepG.has(o.geometry)) o.geometry.dispose();
    const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
    ms.forEach((m) => { if (!keepM.has(m) && m.isMaterial && !(m.map && m.map === (S && S.flameTex))) m.dispose(); });
  });
}
