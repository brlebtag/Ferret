/* Ferret — o MIDI (-o musica.mid, e "Baixar MIDI" na página): as notas de cada instrumento numa trilha, com o
   andamento (também o de cada seção), o compasso, o tom e o nome das seções, para levar a música a um programa com
   instrumentos de verdade. O midi= escolhe o instrumento da trilha; a força (dyn=) vai na força de cada nota e no
   CC1; o legato encosta uma nota na outra, e o pizz e o tremolo trocam o instrumento das cordas. O timbre, a sala e
   os efeitos ficam no Ferret. O mesmo arquivo dá sempre o mesmo MIDI, byte a byte. */
(function (F) {
  'use strict';

  const PPQ = 480; // tiques por semínima
  const WN = PPQ * 4; // tiques por semibreve

  // o instrumento do General MIDI mais perto de cada timbre (o programa, contado do 0)
  const PROGRAM = { pluck: 24, bell: 10, pad: 89, bass: 38, synth: 81, fm: 5, lead: 81, keys: 4, organ: 16, strings: 48, chip: 80, supersaw: 81, wobble: 38, reese: 38, acid: 38, sub: 38 };
  // o instrumento da trilha: o do midi= (um nome da orquestra ou dos Muse Sounds, com o naipe do voice=, ou o número
  // do General MIDI, de 1 a 128), ou o mais perto do timbre
  function programOf(inst) {
    const m = inst.opts.midi;
    if (m !== undefined) return /^\d+$/.test(m) ? Number(m) - 1 : F.lang.realInst(inst)[0];
    // os nomes da orquestra (violins, cellos) já são o instrumento de verdade
    if (F.lang.MIDI_INST[inst.type]) return F.lang.MIDI_INST[inst.type][0];
    return PROGRAM[inst.type] ?? 0;
  }
  // o jeito de tocar que troca o instrumento: nas cordas (40 a 43, 48 e 49), o pizz (45) e o tremolo (44); no
  // trompete (56), o mute (59, o trompete com surdina)
  function programFor(p0, art) {
    const strings = (p0 >= 40 && p0 <= 43) || p0 === 48 || p0 === 49;
    if (strings && art === 'pizz') return 45;
    if (strings && art === 'tremolo') return 44;
    if (p0 === 56 && art === 'mute') return 59;
    return p0;
  }
  // a bateria vai no canal 10, e cada peça é uma nota do General MIDI (com midi=, a peça da orquestra). Na percussão
  // do mundo, o X e o x da batida e (e) são duas notas, onde o General MIDI tem as duas (a conga aberta e a abafada)
  function drumNote(inst, e) {
    const o = inst.opts;
    if (o.midi !== undefined && F.lang.MIDI_DRUM[o.midi]) return F.lang.MIDI_DRUM[o.midi][0];
    const st = F.lang.STROKES[inst.type];
    if (st) return e && !e.X ? st[1] : st[0];
    // o bumbo, os pratos e o triângulo da orquestra são a peça deles
    if (F.lang.MIDI_DRUM[inst.type]) return F.lang.MIDI_DRUM[inst.type][0];
    switch (inst.type) {
      case 'kick': return 36;
      case 'snare': return 38;
      case 'clap': return 39;
      case 'hat': return (o.decay ?? 0) >= 0.25 ? 46 : 42;
      case 'cymbal': return 49;
      case 'shaker': return 70;
      case 'tom': { const f = o.tune ?? 120; return f < 90 ? 41 : f < 110 ? 43 : f < 140 ? 45 : f < 175 ? 47 : f < 220 ? 48 : 50; }
      case 'perc': return (o.tone ?? 0.3) >= 0.5 ? 56 : (o.tune ?? 400) >= 300 ? 63 : 64;
      default: return null; // o riser e o kakegoe (o grito) não têm nota
    }
  }

  // a armadura do tom: os sustenidos (+) ou bemóis (−) do tom maior que tem as mesmas notas, e se é menor
  const SHARPS = [0, 7, 2, 9, 4, 11, 6], FLATS = [0, 5, 10, 3, 8, 1, 6];
  function keySig(key) {
    const T = F.theory;
    const fam = key.modeName ? T.MODES[key.modeName] : null;
    const parent = fam ? (key.tonic - fam.parent + 12) % 12 : key.mode === 'minor' ? (key.tonic + 3) % 12 : key.tonic;
    const flats = key.names && key.names[1] === 'Db';
    let sf = SHARPS.indexOf(parent);
    const fl = FLATS.indexOf(parent);
    if (sf < 0 || (flats && fl > 0)) sf = -fl;
    const minor = key.modeName ? ['minor', 'aeolian', 'harmonic', 'melodic'].includes(key.modeName) : key.mode === 'minor';
    return { sf, mi: minor ? 1 : 0 };
  }

  // o relógio (as semibreves do andamento do song, como nas notas) volta para o tempo escrito, e o tempo escrito vai
  // para o relógio: com tempo= nas seções, pela tabela do andamento; sem ele, são o mesmo número
  function clocks(score) {
    const T0 = score.song.tempo, segs = score.tempoMap;
    if (!segs) return { music: (t) => t, wall: (u) => u };
    const span = (x, L, a, b) => (Math.abs(b - a) < 1e-9 ? x * T0 / a : T0 * L / (b - a) * Math.log(1 + (b - a) * x / (a * L)));
    const back = (s, L, a, b) => (Math.abs(b - a) < 1e-9 ? s * a / T0 : a * L / (b - a) * (Math.exp(s * (b - a) / (T0 * L)) - 1));
    const last = segs[segs.length - 1], endW = last.w + span(last.len, last.len, last.a, last.b), endU = last.start + last.len;
    const find = (v, k) => { let lo = 0, hi = segs.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (segs[m][k] <= v + 1e-12) lo = m; else hi = m - 1; } return segs[lo]; };
    return {
      music(t) {
        if (t >= endW) return endU + (t - endW) * last.b / T0;
        const g = find(t, 'w');
        return t < g.w ? g.start + (t - g.w) * g.a / T0 : g.start + back(t - g.w, g.len, g.a, g.b);
      },
      wall(u) {
        if (u >= endU) return endW + (u - endU) * T0 / last.b;
        const g = find(u, 'start');
        return u < g.start ? g.w + (u - g.start) * T0 / g.a : g.w + span(u - g.start, g.len, g.a, g.b);
      },
    };
  }

  // ---------- os bytes ----------
  const vlq = (n) => { const out = [n & 0x7f]; while ((n >>= 7)) out.unshift((n & 0x7f) | 0x80); return out; };
  const text = (s) => Array.from(new TextEncoder().encode(s));
  const u32 = (n) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255];
  // uma trilha: os eventos [tique, ordem, bytes], em ordem (no mesmo tique, primeiro os que soltam a nota)
  function track(evs) {
    evs.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const body = [];
    let at = 0;
    for (const [t, , bytes] of evs) { body.push(...vlq(t - at), ...bytes); at = t; }
    body.push(0, 0xff, 0x2f, 0);
    return [...text('MTrk'), ...u32(body.length), ...body];
  }
  const meta = (type, data) => [0xff, type, ...vlq(data.length), ...data];

  // A música em MIDI. Devolve { bytes, tracks: [{ name, notes, channel, program?, drum? }], skipped: [nomes] }
  function encode(score, title = 'ferret') {
    const { song, insts } = score;
    const ck = clocks(score);
    const tick = (t) => Math.max(0, Math.round(ck.music(t) * WN));
    // a trilha do maestro: o nome, o compasso, o tom, o andamento e as seções
    const head = [[0, 0, meta(0x03, text(title))]];
    // o compasso: o do começo e, a cada seção com outro (meter=7/8), a troca na barra
    const ts = ([num, den]) => meta(0x58, [num, Math.round(Math.log2(den)), 24, 8]);
    let prevM = F.lang.meterOf(score, score.bars[0]).meter;
    head.push([0, 1, ts(prevM)]);
    score.bars.forEach((b, i) => {
      const m = F.lang.meterOf(score, b).meter;
      if (i && (m[0] !== prevM[0] || m[1] !== prevM[1])) head.push([tick(b.start), 1, ts(m)]);
      prevM = m;
    });
    const sig = (key) => { const k = keySig(key); return meta(0x59, [k.sf & 255, k.mi]); };
    // a armadura vai também em cada trilha de notas: o MuseScore lê a de cada trilha e, sem ela, adivinha o tom
    const keys = [[0, 2, sig(song.key)]];
    const us = (bpm) => Math.round(60e6 / bpm);
    const tempo = (n) => meta(0x51, [(n >>> 16) & 255, (n >>> 8) & 255, n & 255]);
    if (!score.tempoMap) head.push([0, 3, tempo(us(song.tempo))]);
    else {
      // cada seção no seu andamento; no tempo=a>b, um andamento a cada semicolcheia, o que dá o mesmo relógio
      let prev = null;
      for (const g of score.tempoMap) {
        const steps = Math.abs(g.b - g.a) < 1e-9 ? 1 : Math.ceil(g.len * 16 - 1e-9);
        for (let k = 0; k < steps; k++) {
          const u0 = g.start + Math.min(g.len, k / 16), u1 = steps === 1 ? g.start + g.len : g.start + Math.min(g.len, (k + 1) / 16);
          const sec = (ck.wall(u1) - ck.wall(u0)) * 240 / song.tempo;
          const n = Math.round(sec * 1e6 / ((u1 - u0) * 4));
          if (n !== prev) head.push([Math.round(u0 * WN), 3, tempo(n)]);
          prev = n;
        }
      }
    }
    let lastKey = song.key.name;
    for (const s of score.sections) {
      const at = tick(s.start);
      const k = s.key || song.key;
      if (k.name !== lastKey) { keys.push([at, 2, sig(k)]); lastKey = k.name; }
      const loop = score.loopStart !== null && Math.abs(s.start - score.loopStart) < 1e-9;
      head.push([at, 4, meta(0x06, text(loop ? `${s.name} (loop)` : s.name))]);
    }
    head.push(...keys);
    const tracks = [track(head)], info = [], skipped = [];
    // os canais: a bateria no 10 (o 9, contado do 0); os outros instrumentos, um canal cada, na ordem do arquivo
    const free = [0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15];
    let next = 0;
    for (const name in insts) {
      const inst = insts[name];
      const mine = score.events.filter((e) => e.inst === name);
      if (!mine.length) continue;
      const drum = inst.drum, dn = drum ? drumNote(inst) : null;
      if (drum && dn === null) { skipped.push(name); continue; }
      const ch = drum ? 9 : free[next++ % free.length];
      const program = drum ? null : programOf(inst);
      const o = inst.opts;
      const evs = [[0, 0, meta(0x03, text(name))]];
      if (program !== null) evs.push([0, 1, [0xc0 | ch, program]]);
      // o volume (o vol=, na curva do MIDI: 100 é 0 dB) e o pan= do inst
      const cc7 = Math.max(0, Math.min(127, Math.round(100 * Math.pow(10, (o.vol ?? 0) / 40))));
      const cc10 = Math.max(0, Math.min(127, Math.round(64 + 63 * Math.max(-1, Math.min(1, o.pan ?? 0)))));
      evs.push([0, 2, [0xb0 | ch, 7, cc7]], [0, 3, [0xb0 | ch, 10, cc10]]);
      if (!drum) for (const [t, , b] of keys) evs.push([t, 4, b]);
      // a força (dyn=): quem escreve ela, em qualquer lugar, toca no mf onde ela não está escrita. A força da nota é
      // a do dyn= vezes o vel= (o 0.8 é o normal): pp 32, mf 79, ff 111, como o MuseScore toca o p e o f
      const dynOn = o.dyn !== undefined || (score.autos || []).some((a) => a.inst === name && a.key === 'dyn');
      const MF = F.lang.DYN_MF, secPerWn = 240 / song.tempo;
      const velOf = (e) => (dynOn ? (e.dyn ?? MF) * e.vel / 0.8 : e.vel);
      // a mesma nota não pode soar duas vezes no mesmo canal: a de antes solta quando a nova começa, e duas que
      // começam juntas viram uma (a mais forte, a mais longa). A nota ligada (legato) encosta 20 ms na seguinte
      const all = mine.map((e) => {
        const a = tick(e.t);
        return { a, b: Math.max(a + 1, tick(e.t + e.dur + (e.tie ? 0.02 / secPerWn : 0))), n: drum ? drumNote(inst, e) : Math.max(0, Math.min(127, Math.round(e.midi))), v: Math.max(1, Math.min(127, Math.round(velOf(e) * 127))), art: e.art, e };
      }).sort((x, y) => x.a - y.a || x.n - y.n || y.v - x.v || y.b - x.b);
      const notes = [], open = new Map();
      for (const x of all) {
        const p = open.get(x.n);
        if (p && p.a === x.a) { p.b = Math.max(p.b, x.b); continue; }
        if (p && p.b > x.a) p.b = x.a;
        open.set(x.n, x);
        notes.push(x);
      }
      for (const x of notes) evs.push([x.a, 10, [0x90 | ch, x.n, x.v]], [x.b, 5, [0x80 | ch, x.n, 0]]);
      // a nota que se curva (3b>3): o pitch bend do canal, a cada 10 ms, que volta ao meio quando ela solta. Uma
      // curva de mais de 2 semitons abre o alcance do bend no começo (o RPN 0, até 24 semitons)
      // a nota entre as notas (o quarto de tom do maqam, o gamelão, a afinação justa): a nota inteira mais perto e o
      // bend que fica a nota toda. Num acorde, o bend vale o canal inteiro: a última nota que começa manda
      const off = (x) => x.e.midi - x.n, micro = (x) => Math.abs(off(x)) > 1e-6;
      const bent = drum ? [] : notes.filter((x) => x.e.path || micro(x));
      if (bent.length) {
        const R = Math.max(2, Math.ceil(Math.max(...bent.flatMap((x) => (x.e.path || [x.e.midi]).map((m) => Math.abs(m - x.n)))) - 1e-9));
        if (R > 2) for (const [c, v] of [[101, 0], [100, 0], [6, R], [38, 0], [101, 127], [100, 127]]) evs.push([0, 3, [0xb0 | ch, c, v]]);
        for (const x of bent) {
          const e = x.e, dSec = e.dur * secPerWn, bc = e.path ? F.lang.bendCurve(e, dSec) : () => 0, o0 = off(x), curve = (s) => bc(s) + o0, K = e.path ? Math.max(8, Math.ceil(dSec / 0.01)) : 0;
          let prev = 8192;
          for (let k = 0; k <= K; k++) {
            const s = K ? dSec * k / K : 0, tk = tick(e.t + s / secPerWn);
            if (tk >= x.b) break;
            const v = Math.max(0, Math.min(16383, Math.round(8192 + curve(s) / R * 8192)));
            if (v !== prev) evs.push([tk, 11, [0xe0 | ch, v & 127, v >> 7]]);
            prev = v;
          }
          if (prev !== 8192) evs.push([x.b, 5, [0xe0 | ch, 0, 64]]);
        }
      }
      // o pizz e o tremolo: o instrumento troca na nota, e volta na primeira nota sem eles
      if (program !== null) {
        let cur = program;
        for (const x of notes) {
          const p = programFor(program, x.art);
          if (p !== cur) { evs.push([x.a, 7, [0xc0 | ch, p]]); cur = p; }
        }
      }
      // a força que muda (dyn=pp>f, ou de uma seção para outra) vai no CC1, a cada semicolcheia: é o controle de
      // força das bibliotecas de orquestra (no MuseScore, que só lê a força da nota, ele fica de fora)
      if (dynOn) {
        const endU = ck.music(score.totalWn), stepU = 1 / 16;
        let prev = -1;
        for (let k = 0; k * stepU < endU - 1e-9; k++) {
          const u = k * stepU, d = F.lang.optAt(score, name, 'dyn', ck.wall(u)) ?? MF;
          const v = Math.max(0, Math.min(127, Math.round(127 * d)));
          if (v !== prev) evs.push([Math.round(u * WN), 6, [0xb0 | ch, 1, v]]);
          prev = v;
        }
      }
      tracks.push(track(evs));
      // o instrumento de verdade: o do midi=, ou o do timbre que é um instrumento (violins, guitar)
      const ty = score.insts[name].type, real = o.midi !== undefined ? o.midi : F.lang.STAGE[ty] || F.lang.MIDI_INST[ty] ? ty : undefined;
      info.push(Object.assign({ name, notes: notes.length, channel: ch + 1 }, drum ? { drum: true } : { program }, real !== undefined ? { midi: real } : {}, dynOn ? { dyn: true } : {}, bent.length ? { bends: bent.length } : {}, bent.some(micro) ? { micro: true } : {}));
    }
    const headChunk = [...text('MThd'), ...u32(6), 0, 1, (tracks.length >> 8) & 255, tracks.length & 255, (PPQ >> 8) & 255, PPQ & 255];
    const all = headChunk.concat(...tracks);
    return { bytes: Uint8Array.from(all), tracks: info, skipped, ppq: PPQ, shared: next > free.length };
  }

  F.midi = { encode, keySig, drumNote, programOf, programFor, clocks, PPQ };
})(globalThis.Ferret = globalThis.Ferret || {});
