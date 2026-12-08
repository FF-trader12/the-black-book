// People in the Palace: pick your character, see the other admins walking about, take a seat at the meeting table
// together and talk in the table chat. Positions go to the server about once a second (/hq/api/presence); nothing
// here touches money, bots or settings.
import * as THREE from 'three';

import { buildAvatar, pose, normalise, customiser, PRESETS } from './avatar.js';

export { buildAvatar, pose };
const LOOK_KEYS = ['char', 'top', 'legs', 'hairstyle', 'hair', 'beard', 'hat', 'glasses', 'tie', 'shoes', 'skin', 'build', 'height', 'colour'];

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
    if (!look || !look.char) { look = null; openPicker(true); } else look = normalise(look);
    ready = true; beat(); timer = setInterval(beat, 1000);
    addEventListener('pagehide', () => { try { post(api.presence, { leave: true }, true); } catch { /* */ } });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) beat(); });
  }

  let inflight = false;
  async function beat(extra) {
    if (!ready || (inflight && !extra) || (document.hidden && !extra)) return null;
    inflight = true;
    const ex = (o.extra && o.extra()) || null; // the car I'm driving, if any (drive.js)
    const p = ex && ex.car ? { x: ex.car.x, y: 1.7, z: ex.car.z } : camera.position, room = ex && ex.car ? 'grounds' : regionAt(p) || '';
    const data = { x: p.x, y: Math.max(0, p.y - 1.7), z: p.z, ry: cam.yaw, room, sit: sitting, moving: !!cam.moving, ...(look || {}), ...(ex || {}) };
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
      const sig = LOOK_KEYS.map((k) => p[k]).join('|');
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
      g.visible = camera.position.distanceTo(g.position) > .5 && !(a.p && a.p.car); // in a car: the car is drawn instead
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
  let pick = null; void PRESETS;
  function openPicker(first) {
    const ov = document.getElementById('pl-pick'); if (!ov) return; ov.textContent = '';
    const card = el('div', 'pk-card'); ov.append(card);
    const head = el('div', 'pk-head'); head.append(el('small', null, first ? 'WELCOME' + (me ? ', ' + me.name.toUpperCase() : '') : 'YOUR CHARACTER'), el('b', null, first ? 'Make your character' : 'Customise your character'));
    if (!first) { const x = el('button', 'cz-x pk-x', 'Close ×'); x.type = 'button'; x.addEventListener('click', closePicker); head.append(x); }
    card.append(head);
    const c = customiser(card, el, look, { envFor: o.envFor });
    const foot = el('div', 'pk-foot'); const go = el('button', 'pl-btn pk-go', first ? 'Enter the palace ›' : 'Save ›'); go.type = 'button'; foot.append(go, el('p', 'pk-note', 'Everyone signed in sees your character and name. Saved on this device; change it any time with the 👤 button.')); card.append(foot);
    go.addEventListener('click', () => { look = c.look(); try { localStorage.setItem(lookKey(), JSON.stringify(look)); } catch { /* */ } closePicker(); beat(true); });
    pick = c;
    ov.classList.add('on'); ov.setAttribute('aria-hidden', 'false'); body.classList.add('picking');
  }
  function closePicker() { const ov = document.getElementById('pl-pick'); if (pick) { pick.stop(); pick = null; } if (ov) { ov.classList.remove('on'); ov.setAttribute('aria-hidden', 'true'); ov.textContent = ''; } body.classList.remove('picking'); }

  return {
    start, tick, claim, release, mountTable, unmountTable, openPicker: () => openPicker(false),
    get ready() { return ready; }, get look() { return look; }, get me() { return me; }, get isOwner() { return !me || me.owner; }, get others() { return others; },
    set onSeat(f) { onSeat = f; }, toggleWho() { const l = document.getElementById('pl-who-list'); if (!l) return; l.hidden = !l.hidden; renderWho(); },
  };
}
