// Synthesized WebAudio cues for Twin Atlas — no audio files, no network.
let ctx = null;
let enabled = true;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.14) {
  const ac = ensure();
  if (!ac || !enabled) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t0 = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export const sound = {
  get enabled() { return enabled; },
  toggle() {
    enabled = !enabled;
    if (enabled) tone(660, 0, 0.12, 'triangle', 0.1);
    return enabled;
  },
  found(streak = 0) {
    const base = 523 * Math.pow(1.059, Math.min(streak, 6));
    tone(base, 0, 0.16, 'triangle', 0.16);
    tone(base * 1.5, 0.07, 0.22, 'triangle', 0.14);
  },
  miss() {
    tone(196, 0, 0.18, 'sawtooth', 0.05);
    tone(185, 0.05, 0.2, 'sawtooth', 0.04);
  },
  hint() {
    tone(880, 0, 0.14, 'sine', 0.1);
    tone(1174, 0.1, 0.2, 'sine', 0.09);
  },
  win() {
    [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.34, 'triangle', 0.15));
    tone(1318, 0.48, 0.5, 'sine', 0.12);
  },
  click() {
    tone(440, 0, 0.06, 'triangle', 0.06);
  },
};
