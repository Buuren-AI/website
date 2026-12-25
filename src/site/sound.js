/* Zee en scheepshoorn, volledig opgewekt in de browser. Staat standaard uit. */
let ctx, master;
export function sound(on) {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    const len = ctx.sampleRate * 6, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0); let b = 0;
    for (let i = 0; i < len; i++) { b = .985 * b + .015 * (Math.random() * 2 - 1); d[i] = b * 7; }
    for (let i = 0; i < 4000; i++) d[i] = d[i] * i / 4000 + d[len - 4000 + i] * (1 - i / 4000); // naadloos herhalen
    for (const [f, rate, vol] of [[420, .09, .5], [1100, .13, .16]]) {
      const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.loopEnd = 6 - 4000 / ctx.sampleRate;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = f; const g = ctx.createGain(); g.gain.value = vol * .6;
      const o = ctx.createOscillator(), og = ctx.createGain(); o.frequency.value = rate; og.gain.value = vol * .35; o.connect(og).connect(g.gain); o.start(); s.connect(lp).connect(g).connect(master); s.start();
    }
  }
  ctx.resume(); master.gain.setTargetAtTime(on ? .5 : 0, ctx.currentTime, .5); if (on) horn();
}
export function horn() {
  const t = ctx.currentTime + .1, g = ctx.createGain(), lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.22, t + .18); g.gain.setValueAtTime(.22, t + 1.5); g.gain.exponentialRampToValueAtTime(.001, t + 2.6); lp.connect(g).connect(master);
  for (const f of [92, 116, 138.5]) { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; const q = ctx.createGain(); q.gain.value = .4; o.connect(q).connect(lp); o.start(t); o.stop(t + 2.7); }
}
