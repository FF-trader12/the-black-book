// Paragi Palace: a first-person walk through one futuristic estate. Every business is a room you can visit:
// the formal HQ boardroom, the FIBY trading den, the smokers' lounge for betting, the Studio screening room,
// and small villages in the grounds for the smaller businesses. Read-only: it only shows the HQ snapshot.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { makeCasino } from './games.js';
import { makePeople } from './people.js';
import { buildAvatar, pose } from './avatar.js';
import { makeEstate } from './estate.js'; // the garage, the circuit, the lake and the hills (built when you go outside)
import { makeDrive } from './drive.js'; // getting into a car and driving it
import { buildCasinoLounge } from './lounge.js';

const body = document.body;
const DEMO = !!body.dataset.demo;
const SMALL = Math.min(innerWidth, innerHeight) < 700;
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s) => document.querySelector(s);
const EYE = 1.7;
// quality: Auto picks from the device and then adjusts the resolution to stay smooth. High, Medium and Low are fixed.
const QKEY = 'pl_quality'; let QSET = 'auto'; try { QSET = localStorage.getItem(QKEY) || 'auto'; } catch { /* private mode */ }
if (/[?&]lite=1/.test(location.search)) QSET = 'low';
function weakGPU() { try { const c = document.createElement('canvas').getContext('webgl'); const x = c && c.getExtension('WEBGL_debug_renderer_info'); const r = x ? c.getParameter(x.UNMASKED_RENDERER_WEBGL) : ''; return /swiftshader|llvmpipe|software|intel.*(hd|uhd) graphics [0-9]{3}\b|mali|adreno [0-5]/i.test(r || ''); } catch { return false; } }
const QLEVEL = QSET !== 'auto' ? QSET : (SMALL || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4 || weakGPU()) ? 'low' : 'medium';
const QL = { high: { lights: 12, ao: true, msaa: 4, pr: 1.5, mirrors: true, bloom: true, shadow: 2048, spots: true, smoke: 1 },
  medium: { lights: 8, ao: false, msaa: 2, pr: 1.25, mirrors: false, bloom: true, shadow: 1024, spots: false, smoke: .7 },
  low: { lights: 5, ao: false, msaa: 0, pr: 1, mirrors: false, bloom: false, shadow: 0, spots: false, smoke: .4 } }[QLEVEL] || { lights: 8, ao: false, msaa: 2, pr: 1.25, mirrors: false, bloom: true, shadow: 1024, spots: false, smoke: .7 };
const HIGH = QLEVEL === 'high';
const STATUS = {
  needs: ['#ff6a6a', 'Needs you'], run: ['#7fe0b4', 'Running'], build: ['#f1cd86', 'Testing'], idle: ['#8a91a0', 'No report yet'],
  working: ['#f1cd86', 'Working'], review: ['#b9c8ff', 'To review'], done: ['#6a7080', 'Done'], sched: ['#cbbcff', 'Scheduled'], plan: ['#8a91a0', 'Planned'],
};
const st = (s) => STATUS[s] || ['#8a91a0', s || 'Unknown'];

// ---------------------------------------------------------------- textures (all drawn here: no image files, CSP 'self')
const SERIF = 'Cinzel, Cormorant, "Times New Roman", serif', SANS = 'Inter, system-ui, sans-serif', MONO = 'Mono, ui-monospace, monospace';
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
function canvas(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; }
function tex(c, rep, srgb = true) { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / rep, 1 / rep); } return t; }
function noise(g, w, h, n, a, col) { for (let i = 0; i < n; i++) { g.fillStyle = col || `rgba(${rnd() > .5 ? 255 : 0},${rnd() > .5 ? 255 : 0},${rnd() > .5 ? 255 : 0},${a * rnd()})`; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 2); } }
function veins(g, w, h, n, col, lw) { g.strokeStyle = col; for (let i = 0; i < n; i++) { g.lineWidth = lw * (.3 + rnd()); g.globalAlpha = .15 + rnd() * .4; g.beginPath(); let x = rnd() * w, y = rnd() * h; g.moveTo(x, y); for (let k = 0; k < 6; k++) { const nx = x + (rnd() - .3) * w * .5, ny = y + (rnd() - .5) * h * .4; g.quadraticCurveTo(x + (rnd() - .5) * 90, y + (rnd() - .5) * 90, nx, ny); x = nx; y = ny; } g.stroke(); } g.globalAlpha = 1; }

const T = {};
function makeTextures() {
  // polished marble floor: 1 m tiles, white and nero, gold inlay joints
  T.marble = tex(canvas(1024, 1024, (g, w, h) => {
    g.filter = 'none'; const s = w / 2; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const dark = (i + j) % 2; g.fillStyle = dark ? '#16161a' : '#ece8e1'; g.fillRect(i * s, j * s, s, s); }
    g.save(); g.beginPath(); g.rect(0, 0, s, s); g.rect(s, s, s, s); g.clip(); veins(g, w, h, 26, '#9a948c', 3); g.restore();
    g.save(); g.beginPath(); g.rect(s, 0, s, s); g.rect(0, s, s, s); g.clip(); veins(g, w, h, 22, '#c9a25a', 2); g.restore();
    noise(g, w, h, 9000, .05); g.fillStyle = '#c9a25a'; g.fillRect(0, 0, w, 4); g.fillRect(0, 0, 4, h); g.fillRect(0, s - 2, w, 4); g.fillRect(s - 2, 0, 4, h);
  }), 2);
  T.blackMarble = tex(canvas(1024, 1024, (g, w, h) => { g.fillStyle = '#0d0d10'; g.fillRect(0, 0, w, h); g.filter = 'blur(1.2px)'; veins(g, w, h, 14, '#8a7a5c', 1.6); veins(g, w, h, 18, '#3a383e', 5); g.filter = 'none'; noise(g, w, h, 8000, .05); g.fillStyle = 'rgba(201,162,90,.8)'; g.fillRect(0, 0, w, 3); g.fillRect(0, 0, 3, h); }), 3);
  T.wood = tex(canvas(512, 1024, (g, w, h) => {
    const pw = w / 4; for (let p = 0; p < 4; p++) { const l = 20 + rnd() * 10; g.fillStyle = `hsl(24,42%,${l}%)`; g.fillRect(p * pw, 0, pw, h); for (let k = 0; k < 70; k++) { g.strokeStyle = `rgba(${rnd() > .5 ? '255,220,170' : '20,8,2'},${.05 + rnd() * .09})`; g.lineWidth = 1 + rnd() * 2; g.beginPath(); const x = p * pw + rnd() * pw; g.moveTo(x, 0); g.bezierCurveTo(x + (rnd() - .5) * 20, h * .3, x + (rnd() - .5) * 20, h * .7, x + (rnd() - .5) * 14, h); g.stroke(); } g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(p * pw, 0, 2, h); const cut = rnd() * h; g.fillRect(p * pw, cut, pw, 2); }
  }), 2.4);
  T.herring = tex(canvas(1024, 1024, (g, w, h) => {
    g.fillStyle = '#2a1608'; g.fillRect(0, 0, w, h); const L = 160, W = 40;
    for (let y = -L; y < h + L; y += W * 2) for (let x = -L; x < w + L; x += L) for (let k = 0; k < 2; k++) {
      g.save(); g.translate(x + (k ? L / 2 : 0), y + (k ? W : 0)); g.rotate(k ? -Math.PI / 4 : Math.PI / 4); g.fillStyle = `hsl(26,${40 + rnd() * 10}%,${17 + rnd() * 9}%)`; g.fillRect(0, 0, L * .72, W * .95); g.strokeStyle = 'rgba(0,0,0,.6)'; g.strokeRect(0, 0, L * .72, W * .95); g.restore();
    } noise(g, w, h, 12000, .05);
  }), 3);
  T.stone = tex(canvas(512, 512, (g, w, h) => { g.fillStyle = '#b8ad9a'; g.fillRect(0, 0, w, h); noise(g, w, h, 16000, .08); g.fillStyle = 'rgba(80,70,60,.35)'; g.fillRect(0, h - 3, w, 3); g.fillRect(w - 3, 0, 3, h); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(0, 0, w, 2); }), 3);
  T.ivory = tex(canvas(512, 1024, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#cdbfa6'); gr.addColorStop(1, '#ad9e86'); g.fillStyle = gr; g.fillRect(0, 0, w, h); noise(g, w, h, 9000, .04); g.strokeStyle = 'rgba(120,100,70,.35)'; g.lineWidth = 3; g.strokeRect(30, 40, w - 60, h - 80); g.strokeStyle = 'rgba(201,162,90,.55)'; g.lineWidth = 2; g.strokeRect(46, 56, w - 92, h - 112); }), 3);
  T.panel = tex(canvas(512, 1024, (g, w, h) => { g.fillStyle = '#1b120c'; g.fillRect(0, 0, w, h); for (let k = 0; k < 120; k++) { g.strokeStyle = `rgba(${rnd() > .5 ? '255,200,150' : '0,0,0'},${.04 + rnd() * .07})`; g.beginPath(); const x = rnd() * w; g.moveTo(x, 0); g.lineTo(x + (rnd() - .5) * 30, h); g.stroke(); } g.strokeStyle = 'rgba(0,0,0,.7)'; g.lineWidth = 6; g.strokeRect(24, 24, w - 48, h - 48); g.strokeStyle = 'rgba(201,162,90,.4)'; g.lineWidth = 2; g.strokeRect(34, 34, w - 68, h - 68); }), 2.5);
  T.green = tex(canvas(512, 512, (g, w, h) => { g.fillStyle = '#123026'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(201,162,90,.22)'; g.lineWidth = 2; for (let y = 0; y < h; y += 128) for (let x = 0; x < w; x += 128) { const o = (y / 128) % 2 ? 64 : 0; g.beginPath(); g.moveTo(x + o + 64, y + 20); g.quadraticCurveTo(x + o + 104, y + 64, x + o + 64, y + 108); g.quadraticCurveTo(x + o + 24, y + 64, x + o + 64, y + 20); g.stroke(); } noise(g, w, h, 6000, .05); }), 1.6);
  T.acoustic = tex(canvas(256, 512, (g, w, h) => { g.fillStyle = '#17121a'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { g.fillStyle = x % 64 ? '#1f1824' : '#130f16'; g.fillRect(x, 0, 30, h); } noise(g, w, h, 4000, .06); }), 1.4);
  T.rug = tex(canvas(1024, 768, (g, w, h) => {
    g.fillStyle = '#4e1014'; g.fillRect(0, 0, w, h);
    g.save(); g.beginPath(); g.rect(96, 96, w - 192, h - 192); g.clip(); g.strokeStyle = 'rgba(201,162,90,.55)'; g.lineWidth = 3; for (let k = -h; k < w + h; k += 64) { g.beginPath(); g.moveTo(k, 96); g.lineTo(k + h, h + 96); g.stroke(); g.beginPath(); g.moveTo(k, h - 96); g.lineTo(k + h, -96 - h + h); g.stroke(); }
    for (let y = 96; y < h; y += 64) for (let x = 96 + ((y / 64) % 2) * 32; x < w; x += 64) { g.fillStyle = '#1c2a3a'; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); g.fillStyle = '#c9a25a'; g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); } g.restore();
    const b = (i, c, lw) => { g.strokeStyle = c; g.lineWidth = lw; g.strokeRect(i, i, w - i * 2, h - i * 2); }; b(26, '#c9a25a', 10); g.fillStyle = '#1c2a3a'; g.fillRect(40, 40, w - 80, 46); g.fillRect(40, h - 86, w - 80, 46); g.fillRect(40, 40, 46, h - 80); g.fillRect(w - 86, 40, 46, h - 80);
    g.fillStyle = '#c9a25a'; for (let x = 60; x < w - 50; x += 40) { g.fillRect(x, 58, 14, 10); g.fillRect(x, h - 68, 14, 10); } for (let y = 60; y < h - 50; y += 40) { g.fillRect(58, y, 10, 14); g.fillRect(w - 68, y, 10, 14); } b(92, '#c9a25a', 6);
    g.translate(w / 2, h / 2); g.fillStyle = '#1c2a3a'; g.beginPath(); g.ellipse(0, 0, 230, 160, 0, 0, 7); g.fill(); [[230, 160, 8], [200, 138, 3], [120, 82, 5]].forEach(([a, c, lw]) => { g.strokeStyle = '#c9a25a'; g.lineWidth = lw; g.beginPath(); g.ellipse(0, 0, a, c, 0, 0, 7); g.stroke(); });
    g.fillStyle = '#4e1014'; g.beginPath(); g.ellipse(0, 0, 112, 76, 0, 0, 7); g.fill(); for (let k = 0; k < 12; k++) { g.save(); g.rotate(k / 12 * Math.PI * 2); g.fillStyle = '#c9a25a'; g.beginPath(); g.ellipse(0, -46, 9, 24, 0, 0, 7); g.fill(); g.restore(); }
    g.fillStyle = '#e6d5b0'; g.beginPath(); g.arc(0, 0, 14, 0, 7); g.fill();
  }));
  T.carpet = tex(canvas(256, 256, (g, w, h) => { g.fillStyle = '#2a0e14'; g.fillRect(0, 0, w, h); noise(g, w, h, 9000, .1); g.strokeStyle = 'rgba(201,162,90,.18)'; g.lineWidth = 2; for (let k = 0; k < w; k += 64) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + 64, 64); g.moveTo(k + 64, 0); g.lineTo(k, 64); g.stroke(); } }), 1.5);
  T.felt = tex(canvas(256, 256, (g, w, h) => { g.fillStyle = '#0f4a2e'; g.fillRect(0, 0, w, h); noise(g, w, h, 8000, .08); }));
  T.leather = tex(canvas(256, 256, (g, w, h) => { g.fillStyle = '#3b1410'; g.fillRect(0, 0, w, h); noise(g, w, h, 9000, .12); }), 1);
  T.grass = tex(canvas(512, 512, (g, w, h) => { g.fillStyle = '#16301b'; g.fillRect(0, 0, w, h); for (let i = 0; i < 26000; i++) { g.fillStyle = `hsla(${100 + rnd() * 30},${35 + rnd() * 20}%,${12 + rnd() * 16}%,.6)`; g.fillRect(rnd() * w, rnd() * h, 1, 2 + rnd() * 3); } }), 6);
  T.paving = tex(canvas(512, 512, (g, w, h) => { const s = w / 4; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = `hsl(36,14%,${62 + rnd() * 8}%)`; g.fillRect(i * s, j * s, s, s); } noise(g, w, h, 20000, .07); g.fillStyle = 'rgba(40,30,20,.45)'; for (let i = 0; i <= 4; i++) { g.fillRect(i * s - 1, 0, 2, h); g.fillRect(0, i * s - 1, w, 2); } }), 4);
  T.sky = tex(canvas(16, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#05070d'); gr.addColorStop(.36, '#0d1424'); gr.addColorStop(.47, '#2a2a3c'); gr.addColorStop(.5, '#8a5a3e'); gr.addColorStop(.52, '#2b1d1a'); gr.addColorStop(1, '#0a0806'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }));
  T.city = tex(canvas(2048, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h); let x = 0; while (x < w) { const bw = 20 + rnd() * 60, bh = 40 + rnd() * 190; g.fillStyle = '#07080c'; g.fillRect(x, h - bh, bw, bh); for (let wy = h - bh + 6; wy < h - 4; wy += 7) for (let wx = x + 3; wx < x + bw - 3; wx += 6) if (rnd() > .62) { g.fillStyle = rnd() > .85 ? 'rgba(255,214,150,.9)' : 'rgba(255,190,120,.45)'; g.fillRect(wx, wy, 2, 3); } if (bh > 170 && rnd() > .5) { g.fillStyle = '#ff4040'; g.fillRect(x + bw / 2, h - bh - 6, 2, 2); } x += bw + rnd() * 6; }
  }));
  T.city.wrapS = THREE.RepeatWrapping;
  T.smoke = tex(canvas(128, 128, (g, w, h) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(230,225,215,.5)'); gr.addColorStop(.5, 'rgba(200,195,190,.18)'); gr.addColorStop(1, 'rgba(200,195,190,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }));
  T.glow = tex(canvas(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,230,190,1)'); gr.addColorStop(.25, 'rgba(255,200,130,.45)'); gr.addColorStop(1, 'rgba(255,180,100,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }));
  T.roomGlow = tex(canvas(256, 256, (g, w, h) => { const gr = g.createRadialGradient(w * .6, h * .45, 10, w * .6, h * .45, w * .8); gr.addColorStop(0, '#ffd9a0'); gr.addColorStop(.5, '#b0743c'); gr.addColorStop(1, '#3a2414'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(30,18,10,.6)'; for (let k = 0; k < 5; k++) g.fillRect(20 + k * 46, 30, 30, 70); }));
  T.curtain = tex(canvas(512, 64, (g, w, h) => { for (let x = 0; x < w; x++) { const v = .5 + .5 * Math.sin(x / w * Math.PI * 24); g.fillStyle = `rgb(${60 + v * 70},${8 + v * 10},${14 + v * 12})`; g.fillRect(x, 0, 1, h); } }));
  T.curtain.wrapS = THREE.RepeatWrapping;
}

// ---------------------------------------------------------------- live market screens
// Real prices only (server: /hq/api/markets, free keyless sources). No data means the screen says so: nothing is made up.
let MK = null; const SCREENS = []; let TICKER = null;
const WALL_SPEC = [
  ['c', 'BTC', '1H'], ['c', 'BTC', '4H'], ['c', 'BTC', '1D'],
  ['c', 'ETH', '1H'], ['c', 'ETH', '4H'], ['c', 'ETH', '1D'],
  ['q', 'XAU'], ['c', 'PAXG', '4H'], ['q', 'XAG'],
  ['c', 'SOL', '1H'], ['c', 'SOL', '4H'], ['c', 'SOL', '1D'],
  ['f', 'GBPUSD'], ['f', 'GBPEUR'], ['c', 'PAXG', '1D'],
  ['q', 'BTC'], ['q', 'ETH'], ['i'],
];
const NAMES = { BTC: 'BTC/USD', ETH: 'ETH/USD', SOL: 'SOL/USD', PAXG: 'PAXG/USD · GOLD TOKEN', XAU: 'GOLD · XAU/USD', XAG: 'SILVER · XAG/USD', GBPUSD: 'GBP/USD', GBPEUR: 'GBP/EUR' };
async function loadMarkets() {
  if (!body.dataset.markets || DEMO) return null;
  try { const r = await fetch(body.dataset.markets + '?charts=1', { credentials: 'same-origin', headers: { Accept: 'application/json' } }); return r.ok ? await r.json() : null; } catch { return null; }
}
const quoteOf = (sym) => MK && (MK.quotes || []).find((q) => q.sym === sym);
const chartOf = (sym, lbl) => MK && (MK.charts || []).find((c) => c.sym === sym && c.label === lbl);
function fmtPx(v, cur) { const d = v >= 1000 ? 0 : v >= 10 ? 2 : 4; return (cur === 'USD' ? '$' : '') + v.toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d }); }
function hhmm(iso) { const t = Date.parse(iso); return t ? new Date(t).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : ''; }
function screenBg(g, w, h) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#07121a'); gr.addColorStop(1, '#03070a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(120,180,200,.07)'; g.lineWidth = 1; for (let x = 0; x < w; x += w / 8) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += h / 6) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
}
function screenHead(g, w, title, right, stale) {
  const fs = Math.round(w / 26); g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(0, 0, w, fs * 1.7); g.font = `500 ${fs}px ${MONO}`; g.textAlign = 'left'; g.fillStyle = '#e9edf5'; g.fillText(title, 12, fs * 1.2);
  if (right) { g.textAlign = 'right'; g.fillStyle = stale ? '#f3c76b' : 'rgba(233,237,245,.55)'; g.fillText((stale ? 'STALE · ' : '') + right, w - 12, fs * 1.2); g.textAlign = 'left'; }
}
function noData(g, w, h, title, why) {
  screenBg(g, w, h); if (title) screenHead(g, w, title);
  g.textAlign = 'center'; g.fillStyle = 'rgba(233,237,245,.38)'; g.font = `600 ${Math.round(w / 14)}px ${MONO}`; g.fillText('NO LIVE DATA', w / 2, h / 2 + 4);
  g.font = `400 ${Math.round(w / 30)}px ${MONO}`; g.fillStyle = 'rgba(233,237,245,.3)'; g.fillText(why || 'the price source didn\'t answer', w / 2, h / 2 + w / 13); g.textAlign = 'left';
}
function drawCandles(g, w, h, ch, small) {
  screenBg(g, w, h); const cs = ch.candles.slice(-(small ? 34 : 48)); const top = small ? 10 : w / 26 * 1.7 + 12, bot = h - (small ? 10 : 30);
  let lo = Infinity, hi = -Infinity; cs.forEach((c) => { lo = Math.min(lo, c[3]); hi = Math.max(hi, c[2]); }); const pad = (hi - lo) * .08 || hi * .01; lo -= pad; hi += pad;
  const Y = (v) => bot - (v - lo) / (hi - lo) * (bot - top), cw = (w - (small ? 8 : 70)) / cs.length, ma = [];
  cs.forEach((c, i) => { const [, o, hh, ll, cl] = c; const up = cl >= o; g.strokeStyle = g.fillStyle = up ? '#3fe08f' : '#ff5a64'; const x = 4 + i * cw + cw / 2; g.lineWidth = Math.max(1, cw * .12); g.beginPath(); g.moveTo(x, Y(hh)); g.lineTo(x, Y(ll)); g.stroke(); g.fillRect(4 + i * cw + cw * .18, Math.min(Y(o), Y(cl)), cw * .64, Math.max(1.5, Math.abs(Y(cl) - Y(o)))); ma.push(cl); });
  g.strokeStyle = '#f1cd86'; g.lineWidth = 2; g.beginPath(); ma.forEach((v, i) => { const a = ma.slice(Math.max(0, i - 9), i + 1).reduce((s2, x) => s2 + x, 0) / Math.min(10, i + 1); const x = 4 + i * cw + cw / 2; i ? g.lineTo(x, Y(a)) : g.moveTo(x, Y(a)); }); g.stroke();
  if (small) return;
  const last = cs[cs.length - 1][4]; g.fillStyle = '#e9edf5'; g.font = `500 ${Math.round(w / 32)}px ${MONO}`; g.textAlign = 'right'; g.fillText(fmtPx(last, 'USD'), w - 8, Math.max(top + 14, Math.min(bot, Y(last) + 6))); g.textAlign = 'left';
  g.fillStyle = 'rgba(233,237,245,.45)'; g.font = `400 ${Math.round(w / 38)}px ${MONO}`; g.fillText('Kraken · last candle ' + hhmm(ch.as_of), 10, h - 9);
}
function drawQuote(g, w, h, q, title) {
  screenBg(g, w, h); screenHead(g, w, title, q.source, q.stale); g.textAlign = 'center';
  g.fillStyle = '#f4efe6'; g.font = `600 ${Math.round(w / 7.5)}px ${MONO}`; g.fillText(fmtPx(q.price, q.currency), w / 2, h * .58);
  if (q.change_pct != null) { const up = q.change_pct >= 0; g.fillStyle = up ? '#3fe08f' : '#ff5a64'; g.font = `500 ${Math.round(w / 16)}px ${MONO}`; g.fillText((up ? '▲ +' : '▼ ') + q.change_pct.toFixed(2) + '%  ' + (q.change_basis || ''), w / 2, h * .76); }
  else { g.fillStyle = 'rgba(233,237,245,.4)'; g.font = `400 ${Math.round(w / 24)}px ${MONO}`; g.fillText('no daily change from this source', w / 2, h * .76); }
  g.fillStyle = 'rgba(233,237,245,.45)'; g.font = `400 ${Math.round(w / 34)}px ${MONO}`; g.fillText('as of ' + hhmm(q.as_of), w / 2, h * .92); g.textAlign = 'left';
}
function drawFx(g, w, h, q, title) {
  screenBg(g, w, h); screenHead(g, w, title + ' · DAILY', 'ECB', q.stale); const d = (q.daily || []).map((x) => x[1]); const top = w / 26 * 1.7 + 16, bot = h - 34;
  if (d.length > 1) { let lo = Math.min(...d), hi = Math.max(...d); const pad = (hi - lo) * .15 || hi * .002; lo -= pad; hi += pad; const X = (i) => 14 + i / (d.length - 1) * (w * .5), Y = (v) => bot - (v - lo) / (hi - lo) * (bot - top);
    g.strokeStyle = '#9fd0ff'; g.lineWidth = 3; g.beginPath(); d.forEach((v, i) => (i ? g.lineTo(X(i), Y(v)) : g.moveTo(X(i), Y(v)))); g.stroke(); g.fillStyle = '#9fd0ff'; g.beginPath(); g.arc(X(d.length - 1), Y(d[d.length - 1]), 5, 0, 7); g.fill(); }
  g.textAlign = 'right'; g.fillStyle = '#f4efe6'; g.font = `600 ${Math.round(w / 11)}px ${MONO}`; g.fillText(q.price.toFixed(4), w - 14, h * .5);
  if (q.change_pct != null) { const up = q.change_pct >= 0; g.fillStyle = up ? '#3fe08f' : '#ff5a64'; g.font = `500 ${Math.round(w / 20)}px ${MONO}`; g.fillText((up ? '▲ +' : '▼ ') + q.change_pct.toFixed(2) + '%', w - 14, h * .66); }
  g.fillStyle = 'rgba(233,237,245,.45)'; g.font = `400 ${Math.round(w / 38)}px ${MONO}`; g.fillText('ECB reference rate · ' + (q.as_of || '').slice(0, 10), w - 14, h - 10); g.textAlign = 'left';
}
function drawInfo(g, w, h) {
  screenBg(g, w, h); g.fillStyle = '#c9a25a'; g.font = `500 ${Math.round(w / 15)}px ${SERIF}`; g.fillText('LIVE PRICES', 18, h * .26);
  g.font = `400 ${Math.round(w / 30)}px ${MONO}`; g.fillStyle = 'rgba(233,237,245,.75)';
  const lines = MK && MK.ok ? ['Crypto + PAXG: Kraken', 'Gold, silver: gold-api.com', 'GBP rates: European Central Bank', 'Updated ' + hhmm(MK.fetched_at)] : ['Prices unavailable right now.', 'Screens say NO LIVE DATA', 'rather than guess.'];
  lines.forEach((t, i) => g.fillText(t, 18, h * .42 + i * w / 20)); g.fillStyle = 'rgba(243,199,107,.8)'; g.fillText('Display only. Not financial advice.', 18, h * .9);
}
function paintScreen(sc) {
  const c = sc.canvas, g = c.getContext('2d'), w = c.width, h = c.height, [k, sym, lbl] = sc.spec; g.clearRect(0, 0, w, h);
  if (k === 'i') drawInfo(g, w, h);
  else if (k === 'c') { const ch = chartOf(sym, lbl); if (ch && ch.candles && ch.candles.length > 2) { drawCandles(g, w, h, ch, sc.small); if (!sc.small) screenHead(g, w, NAMES[sym] + ' · ' + lbl, 'KRAKEN', ch.stale); } else if (sc.small) noData(g, w, h, null, ' '); else noData(g, w, h, NAMES[sym] + ' · ' + lbl); }
  else { const q = quoteOf(sym); if (!q) noData(g, w, h, NAMES[sym]); else if (k === 'f') drawFx(g, w, h, q, NAMES[sym]); else drawQuote(g, w, h, q, NAMES[sym]); }
  if (sc.tex) sc.tex.needsUpdate = true;
}
function marketScreen(w, h, spec, small) { const sc = { canvas: canvas(w, h, () => {}), spec, small }; paintScreen(sc); sc.tex = tex(sc.canvas); SCREENS.push(sc); return sc.tex; }
function paintTicker() {
  if (!TICKER) return; const c = TICKER.canvas, g = c.getContext('2d'), w = c.width, h = c.height; g.fillStyle = '#050505'; g.fillRect(0, 0, w, h); g.font = `500 34px ${MONO}`;
  const qs = ((MK && MK.quotes) || []).filter((q) => q.sym !== 'PAXG'); let x = 10;
  if (!qs.length) { g.fillStyle = 'rgba(233,237,245,.4)'; while (x < w) { const t = 'LIVE PRICES UNAVAILABLE · NOTHING SHOWN RATHER THAN GUESSED    '; g.fillText(t, x, 44); x += g.measureText(t).width; } TICKER.tex.needsUpdate = true; return; }
  const parts = qs.map((q) => { const name = (NAMES[q.sym] || q.sym).split(' · ').pop(), px = q.sym.startsWith('GBP') ? q.price.toFixed(4) : fmtPx(q.price, q.currency); const up = q.change_pct != null && q.change_pct >= 0; const ch = q.change_pct == null ? '' : (up ? '▲ ' : '▼ ') + Math.abs(q.change_pct).toFixed(2) + '%'; return { name, px, ch, up, w: g.measureText(name).width + 14 + g.measureText(px).width + 12 + (ch ? g.measureText(ch).width : 0) + 56 }; });
  let i = 0; while (x + parts[i % parts.length].w <= w) { const p = parts[i++ % parts.length]; g.fillStyle = '#f1cd86'; g.fillText(p.name, x, 44); x += g.measureText(p.name).width + 14; g.fillStyle = '#e9edf5'; g.fillText(p.px, x, 44); x += g.measureText(p.px).width + 12; if (p.ch) { g.fillStyle = p.up ? '#3fe08f' : '#ff5a64'; g.fillText(p.ch, x, 44); x += g.measureText(p.ch).width; } x += 56; }
  TICKER.tex.needsUpdate = true;
}
async function refreshMarkets() { const m = await loadMarkets(); if (m) MK = m; SCREENS.forEach(paintScreen); paintTicker(); }
function wrap(g, text, x, y, maxW, lh, maxLines) { const words = String(text || '').split(/\s+/); let line = '', n = 0; for (const w of words) { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > maxW && line) { if (++n > maxLines - 1) { g.fillText(line.replace(/.{0,2}$/, '…'), x, y); return y + lh; } g.fillText(line, x, y); y += lh; line = w; } else line = t; } if (line) { g.fillText(line, x, y); y += lh; } return y; }
// a project card, drawn like a lit glass display
function cardCanvas(p, style = 'glass') {
  return canvas(1024, 640, (g, w, h) => {
    const [col, lab] = st(p.status);
    if (style === 'poster') { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1a0c10'); gr.addColorStop(1, '#050304'); g.fillStyle = gr; } else if (style === 'board') { g.fillStyle = '#0b1410'; } else { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, 'rgba(18,22,30,.97)'); gr.addColorStop(1, 'rgba(6,8,12,.97)'); g.fillStyle = gr; }
    g.fillRect(0, 0, w, h); g.strokeStyle = '#c9a25a'; g.lineWidth = 6; g.strokeRect(14, 14, w - 28, h - 28); g.strokeStyle = 'rgba(201,162,90,.35)'; g.lineWidth = 2; g.strokeRect(30, 30, w - 60, h - 60);
    g.fillStyle = 'rgba(201,162,90,.9)'; g.font = `500 26px ${MONO}`; g.fillText((p._room || '').toUpperCase(), 62, 92);
    g.fillStyle = '#f4efe6'; g.font = `500 ${p.name.length > 16 ? 58 : 72}px ${SERIF}`; g.fillText(p.name, 60, 172);
    g.fillStyle = col; g.beginPath(); g.arc(76, 228, 13, 0, 7); g.fill(); g.font = `600 34px ${SANS}`; g.fillText(lab, 102, 240);
    g.fillStyle = 'rgba(233,237,245,.85)'; g.font = `400 30px ${SANS}`; let y = 300;
    if (p.now) { y = wrap(g, p.now, 62, y, w - 124, 40, 3) + 10; }
    if (p.next) { g.fillStyle = '#f1cd86'; g.font = `600 26px ${SANS}`; g.fillText('NEXT', 62, y + 6); g.fillStyle = 'rgba(233,237,245,.85)'; g.font = `400 30px ${SANS}`; wrap(g, p.next, 150, y + 6, w - 210, 38, 2); }
    g.fillStyle = 'rgba(201,162,90,.8)'; g.font = `500 22px ${MONO}`; g.fillText('TAP TO OPEN', w - 230, h - 56);
  });
}
function plaqueCanvas(title, sub, extra) {
  return canvas(1024, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#15120d'); gr.addColorStop(1, '#070605'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#c9a25a'; g.lineWidth = 5; g.strokeRect(10, 10, w - 20, h - 20); g.textAlign = 'center';
    g.fillStyle = '#f3dfb0'; g.font = `500 76px ${SERIF}`; g.fillText(title, w / 2, 118); g.fillStyle = 'rgba(233,225,210,.75)'; g.font = `500 32px ${MONO}`; g.fillText(sub, w / 2, 176);
    if (extra) { g.fillStyle = extra.c; g.font = `600 28px ${SANS}`; g.fillText(extra.t, w / 2, 220); }
  });
}

// ---------------------------------------------------------------- materials
const M = {};
function makeMaterials() {
  const std = (o) => new THREE.MeshStandardMaterial(o);
  const bump = (t, k) => ({ bumpMap: t, bumpScale: k });
  M.floorMarble = std({ map: T.marble, roughness: .1, metalness: .05, envMapIntensity: 1.1, ...bump(T.marble, .4) });
  M.blackMarble = new THREE.MeshPhysicalMaterial({ map: T.blackMarble, roughness: .14, metalness: .1, clearcoat: 1, clearcoatRoughness: .05 });
  M.wood = std({ map: T.wood, roughness: .32, metalness: 0, ...bump(T.wood, 1.2) });
  M.herring = std({ map: T.herring, roughness: .3, ...bump(T.herring, 1.5) });
  M.ivory = std({ map: T.ivory, roughness: .5, ...bump(T.ivory, 2) });
  M.panel = std({ map: T.panel, roughness: .38, ...bump(T.panel, 2.2) });
  M.green = std({ map: T.green, roughness: .7, ...bump(T.green, 1.4) });
  M.acoustic = std({ map: T.acoustic, roughness: .9, ...bump(T.acoustic, 3) });
  M.stone = std({ map: T.stone, roughness: .6, ...bump(T.stone, 2) });
  M.ceiling = std({ color: 0xcfc6b6, roughness: .8 });
  M.ceilDark = std({ color: 0x111014, roughness: .8 });
  M.gold = new THREE.MeshPhysicalMaterial({ color: 0xd4ab62, metalness: 1, roughness: .2, clearcoat: .6, clearcoatRoughness: .15 });
  M.brass = std({ color: 0xa8844a, metalness: 1, roughness: .35 });
  M.chrome = std({ color: 0xdfe3ea, metalness: 1, roughness: .12 });
  M.logo = new THREE.MeshPhysicalMaterial({ color: 0xe8ebf0, metalness: 1, roughness: .16, clearcoat: 1, clearcoatRoughness: .08 }); // the brushed chrome of the real logo
  M.black = new THREE.MeshPhysicalMaterial({ color: 0x0b0b0d, metalness: .3, roughness: .2, clearcoat: 1, clearcoatRoughness: .08 });
  M.leather = std({ map: T.leather, color: 0x7a2a20, roughness: .42, ...bump(T.leather, 1.6) });
  M.blackLeather = std({ map: T.leather, color: 0x2a2626, roughness: .38, ...bump(T.leather, 1.6) });
  M.velvet = new THREE.MeshPhysicalMaterial({ color: 0x5e0c18, roughness: .8, sheen: 1, sheenColor: new THREE.Color(0xff6a7a), sheenRoughness: .4 });
  M.carpet = std({ map: T.carpet, roughness: 1, ...bump(T.carpet, 1.5) });
  M.felt = std({ map: T.felt, roughness: .95, ...bump(T.felt, 1) });
  M.rug = std({ map: T.rug, roughness: .95, ...bump(T.rug, 1.2) });
  M.grass = std({ map: T.grass, roughness: 1, ...bump(T.grass, 2) });
  M.paving = std({ map: T.paving, roughness: .45, ...bump(T.paving, 1.5) });
  M.hedge = std({ color: 0x1d3a22, roughness: 1 });
  M.leaf = std({ color: 0x2a4a2c, roughness: .85, ...bump(T.grass, 4) });
  M.trunk = std({ color: 0x2c2018, roughness: 1 });
  M.white = std({ color: 0xd9d1c3, roughness: .45 });
  M.glass = new THREE.MeshStandardMaterial({ color: 0x9fb7c4, metalness: .9, roughness: .05, transparent: true, opacity: .16, depthWrite: false, side: THREE.DoubleSide });
  M.water = std({ color: 0x0a1820, metalness: .9, roughness: .04 });
  M.led = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, .78, .48).multiplyScalar(1.5) });
  M.ledSoft = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, .82, .6).multiplyScalar(.9) });
  M.ledWhite = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, .95, .88).multiplyScalar(1.2) });
  M.window = new THREE.MeshBasicMaterial({ map: tex(canvas(128, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a1a0e'); gr.addColorStop(.55, '#a8743e'); gr.addColorStop(1, '#ffcf8e'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,240,210,.12)'; g.beginPath(); g.moveTo(0, h * .1); g.lineTo(w, 0); g.lineTo(w, h * .3); g.lineTo(0, h * .5); g.fill(); g.fillStyle = '#1a140c'; g.fillRect(0, 0, w, 6); g.fillRect(0, h - 6, w, 6); g.fillRect(0, 0, 6, h); g.fillRect(w - 6, 0, 6, h); g.fillRect(w / 2 - 2, 0, 4, h); for (let y = h / 4; y < h; y += h / 4) g.fillRect(0, y - 2, w, 4); })) });
  M.flame = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, .5, .15).multiplyScalar(3) });
  M.crystal = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffe2b0, emissiveIntensity: 1.1, metalness: .2, roughness: .05 });
}

// ---------------------------------------------------------------- scene helpers
const renderer = new THREE.WebGLRenderer({ canvas: $('#pl-gl'), antialias: !SMALL, powerPreference: 'high-performance' });
const PR0 = Math.min(devicePixelRatio, QL.pr); let prScale = 1; renderer.setPixelRatio(PR0);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .85;
renderer.shadowMap.enabled = !SMALL && QL.shadow > 0; renderer.shadowMap.autoUpdate = false; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x0b0a0c, 160, 520);
const camera = new THREE.PerspectiveCamera(SMALL ? 72 : 62, 1, .1, 1200);
const clickables = [], floors = [], anim = [];

function worldUV(geo, w, h, d) { const uv = geo.attributes.uv, dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]]; for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * dims[f][0], uv.getY(i) * dims[f][1]); } return geo; }
function box(w, h, d, mat, x, y, z, parent = scene, ry = 0) { const g = worldUV(new THREE.BoxGeometry(w, h, d), w, h, d); const m = new THREE.Mesh(g, mat); m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = m.receiveShadow = true; parent.add(m); return m; }
function rbox(w, h, d, r, mat, x, y, z, parent = scene, ry = 0) { const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), mat); m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = m.receiveShadow = true; parent.add(m); return m; }
function cyl(rt, rb, h, mat, x, y, z, seg = 24, parent = scene) { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m; }
function plane(w, h, mat, x, y, z, ry = 0, rx = 0, parent = scene) { const g = new THREE.PlaneGeometry(w, h); const m = new THREE.Mesh(g, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, 0, 'YXZ'); parent.add(m); return m; }
function floorPlane(w, d, mat, x, y, z) { const g = new THREE.PlaneGeometry(w, d); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w, uv.getY(i) * d); const m = new THREE.Mesh(g, mat); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.receiveShadow = true; scene.add(m); floors.push(m); return m; }
function rugPlane(w, d, x, z) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), M.rug); m.rotation.x = -Math.PI / 2; m.position.set(x, .012, z); m.receiveShadow = true; scene.add(m); floors.push(m); return m; }
// lights: every lamp in the palace is a "virtual" light. Only the few that actually reach where you are get a real
// light each frame (a fixed pool, so shaders never recompile). 40 real lights on every pixel was the biggest cost.
const VL = [], POOL = [];
function light(x, y, z, color = 0xffd6a0, intensity = 40, dist = 30) { const l = new THREE.PointLight(color, intensity * LIGHT_K, dist, 1.8); l.position.set(x, y, z); VL.push(l); return l; }
function addLight(l) { VL.push(l); return l; }
let pick0 = [], lightTick = 0; const _lp = new THREE.Vector3();
function updateLights() {
  if (!POOL.length) for (let i = 0; i < QL.lights; i++) { const p = new THREE.PointLight(0xffffff, 0, 1, 1.8); scene.add(p); POOL.push(p); }
  _lp.copy(camera.position);
  if (lightTick-- <= 0) { lightTick = 6; const sc = []; for (const l of VL) { if (l.intensity <= 0) continue; const d = l.position.distanceTo(_lp), reach = l.distance + 4; if (d > reach) continue; const f = 1 - d / reach; sc.push([(l.userData.prio || 1) * l.intensity * f * f * (Math.abs(l.position.y - _lp.y) > 6 ? .25 : 1), l]); } sc.sort((a, b) => b[0] - a[0]); pick0 = sc.slice(0, POOL.length).map((x) => x[1]); }
  POOL.forEach((p, i) => { const l = pick0[i]; if (!l) { p.intensity = 0; return; } p.position.copy(l.position); p.color.copy(l.color); p.intensity = l.intensity; p.distance = l.distance; p.decay = l.decay; });
}
// static meshes merged by material and area: thousands of draw calls become a few hundred
function mergeStatic() {
  // anything that moves is marked by a non-empty userData on itself or a parent (avatars, the wheel, reels, doors, the chandelier)
  const skip = new Set([...clickables, ...floors]); const groups = new Map(); let n = 0; scene.updateMatrixWorld(true);
  const isStatic = (o) => { for (let a = o.parent; a && a !== scene; a = a.parent) if (Object.keys(a.userData).length || !a.visible) return false; return true; };
  scene.traverse((o) => {
    if (!o.isMesh || o.type !== 'Mesh' || skip.has(o) || Object.keys(o.userData).length || Array.isArray(o.material) || !o.material.visible || o.material.transparent || !o.visible || o.children.length || !isStatic(o)) return;
    const g = o.geometry; if (!g.attributes.position || !g.attributes.normal || !g.attributes.uv) return;
    const c = new THREE.Vector3().setFromMatrixPosition(o.matrixWorld); const key = o.material.uuid + (o.castShadow ? 's' : '') + (o.receiveShadow ? 'r' : '') + '|' + Math.floor(c.x / 20) + ',' + Math.floor(c.z / 20) + ',' + Math.floor(c.y / 8);
    if (!groups.has(key)) groups.set(key, []); groups.get(key).push(o);
  });
  for (const list of groups.values()) {
    if (list.length < 2) continue;
    const geos = list.map((o) => { const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k); g.morphAttributes = {}; g.clearGroups(); g.applyMatrix4(o.matrixWorld); return g; });
    let merged = null; try { merged = mergeGeometries(geos, false); } catch { merged = null; } if (!merged) continue;
    const m = new THREE.Mesh(merged, list[0].material); m.castShadow = list[0].castShadow; m.receiveShadow = list[0].receiveShadow; m.matrixAutoUpdate = false; scene.add(m);
    list.forEach((o) => o.parent.remove(o)); geos.forEach((g) => g.dispose()); n += list.length;
  }
  return n;
}
function glow(x, y, z, s, parent = scene, op = .7) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glow, color: 0xffd9a8, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending })); sp.position.set(x, y, z); sp.scale.set(s, s, 1); parent.add(sp); return sp; }
function frame(x, z, ry) { const rx = Math.cos(ry), rz = -Math.sin(ry), ox = Math.sin(ry), oz = Math.cos(ry); return (u, v) => [x + rx * u + ox * v, z + rz * u + oz * v]; }
// instanced copies of the same small piece (chairs, seats, trees, lamps): one draw call each
const INST = new Map();
function inst(key, geo, mat, x, y, z, ry = 0, s = 1, sy, sz) { if (!INST.has(key)) INST.set(key, { geo, mat, list: [] }); INST.get(key).list.push([x, y, z, ry, s, sy == null ? s : sy, sz == null ? s : sz]); }
function flushInst() { const o = new THREE.Object3D(); INST.forEach((v) => { const im = new THREE.InstancedMesh(v.geo, v.mat, v.list.length); v.list.forEach((p, i) => { o.position.set(p[0], p[1], p[2]); o.rotation.set(0, p[3], 0); o.scale.set(p[4], p[5], p[6]); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.castShadow = im.receiveShadow = true; scene.add(im); }); INST.clear(); }

// ---------------------------------------------------------------- the floor plan
const WT = .4; const LIGHT_K = .22; // wall thickness
// floor levels: the stair landing, the upper floor (balcony, gallery, study, vault) and the roof terrace
const Y1 = 5.05, Y2 = 10.2, Y3 = 15.8;
const R = {
  hall: { x: 0, z: 0, w: 36, d: 30, h: 14, name: 'Grand Hall', sub: 'Paragi Palace' },
  board: { x: -9, z: -26, w: 18, d: 16, h: 8, name: 'The Boardroom', sub: 'Paragi HQ', district: 'hq' },
  studio: { x: 11, z: -28, w: 20, d: 20, h: 9, name: 'Screening Room', sub: 'Paragi Studio', district: 'studio' },
  trade: { x: 38, z: 0, w: 34, d: 26, h: 9, name: 'The Trading Den', sub: 'FIBY', district: 'fiby' },
  lounge: { x: -39, z: 0, w: 36, d: 26, h: 8, name: "The Smokers' Lounge", sub: 'Betting', district: 'betting' },
  // the upper floor, up the grand stair and along the balcony: built on top of the Boardroom and the Screening Room
  gallery: { x: 0, z: -18.5, w: 36, d: 7, h: 5, y: Y2, floor: 1, name: 'The Long Gallery', sub: 'Every business · wins and losses' },
  study: { x: -10, z: -29, w: 16, d: 14, h: 5, y: Y2, floor: 1, name: "The Owner's Study", sub: 'What needs you today' },
  ustair: { x: 0, z: -29, w: 4, d: 14, h: 7.6, y: Y2, floor: 1, name: 'The Roof Stair', sub: 'Up to the Observatory', windows: false },
  vault: { x: 10, z: -29, w: 16, d: 14, h: 5, y: Y2, floor: 1, name: 'The Vault', sub: 'Money in and out' },
  roof: { x: 0, z: -25.5, w: 36, d: 21, h: 9, y: Y3, floor: 2, name: 'The Observatory', sub: 'The whole business at a glance' },
};
const PASS = [
  { x0: -10.8, x1: -7.2, z0: -18, z1: -15, h: 4.6, to: 'board' }, { x0: 7.2, x1: 10.8, z0: -18, z1: -15, h: 4.6, to: 'studio' },
  { x0: 18, x1: 21, z0: -1.8, z1: 1.8, h: 4.6, to: 'trade' }, { x0: -21, x1: -18, z0: -1.8, z1: 1.8, h: 4.6, to: 'lounge' },
];

function walls(r, sides, matIn, matOut, trim) {
  const H = r.h, Y = r.y || 0;
  for (const [side, doors] of Object.entries(sides)) {
    const ns = side === 'n' || side === 's', a0 = ns ? r.x - r.w / 2 - WT / 2 : r.z - r.d / 2 + WT / 2, a1 = ns ? r.x + r.w / 2 + WT / 2 : r.z + r.d / 2 - WT / 2;
    const line = side === 'n' ? r.z - r.d / 2 : side === 's' ? r.z + r.d / 2 : side === 'w' ? r.x - r.w / 2 : r.x + r.w / 2;
    const inPos = side === 'n' || side === 'w'; // inside is the + side
    const seg = (b0, b1, y0, y1) => {
      const L = b1 - b0; if (L <= .01 || y1 - y0 <= .01) return; const c = (b0 + b1) / 2, hh = y1 - y0;
      const mats = ns ? [trim, trim, trim, trim, inPos ? matIn : matOut, inPos ? matOut : matIn] : [inPos ? matIn : matOut, inPos ? matOut : matIn, trim, trim, trim, trim];
      const g = ns ? worldUV(new THREE.BoxGeometry(L, hh, WT), L, hh, WT) : worldUV(new THREE.BoxGeometry(WT, hh, L), WT, hh, L);
      const m = new THREE.Mesh(g, mats); m.position.set(ns ? c : line, Y + (y0 + y1) / 2, ns ? line : c); m.castShadow = m.receiveShadow = true; scene.add(m);
    };
    const ds = (doors || []).slice().sort((p, q) => p.o - q.o); let cur = a0;
    for (const d of ds) { const y0 = d.y0 || 0; seg(cur, d.o - d.w / 2, 0, H); if (y0) seg(d.o - d.w / 2, d.o + d.w / 2, 0, y0); seg(d.o - d.w / 2, d.o + d.w / 2, y0 + d.h, H); cur = d.o + d.w / 2; if (!d.bare) doorFrame(side, line, d, inPos, Y + y0); }
    seg(cur, a1, 0, H);
    // windows on the outside, matching frosted light panels inside, and LED lines along the floor and the cornice
    const sgn = inPos ? 1 : -1;
    const at = (a, y, dIn, w2, h2, mat, out) => { const off = (WT / 2 + .02) * (out ? -sgn : sgn); const m = plane(w2, h2, mat, ns ? a : line + off, y, ns ? line + off : a, ns ? (out ? (inPos ? Math.PI : 0) : (inPos ? 0 : Math.PI)) : (out ? (inPos ? -Math.PI / 2 : Math.PI / 2) : (inPos ? Math.PI / 2 : -Math.PI / 2))); return m; };
    if (r.windows !== false && !(r.noWin || []).includes(side)) for (let a = a0 + 3; a < a1 - 2.5; a += r.win || 4.5) { if (ds.some((d) => Math.abs(a - d.o) < d.w / 2 + 1.4) || (r.winSkip && r.winSkip(side, a))) continue; at(a, Y + H * .5, 0, 1.3, H * .58, M.window, true); if (r.innerWin) at(a, Y + H * .5, 0, 1.1, H * .55, r.innerWin, false); winFrame(ns ? a : line - sgn * (WT / 2), ns ? line - sgn * (WT / 2) : a, ns ? (sgn > 0 ? Math.PI : 0) : (sgn > 0 ? -Math.PI / 2 : Math.PI / 2), Y + H * .5, 1.3, H * .58); }
    const L = a1 - a0, mid = (a0 + a1) / 2, off = (WT / 2 + .03) * sgn;
    if (r.cove !== false) { box(ns ? L - .2 : .05, .05, ns ? .05 : L - .2, M.led, ns ? mid : line + off, Y + H - .35, ns ? line + off : mid); box(ns ? L - .2 : .05, .03, ns ? .03 : L - .2, M.ledSoft, ns ? mid : line + off, Y + .06, ns ? line + off : mid); }
  }
}
const GW = { jamb: new THREE.BoxGeometry(.12, 1, .16), head: new THREE.BoxGeometry(1, .14, .18), sill: new THREE.BoxGeometry(1, .1, .34), mull: new THREE.BoxGeometry(.035, 1, .05), tran: new THREE.BoxGeometry(1, .035, .05), keys: new THREE.BoxGeometry(.3, .32, .12) };
function winFrame(x, z, ry, cy, w, h) {
  // an outside window: stone surround, gold mullions, a deep sill and a keystone, set proud of the wall (local +z is out)
  const P = frame(x, z, ry); const at2 = (key, geo, mat, u, y, v, sx, sy) => { const [px, pz] = P(u, v); inst(key, geo, mat, px, y, pz, ry, sx, sy, 1); };
  at2('wjamb', GW.jamb, M.stone, -w / 2 - .06, cy, .08, 1, h + .2); at2('wjamb', GW.jamb, M.stone, w / 2 + .06, cy, .08, 1, h + .2);
  at2('whead', GW.head, M.stone, 0, cy + h / 2 + .13, .09, w + .5, 1); at2('wsill', GW.sill, M.stone, 0, cy - h / 2 - .1, .14, w + .5, 1);
  at2('wkey', GW.keys, M.gold, 0, cy + h / 2 + .22, .12, 1, 1);
  at2('wmull', GW.mull, M.gold, 0, cy, .03, 1, h); [-.25, .25].forEach((f) => at2('wtran', GW.tran, M.gold, 0, cy + h * f, .03, w, 1));
}
function doorLeaf(hx, hz, dirX, dirZ, w, h, base = 0) {
  // one door leaf: bronze-framed glass, opened back on its hinge
  const g = new THREE.Group(); g.position.set(hx, base, hz); g.rotation.y = Math.atan2(-dirZ, dirX); scene.add(g);
  box(w - .12, h - .2, .03, M.glass, w / 2, h / 2, 0, g).castShadow = false;
  box(.07, h, .07, M.gold, .035, h / 2, 0, g); box(.07, h, .07, M.gold, w - .035, h / 2, 0, g); box(w, .09, .07, M.gold, w / 2, h - .045, 0, g); box(w, .22, .07, M.gold, w / 2, .11, 0, g); box(w, .03, .05, M.gold, w / 2, h * .48, 0, g);
  const bar = cyl(.018, .018, 1.1, M.chrome, w - .2, 1.15, .09, 12, g); cyl(.018, .018, 1.1, M.chrome, w - .2, 1.15, -.09, 12, g);
}
function doorFrame(side, line, d, inPos, base = 0) {
  const ns = side === 'n' || side === 's', t = WT + .16, f = .16;
  const jamb = (a) => box(ns ? f : t, d.h, ns ? t : f, M.gold, ns ? a : line, base + d.h / 2, ns ? line : a);
  jamb(d.o - d.w / 2 - f / 2); jamb(d.o + d.w / 2 + f / 2); box(ns ? d.w + f * 2 : t, f, ns ? t : d.w + f * 2, M.gold, ns ? d.o : line, base + d.h + f / 2, ns ? line : d.o);
  box(ns ? d.w : .04, .04, ns ? .04 : d.w, M.led, ns ? d.o : line, base + d.h - .06, ns ? line : d.o);
  if (d.open === false) return;
  // double doors, swung open into the room
  const sg2 = inPos ? 1 : -1, open = 1.75; [-1, 1].forEach((e) => { const ha = d.o + e * d.w / 2; const cx = -e, cl = Math.cos(open), sn = Math.sin(open); // closed direction points to the door centre
    const dirA = ns ? [cx * cl, sg2 * sn] : [sg2 * sn, cx * cl]; const hx = ns ? ha : line + sg2 * (WT / 2 + .02), hz = ns ? line + sg2 * (WT / 2 + .02) : ha; doorLeaf(hx, hz, dirA[0], dirA[1], d.w / 2 - .02, d.h - .05, base); });
}
function ceiling(r, mat, ledGrid) { const Y = r.y || 0; const g = new THREE.PlaneGeometry(r.w, r.d); const m = new THREE.Mesh(g, mat); m.rotation.x = Math.PI / 2; m.position.set(r.x, Y + r.h - .02, r.z); scene.add(m); if (r.slab !== false) box(r.w + WT + .8, .6, r.d + WT + .8, M.stone, r.x, Y + r.h + .32, r.z); if (r.trim !== false) roofTrim(r); return m; }
function roofTrim(r) { const y = (r.y || 0) + r.h + .62, w = r.w + WT + .8, d = r.d + WT + .8; box(w, .06, .06, M.led, r.x, y, r.z - d / 2); box(w, .06, .06, M.led, r.x, y, r.z + d / 2); box(.06, .06, d, M.led, r.x - w / 2, y, r.z); box(.06, .06, d, M.led, r.x + w / 2, y, r.z); box(w + .1, .14, .14, M.gold, r.x, y - .12, r.z + d / 2); }
function passage(p, mat) {
  const w = p.x1 - p.x0, d = p.z1 - p.z0, cx = (p.x0 + p.x1) / 2, cz = (p.z0 + p.z1) / 2; floorPlane(w, d + .5, M.blackMarble, cx, .005, cz);
  const ns = d > w; // runs north-south
  if (ns) { box(WT, p.h, d, mat, p.x0 - WT / 2, p.h / 2, cz); box(WT, p.h, d, mat, p.x1 + WT / 2, p.h / 2, cz); box(.04, .04, d, M.led, p.x0 + .05, p.h - .1, cz); box(.04, .04, d, M.led, p.x1 - .05, p.h - .1, cz); }
  else { box(w, p.h, WT, mat, cx, p.h / 2, p.z0 - WT / 2); box(w, p.h, WT, mat, cx, p.h / 2, p.z1 + WT / 2); box(w, .04, .04, M.led, cx, p.h - .1, p.z0 + .05); box(w, .04, .04, M.led, cx, p.h - .1, p.z1 - .05); }
  box(w + WT * 2, .4, d, M.stone, cx, p.h + .2, cz); const c = plane(w, d, M.ceilDark, cx, p.h - .01, cz, 0, Math.PI / 2);
}

// ---------------------------------------------------------------- the P crest (the Paragi mark as a solid gold relief)
// the real Paragi mark: three rising bars, the tallest becoming the stem of a P (traced from the logo, 221x240 px)
function pShape(s) {
  const k = 2 / 240 * s, X = (x) => (x - 113) * k, Y = (y) => (120 - y) * k;
  const poly = (pts) => { const sh = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? sh.lineTo(X(x), Y(y)) : sh.moveTo(X(x), Y(y)))); sh.closePath(); return sh; };
  const bars = [poly([[22, 100], [46, 93], [46, 226], [22, 233]]), poly([[57, 56], [81, 49], [81, 213], [57, 220]]), poly([[91, 30], [114, 30], [114, 199], [91, 206]])];
  const bowl = new THREE.Shape(); bowl.moveTo(X(91), Y(5)); bowl.lineTo(X(148), Y(5)); bowl.bezierCurveTo(X(222), Y(5), X(222), Y(142), X(150), Y(142)); bowl.lineTo(X(114), Y(153)); bowl.lineTo(X(114), Y(124));
  bowl.lineTo(X(146), Y(115)); bowl.bezierCurveTo(X(188), Y(112), X(188), Y(33), X(146), Y(33)); bowl.lineTo(X(91), Y(33)); bowl.closePath();
  return [...bars, bowl];
}
function crest(x, y, z, s, ry, parent = scene) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; parent.add(g);
  const p = new THREE.Mesh(new THREE.ExtrudeGeometry(pShape(s * 1.05), { depth: .14 * s, bevelEnabled: true, bevelThickness: .025 * s, bevelSize: .018 * s, bevelSegments: 3, curveSegments: 24 }), M.logo); p.castShadow = true; g.add(p);
  const hex = new THREE.Mesh(new THREE.TorusGeometry(1.45 * s, .045 * s, 8, 6), M.gold); hex.rotation.z = Math.PI / 6; g.add(hex);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.62 * s, .02 * s, 6, 6), M.led); ring.rotation.z = Math.PI / 6; g.add(ring);
  const back = new THREE.Mesh(new THREE.CircleGeometry(1.75 * s, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(1, .75, .45).multiplyScalar(.35), transparent: true, opacity: .55 })); back.rotation.z = Math.PI / 6; back.position.z = -.04; g.add(back);
  return g;
}
function textPlane(c, w, h, x, y, z, ry, basic = true, parent = scene) { const t = tex(c); const mat = basic ? new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false }) : new THREE.MeshStandardMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .9, roughness: .3 }); const m = plane(w, h, mat, x, y, z, ry, 0, parent); m.userData.tex = t; return m; }

// ---------------------------------------------------------------- rooms
const MIRRORS = []; const MEET = {};
function mirror(r, mat, op) {
  if (!HIGH) return; if (!QL.mirrors) return; const k = Math.min(devicePixelRatio, 1.5) * .6;
  const m = new Reflector(new THREE.PlaneGeometry(r.w, r.d), { textureWidth: innerWidth * k, textureHeight: innerHeight * k, color: 0x9a9a9a, clipBias: .003 });
  m.rotation.x = -Math.PI / 2; m.position.set(r.x, -.004, r.z); m.userData.room = r; scene.add(m); MIRRORS.push(m);
  const fm = mat.clone(); fm.transparent = true; fm.opacity = op; fm.depthWrite = true; return fm;
}
function buildHall() {
  const r = R.hall; r.innerWin = M.ledSoft; r.win = 4.5;
  floorPlane(r.w, r.d, mirror(r, M.floorMarble, .8) || M.floorMarble, r.x, 0, r.z);
  // medallion: a gold P set into the floor, inside a black marble disc
  const disc = new THREE.Mesh(new THREE.CircleGeometry(4.2, 64), M.blackMarble); disc.rotation.x = -Math.PI / 2; disc.position.set(0, .01, 2); scene.add(disc);
  const ring = new THREE.Mesh(new THREE.RingGeometry(4.2, 4.42, 64), M.gold); ring.rotation.x = -Math.PI / 2; ring.position.set(0, .012, 2); scene.add(ring);
  const ringL = new THREE.Mesh(new THREE.RingGeometry(4.5, 4.54, 64), M.led); ringL.rotation.x = -Math.PI / 2; ringL.position.set(0, .013, 2); scene.add(ringL);
  const pm = new THREE.Mesh(new THREE.ShapeGeometry(pShape(1.9), 24), M.logo); pm.rotation.x = -Math.PI / 2; pm.position.set(0, .015, 2); scene.add(pm);
  // runner from the doors to the stairs
  [[10.6, 4.2], [-5, 2.6]].forEach(([zc, len]) => { box(3.2, .02, len, M.black, 0, .01, zc); box(.05, .025, len, M.led, -1.62, .012, zc); box(.05, .025, len, M.led, 1.62, .012, zc); }); box(3.2, .02, 7, M.black, 0, .011, 10.2);
  r.noWin = ['n']; r.winSkip = (side, a) => (side === 'e' || side === 'w') && a < -2;
  walls(r, { n: [{ o: -9, w: 3.6, h: 4.6 }, { o: 9, w: 3.6, h: 4.6 }, { o: -15, w: 2.4, h: 3, y0: Y2 }, { o: 15, w: 2.4, h: 3, y0: Y2 }], s: [{ o: 0, w: 5, h: 8 }], e: [{ o: 0, w: 3.6, h: 4.6 }], w: [{ o: 0, w: 3.6, h: 4.6 }] }, M.ivory, M.stone, M.stone);
  // pilasters: fluted ivory with gold capitals and a light line up the middle
  const shaftH = r.h - 1.5, pil = new THREE.CylinderGeometry(.36, .4, shaftH, 64, 24); { const ps = pil.attributes.position; for (let i = 0; i < ps.count; i++) { const x = ps.getX(i), z = ps.getZ(i), a = Math.atan2(z, x), rr = Math.hypot(x, z); if (rr < .01) continue; const k = 1 - .045 * Math.max(0, Math.cos(a * 20)) ** 2; ps.setX(i, x * k); ps.setZ(i, z * k); } pil.computeVertexNormals(); }
  const lp = (pts) => new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(a, b)), 48);
  const capG = lp([[.0, 0], [.42, 0], [.46, .06], [.44, .12], [.5, .2], [.62, .38], [.66, .46], [.66, .58], [0, .58]]), baseG = lp([[0, 0], [.62, 0], [.62, .14], [.56, .2], [.52, .3], [.46, .36], [.42, .46], [0, .46]]), ledg = new THREE.CylinderGeometry(.03, .03, shaftH - .6, 8), cap = new THREE.BoxGeometry(1.5, .2, 1.5);
  const pils = []; for (let x = -15.75; x <= 15.8; x += 4.5) { if (Math.abs(x) > 4) continue; pils.push([x, -r.d / 2 + .38, 0]); } for (let x = -15.75; x <= 15.8; x += 4.5) { if (Math.abs(x) < 3.5) continue; pils.push([x, r.d / 2 - .38, Math.PI]); }
  for (let z = -12; z <= 12.1; z += 4.5) { if (Math.abs(z) < 2.6) continue; pils.push([-r.w / 2 + .38, z, Math.PI / 2]); pils.push([r.w / 2 - .38, z, -Math.PI / 2]); }
  pils.forEach(([x0, z0, ry]) => { const dx = Math.sin(ry) * .48, dz = Math.cos(ry) * .48, x = x0 + dx - Math.sin(ry) * .38, z = z0 + dz - Math.cos(ry) * .38; inst('pil', pil, M.white, x, .46 + shaftH / 2, z, ry); inst('capL', capG, M.gold, x, .46 + shaftH, z, ry); inst('baseL', baseG, M.gold, x, 0, z, ry); inst('abac', cap, M.white, x, r.h - .3, z, ry); inst('pled', ledg, M.led, x0 + Math.sin(ry) * .02, r.h / 2, z0 + Math.cos(ry) * .02, ry); });
  // ceiling with an oculus under a glass dome
  const sh = new THREE.Shape(); sh.moveTo(-r.w / 2, -r.d / 2); sh.lineTo(r.w / 2, -r.d / 2); sh.lineTo(r.w / 2, r.d / 2); sh.lineTo(-r.w / 2, r.d / 2); const hole = new THREE.Path(); hole.absarc(0, -2, 7, 0, Math.PI * 2, true); sh.holes.push(hole);
  const cg = new THREE.Mesh(new THREE.ShapeGeometry(sh, 48), M.ceiling); cg.rotation.x = Math.PI / 2; cg.position.set(0, r.h - .02, 0); scene.add(cg);
  const slab = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .7, bevelEnabled: false, curveSegments: 48 }), M.stone); slab.rotation.x = -Math.PI / 2; slab.position.set(0, r.h + .02, 0); scene.add(slab); roofTrim(r);
  // coffers between the oculus and the walls
  const cof = new THREE.BoxGeometry(2.6, .25, 2.6); for (let x = -15; x <= 15; x += 3.4) for (let z = -12.6; z <= 12.6; z += 3.4) { if (Math.hypot(x, z + 2) < 8.6) continue; inst('cof', cof, M.white, x, r.h - .14, z); inst('cofl', new THREE.BoxGeometry(2.0, .02, 2.0), M.ledSoft, x, r.h - .27, z, 0, 1); }
  const oc = new THREE.Mesh(new THREE.TorusGeometry(7, .16, 10, 96), M.gold); oc.rotation.x = Math.PI / 2; oc.position.set(0, r.h - .05, -2); scene.add(oc);
  const ocl = new THREE.Mesh(new THREE.TorusGeometry(7.25, .04, 6, 96), M.led); ocl.rotation.x = Math.PI / 2; ocl.position.set(0, r.h - .12, -2); scene.add(ocl);
  // dome: glass with gold ribs and a lantern
  const dome = new THREE.Mesh(new THREE.SphereGeometry(7.4, 48, 20, 0, Math.PI * 2, 0, Math.PI / 2), M.glass); dome.position.set(0, r.h + .7, -2); scene.add(dome);
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; const rib = new THREE.Mesh(new THREE.TorusGeometry(7.4, .07, 6, 40, Math.PI / 2), M.gold); rib.position.set(0, r.h + .7, -2); rib.rotation.set(0, a, Math.PI / 2, 'YXZ'); rib.rotation.order = 'YXZ'; scene.add(rib); }
  for (let k = 1; k < 4; k++) { const ph = k / 4 * Math.PI / 2, rr = 7.4 * Math.cos(ph); const hr = new THREE.Mesh(new THREE.TorusGeometry(rr, .05, 6, 64), k === 1 ? M.led : M.gold); hr.rotation.x = Math.PI / 2; hr.position.set(0, r.h + .7 + 7.4 * Math.sin(ph), -2); scene.add(hr); }
  cyl(.9, 1.1, 1.6, M.gold, 0, r.h + 8.6, -2, 8); cyl(.05, .05, 2.6, M.gold, 0, r.h + 10.4, -2, 6);
  // chandelier: tiers of light rods under gold rings, turning slowly
  const ch = new THREE.Group(); ch.userData.dyn = 1; ch.position.set(0, r.h + 3, -2); scene.add(ch);
  const rod = new THREE.CylinderGeometry(.035, .035, 1, 6);
  [[3.4, 7.2, 46], [2.5, 6.0, 34], [1.6, 4.9, 24], [.8, 3.9, 12]].forEach(([rad, y, n], ti) => { const rg = new THREE.Mesh(new THREE.TorusGeometry(rad, .06, 8, 64), M.gold); rg.rotation.x = Math.PI / 2; rg.position.y = y - r.h - 3 + 1.2; ch.add(rg); const im = new THREE.InstancedMesh(rod, M.crystal, n); const o = new THREE.Object3D(); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, len = 1.2 + (i % 3) * .5 + ti * .2; o.position.set(Math.cos(a) * rad, rg.position.y - len / 2, Math.sin(a) * rad); o.scale.set(1, len, 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); } ch.add(im); });
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 6, 8), M.gold); stem.position.y = 1.8; ch.add(stem); glow(0, -1.3, 0, 7, ch, .55);
  anim.push((t) => { ch.rotation.y = t * .05; });
  const shaftT = tex(canvas(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,236,200,.0)'); gr.addColorStop(.15, 'rgba(255,236,200,.55)'); gr.addColorStop(1, 'rgba(255,220,170,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const gx = g.createLinearGradient(0, 0, w, 0); gx.addColorStop(0, 'rgba(0,0,0,1)'); gx.addColorStop(.5, 'rgba(0,0,0,0)'); gx.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = gx; g.fillRect(0, 0, w, h); }));
  const shaftM = new THREE.MeshBasicMaterial({ map: shaftT, transparent: true, opacity: .16, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
  for (let i = 0; i < 7; i++) { const sh2 = new THREE.Mesh(new THREE.PlaneGeometry(2.4 + rnd() * 2, 16), shaftM); const a = i / 7 * Math.PI; sh2.position.set(Math.cos(a) * 2.2 - 1.5, r.h - 6.5, -2 + Math.sin(a) * 2.2 + 3); sh2.rotation.set(-.28, a, .2 - rnd() * .4, 'YXZ'); scene.add(sh2); }
  { const n = 260, g2 = new THREE.BufferGeometry(), pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { pos[i * 3] = (rnd() - .5) * 30; pos[i * 3 + 1] = rnd() * 12; pos[i * 3 + 2] = (rnd() - .5) * 26; } g2.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const dust = new THREE.Points(g2, new THREE.PointsMaterial({ map: T.glow, size: .07, transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xffe2b8 })); scene.add(dust); anim.push((t) => { dust.rotation.y = t * .008; dust.position.y = Math.sin(t * .2) * .2; }); }
  light(0, 9.5, -2, 0xffdcb0, 260, 46); light(-12, 6, 8, 0xffd2a0, 60, 22); light(12, 6, 8, 0xffd2a0, 60, 22); light(0, 6, -11, 0xffd2a0, 70, 22);
  // the grand stair to a landing under the crest, glass balustrade with gold rails
  const steps = 12; for (let i = 0; i < steps; i++) { const z = -6.5 - i * .52; box(7 - i * .05, .42, .54, M.blackMarble, 0, .21 + i * .42, z); box(7 - i * .05, .02, .04, M.led, 0, .43 + i * .42, z + .26); }
  box(12, 5.05, 2.6, M.blackMarble, 0, 2.52, -13.7); box(12, .04, .04, M.led, 0, 5.07, -12.4);
  [-3.6, 3.6].forEach((x) => { const len = 6.6, mid = -9.4; const gp = box(.04, 1, len, M.glass, x, 3.1, mid); gp.rotation.x = -Math.atan2(5, 6.3); const rail = box(.08, .08, len + .4, M.gold, x, 3.65, mid); rail.rotation.x = gp.rotation.x; });
  [-1, 1].forEach((sg) => rail([sg * 3.62, Y1, -12.42], [sg * 6, Y1, -12.42]));
  crest(0, 8.1, -14.72, 1.35, 0); glow(0, 8.1, -14.6, 7, scene, .3); buildGrandStair();
  // twin sculpted trees in gold planters, benches, and lit floor uplights
  [[-14, 11], [14, 11], [-14, -11], [14, -11]].forEach(([x, z]) => { cyl(.9, .7, 1.1, M.gold, x, .55, z, 24); cyl(.08, .1, 2, M.trunk, x, 2, z, 8); for (let k = 0; k < 6; k++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(.8 + rnd() * .3, 3), M.leaf); m.position.set(x + (rnd() - .5) * 1.1, 3.2 + rnd() * 1.1, z + (rnd() - .5) * 1.1); m.castShadow = true; scene.add(m); } box(.9, .03, .9, M.led, x, 1.1, z); });
  [[-8, 9], [8, 9]].forEach(([x, z]) => { rbox(3, .45, .9, .1, M.blackLeather, x, .5, z); box(3, .25, .9, M.gold, x, .15, z); });
  // directory: a lit glass sign by the doors, listing the rooms
  const dir = canvas(640, 900, (g, w, h) => { g.fillStyle = 'rgba(8,8,10,.85)'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9a25a'; g.lineWidth = 4; g.strokeRect(12, 12, w - 24, h - 24); g.textAlign = 'center'; g.fillStyle = '#f3dfb0'; g.font = `500 54px ${SERIF}`; g.fillText('PARAGI', w / 2, 100); g.font = `500 24px ${MONO}`; g.fillStyle = 'rgba(233,225,210,.7)'; g.fillText('PALACE DIRECTORY', w / 2, 140); g.textAlign = 'left'; const rows = [['North west', 'The Boardroom', 'Paragi HQ'], ['North east', 'Screening Room', 'Studio'], ['East wing', 'The Trading Den', 'FIBY'], ['West wing', "Smokers' Lounge", 'Betting'], ['Up the stairs', 'Gallery · Study · Vault', 'Wins · what needs you · money'], ['The roof', 'The Observatory', 'The whole business'], ['Grounds', 'The Villages', 'Webly · Fiverr']]; rows.forEach((rw, i) => { const y = 210 + i * 98; g.fillStyle = 'rgba(201,162,90,.9)'; g.font = `500 22px ${MONO}`; g.fillText(rw[0].toUpperCase(), 60, y); g.fillStyle = '#f4efe6'; g.font = `500 40px ${SERIF}`; g.fillText(rw[1], 60, y + 46); g.fillStyle = 'rgba(233,237,245,.7)'; g.font = `400 24px ${SANS}`; g.fillText(rw[2], 60, y + 80); }); });
  const dirG = new THREE.Group(); dirG.position.set(5.2, 0, 11.5); dirG.rotation.y = -.5; scene.add(dirG); box(.12, 3.6, .12, M.gold, -.95, 1.8, 0, dirG); box(.12, 3.6, .12, M.gold, .95, 1.8, 0, dirG); textPlane(dir, 1.8, 2.5, 0, 2.2, .02, 0, true, dirG); box(2.1, .1, .3, M.black, 0, .05, 0, dirG);
  // plaques over the four inner doors
  [['board', -9, 5.4, -14.77, 0], ['studio', 9, 5.4, -14.77, 0], ['trade', 17.77, 5.4, 0, -Math.PI / 2], ['lounge', -17.77, 5.4, 0, Math.PI / 2]].forEach(([k, x, y, z, ry]) => { const rr = R[k]; const m = textPlane(plaqueCanvas(rr.name.replace("The ", '').toUpperCase(), rr.sub.toUpperCase(), rr.badge), 3.6, .9, x, y, z, ry); m.userData.go = k; clickables.push(m); rr.plaque = m; });
}

// ---------------------------------------------------------------- the grand stair, the balconies and the upper floor
// a sloped glass balustrade with a gold handrail between two points [x, y, z] (y = floor height)
function bar(a, b, r, mat, parent = scene) { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = new THREE.Vector3().subVectors(B, A), L = d.length(); const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 10), mat); m.position.copy(A).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); m.castShadow = true; parent.add(m); return m; }
function rail(a, b, h = 1.05) {
  const g = new THREE.BufferGeometry(); const v = [a[0], a[1] + .1, a[2], b[0], b[1] + .1, b[2], b[0], b[1] + h - .06, b[2], a[0], a[1] + h - .06, a[2]];
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals(); const gl2 = new THREE.Mesh(g, M.glass); scene.add(gl2);
  const up = (p, k) => [p[0], p[1] + k, p[2]];
  bar(up(a, h), up(b, h), .045, M.gold); bar(up(a, h - .07), up(b, h - .07), .012, M.led); bar(up(a, .06), up(b, .06), .03, M.gold);
  const L = Math.hypot(b[0] - a[0], b[2] - a[2]), n = Math.max(1, Math.round(L / 1.6)); for (let i = 0; i <= n; i++) { const t = i / n, p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; bar(up(p, .06), up(p, h), .022, M.gold); }
}
function buildGrandStair() {
  // two return flights climb from the landing along the north wall, east and west, up to the balcony
  const n = 12, run = .52, rise = (Y2 - Y1) / n, ang = Math.atan2(Y2 - Y1, n * run), len = Math.hypot(Y2 - Y1, n * run);
  [-1, 1].forEach((sg) => {
    for (let i = 0; i < n; i++) { const x = sg * (6 + run * (i + .5)), top = Y1 + rise * (i + 1); box(run + .02, .44, 2.4, M.blackMarble, x, top - .22, -13.7); box(.04, .02, 2.4, M.led, sg * (6 + run * i + .03), top + .005, -13.7); }
    const st = box(len, .5, 2.4, M.blackMarble, sg * (6 + n * run / 2), (Y1 + Y2) / 2 - .62, -13.7); st.rotation.z = sg * ang;
    const sl = box(len, .03, .03, M.led, sg * (6 + n * run / 2), (Y1 + Y2) / 2 - .9, -12.52); sl.rotation.z = sg * ang;
    rail([sg * 6, Y1, -12.5], [sg * 12.24, Y2, -12.5]);
    // the balcony: along the north wall and down the side wall, marble deck, gold fascia, light under the edge
    const deck = (x0, x1, z0, z1) => { const w = Math.abs(x1 - x0), d = Math.abs(z1 - z0), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2; const b = box(w, .5, d, M.blackMarble, cx, Y2 - .25, cz); floors.push(b); return b; };
    deck(sg * 12.24, sg * 18, -15, -12.2); deck(sg * 15.2, sg * 18, -12.2, -3.1);
    box(.06, .14, 9.1, M.gold, sg * 15.18, Y2 - .45, -7.65); box(.03, .03, 9.1, M.led, sg * 15.16, Y2 - .55, -7.65); box(2.9, .14, .06, M.gold, sg * 16.6, Y2 - .45, -3.08); box(3, .14, .06, M.gold, sg * 13.72, Y2 - .45, -12.18); box(3, .03, .03, M.led, sg * 13.72, Y2 - .55, -12.16);
    for (let z = -11; z <= -4; z += 3.5) { box(.3, 1.1, .5, M.gold, sg * 17.65, Y2 - .9, z); glow(sg * 16.6, Y2 - .6, z, 1.2, scene, .45); }
    rail([sg * 12.24, Y2, -12.2], [sg * 15.2, Y2, -12.2]); rail([sg * 15.2, Y2, -12.2], [sg * 15.2, Y2, -3.1]); rail([sg * 15.2, Y2, -3.1], [sg * 17.8, Y2, -3.1]);
    const pl = textPlane(plaqueCanvas('THE LONG GALLERY', 'UPPER FLOOR'), 2.8, .7, sg * 15, Y2 + 3.55, -14.77, 0); pl.userData.go = 'gallery'; clickables.push(pl);
  });
  light(0, Y1 + 4.5, -11, 0xffdcb0, 70, 18);
}

const UPPER = {};
function districtStats(ps) { const n = (s2) => ps.filter((p) => p.status === s2).length; return { all: ps.length, needs: n('needs'), run: n('run'), build: n('build'), wins: ps.filter((p) => p.best), waits: ps.filter((p) => p.status === 'needs' || p.wait) }; }
// a portrait of one business for the Long Gallery: how it stands, its wins and what is blocked
function portraitCanvas(d, ps, roomName) {
  const s0 = districtStats(ps);
  return canvas(1024, 760, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#13151b'); gr.addColorStop(1, '#07080b'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(201,162,90,.5)'; g.lineWidth = 2; g.strokeRect(22, 22, w - 44, h - 44);
    g.fillStyle = '#f3dfb0'; g.font = `500 70px ${SERIF}`; g.fillText(d.name.toUpperCase(), 56, 112); g.fillStyle = 'rgba(201,162,90,.9)'; g.font = `500 24px ${MONO}`; g.fillText((roomName || '').toUpperCase() + ' · TAP TO GO THERE', 58, 150);
    const cells = [[s0.needs, 'NEED YOU', '#ff8a8a'], [s0.run, 'RUNNING', '#7fe0b4'], [s0.build, 'TESTING', '#f1cd86'], [s0.all, 'PROJECTS', '#c9d2e0']];
    cells.forEach(([v, l, c], i) => { const x = 56 + i * 232; g.fillStyle = 'rgba(255,255,255,.04)'; g.fillRect(x, 182, 210, 118); g.fillStyle = c; g.font = `600 58px ${SANS}`; g.fillText(String(v), x + 20, 252); g.font = `500 19px ${MONO}`; g.fillStyle = 'rgba(233,237,245,.7)'; g.fillText(l, x + 22, 284); });
    let y = 356; g.font = `500 22px ${MONO}`; g.fillStyle = '#7fe0b4'; g.fillText('WINS', 56, y); y += 38; g.font = `400 26px ${SANS}`; g.fillStyle = '#e9ecf2';
    if (!s0.wins.length) { g.fillStyle = 'rgba(233,237,245,.5)'; g.fillText('No wins logged yet.', 56, y); y += 36; } s0.wins.slice(0, 2).forEach((p) => { g.fillStyle = '#e9ecf2'; y = wrap(g, p.name + ': ' + p.best, 56, y, w - 112, 32, 2) + 6; });
    y = Math.max(y + 12, 540); g.font = `500 22px ${MONO}`; g.fillStyle = '#ff8a8a'; g.fillText('NEEDS YOU OR BLOCKED', 56, y); y += 38; g.font = `400 26px ${SANS}`;
    if (!s0.waits.length) { g.fillStyle = 'rgba(233,237,245,.5)'; g.fillText('Nothing waiting on you.', 56, y); } s0.waits.slice(0, 2).forEach((p) => { g.fillStyle = '#e9ecf2'; y = wrap(g, p.name + ': ' + (p.wait || p.next || 'needs a look'), 56, y, w - 112, 32, 2) + 6; });
  });
}
function weekCanvas(pr) {
  return canvas(1600, 640, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#15130f'); gr.addColorStop(1, '#08070a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9a25a'; g.lineWidth = 4; g.strokeRect(10, 10, w - 20, h - 20);
    g.textAlign = 'center'; g.fillStyle = '#f3dfb0'; g.font = `500 64px ${SERIF}`; g.fillText('WINS AND LOSSES', w / 2, 96); g.fillStyle = 'rgba(233,225,210,.7)'; g.font = `500 24px ${MONO}`;
    g.fillText(DATA ? 'FROM THE SNAPSHOT OF ' + hhmm(DATA.snapshot).toUpperCase() + (DATA.stale ? ' · MAY BE OUT OF DATE' : '') : 'NO DATA LOADED', w / 2, 136); g.textAlign = 'left';
    const col = (x, title, c, list, txt) => { g.fillStyle = c; g.font = `500 26px ${MONO}`; g.fillText(title, x, 200); let y = 250; if (!list.length) { g.fillStyle = 'rgba(233,237,245,.5)'; g.font = `400 28px ${SANS}`; g.fillText('Nothing to show.', x, y); } list.slice(0, 5).forEach((p) => { g.fillStyle = c; g.beginPath(); g.arc(x + 8, y - 9, 7, 0, 7); g.fill(); g.fillStyle = '#f4efe6'; g.font = `600 28px ${SANS}`; g.fillText(p.name, x + 26, y); g.font = `400 24px ${SANS}`; g.fillStyle = 'rgba(233,237,245,.72)'; wrap(g, txt(p), x + 26, y + 32, 660, 28, 1); y += 76; }); };
    col(70, 'WINS', '#7fe0b4', pr.filter((p) => p.best), (p) => p.best);
    col(830, 'LOSSES · NEEDS YOU · BLOCKED', '#ff8a8a', pr.filter((p) => p.status === 'needs' || p.wait).sort((a, b) => (b.status === 'needs') - (a.status === 'needs')), (p) => p.wait || p.next || 'Needs a look');
  });
}
function goldFrame(x, y, z, w, h, ry) {
  // a deep gold frame with a black matte, set on the wall facing ry
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; scene.add(g); const t = .14;
  box(w + .3, h + .3, .05, M.black, 0, 0, -.03, g); [[0, h / 2 + t / 2, w + t * 2, t], [0, -h / 2 - t / 2, w + t * 2, t]].forEach(([u, v, a, b]) => box(a, b, .12, M.gold, u, v, .03, g)); [[-w / 2 - t / 2], [w / 2 + t / 2]].forEach(([u]) => box(t, h, .12, M.gold, u, 0, .03, g));
  box(w * .5, .05, .07, M.brass, 0, h / 2 + .32, .22, g); box(w * .46, .015, .02, M.ledWhite, 0, h / 2 + .3, .25, g); glow(0, h / 2 + .1, .3, w * .9, g, .16);
  return g;
}
const DUSKWIN = {};
function upperAssets() {
  T.silk = tex(canvas(512, 512, (g, w, h) => { g.fillStyle = '#17191f'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(201,162,90,.13)'; g.lineWidth = 2; for (let y = 0; y < h; y += 128) for (let x = 0; x < w; x += 128) { const o = (y / 128) % 2 ? 64 : 0; g.beginPath(); g.ellipse(x + o + 64, y + 64, 26, 48, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x + o + 64, y + 10); g.lineTo(x + o + 64, y + 118); g.stroke(); } noise(g, w, h, 7000, .05); }), 1.4);
  T.steel = tex(canvas(512, 512, (g, w, h) => { g.fillStyle = '#2a2d33'; g.fillRect(0, 0, w, h); for (let k = 0; k < 900; k++) { g.strokeStyle = `rgba(${rnd() > .5 ? '255,255,255' : '0,0,0'},${.03 + rnd() * .05})`; g.beginPath(); const y = rnd() * h; g.moveTo(0, y); g.lineTo(w, y + (rnd() - .5) * 4); g.stroke(); } g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 4; g.strokeRect(0, 0, w, h); g.fillStyle = 'rgba(201,162,90,.5)'; [[18, 18], [w - 18, 18], [18, h - 18], [w - 18, h - 18]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); }); }), 1.6);
  T.books = tex(canvas(1024, 256, (g, w, h) => { g.fillStyle = '#0b0806'; g.fillRect(0, 0, w, h); let x = 6; const cols = ['#4a1a14', '#1d2a3a', '#2a3a22', '#3a2a14', '#141414', '#5a4020', '#30202e', '#6a5a40']; while (x < w - 10) { const bw = 14 + rnd() * 22, bh = h * (.62 + rnd() * .34); g.fillStyle = cols[Math.floor(rnd() * cols.length)]; g.fillRect(x, h - bh, bw, bh); g.fillStyle = 'rgba(201,162,90,.7)'; g.fillRect(x + 2, h - bh + 14, bw - 4, 3); g.fillRect(x + 2, h - 26, bw - 4, 3); g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(x, h - bh, 3, bh); x += bw + 1 + (rnd() < .08 ? 18 : 0); } }));
  T.dusk = tex(canvas(256, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0d1424'); gr.addColorStop(.55, '#3a2a3a'); gr.addColorStop(.8, '#a8643a'); gr.addColorStop(1, '#2a1a12'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,${200 + rnd() * 40},150,${.4 + rnd() * .6})`; g.fillRect(rnd() * w, h * .82 + rnd() * h * .14, 2, 2); } for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(rnd() * w, rnd() * h * .4, 1, 1); } g.fillStyle = '#16120d'; g.fillRect(0, 0, w, 8); g.fillRect(0, h - 8, w, 8); g.fillRect(0, 0, 8, h); g.fillRect(w - 8, 0, 8, h); g.fillRect(w / 2 - 3, 0, 6, h); g.fillRect(0, h * .3, w, 5); }));
  M.silk = new THREE.MeshStandardMaterial({ map: T.silk, roughness: .7, bumpMap: T.silk, bumpScale: .8 });
  M.steel = new THREE.MeshStandardMaterial({ map: T.steel, metalness: .75, roughness: .38 });
  M.books = new THREE.MeshStandardMaterial({ map: T.books, roughness: .8 });
  M.dusk = new THREE.MeshBasicMaterial({ map: T.dusk });
  M.slate = new THREE.MeshStandardMaterial({ map: T.paving, color: 0x6a655e, roughness: .55, bumpMap: T.paving, bumpScale: 1.2 });
  M.goldBar = new THREE.MeshPhysicalMaterial({ color: 0xe0b45a, metalness: 1, roughness: .18, clearcoat: .8 });
}
function deckPlane(w, d, mat, x, y, z) { const m = floorPlane(w, d, mat, x, y, z); return m; }
function screenPlane(c, w, h, x, y, z, ry) { const m = textPlane(c, w, h, x, y, z, ry); box(w + .16, h + .16, .08, M.black, x - Math.sin(ry) * .05, y, z - Math.cos(ry) * .05, scene, ry); return m; }

function buildUpper(groups, pr, ds, roomOf) {
  const roomKeyOf = (d) => roomOf[d.id] || (VILLAGES.find((v) => v.district === d.id) || {}).k;
  // the upper floor stands on a stone plinth over the Boardroom and the Screening Room
  box(36.8, .6, 21.3, M.stone, 0, Y2 - .3, -25.85); box(19.2, 1.0, 17.2, M.stone, -9, Y2 - 1.1, -26);
  // ---- the Long Gallery: a portrait of every business, the week's wins and losses in the middle
  { const r = R.gallery; r.innerWin = M.dusk; r.slab = false; r.trim = false;
    deckPlane(r.w, r.d, M.herring, r.x, Y2 + .002, r.z); const run = floorPlane(30, 2.2, M.rug, 0, Y2 + .012, r.z + .3); run.receiveShadow = true;
    walls(r, { e: [], w: [] }, M.silk, M.stone, M.stone); ceiling(r, M.ceilDark);
    // the hall wall, dressed in silk on this side, with the two doors down to the balconies
    [[-17.1, 1.8], [0, 27.6], [17.1, 1.8]].forEach(([x, w]) => box(w, 5, .06, M.silk, x, Y2 + 2.5, -15.24)); [-15, 15].forEach((x) => box(2.4, 2, .06, M.silk, x, Y2 + 4, -15.24));
    for (let x = -16; x <= 16; x += 4) { box(.16, .22, r.d, M.gold, x, Y2 + r.h - .14, r.z); } box(r.w - .4, .05, .05, M.led, 0, Y2 + r.h - .32, r.z - r.d / 2 + .25); box(r.w - .4, .05, .05, M.led, 0, Y2 + r.h - .32, r.z + r.d / 2 - .3);
    [[-21.76, [[-17.8, -11.3], [-8.7, -1.7], [1.7, 8.7], [11.3, 17.8]]], [-15.3, [[-17.8, -16.3], [-13.7, 13.7], [16.3, 17.8]]]].forEach(([z, segs]) => { segs.forEach(([a, b]) => { box(b - a, 1.1, .05, M.panel, (a + b) / 2, Y2 + .55, z); box(b - a, .05, .08, M.gold, (a + b) / 2, Y2 + 1.12, z); }); box(r.w - .4, .04, .06, M.gold, 0, Y2 + 3.72, z); });
    const slotsN = [-14.6, -5.2, 5.2, 14.6], keysN = ['hq', 'fiby', 'betting', 'studio'];
    const others = ds.filter((d) => !roomOf[d.id]); const slotsS = [-8.6, 8.6, -12, 12];
    const hang = (d, x, z, ry) => { const ps = groups[d.id] || [], k = roomKeyOf(d); goldFrame(x, Y2 + 2.45, z, 3.2, 2.38, ry); const m = textPlane(portraitCanvas(d, ps, k && R[k] ? R[k].name : ''), 3.2, 2.38, x, Y2 + 2.45, z + Math.cos(ry) * .07, ry); if (k) { m.userData.go = k; clickables.push(m); } };
    keysN.forEach((id, i) => { const d = ds.find((q) => q.id === id) || { id, name: id.toUpperCase() }; hang(d, slotsN[i], -21.74, 0); });
    others.slice(0, 4).forEach((d, i) => hang(d, slotsS[i], -15.32, Math.PI));
    goldFrame(0, Y2 + 2.4, -15.32, 5.6, 2.24, Math.PI); textPlane(weekCanvas(pr), 5.6, 2.24, 0, Y2 + 2.4, -15.39, Math.PI);
    [[-4, -18.2], [4, -18.2]].forEach(([x, z]) => { rbox(2.6, .42, .8, .1, M.blackLeather, x, Y2 + .48, z); box(2.6, .22, .8, M.gold, x, Y2 + .13, z); });
    light(-9, Y2 + 3.8, r.z, 0xffe6c4, 70, 16); light(9, Y2 + 3.8, r.z, 0xffe6c4, 70, 16);
  }
  // ---- the Owner's Study: the desk, today's brief on the wall, fire, books
  { const r = R.study; r.innerWin = M.dusk; r.slab = false; r.trim = false; r.win = 4.2; r.noWin = ['e', 's', 'w']; r.winSkip = (side, a) => side === 'n' && Math.abs(a - r.x) < 1.6;
    deckPlane(r.w, r.d, M.herring, r.x, Y2 + .002, r.z); const rug = floorPlane(8, 6, M.rug, r.x, Y2 + .012, r.z + 1.2); rug.receiveShadow = true;
    walls(r, { n: [], w: [] }, M.panel, M.stone, M.stone); walls(r, { e: [] }, M.panel, M.ivory, M.stone); walls(r, { s: [{ o: r.x, w: 2.4, h: 3.1 }] }, M.panel, M.silk, M.stone); ceiling(r, M.ceilDark);
    for (let x = r.x - 7; x <= r.x + 7; x += 1.4) box(.14, .2, r.d - .4, M.wood, x, Y2 + r.h - .1, r.z);
    // today's brief on the north wall, above the desk
    const br = screenPlane(briefCanvas(pr), 5.0, 2.81, r.x, Y2 + 2.75, r.z - r.d / 2 + .3, 0); br.userData.act = 'brief'; clickables.push(br); UPPER.brief = br;
    // the desk faces the brief: walnut, gold edge, a lamp, the nameplate
    const dz = r.z - 3.4; const top = box(3.4, .08, 1.5, M.wood, r.x, Y2 + .8, dz); top.userData.sit = 'desk'; clickables.push(top); box(3.44, .03, 1.54, M.gold, r.x, Y2 + .755, dz);
    [-1, 1].forEach((s) => box(.9, .74, 1.3, M.wood, r.x + s * 1.1, Y2 + .37, dz)); box(1.4, .5, .05, M.wood, r.x, Y2 + .5, dz - .64);
    cyl(.1, .14, .04, M.brass, r.x + 1.2, Y2 + .86, dz - .3, 16); bar([r.x + 1.2, Y2 + .86, dz - .3], [r.x + 1.0, Y2 + 1.4, dz - .2], .015, M.brass); const shade = cyl(.06, .2, .2, M.black, r.x + .98, Y2 + 1.42, dz - .18, 20); shade.castShadow = false; glow(r.x + .98, Y2 + 1.3, dz - .18, .8, scene, .5);
    box(.7, .025, .46, M.black, r.x - .4, Y2 + .85, dz); box(.66, .02, .42, M.ledSoft, r.x - .4, Y2 + .864, dz);
    // the owner's chair, behind the desk facing the brief
    const cz = dz + 1.2; box(.8, .14, .8, M.leather, r.x, Y2 + .55, cz); box(.84, 1.0, .14, M.leather, r.x, Y2 + 1.1, cz + .42); box(.9, .06, .2, M.gold, r.x, Y2 + 1.62, cz + .42); cyl(.05, .2, .45, M.chrome, r.x, Y2 + .24, cz, 12);
    UPPER.desk = { pos: [r.x, Y2 + 1.32, cz - .1], look: [r.x, Y2 + 2.5, r.z - r.d / 2] };
    // fireplace on the west wall with the crest above, books either side
    const fx = r.x - r.w / 2 + .45, fz = r.z + 1; box(.6, 1.3, 3, M.blackMarble, fx, Y2 + .65, fz); box(.7, .08, 3.3, M.gold, fx + .05, Y2 + 1.34, fz); box(.3, .7, 2, new THREE.MeshBasicMaterial({ color: 0x050403 }), fx + .2, Y2 + .55, fz);
    const flameT = tex(canvas(64, 128, (c, w, h) => { const gr = c.createRadialGradient(32, 96, 2, 32, 80, 60); gr.addColorStop(0, 'rgba(255,240,200,1)'); gr.addColorStop(.25, 'rgba(255,170,60,.9)'); gr.addColorStop(.6, 'rgba(230,80,20,.5)'); gr.addColorStop(1, 'rgba(120,20,0,0)'); c.fillStyle = gr; c.beginPath(); c.moveTo(32, 4); c.bezierCurveTo(60, 50, 64, 100, 32, 126); c.bezierCurveTo(0, 100, 4, 50, 32, 4); c.fill(); }));
    const flames = []; for (let k = 0; k < 16; k++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); sp.userData = { z: fz - .8 + k / 15 * 1.6, o: rnd() * 10, s: .7 + rnd() * .5 }; scene.add(sp); flames.push(sp); }
    anim.push((t) => flames.forEach((sp) => { const u = sp.userData, f = .75 + .25 * Math.sin(t * 9 + u.o) * Math.sin(t * 5.3 + u.o * 2); sp.position.set(fx + .3, Y2 + .42 + .18 * f * u.s, u.z); sp.scale.set(.22 * u.s, .45 * f * u.s, 1); sp.material.opacity = .85 * f; }));
    const fire = light(fx + 1.2, Y2 + 1, fz, 0xff8a3a, 60, 12); anim.push((t) => { fire.intensity = 60 * LIGHT_K * (.8 + .2 * Math.sin(t * 11) * Math.sin(t * 7.3 + 1)); });
    box(.12, 2.4, 2.6, M.blackMarble, fx - .2, Y2 + 2.8, fz); crest(fx - .12, Y2 + 2.8, fz, .62, Math.PI / 2);
    [fz - 3.4, fz + 3.6].forEach((z) => { box(.5, 4.6, 2.6, M.wood, fx - .05, Y2 + 2.3, z); for (let y = .5; y < 4.5; y += .86) { box(.44, .04, 2.4, M.gold, fx + .02, Y2 + y, z); plane(2.36, .72, M.books, fx + .2, Y2 + y + .38, z, Math.PI / 2); box(.02, .02, 2.36, M.ledSoft, fx + .24, Y2 + y + .8, z); } });
    // the sitting area by the fire
    rbox(.9, .45, 2.6, .12, M.blackLeather, fx + 3.4, Y2 + .48, fz); rbox(.25, .7, 2.6, .1, M.blackLeather, fx + 3.85, Y2 + .8, fz); box(1.1, .4, 1.6, M.blackMarble, fx + 2.1, Y2 + .2, fz); box(1.12, .03, 1.62, M.gold, fx + 2.1, Y2 + .41, fz);
    light(r.x, Y2 + 4.4, r.z - 1, 0xfff0dc, 70, 14);
  }
  // ---- the roof stair between the study and the vault, open to the sky at the top
  { const r = R.ustair, n = 13, run = 11 / n, rise = (Y3 - Y2) / n;
    deckPlane(3.6, 1.4, M.blackMarble, 0, Y2 + .003, -22.5);
    for (let i = 0; i < n; i++) { const top = Y2 + rise * (i + 1), z = -23 - run * (i + .5); const st = box(3.6, top - Y2, run + .01, M.blackMarble, 0, (Y2 + top) / 2, z); floors.push(st); box(3.6, .02, .04, M.led, 0, top + .005, z + run / 2 - .02); }
    box(3.6, Y3 - Y2, 1.8, M.blackMarble, 0, (Y2 + Y3) / 2, -34.9); walls({ ...r, h: Y3 - Y2 + .1 }, { n: [] }, M.ivory, M.stone, M.stone); walls({ ...r, h: 5 }, { s: [{ o: 0, w: 3.2, h: 3.4, bare: true }] }, M.ivory, M.silk, M.stone);
    [-1.72, 1.72].forEach((x) => bar([x, Y2 + .95, -23], [x, Y3 + .95, -34], .03, M.gold)); [-1.75, 1.75].forEach((x) => bar([x, Y2 + .2, -23], [x, Y3 + .2, -34], .012, M.led));
    light(0, Y2 + 4, -26, 0xffe0b8, 40, 12);
  }
  // ---- the Vault: money in and out, safe deposit walls, gold under glass, live prices
  { const r = R.vault; r.slab = false; r.trim = false; r.windows = false;
    deckPlane(r.w, r.d, M.blackMarble, r.x, Y2 + .002, r.z); const ring = new THREE.Mesh(new THREE.RingGeometry(2.6, 2.7, 64), M.gold); ring.rotation.x = -Math.PI / 2; ring.position.set(r.x, Y2 + .01, r.z - .5); scene.add(ring);
    walls(r, { n: [], e: [] }, M.steel, M.stone, M.stone); walls(r, { w: [] }, M.steel, M.ivory, M.stone); walls(r, { s: [{ o: r.x, w: 2.6, h: 3.1, open: false }] }, M.steel, M.silk, M.stone); ceiling(r, M.ceilDark);
    for (let z = r.z - 6; z <= r.z + 6; z += 2) box(r.w - .4, .05, .3, M.ledWhite, r.x, Y2 + r.h - .04, z);
    // the round vault door, swung open on its hinge inside the doorway
    const dg = new THREE.Group(); dg.position.set(r.x + 1.75, Y2 + 1.7, -22 + .55); dg.rotation.y = -1.9; scene.add(dg);
    const door = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, .55, 48), M.steel); door.rotation.x = Math.PI / 2; door.position.x = -1.65; door.castShadow = true; dg.add(door);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.6, .08, 10, 48), M.gold); rim.position.set(-1.65, 0, .28); dg.add(rim);
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; const b = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .5, 10), M.chrome); b.rotation.z = Math.PI / 2 + a; b.position.set(-1.65 + Math.cos(a) * 1.75, Math.sin(a) * 1.75, 0); dg.add(b); }
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(.5, .04, 8, 32), M.gold); wheel.position.set(-1.65, 0, -.36); dg.add(wheel); for (let i = 0; i < 3; i++) { const sp = new THREE.Mesh(new THREE.BoxGeometry(1, .05, .05), M.gold); sp.rotation.z = i * Math.PI / 3; sp.position.set(-1.65, 0, -.36); dg.add(sp); }
    const fr = new THREE.Mesh(new THREE.TorusGeometry(2.1, .14, 12, 64), M.steel); fr.position.set(r.x, Y2 + 1.6, -22 + .3); scene.add(fr);
    // safe deposit boxes on both side walls
    const bx = new THREE.BoxGeometry(.06, .3, .48), knob = new THREE.SphereGeometry(.025, 8, 6);
    [[r.x - r.w / 2 + .23, 1], [r.x + r.w / 2 - .23, -1]].forEach(([x, s]) => { for (let z = r.z - 5.8; z <= r.z + 4.2; z += .52) for (let y = .45; y < 3.6; y += .34) { inst('dep', bx, M.brass, x, Y2 + y, z); inst('depk', knob, M.gold, x + s * .05, Y2 + y, z); } box(.04, .04, 10.4, M.led, x + s * .06, Y2 + 3.75, r.z - .8); });
    // the money console: a black plinth under a floating panel with this week's money (only for logins that see money)
    cyl(1.1, 1.3, .9, M.black, r.x, Y2 + .45, r.z - .5, 6); cyl(1.14, 1.14, .05, M.gold, r.x, Y2 + .92, r.z - .5, 6);
    const mc = canvas(1400, 820, (g, w, h) => moneyPaint(g, w, h, null)); const mp = textPlane(mc, 3.4, 2.0, r.x, Y2 + 2.25, r.z - .5, 0); mp.userData.act = 'money'; clickables.push(mp); UPPER.money = { c: mc, m: mp };
    const mp2 = textPlane(mc, 3.4, 2.0, r.x, Y2 + 2.25, r.z - .52, Math.PI); mp2.material.map = mp.material.map; mp2.userData.act = 'money'; clickables.push(mp2);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(1.0, 1.0, 6, 1, true), new THREE.MeshBasicMaterial({ color: 0xffd8a0, transparent: true, opacity: .06, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); cone.position.set(r.x, Y2 + 1.3, r.z - .5); cone.rotation.x = Math.PI; scene.add(cone);
    anim.push((t) => { mp.position.y = mp2.position.y = Y2 + 2.25 + Math.sin(t * .8) * .03; });
    // gold under glass, either side of the console (play décor, not a holding)
    const barG = new THREE.CylinderGeometry(.11, .15, .09, 4); barG.rotateY(Math.PI / 4); barG.scale(1.9, 1, 1);
    [r.x - 4.6, r.x + 4.6].forEach((x) => { const z = r.z - 3.6; box(1.4, .9, 1, M.black, x, Y2 + .45, z); box(1.44, .04, 1.04, M.gold, x, Y2 + .91, z); box(1.3, .9, .9, M.glass, x, Y2 + 1.38, z).castShadow = false; for (let k = 0; k < 4; k++) for (let j = 0; j < 3; j++) inst('gbar', barG, M.goldBar, x - .36 + j * .36, Y2 + .98 + k * .09, z - .15 + (k % 2) * .3, 0, 1); glow(x, Y2 + 1.5, z, 1.4, scene, .3); });
    // live market prices on the north wall
    [['q', 'XAU'], ['c', 'BTC', '1D'], ['f', 'GBPUSD']].forEach((spec, i) => { const x = r.x - 4.4 + i * 4.4; const t = marketScreen(640, 400, spec, true); const m = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); m.position.set(x, Y2 + 2.6, r.z - r.d / 2 + .3); scene.add(m); box(3.36, 2.16, .08, M.black, x, Y2 + 2.6, r.z - r.d / 2 + .24); });
    light(r.x, Y2 + 4.3, r.z, 0xfff4e6, 80, 14);
  }
  // ---- the roof: a terrace over the upper floor, the observatory, the business map table
  { const r = R.roof; const sh = new THREE.Shape(); sh.moveTo(-18.4, 15.2); sh.lineTo(18.4, 15.2); sh.lineTo(18.4, 36.4); sh.lineTo(-18.4, 36.4); sh.closePath(); const hole = new THREE.Path(); hole.moveTo(-2.15, 21.6); hole.lineTo(-2.15, 34.1); hole.lineTo(2.15, 34.1); hole.lineTo(2.15, 21.6); hole.closePath(); sh.holes.push(hole);
    const dk = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .6, bevelEnabled: false }), M.stone); dk.rotation.x = -Math.PI / 2; dk.position.y = Y3 - .6; dk.receiveShadow = dk.castShadow = true; scene.add(dk);
    const pg = new THREE.ShapeGeometry(sh); const uv = pg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * .5, uv.getY(i) * .5); const pv = new THREE.Mesh(pg, M.slate); pv.rotation.x = -Math.PI / 2; pv.position.y = Y3 + .004; pv.receiveShadow = true; scene.add(pv); floors.push(pv);
    // parapet with a gold cap and a light line
    const para = (w, d, x, z) => { box(w, 1, d, M.stone, x, Y3 + .5, z); box(w + .06, .08, d + .06, M.gold, x, Y3 + 1.04, z); };
    para(37, .4, 0, -36.4); para(37, .4, 0, -15.2); para(.4, 21.6, -18.4, -25.8); para(.4, 21.6, 18.4, -25.8);
    box(36, .03, .03, M.led, 0, Y3 + .9, -15.42); box(36, .03, .03, M.led, 0, Y3 + .9, -36.18);
    rail([-2.15, Y3, -21.6], [2.15, Y3, -21.6]); rail([-2.15, Y3, -21.6], [-2.15, Y3, -34.1]); rail([2.15, Y3, -21.6], [2.15, Y3, -34.1]);
    // the observatory: gold columns under a ribbed glass dome, a brass telescope that takes you back to space
    const ox = -10, oz = -28.5, orr = 3.8; const disc = new THREE.Mesh(new THREE.CircleGeometry(orr + .3, 48), M.blackMarble); disc.rotation.x = -Math.PI / 2; disc.position.set(ox, Y3 + .01, oz); scene.add(disc); floors.push(disc);
    const dr = new THREE.Mesh(new THREE.RingGeometry(orr + .3, orr + .38, 64), M.led); dr.rotation.x = -Math.PI / 2; dr.position.set(ox, Y3 + .012, oz); scene.add(dr);
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; if (Math.abs(a - Math.PI / 2) < .3) continue; cyl(.1, .12, 3.4, M.gold, ox + Math.cos(a) * orr, Y3 + 1.7, oz + Math.sin(a) * orr, 16); }
    const rb = new THREE.Mesh(new THREE.TorusGeometry(orr, .1, 8, 64), M.gold); rb.rotation.x = Math.PI / 2; rb.position.set(ox, Y3 + 3.4, oz); scene.add(rb);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(orr, 40, 14, 0, Math.PI * 2, 0, Math.PI / 2), M.glass); dome.position.set(ox, Y3 + 3.4, oz); scene.add(dome);
    for (let i = 0; i < 10; i++) { const rib = new THREE.Mesh(new THREE.TorusGeometry(orr, .045, 6, 24, Math.PI / 2), M.gold); rib.position.set(ox, Y3 + 3.4, oz); rib.rotation.set(0, i / 10 * Math.PI * 2, Math.PI / 2, 'YXZ'); scene.add(rib); }
    const tg = new THREE.Group(); tg.position.set(ox, Y3, oz); scene.add(tg); cyl(.22, .34, 1.2, M.black, 0, .6, 0, 20, tg); cyl(.36, .36, .06, M.gold, 0, 1.2, 0, 20, tg);
    const tube = new THREE.Group(); tube.position.y = 1.55; tube.rotation.set(-.75, .5, 0, 'YXZ'); tg.add(tube);
    const tb = cyl(.22, .3, 3.0, M.brass, 0, .6, 0, 28, tube); cyl(.32, .32, .16, M.gold, 0, 2.1, 0, 28, tube); cyl(.12, .12, .5, M.black, 0, -.95, 0, 16, tube); cyl(.07, .07, .6, M.brass, .32, .9, 0, 12, tube);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(.28, 28), new THREE.MeshBasicMaterial({ color: 0x8fb4ff, transparent: true, opacity: .7 })); lens.rotation.x = -Math.PI / 2; lens.position.y = 2.19; tube.add(lens);
    tg.traverse((o) => { if (o.isMesh) { o.userData.act = 'space'; clickables.push(o); } });
    const tp = textPlane(plaqueCanvas('THE TELESCOPE', 'TAP TO GO BACK TO SPACE'), 2.2, .55, ox, Y3 + .9, oz + orr + .6, 0); tp.userData.act = 'space'; clickables.push(tp); box(2.3, .9, .12, M.black, ox, Y3 + .45, oz + orr + .52);
    light(ox, Y3 + 3, oz, 0xffdcb0, 60, 14);
    // the business map: a round table with an orb for every business, lit by how it is doing. Tap one to go there.
    const tx = 8.5, tz = -27.5; cyl(2.3, 2.3, .12, M.blackMarble, tx, Y3 + .9, tz, 64); cyl(2.34, 2.34, .04, M.gold, tx, Y3 + .83, tz, 64); cyl(.5, .9, .84, M.black, tx, Y3 + .42, tz, 24);
    const tr = new THREE.Mesh(new THREE.TorusGeometry(2.2, .02, 6, 96), M.led); tr.rotation.x = Math.PI / 2; tr.position.set(tx, Y3 + .965, tz); scene.add(tr);
    const holo = new THREE.Group(); holo.position.set(tx, Y3 + 1.0, tz); scene.add(holo);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 1.8, 48, 1, true), new THREE.MeshBasicMaterial({ color: 0xffd8a0, transparent: true, opacity: .022, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); beam.position.y = .9; holo.add(beam);
    const spin = new THREE.Group(); spin.userData.dyn = 1; holo.add(spin); crest(0, 1.05, 0, .32, 0, spin);
    const list = ds.length ? ds : [];
    list.forEach((d, i) => { const ps = groups[d.id] || [], s0 = districtStats(ps), k = roomKeyOf(d); const a = i / list.length * Math.PI * 2; const col = s0.needs ? 0xff6a6a : s0.run ? 0x7fe0b4 : s0.build ? 0xf1cd86 : 0x8a91a0;
      const orb = new THREE.Mesh(new THREE.SphereGeometry(.13, 24, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(1.4) })); orb.position.set(Math.cos(a) * 1.5, .7 + (i % 2) * .25, Math.sin(a) * 1.5); spin.add(orb);
      const halo = glow(orb.position.x, orb.position.y, orb.position.z, .45, spin, .4); halo.material = halo.material.clone(); halo.material.color = new THREE.Color(col);
      const lc = canvas(512, 160, (g, w, h) => { g.fillStyle = 'rgba(8,8,12,.7)'; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, 24); g.fill(); g.strokeStyle = '#' + new THREE.Color(col).getHexString(); g.lineWidth = 3; g.stroke(); g.textAlign = 'center'; g.fillStyle = '#f4efe6'; g.font = `500 50px ${SERIF}`; g.fillText(d.name.toUpperCase(), w / 2, 72); g.font = `500 28px ${MONO}`; g.fillStyle = 'rgba(233,237,245,.8)'; g.fillText(s0.needs ? s0.needs + ' NEED YOU' : s0.all + ' PROJECT' + (s0.all === 1 ? '' : 'S'), w / 2, 122); });
      const lab = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex(lc), transparent: true, depthWrite: false })); lab.scale.set(.78, .24, 1); lab.position.set(orb.position.x, orb.position.y + .3, orb.position.z); spin.add(lab);
      if (k) { orb.userData.go = k; lab.userData.go = k; clickables.push(orb, lab); }
      const ln = bar([orb.position.x, 0, orb.position.z], [orb.position.x, orb.position.y - .2, orb.position.z], .006, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .5 }), spin); ln.castShadow = false;
    });
    anim.push((t) => { spin.rotation.y = t * .08; });
    const mapP = textPlane(plaqueCanvas('THE BUSINESS MAP', 'TAP A BUSINESS TO GO THERE'), 2.2, .55, tx, Y3 + .5, tz + 2.6, 0); box(2.3, .9, .12, M.black, tx, Y3 + .45, tz + 2.52);
    light(tx, Y3 + 3.2, tz, 0xffe6c4, 50, 12);
    // planters and lanterns at the corners
    [[-16.6, -17], [16.6, -17], [-16.6, -34.6], [16.6, -34.6]].forEach(([x, z]) => { cyl(.7, .55, .9, M.gold, x, Y3 + .45, z, 24); for (let k = 0; k < 4; k++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(.55 + rnd() * .2, 2), M.leaf); m.position.set(x + (rnd() - .5) * .6, Y3 + 1.4 + rnd() * .5, z + (rnd() - .5) * .6); m.castShadow = true; scene.add(m); } glow(x, Y3 + .95, z, 1.2, scene, .4); });
  }
}
// today's brief, painted for the study wall
function briefCanvas(pr) {
  return canvas(1600, 900, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#10141b'); gr.addColorStop(1, '#06080b'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9a25a'; g.lineWidth = 4; g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = '#f3dfb0'; g.font = `500 62px ${SERIF}`; g.fillText("TODAY'S BRIEF", 60, 100); g.fillStyle = 'rgba(201,162,90,.9)'; g.font = `500 24px ${MONO}`; g.fillText('TAP TO OPEN · SIT AT THE DESK', 62, 140);
    g.textAlign = 'right'; g.fillStyle = DATA && DATA.stale ? '#ff9a9a' : 'rgba(233,237,245,.7)'; g.fillText(DATA ? 'SNAPSHOT ' + hhmm(DATA.snapshot).toUpperCase() + (DATA.stale ? ' · ' + Math.round(DATA.age_hours / 24) + ' DAYS OLD' : '') : 'NO DATA', w - 60, 100); g.textAlign = 'left';
    const needs = pr.filter((p) => p.status === 'needs' || p.wait).sort((a, b) => (b.status === 'needs') - (a.status === 'needs'));
    g.fillStyle = '#ff8a8a'; g.font = `600 32px ${SANS}`; g.fillText(needs.filter((p) => p.status === 'needs').length + ' NEED YOU NOW', 60, 210);
    let y = 270; needs.slice(0, 7).forEach((p) => { g.fillStyle = p.status === 'needs' ? '#ff6a6a' : '#f1cd86'; g.beginPath(); g.arc(70, y - 10, 9, 0, 7); g.fill(); g.fillStyle = '#f4efe6'; g.font = `600 30px ${SANS}`; g.fillText(p.name, 96, y); g.font = `400 26px ${SANS}`; g.fillStyle = 'rgba(233,237,245,.72)'; wrap(g, (p._room ? p._room + ' · ' : '') + (p.wait || p.next || 'Needs a look'), 96, y + 34, 900, 30, 1); y += 84; });
    if (!needs.length) { g.fillStyle = 'rgba(233,237,245,.6)'; g.font = `400 30px ${SANS}`; g.fillText('Nothing is waiting on you.', 60, y); }
    const x2 = 1110; g.fillStyle = '#7fe0b4'; g.font = `500 24px ${MONO}`; g.fillText('RUNNING', x2, 210); g.fillStyle = '#f1cd86'; g.fillText('TESTING', x2 + 220, 210);
    g.font = `600 84px ${SANS}`; g.fillStyle = '#7fe0b4'; g.fillText(String(pr.filter((p) => p.status === 'run').length), x2, 300); g.fillStyle = '#f1cd86'; g.fillText(String(pr.filter((p) => p.status === 'build').length), x2 + 220, 300);
    g.font = `500 24px ${MONO}`; g.fillStyle = 'rgba(233,237,245,.7)'; g.fillText('NEXT UP', x2, 380); let y2 = 424; pr.filter((p) => p.next && p.status !== 'needs').slice(0, 5).forEach((p) => { g.fillStyle = '#f4efe6'; g.font = `600 24px ${SANS}`; g.fillText(p.name, x2, y2); g.fillStyle = 'rgba(233,237,245,.65)'; g.font = `400 22px ${SANS}`; wrap(g, p.next, x2, y2 + 28, 420, 26, 1); y2 += 76; });
  });
}
// the vault's money panel: this week's money from each business's own feed. Hidden logins and missing feeds say so.
function moneyPaint(g, w, h, j) {
  g.clearRect(0, 0, w, h); const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(16,14,10,.94)'); gr.addColorStop(1, 'rgba(6,6,8,.94)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9a25a'; g.lineWidth = 4; g.strokeRect(8, 8, w - 16, h - 16);
  g.fillStyle = '#f3dfb0'; g.font = `500 60px ${SERIF}`; g.fillText('MONEY THIS WEEK', 56, 96); g.fillStyle = 'rgba(201,162,90,.9)'; g.font = `500 24px ${MONO}`;
  if (!body.dataset.summary) { g.fillText('HIDDEN FOR YOUR LOGIN', 58, 136); g.fillStyle = 'rgba(233,237,245,.7)'; g.font = `400 34px ${SANS}`; g.fillText('Money figures are switched off for this login.', 58, 260); g.fillText('The owner can change that on the admin logins page.', 58, 310); return; }
  g.fillText(j && j.demo ? 'SAMPLE DATA · TAP FOR THE MONEY DECK' : 'TAP FOR THE MONEY DECK', 58, 136);
  if (!j) { g.fillStyle = 'rgba(233,237,245,.7)'; g.font = `400 34px ${SANS}`; g.fillText(j === null ? 'Loading…' : "Couldn't load the numbers.", 58, 260); return; }
  const bs = j.businesses || [], cur = (bs[0] && bs[0].currency) || 'GBP', tw = (j.totals && j.totals.this_week) || {}, lw = (j.totals && j.totals.last_week) || {};
  [['IN', tw.money_in, lw.money_in, '#7fe0b4'], ['OUT', tw.money_out, lw.money_out, '#ff9a9a'], ['NET', tw.net, lw.net, '#f3dfb0']].forEach(([k, v, l, c], i) => { const x = 56 + i * 440; g.fillStyle = 'rgba(255,255,255,.04)'; g.fillRect(x, 170, 410, 170); g.fillStyle = 'rgba(233,237,245,.7)'; g.font = `500 24px ${MONO}`; g.fillText(k, x + 24, 210); g.fillStyle = c; g.font = `600 64px ${SANS}`; g.fillText(gbp(v, cur), x + 24, 285); g.fillStyle = 'rgba(233,237,245,.55)'; g.font = `400 24px ${SANS}`; g.fillText('last week ' + gbp(l, cur), x + 24, 322); });
  let y = 410; bs.slice(0, 6).forEach((b) => { const live = b.status === 'live' || b.status === 'demo'; g.fillStyle = live ? '#7fe0b4' : b.status === 'stale' ? '#f1cd86' : '#8a91a0'; g.beginPath(); g.arc(70, y - 10, 9, 0, 7); g.fill(); g.fillStyle = '#f4efe6'; g.font = `600 32px ${SANS}`; g.fillText(b.name, 92, y); g.font = `400 28px ${SANS}`; g.fillStyle = 'rgba(233,237,245,.72)'; g.fillText((MSTL[b.status] || b.status) + (live ? ' · net ' + gbp((b.this_week || {}).net, b.currency) : ''), 520, y); y += 62; });
  g.fillStyle = 'rgba(233,237,245,.45)'; g.font = `400 22px ${SANS}`; g.fillText('Read-only from each business. Nothing here is financial advice.', 56, h - 36);
}
async function fillVault() {
  if (!UPPER.money) return; const { c, m } = UPPER.money; const api = body.dataset.summary; let j = null;
  if (api) { try { const r = await fetch(api, { credentials: 'same-origin', headers: { Accept: 'application/json' } }); j = r.ok ? await r.json() : false; } catch { j = false; } }
  moneyPaint(c.getContext('2d'), c.width, c.height, j); m.material.map.needsUpdate = true;
}
// the brief in full, opened from the study: everything that needs you, wins, data health, quick links
function openBrief() {
  const m = $('#pl-meet'); m.textContent = ''; const pr = PROJ, ds = (DATA && DATA.districts) || [];
  const head = el('div', 'mt-head'); const t = el('div', 'mt-title'); t.append(el('small', null, "THE OWNER'S STUDY · TODAY"), el('b', null, "Today's brief"));
  const when = el('div', 'mt-when', DATA ? `Snapshot ${hhmm(DATA.snapshot)}${DATA.freshness && DATA.freshness.level !== 'ok' ? ' · ' + DATA.freshness.label.toLowerCase() : DATA.stale ? ' · ' + Math.round(DATA.age_hours / 24) + ' days old, may be out of date' : ''}` : 'No data loaded');
  const x = el('button', 'cz-x', seated ? 'Stand up ×' : 'Close ×'); x.type = 'button'; x.addEventListener('click', () => { if (seated) stand(); else closeMeeting(); }); head.append(t, when, x); m.append(head);
  const mf = el('div', 'mt-money'); mf.append(el('p', 'mt-foot', 'Money this week: loading…')); m.append(mf); fillMoney(mf);
  const grid = el('div', 'mt-grid'); m.append(grid);
  const col = (title, cls) => { const c = el('section', 'mt-col ' + (cls || '')); c.append(el('h4', null, title)); grid.append(c); return c; };
  const item = (c, p, text, tone) => { const b = el('button', 'mt-item' + (tone ? ' ' + tone : '')); b.type = 'button'; b.append(el('b', null, p.name), el('span', null, (p._room ? p._room + ' · ' : '') + text)); b.addEventListener('click', () => { closeMeeting(); if (seated) stand(); openPanel(p); if (p._loc) routeTo(p._loc, p._view); }); c.append(b); };
  const needs = pr.filter((p) => p.status === 'needs' || p.wait).sort((a, b) => (b.status === 'needs') - (a.status === 'needs'));
  const c1 = col('Needs you · ' + needs.length, 'warn'); needs.forEach((p) => item(c1, p, p.wait || p.next || 'Needs a look', p.status === 'needs' ? 'red' : '')); if (!needs.length) c1.append(el('p', 'mt-empty', 'Nothing waiting on you.'));
  const c2 = col('Wins'); pr.filter((p) => p.best).slice(0, 8).forEach((p) => item(c2, p, p.best, 'green')); if (!pr.some((p) => p.best)) c2.append(el('p', 'mt-empty', 'No wins logged yet.'));
  const c3 = col('Next up'); pr.filter((p) => p.next && p.status !== 'needs').slice(0, 8).forEach((p) => item(c3, p, p.next));
  const c4 = col('Quick links into each business', 'wide'); const lw = el('div', 'mt-chips');
  ds.forEach((d) => { const ps = pr.filter((p) => p.district === d.id); const links = []; ps.forEach((p) => (p.links || []).forEach((l) => { if (/^https:\/\//.test(l.url || '') && links.length < 3 && !links.some((q) => q.url === l.url)) links.push(l); }));
    const g2 = el('span', 'mt-chip', d.name + ':'); lw.append(g2); if (!links.length) lw.append(el('span', 'mt-chip missing', 'no links yet')); links.forEach((l) => { const a = el('a', 'mt-chip link', l.label + ' ↗'); a.href = l.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; lw.append(a); }); });
  c4.append(lw); c4.append(el('p', 'mt-foot', (DATA && DATA.note) || 'Paper money and tests only. Nothing here is financial advice.'));
  m.classList.add('on'); m.setAttribute('aria-hidden', 'false');
}

function buildBoard(projects) {
  const r = R.board; r.innerWin = null; r.win = 3.6;
  floorPlane(r.w, r.d, M.wood, r.x, 0, r.z);
  walls(r, { s: [{ o: -9, w: 3.6, h: 4.6 }], n: [], e: [], w: [] }, M.panel, M.stone, M.stone); ceiling(r, M.ceilDark);
  // ceiling light slot over the table, ribbed timber ceiling
  box(1.0, .04, 10.5, M.ledWhite, r.x, r.h - .05, r.z); for (let z = r.z - 7; z <= r.z + 7; z += 1.1) box(r.w - .4, .18, .12, M.wood, r.x, r.h - .1, z);
  // rug, the long table, chairs
  const rug = rugPlane(7.5, 13, r.x, r.z); rug.rotation.z = Math.PI / 2; rug.scale.set(13 / 7.5, 7.5 / 13, 1);
  const btop = box(3, .1, 10.5, M.blackMarble, r.x, .82, r.z); btop.userData.sit = 'meet-board'; clickables.push(btop); MEET.board = { x: r.x, z: r.z + 1.2, y: 2.3, ry: Math.PI, seat: [r.x, 1.32, r.z - 5.7], look: [r.x, 2.0, r.z + 1.2] }; box(3.06, .04, 10.56, M.gold, r.x, .77, r.z); box(.04, .01, 9.8, M.ledSoft, r.x, .876, r.z);
  [-3.4, 3.4].forEach((dz) => { box(1.2, .76, 1.6, M.black, r.x, .38, r.z + dz); box(1.22, .03, 1.62, M.gold, r.x, .74, r.z + dz); });
  const seat = new RoundedBoxGeometry(.66, .16, .64, 2, .06), back = new RoundedBoxGeometry(.6, 1.15, .14, 2, .06), ped = new THREE.CylinderGeometry(.05, .2, .45, 12);
  const backC = new THREE.CylinderGeometry(.5, .5, 1.0, 24, 6, true, Math.PI - .6, 1.2); { const ps = backC.attributes.position; for (let i = 0; i < ps.count; i++) { const y = ps.getY(i); ps.setX(i, ps.getX(i) * (1 - .12 * Math.abs(y))); } backC.computeVertexNormals(); }
  const chairM = M.blackLeather.clone(); chairM.side = THREE.DoubleSide; const armG = new RoundedBoxGeometry(.08, .06, .5, 2, .03), star = new THREE.BoxGeometry(.36, .04, .06), gas = new THREE.CylinderGeometry(.03, .03, .32, 10), wheelG = new THREE.SphereGeometry(.035, 8, 6), ring = new THREE.TorusGeometry(.38, .012, 6, 24, 1.1);
  for (let i = 0; i < 6; i++) { const z = r.z - 4.2 + i * 1.68; [[-1, Math.PI / 2], [1, -Math.PI / 2]].forEach(([s, ry]) => { const x = r.x + s * 2; const F = frame(x, z, ry); const put = (key, geo, mat, u, y, v, rot = 0) => { const [px, pz] = F(u, v); inst(key, geo, mat, px, y, pz, ry + rot); };
    put('bseat', seat, M.blackLeather, 0, .52, 0); put('bback', backC, chairM, 0, 1.12, .2); put('bhead', new RoundedBoxGeometry(.42, .2, .1, 2, .04), M.blackLeather, 0, 1.72, -.3); put('barm', armG, M.blackLeather, -.36, .74, .02); put('barm', armG, M.blackLeather, .36, .74, .02);
    put('bgas', gas, M.chrome, 0, .28, 0); for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; put('bstar', star, M.chrome, Math.cos(a) * .17, .08, Math.sin(a) * .17, -a); put('bwheel', wheelG, M.black, Math.cos(a) * .34, .035, Math.sin(a) * .34); } }); }
  // the chair at the head, then the crest on the panelled wall behind it
  box(.8, .14, .8, M.leather, r.x, .55, r.z - 6.1); box(.84, 1.7, .14, M.leather, r.x, 1.4, r.z - 6.55); box(.9, .06, .2, M.gold, r.x, 2.27, r.z - 6.55);
  box(6, 4.2, .1, M.blackMarble, r.x, 3.1, r.z - r.d / 2 + .26); crest(r.x, 3.2, r.z - r.d / 2 + .34, .95, 0); glow(r.x, 3.2, r.z - r.d / 2 + .5, 5, scene, .3);
  box(6.2, .05, .05, M.led, r.x, 1.0, r.z - r.d / 2 + .34); box(6.2, .05, .05, M.led, r.x, 5.2, r.z - r.d / 2 + .34);
  // bookcases with lit shelves
  [-1, 1].forEach((s) => { const x = r.x + s * 6.4, z = r.z - r.d / 2 + .5; box(2.6, 5.2, .6, M.wood, x, 2.6, z); for (let y = .8; y < 5; y += .9) { box(2.4, .04, .5, M.gold, x, y, z + .05); box(2.4, .02, .02, M.ledSoft, x, y + .82, z + .28); for (let b = 0; b < 9; b++) box(.14 + rnd() * .1, .55 + rnd() * .2, .38, [M.velvet, M.blackLeather, M.leather, M.wood][b % 4], x - 1.05 + b * .26, y + .33, z + .02); } });
  light(r.x, 6.5, r.z - 2, 0xfff0dc, 110, 20); light(r.x, 6.5, r.z + 4, 0xfff0dc, 70, 18);
  placeOnWalls(r, projects, 'glass', [[r.x - r.w / 2 + .26, Math.PI / 2], [r.x + r.w / 2 - .26, -Math.PI / 2]], 2.8);
}

function placeOnWalls(r, projects, style, wallsX, y) {
  // displays on the side walls (x = const), spread along z
  const per = Math.ceil(projects.length / wallsX.length) || 1;
  projects.forEach((p, i) => { const wi = i % wallsX.length, k = Math.floor(i / wallsX.length), [x, ry] = wallsX[wi], span = r.d - 5, z = r.z - span / 2 + (per === 1 ? span / 2 : k * span / (per - 1)); projectDisplay(p, style, x, y, z, ry, 3.2, 2.0); });
}
function projectDisplay(p, style, x, y, z, ry, w, h) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; scene.add(g);
  box(w + .2, h + .2, .08, M.gold, 0, 0, -.03, g); const scr = textPlane(cardCanvas(p, style), w, h, 0, 0, .02, 0, true, g);
  const [col] = st(p.status); const ln = new THREE.Mesh(new THREE.BoxGeometry(w + .2, .04, .04), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(2) })); ln.position.set(0, -h / 2 - .2, .02); g.add(ln);
  const dir = new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry)); g.updateMatrixWorld();
  register(p, [scr], { pos: new THREE.Vector3(x, EYE, z).addScaledVector(dir, 3.6), look: new THREE.Vector3(x, y, z) });
  return g;
}
function register(p, meshes, view) { meshes.forEach((m) => { m.userData.proj = p; clickables.push(m); }); p._view = view; }

const bl = (pts) => new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(a, b)), 24);
const BOTTLE = [bl([[0, 0], [.07, 0], [.075, .02], [.075, .26], [.06, .3], [.025, .34], [.022, .44], [.026, .46], [0, .46]]), bl([[0, 0], [.09, 0], [.09, .2], [.05, .25], [.03, .3], [.03, .38], [0, .38]]), bl([[0, 0], [.06, 0], [.065, .3], [.03, .36], [.018, .48], [.022, .5], [0, .5]]), bl([[0, 0], [.08, 0], [.085, .04], [.085, .18], [.05, .2], [.05, .26], [.06, .28], [0, .28]])];
const BOTTLE_M = [new THREE.MeshPhysicalMaterial({ color: 0x6a3a12, roughness: .08, metalness: .1, clearcoat: 1, transparent: true, opacity: .85 }), new THREE.MeshPhysicalMaterial({ color: 0x1e3a22, roughness: .08, clearcoat: 1, transparent: true, opacity: .85 }), new THREE.MeshPhysicalMaterial({ color: 0xd8e4ec, roughness: .05, clearcoat: 1, transparent: true, opacity: .55 }), new THREE.MeshPhysicalMaterial({ color: 0x8a5a1a, roughness: .1, clearcoat: 1, transparent: true, opacity: .8 })];
function buildTrade(projects) {
  const r = R.trade; r.win = 3.4; r.innerWin = null;
  floorPlane(r.w, r.d, mirror(r, M.blackMarble, .82) || M.blackMarble, r.x, 0, r.z);
  walls(r, { w: [{ o: 0, w: 3.6, h: 4.6 }], n: [], s: [], e: [] }, M.acoustic, M.stone, M.stone); ceiling(r, M.ceilDark);
  // light grid in the ceiling
  for (let x = r.x - 15; x <= r.x + 15; x += 1.2) box(.5, .5, r.d - .6, M.black, x, r.h - .3, r.z); for (let z = r.z - 9; z <= r.z + 9; z += 6) box(r.w - 2, .03, .05, M.ledSoft, r.x, r.h - .56, z);
  // the video wall: 6 x 3 chart screens, a gold ticker under it
  const vx = r.x + r.w / 2 - .3; box(.2, 6.4, 19, M.black, vx, 4.4, r.z);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { const t = marketScreen(512, 288, WALL_SPEC[i * 3 + j]); plane(2.95, 1.66, new THREE.MeshBasicMaterial({ map: t, toneMapped: false }), vx - .12, 6.4 - j * 1.75, r.z - 7.5 + i * 3, -Math.PI / 2); }
  { const c = canvas(2048, 64, () => {}); const tkt = tex(c); tkt.wrapS = THREE.RepeatWrapping; TICKER = { canvas: c, tex: tkt }; paintTicker(); plane(18.6, .55, new THREE.MeshBasicMaterial({ map: tkt, toneMapped: false }), vx - .12, 1.1, r.z, -Math.PI / 2); anim.push((t) => { tkt.offset.x = (t * .03) % 1; }); }
  box(.06, .06, 19.2, M.led, vx - .14, 7.65, r.z); box(.06, .06, 19.2, M.led, vx - .14, .75, r.z);
  // trading desks: one per FIBY project, rows facing the wall
  const cols = 4, rows = Math.max(1, Math.ceil(projects.length / cols));
  projects.forEach((p, i) => { const row = Math.floor(i / cols), c = i % cols; const x = r.x - 4 + row * 5.6 - (rows - 1) * 2.8 + 2, z = r.z - 8.4 + c * 5.6; tradeDesk(p, x, z, i); });
  // a backlit bar along the north wall, sofas on the south side
  const bz = r.z - r.d / 2 + .9; box(10, 1.1, .9, M.blackMarble, r.x - 6, .55, bz + 1.2); box(10.1, .05, 1, M.gold, r.x - 6, 1.12, bz + 1.2); box(10, .04, .04, M.led, r.x - 6, .08, bz + 1.66);
  box(10, 3.4, .3, M.black, r.x - 6, 3, bz - .2); for (let y = 1.8; y < 4.6; y += .8) { box(9.6, .04, .3, M.ledSoft, r.x - 6, y, bz - .02); for (let b = 0; b < 16; b++) { const kind = b % 4; inst('bottle' + kind, BOTTLE[kind], BOTTLE_M[kind], r.x - 10.5 + b * .6, y + .02, bz + .02, b); } }
  for (let s = 0; s < 6; s++) { cyl(.25, .25, .08, M.blackLeather, r.x - 10 + s * 1.6, .85, bz + 2.2, 16); cyl(.04, .12, .8, M.chrome, r.x - 10 + s * 1.6, .42, bz + 2.2, 10); }
  [[r.x - 8, r.z + 10.5], [r.x - 2, r.z + 10.5]].forEach(([x, z]) => { rbox(4, .5, 1.1, .14, M.blackLeather, x, .45, z); rbox(4, .9, .3, .12, M.blackLeather, x, .9, z + .5); box(1.4, .4, .8, M.blackMarble, x, .25, z - 1.4); });
  { const mx = r.x + 11.5, mz = r.z + 8.4; const top2 = cyl(1.7, 1.7, .08, M.blackMarble, mx, .78, mz, 64); cyl(.5, .8, .74, M.black, mx, .37, mz, 32); const rg = new THREE.Mesh(new THREE.TorusGeometry(1.72, .03, 8, 64), M.gold); rg.rotation.x = Math.PI / 2; rg.position.set(mx, .8, mz); scene.add(rg); const rl2 = new THREE.Mesh(new THREE.RingGeometry(.6, .66, 64), M.led); rl2.rotation.x = -Math.PI / 2; rl2.position.set(mx, .83, mz); scene.add(rl2);
    for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + Math.PI / 6, cx = mx + Math.cos(a) * 2.4, cz = mz + Math.sin(a) * 2.4, cg = new THREE.Group(); cg.position.set(cx, 0, cz); cg.rotation.y = -a - Math.PI / 2; scene.add(cg); rbox(.66, .14, .64, .05, M.blackLeather, 0, .52, 0, cg); rbox(.62, .8, .14, .06, M.blackLeather, 0, 1.0, .3, cg); cyl(.04, .2, .45, M.chrome, 0, .23, 0, 12, cg); }
    top2.userData.sit = 'meet-trade'; clickables.push(top2); MEET.trade = { x: mx, z: mz, y: 2.35, ry: 0, seat: [mx, 1.3, mz + 3.1], look: [mx, 2.1, mz] }; }
  light(r.x - 6, 6, r.z, 0xe8f0ff, 90, 24); light(r.x + 4, 6, r.z, 0xe8f0ff, 70, 22); light(r.x + 13, 4, r.z, 0x7fd8c0, 80, 18); light(r.x - 10, 4, bz + 1, 0xffc890, 50, 12);
}
function tradeDesk(p, x, z, i) {
  const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  rbox(1.6, .07, 3.5, .03, M.black, 0, .76, 0, g); box(.02, .02, 3.5, M.gold, -.8, .76, 0, g); for (const zz of [-1.6, 1.6]) { box(1.3, .05, .06, M.chrome, 0, .05, zz, g); box(.06, .72, .06, M.chrome, -.55, .38, zz, g); box(.06, .72, .06, M.chrome, .55, .38, zz, g); } { const [c0] = st(p.status); box(1.4, .02, 3.3, new THREE.MeshBasicMaterial({ color: new THREE.Color(c0).multiplyScalar(.9) }), 0, .72, 0, g); } box(.05, .05, 3.4, M.black, .1, 4.4, 0, g); box(.04, .02, 3.3, M.ledWhite, .1, 4.36, 0, g); box(.01, 4.6, .01, M.chrome, .1, 6.7, -1.5, g); box(.01, 4.6, .01, M.chrome, .1, 6.7, 1.5, g);
  const scr = []; for (let k = -1; k <= 1; k++) { const t = marketScreen(256, 150, ['c', ['BTC', 'ETH', 'SOL', 'PAXG'][(i + k + 4) % 4], ['1H', '4H', '1D'][(k + 1) % 3]], true); const mon = plane(1.05, .62, new THREE.MeshBasicMaterial({ map: t, toneMapped: false }), .25, 1.3, k * 1.08, Math.PI / 2, 0, g); mon.rotation.y = Math.PI / 2 - k * .25; box(.04, .66, 1.09, M.black, .22, 1.3, k * 1.08, g).rotation.y = -k * .25; scr.push(mon); }
  box(.06, .4, .06, M.chrome, .2, .96, 0, g);
  // the nameplate card faces the aisle
  const card = textPlane(cardCanvas(p, 'glass'), 1.5, .94, -.79, .42, 0, -Math.PI / 2, true, g); card.scale.set(1, 1, 1);
  rbox(.62, .12, .62, .05, M.blackLeather, -.6 - .55 + 1.65, .52, 0, g); // chair stands at the screen side
  const ch = g.children[g.children.length - 1]; ch.position.set(1.15, .52, 0); rbox(.12, .9, .62, .05, M.blackLeather, 1.48, 1.0, 0, g);
  const [col] = st(p.status); const halo = new THREE.Mesh(new THREE.RingGeometry(1.95, 2.0, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(1.6), transparent: true, opacity: .6 })); halo.rotation.x = -Math.PI / 2; halo.position.y = .015; g.add(halo);
  register(p, [card, ...scr], { pos: new THREE.Vector3(x - 3.3, EYE, z), look: new THREE.Vector3(x, 1.0, z) });
}

// the lounge is its own module: a members' casino with a cigar lounge and a whisky bar (play chips only)
let LG = null;
function buildLounge(projects) {
  LG = buildCasinoLounge({ addLight, QL, mergeGeometries, scene, M, T, box, rbox, cyl, plane, floorPlane, rugPlane, light, glow, walls, ceiling, crest, textPlane, canvas, tex, anim, clickables, floors, projectDisplay, SERIF, MONO, BOTTLE, BOTTLE_M, buildAvatar, pose, camera, cam, R, SMALL, toast, el, body, LIGHT_K }, projects);
}

function buildStudio(projects) {
  const r = R.studio; r.win = 4; r.innerWin = null; r.cove = true;
  floorPlane(r.w, r.d, M.carpet, r.x, 0, r.z);
  for (let x = r.x - 7; x <= r.x + 7; x += 3.5) for (let z = r.z - 6; z <= r.z + 8; z += 4.5) { box(.3, .02, .3, M.ledWhite, x, r.h - .03, z); }
  walls(r, { s: [{ o: 9, w: 3.6, h: 4.6 }], n: [], e: [], w: [] }, M.acoustic, M.stone, M.stone); ceiling(r, M.ceilDark);
  // the screen, framed by velvet curtains
  const sz = r.z - r.d / 2 + .35; const scr = canvas(1600, 680, (g, w, h) => { const gr = g.createRadialGradient(w / 2, h / 2, 50, w / 2, h / 2, w * .6); gr.addColorStop(0, '#2a2018'); gr.addColorStop(1, '#050403'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.fillStyle = '#f3dfb0'; g.font = `500 130px ${SERIF}`; g.fillText('PARAGI STUDIO', w / 2, h / 2 - 10); g.fillStyle = 'rgba(233,225,210,.7)'; g.font = `500 36px ${MONO}`; g.fillText('NOW SHOWING · REELS, CLIPS AND MOTION', w / 2, h / 2 + 60); for (let i = 0; i < 6; i++) { g.strokeStyle = 'rgba(201,162,90,.7)'; g.strokeRect(110 + i * 235, h - 170, 200, 112); g.fillStyle = `hsl(${20 + i * 30},30%,${16 + i * 3}%)`; g.fillRect(112 + i * 235, h - 168, 196, 108); } });
  const sm = textPlane(scr, 13, 5.5, r.x, 4.6, sz + .09, 0, true); box(13.4, 5.9, .1, M.black, r.x, 4.6, sz);
  [-1, 1].forEach((s) => { const cg = new THREE.PlaneGeometry(2.6, 8.4, 96, 8), ps = cg.attributes.position; for (let i = 0; i < ps.count; i++) { const x = ps.getX(i), y = ps.getY(i); ps.setZ(i, .14 * Math.sin(x * 9.5) + .05 * Math.sin(x * 23 + y) + (y < -3.6 ? .1 * (-3.6 - y) * Math.sin(x * 6) : 0)); } cg.computeVertexNormals(); const c = new THREE.Mesh(cg, new THREE.MeshPhysicalMaterial({ color: 0x5e0c18, roughness: .75, sheen: 1, sheenColor: new THREE.Color(0xff8090), sheenRoughness: .35, side: THREE.DoubleSide })); c.position.set(r.x + s * 7.9, 4.2, sz + .35); c.castShadow = c.receiveShadow = true; scene.add(c); cyl(.04, .04, r.w - 1, M.gold, r.x, 8.5, sz + .35, 12).rotation.z = Math.PI / 2; });
  box(r.w - .6, .8, .4, M.velvet, r.x, r.h - .5, sz + .2); box(r.w - .6, .04, .04, M.led, r.x, r.h - .92, sz + .4);
  // tiered seating: rows of recliners rising to the back
  for (let row = 0; row < 4; row++) { const z = r.z - 2 + row * 2.4, y = row * .45; box(r.w - .6, y + .02, 2.4, M.carpet, r.x, y / 2, z); box(r.w - .6, .03, .03, M.led, r.x, y + .03, z - 1.18); for (let k = 0; k < 6; k++) { const x = r.x - 6.6 + k * 2.2 + (row % 2) * .4; inst('rseat', new RoundedBoxGeometry(.9, .45, .9, 2, .12), M.velvet, x, y + .35, z, 0); inst('rback', new RoundedBoxGeometry(.9, .9, .22, 2, .1), M.velvet, x, y + .8, z + .42, 0); inst('rarm', new THREE.BoxGeometry(1.1, .08, .9), M.blackLeather, x, y + .62, z, 0); } }
  // projector beam from the back wall
  const beam = new THREE.Mesh(new THREE.ConeGeometry(4.5, r.d - 2, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe6c0, transparent: true, opacity: .045, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); beam.rotation.x = -Math.PI / 2; beam.position.set(r.x, 5.6, r.z + .2); scene.add(beam);
  box(.8, .5, .8, M.black, r.x, 6.6, r.z + r.d / 2 - .6); glow(r.x, 6.6, r.z + r.d / 2 - 1.05, 1.4, scene, .9);
  light(r.x, 4, sz + 4, 0xffe2c0, 60, 16); light(r.x, 7.5, r.z + 2, 0xffc890, 60, 18); light(r.x - 6, 6, r.z - 2, 0xffc890, 30, 12); light(r.x + 6, 6, r.z - 2, 0xffc890, 30, 12);
  // posters for each Studio project on the side walls
  projects.forEach((p, i) => { const s = i % 2 ? 1 : -1, k = Math.floor(i / 2); projectDisplay(p, 'poster', r.x + s * (r.w / 2 - .26), 3.4, r.z - 4 + k * 5.5, -s * Math.PI / 2, 3.4, 2.1); });
}

// ---------------------------------------------------------------- outside: forecourt, gardens, villages, the far skyline
function buildGrounds() {
  const g = new THREE.Mesh(new THREE.CircleGeometry(600, 64), M.grass); g.rotation.x = -Math.PI / 2; g.position.y = -.02; g.receiveShadow = true; const uv = g.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 1200, uv.getY(i) * 1200); scene.add(g); floors.push(g);
  floorPlane(64, 52, M.paving, 0, 0, 41); floorPlane(10, 120, M.paving, 0, 0, 125);
  // portico: columns, canopy, steps
  for (let i = 0; i < 3; i++) box(16 - i * 1.2, .25, 2.2, M.stone, 0, .125 + i * .25, 16.4 + (2 - i) * .8);
  for (let i = -3; i <= 3; i++) { if (i === 0) continue; const x = i * 2.4; cyl(.38, .42, 10, M.white, x, 5, 21, 24); cyl(.5, .5, .3, M.gold, x, .15, 21, 24); cyl(.55, .48, .4, M.gold, x, 10, 21, 24); box(.04, 8.6, .04, M.led, x, 5, 21.42); }
  box(18, .8, 7.4, M.stone, 0, 10.6, 18.7); box(18.1, .06, .06, M.led, 0, 10.17, 22.4); box(18.2, .2, .2, M.gold, 0, 11.05, 22.42);
  textPlane(plaqueCanvas('PARAGI', 'PALACE · EST. 2026'), 7, 1.75, 0, 12.2, 15.25, 0); crest(0, 16.5, 15.3, 1.4, 0);
  const gl = glow(0, 9, 19, 14, scene, .25);
  for (const x of [-16.6, -12.2, 12.2, 16.6]) { box(.35, 13.4, .5, M.gold, x, 6.7, 15.45); box(.05, 12.6, .05, M.led, x, 6.7, 15.72); }
  for (const x of [-14.4, -6, 6, 14.4]) { const sp = new THREE.SpotLight(0xffd2a0, 260 * LIGHT_K, 30, .5, .6, 1.6); sp.position.set(x, .3, 17.2); sp.target.position.set(x, 12, 15); scene.add(sp); scene.add(sp.target); glow(x, .3, 17.2, 1.4, scene, .7); }
  [R.board, R.studio, R.trade, R.lounge].forEach((r) => { for (const s2 of [-1, 1]) box(r.w + WT + .8, .5, .1, M.white, r.x, r.h + .87, r.z + s2 * (r.d + WT + .8) / 2); });
  // reflecting pool with jets
  floorPlane(16, 7, M.water, 0, .06, 42); box(16.6, .35, .3, M.stone, 0, .17, 38.4); box(16.6, .35, .3, M.stone, 0, .17, 45.6); box(.3, .35, 7.5, M.stone, -8.3, .17, 42); box(.3, .35, 7.5, M.stone, 8.3, .17, 42); box(16, .04, .04, M.led, 0, .36, 38.3); box(16, .04, .04, M.led, 0, .36, 45.7);
  const jetM = new THREE.MeshBasicMaterial({ color: 0xcfe6ff, transparent: true, opacity: .35, depthWrite: false, blending: THREE.AdditiveBlending }); const jets = [];
  for (let i = 0; i < 9; i++) { const j = cyl(.04, .1, 1, jetM, -6.4 + i * 1.6, .5, 42, 8); j.castShadow = false; jets.push(j); } anim.push((t) => jets.forEach((j, i) => { const h = 1.6 + .9 * Math.sin(t * 1.6 + i * .7); j.scale.y = h; j.position.y = h / 2; }));
  // hedges, lamps and trees lining the court and the drive
  for (const s of [-1, 1]) { box(1, 1.1, 40, M.hedge, s * 31, .55, 42); for (let z = 20; z <= 64; z += 6) { inst('lamp', new THREE.CylinderGeometry(.05, .07, 3.6, 8), M.black, s * 27, 1.8, z); lantern(s * 27, z); } for (let z = 70; z <= 180; z += 9) { tree(s * 9, z); inst('lamp', new THREE.CylinderGeometry(.05, .07, 3.6, 8), M.black, s * 6, 1.8, z + 4); lantern(s * 6, z + 4); } }
  for (let i = 0; i < 70; i++) { const a = rnd() * Math.PI * 2, d = 90 + rnd() * 160; const x = Math.cos(a) * d, z = Math.sin(a) * d * .9 + 20; if (Math.abs(x) < 14 && z > 60) continue; tree(x, z); }
  // the city on the horizon, warm windows, no stars: the estate sits outside a modern city at dusk
  const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 16), new THREE.MeshBasicMaterial({ map: T.sky, side: THREE.BackSide, fog: false, depthWrite: false })); sky.renderOrder = -2; scene.add(sky);
  const cityM = new THREE.MeshBasicMaterial({ map: T.city, transparent: true, fog: false, depthWrite: false }); T.city.repeat.set(4, 1);
  const cy = new THREE.Mesh(new THREE.CylinderGeometry(560, 560, 70, 64, 1, true), cityM); cy.material.side = THREE.BackSide; cy.position.y = 30; cy.renderOrder = -1; scene.add(cy);
  const cloudT = tex(canvas(256, 128, (g, w, h) => { for (let i = 0; i < 26; i++) { const x = 30 + rnd() * (w - 60), y = 40 + rnd() * (h - 70), r = 18 + rnd() * 34; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(70,64,78,.35)'); gr.addColorStop(1, 'rgba(70,64,78,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); } }));
  for (let i = 0; i < 26; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudT, transparent: true, opacity: .55 + rnd() * .3, depthWrite: false, fog: false, color: 0xb0a0a8 })); const a = rnd() * Math.PI * 2, d = 40 + rnd() * 260; sp.position.set(Math.cos(a) * d, 110 + rnd() * 90, Math.sin(a) * d + 60); const sc = 90 + rnd() * 110; sp.scale.set(sc, sc * .45, 1); scene.add(sp); }
  const sun = new THREE.DirectionalLight(0xffc28a, .9); sun.position.set(-120, 60, 160); sun.target.position.set(0, 0, 0); sun.castShadow = renderer.shadowMap.enabled; sun.shadow.mapSize.set(QL.shadow || 512, QL.shadow || 512); const sc = sun.shadow.camera; sc.left = -90; sc.right = 90; sc.top = 90; sc.bottom = -90; sc.far = 400; sun.shadow.bias = -.0005; scene.add(sun); scene.add(sun.target);
  scene.add(new THREE.HemisphereLight(0x8a9cc4, 0x1a120c, .3));
  light(0, 8, 24, 0xffd2a0, 120, 34); light(0, 4, 42, 0xbfe0ff, 40, 20);
}
const LANT = { cap: new THREE.LatheGeometry([[0, .0], [.26, 0], [.22, .06], [.05, .2], [.03, .3], [0, .32]].map(([a, b]) => new THREE.Vector2(a, b)), 16), glass: new THREE.CylinderGeometry(.14, .11, .42, 16), base: new THREE.CylinderGeometry(.16, .1, .08, 16), arm: new THREE.TorusGeometry(.16, .015, 6, 16, Math.PI) };
function lantern(x, z) { inst('lglass', LANT.glass, M.ledWhite, x, 3.85, z); inst('lcap', LANT.cap, M.black, x, 4.06, z); inst('lbase', LANT.base, M.black, x, 3.62, z); inst('lpost', new THREE.CylinderGeometry(.09, .12, .3, 12), M.black, x, .15, z); }
function tree(x, z) { const s = .8 + rnd() * .7; inst('trunk', new THREE.CylinderGeometry(.18, .26, 3, 7), M.trunk, x, 1.5 * s, z, 0, s); inst('crown', new THREE.IcosahedronGeometry(1.9, 3), M.leaf, x, 4 * s, z, rnd() * 3, s * 1.1, s * 1.3); inst('crown2', new THREE.IcosahedronGeometry(1.3, 3), M.leaf, x + .5 * s, 5.3 * s, z - .3 * s, rnd() * 3, s); }

const VILLAGES = [];
function buildVillage(d, cx, cz, projects, idx) {
  const name = d.name, ry0 = Math.atan2(-cx, 30 - cz); // face the palace
  const v = { k: 'v_' + d.id, x: cx, z: cz, name: name + ' Village', sub: d.tag || name, district: d.id, r: 22 }; VILLAGES.push(v); R[v.k] = v;
  const disc = new THREE.Mesh(new THREE.CircleGeometry(15, 48), M.paving); disc.rotation.x = -Math.PI / 2; disc.position.set(cx, .01, cz); disc.receiveShadow = true; const uv = disc.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 30, uv.getY(i) * 30); scene.add(disc); floors.push(disc);
  const rg = new THREE.Mesh(new THREE.RingGeometry(15, 15.15, 64), M.led); rg.rotation.x = -Math.PI / 2; rg.position.set(cx, .02, cz); scene.add(rg);
  // a slim spire with the village name, then cottages round the green
  cyl(.25, .5, 9, M.white, cx, 4.5, cz, 6); cyl(.06, .06, 8, M.led, cx, 4.6, cz + .42, 6); const tip = new THREE.Mesh(new THREE.OctahedronGeometry(.7), M.gold); tip.position.set(cx, 9.6, cz); scene.add(tip); glow(cx, 9.6, cz, 4, scene, .6);
  textPlane(plaqueCanvas(name.toUpperCase(), 'VILLAGE'), 4, 1, cx + Math.sin(ry0) * .8, 2.4, cz + Math.cos(ry0) * .8, ry0);
  light(cx, 6, cz, 0xffd2a0, 60, 26);
  const n = Math.max(5, projects.length + 3); let pi = 0;
  for (let i = 0; i < n; i++) { const a = ry0 + Math.PI + (i / n) * Math.PI * 2 + Math.PI / n, x = cx + Math.sin(a) * 10, z = cz + Math.cos(a) * 10, face = a + Math.PI; const p = (i % Math.ceil(n / Math.max(1, projects.length)) === 0) ? projects[pi++] : null; cottage(x, z, face, p, v); }
  while (pi < projects.length) { const a = ry0 + pi, x = cx + Math.sin(a) * 18, z = cz + Math.cos(a) * 18; cottage(x, z, a + Math.PI, projects[pi++], v); }
  for (let i = 0; i < 10; i++) { const a = rnd() * 6.28; tree(cx + Math.cos(a) * (19 + rnd() * 6), cz + Math.sin(a) * (19 + rnd() * 6)); }
  return v;
}
function cottage(x, z, ry, p, v) {
  // a small modern villa: stone plinth, white walls, timber cladding, a full-height glass front lit from inside, cantilevered roof
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
  const W = p ? 5.6 : 4.4, D = p ? 4.8 : 3.8, H = p ? 3.4 : 3;
  box(W + .6, .35, D + .6, M.stone, 0, .175, 0, g); box(W + .62, .03, .03, M.ledSoft, 0, .36, D / 2 + .31, g);
  box(.3, H, D, M.white, -W / 2 + .15, H / 2 + .35, 0, g); box(W, H, .3, M.white, 0, H / 2 + .35, -D / 2 + .15, g);
  box(.3, H, D, M.wood, W / 2 - .15, H / 2 + .35, 0, g);
  box(.08, H, .08, M.black, -W / 2 + .3, H / 2 + .35, D / 2 - .1, g); box(.08, H, .08, M.black, W / 2 - .3, H / 2 + .35, D / 2 - .1, g); box(.06, H, .06, M.black, W * .1, H / 2 + .35, D / 2 - .1, g);
  const gf = box(W - .6, H, .04, M.glass, 0, H / 2 + .35, D / 2 - .1, g); gf.castShadow = false;
  const roof = box(W + 1.4, .28, D + 1.6, M.black, 0, H + .49, .3, g); box(W + 1.4, .05, .05, M.led, 0, H + .33, D / 2 + 1.1, g); box(.05, .05, D + 1.6, M.led, -W / 2 - .7, H + .33, .3, g); box(.05, .05, D + 1.6, M.led, W / 2 + .7, H + .33, .3, g);
  // warm room behind the glass: back wall glow, floor, a lamp, a sofa
  plane(W - .7, H - .1, new THREE.MeshBasicMaterial({ map: T.roomGlow, color: new THREE.Color(1, 1, 1).multiplyScalar(p ? 1 : .7) }), 0, H / 2 + .35, -D / 2 + .32, 0, 0, g);
  box(W - .6, .02, D - .5, M.wood, 0, .37, 0, g);
  rbox(1.8, .4, .7, .1, M.blackLeather, -W / 4, .6, -D / 2 + .9, g); cyl(.02, .02, 1.6, M.gold, W / 3, 1.15, -D / 2 + .7, 6, g); glow(W / 3, 1.95, -D / 2 + .7, .9, g, .8);
  // lantern by the door and a planter
  cyl(.05, .05, 1.4, M.black, W / 2 + .3, .7 + .35, D / 2 + .5, 6, g); glow(W / 2 + .3, 1.85, D / 2 + .5, .7, g, .9); box(.18, .26, .18, M.ledWhite, W / 2 + .3, 1.85, D / 2 + .5, g);
  box(1.2, .5, .5, M.stone, -W / 2 + .7, .6, D / 2 + .6, g); for (let k = 0; k < 3; k++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(.32, 1), M.leaf); m.position.set(-W / 2 + .35 + k * .35, 1.05, D / 2 + .6); g.add(m); }
  if (p) {
    box(1.8, .06, .8, M.blackMarble, W / 6, 1.1, -.2, g); box(.06, .74, .06, M.chrome, W / 6 - .8, .73, -.2, g); box(.06, .74, .06, M.chrome, W / 6 + .8, .73, -.2, g);
    const sc = textPlane(cardCanvas(p, 'glass'), 2.5, 1.56, W / 6, 2.35, -D / 2 + .36, 0, true, g);
    const sign = textPlane(plaqueCanvas(p.name.toUpperCase().slice(0, 18), st(p.status)[1].toUpperCase()), 2.8, .7, 0, H + .49, D / 2 + 1.11, 0, true, g);
    const [col] = st(p.status); box(W - .6, .05, .05, new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(2) }), 0, .4, D / 2 - .05, g);
    const dir = new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry)); register(p, [sc, sign, gf], { pos: new THREE.Vector3(x, EYE, z).addScaledVector(dir, 4.8), look: new THREE.Vector3(x, 1.9, z) });
    light(x + Math.sin(ry) * .5, 2.6, z + Math.cos(ry) * .5, 0xffcf96, 30, 8);
  }
}

// ---------------------------------------------------------------- locations, routes, walking
const H0 = new THREE.Vector3(0, EYE, 3);
const NODES = { hall: [0, 3], hallS: [0, 12.5], porch: [0, 18], court: [0, 30], poolL: [-11, 42], poolR: [11, 42], courtS: [0, 54], nw: [-9, -11], nw2: [-9, -16.5], ne: [9, -11], ne2: [9, -16.5], e: [13, 0], e2: [19.5, 0], w: [-13, 0], w2: [-19.5, 0],
  // up the grand stair: [x, z, floor height]
  st0: [0, -4.6, 0], stm: [0, -9.3, 2.5], land: [0, -13.3, Y1], flW: [-6.6, -13.65, Y1 + .2], flW2: [-9.3, -13.65, (Y1 + Y2) / 2], galW: [-13.4, -13.5, Y2], dW: [-15, -13.9, Y2], dW2: [-15, -16.4, Y2],
  ug: [-6, -18.4, Y2], ugW: [-10, -20.4, Y2], ugE: [8, -20.4, Y2], ug0: [0, -20, Y2], rs0: [0, -23, Y2], rs1: [0, -34.9, Y3], rs2: [3.4, -35.3, Y3] };
const UP = ['st0', 'stm', 'land', 'flW', 'flW2', 'galW'], UPE = ['st0', 'stm', 'land', 'flE', 'flE2', 'galE'];
['flW', 'flW2', 'galW'].forEach((k) => { const [x, z, y] = NODES[k]; NODES[k.replace('W', 'E')] = [-x, z, y]; });
const LOC = {
  hall: { via: [], pos: [0, EYE, 12], look: [0, 6, -14] },
  board: { via: ['nw', 'nw2'], pos: [-7.4, 2.5, -19.6], look: [-10.8, 1.2, -31] },
  studio: { via: ['ne', 'ne2'], pos: [12.5, 3.7, -20.2], look: [10, 3.2, -37] },
  trade: { via: ['e', 'e2'], pos: [25, 2.3, 7], look: [55, 3.2, -2] },
  lounge: { via: ['w', 'w2'], pos: [-23.2, EYE, 4.2], look: [-46, 1.5, -2.5] },
  grounds: { via: ['hallS', 'porch', 'court', 'poolL'], pos: [2.5, 3.4, 64], look: [0, 7.5, 14] },
  balcony: { via: UP, pos: [-16.4, Y2 + EYE, -5.5], look: [6, 4.5, 4], name: 'The Balcony', sub: 'Over the Grand Hall', floor: 1 },
  gallery: { via: [...UP, 'dW', 'dW2'], pos: [-12.5, Y2 + EYE, -17], look: [6, Y2 + 1.7, -20.6] },
  study: { via: [...UP, 'dW', 'dW2', 'ug', 'ugW'], pos: [-4.6, Y2 + EYE, -23.4], look: [-12.6, Y2 + 1.5, -33.5] },
  vault: { via: [...UP, 'dW', 'dW2', 'ug', 'ugE'], pos: [10, Y2 + EYE, -23.4], look: [10, Y2 + 1.2, -35] },
  roof: { via: [...UP, 'dW', 'dW2', 'ug', 'ug0', 'rs0', 'rs1', 'rs2'], pos: [13.5, Y3 + EYE, -33.5], look: [-3, Y3 + 1.2, -21] },
};
function villageLoc(v, ps) { const pv = ps && ps.find((p) => p._view); if (pv) { const d = new THREE.Vector3().subVectors(pv._view.pos, pv._view.look).setY(0).normalize(); const side = v.x < 0 ? 'poolL' : 'poolR'; NODES['p_' + v.k] = [v.x * .5, (v.z + 54) / 2]; const pos = pv._view.pos.clone().addScaledVector(d, 4); LOC[v.k] = { via: ['hallS', 'porch', 'court', side, 'courtS', 'p_' + v.k], pos: [pos.x, 2.2, pos.z], look: [pv._view.look.x, 2.2, pv._view.look.z] }; return; } const dx = -v.x, dz = 30 - v.z, L = Math.hypot(dx, dz); const side = v.x < 0 ? 'poolL' : 'poolR'; NODES['p_' + v.k] = [v.x * .5, (v.z + 54) / 2]; LOC[v.k] = { via: ['hallS', 'porch', 'court', side, 'courtS', 'p_' + v.k], pos: [v.x + dx / L * 6.5 + dz / L * 2, 2.1, v.z + dz / L * 6.5 - dx / L * 2], look: [v.x - dx / L * 10, 2.0, v.z - dz / L * 10] }; }
const node = (k) => new THREE.Vector3(NODES[k][0], (NODES[k][2] || 0) + EYE, NODES[k][1]);

const cam = { yaw: 0, pitch: 0, fly: null, vel: new THREE.Vector3(), here: 'grounds', foot: null };
function setLook(from, to) { const d = new THREE.Vector3().subVectors(to, from); cam.yaw = Math.atan2(-d.x, -d.z); cam.pitch = Math.atan2(d.y, Math.hypot(d.x, d.z)); }
function lookVec() { return new THREE.Vector3(-Math.sin(cam.yaw) * Math.cos(cam.pitch), Math.sin(cam.pitch), -Math.cos(cam.yaw) * Math.cos(cam.pitch)); }
function regionAt(p) {
  for (const [k, r] of Object.entries(R)) { if (k.startsWith('v_')) { if (Math.hypot(p.x - r.x, p.z - r.z) < r.r) return k; continue; } const y0 = r.y || 0; if (p.y < y0 - .3 || p.y > y0 + r.h) continue; if (Math.abs(p.x - r.x) < r.w / 2 && Math.abs(p.z - r.z) < r.d / 2) return k; }
  for (const ps of PASS) if (p.y < 6 && p.x > ps.x0 - .2 && p.x < ps.x1 + .2 && p.z > ps.z0 - .2 && p.z < ps.z1 + .2) return 'pass';
  return p.z > 15 && p.y < 60 ? 'grounds' : null;
}
// walking: every floor, stair and balcony is a surface with a height. You can step onto one whose height is close to
// where your feet are, so stairs climb, balconies stop at the rail and you can't walk off the landing.
const SURF = [];
function surf(x0, x1, z0, z1, y, not) { SURF.push({ x0, x1, z0, z1, y: typeof y === 'function' ? y : () => y, not }); }
const clamp01 = (v) => Math.max(0, Math.min(1, v));
function buildSurfaces() {
  const m = .45;
  for (const [k, r] of Object.entries(R)) {
    if (k.startsWith('v_') || k === 'hall' || k === 'ustair' || k === 'roof') continue;
    const y = k === 'studio' ? (x, z) => Math.max(0, (z - (r.z - 3.2)) / 2.4) * .45 : (r.y || 0);
    surf(r.x - r.w / 2 + m, r.x + r.w / 2 - m, r.z - r.d / 2 + m, r.z + r.d / 2 - m, y);
  }
  PASS.forEach((ps) => surf(ps.x0, ps.x1, ps.z0 - .2, ps.z1 + .2, 0));
  surf(-2000, 2000, 15.6, 2000, 0); surf(-2000, -60, -2000, 2000, 0); surf(60, 2000, -2000, 2000, 0); // the grounds
  const h = R.hall; // the hall floor, less the stair and the landing
  surf(-h.w / 2 + m, h.w / 2 - m, -h.d / 2 + m, h.d / 2 - m, 0, (x, z) => (Math.abs(x) < 3.7 && z < -6.15) || (Math.abs(x) < 6.2 && z < -12.3));
  surf(-3.3, 3.3, -12.45, -6.1, (x, z) => clamp01((-6.2 - z) / 6.24) * Y1); // the first flight
  surf(-6, 6, -14.55, -12.4, Y1); // the landing under the crest
  for (const sg of [-1, 1]) {
    const a = sg < 0 ? [-12.5, -6] : [6, 12.5];
    surf(a[0], a[1], -14.55, -12.75, (x) => Y1 + clamp01((Math.abs(x) - 6) / 6.24) * (Y2 - Y1)); // the return flights
    const g = sg < 0 ? [-17.55, -12.3] : [12.3, 17.55];
    surf(g[0], g[1], -14.55, -12.2, Y2); // the balcony along the north wall
    surf(sg < 0 ? -17.55 : 15.2, sg < 0 ? -15.2 : 17.55, -12.3, -3.3, Y2); // and down the side walls
    surf(sg * 15 - 1, sg * 15 + 1, -15.8, -14.3, Y2); // the door up to the Long Gallery
  }
  [-10, 0, 10].forEach((x) => surf(x - 1.2, x + 1.2, -22.7, -21.3, Y2)); // gallery doors: study, roof stair, vault
  const u = R.ustair; surf(u.x - 1.6, u.x + 1.6, u.z - u.d / 2 + .4, u.z + u.d / 2 - .1, (x, z) => Y2 + clamp01((-23 - z) / 11) * (Y3 - Y2));
  const rf = R.roof; surf(rf.x - rf.w / 2 + .6, rf.x + rf.w / 2 - .6, rf.z - rf.d / 2 + .3, rf.z + rf.d / 2 - .6, Y3, (x, z) => Math.abs(x) < 2.3 && z > -34.2 && z < -21.4);
}
function floorAt(x, z, foot, tol = .8) {
  let best = null, bd = 1e9;
  for (const s of SURF) { if (x < s.x0 || x > s.x1 || z < s.z0 || z > s.z1 || (s.not && s.not(x, z))) continue; const y = s.y(x, z), d = Math.abs(y - foot); if (d <= tol && d < bd) { bd = d; best = y; } }
  return best;
}
// the floor under a point in the air (after a flight): the highest surface below the eye
function groundUnder(p) { let best = null; for (const s of SURF) { if (p.x < s.x0 || p.x > s.x1 || p.z < s.z0 || p.z > s.z1 || (s.not && s.not(p.x, p.z))) continue; const y = s.y(p.x, p.z); if (y <= p.y - .4 && (best === null || y > best)) best = y; } return best; }
function walkable(p) { return floorAt(p.x, p.z, p.y - EYE, 1.2) !== null; }
const levelOf = (y) => (y < 3.5 ? 0 : y < 13.5 ? 1 : 2);
// the route already walked to where you stand: on the stairs or a balcony, the part of the stair chain behind you
function viaHere(from) {
  let here = regionAt(from) || cam.here; if (here === 'ustair') here = from.z > -27 ? 'gallery' : 'roof';
  if (here === 'hall' && from.y > EYE + .5) { const ch = from.x > .5 ? UPE : UP; let bi = 0, bd = 1e9; ch.forEach((n, i) => { const d = node(n).distanceTo(from); if (d < bd) { bd = d; bi = i; } }); return { here, a: ch.slice(0, bi + 1) }; }
  return { here, a: (LOC[here] || LOC.hall).via };
}
function routeTo(k, view) {
  const from = camera.position.clone(); const { here, a } = viaHere(from), b = LOC[k].via;
  let c = 0; while (c < a.length && c < b.length && a[c] === b[c]) c++;
  const pts = [from]; const back = a.slice(c).reverse(); const fwd = b.slice(c);
  // skip the first back-node if we are already past it toward the hall
  back.forEach((n) => pts.push(node(n))); if (c === 0 && (a.length || b.length) && !(here === 'hall' && !b.length)) pts.push(H0.clone()); fwd.forEach((n) => pts.push(node(n)));
  const dest = view ? view.pos.clone() : new THREE.Vector3(...LOC[k].pos), look = view ? view.look.clone() : new THREE.Vector3(...LOC[k].look); pts.push(dest);
  const clean = [pts[0]]; for (let i = 1; i < pts.length; i++) if (pts[i].distanceTo(clean[clean.length - 1]) > .8) clean.push(pts[i]);
  if (clean.length < 2) clean.push(dest.clone().add(new THREE.Vector3(0, .001, 0)));
  const curve = new THREE.CatmullRomCurve3(clean, false, 'centripetal', .5); const len = curve.getLength();
  cam.fly = { curve, t: 0, dur: REDUCED ? .01 : Math.max(1.4, Math.min(9, len / 6.5)), look, yaw0: cam.yaw, pitch0: cam.pitch, k };
  showTitle(k);
}
const ease = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
function stepFly(dt) {
  const f = cam.fly; f.t = Math.min(1, f.t + dt / f.dur); const e = ease(f.t); const p = f.curve.getPointAt(e); camera.position.copy(p);
  const ahead = f.curve.getPointAt(Math.min(1, e + .04)); const tan = ahead.sub(p); tan.y = 0;
  const endW = Math.max(0, Math.min(1, (f.t - .55) / .45)), startW = Math.min(1, f.t / .2);
  const toEnd = new THREE.Vector3().subVectors(f.look, p); const yE = Math.atan2(-toEnd.x, -toEnd.z), pE = Math.atan2(toEnd.y, Math.hypot(toEnd.x, toEnd.z));
  const yT = tan.lengthSq() > 1e-6 ? Math.atan2(-tan.x, -tan.z) : yE;
  const mix = (a, b, w) => { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return a + d * w; };
  if (f.aim) { const ta = new THREE.Vector3().subVectors(f.aim, p); const yA = Math.atan2(-ta.x, -ta.z), pA = Math.atan2(ta.y, Math.hypot(ta.x, ta.z)); const w2 = ease(Math.max(0, Math.min(1, (f.t - .78) / .22))); cam.yaw = mix(yA, yE, w2); cam.pitch = mix(pA, pE, w2); }
  else { let y = mix(f.yaw0, yT, startW); y = mix(y, yE, ease(endW)); cam.yaw = y; cam.pitch = mix(f.pitch0 * (1 - startW), pE, ease(endW)); }
  if (f.t >= 1) { cam.here = f.k; cam.fly = null; cam.foot = null; onArrive(f.k); if (f.then) f.then(); }
}

// ---------------------------------------------------------------- UI
let DATA = null; const PROJ = []; let PROJ_ALL = [];
const fmt = (s) => String(s == null ? '' : s);
function toast(msg) { const w = $('#pl-toasts'); if (!w) return; const t = el('div', 'pl-toast', msg); w.append(t); requestAnimationFrame(() => t.classList.add('on')); setTimeout(() => { t.classList.remove('on'); setTimeout(() => t.remove(), 600); }, 4200); while (w.children.length > 4) w.firstChild.remove(); }
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function showTitle(k) { const r = R[k] || (LOC[k] && LOC[k].name ? LOC[k] : null) || (k === 'grounds' ? { name: 'The Grounds', sub: 'Paragi Palace' } : null); if (!r) return; const t = $('#pl-title'); t.querySelector('b').textContent = r.name; t.querySelector('small').textContent = r.sub; t.classList.remove('on'); void t.offsetWidth; t.classList.add('on'); document.querySelectorAll('#pl-rooms button').forEach((b) => b.classList.toggle('here', b.dataset.go === k)); }
function onArrive() { body.classList.add('arrived'); }
function counts(projs) { const n = projs.filter((p) => p.status === 'needs').length; return n ? { t: n + ' need' + (n > 1 ? '' : 's') + ' you', c: '#ff8a8a' } : { t: projs.length + ' project' + (projs.length === 1 ? '' : 's'), c: '#c9d2e0' }; }
function buildMenu(groups) {
  const nav = $('#pl-rooms'); nav.textContent = '';
  const head = (t) => nav.append(el('p', 'pl-floor', t));
  const add = (k, label, sub, c) => { const b = el('button', 'pl-room'); b.type = 'button'; b.dataset.go = k; b.append(el('b', null, label), el('small', null, sub)); if (c) b.classList.add('warn'); b.addEventListener('click', () => { closePanel(); closeMeeting(); if (seated) stand(); routeTo(k); body.classList.remove('menu-open'); }); nav.append(b); };
  head('Ground floor'); add('hall', 'Grand Hall', 'The way in to every room');
  [['board', 'hq'], ['trade', 'fiby'], ['lounge', 'betting'], ['studio', 'studio']].forEach(([k, d]) => { const ps = groups[d] || []; const c = counts(ps); add(k, R[k].name.replace('The ', ''), R[k].sub + ' · ' + c.t, c.c !== '#c9d2e0'); });
  const allNeeds = PROJ_ALL.filter((p) => p.status === 'needs').length;
  head('Upper floor'); add('gallery', 'Long Gallery', 'Every business · wins and losses'); add('study', "Owner's Study", allNeeds ? allNeeds + ' need you today' : 'Your desk and today\'s brief', allNeeds > 0); add('vault', 'The Vault', body.dataset.summary ? 'Money in and out' : 'Money · hidden for your login'); add('balcony', 'The Balcony', 'Over the Grand Hall');
  head('Roof'); add('roof', 'Observatory', 'Business map · back to space');
  head('Grounds'); add('grounds', 'The Grounds', 'Outside the palace');
  VILLAGES.forEach((v) => { const ps = groups[v.district] || []; const c = counts(ps); add(v.k, v.name, c.t, c.c !== '#c9d2e0'); });
}
function openPanel(p) {
  const pn = $('#pl-panel'); pn.textContent = ''; const [col, lab] = st(p.status);
  const x = el('button', 'pl-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Close'); x.addEventListener('click', closePanel);
  const head = el('div', 'pl-ph'); head.append(el('small', null, p._room), el('h3', null, p.name)); const pill = el('span', 'pl-pill', lab); pill.dataset.s = p.status; head.append(pill);
  pn.append(x, head);
  [['Now', p.now], ['Next step', p.next], ['Waiting on', p.wait], ['Best result', p.best]].forEach(([k, v]) => { if (!v) return; const b = el('div', 'pl-f'); b.append(el('small', null, k), el('p', null, v)); if (k === 'Waiting on') b.classList.add('warn'); pn.append(b); });
  (p.metrics || []).forEach((m) => { const b = el('div', 'pl-f'); b.append(el('small', null, m.label), el('p', null, fmt(m.value) + (m.note ? ' · ' + m.note : ''))); pn.append(b); });
  const kids = (p.children || []).slice(0, 14); if (kids.length) { const ul = el('ul', 'pl-kids'); kids.forEach((c) => { const li = el('li'); const dot = el('i'); dot.dataset.s = c.status; li.append(dot, el('span', null, c.name), el('em', null, st(c.status)[1])); ul.append(li); }); pn.append(ul); if ((p.children || []).length > 14) pn.append(el('p', 'pl-more', `${p.children.length - 14} more in the full map.`)); }
  const links = (p.links || []).filter((l) => /^https:\/\//.test(l.url || '')); if (links.length) { const lw = el('div', 'pl-links'); links.forEach((l) => { const a = el('a', null, l.label + ' ↗'); a.href = l.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; lw.append(a); }); pn.append(lw); }
  if (p.source) pn.append(el('p', 'pl-src', 'Source: ' + p.source));
  pn.classList.add('on'); pn.setAttribute('aria-hidden', 'false');
}
// fly to a project and open its card: the same thing a tap on its screen does
function goProject(p) {
  if (seated) stand(); openPanel(p); if (!p._view || !p._loc || !LOC[p._loc] || camera.position.distanceTo(p._view.pos) < 1.5) return;
  const here = regionAt(camera.position) || cam.here;
  if (here === p._loc) { const c = new THREE.CatmullRomCurve3([camera.position.clone(), p._view.pos.clone()]); cam.fly = { curve: c, t: 0, dur: Math.max(.9, c.getLength() / 5), look: p._view.look.clone(), yaw0: cam.yaw, pitch0: cam.pitch, k: p._loc }; } else routeTo(p._loc, p._view);
}
// quick find: Ctrl+K, Cmd+K or / . Type a room, a project or a thing to do, Enter flies you there.
let findEl = null;
function findItems() {
  const out = [];
  Object.keys(LOC).forEach((k) => { const r = R[k], nm = (r && r.name) || LOC[k].name || (k === 'grounds' ? 'The Grounds' : null); if (!nm) return; out.push({ kind: 'Room', name: nm, sub: (r && r.sub) || LOC[k].sub || '', go: () => { if (seated) stand(); closePanel(); routeTo(k); } }); });
  PROJ_ALL.forEach((p) => out.push({ kind: st(p.status)[1], name: p.name, sub: p._room || '', dot: st(p.status)[0], go: () => goProject(p) }));
  const doIt = (name, sub, f) => out.push({ kind: 'Do', name, sub, go: f });
  doIt('Play blackjack', "The Smokers' Lounge · play chips", () => sit('casino')); doIt('Play roulette', "The Smokers' Lounge · play chips", () => sit('roulette')); doIt('Play the slots', "The Smokers' Lounge · play chips", () => sit('slots'));
  doIt('A whisky at the bar', "The Smokers' Lounge", () => sit('bar')); doIt('Choose a cigar', "The Smokers' Lounge · the humidor", () => ACTS.humidor());
  doIt("Today's brief", "The Owner's Study", () => openBrief()); doIt('Back to space', 'The Paragi HQ map', () => ACTS.space()); doIt(third ? 'First person view' : 'Third person view', 'Switch view (V)', () => setView(!third));
  return out;
}
function openFind() {
  if (!findEl) {
    findEl = el('section', 'pl-find'); findEl.id = 'pl-find'; findEl.setAttribute('role', 'dialog'); findEl.setAttribute('aria-label', 'Find a room or a project');
    const inp = el('input'); inp.type = 'search'; inp.placeholder = 'Find a room, a project or something to do…'; inp.setAttribute('aria-label', 'Search the palace'); inp.autocomplete = 'off';
    const list = el('ul'); list.setAttribute('role', 'listbox'); findEl.append(inp, list, el('small', null, '↑ ↓ to pick · Enter to go · Esc to close')); document.body.append(findEl);
    let items = [], sel = 0;
    const draw = () => { list.textContent = ''; items.slice(0, 9).forEach((it, i) => { const li = el('li'); li.setAttribute('role', 'option'); li.setAttribute('aria-selected', String(i === sel)); const d = el('i'); if (it.dot) d.style.background = it.dot; li.append(d, el('b', null, it.name), el('span', null, it.sub), el('em', null, it.kind)); li.addEventListener('click', () => { closeFind(); it.go(); }); list.append(li); }); };
    const filter = () => { const q = inp.value.trim().toLowerCase(); const all = findItems(); items = !q ? all.filter((it) => it.kind !== 'Do' || /blackjack|whisky|brief/i.test(it.name)).sort((a, b) => (b.kind === 'Needs you') - (a.kind === 'Needs you')) : all.map((it) => { const h = (it.name + ' ' + it.sub + ' ' + it.kind).toLowerCase(); const sc = it.name.toLowerCase().startsWith(q) ? 3 : h.includes(q) ? 2 : q.split(/\s+/).every((w) => h.includes(w)) ? 1 : 0; return [sc, it]; }).filter(([sc]) => sc).sort((a, b) => b[0] - a[0]).map(([, it]) => it); sel = 0; draw(); };
    inp.addEventListener('input', filter);
    inp.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); closeFind(); } else if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(Math.min(8, items.length - 1), sel + 1); draw(); } else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); draw(); } else if (e.key === 'Enter' && items[sel]) { e.preventDefault(); const it = items[sel]; closeFind(); it.go(); } });
    findEl.addEventListener('pointerdown', (e) => { if (e.target === findEl) closeFind(); });
    findEl._open = () => { inp.value = ''; filter(); setTimeout(() => inp.focus(), 30); };
  }
  findEl.classList.add('on'); findEl._open();
}
function closeFind() { if (findEl) findEl.classList.remove('on'); }
// the "needs you" button: each press flies to the next project waiting on you
let needIdx = -1;
function nextNeed() { const ns = PROJ_ALL.filter((p) => p.status === 'needs'); if (!ns.length) { toast('Nothing needs you right now.'); return; } needIdx = (needIdx + 1) % ns.length; const p = ns[needIdx]; toast((needIdx + 1) + ' of ' + ns.length + ' needing you: ' + p.name); goProject(p); }
function setupNeeds() { const n = PROJ_ALL.filter((p) => p.status === 'needs').length; document.querySelectorAll('[data-pl=needs]').forEach((b) => { b.hidden = !n; const c = b.querySelector('b'); if (c) c.textContent = String(n); b.addEventListener('click', nextNeed); }); }
// what changed since you were last here: kept in this browser only
function sinceLastVisit(pr, delay) {
  let prev = null; try { prev = JSON.parse(localStorage.getItem('pl_seen') || 'null'); } catch { /* private mode */ }
  const now = { snap: DATA && DATA.snapshot, s: Object.fromEntries(pr.map((p) => [p.id, p.status])), at: Date.now() };
  try { localStorage.setItem('pl_seen', JSON.stringify(now)); } catch { /* */ }
  if (!prev || !prev.s || prev.snap === now.snap) return;
  const fresh = pr.filter((p) => !(p.id in prev.s)), moved = pr.filter((p) => p.id in prev.s && prev.s[p.id] !== p.status), gone = Object.keys(prev.s).filter((id) => !now.s[id]).length;
  const n = fresh.length + moved.length + gone; if (!n) return;
  setTimeout(() => {
    toast('Since your last visit: ' + n + (n === 1 ? ' change' : ' changes') + ' (snapshot ' + hhmm(now.snap) + ').');
    moved.sort((a, b) => (b.status === 'needs') - (a.status === 'needs')).slice(0, 3).forEach((p, i) => setTimeout(() => toast(p.name + ': ' + st(prev.s[p.id])[1] + ' → ' + st(p.status)[1]), 900 * (i + 1)));
    if (fresh.length) setTimeout(() => toast('New: ' + fresh.slice(0, 3).map((p) => p.name).join(', ') + (fresh.length > 3 ? ' and ' + (fresh.length - 3) + ' more' : '')), 3200);
  }, delay);
}
function closePanel() { const pn = $('#pl-panel'); pn.classList.remove('on'); pn.setAttribute('aria-hidden', 'true'); }

// minimap: the floor plan, with you on it
const mm = $('#pl-map'), mg = mm.getContext('2d');
function drawMap() {
  const w = mm.width = mm.clientWidth * 2, h = mm.height = mm.clientHeight * 2; mg.clearRect(0, 0, w, h); const cx = w / 2, cy = h * .42, S = w / 150;
  const P = (x, z) => [cx + x * S, cy + z * S]; const lv = levelOf(cam.foot ?? (groundUnder(camera.position) ?? 0));
  if (!lv) { mg.strokeStyle = 'rgba(201,162,90,.35)'; mg.lineWidth = 2; VILLAGES.forEach((v) => { const [a, b] = P(v.x, v.z); mg.beginPath(); mg.arc(a, b, 6 * S, 0, 7); mg.stroke(); }); }
  for (const [k, r] of Object.entries(R)) { if (k.startsWith('v_')) continue; const fl = r.floor || 0; if (k === 'hall' ? lv === 2 : fl !== lv) continue; const [a, b] = P(r.x - r.w / 2, r.z - r.d / 2); mg.fillStyle = cam.here === k ? 'rgba(201,162,90,.35)' : 'rgba(255,255,255,.06)'; mg.fillRect(a, b, r.w * S, r.d * S); mg.strokeStyle = 'rgba(201,162,90,.8)'; mg.strokeRect(a, b, r.w * S, r.d * S); }
  mg.fillStyle = 'rgba(243,223,176,.85)'; mg.font = `500 ${Math.round(w * .055)}px ${MONO}`; mg.textAlign = 'center'; mg.fillText(['GROUND FLOOR', 'UPPER FLOOR', 'ROOF'][lv], cx, h * .86); mg.textAlign = 'left';
  const [x, y] = P(camera.position.x, camera.position.z); mg.save(); mg.translate(x, y); mg.rotate(-cam.yaw); mg.fillStyle = 'rgba(255,220,160,.25)'; mg.beginPath(); mg.moveTo(0, 0); mg.arc(0, 0, 26, -Math.PI / 2 - .5, -Math.PI / 2 + .5); mg.fill(); mg.fillStyle = '#ffe2b0'; mg.beginPath(); mg.arc(0, 0, 5, 0, 7); mg.fill(); mg.restore();
}

// ---------------------------------------------------------------- input: drag to look, keys to walk, tap to go
const keys = {}; let drag = null, moved = 0;
const cv = renderer.domElement;
cv.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY }; moved = 0; cv.setPointerCapture(e.pointerId); });
cv.addEventListener('pointermove', (e) => { if (!drag) { hover(e); return; } const dx = e.clientX - drag.x, dy = e.clientY - drag.y; moved += Math.abs(dx) + Math.abs(dy); drag = { x: e.clientX, y: e.clientY }; if (moved > 4) { cam.fly = null; cam.yaw += dx * .0042; cam.pitch = Math.max(-1.1, Math.min(1.1, cam.pitch + dy * .0036)); } });
cv.addEventListener('pointerup', (e) => { if (drag && moved < 6) tap(e); drag = null; });
cv.addEventListener('wheel', (e) => { e.preventDefault(); if (DRIVE && DRIVE.driving) return; cam.fly = null; const f = lookVec(); f.y = 0; f.normalize(); const step = -Math.sign(e.deltaY) * 1.2; tryMove(f.multiplyScalar(step)); }, { passive: false });
// P and K always do something: puff or sip if you have one, otherwise take you to get one
// what the cigar needs to know about the car: the window sill, which way is out, and whether you're in the cockpit
const CARV = { spot: new THREE.Vector3(), out: new THREE.Vector3(), fwd: new THREE.Vector3(), cockpit: false };
function carView() { if (!DRIVE || !DRIVE.cigarSpot) return null; const h = DRIVE.heading(); CARV.cockpit = DRIVE.cam === 'cockpit'; if (!DRIVE.cigarSpot(CARV.spot)) return null; CARV.fwd.set(Math.sin(h), 0, Math.cos(h)); CARV.out.set(-Math.cos(h), 0, Math.sin(h)); return CARV; }
function cigarKey() { if (!LG) return; const s = LG.state(); if (s.phase === 'lit') { LG.puff(true); return; } if (s.phase === 'light') { toast('Still lighting it. One moment.'); return; } LG.lightAnywhere(); }
function sipKey() { if (!LG) return; const d = LG.state().drink; if ((d.held || d.onBar) && d.level > .003) { LG.sip(); return; } if (DRIVE && DRIVE.driving) { toast('No drinking and driving. The bar is in the Smokers\' Lounge.'); return; } if (LG.state().pouring) { toast('The bartender is pouring it now.'); return; } toast('No drink yet. Off to the bar for a whisky.'); sit('bar'); }
addEventListener('keydown', (e) => { if (e.target.closest && e.target.closest('input,textarea')) return; keys[e.key.toLowerCase()] = true; if (e.key === 'Escape') { if (seated) stand(); else closeMeeting(); closePanel(); LG && LG.closeHumidor(); closeFind(); } const lk = e.key.toLowerCase(); if ((lk === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !e.metaKey && !e.ctrlKey)) { e.preventDefault(); keys[lk] = false; openFind(); return; } if (e.metaKey || e.ctrlKey || e.altKey) return; if (lk === 'v') setView(!third); if (lk === 'p' && !e.repeat) cigarKey(); if (lk === 'k' && !e.repeat) sipKey(); });
addEventListener('keyup', (e) => { keys[e.key.toLowerCase()] = false; if (e.key.toLowerCase() === 'p' && LG) LG.puff(false); });
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
function pick(e, list) { const r = cv.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera); return ray.intersectObjects(list, false)[0]; }
function hover(e) { const h = pick(e, clickables); cv.style.cursor = h && h.distance < 60 ? 'pointer' : 'grab'; }
function tap(e) {
  if (DRIVE && DRIVE.driving) return;
  if (ESTATE && ESTATE.built && ESTATE.root.visible) { const r = cv.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera); const hc = ray.intersectObjects(ESTATE.CARS, true)[0]; if (hc && hc.distance < 30) { let o = hc.object; while (o && !ESTATE.CARS.includes(o)) o = o.parent; if (o) { DRIVE.enter(o); return; } } }
  const hit = pick(e, [...clickables, ...floors]);
  if (!hit) return; const o = hit.object;
  if (o.userData.proj) { const p = o.userData.proj; openPanel(p); if (p._view && camera.position.distanceTo(p._view.pos) > 1.5) { const k = p._loc; if ((regionAt(camera.position) || cam.here) === k || (k && k.startsWith('v_') && regionAt(camera.position) === k)) { const c = new THREE.CatmullRomCurve3([camera.position.clone(), p._view.pos.clone()]); cam.fly = { curve: c, t: 0, dur: Math.max(.9, c.getLength() / 5), look: p._view.look.clone(), yaw0: cam.yaw, pitch0: cam.pitch, k }; } else routeTo(k, p._view); } return; }
  if (o.userData.sit) { sit(o.userData.sit); return; }
  if (o.userData.act) { closePanel(); ACTS[o.userData.act] && ACTS[o.userData.act](); return; }
  if (o.userData.go) { if (seated) stand(); routeTo(o.userData.go); return; }
  if (floors.includes(o) && hit.distance < 70) {
    const tgt = hit.point.clone(), f = floorAt(tgt.x, tgt.z, tgt.y, .9); if (f === null) return; tgt.y = f;
    const foot = cam.foot != null ? cam.foot : (groundUnder(camera.position) ?? 0);
    const here = regionAt(camera.position), there = regionAt(new THREE.Vector3(tgt.x, f + EYE, tgt.z));
    const sameRoom = there && (there === here || (here === 'grounds' && there.startsWith('v_')) || (there === 'grounds' && here && here.startsWith('v_')) || here === 'pass');
    if (sameRoom && Math.abs(f - foot) < 1.6) { const end = new THREE.Vector3(tgt.x, f + EYE, tgt.z); const c = new THREE.CatmullRomCurve3([camera.position.clone(), end]); const look = end.clone().add(lookVec().setY(0).normalize().multiplyScalar(5)); cam.fly = { curve: c, t: 0, dur: Math.max(.6, c.getLength() / 6), look, yaw0: cam.yaw, pitch0: cam.pitch, k: there }; }
    else if (there && there !== here && LOC[there]) routeTo(there);
    else { // another level of the same room (the balcony from the hall floor): go to the nearest place on that level
      const lv = levelOf(f); let best = null, bd = 1e9; for (const [k2, l] of Object.entries(LOC)) { if (levelOf(l.pos[1] - EYE) !== lv) continue; const d = Math.hypot(l.pos[0] - tgt.x, l.pos[2] - tgt.z); if (d < bd) { bd = d; best = k2; } } if (best) routeTo(best);
    }
  }
}
function tryMove(v) {
  if (cam.foot == null) cam.foot = groundUnder(camera.position) ?? 0;
  const p = camera.position;
  for (const [dx, dz] of [[v.x, v.z], [v.x, 0], [0, v.z]]) { if (!dx && !dz) continue; const f = floorAt(p.x + dx, p.z + dz, cam.foot); if (f !== null) { p.x += dx; p.z += dz; cam.foot = f; return true; } }
  return false;
}
function keyWalk(dt) {
  const f = lookVec(); f.y = 0; f.normalize(); const rgt = new THREE.Vector3(-f.z, 0, f.x); const v = new THREE.Vector3(); const sp = (keys.shift ? 9 : 4.5) * dt;
  if (keys.w || keys.arrowup) v.add(f); if (keys.s || keys.arrowdown) v.sub(f); if (keys.d) v.add(rgt); if (keys.a) v.sub(rgt); if (keys.arrowleft) cam.yaw += 1.6 * dt; if (keys.arrowright) cam.yaw -= 1.6 * dt;
  if (v.lengthSq() && seated) stand();
  if (v.lengthSq()) { cam.fly = null; v.normalize().multiplyScalar(sp); tryMove(v); const k = regionAt(camera.position); if (k && k !== 'pass' && k !== cam.here) { cam.here = k; showTitle(k); } }
  // feet follow the floor: up and down the stairs smoothly
  if (!cam.fly && !seated && cam.foot != null) camera.position.y += (cam.foot + EYE - camera.position.y) * Math.min(1, dt * 12);
}

// ---------------------------------------------------------------- sit down: the casino in the lounge, meetings in the den and boardroom
let casino = null, seated = null, people = null; let ESTATE = null, DRIVE = null;
const SEATS = {
  casino: () => ({ ...LG.seats.casino, room: 'lounge' }),
  roulette: () => ({ ...LG.seats.roulette, room: 'lounge' }),
  slots: () => ({ ...LG.seats.slots, room: 'lounge' }),
  bar: () => ({ ...LG.seats.bar, room: 'lounge' }),
  'meet-trade': () => ({ pos: MEET.trade.seat, look: MEET.trade.look, room: 'trade' }),
  'meet-board': () => ({ pos: MEET.board.seat, look: MEET.board.look, room: 'board' }),
  desk: () => ({ pos: UPPER.desk.pos, look: UPPER.desk.look, room: 'study' }),
};
// boardroom seats: 0 is the head of the table (kept for the owner), 1-12 the side chairs; the Trading Den has one seat
function seatPose(table, i) {
  if (table === 'trade') return { x: MEET.trade.seat[0], y: 0, z: MEET.trade.seat[2] - .25, ry: Math.PI };
  const r = R.board; if (!i) return { x: r.x, y: 0, z: r.z - 6.05, ry: 0 };
  const k = Math.floor((i - 1) / 2), s = (i - 1) % 2 ? 1 : -1; return { x: r.x + s * 2.05, y: 0, z: r.z - 4.2 + k * 1.68, ry: -s * Math.PI / 2 };
}
function seatView(table, i) {
  if (table === 'trade' || !i) return SEATS[table === 'trade' ? 'meet-trade' : 'meet-board']();
  const p = seatPose(table, i); return { pos: [p.x, 1.32, p.z], look: [R.board.x, 1.25, p.z + (p.z < R.board.z ? 1.2 : -1.2)], room: 'board' };
}
let seatAt = null;
async function sit(kind) {
  if (kind === 'bar' && third && !seated) { barStanding(); return; }
  if (!$('#pl-meet') || !$('#pl-casino')) return;
  let sd = SEATS[kind](); closePanel();
  const table = kind === 'meet-board' ? 'board' : kind === 'meet-trade' ? 'trade' : null;
  if (table && people && people.ready) {
    const seat = await people.claim(table);
    if (!seat) { toast(table === 'trade' ? 'Someone is already in that seat. Try the Boardroom.' : 'Every seat at the table is taken.'); return; }
    seatAt = seat; sd = seatView(seat[0], seat[1]);
  }
  const view = { pos: new THREE.Vector3(...sd.pos), look: new THREE.Vector3(...sd.look) };
  const here = regionAt(camera.position);
  const after = () => { seated = kind; body.classList.add('seated'); if (kind === 'casino' || kind === 'roulette' || kind === 'slots') casino.open(kind === 'roulette' ? 'roulette' : kind === 'slots' ? 'slots' : 'blackjack', true); else if (kind === 'bar') LG.sitBar(); else if (kind === 'desk') openBrief(); else openMeeting(kind === 'meet-trade' ? 'The Trading Den' : 'The Boardroom', table); };
  if (here === sd.room) { const c = new THREE.CatmullRomCurve3([camera.position.clone(), view.pos]); cam.fly = { curve: c, t: 0, dur: Math.max(.9, c.getLength() / 4), look: view.look, yaw0: cam.yaw, pitch0: cam.pitch, k: sd.room, then: after }; }
  else { routeTo(sd.room, view); cam.fly.then = after; }
}
function stand() { if (seated === 'desk') closeMeeting(); if (seated === 'bar' && LG) LG.stand(); seated = null; seatAt = null; body.classList.remove('seated'); casino && casino.close(); closeMeeting(); people && people.release(); }
function actionFor(k) { if (k === 'study') return [['desk', '☰ Sit at your desk'], ['brief', "▤ Open today's brief"]]; if (k === 'vault') return body.dataset.money ? [['money', '£ Open the money deck']] : []; if (k === 'roof') return [['space', '◇ Back to space by telescope']]; if (k === 'hall' && cam.foot != null && cam.foot < 1) return [['up', '⇡ Up the grand stair']]; return k === 'lounge' ? [['casino', '♠ Blackjack'], ['roulette', '◉ Roulette'], ['slots', '❖ Slots'], ['bar', '🥃 Whisky at the bar'], ['humidor', '✦ Choose a cigar']] : k === 'trade' ? [['meet-trade', '☰ Sit down for a meeting']] : k === 'board' ? [['meet-board', people && !people.isOwner ? '☰ Take a seat at the table' : '☰ Take your seat at the head of the table']] : []; }
let actRoom = null;
function updateAction() { const k = cam.fly ? null : regionAt(camera.position); const key = k + '|' + !!seated + '|' + (k === 'hall' ? levelOf(cam.foot ?? 0) + String(cam.foot == null) : ''); if (key === actRoom) return; actRoom = key; const w = $('#pl-act'); if (!w) return; w.textContent = ''; if (seated) return; actionFor(k).forEach(([kind, label]) => { const b = el('button', 'pl-btn pl-sit', label); b.type = 'button'; b.addEventListener('click', () => (ACTS[kind] ? ACTS[kind]() : sit(kind))); w.append(b); }); }
// things you can do that are not a seat: the brief, the money deck, the telescope, the stairs
const ACTS = {
  brief: () => openBrief(),
  money: () => { if (body.dataset.money) location.href = body.dataset.money; else toast('Money is hidden for your login.'); },
  space: () => leave(body.dataset.home || '/hq/'),
  up: () => routeTo('gallery'),
  humidor: () => { if (third && !seated) { LG.openHumidor(); return; } if (seated) stand(); goView('lounge', LG.seats.humidor, () => LG.openHumidor()); }, // third person: pick one right where you stand
  cashier: () => { if (!casino) return; const c = casino.chips(); if (c < 10000) { casino.topup(); toast('The cashier tops you back up to 10,000 play chips. Play chips only: nothing to cash out.'); } else toast('You have ' + c.toLocaleString('en-GB') + ' play chips. Play chips only: nothing to cash out.'); },
};
// fly to a spot in a room and look at something, then do a thing (the humidor)
// third person at the bar: walk up and stand at the counter (no stool, the camera stays behind you); the bartender pours and hands it over
function barStanding() { closePanel(); const sd = SEATS.bar(); goView('lounge', { pos: [sd.pos[0], EYE, sd.pos[2] + .35], look: [sd.look[0], EYE - .25, sd.look[2]] }, () => LG.sitBar({ hand: true })); }
function goView(room, sd, then) {
  const view = { pos: new THREE.Vector3(...sd.pos), look: new THREE.Vector3(...sd.look) };
  if (regionAt(camera.position) === room) { const c = new THREE.CatmullRomCurve3([camera.position.clone(), view.pos]); cam.fly = { curve: c, t: 0, dur: Math.max(.9, c.getLength() / 4), look: view.look, yaw0: cam.yaw, pitch0: cam.pitch, k: room, then }; }
  else { routeTo(room, view); cam.fly.then = then; }
}

// the meeting board: what needs you, wins, next steps, and how each business stands. Read-only, from the snapshot.
const NOTES_KEY = 'pl_meeting_notes';
function openMeeting(roomName, table) {
  const m = $('#pl-meet'); m.textContent = ''; const pr = PROJ, ds = (DATA && DATA.districts) || [];
  const head = el('div', 'mt-head'); const t = el('div', 'mt-title'); t.append(el('small', null, roomName.toUpperCase() + ' · MEETING'), el('b', null, 'On the board today'));
  const when = el('div', 'mt-when', DATA ? `Snapshot ${new Date(DATA.snapshot).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}${DATA.stale ? ' · ' + Math.round(DATA.age_hours / 24) + ' days old, may be out of date' : ''}` : 'No data loaded');
  const x = el('button', 'cz-x', 'Stand up ×'); x.type = 'button'; x.addEventListener('click', () => { stand(); });
  head.append(t, when, x); m.append(head);
  const mf = el('div', 'mt-money'); mf.append(el('p', 'mt-foot', 'Money this week: loading…')); m.append(mf); fillMoney(mf);
  const grid = el('div', 'mt-grid'); m.append(grid);
  const col = (title, cls) => { const c = el('section', 'mt-col ' + (cls || '')); c.append(el('h4', null, title)); grid.append(c); return c; };
  const item = (c, p, text, tone) => { const b = el('button', 'mt-item' + (tone ? ' ' + tone : '')); b.type = 'button'; b.append(el('b', null, p.name), el('span', null, text)); b.addEventListener('click', () => { openPanel(p); }); c.append(b); };
  const c1 = col('1 · Needs you', 'warn'); const needs = pr.filter((p) => p.status === 'needs' || p.wait); needs.sort((a, b) => (b.status === 'needs') - (a.status === 'needs')); needs.slice(0, 8).forEach((p) => item(c1, p, p.wait || p.next || 'Needs a look', p.status === 'needs' ? 'red' : '')); if (!needs.length) c1.append(el('p', 'mt-empty', 'Nothing waiting on you.'));
  const c2 = col('2 · Wins'); pr.filter((p) => p.best).slice(0, 7).forEach((p) => item(c2, p, p.best, 'green'));
  const c3 = col('3 · Next up'); pr.filter((p) => p.next).slice(0, 7).forEach((p) => item(c3, p, p.next));
  const c4 = col('4 · How each business stands', 'wide'); const tb = el('div', 'mt-table'); const hr = el('div', 'mt-tr th'); ['Business', 'Projects', 'Running', 'Testing', 'Needs you'].forEach((h2) => hr.append(el('span', null, h2))); tb.append(hr);
  ds.forEach((d) => { const ps = pr.filter((p) => p.district === d.id); const row = el('div', 'mt-tr'); const n = (s2) => ps.filter((p) => p.status === s2).length; [d.name, ps.length, n('run'), n('build'), n('needs')].forEach((v, i) => { const sp = el('span', i === 4 && v ? 'red' : '', String(v)); row.append(sp); }); tb.append(row); }); c4.append(tb);
  c4.append(el('p', 'mt-foot', (DATA && DATA.note) || 'Paper money and tests only. Nothing here is financial advice.'));
  if (people && table) { const cp = col('', 'people'); grid.prepend(cp); people.mountTable(cp, table); }
  const c5 = col('Meeting notes', 'notes'); const ta = el('textarea', 'mt-notes'); ta.placeholder = 'Jot down decisions and actions. Saved in this browser only.'; try { ta.value = localStorage.getItem(NOTES_KEY) || ''; } catch { /* */ } ta.addEventListener('input', () => { try { localStorage.setItem(NOTES_KEY, ta.value); } catch { /* */ } }); c5.append(ta);
  m.classList.add('on'); m.setAttribute('aria-hidden', 'false');
}
// money this week on the meeting board: read-only, from each business's own feed (/api/summary). Missing stays missing.
const MSTL = { live: 'Live', stale: 'Stale', missing: 'Not connected', error: 'Error', demo: 'Sample' };
function gbp(v, cur) { if (v == null) return '—'; const sym = { GBP: '£', USD: '$', EUR: '€' }[cur] || ''; const a = Math.abs(v); return (v < 0 ? '−' : '') + sym + a.toLocaleString('en-GB', { maximumFractionDigits: a >= 100 ? 0 : 2 }); }
async function fillMoney(box) {
  const api = body.dataset.summary; if (!api) { box.textContent = ''; return; }
  let j = null; try { const r = await fetch(api, { credentials: 'same-origin', headers: { Accept: 'application/json' } }); j = r.ok ? await r.json() : null; } catch { /* offline */ }
  box.textContent = ''; if (!j) { box.append(el('p', 'mt-foot', 'Money this week: couldn\'t load the numbers.')); return; }
  const bs = j.businesses || [], cur = (bs[0] && bs[0].currency) || 'GBP', tw = (j.totals && j.totals.this_week) || {}, lw = (j.totals && j.totals.last_week) || {};
  const rep = bs.filter((b) => b.status === 'live' || b.status === 'demo').length;
  const row = el('div', 'mt-mrow'); row.append(el('b', null, 'Money this week' + (j.demo ? ' · SAMPLE DATA' : '')));
  [['In', tw.money_in, lw.money_in], ['Out', tw.money_out, lw.money_out], ['Net', tw.net, lw.net]].forEach(([k, v, l]) => { const sp = el('span', null, k + ' ' + gbp(v, cur)); if (l != null) sp.append(el('small', null, ' (last week ' + gbp(l, cur) + ')')); row.append(sp); });
  row.append(el('span', rep < bs.length ? 'warn' : '', rep + ' of ' + bs.length + ' reporting')); box.append(row);
  const chips = el('div', 'mt-chips'); bs.forEach((b) => { const c = el('span', 'mt-chip ' + b.status, b.name + ': ' + (MSTL[b.status] || b.status) + (b.status === 'live' || b.status === 'demo' ? ' · ' + gbp((b.this_week || {}).net, b.currency) : '')); chips.append(c); });
  if (body.dataset.money) { const a = el('a', 'mt-chip link', 'Open the money deck ›'); a.href = body.dataset.money; chips.append(a); }
  box.append(chips);
}
function closeMeeting() { people && people.unmountTable(); const m = $('#pl-meet'); m.classList.remove('on'); m.setAttribute('aria-hidden', 'true'); }
function agendaCanvas(pr) {
  return canvas(1024, 600, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(14,20,26,.92)'); gr.addColorStop(1, 'rgba(6,8,12,.92)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9a25a'; g.lineWidth = 4; g.strokeRect(8, 8, w - 16, h - 16);
    g.fillStyle = '#f3dfb0'; g.font = `500 54px ${SERIF}`; g.fillText('TODAY ON THE BOARD', 48, 86); g.fillStyle = 'rgba(201,162,90,.9)'; g.font = `500 22px ${MONO}`; g.fillText('SIT DOWN TO OPEN THE MEETING', 50, 124);
    let y = 190; const needs = pr.filter((p) => p.status === 'needs'); g.font = `600 30px ${SANS}`; g.fillStyle = '#ff8a8a'; g.fillText(needs.length + ' NEED YOU', 50, y); g.fillStyle = '#7fe0b4'; g.fillText(pr.filter((p) => p.status === 'run').length + ' RUNNING', 330, y); g.fillStyle = '#f1cd86'; g.fillText(pr.filter((p) => p.status === 'build').length + ' TESTING', 610, y);
    y += 60; g.font = `400 28px ${SANS}`; needs.slice(0, 6).forEach((p) => { g.fillStyle = '#ff6a6a'; g.beginPath(); g.arc(60, y - 9, 8, 0, 7); g.fill(); g.fillStyle = '#f4efe6'; g.font = `600 28px ${SANS}`; g.fillText(p.name, 82, y); g.font = `400 26px ${SANS}`; g.fillStyle = 'rgba(233,237,245,.75)'; const tw = g.measureText(p.name).width; wrap(g, ' · ' + (p.wait || p.next || ''), 90 + tw + 120 > w ? 82 : 92 + Math.min(tw, 360), y, w - 140 - Math.min(tw, 360), 30, 1); y += 52; }); });
}
function holoBoard(spot, pr) { const m = textPlane(agendaCanvas(pr), 3.2, 1.9, spot.x, spot.y, spot.z, spot.ry); m.material.opacity = .92; m.userData.sit = spot === MEET.trade ? 'meet-trade' : 'meet-board'; clickables.push(m); const base = new THREE.Mesh(new THREE.ConeGeometry(.5, 1.0, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0xffd8a0, transparent: true, opacity: .07, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); base.position.set(spot.x, 1.3, spot.z); base.rotation.x = Math.PI; scene.add(base); anim.push((t) => { m.position.y = spot.y + Math.sin(t * .8) * .04; }); }

// ---------------------------------------------------------------- start
let composer, bloom, GRADE, AO;
function resize() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); if (composer) { composer.setSize(w, h); } }
async function loadData() {
  const st0 = document.getElementById('hq-static'); if (st0) return JSON.parse(st0.textContent).map;
  try { const r = await fetch(body.dataset.api + (DEMO ? '?demo=1' : ''), { credentials: 'same-origin' }); if (r.status === 401) { location.href = body.dataset.home || '/hq/'; return null; } return r.ok ? await r.json() : null; } catch { return null; }
}
async function start() {
  try { await Promise.all([document.fonts.load(`500 40px Cinzel`), document.fonts.load(`500 20px Mono`), document.fonts.load(`400 20px Inter`), document.fonts.load(`600 20px Inter`)]); } catch { /* fonts are optional */ }
  [DATA, MK] = await Promise.all([loadData(), loadMarkets()]);
  if (!DEMO && body.dataset.markets) setInterval(refreshMarkets, 2 * 60 * 1000);
  const pr = (DATA && DATA.projects) || [], ds = (DATA && DATA.districts) || [];
  const groups = {}; pr.forEach((p) => { (groups[p.district] = groups[p.district] || []).push(p); });
  const roomOf = { hq: 'board', fiby: 'trade', betting: 'lounge', studio: 'studio' };
  Object.entries(roomOf).forEach(([d, k]) => { const ps = groups[d] || []; R[k].badge = counts(ps); ps.forEach((p) => { p._room = R[k].name; p._loc = k; }); });
  makeTextures(); makeMaterials(); upperAssets(); PROJ_ALL = pr;
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .3;
  buildGrounds(); buildHall(); buildBoard(groups.hq || []); buildTrade(groups.fiby || []); buildLounge(groups.betting || []); buildStudio(groups.studio || []); PASS.forEach((p) => passage(p, M.stone));
  const vpos = [[-72, 84], [72, 84], [-118, 46], [118, 46], [0, 150], [-40, 140], [40, 140]]; let vi = 0;
  ds.filter((d) => !roomOf[d.id]).forEach((d) => { const ps = groups[d.id] || []; const [x, z] = vpos[vi++ % vpos.length]; const v = buildVillage(d, x, z, ps, vi); ps.forEach((p) => { p._room = v.name; p._loc = v.k; }); villageLoc(v, ps); });
  buildUpper(groups, pr, ds, roomOf); buildSurfaces();
  flushInst(); buildMenu(groups); PROJ.push(...pr); fillVault(); setupNeeds();
  if (!QL.spots) { const sp = []; scene.traverse((o) => { if (o.isSpotLight) sp.push(o); }); sp.forEach((o) => { scene.remove(o); if (o.target) scene.remove(o.target); }); }
  if ($('#pl-meet')) { holoBoard(MEET.trade, pr); holoBoard(MEET.board, pr); }
  // the shared blackjack table moves you to your own seat round the curve
  if (LG) LG.hooks.bjsSeat = (i) => { if (seated !== 'casino' || !LG.bjSeatView) return; const v = LG.bjSeatView(i), to = new THREE.Vector3(...v.pos); if (to.distanceTo(camera.position) < .05) return; const c = new THREE.CatmullRomCurve3([camera.position.clone(), to]); cam.fly = { curve: c, t: 0, dur: .9, look: new THREE.Vector3(...v.look), yaw0: cam.yaw, pitch0: cam.pitch, k: 'lounge' }; };
  if ($('#pl-casino')) casino = makeCasino($('#pl-casino'), () => stand(), LG ? LG.hooks : {}, { bjApi: body.dataset.bj });
  people = makePeople({ extra: () => DRIVE && DRIVE.presence(), envFor: (rr) => { const pm = new THREE.PMREMGenerator(rr); const t = pm.fromScene(new RoomEnvironment(), .04).texture; pm.dispose(); return t; }, scene, camera, cam, regionAt, seatPose, el, body, toast, roomName: (k) => (R[k] && R[k].name) || (k === 'grounds' ? 'The Grounds' : ''), goTo: (p) => { if (seated) stand(); const k = p.room && (LOC[p.room] ? p.room : null); if (k) routeTo(k); } });
  people.onSeat = (seat) => { if (!seated || !seatAt || (seat[0] === seatAt[0] && seat[1] === seatAt[1])) return; seatAt = seat; const v = seatView(seat[0], seat[1]); camera.position.set(...v.pos); setLook(camera.position, new THREE.Vector3(...v.look)); };
  people.start();
  ESTATE = makeEstate({ scene, renderer, camera, SMALL, light, QLEVEL, logoSrc: ($('#pl-veil img') || {}).src });
  DRIVE = makeDrive({ scene, camera, renderer, cam, keys, body, toast, el, EYE, SMALL, REDUCED, fov0: camera.fov, meName: () => people && people.me && people.me.name, onDrive: (on) => { if (on) { if (seated) stand(); closePanel(); cam.fly = null; } else { cam.here = 'grounds'; } }, othersCars: () => ((people && people.others) || []).filter((p) => p.car).map((p) => ({ name: p.name, car: p.car })) }, ESTATE);
  const merged = mergeStatic(); renderer.shadowMap.needsUpdate = true; if (/[?&]debug=1/.test(location.search)) console.log('merged', merged, 'meshes; quality', QLEVEL);
  const rt = new THREE.WebGLRenderTarget(innerWidth, innerHeight, { type: THREE.HalfFloatType, samples: QL.msaa });
  composer = new EffectComposer(renderer, rt); composer.addPass(new RenderPass(scene, camera));
  if (HIGH) { const ao = new GTAOPass(scene, camera, innerWidth, innerHeight); ao.blendIntensity = .65; ao.updateGtaoMaterial({ radius: .6, distanceExponent: 1.4, thickness: 1.2, scale: 1, samples: 12 }); ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 12 }); composer.addPass(ao); AO = ao;
    // AO must not see glass, smoke, beams or sprites: hide them for its pass only
    const fx = []; scene.traverse((o) => { const mt = o.material; if (o.isSprite || o.isPoints || (mt && !Array.isArray(mt) && mt.transparent && mt.opacity < .7)) fx.push(o); });
    const r0 = ao.render.bind(ao); ao.render = (...a) => { const vis = fx.map((o) => o.visible); fx.forEach((o) => { o.visible = false; }); r0(...a); fx.forEach((o, i) => { o.visible = vis[i]; }); }; } if (QL.bloom) { bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth / 2, innerHeight / 2), .34, .45, .93); composer.addPass(bloom); } composer.addPass(new OutputPass());
  GRADE = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uT: { value: 0 }, uV: { value: SMALL ? .9 : 1.05 } }, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform sampler2D tDiffuse;uniform float uT;uniform float uV;varying vec2 vUv;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec4 c=texture2D(tDiffuse,vUv);vec3 col=c.rgb;float l=dot(col,vec3(.2126,.7152,.0722));col=mix(vec3(l),col,1.08);col*=vec3(1.03,1.0,.95);col=mix(col,col*col*(3.-2.*col),.18);vec2 d=vUv-.5;float v=1.-dot(d,d)*uV;col*=v;col+=(h(vUv*vec2(1920.,1080.)+uT)-.5)*.018;gl_FragColor=vec4(col,c.a);}' });
  composer.addPass(GRADE);
  resize(); addEventListener('resize', resize);
  { const days = DATA ? Math.round(DATA.age_hours / 24) : 0, fr = (DATA && DATA.freshness) || {}, stEl = $('.pl-state'); $('#pl-state').textContent = DATA ? ((innerWidth < 700 && fr.short) || fr.label || (DATA.stale ? `DATA ${days} ${days === 1 ? 'DAY' : 'DAYS'} OLD` : 'LIVE SNAPSHOT')) : 'NO DATA';
    if (stEl) { stEl.classList.toggle('stale', !DATA || !!DATA.stale || !!DATA.source_error); stEl.classList.toggle('old', !DATA || fr.level === 'error' || fr.level === 'late' || (DATA.stale && days >= 7)); if (DATA) stEl.title = fr.detail || ('Project map snapshot ' + hhmm(DATA.snapshot)); } }
  // arrival: up the drive, through the doors, into the hall
  const intro = new URL(location.href).searchParams.get('at');
  camera.position.set(0, 3.2, 150); setLook(camera.position, new THREE.Vector3(0, 9, 15));
  if (intro && LOC[intro]) { camera.position.set(...LOC[intro].pos); setLook(camera.position, new THREE.Vector3(...LOC[intro].look)); cam.here = intro; showTitle(intro); }
  else {
    camera.position.set(-40, 320, 300); const aim = new THREE.Vector3(0, 4, 0);
    const curve = new THREE.CatmullRomCurve3([camera.position.clone(), new THREE.Vector3(140, 170, 190), new THREE.Vector3(110, 60, 120), new THREE.Vector3(36, 16, 84), new THREE.Vector3(0, 4.5, 58), new THREE.Vector3(0, 2.2, 30), new THREE.Vector3(0, EYE, 17), new THREE.Vector3(0, EYE, 11)], false, 'centripetal');
    cam.fly = { curve, t: 0, dur: REDUCED ? .01 : 15, look: new THREE.Vector3(0, 6, -14), aim, yaw0: cam.yaw, pitch0: cam.pitch, k: 'hall' };
  }
  let via = null; try { via = sessionStorage.getItem('pl_via'); sessionStorage.removeItem('pl_via'); } catch (e) { /* private mode */ }
  if (via === 'map' && !intro && !REDUCED) { body.classList.add('via-map'); const w = warp('gold', 90); setTimeout(() => w.off(1600), 1400); if (cam.fly) cam.fly.dur = 12; }
  sinceLastVisit(pr, intro ? 2500 : 16000);
  body.classList.add('ready'); setTimeout(() => body.classList.add('in'), 60);
  window.__palace = { scene, renderer, drive: () => DRIVE, estate: () => ESTATE, LG: () => LG, casino: () => casino, people: () => people, seatPose, go: routeTo, tryMove, floorAt, regionAt, setView, act: (k) => ACTS[k] && ACTS[k](), R, LOC, cam, camera, PROJ, open: openPanel, sit, stand, SEATS, skip: () => { if (cam.fly) cam.fly.t = .999; } };
  requestAnimationFrame(loop);
}
// third person: a camera behind your own character. The walking logic keeps using the eye position; only the view moves.
let third = false, meAv = null, meSig = '', tpDist = 0; try { third = localStorage.getItem('pl_view') === '3'; } catch { /* private mode */ }
function setView(on, quiet) {
  third = !!on; try { localStorage.setItem('pl_view', third ? '3' : '1'); } catch { /* */ }
  document.querySelectorAll('[data-pl=view]').forEach((b) => { b.textContent = third ? '◉ First person' : '◎ Third person'; b.setAttribute('aria-pressed', String(third)); });
  if (!quiet) toast(third ? 'Third person: that is you. Press V or the button to switch back.' : 'First person view.');
}
function myLook() { return (people && people.look) || { char: 'chairman', colour: '#c9a25a' }; }
const TP = new THREE.Vector3(), EYEV = new THREE.Vector3();
// the view camera may sit anywhere above some floor (inside the building's walls), never in a wall or outside a room
function camFree(x, y, z) { for (const s of SURF) { if (x < s.x0 || x > s.x1 || z < s.z0 || z > s.z1 || (s.not && s.not(x, z))) continue; const f = s.y(x, z); if (f <= y - .3 && f > y - 7) return true; } return false; }
function thirdPerson(dt, t) {
  const foot = cam.foot ?? groundUnder(camera.position); const show = third && !seated && !leaving && foot != null && camera.position.y - foot < 2.8 && !body.classList.contains('picking');
  if (!show) { if (meAv) meAv.visible = false; tpDist = 0; return false; }
  const l = myLook(), sig = JSON.stringify(l); if (sig !== meSig) { if (meAv) scene.remove(meAv); try { meAv = buildAvatar(l); } catch { meAv = buildAvatar({ char: 'chairman' }); } scene.add(meAv); meSig = sig; }
  meAv.visible = true; meAv.position.set(camera.position.x, camera.position.y - EYE, camera.position.z); meAv.rotation.y = cam.yaw + Math.PI; pose(meAv, cam.moving ? 'walk' : 'stand', t);
  // pull back behind the head until a wall, a ceiling or the edge of the floor is in the way
  const dir = lookVec(), back = new THREE.Vector3(-dir.x, 0, -dir.z).normalize(), here = regionAt(camera.position), r = R[here]; const ceil = r ? (r.y || 0) + r.h - .35 : 1e9; let ok = 0;
  for (let s2 = .25; s2 <= 3.6; s2 += .25) { const qx = camera.position.x + back.x * s2, qz = camera.position.z + back.z * s2, qy = camera.position.y + .45 + s2 * .2; if (qy > ceil || !camFree(qx, qy, qz)) break; ok = s2; }
  const want = Math.max(.7, ok - .35); tpDist = tpDist <= 0 ? want : tpDist + (want - tpDist) * Math.min(1, dt * (want < tpDist ? 14 : 3));
  EYEV.copy(camera.position); TP.set(camera.position.x + back.x * tpDist, camera.position.y + .45 + tpDist * .2, camera.position.z + back.z * tpDist);
  camera.position.copy(TP); camera.lookAt(EYEV.x + dir.x * 3, EYEV.y - .3 + dir.y * 3, EYEV.z + dir.z * 3); return true;
}
const clock = new THREE.Clock(); let paused = false, last = 0;
// Auto quality: watch the frame rate and trade resolution for smoothness (down fast, up slowly)
const AR = { n: 0, t: 0, cool: 3 };
function autoRes(raw) {
  if (QSET !== 'auto' || raw > .5) return; AR.n++; AR.t += raw; AR.cool -= raw; if (AR.t < 1.5) return; const fps = AR.n / AR.t; AR.n = 0; AR.t = 0; if (AR.cool > 0) return;
  let s = prScale; if (fps < 38) s = Math.max(.5, s - .15); else if (fps < 50) s = Math.max(.5, s - .07); else if (fps > 58 && s < 1) s = Math.min(1, s + .05);
  if (s !== prScale) { prScale = s; renderer.setPixelRatio(PR0 * s); if (composer) composer.setPixelRatio(PR0 * s); resize(); AR.cool = 1.5; }
}
function setQuality(q) { try { localStorage.setItem(QKEY, q); } catch { /* */ } const u = new URL(location.href); const k = regionAt(camera.position); if (k && LOC[k]) u.searchParams.set('at', k); location.href = u.toString(); }
const QNAME = { auto: 'Auto', high: 'High', medium: 'Medium', low: 'Low' };
function loop() {
  requestAnimationFrame(loop); if (document.hidden) return; const raw = clock.getDelta(), dt = Math.min(.05, raw), t = clock.elapsedTime;
  const driving = !!DRIVE && DRIVE.tick(dt); // in a car, drive.js moves the camera
  const p0 = camera.position.clone(); if (!driving) { if (cam.fly) stepFly(dt); keyWalk(dt); } updateAction(); cam.moving = p0.distanceToSquared(camera.position) > 1e-6;
  if (people) people.tick(dt, t);
  if (!driving) camera.lookAt(camera.position.clone().add(lookVec()));
  updateLights(); autoRes(raw);
  if (!paused) anim.forEach((f) => f(t));
  if (GRADE) GRADE.uniforms.uT.value = (t * 60) % 1000; const here2 = regionAt(camera.position); MIRRORS.forEach((m) => { const r = m.userData.room; m.visible = here2 === (r === R.hall ? 'hall' : 'trade') || (here2 === 'pass' && Math.abs(camera.position.x - r.x) < r.w / 2 + 6) || (here2 === 'grounds' && r === R.hall && camera.position.z < 30); });
  if (AO) AO.enabled = !!here2 && here2 !== 'grounds' && !here2.startsWith('v_');
  if (ESTATE) { const out = driving || !here2 || here2 === 'grounds' || here2.startsWith('v_'); if (out && !ESTATE.built && !cam.fly) ESTATE.build(); ESTATE.show(out); ESTATE.tick(t); }
  const tp = driving ? (meAv && (meAv.visible = false), false) : thirdPerson(dt, t); if (LG) { try { LG.tick(dt, t, { third: tp, av: tp ? meAv : null, car: driving ? carView() : null }, Math.min(.25, raw)); } catch (err) { console.warn('lounge tick', err); } } try { composer.render(); } finally { if (tp) camera.position.copy(EYEV); } // always step back to your eyes, even if a frame fails, or third person drifts backwards // the view stays where it rendered for taps; the walk logic gets the eye back
  if (t - last > .1) { drawMap(); last = t; const c = $('#pl-clk'); if (c) c.textContent = new Date().toLocaleTimeString('en-GB'); }
}
const warp = (function () { function warp(tone, n) { var w = document.createElement('div'); w.className = 'warp ' + (tone || ''); for (var i = 0; i < (n || 90); i++) { var s = document.createElement('i'); s.style.setProperty('--a', (Math.random() * 360).toFixed(1) + 'deg'); s.style.setProperty('--d', (Math.random() * 1.2).toFixed(2) + 's'); s.style.setProperty('--t', (.55 + Math.random() * .6).toFixed(2) + 's'); s.style.setProperty('--w', (8 + Math.random() * 22).toFixed(1) + 'vmax'); w.appendChild(s); } document.body.appendChild(w); requestAnimationFrame(function () { w.classList.add('on'); }); return { el: w, off: function (ms) { w.classList.remove('on'); w.classList.add('out'); setTimeout(function () { w.remove(); }, ms || 1200); } }; }
 return warp; })();
// back to space: rise out through the roof and up past the clouds, then hand back to the map
let leaving = false;
function leave(href) {
  if (leaving) return; leaving = true; stand && seated && stand(); closePanel(); body.classList.add('leaving');
  const p = camera.position.clone(), hi = Math.max(p.y + 18, 30);
  const curve = new THREE.CatmullRomCurve3([p, new THREE.Vector3(p.x, hi, p.z + 4), new THREE.Vector3(p.x * .5 + 20, 70, p.z * .5 + 70), new THREE.Vector3(110, 170, 190), new THREE.Vector3(-40, 330, 320), new THREE.Vector3(-160, 760, 720)], false, 'centripetal');
  cam.fly = { curve, t: 0, dur: REDUCED ? .01 : 4.2, look: new THREE.Vector3(0, 0, 0), aim: new THREE.Vector3(0, 0, 0), yaw0: cam.yaw, pitch0: cam.pitch, k: cam.here || 'hall' };
  setTimeout(() => { if (!REDUCED) warp('', 100); }, 700);
  const ov = document.createElement('div'); ov.className = 'to-space'; ov.innerHTML = '<div><b>PARAGI</b><small>BACK TO SPACE</small></div>'; document.body.append(ov);
  setTimeout(() => ov.classList.add('on'), REDUCED ? 0 : 2600);
  const u = new URL(href, location.href); u.searchParams.set('from', 'palace');
  setTimeout(() => { location.href = u.href; }, REDUCED ? 300 : 4300);
}
document.querySelectorAll('a[data-leave]').forEach((a) => a.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); leave(a.href); }));
$('#pl-skip') && $('#pl-skip').addEventListener('click', () => { if (cam.fly) cam.fly.t = .999; });
document.querySelectorAll('[data-pl=fs]').forEach((b) => b.addEventListener('click', () => { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); }));
document.querySelectorAll('[data-pl=pause]').forEach((b) => b.addEventListener('click', () => { paused = !paused; b.textContent = paused ? '▶ Play' : '❚❚ Pause'; }));
document.querySelectorAll('[data-pl=char]').forEach((b) => b.addEventListener('click', () => { if (people && people.ready) people.openPicker(); else toast('Characters need the live server.'); }));
document.querySelectorAll('[data-pl=view]').forEach((b) => b.addEventListener('click', () => setView(!third)));
document.querySelectorAll('[data-pl=find]').forEach((b) => b.addEventListener('click', () => openFind()));
document.querySelectorAll('[data-pl=quality]').forEach((b) => { b.textContent = '⚙ ' + QNAME[QSET] + (QSET === 'auto' ? ' · ' + QNAME[QLEVEL] : ''); b.title = 'Graphics quality. Auto adjusts to keep it smooth. Click to change.'; b.addEventListener('click', () => { const order = ['auto', 'high', 'medium', 'low']; setQuality(order[(order.indexOf(QSET) + 1) % 4]); }); });
setView(third, true);
document.querySelectorAll('[data-pl=who]').forEach((b) => b.addEventListener('click', () => people && people.toggleWho()));
document.querySelectorAll('[data-pl=rooms]').forEach((b) => b.addEventListener('click', () => body.classList.toggle('menu-open')));
function plMenu(on) { const m = $('#pl-menu'), b = $('[data-pl=menu]'); if (!m) return; on = on == null ? m.hidden : on; m.hidden = !on; if (b) b.setAttribute('aria-expanded', String(on)); }
document.querySelectorAll('[data-pl=menu]').forEach((b) => b.addEventListener('click', () => plMenu()));
$('#pl-menu') && $('#pl-menu').addEventListener('click', (e) => { if (e.target.closest('button[data-pl], a')) plMenu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') plMenu(false); });
start();
