// Free browser voice only (no paid voice services). Picks the best British voice available.
const PREFER = [/Microsoft (Ryan|Sonia|Libby|Thomas|Maisie).*Online/i, /Google UK English Male/i, /Google UK English Female/i, /^Daniel/i, /Arthur/i, /Serena/i, /Kate/i, /Oliver/i, /Martha/i];
let voice = null;
function pickVoice() {
  const vs = speechSynthesis.getVoices();
  if (!vs.length) return null;
  for (const re of PREFER) { const v = vs.find(v => re.test(v.name) && /en[-_]GB/i.test(v.lang)); if (v) return v; }
  for (const re of PREFER) { const v = vs.find(v => re.test(v.name)); if (v) return v; }
  return vs.find(v => /en[-_]GB/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || vs[0];
}
if ('speechSynthesis' in window) { voice = pickVoice(); speechSynthesis.addEventListener?.('voiceschanged', () => (voice = pickVoice())); }
export const voiceName = () => voice?.name || null;
export function speak(text, done) {
  if (!('speechSynthesis' in window)) { done && done(); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/\s+/g, ' ').trim());
  if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = 'en-GB';
  u.rate = 1.02; u.pitch = 0.95;
  u.onend = u.onerror = () => done && done();
  speechSynthesis.speak(u);
}
export function stopSpeaking() { if ('speechSynthesis' in window) speechSynthesis.cancel(); }
