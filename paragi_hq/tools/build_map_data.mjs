// Builds paragi_hq/data/map.json from the Paragi Command Centre snapshot (owner's artifact, 28 Nov 2026).
// To update: edit the tables below (or map.json directly) and re-run:  node paragi_hq/tools/build_map_data.mjs
// The daily refresh (refresh_map.mjs) reuses buildMap() with fresh tables read from the Command Centre page; any table
// the page doesn't carry (districts, Claude links, engines, planned agents) falls back to the ones below.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const U = 'https://claude.ai/artifact/';
const SNAP = '2026-11-28T23:45:00Z';

const DISTRICTS = [
  { id: 'hq', name: 'Paragi HQ', tag: 'Head office', lead: 'hq' },
  { id: 'fiby', name: 'FIBY', tag: 'Trading desks and fibytrades.com', lead: 'fiby' },
  { id: 'studio', name: 'Studio', tag: 'Reels, clips and motion', lead: 'studio' },
  { id: 'webly', name: 'Webly', tag: 'Websites for local businesses', lead: 'webly' },
  { id: 'fiverr', name: 'Fiverr', tag: 'Bot and indicator gigs', lead: 'fiverr' },
  { id: 'betting', name: 'Betting', tag: 'Matched betting and racing', lead: 'bet' },
];

// claude: the Claude project link for each project (fill in as the owner shares them).
const P = [
  { id: 'hq', n: 'Paragi HQ', d: 'hq', big: 1, st: 'needs', line: 'Top manager. Runs the Monday 09:17 board and usage review and the Racing Desk daily run at 10:37.', best: 'Skills toolkit built: 11 own skills, 4 mods and vetted picks.', next: 'Board review on Monday 30 Nov.', wait: 'Your OK to move 3 unused skills aside, and to save 3 proposed skills.', links: [['Paragi Board', U + 'RW6cmjag5sfSPQKGTFNKf4']], src: 'HQ records, 28 Nov' },
  { id: 'fiby', n: 'FIBY HQ', d: 'fiby', big: 1, st: 'idle', line: 'Manager over the five trading desks and fibytrades.com.', next: 'Send its weekly line to the Paragi Board.', wait: 'Weekly report not on the Paragi Board yet.', links: [['FIBY status and plan', U + 'YDqd2AErt2EddCLi64C5BF']], src: 'Paragi Board, 23 Nov' },
  { id: 'swing', n: 'Swing Trades', d: 'fiby', st: 'build', line: 'Intraday gold, forex and BTC. Runs the FIBY Gold bot research.', best: 'New best v0.3.5GB: profit factor 1.64, worst fall −5.1%, 35.9% a year (MT5 tests 2024–26).', next: 'MT5 check of v0.3.5GB, then an entry positive every year 2015–26.', wait: 'Your risk % per trade (still TBC).', links: [['FIBY Gold status', U + 'QeomSev9AHTfRhY4s6LuBU']], src: 'FIBY Gold status, 28 Nov 17:40' },
  { id: 'lev', n: 'Leverage Lab', d: 'fiby', st: 'run', line: 'P9 and APEX leverage bots, Kraken Pro margin tests. APEX paper engine runs on a Render cron.', next: 'Keep APEX paper results flowing to fibytrades.com.', links: [['Leverage tracker', U + 'TQbDnZp93DR1WmPY6N9Bxc']], src: 'HQ records, 25 Nov' },
  { id: 'tr8de', n: 'TR8DE & Spot', d: 'fiby', st: 'run', line: 'TR8DE competition bots and crypto spot bots with a 3, 5 or 15% worst-fall menu. Spot paper engine runs on a Render cron.', next: 'Keep paper results flowing to fibytrades.com.', links: [['Spot bot line-up', U + '9L4jugwL9Ltr6hXjYNneuN']], src: 'HQ records, 25 Nov' },
  { id: 'gold', n: 'Gold & MT5', d: 'fiby', st: 'idle', line: 'VT Markets gold EAs: Intraday v0.2 baseline, swing and 1-minute EA tests, demo forward tests.', wait: 'No status sent to HQ yet.', links: [['Gold swing test record', U + 'HBie33W27Z1h8v3Dg6FqAA']], src: 'Project description' },
  { id: 'sp', n: 'Markets / S&P', d: 'fiby', st: 'build', line: 'S&P hold-and-cut programme and other index tests against buy-and-hold.', next: 'Markets paper track starts Tuesday 1 Dec.', links: [['S&P test tracker', U + '9qNkdrLKjjVwxHr9uww2h5']], src: 'Project description' },
  { id: 'site', n: 'fibytrades.com', d: 'fiby', st: 'run', line: 'Live website on Render. Shows results from the spot, APEX and swing engines.', next: 'Meme Coins page v1 on sample data, then the Memcoin bot takes over its data.', links: [['fibytrades.com', 'https://fibytrades.com']], src: 'HQ records, 26 Nov' },
  { id: 'meme', n: 'Memcoin bot', d: 'fiby', st: 'needs', line: 'Solana scanner with about 20 safety checks.', best: 'First paper test: 1,200+ coins scanned, 77 blocked, 4 paper buys (one +22%).', next: 'Faster exits when dev or whale wallets sell; send reports to the Meme Coins page.', wait: 'Bot repo set-up is waiting on you in Paragi HQ. Paid data (X API, Helius) stays off.', links: [['Bot plan', U + 'MQGj4Sz9K8H7g5vTf2K3uW']], src: 'HQ records, 26 Nov' },
  { id: 'studio', n: 'PARAGI Studio', d: 'studio', big: 1, st: 'needs', line: '28 agents making reels: 7 need you, 2 working, 2 reels ready to review, 17 done.', best: 'Daily Off The Wheel reel template, effects library, FIBY swing bot launch reel.', next: 'Remake the 102M brick wall reel.', wait: '7 threads, including the Pay in 4 reel and the Birmingham 1924 3D reel.', links: [['Studio HQ map', U + 'WEzfrx2sQ3GBtp2xJJMPsm']], claude: 'https://claude.ai/code/project/chan_01LZibdzeXQ1HXVRCWG9NorX', src: 'Paragi Studio HQ, 28 Nov 23:20' },
  { id: 'clips', n: 'Paragi Clips', d: 'studio', st: 'needs', line: 'TikTok clips from permission-only sources: Content Rewards, Vyro, creators who say yes.', best: 'Estimate: about £0–150 in month 1, £200–1,500 by months 2–3.', next: 'Cut the first clips with Studio once accounts exist.', wait: 'Make 2 TikTok accounts, sign up to Content Rewards and Vyro, OK Buffer free, pick a niche.', links: [['Clips plan', U + 'F2fmoFNsRq4ZPegVzhEYWu']], src: 'HQ records, 25 Nov' },
  { id: 'webly', n: 'Webly', d: 'webly', big: 1, st: 'idle', line: 'Websites for local businesses, live in about a week, from £349. Sales page drafted.', wait: 'Weekly report not on the Paragi Board yet.', links: [['Webly sales page', U + 'DrFyPeMHe8awtzqB4TRSJg']], src: 'Paragi Board, 23 Nov' },
  { id: 'fiverr', n: 'Fiverr', d: 'fiverr', big: 1, st: 'idle', line: 'Bot and indicator build gigs. Gig packages ad video made by Studio.', wait: 'Weekly report not on the Paragi Board yet.', links: [['Fiverr gigs', U + 'EPePskkxSttiRBGcQz2ExP']], src: 'Paragi Board, 23 Nov' },
  { id: 'bet', n: 'Betting', d: 'betting', big: 1, st: 'idle', line: 'Matched betting and value projects. Betting review runs Mondays at 07:47.', wait: 'Weekly report not on the Paragi Board yet.', links: [['Matched betting calculator', U + '7Hpy5AyS9YLAmiK3E1vfTe']], src: 'Paragi Board, 23 Nov' },
  { id: 'racing', n: 'Racing Desk', d: 'betting', st: 'run', line: 'Daily run at 10:37 settles results and logs picks with method R1 v4. Paper money only.', best: '27 Nov: 1 win from 2 staked, +£3 on £2. Free live prices now from Sporting Life.', next: 'First R1 v4 bet 28 Nov (El Capitaine, Newbury 13:10); build toward the 300-bet go-live test.', links: [['Racing Desk', U + 'DbfxwYnv9maHo3MAcCY2ZA']], src: 'Racing Desk daily run, 28 Nov 10:59' },
];
const FEEDS = [['tr8de', 'site', 'Spot results'], ['swing', 'site', 'Swing signals'], ['lev', 'site', 'APEX results'], ['meme', 'site', 'Meme Coins feed'], ['studio', 'site', 'FIBY reels'], ['studio', 'clips', 'Clip cutting'], ['studio', 'fiverr', 'Gig videos']];
const LIVE = { hq: 7, studio: 11 };
const CAL = [
  ['Sun 29 Nov', '10:37', 'Racing Desk daily run', 'Settles 28 Nov, including the first R1 v4 bet, and logs new picks.'],
  ['Mon 30 Nov', '07:47', 'Betting review', 'Weekly look at Racing Desk and betting results.'],
  ['Mon 30 Nov', '09:17', 'Board and usage review', 'All businesses, money, decisions, and the ideas list.'],
  ['Tue 1 Dec', '', 'Markets paper track starts', 'Markets / S&P begins its paper record.'],
  ['Daily', '10:37', 'Racing Desk run', 'Every day from Paragi HQ.'],
];
const NUMS = [
  ['racing', 'Racing Desk, all paper bets', '−£13.95', 'neg', 'on £79 staked after 6 days (−18%). Singles: 4 wins from 25, −£9.75. 27 Nov: +£3 on £2.'],
  ['swing', 'Gold bot v0.3.5GB', 'PF 1.64', 'pos', 'Worst fall −5.1%, 35.9% a year, 27.2 trades a month. MT5 tester, not live.'],
  ['meme', 'Memcoin bot paper test', '−0.26 SOL', 'neg', 'on 0.4 SOL: 4 paper buys, 1 at +22%, 3 dumped 92–100%.'],
  ['studio', 'PARAGI Studio agents', '28', '', '7 need you, 2 working, 2 ready to review, 17 done.'],
  ['hq', 'Money in and out this week', 'Not reported', '', 'No business has filled in money on the Paragi Board yet. No paid tools switched on.'],
];
const LOG = [
  ['2026-11-28T23:40:00Z', 'hq', 'Second business idea reel saved for review.'],
  ['2026-11-28T23:20:00Z', 'studio', 'Brick wall reel remake and HQ dashboard build in progress.'],
  ['2026-11-28T23:01:00Z', 'hq', 'General skills review done: 3 skills to drop await your OK.'],
  ['2026-11-28T21:34:00Z', 'hq', 'Watch flipping researched, then parked by you.'],
  ['2026-11-28T17:40:00Z', 'swing', 'New best gold bot v0.3.5GB: profit factor 1.64, worst fall −5.1%.'],
  ['2026-11-28T10:59:00Z', 'racing', 'Free Sporting Life live prices added; first R1 v4 paper bet placed.'],
  ['2026-11-27T10:52:00Z', 'racing', '26 Nov staked bets lost 0 of 3; running total −£16.95 on £77.'],
  ['2026-11-27T09:53:00Z', 'hq', 'Motion and 3D skill built for Studio.'],
  ['2026-11-26T16:16:00Z', 'hq', 'Faster 3D render plan handed to Studio.'],
  ['2026-11-26T14:04:00Z', 'meme', 'Bot repo set-up paused, waiting on you.'],
  ['2026-11-25T21:24:00Z', 'hq', 'Marketplace flipping plan written.'],
  ['2026-11-25T20:42:00Z', 'clips', 'Clip sources researched; top 3 picked.'],
];
const IDEAS = [
  ['AI runs your admin', 'new', 'Set-up service selling a JARVIS-style AI assistant to small businesses, via Webly or Fiverr.', 'To check: demand, price, what we would build.'],
  ['Business idea reel 1', 'new', 'Instagram reel you saved. Not watched yet.', '', ['Open the reel', 'https://www.instagram.com/reel/DduXE40NFMp/']],
  ['Business idea reel 2', 'new', 'Instagram reel you sent on 28 Nov. Not watched yet.', '', ['Open the reel', 'https://www.instagram.com/reel/Df5zn3vOBeF/']],
  ['Claude trading bot on a broker', 'new', '23-min X video (1 Dec): a trader uses Claude Code to build a stock bot on Interactive Brokers that scans S&P 500 gappers and places orders. Fits FIBY Markets / S&P.', 'Parked. No test or spend until you say.', ['Open the video', 'https://x.com/vmontsur/status/2127515120188489925']],
  ['Marketplace flipping', 'researched', 'Free Marketplace finds via Meta Muse, resold on eBay. Go if £30+ is left and it pays £15+ an hour.', 'You: test whether Muse searches UK Marketplace.', ['Plan', U + 'LBpJ5jFPRKHEvUTAfARsvp']],
  ['Watch flipping', 'parked', 'About £100–650 profit per flip. Taxed as trading income.', 'Held by you on 28 Nov.', ['Report', U + 'G9qNfdiuLYCd7mygQ6aLKs']],
];
const SK = {
  hq: ['paragi-board-review', 'task-inbox-router', 'paragi-records', 'paragi-brand-kit', 'opus-research', 'fable-advisor', 'watch-youtube', 'grilling'],
  fiby: ['fiby-gold-mt5', 'fiby-markets-sp', 'fiby-tr8de-spot', 'fiby-leverage-lab', 'fiby-swing-trades', 'ea-backtest-report', 'trading-day-recap', 'paragi-records'],
  swing: ['fiby-swing-trades', 'swing-setup-checker', 'trading-day-recap', 'grill-me', 'walk-forward-validation'],
  gold: ['fiby-gold-mt5', 'ea-backtest-report', 'mt5-robot-tester', 'mql5-indicator-patterns'],
  lev: ['fiby-leverage-lab', 'risk-metrics-calculation'], sp: ['fiby-markets-sp', 'morning-note', 'thesis-tracker', 'catalyst-calendar'],
  tr8de: ['fiby-tr8de-spot', 'backtesting-frameworks'], site: ['frontend-design', 'copywriting', 'seo-audit'],
  meme: ['coin-safety-check', 'tdd', 'codebase-design'], bet: ['bet-log-review', 'paragi-records'], racing: ['bet-log-review', 'paragi-records'],
  studio: ['paragi-motion-3d', 'Remotion', 'GSAP', 'animate', 'paragi-brand-kit', 'watch-youtube'], clips: ['watch-youtube'],
  webly: ['webly-client-brief', 'proposal-builder', 'frontend-design', 'copywriting', 'seo-audit'], fiverr: ['fiverr-order-replies', 'proposal-builder', 'copywriting'],
};
const STUDIO_BASE = 'https://claude.ai/code/project/chan_01LZibdzeXQ1HXVRCWG9NorX?thread=cmsg_01LZibdzeXQ1HXVRCWG9NorX';
const SDEPT = { otw: 'Off The Wheel', sg: 'Silent Grind', fiby: 'FIBY reels', lab: 'Studio lab', fvr: 'Fiverr' };
const STUDIO = [['otw', 'Remake the 102M brick wall reel', 'working', '2026-11-28T23:12:23Z', 'YXjqko5ed3T2vY9B7cq1ip'], ['otw', 'Find what top stick-figure reels do', 'needs', '2026-11-28T22:40:13Z', 'QxbkSthqj8Qgxr6xbaVyo1'], ['otw', 'Make "Pay in 4" mindset reel', 'needs', '2026-11-28T21:16:37Z', '5JD4gXZtZ7DPsAxYfhAb7Z'], ['otw', 'Plan the mindset Instagram page', 'needs', '2026-11-26T22:08:25Z', 'W4DGEpry63qKQra8Q1xoRJ'], ['otw', 'Build daily Off The Wheel reel template', 'done', '2026-11-28T21:23:54Z', '3PSvmaEmcUwFT1tT1QVaTn'], ['otw', 'Research viral 9-5 escape meme reels', 'done', '2026-11-28T17:07:26Z', '3zrxavryVWTMg66hukQSpQ'], ['otw', 'Make reel like Instagram reference', 'done', '2026-11-27T12:23:32Z', 'Ngs6639WixGB6992iqmdVG'], ['sg', 'Build Birmingham 1924 poker reel in 3D', 'needs', '2026-11-27T23:25:33Z', '7svkn31KWzan2o9YqJ62aV'], ['sg', 'Send poker v2 to chat', 'done', '2026-11-27T22:07:23Z', 'A2ALEv9mMBf1wkS7mgLC55'], ['sg', 'Make Silent Grind mindset reels', 'done', '2026-11-27T11:54:25Z', 'Sq4bSEyjiWf1jyyGBs6LuS'], ['sg', 'Make Silent Grind profile pic', 'done', '2026-11-27T11:36:44Z', 'KP2yS36CXcG4YySmKTFugM'], ['sg', 'Make Birmingham 1924 poker reel', 'done', '2026-11-27T09:55:51Z', 'CC892qvZFxAY2JANkR87V8'], ['sg', 'Find mindset reel ideas on Instagram', 'done', '2026-11-27T11:16:39Z', 'XJQu3FGavTn4tYhG2Xj4qx'], ['fiby', 'Make next FIBY trading reel', 'review', '2026-11-27T12:16:30Z', '2NhiJqnvNufu2m4Dgs9Dvx'], ['fiby', 'Make trader morning balcony video', 'review', '2026-11-25T21:21:42Z', 'FTUuXyoN5152XnE65uXm14'], ['fiby', 'Make FIBY website launch reel', 'needs', '2026-11-26T14:09:22Z', '4WgVP6ovtq8nVQRxTji9CW'], ['fiby', 'Make FIBY swing bot launch reel', 'done', '2026-11-27T10:12:25Z', '4gz7ckV89Re67UDsvWWYzM'], ['fiby', 'Auto-post FIBY reels to Instagram', 'done', '2026-11-26T16:53:21Z', 'RxEkWwqAwMiVRkT2W9uCkY'], ['lab', 'Build a dashboard like the reel', 'working', '2026-11-28T23:20:00Z', 'J6LKroXcLXv7GNAXMD2Xic'], ['lab', 'Make Paragi videos look top-quality', 'needs', '2026-11-26T18:38:22Z', '3FEAdd11crGCBXmYx6xXhD'], ['lab', 'Build reusable effects library', 'done', '2026-11-27T11:56:01Z', 'MFy9qKQkxHRkb96b4pmbme'], ['lab', 'Research more creative video ideas', 'done', '2026-11-28T11:28:22Z', 'B7jc4ta3XBoxniSdzYZbgx'], ['lab', 'Research better music and technical animation', 'done', '2026-11-26T17:39:15Z', 'Cm4dw7GjahUSbc9bCi2eDN'], ['lab', 'Make painted-style reel series', 'done', '2026-11-27T12:50:10Z', 'LuSiSvUewRVbWgmBigYdHc'], ['lab', 'Find a graphics card for faster renders', 'done', '2026-11-27T10:46:06Z', 'LrvR3kvYGyWQ5DuhvPPqxh'], ['lab', 'Make trading theme mod for Claude', 'done', '2026-11-26T14:37:23Z', '9yaVgWGP69d4B41CN2VPAU'], ['lab', 'Install trading theme on PC', 'done', '2026-11-26T15:31:19Z', 'XcBJwsAWrCjHrQ7k4YY5yU'], ['fvr', 'Make gig packages ad video', 'done', '2026-11-26T15:31:19Z', 'K73EMorz4PBRmPqMCt48PW']];
const HQT = [['Build all-projects command centre', 'working', '2026-11-28T23:50:00Z'], ['Review general-purpose skills', 'needs', '2026-11-28T23:01:58Z'], ['Size up Instagram reel idea', 'done', '2026-11-28T23:24:52Z'], ['Size up watch flipping profits', 'done', '2026-11-28T21:34:47Z'], ['Racing Desk daily run, 28 Nov', 'done', '2026-11-28T10:59:47Z'], ['Racing Desk daily run, 27 Nov', 'done', '2026-11-27T10:53:08Z'], ['Build motion and 3D skill', 'done', '2026-11-27T09:53:53Z'], ['Design agent setup across projects', 'done', '2026-11-26T20:16:38Z'], ['Speed up 3D reel renders', 'done', '2026-11-26T16:16:52Z'], ['Find swing trading bot skills', 'done', '2026-11-26T16:08:53Z'], ['Build side panel mod', 'done', '2026-11-26T14:10:48Z'], ['Set up FIBY Memes bot repo', 'needs', '2026-11-26T14:04:40Z'], ['Find free Marketplace items to resell', 'needs', '2026-11-25T21:24:02Z'], ['Find clipping sources for TikTok', 'done', '2026-11-25T20:42:23Z'], ['Check Ghostscript flaw on Render', 'done', '2026-11-25T19:56:16Z'], ['Build the Paragi skills toolkit', 'needs', '2026-11-25T14:47:31Z'], ['Plan Claude skills for Paragi', 'done', '2026-11-25T12:43:14Z'], ['Build research and Fable advisor skills', 'done', '2026-11-25T07:56:50Z'], ['Set up Savvy Progress mod', 'done', '2026-11-24T22:49:00Z'], ['Summarise Claude mods YouTube video', 'done', '2026-11-24T21:23:37Z'], ['Create Swing Trades GitHub repo', 'needs', '2026-11-24T17:20:22Z'], ['Build YouTube video watching skill', 'needs', '2026-11-24T14:38:31Z'], ['Build meme coin trenching bot', 'done', '2026-11-24T00:29:57Z'], ['Set up Paragi Board doc', 'done', '2026-11-23T23:45:58Z']];
const SCHED = [
  ['racing', 'Racing Desk daily run', 'Daily 10:37', '28 Nov: first R1 v4 paper bet staked'],
  ['bet', 'Betting review', 'Mondays 07:47', 'Next: Mon 30 Nov'],
  ['hq', 'Board and usage review', 'Mondays 09:17', 'Next: Mon 30 Nov, includes ideas'],
  ['fiby', 'FIBY weekly review', 'Sunday evenings', 'Next: Sun 29 Nov'],
];
const ENGINES = [
  ['tr8de', 'Spot paper engine', 'Render cron, fiby-spot-paper', 'Posts spot bot paper results to fibytrades.com'],
  ['lev', 'APEX paper engine', 'Render cron, fiby-apex-paper', 'Posts APEX leverage paper results to fibytrades.com'],
  ['swing', 'Swing signals engine', 'Render cron, fiby-swing-signals', 'Feeds swing signals to the website'],
  ['fiby', 'TradingView alerts bot', 'GitHub Actions, tradingview-telegram-bot', 'Sends TradingView alerts to Telegram'],
];
const PLANNED = [['Results auditor', 'Checks FIBY desk and Betting results'], ['Site reviewer', 'Reviews Webly and fibytrades.com pages'], ['Copy checker', 'Checks Webly, Fiverr and Studio copy']];

export const DEFAULTS = { P, FEEDS, LIVE, CAL, NUMS, LOG, IDEAS, SK, STUDIO_BASE, SDEPT, STUDIO, HQT, SCHED, ENGINES, PLANNED, SNAP, DISTRICTS };
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48);
export function buildMap(t = {}) {
  const { P, FEEDS, LIVE, CAL, NUMS, LOG, IDEAS, SK, STUDIO_BASE, SDEPT, STUDIO, HQT, SCHED, ENGINES, PLANNED, SNAP } = { ...DEFAULTS, ...t };
  const projects = P.map(p => {
    const kids = [];
    const add = (kind, name, o = {}) => kids.push({ id: `${p.id}.${kind}.${slug(name)}.${kids.length}`, kind, name, ...o });
    ENGINES.filter(e => e[0] === p.id).forEach(([, n, r, w]) => add('engine', n, { status: 'run', role: r, detail: w }));
    SCHED.filter(s => s[0] === p.id).forEach(([, n, t, l]) => add('schedule', n, { status: 'sched', role: t, detail: l }));
    if (p.id === 'studio') STUDIO.forEach(([d, t, st, at, id]) => add('thread', t, { status: st, role: 'Studio agent, ' + SDEPT[d], group: SDEPT[d], at, url: STUDIO_BASE + id }));
    if (p.id === 'hq') HQT.forEach(([t, st, at]) => add('thread', t, { status: st, role: 'HQ agent thread', at }));
    if (p.id === 'hq') IDEAS.forEach(([n, l, t, ask, link]) => add('idea', n, { status: l, role: 'Idea to review', detail: t, ask: ask || undefined, url: link ? link[1] : undefined, urlLabel: link ? link[0] : undefined }));
    if (p.id === 'hq') PLANNED.forEach(([n, w]) => add('agent', n, { status: 'plan', role: 'Planned helper agent', detail: w }));
    LOG.filter(l => l[1] === p.id).forEach(([at, , t]) => add('update', t, { status: 'log', role: 'Update', at }));
    (SK[p.id] || []).forEach(s => add('skill', s, { status: 'skill', role: 'Claude skill', shared: Object.entries(SK).filter(([k, a]) => k !== p.id && a.includes(s)).map(([k]) => k) }));
    p.links.forEach(([t, u]) => add('link', t, { status: 'link', role: 'Link', url: u }));
  return {
      id: p.id, name: p.n, district: p.d, big: !!p.big, status: p.st, now: p.line, best: p.best || null, next: p.next || null, wait: p.wait || null,
      links: p.links.map(([t, u]) => ({ label: t, url: u })), claude: p.claude || null, source: p.src, live_agents: LIVE[p.id] || 0,
      metrics: NUMS.filter(n => n[0] === p.id).map(([, l, v, tone, x]) => ({ label: l, value: v, tone, note: x })),
      children: kids,
    };
  });
  return {
    name: 'Paragi HQ', snapshot: SNAP,
    source: "Paragi Command Centre snapshot (HQ records, Racing Desk daily runs, each project's status page, Paragi Studio HQ)",
    note: 'Paper money and tests only. Nothing here is financial advice.',
    districts: DISTRICTS, projects, feeds: FEEDS.map(([a, b, l]) => ({ from: a, to: b, label: l })),
    calendar: CAL.map(([d, tm, w, x]) => ({ day: d, time: tm, what: w, note: x })),
  };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const out = buildMap();
  writeFileSync(new URL('../data/map.json', import.meta.url), JSON.stringify(out, null, 1) + '\n');
  console.log('projects', out.projects.length, 'children', out.projects.reduce((t, p) => t + p.children.length, 0));
}
