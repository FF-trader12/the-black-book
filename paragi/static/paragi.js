/* Paragi command deck. Renders the summary from /api/summary. Read-only: no
   control here can change anything in a business, bot or strategy. */
(function () {
  "use strict";
  const $ = (s, el) => (el || document).querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let data = JSON.parse($("#initial-data").textContent);
  let sortMetric = null;
  let healthFilter = false;

  const STATUS = {
    live: { label: "Live", icon: "" },
    demo: { label: "Sample", icon: "◇" },
    stale: { label: "Stale", icon: "⚠" },
    missing: { label: "Not connected", icon: "○" },
    error: { label: "Error", icon: "✕" },
  };
  const METRIC_LABEL = { money_in: "Money in", money_out: "Money out", net: "Net" };

  // ---------- formatting ----------
  function money(v, cur, opts) {
    if (v == null) return "—";
    const big = Math.abs(v) >= 1000;
    return new Intl.NumberFormat("en-GB", { style: "currency", currency: cur || "GBP", maximumFractionDigits: big ? 0 : 2, minimumFractionDigits: big ? 0 : 2, ...(opts || {}) }).format(v);
  }
  function signed(v, cur) { return v == null ? "—" : (v > 0 ? "+" : v < 0 ? "−" : "") + money(Math.abs(v), cur); }
  function delta(now, prev, metric, cur) {
    if (now == null) return { html: '<span class="flat">No data yet</span>' };
    if (prev == null) return { html: '<span class="flat">No last-week figure to compare</span>' };
    const diff = now - prev;
    if (Math.abs(diff) < 0.005) return { html: '<span class="flat">● Same as last week</span>' };
    const good = metric === "money_out" ? diff < 0 : diff > 0;
    const pct = prev !== 0 ? ` (${diff > 0 ? "+" : "−"}${Math.abs(diff / Math.abs(prev) * 100).toFixed(0)}%)` : "";
    return { html: `<span class="${good ? "up" : "down"}">${diff > 0 ? "▲" : "▼"} ${money(Math.abs(diff), cur)}${pct}</span> <span class="flat">vs last week</span>` };
  }
  function ago(iso) {
    if (!iso) return "unknown time";
    const m = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
    if (m < 1) return "just now";
    if (m < 60) return `${m} min ago`;
    if (m < 48 * 60) return `${Math.round(m / 60)}h ago`;
    return `${Math.round(m / 1440)} days ago`;
  }
  function statusChip(b) {
    const s = STATUS[b.status] || STATUS.missing;
    const extra = b.status === "stale" && b.age_hours != null ? ` · ${ago(b.as_of)}` : "";
    return `<span class="status ${b.status}" title="${esc(b.reason || s.label)}">${s.icon ? `<span aria-hidden="true">${s.icon}</span>` : '<span class="dot"></span>'}${s.label}${esc(extra)}</span>`;
  }

  // ---------- count-up ----------
  function countTo(el, value, cur) {
    if (value == null) { el.textContent = "—"; el.classList.add("none"); return; }
    el.classList.remove("none");
    const from = parseFloat(el.dataset.v || "0");
    el.dataset.v = value;
    if (still) { el.textContent = money(value, cur); return; }
    const start = performance.now(), dur = 900;
    (function step(t) {
      const k = Math.min(1, (t - start) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = money(from + (value - from) * e, cur);
      if (k < 1) requestAnimationFrame(step);
    })(start);
  }

  // ---------- hero ----------
  function renderHero() {
    const t = data.totals;
    countTo($("#t-in"), t.this_week.money_in);
    countTo($("#t-out"), t.this_week.money_out);
    countTo($("#t-net"), t.this_week.net);
    $("#t-in-d").innerHTML = delta(t.this_week.money_in, t.last_week.money_in, "money_in").html;
    $("#t-out-d").innerHTML = delta(t.this_week.money_out, t.last_week.money_out, "money_out").html;
    $("#t-net-d").innerHTML = delta(t.this_week.net, t.last_week.net, "net").html;
    const h = data.health;
    $("#health").innerHTML = Object.keys(STATUS).filter((k) => h[k]).map((k) => `<span class="status ${k}">${STATUS[k].icon ? `<span aria-hidden="true">${STATUS[k].icon}</span>` : '<span class="dot"></span>'}${h[k]} ${STATUS[k].label.toLowerCase()}</span>`).join("");
    const n = t.counted.length, all = data.businesses.length;
    $("#t-partial").innerHTML = n === all ? '<span class="flat">Totals include every business</span>'
      : `<span class="flat">Totals cover ${n} of ${all} businesses${n ? ` (${data.businesses.filter((b) => t.counted.includes(b.id)).map((b) => esc(b.name)).join(", ")})` : ""}</span>`;
    document.querySelectorAll(".tile[data-metric]").forEach((el) => el.classList.toggle("active", el.dataset.metric === sortMetric));
    $("#health-tile").classList.toggle("active", healthFilter);
    $("#demo-banner").hidden = !data.demo;
  }

  // ---------- sparkline (daily net) ----------
  function spark(b) {
    const rows = b.daily.filter((r) => r.money_in != null && r.money_out != null);
    if (rows.length < 2) return `<div class="spark-empty">${b.status === "missing" ? "Connect a data source to see the trend" : "No daily figures yet"}</div>`;
    const W = 300, H = 56, P = 4;
    const nets = rows.map((r) => r.money_in - r.money_out);
    const lo = Math.min(0, ...nets), hi = Math.max(0, ...nets), span = hi - lo || 1;
    const X = (i) => P + i * (W - 2 * P) / (rows.length - 1), Y = (v) => H - P - (v - lo) / span * (H - 2 * P);
    const d = nets.map((v, i) => `${i ? "L" : "M"}${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join("");
    const area = `${d}L${X(rows.length - 1).toFixed(1)},${Y(lo).toFixed(1)}L${X(0)},${Y(lo).toFixed(1)}Z`;
    const pts = nets.map((v, i) => `<rect class="hit" x="${(X(i) - (W / rows.length) / 2).toFixed(1)}" y="0" width="${(W / rows.length).toFixed(1)}" height="${H}" fill="transparent" data-tip="${esc(rows[i].date)} · net ${esc(signed(v, b.currency))}"></rect>`).join("");
    return `<svg class="spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="${esc(b.name)} daily net, last ${rows.length} days">
      <defs><linearGradient id="g-${b.id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
      <line x1="0" x2="${W}" y1="${Y(0).toFixed(1)}" y2="${Y(0).toFixed(1)}" stroke="rgba(255,255,255,.18)" stroke-dasharray="2 4" vector-effect="non-scaling-stroke"/>
      <path d="${area}" fill="url(#g-${b.id})"/>
      <path d="${d}" fill="none" stroke="#fff" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round" class="spark-line"/>
      ${pts}</svg>`;
  }

  // ---------- cards ----------
  function connected(b) { return b.status !== "missing" && b.status !== "error"; }
  function numCell(label, v, cur, isNet) {
    const cls = v == null ? "num none" : "num" + (isNet ? (v > 0 ? " up" : v < 0 ? " down" : "") : "");
    return `<div><div class="num-label">${label}</div><div class="${cls}">${isNet ? signed(v, cur) : money(v, cur)}</div></div>`;
  }
  function renderCards() {
    let list = data.businesses.slice();
    if (sortMetric) list.sort((a, b) => (b.this_week[sortMetric] ?? -Infinity) - (a.this_week[sortMetric] ?? -Infinity));
    $("#biz-grid").innerHTML = list.map((b, i) => {
      const tw = b.this_week, lw = b.last_week;
      const dim = healthFilter && (b.status === "live" || b.status === "demo");
      const dl = delta(tw.net, lw.net, "net", b.currency).html;
      const hasNums = tw.money_in != null || tw.money_out != null;
      return `<button class="card glass${dim ? " dim" : ""}" type="button" data-biz="${b.id}" aria-label="Open ${esc(b.name)} details">
        <div class="card-head"><span class="glyph" aria-hidden="true">${esc(b.glyph)}</span><div><div class="card-name">${esc(b.name)}</div><div class="card-tag">${esc(b.tagline)}</div></div>${statusChip(b)}</div>
        ${hasNums ? `<div class="card-nums">${numCell("In", tw.money_in, b.currency)}${numCell("Out", tw.money_out, b.currency)}${numCell("Net", tw.net, b.currency, true)}</div><div class="tile-delta">${dl}</div>`
          : `<div class="card-reason">${esc(b.reason || "No numbers yet")}</div>`}
        ${spark(b)}
        <div class="card-foot">
          ${connected(b) ? `<span class="pill">${b.wins.length} win${b.wins.length === 1 ? "" : "s"}</span>
          <span class="pill">${b.losses.length} loss${b.losses.length === 1 ? "" : "es"}</span>` : '<span class="flat">Open for setup details</span>'}
          ${b.needs_owner.length ? `<span class="pill">● ${b.needs_owner.length} need${b.needs_owner.length === 1 ? "s" : ""} you</span>` : ""}
          ${connected(b) ? `<span class="flat push">as of ${esc(ago(b.as_of))}</span>` : ""}
        </div>
      </button>`;
    }).join("");
  }

  // ---------- feeds and links ----------
  function feed(el, key, emptyText) {
    const items = [];
    data.businesses.forEach((b) => b[key].forEach((t) => items.push({ b, t })));
    el.innerHTML = items.length ? items.map(({ b, t }) => `<li><button type="button" data-biz="${b.id}"><span class="who">${esc(b.name)}</span><span>${esc(t)}</span></button></li>`).join("")
      : `<li class="empty">${emptyText}</li>`;
  }
  function renderFeeds() {
    const anyConnected = data.businesses.some(connected);
    feed($("#needs"), "needs_owner", anyConnected ? "Nothing needs you right now." : "Nothing to show until a business is connected.");
    feed($("#wins"), "wins", anyConnected ? "No wins reported this week yet." : "Waiting for data.");
    feed($("#losses"), "losses", anyConnected ? "No losses reported this week." : "Waiting for data.");
    $("#links").innerHTML = data.businesses.map((b) => `<div class="link-group"><h3>${esc(b.name)}</h3><div class="link-row">${
      b.links.length ? b.links.map((l) => `<a class="qlink" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} <span aria-hidden="true">↗</span></a>`).join("")
        : '<span class="qlink none">No links set yet</span>'}</div></div>`).join("");
  }

  // ---------- drawer ----------
  function chart(b) {
    const rows = b.daily;
    if (rows.filter((r) => r.money_in != null || r.money_out != null).length < 2) return '<p class="d-note">No daily figures to chart yet.</p>';
    const W = 560, H = 220, L = 52, R = 10, T = 10, B = 26;
    const vals = rows.flatMap((r) => [r.money_in, r.money_out]).filter((v) => v != null);
    const hi = Math.max(...vals, 0) * 1.1 || 1;
    const X = (i) => L + i * (W - L - R) / (rows.length - 1), Y = (v) => T + (1 - v / hi) * (H - T - B);
    const line = (k) => { let d = "", pen = false; rows.forEach((r, i) => { if (r[k] == null) { pen = false; return; } d += `${pen ? "L" : "M"}${X(i).toFixed(1)},${Y(r[k]).toFixed(1)}`; pen = true; }); return d; };
    const ticks = [0, hi / 2, hi].map((v) => `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="rgba(255,255,255,.07)"/><text x="${L - 8}" y="${Y(v) + 4}" text-anchor="end" fill="#7c7d86" font-size="11">${esc(money(v, b.currency, { maximumFractionDigits: 0, minimumFractionDigits: 0 }))}</text>`).join("");
    const xl = rows.map((r, i) => (i % Math.ceil(rows.length / 7) === 0 && (rows.length - 1 - i) >= Math.ceil(rows.length / 7) / 2 || i === rows.length - 1) ? `<text x="${X(i)}" y="${H - 6}" text-anchor="middle" fill="#7c7d86" font-size="11">${esc(new Date(r.date + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short" }))}</text>` : "").join("");
    const hits = rows.map((r, i) => `<rect x="${(X(i) - (W - L - R) / rows.length / 2).toFixed(1)}" y="${T}" width="${((W - L - R) / rows.length).toFixed(1)}" height="${H - T - B}" fill="transparent" data-i="${i}" data-tip="${esc(r.date)} · in ${esc(money(r.money_in, b.currency))} · out ${esc(money(r.money_out, b.currency))}"></rect>`).join("");
    return `<div class="legend"><span><i></i>Money in</span><span><i class="out"></i>Money out</span></div>
      <svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(b.name)} daily money in and out">
        ${ticks}${xl}
        <line class="xhair" x1="0" x2="0" y1="${T}" y2="${H - B}" stroke="rgba(255,255,255,.35)" visibility="hidden"/>
        <path d="${line("money_out")}" fill="none" stroke="#8e9099" stroke-width="2" stroke-dasharray="5 4" stroke-linejoin="round"/>
        <path d="${line("money_in")}" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" class="chart-in"/>
        ${hits}
      </svg>
      <button class="table-toggle" type="button" data-table>Show as table</button>
      <table class="compare" data-daily hidden><thead><tr><th>Day</th><th>In</th><th>Out</th><th>Net</th></tr></thead><tbody>${
        rows.slice().reverse().map((r) => `<tr><td>${esc(r.date)}</td><td>${esc(money(r.money_in, b.currency))}</td><td>${esc(money(r.money_out, b.currency))}</td><td>${esc(r.money_in != null && r.money_out != null ? signed(r.money_in - r.money_out, b.currency) : "—")}</td></tr>`).join("")}</tbody></table>`;
  }
  function list(items, empty) { return `<ul class="d-list">${items.length ? items.map((t) => `<li>${esc(t)}</li>`).join("") : `<li class="empty">${empty}</li>`}</ul>`; }

  function openDrawer(id, push) {
    const b = data.businesses.find((x) => x.id === id);
    if (!b) return;
    const tw = b.this_week, lw = b.last_week, cur = b.currency;
    const row = (label, k, net) => `<tr><td>${label}</td><td>${net ? signed(tw[k], cur) : money(tw[k], cur)}</td><td>${net ? signed(lw[k], cur) : money(lw[k], cur)}</td><td>${delta(tw[k], lw[k], k, cur).html.replace(/<span class="flat">vs last week<\/span>/, "")}</td></tr>`;
    const cnt = (k) => (tw[k] == null ? "—" : tw[k]) + " / " + (lw[k] == null ? "—" : lw[k]);
    $("#drawer-body").innerHTML = `
      <div class="d-head"><span class="glyph" aria-hidden="true">${esc(b.glyph)}</span><div><h2 class="d-title" id="d-title">${esc(b.name)}</h2><div class="card-tag">${esc(b.tagline)}</div></div></div>
      <div class="d-meta">${statusChip(b)} &nbsp; ${b.as_of ? `Numbers from ${esc(new Date(b.as_of).toLocaleString("en-GB", { timeZone: "Europe/London", dateStyle: "medium", timeStyle: "short" }))} UK time` : ""}</div>
      ${b.reason ? `<p class="d-note">${esc(b.reason)}${b.status === "missing" ? `. Set ${esc(b.id.toUpperCase())}_FEED_URL in Render to connect it.` : ""}</p>` : ""}
      <h3>This week vs last</h3>
      <table class="compare"><thead><tr><th></th><th>This week</th><th>Last week</th><th>Change</th></tr></thead><tbody>
        ${row("Money in", "money_in")}${row("Money out", "money_out")}${row("Net", "net", true)}
        <tr><td>Wins / losses</td><td>${esc(tw.wins ?? "—")} / ${esc(tw.losses ?? "—")}</td><td>${esc(lw.wins ?? "—")} / ${esc(lw.losses ?? "—")}</td><td></td></tr>
      </tbody></table>
      <h3>Last ${b.daily.length || 14} days</h3>${chart(b)}
      <h3>Needs you</h3>${list(b.needs_owner, "Nothing right now.")}
      <h3>Wins</h3>${list(b.wins, "None reported.")}
      <h3>Losses</h3>${list(b.losses, "None reported.")}
      <h3>Quick links</h3><div class="link-row">${b.links.length ? b.links.map((l) => `<a class="qlink" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`).join("") : '<span class="qlink none">No links set yet</span>'}</div>`;
    $("#drawer").classList.add("open");
    $("#drawer").setAttribute("aria-hidden", "false");
    $("#scrim").hidden = false;
    if (push !== false) history.replaceState(null, "", "#" + id);
    setTimeout(() => $("#drawer-close").focus(), 50);
  }
  function closeDrawer() {
    $("#drawer").classList.remove("open");
    $("#drawer").setAttribute("aria-hidden", "true");
    $("#scrim").hidden = true;
    history.replaceState(null, "", location.pathname);
  }

  // ---------- tooltip ----------
  const tip = $("#tooltip");
  document.addEventListener("pointermove", (e) => {
    const t = e.target.closest && e.target.closest("[data-tip]");
    if (!t) { tip.hidden = true; document.querySelectorAll(".xhair").forEach((x) => x.setAttribute("visibility", "hidden")); return; }
    tip.textContent = t.dataset.tip; tip.hidden = false;
    const x = Math.min(e.clientX + 14, window.innerWidth - tip.offsetWidth - 8);
    tip.style.left = x + "px"; tip.style.top = (e.clientY - 38) + "px";
    const svg = t.ownerSVGElement, xh = svg && svg.querySelector(".xhair");
    if (xh) { const cx = +t.getAttribute("x") + +t.getAttribute("width") / 2; xh.setAttribute("x1", cx); xh.setAttribute("x2", cx); xh.setAttribute("visibility", "visible"); }
  });

  // ---------- events ----------
  document.addEventListener("click", (e) => {
    const tbl = e.target.closest("[data-table]");
    if (tbl) { const t = $("[data-daily]"); t.hidden = !t.hidden; tbl.textContent = t.hidden ? "Show as table" : "Hide table"; return; }
    const biz = e.target.closest("[data-biz]");
    if (biz) { openDrawer(biz.dataset.biz); return; }
    const metric = e.target.closest(".tile[data-metric]");
    if (metric) { sortMetric = sortMetric === metric.dataset.metric ? null : metric.dataset.metric; renderHero(); renderCards(); return; }
    if (e.target.closest("#health-tile")) { healthFilter = !healthFilter; renderHero(); renderCards(); return; }
  });
  $("#drawer-close").addEventListener("click", closeDrawer);
  $("#scrim").addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawer(); });

  async function refresh(fresh) {
    const btn = $("#refresh");
    btn.classList.add("loading");
    try {
      const r = await fetch("/api/summary" + (fresh ? "?fresh=1" : ""), { credentials: "same-origin", headers: { Accept: "application/json" } });
      if (r.status === 401) { location.href = "/login"; return; }
      if (!r.ok) throw new Error(r.status);
      data = await r.json();
      renderAll();
      const open = location.hash.slice(1);
      if (open) openDrawer(open, false);
    } catch (err) {
      $("#updated").textContent = "Refresh failed, showing older numbers";
    } finally {
      btn.classList.remove("loading");
    }
  }
  $("#refresh").addEventListener("click", () => refresh(true));
  setInterval(() => refresh(false), 5 * 60 * 1000);

  function tickClock() {
    $("#clock").textContent = new Date().toLocaleTimeString("en-GB", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit" }) + " UK";
    $("#updated").textContent = "Updated " + ago(data.generated_at);
  }
  setInterval(tickClock, 15000);

  function renderAll() { renderHero(); renderCards(); renderFeeds(); tickClock(); }
  renderAll();
  if (location.hash.length > 1) openDrawer(location.hash.slice(1), false);
})();
