// Paragi Palace casino: blackjack and roulette for fun. Play chips only, kept in this browser.
// No real money, no accounts, nothing sent anywhere.
const KEY = 'pl_chips', START = 10000;
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const fmt = (n) => n.toLocaleString('en-GB');

// the slot machine symbols, in the order they sit round each reel (the 3D machines use the same strip)
export const SLOT_SYMS = ['seven', 'bar', 'cherry', 'bell', 'crown', 'diamond', 'lemon', 'shoe'];
const SLOT_W = [1, 3, 5, 4, 2, 2, 5, 3];
const SLOT_PAY = { seven: 250, diamond: 100, crown: 60, bar: 40, bell: 25, shoe: 20, lemon: 12, cherry: 12 };
const SLOT_NAME = { seven: 'Seven', bar: 'Bar', cherry: 'Cherry', bell: 'Bell', crown: 'Crown', diamond: 'Diamond', lemon: 'Lemon', shoe: 'Horseshoe' };
/** Draws one slot symbol centred at (0,0) in a box of size s. Shared by the HTML reels and the 3D reel strips. */
export function drawSymbol(g, k, s) {
  const u = s / 100; g.save(); g.lineJoin = 'round'; g.textAlign = 'center'; g.textBaseline = 'middle';
  if (k === 'seven') { g.font = `900 ${78 * u}px Georgia, serif`; g.lineWidth = 7 * u; g.strokeStyle = '#3a0a0a'; g.strokeText('7', 0, 4 * u); const gr = g.createLinearGradient(0, -40 * u, 0, 40 * u); gr.addColorStop(0, '#ff6a5a'); gr.addColorStop(1, '#a50f1c'); g.fillStyle = gr; g.fillText('7', 0, 4 * u); }
  if (k === 'bar') { g.fillStyle = '#111'; g.strokeStyle = '#d6b16a'; g.lineWidth = 4 * u; g.beginPath(); g.roundRect(-40 * u, -20 * u, 80 * u, 40 * u, 6 * u); g.fill(); g.stroke(); g.fillStyle = '#f3e7cf'; g.font = `800 ${28 * u}px Inter, sans-serif`; g.fillText('BAR', 0, 2 * u); }
  if (k === 'cherry') { g.strokeStyle = '#2f6a22'; g.lineWidth = 5 * u; g.beginPath(); g.moveTo(-14 * u, 14 * u); g.quadraticCurveTo(-6 * u, -26 * u, 14 * u, -34 * u); g.moveTo(16 * u, 12 * u); g.quadraticCurveTo(14 * u, -14 * u, 14 * u, -34 * u); g.stroke(); [[-16, 22], [17, 20]].forEach(([x, y]) => { const gr = g.createRadialGradient((x - 5) * u, (y - 6) * u, 2 * u, x * u, y * u, 17 * u); gr.addColorStop(0, '#ff8a8a'); gr.addColorStop(1, '#a00c18'); g.fillStyle = gr; g.beginPath(); g.arc(x * u, y * u, 16 * u, 0, 7); g.fill(); }); }
  if (k === 'bell') { const gr = g.createLinearGradient(-30 * u, 0, 30 * u, 0); gr.addColorStop(0, '#9a6a1a'); gr.addColorStop(.45, '#ffe08a'); gr.addColorStop(1, '#a8741c'); g.fillStyle = gr; g.beginPath(); g.moveTo(0, -36 * u); g.bezierCurveTo(24 * u, -36 * u, 22 * u, 4 * u, 34 * u, 22 * u); g.lineTo(-34 * u, 22 * u); g.bezierCurveTo(-22 * u, 4 * u, -24 * u, -36 * u, 0, -36 * u); g.fill(); g.fillStyle = '#7a5210'; g.beginPath(); g.arc(0, 28 * u, 8 * u, 0, 7); g.fill(); }
  if (k === 'crown') { const gr = g.createLinearGradient(0, -30 * u, 0, 30 * u); gr.addColorStop(0, '#ffe7a0'); gr.addColorStop(1, '#b8862a'); g.fillStyle = gr; g.beginPath(); g.moveTo(-36 * u, 24 * u); g.lineTo(-38 * u, -18 * u); g.lineTo(-18 * u, 2 * u); g.lineTo(0, -30 * u); g.lineTo(18 * u, 2 * u); g.lineTo(38 * u, -18 * u); g.lineTo(36 * u, 24 * u); g.closePath(); g.fill(); g.fillStyle = '#b0121e'; [-20, 0, 20].forEach((x) => { g.beginPath(); g.arc(x * u, 14 * u, 5 * u, 0, 7); g.fill(); }); }
  if (k === 'diamond') { g.fillStyle = '#7fd6ff'; g.beginPath(); g.moveTo(-34 * u, -10 * u); g.lineTo(-18 * u, -28 * u); g.lineTo(18 * u, -28 * u); g.lineTo(34 * u, -10 * u); g.lineTo(0, 34 * u); g.closePath(); g.fill(); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 2.5 * u; g.beginPath(); g.moveTo(-34 * u, -10 * u); g.lineTo(34 * u, -10 * u); g.moveTo(-12 * u, -28 * u); g.lineTo(-8 * u, -10 * u); g.lineTo(0, 34 * u); g.moveTo(12 * u, -28 * u); g.lineTo(8 * u, -10 * u); g.lineTo(0, 34 * u); g.stroke(); }
  if (k === 'lemon') { const gr = g.createRadialGradient(-8 * u, -8 * u, 4 * u, 0, 0, 36 * u); gr.addColorStop(0, '#fff7a8'); gr.addColorStop(1, '#d9b414'); g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, 36 * u, 26 * u, -.25, 0, 7); g.fill(); g.fillStyle = '#d9b414'; g.beginPath(); g.ellipse(34 * u, -9 * u, 7 * u, 5 * u, -.25, 0, 7); g.fill(); }
  if (k === 'shoe') { g.strokeStyle = '#c9ced6'; g.lineWidth = 13 * u; g.lineCap = 'round'; g.beginPath(); g.arc(0, -4 * u, 26 * u, Math.PI * .82, Math.PI * 2.18, false); g.stroke(); g.fillStyle = '#4a4f58'; for (let i = 0; i < 7; i++) { const a = Math.PI * .9 + i / 6 * Math.PI * 1.2; g.beginPath(); g.arc(Math.cos(a) * 26 * u, -4 * u + Math.sin(a) * 26 * u, 2.2 * u, 0, 7); g.fill(); } }
  g.restore();
}

export function makeCasino(root, onClose, hooks = {}) {
  const H = (k, ...a) => { try { if (hooks[k]) hooks[k](...a); } catch (e) { console.warn(e); } };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const in3d = () => root.classList.contains('cz-dock');
  let chips = +(localStorage.getItem(KEY) || START); if (!(chips >= 0)) chips = START;
  const save = () => { try { localStorage.setItem(KEY, String(chips)); } catch { /* private mode */ } bal.textContent = fmt(chips); topup.hidden = chips >= 100; };
  root.textContent = '';
  const head = el('div', 'cz-head'); const title = el('div', 'cz-title'); title.append(el('small', null, "THE SMOKERS' LOUNGE"), el('b', null, 'Paragi Casino'));
  const balW = el('div', 'cz-bal'); balW.append(el('small', null, 'PLAY CHIPS')); const bal = el('b'); balW.append(bal);
  const topup = el('button', 'cz-btn ghost', 'Top up to 10,000'); topup.type = 'button'; topup.addEventListener('click', () => { chips = START; save(); });
  const close = el('button', 'cz-x', 'Stand up ×'); close.type = 'button'; close.addEventListener('click', onClose);
  head.append(title, balW, topup, close);
  const tabs = el('div', 'cz-tabs'); const body = el('div', 'cz-body');
  const note = el('p', 'cz-note', 'Play chips only, just for fun. No real money, nothing leaves this browser.');
  root.append(head, tabs, body, note);
  const games = { blackjack: blackjack, roulette: roulette, slots: slots }; let cur = null;
  const show = (k) => { cur = k; tabs.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.k === k)); body.textContent = ''; games[k](body); };
  [['blackjack', '♠ Blackjack'], ['roulette', '◉ Roulette'], ['slots', '❖ Slots']].forEach(([k, l]) => { const b = el('button', 'cz-tab', l); b.type = 'button'; b.dataset.k = k; b.addEventListener('click', () => show(k)); tabs.append(b); });

  // chip rack shared by both games: drag a chip onto the table, or pick one and tap where it goes
  const CHIP_V = [100, 500, 1000, 5000];
  const chipLabel = (v) => v >= 1000 ? v / 1000 + 'k' : String(v);
  const chipColour = (v) => v >= 5000 ? 5000 : v >= 1000 ? 1000 : v >= 500 ? 500 : 100;
  function chipRack(staked, onDrop, onClear) {
    const w = el('div', 'cz-bet'); let sel = 100; const out = el('b', 'cz-betv');
    w.append(el('small', null, 'ON THE TABLE'), out);
    const rack = el('div', 'cz-rack');
    CHIP_V.forEach((v) => { const c = el('button', 'cz-chip', chipLabel(v)); c.type = 'button'; c.dataset.v = v; c.setAttribute('aria-label', 'Chip ' + fmt(v) + ': drag onto the table, or tap to pick'); rack.append(c); dragChip(c, v); });
    const clr = el('button', 'cz-btn ghost sm', 'Clear bets'); clr.type = 'button'; clr.addEventListener('click', () => onClear());
    const tip = el('small', 'cz-tip', 'Drag a chip onto the table');
    w.append(rack, clr, tip);
    const pickChip = (v) => { sel = v; rack.querySelectorAll('.cz-chip').forEach((c) => c.classList.toggle('on', +c.dataset.v === v)); };
    pickChip(100);
    function dragChip(c, v) {
      c.addEventListener('pointerdown', (e) => {
        if (e.button > 0) return; e.preventDefault(); const x0 = e.clientX, y0 = e.clientY; let ghost = null, over = null;
        const move = (ev) => {
          if (!ghost && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 6) return;
          if (!ghost) { ghost = el('div', 'cz-chip cz-ghost', chipLabel(v)); ghost.dataset.v = v; document.body.append(ghost); root.classList.add('dragging'); }
          ghost.style.transform = `translate(${ev.clientX - 26}px, ${ev.clientY - 26}px)`;
          const rb = root.getBoundingClientRect(); if (ev.clientY < rb.top + 60) root.scrollTop -= 14; else if (ev.clientY > rb.bottom - 60) root.scrollTop += 14;
          const t = document.elementFromPoint(ev.clientX, ev.clientY); const d = t && t.closest('[data-drop]');
          if (d !== over) { over && over.classList.remove('hot'); over = d; over && over.classList.add('hot'); }
        };
        const up = (ev) => {
          window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
          root.classList.remove('dragging'); over && over.classList.remove('hot');
          if (!ghost) { pickChip(v); return; }
          ghost.remove(); if (over && ev.type === 'pointerup') onDrop(over.dataset.drop, v);
        };
        window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
      });
    }
    const refresh = () => { out.textContent = fmt(staked()); };
    refresh();
    return { el: w, sel: () => sel, refresh };
  }
  // a stack of chips drawn on a spot of the table
  function stack(spot, amount) {
    let s = spot.querySelector('.cz-stack'); if (!amount) { s && s.remove(); return; }
    if (!s) { s = el('span', 'cz-stack'); spot.append(s); }
    s.textContent = ''; let left = amount, n = 0; const parts = [];
    [5000, 1000, 500, 100].forEach((v) => { while (left >= v && n < 6) { parts.push(v); left -= v; n++; } });
    parts.reverse().forEach((v, i) => { const c = el('i', 'cz-mini'); c.dataset.v = chipColour(v); c.style.setProperty('--k', i); s.append(c); });
    const lab = el('b', null, amount >= 1000 ? (amount / 1000).toFixed(amount % 1000 ? 1 : 0) + 'k' : String(amount)); s.append(lab);
  }

  // ------------------------------------------------ blackjack: 6 decks, dealer stands on 17, blackjack pays 3 to 2
  function blackjack(box) {
    const SUITS = ['♠', '♥', '♦', '♣'], RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
    let shoe = [], dealer = [], hand = [], bet = 0, live = false, doubled = false, busy = false, shown = true;
    const PACE = () => (in3d() ? 620 : 300);
    const fresh = () => { shoe = []; for (let d = 0; d < 6; d++) for (const s of SUITS) for (const r of RANKS) shoe.push({ r, s }); for (let i = shoe.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [shoe[i], shoe[j]] = [shoe[j], shoe[i]]; } };
    const draw = () => { if (shoe.length < 60) fresh(); return shoe.pop(); };
    const total = (h) => { let t = 0, a = 0; h.forEach((c) => { t += c.r === 'A' ? 11 : 'JQK'.includes(c.r) ? 10 : +c.r; if (c.r === 'A') a++; }); while (t > 21 && a) { t -= 10; a--; } return t; };
    const felt = el('div', 'cz-felt bj');
    const dRow = el('div', 'cz-row'), pRow = el('div', 'cz-row'), dLab = el('div', 'cz-lab'), pLab = el('div', 'cz-lab'), msg = el('div', 'cz-msg', 'Drag chips onto the betting spot, then deal.');
    const spot = el('div', 'cz-spot'); spot.dataset.drop = 'bj'; spot.append(el('small', null, 'BET HERE'));
    felt.append(dLab, dRow, msg, pRow, pLab, spot);
    let onTable = 0;
    const place = (v) => { if (live || busy) { msg.textContent = 'Wait for this hand to finish.'; return; } if (onTable + v > chips) { msg.textContent = 'Not enough chips for that.'; return; } onTable += v; stack(spot, onTable); H('bjBet', onTable); bp.refresh(); if (!hand.length || !live) msg.textContent = 'Bet ' + fmt(onTable) + '. Deal when ready.'; };
    spot.addEventListener('click', () => place(bp.sel()));
    const bp = chipRack(() => (live ? bet : onTable), (k, v) => place(v), () => { if (live || busy) return; onTable = 0; stack(spot, 0); H('bjBet', 0); bp.refresh(); msg.textContent = 'Drag chips onto the betting spot, then deal.'; });
    const act = el('div', 'cz-act');
    const btn = (l, f, cls) => { const b = el('button', 'cz-btn ' + (cls || ''), l); b.type = 'button'; b.addEventListener('click', f); act.append(b); return b; };
    const bDeal = btn('Deal', deal, 'gold'), bHit = btn('Hit', hit), bStand = btn('Stand', stand), bDbl = btn('Double down', dbl);
    box.append(felt, bp.el, act);
    const card = (c, hidden) => { const d = el('div', 'cz-card' + (hidden ? ' back' : '') + (c && (c.s === '♥' || c.s === '♦') ? ' red' : '')); if (!hidden) { d.append(el('i', null, c.r), el('b', null, c.s), el('em', null, c.r)); } return d; };
    function render(reveal) {
      dRow.textContent = ''; pRow.textContent = '';
      dealer.forEach((c, i) => dRow.append(card(c, !shown && i === 1)));
      hand.forEach((c) => pRow.append(card(c)));
      dLab.textContent = dealer.length ? 'DEALER ' + (shown ? total(dealer) : total([dealer[0]])) : 'DEALER';
      pLab.textContent = hand.length ? 'YOU ' + total(hand) + (bet ? ' · BET ' + fmt(bet) : '') : 'YOU';
      bp.refresh(); bDeal.disabled = live || busy; bHit.disabled = bStand.disabled = !live || busy; bDbl.disabled = !live || busy || hand.length !== 2 || chips < bet;
    }
    // cards come out one at a time, like a real dealer: you, dealer, you, dealer face down
    async function give(who, hidden) { const c = draw(); (who === 'd' ? dealer : hand).push(c); H('bjCard', who, c, !!hidden); render(); await wait(PACE()); return c; }
    async function deal() {
      if (busy) return; if (onTable > chips) { onTable = 0; stack(spot, 0); } bet = onTable; if (bet <= 0) { msg.textContent = chips < 100 ? 'Out of chips. Top up to keep playing.' : 'Drag a chip onto the betting spot first.'; return; }
      chips -= bet; save(); doubled = false; dealer = []; hand = []; live = true; busy = true; shown = false; msg.textContent = 'Dealing…'; msg.className = 'cz-msg';
      H('bjClear'); H('bjBet', bet); render(); await wait(in3d() ? 700 : 0);
      await give('p'); await give('d'); await give('p'); await give('d', true); busy = false;
      const pb = total(hand) === 21, db = total(dealer) === 21;
      if (pb || db) { live = false; shown = true; H('bjReveal', dealer[1]); await wait(PACE()); if (pb && db) { chips += bet; msg.textContent = 'Both blackjack. Push.'; H('bjSettle', 'push', bet); } else if (pb) { chips += Math.floor(bet * 2.5); msg.textContent = 'Blackjack! Paid 3 to 2: +' + fmt(Math.floor(bet * 1.5)); H('bjSettle', 'bj', bet); } else { msg.textContent = 'Dealer has blackjack.'; H('bjSettle', 'lose', bet); } save(); keep(); render(); return; }
      msg.textContent = 'Hit or stand?'; render();
    }
    async function hit() { if (busy || !live) return; busy = true; render(); await give('p'); busy = false; if (total(hand) > 21) { live = false; shown = true; H('bjReveal', dealer[1]); msg.textContent = 'Bust. ' + total(hand) + '.'; msg.className = 'cz-msg lose'; H('bjSettle', 'lose', bet); keep(); render(); return; } if (total(hand) === 21) return stand(); render(); }
    async function dbl() { if (busy || chips < bet) return; chips -= bet; bet *= 2; stack(spot, bet); H('bjBet', bet); doubled = true; save(); busy = true; render(); await give('p'); busy = false; if (total(hand) > 21) { live = false; shown = true; H('bjReveal', dealer[1]); msg.textContent = 'Bust on the double.'; msg.className = 'cz-msg lose'; H('bjSettle', 'lose', bet); keep(); render(); return; } stand(); }
    async function stand() {
      if (busy) return; live = false; busy = true; shown = true; H('bjReveal', dealer[1]); msg.textContent = 'Dealer shows ' + total(dealer) + '.'; render(); await wait(PACE());
      while (total(dealer) < 17) { await give('d'); }
      busy = false; settle();
    }
    function keep() { onTable = Math.min(doubled ? bet / 2 : bet, chips); onTable = Math.floor(onTable / 100) * 100; stack(spot, onTable); H('bjBet', onTable); }
    function settle() {
      const p = total(hand), d = total(dealer);
      if (d > 21 || p > d) { chips += bet * 2; msg.textContent = (d > 21 ? 'Dealer busts. ' : '') + 'You win +' + fmt(bet) + (doubled ? ' (doubled)' : '') + '.'; msg.className = 'cz-msg win'; H('bjSettle', 'win', bet); }
      else if (p === d) { chips += bet; msg.textContent = 'Push. Bet back.'; msg.className = 'cz-msg'; H('bjSettle', 'push', bet); }
      else { msg.textContent = 'Dealer wins with ' + d + '.'; msg.className = 'cz-msg lose'; H('bjSettle', 'lose', bet); }
      save(); keep(); render(); setTimeout(() => { msg.className = 'cz-msg'; }, 1800);
    }
    fresh(); render(); if (onTable) H('bjBet', onTable);
  }

  // ------------------------------------------------ roulette: single-zero wheel, outside bets and straight numbers
  function roulette(box) {
    const ORDER = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
    const REDS = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);
    const colour = (n) => n === 0 ? 'green' : REDS.has(n) ? 'red' : 'black';
    const wrap = el('div', 'cz-felt rl'); const cv = el('canvas', 'cz-wheel'); cv.width = cv.height = 520; const res = el('div', 'cz-msg', 'Drag chips onto the layout, then spin.');
    const left = el('div', 'cz-wl'); left.append(cv, res);
    const grid = el('div', 'cz-grid'); const bets = new Map(); let last = null, spinning = false; const cells = new Map();
    const staked = () => { let t = 0; bets.forEach((v) => { t += v; }); return t; };
    const label = (k) => typeof k === 'number' ? String(k) : { red: 'Red', black: 'Black', odd: 'Odd', even: 'Even', low: '1 to 18', high: '19 to 36' }[k];
    const showBets = () => { cells.forEach((b, k) => stack(b, bets.get(k) || 0)); H('rlBets', [...bets]); const n = bets.size; sel.textContent = n ? n + (n === 1 ? ' BET · ' : ' BETS · ') + fmt(staked()) : 'NO BETS YET'; bp && bp.refresh(); };
    const place = (key, v) => { if (spinning) return; const k = /^\d+$/.test(key) ? +key : key; if (staked() + v > chips) { res.textContent = 'Not enough chips for that.'; return; } bets.set(k, (bets.get(k) || 0) + v); res.textContent = fmt(v) + ' on ' + label(k) + '.'; res.className = 'cz-msg'; showBets(); };
    const cell = (k, cls, text, parent) => { const b = el('button', cls, text); b.type = 'button'; b.dataset.drop = String(k); b.addEventListener('click', () => place(String(k), bp.sel())); parent.append(b); cells.set(k, b); };
    cell(0, 'cz-n green', '0', grid);
    for (let n = 1; n <= 36; n++) cell(n, 'cz-n ' + colour(n), String(n), grid);
    const outs = el('div', 'cz-outs'); [['red', 'Red'], ['black', 'Black'], ['odd', 'Odd'], ['even', 'Even'], ['low', '1 to 18'], ['high', '19 to 36']].forEach(([k, l]) => cell(k, 'cz-o ' + k, l, outs));
    grid.append(outs);
    const right = el('div', 'cz-wr'); const sel = el('div', 'cz-sel', 'NO BETS YET'); right.append(grid, sel);
    wrap.append(left, right);
    const bp = chipRack(staked, place, () => { if (spinning) return; bets.clear(); showBets(); res.textContent = 'Bets cleared.'; });
    const act = el('div', 'cz-act'); const spinB = el('button', 'cz-btn gold', 'Spin'); spinB.type = 'button'; act.append(spinB);
    const rebet = el('button', 'cz-btn', 'Same again'); rebet.type = 'button'; rebet.disabled = true; act.append(rebet);
    rebet.addEventListener('click', () => { if (spinning || !last) return; let t = 0; last.forEach((v) => { t += v; }); if (t > chips) { res.textContent = 'Not enough chips to repeat that.'; return; } bets.clear(); last.forEach((v, k) => bets.set(k, v)); showBets(); });
    const hist = el('div', 'cz-hist'); act.append(hist);
    box.append(wrap, bp.el, act);
    // the wheel, drawn once and turned
    const g = cv.getContext('2d'); let rot = 0, ball = 0, ballR = 205;
    function draw() {
      const c = 260; g.clearRect(0, 0, 520, 520); g.save(); g.translate(c, c);
      g.fillStyle = '#2a170c'; g.beginPath(); g.arc(0, 0, 258, 0, 7); g.fill(); g.strokeStyle = '#d6b16a'; g.lineWidth = 6; g.stroke();
      g.rotate(rot); const seg = Math.PI * 2 / 37;
      ORDER.forEach((n, i) => { const a = i * seg - Math.PI / 2 - seg / 2; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 236, a, a + seg); g.closePath(); g.fillStyle = n === 0 ? '#0e6b3a' : REDS.has(n) ? '#a3121e' : '#111'; g.fill(); g.strokeStyle = 'rgba(214,177,106,.7)'; g.lineWidth = 1.5; g.stroke();
        g.save(); g.rotate(a + seg / 2 + Math.PI / 2); g.fillStyle = '#f3e7cf'; g.font = '600 18px Inter, sans-serif'; g.textAlign = 'center'; g.fillText(String(n), 0, -210); g.restore(); });
      g.fillStyle = '#1b100a'; g.beginPath(); g.arc(0, 0, 150, 0, 7); g.fill(); g.strokeStyle = '#d6b16a'; g.lineWidth = 3; g.stroke();
      for (let k = 0; k < 8; k++) { g.save(); g.rotate(k * Math.PI / 4); g.fillStyle = '#d6b16a'; g.fillRect(-4, -140, 8, 100); g.restore(); }
      g.beginPath(); g.arc(0, 0, 30, 0, 7); g.fillStyle = '#d6b16a'; g.fill();
      g.restore();
      g.save(); g.translate(c, c); g.rotate(ball); g.beginPath(); g.arc(0, -ballR, 9, 0, 7); g.fillStyle = '#fbfbf8'; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 6; g.fill(); g.restore();
    }
    draw(); showBets();
    spinB.addEventListener('click', () => {
      if (spinning) return; const bet = staked(); if (bet <= 0) { res.textContent = chips < 100 ? 'Out of chips. Top up to keep playing.' : 'Drag a chip onto the layout first.'; return; } if (bet > chips) { res.textContent = 'Not enough chips for those bets.'; return; }
      chips -= bet; save(); spinning = true; spinB.disabled = true; res.textContent = 'No more bets…'; res.className = 'cz-msg';
      const win = Math.floor(Math.random() * 37), idx = ORDER.indexOf(win), seg = Math.PI * 2 / 37;
      const r0 = rot, b0 = ball, dur = in3d() ? 7600 : 5200, t0 = performance.now(); H('rlSpin', win, dur);
      const rEnd = r0 + Math.PI * 2 * 3 + Math.random();
      // the ball comes to rest over the winning pocket: ball angle = wheel angle + pocket angle
      const bEndBase = rEnd + idx * seg; let bEnd = bEndBase; while (bEnd > b0 - Math.PI * 2 * 5) bEnd -= Math.PI * 2;
      const ease = (x) => 1 - Math.pow(1 - x, 3.2);
      const tick = (now) => { const x = Math.min(1, (now - t0) / dur), e = ease(x); rot = r0 + (rEnd - r0) * e; ball = b0 + (bEnd - b0) * e; ballR = 205 - 30 * Math.max(0, (x - .55) / .45); draw(); if (x < 1) requestAnimationFrame(tick); else done(); };
      requestAnimationFrame(tick);
      function done() {
        const c = colour(win); let back = 0;
        bets.forEach((amt, k) => { let mult = 0; if (typeof k === 'number') mult = k === win ? 36 : 0; else if (win !== 0) mult = (k === c || (k === 'odd' && win % 2) || (k === 'even' && win % 2 === 0) || (k === 'low' && win <= 18) || (k === 'high' && win >= 19)) ? 2 : 0; back += amt * mult; });
        chips += back; save(); const net = back - bet;
        res.textContent = win + ' ' + c.toUpperCase() + (net > 0 ? ' · You win +' + fmt(net) : back ? ' · Back ' + fmt(back) + ' of ' + fmt(bet) : ' · House wins'); res.className = 'cz-msg ' + (net > 0 ? 'win' : 'lose');
        cells.forEach((b, k) => b.classList.toggle('won', k === win)); H('rlResult', win, net); last = new Map(bets); bets.clear(); showBets(); rebet.disabled = false;
        const h = el('span', 'cz-h ' + c, String(win)); hist.prepend(h); while (hist.children.length > 10) hist.lastChild.remove();
        spinning = false; spinB.disabled = false;
      }
    });
  }

  // ------------------------------------------------ slots: three reels, one line. Weighted symbols, paytable shown.
  function slots(box) {
    const felt = el('div', 'cz-felt sl'); const win = el('div', 'cz-reels'); const reels = [0, 1, 2].map(() => { const c = el('canvas', 'cz-reel'); c.width = 120; c.height = 180; win.append(c); return c; });
    const msg = el('div', 'cz-msg', 'Pick a stake and pull the lever.'); felt.append(win, msg);
    let stake = 100, spinning = false; const pos = [0, 3, 5];
    const paint = (c, off) => { const g = c.getContext('2d'); g.clearRect(0, 0, 120, 180); const gr = g.createLinearGradient(0, 0, 0, 180); gr.addColorStop(0, '#d8d2c4'); gr.addColorStop(.5, '#fffdf6'); gr.addColorStop(1, '#d8d2c4'); g.fillStyle = gr; g.fillRect(0, 0, 120, 180);
      const n = SLOT_SYMS.length; for (let k = -1; k <= 1; k++) { const f = off + k, i = ((Math.round(f) % n) + n) % n, y = 90 + (k - (f - Math.round(f))) * 64; g.save(); g.translate(60, y); drawSymbol(g, SLOT_SYMS[i], 62); g.restore(); }
      g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(0, 0, 120, 26); g.fillRect(0, 154, 120, 26); g.strokeStyle = 'rgba(176,18,30,.8)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 90); g.lineTo(120, 90); g.stroke(); };
    reels.forEach((c, i) => paint(c, pos[i]));
    const rack = el('div', 'cz-bet'); rack.append(el('small', null, 'STAKE')); const sv = el('b', 'cz-betv', fmt(stake)); rack.append(sv);
    const st = el('div', 'cz-rack'); [100, 500, 1000].forEach((v) => { const c = el('button', 'cz-chip' + (v === stake ? ' on' : ''), chipLabel(v)); c.type = 'button'; c.dataset.v = v; c.addEventListener('click', () => { if (spinning) return; stake = v; sv.textContent = fmt(v); st.querySelectorAll('.cz-chip').forEach((b) => b.classList.toggle('on', +b.dataset.v === v)); }); st.append(c); }); rack.append(st);
    const act = el('div', 'cz-act'); const spinB = el('button', 'cz-btn gold', 'Pull the lever'); spinB.type = 'button'; act.append(spinB);
    const pay = el('div', 'cz-pay'); Object.entries(SLOT_PAY).forEach(([k, m]) => { const r = el('span'); const c = el('canvas'); c.width = c.height = 40; const g = c.getContext('2d'); g.translate(20, 20); drawSymbol(g, k, 34); r.append(c, c.cloneNode(), el('b', null, '×3 pays ' + m)); r.querySelectorAll('canvas')[1].getContext('2d').drawImage(c, 0, 0); pay.append(r); }); { const r = el('span'); r.append(el('b', null, 'Any two cherries pay 4')); pay.append(r); }
    box.append(felt, rack, act, pay);
    const pickW = () => { let r = Math.random() * SLOT_W.reduce((a, b) => a + b, 0); for (let i = 0; i < SLOT_W.length; i++) { r -= SLOT_W[i]; if (r < 0) return i; } return 0; };
    spinB.addEventListener('click', () => {
      if (spinning) return; if (stake > chips) { msg.textContent = chips < 100 ? 'Out of chips. Top up to keep playing.' : 'Not enough chips for that stake.'; return; }
      chips -= stake; save(); spinning = true; spinB.disabled = true; msg.textContent = 'Spinning…'; msg.className = 'cz-msg';
      const res = [pickW(), pickW(), pickW()], stops = in3d() ? [2200, 2900, 3600] : [1200, 1600, 2000]; H('slSpin', res, stops);
      const n = SLOT_SYMS.length, from = pos.slice(), to = res.map((r, i) => { let t = r; while (t < from[i] + n * (3 + i)) t += n; return t; }), t0 = performance.now();
      const tick = (now) => { let done = 0; reels.forEach((c, i) => { const x = Math.min(1, (now - t0 - 250) / (stops[i] - 250)); if (x >= 1) done++; const e = x <= 0 ? 0 : 1 - Math.pow(1 - x, 3); pos[i] = from[i] + (to[i] - from[i]) * e; paint(c, pos[i]); }); if (done < 3) requestAnimationFrame(tick); else finish(); };
      requestAnimationFrame(tick);
      function finish() {
        pos.forEach((v, i) => { pos[i] = ((Math.round(v) % n) + n) % n; }); const ks = res.map((i) => SLOT_SYMS[i]); let mult = 0;
        if (ks[0] === ks[1] && ks[1] === ks[2]) mult = SLOT_PAY[ks[0]]; else if (ks.filter((k) => k === 'cherry').length === 2) mult = 4;
        const back = stake * mult; chips += back; save();
        msg.textContent = mult ? (mult >= 60 ? 'Jackpot! ' : '') + 'Three ' + SLOT_NAME[ks[0]] + (mult === 4 ? '… two cherries' : 's') + ': +' + fmt(back - stake) : ks.map((k) => SLOT_NAME[k]).join(' · ') + '. No win.';
        if (mult === 4) msg.textContent = 'Two cherries: +' + fmt(back - stake);
        msg.className = 'cz-msg ' + (mult ? 'win' : 'lose'); H('slResult', mult, back);
        spinning = false; spinB.disabled = false;
      }
    });
  }

  save();
  return {
    show, chips: () => chips, topup() { chips = Math.max(chips, START); save(); },
    open(k, dock) { root.classList.toggle('cz-dock', !!dock); root.classList.add('on'); root.setAttribute('aria-hidden', 'false'); show(k || cur || 'blackjack'); },
    close() { root.classList.remove('on'); root.setAttribute('aria-hidden', 'true'); },
  };
}
