// The Smokers' Lounge, rebuilt as a classy members' casino. Play chips only: nothing here touches real money.
// East half: the gaming floor (blackjack with a dealer who deals real cards, roulette with a croupier and a ball that
// lands where the game says, a row of slot machines, a cashier's cage). West half: the cigar lounge (fire, chesterfields,
// a humidor you choose a cigar from, and a bar where the bartender pours you a whisky over ice).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { SLOT_SYMS, drawSymbol } from './games.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const ease = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const lerp = (a, b, t) => a + (b - a) * t;
const ORD = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
const REDS = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);

export function buildCasinoLounge(K, projects) {
  const { scene, M, T, box, rbox, cyl, plane, floorPlane, light, glow, walls, ceiling, crest, textPlane, canvas, tex, anim, clickables, floors, projectDisplay, SERIF, MONO, BOTTLE, BOTTLE_M, buildAvatar, pose, camera, R, SMALL, toast, el, body } = K;
  const r = R.lounge, X0 = r.x - r.w / 2, X1 = r.x + r.w / 2, Z0 = r.z - r.d / 2, Z1 = r.z + r.d / 2;
  let sd = 91; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);

  // pieces that move together (the wheel head) merged into one mesh per material
  function mergeLocal(g) { const by = new Map(); g.children.slice().forEach((o) => { if (!o.isMesh || Array.isArray(o.material) || o.children.length) return; o.updateMatrix(); const k = o.material.uuid; if (!by.has(k)) by.set(k, []); by.get(k).push(o); }); by.forEach((list) => { if (list.length < 2) return; const geos = list.map((o) => { const q = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); for (const a of Object.keys(q.attributes)) if (!['position', 'normal', 'uv'].includes(a)) q.deleteAttribute(a); q.clearGroups(); q.applyMatrix4(o.matrix); return q; }); const mg = K.mergeGeometries(geos, false); if (!mg) return; const m = new THREE.Mesh(mg, list[0].material); m.castShadow = list[0].castShadow; g.add(m); list.forEach((o) => g.remove(o)); }); }
  // ---------------------------------------------------------------- a tiny timeline: await play(seconds, (k) => ...)
  const TW = []; let NOW = 0;
  const play = (dur, fn) => new Promise((res) => { TW.push({ t: 0, dur: Math.max(.001, dur), fn, res }); });
  const wait = (s) => play(s, () => {});
  function stepTweens(dt) { for (let i = TW.length - 1; i >= 0; i--) { const w = TW[i]; w.t += dt; const k = clamp01(w.t / w.dur); w.fn(k); if (k >= 1) { TW.splice(i, 1); w.res(); } } }

  // ---------------------------------------------------------------- materials and textures for this room
  const std = (o) => new THREE.MeshStandardMaterial(o);
  const carpetT = tex(canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#2a0b10'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${rnd() > .5 ? 255 : 0},0,0,${.05 * rnd()})`; g.fillRect(rnd() * w, rnd() * h, 2, 2); }
    g.strokeStyle = 'rgba(201,162,90,.5)'; g.lineWidth = 3; for (let k = -w; k < w * 2; k += 128) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + h, h); g.stroke(); g.beginPath(); g.moveTo(k, h); g.lineTo(k + h, 0); g.stroke(); }
    for (let y = 0; y <= h; y += 128) for (let x = 0; x <= w; x += 128) { g.save(); g.translate(x, y); g.fillStyle = '#123a3a'; g.beginPath(); g.arc(0, 0, 22, 0, 7); g.fill(); g.strokeStyle = '#c9a25a'; g.lineWidth = 3; g.stroke(); for (let k = 0; k < 8; k++) { g.rotate(Math.PI / 4); g.fillStyle = '#c9a25a'; g.beginPath(); g.ellipse(0, -12, 3, 8, 0, 0, 7); g.fill(); } g.restore(); }
    for (let y = 64; y < h; y += 128) for (let x = 64; x < w; x += 128) { g.fillStyle = '#c9a25a'; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); }
  }), 2.2);
  const casinoCarpet = std({ map: carpetT, roughness: 1, bumpMap: carpetT, bumpScale: 1.2 });
  const feltM = std({ color: 0x0f5a36, roughness: .95, map: T.felt });
  const darkWood = new THREE.MeshPhysicalMaterial({ map: M.wood.map, color: 0x5a3a26, roughness: .28, clearcoat: 1, clearcoatRoughness: .12 });
  const marbleTop = new THREE.MeshPhysicalMaterial({ map: M.blackMarble.map, roughness: .32, metalness: .05, clearcoat: .5, clearcoatRoughness: .35 });
  const glassM = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: .03, transparent: true, opacity: .22, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.6 });
  const whiskyM = new THREE.MeshPhysicalMaterial({ color: 0xa8561a, emissive: 0x3a1404, roughness: .1, transparent: true, opacity: .82, clearcoat: 1 });
  const iceM = new THREE.MeshPhysicalMaterial({ color: 0xeaf6ff, roughness: .08, transparent: true, opacity: .55, clearcoat: 1, depthWrite: false });
  const emberM = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, .35, .08) });
  const ashM = std({ color: 0x8c8a86, roughness: 1, map: T.stone });

  // ---------------------------------------------------------------- the room shell
  floorPlane(r.w / 2, r.d, M.herring, r.x - r.w / 4, 0, r.z); floorPlane(r.w / 2, r.d, casinoCarpet, r.x + r.w / 4, 0, r.z);
  box(.08, .02, r.d - .4, M.gold, r.x, .01, r.z);
  walls(r, { e: [{ o: 0, w: 3.6, h: 4.6 }], n: [], s: [], w: [] }, M.green, M.stone, M.stone);
  // a coffered dark ceiling with gold beams
  ceiling(r, M.ceilDark);
  for (let x = X0 + 3; x < X1 - 1; x += 4) box(.22, .3, r.d - .4, darkWood, x, r.h - .17, r.z);
  for (let z = Z0 + 3.25; z < Z1 - 1; z += 6.5) box(r.w - .4, .3, .22, darkWood, r.x, r.h - .17, z);
  box(r.w - .4, .02, .02, M.gold, r.x, r.h - .33, Z0 + 3.25); box(r.w - .4, .02, .02, M.gold, r.x, r.h - .33, Z1 - 3.25);
  // wainscot all round, gold pin line, a picture rail
  [[Z0 + .24, r.w - .5, true], [Z1 - .24, r.w - .5, true]].forEach(([z, L]) => { box(L, 1.1, .08, darkWood, r.x, .55, z); box(L, .04, .1, M.gold, r.x, 1.12, z); box(L, .05, .06, M.gold, r.x, 3.0, z); });
  [X0 + .24, X1 - .24].forEach((x) => { [[Z0 + .4, -2.1], [2.1, Z1 - .4]].forEach(([a, b]) => { box(.08, 1.1, b - a, darkWood, x, .55, (a + b) / 2); box(.1, .04, b - a, M.gold, x, 1.12, (a + b) / 2); }); });
  // between the lounge and the gaming floor: two fluted columns and a low brass and glass screen with a wide opening
  [-7.5, 7.5].forEach((z) => { cyl(.32, .36, r.h, M.white, r.x, r.h / 2, z, 24); cyl(.42, .42, .3, M.gold, r.x, .15, z, 24); cyl(.46, .4, .3, M.gold, r.x, r.h - .15, z, 24); });
  [[-12.4, -3.2], [3.2, 12.4]].forEach(([a, b]) => { box(.12, .9, b - a, darkWood, r.x, .45, (a + b) / 2); box(.14, .04, b - a + .04, M.gold, r.x, .92, (a + b) / 2); const gl = box(.02, .7, b - a, M.glass, r.x, 1.3, (a + b) / 2); gl.castShadow = false; box(.05, .05, b - a, M.gold, r.x, 1.66, (a + b) / 2); });

  // ---------------------------------------------------------------- lighting: kept to a handful of real lights, glow does the rest
  const LT = {};
  LT.floor = light(r.x + 9, 6.6, r.z, 0xffcf96, 80, 22);
  LT.lounge = light(r.x - 9, 5.6, r.z + 2, 0xffb070, 60, 16);
  LT.bj = light(-30, 3.4, 5.2, 0xffe0b0, 55, 8);
  LT.rl = light(-31, 3.4, -6.6, 0xffe0b0, 55, 8);
  LT.slots = light(-32.6, 2.6, 10.2, 0xffd8a8, 45, 8);
  LT.bar = light(-48, 3.3, -11.9, 0xffb468, 30, 9);
  // the ember of your cigar (and the lighter flame): one light that is always there, at zero until it glows
  const emberL = new THREE.PointLight(0xff7a30, 0, 2.5, 2); emberL.userData.prio = 400; K.addLight(emberL);

  // chandeliers over the tables: a gold ring, tiers of crystal drops, a soft glow
  const dropG = new THREE.OctahedronGeometry(.045, 0), dropG2 = new THREE.ConeGeometry(.03, .12, 6);
  function chandelier(x, z, y, s = 1) {
    const g = new THREE.Group(); g.position.set(x, y, z); scene.add(g); cyl(.008, .008, r.h - y, M.gold, 0, (r.h - y) / 2, 0, 6, g);
    [[.7, 0], [.48, -.3], [.26, -.58]].forEach(([rad, dy]) => { const ring = new THREE.Mesh(new THREE.TorusGeometry(rad * s, .018, 8, 48), M.gold); ring.rotation.x = Math.PI / 2; ring.position.y = dy; g.add(ring); const n = Math.round(rad * 40); for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2; const d = new THREE.Mesh(k % 2 ? dropG : dropG2, M.crystal); d.position.set(Math.cos(a) * rad * s, dy - .09, Math.sin(a) * rad * s); if (!(k % 2)) d.rotation.x = Math.PI; g.add(d); } for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; const c = cyl(.012, .012, .1, M.ledWhite, Math.cos(a) * rad * s, dy + .06, Math.sin(a) * rad * s, 6, g); c.castShadow = false; } });
    const b = new THREE.Mesh(new THREE.SphereGeometry(.12, 16, 12), M.crystal); b.position.y = -.78; g.add(b);
    glow(x, y - .3, z, 3.4 * s, scene, .5); return g;
  }
  chandelier(-30, 5.2, 5.6); chandelier(-31, -6.6, 5.6); chandelier(r.x - 9, r.z, 5.4, .9);

  // ---------------------------------------------------------------- the fire on the west wall
  {
    const fx = X0 + .45, fz = r.z; box(.6, 1.4, 6, M.blackMarble, fx, 1.4, fz); box(.62, .06, 6.1, M.gold, fx, 2.12, fz);
    const fl = new THREE.Group(); scene.add(fl); box(.32, .06, 5, new THREE.MeshBasicMaterial({ color: new THREE.Color(1, .35, .08).multiplyScalar(1.6) }), fx + .2, .98, fz);
    for (let k = 0; k < 40; k++) { const st2 = new THREE.Mesh(new THREE.DodecahedronGeometry(.05 + rnd() * .05, 0), M.black); st2.position.set(fx + .1 + rnd() * .2, 1.02, fz - 2.4 + rnd() * 4.8); st2.rotation.set(rnd() * 3, rnd() * 3, 0); scene.add(st2); }
    box(.02, .85, 5.2, M.glass, fx + .32, 1.4, fz).castShadow = false;
    const flameT = tex(canvas(64, 128, (c) => { const gr = c.createRadialGradient(32, 96, 2, 32, 80, 60); gr.addColorStop(0, 'rgba(255,240,200,1)'); gr.addColorStop(.25, 'rgba(255,170,60,.9)'); gr.addColorStop(.6, 'rgba(230,80,20,.5)'); gr.addColorStop(1, 'rgba(120,20,0,0)'); c.fillStyle = gr; c.beginPath(); c.moveTo(32, 4); c.bezierCurveTo(60, 50, 64, 100, 32, 126); c.bezierCurveTo(0, 100, 4, 50, 32, 4); c.fill(); }));
    const flames = []; for (let k = 0; k < 34; k++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); sp.userData = { z: fz - 2.3 + k / 33 * 4.6, o: rnd() * 10, s: .7 + rnd() * .5 }; fl.add(sp); flames.push(sp); }
    anim.push((t) => flames.forEach((sp) => { const u = sp.userData, f = .75 + .25 * Math.sin(t * 9 + u.o) * Math.sin(t * 5.3 + u.o * 2); sp.position.set(fx + .2, 1.05 + .22 * f * u.s, u.z + Math.sin(t * 3 + u.o) * .04); sp.scale.set(.28 * u.s, .55 * f * u.s, 1); sp.material.opacity = .85 * f; }));
    box(.2, 3, 4, M.blackMarble, fx - .1, 4.1, fz); crest(fx + .02, 4.3, fz, .7, Math.PI / 2);
    const fire = light(fx + 1.2, 1.4, fz, 0xff8a3a, 90, 16); anim.push((t) => { const f = .8 + .2 * Math.sin(t * 11) * Math.sin(t * 7.3 + 1) + .08 * Math.sin(t * 23); fire.intensity = 90 * K.LIGHT_K * f; fl.scale.y = .8 + .35 * f; });
  }

  // ---------------------------------------------------------------- the cigar lounge: chesterfields, armchairs, side tables
  const sofa = (x, z, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g); rbox(3.2, .5, 1.1, .18, M.leather, 0, .38, 0, g); rbox(3.2, .7, .3, .14, M.leather, 0, .85, -.45, g); rbox(.3, .55, 1.1, .14, M.leather, -1.55, .7, 0, g); rbox(.3, .55, 1.1, .14, M.leather, 1.55, .7, 0, g); for (let b = -1; b <= 1; b++) for (let y = 0; y < 2; y++) { const s = new THREE.Mesh(new THREE.SphereGeometry(.03, 6, 4), M.brass); s.position.set(b * .9, .7 + y * .25, -.29); g.add(s); } };
  const LZ = { x: X0 + 6, z: r.z };
  sofa(LZ.x, LZ.z - 3.2, 0); sofa(LZ.x, LZ.z + 3.2, Math.PI);
  box(1.9, .42, 1.2, darkWood, LZ.x, .21, LZ.z); box(1.94, .03, 1.24, M.gold, LZ.x, .43, LZ.z);
  K.rugPlane(10, 9, LZ.x + .6, LZ.z);
  const armchair = (x, z, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g); rbox(1, .45, 1, .14, M.leather, 0, .35, 0, g); rbox(1, .95, .25, .12, M.leather, 0, .9, -.42, g); rbox(.22, .55, 1, .1, M.leather, -.46, .62, 0, g); rbox(.22, .55, 1, .1, M.leather, .46, .62, 0, g); return g; };
  // ashtrays: heavy cut crystal with cigar rests
  const ASHTRAYS = [];
  function ashtray(x, y, z) { const g = new THREE.Group(); g.position.set(x, y, z); scene.add(g); const b = new THREE.Mesh(new THREE.CylinderGeometry(.09, .08, .035, 8), new THREE.MeshPhysicalMaterial({ color: 0x6a7480, roughness: .08, metalness: .3, transparent: true, opacity: .6, clearcoat: 1 })); b.position.y = .018; g.add(b); const ins = new THREE.Mesh(new THREE.CylinderGeometry(.065, .06, .01, 24), M.black); ins.position.y = .03; g.add(ins); for (let k = 0; k < 4; k++) { const n = new THREE.Mesh(new THREE.BoxGeometry(.03, .012, .022), M.black); const a = k * Math.PI / 2; n.position.set(Math.cos(a) * .082, .038, Math.sin(a) * .082); n.rotation.y = -a; g.add(n); } ASHTRAYS.push(g.position.clone().setY(y + .04)); return g; }
  ashtray(LZ.x + .5, .45, LZ.z + .2);
  // the patrons' corner: two armchairs angled toward the fire, a side table between with a glass and an ashtray
  const PAT = [{ x: X0 + 11.4, z: r.z + 3.2, ry: -Math.PI / 2 - .45 }, { x: X0 + 11.4, z: r.z - 2.6, ry: -Math.PI / 2 + .45 }];
  PAT.forEach((p) => armchair(p.x, p.z, p.ry));
  cyl(.3, .3, .62, darkWood, X0 + 11.2, .31, r.z + .3, 20); cyl(.31, .31, .02, M.gold, X0 + 11.2, .625, r.z + .3, 20); ashtray(X0 + 11.05, .63, r.z + .42);
  armchair(X0 + 14.6, Z1 - 2.6, Math.PI + .3); armchair(X0 + 3.4, Z1 - 2.2, Math.PI - .4);

  // racing prints flanking the humidor on the south wall; the race boards above the gaming floor show the betting projects
  for (let k = 0; k < 4; k++) { const c = canvas(256, 192, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#2b2a20'); gr.addColorStop(1, '#0e0d09'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9a25a'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, h * .75); for (let x = 0; x <= w; x += 16) g.lineTo(x, h * (.62 + rnd() * .1)); g.stroke(); g.fillStyle = 'rgba(243,223,176,.8)'; g.font = `500 22px ${SERIF}`; g.fillText(['ASCOT', 'CHELTENHAM', 'EPSOM', 'AINTREE'][k], 16, 36); }); const x = [X0 + 2.6, X0 + 5.6, X0 + 12.4, X0 + 15.4][k]; box(1.7, 1.3, .06, M.gold, x, 2.2, Z1 - .28); textPlane(c, 1.5, 1.1, x, 2.2, Z1 - .32, Math.PI, false); }
  projects.forEach((p, i) => { const n = projects.length, x = -31 + (i - (n - 1) / 2) * 4.3; projectDisplay(p, 'board', x, 4.7, Z0 + .32, 0, 3.4, 2.1); });
  // sconces on the lounge walls
  for (const x of [X0 + 4.1, X0 + 13.9]) { const z = Z1 - .3; box(.18, .34, .04, M.gold, x, 3.55, z); const sh3 = new THREE.Mesh(new THREE.CylinderGeometry(.11, .17, .26, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0xf0d6a8, emissive: 0xffb060, emissiveIntensity: .9, side: THREE.DoubleSide, roughness: .9 })); sh3.position.set(x, 3.78, z - .3); scene.add(sh3); glow(x, 3.8, z - .3, 1.0, scene, .6); }

  // ---------------------------------------------------------------- people: the staff and two members, built with the same avatars as you
  function npc(look, x, z, ry) { let a; try { a = buildAvatar(look); } catch { a = buildAvatar({ char: 'threepiece' }); } a.position.set(x, 0, z); a.rotation.y = ry; scene.add(a); a.traverse((o) => { if (o.isMesh) { o.castShadow = true; } }); const hand = (i) => a.userData.arms[i].el.children.find((c) => c.isGroup); a.userData.hand = hand; return a; }
  // two-bone reach: point an arm's hand at a world position. arms[0] is the right arm, arms[1] the left.
  const _v = V(), _s = V();
  function reach(av, i, target, w = 1) {
    const arm = av.userData.arms[i]; av.updateMatrixWorld(true); arm.sh.parent.updateMatrixWorld(true);
    _s.setFromMatrixPosition(arm.sh.matrixWorld); _v.copy(target).sub(_s);
    const q = new THREE.Quaternion(); av.getWorldQuaternion(q); _v.applyQuaternion(q.invert()); const sc = av.scale.x || 1; _v.divideScalar(sc);
    const L1 = .3, L2 = .3, d = Math.max(.08, Math.min(L1 + L2 - .002, _v.length()));
    const side = Math.atan2(_v.x, Math.hypot(_v.y, _v.z)) * .9;
    const pitch = Math.atan2(_v.z, -_v.y), alpha = Math.acos(clamp01((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))), bend = Math.PI - Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2))));
    arm.sh.rotation.x = lerp(arm.sh.rotation.x, -(pitch - alpha), w); arm.sh.rotation.z = lerp(arm.sh.rotation.z, side, w); arm.sh.rotation.y = 0; arm.el.rotation.x = lerp(arm.el.rotation.x, -bend, w);
  }
  const handOf = (av) => { if (!av.userData.hand) av.userData.hand = (i) => av.userData.arms[i].el.children.find((c) => c.isGroup); return av.userData.hand; }; // your own character is built without the helper
  const handPos = (av, i, out = V()) => { const h = handOf(av)(i); h.updateWorldMatrix(true, false); return out.setFromMatrixPosition(h.matrixWorld).add(V(0, -.04, 0).applyQuaternion(h.getWorldQuaternion(new THREE.Quaternion()))); };
  const headPos = (av, out = V()) => { const h = av.userData.head; h.updateWorldMatrix(true, false); return out.setFromMatrixPosition(h.matrixWorld); };
  const fwdOf = (av) => V(Math.sin(av.rotation.y), 0, Math.cos(av.rotation.y));
  const STAFF = [];
  const staff = (look, x, z, ry) => { const a = npc(look, x, z, ry); STAFF.push(a); return a; };
  const dealer = staff({ char: 'threepiece', top: '#16161b', legs: '#16161b', hairstyle: 'slick', hair: 0, tie: 'bow', skin: 2, colour: '#c9a25a' }, -30, 4.32, 0);
  const croupier = staff({ char: 'threepiece', top: '#3a0f18', legs: '#16161b', hairstyle: 'bun', hair: 1, tie: 'bow', skin: 0, build: 0, colour: '#c9a25a' }, -32.1, -7.95, 0);
  const bartender = staff({ char: 'threepiece', top: '#efebe2', legs: '#16161b', hairstyle: 'short', hair: 3, beard: 'moustache', tie: 'bow', skin: 1, colour: '#c9a25a' }, -48, -11.05, 0);
  const cashier = staff({ char: 'suit', top: '#1c2a4a', legs: '#1c2a4a', hairstyle: 'quiff', hair: 4, glasses: 'round', tie: 'tie', skin: 3, colour: '#8fb4ff' }, -24, -11.7, 0);
  croupier.rotation.y = 0; // faces south, over the wheel
  const busyArms = new Set(); // avatars whose arms a sequence is driving this frame

  // ================================================================ BLACKJACK: a half-moon table, a shoe, real cards
  const BJ = { x: -30, z: 5.2 }; const bj = new THREE.Group(); bj.position.set(BJ.x, 0, BJ.z); scene.add(bj);
  {
    const shp = new THREE.Shape(); shp.moveTo(-1.6, .35); shp.lineTo(1.6, .35); shp.absellipse(0, .35, 1.6, 1.5, 0, Math.PI, true); // flat edge at the dealer, the curve toward the players
    const body2 = new THREE.Mesh(new THREE.ExtrudeGeometry(shp, { depth: .1, bevelEnabled: true, bevelThickness: .02, bevelSize: .03, bevelSegments: 2, curveSegments: 48 }), darkWood); body2.rotation.x = -Math.PI / 2; body2.position.y = .8; body2.castShadow = body2.receiveShadow = true; bj.add(body2);
    const fc = canvas(1024, 480, (g, w, h) => {
      const gr = g.createRadialGradient(w / 2, h * .2, 40, w / 2, h * .4, w * .7); gr.addColorStop(0, '#1b7a4c'); gr.addColorStop(1, '#0a3d25'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 12000; i++) { g.fillStyle = `rgba(0,0,0,${.06 * Math.random()})`; g.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5); }
      const arcText = (txt, rad, size, col) => { g.save(); g.translate(w / 2, -40); g.font = `600 ${size}px ${SERIF}`; g.fillStyle = col; g.textAlign = 'center'; const step = size * .62 / rad; const a0 = -(txt.length - 1) * step / 2; for (let i = 0; i < txt.length; i++) { const a = a0 + i * step; g.save(); g.rotate(-a); g.translate(0, rad); g.fillText(txt[i], 0, 0); g.restore(); } g.restore(); };
      arcText('BLACKJACK PAYS 3 TO 2', 250, 30, '#e8cf8a'); arcText('DEALER MUST STAND ON 17 AND DRAW TO 16', 300, 19, 'rgba(243,231,207,.8)');
      g.strokeStyle = 'rgba(232,207,138,.75)'; g.lineWidth = 3; g.beginPath(); g.ellipse(w / 2, -40, 340, 330, 0, 0, Math.PI); g.stroke(); g.font = `500 15px ${MONO}`; g.fillStyle = 'rgba(232,207,138,.75)'; g.textAlign = 'center';
      // five betting circles along the curve; the middle one is yours
      for (let k = -2; k <= 2; k++) { const a = Math.PI / 2 + k * .36, px = w / 2 + Math.cos(a) * 1.2 / 3.2 * w * .92, py = (.35 + Math.sin(a) * 1.08) / 1.5 * h; g.strokeStyle = k ? 'rgba(243,231,207,.55)' : '#e8cf8a'; g.lineWidth = k ? 3 : 4; g.beginPath(); g.arc(px, py, 36, 0, 7); g.stroke(); if (!k) { g.beginPath(); g.arc(px, py, 30, 0, 7); g.stroke(); } }
      g.fillStyle = '#e8cf8a'; g.font = `500 22px ${SERIF}`; g.fillText('PARAGI', w / 2, 40);
    });
    const ft = tex(fc); const fg = new THREE.ShapeGeometry(shp, 48); const uv = fg.attributes.uv, ps = fg.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, (ps.getX(i) + 1.6) / 3.2, (ps.getY(i) + 1.15) / 1.5);
    const felt = new THREE.Mesh(fg, new THREE.MeshStandardMaterial({ map: ft, roughness: .95, bumpMap: T.felt, bumpScale: .6 })); felt.rotation.x = -Math.PI / 2; felt.position.y = .925; felt.receiveShadow = true; bj.add(felt);
    felt.userData.sit = 'casino'; clickables.push(felt);
    const railC = new THREE.EllipseCurve(0, .35, 1.6, 1.5, 0, Math.PI, true); const rp = railC.getPoints(64).map((p) => V(p.x, .935, -p.y));
    const rail = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rp), 96, .05, 10, false), M.blackLeather); rail.castShadow = true; bj.add(rail);
    const rail2 = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rp.map((p) => p.clone().multiply(V(1.035, 1, 1)).setY(.91))), 96, .012, 6, false), M.gold); bj.add(rail2);
    box(3.24, .05, .1, M.gold, 0, .93, -.36, bj);
    cyl(.4, .55, .78, darkWood, 0, .39, .1, 24, bj); cyl(.6, .6, .04, M.gold, 0, .02, .1, 24, bj);
    // the chip float in front of the dealer, the shoe on his left, the discard holder on his right
    box(.86, .02, .2, M.black, 0, .93, -.2, bj); const FL = [0x2a5fa8, 0x7a1f8a, 0x121212, 0xb0121e, 0x2a5fa8, 0x7a1f8a, 0x121212, 0xb0121e];
    const flM = {}, flG = new THREE.CylinderGeometry(.026, .026, .005, 16); FL.forEach((c, i) => { flM[c] = flM[c] || std({ color: c, roughness: .4 }); for (let k = 0; k < 10; k++) { const m = new THREE.Mesh(flG, flM[c]); m.rotation.z = Math.PI / 2; m.position.set(-.37 + i * .105 + k * .0055, .962, -.2); bj.add(m); } });
    const shoe = new THREE.Group(); shoe.position.set(1.02, .93, -.42); shoe.rotation.y = -.5; bj.add(shoe); rbox(.16, .1, .3, .02, M.black, 0, .05, 0, shoe); box(.13, .004, .2, std({ color: 0x5a1020, roughness: .6 }), 0, .1, .02, shoe); box(.15, .02, .03, M.gold, 0, .06, .15, shoe);
    rbox(.14, .07, .2, .015, M.glass, -1.04, .965, -.42, bj).castShadow = false;
    // tub chairs round the curve
    for (let k = -2; k <= 2; k++) { const a = Math.PI / 2 + k * .36, x = Math.cos(a) * 2.05, z = .35 + Math.sin(a) * 1.85 - .35; const g = new THREE.Group(); g.position.set(x, 0, z + .35); g.rotation.y = Math.atan2(-x, -(z + .35)) + Math.PI; bj.add(g); cyl(.3, .3, .12, M.blackLeather, 0, .58, 0, 24, g); const back = new THREE.Mesh(new THREE.CylinderGeometry(.32, .3, .45, 24, 1, true, -1.2, 2.4), M.blackLeather); back.material.side = THREE.DoubleSide; back.position.set(0, .86, 0); back.rotation.y = Math.PI; g.add(back); cyl(.04, .05, .5, M.chrome, 0, .27, 0, 10, g); cyl(.26, .3, .03, M.gold, 0, .02, 0, 24, g); }
  }
  // the cards: drawn once each, laid on the felt as real thin cards
  const CW = .1, CH = .14, cardFace = new Map();
  const backT = tex(canvas(176, 248, (g, w, h) => { g.fillStyle = '#fbf8f0'; g.beginPath(); g.roundRect(0, 0, w, h, 14); g.fill(); g.fillStyle = '#5a1020'; g.beginPath(); g.roundRect(10, 10, w - 20, h - 20, 8); g.fill(); g.strokeStyle = 'rgba(214,177,106,.85)'; g.lineWidth = 2; for (let k = -h; k < w + h; k += 14) { g.beginPath(); g.moveTo(k, 10); g.lineTo(k + h, h + 10); g.stroke(); g.beginPath(); g.moveTo(k + h, 10); g.lineTo(k, h + 10); g.stroke(); } g.strokeStyle = '#d6b16a'; g.lineWidth = 4; g.strokeRect(18, 18, w - 36, h - 36); g.save(); g.translate(w / 2, h / 2); g.fillStyle = '#5a1020'; g.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + Math.PI / 6; g.lineTo(Math.cos(a) * 34, Math.sin(a) * 34); } g.closePath(); g.fill(); g.strokeStyle = '#e8cf8a'; g.lineWidth = 3; g.stroke(); g.restore(); }));
  const backM = new THREE.MeshStandardMaterial({ map: backT, roughness: .5, transparent: true, alphaTest: .5 });
  function faceM(c) {
    const key = c.r + c.s; if (cardFace.has(key)) return cardFace.get(key);
    const red = c.s === '♥' || c.s === '♦', col = red ? '#b0121e' : '#141414';
    const t = tex(canvas(176, 248, (g, w, h) => {
      g.fillStyle = '#fbf8f0'; g.beginPath(); g.roundRect(0, 0, w, h, 14); g.fill(); g.strokeStyle = 'rgba(0,0,0,.15)'; g.lineWidth = 2; g.stroke(); g.fillStyle = col; g.textAlign = 'center';
      const corner = () => { g.font = '700 44px Georgia, serif'; g.fillText(c.r, 28, 48); g.font = '36px Georgia, serif'; g.fillText(c.s, 28, 84); };
      corner(); g.save(); g.translate(w, h); g.rotate(Math.PI); corner(); g.restore();
      if ('JQK'.includes(c.r)) { g.strokeStyle = '#c9a25a'; g.lineWidth = 3; g.strokeRect(40, 36, w - 80, h - 72); g.fillStyle = red ? 'rgba(176,18,30,.12)' : 'rgba(20,20,20,.08)'; g.fillRect(42, 38, w - 84, h - 76); g.fillStyle = col; g.font = '700 74px Georgia, serif'; g.fillText(c.r, w / 2, h / 2 + 8); g.font = '34px Georgia, serif'; g.fillText(c.s, w / 2, h / 2 + 52); }
      else if (c.r === 'A') { g.font = '110px Georgia, serif'; g.fillText(c.s, w / 2, h / 2 + 32); }
      else { const n = +c.r, cols = n <= 3 ? [w / 2] : [w / 2 - 30, w / 2 + 30], per = Math.ceil(n / cols.length); g.font = '40px Georgia, serif'; let k = 0; cols.forEach((x) => { const m = Math.min(per, n - k); for (let i = 0; i < m; i++) { const y = 60 + (m === 1 ? 72 : i * (150 / (m - 1))); g.save(); g.translate(x, y + 12); if (y > h / 2 + 4) g.rotate(Math.PI); g.fillText(c.s, 0, 0); g.restore(); k++; } }); if (n > 7 && n % 2) { g.fillText(c.s, w / 2, h / 2 + 12); } }
    }));
    const m = new THREE.MeshStandardMaterial({ map: t, color: 0xcfcac0, roughness: .6, alphaTest: .5 }); cardFace.set(key, m); return m;
  }
  const cardG = new THREE.PlaneGeometry(CW, CH);
  function makeCard(c) { const g = new THREE.Group(); const f = new THREE.Mesh(cardG, faceM(c)); f.rotation.x = -Math.PI / 2; f.position.y = .0005; const b = new THREE.Mesh(cardG, backM); b.rotation.x = Math.PI / 2; b.position.y = -.0005; f.castShadow = b.castShadow = true; g.add(f, b); bj.add(g); return g; }
  const SHOE = V(.98, 1.03, -.32), DISCARD = V(-1.04, 1.0, -.42);
  const bjState = { cards: [], pc: 0, dc: 0, pcs: [0, 0, 0, 0, 0], hole: null, bet: null, betAmt: 0, keepAmt: 0, clearAt: 0, stacks: [null, null, null, null, null] };
  // the five places round the curve, first base (seat 0) on the dealer's left. Seat 2 is the middle one the solo game uses.
  const BJC = V(0, 0, -.2), seatTh = (s) => (2 - s) * .36, seatDir = (s) => V(Math.sin(seatTh(s)), 0, Math.cos(seatTh(s)));
  const seatCard = (s, i) => { const d = seatDir(s), tn = V(d.z, 0, -d.x); return BJC.clone().addScaledVector(d, .78 - i * .03).addScaledVector(tn, -.05 + i * .062).setY(.929 + i * .0012); };
  const seatSpot = (s) => BJC.clone().addScaledVector(seatDir(s), 1.0).setY(.928);
  const seatHome = (s) => BJC.clone().addScaledVector(seatDir(s), 1.55).setY(.93);
  // chips: real-size stacks (a touch bigger so they read), denominations by colour
  const CHIPC = { 5000: 0xb0121e, 1000: 0x161616, 500: 0x6a1f8a, 100: 0x2a5fa8 };
  const chipSide = tex(canvas(128, 16, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#000'; for (let x = 0; x < w; x += 16) g.fillRect(x, 0, 8, h); }));
  const chipTop = tex(canvas(64, 64, (g) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(32, 32, 32, 0, 7); g.fill(); g.fillStyle = '#000'; for (let k = 0; k < 8; k++) { g.save(); g.translate(32, 32); g.rotate(k / 8 * Math.PI * 2); g.fillRect(-4, -32, 8, 9); g.restore(); } g.strokeStyle = '#d6b16a'; g.lineWidth = 2; g.beginPath(); g.arc(32, 32, 19, 0, 7); g.stroke(); }));
  const chipMats = {}; Object.entries(CHIPC).forEach(([v, c]) => { const side = std({ color: c, roughness: .35, map: chipSide }), top = std({ color: c, roughness: .35, map: chipTop }); side.map = chipSide.clone(); side.map.needsUpdate = true; chipMats[v] = [side, top, top]; });
  const chipGeo = new THREE.CylinderGeometry(.026, .026, .0055, 24);
  function chipStack(amount, parent) { const g = new THREE.Group(); parent.add(g); let left = amount, n = 0, col = 0; for (const v of [5000, 1000, 500, 100]) { while (left >= v && n < 40) { const m = new THREE.Mesh(chipGeo, chipMats[v]); const k = n % 14; if (n && k === 0) col++; m.position.set(col * .058, .003 + k * .0056, 0); m.rotation.y = Math.random() * 6; m.castShadow = true; g.add(m); left -= v; n++; } } return g; }
  const BETSPOT = V(0, .928, .8), TRAY = V(0, .95, -.2);
  function setBet(amount) { if (bjState.bet) { bj.remove(bjState.bet); bjState.bet = null; } bjState.betAmt = amount; if (amount > 0) { bjState.bet = chipStack(amount, bj); bjState.bet.position.copy(BETSPOT); } }
  async function slide(obj, to, dur, lift = 0) { const from = obj.position.clone(); await play(dur, (k) => { const e = ease(k); obj.position.lerpVectors(from, to, e); obj.position.y += Math.sin(k * Math.PI) * lift; }); }
  // the dealer's hands follow what they are doing: from the shoe to the spot, a flip of the hole card, the sweep
  let dealerT = null; // { i, target, w }
  async function dealCard(who, c, hidden, seat = 2) {
    const i = who === 'd' ? bjState.dc++ : bjState.pcs[seat]++, card = makeCard(c || { r: 'A', s: '♠' }); card.rotation.z = Math.PI; card.position.copy(SHOE); card.rotation.y = -.5;
    const to = who === 'd' ? V(-.14 + i * .1, .929 + i * .0012, -.02) : seatCard(seat, i);
    const ry = (who === 'd' ? 0 : seatTh(seat)) + (Math.random() - .5) * .08, faceUp = !hidden; bjState.cards.push(card); if (hidden) bjState.hole = card;
    const from = card.position.clone(), arm = 1;
    await play(.18, (k) => { dealerT = { i: arm, target: bj.localToWorld(from.clone().add(V(0, .02, 0))), w: easeOut(k) }; });
    await play(.42, (k) => { const e = easeOut(k); card.position.lerpVectors(from, to, e); card.position.y += Math.sin(k * Math.PI) * .07; card.rotation.y = lerp(-.5, ry, e); if (faceUp) card.rotation.z = Math.PI * (1 - clamp01((k - .15) / .7)); dealerT = { i: arm, target: bj.localToWorld(card.position.clone().add(V(0, .03, 0))), w: k < .6 ? 1 : 1 - (k - .6) / .4 }; });
    card.position.copy(to); if (faceUp) card.rotation.z = 0; dealerT = null;
  }
  async function revealHole(face) { const c = bjState.hole; if (!c) return; bjState.hole = null; if (face) c.children[0].material = faceM(face); const p0 = c.position.clone(); await play(.45, (k) => { const e = ease(k); c.rotation.z = Math.PI * (1 - e); c.position.y = p0.y + Math.sin(k * Math.PI) * .05; c.position.x = p0.x + Math.sin(k * Math.PI) * .03; dealerT = { i: 0, target: bj.localToWorld(c.position.clone().add(V(0, .02, 0))), w: Math.sin(k * Math.PI) }; }); c.position.copy(p0); c.rotation.z = 0; dealerT = null; }
  async function sweepCards() { const cs = bjState.cards.splice(0); bjState.pc = 0; bjState.dc = 0; bjState.pcs = [0, 0, 0, 0, 0]; bjState.hole = null; if (!cs.length) return; await Promise.all(cs.map(async (c, i) => { await wait(i * .05); const to = DISCARD.clone().add(V(0, i * .001, 0)); const p0 = c.position.clone(); await play(.4, (k) => { const e = ease(k); c.position.lerpVectors(p0, to, e); c.position.y += Math.sin(k * Math.PI) * .05; c.rotation.z = c.rotation.z > 1 ? Math.PI : lerp(0, Math.PI, e); dealerT = { i: 0, target: bj.localToWorld(c.position.clone()), w: Math.sin(k * Math.PI) }; }); bj.remove(c); })); dealerT = null; }
  async function settleChips(kind, bet) {
    const st0 = bjState.bet; bjState.clearAt = NOW + 2.6;
    if (kind === 'lose' && st0) { await wait(.4); await slide(st0, TRAY.clone(), .5, .04); bj.remove(st0); bjState.bet = null; }
    if ((kind === 'win' || kind === 'bj') && st0) { const pay = chipStack(Math.floor(bet * (kind === 'bj' ? 1.5 : 1)), bj); pay.position.copy(TRAY); await wait(.3); await slide(pay, BETSPOT.clone().add(V(.08, 0, .02)), .55, .05); await wait(.6); await Promise.all([slide(pay, V(.1, .93, 1.35), .45), slide(st0, V(0, .93, 1.35), .45)]); bj.remove(pay); bj.remove(st0); bjState.bet = null; }
    if (kind === 'push' && st0) { await wait(.9); }
    await wait(.3); if (bjState.clearAt) setBet(bjState.keepAmt);
  }

  // ================================================================ ROULETTE: the wheel lands the ball where the game says
  const RL = { x: -31, z: -6.6 }; const rl = new THREE.Group(); rl.position.set(RL.x, 0, RL.z); scene.add(rl);
  const RLS = { W: 0, wv: .5, spin: null, ball: { a: 0, r: .43, y: .035 }, bets: [], chips: [], pending: null, busyUntil: 0, dolly: null };
  // betting layout: numbers in three rows, zero at the wheel end, the outside bets underneath
  const LAY = { w: 2.2, h: 1.5, cx: .55 };
  const cellUV = (k) => { if (typeof k === 'number') { if (k === 0) return [134, 104]; const i = Math.floor((k - 1) / 3), j = 3 - (k - i * 3); return [163 + i * 28, 54 + j * 50]; } const o = ['red', 'black', 'odd', 'even', 'low', 'high'].indexOf(k); return [178 + o * 56, 206]; };
  const cellPos = (k) => { const [cx, cy] = cellUV(k); return V(LAY.cx + (cx / 512 - .5) * LAY.w, .935, (cy / 256 - .5) * LAY.h); };
  {
    rbox(3.4, .9, 1.8, .08, darkWood, 0, .45, 0, rl); box(3.44, .04, 1.84, M.gold, 0, .9, 0, rl);
    const lt = tex(canvas(512, 256, (c, w, h) => { c.fillStyle = '#0f4a2e'; c.fillRect(0, 0, w, h); for (let i = 0; i < 5000; i++) { c.fillStyle = `rgba(0,0,0,${.07 * Math.random()})`; c.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5); } c.strokeStyle = '#e8d9b0'; c.lineWidth = 2;
      for (let i = 0; i < 12; i++) for (let j = 0; j < 3; j++) { const n = i * 3 + (3 - j); c.fillStyle = REDS.has(n) ? '#a3121e' : '#111'; c.fillRect(150 + i * 28, 30 + j * 50, 26, 48); c.fillStyle = '#f3e7cf'; c.font = '600 14px Inter'; c.textAlign = 'center'; c.fillText(String(n), 163 + i * 28, 60 + j * 50); }
      c.fillStyle = '#0e6b3a'; c.fillRect(120, 30, 28, 148); c.fillStyle = '#f3e7cf'; c.fillText('0', 134, 108); c.strokeRect(118, 28, 370, 152);
      ['RED', 'BLACK', 'ODD', 'EVEN', '1-18', '19-36'].forEach((t, o) => { c.fillStyle = o === 0 ? '#a3121e' : o === 1 ? '#111' : 'rgba(0,0,0,.15)'; c.fillRect(151 + o * 56, 188, 54, 36); c.strokeRect(151 + o * 56, 188, 54, 36); c.fillStyle = '#f3e7cf'; c.font = '600 12px Inter'; c.fillText(t, 178 + o * 56, 210); });
      c.textAlign = 'left'; c.font = '500 18px Cinzel, serif'; c.fillStyle = '#d6b16a'; c.fillText('PARAGI', 14, 236); }));
    const lay = plane(LAY.w, LAY.h, new THREE.MeshStandardMaterial({ map: lt, roughness: .95, bumpMap: T.felt, bumpScale: .5 }), LAY.cx, .925, 0, 0, -Math.PI / 2, rl); lay.receiveShadow = true;
    box(3.2, .02, 1.6, feltM, 0, .912, 0, rl);
    lay.userData.sit = 'roulette'; clickables.push(lay);
    for (const sx of [-.2, .9]) { const st2 = new THREE.Group(); st2.position.set(sx, 0, 1.45); rl.add(st2); cyl(.25, .25, .08, M.blackLeather, 0, .82, 0, 16, st2); cyl(.03, .1, .8, M.brass, 0, .41, 0, 8, st2); }
  }
  const WX = -1.05, wg = new THREE.Group(); wg.position.set(WX, .93, 0); rl.add(wg);
  const spinG = new THREE.Group(); spinG.userData.dyn = 1; spinG.position.y = .02; wg.add(spinG);
  const ballM = new THREE.Mesh(new THREE.SphereGeometry(.016, 16, 12), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .1, clearcoat: 1 })); ballM.castShadow = true; ballM.userData.dyn = 1; wg.add(ballM);
  {
    const prof = (pts) => pts.map(([x, y]) => new THREE.Vector2(x, y));
    const bowl = new THREE.Mesh(new THREE.LatheGeometry(prof([[.0, -.02], [.74, -.02], [.78, .02], [.8, .1], [.76, .13], [.7, .12], [.62, .07], [.5, .03]]), 72), darkWood); bowl.castShadow = bowl.receiveShadow = true; wg.add(bowl);
    wg.add(new THREE.Mesh(new THREE.LatheGeometry(prof([[.68, .118], [.6, .07], [.52, .045]]), 72), new THREE.MeshPhysicalMaterial({ color: 0x2a170c, roughness: .25, clearcoat: 1, clearcoatRoughness: .05 })));
    const rimG = new THREE.Mesh(new THREE.TorusGeometry(.785, .018, 10, 96), M.gold); rimG.rotation.x = Math.PI / 2; rimG.position.y = .12; wg.add(rimG);
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2, d = new THREE.Mesh(new THREE.ConeGeometry(.012, .05, 4), M.gold); d.position.set(Math.cos(a) * .58, .07, Math.sin(a) * .58); d.rotation.z = Math.PI / 2; d.rotation.y = -a; wg.add(d); }
    const pm = { r: new THREE.MeshPhysicalMaterial({ color: 0x9c0f1b, roughness: .3, clearcoat: 1 }), b: new THREE.MeshPhysicalMaterial({ color: 0x0c0c0c, roughness: .3, clearcoat: 1 }), z: new THREE.MeshPhysicalMaterial({ color: 0x0d6a38, roughness: .3, clearcoat: 1 }) };
    const sg = Math.PI * 2 / 37;
    ORD.forEach((n, k) => { const a0 = k * sg, mt = n === 0 ? pm.z : REDS.has(n) ? pm.r : pm.b; const pk = new THREE.Mesh(new THREE.RingGeometry(.36, .5, 3, 1, a0, sg), mt); pk.rotation.x = -Math.PI / 2; pk.position.y = .015; spinG.add(pk);
      const nb = new THREE.Mesh(new THREE.RingGeometry(.5, .56, 3, 1, a0, sg), mt); nb.rotation.x = -Math.PI / 2; nb.position.y = .03; spinG.add(nb);
      const fr = new THREE.Mesh(new THREE.BoxGeometry(.14, .035, .006), M.gold); fr.position.set(Math.cos(a0) * .43, .032, -Math.sin(a0) * .43); fr.rotation.y = a0; spinG.add(fr); });
    const numT = tex(canvas(512, 512, (c) => { c.translate(256, 256); c.fillStyle = '#f3e7cf'; c.font = '600 22px Inter'; c.textAlign = 'center'; ORD.forEach((n, k) => { c.save(); c.rotate(-(k + .5) * sg + Math.PI / 2); c.fillText(String(n), 0, -232); c.restore(); }); }));
    const nums = new THREE.Mesh(new THREE.CircleGeometry(.56, 64), new THREE.MeshBasicMaterial({ map: numT, transparent: true, depthWrite: false })); nums.rotation.x = -Math.PI / 2; nums.rotation.z = Math.PI / 2; nums.position.y = .034; spinG.add(nums);
    spinG.add(new THREE.Mesh(new THREE.LatheGeometry(prof([[.37, .02], [.34, .05], [.2, .1], [.08, .13], [.0, .14]]), 64), darkWood));
    spinG.add(new THREE.Mesh(new THREE.LatheGeometry(prof([[.2, .1], [.1, .13], [.04, .15], [.0, .16]]), 48), M.gold));
    const tur = new THREE.Mesh(new THREE.CylinderGeometry(.018, .025, .14, 12), M.gold); tur.position.y = .23; spinG.add(tur);
    for (let k = 0; k < 4; k++) { const arm = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, .2, 8), M.gold); arm.rotation.z = Math.PI / 2; arm.rotation.y = k * Math.PI / 2; arm.position.y = .27; spinG.add(arm); const kn = new THREE.Mesh(new THREE.SphereGeometry(.02, 12, 8), M.gold); kn.position.set(Math.cos(k * Math.PI / 2) * .1, .27, Math.sin(k * Math.PI / 2) * .1); spinG.add(kn); }
    const tk = new THREE.Mesh(new THREE.SphereGeometry(.03, 12, 8), M.gold); tk.position.y = .31; spinG.add(tk);
    const hit = new THREE.Mesh(new THREE.CylinderGeometry(.8, .8, .35, 24), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = .1; wg.add(hit); hit.userData.sit = 'roulette'; clickables.push(hit);
  }
  mergeLocal(spinG);
  const SG = Math.PI * 2 / 37, pocketA = (n) => (ORD.indexOf(n) + .5) * SG;
  RLS.ball.k = 0; RLS.last = 0;
  function placeBall() { const b = RLS.ball, phi = b.inPocket != null ? RLS.W + pocketA(b.inPocket) : b.a; ballM.position.set(Math.cos(phi) * b.r, b.y, -Math.sin(phi) * b.r); }
  RLS.ball.inPocket = 0;
  // the dolly: a little crystal marker the croupier puts on the winning number
  const dolly = new THREE.Group(); dolly.userData.dyn = 1; { const c = new THREE.Mesh(new THREE.CylinderGeometry(.018, .022, .06, 12), M.crystal); c.position.y = .03; dolly.add(c); const t = new THREE.Mesh(new THREE.SphereGeometry(.02, 12, 8), M.gold); t.position.y = .065; dolly.add(t); } dolly.visible = false; rl.add(dolly);
  function showRlBets(list) { RLS.chips.forEach((c) => rl.remove(c)); RLS.chips = []; RLS.bets = list; list.forEach(([k, amt]) => { const s = chipStack(amt, rl); s.scale.setScalar(.8); s.position.copy(cellPos(k)); s.userData.key = k; RLS.chips.push(s); }); }
  async function rlSpin(win, durMs) {
    const dur = durMs / 1000; RLS.busyUntil = NOW + dur + 3.2; dolly.visible = false;
    // the croupier takes the ball from the last pocket, then flicks it round the track against the turn of the wheel
    const b = RLS.ball; const W0 = RLS.W, pa = pocketA(win);
    await play(.5, (k) => { reachT.croupier = { i: 0, target: rl.localToWorld(V(WX + .45, 1.0, .35)), w: Math.sin(k * Math.PI) }; });
    const turns = 7 + Math.random() * 2, wTurns = 1.6 + Math.random() * .6, A0 = W0 + pa + turns * Math.PI * 2 + Math.random() * .6;
    b.inPocket = null; RLS.spin = { t: 0, dur: dur - .5, W0, wTurns, A0, pa, win };
    await wait(dur - .5); RLS.spin = null; b.inPocket = win; b.r = .43; b.y = .035; RLS.W = W0 + wTurns * Math.PI * 2;
    // the dolly goes on the number, losing chips are raked in, winners are paid
    await play(.6, (k) => { reachT.croupier = { i: 0, target: rl.localToWorld(cellPos(win).add(V(0, .05, 0))), w: Math.sin(k * Math.PI) }; if (k > .5) { dolly.visible = true; dolly.position.copy(cellPos(win)).add(V(0, -.005, 0)); } });
    const c = win === 0 ? 'green' : REDS.has(win) ? 'red' : 'black';
    const wins = (k) => (typeof k === 'number' ? k === win : win !== 0 && (k === c || (k === 'odd' && win % 2) || (k === 'even' && win % 2 === 0) || (k === 'low' && win <= 18) || (k === 'high' && win >= 19)));
    const losers = RLS.chips.filter((s) => !wins(s.userData.key)), winners = RLS.chips.filter((s) => wins(s.userData.key));
    await Promise.all(losers.map((s, i) => wait(i * .05).then(() => slide(s, V(WX + .6, .935, -.55), .5, .02)).then(() => rl.remove(s))));
    await Promise.all(winners.map((s) => { const pay = chipStack(Math.min(40000, (RLS.bets.find(([k]) => k === s.userData.key) || [0, 100])[1] * (typeof s.userData.key === 'number' ? 35 : 1)), rl); pay.scale.setScalar(.8); pay.position.set(WX + .6, .935, -.55); return slide(pay, s.position.clone().add(V(.05, 0, .02)), .6, .04).then(() => wait(.5)).then(() => Promise.all([slide(pay, V(s.position.x, .935, 1.1), .4), slide(s, V(s.position.x, .935, 1.1), .4)])).then(() => { rl.remove(pay); rl.remove(s); }); }));
    RLS.chips = []; if (RLS.pending) { showRlBets(RLS.pending); RLS.pending = null; }
  }
  function stepRoulette(dt) {
    const s = RLS.spin, b = RLS.ball;
    if (!s) { RLS.W += RLS.wv * dt; placeBall(); spinG.rotation.y = RLS.W; return; }
    s.t += dt; const x = clamp01(s.t / s.dur), e = 1 - Math.pow(1 - x, 2.2);
    RLS.W = s.W0 + s.wTurns * Math.PI * 2 * e; spinG.rotation.y = RLS.W;
    // ball: fast round the outer track, slows, drops down the cone, rattles over the frets, settles in the pocket
    const be = 1 - Math.pow(1 - x, 1.7), rel = (s.A0 - (s.W0 + s.pa)) * (1 - be);
    const phi = RLS.W + s.pa + rel; const drop = clamp01((x - .62) / .2);
    b.r = lerp(.645, .43, ease(drop)); b.y = lerp(.105, .035, ease(drop)) + (drop > 0 && x < .93 ? Math.abs(Math.sin(x * 70)) * .018 * (1 - x) * 4 * Math.min(1, drop * 3) : 0);
    ballM.position.set(Math.cos(phi) * b.r, b.y, -Math.sin(phi) * b.r);
  }
  const reachT = {}; // croupier, cashier, bartender reach targets for this frame

  // ================================================================ SLOTS: six machines along the south wall
  const SLOT = []; const symCount = SLOT_SYMS.length;
  const stripT = tex(canvas(symCount * 128, 128, (g) => { for (let i = 0; i < symCount; i++) { const gr = g.createLinearGradient(i * 128, 0, i * 128 + 128, 0); gr.addColorStop(0, '#d9d3c4'); gr.addColorStop(.5, '#fffdf6'); gr.addColorStop(1, '#d9d3c4'); g.fillStyle = gr; g.fillRect(i * 128, 0, 128, 128); g.save(); g.translate(i * 128 + 64, 64); g.rotate(Math.PI / 2); drawSymbol(g, SLOT_SYMS[i], 92); g.restore(); g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(i * 128, 0, 2, 128); } }));
  const reelM = std({ map: stripT, roughness: .5 }); const slotGlass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .05, transparent: true, opacity: .07, clearcoat: 1, depthWrite: false, envMapIntensity: .5 }); const payLine = new THREE.MeshBasicMaterial({ color: 0xff3030, transparent: true, opacity: .7 });
  const NAMES = [['GOLDEN', 'SEVENS'], ['ROYAL', 'CROWN'], ['DIAMOND', 'MILE'], ['LUCKY', 'SHOE'], ['CHERRY', 'GOLD'], ['THE', 'JACKPOT']];
  const bulbG = new THREE.SphereGeometry(.014, 8, 6);
  function slotMachine(x, z, i) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = Math.PI; scene.add(g); // faces north (local +z is the front)
    const tone = [0x5a1020, 0x101a33, 0x142a22, 0x2a1a0e, 0x3a0f18, 0x111111][i];
    const cab = new THREE.MeshPhysicalMaterial({ color: tone, roughness: .3, metalness: .4, clearcoat: 1, clearcoatRoughness: .1 });
    box(.72, .78, .62, darkWood, 0, .39, 0, g); box(.74, .03, .64, M.gold, 0, .79, 0, g);
    rbox(.66, 1.02, .52, .05, cab, 0, 1.3, -.02, g);
    box(.62, .1, .3, cab, 0, .9, .3, g).rotation.x = -.35; // button deck
    [[-.2, 0xff4040], [-.07, 0xffd060], [.06, 0x40c0ff], [.19, 0x40ff90]].forEach(([bx, c]) => { const bt = cyl(.022, .022, .015, new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(1.2) }), bx, .955, .33, 12, g); bt.rotation.x = -.35; });
    [[0, 1.5, .5, .03], [0, 1.16, .5, .03], [-.235, 1.33, .03, .36], [.235, 1.33, .03, .36]].forEach(([fx, fy, fw, fh]) => box(fw, fh, .05, M.gold, fx, fy, .275, g)); box(.48, .34, .02, M.black, 0, 1.33, .01, g); // the reel window frame, dark behind
    const reels = []; for (let k = 0; k < 3; k++) { const rg = new THREE.Group(); rg.userData.dyn = 1; rg.position.set(-.15 + k * .15, 1.33, .165); g.add(rg); const rm = new THREE.Mesh(new THREE.CylinderGeometry(.11, .11, .135, 32, 1, true), reelM); rm.rotation.z = Math.PI / 2; rg.add(rm); [-1, 1].forEach((s) => { const cap = new THREE.Mesh(new THREE.CircleGeometry(.11, 24), M.black); cap.position.x = s * .068; cap.rotation.y = s * Math.PI / 2; rg.add(cap); }); const st0 = Math.floor(Math.random() * symCount); rg.rotation.x = (st0 + .5) / symCount * Math.PI * 2; reels.push({ g: rg, a: rg.rotation.x, spin: null }); }
    const win = box(.46, .3, .005, slotGlass, 0, 1.33, .295, g); win.castShadow = false;
    box(.46, .004, .004, payLine, 0, 1.33, .299, g);
    // the topper sign with chasing bulbs
    const sc = canvas(256, 128, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1a0a04'); gr.addColorStop(1, '#3a1a08'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.textAlign = 'center'; c.fillStyle = '#ffd98a'; c.font = `600 34px ${SERIF}`; c.fillText(NAMES[i][0], w / 2, 52); c.fillStyle = '#ff6a5a'; c.font = `700 40px ${SERIF}`; c.fillText(NAMES[i][1], w / 2, 100); });
    textPlane(sc, .58, .29, 0, 2.0, .2, 0, true, g); box(.66, .37, .2, cab, 0, 2.0, .08, g);
    const bA = new THREE.MeshBasicMaterial({ color: 0xffd38a }), bB = new THREE.MeshBasicMaterial({ color: 0xffd38a });
    for (let k = 0; k < 22; k++) { const u = k / 22; let bx, by; if (u < .3) { bx = -.31 + u / .3 * .62; by = 2.17; } else if (u < .5) { bx = .31; by = 2.17 - (u - .3) / .2 * .34; } else if (u < .8) { bx = .31 - (u - .5) / .3 * .62; by = 1.83; } else { bx = -.31; by = 1.83 + (u - .8) / .2 * .34; } const bl = new THREE.Mesh(bulbG, k % 2 ? bA : bB); bl.position.set(bx, by, .19); g.add(bl); }
    // the lever on the right
    const lev = new THREE.Group(); lev.userData.dyn = 1; lev.position.set(.36, 1.28, 0); g.add(lev); cyl(.05, .05, .06, M.chrome, 0, 0, 0, 16, lev).rotation.z = Math.PI / 2; const stick = new THREE.Group(); stick.position.x = .04; lev.add(stick); cyl(.012, .012, .42, M.chrome, 0, .21, 0, 10, stick); const knob = new THREE.Mesh(new THREE.SphereGeometry(.04, 16, 12), new THREE.MeshPhysicalMaterial({ color: 0xb0121e, roughness: .15, clearcoat: 1 })); knob.position.y = .43; stick.add(knob);
    box(.4, .05, .12, M.chrome, 0, .82, .3, g); // coin tray
    // a stool in front
    const stl = new THREE.Group(); stl.position.set(0, 0, .85); g.add(stl); cyl(.2, .2, .08, M.blackLeather, 0, .72, 0, 20, stl); cyl(.025, .025, .7, M.chrome, 0, .36, 0, 8, stl); cyl(.18, .2, .03, M.chrome, 0, .02, 0, 20, stl); new THREE.Mesh(new THREE.TorusGeometry(.15, .01, 6, 20), M.chrome);
    const hit = new THREE.Mesh(new THREE.BoxGeometry(.7, 1.9, .6), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 1.1; g.add(hit); hit.userData.sit = 'slots'; clickables.push(hit);
    const m = { g, reels, bA, bB, stick, flash: 0, x, z, i }; SLOT.push(m); return m;
  }
  for (let i = 0; i < 6; i++) slotMachine(-36.6 + i * 1.6, Z1 - .62, i);
  const MY_SLOT = SLOT[2];
  function stepSlots(dt, t) {
    SLOT.forEach((m, i) => { const fl = m.flash > NOW; const ph = Math.floor(t * (fl ? 14 : 3) + i) % 2; m.bA.color.setRGB(ph ? 2.2 : .35, ph ? 1.6 : .25, ph ? .8 : .12); m.bB.color.setRGB(ph ? .35 : 2.2, ph ? .25 : 1.6, ph ? .12 : .8);
      m.reels.forEach((rr) => { const s = rr.spin; if (!s) return; s.t += dt; if (s.t >= s.dur) { rr.a = s.to; rr.spin = null; } else { const x = s.t / s.dur; const e = x < .15 ? x * x / .3 : (x - .075) / .925; const over = x > .92 ? Math.sin((x - .92) / .08 * Math.PI) * .06 : 0; rr.a = s.from + (s.to - s.from) * Math.min(1, e) + over; } rr.g.rotation.x = rr.a; }); });
  }
  async function slSpin(res, stops) {
    const m = MY_SLOT; await play(.35, (k) => { m.stick.rotation.x = Math.sin(k * Math.PI / 2) * 1.1; }); play(.4, (k) => { m.stick.rotation.x = (1 - easeOut(k)) * 1.1; });
    m.reels.forEach((rr, k) => { const target = (res[k] + .5) / symCount * Math.PI * 2; let to = target; while (to < rr.a + Math.PI * 2 * (4 + k)) to += Math.PI * 2; rr.spin = { t: 0, dur: (stops[k] - 350) / 1000, from: rr.a, to }; });
  }

  // ================================================================ the cashier's cage
  {
    const cx = -24, cz = Z0 + 2.4; box(3.8, 1.1, .7, darkWood, cx, .55, cz); box(3.9, .05, .8, marbleTop, cx, 1.125, cz);
    for (let x = -1.85; x <= 1.85; x += .09) { if (Math.abs(x + .8) < .35 || Math.abs(x - .8) < .35) { cyl(.008, .008, .5, M.brass, cx + x, 2.35, cz + .3, 6); continue; } cyl(.008, .008, 1.5, M.brass, cx + x, 1.85, cz + .3, 6); }
    box(3.8, .06, .08, M.brass, cx, 2.6, cz + .3); box(3.8, .06, .08, M.brass, cx, 2.1, cz + .3); [-.8, .8].forEach((x) => { const a = new THREE.Mesh(new THREE.TorusGeometry(.35, .02, 8, 24, Math.PI), M.brass); a.position.set(cx + x, 1.75, cz + .3); scene.add(a); });
    box(.05, 1.5, 2.4, darkWood, cx - 1.95, 1.85, Z0 + 1.2);
    const sgn = canvas(512, 128, (c, w, h) => { c.fillStyle = '#0d0b08'; c.fillRect(0, 0, w, h); c.strokeStyle = '#c9a25a'; c.lineWidth = 3; c.strokeRect(6, 6, w - 12, h - 12); c.textAlign = 'center'; c.fillStyle = '#f3dfb0'; c.font = `600 46px ${SERIF}`; c.fillText('CASHIER', w / 2, 62); c.fillStyle = 'rgba(243,231,207,.75)'; c.font = `500 18px ${MONO}`; c.fillText('PLAY CHIPS ONLY · NOTHING TO CASH OUT', w / 2, 100); });
    textPlane(sgn, 2.4, .6, cx, 3.0, cz + .34, 0, true); box(2.5, .7, .04, M.black, cx, 3.0, cz + .31);
    // chip racks on the back counter
    for (let k = 0; k < 6; k++) { const s = chipStack([5000, 1000, 500, 100, 1000, 5000][k] * 12, scene); s.position.set(cx - 1.2 + k * .42, 1.15, cz - .15); }
    const counter = box(3.8, 1.6, .3, new THREE.MeshBasicMaterial({ visible: false }), cx, 1.6, cz + .5); counter.userData.act = 'cashier'; clickables.push(counter);
    box(3.6, .03, .03, M.led, cx, 2.66, cz + .3);
  }

  // ================================================================ THE BAR: marble top, back bar of lit bottles, a bartender
  const BAR = { x0: X0 + 3.5, x1: X0 + 14, front: Z0 + 3.6, depth: .95, h: 1.12, seatX: -48 };
  {
    const cx = (BAR.x0 + BAR.x1) / 2, L = BAR.x1 - BAR.x0, zc = BAR.front - BAR.depth / 2;
    box(L, BAR.h - .06, BAR.depth - .1, darkWood, cx, (BAR.h - .06) / 2, zc + .05);
    for (let x = BAR.x0 + .5; x < BAR.x1 - .3; x += .9) box(.6, .7, .02, M.panel, x + .2, .55, BAR.front + .005);
    box(L + .1, .06, BAR.depth + .08, marbleTop, cx, BAR.h - .03, zc); box(L + .12, .02, .03, M.gold, cx, BAR.h - .07, BAR.front + .05);
    const rail = cyl(.025, .025, L, M.brass, cx, .2, BAR.front + .22, 12); rail.rotation.z = Math.PI / 2;
    box(L, .03, .03, M.led, cx, .05, BAR.front + .02);
    // the speed rail on the bartender's side, under the top
    box(L - .4, .12, .14, M.chrome, cx, .9, zc - BAR.depth / 2 + .05);
    // the back bar: a low cabinet, a mirror, three lit glass shelves of bottles
    const bz = Z0 + .55; box(L, 1.0, .6, darkWood, cx, .5, bz); box(L + .05, .04, .64, marbleTop, cx, 1.02, bz);
    const mir = new THREE.Mesh(new THREE.PlaneGeometry(L - .4, 1.9), new THREE.MeshStandardMaterial({ color: 0x8a7a6a, metalness: 1, roughness: .08 })); mir.position.set(cx, 2.15, Z0 + .26); scene.add(mir);
    let bi = 0; for (let s = 0; s < 3; s++) { const y = 1.3 + s * .55; box(L - .3, .02, .3, M.glass, cx, y, Z0 + .45).castShadow = false; box(L - .3, .015, .015, M.led, cx, y - .02, Z0 + .58); for (let x = BAR.x0 + .35; x < BAR.x1 - .3; x += .2 + rnd() * .06) { const kind = bi++ % BOTTLE.length; const b = new THREE.Mesh(BOTTLE[kind], BOTTLE_M[(bi * 7) % BOTTLE_M.length]); b.position.set(x, y + .01, Z0 + .42 + (rnd() - .5) * .06); b.scale.setScalar(.85 + rnd() * .25); scene.add(b); } }
    
    box(L, .3, .4, darkWood, cx, 3.0, Z0 + .4);
    const sgn = canvas(512, 96, (c, w, h) => { c.fillStyle = '#0d0b08'; c.fillRect(0, 0, w, h); c.textAlign = 'center'; c.fillStyle = '#e8cf8a'; c.font = `600 40px ${SERIF}`; c.fillText('THE WHISKY BAR', w / 2, 62); });
    textPlane(sgn, 2.6, .48, cx, 3.0, Z0 + .61, 0, true);
    // stools
    for (let x = BAR.seatX - 1.2 * 4; x < BAR.x1 - .5; x += 1.2) { const g = new THREE.Group(); g.position.set(x, 0, BAR.front + .55); scene.add(g); cyl(.22, .2, .1, M.leather, 0, .8, 0, 20, g); const bk = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .25, 20, 1, true, -1, 2), M.leather); bk.material = M.leather; bk.position.y = .98; bk.rotation.y = 0; g.add(bk); cyl(.03, .03, .76, M.brass, 0, .4, 0, 10, g); const ft = new THREE.Mesh(new THREE.TorusGeometry(.17, .012, 6, 24), M.brass); ft.rotation.x = Math.PI / 2; ft.position.y = .3; g.add(ft); cyl(.2, .22, .03, M.brass, 0, .015, 0, 20, g); }
    const hit = box(L, .3, BAR.depth, new THREE.MeshBasicMaterial({ visible: false }), cx, BAR.h, zc); hit.userData.sit = 'bar'; clickables.push(hit);
    ashtray(BAR.seatX - .45, BAR.h, BAR.front - .25);
  }
  // the whisky: a heavy rocks glass, the bottle the bartender pours from, two cubes of ice
  const glassGeo = new THREE.LatheGeometry([[0, 0], [.04, 0], [.042, .004], [.044, .09], [.04, .09], [.038, .016], [0, .016]].map(([a, b]) => new THREE.Vector2(a, b)), 32);
  const drink = new THREE.Group(); drink.userData.dyn = 1; scene.add(drink); drink.visible = false;
  const glassMesh = new THREE.Mesh(glassGeo, glassM); drink.add(glassMesh);
  const liquid = new THREE.Mesh(new THREE.CylinderGeometry(.0375, .0365, 1, 28), whiskyM); liquid.position.y = .016; drink.add(liquid);
  const ice = [0, 1].map(() => { const m = new THREE.Mesh(new RoundedBoxGeometry(.026, .026, .026, 2, .005), iceM); drink.add(m); m.visible = false; return m; });
  const D = { level: 0, onBar: false, held: false, sipping: 0, ice: 0 };
  function setLevel(lv) { D.level = lv; liquid.visible = lv > .002; liquid.scale.y = Math.max(.001, lv * .068); liquid.position.y = .016 + lv * .068 / 2; ice.forEach((m, i) => { if (!m.userData.drop) m.position.set((i ? .012 : -.01), .016 + Math.max(.013, lv * .068 - .006), (i ? -.008 : .01)); }); }
  const bottle = new THREE.Mesh(BOTTLE[0], BOTTLE_M[0]); bottle.userData.dyn = 1; bottle.scale.setScalar(.7); scene.add(bottle); const BOTTLE_HOME = V(BAR.seatX + .32, .97, BAR.front - BAR.depth + .07); bottle.position.copy(BOTTLE_HOME);
  const stream = new THREE.Mesh(new THREE.CylinderGeometry(.003, .004, 1, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(.9, .45, .12), transparent: true, opacity: .85 })); stream.visible = false; stream.userData.dyn = 1; scene.add(stream);
  const coaster = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .004, 24), std({ color: 0x14100c, roughness: .8 })); coaster.position.set(BAR.seatX, BAR.h + .002, BAR.front - .2); scene.add(coaster);
  const POUR = V(BAR.seatX, BAR.h, BAR.front - .62), SERVE = V(BAR.seatX, BAR.h + .004, BAR.front - .2);
  let pouring = false;
  async function pourWhisky() {
    if (pouring) return; pouring = true;
    try {
      const fresh = !drink.visible || D.held; D.held = false;
      if (fresh) { drink.visible = true; setLevel(0); ice.forEach((m) => { m.visible = false; }); drink.position.set(POUR.x - .3, .98, BAR.front - BAR.depth - .3); drink.rotation.set(0, 0, 0); drink.quaternion.identity();
        // a glass from under the bar, onto the top
        const p0 = drink.position.clone(); await play(.7, (k) => { const e = ease(k); drink.position.lerpVectors(p0, POUR, e); drink.position.y += Math.sin(k * Math.PI) * .12; reachT.bartender = { i: 0, target: drink.position.clone().add(V(0, .05, 0)), w: k < .8 ? 1 : (1 - k) / .2 }; });
        // two cubes of ice from the well, dropped in with tongs
        for (const [i, m] of ice.entries()) { m.visible = true; m.userData.drop = true; const rest = .028 + i * .02, x = i ? .01 : -.008, z = i ? -.006 : .008;
          await play(.45, (k) => { const tt = k * .45, y = Math.max(rest, .24 - 4.9 * tt * tt); const bounce = y === rest && k < .9 ? Math.abs(Math.sin(k * 30)) * .006 * (1 - k) : 0; m.position.set(x, y + bounce, z); m.rotation.set(k * 2.6, k * 1.7, 0); reachT.bartender = { i: 0, target: drink.position.clone().add(V(-.02, .3, 0)), w: 1 }; }); }
        await play(.3, (k) => { reachT.bartender = { i: 0, target: drink.position.clone().add(V(-.1, .25, 0)), w: 1 - k }; });
        ice.forEach((m) => { m.userData.drop = false; }); setLevel(0);
      } else { // a refill: the glass comes back across to be topped up
        const p0 = drink.position.clone(); await play(.6, (k) => { drink.position.lerpVectors(p0, POUR, ease(k)); reachT.bartender = { i: 0, target: drink.position.clone().add(V(0, .05, 0)), w: Math.sin(k * Math.PI) }; });
      }
      // the bottle out of the rail, over the glass, tipped until it runs
      const NECK = POUR.clone().add(V(0, .19, 0)), baseFor = (th) => NECK.clone().sub(V(-.322 * Math.sin(th), .322 * Math.cos(th), 0)), grip = () => V(0, .1, 0).applyEuler(bottle.rotation).add(bottle.position);
      const b0 = bottle.position.clone();
      await play(.65, (k) => { const e = ease(k); bottle.rotation.z = e * .5; bottle.position.lerpVectors(b0, baseFor(.5), e); bottle.position.y += Math.sin(k * Math.PI) * .08; reachT.bartender = { i: 1, target: grip(), w: Math.min(1, k * 3) }; });
      const lv0 = D.level, lv1 = Math.min(.62, lv0 + .48);
      await play(.4, (k) => { const th = .5 + ease(k) * 1.45; bottle.rotation.z = th; bottle.position.copy(baseFor(th)); reachT.bartender = { i: 1, target: grip(), w: 1 }; });
      const neck = V(); const top = V();
      await play(1.7, (k) => {
        const th = 1.95 + Math.sin(k * Math.PI) * .1; bottle.rotation.z = th; bottle.position.copy(baseFor(th)); reachT.bartender = { i: 1, target: grip(), w: 1 };
        neck.set(0, .322, 0).applyEuler(bottle.rotation).add(bottle.position); top.copy(drink.position).add(V(0, .016 + D.level * .068, 0));
        stream.visible = k > .04 && k < .96; const L = neck.distanceTo(top); stream.scale.set(1 + Math.sin(NOW * 40) * .15, L, 1); stream.position.lerpVectors(neck, top, .5); stream.lookAt(top); stream.rotateX(Math.PI / 2);
        setLevel(lerp(lv0, lv1, clamp01((k - .08) / .85)));
      });
      stream.visible = false;
      await play(.35, (k) => { const th = 1.95 - ease(k) * 1.45; bottle.rotation.z = th; bottle.position.copy(baseFor(th)); reachT.bartender = { i: 1, target: grip(), w: 1 }; });
      const b1 = bottle.position.clone(); await play(.55, (k) => { bottle.rotation.z = .5 * (1 - ease(k)); bottle.position.lerpVectors(b1, BOTTLE_HOME, ease(k)); bottle.position.y += Math.sin(k * Math.PI) * .08; reachT.bartender = { i: 1, target: grip(), w: 1 - k * .7 }; });
      bottle.rotation.set(0, 0, 0); bottle.position.copy(BOTTLE_HOME);
      // and slid across the marble to you, easing to a stop on the coaster
      const g0 = drink.position.clone(); await play(.25, (k) => { reachT.bartender = { i: 0, target: g0.clone().add(V(0, .05, .02)), w: k }; });
      await play(.75, (k) => { const e = 1 - Math.pow(1 - k, 2.6); drink.position.lerpVectors(g0, SERVE, e); drink.rotation.y = e * .4; reachT.bartender = { i: 0, target: drink.position.clone().add(V(0, .05, .02)), w: 1 - clamp01((k - .25) / .4) }; });
      D.onBar = true;
      if (handOver || (view.third && view.av)) { handOver = false; D.onBar = false; D.held = true; atBar = false; uiKey = ''; toast('Your whisky. K to sip.'); }
      ui();
    } finally { pouring = false; }
  }

  // ================================================================ THE HUMIDOR and cigars
  const HUM = { x: X0 + 9, z: Z1 - .5 };
  const humDoor = new THREE.Group(); humDoor.userData.dyn = 1;
  {
    const g = new THREE.Group(); g.position.set(HUM.x, 0, HUM.z); g.rotation.y = Math.PI; scene.add(g);
    box(2.6, 2.5, .7, darkWood, 0, 1.25, 0, g); box(2.3, 2.2, .02, std({ color: 0x6a3a1c, roughness: .7 }), 0, 1.3, -.3, g);
    const HB = [0x6a3a1c, 0x3a2414, 0x8a5a2c, 0x4a2a14].map((c) => std({ color: c, roughness: .6 })), HC = [0x5a3418, 0x8a5a30, 0x3a2010].map((c) => std({ color: c, roughness: .7 }));
    const inner = new THREE.MeshStandardMaterial({ color: 0x8a4a22, emissive: 0xff9050, emissiveIntensity: .25, roughness: .7 });
    for (let s = 0; s < 4; s++) { const y = .55 + s * .48; box(2.2, .025, .5, inner, 0, y, 0, g); for (let b = 0; b < 4; b++) { const bx = -.8 + b * .53; box(.42, .1, .3, HB[(s + b) % 4], bx, y + .06, -.02, g); box(.43, .012, .31, M.gold, bx, y + .11, -.02, g); for (let c = 0; c < 6; c++) { const cg = cyl(.014, .014, .26, HC[(c + s) % 3], bx - .15 + c * .06, y + .13, -.02, 8, g); cg.rotation.x = Math.PI / 2; } } }
    box(2.3, .04, .04, M.led, 0, 2.38, .2, g); glow(HUM.x, 1.6, HUM.z - .45, 2.6, scene, .3);
    humDoor.position.set(-1.2, 0, .36); g.add(humDoor); box(1.2, 2.3, .03, M.glass, .6, 1.3, 0, humDoor).castShadow = false; box(1.2, .05, .05, M.gold, .6, 2.44, 0, humDoor); box(1.2, .05, .05, M.gold, .6, .16, 0, humDoor); box(.05, 2.3, .05, M.gold, 0, 1.3, 0, humDoor); box(.05, 2.3, .05, M.gold, 1.2, 1.3, 0, humDoor); cyl(.012, .012, .5, M.gold, 1.1, 1.3, .05, 8, humDoor);
    const fix = new THREE.Group(); fix.position.set(.6, 0, .36); g.add(fix); box(1.2, 2.3, .03, M.glass, .0, 1.3, 0, fix).castShadow = false; box(.05, 2.3, .05, M.gold, .6, 1.3, 0, fix);
    const hyg = canvas(128, 128, (c) => { c.fillStyle = '#efe6d0'; c.beginPath(); c.arc(64, 64, 60, 0, 7); c.fill(); c.strokeStyle = '#c9a25a'; c.lineWidth = 6; c.stroke(); c.fillStyle = '#222'; c.font = '600 16px Inter'; c.textAlign = 'center'; c.fillText('70%', 64, 96); c.strokeStyle = '#a00'; c.lineWidth = 3; c.beginPath(); c.moveTo(64, 64); c.lineTo(96, 34); c.stroke(); });
    textPlane(hyg, .2, .2, .9, 2.72, .36, 0, false, g);
    const sgn = canvas(512, 96, (c, w) => { c.fillStyle = '#0d0b08'; c.fillRect(0, 0, w, 96); c.textAlign = 'center'; c.fillStyle = '#e8cf8a'; c.font = `600 38px ${SERIF}`; c.fillText('THE HUMIDOR', w / 2, 60); });
    textPlane(sgn, 1.6, .3, -.1, 2.72, .36, 0, true, g);
    const hit = box(2.6, 2.5, .2, new THREE.MeshBasicMaterial({ visible: false }), 0, 1.25, .4, g); hit.userData.act = 'humidor'; clickables.push(hit);
  }
  const CIGARS = [
    { id: 'robusto', name: 'Robusto · Maduro', note: 'Short and rich: cocoa, coffee, a little pepper. About 45 minutes.', len: .127, rad: .0099, col: 0x3b2416 },
    { id: 'churchill', name: 'Churchill · Connecticut', note: 'Long and mellow: cream, cedar and toasted nuts. The slow one.', len: .178, rad: .0093, col: 0xa7794a },
    { id: 'corona', name: 'Corona · Habano', note: 'Classic Cuban-seed leaf: leather, spice and a sweet finish.', len: .142, rad: .0084, col: 0x6b4226 },
  ];
  const bandT = tex(canvas(256, 32, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#a8741c'); gr.addColorStop(.5, '#ffe08a'); gr.addColorStop(1, '#a8741c'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#5a1020'; g.fillRect(0, 8, w, 16); g.fillStyle = '#ffe9b0'; g.font = `600 12px ${SERIF}`; g.textAlign = 'center'; for (let x = 32; x < w; x += 128) g.fillText('PARAGI RESERVA', x + 32, 21); }));
  bandT.wrapS = THREE.RepeatWrapping;
  // a cigar: the head (your end) at the origin, the foot toward -z. Its body shortens as it burns; the ash grows past the ember.
  function makeCigar(spec) {
    const g = new THREE.Group(); const wrapM = std({ color: spec.col, roughness: .75, bumpMap: T.leather, bumpScale: .4 });
    const bodyM = new THREE.Mesh(new THREE.CylinderGeometry(spec.rad, spec.rad, 1, 20, 1, true), wrapM); bodyM.rotation.x = Math.PI / 2; g.add(bodyM);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(spec.rad, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), wrapM); cap.rotation.x = Math.PI / 2; g.add(cap);
    const cut = new THREE.Mesh(new THREE.CircleGeometry(spec.rad * .96, 20), std({ color: 0x6a4a2a, roughness: 1 })); cut.position.z = .0001; g.add(cut); cut.visible = false;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(spec.rad * 1.04, spec.rad * 1.04, .018, 20, 1, true), std({ map: bandT, roughness: .3, metalness: .4 })); band.rotation.x = Math.PI / 2; band.position.z = -.03; g.add(band);
    const foot = new THREE.Mesh(new THREE.CircleGeometry(spec.rad * .98, 20), std({ color: 0x5a3a1c, roughness: 1 })); foot.rotation.y = Math.PI; g.add(foot);
    const ember = new THREE.Mesh(new THREE.CylinderGeometry(spec.rad * .99, spec.rad, .004, 20), emberM.clone()); ember.rotation.x = Math.PI / 2; g.add(ember); ember.visible = false;
    const ash = new THREE.Mesh(new THREE.CylinderGeometry(spec.rad * .97, spec.rad * .99, 1, 14), ashM); ash.rotation.x = Math.PI / 2; g.add(ash); ash.visible = false;
    const st0 = { spec, burnt: 0, ash: 0, heat: 0, lit: false, cut: false };
    g.userData = { st: st0, bodyM, cap, cut, band, foot, ember, ash };
    const layout = () => { const L = spec.len - st0.burnt; bodyM.scale.y = L; bodyM.position.z = -L / 2; foot.position.z = -L - .0001; ember.position.z = -L - .002; ember.visible = st0.lit; foot.visible = !st0.lit; ash.visible = st0.ash > .001; ash.scale.y = Math.max(.001, st0.ash); ash.position.z = -L - .004 - st0.ash / 2; cap.visible = !st0.cut; cut.visible = st0.cut; const h = st0.heat; ember.material.color.setRGB(.5 + h * 2.4, .12 + h * .7, .03 + h * .12); };
    g.userData.layout = layout; layout(); return g;
  }
  // the cutter and the torch, shown during lighting
  const cutter = new THREE.Group(); cutter.userData.dyn = 1; { const bl = std({ color: 0x141414, metalness: .8, roughness: .3 }); const a = rbox(.07, .03, .006, .005, bl, 0, .022, 0, cutter); a.userData.blade = 1; const b2 = rbox(.07, .03, .006, .005, M.chrome, 0, -.022, .007, cutter); b2.userData.blade = -1; [-1, 1].forEach((s) => { const ring = new THREE.Mesh(new THREE.TorusGeometry(.014, .004, 8, 16), bl); ring.position.set(.05, s * .02, .003); cutter.add(ring); }); } cutter.visible = false; scene.add(cutter);
  const torch = new THREE.Group(); { rbox(.035, .075, .02, .006, M.black, 0, -.04, 0, torch); rbox(.036, .02, .021, .005, M.chrome, 0, .008, 0, torch); const fo = new THREE.Mesh(new THREE.ConeGeometry(.006, .045, 12, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(.3, .55, 2.2), transparent: true, opacity: .85, blending: THREE.AdditiveBlending, depthWrite: false })); fo.position.y = .04; torch.add(fo); const fi = new THREE.Mesh(new THREE.ConeGeometry(.003, .022, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 1.5, 3) })); fi.position.y = .03; torch.add(fi); torch.userData.flame = [fo, fi]; } torch.visible = false; scene.add(torch);
  const capPiece = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, .003, 12), std({ color: 0x3b2416 })); capPiece.visible = false; capPiece.userData.dyn = 1; scene.add(capPiece);

  // ---------------------------------------------------------------- smoke: soft billows that drift, curl, rise and thin out
  const SMK = [], NS = Math.round((SMALL ? 90 : 180) * (K.QL ? K.QL.smoke : 1)); let si = 0;
  const smokeT = T.smoke;
  for (let i = 0; i < NS; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeT, color: 0xd8d4cc, transparent: true, opacity: 0, depthWrite: false })); sp.visible = false; sp.userData = { v: V(), age: 0, life: 0, s0: 0, grow: 0, a: 0, buoy: 0, drag: 0, rot: 0, seed: Math.random() * 100 }; scene.add(sp); SMK.push(sp); }
  function emit(p, v, o) { const sp = SMK[si++ % NS]; const u = sp.userData; sp.position.copy(p); u.v.copy(v); u.age = 0; u.life = o.life || 4; u.s0 = o.s0 || .03; u.grow = o.grow || .2; u.a = o.a || .25; u.buoy = o.buoy ?? .12; u.drag = o.drag ?? 1.2; sp.material.rotation = Math.random() * 6; u.rot = (Math.random() - .5) * .4; sp.visible = true; sp.material.color.setScalar(o.tint || .85); }
  function stepSmoke(dt, t) {
    for (const sp of SMK) { if (!sp.visible) continue; const u = sp.userData; u.age += dt; if (u.age >= u.life) { sp.visible = false; continue; }
      u.v.multiplyScalar(Math.max(0, 1 - u.drag * dt)); u.v.y += u.buoy * dt; u.v.x += Math.sin(t * 1.3 + u.seed) * .03 * dt; u.v.z += Math.cos(t * 1.1 + u.seed * 1.7) * .03 * dt;
      sp.position.addScaledVector(u.v, dt); const k = u.age / u.life, s = u.s0 + u.grow * Math.sqrt(u.age); sp.scale.set(s, s, 1); sp.material.rotation += u.rot * dt; const dc = sp.position.distanceTo(camera.position), near = Math.min(1, Math.max(0, (dc - .25) / .6)); sp.material.opacity = u.a * near * Math.min(1, u.age / .25) * (1 - k) * (1 - k); }
  }
  // a little fallen ash: flakes that drop and land
  const flakes = []; const flakeG = new THREE.BoxGeometry(.012, .006, .012);
  function dropAsh(p, n, len) { for (let i = 0; i < n; i++) { const m = new THREE.Mesh(flakeG, ashM); m.position.copy(p).add(V((Math.random() - .5) * .01, 0, (Math.random() - .5) * .01)); m.scale.setScalar(i ? .6 + Math.random() * .4 : Math.max(1, len * 90)); m.userData = { v: V((Math.random() - .5) * .2, -.1, (Math.random() - .5) * .2), t: 0 }; scene.add(m); flakes.push(m); } }
  function stepFlakes(dt) { for (let i = flakes.length - 1; i >= 0; i--) { const m = flakes[i], u = m.userData; u.t += dt; let floorY = 0.003; for (const a of ASHTRAYS) if (Math.hypot(m.position.x - a.x, m.position.z - a.z) < .09) floorY = Math.max(floorY, a.y); u.v.y -= 9.8 * dt; m.position.addScaledVector(u.v, dt); m.rotation.x += dt * 4; if (m.position.y <= floorY) { m.position.y = floorY; u.v.set(0, 0, 0); } if (u.t > 6) { scene.remove(m); flakes.splice(i, 1); } } }

  // ---------------------------------------------------------------- the two members, smoking in their armchairs
  const patrons = [
    { look: { char: 'threepiece', top: '#2c2d33', legs: '#2c2d33', hairstyle: 'short', hair: 4, beard: 'beard', tie: 'tie', skin: 0, build: 2, colour: '#c9a25a' }, spec: CIGARS[1] },
    { look: { char: 'coat', top: '#5a4632', legs: '#16161b', hairstyle: 'slick', hair: 1, beard: 'stubble', glasses: 'square', skin: 3, colour: '#c9a25a' }, spec: CIGARS[0] },
  ].map((pt, i) => { const p = PAT[i]; const av = npc(pt.look, p.x, p.z, p.ry); av.position.add(V(Math.sin(p.ry) * -.1, .08, Math.cos(p.ry) * -.1)); const cg = makeCigar(pt.spec); const st0 = cg.userData.st; st0.cut = true; st0.lit = true; st0.burnt = .03 + i * .02; st0.ash = .012; cg.userData.layout(); scene.add(cg); return { av, cg, next: 2 + i * 5, phase: 0, t: 0, puff: 0 }; });
  const MOUTH = V(), HP = V();
  function stepPatrons(dt, t) {
    patrons.forEach((p) => {
      pose(p.av, 'sit', t); const st0 = p.cg.userData.st;
      // the cigar hand rests on the chair arm, rises to the mouth for a long draw, then comes down and they exhale
      p.t += dt; if (p.phase === 0 && p.t > p.next) { p.phase = 1; p.t = 0; }
      headPos(p.av, HP); const f = fwdOf(p.av); MOUTH.copy(HP).addScaledVector(f, .1).add(V(0, -.06, 0));
      const rest = p.av.position.clone().add(V(0, .64, 0)).addScaledVector(f, .16).add(V(-f.z, 0, f.x).multiplyScalar(.3));
      let w = 0; if (p.phase === 1) { w = ease(clamp01(p.t / 1.1)); if (p.t > 1.1) { p.phase = 2; p.t = 0; } } else if (p.phase === 2) { w = 1; st0.heat = Math.min(1, st0.heat + dt * 1.4); if (p.t > 1.4) { p.phase = 3; p.t = 0; } } else if (p.phase === 3) { w = 1 - ease(clamp01(p.t / 1.1)); if (p.t > .35 && p.t < 1.4 && Math.random() < dt * 22) emit(MOUTH.clone().addScaledVector(f, .03), f.clone().multiplyScalar(.35 + Math.random() * .3).add(V((Math.random() - .5) * .15, .05, (Math.random() - .5) * .15)), { life: 5, s0: .06, grow: .35, a: .22, buoy: .1, drag: 1.5 }); if (p.t > 1.6) { p.phase = 0; p.t = 0; p.next = 7 + Math.random() * 8; st0.ash = Math.min(.03, st0.ash + .002); st0.burnt = Math.min(st0.spec.len * .6, st0.burnt + .002); } }
      st0.heat = Math.max(.18, st0.heat - dt * .35); const tgt = rest.clone().lerp(MOUTH.clone().addScaledVector(f, .07), w); reach(p.av, 0, tgt, 1);
      // the cigar sits between the fingers, pointing away from the face
      const hp = handPos(p.av, 0), rt = V(-f.z, 0, f.x); const out = f.clone().addScaledVector(rt, lerp(.6, .2, w)).add(V(0, lerp(.25, -.12, w), 0)); p.cg.position.copy(hp).addScaledVector(out, -.02); p.cg.lookAt(hp.clone().sub(out)); p.cg.userData.layout();
      if (Math.random() < dt * 7) { const ep = V(0, 0, -(st0.spec.len - st0.burnt) - .004).applyQuaternion(p.cg.quaternion).add(p.cg.position); emit(ep, V(0, .04, 0), { life: 3.2, s0: .012, grow: .1, a: .22, buoy: .09, drag: .6, tint: .95 }); }
    });
  }

  // ---------------------------------------------------------------- what you hold: a cigar (right hand) and your glass (left)
  const ME = { cigar: null, phase: 'none', drawing: false, drawT: 0, exhale: 0, exhaleN: 0, pose: 0, sip: 0, lastWisp: 0 };
  // camera-space poses: where things sit in your view (first person)
  const P_REST = { p: V(.15, -.15, -.4), r: new THREE.Euler(-.08, .55, -.12) };
  const P_MOUTH = { p: V(.025, -.085, -.13), r: new THREE.Euler(.05, .12, 0) };
  const P_LOOK = { p: V(.05, -.03, -.3), r: new THREE.Euler(.1, Math.PI / 2 - .55, 0) };
  const G_REST = { p: V(-.17, -.24, -.42), r: new THREE.Euler(0, 0, 0) };
  const G_MOUTH = { p: V(-.01, -.09, -.17), r: new THREE.Euler(.95, 0, 0) };
  const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _p = V();
  const camPose = (P, out, q) => { out.copy(P.p).applyQuaternion(camera.quaternion).add(camera.position); q.setFromEuler(P.r).premultiply(camera.quaternion); };
  function mixPose(A, B, k) { return { p: A.p.clone().lerp(B.p, k), r: new THREE.Euler(lerp(A.r.x, B.r.x, k), lerp(A.r.y, B.r.y, k), lerp(A.r.z, B.r.z, k)) }; }
  let view = { third: false, av: null, car: null };
  // in third person your character holds them: the cigar in the right hand, the glass in the left, raised to the mouth to draw or sip
  function handPose(i, toMouth, out, q) {
    const av = view.av; const f = V(-Math.sin(K.cam.yaw), 0, -Math.cos(K.cam.yaw)); headPos(av, HP); const mouth = HP.clone().addScaledVector(f, .13).add(V(0, -.06, 0));
    const side = V(-f.z, 0, f.x).multiplyScalar(i ? -1 : 1); const rest = av.position.clone().add(V(0, i ? .98 : 1.02, 0)).addScaledVector(f, .3).addScaledVector(side, .17);
    reach(av, i, rest.lerp(mouth, toMouth), 1); handPos(av, i, out);
    if (i) q.setFromEuler(new THREE.Euler(toMouth * .9, K.cam.yaw, 0, 'YXZ'));
    else q.setFromRotationMatrix(new THREE.Matrix4().lookAt(V(), f.clone().add(V(0, lerp(.25, -.1, toMouth), 0)).addScaledVector(side, lerp(.6, .2, toMouth)), V(0, 1, 0)));
  }
  const _m4 = new THREE.Matrix4(), _o0 = V(), _up = V(0, 1, 0);
  function placeHeld(dt) {
    const cg = ME.cigar;
    if (cg && ME.phase !== 'light') {
      const k = ease(ME.pose);
      if (view.car && !view.car.cockpit && view.car.spot) { const o = view.car.out; cg.position.copy(view.car.spot); cg.quaternion.setFromRotationMatrix(_m4.lookAt(_o0, V(o.x + view.car.fwd.x * .4, -.15, o.z + view.car.fwd.z * .4), _up)); }
      else if (view.third && view.av) { handPose(0, k, _p, _q); cg.position.copy(_p); cg.quaternion.copy(_q); }
      else { camPose(mixPose(P_REST, P_MOUTH, k), _p, _q); cg.position.copy(_p); cg.quaternion.copy(_q); }
    }
    if (D.held) {
      const k = Math.sin(clamp01(ME.sip) * Math.PI);
      if (view.third && view.av) { handPose(1, k, _p, _q); drink.position.copy(_p).add(V(0, -.05, 0)); drink.quaternion.copy(_q); }
      else { camPose(mixPose(G_REST, G_MOUTH, k), _p, _q); drink.position.copy(_p); drink.quaternion.copy(_q); }
    } else if (D.onBar && ME.sip > 0) { // sipping at the bar: the glass comes up off the coaster and goes back down
      const k = Math.sin(clamp01(ME.sip) * Math.PI); camPose(G_MOUTH, _p, _q); drink.position.lerpVectors(SERVE, _p, k); drink.quaternion.slerpQuaternions(new THREE.Quaternion(), _q, k);
    }
  }
  // lighting it properly: choose, cut the cap, toast the foot with the torch while turning it, a few gentle puffs
  async function lightCigar(spec) {
    if (view.car || (view.third && view.av)) return quickLight(spec);
    if (ME.cigar) putOut(true); const cg = makeCigar(spec); scene.add(cg); ME.cigar = cg; ME.phase = 'light'; ME.pose = 0; ui(); const st0 = cg.userData.st;
    const inView = (P, obj) => { camPose(P, _p, _q); obj.position.copy(_p); obj.quaternion.copy(_q); };
    await play(.6, (k) => { inView(mixPose({ p: V(.3, -.35, -.5), r: new THREE.Euler(0, 1.2, 0) }, P_LOOK, ease(k)), cg); });
    toast('Cutting the cap…');
    const atHead = (off) => { cutter.quaternion.copy(cg.quaternion); cutter.position.copy(V(0, 0, off).applyQuaternion(cg.quaternion).add(cg.position)); };
    cutter.visible = true; cutter.children.forEach((c) => { if (c.userData.blade) c.position.y = c.userData.blade * .022; });
    await play(.5, (k) => { inView(P_LOOK, cg); atHead(.08 * (1 - ease(k)) - .004); });
    await play(.16, (k) => { inView(P_LOOK, cg); atHead(-.004); cutter.children.forEach((c) => { if (c.userData.blade) c.position.y = c.userData.blade * .022 * (1 - k); }); });
    st0.cut = true; cg.userData.layout(); capPiece.visible = true; capPiece.position.copy(cg.position); const cv0 = V(.25, .4, 0).applyQuaternion(camera.quaternion);
    play(.9, (k) => { capPiece.position.addScaledVector(cv0, 1 / 60); cv0.y -= 9.8 / 60; capPiece.rotation.x += .3; if (k >= 1) capPiece.visible = false; });
    await play(.3, (k) => { inView(P_LOOK, cg); atHead(-.004 + k * .1); cutter.position.y -= k * .1; });
    cutter.visible = false;
    toast('Toasting the foot with the torch…');
    const footP = V(); torch.visible = true; const P_TOAST = { p: V(.02, -.05, -.3), r: new THREE.Euler(0, Math.PI / 2 + .2, 0) };
    await play(2.6, (k) => { inView(mixPose(P_LOOK, P_TOAST, ease(Math.min(1, k * 3))), cg); cg.rotateZ(k * 9); footP.set(0, 0, -(spec.len - st0.burnt) - .02).applyQuaternion(cg.quaternion).add(cg.position);
      torch.position.copy(footP).add(V(0, -.045, 0)); torch.quaternion.identity(); torch.userData.flame[0].scale.set(1, 1 + Math.sin(NOW * 50) * .1, 1);
      if (k > .3) { st0.lit = true; st0.heat = clamp01((k - .3) / .6) * .8; } cg.userData.layout(); emberL.color.setRGB(.5, .65, 1); emberL.intensity = 1.2; emberL.position.copy(torch.position).add(V(0, .05, 0));
      if (Math.random() < .5) emit(footP.clone(), V(0, .1, 0), { life: 2, s0: .01, grow: .08, a: .2, buoy: .15, drag: .8 }); });
    torch.visible = false; emberL.color.setRGB(1, .45, .15);
    ME.phase = 'lit'; ui(); toast('Lit. Hold P (or the Puff button) to draw on it.');
    // two first puffs to get it going
    for (let i = 0; i < 2; i++) { await puffOnce(.8); await wait(.4); }
  }
  let lastSpec = null, handOver = false;
  async function lightAnywhere() {
    if (ME.cigar && ME.phase !== 'none') return;
    const spec = lastSpec || CIGARS[0];
    if (!view.car && !(view.third && view.av)) toast('Lighting a ' + spec.name.split(' ')[0] + '. The humidor in the Smokers\' Lounge has others.');
    return lightCigar(spec);
  }
  // in the car or in third person the close-up would fill the screen, so light it in the hand: a quick flick of the torch
  async function quickLight(spec) {
    if (ME.cigar) putOut(true); const cg = makeCigar(spec); scene.add(cg); ME.cigar = cg; const st0 = cg.userData.st; st0.cut = true; ME.phase = 'lit'; ME.pose = 0; st0.heat = 0; cg.userData.layout(); ui();
    toast(view.car ? 'One hand on the wheel, one on the ' + spec.name.split(' ')[0] + '. Hold P to puff.' : 'Lighting up the ' + spec.name.split(' ')[0] + '. Hold P to puff.');
    const footP = V(); torch.visible = !view.car || view.car.cockpit;
    await play(1.4, (k) => { footP.set(0, 0, -(spec.len - st0.burnt) - .02).applyQuaternion(cg.quaternion).add(cg.position); torch.position.copy(footP).add(V(0, -.045, 0)); torch.quaternion.identity();
      if (k > .25) { st0.lit = true; st0.heat = Math.max(st0.heat, clamp01((k - .25) / .6) * .8); } cg.userData.layout(); emberL.color.setRGB(.5, .65, 1); emberL.intensity = 1; emberL.position.copy(footP);
      if (Math.random() < .4) emit(footP.clone(), V(0, .1, 0), { life: 2, s0: .01, grow: .08, a: .18, buoy: .15, drag: .8 }); });
    torch.visible = false; emberL.color.setRGB(1, .45, .15); st0.lit = true;
    await wait(.3); await puffOnce(.8);
  }
  async function puffOnce(len) { ME.drawing = true; ME.drawT = 0; await wait(len + .45); ME.drawing = false; }
  function puff(on) { if (!ME.cigar || ME.phase !== 'lit') return; if (on && !ME.drawing) { ME.drawing = true; ME.drawT = 0; } if (!on && ME.drawing) ME.drawing = false; }
  function stepCigar(dt) {
    const cg = ME.cigar; if (!cg) { emberL.intensity = Math.max(0, emberL.intensity - dt * 4); return; } const st0 = cg.userData.st;
    if (ME.phase === 'light') { cg.userData.layout(); return; }
    // to the mouth while drawing, back to the hand when you stop: the exhale follows a beat later
    if (ME.drawing) { ME.pose = Math.min(1, ME.pose + dt * 2.6); if (ME.pose > .8) { ME.drawT += dt; st0.heat = Math.min(1, st0.heat + dt * 1.6); st0.burnt += dt * .0016; st0.ash += dt * .0016; } if (ME.drawT > 3.2) ME.drawing = false; }
    else { if (ME.pose > 0 && ME.drawT > 0) { ME.exhale = .45; ME.exhaleN = Math.round(8 + Math.min(1, ME.drawT / 2) * 16); ME.drawT = 0; } ME.pose = Math.max(0, ME.pose - dt * 2.2); st0.heat = Math.max(.16, st0.heat - dt * .5); st0.burnt += dt * .00004; st0.ash += dt * .00004; }
    if (ME.exhale > 0) { ME.exhale -= dt; }
    else if (ME.exhaleN > 0) { // the cloud: from your mouth, out and down a little, then rolling up and spreading
      const n = Math.min(ME.exhaleN, Math.ceil(dt * 40)); ME.exhaleN -= n; let m, f;
      if (view.car && !view.car.cockpit && view.car.spot) { f = view.car.out.clone(); m = view.car.spot.clone().add(V(0, .12, 0)); } else if (view.third && view.av) { headPos(view.av, HP); f = V(-Math.sin(K.cam.yaw), 0, -Math.cos(K.cam.yaw)); m = HP.clone().addScaledVector(f, .14).add(V(0, -.05, 0)); } else { f = V(0, 0, -1).applyQuaternion(camera.quaternion); m = camera.position.clone().addScaledVector(f, .4).add(V(0, -.1, 0)); }
      for (let i = 0; i < n; i++) emit(m.clone(), f.clone().multiplyScalar(.7 + Math.random() * .7).add(V((Math.random() - .5) * .45, -.06 + Math.random() * .1, (Math.random() - .5) * .25)), { life: 4 + Math.random() * 2, s0: .06, grow: .36, a: .085, buoy: .07, drag: 1.3, tint: .78 });
    }
    // the ember breathes: brighter when you draw, a dull glow between
    const flick = st0.heat * (.92 + Math.random() * .08); st0.heat = Math.max(.12, st0.heat); cg.userData.layout(); cg.userData.ember.material.color.multiplyScalar(.9 + flick * .2);
    const ep = V(0, 0, -(st0.spec.len - st0.burnt) - .004).applyQuaternion(cg.quaternion).add(cg.position); emberL.position.copy(ep); emberL.intensity = .25 + flick * 1.6;
    ME.lastWisp += dt; if (ME.lastWisp > .07) { ME.lastWisp = 0; emit(ep.clone().add(V(0, .006, 0)), V(0, .03, 0), { life: 3.5, s0: .01, grow: .09, a: ME.drawing ? .3 : .2, buoy: .1, drag: .5, tint: .95 }); }
    if (st0.ash > .032) { knockAsh(true); }
    if (st0.burnt > st0.spec.len * .7) { toast('That is smoked down to the band. Put it to rest.'); putOut(); }
    ui();
  }
  function nearAshtray() { const p = camera.position; return ASHTRAYS.some((a) => Math.hypot(a.x - p.x, a.z - p.z) < 2.2); }
  function knockAsh(fell) {
    const cg = ME.cigar; if (!cg) return; const st0 = cg.userData.st; if (st0.ash < .004 && !fell) return;
    const ep = V(0, 0, -(st0.spec.len - st0.burnt) - .01).applyQuaternion(cg.quaternion).add(cg.position); const len = st0.ash; st0.ash = 0; cg.userData.layout();
    if (!fell && nearAshtray()) { const a = ASHTRAYS.reduce((b, x) => (x.distanceTo(camera.position) < b.distanceTo(camera.position) ? x : b)); dropAsh(a.clone().add(V(0, .12, 0)), 4, len); } else dropAsh(ep, 5, len);
    if (fell) toast('The ash fell off on its own. Tap it into an ashtray before it gets that long.'); else toast(nearAshtray() ? 'A gentle tap into the ashtray.' : 'Ash tapped. There are ashtrays on the bar and the tables.');
    ME.flick = .35;
  }
  function putOut(quiet) { const cg = ME.cigar; if (!cg) return; scene.remove(cg); ME.cigar = null; ME.phase = 'none'; ME.drawing = false; emberL.intensity = 0; if (!quiet) toast(nearAshtray() ? 'Rested in the ashtray to go out on its own, as it should.' : 'Put out. Grab another at the humidor any time.'); ui(); }
  // the glass: sip it at the bar, carry it when you get up
  async function sip() {
    if (!(D.held || D.onBar) || ME.sip > 0 || D.level <= .003) return;
    const lv0 = D.level, lv1 = Math.max(0, lv0 - .12);
    await play(1.9, (k) => { ME.sip = k; if (k > .35 && k < .65) setLevel(lerp(lv0, lv1, (k - .35) / .3)); });
    ME.sip = 0; setLevel(lv1);
    if (lv1 <= .003) { toast(D.held ? 'Finished. The bartender will pour another at the bar.' : 'Finished. Another one?'); if (D.held) { D.held = false; drink.visible = false; } }
    ui();
  }

  // ---------------------------------------------------------------- the little panel of things to do with what you hold
  const hands = el('div', 'pl-hands'); hands.id = 'pl-hands'; hands.setAttribute('aria-label', 'What you are holding'); body.append(hands);
  const hb = (label, title, fn, cls) => { const b = el('button', 'pl-btn' + (cls ? ' ' + cls : ''), label); b.type = 'button'; b.title = title; b.addEventListener('click', fn); hands.append(b); return b; };
  let uiKey = '';
  function ui() {
    const c = ME.cigar && ME.cigar.userData.st; const key = [ME.phase, c && c.ash > .008, D.held, D.onBar, D.level > .003, atBar, pouring].join('|'); if (key === uiKey) return; uiKey = key; hands.textContent = '';
    if (ME.phase === 'lit') { const p = hb('◌ Puff · hold P', 'Hold to draw on the cigar', () => {}); const on = (e) => { e.preventDefault(); puff(true); }, off = () => puff(false); p.addEventListener('pointerdown', on); p.addEventListener('pointerup', off); p.addEventListener('pointerleave', off); p.addEventListener('pointercancel', off); if (c.ash > .008) hb('⌄ Tap the ash', 'Tap the ash off', () => knockAsh(false)); hb('✕ Put it out', 'Rest the cigar', () => putOut()); }
    if ((D.held || D.onBar) && D.level > .003) hb('🥃 Sip · K', 'Take a sip', () => sip());
    if (atBar && !pouring && (!drink.visible || D.level <= .003 || !D.onBar)) hb(D.level > .003 || drink.visible ? '↺ Another, please' : '🥃 A whisky, please', 'The bartender pours one', () => pourWhisky());
    if (D.held) hb('Leave the glass', 'Put your glass down', () => { D.held = false; drink.visible = false; ui(); });
    hands.classList.toggle('on', hands.children.length > 0);
  }
  let atBar = false;

  // ---------------------------------------------------------------- the humidor picker
  const pick = el('section', 'pl-humi'); pick.id = 'pl-humi'; pick.setAttribute('aria-hidden', 'true'); body.append(pick);
  function openHumidor() {
    pick.textContent = ''; const h = el('div', 'cz-title'); h.append(el('small', null, 'THE HUMIDOR'), el('b', null, 'Choose a cigar')); pick.append(h);
    play(.8, (k) => { humDoor.rotation.y = -ease(k) * 1.5; });
    CIGARS.forEach((c) => { const b = el('button', 'pl-humi-c'); b.type = 'button'; const sw = el('i'); sw.style.background = '#' + c.col.toString(16).padStart(6, '0'); b.append(sw, el('b', null, c.name), el('small', null, c.note)); b.addEventListener('click', () => { closeHumidor(); lastSpec = c; lightCigar(c); }); pick.append(b); });
    const x = el('button', 'cz-x', 'Close ×'); x.type = 'button'; x.addEventListener('click', closeHumidor); pick.append(x, el('p', 'cz-note', 'Just for fun in the palace. Nothing to buy.'));
    pick.classList.add('on'); pick.setAttribute('aria-hidden', 'false');
  }
  function closeHumidor() { if (!pick.classList.contains('on')) return; pick.classList.remove('on'); pick.setAttribute('aria-hidden', 'true'); play(.8, (k) => { humDoor.rotation.y = -(1 - ease(k)) * 1.5; }); }

  // ---------------------------------------------------------------- every frame
  function stepStaff(t) {
    STAFF.forEach((a) => pose(a, 'stand', t));
    // the dealer squares his hands on the table between cards; the croupier rests a hand by the wheel
    reach(dealer, 0, bj.localToWorld(V(-.25, .98, -.32)), .9); reach(dealer, 1, bj.localToWorld(V(.3, .98, -.32)), .9);
    if (dealerT) reach(dealer, dealerT.i, dealerT.target, dealerT.w);
    dealer.userData.head.rotation.x = .25;
    reach(croupier, 1, rl.localToWorld(V(WX + .9, .97, -.6)), .8); if (reachT.croupier) reach(croupier, reachT.croupier.i, reachT.croupier.target, reachT.croupier.w); croupier.userData.head.rotation.x = .3;
    reach(cashier, 0, V(-24.3, 1.16, Z0 + 2.3), .8); reach(cashier, 1, V(-23.6, 1.16, Z0 + 2.3), .8);
    reach(bartender, 1, V(BAR.seatX + .25, 1.13, BAR.front - .75), .7); reach(bartender, 0, V(BAR.seatX - .3, 1.13, BAR.front - .75), .7); if (reachT.bartender) reach(bartender, reachT.bartender.i, reachT.bartender.target, reachT.bartender.w);
    for (const k in reachT) delete reachT[k];
  }
  // rdt is real time (not capped per frame) so the dealing, the wheel and the reels stay in step with the game panel
  function tick(dt, t, v, rdt = dt) {
    NOW += rdt; view = v || view; stepTweens(rdt);
    stepStaff(t); stepPatrons(dt, t); stepRoulette(rdt); stepSlots(rdt, t); stepCigar(dt); placeHeld(dt); stepSmoke(dt, t); stepFlakes(dt);
    if (bjState.clearAt && NOW > bjState.clearAt) { bjState.clearAt = 0; sweepCards(); }
    if (!drink.visible && !pouring) D.onBar = false;
    ui();
  }

  // the shared table: everyone's stacks, and a queue so cards come out one at a time in the order the server dealt them
  let bjQ = Promise.resolve();
  const queue = (f) => { bjQ = bjQ.then(f).catch((e) => console.warn(e)); return bjQ; };
  function setSeatBet(s, amount) { const old = bjState.stacks[s]; if (old) bj.remove(old); bjState.stacks[s] = null; if (amount > 0) { const g = chipStack(amount, bj); g.position.copy(seatSpot(s)); bjState.stacks[s] = g; } }
  async function settleSeat(s, kind, bet) {
    const st0 = bjState.stacks[s]; if (!st0) return; bjState.stacks[s] = null;
    if (kind === 'lose') { await slide(st0, TRAY.clone(), .5, .04); bj.remove(st0); return; }
    if (kind === 'win' || kind === 'bj') { const pay = chipStack(Math.floor(bet * (kind === 'bj' ? 1.5 : 1)), bj); pay.position.copy(TRAY); await slide(pay, seatSpot(s).add(V(.08, 0, .02)), .5, .05); await wait(.5); await Promise.all([slide(pay, seatHome(s), .4), slide(st0, seatHome(s), .4)]); bj.remove(pay); bj.remove(st0); return; }
    await wait(.8); await slide(st0, seatHome(s), .4); bj.remove(st0);
  }
  // ---------------------------------------------------------------- what the palace and the casino panel use
  const hooks = {
    bjsReset: () => queue(async () => { bjState.clearAt = 0; await sweepCards(); }),
    bjsBets: (amounts) => { amounts.forEach((a, s) => { const cur = bjState.stacks[s]; if ((cur ? cur.userData.amt : 0) !== a) { setSeatBet(s, a); if (bjState.stacks[s]) bjState.stacks[s].userData.amt = a; } }); },
    bjsCard: (seat, c, hidden) => queue(() => dealCard(seat === 'd' ? 'd' : 'p', c, hidden, seat === 'd' ? 2 : seat)),
    bjsReveal: (c) => queue(() => revealHole(c)),
    bjsSettle: (list) => queue(async () => { await Promise.all(list.map(([s, kind, bet], k) => wait(k * .25).then(() => settleSeat(s, kind, bet)))); }),
    bjClear: () => { bjState.clearAt = 0; sweepCards(); },
    bjBet: (a) => { if (!bjState.clearAt) setBet(a); else bjState.keepAmt = a; },
    bjCard: (who, c, hidden) => { dealCard(who, c, hidden); },
    bjReveal: () => { revealHole(); },
    bjSettle: (kind, bet) => { settleChips(kind, bet); },
    rlBets: (list) => { if (NOW < RLS.busyUntil) RLS.pending = list; else showRlBets(list); },
    rlSpin: (win, dur) => { rlSpin(win, dur); },
    rlResult: () => {},
    slSpin: (res, stops) => { slSpin(res, stops); },
    slResult: (mult) => { if (mult) { MY_SLOT.flash = NOW + (mult >= 60 ? 5 : 2.2); } },
  };
  // keep the chips you will bet next hand separate from the stack being settled
  const origBet = hooks.bjBet; hooks.bjBet = (a) => { bjState.keepAmt = a; origBet(a); };
  const seats = {
    casino: { pos: [BJ.x, 1.62, BJ.z + 1.35], look: [BJ.x, .55, BJ.z + .3] },
    roulette: { pos: [RL.x - .15, 2.05, RL.z + 1.85], look: [RL.x - .2, .3, RL.z - .15] },
    slots: { pos: [MY_SLOT.x, 1.58, MY_SLOT.z - 1.3], look: [MY_SLOT.x, 1.12, MY_SLOT.z] },
    bar: { pos: [BAR.seatX, 1.58, BAR.front + .62], look: [BAR.seatX, 1.18, BAR.front - 1.3] },
    humidor: { pos: [HUM.x, 1.7, HUM.z - 2.2], look: [HUM.x, 1.25, HUM.z] },
  };
  return {
    tick, hooks, seats, puff, sip, lightAnywhere,
    bjSeatView(i) { const d = seatDir(i), p = BJC.clone().addScaledVector(d, 1.55), l = BJC.clone().addScaledVector(d, .5); return { pos: [BJ.x + p.x, 1.62, BJ.z + p.z], look: [BJ.x + l.x, .55, BJ.z + l.z] }; }, knockAsh, putOut, openHumidor, closeHumidor, pour: pourWhisky,
    sitBar(o) { atBar = true; uiKey = ''; handOver = !!(o && o.hand); ui(); if (!drink.visible || D.level <= .003) pourWhisky(); else if (handOver && D.onBar) { handOver = false; D.onBar = false; D.held = true; atBar = false; uiKey = ''; ui(); toast('You pick up your glass. K to sip.'); } },
    stand() { if (atBar && D.onBar && D.level > .003) { D.onBar = false; D.held = true; toast('You take your glass with you. K to sip.'); } atBar = false; uiKey = ''; ui(); },
    holding: () => !!ME.cigar || D.held,
    state: () => ({ cigar: ME.cigar ? { ...ME.cigar.userData.st, spec: ME.cigar.userData.st.spec.id } : null, phase: ME.phase, drink: { ...D, visible: drink.visible }, pouring, roulette: { W: RLS.W, inPocket: RLS.ball.inPocket } }),
  };
}
