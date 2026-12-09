/* Ferret — da partitura ao som: toca cada nota no canal do instrumento, mistura, reverb, volume e o loop sem emenda.
   É o que a linha de comando e a página chamam: render(score) devolve a música (e o loop) prontos. */
(function (F) {
  'use strict';
  const { playNote } = F.synth;
  const FX = F.fx;
  const { mulberry32, hash } = F.lang;

  const SR = 48000;
  const now = () => performance.now() / 1000;

  // A memória das notas (a página): o canal de um instrumento que não mudou é usado de novo. O som de uma nota
  // depende só dela (altura, força, duração), do timbre e da semente (seed=, o nome do instrumento e a posição);
  // a linha e a coluna não entram na conta, então mudar um comentário não recalcula nada. Cada cálculo novo
  // começa com cache.gen++; prune(cache) esquece o que o último cálculo não usou.
  const MIX_OPTS = new Set(['vol', 'pan', 'reverb']);
  function makeCache() { return { map: new Map(), gen: 0 }; }
  function prune(cache) { for (const [k, v] of cache.map) if (v.gen < cache.gen) cache.map.delete(k); }
  function instKey(score, name, from, N, evs) {
    const inst = score.insts[name];
    const opts = Object.keys(inst.opts).filter((k) => !MIX_OPTS.has(k)).sort().map((k) => [k, inst.opts[k]]);
    return JSON.stringify([name, inst.type, opts, score.song.tempo, score.song.seed, from, N, evs.map((e) => [e.t, e.dur, e.midi, e.vel])]);
  }

  // Calcula o som de [from, fim] (em semibreves). Devolve o mix sem o tratamento final, os canais e os tempos.
  // cache: a memória das notas; mute: os instrumentos que não entram (mudo e solo, na página);
  // stems: devolver o canal de cada instrumento (com o volume e o pan dele).
  // origin: a amostra da música inteira em que este pedaço começa (os trechos do jogo): cada nota cai na amostra
  // dela na música, e a sala segue o mesmo relógio, então os trechos somados dão a música de novo
  function renderMix(score, from = 0, { cache = null, mute = null, stems: wantStems = true, origin = null } = {}) {
    const { song, insts } = score;
    const secPerWn = 240 / song.tempo;
    const songSec = (score.totalWn - from) * secPerWn;
    const tailSec = 2.5 + song.room;
    const N = Math.ceil((songSec + tailSec) * SR);
    const timing = {};

    // as notas, no canal de cada instrumento (cada canal só recebe as dele, na ordem da partitura)
    let t = now();
    const byInst = {};
    for (const name in insts) byInst[name] = [];
    for (const ev of score.events) if (!(ev.t < from - 1e-9)) byInst[ev.inst].push(ev);
    const raw = {};
    for (const name in insts) {
      if (mute && mute.has(name)) continue;
      const key = cache ? instKey(score, name, from, N, byInst[name]) : null;
      const hit = cache && cache.map.get(key);
      if (hit) { hit.gen = cache.gen; raw[name] = hit.raw; continue; }
      const st = { L: new Float32Array(N), R: new Float32Array(N) };
      for (const ev of byInst[name]) {
        const inst = insts[ev.inst];
        const tSec = (ev.t - from) * secPerWn;
        const e = Object.assign({}, ev, { tSec, durSec: ev.dur * secPerWn });
        const rng = mulberry32(hash(`${song.seed}|${ev.inst}|${ev.t.toFixed(6)}|${ev.midi}`));
        playNote(inst, e, SR, rng, st.L, st.R, origin === null ? Math.round(tSec * SR) : Math.round(ev.t * secPerWn * SR) - origin);
      }
      raw[name] = st;
      if (cache) cache.map.set(key, { raw: st, gen: cache.gen });
    }
    timing.notes = now() - t;

    // a mistura: o volume e o pan de cada um, e o quanto vai para a sala. Sem memória, o canal vira o canal com
    // volume ali mesmo; com memória, o guardado fica intacto e o canal com volume é outro (só se pedido).
    t = now();
    const dryL = new Float32Array(N), dryR = new Float32Array(N);
    const sendL = new Float32Array(N), sendR = new Float32Array(N);
    const stems = {};
    for (const name in insts) {
      const s = raw[name];
      if (!s) continue;
      const o = insts[name].opts;
      const g = Math.pow(10, (o.vol ?? 0) / 20);
      const p = Math.max(-1, Math.min(1, o.pan ?? 0));
      // pan de potência constante (o centro não fica mais alto que os lados)
      const gl = g * Math.cos((p + 1) * Math.PI / 4) * Math.SQRT2, gr = g * Math.sin((p + 1) * Math.PI / 4) * Math.SQRT2;
      const send = o.reverb ?? 0.2;
      const d = !cache ? s : wantStems ? { L: new Float32Array(N), R: new Float32Array(N) } : null;
      if (d) {
        for (let i = 0; i < N; i++) {
          const l = s.L[i] * gl, r = s.R[i] * gr;
          d.L[i] = l; d.R[i] = r;
          dryL[i] += l; dryR[i] += r;
          sendL[i] += l * send; sendR[i] += r * send;
        }
        stems[name] = d;
      } else {
        for (let i = 0; i < N; i++) {
          const l = s.L[i] * gl, r = s.R[i] * gr;
          dryL[i] += l; dryR[i] += r;
          sendL[i] += l * send; sendR[i] += r * send;
        }
      }
    }
    timing.mix = now() - t;

    t = now();
    const wet = FX.reverb(sendL, sendR, SR, { t60: song.room, at: origin || 0 });
    for (let i = 0; i < N; i++) { dryL[i] += wet.L[i] * 0.9; dryR[i] += wet.R[i] * 0.9; }
    FX.dcBlock(dryL, SR); FX.dcBlock(dryR, SR);
    timing.reverb = now() - t;
    return { L: dryL, R: dryR, stems, songSec, tailSec, timing, N };
  }

  // O tratamento final: leva o volume à meta (LUFS) com um ganho e segura os picos no limitador.
  function master(L, R, target, gainDb = null) {
    const t = now();
    const before = FX.loudness(L, R, SR).integrated;
    const g = gainDb !== null ? gainDb : target - before;
    const k = Math.pow(10, g / 20);
    for (let i = 0; i < L.length; i++) { L[i] *= k; R[i] *= k; }
    const lim = FX.limit(L, R, SR, -1);
    const after = FX.loudness(L, R, SR);
    return {
      gainDb: g, before, lufs: after.integrated, momentary: after.momentary, times: after.times,
      peak: FX.peakDb(L, R), limiterDb: lim.maxReductionDb, limiterAt: lim.at, time: now() - t,
    };
  }

  // O loop sem emenda: calcula só a parte que repete, e a cauda que passa do fim (reverb, notas soltando)
  // volta somada no começo — é o que se ouviria na segunda volta.
  // opts: a memória das notas e os calados (cache, mute), como no renderMix.
  function renderLoop(score, gainDb, { cache = null, mute = null } = {}) {
    const t = now();
    const secPerWn = 240 / score.song.tempo;
    const mix = renderMix(score, score.loopStart, { cache, mute, stems: false });
    const loopN = Math.round((score.totalWn - score.loopStart) * secPerWn * SR);
    const L = mix.L.slice(0, loopN), R = mix.R.slice(0, loopN);
    for (let i = loopN; i < mix.N; i++) {
      const j = (i - loopN) % loopN;
      L[j] += mix.L[i]; R[j] += mix.R[i];
    }
    const m = master(L, R, score.song.target, gainDb);
    // a emenda: o salto do fim para o começo, comparado com os maiores saltos normais em volta (5 ms de cada lado)
    const jump = Math.max(Math.abs(L[loopN - 1] - L[0]), Math.abs(R[loopN - 1] - R[0]));
    let local = 0;
    const W = Math.min(Math.round(0.005 * SR), loopN - 2);
    for (const [a, b] of [[1, W], [loopN - W, loopN - 1]]) {
      for (let i = a; i <= b; i++) local = Math.max(local, Math.abs(L[i] - L[i - 1]), Math.abs(R[i] - R[i - 1]));
    }
    return { L, R, master: m, seam: { jump, local, ok: jump <= local * 1.5 + 1e-4 }, loopSec: loopN / SR, startSec: score.loopStart * secPerWn, time: now() - t };
  }

  // o volume de cada instrumento sozinho (LUFS, com o mesmo corte de silêncio): "quanto ele soa quando toca"
  function stemLoudness(stems, gainDb) {
    const k = Math.pow(10, gainDb / 20), out = {};
    for (const name in stems) {
      const L = stems[name].L.map((v) => v * k), R = stems[name].R.map((v) => v * k);
      out[name] = FX.loudness(L, R, SR).integrated;
    }
    return out;
  }

  // Tudo de uma vez: a música (com a cauda) e, se o arrange tem loop=, o loop. stems: true guarda os canais;
  // cache: a memória das notas (o som sai igual, byte a byte, com ou sem ela).
  function render(score, { loop = true, stems = false, cache = null } = {}) {
    const mix = renderMix(score, 0, { cache, stems });
    const m = master(mix.L, mix.R, score.song.target);
    const out = {
      sr: SR, L: mix.L, R: mix.R, master: m, songSec: mix.songSec, tailSec: mix.tailSec,
      timing: Object.assign({}, mix.timing, { master: m.time }), loop: null,
    };
    if (stems) { out.stems = mix.stems; out.stemLufs = stemLoudness(mix.stems, m.gainDb); }
    if (loop && score.loopStart !== null) out.loop = renderLoop(score, m.gainDb, { cache });
    return out;
  }

  // Para ouvir sem alguns instrumentos (mudo e solo, na página): a mesma conta sem os calados, com o ganho final
  // da música inteira (gainDb), para os outros não subirem de volume. As notas vêm da memória.
  function remix(score, cache, mute, gainDb) {
    const mix = renderMix(score, 0, { cache, mute, stems: false });
    master(mix.L, mix.R, score.song.target, gainDb);
    return { L: mix.L, R: mix.R };
  }

  F.render = { SR, render, renderMix, master, renderLoop, stemLoudness, remix, makeCache, prune };
})(globalThis.Ferret = globalThis.Ferret || {});
