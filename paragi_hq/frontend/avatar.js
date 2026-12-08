// Paragi Palace characters: every part can be mixed and matched (outfit, colours, hair, beard, glasses, hat, build).
// The six starting looks are presets: pick one, then change anything. Built from smooth shapes, no image files.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

// ---------------------------------------------------------------- options (the server keeps the same lists in people.py)
export const OPTIONS = {
  char: [['threepiece', 'Three-piece suit'], ['suit', 'Suit'], ['coat', 'Long coat'], ['uniform', 'Captain\'s uniform'], ['hoodie', 'Hoodie'], ['tee', 'T-shirt'], ['robot', 'Android']],
  hairstyle: [['slick', 'Slicked back'], ['short', 'Short'], ['quiff', 'Quiff'], ['buzz', 'Buzz cut'], ['long', 'Long'], ['bun', 'Bun'], ['afro', 'Afro'], ['bald', 'Bald']],
  beard: [['none', 'Clean shaven'], ['stubble', 'Stubble'], ['beard', 'Full beard'], ['goatee', 'Goatee'], ['moustache', 'Moustache']],
  hat: [['none', 'No hat'], ['cap', 'Cap'], ['capback', 'Cap, backwards'], ['beanie', 'Beanie'], ['captain', 'Captain\'s cap'], ['headset', 'Headset']],
  glasses: [['none', 'No glasses'], ['round', 'Round'], ['square', 'Square'], ['shades', 'Sunglasses']],
  tie: [['none', 'No tie'], ['tie', 'Tie'], ['bow', 'Bow tie']],
  shoes: [['formal', 'Smart shoes'], ['trainers', 'Trainers'], ['boots', 'Boots']],
  build: [[0, 'Slim'], [1, 'Regular'], [2, 'Broad']],
  height: [[0, 'Shorter'], [1, 'Average'], [2, 'Taller']],
};
export const SKINS = ['#f1c9a5', '#d9a47c', '#b97a50', '#8a5636', '#5a3825', '#ffe0c4', '#e8b58e', '#3e271a'];
export const HAIRS = ['#17110d', '#3a2716', '#6b4423', '#b98a4e', '#cfd2d8', '#7a2a1c', '#e8d9a8', '#8a8d94'];
export const COLOURS = ['#c9a25a', '#d9dde6', '#7fe0b4', '#8fb4ff', '#ff7a7a', '#cbbcff', '#f1cd86', '#ff9fd0'];
export const TOPS = ['#16161b', '#1c2a4a', '#2c2d33', '#efebe2', '#6b1e2a', '#1f4a3a', '#5a4632', '#7a7f8c', '#c9a25a', '#ff9fd0', '#8fb4ff', '#f2f0ea'];
export const LEGS = ['#16161b', '#1c2a4a', '#2e4466', '#3a3a40', '#5a4632', '#c8b89a', '#efebe2', '#6b1e2a'];

export const PRESETS = [
  { id: 'chairman', name: 'The Chairman', look: { char: 'threepiece', top: '#16161b', legs: '#16161b', hairstyle: 'slick', hair: 0, beard: 'none', hat: 'none', glasses: 'none', tie: 'tie', shoes: 'formal', skin: 0, build: 1, height: 1, colour: '#c9a25a' } },
  { id: 'trader', name: 'The Trader', look: { char: 'suit', top: '#1c2a4a', legs: '#1c2a4a', hairstyle: 'quiff', hair: 2, beard: 'stubble', hat: 'headset', glasses: 'round', tie: 'none', shoes: 'formal', skin: 2, build: 1, height: 1, colour: '#8fb4ff' } },
  { id: 'strategist', name: 'The Strategist', look: { char: 'coat', top: '#2c2d33', legs: '#16161b', hairstyle: 'quiff', hair: 4, beard: 'beard', hat: 'none', glasses: 'square', tie: 'none', shoes: 'boots', skin: 1, build: 2, height: 2, colour: '#cbbcff' } },
  { id: 'captain', name: 'The Captain', look: { char: 'uniform', top: '#efebe2', legs: '#16213a', hairstyle: 'short', hair: 0, beard: 'goatee', hat: 'captain', glasses: 'none', tie: 'none', shoes: 'formal', skin: 3, build: 1, height: 1, colour: '#7fe0b4' } },
  { id: 'android', name: 'The Android', look: { char: 'robot', top: '#cdd1d8', legs: '#b8bdc6', hairstyle: 'bald', hair: 0, beard: 'none', hat: 'none', glasses: 'none', tie: 'none', shoes: 'boots', skin: 0, build: 1, height: 2, colour: '#7fe0b4' } },
  { id: 'analyst', name: 'The Analyst', look: { char: 'hoodie', top: '#ff9fd0', legs: '#2e4466', hairstyle: 'long', hair: 5, beard: 'none', hat: 'capback', glasses: 'none', tie: 'none', shoes: 'trainers', skin: 5, build: 0, height: 0, colour: '#ff9fd0' } },
];
const OLD = { chairman: 0, trader: 1, strategist: 2, captain: 3, android: 4, analyst: 5 };

/** A complete, valid look from whatever was saved (old saves used one of six fixed characters). */
export function normalise(raw) {
  raw = raw && typeof raw === 'object' ? raw : {};
  const base = OLD[raw.char] != null ? { ...PRESETS[OLD[raw.char]].look, skin: raw.skin ?? 0, colour: raw.colour || PRESETS[OLD[raw.char]].look.colour, hair: raw.hair ?? PRESETS[OLD[raw.char]].look.hair } : null;
  const out = { ...PRESETS[0].look, ...(base || raw) };
  for (const [k, list] of Object.entries(OPTIONS)) if (!list.some(([v]) => v === out[k])) out[k] = PRESETS[0].look[k];
  const hex = /^#[0-9a-f]{6}$/i; ['colour', 'top', 'legs'].forEach((k) => { if (!hex.test(out[k] || '')) out[k] = PRESETS[0].look[k]; out[k] = out[k].toLowerCase(); });
  out.skin = Math.max(0, Math.min(SKINS.length - 1, out.skin | 0)); out.hair = Math.max(0, Math.min(HAIRS.length - 1, out.hair | 0));
  return out;
}
export function randomLook() {
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const l = {}; for (const [k, list] of Object.entries(OPTIONS)) l[k] = pick(list)[0];
  if (l.char === 'robot' && Math.random() < .7) l.char = 'suit';
  return normalise({ ...l, skin: Math.floor(Math.random() * SKINS.length), hair: Math.floor(Math.random() * HAIRS.length), top: pick(TOPS), legs: pick(LEGS), colour: pick(COLOURS) });
}

// ---------------------------------------------------------------- shapes and materials
const V2 = (r, y) => new THREE.Vector2(Math.max(0, r), y);
const matCache = new Map();
function mat(colour, o = {}) {
  const key = colour + JSON.stringify(o); if (matCache.has(key)) return matCache.get(key);
  const m = o.cloth
    ? new THREE.MeshPhysicalMaterial({ color: colour, roughness: o.r ?? .78, metalness: 0, sheen: .6, sheenRoughness: .55, sheenColor: new THREE.Color(colour).lerp(new THREE.Color('#ffffff'), .35) })
    : new THREE.MeshStandardMaterial({ color: colour, roughness: o.r ?? .55, metalness: o.m ?? 0, emissive: o.e ? colour : 0x000000, emissiveIntensity: o.e || 0, transparent: o.a != null, opacity: o.a ?? 1 });
  if (o.ds) m.side = THREE.DoubleSide;
  matCache.set(key, m); return m;
}
const shade = (c, k) => new THREE.Color(c).multiplyScalar(k).getStyle();
const geoCache = new Map();
function cached(key, make) { if (!geoCache.has(key)) geoCache.set(key, make()); return geoCache.get(key); }
function lathe(pts, seg = 28) { return new THREE.LatheGeometry(pts.map(([r, y]) => V2(r, y)), seg); }
function limb(r1, r2, len) {
  return cached(`limb${r1}|${r2}|${len}`, () => { const p = []; const n = 6;
    for (let i = n; i >= 0; i--) { const a = Math.PI / 2 * i / n; p.push([Math.cos(a) * r2, -len - Math.sin(a) * r2]); }
    for (let i = 0; i <= n; i++) { const a = Math.PI / 2 * i / n; p.push([Math.cos(a) * r1, Math.sin(a) * r1]); }
    return lathe(p, 20); });
}
const SPH = new THREE.SphereGeometry(1, 32, 22);
const CAP = new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, Math.PI * .56);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 28);
const BOX = new THREE.BoxGeometry(1, 1, 1);
const TOR = new THREE.TorusGeometry(1, .14, 10, 32);
const HALFRING = new THREE.TorusGeometry(1, .07, 8, 28, Math.PI);
function part(geo, m, x, y, z, parent, sx = 1, sy = sx, sz = sx) { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.castShadow = true; o.receiveShadow = true; parent.add(o); return o; }
function shape(pts, depth = .006) { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return cached('sh' + pts.join() + depth, () => new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false })); }
const TORSO = {
  jacket: [[0, .80], [.168, .80], [.176, .9], [.158, 1.03], [.168, 1.17], [.19, 1.31], [.2, 1.4], [.18, 1.46], [.11, 1.5], [.05, 1.52], [0, 1.52]],
  slim: [[0, .83], [.158, .83], [.162, .94], [.148, 1.05], [.16, 1.18], [.184, 1.31], [.196, 1.4], [.176, 1.46], [.1, 1.5], [0, 1.51]],
  coat: [[0, .46], [.235, .46], [.215, .7], [.19, .92], [.172, 1.05], [.18, 1.18], [.198, 1.31], [.208, 1.4], [.188, 1.47], [.11, 1.51], [0, 1.52]],
  hoodie: [[0, .84], [.18, .84], [.19, .92], [.178, 1.04], [.186, 1.18], [.2, 1.31], [.21, 1.4], [.19, 1.46], [.11, 1.5], [0, 1.51]],
  robot: [[0, .86], [.15, .86], [.16, .92], [.13, 1.02], [.13, 1.08], [.18, 1.2], [.205, 1.34], [.205, 1.42], [.17, 1.47], [.08, 1.5], [0, 1.5]],
};
const TORSO_OF = { threepiece: 'jacket', suit: 'jacket', uniform: 'jacket', coat: 'coat', hoodie: 'hoodie', tee: 'slim', robot: 'robot' };

// ---------------------------------------------------------------- build one character from a look
export function buildAvatar(raw) {
  const L = normalise(raw);
  const robot = L.char === 'robot', acc = L.colour, skin = SKINS[L.skin], hairC = HAIRS[L.hair];
  const chrome = mat('#c9ced6', { m: 1, r: .18 }), dark = mat('#1c1e24', { m: .6, r: .35 }), gold = mat('#c9a25a', { m: .9, r: .28 });
  const skinM = robot ? chrome : mat(skin, { r: .5 });
  const topM = robot ? mat(L.top, { m: 1, r: .2 }) : mat(L.top, { cloth: true, r: L.char === 'uniform' ? .6 : .8 });
  const legsM = robot ? mat(L.legs, { m: 1, r: .25 }) : mat(L.legs, { cloth: true });
  const shirtM = mat('#f2f0ea', { cloth: true, r: .7 }), lapelM = mat(shade(L.top, .8), { cloth: true }), accM = mat(acc, { cloth: true, r: .5 });
  const hairM = mat(hairC, { r: .7 });
  const shoeM = L.shoes === 'trainers' ? mat('#ececec', { r: .6 }) : L.shoes === 'boots' ? mat('#3a2617', { r: .45 }) : mat('#0c0b0b', { r: .25, m: .2 });
  const suited = L.char === 'threepiece' || L.char === 'suit' || L.char === 'uniform';
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const bw = [.9, 1, 1.12][L.build];
  root.scale.setScalar([.94, 1, 1.06][L.height]);

  part(SPH, legsM, 0, .9, 0, body, .152 * bw, .085, .1 * bw); // pelvis
  const legs = [-1, 1].map((s) => {
    const hip = new THREE.Group(); hip.position.set(s * .088 * bw, .9, 0); body.add(hip);
    part(limb(.082, .06, .38), legsM, 0, 0, 0, hip, bw, 1, bw);
    const knee = new THREE.Group(); knee.position.set(0, -.42, 0); hip.add(knee);
    part(limb(.058, .043, .37), legsM, 0, 0, 0, knee, bw, 1, bw);
    if (robot) { part(SPH, dark, 0, 0, 0, knee, .06); part(TOR, mat(acc, { e: 1.4 }), 0, -.2, 0, knee, .05, .05, .05).rotation.x = Math.PI / 2; }
    if (L.shoes === 'boots') part(limb(.052, .05, .1), shoeM, 0, -.33, 0, knee);
    part(cached('shoe', () => new RoundedBoxGeometry(.105, .075, .26, 3, .035)), shoeM, 0, -.44, .045, knee);
    part(BOX, mat(L.shoes === 'trainers' ? '#ffffff' : '#0a0a0a', { r: .9 }), 0, -.476, .045, knee, .107, .014, .262);
    if (L.shoes === 'trainers') part(BOX, mat(acc, { r: .5 }), s * .054, -.435, .04, knee, .004, .03, .16);
    return { hip, knee };
  });

  // torso and outfit
  const tz = .64, prof = TORSO_OF[L.char];
  part(cached('t' + prof, () => lathe(TORSO[prof])), topM, 0, 0, 0, body, bw, 1, tz * bw);
  const front = (r) => (r * tz + .002) * bw;
  const wide = (x) => x * bw;
  if (L.char === 'coat') { part(cached('tslim', () => lathe(TORSO.slim)), mat('#101013', { cloth: true }), 0, .02, .005, body, .97 * bw, 1, .62 * bw); part(CYL, mat('#101013', { cloth: true }), 0, 1.53, 0, body, .068, .07, .066);
    [-1, 1].forEach((s) => { const l = part(shape([[0, 0], [.05, 0], [.02, -.5], [0, -.5]], .01), lapelM, wide(s * .06), 1.47, front(.21), body); if (s > 0) l.scale.x = -1; l.rotation.z = s * .12; }); }
  if (L.char === 'threepiece' || L.char === 'suit') {
    part(shape([[-.07, 1.47], [.07, 1.47], [0, 1.25]]), L.char === 'threepiece' ? mat(shade(L.top, 1.5), { cloth: true }) : shirtM, 0, 0, front(.2) - .006, body);
    if (L.char === 'threepiece') part(shape([[-.045, 1.47], [.045, 1.47], [0, 1.36]]), shirtM, 0, 0, front(.2) - .001, body);
    [-1, 1].forEach((s) => { const l = part(shape([[0, 0], [.03, 0], [.012, -.24], [-.004, -.24]], .008), lapelM, wide(s * .072), 1.47, front(.2) - .002, body); l.rotation.z = s * .3; if (s > 0) l.scale.x = -1; });
    [1.2, 1.12].forEach((y) => part(SPH, dark, 0, y, front(.165) + .006, body, .01));
    part(shape([[-.03, 0], [.03, 0], [.02, .03], [0, .018], [-.02, .03]]), mat(acc, { r: .4 }), wide(-.11), 1.33, front(.2) + .004, body);
  }
  if (L.char === 'uniform') {
    part(BOX, topM, 0, 1.3, front(.2), body, .2, .34, .01);
    [-1, 1].forEach((s) => { for (let k = 0; k < 3; k++) part(SPH, gold, s * .055, 1.36 - k * .085, front(.2) + .01, body, .011); });
    [-1, 1].forEach((s) => { part(cached('ep', () => new RoundedBoxGeometry(.11, .02, .1, 2, .008)), gold, wide(s * .19), 1.455, 0, body).rotation.z = -s * .25; for (let k = 0; k < 5; k++) part(CYL, gold, wide(s * (.15 + k * .018)), 1.43, .05 - k * .008, body, .004, .04, .004); });
    part(shape([[-.045, 1.5], [.045, 1.5], [0, 1.43]]), shirtM, 0, 0, front(.19), body);
    part(BOX, accM, wide(-.12), 1.36, front(.2) + .004, body, .06, .025, .006); part(BOX, gold, wide(-.12), 1.395, front(.2) + .004, body, .06, .01, .006);
  }
  if (L.char === 'hoodie') {
    part(cached('hood', () => new THREE.SphereGeometry(1, 28, 18, 0, Math.PI * 2, Math.PI * .25, Math.PI * .5)), mat(L.top, { cloth: true, ds: true }), 0, 1.47, -.085, body, .13 * bw, .1, .09).rotation.x = -.5;
    [-1, 1].forEach((s) => part(CYL, mat('#f2f2f2', { r: .5 }), s * .04, 1.36, front(.2) + .01, body, .005, .15, .005));
    part(BOX, mat(shade(L.top, .8), { cloth: true }), 0, 1.07, front(.17) + .002, body, .2 * bw, .09, .01);
    part(CYL, mat(shade(L.top, .85), { cloth: true }), 0, .86, 0, body, .18 * bw, .04, .115 * bw);
  }
  if (L.char === 'tee') { part(CYL, topM, 0, 1.5, 0, body, .07, .03, .066); part(SPH, mat(acc, { cloth: true }), wide(-.1), 1.33, front(.19), body, .025, .025, .004); }
  if (robot) {
    part(CYL, dark, 0, 1.05, 0, body, .135, .07, .085);
    part(CYL, mat(acc, { e: 2.4 }), 0, 1.3, front(.2) + .004, body, .045, .012, .045).rotation.x = Math.PI / 2;
    part(TOR, mat(acc, { e: 1.2 }), 0, 1.3, front(.2) + .004, body, .06, .06, .06);
    [-1, 1].forEach((s) => part(BOX, dark, wide(s * .1), 1.2, front(.18), body, .005, .16, .01));
  }
  if (!robot && L.char !== 'hoodie' && L.char !== 'coat' && L.tie !== 'none' && (L.char === 'threepiece' || L.char === 'suit' || L.char === 'tee' || L.char === 'uniform')) {
    const z = L.char === 'tee' ? front(.19) + .004 : front(.2);
    if (L.tie === 'tie') { part(shape([[-.017, 1.445], [.017, 1.445], [.022, 1.27], [0, 1.24], [-.022, 1.27]], .01), mat(acc, { r: .35, m: .1 }), 0, 0, z, body); part(SPH, mat(acc, { r: .35 }), 0, 1.448, z + .006, body, .02, .016, .012); }
    else [-1, 1].forEach((s) => part(SPH, mat(acc, { r: .35 }), s * .022, 1.45, z + .008, body, .024, .014, .01));
  }

  // arms
  const sleeve = L.char === 'tee' ? .14 : 1;
  const arms = [-1, 1].map((s) => {
    const sh = new THREE.Group(); sh.position.set(wide(s * .205), 1.415, 0); sh.rotation.z = s * .07; body.add(sh);
    part(SPH, topM, 0, -.005, 0, sh, .06 * bw, .058, .06 * bw);
    if (sleeve < 1) { part(limb(.058, .054, .1), topM, 0, -.01, 0, sh, bw, 1, bw); part(limb(.05, .046, .27), skinM, 0, -.01, 0, sh, bw, 1, bw); }
    else part(limb(.056, .046, .27), topM, 0, -.01, 0, sh, bw, 1, bw);
    const el = new THREE.Group(); el.position.set(0, -.3, 0); sh.add(el);
    part(limb(.046, .037, .24), sleeve < 1 ? skinM : topM, 0, 0, 0, el, bw, 1, bw);
    if (robot) part(SPH, dark, 0, 0, 0, el, .052);
    if (suited || L.char === 'coat') part(CYL, shirtM, 0, -.245, 0, el, .039, .02, .039);
    if (L.char === 'uniform') part(CYL, gold, 0, -.215, 0, el, .049, .012, .049);
    if (s < 0 && !robot) part(CYL, mat(acc, { m: .7, r: .3 }), 0, -.232, 0, el, .04, .012, .04); // watch strap in your colour
    const hand = new THREE.Group(); hand.position.set(0, -.27, 0); el.add(hand);
    part(SPH, skinM, 0, -.035, 0, hand, .034, .055, .021); part(SPH, skinM, 0, -.02, .022, hand, .012, .03, .012).rotation.x = .5;
    return { sh, el };
  });

  // neck and head
  part(limb(.05, .052, .08), skinM, 0, 1.6, 0, body);
  if (suited) part(CYL, shirtM, 0, 1.525, 0, body, .066, .05, .062);
  const head = new THREE.Group(); head.position.set(0, 1.685, 0); head.scale.setScalar(1.1); body.add(head);
  if (robot) {
    part(SPH, chrome, 0, .005, 0, head, .108, .125, .115);
    part(cached('visor', () => new THREE.SphereGeometry(1, 32, 8, -Math.PI * .38, Math.PI * .76, Math.PI * .42, Math.PI * .14)), mat(acc, { e: 2.6, ds: true }), 0, .01, 0, head, .112, .128, .119);
    [-1, 1].forEach((s) => part(CYL, dark, s * .11, 0, 0, head, .03, .02, .03).rotation.z = Math.PI / 2);
    part(CYL, chrome, 0, .14, -.02, head, .004, .05, .004); part(SPH, mat(acc, { e: 2 }), 0, .17, -.02, head, .012);
  } else {
    part(SPH, skinM, 0, .008, 0, head, .1, .118, .108);
    part(SPH, skinM, 0, -.036, .008, head, .078, .07, .082);
    [-1, 1].forEach((s) => {
      part(SPH, mat('#f6f3ee', { r: .3 }), s * .036, .006, .088, head, .016, .011, .01);
      part(SPH, mat(['#3b2416', '#2a3b52', '#2f4a2c'][L.skin % 3], { r: .2 }), s * .036, .006, .097, head, .0085);
      part(SPH, mat('#050505', { r: .1 }), s * .036, .006, .1035, head, .0042);
      part(BOX, hairM, s * .037, .03, .097, head, .034, .007, .01).rotation.z = -s * .12;
      part(SPH, skinM, s * .1, -.002, -.004, head, .013, .028, .02);
    });
    part(SPH, skinM, 0, -.018, .104, head, .015, .024, .018);
    part(SPH, mat(shade(skin, .7), { r: .45 }), 0, -.052, .093, head, .022, .006, .008);
    // facial hair
    if (L.beard === 'stubble') part(SPH, mat(hairC, { r: .9, a: .35 }), 0, -.04, .012, head, .081, .072, .085);
    if (L.beard === 'beard') { part(SPH, hairM, 0, -.05, .01, head, .084, .075, .088); part(SPH, mat(shade(skin, .7), { r: .45 }), 0, -.052, .099, head, .022, .006, .006); }
    if (L.beard === 'goatee') part(SPH, hairM, 0, -.086, .07, head, .026, .028, .022);
    if (L.beard === 'beard' || L.beard === 'goatee' || L.beard === 'moustache') part(cached('stache', () => new RoundedBoxGeometry(1, 1, 1, 2, .3)), hairM, 0, -.039, .1, head, .044, .01, .014);
    // hair: hats sit over a short cut
    const hatted = L.hat === 'cap' || L.hat === 'capback' || L.hat === 'beanie' || L.hat === 'captain';
    const cap = (sx, sy, sz, rx, y = .014, z = -.006) => { const h = part(CAP, hairM, 0, y, z, head, sx, sy, sz); h.rotation.x = rx; return h; };
    const style = hatted && (L.hairstyle === 'afro' || L.hairstyle === 'bun' || L.hairstyle === 'quiff' || L.hairstyle === 'slick') ? 'short' : L.hairstyle;
    if (style === 'buzz') cap(.102, .11, .11, -.3);
    if (style === 'short') { cap(.106, .114, .114, -.3); if (!hatted) part(SPH, hairM, .015, .085, .05, head, .07, .025, .05); }
    if (style === 'slick') { cap(.106, .118, .114, -.5); part(SPH, hairM, 0, .045, -.03, head, .103, .09, .1); part(SPH, hairM, -.025, .088, .04, head, .078, .03, .055).rotation.z = .2; }
    if (style === 'quiff') { cap(.106, .116, .114, -.34); part(SPH, hairM, 0, .07, .02, head, .1, .06, .1); part(SPH, hairM, .02, .1, .06, head, .07, .04, .05); }
    if (style === 'long') { cap(.108, .118, .116, -.3); part(SPH, hairM, 0, -.06, -.05, head, .108, .16, .075); [-1, 1].forEach((s) => part(SPH, hairM, s * .088, -.03, -.005, head, .03, .1, .06)); }
    if (style === 'bun') { cap(.106, .116, .114, -.3); part(SPH, hairM, 0, .1, -.07, head, .045); }
    if (style === 'afro') { part(SPH, hairM, 0, .06, -.045, head, .14, .13, .125); [-1, 1].forEach((sd) => part(SPH, hairM, sd * .085, .0, -.03, head, .05, .08, .07)); }
  }
  // hats
  if (L.hat === 'cap' || L.hat === 'capback') {
    const back = L.hat === 'capback';
    part(CAP, mat(shade(L.top, 1), { cloth: true }), 0, .03, -.004, head, .112, .1, .118).rotation.x = -.15;
    part(cached('brim', () => new THREE.CylinderGeometry(1, 1, 1, 24, 1, false, -Math.PI / 2.4, Math.PI / 1.2)), mat(shade(L.top, 1), { cloth: true, ds: true }), 0, .045, back ? -.06 : .06, head, .1, .008, .12).rotation.set(back ? -.15 : .15, back ? Math.PI : 0, 0);
    part(SPH, mat(acc, { r: .4 }), 0, .132, -.004, head, .012);
  }
  if (L.hat === 'beanie') { const b = part(CAP, mat(acc, { cloth: true }), 0, .02, -.004, head, .116, .13, .122); b.rotation.x = -.2; part(CYL, mat(shade(acc, .8), { cloth: true }), 0, .035, -.004, head, .118, .03, .124); }
  if (L.hat === 'captain') {
    part(CYL, mat('#141c33', { cloth: true }), 0, .1, -.008, head, .125, .06, .13); part(CYL, mat('#ffffff', { r: .5 }), 0, .135, -.008, head, .13, .012, .135);
    part(CYL, gold, 0, .078, -.008, head, .127, .016, .132); part(SPH, gold, 0, .1, .118, head, .018, .018, .006);
    part(cached('visor2', () => new THREE.CylinderGeometry(1, 1, 1, 24, 1, false, -Math.PI / 3.2, Math.PI / 1.6)), mat('#0b0b0d', { r: .2, m: .3, ds: true }), 0, .075, .035, head, .115, .006, .1).rotation.x = .3;
  }
  if (L.hat === 'headset') {
    part(HALFRING, dark, 0, 0, -.01, head, .114, .125, .12); [-1, 1].forEach((s) => part(CYL, dark, s * .112, -.005, 0, head, .03, .02, .03).rotation.z = Math.PI / 2);
    const mic = part(CYL, dark, -.09, -.045, .06, head, .004, .1, .004); mic.rotation.x = 1.2; mic.rotation.z = .55; part(SPH, mat(acc, { e: .8 }), -.05, -.06, .1, head, .012);
  }
  if (L.char === 'hoodie' && L.hat !== 'headset') { const hp = part(HALFRING, dark, 0, 1.53, -.01, body, .085, .07, .085); hp.rotation.x = Math.PI / 2 + .35; hp.rotation.z = Math.PI; [-1, 1].forEach((s) => part(CYL, mat('#26272d', { m: .3, r: .4 }), s * .085, 1.53, .02, body, .032, .022, .032).rotation.z = Math.PI / 2); }
  // glasses
  if (!robot && L.glasses !== 'none') {
    const fr = mat(L.glasses === 'shades' ? '#0d0d0f' : '#121212', { m: .6, r: .3 });
    [-1, 1].forEach((s) => {
      if (L.glasses === 'round') part(TOR, fr, s * .036, .006, .108, head, .022, .018, .02);
      if (L.glasses === 'square') { const g = part(cached('sq', () => new THREE.TorusGeometry(1, .12, 4, 4)), fr, s * .036, .006, .108, head, .028, .022, .02); g.rotation.z = Math.PI / 4; }
      if (L.glasses === 'shades') part(cached('lens', () => new RoundedBoxGeometry(1, 1, 1, 2, .25)), mat('#08080a', { m: .8, r: .1 }), s * .037, .006, .108, head, .036, .024, .006);
      part(BOX, fr, s * .075, .01, .06, head, .004, .004, .08);
    });
    part(BOX, fr, 0, .01, .108, head, .016, .003, .003);
  }

  root.userData = { legs, arms, body, head, phase: Math.random() * 6 };
  return root;
}

// pose: 'stand' | 'walk' | 'sit'
export function pose(av, kind, t) {
  const { legs, arms, body, head } = av.userData; const ph = av.userData.phase, w = t * 6.5 + ph, sw = kind === 'walk' ? Math.sin(w) * .5 : 0;
  head.rotation.y = kind === 'walk' ? 0 : Math.sin(t * .4 + ph) * .25; head.rotation.x = kind === 'sit' ? .08 : Math.sin(t * .7 + ph) * .03;
  if (kind === 'sit') {
    body.position.y = -.4; legs.forEach((l) => { l.hip.rotation.x = -Math.PI / 2; l.knee.rotation.x = Math.PI / 2; });
    arms.forEach((a, i) => { a.sh.rotation.x = -.45; a.el.rotation.x = -1.05; a.sh.rotation.z = (i ? 1 : -1) * .14; });
    return;
  }
  body.position.y = kind === 'walk' ? Math.abs(Math.cos(w)) * .025 : Math.sin(t * 1.4 + ph) * .004;
  legs[0].hip.rotation.x = sw; legs[1].hip.rotation.x = -sw; legs.forEach((l) => { l.knee.rotation.x = kind === 'walk' ? Math.max(0, -l.hip.rotation.x) * 1.1 + .05 : .02; });
  arms[0].sh.rotation.x = -sw * .65; arms[1].sh.rotation.x = sw * .65; arms.forEach((a, i) => { a.el.rotation.x = kind === 'walk' ? -.25 : -.08; a.sh.rotation.z = (i ? 1 : -1) * .07; });
}

// ---------------------------------------------------------------- the customiser
const TABS = [
  ['presets', 'Start from'], ['body', 'Body'], ['hair', 'Face and hair'], ['outfit', 'Outfit'], ['extras', 'Extras'],
];
/** Fills `card` with the customiser. el(tag, cls, text) builds elements. onSave(look) is called on save. */
export function customiser(card, el, start, opts) {
  const cur = normalise(start || PRESETS[0].look);
  const wrap = el('div', 'pk-wrap'); card.append(wrap);
  const stage = el('div', 'pk-stage'); const cv = document.createElement('canvas'); cv.width = 520; cv.height = 640; stage.append(cv);
  const dice = el('button', 'pk-mini', '⚄ Surprise me'); dice.type = 'button'; stage.append(dice); wrap.append(stage);
  stage.append(el('small', 'pk-drag', 'Drag to turn'));
  const side = el('div', 'pk-side'); wrap.append(side);
  const tabs = el('div', 'pk-tabs'); tabs.setAttribute('role', 'tablist'); side.append(tabs);
  const pane = el('div', 'pk-pane'); side.append(pane);
  let tab = start ? 'outfit' : 'presets';
  TABS.forEach(([k, label]) => { const b = el('button', 'pk-tab', label); b.type = 'button'; b.setAttribute('role', 'tab'); b.dataset.k = k; b.addEventListener('click', () => { tab = k; render(); }); tabs.append(b); });
  const chips = (title, key, list) => { pane.append(el('p', 'pk-lab', title)); const row = el('div', 'pk-chips'); list.forEach(([v, label]) => { const b = el('button', 'pk-chip' + (cur[key] === v ? ' on' : ''), label); b.type = 'button'; b.addEventListener('click', () => { cur[key] = v; changed(); }); row.append(b); }); pane.append(row); };
  const swatches = (title, key, list, isIndex) => { pane.append(el('p', 'pk-lab', title)); const row = el('div', 'pk-sw'); list.forEach((c, i) => { const v = isIndex ? i : c; const b = el('button', 'pk-dot' + (cur[key] === v ? ' on' : '')); b.type = 'button'; b.style.background = c; b.setAttribute('aria-label', title + ' ' + (i + 1)); b.addEventListener('click', () => { cur[key] = v; changed(); }); row.append(b); });
    if (!isIndex) { const own = el('label', 'pk-own'); own.title = 'Any colour'; const inp = document.createElement('input'); inp.type = 'color'; inp.value = cur[key]; inp.setAttribute('aria-label', title + ': any colour'); inp.addEventListener('input', () => { cur[key] = inp.value.toLowerCase(); changed(true); }); own.append(inp, el('span', null, '+')); row.append(own); }
    pane.append(row); };
  function render() {
    tabs.querySelectorAll('.pk-tab').forEach((b) => { const on = b.dataset.k === tab; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
    pane.textContent = ''; const robot = cur.char === 'robot';
    if (tab === 'presets') {
      pane.append(el('p', 'pk-lab', 'Pick a look to start from, then change anything in the other tabs'));
      const g = el('div', 'pk-grid'); PRESETS.forEach((p) => { const b = el('button', 'pk-ch'); b.type = 'button'; b.append(el('b', null, p.name), el('small', null, OPTIONS.char.find(([v]) => v === p.look.char)[1])); b.addEventListener('click', () => { Object.assign(cur, p.look); tab = 'outfit'; changed(); }); g.append(b); }); pane.append(g);
    }
    if (tab === 'body') { chips('Build', 'build', OPTIONS.build); chips('Height', 'height', OPTIONS.height); if (!robot) swatches('Skin tone', 'skin', SKINS, true); else pane.append(el('p', 'pk-note', 'The Android has a chrome body. Pick another outfit to show skin.')); }
    if (tab === 'hair') { if (robot) { pane.append(el('p', 'pk-note', 'The Android has no hair or face to style. Pick another outfit first.')); return; } chips('Hairstyle', 'hairstyle', OPTIONS.hairstyle); swatches('Hair colour', 'hair', HAIRS, true); chips('Facial hair', 'beard', OPTIONS.beard); chips('Glasses', 'glasses', OPTIONS.glasses); }
    if (tab === 'outfit') { chips('Outfit', 'char', OPTIONS.char); swatches(robot ? 'Body colour' : 'Top colour', 'top', TOPS); swatches(robot ? 'Leg colour' : 'Trousers', 'legs', LEGS); chips('Shoes', 'shoes', OPTIONS.shoes); }
    if (tab === 'extras') { chips('Hat', 'hat', OPTIONS.hat); chips('Tie', 'tie', OPTIONS.tie); swatches('Your colour (tie, details, name tag)', 'colour', COLOURS); }
  }
  // live preview, drag to turn
  const r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); r.setPixelRatio(Math.min(2, devicePixelRatio)); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping;
  const sc = new THREE.Scene(); if (opts && opts.envFor) sc.environment = opts.envFor(r);
  sc.add(new THREE.HemisphereLight(0xfff3dd, 0x202028, 1.4)); const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(2, 4, 3); sc.add(key); const rim = new THREE.DirectionalLight(0xc9a25a, 2.2); rim.position.set(-3, 2, -3); sc.add(rim);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(.55, .6, .05, 48), new THREE.MeshStandardMaterial({ color: 0x15151a, metalness: .6, roughness: .3 })); disc.position.y = -.025; sc.add(disc);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.58, .008, 8, 64), new THREE.MeshBasicMaterial({ color: 0xc9a25a })); ring.rotation.x = Math.PI / 2; sc.add(ring);
  const pc = new THREE.PerspectiveCamera(30, cv.width / cv.height, .1, 20);
  let av = null, raf = 0, yaw = .35, spin = true, drag = null; const clock = new THREE.Clock(); const aim = new THREE.Vector3(0, 1.02, 0);
  cv.addEventListener('pointerdown', (e) => { drag = e.clientX; spin = false; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', (e) => { if (drag == null) return; yaw += (e.clientX - drag) * .012; drag = e.clientX; });
  cv.addEventListener('pointerup', () => { drag = null; });
  function changed(keepPane) { if (av) sc.remove(av); av = buildAvatar(cur); sc.add(av); ring.material.color.set(cur.colour); if (!keepPane) render(); }
  dice.addEventListener('click', () => { Object.assign(cur, randomLook()); changed(); });
  function frame() { raf = requestAnimationFrame(frame); const t = clock.getElapsedTime(); const zoomFace = tab === 'hair', hs = [.94, 1, 1.06][cur.height];
    if (zoomFace && drag == null) { const goal = Math.round((yaw - .35) / (Math.PI * 2)) * Math.PI * 2 + .35; yaw += (goal - yaw) * .08; } else if (spin) yaw += .004;
    if (av) { av.rotation.y = yaw; pose(av, 'stand', t); }
    pc.position.lerp(new THREE.Vector3(0, zoomFace ? 1.74 * hs : 1.15, zoomFace ? 2.0 : 4.5), .12); aim.lerp(new THREE.Vector3(0, zoomFace ? 1.7 * hs : .96, 0), .12); pc.lookAt(aim); r.render(sc, pc); }
  changed(); frame();
  return { look: () => normalise(cur), stop: () => { cancelAnimationFrame(raf); r.dispose(); } };
}
