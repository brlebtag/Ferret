// Os timbres da orquestra, a faixa inteira, nota por nota (de 2 em 2 semitons): as cordas com o arco e com o pizz, os
// metais abertos e com a surdina, as madeiras, e a percussão com nota (o tímpano, a harpa, a celesta, o glockenspiel e
// os sinos). Mede a afinação,
// a clareza da nota (1 é a nota limpa; perto de 0, ruído) e o volume, com o peso do ouvido (o do LUFS). Uma nota
// desafinada, que não pega (o silêncio, o chiado) ou que pula de volume perto das vizinhas aparece aqui. No naipe, os
// músicos, desafinados de leve, batem entre si, e o volume de uma nota muda um pouco com o sorteio (o seed=): ali,
// o volume é a média de três sorteios.
// O shakuhachi é medido também com o muraiki inteiro (muraiki=1): depois do estouro, a nota tem de firmar no
// lugar. Ali o vento é quase tão forte quanto ela: a altura sai do pico do espectro (o vento engana o YIN), e a clareza
// pedida é menor.
// node test/faixa.js [tipo]
const { F } = require('../cli/runtime');

const SR = 48000;
const { mulberry32, hash } = F.lang;
const LIMIT = { cents: 25, clarity: 0.6, db: 4 };

// a altura pelo YIN, procurando perto da nota esperada (sem confundir a oitava)
function yin(x, f) {
  const W = 2400, tMin = Math.floor(SR / (f * 1.12)), tMax = Math.ceil(SR / (f / 1.12));
  const d = new Float64Array(tMax + 2);
  for (let tau = 1; tau <= tMax + 1; tau++) { let s = 0; for (let i = 0; i < W; i++) { const v = x[i] - x[i + tau]; s += v * v; } d[tau] = s; }
  const cm = new Float64Array(tMax + 2);
  let run = 0;
  for (let tau = 1; tau <= tMax + 1; tau++) { run += d[tau]; cm[tau] = (d[tau] * tau) / (run || 1); }
  let best = tMin;
  for (let tau = tMin; tau <= tMax; tau++) if (cm[tau] < cm[best]) best = tau;
  const a = cm[best - 1], b = cm[best], c = cm[best + 1];
  return { f: SR / (best + (a - c) / (2 * (a - 2 * b + c) || 1)), clarity: Math.max(0, 1 - b) };
}
function kDb(x, a, b) {
  const k = F.fx.kweight(x);
  let s = 0;
  for (let i = a; i < b; i++) s += k[i] * k[i];
  return 10 * Math.log10(s / (b - a) + 1e-20);
}
// a altura pelo pico do espectro, perto da nota esperada: na pele do tímpano, que não é harmônica (o YIN se confunde
// com os modos de cima), a nota é a do modo principal; no glockenspiel, a do parcial 1 (o 2,76 puxa o YIN para baixo)
function peak(x, f) {
  const N = Math.min(x.length, 16384), win = new Float64Array(N);
  for (let i = 0; i < N; i++) win[i] = x[i] * (0.5 - 0.5 * Math.cos((2 * Math.PI * i) / N));
  const mag = (hz) => { let re = 0, im = 0; const w = (2 * Math.PI * hz) / SR; for (let i = 0; i < N; i++) { re += win[i] * Math.cos(w * i); im -= win[i] * Math.sin(w * i); } return re * re + im * im; };
  let best = 0, bm = -1;
  for (let c = -60; c <= 60; c++) { const m = mag(f * Math.pow(2, c / 1200)); if (m > bm) { bm = m; best = c; } }
  return { f: f * Math.pow(2, best / 1200) };
}
const PEAK = new Set(['timpani', 'glockenspiel', 'gamelan', 'gong', 'rin', 'accordion']);
const median = (xs) => xs.slice().sort((a, b) => a - b)[Math.floor(xs.length / 2)];
const name = (m) => F.theory.noteName(F.theory.parseKey('C'), m);

const only = process.argv[2];
const problems = [];
for (const type of [...Object.keys(F.lang.ORCH), ...Object.keys(F.lang.PERC).filter((t) => F.lang.RANGE[t]), ...F.lang.PLUCKED, ...F.lang.KEYBOARDS, 'vox']) {
  if (only && type !== only) continue;
  const [lo, hi] = F.lang.RANGE[type];
  const fam = F.lang.ORCH[type] ? F.lang.ORCH[type].family : type === 'vox' ? 'voice' : 'perc';
  // (as cordas beliscadas também com o abafado: art=mute)
  for (const art of fam === 'bowed' ? [undefined, 'pizz'] : fam === 'brass' || (F.lang.PLUCKED.includes(type) && type !== 'kalimba') || type === 'clavinet' ? [undefined, 'mute'] : type === 'shakuhachi' ? [undefined, 'muraiki'] : [undefined]) {
    const rows = [];
    for (let m = lo; m <= hi; m += 2) {
      // a nota batida ou beliscada (o pizz, a percussão): a altura e o volume do começo dela
      const hit = art === 'pizz' || fam === 'perc';
      const runs = type === 'vox' ? 3 : !hit && F.lang.ORCH[type].players > 1 ? 3 : 1;
      let p = null, pw = 0;
      for (let k = 0; k < runs; k++) {
        const n = Math.ceil(2.4 * SR), L = new Float32Array(n), R = new Float32Array(n);
        F.synth.playNote({ type, opts: art === 'muraiki' ? { muraiki: 1 } : {} }, { midi: m, vel: 0.8, durSec: 1.5, art: art === 'muraiki' ? undefined : art }, SR, mulberry32(hash(`faixa|${type}|${m}|${k}`)), L, R, 0);
        const x = new Float32Array(n);
        for (let i = 0; i < n; i++) x[i] = (L[i] + R[i]) / 2;
        if (!p) p = yin(x.subarray(Math.floor((hit ? 0.04 : 0.7) * SR)), F.theory.mtof(m));
        if (k === 0 && PEAK.has(type)) p.f = peak(x.subarray(Math.floor(0.02 * SR)), F.theory.mtof(m)).f;
        if (k === 0 && art === 'muraiki') p.f = peak(x.subarray(Math.floor(0.7 * SR)), F.theory.mtof(m)).f;
        pw += Math.pow(10, (hit ? kDb(x, 0, SR / 4) : kDb(x, Math.floor(0.4 * SR), Math.floor(1.4 * SR))) / 10) / runs;
      }
      rows.push({ m, cents: 1200 * Math.log2(p.f / F.theory.mtof(m)), clarity: p.clarity, db: 10 * Math.log10(pw) });
    }
    const mid = median(rows.map((r) => r.db)), label = `${type}${art ? ` (${art})` : ''}`;
    for (const r of rows) {
      if (Math.abs(r.cents) > LIMIT.cents) problems.push(`${label}: ${name(r.m)} desafinada, ${Math.round(r.cents)} cents`);
      if (r.clarity < (art === 'muraiki' ? 0.4 : LIMIT.clarity)) problems.push(`${label}: ${name(r.m)} sem nota clara (clareza ${r.clarity.toFixed(2)})`);
      if (Math.abs(r.db - mid) > LIMIT.db) problems.push(`${label}: ${name(r.m)} ${r.db > mid ? 'mais alta' : 'mais baixa'} que as outras, ${(r.db - mid).toFixed(1)} dB`);
    }
    const ext = (k) => [Math.min(...rows.map((r) => r[k])), Math.max(...rows.map((r) => r[k]))];
    const [c0, c1] = ext('cents'), [d0, d1] = ext('db'), [q0] = ext('clarity');
    console.log(`${label.padEnd(18)} ${name(lo)} a ${name(hi)}, ${rows.length} notas: afinação de ${Math.round(c0)} a ${Math.round(c1)} cents, clareza ${q0.toFixed(2)} ou mais, volume de ${(d0 - mid).toFixed(1)} a +${(d1 - mid).toFixed(1)} dB`);
  }
}
if (problems.length) {
  console.error(`a faixa tem ${problems.length} problema${problems.length > 1 ? 's' : ''}:\n${problems.join('\n')}`);
  process.exit(1);
}
console.log('faixa ok: cada nota afinada, clara e no volume das vizinhas');
