// Paragi Palace casino: blackjack and roulette for fun. Play chips only, kept in this browser.
// No real money, no accounts, nothing sent anywhere.
const KEY = 'pl_chips', START = 10000;
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const fmt = (n) => n.toLocaleString('en-GB');

export function makeCasino(root, onClose) {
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
  const games = { blackjack: blackjack, roulette: roulette }; let cur = null;
  const show = (k) => { cur = k; tabs.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.k === k)); body.textContent = ''; games[k](body); };
  [['blackjack', '♠ Blackjack'], ['roulette', '◉ Roulette']].forEach(([k, l]) => { const b = el('button', 'cz-tab', l); b.type = 'button'; b.dataset.k = k; b.addEventListener('click', () => show(k)); tabs.append(b); });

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
    let shoe = [], dealer = [], hand = [], bet = 0, live = false, doubled = false;
    const fresh = () => { shoe = []; for (let d = 0; d < 6; d++) for (const s of SUITS) for (const r of RANKS) shoe.push({ r, s }); for (let i = shoe.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [shoe[i], shoe[j]] = [shoe[j], shoe[i]]; } };
    const draw = () => { if (shoe.length < 60) fresh(); return shoe.pop(); };
    const total = (h) => { let t = 0, a = 0; h.forEach((c) => { t += c.r === 'A' ? 11 : 'JQK'.includes(c.r) ? 10 : +c.r; if (c.r === 'A') a++; }); while (t > 21 && a) { t -= 10; a--; } return t; };
    const felt = el('div', 'cz-felt bj');
    const dRow = el('div', 'cz-row'), pRow = el('div', 'cz-row'), dLab = el('div', 'cz-lab'), pLab = el('div', 'cz-lab'), msg = el('div', 'cz-msg', 'Drag chips onto the betting spot, then deal.');
    const spot = el('div', 'cz-spot'); spot.dataset.drop = 'bj'; spot.append(el('small', null, 'BET HERE'));
    felt.append(dLab, dRow, msg, pRow, pLab, spot);
    let onTable = 0;
    const place = (v) => { if (live) { msg.textContent = 'Wait for this hand to finish.'; return; } if (onTable + v > chips) { msg.textContent = 'Not enough chips for that.'; return; } onTable += v; stack(spot, onTable); bp.refresh(); if (!hand.length || !live) msg.textContent = 'Bet ' + fmt(onTable) + '. Deal when ready.'; };
    spot.addEventListener('click', () => place(bp.sel()));
    const bp = chipRack(() => (live ? bet : onTable), (k, v) => place(v), () => { if (live) return; onTable = 0; stack(spot, 0); bp.refresh(); msg.textContent = 'Drag chips onto the betting spot, then deal.'; });
    const act = el('div', 'cz-act');
    const btn = (l, f, cls) => { const b = el('button', 'cz-btn ' + (cls || ''), l); b.type = 'button'; b.addEventListener('click', f); act.append(b); return b; };
    const bDeal = btn('Deal', deal, 'gold'), bHit = btn('Hit', hit), bStand = btn('Stand', stand), bDbl = btn('Double down', dbl);
    box.append(felt, bp.el, act);
    const card = (c, hidden) => { const d = el('div', 'cz-card' + (hidden ? ' back' : '') + (c && (c.s === '♥' || c.s === '♦') ? ' red' : '')); if (!hidden) { d.append(el('i', null, c.r), el('b', null, c.s), el('em', null, c.r)); } return d; };
    function render(reveal) {
      dRow.textContent = ''; pRow.textContent = '';
      dealer.forEach((c, i) => dRow.append(card(c, !reveal && i === 1 && live)));
      hand.forEach((c) => pRow.append(card(c)));
      dLab.textContent = dealer.length ? 'DEALER ' + (reveal || !live ? total(dealer) : total([dealer[0]])) : 'DEALER';
      pLab.textContent = hand.length ? 'YOU ' + total(hand) + (bet ? ' · BET ' + fmt(bet) : '') : 'YOU';
      bp.refresh(); bDeal.disabled = live; bHit.disabled = bStand.disabled = !live; bDbl.disabled = !live || hand.length !== 2 || chips < bet;
    }
    function deal() {
      if (onTable > chips) { onTable = 0; stack(spot, 0); } bet = onTable; if (bet <= 0) { msg.textContent = chips < 100 ? 'Out of chips. Top up to keep playing.' : 'Drag a chip onto the betting spot first.'; return; }
      chips -= bet; save(); doubled = false; dealer = [draw(), draw()]; hand = [draw(), draw()]; live = true; msg.textContent = 'Hit or stand?';
      const pb = total(hand) === 21, db = total(dealer) === 21;
      if (pb || db) { live = false; if (pb && db) { chips += bet; msg.textContent = 'Both blackjack. Push.'; } else if (pb) { chips += Math.floor(bet * 2.5); msg.textContent = 'Blackjack! Paid 3 to 2: +' + fmt(Math.floor(bet * 1.5)); } else msg.textContent = 'Dealer has blackjack.'; save(); keep(); render(true); return; }
      render(false);
    }
    function hit() { hand.push(draw()); if (total(hand) > 21) { live = false; msg.textContent = 'Bust. ' + total(hand) + '.'; keep(); render(true); return; } if (total(hand) === 21) return stand(); render(false); }
    function dbl() { if (chips < bet) return; chips -= bet; bet *= 2; stack(spot, bet); doubled = true; save(); hand.push(draw()); if (total(hand) > 21) { live = false; msg.textContent = 'Bust on the double.'; keep(); render(true); return; } stand(); }
    function stand() {
      live = false; render(true); let i = 0;
      const step = () => { if (total(dealer) < 17) { dealer.push(draw()); render(true); i++; setTimeout(step, 450); return; } settle(); };
      setTimeout(step, 450);
    }
    function keep() { onTable = Math.min(doubled ? bet / 2 : bet, chips); onTable = Math.floor(onTable / 100) * 100; stack(spot, onTable); }
    function settle() {
      const p = total(hand), d = total(dealer);
      if (d > 21 || p > d) { chips += bet * 2; msg.textContent = (d > 21 ? 'Dealer busts. ' : '') + 'You win +' + fmt(bet) + (doubled ? ' (doubled)' : '') + '.'; msg.className = 'cz-msg win'; }
      else if (p === d) { chips += bet; msg.textContent = 'Push. Bet back.'; msg.className = 'cz-msg'; }
      else { msg.textContent = 'Dealer wins with ' + d + '.'; msg.className = 'cz-msg lose'; }
      save(); keep(); render(true); setTimeout(() => { msg.className = 'cz-msg'; }, 1800);
    }
    fresh(); render(true);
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
    const showBets = () => { cells.forEach((b, k) => stack(b, bets.get(k) || 0)); const n = bets.size; sel.textContent = n ? n + (n === 1 ? ' BET · ' : ' BETS · ') + fmt(staked()) : 'NO BETS YET'; bp && bp.refresh(); };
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
      const r0 = rot, b0 = ball, dur = 5200, t0 = performance.now();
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
        cells.forEach((b, k) => b.classList.toggle('won', k === win)); last = new Map(bets); bets.clear(); showBets(); rebet.disabled = false;
        const h = el('span', 'cz-h ' + c, String(win)); hist.prepend(h); while (hist.children.length > 10) hist.lastChild.remove();
        spinning = false; spinB.disabled = false;
      }
    });
  }

  save();
  return { show, open(k) { root.classList.add('on'); root.setAttribute('aria-hidden', 'false'); show(k || cur || 'blackjack'); }, close() { root.classList.remove('on'); root.setAttribute('aria-hidden', 'true'); } };
}
