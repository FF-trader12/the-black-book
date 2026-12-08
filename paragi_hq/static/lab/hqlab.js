/* Paragi HQ: wires the ported Oracle map scene (galaxy.js) to the HQ data. Read-only: it only reads /hq/api/map. */
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var body = document.body, lab = $('ho-lab'), cols = { l: $('ho-col-l'), r: $('ho-col-r') }, leads = $('ho-leads');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, paused = false;
  var ST = { needs: ['Needs you', 'needs', 2], run: ['Running', 'run', 1], build: ['Testing', 'build', 0], idle: ['No report yet', 'idle', 0] };
  var KST = { needs: '#ff6a6a', working: '#f1cd86', review: '#9fd0ff', run: '#8fe3c0', sched: '#b9c4d8', open: '#9fd0ff', done: '#5d6878', log: '#5d6878', commit: '#5d6878' };
  var TUNES = [['Paragi ice', '126,200,255'], ['Oracle cyan', '62,232,255'], ['Champagne', '226,198,140'], ['Emerald', '90,240,170'], ['Pearl', '214,222,236'], ['Violet', '176,150,255']];
  var D = null, G = null, panels = [], seq = 0;

  function motion() { return reduce || paused ? 0 : 1; }
  function rgb() { var v = getComputedStyle(document.documentElement).getPropertyValue('--hud-rgb').split(',').map(function (x) { return (+x || 0) / 255; }); return v.length === 3 ? v : [0.5, 0.78, 1]; }
  function setTune(c) { document.documentElement.style.setProperty('--hud-rgb', c); try { localStorage.setItem('hq_lab_tune', c); } catch (e) {} }
  try { var saved = localStorage.getItem('hq_lab_tune'); if (saved) setTune(saved); } catch (e) {}

  // ---------- data
  function getJSON(url) {
    var s = document.getElementById('hq-static');
    if (s) { try { return Promise.resolve(JSON.parse(s.textContent).map); } catch (e) {} }
    return fetch(url, { credentials: 'same-origin', headers: { Accept: 'application/json' } }).then(function (r) { if (!r.ok) throw r.status; return r.json(); });
  }
  function projectsOf(dk) { return D.projects.filter(function (p) { return p.district === dk; }); }
  function threadsOf(p) { return (p.children || []).filter(function (k) { return k.kind === 'thread'; }); }
  function short(s, n) { s = String(s || ''); return s.length > n ? s.slice(0, n - 1) + '…' : s; }
  function stl(s) { return (ST[s] || ST.idle)[0]; }

  // ---------- the scene
  function site() {
    var ds = D.districts.slice().sort(function (a, b) { return (a.id === 'hq' ? -1 : 0) - (b.id === 'hq' ? -1 : 0); });
    return ds.map(function (d) {
      var ps = projectsOf(d.id), need = ps.filter(function (p) { return p.status === 'needs'; }).length;
      return { k: d.id, label: d.name.toUpperCase(), sub: need ? need + (need === 1 ? ' NEEDS YOU' : ' NEED YOU') : ps.length + (ps.length === 1 ? ' PROJECT' : ' PROJECTS'), warn: need > 0 };
    });
  }
  function kidsFor(n) {
    var ps = projectsOf(n.k);
    G.addKids(n, { head: ['Project', '', 'Status', 'Next', 'Waiting on', 'Claude threads'], data: ps.map(function (p) { return [p.name, '', stl(p.status).toUpperCase(), short(p.next, 22), short(p.wait, 22), String(threadsOf(p).length)]; }) }, '#');
    // colour each project pad by its status
    G.N.forEach(function (k) { if (k.parent === n && k.row) { var p = ps.find(function (q) { return q.name === k.row[0]; }); if (p) { k.tone = (ST[p.status] || ST.idle)[2] || 4; k.proj = p; } } });
    G.setNodes();
  }
  function mk() {
    if (!(window.OracleGalaxy && OracleGalaxy.ok())) { $('ho-stage').innerHTML = '<p class="nogl">This browser can\'t draw the 3D map. Try Chrome, Edge or Safari.</p>'; return; }
    G = new OracleGalaxy({ site: site(), radar: [], mkSub: '', esc: esc, rgb: rgb, motion: motion });
    if (!G.gl) { G = null; return; }
    G.ondraw = drawLeads;
    G.onpick = function (n, i) {
      if (n.sys) { kidsFor(n); openPanel(n, i); }
      else if (n.kind === 'c') openPanel(n, i);
    };
    G.onenter = function (n) { if (n.sys) { kidsFor(n); if (!panels.some(function (P) { return P.node === n; })) openPanel(n, G.N.indexOf(n), true); } };
    var cityOn = (function () { try { var v = localStorage.getItem('hq_city'); if (v !== null) return v === '1'; } catch (e) {} return !!body.dataset.city; })();
    G.setCity(cityOn); cityBtn(cityOn);
    G.active = true; G.mount($('ho-stage'), true); onReveal(function () { G.intro && G.intro(); });
    window.__hqlab = { G: G, D: D, openPanel: openPanel, find: find };
  }

  // ---------- panels (Oracle's card style)
  function facts(list) { return '<div class="ho-facts">' + list.filter(function (f) { return f && f.v; }).map(function (f) { return '<div class="' + esc(f.t || '') + '"><span>' + esc(f.k) + '</span><b>' + esc(f.v) + '</b>' + (f.s ? '<em>' + esc(f.s) + '</em>' : '') + '</div>'; }).join('') + '</div>'; }
  function districtHTML(d) {
    var ps = projectsOf(d.id);
    var cnt = function (s) { return ps.filter(function (p) { return p.status === s; }).length; };
    return '<p class="ho-say">' + esc(d.tag || '') + '</p>' + facts([{ k: 'Projects', v: String(ps.length) }, { k: 'Need you', v: String(cnt('needs')), t: cnt('needs') ? 'needs' : '' }, { k: 'Running', v: String(cnt('run')), t: 'run' }, { k: 'Testing', v: String(cnt('build')), t: 'build' }]) +
      '<ul class="ho-list">' + ps.map(function (p) { return '<li data-p="' + esc(p.id) + '"><i data-st="' + esc(p.status) + '"></i><a href="#" data-p="' + esc(p.id) + '">' + esc(p.name) + '</a><em>' + esc(stl(p.status)) + '</em></li>'; }).join('') + '</ul>';
  }
  function projectHTML(p) {
    var th = threadsOf(p), other = (p.children || []).filter(function (k) { return k.kind !== 'thread'; });
    var links = (p.links || []).map(function (l) { return '<a class="ho-btn" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + ' ›</a>'; }).join('');
    return (p.now ? '<p class="ho-say">' + esc(p.now) + '</p>' : '') +
      facts([{ k: 'Status', v: stl(p.status), t: (ST[p.status] || ST.idle)[1] }, { k: 'Claude threads', v: String(th.length) }, { k: 'Next step', v: p.next, t: 'wide' }, { k: 'Waiting on', v: p.wait, t: 'wide needs' }, { k: 'Best result', v: p.best, t: 'wide' }]) +
      ghHTML(p) +
      (th.length ? '<ul class="ho-list">' + th.slice(0, 12).map(function (k) { return '<li><i data-k="' + esc(k.status) + '"></i>' + (k.url ? '<a href="' + esc(k.url) + '" target="_blank" rel="noopener">' + esc(k.name) + '</a>' : '<span>' + esc(k.name) + '</span>') + '<em>' + esc(k.status) + '</em></li>'; }).join('') + '</ul>' : '') +
      (other.length ? '<p class="ho-note">' + other.length + ' more: ' + esc(other.slice(0, 4).map(function (k) { return k.name; }).join(', ')) + (other.length > 4 ? '…' : '') + '</p>' : '') +
      '<div class="ho-acts">' + (p.claude ? '<a class="ho-btn gd" href="' + esc(p.claude) + '" target="_blank" rel="noopener">Open Claude project ›</a>' : '') + links + '</div>' +
      (p.source ? '<p class="ho-note">Source: ' + esc(p.source) + '</p>' : '');
  }
  function paint(el) { // colours set through CSSOM (strict CSP: no style attributes)
    el.querySelectorAll('i[data-st]').forEach(function (i) { var c = { needs: '#ff6a6a', run: '#8fe3c0', build: '#f1cd86' }[i.dataset.st] || '#8a96a8'; i.style.setProperty('--c', c); });
    el.querySelectorAll('i[data-k]').forEach(function (i) { i.style.setProperty('--c', KST[i.dataset.k] || '#8a96a8'); });
    el.querySelectorAll('a[data-p]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); find(a.dataset.p); }); });
  }
  function openPanel(n, i, quiet) {
    var key = n.sys ? 'd:' + n.k : n.proj ? 'p:' + n.proj.id : n.k;
    var ex = panels.find(function (P) { return P.key === key; });
    if (ex) { ex.el.animate && ex.el.animate([{ filter: 'brightness(2)' }, { filter: 'none' }], { duration: 450 }); return ex; }
    if (innerWidth <= 860) panels.slice().forEach(function (P) { closePanel(P, true); });
    if (n.sys) panels.filter(function (P) { return P.node && P.node.sys; }).forEach(function (P) { closePanel(P, true); }); // one district card at a time
    if (n.proj) panels.filter(function (P) { return P.node && P.node.proj; }).forEach(function (P) { closePanel(P, true); });
    if (panels.length >= 4) closePanel(panels[0]);
    var side = n.sys ? 'l' : 'r';
    var el = document.createElement('section'); el.className = 'ho-panel'; seq++;
    var title = n.sys ? (D.districts.find(function (d) { return d.id === n.k; }) || {}).name : n.proj ? n.proj.name : n.label;
    el.innerHTML = '<div class="ho-ph"><i>' + ('0' + seq).slice(-2) + '</i><h3>' + esc(title) + '</h3><button type="button" class="ho-x" aria-label="Close panel">✕</button></div><div class="ho-pb">' +
      (n.sys ? districtHTML(D.districts.find(function (d) { return d.id === n.k; })) : n.proj ? projectHTML(n.proj) : '') + '</div>';
    cols[side].insertBefore(el, cols[side].firstChild);
    var P = { key: key, el: el, node: n, side: side, fresh: true };
    panels.push(P); paint(el);
    el.querySelector('.ho-x').addEventListener('click', function () { closePanel(P); });
    if (!quiet) tx(title, n.sys ? site().find(function (s) { return s.k === n.k; }).sub : n.proj ? stl(n.proj.status) + (n.proj.next ? ' · Next: ' + n.proj.next : '') : '');
    return P;
  }
  function closePanel(P, now) {
    var i = panels.indexOf(P); if (i < 0) return; panels.splice(i, 1);
    if (now || !motion()) { P.el.remove(); return; }
    P.el.classList.add('out'); setTimeout(function () { P.el.remove(); }, 260);
  }
  function drawLeads() {
    if (!G || !leads) return;
    var lr = lab.getBoundingClientRect(), hr = G.host.getBoundingClientRect(), out = '';
    panels.forEach(function (P) {
      var ii = G.N.indexOf(P.node); if (ii < 0 || !G.proj[ii]) return;
      var p = G.proj[ii], nx = hr.left - lr.left + p.x, ny = hr.top - lr.top + p.y, r = P.el.getBoundingClientRect();
      if (!r.height) return;
      var ex = P.side === 'r' ? r.left - lr.left : r.right - lr.left, ey = Math.max(r.top - lr.top + 18, Math.min(r.bottom - lr.top - 14, ny)), mx = nx + (ex - nx) * 0.62, back = p.z < -0.15;
      out += '<path class="' + (back ? 'back ' : '') + (P.fresh ? 'new' : '') + '" d="M' + nx.toFixed(1) + ' ' + ny.toFixed(1) + ' L' + mx.toFixed(1) + ' ' + ey.toFixed(1) + ' L' + ex.toFixed(1) + ' ' + ey.toFixed(1) + '"/><circle class="' + (back ? 'back' : '') + '" cx="' + nx.toFixed(1) + '" cy="' + ny.toFixed(1) + '" r="7"/>';
      P.el.classList.toggle('dim', back);
    });
    leads.innerHTML = out;
    panels.forEach(function (P) { if (P.fresh && P.t0 == null) P.t0 = performance.now(); if (P.fresh && performance.now() - P.t0 > 520) P.fresh = false; });
  }
  function tx(head, text) { var t = $('ho-tx'); if (t) t.innerHTML = '<b>' + esc(String(head || '').toUpperCase()) + '</b>' + esc(text || ''); }

  // ---------- find a project or thread and fly to it
  function find(q) {
    if (!G) return;
    var p = D.projects.find(function (x) { return x.id === q; });
    if (!p) {
      var s = String(q).toLowerCase().trim(); if (!s) return;
      p = D.projects.find(function (x) { return x.name.toLowerCase().indexOf(s) >= 0; }) ||
        D.projects.find(function (x) { return (x.children || []).some(function (k) { return String(k.name).toLowerCase().indexOf(s) >= 0; }); });
      if (!p) { var d0 = D.districts.find(function (d) { return d.name.toLowerCase().indexOf(s) >= 0; }); if (d0) { var di = G.N.findIndex(function (n) { return n.sys && n.k === d0.id; }); if (di >= 0) G.pick(di); return; } tx('Search', 'Nothing on the map matches "' + q + '".'); return; }
    }
    var di2 = G.N.findIndex(function (n) { return n.sys && n.k === p.district; }); if (di2 < 0) return;
    kidsFor(G.N[di2]);
    var ki = G.N.findIndex(function (n) { return n.proj === p; });
    if (ki >= 0) G.pick(ki); else G.pick(di2);
  }

  // ---------- top bar
  function clock() { var c = $('ho-clk'); if (c) c.textContent = new Date().toLocaleTimeString('en-GB'); }
  setInterval(clock, 1000); clock();
  lab.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ho]'); if (!b) return;
    var k = b.getAttribute('data-ho');
    if (k === 'fs') { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); }
    else if (k === 'pause') { paused = !paused; b.textContent = paused ? '▶ Play' : '❚❚ Pause'; }
    else if (k === 'tune') tunePanel();
    else if (k === 'city' && G) { var on = !G.city; G.setCity(on); cityBtn(on); try { localStorage.setItem('hq_city', on ? '1' : '0'); } catch (e) {} tx('City mode', on ? 'Skyscrapers, rooftop offices and sky traffic' : 'Classic map'); }
    else if (k === 'money') moneyPanel();
    else if (k === 'code') codePanel();
    else if (k === 'menu') { toggleMenu(); return; }
    if (b.closest('#ho-menu')) toggleMenu(false);
  });
  function toggleMenu(on) {
    var m = $('ho-menu'), btn = document.querySelector('[data-ho=menu]'); if (!m) return;
    on = on == null ? m.hidden : on; m.hidden = !on; if (btn) btn.setAttribute('aria-expanded', String(on));
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggleMenu(false); });
  function cityBtn(on) { var b = document.querySelector('[data-ho=city]'); if (b) { b.textContent = on ? '◆ City: on' : '◇ City: off'; b.setAttribute('aria-pressed', on); } }
  function tunePanel() {
    var ex = panels.find(function (P) { return P.key === 'tune'; }); if (ex) { closePanel(ex); return; }
    var el = document.createElement('section'); el.className = 'ho-panel';
    var cur = getComputedStyle(document.documentElement).getPropertyValue('--hud-rgb').trim();
    el.innerHTML = '<div class="ho-ph"><i>⚙</i><h3>Tune the hologram</h3><button type="button" class="ho-x" aria-label="Close">✕</button></div><div class="ho-pb ho-tune"><div class="sws">' +
      TUNES.map(function (t) { return '<button type="button" class="sw" data-c="' + t[1] + '" aria-pressed="' + (t[1] === cur) + '"><i></i>' + esc(t[0]) + '</button>'; }).join('') + '</div><p class="ho-note">Saved on this device.</p></div>';
    el.querySelectorAll('.sw').forEach(function (b) { b.querySelector('i').style.setProperty('--c', b.dataset.c); b.addEventListener('click', function () { setTune(b.dataset.c); el.querySelectorAll('.sw').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); }); });
    cols.l.insertBefore(el, cols.l.firstChild);
    var P = { key: 'tune', el: el, node: null, side: 'l' }; panels.push(P);
    el.querySelector('.ho-x').addEventListener('click', function () { closePanel(P); });
  }

  // ---------- side panels that aren't map nodes (money, code), shared shell
  function sidePanel(key, icon, title, side) {
    var ex = panels.find(function (P) { return P.key === key; }); if (ex) { closePanel(ex); return null; }
    if (innerWidth <= 860) panels.slice().forEach(function (P) { closePanel(P, true); });
    var el = document.createElement('section'); el.className = 'ho-panel ho-wide-panel';
    el.innerHTML = '<div class="ho-ph"><i>' + esc(icon) + '</i><h3>' + esc(title) + '</h3><button type="button" class="ho-x" aria-label="Close">✕</button></div><div class="ho-pb"><p class="ho-note">Loading…</p></div>';
    cols[side].insertBefore(el, cols[side].firstChild);
    var P = { key: key, el: el, node: null, side: side }; panels.push(P);
    el.querySelector('.ho-x').addEventListener('click', function () { closePanel(P); });
    return P;
  }
  function fetchJSON(url) { return fetch(url, { credentials: 'same-origin', headers: { Accept: 'application/json' } }).then(function (r) { if (r.status === 401) { location.href = location.pathname; throw 401; } if (!r.ok) throw r.status; return r.json(); }); }
  function ago(iso) { var t = Date.parse(iso); if (!t) return ''; var m = Math.round((Date.now() - t) / 60000); return m < 2 ? 'just now' : m < 90 ? m + ' min ago' : m < 36 * 60 ? Math.round(m / 60) + ' h ago' : Math.round(m / 1440) + ' days ago'; }
  function money(v, cur) { if (v == null) return '—'; var sym = { GBP: '£', USD: '$', EUR: '€' }[cur] || ''; var a = Math.abs(v); return (v < 0 ? '−' : '') + sym + a.toLocaleString('en-GB', { maximumFractionDigits: a >= 100 ? 0 : 2 }); }
  function pct(q) { return q.change_pct == null ? '<em class="flat">—</em>' : '<em class="' + (q.change_pct >= 0 ? 'up' : 'down') + '">' + (q.change_pct >= 0 ? '▲ +' : '▼ ') + q.change_pct.toFixed(2) + '%</em>'; }
  function qprice(q) { var v = q.price, d = v >= 1000 ? 0 : v >= 10 ? 2 : 4; return (q.currency === 'USD' && q.sym.indexOf('GBP') !== 0 ? '$' : '') + v.toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d }); }
  var STL = { live: 'Live', stale: 'Stale', missing: 'Not connected', error: 'Error', demo: 'Sample data' };

  function moneyPanel() {
    var P = sidePanel('money', '£', 'Money in and out', 'l'); if (!P) return;
    var api = body.dataset.summary, deck = body.dataset.money, pb = P.el.querySelector('.ho-pb');
    if (!api) { pb.innerHTML = '<p class="ho-note">Money figures aren\'t part of your login. Ask the owner if you need them.</p>'; return; }
    Promise.all([fetchJSON(api), body.dataset.markets ? fetchJSON(body.dataset.markets).catch(function () { return null; }) : null]).then(function (r) {
      var j = r[0], mk = r[1], cur0 = (j.businesses && j.businesses[0] && j.businesses[0].currency) || 'GBP', bs = j.businesses || [], t = j.totals || {}, tw = t.this_week || {}, lw = t.last_week || {};
      var live = bs.filter(function (b) { return b.status === 'live' || b.status === 'demo'; }).length;
      var h = (j.demo ? '<p class="ho-flag">SAMPLE DATA · not real Paragi numbers</p>' : '') +
        facts([{ k: 'Money in this week', v: money(tw.money_in, cur0), s: lw.money_in != null ? 'last week ' + money(lw.money_in, cur0) : '' },
               { k: 'Money out this week', v: money(tw.money_out, cur0), s: lw.money_out != null ? 'last week ' + money(lw.money_out, cur0) : '' },
               { k: 'Net this week', v: money(tw.net, cur0), t: tw.net == null ? '' : tw.net >= 0 ? 'run' : 'needs' },
               { k: 'Businesses reporting', v: live + ' of ' + bs.length, t: live < bs.length ? 'build' : 'run' }]) +
        '<ul class="ho-list ho-money">' + bs.map(function (b) {
          var w = b.this_week || {}; return '<li><i data-st="' + (b.status === 'live' || b.status === 'demo' ? 'run' : b.status === 'stale' ? 'build' : b.status === 'error' ? 'needs' : 'idle') + '"></i><span>' + esc(b.name) + '<small>' + esc(STL[b.status] || b.status) + (b.reason ? ' · ' + esc(b.reason) : b.as_of ? ' · ' + esc(ago(b.as_of)) : '') + '</small></span><b>' + esc(money(w.net, b.currency)) + '</b></li>';
        }).join('') + '</ul>';
      var needs = [].concat.apply([], bs.map(function (b) { return (b.needs_owner || []).map(function (n) { return [b.name, n]; }); }));
      if (needs.length) h += '<p class="ho-sub">Needs you</p><ul class="ho-list">' + needs.slice(0, 6).map(function (n) { return '<li><i data-st="needs"></i><span>' + esc(n[1]) + '<small>' + esc(n[0]) + '</small></span></li>'; }).join('') + '</ul>';
      if (mk && mk.quotes && mk.quotes.length) h += '<p class="ho-sub">Markets <small>live · display only</small></p><ul class="ho-list ho-mk">' + mk.quotes.filter(function (q) { return q.sym !== 'PAXG'; }).map(function (q) { return '<li><span>' + esc(q.label) + '<small>' + esc(q.source) + ' · ' + esc(ago(q.as_of)) + (q.stale ? ' · STALE' : '') + '</small></span><b>' + esc(qprice(q)) + '</b>' + pct(q) + '</li>'; }).join('') + '</ul>';
      else if (mk) h += '<p class="ho-note">Live prices are unavailable right now.</p>';
      h += '<div class="ho-acts">' + (deck ? '<a class="ho-btn gd" href="' + esc(deck) + '">Open the full money deck ›</a>' : '') + '</div>' +
        '<p class="ho-note">Read-only. Each business reports through its own feed; anything missing shows as missing. Not financial advice.</p>';
      pb.innerHTML = h; paint(P.el);
      tx('Money', live + ' of ' + bs.length + ' businesses reporting · net this week ' + money(tw.net, cur0));
    }).catch(function () { pb.innerHTML = '<p class="ho-note">Couldn\'t load the money numbers.</p>'; });
  }

  // ---------- live GitHub (read-only, cached on the server)
  var GH = null, ghWait = null;
  function loadGH() {
    if (ghWait || !body.dataset.gh || body.dataset.demo) return ghWait || Promise.resolve(null);
    ghWait = fetchJSON(body.dataset.gh).then(function (j) { GH = j; return j; }).catch(function () { GH = { ok: false, repos: [], error: 'GitHub unreachable' }; return GH; });
    return ghWait;
  }
  function ghRepos(p) { return GH && GH.repos ? GH.repos.filter(function (r) { return r.project === p.id; }) : []; }
  function ghHTML(p) {
    var rs = ghRepos(p); if (!rs.length) return '';
    return '<p class="ho-sub">Live on GitHub</p><ul class="ho-list ho-gh">' + rs.map(function (r) {
      var c = (r.commits || [])[0];
      return '<li><i data-k="' + (r.pulls && r.pulls.length ? 'open' : 'run') + '"></i><span><a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.name) + '</a><small>' + (c ? 'Last commit ' + esc(ago(c.at)) + ': ' + esc(short(c.message, 60)) : 'No recent commits') + '</small></span><em>' + (r.pulls || []).length + ' open PR' + ((r.pulls || []).length === 1 ? '' : 's') + '</em></li>' +
        (r.pulls || []).slice(0, 4).map(function (pr) { return '<li class="ho-pr"><i data-k="review"></i><span><a href="' + esc(pr.url) + '" target="_blank" rel="noopener">#' + pr.number + ' ' + esc(short(pr.title, 70)) + '</a><small>' + (pr.draft ? 'Draft · ' : '') + 'updated ' + esc(ago(pr.updated_at)) + '</small></span></li>'; }).join('');
    }).join('') + '</ul>';
  }
  function codePanel() {
    var P = sidePanel('code', '⎇', 'Code on GitHub', 'r'); if (!P) return;
    var pb = P.el.querySelector('.ho-pb');
    if (body.dataset.demo) { pb.innerHTML = '<p class="ho-note">Hidden in demo mode.</p>'; return; }
    loadGH().then(function (j) {
      if (!j || !j.repos || !j.repos.length) { pb.innerHTML = '<p class="ho-flag">' + esc((j && j.error) || 'No GitHub data') + '</p><p class="ho-note">Check GITHUB_TOKEN in the host settings (read-only, fine-grained).</p>'; return; }
      var prs = j.repos.reduce(function (n, r) { return n + (r.pulls || []).length; }, 0);
      var h = (j.stale ? '<p class="ho-flag">' + esc(j.error || 'Showing an older copy') + '</p>' : '') +
        facts([{ k: 'Repos', v: String(j.repos.length) }, { k: 'Open PRs', v: String(prs), t: prs ? 'build' : '' }, { k: 'Updated', v: ago(j.fetched_at) || '—' }]) +
        '<ul class="ho-list ho-gh">' + j.repos.slice(0, 14).map(function (r) {
          var c = (r.commits || [])[0], proj = r.project && D && D.projects.find(function (x) { return x.id === r.project; });
          return '<li><i data-k="' + (r.pulls && r.pulls.length ? 'open' : 'run') + '"></i><span><a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.name) + '</a>' + (r.private ? ' <small class="ho-tag">private</small>' : '') + '<small>' + (proj ? 'Map: ' + esc(proj.name) + ' · ' : '') + (c ? esc(ago(c.at)) + ': ' + esc(short(c.message, 56)) : 'pushed ' + esc(ago(r.pushed_at))) + '</small></span><em>' + (r.pulls || []).length + ' PR</em></li>';
        }).join('') + '</ul><p class="ho-note">Read-only, refreshed every 5 minutes on the server.</p>';
      pb.innerHTML = h; paint(P.el);
      tx('Code', j.repos.length + ' repos · ' + prs + ' open pull requests');
    });
  }
  $('ho-ask').addEventListener('submit', function (e) { e.preventDefault(); find($('ho-q').value); });

  // ---------- start
  // Paragi logo intro: the map starts assembling as the logo bursts open. Any click, key or scroll skips it.
  var reveal = { at: performance.now() + 2650, fns: [] };
  function onReveal(f) { var w = reveal.at - performance.now(); if (w <= 0) f(); else reveal.fns.push(setTimeout(f, w)); }
  (function intro() {
    var el = document.getElementById('pg-intro'); var back = /[?&]from=palace\b/.test(location.search);
    if (back) { try { history.replaceState(null, '', location.pathname); } catch (e) {} document.body.classList.add('from-palace'); setTimeout(function () { if (typeof warp === 'function') { var w2 = warp('', 70); setTimeout(function () { w2.off(1400); }, 900); } }, 0); var fade = document.createElement('div'); fade.className = 'from-space'; document.body.appendChild(fade); requestAnimationFrame(function () { requestAnimationFrame(function () { fade.classList.add('off'); }); }); setTimeout(function () { fade.remove(); }, 2200);
      var tries = 0; (function pull() { var G = window.__hqlab && window.__hqlab.G; if (G && G.flyTo && G.home) { try { G.flyTo([0, 0, 0], 2.2, 0); setTimeout(function () { G.flyTo([0, 0, 0], G.hd(), 2.6); }, 80); } catch (e) {} return; } if (++tries < 60) setTimeout(pull, 50); })(); }
    if (!el || reduce || back) { reveal.at = 0; if (el) el.remove(); return; }
    var done = function () { if (!el.parentNode || el.classList.contains('skip')) return; el.classList.add('skip'); reveal.at = 0; setTimeout(function () { el.remove(); }, 500); };
    ['click', 'keydown', 'wheel', 'touchstart'].forEach(function (ev) { addEventListener(ev, done, { once: true, passive: true }); });
    setTimeout(function () { el.remove(); }, 4100);
  })();
  var api = body.dataset.api + (body.dataset.demo ? '?demo=1' : '');
  getJSON(api).then(function (j) {
    D = j;
    var st = $('ho-st'), age = j.age_hours, fr = j.freshness || {};
    var days = Math.round((age || 0) / 24);
    $('ho-state').textContent = (innerWidth < 700 && fr.short) || fr.label || (j.stale ? 'DATA ' + days + (days === 1 ? ' DAY' : ' DAYS') + ' OLD' : 'LIVE');
    st.classList.toggle('stale', !!j.stale); st.classList.toggle('old', fr.level === 'error' || fr.level === 'late' || (!!j.stale && days >= 7));
    st.title = fr.detail || ('Project map snapshot: ' + new Date(j.snapshot).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }));
    if (j.source_error) st.classList.add('stale');
    loadGH();
    mk();
    var need = D.projects.filter(function (p) { return p.status === 'needs'; }).length;
    tx('Paragi HQ', need + ' projects need you · ' + D.projects.length + ' projects · ' + D.districts.length + ' districts. Scroll in to unfold the map.');
  }).catch(function () { tx('Paragi HQ', 'Could not load the map data.'); });
})();
function warp(tone, n) { var w = document.createElement('div'); w.className = 'warp ' + (tone || ''); for (var i = 0; i < (n || 90); i++) { var s = document.createElement('i'); s.style.setProperty('--a', (Math.random() * 360).toFixed(1) + 'deg'); s.style.setProperty('--d', (Math.random() * 1.2).toFixed(2) + 's'); s.style.setProperty('--t', (.55 + Math.random() * .6).toFixed(2) + 's'); s.style.setProperty('--w', (8 + Math.random() * 22).toFixed(1) + 'vmax'); w.appendChild(s); } document.body.appendChild(w); requestAnimationFrame(function () { w.classList.add('on'); }); return { el: w, off: function (ms) { w.classList.remove('on'); w.classList.add('out'); setTimeout(function () { w.remove(); }, ms || 1200); } }; }
/* Palace: dive into the core at light speed, flash to gold, and land in the sky above the palace */
(function () {
  var a = document.querySelector('a[href*="view=palace"]'); if (!a) return; var going = false;
  a.addEventListener('click', function (e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); if (going) return; going = true; var href = a.href;
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    try { sessionStorage.setItem('pl_via', 'map'); } catch (err) {}
    if (reduce) { location.href = href; return; }
    document.body.classList.add('diving');
    try { var G = window.__hqlab && window.__hqlab.G; if (G && G.flyTo) G.flyTo([0, 0, 0], 2.2, 2.4); } catch (err) {}
    var w = warp('', 110);
    var ov = document.createElement('div'); ov.className = 'to-palace'; ov.innerHTML = '<div><b>PARAGI</b><small>ENTERING THE PALACE</small></div>'; document.body.appendChild(ov);
    setTimeout(function () { w.el.classList.add('gold'); }, 1200);
    setTimeout(function () { ov.classList.add('on'); }, 1500);
    setTimeout(function () { location.href = href; }, 2700);
  });
})();
