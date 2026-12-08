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
    return `<span class="status ${b.status}" title="${esc(b.reason || s.label)}"><span class="dot"></span>${s.label}${esc(extra)}</span>`;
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

  // ---------- header + KPIs ----------
  function weekLabel() {
    const end = new Date(data.generated_at), start = new Date(end.getTime() - 6 * 864e5);
    const f = (d, o) => d.toLocaleDateString("en-GB", { timeZone: "Europe/London", ...o });
    return `Week to date · ${f(start, { day: "numeric", month: "short" })} – ${f(end, { day: "numeric", month: "short", year: "numeric" })}`;
  }
  function totalTrend() {
    const days = {};
    data.businesses.filter((b) => data.totals.counted.includes(b.id)).forEach((b) => b.daily.forEach((r) => {
      if (r.money_in == null || r.money_out == null) return;
      days[r.date] = (days[r.date] || 0) + r.money_in - r.money_out;
    }));
    const rows = Object.keys(days).sort().map((d) => ({ date: d, v: days[d] }));
    return rows.length >= 2 ? miniLine(rows, "Paragi") : '<span class="flat">No daily figures yet</span>';
  }
  function renderHero() {
    const t = data.totals;
    $("#period").textContent = weekLabel();
    countTo($("#t-in"), t.this_week.money_in);
    countTo($("#t-out"), t.this_week.money_out);
    countTo($("#t-net"), t.this_week.net);
    $("#t-in-d").innerHTML = delta(t.this_week.money_in, t.last_week.money_in, "money_in").html;
    $("#t-out-d").innerHTML = delta(t.this_week.money_out, t.last_week.money_out, "money_out").html;
    $("#t-net-d").innerHTML = delta(t.this_week.net, t.last_week.net, "net").html;
    $("#t-trend").innerHTML = totalTrend();
    const n = t.counted.length, all = data.businesses.length;
    $("#t-partial").textContent = n === all ? "All businesses included" : `Covers ${n} of ${all} businesses`;
    const h = data.health;
    $("#health").innerHTML = Object.keys(STATUS).filter((k) => h[k]).map((k) =>
      `<span class="pill status ${k}"><span class="dot"></span>${h[k]} ${STATUS[k].label.toLowerCase()}</span>`).join("");
    document.querySelectorAll(".kpi[data-metric]").forEach((el) => el.classList.toggle("on", el.dataset.metric === sortMetric));
    document.querySelectorAll("[data-sort]").forEach((el) => el.classList.toggle("on", (el.dataset.sort || null) === sortMetric));
    $("#demo-banner").hidden = !data.demo;
  }

  // ---------- small line chart ----------
  function miniLine(rows, name) {
    const W = 300, H = 40, P = 3;
    const vals = rows.map((r) => r.v);
    const lo = Math.min(0, ...vals), hi = Math.max(0, ...vals), span = hi - lo || 1;
    const X = (i) => P + i * (W - 2 * P) / (rows.length - 1), Y = (v) => H - P - (v - lo) / span * (H - 2 * P);
    const d = vals.map((v, i) => `${i ? "L" : "M"}${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join("");
    const hits = rows.map((r, i) => `<rect x="${(X(i) - W / rows.length / 2).toFixed(1)}" y="0" width="${(W / rows.length).toFixed(1)}" height="${H}" fill="transparent" data-tip="${esc(r.date)} · net ${esc(signed(r.v))}"></rect>`).join("");
    return `<svg class="mini" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="${esc(name)} daily net, last ${rows.length} days">
      <line x1="0" x2="${W}" y1="${Y(0).toFixed(1)}" y2="${Y(0).toFixed(1)}" stroke="#2f2f37" stroke-dasharray="2 3" vector-effect="non-scaling-stroke"/>
      <path d="${d}" fill="none" stroke="#e9e9ee" stroke-width="1.5" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round" class="spark-line"/>
      <circle cx="${X(rows.length - 1).toFixed(1)}" cy="${Y(vals[vals.length - 1]).toFixed(1)}" r="2.5" fill="#fff"/>${hits}</svg>`;
  }
  function spark(b) {
    let rows = b.daily.filter((r) => r.money_in != null && r.money_out != null).map((r) => ({ date: r.date, v: r.money_in - r.money_out }));
    let label = b.name;
    if (rows.length < 2 && b.paper) {
      // Paper only: running total of paper results, so the line shows the paper track's direction.
      let run = 0;
      rows = b.paper.daily.filter((r) => r.pnl != null).map((r) => ({ date: r.date, v: (run += r.pnl) }));
      label = b.name + " paper results";
    }
    return rows.length >= 2 ? miniLine(rows, label) : '<span class="flat">—</span>';
  }
  // ---------- paper results (kept apart from real money) ----------
  function paperVal(v, unit) {
    if (v == null) return "—";
    if (unit === "R") return (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toFixed(2) + "R";
    return signed(v, "GBP");
  }
  function paperCell(b) {
    const p = b.paper, w = p.this_week;
    const cls = w.pnl > 0 ? "up" : w.pnl < 0 ? "down" : "";
    const what = p.unit === "R" ? "trades" : "bets";
    return `<span class="paper-tag" title="Paper results: practice trades or bets, not real money. Never counted in the totals.">Paper</span>
      <span class="${cls}">${esc(paperVal(w.pnl, p.unit))}</span> <span class="flat">this week · ${esc(w.trades ?? 0)} ${what}${p.unit === "GBP" ? " on paper stakes" : ""} · no real money tracked</span>`;
  }

  // ---------- business table ----------
  function connected(b) { return b.status !== "missing" && b.status !== "error"; }
  function m(v, cur, net) { return v == null ? '<span class="none">—</span>' : `<span class="${net ? (v > 0 ? "up" : v < 0 ? "down" : "") : ""}">${net ? signed(v, cur) : money(v, cur)}</span>`; }
  function renderCards() {
    let list = data.businesses.slice();
    if (sortMetric) list.sort((a, b) => (b.this_week[sortMetric] ?? -Infinity) - (a.this_week[sortMetric] ?? -Infinity));
    $("#biz-rows").innerHTML = list.map((b) => {
      const tw = b.this_week, lw = b.last_week, cur = b.currency;
      const dim = healthFilter && (b.status === "live" || b.status === "demo");
      const hasNums = tw.money_in != null || tw.money_out != null;
      const s = STATUS[b.status] || STATUS.missing;
      const age = b.status === "stale" ? ` · ${ago(b.as_of)}` : "";
      return `<tr data-biz="${b.id}" tabindex="0" class="${dim ? "dim" : ""}" aria-label="Open ${esc(b.name)} details">
        <td class="c-name"><div class="biz-name">${esc(b.name)}${b.needs_owner.length ? '<span class="needs-dot" title="Needs you"></span>' : ""}</div><div class="biz-tag">${esc(b.tagline)}</div></td>
        <td class="c-status"><span class="status ${b.status}" title="${esc(b.reason || s.label)}"><span class="dot"></span>${s.label}${esc(age)}</span></td>
        ${hasNums ? `<td class="r money c-in">${m(tw.money_in, cur)}</td><td class="r money c-out">${m(tw.money_out, cur)}</td><td class="r money c-net">${m(tw.net, cur, true)}</td>
          <td class="c-nums"><span><span class="lbl">In</span>${m(tw.money_in, cur)}</span><span><span class="lbl">Out</span>${m(tw.money_out, cur)}</span><span><span class="lbl">Net</span>${m(tw.net, cur, true)}</span></td>
          <td class="r c-delta">${delta(tw.net, lw.net, "net", cur).html.replace(' <span class="flat">vs last week</span>', "")}</td>`
          : b.paper && connected(b) ? `<td class="reason c-delta paper-cell" colspan="4">${paperCell(b)}</td>`
          : `<td class="reason c-delta" colspan="4">${esc(b.reason || "No numbers yet")}</td>`}
        <td class="c-trend">${spark(b)}</td>
        <td class="r c-wl">${connected(b) ? (tw.wins != null || tw.losses != null ? `${tw.wins ?? 0} / ${tw.losses ?? 0}` : `${b.wins.length} / ${b.losses.length}`) : '<span class="none">—</span>'}</td>
        <td class="r c-go"><span class="chev" aria-hidden="true">›</span></td>
      </tr>`;
    }).join("");
  }

  // ---------- feeds and links ----------
  let wlTab = "wins";
  function feed(el, key, emptyText) {
    const items = [];
    data.businesses.forEach((b) => b[key].forEach((t) => items.push({ b, t })));
    el.innerHTML = items.length ? items.map(({ b, t }) => `<li><button type="button" data-biz="${b.id}"><span class="who">${esc(b.name)}</span><span class="what">${esc(t)}</span><span class="go" aria-hidden="true">›</span></button></li>`).join("")
      : `<li class="empty">${emptyText}</li>`;
    return items.length;
  }
  function renderFeeds() {
    const anyConnected = data.businesses.some(connected);
    const n = feed($("#needs"), "needs_owner", anyConnected ? "Nothing needs you right now." : "Nothing to show until a business is connected.");
    $("#needs-count").textContent = n ? `${n} open` : "";
    feed($("#wl"), wlTab, !anyConnected ? "Waiting for data." : wlTab === "wins" ? "No wins reported this week yet." : "No losses reported this week.");
    document.querySelectorAll("[data-wl]").forEach((el) => { const on = el.dataset.wl === wlTab; el.classList.toggle("on", on); el.setAttribute("aria-selected", on); });
    $("#links").innerHTML = data.businesses.map((b) => `<div class="link-group"><h3>${esc(b.name)}</h3><div class="link-row">${
      b.links.length ? b.links.map((l) => `<a class="qlink" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} <span class="arr" aria-hidden="true">↗</span></a>`).join("")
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
  function paperBlock(b) {
    const p = b.paper;
    if (!p) return "";
    const tw = p.this_week, lw = p.last_week, n = (v) => (v == null ? "—" : v);
    const what = p.unit === "R" ? "Closed trades" : "Settled bets";
    return `<h3>Paper results <span class="paper-tag">Paper</span></h3>
      <p class="d-note">Practice ${p.unit === "R" ? "trades, measured in R (risk units)" : "bets on paper stakes"}. Not real money, so never part of money in, out or the totals.</p>
      <table class="compare"><thead><tr><th></th><th>This week</th><th>Last week</th></tr></thead><tbody>
        <tr><td>Result</td><td>${esc(paperVal(tw.pnl, p.unit))}</td><td>${esc(paperVal(lw.pnl, p.unit))}</td></tr>
        <tr><td>${what}</td><td>${esc(n(tw.trades))}</td><td>${esc(n(lw.trades))}</td></tr>
        <tr><td>Won / lost</td><td>${esc(n(tw.wins))} / ${esc(n(tw.losses))}</td><td>${esc(n(lw.wins))} / ${esc(n(lw.losses))}</td></tr>
      </tbody></table>
      ${p.last_closed ? `<p class="d-note">Latest result: ${esc(/T/.test(p.last_closed) ? new Date(p.last_closed).toLocaleString("en-GB", { timeZone: "Europe/London", dateStyle: "medium", timeStyle: "short" }) + " UK time" : new Date(p.last_closed + "T12:00:00Z").toLocaleDateString("en-GB", { dateStyle: "medium" }))}</p>` : ""}`;
  }
  function sourcesBlock(b) {
    if (!b.sources || !b.sources.length) return "";
    const kind = { paper: "Paper", real: "Real money" };
    return `<h3>Where these numbers come from</h3><ul class="d-list src-list">${b.sources.map((s) => `<li>
      <span class="status ${s.status}"><span class="dot"></span>${esc((STATUS[s.status] || STATUS.missing).label)}</span>
      ${s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.name)} ↗</a>` : `<b>${esc(s.name)}</b>`}
      ${kind[s.kind] ? `<span class="src-kind ${esc(s.kind)}">${kind[s.kind]}</span>` : ""}
      ${s.note ? `<div class="src-note">${esc(s.note)}</div>` : ""}</li>`).join("")}</ul>`;
  }
  function list(items, empty) { return `<ul class="d-list">${items.length ? items.map((t) => `<li>${esc(t)}</li>`).join("") : `<li class="empty">${empty}</li>`}</ul>`; }

  function openDrawer(id, push) {
    const b = data.businesses.find((x) => x.id === id);
    if (!b) return;
    const tw = b.this_week, lw = b.last_week, cur = b.currency;
    const row = (label, k, net) => `<tr><td>${label}</td><td>${net ? signed(tw[k], cur) : money(tw[k], cur)}</td><td>${net ? signed(lw[k], cur) : money(lw[k], cur)}</td><td>${delta(tw[k], lw[k], k, cur).html.replace(/<span class="flat">vs last week<\/span>/, "")}</td></tr>`;
    const cnt = (k) => (tw[k] == null ? "—" : tw[k]) + " / " + (lw[k] == null ? "—" : lw[k]);
    $("#drawer-body").innerHTML = `
      <h2 class="d-title" id="d-title">${esc(b.name)}</h2><div class="d-tag">${esc(b.tagline)}</div>
      <div class="d-meta">${statusChip(b)} ${b.as_of ? `Numbers from ${esc(new Date(b.as_of).toLocaleString("en-GB", { timeZone: "Europe/London", dateStyle: "medium", timeStyle: "short" }))} UK time` : ""}</div>
      ${b.reason ? `<p class="d-note">${esc(b.reason)}${b.status === "missing" ? `. Add its rows to the money ledger (PARAGI_LEDGER_URL), or set ${esc(b.id.toUpperCase())}_FEED_URL in Render.` : ""}</p>` : ""}
      ${paperBlock(b)}
      <h3>This week vs last</h3>
      <table class="compare"><thead><tr><th></th><th>This week</th><th>Last week</th><th>Change</th></tr></thead><tbody>
        ${row("Money in", "money_in")}${row("Money out", "money_out")}${row("Net", "net", true)}
        <tr><td>Wins / losses</td><td>${esc(tw.wins ?? "—")} / ${esc(tw.losses ?? "—")}</td><td>${esc(lw.wins ?? "—")} / ${esc(lw.losses ?? "—")}</td><td></td></tr>
      </tbody></table>
      <h3>Last ${b.daily.length || 14} days</h3>${chart(b)}
      <h3>Needs you</h3>${list(b.needs_owner, "Nothing right now.")}
      <h3>Wins</h3>${list(b.wins, "None reported.")}
      <h3>Losses</h3>${list(b.losses, "None reported.")}
      ${sourcesBlock(b)}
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
    const metric = e.target.closest(".kpi[data-metric]");
    if (metric) { sortMetric = sortMetric === metric.dataset.metric ? null : metric.dataset.metric; renderHero(); renderCards(); return; }
    const sort = e.target.closest("[data-sort]");
    if (sort) { sortMetric = sort.dataset.sort || null; renderHero(); renderCards(); return; }
    const wl = e.target.closest("[data-wl]");
    if (wl) { wlTab = wl.dataset.wl; renderFeeds(); return; }
    if (e.target.closest("#health")) { healthFilter = !healthFilter; renderCards(); return; }
  });
  $("#drawer-close").addEventListener("click", closeDrawer);
  $("#scrim").addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDrawer();
    const row = e.target.closest && e.target.closest("tr[data-biz]");
    if (row && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openDrawer(row.dataset.biz); }
  });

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
