/* Money deck: live market prices panel. Read-only, from /hq/api/markets (free, keyless sources). Not financial advice. */
(function () {
  "use strict";
  var box = document.getElementById("markets"); if (!box) return;
  var list = document.getElementById("mk-list"), when = document.getElementById("mk-when");
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function price(q) {
    var v = q.price, d = v >= 1000 ? 0 : v >= 10 ? 2 : 4;
    var s = v.toLocaleString("en-GB", { minimumFractionDigits: d, maximumFractionDigits: d });
    return (q.currency === "USD" && q.sym.indexOf("GBP") !== 0 ? "$" : "") + s;
  }
  function ago(iso) {
    var t = Date.parse(iso); if (!t) return "";
    var m = Math.round((Date.now() - t) / 60000);
    return m < 2 ? "just now" : m < 90 ? m + " min ago" : m < 36 * 60 ? Math.round(m / 60) + " h ago" : Math.round(m / 1440) + " days ago";
  }
  function render(j) {
    list.textContent = "";
    if (!j.quotes || !j.quotes.length) { list.append(el("li", null, j.error || "No live prices right now. The free sources didn't answer.")); when.textContent = "Missing"; return; }
    j.quotes.forEach(function (q) {
      var li = el("li"), name = el("div");
      name.append(el("b", null, q.label));
      var sub = el("small", null, q.source + " · " + ago(q.as_of)); if (q.stale) sub.append(el("span", "tag", "STALE"));
      name.append(sub);
      var c = el("span", "chg", "—");
      if (q.change_pct != null) { c.textContent = (q.change_pct >= 0 ? "▲ +" : "▼ ") + q.change_pct.toFixed(2) + "%"; c.classList.add(q.change_pct >= 0 ? "up" : "down"); c.title = q.change_basis || ""; }
      li.append(name, el("span", "px", price(q)), c); list.append(li);
    });
    var bad = Object.keys(j.errors || {});
    when.textContent = bad.length ? "Some sources down: " + bad.join(", ") : "Live · " + new Date(j.fetched_at).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  }
  function load() {
    fetch(box.dataset.api, { credentials: "same-origin", headers: { Accept: "application/json" } })
      .then(function (r) { if (!r.ok) throw r.status; return r.json(); })
      .then(render).catch(function () { when.textContent = "Couldn't load prices"; });
  }
  load(); setInterval(load, 2 * 60 * 1000);
})();
