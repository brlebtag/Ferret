/* Ferret — o que vem depois das notas: reverb, volume (LUFS), limitador e WAV. */
(function (F) {
  'use strict';

  const TAU = Math.PI * 2;

  // ---------- reverb: rede de atraso com realimentação (FDN) de 8 linhas ----------
  // A entrada passa por 4 difusores (espalham o ataque), entra nas 8 linhas, e uma matriz de Hadamard
  // mistura as linhas a cada volta. Cada linha perde agudo (damp) e volume (t60) a cada volta.
  // at: a amostra da música em que este pedaço começa (a variação da leitura segue o relógio da música inteira)
  function reverb(inL, inR, sr, { t60 = 2.2, damp = 5200, predelay = 0.018, lowcut = 160, at = 0 } = {}) {
    const n = inL.length;
    const outL = new Float32Array(n), outR = new Float32Array(n);
    const ms = [31.7, 37.3, 41.9, 47.3, 53.1, 59.9, 67.7, 73.9];
    const D = ms.map((m) => Math.round(m * sr / 1000) | 1);
    const MOD = 7; // variação da leitura, em amostras (tira o som metálico)
    const lines = D.map((d) => ({ buf: new Float64Array(d + MOD + 4), w: 0, lp: 0 }));
    const g = D.map((d) => Math.pow(10, -3 * d / (t60 * sr)));
    const a = Math.exp(-TAU * damp / sr);
    const modHz = [0.31, 0.47, 0.23, 0.59, 0, 0, 0, 0];
    const sL = [1, -1, 1, -1, 1, -1, 1, -1], sR = [1, 1, -1, -1, 1, 1, -1, -1];
    const inj = [1, 1, -1, 1, -1, -1, 1, -1];
    const ap = [4.77, 3.59, 12.73, 9.3].map((m, i) => ({ buf: new Float64Array(Math.round(m * sr / 1000)), i: 0, g: i < 2 ? 0.75 : 0.625 }));
    const pre = new Float64Array(Math.max(1, Math.round(predelay * sr)));
    let preI = 0;
    const hpA = Math.exp(-TAU * lowcut / sr);
    let hpY = 0, hpX = 0;
    const o = new Float64Array(8), v = new Float64Array(8);
    const norm = 1 / Math.sqrt(8);
    for (let i = 0; i < n; i++) {
      // entrada: mono, sem grave (reverb no grave vira lama)
      const x0 = 0.5 * (inL[i] + inR[i]);
      hpY = hpA * (hpY + x0 - hpX); hpX = x0;
      let x = pre[preI]; pre[preI] = hpY; preI = (preI + 1) % pre.length;
      for (const d of ap) {
        const out = d.buf[d.i];
        const w = x + d.g * out;
        x = out - d.g * w;
        d.buf[d.i] = w; d.i = (d.i + 1) % d.buf.length;
      }
      let l = 0, r = 0;
      for (let k = 0; k < 8; k++) {
        const ln = lines[k], M = ln.buf.length;
        let dl = D[k];
        if (modHz[k]) dl += MOD * Math.sin(TAU * modHz[k] * (at ? i + at : i) / sr + k);
        const pos = ln.w - dl;
        const i0 = Math.floor(pos), fr = pos - i0;
        const y0 = ln.buf[((i0 % M) + M) % M], y1 = ln.buf[(((i0 + 1) % M) + M) % M];
        const y = y0 + (y1 - y0) * fr;
        ln.lp = (1 - a) * y + a * ln.lp;
        if (ln.lp > -1e-30 && ln.lp < 1e-30) ln.lp = 0;
        o[k] = ln.lp;
        v[k] = ln.lp * g[k];
        l += y * sL[k]; r += y * sR[k];
      }
      // Hadamard rápida (8 = 2×2×2), com escala para não perder nem ganhar energia
      for (let h = 1; h < 8; h *= 2) {
        for (let j = 0; j < 8; j += 2 * h) {
          for (let q = j; q < j + h; q++) { const p = v[q], s = v[q + h]; v[q] = p + s; v[q + h] = p - s; }
        }
      }
      for (let k = 0; k < 8; k++) {
        const ln = lines[k];
        ln.buf[ln.w] = v[k] * norm + x * inj[k] * 0.5;
        ln.w = (ln.w + 1) % ln.buf.length;
      }
      outL[i] = l * norm; outR[i] = r * norm;
    }
    return { L: outL, R: outR };
  }

  // ---------- volume percebido: LUFS (ITU-R BS.1770 / EBU R128), para 48 kHz ----------
  function biquad(x, b, a) {
    const y = new Float64Array(x.length);
    let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    for (let i = 0; i < x.length; i++) {
      let v = b[0] * x[i] + b[1] * x1 + b[2] * x2 - a[1] * y1 - a[2] * y2;
      // zera o resto minúsculo: números "subnormais" deixam a conta até 100× mais lenta
      if (v > -1e-30 && v < 1e-30) v = 0;
      x2 = x1; x1 = x[i]; y2 = y1; y1 = v; y[i] = v;
    }
    return y;
  }
  function kweight(x) {
    const s = biquad(x, [1.53512485958697, -2.69169618940638, 1.19839281085285], [1, -1.69065929318241, 0.73248077421585]);
    return biquad(s, [1, -2, 1], [1, -1.99004745483398, 0.99007225036621]);
  }
  function loudness(L, R, sr) {
    if (sr !== 48000) throw new Error('o LUFS deste protótipo só conhece 48 kHz');
    const kl = kweight(L), kr = kweight(R);
    const n = L.length, pre = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + kl[i] * kl[i] + kr[i] * kr[i];
    const blk = Math.round(0.4 * sr), hop = Math.round(0.1 * sr);
    const z = [], times = [];
    for (let s = 0; s + blk <= n; s += hop) { z.push((pre[s + blk] - pre[s]) / blk); times.push((s + blk / 2) / sr); }
    const lufs = (m) => -0.691 + 10 * Math.log10(m || 1e-20);
    const momentary = z.map(lufs);
    const abs = z.filter((m) => lufs(m) > -70);
    if (!abs.length) return { integrated: -Infinity, momentary, times };
    const rel = lufs(abs.reduce((s, m) => s + m, 0) / abs.length) - 10;
    const gated = abs.filter((m) => lufs(m) > rel);
    return { integrated: lufs(gated.reduce((s, m) => s + m, 0) / gated.length), momentary, times };
  }

  // ---------- limitador com antecipação: nunca passa do teto, sem estalo ----------
  function limit(L, R, sr, ceilingDb = -1) {
    const n = L.length, ceil = Math.pow(10, ceilingDb / 20);
    const req = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      const p = Math.max(Math.abs(L[i]), Math.abs(R[i]));
      req[i] = p > ceil ? ceil / p : 1;
    }
    const W = Math.round(0.0015 * sr); // 1,5 ms para cada lado
    // mínimo numa janela em volta (fila monotônica) e depois média na mesma janela: a média nunca passa do pedido
    const mn = new Float64Array(n), dq = new Int32Array(n);
    let h = 0, t = 0, next = 0;
    for (let i = 0; i < n; i++) {
      while (next < n && next <= i + W) {
        while (t > h && req[dq[t - 1]] >= req[next]) t--;
        dq[t++] = next++;
      }
      while (dq[h] < i - W) h++;
      mn[i] = req[dq[h]];
    }
    const pre = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + mn[i];
    const relK = 1 - Math.exp(-1 / (0.08 * sr));
    let gPrev = 1, most = 1, mostAt = -1;
    for (let i = 0; i < n; i++) {
      const a = Math.max(0, i - W), b = Math.min(n, i + W + 1);
      const avg = (pre[b] - pre[a]) / (b - a);
      const gg = Math.min(avg, gPrev + (1 - gPrev) * relK);
      gPrev = gg;
      if (gg < most) { most = gg; mostAt = i; }
      L[i] *= gg; R[i] *= gg;
    }
    // mostAt: a amostra onde ele mais apertou (o --check diz quem estava tocando ali)
    return { maxReductionDb: -20 * Math.log10(most), at: mostAt };
  }

  const peakDb = (L, R) => {
    let p = 0;
    for (let i = 0; i < L.length; i++) p = Math.max(p, Math.abs(L[i]), Math.abs(R[i]));
    return 20 * Math.log10(p || 1e-20);
  };

  // tira nível contínuo (abaixo de ~10 Hz)
  function dcBlock(x, sr) {
    const k = Math.exp(-TAU * 10 / sr);
    let y = 0, x1 = 0;
    for (let i = 0; i < x.length; i++) { y = k * (y + x[i] - x1); x1 = x[i]; x[i] = y; }
  }


  // ---------- WAV: PCM 16 bits, estéreo (Uint8Array: serve no navegador e no Node) ----------
  function encodeWav(L, R, sr) {
    const n = L.length, out = new Uint8Array(44 + n * 4), dv = new DataView(out.buffer);
    const put = (o, t) => { for (let i = 0; i < 4; i++) out[o + i] = t.charCodeAt(i); };
    put(0, 'RIFF'); dv.setUint32(4, 36 + n * 4, true); put(8, 'WAVE');
    put(12, 'fmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 2, true);
    dv.setUint32(24, sr, true); dv.setUint32(28, sr * 4, true); dv.setUint16(32, 4, true); dv.setUint16(34, 16, true);
    put(36, 'data'); dv.setUint32(40, n * 4, true);
    const q = (v) => Math.round(Math.max(-1, Math.min(1, v)) * 32767);
    for (let i = 0; i < n; i++) { dv.setInt16(44 + i * 4, q(L[i]), true); dv.setInt16(46 + i * 4, q(R[i]), true); }
    return out;
  }

  F.fx = { reverb, loudness, limit, peakDb, dcBlock, encodeWav };
})(globalThis.Ferret = globalThis.Ferret || {});
