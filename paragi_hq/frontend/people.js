// People in the Palace: pick your character, see the other admins walking about, take a seat at the meeting table
// together and talk in the table chat. Positions go to the server about once a second (/hq/api/presence); nothing
// here touches money, bots or settings.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export const CHARACTERS = [
  { id: 'chairman', name: 'The Chairman', sub: 'Three-piece suit, tie in your colour' },
  { id: 'trader', name: 'The Trader', sub: 'Navy suit, glasses and a headset' },
  { id: 'strategist', name: 'The Strategist', sub: 'Long coat, roll-neck, silver hair' },
  { id: 'captain', name: 'The Captain', sub: 'White jacket, gold epaulettes, cap' },
  { id: 'android', name: 'The Android', sub: 'Chrome body, glowing visor' },
  { id: 'analyst', name: 'The Analyst', sub: 'Hoodie, cap and headphones' },
];
export const SKINS = ['#f1c9a5', '#d9a47c', '#b97a50', '#8a5636', '#5a3825'];
export const COLOURS = ['#c9a25a', '#d9dde6', '#7fe0b4', '#8fb4ff', '#ff7a7a', '#cbbcff', '#f1cd86', '#ff9fd0'];

// ---------------------------------------------------------------- the characters: tailored figures built from smooth shapes
export const HAIRS = ['#17110d', '#3a2716', '#6b4423', '#b98a4e', '#cfd2d8', '#7a2a1c'];
const V2 = (r, y) => new THREE.Vector2(Math.max(0, r), y);
const matCache = new Map();
function mat(colour, o = {}) {
  const key = colour + JSON.stringify(o); if (matCache.has(key)) return matCache.get(key);
  const m = o.cloth
    ? new THREE.MeshPhysicalMaterial({ color: colour, roughness: o.r ?? .78, metalness: 0, sheen: .6, sheenRoughness: .55, sheenColor: new THREE.Color(colour).lerp(new THREE.Color('#ffffff'), .35) })
    : new THREE.MeshStandardMaterial({ color: colour, roughness: o.r ?? .55, metalness: o.m ?? 0, emissive: o.e ? colour : 0x000000, emissiveIntensity: o.e || 0 });
  if (o.ds) m.side = THREE.DoubleSide;
  matCache.set(key, m); return m;
}
const geoCache = new Map();
function cached(key, make) { if (!geoCache.has(key)) geoCache.set(key, make()); return geoCache.get(key); }
function lathe(pts, seg = 28) { return new THREE.LatheGeometry(pts.map(([r, y]) => V2(r, y)), seg); }
// a rounded, tapered limb hanging down from y = 0 to y = -len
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
function part(geo, m, x, y, z, parent, sx = 1, sy = sx, sz = sx) { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.castShadow = true; o.receiveShadow = true; parent.add(o); return o; }
function shape(pts, depth = .006) { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false }); }
// torso profiles (radius, height), flattened front to back by the mesh scale
const TORSO = {
  jacket: [[0, .80], [.168, .80], [.176, .9], [.158, 1.03], [.168, 1.17], [.19, 1.31], [.2, 1.4], [.18, 1.46], [.11, 1.5], [.05, 1.52], [0, 1.52]],
  slim: [[0, .86], [.158, .86], [.162, .94], [.148, 1.05], [.16, 1.18], [.184, 1.31], [.198, 1.4], [.176, 1.46], [.1, 1.5], [0, 1.51]],
  coat: [[0, .46], [.235, .46], [.215, .7], [.19, .92], [.172, 1.05], [.18, 1.18], [.198, 1.31], [.212, 1.4], [.19, 1.47], [.11, 1.51], [0, 1.52]],
  hoodie: [[0, .84], [.18, .84], [.19, .92], [.178, 1.04], [.186, 1.18], [.2, 1.31], [.212, 1.4], [.19, 1.46], [.11, 1.5], [0, 1.51]],
  robot: [[0, .86], [.15, .86], [.16, .92], [.13, 1.02], [.13, 1.08], [.18, 1.2], [.205, 1.34], [.205, 1.42], [.17, 1.47], [.08, 1.5], [0, 1.5]],
};

export function buildAvatar(look) {
  const id = look.char || 'chairman', acc = look.colour || '#c9a25a', skin = SKINS[look.skin || 0] || SKINS[0], hairC = HAIRS[look.hair ?? 0] || HAIRS[0];
  const robot = id === 'android';
  const P = {
    chairman: { top: '#16161b', legs: '#16161b', shirt: '#f2f0ea', shoe: '#0c0b0b', torso: 'jacket' },
    trader: { top: '#1c2a4a', legs: '#1c2a4a', shirt: '#d6e4f5', shoe: '#3a2213', torso: 'jacket' },
    strategist: { top: '#2c2d33', legs: '#18181c', shirt: '#101013', shoe: '#0c0b0b', torso: 'coat' },
    captain: { top: '#efebe2', legs: '#161e33', shirt: '#ffffff', shoe: '#0c0b0b', torso: 'jacket' },
    android: { top: '#cdd1d8', legs: '#b8bdc6', shirt: '#cdd1d8', shoe: '#2c2f36', torso: 'robot' },
    analyst: { top: acc, legs: '#2e4466', shirt: acc, shoe: '#ececec', torso: 'hoodie' },
  }[id];
  const chrome = mat('#c9ced6', { m: 1, r: .18 }), dark = mat('#1c1e24', { m: .6, r: .35 });
  const skinM = robot ? chrome : mat(skin, { r: .5 });
  const topM = robot ? chrome : mat(P.top, { cloth: true, r: id === 'captain' ? .6 : .8 });
  const legsM = robot ? mat(P.legs, { m: 1, r: .25 }) : mat(P.legs, { cloth: true });
  const shirtM = mat(P.shirt, { cloth: true, r: .7 }), shoeM = mat(P.shoe, { r: id === 'analyst' ? .6 : .25, m: id === 'analyst' ? 0 : .2 });
  const gold = mat('#c9a25a', { m: .9, r: .28 }), accM = mat(acc, { cloth: true, r: .6 }), lapelM = robot ? chrome : mat(new THREE.Color(P.top).multiplyScalar(.82).getStyle(), { cloth: true });
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);

  part(SPH, legsM, 0, .9, 0, body, .165, .1, .11); // pelvis
  // legs: hip -> thigh -> knee -> shin -> shoe
  const legs = [-1, 1].map((s) => {
    const hip = new THREE.Group(); hip.position.set(s * .088, .9, 0); body.add(hip);
    part(limb(.082, .06, .38), legsM, 0, 0, 0, hip);
    const knee = new THREE.Group(); knee.position.set(0, -.42, 0); hip.add(knee);
    part(limb(.058, .043, .37), legsM, 0, 0, 0, knee);
    if (robot) { part(SPH, dark, 0, 0, 0, knee, .06); part(TOR, mat(acc, { e: 1.4 }), 0, -.2, 0, knee, .05, .05, .05).rotation.x = Math.PI / 2; }
    const shoe = cached('shoe', () => new RoundedBoxGeometry(.105, .075, .26, 3, .035));
    part(shoe, shoeM, 0, -.44, .045, knee); part(BOX, mat('#0a0a0a', { r: .9 }), 0, -.476, .045, knee, .107, .012, .262);
    if (id === 'analyst') part(BOX, mat(acc, { r: .5 }), s * .054, -.435, .04, knee, .004, .03, .16);
    return { hip, knee };
  });

  // torso
  const tz = .64;
  part(cached('t' + P.torso, () => lathe(TORSO[P.torso])), topM, 0, 0, 0, body, 1, 1, tz);
  if (P.torso === 'coat') part(cached('t-slim', () => lathe(TORSO.slim)), mat('#101013', { cloth: true }), 0, .02, .005, body, .97, 1, .62);
  const front = (r) => r * tz + .002; // front surface depth for a radius
  if (id === 'chairman' || id === 'trader' || id === 'captain') {
    // shirt in the jacket's V, lapels and buttons
    const v = part(shape([[-.07, 1.47], [.07, 1.47], [0, 1.25]]), id === 'chairman' ? mat('#2a2a30', { cloth: true }) : shirtM, 0, 0, front(.2) - .006, body);
    if (id === 'chairman') { part(shape([[-.045, 1.47], [.045, 1.47], [0, 1.36]]), shirtM, 0, 0, front(.2) - .001, body); }
    if (id !== 'captain') [-1, 1].forEach((s) => { const l = part(shape([[0, 0], [.03, 0], [.012, -.24], [-.004, -.24]], .008), lapelM, s * .072, 1.47, front(.2) - .002, body); l.rotation.z = s * .3; if (s > 0) l.scale.x = -1; });
    if (id === 'captain') {
      part(BOX, topM, 0, 1.3, front(.2), body, .2, .34, .01);
      [-1, 1].forEach((s) => { for (let k = 0; k < 3; k++) part(SPH, gold, s * .055, 1.36 - k * .085, front(.2) + .01, body, .011); });
      [-1, 1].forEach((s) => { part(cached('ep', () => new RoundedBoxGeometry(.11, .02, .1, 2, .008)), gold, s * .19, 1.455, 0, body).rotation.z = -s * .25; for (let k = 0; k < 5; k++) part(CYL, gold, s * (.15 + k * .018), 1.43, .05 - k * .008, body, .004, .04, .004); });
      part(shape([[-.045, 1.5], [.045, 1.5], [0, 1.43]]), shirtM, 0, 0, front(.19), body);
      part(BOX, accM, -.12, 1.36, front(.2) + .004, body, .06, .025, .006); part(BOX, gold, -.12, 1.395, front(.2) + .004, body, .06, .01, .006);
    } else {
      [1.2, 1.12].forEach((y) => part(SPH, dark, 0, y, front(.165) + .006, body, .01));
      part(BOX, mat(P.top, { cloth: true }), -.11, 1.33, front(.2) + .002, body, .07, .006, .01); // breast pocket
    }
    if (id === 'chairman') {
      part(shape([[-.017, 1.445], [.017, 1.445], [.022, 1.27], [0, 1.24], [-.022, 1.27]], .01), mat(acc, { r: .35, m: .1 }), 0, 0, front(.2) - .0, body);
      part(SPH, mat(acc, { r: .35 }), 0, 1.448, front(.2) + .006, body, .02, .016, .012);
      part(shape([[-.03, 0], [.03, 0], [.02, .03], [0, .018], [-.02, .03]]), mat(acc, { r: .4 }), -.11, 1.33, front(.2) + .004, body);
    }
    if (id === 'trader') part(shape([[-.04, 1.47], [.04, 1.47], [0, 1.41]]), mat('#ffffff', { cloth: true }), 0, 0, front(.2), body);
  }
  if (id === 'strategist') {
    [-1, 1].forEach((s) => { const l = part(shape([[0, 0], [.05, 0], [.02, -.5], [0, -.5]], .01), lapelM, s * .06, 1.47, front(.21), body); if (s > 0) l.scale.x = -1; l.rotation.z = s * .12; });
    part(CYL, mat('#101013', { cloth: true }), 0, 1.53, 0, body, .068, .07, .066); // roll-neck
    part(SPH, mat(acc, { m: .8, r: .3 }), -.13, 1.36, front(.21) + .006, body, .014);
  }
  if (id === 'analyst') {
    part(cached('hood', () => new THREE.SphereGeometry(1, 28, 18, 0, Math.PI * 2, Math.PI * .25, Math.PI * .5)), mat(acc, { cloth: true, ds: true }), 0, 1.47, -.085, body, .13, .1, .09).rotation.x = -.5;
    [-1, 1].forEach((s) => part(CYL, mat('#f2f2f2', { r: .5 }), s * .04, 1.36, front(.2) + .01, body, .005, .15, .005));
    part(BOX, mat(new THREE.Color(acc).multiplyScalar(.8).getStyle(), { cloth: true }), 0, 1.07, front(.17) + .002, body, .2, .09, .01); // pocket
    const hp = part(cached('halfring', () => new THREE.TorusGeometry(1, .07, 8, 28, Math.PI)), dark, 0, 1.53, -.01, body, .085, .07, .085); hp.rotation.x = Math.PI / 2 + .35; hp.rotation.z = Math.PI;
    [-1, 1].forEach((s) => part(CYL, mat('#26272d', { m: .3, r: .4 }), s * .085, 1.53, .02, body, .032, .022, .032).rotation.z = Math.PI / 2);
  }
  if (robot) {
    part(CYL, dark, 0, 1.05, 0, body, .135, .07, .085);
    part(CYL, mat(acc, { e: 2.4 }), 0, 1.3, front(.2) + .004, body, .045, .012, .045).rotation.x = Math.PI / 2;
    part(TOR, mat(acc, { e: 1.2 }), 0, 1.3, front(.2) + .004, body, .06, .06, .06);
    [-1, 1].forEach((s) => part(BOX, dark, s * .1, 1.2, front(.18), body, .005, .16, .01));
  }
  // belt line under jackets that stop at the hips
  if (id === 'analyst') part(CYL, mat(new THREE.Color(acc).multiplyScalar(.85).getStyle(), { cloth: true }), 0, .86, 0, body, .18, .04, .115);

  // arms: shoulder -> upper arm -> elbow -> forearm -> hand
  const arms = [-1, 1].map((s) => {
    const sh = new THREE.Group(); sh.position.set(s * .205, 1.415, 0); sh.rotation.z = s * .07; body.add(sh);
    part(SPH, topM, 0, -.005, 0, sh, .06, .058, .06);
    part(limb(.056, .046, .27), topM, 0, -.01, 0, sh);
    const el = new THREE.Group(); el.position.set(0, -.3, 0); sh.add(el);
    part(limb(.046, .037, .24), topM, 0, 0, 0, el);
    if (robot) part(SPH, dark, 0, 0, 0, el, .052);
    if (!robot && id !== 'analyst') part(CYL, shirtM, 0, -.245, 0, el, .039, .02, .039);
    if (id === 'captain') part(CYL, gold, 0, -.215, 0, el, .049, .012, .049);
    const hand = new THREE.Group(); hand.position.set(0, -.27, 0); el.add(hand);
    part(SPH, skinM, 0, -.035, 0, hand, .034, .055, .021); part(SPH, skinM, -s * -.0, -.02, .022, hand, .012, .03, .012).rotation.x = .5;
    if (id === 'trader' && s < 0) part(CYL, gold, 0, -.222, 0, el, .041, .014, .041);
    return { sh, el };
  });

  // neck and head
  part(limb(.05, .052, .08), skinM, 0, 1.6, 0, body);
  if (id === 'chairman' || id === 'trader' || id === 'captain') part(CYL, shirtM, 0, 1.525, 0, body, .066, .05, .062); // collar
  const head = new THREE.Group(); head.position.set(0, 1.685, 0); head.scale.setScalar(1.1); body.add(head);
  if (robot) {
    part(SPH, chrome, 0, .005, 0, head, .108, .125, .115);
    part(cached('visor', () => new THREE.SphereGeometry(1, 32, 8, -Math.PI * .38, Math.PI * .76, Math.PI * .42, Math.PI * .14)), mat(acc, { e: 2.6, ds: true }), 0, .01, 0, head, .112, .128, .119);
    [-1, 1].forEach((s) => part(CYL, dark, s * .11, 0, 0, head, .03, .02, .03).rotation.z = Math.PI / 2);
    part(CYL, chrome, 0, .14, -.02, head, .004, .05, .004); part(SPH, mat(acc, { e: 2 }), 0, .17, -.02, head, .012);
  } else {
    part(SPH, skinM, 0, .008, 0, head, .1, .118, .108); // skull
    part(SPH, skinM, 0, -.036, .008, head, .078, .07, .082); // jaw
    [-1, 1].forEach((s) => {
      part(SPH, mat('#f6f3ee', { r: .3 }), s * .036, .006, .088, head, .016, .011, .01);
      part(SPH, mat(['#3b2416', '#2a3b52', '#2f4a2c'][(look.skin || 0) % 3], { r: .2 }), s * .036, .006, .097, head, .0085);
      part(SPH, mat('#050505', { r: .1 }), s * .036, .006, .1035, head, .0042);
      const brow = part(BOX, mat(hairC, { r: .8 }), s * .037, .03, .097, head, .034, .007, .01); brow.rotation.z = -s * .12;
      part(SPH, skinM, s * .1, -.002, -.004, head, .013, .028, .02); // ears
    });
    part(SPH, skinM, 0, -.018, .104, head, .015, .024, .018); // nose
    part(SPH, mat(new THREE.Color(skin).multiplyScalar(.7).getStyle(), { r: .45 }), 0, -.052, .093, head, .022, .006, .008); // mouth
  }
  // hair and hats
  const hairM = mat(hairC, { r: .7 });
  const hairCap = (sx, sy, sz, rx, y = .014, z = -.006) => { const h = part(CAP, hairM, 0, y, z, head, sx, sy, sz); h.rotation.x = rx; return h; };
  if (id === 'chairman') { hairCap(.106, .118, .114, -.5); part(SPH, hairM, 0, .045, -.03, head, .103, .09, .1); part(SPH, hairM, -.025, .088, .04, head, .078, .03, .055).rotation.z = .2; }
  if (id === 'trader') { hairCap(.106, .114, .114, -.3); part(SPH, hairM, .02, .088, .045, head, .07, .03, .05);
    const fr = mat('#121212', { m: .6, r: .3 }); [-1, 1].forEach((s) => { part(TOR, fr, s * .036, .006, .108, head, .022, .018, .02); part(BOX, fr, s * .075, .01, .06, head, .004, .004, .08); }); part(BOX, fr, 0, .01, .108, head, .016, .003, .003);
    part(cached('halfring', () => new THREE.TorusGeometry(1, .07, 8, 28, Math.PI)), dark, 0, .0, -.01, head, .114, .125, .12); [-1, 1].forEach((s) => part(CYL, dark, s * .112, -.005, 0, head, .03, .02, .03).rotation.z = Math.PI / 2);
    const mic = part(CYL, dark, -.09, -.045, .06, head, .004, .1, .004); mic.rotation.x = 1.2; mic.rotation.z = .55; part(SPH, mat(acc, { e: .8 }), -.05, -.06, .1, head, .012); }
  if (id === 'strategist') { hairCap(.108, .122, .116, -.36); part(SPH, hairM, 0, .07, .02, head, .1, .065, .1); part(SPH, hairM, .03, .09, .06, head, .07, .035, .05); }
  if (id === 'captain') { hairCap(.104, .1, .11, -.5, .0);
    part(CYL, mat('#141c33', { cloth: true }), 0, .1, -.008, head, .125, .06, .13); part(CYL, mat('#ffffff', { r: .5 }), 0, .135, -.008, head, .13, .012, .135);
    part(CYL, gold, 0, .078, -.008, head, .127, .016, .132); part(SPH, gold, 0, .1, .118, head, .018, .018, .006);
    const visor = part(cached('visor2', () => new THREE.CylinderGeometry(1, 1, 1, 24, 1, false, -Math.PI / 3.2, Math.PI / 1.6)), mat('#0b0b0d', { r: .2, m: .3, ds: true }), 0, .075, .035, head, .115, .006, .1); visor.rotation.x = .3; }
  if (id === 'analyst') { hairCap(.106, .112, .114, -.2);
    const cap = part(CAP, mat('#1b1b20', { cloth: true }), 0, .03, -.004, head, .112, .1, .118); cap.rotation.x = -.15;
    part(cached('brim', () => new THREE.CylinderGeometry(1, 1, 1, 24, 1, false, -Math.PI / 2.4, Math.PI / 1.2)), mat('#1b1b20', { cloth: true, ds: true }), 0, .045, -.06, head, .1, .008, .12).rotation.set(-.15, Math.PI, 0); }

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

function nameTag(name, colour, owner) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128; const g = c.getContext('2d');
  g.font = '600 52px Inter, system-ui, sans-serif'; const label = (owner ? '♛ ' : '') + name; const w = Math.min(500, g.measureText(label).width + 56);
  g.fillStyle = 'rgba(8,8,12,.78)'; g.beginPath(); g.roundRect((512 - w) / 2, 22, w, 84, 42); g.fill(); g.strokeStyle = colour; g.lineWidth = 4; g.stroke();
  g.fillStyle = '#f4efe6'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(label, 256, 66, 470);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false })); s.scale.set(1.5, .375, 1); s.position.y = 2.15; s.renderOrder = 10; return s;
}

// ---------------------------------------------------------------- live presence
export function makePeople(o) {
  const { scene, camera, cam, regionAt, seatPose, el, body, toast } = o;
  const api = { presence: body.dataset.presence, chat: body.dataset.chat, me: body.dataset.me };
  const enabled = !!(api.presence && api.me);
  let booted = false, me = null, look = null, sitting = null, mySeat = null, others = [], chatSeq = 0, lastChat = 0, tableEl = null, onSeat = null, timer = null, ready = false;
  const avatars = new Map(); const known = new Map();
  const lookKey = () => 'pl_look_' + (me ? me.name.toLowerCase() : 'me');
  const post = (url, data, keep) => fetch(url, { method: 'POST', credentials: 'same-origin', keepalive: !!keep, headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-Requested-With': 'paragi' }, body: JSON.stringify(data) });

  async function start() {
    if (!enabled) return;
    try { const r = await fetch(api.me, { credentials: 'same-origin', headers: { Accept: 'application/json' } }); if (!r.ok) return; me = await r.json(); } catch { return; }
    try { look = JSON.parse(localStorage.getItem(lookKey()) || 'null'); } catch { look = null; }
    if (!look || !CHARACTERS.some((c) => c.id === look.char)) { look = null; openPicker(true); }
    ready = true; beat(); timer = setInterval(beat, 1000);
    addEventListener('pagehide', () => { try { post(api.presence, { leave: true }, true); } catch { /* */ } });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) beat(); });
  }

  let inflight = false;
  async function beat(extra) {
    if (!ready || (inflight && !extra) || (document.hidden && !extra)) return null;
    inflight = true;
    const p = camera.position, room = regionAt(p) || '';
    const data = { x: p.x, y: Math.max(0, p.y - 1.7), z: p.z, ry: cam.yaw, room, sit: sitting, moving: !!cam.moving, ...(look || {}) };
    try {
      const r = await post(api.presence, data); if (r.status === 401) { location.href = body.dataset.home || '/hq/'; return null; } if (!r.ok) return null;
      const j = await r.json(); others = j.people || []; sync();
      const seat = j.seat ? j.seat : null;
      if (sitting && seat && (!mySeat || mySeat[0] !== seat[0] || mySeat[1] !== seat[1])) { mySeat = seat; onSeat && onSeat(seat); }
      if (j.chat_seq > chatSeq) { chatSeq = j.chat_seq; pullChat(); }
      renderTable(); renderWho();
      return j;
    } catch { return null; } finally { inflight = false; }
  }

  function sync() {
    const seen = new Set();
    others.forEach((p) => {
      const key = p.name.toLowerCase(); seen.add(key);
      const sig = [p.char, p.skin, p.colour, p.hair].join('|');
      let a = avatars.get(key);
      if (!p.char) { if (a) { scene.remove(a.g); avatars.delete(key); } return; } // still picking a character
      if (!a || a.sig !== sig) {
        if (a) scene.remove(a.g);
        const g = buildAvatar(p); g.add(nameTag(p.name, p.colour, p.owner)); g.position.set(p.x, p.y, p.z); scene.add(g);
        a = { g, sig, pos: new THREE.Vector3(p.x, p.y, p.z), ry: p.ry + Math.PI }; avatars.set(key, a);
      }
      a.p = p;
      if (p.seat && seatPose) { const s = seatPose(p.seat[0], p.seat[1]); a.pos.set(s.x, s.y, s.z); a.ry = s.ry; a.sit = true; }
      else { a.pos.set(p.x, p.y, p.z); a.ry = p.ry + Math.PI; a.sit = false; }
      if (!known.has(key)) { if (toast && known.size + 1 > 0 && booted) toast(p.name + ' walked into the palace'); } known.set(key, p.name);
    });
    for (const [key, a] of avatars) if (!seen.has(key)) { scene.remove(a.g); avatars.delete(key); }
    for (const [key, nm] of [...known]) if (!seen.has(key)) { known.delete(key); toast && toast(nm + ' left the palace'); }
    booted = true;
  }

  function tick(dt, t) {
    const k = 1 - Math.exp(-dt * 8);
    for (const a of avatars.values()) {
      const g = a.g; const before = g.position.clone(); g.position.lerp(a.pos, a.sit ? Math.min(1, k * 2) : k);
      let d = a.ry - g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); g.rotation.y += d * k;
      const speed = before.distanceTo(g.position) / Math.max(dt, 1e-3);
      pose(g, a.sit ? 'sit' : speed > .35 || (a.p && a.p.moving) ? 'walk' : 'stand', t);
      g.visible = camera.position.distanceTo(g.position) > .5;
    }
  }

  // ------------------------------------------------ seats: ask the server for one, it answers with the seat it gave
  async function claim(table) {
    if (!ready) return null;
    sitting = table; mySeat = null;
    const j = await beat(true);
    if (!j || !j.seat) { sitting = null; return null; }
    mySeat = j.seat; return j.seat;
  }
  function release() { if (!sitting) return; sitting = null; mySeat = null; beat(true); }

  // ------------------------------------------------ the table: who is sitting, and the chat
  function mountTable(container, table) {
    tableEl = { box: container, table }; container.textContent = '';
    container.append(el('h4', null, 'At the table'));
    const list = el('div', 'mt-seated'); container.append(list);
    container.append(el('h4', 'mt-chat-h', 'Table talk'));
    const log = el('div', 'mt-chat'); log.setAttribute('role', 'log'); log.setAttribute('aria-live', 'polite'); container.append(log);
    const f = el('form', 'mt-say'); const inp = el('input'); inp.maxLength = 400; inp.placeholder = ready ? 'Say something to the table…' : 'Table talk needs the live server'; inp.setAttribute('aria-label', 'Message to the table'); inp.disabled = !ready;
    const b = el('button', 'pl-btn', 'Send'); b.type = 'submit'; b.disabled = !ready; f.append(inp, b); container.append(f);
    f.addEventListener('submit', async (e) => { e.preventDefault(); const text = inp.value.trim(); if (!text) return; inp.value = ''; try { const r = await post(api.chat, { text }); if (r.ok) { const j = await r.json(); applyChat(j); } } catch { /* offline */ } });
    tableEl.list = list; tableEl.log = log; chatLog.forEach((m) => addMsg(m)); log.scrollTop = log.scrollHeight; renderTable();
  }
  function unmountTable() { tableEl = null; }
  function renderTable() {
    if (!tableEl || !tableEl.list) return; const list = tableEl.list; list.textContent = '';
    const seated = others.filter((p) => p.seat && p.seat[0] === tableEl.table);
    const meRow = el('span', 'mt-who me'); meRow.style.setProperty('--c', (look && look.colour) || '#c9a25a'); meRow.textContent = (me ? me.name : 'You') + ' (you)' + (mySeat && mySeat[1] === 0 && tableEl.table === 'board' ? ' · head of the table' : ''); list.append(meRow);
    seated.forEach((p) => { const s = el('span', 'mt-who', (p.owner ? '♛ ' : '') + p.name + (p.seat[1] === 0 && tableEl.table === 'board' ? ' · head of the table' : '')); s.style.setProperty('--c', p.colour); list.append(s); });
    const here = others.filter((p) => !(p.seat && p.seat[0] === tableEl.table));
    if (!ready) list.append(el('p', 'mt-empty', 'Live seats need the server; this preview is on its own.'));
    else if (!seated.length) list.append(el('p', 'mt-empty', here.length ? here.length + ' more in the palace, not at the table yet.' : 'Nobody else is here yet. Others see you sitting the moment they walk in.'));
  }
  let chatLog = [];
  async function pullChat() {
    if (!api.chat) return;
    try { const r = await fetch(api.chat + '?after=' + lastChat, { credentials: 'same-origin', headers: { Accept: 'application/json' } }); if (r.ok) applyChat(await r.json()); } catch { /* offline */ }
  }
  function applyChat(j) {
    const fresh = (j.messages || []).filter((m) => m.id > lastChat); if (!fresh.length) return;
    const first = lastChat === 0; lastChat = Math.max(lastChat, ...fresh.map((m) => m.id)); chatSeq = Math.max(chatSeq, j.seq || 0);
    chatLog = chatLog.concat(fresh).slice(-100);
    fresh.forEach((m) => { addMsg(m); if (!first && !tableEl && me && m.name !== me.name && toast) toast(m.name + ' at the table: ' + m.text); });
    if (tableEl && tableEl.log) tableEl.log.scrollTop = tableEl.log.scrollHeight;
  }
  function addMsg(m) {
    if (!tableEl || !tableEl.log) return; const row = el('p', 'mt-msg' + (me && m.name === me.name ? ' me' : ''));
    const who = el('b', null, m.name); const p = others.find((x) => x.name === m.name); who.style.color = p ? p.colour : (me && m.name === me.name && look ? look.colour : '');
    row.append(who, el('span', null, m.text), el('small', null, new Date(m.at * 1000).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }))); tableEl.log.append(row);
  }

  // ------------------------------------------------ who's here (top bar)
  function renderWho() {
    const w = document.getElementById('pl-who'); if (!w) return; const n = others.length;
    w.hidden = false; w.querySelector('b').textContent = String(n + 1); w.title = n ? 'In the palace: you, ' + others.map((p) => p.name).join(', ') : 'Only you are in the palace right now';
    const list = document.getElementById('pl-who-list'); if (!list || list.hidden) return; list.textContent = '';
    list.append(el('p', 'pl-who-row me', (me ? me.name : 'You') + ' (you)'));
    others.forEach((p) => { const r = el('button', 'pl-who-row', ''); r.type = 'button'; r.style.setProperty('--c', p.colour); r.append(el('b', null, (p.owner ? '♛ ' : '') + p.name), el('small', null, p.seat ? 'at the table' : (o.roomName && o.roomName(p.room)) || 'walking about')); r.addEventListener('click', () => { list.hidden = true; o.goTo && o.goTo(p); }); list.append(r); });
    if (!n) list.append(el('p', 'pl-who-row empty', 'Nobody else yet.'));
  }

  // ------------------------------------------------ character picker
  let pick = null;
  function openPicker(first) {
    const ov = document.getElementById('pl-pick'); if (!ov) return; ov.textContent = '';
    const cur = Object.assign({ char: 'chairman', skin: 0, hair: 0, colour: COLOURS[0] }, look || {});
    const card = el('div', 'pk-card'); ov.append(card);
    const head = el('div', 'pk-head'); head.append(el('small', null, first ? 'WELCOME' + (me ? ', ' + me.name.toUpperCase() : '') : 'YOUR CHARACTER'), el('b', null, first ? 'Pick your character' : 'Change your character'));
    card.append(head);
    const wrap = el('div', 'pk-wrap'); card.append(wrap);
    const stage = el('div', 'pk-stage'); const cv = document.createElement('canvas'); cv.width = 520; cv.height = 640; stage.append(cv); wrap.append(stage);
    const side = el('div', 'pk-side'); wrap.append(side);
    const grid = el('div', 'pk-grid'); side.append(grid);
    CHARACTERS.forEach((c) => { const b = el('button', 'pk-ch'); b.type = 'button'; b.dataset.id = c.id; b.append(el('b', null, c.name), el('small', null, c.sub)); b.addEventListener('click', () => { cur.char = c.id; refresh(); }); grid.append(b); });
    side.append(el('p', 'pk-lab', 'Skin tone'));
    const skins = el('div', 'pk-sw'); SKINS.forEach((s, i) => { const b = el('button', 'pk-dot'); b.type = 'button'; b.style.background = s; b.setAttribute('aria-label', 'Skin tone ' + (i + 1)); b.dataset.i = i; b.addEventListener('click', () => { cur.skin = i; refresh(); }); skins.append(b); }); side.append(skins);
    side.append(el('p', 'pk-lab', 'Hair'));
    const hairs = el('div', 'pk-sw'); HAIRS.forEach((s, i) => { const b = el('button', 'pk-dot'); b.type = 'button'; b.style.background = s; b.setAttribute('aria-label', 'Hair colour ' + (i + 1)); b.dataset.h = i; b.addEventListener('click', () => { cur.hair = i; refresh(); }); hairs.append(b); }); side.append(hairs);
    side.append(el('p', 'pk-lab', 'Your colour (tie, details and name tag)'));
    const cols = el('div', 'pk-sw'); COLOURS.forEach((s) => { const b = el('button', 'pk-dot'); b.type = 'button'; b.style.background = s; b.setAttribute('aria-label', 'Colour ' + s); b.dataset.c = s; b.addEventListener('click', () => { cur.colour = s; refresh(); }); cols.append(b); }); side.append(cols);
    const go = el('button', 'pl-btn pk-go', first ? 'Enter the palace ›' : 'Save ›'); go.type = 'button'; side.append(go);
    side.append(el('p', 'pk-note', 'Everyone signed in sees your character and name. Saved on this device; change it any time from the top bar.'));
    if (!first) { const x = el('button', 'cz-x pk-x', 'Close ×'); x.type = 'button'; x.addEventListener('click', closePicker); head.append(x); }
    go.addEventListener('click', () => { look = { char: cur.char, skin: cur.skin, hair: cur.hair, colour: cur.colour }; try { localStorage.setItem(lookKey(), JSON.stringify(look)); } catch { /* */ } closePicker(); beat(true); });
    // live preview
    const r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); r.setPixelRatio(Math.min(2, devicePixelRatio)); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping;
    const sc = new THREE.Scene(); if (o.envFor) sc.environment = o.envFor(r); sc.add(new THREE.HemisphereLight(0xfff3dd, 0x202028, 1.6)); const key = new THREE.DirectionalLight(0xffffff, 2.6); key.position.set(2, 4, 3); sc.add(key); const rim = new THREE.DirectionalLight(0xc9a25a, 2.2); rim.position.set(-3, 2, -3); sc.add(rim);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(.55, .6, .05, 48), new THREE.MeshStandardMaterial({ color: 0x15151a, metalness: .6, roughness: .3 })); disc.position.y = -.025; sc.add(disc);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.58, .008, 8, 64), new THREE.MeshBasicMaterial({ color: 0xc9a25a })); ring.rotation.x = Math.PI / 2; sc.add(ring);
    const pc = new THREE.PerspectiveCamera(30, cv.width / cv.height, .1, 20); pc.position.set(0, 1.3, 3.7); pc.lookAt(0, 1.02, 0);
    let av = null, raf = 0; const clock = new THREE.Clock();
    function refresh() {
      if (av) sc.remove(av); av = buildAvatar(cur); sc.add(av); ring.material.color.set(cur.colour);
      grid.querySelectorAll('.pk-ch').forEach((b) => b.classList.toggle('on', b.dataset.id === cur.char));
      skins.querySelectorAll('.pk-dot').forEach((b) => b.classList.toggle('on', +b.dataset.i === cur.skin)); cols.querySelectorAll('.pk-dot').forEach((b) => b.classList.toggle('on', b.dataset.c === cur.colour));
      hairs.querySelectorAll('.pk-dot').forEach((b) => b.classList.toggle('on', +b.dataset.h === cur.hair));
      skins.classList.toggle('off', cur.char === 'android'); hairs.classList.toggle('off', cur.char === 'android');
    }
    function frame() { raf = requestAnimationFrame(frame); const t = clock.getElapsedTime(); if (av) { av.rotation.y = Math.sin(t * .6) * .7; pose(av, 'stand', t); } r.render(sc, pc); }
    refresh(); frame();
    pick = { stop: () => { cancelAnimationFrame(raf); r.dispose(); } };
    ov.classList.add('on'); ov.setAttribute('aria-hidden', 'false'); body.classList.add('picking');
  }
  function closePicker() { const ov = document.getElementById('pl-pick'); if (pick) { pick.stop(); pick = null; } if (ov) { ov.classList.remove('on'); ov.setAttribute('aria-hidden', 'true'); ov.textContent = ''; } body.classList.remove('picking'); }

  return {
    start, tick, claim, release, mountTable, unmountTable, openPicker: () => openPicker(false),
    get ready() { return ready; }, get me() { return me; }, get isOwner() { return !me || me.owner; }, get others() { return others; },
    set onSeat(f) { onSeat = f; }, toggleWho() { const l = document.getElementById('pl-who-list'); if (!l) return; l.hidden = !l.hidden; renderWho(); },
  };
}
