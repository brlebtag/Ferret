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
  // (a mesa de efeitos de cada canal também é da mistura: mudar o eco não toca as notas de novo; a força, nos
  // timbres de hoje, é um volume; e o midi= só vale no MIDI)
  const MIX_OPTS = new Set(['vol', 'pan', 'reverb', 'echo', 'echo.mix', 'echo.feedback', 'duck', 'duck.amount', 'chorus', 'dyn', 'midi', 'sound']);
  function makeCache() { return { map: new Map(), gen: 0 }; }
  function prune(cache) { for (const [k, v] of cache.map) if (v.gen < cache.gen) cache.map.delete(k); }
  function instKey(score, name, from, N, evs) {
    const inst = score.insts[name];
    // (nas cordas da orquestra, a força é da voz: ela muda as notas)
    const opts = Object.keys(inst.opts).filter((k) => !MIX_OPTS.has(k) || (k === 'dyn' && F.lang.VOICE_DYN.has(inst.type))).sort().map((k) => [k, inst.opts[k]]);
    return JSON.stringify([name, inst.type, opts, score.song.tempo, score.song.seed, from, N, evs.map((e) => (e.o || e.prev !== undefined || e.art || e.path ? [e.t, e.dur, e.midi, e.vel, e.o || 0, e.ramp || 0, e.prev ?? null, e.art || 0, e.tie ? 1 : 0, e.slur ? 1 : 0].concat(e.lfo ? [e.lfo] : [], e.path ? [e.path, e.bend ?? null] : []) : [e.t, e.dur, e.midi, e.vel]))]);
  }

  // O valor de uma opção da mistura (vol, pan, reverb) no tempo t (em semibreves): a da seção em que t está (de a
  // até b), a do inst fora delas e, depois do fim da música, a do fim (a cauda não pula de volta). Cada troca de
  // valor na virada de uma seção leva 10 ms, sem estalo. null: a opção não muda em seção nenhuma
  function mixCurve(score, name, key, base, secPerWn) {
    const list = (score.autos || []).filter((a) => a.inst === name && a.key === key);
    if (!list.length) return null;
    // songWn: o fim da música inteira (num trecho do jogo, o totalWn é o fim do trecho, e a cauda segue a música)
    const AV = F.lang.autoValue, end = score.songWn !== undefined ? score.songWn : score.totalWn;
    const last = list.find((a) => Math.abs(a.t1 - end) < 1e-9);
    const raw = (t) => {
      for (const a of list) if (t >= a.t0 - 1e-12 && t < a.t1 - 1e-12) return AV(a, (t - a.t0) / (a.t1 - a.t0));
      return last && t >= end - 1e-12 ? (last.lfo ? AV(last, (t - last.t0) / (last.t1 - last.t0)) : last.b) : base;
    };
    const marks = [...new Set(list.flatMap((a) => [a.t0, a.t1]))].filter((x) => x < end - 1e-9);
    const d = 0.01 / secPerWn;
    return (t) => {
      for (const m of marks) if (t >= m && t < m + d) { const v0 = raw(m - 1e-9); return v0 + (raw(t) - v0) * (t - m) / d; }
      return raw(t);
    };
  }

  // O duck=: o volume do instrumento abaixa quando o outro toca (o bumbo) e volta aos poucos, até a batida seguinte.
  // Conta as batidas da música inteira (num trecho do jogo, as de antes dele também), no relógio da música; wrapWn:
  // no loop, as batidas do fim também abaixam o começo (é o que se ouve na segunda volta). null: sem duck
  function duckGain(score, name, secPerWn, wrapWn = 0) {
    const o = score.insts[name].opts;
    if (!o.duck || !score.insts[o.duck]) return null;
    const amt = Math.max(0, Math.min(1, o['duck.amount'] ?? 0.6));
    let ts = [...new Set((score.songEvents || score.events).filter((e) => e.inst === o.duck).map((e) => e.t))];
    if (wrapWn) {
      // o loop: só as batidas dele, e as do fim de novo, uma volta antes
      ts = ts.filter((t) => t >= score.totalWn - wrapWn - 1e-9);
      ts = ts.concat(ts.map((t) => t - wrapWn));
    }
    const at = ts.map((t) => t * secPerWn * SR).sort((a, b) => a - b);
    if (!at.length || amt <= 0) return null;
    const att = 0.004 * SR, rel = (0.25 * secPerWn * SR) / 3;
    const env = (d) => (d < 0 ? 0 : d < att ? d / att : Math.exp(-(d - att) / rel));
    let k = 0;
    return (pos) => {
      if (k > 0 && at[k - 1] > pos) k = 0;
      while (k < at.length && at[k] <= pos) k++;
      const e = k ? Math.max(env(pos - at[k - 1]), k > 1 ? env(pos - at[k - 2]) : 0) : 0;
      return 1 - amt * e;
    };
  }
  // O chop=: o volume abre e fecha no ritmo das letras (x abre, . fecha, x? abre metade das vezes, sorteado a cada
  // passo pelo seed=), no compasso da música. A borda leva 5 ms, sem estalo. Depois do fim, o último recorte continua
  // (a cauda das notas segue o mesmo ritmo). Devolve o ganho na amostra pos (no relógio da música), ou null: sem chop
  function chopGain(score, name, secPerWn) {
    const base = score.insts[name].opts.chop;
    // tudo no tempo escrito (na seção com tempo=140>110, o relógio volta por ele): o recorte segue o compasso
    const mu = score.tempoInv || ((t) => t);
    const list = (score.autos || []).filter((a) => a.inst === name && a.key === 'chop').map((a) => ({ v: a.a, u0: mu(a.t0), u1: mu(a.t1) }));
    if (base === undefined && !list.length) return null;
    const pats = new Map(), pat = (v) => { if (!pats.has(v)) pats.set(v, F.lang.parseChop(v)); return pats.get(v); };
    // o fim da música inteira (num trecho do jogo, o totalWn é o fim do trecho, e a cauda dele já toca na seção seguinte)
    const seed = score.song.seed, edge = 0.005, endU = mu(score.songWn !== undefined ? score.songWn : score.totalWn);
    // o passo que contém u (em semibreves escritas): o começo dele e se ele abre
    const step = (u) => {
      const a = list.find((q) => u >= q.u0 - 1e-9 && u < q.u1 - 1e-9) || (u >= endU - 1e-9 && list.find((q) => Math.abs(q.u1 - endU) < 1e-9));
      const v = a ? a.v : base;
      // o compasso de u (no meter=7/8 de uma seção, o compasso é menor)
      const wb = F.lang.muBar(score, u), bi = wb.i, b0 = wb.start, bw = wb.len;
      if (v === undefined) return { start: b0, end: b0 + bw, g: 1 };
      const p = pat(v), k = Math.max(0, Math.min(p.length - 1, Math.floor(((u - b0) / bw) * p.length + 1e-9)));
      const g = p[k] === 0.5 ? (mulberry32(hash(`${seed}|${name}|chop|${bi}|${k}`))() < 0.5 ? 1 : 0) : p[k];
      const start = b0 + (k * bw) / p.length;
      return { start, end: start + bw / p.length, g };
    };
    let cur = null, prev = null;
    return (pos) => {
      const u = mu(pos / SR / secPerWn);
      if (!cur || u < cur.start - 1e-12 || u >= cur.end - 1e-12) { cur = step(u); prev = step(cur.start - 1e-7); }
      const x = (u - cur.start) * secPerWn;
      return x < edge && prev.g !== cur.g ? prev.g + (cur.g - prev.g) * (x / edge) : cur.g;
    };
  }
  // o chorus e o eco de um canal (o som das notas, antes do volume): devolvem um canal novo (o guardado fica intacto)
  function channelFx(score, name, s, F0, secPerWn) {
    const o = score.insts[name].opts, barSmp = score.barWn * secPerWn * SR;
    if (o.chorus > 0) s = FX.chorus(s.L, s.R, SR, o.chorus, F0, barSmp);
    if (o.echo) {
      const delay = Math.max(1, Math.round(F.lang.noteLen(o.echo) * secPerWn * SR));
      const base = o['echo.mix'] ?? 0.3, cm = mixCurve(score, name, 'echo.mix', base, secPerWn);
      let mix = base;
      if (cm) {
        // o echo.mix= que muda numa seção: a cada 16 amostras da música inteira, como os outros botões
        mix = new Float32Array(s.L.length);
        let v = base, qPrev = NaN;
        for (let i = 0; i < mix.length; i++) {
          const q = Math.floor((F0 + i) / 16 + 1e-9) * 16;
          if (q !== qPrev) { qPrev = q; v = Math.max(0, cm(q / SR / secPerWn)); }
          mix[i] = v;
        }
      }
      s = FX.echo(s.L, s.R, SR, delay, mix, Math.max(0, Math.min(0.9, o['echo.feedback'] ?? 0.35)));
    }
    return s;
  }
  // quanto a cauda precisa a mais por causa do eco (segundos)
  function echoTailSec(score, secPerWn) {
    let t = 0;
    for (const n in score.insts) {
      const o = score.insts[n].opts;
      if (o.echo) t = Math.max(t, FX.echoTail(F.lang.noteLen(o.echo) * secPerWn, o['echo.feedback'] ?? 0.35) + 0.5);
    }
    return t;
  }

  // o tamanho da conta de [from, fim]: a música, a cauda (a sala e o eco) e as amostras
  function sizeOf(score, from = 0) {
    const secPerWn = 240 / score.song.tempo;
    const songSec = (score.totalWn - from) * secPerWn;
    const tailSec = Math.max(2.5 + score.song.room, echoTailSec(score, secPerWn));
    return { songSec, tailSec, N: Math.ceil((songSec + tailSec) * SR) };
  }

  // Calcula o som de [from, fim] (em semibreves). Devolve o mix sem o tratamento final, os canais e os tempos.
  // cache: a memória das notas; mute: os instrumentos que não entram (mudo e solo, na página);
  // stems: devolver o canal de cada instrumento (com o volume e o pan dele); noise: o chiado do vinil (os canais do
  // --stems vêm sem ele, e ele vira um canal só dele).
  // origin: a amostra da música inteira em que este pedaço começa (os trechos do jogo): cada nota cai na amostra
  // dela na música, e a sala segue o mesmo relógio, então os trechos somados dão a música de novo.
  // only: o nome de um instrumento: só o canal dele (com o volume e o pan), sem a mistura e sem a sala
  // level: com only, devolve só { level }, a força integrada (LUFS) da conta desse instrumento, com o dyn= e sem o
  // vol= e o pan= (useMuseScore acerta o som do MuseScore nela)
  function renderMix(score, from = 0, { cache = null, mute = null, stems: wantStems = true, origin = null, wrapWn = 0, noise = true, only = null, level = false } = {}) {
    const { song, insts } = score;
    const secPerWn = 240 / song.tempo;
    const { songSec, tailSec, N } = sizeOf(score, from);
    const mixing = only === null;
    if (!mixing) wantStems = true;
    const timing = {};

    // as notas, no canal de cada instrumento (cada canal só recebe as dele, na ordem da partitura). Elas são
    // calculadas logo antes de o instrumento entrar na mistura: sem a memória das notas, só um canal existe de cada
    // vez, e a memória não cresce com o número de instrumentos (docs/planos/memoria.md)
    const byInst = {};
    for (const name in insts) byInst[name] = [];
    for (const ev of score.events) if (!(ev.t < from - 1e-9)) byInst[ev.inst].push(ev);
    function notesOf(name) {
      // a parte do MuseScore (sound=musescore): o som guardado, do ponto da música em que este pedaço começa, no
      // volume da conta (useMuseScore)
      const ext = !level && score.external && score.external[name];
      if (ext) {
        const st = { L: new Float32Array(N), R: new Float32Array(N) }, s0 = Math.round(F0), g = ext.gain;
        for (let i = 0, j = s0; i < N; i++, j++) if (j >= 0 && j < ext.L.length) { st.L[i] = ext.L[j] * g; st.R[i] = ext.R[j] * g; }
        return st;
      }
      const key = cache ? instKey(score, name, from, N, byInst[name]) : null;
      const hit = cache && cache.map.get(key);
      if (hit) { hit.gen = cache.gen; return hit.raw; }
      const st = { L: new Float32Array(N), R: new Float32Array(N) };
      for (const ev of byInst[name]) {
        const inst = insts[ev.inst];
        const tSec = (ev.t - from) * secPerWn;
        const e = Object.assign({}, ev, { tSec, durSec: ev.dur * secPerWn });
        // a curva do filtro (cut=400>4000 numa seção), em segundos a partir do começo da nota
        if (ev.lfo) { e.rl = {}; for (const k in ev.lfo) { const L = ev.lfo[k]; e.rl[k] = (ts) => F.lang.lfoValue(L, ev.t + ts / secPerWn); } }
        if (ev.ramp) { e.rs = {}; for (const k in ev.ramp) { const [a, b, w0, w1] = ev.ramp[k]; e.rs[k] = [a, b, (w0 - ev.t) * secPerWn, (w1 - ev.t) * secPerWn, k === 'cut']; } }
        const rng = mulberry32(hash(`${song.seed}|${ev.inst}|${ev.t.toFixed(6)}|${ev.midi}`));
        playNote(inst, e, SR, rng, st.L, st.R, origin === null ? Math.round(tSec * SR) : Math.round(ev.t * secPerWn * SR) - origin);
      }
      // a guitarra: o canal inteiro passa pelo amplificador (o drive= de cada nota vale dali em diante)
      if (insts[name].type === 'guitar') {
        const o = insts[name].opts, drives = byInst[name].map((ev) => [origin === null ? Math.round((ev.t - from) * secPerWn * SR) : Math.round(ev.t * secPerWn * SR) - origin, (ev.o && ev.o.drive) ?? o.drive ?? 0]);
        F.synth.guitarAmp(st.L, st.R, SR, drives);
      }
      if (cache) cache.map.set(key, { raw: st, gen: cache.gen });
      return st;
    }

    // a mistura: o volume e o pan de cada um, e o quanto vai para a sala. Sem memória, o canal vira o canal com
    // volume ali mesmo; com memória, o guardado fica intacto e o canal com volume é outro. O canal com volume só
    // fica guardado se alguém pediu os canais (stems)
    timing.notes = 0; timing.mix = 0;
    let t = now();
    let dryL = mixing ? new Float32Array(N) : null, dryR = mixing ? new Float32Array(N) : null;
    const sendL = mixing ? new Float32Array(N) : null, sendR = mixing ? new Float32Array(N) : null;
    const stems = {};
    // a amostra da música em que este pedaço começa (os botões e a mesa de efeitos seguem esse relógio)
    const F0 = origin === null ? from * secPerWn * SR : origin;
    timing.mix += now() - t;
    for (const name in insts) {
      if ((mute && mute.has(name)) || (!mixing && name !== only)) continue;
      t = now();
      const raw = notesOf(name);
      timing.notes += now() - t;
      t = now();
      const o = insts[name].opts;
      if (level) {
        const ty = insts[name].type, DB = F.lang.dynDb;
        const gD = o.dyn !== undefined && !F.lang.VOICE_DYN.has(ty) ? Math.pow(10, DB(o.dyn) / 20) : 1;
        const cd = F.lang.VOICE_DYN.has(ty) ? null : mixCurve(score, name, 'dyn', o.dyn ?? F.lang.DYN_MF, secPerWn);
        const l = new Float32Array(N), r = new Float32Array(N);
        let gd = gD, qPrev = NaN;
        for (let i = 0; i < N; i++) {
          if (cd) { const q = Math.floor((F0 + i) / 16 + 1e-9) * 16; if (q !== qPrev) { qPrev = q; gd = Math.pow(10, DB(cd(q / SR / secPerWn)) / 20); } }
          l[i] = raw.L[i] * gd; r[i] = raw.R[i] * gd;
        }
        return { level: FX.loudness(l, r, SR).integrated };
      }
      const fx = o.chorus > 0 || !!o.echo;
      const s = fx ? channelFx(score, name, raw, F0, secPerWn) : raw;
      // o volume: o vol= e a força (dyn=, o mf é 0 dB)
      // (nas cordas da orquestra, a força já está nas notas: ela é da voz; na parte do MuseScore, no som dele)
      const inVoice = F.lang.VOICE_DYN.has(insts[name].type) || !!(score.external && score.external[name]);
      const DB = F.lang.dynDb, gVol = Math.pow(10, (o.vol ?? 0) / 20), gDyn = o.dyn !== undefined && !inVoice ? Math.pow(10, DB(o.dyn) / 20) : 1;
      const g = gVol * gDyn;
      const p = Math.max(-1, Math.min(1, o.pan ?? 0));
      // pan de potência constante (o centro não fica mais alto que os lados)
      const gl = g * Math.cos((p + 1) * Math.PI / 4) * Math.SQRT2, gr = g * Math.sin((p + 1) * Math.PI / 4) * Math.SQRT2;
      const send = o.reverb ?? 0.2;
      const d = !wantStems ? null : !cache || fx ? s : { L: new Float32Array(N), R: new Float32Array(N) };
      // o vol=, o pan= ou o reverb= escritos numa seção: o botão gira ao longo da música. A conta é feita a cada 16
      // amostras da música inteira (e não do pedaço): um trecho do jogo dá as mesmas amostras que a música
      const cd = inVoice ? null : mixCurve(score, name, 'dyn', o.dyn ?? F.lang.DYN_MF, secPerWn);
      const cv = mixCurve(score, name, 'vol', o.vol ?? 0, secPerWn), cp = mixCurve(score, name, 'pan', o.pan ?? 0, secPerWn), cr = mixCurve(score, name, 'reverb', send, secPerWn);
      const dk = duckGain(score, name, secPerWn, wrapWn), ch = chopGain(score, name, secPerWn);
      if (cv || cd || cp || cr || dk || ch) {
        let l1 = gl, r1 = gr, s1 = send, qPrev = NaN;
        for (let i = 0; i < N; i++) {
          const q = Math.floor((F0 + i) / 16 + 1e-9) * 16;
          if (q !== qPrev) {
            qPrev = q;
            const tw = q / SR / secPerWn;
            const g1 = (cv ? Math.pow(10, cv(tw) / 20) : gVol) * (cd ? Math.pow(10, DB(cd(tw)) / 20) : gDyn), p1 = cp ? Math.max(-1, Math.min(1, cp(tw))) : p;
            const g2 = dk ? g1 * dk(q) : g1;
            l1 = g2 * Math.cos((p1 + 1) * Math.PI / 4) * Math.SQRT2; r1 = g2 * Math.sin((p1 + 1) * Math.PI / 4) * Math.SQRT2;
            s1 = cr ? Math.max(0, cr(tw)) : send;
          }
          const gc = ch ? ch(F0 + i) : 1, l = s.L[i] * l1 * gc, r = s.R[i] * r1 * gc;
          if (d) { d.L[i] = l; d.R[i] = r; }
          if (!mixing) continue;
          dryL[i] += l; dryR[i] += r;
          sendL[i] += l * s1; sendR[i] += r * s1;
        }
        if (d) stems[name] = d;
        timing.mix += now() - t;
        continue;
      }
      if (d && !mixing) {
        for (let i = 0; i < N; i++) { d.L[i] = s.L[i] * gl; d.R[i] = s.R[i] * gr; }
        stems[name] = d;
      } else if (d) {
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
      timing.mix += now() - t;
    }
    if (!mixing) return { stems, songSec, tailSec, timing, N };

    t = now();
    const wet = FX.reverb(sendL, sendR, SR, { t60: song.room, at: origin || 0 });
    for (let i = 0; i < N; i++) { dryL[i] += wet.L[i] * 0.9; dryR[i] += wet.R[i] * 0.9; }
    FX.dcBlock(dryL, SR); FX.dcBlock(dryR, SR);
    // o som gasto da música inteira: a fita (a altura oscila e o agudo cai) e o vinil (o chiado e os estalos)
    if (song.tape > 0) ({ L: dryL, R: dryR } = FX.tape(dryL, dryR, SR, song.tape, F0, score.barWn * secPerWn * SR));
    if (song.vinyl > 0 && noise) FX.vinyl(dryL, dryR, SR, song.vinyl, F0, Math.round(songSec * SR), song.seed);
    timing.reverb = now() - t;
    return { L: dryL, R: dryR, stems, songSec, tailSec, timing, N };
  }

  // O tratamento final: leva o volume à meta (LUFS) com um ganho e segura os picos no limitador.
  // gains: onde guardar o ganho do limitador, amostra a amostra (para os canais do --stems)
  function master(L, R, target, gainDb = null, gains = null) {
    const t = now();
    const before = FX.loudness(L, R, SR).integrated;
    const g = gainDb !== null ? gainDb : target - before;
    const k = Math.pow(10, g / 20);
    for (let i = 0; i < L.length; i++) { L[i] *= k; R[i] *= k; }
    const lim = FX.limit(L, R, SR, -1, gains);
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
    const mix = renderMix(score, score.loopStart, { cache, mute, stems: false, wrapWn: score.totalWn - score.loopStart });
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
  // (o ganho entra na conta amostra a amostra, como numa cópia, sem a cópia; cada canal é pedido uma vez)
  function stemLoudness(stems, gainDb) {
    const k = Math.pow(10, gainDb / 20), out = {};
    for (const name in stems) { const s = stems[name]; out[name] = FX.loudness(s.L, s.R, SR, k).integrated; }
    return out;
  }

  // Os canais de cada instrumento sem guardar todos juntos (as músicas longas): cada um é calculado de novo quando
  // alguém pede (com a memória das notas, sem tocar as notas de novo), e só o último fica guardado. Os números saem
  // iguais, byte a byte; quem lê os canais pede cada um uma vez (const s = out.stems[nome])
  function lazyStems(score, names, cache) {
    const out = {};
    let last = null, lastName = null;
    for (const name of names) {
      Object.defineProperty(out, name, {
        enumerable: true,
        get() {
          if (lastName !== name) { last = null; lastName = null; try { last = renderMix(score, 0, { cache, only: name }).stems[name]; } catch (e) { throw noRoom(score, e); } lastName = name; }
          return last;
        },
      });
    }
    return out;
  }
  // O volume de cada canal e a análise (onde ele soa, quem cobre quem), numa volta só pelos canais: com os canais
  // calculados a cada pedido, cada um é calculado uma vez. out: com sr, master e songSec (o render, ou a página)
  function measureStems(score, out) {
    out.stemLufs = {};
    const an = F.analyze ? F.analyze.begin(score, out) : null, k = Math.pow(10, out.master.gainDb / 20);
    for (const name in out.stems) {
      const s = out.stems[name];
      out.stemLufs[name] = FX.loudness(s.L, s.R, SR, k).integrated;
      if (an) an.add(name, s.L, s.R);
    }
    if (an) out.analysis = an.done();
  }
  // acima disso, os canais (de todos os instrumentos, do tamanho da música) não ficam guardados nas conferências:
  // 512 MB (uns 3 minutos e 20 com 7 instrumentos). A página guarda a memória das notas até CACHE_BYTES (1 GB)
  const STEMS_BYTES = 512 * 1024 * 1024, CACHE_BYTES = 1024 * 1024 * 1024;
  // os canais guardariam mais que o limite? (twoPass: true ou false força um dos caminhos, para os testes;
  // limit: o limite, STEMS_BYTES nas conferências e CACHE_BYTES na página)
  const longMix = (score, twoPass = null, limit = STEMS_BYTES) => (twoPass !== null ? twoPass : Object.keys(score.insts).length * sizeOf(score).N * 8 > limit);

  // Tudo de uma vez: a música (com a cauda) e, se o arrange tem loop=, o loop. stems: true guarda os canais;
  // cache: a memória das notas (o som sai igual, byte a byte, com ou sem ela).
  // limiter: guardar o ganho do limitador (out.limiter), para os canais do --stems.
  // Numa música longa (os canais passariam de 1 GB), as conferências fazem duas passadas: a primeira mistura a
  // música e acha o ganho final; os canais são calculados de novo, um por vez, quando alguém pede, e a segunda passada
  // já mede o volume e onde cada um soa. Os números saem iguais (twoPass: forçar um dos caminhos, para os testes)
  function render(score, { loop = true, stems = false, cache = null, limiter = false, twoPass = null } = {}) {
    const lazy = stems && longMix(score, twoPass);
    const mix = renderMix(score, 0, { cache, stems: stems && !lazy });
    const gains = limiter ? new Float32Array(mix.N) : null;
    const m = master(mix.L, mix.R, score.song.target, null, gains);
    const out = {
      sr: SR, L: mix.L, R: mix.R, master: m, songSec: mix.songSec, tailSec: mix.tailSec,
      timing: Object.assign({}, mix.timing, { master: m.time }), loop: null,
    };
    if (stems && lazy) {
      // a segunda passada: cada canal uma vez, para o volume dele e para a análise
      out.stems = lazyStems(score, Object.keys(score.insts), cache);
      measureStems(score, out);
      out.twoPass = true;
    } else if (stems) { out.stems = mix.stems; out.stemLufs = stemLoudness(mix.stems, m.gainDb); }
    if (gains) out.limiter = gains;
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

  // Os canais (--stems): cada instrumento sozinho, com a sala, a fita e o tratamento final da música (o mesmo ganho
  // e a mesma curva do limitador, que vem da música inteira, limiter). Somados, dão a música. O chiado do vinil
  // (song vinyl=) é um canal só dele, o "_vinil". onStem(nome, L, R): um por vez, para não guardar todos juntos.
  // Um instrumento sem nota nenhuma fica de fora.
  function renderStems(score, gainDb, limiter, onStem) {
    const k = Math.pow(10, gainDb / 20);
    const names = Object.keys(score.insts).filter((n) => score.events.some((e) => e.inst === n));
    const finish = (mix) => { const { L, R } = mix; for (let i = 0; i < L.length; i++) { const g = k * limiter[i]; L[i] *= g; R[i] *= g; } return mix; };
    for (const name of names) {
      const mix = finish(renderMix(score, 0, { mute: new Set(Object.keys(score.insts).filter((n) => n !== name)), stems: false, noise: false }));
      onStem(name, mix.L, mix.R);
    }
    if (score.song.vinyl > 0) {
      const mix = finish(renderMix(score, 0, { mute: new Set(Object.keys(score.insts)), stems: false }));
      onStem('_vinil', mix.L, mix.R);
    }
  }

  // As partes que vêm do MuseScore (sound=musescore, js/musescore.js). sounds: { nome: { L, R } }, o som guardado de
  // cada uma, a 48 kHz, desde o começo da música. Cada parte entra na força que a conta do timbre dela teria (a força
  // integrada da música inteira, com o dyn=): trocar o timbre pelo MuseScore não muda o equilíbrio, e o vol= quer
  // dizer o mesmo. A força escrita (dyn=) já está no som do MuseScore (a partitura leva as marcas): ela não conta
  // duas vezes. Fica em score.external (fora do JSON da música)
  function useMuseScore(score, sounds, cache = null) {
    const ext = {};
    Object.defineProperty(score, 'external', { value: null, writable: true, configurable: true, enumerable: false });
    for (const name in sounds) {
      const s = sounds[name];
      const want = renderMix(score, 0, { cache, only: name, level: true }).level, got = FX.loudness(s.L, s.R, SR).integrated;
      const db = Number.isFinite(want) && Number.isFinite(got) ? want - got : 0;
      ext[name] = { L: s.L, R: s.R, gain: Math.pow(10, db / 20), gainDb: db };
    }
    score.external = ext;
    return ext;
  }

  // A memória que acaba no meio da conta (o Float32Array que não coube) vira uma mensagem que diz o tamanho da música
  // e o que fazer; e.memoria: a linha de comando e a página mostram só a mensagem. Outro erro passa como veio
  function noRoom(score, e) {
    if (!(e instanceof RangeError) || !/allocation|typed array length|array buffer/i.test(e.message)) return e;
    const n = Object.keys(score.insts).length;
    const err = new Error(`a música não coube na memória: são ${F.lang.longDur(score.totalWn * 240 / score.song.tempo)} de som com ${n} instrumento${n > 1 ? 's' : ''}, e a conta precisou de mais do que a máquina tem. Confira o bars= e o arrange, ou grave a música em trechos`);
    err.memoria = true;
    return err;
  }
  const guard = (fn) => function (score, ...rest) { try { return fn(score, ...rest); } catch (e) { throw noRoom(score, e); } };

  F.render = {
    SR, render: guard(render), renderMix: guard(renderMix), master, renderLoop: guard(renderLoop), renderStems: guard(renderStems),
    stemLoudness, remix: guard(remix), makeCache, prune, mixCurve, duckGain, chopGain, noRoom, lazyStems, measureStems, longMix, sizeOf, STEMS_BYTES, CACHE_BYTES,
    useMuseScore: guard(useMuseScore),
  };
})(globalThis.Ferret = globalThis.Ferret || {});
