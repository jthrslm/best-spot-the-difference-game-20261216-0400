// Tiny WebAudio chimes: no audio files, everything synthesized.
let ctx = null;
export let soundOn = true;
export function toggleSound() { soundOn = !soundOn; return soundOn; }
function tone(freq, t0, dur, type = 'sine', gain = 0.12) {
  if (!soundOn) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(gain, ctx.currentTime + t0);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t0 + dur);
    o.connect(g).connect(ctx.destination);
    o.start(ctx.currentTime + t0); o.stop(ctx.currentTime + t0 + dur);
  } catch (e) { /* audio is optional */ }
}
export const sfx = {
  found() { tone(880, 0, .18); tone(1318, .09, .24); },
  wrong() { tone(196, 0, .22, 'triangle', .1); },
  hint() { tone(1046, 0, .15); tone(1046, .18, .15); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * .13, .32)); },
  click() { tone(660, 0, .08, 'triangle', .06); },
};
