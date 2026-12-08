// The estate outside the Palace: Paragi Motors (the garage), the Paragi Circuit (a 4.6 km race track round the
// grounds), roads, a lake with a waterfall, rolling hills and forest out to the horizon.
// It is built in small slices after the Palace is up, so the house loads exactly as fast as before, and it is hidden
// while you are inside a room. Everything static is merged by material, so the whole estate is a few dozen draw calls.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { buildCar, MODELS, PAINTS } from './cars.js';

let seed = 99; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
function cv(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; }
function texOf(c, srgb = true) { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; }
const sstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// ------------------------------------------------------------------ layout (palace at the origin, front door facing +z)
export const GARAGE = { x: -60, z: 36, w: 38, d: 24, h: 7.2 };
// Paragi Aviation: a runway south of the circuit, an apron, a hangar and the jet parked outside it
export const AIRFIELD = { x0: -400, x1: 440, z: -550, w: 30, apron: { x0: -372, x1: -268, z0: -614, z1: -565 }, hangar: { x: -320, z: -633, w: 52, d: 38, h: 14 }, park: { x: -320, z: -594, h: 0 } };
export const WORKSHOP = { x: -81, z: 15.5, w: 22, d: 13, h: 6.4, lift: { x: -79, z: 15.5 } };
const TRACK_PTS = [[-280, 300], [0, 305], [280, 300], [400, 270], [470, 190], [470, 90], [410, 20], [330, -10], [300, -80], [350, -150], [430, -200], [440, -300], [360, -380], [220, -370], [120, -300], [0, -330], [-110, -400], [-260, -410], [-380, -340], [-430, -220], [-380, -120], [-300, -60], [-330, 40], [-430, 110], [-440, 220], [-380, 290]];
export const TRACK_W = 15;
const LAKE = { x: -215, z: 175, r: 62 };
const CLIFF = { x: -282, z: 182 };
const FLAT = 760; // the land is flat out to here, then the hills start
export const EDGE = 740; // how far a car can go

// simple value noise for the hills
function hash(x, y) { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); }
function vnoise(x, y) { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi; const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf); const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }
function fbm(x, y) { let s = 0, a = .5, f = 1; for (let i = 0; i < 4; i++) { s += a * vnoise(x * f, y * f); f *= 2.03; a *= .5; } return s; }
export function hillAt(x, z) {
  const r = Math.hypot(x, z); if (r < FLAT) return 0;
  const a = Math.atan2(z, x), cityGap = 1 - .75 * Math.exp(-Math.pow(Math.atan2(Math.sin(a + 1.0), Math.cos(a + 1.0)) / .45, 2)); // a low valley to the north-east frames the city
  return sstep(FLAT, FLAT + 600, r) * (40 + 190 * fbm(x / 420, z / 420)) * cityGap + sstep(FLAT + 600, 2600, r) * 160 * cityGap;
}

// ------------------------------------------------------------------ the estate
export function makeEstate(ctx) {
  const { scene, renderer, camera, SMALL, light } = ctx; const QLEVEL = ctx.QLEVEL || 'medium';
  const root = new THREE.Group(); root.name = 'estate'; root.visible = false; scene.add(root);
  const env = scene.environment;
  const B = new Map(); // static geometry waiting to be merged, by material
  const add = (mat, geo, m4) => { if (m4) geo.applyMatrix4(m4); if (geo.index) geo = geo.toNonIndexed(); if (!geo.attributes.uv) geo.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(geo.attributes.position.count * 2), 2)); if (!geo.attributes.normal) geo.computeVertexNormals(); for (const k of Object.keys(geo.attributes)) if (!['position', 'normal', 'uv'].includes(k)) geo.deleteAttribute(k); if (!B.has(mat)) B.set(mat, []); B.get(mat).push(geo); };
  const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), SC = new THREE.Vector3(1, 1, 1);
  const at = (x, y, z, ry = 0, sx = 1, sy = 1, sz = 1, rx = 0, rz = 0) => M4.compose(V.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz, 'YXZ')), SC.set(sx, sy, sz)).clone();
  const boxG = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  function flush(castShadow = true) { for (const [mat, list] of B) { const g = mergeGeometries(list); const m = new THREE.Mesh(g, mat); m.castShadow = castShadow && !mat.transparent; m.receiveShadow = true; m.matrixAutoUpdate = false; m.updateMatrix(); root.add(m); } B.clear(); }
  // colliders for the cars: boxes {x0,x1,z0,z1} and circles {x,z,r}, in a 16 m grid
  const COLL = new Map(); const CELL = 16;
  function addColl(c) { const x0 = c.r ? c.x - c.r : c.x0, x1 = c.r ? c.x + c.r : c.x1, z0 = c.r ? c.z - c.r : c.z0, z1 = c.r ? c.z + c.r : c.z1; for (let i = Math.floor(x0 / CELL); i <= Math.floor(x1 / CELL); i++) for (let j = Math.floor(z0 / CELL); j <= Math.floor(z1 / CELL); j++) { const k = i + ',' + j; if (!COLL.has(k)) COLL.set(k, []); COLL.get(k).push(c); } }
  function near(x, z) { const k = Math.floor(x / CELL) + ',' + Math.floor(z / CELL); return COLL.get(k) || []; }
  const std = (o) => new THREE.MeshStandardMaterial(o);
  const phys = (o) => new THREE.MeshPhysicalMaterial(o);
  const MAT = {
    asphalt: null, kerb: null,
    concrete: std({ color: 0x8c8a86, roughness: .85 }),
    darkPanel: phys({ color: 0x15161a, roughness: .45, metalness: .4, clearcoat: .4 }),
    epoxy: phys({ color: 0x1a1b1f, roughness: .2, metalness: .15, clearcoat: 1, clearcoatRoughness: .08, envMap: env, envMapIntensity: .8 }),
    steel: std({ color: 0x2b2d33, roughness: .4, metalness: .85 }),
    gold: phys({ color: 0xd4ab62, metalness: 1, roughness: .22, clearcoat: .6 }),
    glass: std({ color: 0x9fb7c4, metalness: .9, roughness: .05, transparent: true, opacity: .2, depthWrite: false, side: THREE.DoubleSide }),
    led: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, .78, .48).multiplyScalar(1.5) }),
    ledWhite: new THREE.MeshBasicMaterial({ color: new THREE.Color(1, .97, .92).multiplyScalar(1.6) }),
    rock: std({ color: 0x4a4744, roughness: .95, flatShading: true }),
    sand: std({ color: 0x8a7a5e, roughness: 1 }),
    white: std({ color: 0xe8e4dc, roughness: .5 }),
    red: std({ color: 0xc0201c, roughness: .5 }),
    trunk: std({ color: 0x2c2018, roughness: 1 }),
    pine: std({ color: 0x1c3524, roughness: .9 }),
    pine2: std({ color: 0x24402a, roughness: .9 }),
    seat: std({ color: 0x1b1d24, roughness: .7 }),
    tyreWall: std({ color: 0x111113, roughness: .9 }),
    paint: std({ color: 0xf2f0ea, roughness: .6, polygonOffset: true, polygonOffsetFactor: -1 }),
    yellow: std({ color: 0xf2c230, roughness: .55, polygonOffset: true, polygonOffsetFactor: -1 }),
    orange: std({ color: 0xff6a12, roughness: .7, side: THREE.DoubleSide }),
    towerGlass: phys({ color: 0x1a2a34, metalness: .6, roughness: .05, envMap: env, envMapIntensity: 1.6, emissive: 0x2a2014, emissiveIntensity: .6 }),
    ribbed: null,
  };
  // procedural textures (drawn here, nothing downloaded): poured concrete with slab joints, ribbed hangar metal
  const grain = (g, w, h, n, lo, hi, a = .5) => { for (let i = 0; i < n; i++) { const v = lo + Math.random() * (hi - lo); g.fillStyle = `rgba(${v},${v},${v},${a})`; g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 1.5, 1 + Math.random() * 1.5); } };
  const concreteCanvas = cv(512, 512, (g, w, h) => { g.fillStyle = '#8f8c86'; g.fillRect(0, 0, w, h); grain(g, w, h, 30000, 90, 170, .35); for (let i = 0; i < 26; i++) { const r = 20 + Math.random() * 70; const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, 'rgba(60,55,50,.16)'); q.addColorStop(1, 'rgba(60,55,50,0)'); g.save(); g.translate(Math.random() * w, Math.random() * h); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); } g.fillStyle = 'rgba(40,38,36,.7)'; g.fillRect(0, 0, w, 3); g.fillRect(0, 0, 3, h); g.fillRect(0, h / 2, w, 2); g.fillRect(w / 2, 0, 2, h); });
  const TEX = { concrete: texOf(concreteCanvas), concreteB: texOf(concreteCanvas, false), ribbed: texOf(cv(64, 256, (g, w, h) => { for (let y = 0; y < h; y++) { const v = 150 + 70 * Math.sin(y / h * Math.PI * 16); g.fillStyle = `rgb(${v},${v},${v + 4})`; g.fillRect(0, y, w, 1); } grain(g, w, h, 800, 60, 120, .2); }), false) };
  MAT.concrete = std({ map: TEX.concrete, bumpMap: TEX.concreteB, bumpScale: .6, roughness: .9 });
  MAT.concrete2 = std({ map: TEX.concrete.clone(), bumpMap: TEX.concreteB.clone(), bumpScale: .6, roughness: .9 }); MAT.concrete2.map.repeat.set(10, 6); MAT.concrete2.bumpMap.repeat.set(10, 6); MAT.concrete2.map.needsUpdate = MAT.concrete2.bumpMap.needsUpdate = true;
  TEX.ribbed.repeat.set(1, 28); MAT.ribbed = std({ color: 0xc9cdd4, map: TEX.ribbed, bumpMap: TEX.ribbed, bumpScale: 2, metalness: .75, roughness: .4, envMap: env, envMapIntensity: .9 });
  const logoImg = ctx.logoSrc ? Object.assign(new Image(), { src: ctx.logoSrc }) : null;
  const logoTex = logoImg ? new THREE.Texture(logoImg) : null; if (logoTex) { logoTex.colorSpace = THREE.SRGBColorSpace; logoImg.onload = () => { logoTex.needsUpdate = true; }; }
  function sign(text, sub, w = 1024, h = 256) {
    return texOf(cv(w, h, (g) => { g.fillStyle = '#0b0b0e'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d4ab62'; g.lineWidth = 6; g.strokeRect(10, 10, w - 20, h - 20); g.fillStyle = '#f2e6cc'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `500 ${h * .34}px Cinzel, "Times New Roman", serif`; g.fillText(text, w / 2 + (logoImg ? h * .3 : 0), h * (sub ? .42 : .52), w - h); if (sub) { g.font = `500 ${h * .12}px Inter, sans-serif`; g.fillStyle = '#d4ab62'; g.fillText(sub, w / 2 + (logoImg ? h * .3 : 0), h * .74); } if (logoImg && logoImg.complete && logoImg.naturalWidth) g.drawImage(logoImg, h * .2, h * .15, h * .7, h * .7); }));
  }
  function signMesh(text, sub, w, h, x, y, z, ry, parent = root) { const t = sign(text, sub); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); m.position.set(x, y, z); m.rotation.y = ry; parent.add(m); if (logoImg && !logoImg.complete) logoImg.addEventListener('load', () => { m.material.map = sign(text, sub); }); return m; }

  // ------------------------------------------------ the track
  const curve = new THREE.CatmullRomCurve3(TRACK_PTS.map(([x, z]) => new THREE.Vector3(x, 0, z)), true, 'centripetal');
  const LEN = curve.getLength(); const NS = Math.round(LEN / 4);
  const S = []; // samples: x, z, tangent, normal (to the left), distance, curvature
  for (let i = 0; i < NS; i++) { const u = i / NS, p = curve.getPointAt(u), t = curve.getTangentAt(u).setY(0).normalize(); S.push({ x: p.x, z: p.z, tx: t.x, tz: t.z, nx: -t.z, nz: t.x, d: u * LEN, k: 0 }); }
  for (let i = 0; i < NS; i++) { const a = S[(i - 3 + NS) % NS], b = S[(i + 3) % NS]; const da = Math.atan2(b.tz, b.tx) - Math.atan2(a.tz, a.tx); S[i].k = Math.atan2(Math.sin(da), Math.cos(da)) / 24; }
  const START = Math.round(NS * 0); // the start line: sample nearest x = -120 on the main straight
  let startI = 0; { let bd = 1e9; S.forEach((s, i) => { const d = Math.hypot(s.x + 120, s.z - 302); if (d < bd) { bd = d; startI = i; } }); } void START;

  // asphalt: fine aggregate, darker rubbered-in racing lines, sealed cracks, and a matching bump map so it catches the light
  const aggBump = texOf(cv(256, 256, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); for (let i = 0; i < 14000; i++) { const v = Math.random() > .5 ? 200 : 40; g.fillStyle = `rgba(${v},${v},${v},.35)`; g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2); } }), false);
  aggBump.repeat.set(2, 6);
  function asphaltTex(lines, dash) {
    const t = texOf(cv(512, 1024, (g, w, h) => {
      g.fillStyle = '#2b2c2f'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 46000; i++) { const v = 26 + Math.random() * 52; g.fillStyle = `rgba(${v},${v},${v + 4},.5)`; g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2.2, 1 + Math.random() * 2.2); }
      for (const cx of [.34, .66]) { const q = g.createLinearGradient(w * (cx - .1), 0, w * (cx + .1), 0); q.addColorStop(0, 'rgba(12,12,14,0)'); q.addColorStop(.5, 'rgba(12,12,14,.42)'); q.addColorStop(1, 'rgba(12,12,14,0)'); g.fillStyle = q; g.fillRect(w * (cx - .1), 0, w * .2, h); }
      g.strokeStyle = 'rgba(10,10,12,.55)'; g.lineWidth = 2; for (let i = 0; i < 5; i++) { let x = Math.random() * w, y = Math.random() * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 8; k++) { x += (Math.random() - .5) * 40; y += 10 + Math.random() * 25; g.lineTo(x, y); } g.stroke(); }
      for (let i = 0; i < 3; i++) { g.fillStyle = 'rgba(20,20,22,.35)'; g.fillRect(Math.random() * w * .8, Math.random() * h, 40 + Math.random() * 80, 30 + Math.random() * 60); }
      if (lines) { g.fillStyle = '#e8e6e0'; g.fillRect(w * .025, 0, w * .02, h); g.fillRect(w * .955, 0, w * .02, h); }
      if (dash) { g.fillStyle = '#e8e2c8'; g.fillRect(w * .493, 0, w * .014, h * .45); }
    }));
    return t;
  }
  MAT.asphalt = std({ map: asphaltTex(true, false), roughness: .82, metalness: 0, bumpMap: aggBump, bumpScale: .8 });
  MAT.road = std({ map: asphaltTex(true, true), roughness: .85, bumpMap: aggBump, bumpScale: .8 });
  MAT.kerb = std({ map: texOf(cv(64, 128, (g, w, h) => { g.fillStyle = '#d8d4cc'; g.fillRect(0, 0, w, h); g.fillStyle = '#c3221c'; g.fillRect(0, 0, w, h / 2); })), roughness: .6 });
  MAT.check = std({ map: texOf(cv(128, 32, (g, w, h) => { for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? '#111' : '#eee'; g.fillRect(i * 8, j * 8, 8, 8); } })), roughness: .6 });

  // a flat ribbon following samples, from offset a to offset b across (left positive), at height y
  function ribbon(samples, a, b, y, vScale, closed, mat, from = 0, to = samples.length) {
    const pos = [], uv = [], idx = []; const n = to - from + (closed ? 1 : 0);
    for (let i = 0; i < n; i++) { const s = samples[(from + i) % samples.length]; const d = closed && i === n - 1 && from === 0 && to === samples.length ? LEN : s.d; pos.push(s.x + s.nx * a, y, s.z + s.nz * a, s.x + s.nx * b, y, s.z + s.nz * b); uv.push(0, d / vScale, 1, d / vScale); }
    for (let i = 0; i < n - 1; i++) { const p = i * 2; idx.push(p, p + 2, p + 1, p + 1, p + 2, p + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    // make sure it faces up
    const nrm = g.attributes.normal; if (nrm.count && nrm.getY(0) < 0) { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; } g.computeVertexNormals(); }
    add(mat, g);
  }
  function pathSamples(pts, step = 3) { const c = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal'); const L = c.getLength(), n = Math.max(2, Math.round(L / step)), out = []; for (let i = 0; i <= n; i++) { const u = i / n, p = c.getPointAt(u), t = c.getTangentAt(u).setY(0).normalize(); out.push({ x: p.x, z: p.z, tx: t.x, tz: t.z, nx: -t.z, nz: t.x, d: u * L }); } return out; }
  const ROADS = [
    pathSamples([[0, 182], [0, 240], [0, 296]]), // the drive runs on to the circuit
    pathSamples([[GARAGE.x - GARAGE.w / 2 - 2, GARAGE.z], [-100, 26], [-140, 14], [-200, 4], [-262, -18], [-292, -48]]), // the garage road to the back straight
    pathSamples([[-252, -418], [-330, -460], [-410, -505], [-428, -560], [-405, -596], [-372, -598]]), // the road down to the airfield
    pathSamples([[470, 140], [560, 150], [640, 120], [690, 40], [660, -60], [580, -110], [470, -120], [400, -110]], 4), // the scenic loop out east
  ];

  function buildTrack() {
    ribbon(S, -TRACK_W / 2, TRACK_W / 2, .035, TRACK_W, true, MAT.asphalt);
    // run-off: a band of gravel-grey either side
    MAT.runoff = MAT.runoff || std({ color: 0x5c5a55, roughness: 1 });
    ribbon(S, TRACK_W / 2, TRACK_W / 2 + 3.5, .025, 8, true, MAT.runoff); ribbon(S, -TRACK_W / 2 - 3.5, -TRACK_W / 2, .025, 8, true, MAT.runoff);
    // kerbs on the corners, red and white
    let run = null; const runs = [];
    for (let i = 0; i <= NS; i++) { const k = Math.abs(S[i % NS].k); if (k > 1 / 300 && i < NS) { if (!run) run = { from: i, side: Math.sign(S[i].k) }; } else if (run) { runs.push({ ...run, to: i }); run = null; } }
    runs.forEach((r) => { if (r.to - r.from < 4) return; const from = Math.max(0, r.from - 3), to = Math.min(NS, r.to + 3); const inner = r.side > 0 ? 1 : -1; ribbon(S, inner * TRACK_W / 2, inner * (TRACK_W / 2 + 1.3), .05, 2.2, false, MAT.kerb, from, to); ribbon(S, -inner * TRACK_W / 2, -inner * (TRACK_W / 2 + 1.3), .05, 2.2, false, MAT.kerb, from, to); });
    // start / finish: chequered line, grid slots, the gantry with the real logo and the start lights
    const s0 = S[startI], ry = Math.atan2(s0.tx, s0.tz);
    add(MAT.check, new THREE.PlaneGeometry(TRACK_W, 1.6), at(s0.x, .045, s0.z, ry, 1, 1, 1, -Math.PI / 2));
    for (let g = 1; g <= 10; g++) { const s = S[(startI - g * 3 + NS) % NS], side = g % 2 ? 1 : -1; add(MAT.white, new THREE.PlaneGeometry(3, .25), at(s.x + s.nx * side * 3.2, .045, s.z + s.nz * side * 3.2, ry, 1, 1, 1, -Math.PI / 2)); }
    for (const side of [-1, 1]) { const px = s0.x + s0.nx * side * (TRACK_W / 2 + 1.5), pz = s0.z + s0.nz * side * (TRACK_W / 2 + 1.5); add(MAT.steel, boxG(.8, 9, .8), at(px, 4.5, pz, ry)); addColl({ x: px, z: pz, r: .7 }); }
    add(MAT.darkPanel, boxG(TRACK_W + 4, 2.2, 1), at(s0.x, 9, s0.z, ry + Math.PI / 2));
    signMesh('PARAGI CIRCUIT', 'START · FINISH', 12, 2, s0.x - s0.tx * .52, 9, s0.z - s0.tz * .52, ry + Math.PI);
    signMesh('PARAGI CIRCUIT', 'START · FINISH', 12, 2, s0.x + s0.tx * .52, 9, s0.z + s0.tz * .52, ry);
    START_LIGHTS.length = 0; for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(.32, 20), new THREE.MeshBasicMaterial({ color: 0x220404 })); const off = (i - 2) * .9; m.position.set(s0.x + s0.nx * off - s0.tx * .53, 7.6, s0.z + s0.nz * off - s0.tz * .53); m.rotation.y = ry + Math.PI; root.add(m); START_LIGHTS.push(m); }
    // grandstand on the outside of the main straight, with a crowd
    const gx = 0, gz = 305 + TRACK_W / 2 + 12; const GL = 170;
    for (let r = 0; r < 12; r++) { add(MAT.concrete, boxG(GL, .5 + r * .55, .95), at(gx, (.5 + r * .55) / 2, gz + r * .95)); add(MAT.seat, boxG(GL, .12, .5), at(gx, .5 + r * .55 + .06, gz + r * .95 - .1)); }
    for (let i = -4; i <= 4; i++) add(MAT.steel, boxG(.4, 11, .4), at(gx + i * GL / 8.2, 5.5, gz + 12.2));
    add(MAT.darkPanel, boxG(GL + 4, .4, 15), at(gx, 11.2, gz + 6, 0, 1, 1, 1, -.08)); add(MAT.led, boxG(GL + 4, .08, .08), at(gx, 10.6, gz - 1.4));
    signMesh('PARAGI GRAND PRIX', 'PARAGI CIRCUIT · 4.6 KM', 24, 4, gx, 13.6, gz - 1.3, Math.PI);
    addColl({ x0: gx - GL / 2 - 1, x1: gx + GL / 2 + 1, z0: gz - .6, z1: gz + 13 });
    // the barrier in front of the stands
    for (let x = -GL / 2 - 10; x < GL / 2 + 10; x += 4) add(MAT.steel, boxG(4, .7, .2), at(x + 2, .55, gz - 3));
    addColl({ x0: gx - GL / 2 - 10, x1: gx + GL / 2 + 10, z0: gz - 3.3, z1: gz - 2.7 });
    // the crowd: one instanced mesh of little figures in team colours
    const crowd = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.22, .5, 2, 6), std({ roughness: .8 }), SMALL ? 700 : 2000); const col = new THREE.Color(); const tints = [0xd4ab62, 0x15161a, 0xe8e4dc, 0xff6a12, 0x4fd12a, 0x1b2f6b, 0xc8101c];
    for (let i = 0; i < crowd.count; i++) { const r = Math.floor(rnd() * 12), x = gx + (rnd() - .5) * (GL - 4); crowd.setMatrixAt(i, at(x, .5 + r * .55 + .55, gz + r * .95 - .05)); crowd.setColorAt(i, col.setHex(tints[Math.floor(rnd() * tints.length)])); }
    crowd.instanceMatrix.needsUpdate = true; root.add(crowd);
    // tyre walls on the outside of the fastest corners
    runs.forEach((r) => { if (Math.abs(S[Math.floor((r.from + r.to) / 2)].k) < 1 / 140) return; const out = -r.side; for (let i = r.from; i < r.to; i += 2) { const s = S[i]; const x = s.x + s.nx * out * (TRACK_W / 2 + 9), z = s.z + s.nz * out * (TRACK_W / 2 + 9); add(MAT.tyreWall, new THREE.CylinderGeometry(.5, .5, 1.1, 10), at(x, .55, z)); addColl({ x, z, r: .9 }); } });
    // lamps along the circuit (one instanced post, one glow cloud)
    const lampPts = []; for (let i = 0; i < NS; i += 15) { const s = S[i], side = (i / 15) % 2 ? 1 : -1; lampPts.push([s.x + s.nx * side * (TRACK_W / 2 + 6), s.z + s.nz * side * (TRACK_W / 2 + 6), s, side]); }
    ROADS.forEach((rd) => { for (let i = 0; i < rd.length; i += 12) { const s = rd[i]; lampPts.push([s.x + s.nx * 7, s.z + s.nz * 7, s, 1]); } });
    lamps(lampPts);
    ROADS.forEach((rd) => ribbon(rd, -5, 5, .03, 10, false, MAT.road));
    return runs.length;
  }
  const START_LIGHTS = [];
  function lamps(pts) {
    const post = new THREE.InstancedMesh(new THREE.CylinderGeometry(.08, .12, 8, 8), MAT.steel, pts.length), arm = new THREE.InstancedMesh(new THREE.BoxGeometry(.1, .1, 2.4), MAT.steel, pts.length), head = new THREE.InstancedMesh(new THREE.BoxGeometry(.5, .12, .9), MAT.ledWhite, pts.length);
    const glowPos = [];
    pts.forEach(([x, z, s, side], i) => { const ry = Math.atan2(-s.nx * side, -s.nz * side); post.setMatrixAt(i, at(x, 4, z)); arm.setMatrixAt(i, at(x - s.nx * side * 1.1, 8, z - s.nz * side * 1.1, ry)); head.setMatrixAt(i, at(x - s.nx * side * 2.2, 7.9, z - s.nz * side * 2.2, ry)); glowPos.push(x - s.nx * side * 2.2, 7.6, z - s.nz * side * 2.2); addColl({ x, z, r: .4 }); });
    [post, arm, head].forEach((m) => { m.instanceMatrix.needsUpdate = true; root.add(m); });
    const gt = texOf(cv(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,240,215,1)'); gr.addColorStop(.3, 'rgba(255,220,170,.35)'); gr.addColorStop(1, 'rgba(255,200,140,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }));
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(glowPos, 3));
    const glow = new THREE.Points(pg, new THREE.PointsMaterial({ map: gt, size: 7, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); root.add(glow);
    // pools of light on the road under each lamp
    const pool = new THREE.InstancedMesh(new THREE.CircleGeometry(6, 20), new THREE.MeshBasicMaterial({ map: gt, transparent: true, opacity: .22, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -3 }), pts.length);
    pts.forEach(([x, z, s, side], i) => pool.setMatrixAt(i, at(x - s.nx * side * 3.5, .06, z - s.nz * side * 3.5, 0, 1, 1, 1, -Math.PI / 2))); pool.instanceMatrix.needsUpdate = true; root.add(pool);
  }

  // ------------------------------------------------ the garage: Paragi Motors
  const CARS = [];
  function buildGarage() {
    const G = GARAGE, x0 = G.x - G.w / 2, x1 = G.x + G.w / 2, z0 = G.z - G.d / 2, z1 = G.z + G.d / 2, H = G.h;
    add(MAT.epoxy, new THREE.PlaneGeometry(G.w, G.d), at(G.x, .03, G.z, 0, 1, 1, 1, -Math.PI / 2));
    add(MAT.concrete, boxG(G.w + 6, .1, G.d + 6), at(G.x, -.045, G.z));
    // bay lines in light
    for (let i = 0; i <= 4; i++) { const x = x0 + 4 + i * 7.5; add(MAT.led, boxG(.06, .01, 6), at(x, .045, z0 + 4)); add(MAT.led, boxG(.06, .01, 6), at(x, .045, z1 - 4)); }
    add(MAT.ledWhite, boxG(G.w - 12, .01, .08), at(G.x + 3, .045, G.z));
    // walls: dark panels with gold LED ribs; the west front is glass with a wide door, the east has a door for walking in
    const wall = (x, z, w, d) => { add(MAT.darkPanel, boxG(w, H, d), at(x, H / 2, z)); addColl({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2 }); };
    wall(G.x, z0, G.w, .4); wall(G.x, z1, G.w, .4);
    wall(x1, z0 + 5.5, .4, 11); wall(x1, z1 - 5.5, .4, 11); // east wall with a 2 m door in the middle
    for (let i = 0; i < 9; i++) { const x = x0 + 2.5 + i * 4.2; add(MAT.led, boxG(.06, H - .8, .06), at(x, H / 2, z0 + .23)); add(MAT.led, boxG(.06, H - .8, .06), at(x, H / 2, z1 - .23)); }
    // west front: glass panes and mullions either side of a 12 m door
    for (const [za, zb] of [[z0, G.z - 6], [G.z + 6, z1]]) { add(MAT.glass, boxG(.05, H, zb - za), at(x0, H / 2, (za + zb) / 2)); for (let z = za; z <= zb + .01; z += (zb - za) / 3) add(MAT.steel, boxG(.2, H, .2), at(x0, H / 2, z)); addColl({ x0: x0 - .3, x1: x0 + .3, z0: za, z1: zb }); }
    add(MAT.steel, boxG(.5, .8, 12.4), at(x0, H - .4, G.z)); add(MAT.led, boxG(.08, .08, 12), at(x0 - .26, H - .82, G.z));
    // roof with long light panels
    add(MAT.darkPanel, boxG(G.w + 1.2, .5, G.d + 1.2), at(G.x, H + .25, G.z)); add(MAT.gold, boxG(G.w + 1.3, .16, .16), at(G.x, H + .58, z1 + .6)); add(MAT.gold, boxG(G.w + 1.3, .16, .16), at(G.x, H + .58, z0 - .6));
    add(MAT.led, boxG(G.w + 1.25, .06, .06), at(G.x, H + .02, z1 + .62)); add(MAT.led, boxG(.06, .06, G.d + 1.25), at(x0 - .62, H + .02, G.z));
    for (let i = 0; i < 4; i++) add(MAT.ledWhite, boxG(G.w - 6, .05, .5), at(G.x, H - .03, z0 + 4 + i * 5.3));
    // signs: outside over the door, inside on the back wall
    signMesh('PARAGI MOTORS', 'SUPERCAR GARAGE', 11, 2.6, x0 - .32, H + 1.9, G.z, -Math.PI / 2);
    add(MAT.darkPanel, boxG(.3, 3, 11.6), at(x0 - .1, H + 1.9, G.z));
    signMesh('PARAGI MOTORS', 'TAKE ANY CAR · F TO DRIVE', 9, 2.2, x1 - .25, 4.4, G.z, -Math.PI / 2);
    // workshop corner: tool chests and a tyre rack
    for (let i = 0; i < 3; i++) { add(MAT.red, boxG(1.6, 1.1, .7), at(x1 - 2.2 - i * 1.7, .55, z0 + .8)); add(MAT.steel, boxG(1.62, .04, .72), at(x1 - 2.2 - i * 1.7, 1.12, z0 + .8)); }
    for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) add(MAT.tyreWall, new THREE.TorusGeometry(.3, .12, 8, 16), at(x1 - 1.1, .55 + r * .85, z1 - 9 + i * .5, Math.PI / 2));
    add(MAT.steel, boxG(.06, 2.6, 3.4), at(x1 - .7, 1.3, z1 - 7.7));
    light(G.x - 10, H - .6, G.z, 0xfff1e0, 70, 26); light(G.x + 8, H - .6, G.z, 0xfff1e0, 70, 26);
    // the cars: two rows facing the aisle
    const xs = SMALL ? [-11.25, -3.75, 3.75] : [-11.25, -3.75, 3.75, 11.25];
    let n = 0;
    for (const [row, rz, ry] of [[0, z0 + 4.4, 0], [1, z1 - 4.4, Math.PI]]) xs.forEach((dx) => {
      const model = n % MODELS.length, paint = (n * 4 + row) % PAINTS.length; n++;
      const car = buildCar({ model, paint, env, logo: logoImg, lite: QLEVEL === 'low' && SMALL });
      car.position.set(G.x + dx + 1.5, 0, rz); car.rotation.y = ry; root.add(car);
      const info = car.userData.car; info.home = { x: car.position.x, z: car.position.z, ry }; info.id = CARS.length;
      CARS.push(car);
      // a small spec stand by each bay
      const st = texOf(cv(512, 256, (g, w, h) => { g.fillStyle = '#0b0b0e'; g.fillRect(0, 0, w, h); g.fillStyle = '#d4ab62'; g.fillRect(0, 0, w, 6); g.font = '500 44px Cinzel, serif'; g.fillStyle = '#f2e6cc'; g.fillText(info.model.name, 24, 70); g.font = '500 26px Inter, sans-serif'; g.fillStyle = '#d4ab62'; g.fillText(info.paint.name.toUpperCase(), 24, 118); g.fillStyle = '#b8bcc6'; g.font = '24px Inter, sans-serif'; g.fillText(info.model.tag, 24, 166); g.fillStyle = '#8a91a0'; g.fillText('Walk up and press F, or tap the car', 24, 214); }));
      const sm = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .8), new THREE.MeshBasicMaterial({ map: st, toneMapped: false })); const sz = row ? z1 - .3 : z0 + .3; sm.position.set(car.position.x + 2.6, 1.6, sz); sm.rotation.y = row ? Math.PI : 0; root.add(sm);
    });
  }

  // ------------------------------------------------ the workshop: drive onto the lift and upgrade the car
  const LIFT = { ring: null };
  function buildWorkshop() {
    const W = WORKSHOP, x0 = W.x - W.w / 2, x1 = W.x + W.w / 2, z0 = W.z - W.d / 2, z1 = W.z + W.d / 2, H = W.h;
    add(MAT.epoxy, new THREE.PlaneGeometry(W.w, W.d), at(W.x, .03, W.z, 0, 1, 1, 1, -Math.PI / 2));
    add(MAT.concrete, boxG(W.w + 10, .1, W.d + 4), at(W.x - 4, -.045, W.z));
    const wall = (x, z, w, d) => { add(MAT.darkPanel, boxG(w, H, d), at(x, H / 2, z)); addColl({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2 }); };
    wall(W.x, z0, W.w, .4); wall(W.x, z1, W.w, .4); wall(x1, W.z, .4, W.d);
    wall(x0, z0 + 1.5, .4, 3); wall(x0, z1 - 1.5, .4, 3); // the west side is a 7 m roller door, open
    add(MAT.steel, boxG(.5, .9, 7.4), at(x0, H - .45, W.z)); add(MAT.led, boxG(.08, .08, 7), at(x0 - .26, H - .92, W.z));
    add(MAT.darkPanel, boxG(W.w + 1, .45, W.d + 1), at(W.x, H + .22, W.z)); add(MAT.gold, boxG(W.w + 1.1, .14, .14), at(W.x, H + .5, z1 + .5)); add(MAT.led, boxG(W.w + 1.05, .05, .05), at(W.x, H + .02, z1 + .52));
    for (let i = 0; i < 3; i++) add(MAT.ledWhite, boxG(W.w - 6, .05, .45), at(W.x, H - .03, z0 + 3 + i * 3.5));
    // the lift: a raised platform with a glowing ring and yellow and black edges
    const L = W.lift; add(MAT.steel, new THREE.CylinderGeometry(3.4, 3.5, .12, 48), at(L.x, .06, L.z));
    LIFT.ring = new THREE.Mesh(new THREE.TorusGeometry(3.45, .05, 6, 64), MAT.led.clone()); LIFT.ring.rotation.x = Math.PI / 2; LIFT.ring.position.set(L.x, .13, L.z); LIFT.ring.userData.dyn = 1; root.add(LIFT.ring);
    // tool walls, a tyre rack, compressors and benches
    for (let i = 0; i < 5; i++) { add(MAT.red, boxG(1.4, 1, .7), at(x0 + 4 + i * 1.5, .5, z1 - .6)); add(MAT.steel, boxG(1.42, .04, .72), at(x0 + 4 + i * 1.5, 1.02, z1 - .6)); }
    add(MAT.darkPanel, boxG(8, 2.4, .1), at(x0 + 7, 2.6, z1 - .26)); for (let i = 0; i < 26; i++) add(MAT.steel, boxG(.04, .25 + (i % 4) * .08, .04), at(x0 + 3.3 + i * .29, 2.6, z1 - .34));
    for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) add(MAT.tyreWall, new THREE.TorusGeometry(.32, .13, 8, 16), at(x1 - .7, .55 + r * .85, z0 + 1.5 + i * .55, Math.PI / 2));
    // rims on the wall in each finish
    [MAT.gold, MAT.steel, MAT.darkPanel, MAT.white].forEach((m, i) => add(m, new THREE.TorusGeometry(.3, .06, 8, 20), at(W.x + 1 + i * 1.2, 2.4, z0 + .3)));
    signMesh('PARAGI WORKSHOP', 'DRIVE ONTO THE LIFT · U TO UPGRADE', 10, 2.2, x0 - .32, H + 1.7, W.z, -Math.PI / 2); add(MAT.darkPanel, boxG(.3, 2.6, 10.6), at(x0 - .1, H + 1.7, W.z));
    signMesh('PARAGI WORKSHOP', 'PAINT · WHEELS · AERO · EXHAUST · ENGINE · TYRES', 8, 1.8, x1 - .25, 3.6, W.z, -Math.PI / 2);
    light(L.x, H - .5, L.z, 0xfff1e0, 80, 22); light(x0 + 4, H - .6, W.z, 0xffe6c8, 40, 16);
  }

  // ------------------------------------------------ Paragi Aviation: runway, apron, hangar, tower
  function buildAirfield() {
    const A = AIRFIELD, L = A.x1 - A.x0, cx = (A.x0 + A.x1) / 2;
    const rwTex = texOf(cv(512, 256, (g, w, h) => { g.fillStyle = '#26272a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 16000; i++) { const v = 28 + Math.random() * 46; g.fillStyle = `rgba(${v},${v},${v + 3},.55)`; g.fillRect(Math.random() * w, Math.random() * h, 1.6, 1.6); } g.fillStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < 40; i++) g.fillRect(Math.random() * w, h * .35 + Math.random() * h * .3, 30 + Math.random() * 90, 2 + Math.random() * 3); }));
    rwTex.repeat.set(L / 40, 1); MAT.runway = std({ map: rwTex, roughness: .88, ...(MAT.asphalt.bumpMap ? { bumpMap: MAT.asphalt.bumpMap, bumpScale: .6 } : {}) });
    add(MAT.runway, new THREE.PlaneGeometry(L, A.w), at(cx, .04, A.z, 0, 1, 1, 1, -Math.PI / 2));
    add(MAT.runoff || MAT.concrete, new THREE.PlaneGeometry(L + 60, A.w + 16), at(cx, .02, A.z, 0, 1, 1, 1, -Math.PI / 2));
    const ap = A.apron; add(MAT.concrete2 || MAT.concrete, new THREE.PlaneGeometry(ap.x1 - ap.x0, ap.z1 - ap.z0), at((ap.x0 + ap.x1) / 2, .045, (ap.z0 + ap.z1) / 2, 0, 1, 1, 1, -Math.PI / 2));
    // markings: centre line, edge lines, piano keys and the numbers at each end
    for (let x = A.x0 + 70; x < A.x1 - 70; x += 30) add(MAT.paint, new THREE.PlaneGeometry(18, .6), at(x, .05, A.z, 0, 1, 1, 1, -Math.PI / 2));
    for (const sd of [-1, 1]) add(MAT.paint, new THREE.PlaneGeometry(L - 4, .45), at(cx, .05, A.z + sd * (A.w / 2 - 1), 0, 1, 1, 1, -Math.PI / 2));
    for (const [x0, dir] of [[A.x0 + 6, 1], [A.x1 - 6, -1]]) { for (let k = -5; k <= 5; k++) if (k) add(MAT.paint, new THREE.PlaneGeometry(26, 1.3), at(x0 + dir * 16, .05, A.z + k * 2.3, 0, 1, 1, 1, -Math.PI / 2)); add(MAT.paint, new THREE.PlaneGeometry(1.2, A.w - 3), at(x0 + dir * 1, .05, A.z, 0, 1, 1, 1, -Math.PI / 2)); for (const zz of [-6, 6]) add(MAT.paint, new THREE.PlaneGeometry(30, 4), at(x0 + dir * 120, .05, A.z + zz, 0, 1, 1, 1, -Math.PI / 2)); }
    for (const [txt, x, ry] of [['09', A.x0 + 46, -Math.PI / 2], ['27', A.x1 - 46, Math.PI / 2]]) { const t = texOf(cv(256, 256, (g, w, h) => { g.fillStyle = '#fff'; g.font = 'bold 230px Inter, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 10); })); const m = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: .7, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); m.rotation.set(-Math.PI / 2, 0, ry); m.position.set(x, .06, A.z); root.add(m); }
    // apron: a yellow lead-in line to the jet's stand and a stand box
    add(MAT.yellow, new THREE.PlaneGeometry(.35, ap.z1 - A.park.z), at(A.park.x, .055, (ap.z1 + A.park.z) / 2, 0, 1, 1, 1, -Math.PI / 2));
    for (const sd of [-1, 1]) add(MAT.yellow, new THREE.PlaneGeometry(.3, 24), at(A.park.x + sd * 11, .055, A.park.z, 0, 1, 1, 1, -Math.PI / 2));
    // edge lights and approach lights (one Points cloud, tiny posts)
    const gl = []; for (let x = A.x0; x <= A.x1; x += 30) for (const sd of [-1, 1]) gl.push(x, .5, A.z + sd * (A.w / 2 + 1.5));
    const gr = []; for (let k = 1; k <= 8; k++) for (let j = -2; j <= 2; j++) gr.push(A.x0 - k * 14, .8, A.z + j * 2.2); for (let k = 1; k <= 8; k++) for (let j = -2; j <= 2; j++) gr.push(A.x1 + k * 14, .8, A.z + j * 2.2);
    const dot = texOf(cv(64, 64, (g) => { const q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.25, 'rgba(255,255,255,.4)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); }));
    const pts = (arr, col, size) => { const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3)); const p = new THREE.Points(pg, new THREE.PointsMaterial({ map: dot, color: col, size, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); root.add(p); };
    pts(gl, 0xfff1d6, 3.2); pts(gr, 0xffd27a, 4.2);
    for (let i = 0; i < gl.length; i += 3) add(MAT.steel, new THREE.CylinderGeometry(.08, .1, .45, 6), at(gl[i], .22, gl[i + 2]));
    // the hangar: an arched roof in ribbed metal, an open door facing the runway, a lit floor
    const H = A.hangar, hz0 = H.z - H.d / 2, hz1 = H.z + H.d / 2, R = H.w / 2, sy = H.h / R;
    const roof = new THREE.CylinderGeometry(R, R, H.d, 40, 1, true, Math.PI / 2, Math.PI); roof.rotateX(Math.PI / 2); roof.scale(1, sy, 1); add(MAT.ribbed, roof, at(H.x, 0, H.z));
    const rIn = roof.clone(); rIn.scale(.985, .985, .99); const iM = MAT.ribbed.clone(); iM.side = THREE.BackSide; iM.color = new THREE.Color(0x9aa0a8); add(iM, rIn, at(H.x, 0, H.z));
    const back = new THREE.CircleGeometry(R, 40, 0, Math.PI); back.scale(1, sy, 1); add(MAT.darkPanel, back, at(H.x, 0, hz0 + .05));
    const front = new THREE.Shape(); front.absarc(0, 0, R, 0, Math.PI, false); const hole = new THREE.Path(); const DW = 15, DH = 9.6 / sy; hole.moveTo(DW, 0); hole.lineTo(DW, DH); hole.lineTo(-DW, DH); hole.lineTo(-DW, 0); hole.lineTo(DW, 0); front.holes.push(hole);
    const fg = new THREE.ShapeGeometry(front, 32); fg.scale(1, sy, 1); add(MAT.darkPanel, fg, at(H.x, 0, hz1)); const fg2 = fg.clone(); fg2.rotateY(Math.PI); add(MAT.darkPanel, fg2, at(H.x, 0, hz1 - .1));
    add(MAT.epoxy, new THREE.PlaneGeometry(H.w - 1, H.d - .5), at(H.x, .05, H.z, 0, 1, 1, 1, -Math.PI / 2));
    add(MAT.gold, boxG(30.6, .25, .25), at(H.x, 9.7, hz1 + .1)); add(MAT.led, boxG(30, .06, .06), at(H.x, 9.5, hz1 + .2));
    for (let i = 0; i < 4; i++) add(MAT.ledWhite, boxG(.5, .06, H.d - 6), at(H.x - 15 + i * 10, H.h * .82, H.z));
    for (const sd of [-1, 1]) { addColl({ x0: Math.min(H.x + sd * 15, H.x + sd * R), x1: Math.max(H.x + sd * 15, H.x + sd * R), z0: hz1 - .4, z1: hz1 + .4 }); addColl({ x0: H.x + sd * R - .6, x1: H.x + sd * R + .6, z0: hz0, z1: hz1 }); add(MAT.steel, boxG(.5, 9.6, .5), at(H.x + sd * 15.2, 4.8, hz1 + .25)); }
    addColl({ x0: H.x - R, x1: H.x + R, z0: hz0 - .3, z1: hz0 + .3 });
    signMesh('PARAGI AVIATION', 'PRIVATE HANGAR · WALK UP TO THE JET AND PRESS F', 18, 3.6, H.x, H.h + .6, hz1 + .5, 0);
    // tool chests, a tug and stacked wheel chocks inside
    for (let i = 0; i < 6; i++) add(MAT.red, boxG(1.4, 1.1, .7), at(H.x - R + 6 + i * 1.6, .55, hz0 + .8));
    add(MAT.yellow, boxG(2.2, 1, 3.6), at(H.x + 14, .5, H.z - 6)); add(MAT.tyreWall, new THREE.CylinderGeometry(.4, .4, 2.6, 12), at(H.x + 14, .4, H.z - 7.3, 0, 1, 1, 1, 0, Math.PI / 2));
    // the tower: a glass cab on a stone shaft, and a windsock
    const tx = -244, tz = -604; add(MAT.concrete, boxG(5, 16, 5), at(tx, 8, tz)); add(MAT.darkPanel, boxG(8, .6, 8), at(tx, 16.3, tz)); add(MAT.towerGlass, boxG(7.4, 3.2, 7.4), at(tx, 18.2, tz)); add(MAT.darkPanel, boxG(8.4, .5, 8.4), at(tx, 20, tz)); add(MAT.gold, boxG(8.5, .12, 8.5), at(tx, 20.3, tz)); addColl({ x0: tx - 2.5, x1: tx + 2.5, z0: tz - 2.5, z1: tz + 2.5 });
    signMesh('PARAGI', 'TOWER', 6, 1.5, tx, 13, tz + 2.6, 0);
    add(MAT.steel, new THREE.CylinderGeometry(.08, .1, 7, 8), at(-200, 3.5, -574)); add(MAT.orange, new THREE.CylinderGeometry(.5, .2, 3.4, 10, 1, true), at(-198.3, 6.6, -574, 0, 1, 1, 1, 0, Math.PI / 2 - .25));
    light(H.x, H.h - 2, H.z, 0xfff1e0, 120, 30); light(A.park.x, 9, A.park.z + 4, 0xffe8cc, 60, 26);
  }
  const onAirfield = (x, z) => { const A = AIRFIELD; if (x > A.x0 - 30 && x < A.x1 + 30 && Math.abs(z - A.z) < A.w / 2 + 8) return true; const ap = A.apron; if (x > ap.x0 && x < ap.x1 && z > ap.z0 - 40 && z < ap.z1) return true; return false; };

  // ------------------------------------------------ scenery: mountain ranges on the horizon, clouds, wind turbines, rocks, trackside boards
  const TURB = []; let CLOUDS = null;
  function buildScenery() {
    // two mountain ranges past the hills, painted as hazy silhouettes (they sit beyond the fog, so they draw their own haze)
    for (const [R, hMin, hMax, cLo, cHi, seedK] of [[3480, 260, 620, 0x3a2c2a, 0x1a1d29, 3], [3200, 160, 420, 0x2a201f, 0x11131b, 7]]) {
      const N = SMALL ? 120 : 260, pos = [], col = [], idx = []; const lo = new THREE.Color(cLo), hi = new THREE.Color(cHi), snow = new THREE.Color(0x6a6e7c);
      for (let i = 0; i <= N; i++) {
        const a = i / N * Math.PI * 2, x = Math.cos(a), z = Math.sin(a); const gap = 1 - .8 * Math.exp(-Math.pow(Math.atan2(Math.sin(a + 1.0), Math.cos(a + 1.0)) / .5, 2));
        const hgt = (hMin + (hMax - hMin) * Math.pow(fbm(i / N * 18 + seedK, seedK), 1.6) * 1.7) * gap;
        pos.push(x * R, -40, z * R, x * R, hgt, z * R); const top = hgt > hMax * .78 ? lo.clone().lerp(snow, .55) : hi; col.push(lo.r, lo.g, lo.b, top.r, top.g, top.b);
      }
      for (let i = 0; i < N; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx);
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide })); m.matrixAutoUpdate = false; m.renderOrder = -1; root.add(m);
    }
    // soft clouds lit by the last of the sunset
    const ct = texOf(cv(256, 128, (g, w, h) => { for (let i = 0; i < 40; i++) { const x = w * (.2 + Math.random() * .6), y = h * (.42 + Math.random() * .16), r = 12 + Math.random() * 26; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, 'rgba(255,255,255,.4)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); } }));
    const NC = QLEVEL === 'low' ? 10 : 34; CLOUDS = new THREE.Group(); CLOUDS.userData.dyn = 1; root.add(CLOUDS);
    for (let i = 0; i < NC; i++) { const a = rnd() * Math.PI * 2, r = 500 + rnd() * 2400, sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: ct, color: new THREE.Color(0x8a6a62).lerp(new THREE.Color(0x3a3a4c), rnd()), transparent: true, opacity: .32, depthWrite: false, fog: false })); const sz = 260 + rnd() * 380; sp.scale.set(sz, sz * .42, 1); sp.position.set(Math.cos(a) * r, 520 + rnd() * 480, Math.sin(a) * r); sp.userData.dyn = 1; CLOUDS.add(sp); }
    // wind turbines on the hills, blades turning slowly, red lights on top
    const tw = std({ color: 0xd8dade, roughness: .5, metalness: .2 }); const dotT = texOf(cv(64, 64, (g) => { const q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.3, 'rgba(255,255,255,.35)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); }));
    const blade = new THREE.BoxGeometry(1.4, 26, .3); blade.translate(0, 13, 0);
    [[-2.4, 960], [-2.1, 1010], [-1.8, 1080], [2.5, 980], [2.75, 1050], [3.0, 930]].forEach(([a, r]) => {
      const x = Math.cos(a) * r, z = Math.sin(a) * r, y = hillAt(x, z) - 1, H = 62;
      add(tw, new THREE.CylinderGeometry(1.1, 2, H, 12), at(x, y + H / 2, z)); add(tw, boxG(3, 3, 8), at(x, y + H, z, Math.atan2(-x, -z)));
      const hub = new THREE.Group(); hub.position.set(x, y + H, z); hub.rotation.y = Math.atan2(-x, -z); hub.userData.dyn = 1; const rot = new THREE.Group(); rot.position.z = 4.2; rot.userData.dyn = 1; hub.add(rot);
      for (let k = 0; k < 3; k++) { const b = new THREE.Mesh(blade, tw); b.rotation.z = k * Math.PI * 2 / 3; b.userData.dyn = 1; rot.add(b); }
      const lt = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotT, color: 0xff2010, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); lt.position.set(0, 2, 0); lt.scale.set(9, 9, 1); lt.userData.dyn = 1; hub.add(lt);
      root.add(hub); TURB.push({ rot, lt, ph: rnd() * 6 });
    });
    // rocks round the lake shore, the cliff and out on the hills
    const rock = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), MAT.rock, QLEVEL === 'low' ? 140 : 360); let n = 0;
    for (let i = 0; i < rock.count * 4 && n < rock.count; i++) {
      let x, z; if (i % 3 === 0) { const a = rnd() * Math.PI * 2, r = LAKE.r + 3 + rnd() * 10; x = LAKE.x + Math.cos(a) * r; z = LAKE.z + Math.sin(a) * r; } else { const a = rnd() * Math.PI * 2, r = 620 + rnd() * 900; x = Math.cos(a) * r; z = Math.sin(a) * r; if (!clearOf(x, z)) continue; }
      const sc = .5 + rnd() * (i % 3 === 0 ? 1.4 : 3.2); rock.setMatrixAt(n++, at(x, hillAt(x, z) + sc * .35, z, rnd() * 6, sc * (1 + rnd() * .6), sc * (.5 + rnd() * .5), sc));
    }
    rock.count = n; rock.instanceMatrix.needsUpdate = true; rock.receiveShadow = true; root.add(rock);
    // trackside boards: lit hoardings round the circuit
    const BOARDS = [['PARAGI', 'MOTORS · SUPERCARS'], ['PARAGI AVIATION', 'PRIVATE JET · RUNWAY 09/27'], ['FIBY', 'TRADING'], ['PARAGI STUDIO', 'FILM · REELS · 3D'], ['PARAGI', 'CIRCUIT · 4.6 KM'], ['WEBLY', 'PREMIUM WEBSITES']];
    BOARDS.forEach(([t, sub], i) => {
      const si = Math.floor((startI + 40 + i * NS / BOARDS.length) % NS), sm = S[si], side = i % 2 ? 1 : -1, off = TRACK_W / 2 + 16;
      const x = sm.x + sm.nx * side * off, z = sm.z + sm.nz * side * off, ry = Math.atan2(-sm.nx * side, -sm.nz * side);
      signMesh(t, sub, 16, 4, x - sm.nx * side * .2, 4.2, z - sm.nz * side * .2, ry);
      add(MAT.darkPanel, boxG(16.6, 4.6, .3), at(x, 4.2, z, ry)); for (const o of [-6.5, 6.5]) add(MAT.steel, boxG(.3, 2.2, .3), at(x + Math.cos(ry) * o, 1.1, z - Math.sin(ry) * o));
      addColl({ x, z, r: 6 });
    });
  }

  // ------------------------------------------------ hills, forest, the horizon
  function buildLand(groundMat) {
    const RA = SMALL ? 96 : 160, RR = SMALL ? 22 : 34, rIn = 595, rOut = 3400; const pos = [], uv = [], col = [], idx = [];
    for (let j = 0; j <= RR; j++) { const f = j / RR, r = rIn + (rOut - rIn) * f * f; for (let i = 0; i <= RA; i++) { const a = i / RA * Math.PI * 2, x = Math.cos(a) * r, z = Math.sin(a) * r, y = hillAt(x, z) - .03; pos.push(x, y, z); uv.push(x, z); const h = Math.min(1, y / 180); col.push(1 - h * .25, 1 - h * .1, 1 - h * .3); } }
    for (let j = 0; j < RR; j++) for (let i = 0; i < RA; i++) { const a = j * (RA + 1) + i, b = a + RA + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, groundMat || std({ color: 0x1d3a22, roughness: 1 })); m.receiveShadow = true; m.matrixAutoUpdate = false; root.add(m);
    // forest: pines on the hills and in groups round the circuit, kept off the roads, the lake and the stands
    const N = SMALL ? 1800 : 4200; const trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(.2, .3, 3, 6), MAT.trunk, N), crowns = new THREE.InstancedMesh(new THREE.ConeGeometry(2.2, 7, 7), MAT.pine, N), tops = new THREE.InstancedMesh(new THREE.ConeGeometry(1.6, 5, 7), MAT.pine2, N);
    let k = 0, tries = 0;
    while (k < N && tries < N * 8) {
      tries++; const a = rnd() * Math.PI * 2, r = 280 + Math.pow(rnd(), .7) * 1900, x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (fbm(x / 160 + 9, z / 160) < (r > FLAT ? .38 : .52)) continue; // clumps, more open nearer the palace
      if (!clearOf(x, z)) continue;
      const y = hillAt(x, z), s = .7 + rnd() * .9;
      trunks.setMatrixAt(k, at(x, y + 1.5 * s, z, 0, s, s, s)); crowns.setMatrixAt(k, at(x, y + 5 * s, z, rnd() * 3, s, s, s)); tops.setMatrixAt(k, at(x, y + 8.2 * s, z, rnd() * 3, s, s, s));
      if (r < EDGE) addColl({ x, z, r: .6 * s }); k++;
    }
    [trunks, crowns, tops].forEach((im) => { im.count = k; im.instanceMatrix.needsUpdate = true; im.castShadow = false; im.receiveShadow = false; root.add(im); });
  }
  // is a spot clear of the track, the roads, the lake, the garage and the stands? (a coarse grid of busy cells)
  let BUSY = null;
  function clearOf(x, z) {
    if (!BUSY) { BUSY = new Set(); const mark = (sx, sz, r) => { for (let i = Math.floor((sx - r) / 8); i <= Math.floor((sx + r) / 8); i++) for (let j = Math.floor((sz - r) / 8); j <= Math.floor((sz + r) / 8); j++) BUSY.add(i + ',' + j); }; S.forEach((s) => mark(s.x, s.z, TRACK_W / 2 + 14)); ROADS.forEach((rd) => rd.forEach((s) => mark(s.x, s.z, 12))); }
    if (Math.hypot(x, z) < 200) return false;
    if (x > AIRFIELD.x0 - 160 && x < AIRFIELD.x1 + 160 && z < AIRFIELD.z + 60 && z > AIRFIELD.z - 130) return false; // the runway, approach and hangar
    if (Math.hypot(x - LAKE.x, z - LAKE.z) < LAKE.r + 30) return false;
    if (Math.hypot(x - CLIFF.x, z - CLIFF.z) < 34) return false;
    if (Math.abs(x) < 110 && z > 290 && z < 350) return false;
    return !BUSY.has(Math.floor(x / 8) + ',' + Math.floor(z / 8));
  }

  // ------------------------------------------------ the lake and the waterfall
  const WATER = [];
  function buildLake() {
    const L = LAKE; const shape = new THREE.Shape(); const n = 64;
    for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, r = L.r * (1 + .12 * Math.sin(a * 3 + 1) + .06 * Math.sin(a * 7)); const x = Math.cos(a) * r, z = Math.sin(a) * r; if (i) shape.lineTo(x, z); else shape.moveTo(x, z); }
    const sand = new THREE.Mesh(new THREE.ShapeGeometry(shape, 32), MAT.sand); sand.rotation.x = -Math.PI / 2; sand.scale.set(1.12, 1.12, 1); sand.position.set(L.x, .015, L.z); sand.receiveShadow = true; root.add(sand);
    const nt = texOf(cv(256, 256, (g, w, h) => { g.fillStyle = 'rgb(128,128,255)'; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { const x = Math.random() * w, y = Math.random() * h, r = 4 + Math.random() * 18; const gr = g.createRadialGradient(x, y, 0, x, y, r); const v = Math.random() > .5 ? 150 : 106; gr.addColorStop(0, `rgba(${v},${256 - v},255,.35)`); gr.addColorStop(1, 'rgba(128,128,255,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); } }), false);
    nt.repeat.set(8, 8);
    const water = new THREE.Mesh(new THREE.ShapeGeometry(shape, 32), phys({ color: 0x06141c, metalness: .2, roughness: .12, normalMap: nt, normalScale: new THREE.Vector2(.35, .35), clearcoat: .6, envMap: env, envMapIntensity: .35 }));
    water.rotation.x = -Math.PI / 2; water.position.set(L.x, .06, L.z); root.add(water); WATER.push((t) => { nt.offset.set(t * .006, t * .004); });
    addColl({ x: L.x, z: L.z, r: L.r * .92 });
    // rocks round the shore
    for (let i = 0; i < 26; i++) { const a = rnd() * Math.PI * 2, r = L.r * (1.02 + rnd() * .12); const g = new THREE.IcosahedronGeometry(1 + rnd() * 2.2, 0); add(MAT.rock, g, at(L.x + Math.cos(a) * r, .3, L.z + Math.sin(a) * r, rnd() * 3, 1, .6 + rnd() * .5, 1)); }
    // the cliff: a heap of rock faces, with the fall coming over the lip
    const C = CLIFF;
    for (let i = 0; i < 34; i++) { const a = (rnd() - .5) * 2.4 + Math.PI, r = 4 + rnd() * 22, s = 5 + rnd() * 9; const x = C.x + Math.cos(a) * r * .8 - 6, z = C.z + Math.sin(a) * r * 1.4; const g = new THREE.DodecahedronGeometry(s, 1); const p = g.attributes.position; for (let v = 0; v < p.count; v++) p.setXYZ(v, p.getX(v) * (1 + (rnd() - .5) * .3), p.getY(v) * (1 + (rnd() - .5) * .3), p.getZ(v) * (1 + (rnd() - .5) * .3)); g.computeVertexNormals(); add(MAT.rock, g, at(x, s * .4 + (22 - r) * .9, z, rnd() * 6, 1, 1.2 + rnd() * .6, 1)); }
    addColl({ x: C.x - 8, z: C.z, r: 26 });
    // the falling water: scrolling streaks on two curved sheets, mist at the foot
    const ft = texOf(cv(128, 512, (g, w, h) => { g.clearRect(0, 0, w, h); for (let i = 0; i < 220; i++) { const x = Math.random() * w, l = 40 + Math.random() * 160, y = Math.random() * h; const gr = g.createLinearGradient(0, y, 0, y + l); gr.addColorStop(0, 'rgba(230,245,255,0)'); gr.addColorStop(.5, `rgba(230,245,255,${.25 + Math.random() * .5})`); gr.addColorStop(1, 'rgba(230,245,255,0)'); g.fillStyle = gr; g.fillRect(x, y, 1 + Math.random() * 3, l); g.fillRect(x, y - h, 1 + Math.random() * 3, l); } }));
    const fallH = 26, fx = C.x + 7, fz = C.z;
    for (const [w, op, sp] of [[9, .75, .55], [11, .4, .8]]) {
      const geo = new THREE.CylinderGeometry(18, 18, fallH, 24, 8, true, -w / 36, w / 18); const fm = new THREE.MeshBasicMaterial({ map: ft.clone(), transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, color: 0xcfe6ff });
      fm.map.needsUpdate = true; fm.map.repeat.set(2, 1.5); const m = new THREE.Mesh(geo, fm); m.position.set(fx - 18, fallH / 2, fz); m.rotation.y = Math.PI / 2; root.add(m); WATER.push((t) => { fm.map.offset.y = t * sp; });
    }
    // the stream along the top, and the mist
    const st = new THREE.Mesh(new THREE.PlaneGeometry(26, 5), new THREE.MeshBasicMaterial({ map: ft, transparent: true, opacity: .5, depthWrite: false, blending: THREE.AdditiveBlending })); st.rotation.set(-Math.PI / 2, 0, Math.PI / 2); st.position.set(fx - 13, fallH + .1, fz); root.add(st);
    const mist = []; const mt = texOf(cv(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(235,245,255,.6)'); gr.addColorStop(1, 'rgba(235,245,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }));
    for (let i = 0; i < (SMALL ? 8 : 18); i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: mt, transparent: true, depthWrite: false, opacity: .5 })); sp.userData.dyn = 1; sp.userData.ph = rnd() * 6; root.add(sp); mist.push(sp); }
    WATER.push((t) => mist.forEach((sp, i) => { const ph = (t * .25 + sp.userData.ph) % 1; sp.position.set(fx + 1 + ph * 9, 1 + ph * 7, fz + Math.sin(i * 2.1) * 5); const s = 5 + ph * 12; sp.scale.set(s, s, 1); sp.material.opacity = .55 * (1 - ph); }));
    // a jetty and a bench to sit and watch it from
    add(MAT.darkPanel, boxG(3, .25, 16), at(L.x + 30, .4, L.z - 34, .7)); for (let i = 0; i < 6; i++) add(MAT.steel, boxG(.2, 1, .2), at(L.x + 30 + Math.sin(.7) * (i * 3 - 7.5), 0, L.z - 34 + Math.cos(.7) * (i * 3 - 7.5)));
    light(fx + 6, 6, fz, 0xbfe0ff, 50, 40);
  }

  // ------------------------------------------------ open the world up: farther sky, horizon, fog
  function widenWorld() {
    camera.far = 4200; camera.updateProjectionMatrix();
    if (scene.fog) { scene.fog.near = 260; scene.fog.far = 1700; }
    scene.traverse((o) => {
      if (!o.isMesh || o.parent === root) return; const p = o.geometry && o.geometry.parameters; if (!p) return;
      if (o.geometry.type === 'SphereGeometry' && p.radius === 900) o.scale.setScalar(4.2); // the sky
      if (o.geometry.type === 'CylinderGeometry' && p.radiusTop === 560) { o.scale.set(5.4, 3.2, 5.4); o.position.y = 105; if (o.material.map) o.material.map.repeat.x = 12; } // the city on the horizon
    });
  }
  // keep the old estate trees off the new roads
  function clearPalaceTrees() {
    scene.traverse((o) => {
      if (!o.isInstancedMesh || o.parent === root) return; const p = o.geometry.parameters || {}; const t = o.geometry.type;
      const isTree = (t === 'CylinderGeometry' && p.radiusTop === .18) || t === 'IcosahedronGeometry'; const isLamp = t === 'CylinderGeometry' && (p.radiusTop === .05 || p.radiusTop === .09);
      if (!isTree && !isLamp) return; const m = new THREE.Matrix4(), q = new THREE.Vector3(); let dirty = false;
      for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m); q.setFromMatrixPosition(m); if (q.y < -100) continue; const blocked = onRoad(q.x, q.z, 6); if (blocked) { m.makeTranslation(0, -1000, 0); o.setMatrixAt(i, m); dirty = true; } else if (t === 'CylinderGeometry' && q.y < 4) addColl({ x: q.x, z: q.z, r: isLamp ? .25 : .45 }); }
      if (dirty) o.instanceMatrix.needsUpdate = true;
    });
  }
  function onRoad(x, z, pad) { if (Math.abs(x - WORKSHOP.x + 3) < WORKSHOP.w / 2 + 8 + pad && Math.abs(z - WORKSHOP.z) < WORKSHOP.d / 2 + 3 + pad) return true; for (let i = 0; i < NS; i++) { const s = S[i]; if ((s.x - x) ** 2 + (s.z - z) ** 2 < (TRACK_W / 2 + 4 + pad) ** 2) return true; } for (const rd of ROADS.slice(1)) for (const s of rd) if ((s.x - x) ** 2 + (s.z - z) ** 2 < (5 + pad) ** 2) return true; return false; }
  // the Palace itself and its villages: solid for cars (walls, columns, hedges, cottages)
  function palaceColliders() {
    const bb = new THREE.Box3();
    scene.traverse((o) => {
      if (!o.isMesh || o.isInstancedMesh || o.userData.dyn) return; let p = o.parent; while (p) { if (p === root || p.userData.dyn) return; p = p.parent; }
      const g = o.geometry; if (!g || !g.attributes.position) return; const mt = o.material; if (mt && !Array.isArray(mt) && (mt.transparent && mt.opacity < .5)) return;
      if (['CircleGeometry', 'PlaneGeometry', 'RingGeometry', 'SphereGeometry'].includes(g.type)) return;
      bb.setFromObject(o); if (bb.min.y > 1.2 || bb.max.y < .3) return; const w = bb.max.x - bb.min.x, d = bb.max.z - bb.min.z; if (w > 70 || d > 70 || (w < .05 && d < .05)) return;
      if (bb.max.y > 40) return; // the sky and the city
      addColl({ x0: bb.min.x, x1: bb.max.x, z0: bb.min.z, z1: bb.max.z });
    });
  }

  // ------------------------------------------------ build it, a slice per frame, after the Palace is up
  let built = false, building = false;
  function build(onDone) {
    if (built || building) return; building = true;
    const steps = [() => widenWorld(), () => buildTrack(), () => buildGarage(), () => buildWorkshop(), () => buildAirfield(), () => buildScenery(), () => { const g = findGround(); buildLand(g && g.material); }, () => buildLake(), () => clearPalaceTrees(), () => flush(), () => { built = true; building = false; root.visible = true; if (renderer.shadowMap) renderer.shadowMap.needsUpdate = true; onDone && onDone(); }];
    let i = 0; const next = () => { const t0 = performance.now(); while (i < steps.length && performance.now() - t0 < 12) { try { steps[i](); } catch (e) { console.warn('estate step', i, e); } i++; } if (i < steps.length) setTimeout(next, 0); };
    next();
  }
  function findGround() { let g = null; scene.traverse((o) => { if (!g && o.isMesh && o.geometry.type === 'CircleGeometry' && o.geometry.parameters.radius === 600) g = o; }); return g; }

  // nearest track sample, searched near the last one (fast) or everywhere (when lost)
  function trackNear(x, z, hint) {
    let bi = 0, bd = 1e18; const span = hint == null ? NS : 40; const from = hint == null ? 0 : hint - span;
    for (let k = from; k < from + (hint == null ? NS : span * 2); k++) { const i = ((k % NS) + NS) % NS, s = S[i]; const d = (s.x - x) ** 2 + (s.z - z) ** 2; if (d < bd) { bd = d; bi = i; } }
    const s = S[bi]; return { i: bi, dist: Math.sqrt(bd), lat: (x - s.x) * s.nx + (z - s.z) * s.nz, s };
  }
  palaceColliders(); // now, before the Palace merges its meshes into big batches
  return {
    root, build, get built() { return built; }, CARS, WORKSHOP, AIRFIELD, onAirfield, LIFT, env, logoImg, swapCar(old, neu) { const i = CARS.indexOf(old); neu.position.copy(old.position); neu.rotation.copy(old.rotation); neu.userData.car.home = old.userData.car.home; neu.userData.car.id = old.userData.car.id; root.remove(old); root.add(neu); if (i >= 0) CARS[i] = neu; }, S, NS, LEN, get startI() { return startI; }, START_LIGHTS, trackNear, near, hillAt, GARAGE,
    tick(t) { if (built && root.visible) { WATER.forEach((f) => f(t)); TURB.forEach((w) => { w.rot.rotation.z = t * .55 + w.ph; w.lt.material.opacity = (t + w.ph) % 2 < 1 ? 1 : .15; }); if (CLOUDS) CLOUDS.rotation.y = t * .002; if (LIFT.ring) LIFT.ring.material.color.setScalar(1 + Math.sin(t * 3) * .4).multiply(new THREE.Color(1, .78, .48)); } },
    show(on) { if (built) root.visible = on; },
    spawnOnTrack(i) { const s = S[((i % NS) + NS) % NS]; return { x: s.x, z: s.z, ry: Math.atan2(s.tx, s.tz) }; },
  };
}
