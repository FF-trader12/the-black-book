// People in the Palace: pick your character, see the other admins walking about, take a seat at the meeting table
// together and talk in the table chat. Positions go to the server about once a second (/hq/api/presence); nothing
// here touches money, bots or settings.
import * as THREE from 'three';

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

// ---------------------------------------------------------------- the characters, built from simple shapes
const matCache = new Map();
function mat(colour, o = {}) {
  const key = colour + JSON.stringify(o); if (matCache.has(key)) return matCache.get(key);
  const m = new THREE.MeshStandardMaterial({ color: colour, roughness: o.r ?? .6, metalness: o.m ?? 0, emissive: o.e ? colour : 0x000000, emissiveIntensity: o.e || 0 });
  matCache.set(key, m); return m;
}
const G = {
  limb: new THREE.CapsuleGeometry(.075, .34, 4, 10), arm: new THREE.CapsuleGeometry(.06, .3, 4, 10), head: new THREE.SphereGeometry(.13, 24, 18),
  torso: new THREE.CapsuleGeometry(.19, .34, 6, 16), hand: new THREE.SphereGeometry(.05, 10, 8), shoe: new THREE.BoxGeometry(.11, .07, .24),
  box: new THREE.BoxGeometry(1, 1, 1), cyl: new THREE.CylinderGeometry(1, 1, 1, 20), torus: new THREE.TorusGeometry(1, .12, 8, 24),
};
function part(geo, m, x, y, z, parent, sx = 1, sy = 1, sz = 1) { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.castShadow = true; parent.add(o); return o; }

export function buildAvatar(look) {
  const id = look.char || 'chairman', acc = look.colour || '#c9a25a', skin = SKINS[look.skin || 0] || SKINS[0];
  const pal = {
    chairman: { suit: '#141418', legs: '#141418', shirt: '#eceae4', hair: '#1a1410', shoe: '#0b0b0c' },
    trader: { suit: '#1d2c4d', legs: '#1d2c4d', shirt: '#cfe0f5', hair: '#3a2716', shoe: '#2a1a10' },
    strategist: { suit: '#2a2a30', legs: '#1b1b20', shirt: '#0f0f12', hair: '#cfd2d8', shoe: '#0b0b0c' },
    captain: { suit: '#ece8df', legs: '#18213a', shirt: '#ffffff', hair: '#2a1d12', shoe: '#0b0b0c' },
    android: { suit: '#c8ccd4', legs: '#a9aeb8', shirt: '#c8ccd4', hair: null, shoe: '#30333a' },
    analyst: { suit: acc, legs: '#2f4466', shirt: acc, hair: '#2b1c10', shoe: '#e8e8e8' },
  }[id];
  const metal = id === 'android' ? { m: .95, r: .22 } : {};
  const skinM = id === 'android' ? mat('#b9bec8', { m: .95, r: .2 }) : mat(skin, { r: .55 });
  const suitM = mat(pal.suit, { r: id === 'captain' ? .5 : .7, ...metal }), legsM = mat(pal.legs, { r: .75, ...metal }), shoeM = mat(pal.shoe, { r: .4 });
  const root = new THREE.Group(), bodyG = new THREE.Group(); root.add(bodyG);
  const legs = [-1, 1].map((s) => {
    const hip = new THREE.Group(); hip.position.set(s * .1, .9, 0); bodyG.add(hip);
    part(G.limb, legsM, 0, -.22, 0, hip);
    const knee = new THREE.Group(); knee.position.set(0, -.44, 0); hip.add(knee);
    part(G.limb, legsM, 0, -.21, 0, knee); part(G.shoe, shoeM, 0, -.44, .05, knee);
    return { hip, knee };
  });
  part(G.torso, suitM, 0, 1.22, 0, bodyG, 1, 1, .72);
  part(G.box, mat(pal.shirt, metal), 0, 1.38, .118, bodyG, .1, .2, .02);
  const arms = [-1, 1].map((s) => {
    const sh = new THREE.Group(); sh.position.set(s * .25, 1.44, 0); bodyG.add(sh); sh.rotation.z = s * .08;
    part(G.arm, suitM, 0, -.2, 0, sh); part(G.hand, skinM, 0, -.42, 0, sh);
    return sh;
  });
  part(G.cyl, skinM, 0, 1.56, 0, bodyG, .055, .1, .055);
  const head = new THREE.Group(); head.position.set(0, 1.71, 0); bodyG.add(head);
  part(G.head, skinM, 0, 0, 0, head, 1, 1.08, 1);
  const eyes = id === 'android' ? null : [-1, 1].map((s) => part(G.hand, mat('#16110d'), s * .045, .02, .118, head, .28, .32, .2));
  if (pal.hair) {
    const hm = mat(pal.hair, { r: .8 });
    if (id === 'strategist') { part(G.head, hm, 0, .05, -.02, head, 1.06, .78, 1.04); }
    else part(G.head, hm, 0, .06, -.025, head, 1.04, .7, 1.02);
  }
  // character details
  if (id === 'chairman') { part(G.box, mat(acc, { r: .4 }), 0, 1.33, .126, bodyG, .045, .2, .02); part(G.box, mat('#c9a25a', { m: .8, r: .3 }), -.1, 1.36, .128, bodyG, .05, .03, .01); }
  if (id === 'trader') {
    const gm = mat('#111', { m: .6, r: .3 }); [-1, 1].forEach((s) => part(G.torus, gm, s * .048, .02, .125, head, .032, .032, .032));
    part(G.torus, mat('#222', { r: .5 }), 0, .02, 0, head, .145, .15, .145).rotation.y = Math.PI / 2; const mic = part(G.cyl, mat(acc, { e: .4 }), -.09, -.06, .1, head, .008, .12, .008); mic.rotation.x = 1.1; mic.rotation.z = .5;
  }
  if (id === 'strategist') { part(G.cyl, suitM, 0, .86, 0, bodyG, .24, .55, .19); part(G.cyl, mat('#0f0f12', { r: .8 }), 0, 1.53, 0, bodyG, .085, .06, .085); }
  if (id === 'captain') {
    const gold = mat('#c9a25a', { m: .85, r: .3 }); [-1, 1].forEach((s) => part(G.box, gold, s * .2, 1.52, 0, bodyG, .13, .025, .12));
    part(G.cyl, mat('#18213a', { r: .6 }), 0, .12, -.01, head, .14, .07, .14); part(G.cyl, gold, 0, .09, -.01, head, .142, .02, .142); part(G.box, mat('#111'), 0, .085, .11, head, .2, .015, .09);
    part(G.box, mat(acc, { r: .4 }), .1, 1.36, .13, bodyG, .06, .03, .01);
  }
  if (id === 'android') { part(G.box, mat(acc, { e: 2.2, r: .2 }), 0, .02, .1, head, .2, .05, .06); part(G.cyl, mat(acc, { e: 1.6 }), 0, 1.28, .135, bodyG, .035, .01, .035).rotation.x = Math.PI / 2; }
  if (id === 'analyst') {
    part(G.head, mat(acc, { r: .8 }), 0, -.02, -.07, head, 1.12, 1.0, .9); // hood
    part(G.cyl, mat('#1b1b1f', { r: .6 }), 0, .1, 0, head, .135, .05, .135); part(G.box, mat('#1b1b1f'), 0, .085, -.16, head, .14, .015, .1);
    part(G.torus, mat('#1b1b1f', { r: .4 }), 0, 1.53, .02, bodyG, .12, .12, .14).rotation.x = Math.PI / 2;
  }
  root.userData = { legs, arms, bodyG, head, eyes, phase: Math.random() * 6 };
  return root;
}

// pose: 'stand' | 'walk' | 'sit'
export function pose(av, kind, t) {
  const { legs, arms, bodyG } = av.userData; const sw = kind === 'walk' ? Math.sin(t * 7 + av.userData.phase) * .55 : 0;
  if (kind === 'sit') {
    bodyG.position.y = -.38; legs.forEach((l) => { l.hip.rotation.x = -Math.PI / 2; l.knee.rotation.x = Math.PI / 2; }); arms.forEach((a) => { a.rotation.x = -.9; });
    return;
  }
  bodyG.position.y = kind === 'walk' ? Math.abs(Math.sin(t * 7 + av.userData.phase)) * .03 : Math.sin(t * 1.6 + av.userData.phase) * .006;
  legs[0].hip.rotation.x = sw; legs[1].hip.rotation.x = -sw; legs.forEach((l) => { l.knee.rotation.x = kind === 'walk' ? Math.max(0, -l.hip.rotation.x) * .9 : 0; });
  arms[0].rotation.x = -sw * .7; arms[1].rotation.x = sw * .7;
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
      const sig = [p.char, p.skin, p.colour].join('|');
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
    const cur = Object.assign({ char: 'chairman', skin: 0, colour: COLOURS[0] }, look || {});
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
    side.append(el('p', 'pk-lab', 'Your colour (tie, details and name tag)'));
    const cols = el('div', 'pk-sw'); COLOURS.forEach((s) => { const b = el('button', 'pk-dot'); b.type = 'button'; b.style.background = s; b.setAttribute('aria-label', 'Colour ' + s); b.dataset.c = s; b.addEventListener('click', () => { cur.colour = s; refresh(); }); cols.append(b); }); side.append(cols);
    const go = el('button', 'pl-btn pk-go', first ? 'Enter the palace ›' : 'Save ›'); go.type = 'button'; side.append(go);
    side.append(el('p', 'pk-note', 'Everyone signed in sees your character and name. Saved on this device; change it any time from the top bar.'));
    if (!first) { const x = el('button', 'cz-x pk-x', 'Close ×'); x.type = 'button'; x.addEventListener('click', closePicker); head.append(x); }
    go.addEventListener('click', () => { look = { char: cur.char, skin: cur.skin, colour: cur.colour }; try { localStorage.setItem(lookKey(), JSON.stringify(look)); } catch { /* */ } closePicker(); beat(true); });
    // live preview
    const r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); r.setPixelRatio(Math.min(2, devicePixelRatio)); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping;
    const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight(0xfff3dd, 0x202028, 1.6)); const key = new THREE.DirectionalLight(0xffffff, 2.6); key.position.set(2, 4, 3); sc.add(key); const rim = new THREE.DirectionalLight(0xc9a25a, 2.2); rim.position.set(-3, 2, -3); sc.add(rim);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(.55, .6, .05, 48), new THREE.MeshStandardMaterial({ color: 0x15151a, metalness: .6, roughness: .3 })); disc.position.y = -.025; sc.add(disc);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.58, .008, 8, 64), new THREE.MeshBasicMaterial({ color: 0xc9a25a })); ring.rotation.x = Math.PI / 2; sc.add(ring);
    const pc = new THREE.PerspectiveCamera(30, cv.width / cv.height, .1, 20); pc.position.set(0, 1.25, 4.1); pc.lookAt(0, 1.0, 0);
    let av = null, raf = 0; const clock = new THREE.Clock();
    function refresh() {
      if (av) sc.remove(av); av = buildAvatar(cur); sc.add(av); ring.material.color.set(cur.colour);
      grid.querySelectorAll('.pk-ch').forEach((b) => b.classList.toggle('on', b.dataset.id === cur.char));
      skins.querySelectorAll('.pk-dot').forEach((b) => b.classList.toggle('on', +b.dataset.i === cur.skin)); cols.querySelectorAll('.pk-dot').forEach((b) => b.classList.toggle('on', b.dataset.c === cur.colour));
      skins.classList.toggle('off', cur.char === 'android');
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
