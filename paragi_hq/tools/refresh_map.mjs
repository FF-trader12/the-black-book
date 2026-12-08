// Daily refresh of the Paragi HQ project map from the owner's Paragi Command Centre page.
//
//   node paragi_hq/tools/refresh_map.mjs --artifact command-centre.html --out map.json [--version <artifact version>]
//
// Reads the data tables (projects, feeds, calendar, numbers, activity, ideas, skills, agent threads, schedules) out of
// the Command Centre's own <script>, rebuilds map.json with the same builder as build_map_data.mjs, and stamps
// checked_at (when this refresh ran) next to snapshot (when the Command Centre itself was last updated). HQ shows both,
// so "the refresh stopped" and "the source is old" look different on screen.
//
// Exits non-zero, writing nothing, if the page has no project table or the result would not be a whole map: a broken
// read must never replace a good map. Tables the page doesn't carry fall back to build_map_data.mjs.
// Only literal data is evaluated, one table at a time, in an empty sandbox with a time limit (no require, no process).
import { readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';
import { buildMap, DEFAULTS } from './build_map_data.mjs';

export const SOURCE_URL = 'https://claude.ai/artifact/6DeB8FSZaFrGnWmmtpRm2z';
const NAMES = ['SNAP', 'U', 'P', 'FEEDS', 'CAL', 'NUMS', 'LOG', 'IDEAS', 'STUDIO_LIVE', 'LIVE', 'SK', 'STUDIO_BASE', 'SDEPT', 'STUDIO', 'HQT', 'SCHED'];

// The expression after `const NAME=`, up to the `;` (or line end) that closes it, skipping strings and brackets.
function exprAt(src, start) {
  let depth = 0, i = start, q = null;
  for (; i < src.length; i++) {
    const c = src[i];
    if (q) { if (c === '\\') i++; else if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === '`') q = c;
    else if ('([{'.includes(c)) depth++;
    else if (')]}'.includes(c)) { if (--depth < 0) break; }
    else if ((c === ';' || c === '\n' || c === ',') && depth === 0) break;
  }
  return src.slice(start, i).trim();
}

export function extractTables(html) {
  const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]).join('\n');
  const found = [];
  for (const name of NAMES) {
    const m = new RegExp(`\\bconst\\s+${name}\\s*=`).exec(scripts);
    if (m) found.push([m.index, name, exprAt(scripts, m.index + m[0].length)]);
  }
  found.sort((a, b) => a[0] - b[0]);
  const ctx = vm.createContext(Object.create(null));
  const out = {};
  for (const [, name, expr] of found) {
    if (!expr) continue;
    try {
      out[name] = vm.runInContext(`globalThis[${JSON.stringify(name)}] = (${expr})`, ctx, { timeout: 1000 });
    } catch { /* leave it out; the builder default is used and the note says so */ }
  }
  return out;
}

const DIST_OF_ROOM = { hqr: 'hq', fiby: 'fiby', make: 'studio', bet: 'betting' };
const IDEA_STATE = { new: 'new', res: 'researched', test: 'testing', park: 'parked' };
const MONTHS = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
const iso = (ms) => new Date(ms).toISOString().replace(/\.\d{3}Z$/, 'Z');

export function toTables(raw) {
  const notes = [];
  if (!Array.isArray(raw.P) || raw.P.length < 3) throw new Error('The Command Centre page has no project table (P).');
  const snapMs = typeof raw.SNAP === 'number' ? raw.SNAP : Date.parse(raw.SNAP);
  if (!Number.isFinite(snapMs)) throw new Error('The Command Centre page has no snapshot time (SNAP).');
  const old = Object.fromEntries(DEFAULTS.P.map((p) => [p.id, p]));
  const P = raw.P.filter((p) => p && p.id && p.n).map((p) => ({
    id: String(p.id), n: String(p.n), d: old[p.id]?.d || DIST_OF_ROOM[p.r] || 'hq', big: p.big ? 1 : 0,
    st: ['needs', 'run', 'build', 'idle'].includes(p.st) ? p.st : 'idle',
    line: p.line || '', best: p.best || undefined, next: p.next || undefined, wait: p.wait || undefined,
    links: (Array.isArray(p.links) ? p.links : []).filter((l) => Array.isArray(l) && /^https:\/\//.test(l[1] || '')).map(([t, u]) => [String(t), u]),
    claude: p.claude || old[p.id]?.claude, src: p.src || 'Paragi Command Centre',
  }));
  const ids = new Set(P.map((p) => p.id));
  const byName = (who) => {
    const w = String(who || '').toLowerCase();
    if (w === 'hq' || w === 'ideas' || w === 'paragi hq') return 'hq';
    const hit = P.find((p) => p.n.toLowerCase() === w) || P.find((p) => p.n.toLowerCase().endsWith(w) || w.startsWith(p.n.toLowerCase()));
    return hit ? hit.id : 'hq';
  };
  const t = { P, SNAP: iso(snapMs) };
  const take = (name, fn) => {
    if (raw[name] === undefined) { notes.push(`${name} not on the page, kept the built-in copy`); return; }
    try { t[name] = fn(raw[name]); } catch { notes.push(`${name} could not be read, kept the built-in copy`); }
  };
  take('FEEDS', (v) => v.filter((f) => ids.has(f[0]) && ids.has(f[1])));
  take('LIVE', (v) => ({ ...v }));
  take('CAL', (v) => v.map(([d, tm, w, x]) => [String(d), tm || '', String(w), x || '']));
  take('NUMS', (v) => v.map((n) => {
    if (n.length >= 5 && ids.has(n[0])) return n;
    const [l, val, tone, x] = n;
    const was = DEFAULTS.NUMS.find((o) => o[1] === l);
    return [was && ids.has(was[0]) ? was[0] : byName(String(l).split(',')[0]), l, val, tone || '', x || ''];
  }));
  take('LOG', (v) => v.map(([when, who, text]) => {
    let at = Date.parse(when);
    const m = /^(\d{1,2}) (\w{3}) (\d{1,2}):(\d{2})$/.exec(String(when).trim());
    if (m && MONTHS[m[2]] !== undefined) {
      let y = new Date(snapMs).getUTCFullYear();
      at = Date.UTC(y, MONTHS[m[2]], +m[1], +m[3], +m[4]);
      if (at > snapMs + 864e5) at = Date.UTC(--y, MONTHS[m[2]], +m[1], +m[3], +m[4]);
    }
    return [Number.isFinite(at) ? iso(at) : t.SNAP, ids.has(who) ? who : byName(who), String(text)];
  }));
  take('IDEAS', (v) => v.map((x) => Array.isArray(x) ? x
    : [x.n, IDEA_STATE[x.l] || x.l || 'new', x.t || '', x.ask || '', Array.isArray(x.link) ? x.link : undefined]));
  take('SK', (v) => ({ ...v }));
  take('STUDIO_BASE', (v) => String(v));
  take('SDEPT', (v) => ({ ...v }));
  take('STUDIO', (v) => v.filter((r) => Array.isArray(r) && r.length >= 5));
  take('HQT', (v) => v.filter((r) => Array.isArray(r) && r.length >= 3));
  take('SCHED', (v) => v.map((s) => Array.isArray(s) ? s : [
    /racing/i.test(s.w) ? 'racing' : /^betting/i.test(s.w) ? 'bet' : /^fiby/i.test(s.w) ? 'fiby' : 'hq', s.n, s.t, s.last || '']));
  t.ENGINES = DEFAULTS.ENGINES.filter((e) => ids.has(e[0]));
  // districts: keep those with projects; a missing lead falls to the district's first project
  t.DISTRICTS = DEFAULTS.DISTRICTS.map((d) => ({ ...d, lead: ids.has(d.lead) ? d.lead : (P.find((p) => p.d === d.id) || {}).id }))
    .filter((d) => d.lead);
  return { tables: t, notes };
}

export function refresh(html, { now = Date.now(), version = null } = {}) {
  const { tables, notes } = toTables(extractTables(html));
  const map = buildMap(tables);
  map.districts = tables.DISTRICTS;
  map.checked_at = iso(now);
  map.source_url = SOURCE_URL;
  if (version) map.source_version = String(version);
  if (notes.length) map.refresh_notes = notes;
  const ids = new Set(map.projects.map((p) => p.id)), dists = new Set(map.districts.map((d) => d.id));
  if (map.projects.length < 3 || map.projects.some((p) => !dists.has(p.district))) throw new Error('Rebuilt map is incomplete; not written.');
  map.feeds = map.feeds.filter((f) => ids.has(f.from) && ids.has(f.to));
  return map;
}

const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const src = arg('--artifact'), dest = arg('--out');
  if (!src || !dest) { console.error('usage: node refresh_map.mjs --artifact page.html --out map.json [--version v]'); process.exit(2); }
  try {
    const map = refresh(readFileSync(src, 'utf8'), { version: arg('--version') });
    writeFileSync(dest, JSON.stringify(map, null, 1) + '\n');
    console.log(`ok: ${map.projects.length} projects, snapshot ${map.snapshot}, checked ${map.checked_at}` + (map.refresh_notes ? `\nnotes: ${map.refresh_notes.join('; ')}` : ''));
  } catch (e) {
    console.error('refresh failed: ' + e.message);
    process.exit(1);
  }
}
