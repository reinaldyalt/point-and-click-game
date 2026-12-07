// Small sounds, made with the Web Audio oscillator — no audio files, no
// network. A tap, a pour, a light, a gift and a win, each a short phrase.
let audioContext = null;

function context() {
  if (audioContext) return audioContext;
  try {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    audioContext = new Ctor();
    return audioContext;
  } catch {
    return null;
  }
}

function tone(ctx, frequency, startAt, duration, volume) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.value = frequency;
  gain.gain.setValueAtTime(0, ctx.currentTime + startAt);
  gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + startAt + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startAt + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + startAt);
  osc.stop(ctx.currentTime + startAt + duration + 0.05);
}

const PHRASES = {
  tap: [[660, 0, 0.08, 0.06]],
  talk: [[520, 0, 0.1, 0.06], [640, 0.09, 0.1, 0.06]],
  locked: [[220, 0, 0.12, 0.08], [180, 0.1, 0.14, 0.08]],
  pour: [[440, 0, 0.1, 0.05], [380, 0.12, 0.1, 0.05], [330, 0.24, 0.14, 0.05]],
  light: [[523, 0, 0.12, 0.07], [659, 0.1, 0.12, 0.07], [784, 0.2, 0.2, 0.08]],
  gift: [[659, 0, 0.12, 0.07], [784, 0.1, 0.16, 0.07]],
  win: [[523, 0, 0.14, 0.08], [659, 0.12, 0.14, 0.08], [784, 0.24, 0.14, 0.08], [1047, 0.36, 0.3, 0.09]],
};

export function playChime(name) {
  if (!name || name === 'none') return;
  const ctx = context();
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  const phrase = PHRASES[name] || PHRASES.tap;
  for (const [frequency, startAt, duration, volume] of phrase) {
    tone(ctx, frequency, startAt, duration, volume);
  }
}
