/* Ferret — os ouvidos: o som pronto virado números. O espectrograma da folha, onde cada instrumento soa
   (a faixa de frequência), quanto cada um soa em cada compasso e em cada oitava de frequência, e quem cobre quem. */
(function (F) {
  'use strict';
  const FX = F.fx;

  // FFT de raiz 2, no lugar
  function fft(re, im) {
    const n = re.length;
    for (let i = 1, j = 0; i < n; i++) {
      let bit = n >> 1;
      for (; j & bit; bit >>= 1) j ^= bit;
      j ^= bit;
      if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; }
    }
    for (let len = 2; len <= n; len <<= 1) {
      const ang = -2 * Math.PI / len, wr = Math.cos(ang), wi = Math.sin(ang);
      for (let i = 0; i < n; i += len) {
        let cr = 1, ci = 0;
        for (let k = 0; k < len / 2; k++) {
          const a = i + k, b = a + len / 2;
          const xr = re[b] * cr - im[b] * ci, xi = re[b] * ci + im[b] * cr;
          re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi;
          const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t;
        }
      }
    }
  }
  const hann = (n) => { const w = new Float64Array(n); for (let i = 0; i < n; i++) w[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / (n - 1)); return w; };

  // o espectrograma da folha: cols × rows, frequência em escala de oitavas (de fLo a fHi), em dB
  function spectrogram(L, R, sr, cols, rows, fLo = 40, fHi = 16000) {
    const N = 4096, win = hann(N);
    const out = new Float32Array(cols * rows);
    const re = new Float64Array(N), im = new Float64Array(N);
    let max = -Infinity;
    for (let c = 0; c < cols; c++) {
      const center = Math.round((c + 0.5) / cols * L.length);
      for (let i = 0; i < N; i++) {
        const k = center - N / 2 + i;
        re[i] = k >= 0 && k < L.length ? 0.5 * (L[k] + R[k]) * win[i] : 0;
        im[i] = 0;
      }
      fft(re, im);
      for (let r = 0; r < rows; r++) {
        const f = fLo * Math.pow(fHi / fLo, 1 - (r + 0.5) / rows);
        const bin = f / sr * N, b0 = Math.floor(bin), fr = bin - b0;
        const m0 = Math.hypot(re[b0], im[b0]), m1 = Math.hypot(re[b0 + 1], im[b0 + 1]);
        const db = 20 * Math.log10(m0 + (m1 - m0) * fr + 1e-12);
        out[r * cols + c] = db;
        if (db > max) max = db;
      }
    }
    return { data: out, max };
  }

  // as oitavas: centro e bordas (c/√2 a c·√2)
  const BANDS = [63, 125, 250, 500, 1000, 2000, 4000, 8000];
  // "entre 350 e 710 Hz": da oitava k0 até a k1
  const bandName = (k0, k1 = k0) => `${fmtHz(BANDS[k0] / Math.SQRT2)} e ${fmtHz(BANDS[k1] * Math.SQRT2)} Hz`;
  function fmtHz(f) {
    const r = f >= 1000 ? Math.round(f / 100) * 100 : f >= 100 ? Math.round(f / 10) * 10 : Math.round(f);
    return r >= 1000 ? r.toLocaleString('pt-BR') : String(r);
  }

  // Cada instrumento, quadro a quadro (4096 amostras, ~85 ms: resolução de 12 Hz, para o grave): a energia em cada oitava, somada por compasso,
  // e o espectro de tudo junto (para dizer onde ele soa). Mede o canal do instrumento já com vol= e pan=,
  // antes da sala, e no volume final (com o ganho do master).
  // begin(score, out): a medida, um instrumento por vez (add), sem precisar de todos os canais juntos (as músicas
  // longas, em que os canais são calculados de novo a cada pedido); done() devolve o que analyze(score, out) devolve
  const N = 4096;
  function analyze(score, out) {
    if (out.analysis) return out.analysis;
    const a = begin(score, out);
    for (const name in out.stems) { const s = out.stems[name]; a.add(name, s.L, s.R); }
    out.analysis = a.done();
    return out.analysis;
  }
  function begin(score, out) {
    const sr = out.sr, k2 = Math.pow(10, out.master.gainDb / 10);
    const secPerWn = 240 / score.song.tempo;
    const barN = score.bars.length;
    const barStart = score.bars.map((b) => Math.round(b.start * secPerWn * sr));
    const songN = Math.round(out.songSec * sr);
    const win = hann(N), re = new Float64Array(N), im = new Float64Array(N);
    const binHz = sr / N;
    // a oitava de cada bin (-1: fora)
    const bandOf = new Int8Array(N / 2).fill(-1);
    for (let b = 1; b < N / 2; b++) {
      const f = b * binHz;
      for (let k = 0; k < BANDS.length; k++) if (f >= BANDS[k] / Math.SQRT2 && f < BANDS[k] * Math.SQRT2) bandOf[b] = k;
    }
    const insts = {};
    function add(name, L, R) {
      const spec = new Float64Array(N / 2);
      const bars = new Float64Array(barN * BANDS.length);
      let bar = 0;
      for (let s = 0; s + N <= L.length; s += N) {
        let e = 0;
        for (let i = 0; i < N; i++) { const v = L[s + i] + R[s + i]; re[i] = 0.5 * v * win[i]; im[i] = 0; e += v * v; }
        if (e < 1e-14) continue; // silêncio: nada a medir
        fft(re, im);
        const mid = s + N / 2;
        while (bar + 1 < barN && mid >= barStart[bar + 1]) bar++;
        const inSong = mid < songN;
        for (let b = 1; b < N / 2; b++) {
          const p = (re[b] * re[b] + im[b] * im[b]) * k2;
          spec[b] += p;
          if (inSong && bandOf[b] >= 0) bars[bar * BANDS.length + bandOf[b]] += p;
        }
      }
      insts[name] = { spec, bars, range: specRange(spec, binHz) };
    }
    return { add, done: () => ({ insts, bands: BANDS, barStart, songN, binHz }) };
  }

  // onde o instrumento soa: de onde a onde está o miolo da energia (10% a 90%) e o pico
  function specRange(spec, binHz) {
    let total = 0;
    for (let b = 1; b < spec.length; b++) total += spec[b];
    if (!(total > 0)) return null;
    let acc = 0, lo = null, hi = null, peak = 1;
    // o pico com uma média de 1/6 de oitava em volta (pelo menos 3 bins), para não pegar um bin solto
    let best = -1;
    for (let b = 1; b < spec.length; b++) {
      acc += spec[b];
      if (lo === null && acc >= total * 0.1) lo = b * binHz;
      if (hi === null && acc >= total * 0.9) hi = b * binHz;
      const a = Math.max(1, Math.min(b - 1, Math.floor(b / 1.06))), z = Math.min(spec.length - 1, Math.max(b + 1, Math.ceil(b * 1.06)));
      let m = 0;
      for (let k = a; k <= z; k++) m += spec[k];
      m /= z - a + 1;
      if (m > best) { best = m; peak = b * binHz; }
    }
    return { lo, hi, peak };
  }

  // Quem cobre quem: para cada instrumento com nota, em cada compasso em que ele toca, a oitava em que ele é
  // mais forte, e quanto os outros (somados) passam dele ali. Devolve os trechos de compassos seguidos em que
  // passam de `db` dB, por instrumento: { inst, bars, over (dB, por compasso), lo e hi (as oitavas), by }.
  // Com lead (a função leadAt), a melodia conta com lead.db e já num compasso só (lead.bars)
  function masking(score, out, { db = 15, minBars = 2, lead = null } = {}) {
    const an = analyze(score, out);
    const nB = BANDS.length, barN = score.bars.length;
    const names = Object.keys(an.insts);
    const playsIn = {};
    for (const n of names) playsIn[n] = new Set();
    for (const e of score.events) playsIn[e.inst].add(F.lang.barAt(score, e.t));
    const found = [];
    for (const v of names) {
      if (score.insts[v].drum) continue;
      let run = null;
      const flush = () => {
        if (run && run.bars.length >= (run.lead ? lead.bars : minBars)) found.push(run);
        run = null;
      };
      for (let b = 0; b < barN; b++) {
        const mine = an.insts[v].bars.subarray(b * nB, b * nB + nB);
        let k = -1, best = 0;
        for (let j = 0; j < nB; j++) if (mine[j] > best) { best = mine[j]; k = j; }
        if (!playsIn[v].has(b) || k < 0) { flush(); continue; }
        let others = 0;
        const by = [];
        for (const o of names) {
          if (o === v) continue;
          const p = an.insts[o].bars[b * nB + k];
          others += p;
          if (p > 0) by.push([o, p]);
        }
        const over = 10 * Math.log10(others / best), isLead = !!(lead && lead.at(score, v, b));
        if (over > (isLead ? lead.db : db)) {
          // o trecho segue enquanto ele estiver coberto, mesmo que a oitava mais forte dele mude
          if (run && run.bars[run.bars.length - 1] === b - 1) {
            run.bars.push(b); run.over.push(over);
            if (isLead) run.lead = true;
            run.lo = Math.min(run.lo, k); run.hi = Math.max(run.hi, k);
            for (const [o, p] of by) run.by[o] = (run.by[o] || 0) + p;
          } else {
            flush();
            run = { inst: v, lo: k, hi: k, bars: [b], over: [over], by: Object.fromEntries(by), lead: isLead };
          }
        } else flush();
      }
      flush();
    }
    return found;
  }

  // o volume (LUFS) de um trecho [a, b) em amostras, de um par de canais; -Infinity se curto ou mudo
  function sliceLufs(L, R, sr, a, b, gainDb = 0) {
    if (b - a < sr * 0.4) return -Infinity;
    // (o ganho entra na conta, amostra a amostra, como numa cópia, sem a cópia)
    return FX.loudness(L.subarray(a, b), R.subarray(a, b), sr, gainDb ? Math.pow(10, gainDb / 20) : 1).integrated;
  }

  F.analyze = { fft, spectrogram, analyze, begin, masking, sliceLufs, specRange, BANDS, bandName, fmtHz };
})(globalThis.Ferret = globalThis.Ferret || {});
