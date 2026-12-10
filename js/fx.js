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
  // O filtro do ouvido passa amostra por amostra (os dois biquads do kweight, com o estado em variáveis: a mesma conta,
  // na mesma ordem), e a soma fica guardada só a cada 100 ms, que é onde a medida olha: sem cópias da música inteira
  // (docs/planos/memoria.md)
  const KB1 = [1.53512485958697, -2.69169618940638, 1.19839281085285], KA1 = [1, -1.69065929318241, 0.73248077421585];
  const KB2 = [1, -2, 1], KA2 = [1, -1.99004745483398, 0.99007225036621];
  // k: um ganho, aplicado em cada amostra como numa cópia em Float32Array (o Math.fround), sem a cópia
  function loudness(L, R, sr, k = 1) {
    if (sr !== 48000) throw new Error('o LUFS deste protótipo só conhece 48 kHz');
    const n = L.length, blk = Math.round(0.4 * sr), hop = Math.round(0.1 * sr);
    // P[k]: a soma até a amostra k·hop (o pre[k·hop] da conta de antes)
    const P = new Float64Array(Math.floor(n / hop) + 1);
    let acc = 0;
    let lx1 = 0, lx2 = 0, ly1 = 0, ly2 = 0, lu1 = 0, lu2 = 0, lw1 = 0, lw2 = 0;
    let rx1 = 0, rx2 = 0, ry1 = 0, ry2 = 0, ru1 = 0, ru2 = 0, rw1 = 0, rw2 = 0;
    for (let i = 0; i < n; i++) {
      if (i % hop === 0) P[i / hop] = acc;
      const xl = k === 1 ? L[i] : Math.fround(L[i] * k);
      let v = KB1[0] * xl + KB1[1] * lx1 + KB1[2] * lx2 - KA1[1] * ly1 - KA1[2] * ly2;
      // zera o resto minúsculo: números "subnormais" deixam a conta até 100× mais lenta
      if (v > -1e-30 && v < 1e-30) v = 0;
      lx2 = lx1; lx1 = xl; ly2 = ly1; ly1 = v;
      let w = KB2[0] * v + KB2[1] * lu1 + KB2[2] * lu2 - KA2[1] * lw1 - KA2[2] * lw2;
      if (w > -1e-30 && w < 1e-30) w = 0;
      lu2 = lu1; lu1 = v; lw2 = lw1; lw1 = w;
      const xr = k === 1 ? R[i] : Math.fround(R[i] * k);
      let vr = KB1[0] * xr + KB1[1] * rx1 + KB1[2] * rx2 - KA1[1] * ry1 - KA1[2] * ry2;
      if (vr > -1e-30 && vr < 1e-30) vr = 0;
      rx2 = rx1; rx1 = xr; ry2 = ry1; ry1 = vr;
      let wr = KB2[0] * vr + KB2[1] * ru1 + KB2[2] * ru2 - KA2[1] * rw1 - KA2[2] * rw2;
      if (wr > -1e-30 && wr < 1e-30) wr = 0;
      ru2 = ru1; ru1 = vr; rw2 = rw1; rw1 = wr;
      acc = acc + w * w + wr * wr;
    }
    if (n % hop === 0) P[n / hop] = acc;
    const z = [], times = [];
    for (let s = 0; s + blk <= n; s += hop) { z.push((P[(s + blk) / hop] - P[s / hop]) / blk); times.push((s + blk / 2) / sr); }
    const lufs = (m) => -0.691 + 10 * Math.log10(m || 1e-20);
    const momentary = z.map(lufs);
    const abs = z.filter((m) => lufs(m) > -70);
    if (!abs.length) return { integrated: -Infinity, momentary, times };
    const rel = lufs(abs.reduce((s, m) => s + m, 0) / abs.length) - 10;
    const gated = abs.filter((m) => lufs(m) > rel);
    return { integrated: lufs(gated.reduce((s, m) => s + m, 0) / gated.length), momentary, times };
  }

  // ---------- limitador com antecipação: nunca passa do teto, sem estalo ----------
  // gains: onde guardar o ganho de cada amostra (os canais do --stems passam pelo mesmo limitador da música)
  // A conta olha só 1,5 ms para cada lado: o pedido de cada amostra, o mínimo e a soma ficam em janelas que andam
  // junto (anéis de umas 600 amostras), e não em listas do tamanho da música. A conta é a mesma, na mesma ordem
  // (docs/planos/memoria.md)
  function limit(L, R, sr, ceilingDb = -1, gains = null) {
    const n = L.length, ceil = Math.pow(10, ceilingDb / 20);
    const W = Math.round(0.0015 * sr); // 1,5 ms para cada lado
    let S = 1;
    while (S < 4 * W + 8) S *= 2;
    const M = S - 1;
    // req: o ganho pedido por cada amostra (o pico acima do teto), calculado antes de a amostra ser mexida
    const req = new Float64Array(S);
    let reqN = 0;
    const ask = (j) => {
      for (; reqN <= j; reqN++) {
        const p = Math.max(Math.abs(L[reqN]), Math.abs(R[reqN]));
        req[reqN & M] = p > ceil ? ceil / p : 1;
      }
    };
    // mínimo numa janela em volta (fila monotônica) e depois média na mesma janela: a média nunca passa do pedido.
    // pre[k]: a soma dos mínimos até k (só a janela, num anel)
    const dq = new Int32Array(S), pre = new Float64Array(S);
    let h = 0, t = 0, next = 0, k = 0;
    pre[0] = 0;
    const upTo = (b) => {
      for (; k < b; k++) {
        while (next < n && next <= k + W) {
          ask(next);
          while (t > h && req[dq[(t - 1) & M] & M] >= req[next & M]) t--;
          dq[t++ & M] = next++;
        }
        while (dq[h & M] < k - W) h++;
        pre[(k + 1) & M] = pre[k & M] + req[dq[h & M] & M];
      }
    };
    const relK = 1 - Math.exp(-1 / (0.08 * sr));
    let gPrev = 1, most = 1, mostAt = -1;
    for (let i = 0; i < n; i++) {
      const a = Math.max(0, i - W), b = Math.min(n, i + W + 1);
      upTo(b);
      const avg = (pre[b & M] - pre[a & M]) / (b - a);
      const gg = Math.min(avg, gPrev + (1 - gPrev) * relK);
      gPrev = gg;
      if (gg < most) { most = gg; mostAt = i; }
      if (gains) gains[i] = gg;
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
    const n = L.length;
    // o tamanho do WAV é um número de 32 bits (a leitura da música já para antes, acima de 6 h 12 min)
    if (36 + n * 4 > 0xffffffff) throw new Error(`o WAV só guarda até 6 h 12 min de som, e este tem ${Math.round(n / sr / 60)} min`);
    const out = new Uint8Array(44 + n * 4), dv = new DataView(out.buffer);
    const put = (o, t) => { for (let i = 0; i < 4; i++) out[o + i] = t.charCodeAt(i); };
    put(0, 'RIFF'); dv.setUint32(4, 36 + n * 4, true); put(8, 'WAVE');
    put(12, 'fmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 2, true);
    dv.setUint32(24, sr, true); dv.setUint32(28, sr * 4, true); dv.setUint16(32, 4, true); dv.setUint16(34, 16, true);
    put(36, 'data'); dv.setUint32(40, n * 4, true);
    const q = (v) => Math.round(Math.max(-1, Math.min(1, v)) * 32767);
    for (let i = 0; i < n; i++) { dv.setInt16(44 + i * 4, q(L[i]), true); dv.setInt16(46 + i * 4, q(R[i]), true); }
    return out;
  }

  // ---------- a mesa de efeitos (0.12.0) ----------
  // Todos são lineares e seguem o relógio da música: pos0 é a amostra da música em que o pedaço começa, e
  // barSmp, as amostras de um compasso (o chorus e a fita ondulam um número inteiro de vezes por compasso). Assim os
  // trechos do jogo somados dão a música de novo, e o loop emenda sem salto.
  const tiny = (v) => (v > -1e-30 && v < 1e-30 ? 0 : v); // nada de subnormais

  // o eco no tempo da música: cada volta volta mais baixa (feedback), mais escura e sem o grave.
  // mix: quanto entra no eco (um número, ou uma lista por amostra: o echo.mix= que muda numa seção)
  function echo(L, R, sr, delay, mix, feedback) {
    const n = L.length, wl = new Float32Array(n), wr = new Float32Array(n);
    const lpA = Math.exp(-TAU * 3800 / sr), hpA = Math.exp(-TAU * 140 / sr);
    let ll = 0, lr = 0, hl = 0, hr = 0, hxl = 0, hxr = 0;
    const arr = typeof mix !== 'number';
    for (let i = delay; i < n; i++) {
      const j = i - delay, m = arr ? mix[j] : mix;
      const ul = m * L[j] + feedback * wl[j], ur = m * R[j] + feedback * wr[j];
      ll = tiny((1 - lpA) * ul + lpA * ll); lr = tiny((1 - lpA) * ur + lpA * lr);
      hl = tiny(hpA * (hl + ll - hxl)); hxl = ll;
      hr = tiny(hpA * (hr + lr - hxr)); hxr = lr;
      wl[i] = hl; wr[i] = hr;
    }
    const oL = new Float32Array(n), oR = new Float32Array(n);
    for (let i = 0; i < n; i++) { oL[i] = L[i] + wl[i]; oR[i] = R[i] + wr[i]; }
    return { L: oL, R: oR };
  }
  // quanto tempo o eco leva para sumir (60 dB), em segundos
  function echoTail(delaySec, feedback) {
    const f = Math.max(0.01, Math.min(0.95, feedback));
    return Math.min(20, delaySec * Math.ceil(Math.log(0.001) / Math.log(f * 0.9) + 1));
  }

  // o chorus: duas cópias que atrasam e adiantam de leve (uma de cada lado), e o som ondula e abre
  function chorus(L, R, sr, amount, pos0, barSmp) {
    const n = L.length, oL = new Float32Array(n), oR = new Float32Array(n);
    const a = Math.max(0, Math.min(1, amount)), base = 0.014 * sr, depth = 0.0035 * sr * (0.4 + 0.6 * a);
    const dry = 1 - a / 2, wet = a / 2;
    const read = (x, p) => { if (p < 0) return 0; const i0 = Math.floor(p), f = p - i0; return x[i0] + ((i0 + 1 < n ? x[i0 + 1] : 0) - x[i0]) * f; };
    for (let i = 0; i < n; i++) {
      const ph = TAU * (pos0 + i) / barSmp;
      oL[i] = L[i] * dry + read(L, i - base - depth * Math.sin(ph)) * wet;
      oR[i] = R[i] * dry + read(R, i - base - depth * Math.sin(ph + Math.PI / 2)) * wet;
    }
    return { L: oL, R: oR };
  }

  // a fita: a altura oscila de leve (a volta lenta, uma por compasso, e o tremido rápido) e o agudo cai
  function tape(L, R, sr, amount, pos0, barSmp) {
    const n = L.length, oL = new Float32Array(n), oR = new Float32Array(n);
    const a = Math.max(0, Math.min(1, amount));
    const wow = 0.0016 * sr * a, flut = 0.00012 * sr * a, base = wow + flut + 2;
    const kf = Math.max(1, Math.round(6 * barSmp / sr)); // o tremido: perto de 6 por segundo, inteiro por compasso
    const lpA = Math.exp(-TAU * (18000 - 11000 * a) / sr);
    let yl = 0, yr = 0;
    for (let i = 0; i < n; i++) {
      const ph = TAU * (pos0 + i) / barSmp;
      const p = i - base - wow * Math.sin(ph) - flut * Math.sin(ph * kf);
      let xl = 0, xr = 0;
      if (p >= 0) { const i0 = Math.floor(p), f = p - i0, i1 = i0 + 1 < n ? i0 + 1 : i0; xl = L[i0] + (L[i1] - L[i0]) * f; xr = R[i0] + (R[i1] - R[i0]) * f; }
      yl = tiny((1 - lpA) * xl + lpA * yl); yr = tiny((1 - lpA) * xr + lpA * yr);
      oL[i] = yl; oR[i] = yr;
    }
    return { L: oL, R: oR };
  }

  // o vinil: o chiado de fundo e os estalos do disco. Cada amostra da música tem o seu sorteio (da semente e da
  // posição): o ruído só entra até o fim da música (spanN), e o filtro continua na cauda
  function vinyl(L, R, sr, amount, pos0, spanN, seed) {
    const a = Math.max(0, Math.min(1, amount));
    const rnd = (k) => {
      let h = Math.imul(k ^ Math.imul(seed, 0x27d4eb2d), 0x9e3779b1);
      h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16;
      return (h >>> 0) / 4294967296;
    };
    const lpA = Math.exp(-TAU * 4500 / sr), hpA = Math.exp(-TAU * 900 / sr);
    const hiss = 0.006 * a, pop = 0.00025 * a;
    let ll = 0, lr = 0, cl = 0, cr = 0, cxl = 0, cxr = 0;
    for (let i = 0; i < L.length; i++) {
      let nl = 0, nr = 0, kl = 0, kr = 0;
      if (i < spanN) {
        const k = Math.round(pos0) + i;
        nl = (rnd(4 * k) - 0.5) * hiss; nr = (rnd(4 * k + 1) - 0.5) * hiss;
        if (rnd(4 * k + 2) < pop) { const v = (rnd(4 * k + 3) - 0.5) * 0.5 * (0.3 + a); kl = v; kr = v * 0.7; }
      }
      ll = tiny((1 - lpA) * nl + lpA * ll); lr = tiny((1 - lpA) * nr + lpA * lr);
      cl = tiny(hpA * (cl + kl - cxl)); cxl = kl;
      cr = tiny(hpA * (cr + kr - cxr)); cxr = kr;
      L[i] += ll + cl; R[i] += lr + cr;
    }
  }

  F.fx = { reverb, loudness, kweight, limit, peakDb, dcBlock, encodeWav, echo, echoTail, chorus, tape, vinyl };
})(globalThis.Ferret = globalThis.Ferret || {});
