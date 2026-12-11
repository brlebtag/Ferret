/* Ferret — teoria: tons, escalas, graus, acordes e como empilhar as notas de um acorde.
   Os arquivos de js/ são scripts de navegador que também rodam no Node (cli/runtime.js) e na thread da página
   (js/worker.js): cada um põe o que faz em globalThis.Ferret. */
(function (F) {
  'use strict';

  const LETTER = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const SCALES = {
    major: [0, 2, 4, 5, 7, 9, 11],
    minor: [0, 2, 3, 5, 7, 8, 10],
  };
  // os modos (mode=): sete notas cada um, então os graus continuam valendo. O 3 do dórico é menor, o 4 do lídio
  // fica meio tom acima; harmonic e melodic são as menores harmônica e melódica. family: o tom maior ou menor
  // de que ele parece; parent: quantos meios-tons acima do tom maior que tem as mesmas notas (o ré dórico tem as
  // notas de dó maior), para escolher entre o # e o b nos nomes das notas
  const MODES = {
    major: { scale: SCALES.major, family: 'major', parent: 0 }, ionian: { scale: SCALES.major, family: 'major', parent: 0 },
    minor: { scale: SCALES.minor, family: 'minor', parent: 9 }, aeolian: { scale: SCALES.minor, family: 'minor', parent: 9 },
    dorian: { scale: [0, 2, 3, 5, 7, 9, 10], family: 'minor', parent: 2 }, phrygian: { scale: [0, 1, 3, 5, 7, 8, 10], family: 'minor', parent: 4 },
    lydian: { scale: [0, 2, 4, 6, 7, 9, 11], family: 'major', parent: 5 }, mixolydian: { scale: [0, 2, 4, 5, 7, 9, 10], family: 'major', parent: 7 },
    locrian: { scale: [0, 1, 3, 5, 6, 8, 10], family: 'minor', parent: 11 },
    harmonic: { scale: [0, 2, 3, 5, 7, 8, 11], family: 'minor', parent: 9 }, melodic: { scale: [0, 2, 3, 5, 7, 9, 11], family: 'minor', parent: 9 },
    // os maqams (o plano todos-os-estilos, etapa 11): o .5 é o quarto de tom, a nota entre o bemol e o natural (o
    // 3.5 do rast é o mi meio bemol, em dó). E os ragas: o bhairav, o yaman e o kafi
    rast: { scale: [0, 2, 3.5, 5, 7, 9, 10.5], family: 'major', parent: 0 }, bayati: { scale: [0, 1.5, 3, 5, 7, 8, 10], family: 'minor', parent: 4 },
    saba: { scale: [0, 1.5, 3, 4, 7, 8, 10], family: 'minor', parent: 4 }, hijaz: { scale: [0, 1, 4, 5, 7, 8, 10], family: 'major', parent: 5 },
    nahawand: { scale: [0, 2, 3, 5, 7, 8, 11], family: 'minor', parent: 9 }, kurd: { scale: [0, 1, 3, 5, 7, 8, 10], family: 'minor', parent: 4 },
    bhairav: { scale: [0, 1, 4, 5, 7, 8, 11], family: 'major', parent: 5 }, yaman: { scale: [0, 2, 4, 6, 7, 9, 11], family: 'major', parent: 5 },
    kafi: { scale: [0, 2, 3, 5, 7, 9, 10], family: 'minor', parent: 2 },
    // as escalas do rock, do blues e da música do mundo, que seguem o m do tom (key=Am mode=pentatonic é a pentatônica
    // menor). A pentatônica tem cinco notas: o 6 já é o 1 de cima, como no slendro. O blues tem os sete graus de
    // sempre, e as notas de blue (a terça, a quinta e a sétima meio tom abaixo) contam como do tom. Os acordes contam
    // na escala de sempre, maior ou menor (I IV V, i iv v)
    pentatonic: { scale: [0, 2, 4, 7, 9], minor: [0, 3, 5, 7, 10], family: 'key', parent: 0 },
    blues: { scale: [0, 2, 4, 5, 7, 9, 10], minor: [0, 2, 3, 5, 7, 8, 10], blue: [3, 6, 10], family: 'key', parent: 0 },
  };
  // a afinação (tuning=): o gamelão tem as notas dele, fora dos doze meios-tons. O pelog tem sete notas na oitava
  // (os graus de 1 a 7, como sempre); o slendro, cinco quase iguais (o 6 já é o 1 da oitava de cima). A afinação
  // justa (just) deixa os meios-tons onde os acordes não batem: o desvio de cada um, em centésimos, a partir do tom
  const TUNINGS = { pelog: [0, 1.2, 2.7, 5.4, 6.7, 7.85, 9.5], slendro: [0, 2.4, 4.8, 7.2, 9.6] };
  const JUST = [0, 11.7, 3.9, 15.6, -13.7, -2, -9.8, 2, 13.7, -15.6, -3.9, -11.7];
  function withTuning(key, tuning) {
    if (!key || !TUNINGS[tuning]) return key;
    return Object.assign({}, key, { scale: TUNINGS[tuning], name: `${key.name.split(' ')[0].replace(/m$/, '')} ${tuning}`, tuning });
  }
  // a nota afinada justa: a nota inteira ganha o desvio do intervalo dela até o tom (a fração fica)
  const justMidi = (midi, tonic) => midi + JUST[((Math.round(midi) - tonic) % 12 + 12) % 12] / 100;
  // o tom com um modo: key=D mode=dorian (o m do key=Dm não conta: quem diz a escala é o modo). null: o modo não existe
  function withMode(key, mode) {
    const m = MODES[mode];
    if (!m) return null;
    const root = key.name.split(' ')[0].replace(/m$/, '');
    if (m.family === 'key') {
      // a pentatônica e o blues: maior ou menor pelo tom (key=Am, ou o tom da música)
      const minor = key.mode === 'minor', k = parseKey(root + (minor ? 'm' : ''));
      return Object.assign(k, { scale: minor ? m.minor : m.scale, chordScale: SCALES[minor ? 'minor' : 'major'], blue: m.blue, modeName: mode, name: `${root}${minor ? 'm' : ''} ${mode}` });
    }
    const k = parseKey(root + (m.family === 'minor' ? 'm' : ''));
    const flats = root.includes('b') || FLAT_MAJOR.includes((k.tonic - m.parent + 12) % 12);
    return Object.assign(k, { scale: m.scale, modeName: mode, name: `${root} ${mode}`, names: flats ? FLAT_NAMES : SHARP_NAMES });
  }
  const FLAT_MAJOR = [5, 10, 3, 8, 1, 6];
  const SHARP_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const FLAT_NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

  // key=Dm, key=D, key=F#m, key=Bb
  function parseKey(s) {
    const m = /^([A-G])([#b]?)(m?)$/.exec(s || '');
    if (!m) return null;
    const tonic = (LETTER[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12) % 12;
    const mode = m[3] ? 'minor' : 'major';
    // tons com bemol escrevem Bb, e não A#
    const flatMajor = FLAT_MAJOR, flatMinor = [2, 7, 0, 5, 10, 3];
    const flats = m[2] === 'b' || (mode === 'major' ? flatMajor : flatMinor).includes(tonic);
    return { tonic, mode, scale: SCALES[mode], name: s, names: flats ? FLAT_NAMES : SHARP_NAMES };
  }

  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
  // o nome da nota no tom: Bb em fá maior, F# em sol maior; no tom menor, a sétima elevada (a sensível) leva
  // sustenido, como na escrita: C# em ré menor, e não Db
  function noteName(key, midi) {
    // a nota entre as notas: o quarto de tom é ½b (meio bemol) ou ½# (meio sustenido); o resto da fração, em centésimos
    const fr = midi - Math.round(midi);
    if (Math.abs(fr) > 1e-6) {
      if (Math.abs(Math.abs(fr) - 0.5) < 1e-6) {
        const lo = Math.floor(midi), hi = lo + 1, nat = (m) => !SHARP_NAMES[((m % 12) + 12) % 12].includes('#');
        const pick = nat(hi) && !nat(lo) ? [hi, '½b'] : nat(lo) ? [lo, '½#'] : [hi, '½b'];
        return SHARP_NAMES[((pick[0] % 12) + 12) % 12] + pick[1] + (Math.floor(pick[0] / 12) - 1);
      }
      const c = Math.round(fr * 100);
      return noteName(key, Math.round(midi)) + (c > 0 ? '+' : '') + c + 'c';
    }
    const pc = ((midi % 12) + 12) % 12;
    let names = key ? key.names : SHARP_NAMES;
    if (key && key.mode === 'minor' && pc === (key.tonic + 11) % 12) names = SHARP_NAMES;
    return names[pc] + (Math.floor(midi / 12) - 1);
  }

  // Um grau da escala vira nota MIDI. deg 1..7 (8 = 1 uma oitava acima), acc +1/-1, shift em oitavas.
  // oct é a oitava do 1: com key=Dm e oct=4, o 1 é o ré 4 (MIDI 62).
  function degreeToMidi(key, deg, acc, shift, oct) {
    // (a escala de cinco notas, o slendro: o 6 já é o 1 de cima)
    const d = deg - 1, n = key.scale.length;
    const step = ((d % n) + n) % n, up = Math.floor(d / n);
    return 12 * (oct + 1) + key.tonic + key.scale[step] + 12 * up + acc + 12 * shift;
  }

  // Nota com nome: A4, C#5, Bb3
  function parseNoteName(s) {
    const m = /^([A-G])([#b]?)(-?\d)$/.exec(s);
    if (!m) return null;
    return 12 * (Number(m[3]) + 1) + LETTER[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
  }

  // ---------- acordes ----------
  const ROMAN = { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7 };
  const QUALITY = { maj: [0, 4, 7], min: [0, 3, 7], dim: [0, 3, 6], aug: [0, 4, 8], half: [0, 3, 6, 10] };
  const SUFFIX = { '': 'maj', m: 'min', min: 'min', dim: 'dim', '°': 'dim', o: 'dim', aug: 'aug', '+': 'aug', 'ø': 'half' };
  const QNAME = { maj: '', min: 'm', dim: '°', aug: '+', half: 'ø' };
  // as extensões que o grau e o nome aceitam
  const EXT = '(maj7|sus2|sus4|add9|7b9|7#9|7b5|11|13|7|9|6)';
  const RE_DEG = new RegExp('^([b#]?)(vii|iii|vi|iv|ii|v|i)(°|o|\\+|ø)?' + EXT + '?$', 'i');
  const RE_NAME = new RegExp('^([A-G])([#b]?)(m(?!aj)|min|dim|°|aug|\\+|ø)?' + EXT + '?$');

  // as extensões mudam a tríade: 7, maj7, sus2, sus4, add9, 9, 6
  function extend(ints, quality, ext) {
    let out = ints.slice();
    if (!ext) return out;
    if (ext === 'sus2') out = [0, 2, 7];
    else if (ext === 'sus4') out = [0, 5, 7];
    else if (ext === '7') out.push(quality === 'dim' ? 9 : 10);
    else if (ext === 'maj7') out.push(11);
    else if (ext === '6') out.push(9);
    else if (ext === 'add9') out.push(14);
    else if (ext === '9') out.push(10, 14);
    // o 11 sem a terça no maior (ela briga com o 11); o 13 com a nona; o 7b5 do menor é o meio diminuto (m7b5)
    else if (ext === '11') out = quality === 'maj' ? [0, 7, 10, 14, 17] : out.concat([10, 14, 17]);
    else if (ext === '13') out.push(10, 14, 21);
    else if (ext === '7b9') out.push(10, 13);
    else if (ext === '7#9') out.push(10, 15);
    else if (ext === '7b5') out = quality === 'min' ? [0, 3, 6, 10] : [0, 4, 6, 10];
    else return null;
    return out;
  }

  // Um acorde em grau (i, VI, bVII, V7, ii°) ou com nome (Dm, Bb, C7, Fmaj7). Devolve { root (0..11), ints, name }.
  // Com o baixo trocado (C/E, I/3: o baixo no mi, ou no grau 3 do tom), ganha bass (0..11), a nota do baixo.
  // Vários acordes num compasso (C,G: meio compasso cada) dão { split: [acordes], name }
  // a distância do grau até a tônica, no acorde. Sem o b e o #, a escala do tom (em lá menor, o VII é o G). Com eles, a
  // escala maior do mesmo tom, como na teoria: em lá menor, o bVII é o G, e o bVI, o F (até a 0.48, o b contava da escala
  // do tom, e o bVII de lá menor dava F#)
  const MAJOR_STEPS = [0, 2, 4, 5, 7, 9, 11];
  function degStep(key, deg, acc) {
    if (acc) return MAJOR_STEPS[(deg - 1) % 7];
    const sc = key.chordScale || key.scale;
    return sc[(deg - 1) % sc.length];
  }

  // o nome da nota de um grau com b ou #: o bVII de C é o Bb, e o #IV, o F#. Sem eles, os nomes do tom
  const accNames = (key, acc) => (acc === 'b' ? FLAT_NAMES : acc === '#' ? SHARP_NAMES : key.names);

  function parseChord(key, tok) {
    if (tok.includes(',')) {
      const parts = tok.split(',');
      if (parts.some((p) => !p)) return null;
      const split = parts.map((p) => parseChord(key, p));
      if (split.some((c) => !c || c.split)) return null;
      return { split, name: split.map((c) => c.name).join(','), token: tok };
    }
    const sl = /^(.+)\/(?:([A-G])([#b]?)|([b#]?)([1-7]))$/.exec(tok);
    if (sl) {
      const c = parseChord(key, sl[1]);
      if (!c) return null;
      const bass = sl[2] ? (LETTER[sl[2]] + (sl[3] === '#' ? 1 : sl[3] === 'b' ? -1 : 0) + 12) % 12
        : Math.round(key.tonic + degStep(key, Number(sl[5]), sl[4]) + (sl[4] === 'b' ? -1 : sl[4] === '#' ? 1 : 0) + 12) % 12;
      return Object.assign(c, { bass, name: `${c.name}/${accNames(key, sl[4])[bass]}`, token: tok });
    }
    let m = RE_DEG.exec(tok);
    if (m && m[1] === 'B') m = null; // (o bemol do grau é o b minúsculo: BII não é bII)
    if (m) {
      const upper = m[2] === m[2].toUpperCase();
      if (!upper && m[2] !== m[2].toLowerCase()) return null; // mistura de maiúscula e minúscula
      const deg = ROMAN[m[2].toLowerCase()];
      const acc = m[1] === 'b' ? -1 : m[1] === '#' ? 1 : 0;
      let quality = upper ? 'maj' : 'min';
      if (m[3] === '°' || m[3] === 'o') quality = 'dim';
      if (m[3] === '+') quality = 'aug';
      if (m[3] === 'ø') quality = 'half';
      const ints = extend(QUALITY[quality], quality, m[4]);
      if (!ints) return null;
      // (no slendro, de cinco notas, o VI e o VII dão a volta. O acorde não tem notas entre as notas: no maqam e no
      // gamelão, a fundamental que cai entre duas vai para a nota inteira mais perto; a melodia fica onde está)
      const root = Math.round(key.tonic + degStep(key, deg, m[1]) + acc + 12) % 12;
      return { root, ints, name: accNames(key, m[1])[root] + QNAME[quality] + (m[4] || ''), token: tok };
    }
    m = RE_NAME.exec(tok);
    if (m) {
      const root = (LETTER[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12) % 12;
      const quality = SUFFIX[m[3] || ''];
      const ints = extend(QUALITY[quality], quality, m[4]);
      if (!ints) return null;
      return { root, ints, name: m[1] + (m[2] || '') + QNAME[quality] + (m[4] || ''), token: tok };
    }
    return null;
  }

  // Empilha as notas do acorde perto do acorde anterior (condução de vozes):
  // tenta cada inversão com a nota de baixo entre low e low+11 e fica com a que anda menos.
  function voiceChord(chord, prev, low = 55) {
    const pcs = [...new Set(chord.ints.map((i) => (chord.root + i) % 12))];
    let best = null, bestCost = Infinity;
    for (let r = 0; r < pcs.length; r++) {
      const notes = [];
      notes.push(low + ((pcs[r] - low) % 12 + 12) % 12);
      for (let k = 1; k < pcs.length; k++) {
        const pc = pcs[(r + k) % pcs.length];
        let x = notes[notes.length - 1] + 1;
        while (((x % 12) + 12) % 12 !== pc) x++;
        notes.push(x);
      }
      let cost;
      if (prev && prev.length) {
        const c = (a) => a.reduce((s, v) => s + v, 0) / a.length;
        cost = Math.abs(c(notes) - c(prev)) * 2;
        // cada nota até a nota mais perto do acorde anterior
        for (const v of notes) cost += Math.min(...prev.map((p) => Math.abs(p - v)));
      } else {
        cost = Math.abs(notes.reduce((s, v) => s + v, 0) / notes.length - (low + 9));
      }
      if (cost < bestCost - 1e-9) { bestCost = cost; best = notes; }
    }
    return best;
  }

  // As notas do acorde a partir da fundamental, numa oitava: para o arpejo.
  function chordTones(chord, oct) {
    const base = 12 * (oct + 1) + chord.root;
    return [...new Set(chord.ints)].sort((a, b) => a - b).map((i) => base + i);
  }

  // O acorde repartido entre os instrumentos de um grupo (group cordas : violinos violas celos baixos), com as regras
  // dos livros de orquestração: o mais grave pega a fundamental; as vozes de cima pegam a terça, a sétima e as notas
  // de cor, depois a quinta e a fundamental (quando sobram instrumentos, dobram a fundamental e a quinta, e a terça
  // não dobra; quando faltam, sai a quinta); ninguém cruza o vizinho; as vozes de cima ficam a uma oitava ou menos uma
  // da outra; no grave, as notas juntas embolam (abaixo do dó 3, nada mais perto que uma quinta); e cada voz anda o
  // menos possível desde o acorde de antes (ou fica perto do meio da faixa dela, no primeiro).
  // voices: do grave para o agudo, { lo, hi, home }; prev: as notas do acorde de antes (ou null).
  // Devolve { notes, ok }: ok é false quando o acorde não coube (as vozes se cruzam ou se encontram).
  function voiceGroup(chord, voices, prev) {
    const n = voices.length, ints = [...new Set(chord.ints)];
    const pcOf = (i) => (((chord.root + i) % 12) + 12) % 12;
    const third = ints.find((i) => i === 3 || i === 4) ?? ints.find((i) => i === 2 || i === 5);
    const fifth = ints.find((i) => i >= 6 && i <= 8);
    const color = ints.filter((i) => i >= 9 && i <= 11).concat(ints.filter((i) => i >= 12).sort((a, b) => a - b));
    const up = [];
    for (const i of (third !== undefined ? [third] : []).concat(color)) if (up.length < n - 1) up.push(pcOf(i));
    const fill = (fifth !== undefined ? [pcOf(fifth)] : []).concat([pcOf(0)]);
    for (let k = 0; up.length < n - 1; k++) up.push(fill[k % fill.length]);
    const bassPc = chord.bass !== undefined ? chord.bass : pcOf(0);
    const ref = voices.map((v, i) => (prev && prev[i] !== undefined ? prev[i] : v.home));
    const cands = (v, pc) => { const out = []; for (let x = v.lo + ((pc - v.lo) % 12 + 12) % 12; x <= v.hi; x += 12) out.push(x); return out; };
    // level 0: todas as regras; 1: sem a distância de uma oitava; 2: as vozes podem se encontrar; 3: e se cruzar
    for (let level = 0; level <= 3; level++) {
      let best = null, bestCost = Infinity;
      const cur = new Array(n), used = new Array(up.length).fill(false);
      const go = (v, cost) => {
        if (cost >= bestCost) return;
        if (v === n) { bestCost = cost; best = cur.slice(); return; }
        const tried = new Set();
        const pcs = v === 0 ? [[bassPc, -1]] : up.map((pc, j) => [pc, j]).filter(([pc, j]) => !used[j] && !tried.has(pc) && tried.add(pc));
        for (const [pc, j] of pcs) {
          for (const x of cands(voices[v], pc)) {
            // anda o menos possível, e volta aos poucos para o meio da faixa (numa música longa, não desce até o fundo)
            let c = Math.abs(x - ref[v]) + (prev ? 0.5 * Math.abs(x - voices[v].home) : 0);
            if (v > 0) {
              const below = cur[v - 1], gap = x - below;
              if (level < 3 && gap < (level < 2 ? 1 : 0)) continue;
              if (level < 1 && gap > (v === 1 ? 24 : 12)) continue;
              if (below < 48 && gap >= 0 && gap < 7) c += 8; // o grave embolado
            }
            cur[v] = x;
            if (j >= 0) used[j] = true;
            go(v + 1, cost + c);
            if (j >= 0) used[j] = false;
          }
        }
      };
      go(0, 0);
      if (best) return { notes: best, ok: level < 2, level };
    }
    // sem nenhuma nota na faixa (não acontece com as faixas de verdade): cada um no meio da sua
    return { notes: voices.map((v) => v.home), ok: false, level: 3 };
  }

  // Um grau contado a partir do acorde (pattern … follow=chord): o 1 é a fundamental; o 3, o 5 e o 7 são os do
  // acorde (a terça menor do Am, a quinta diminuta do Bm7b5); o 2, o 4 e o 6, os da escala do tom a partir da
  // fundamental (num acorde de fora do tom, os da escala maior)
  function chordDegreeToMidi(key, chord, deg, acc, shift, oct) {
    const d = deg - 1, step = ((d % 7) + 7) % 7, up = Math.floor(d / 7);
    const ints = chord.ints.map((i) => ((i % 12) + 12) % 12);
    const has = (lo, hi) => ints.find((i) => i >= lo && i <= hi);
    // a nota da escala do tom, step passos acima da fundamental (num acorde de fora do tom, a da escala maior)
    const scaleIv = () => {
      const pcs = (key.chordScale || key.scale).map((x) => (key.tonic + x) % 12), r = chord.root;
      if (!pcs.includes(r)) return [0, 2, 4, 5, 7, 9, 11][step];
      let k = step;
      for (let i = 1; i <= 12; i++) if (pcs.includes((r + i) % 12) && --k === 0) return i;
      return [0, 2, 4, 5, 7, 9, 11][step];
    };
    let iv;
    if (step === 0) iv = 0;
    else if (step === 2) iv = has(3, 4) ?? has(2, 2) ?? has(5, 5) ?? scaleIv();
    else if (step === 4) iv = has(6, 8) ?? scaleIv();
    else if (step === 6) iv = has(9, 11) ?? scaleIv();
    else iv = scaleIv();
    // a fundamental fica numa faixa de uma oitava em volta do mi da oitava (oct=2: de sol# 1 a sol 2), como no root
    const low = 12 * (oct + 1) - 4;
    return low + (((chord.root - low) % 12) + 12) % 12 + iv + 12 * up + acc + 12 * shift;
  }

  // A nota movida steps graus na escala do tom (play tema up=2): a nota de fora da escala anda junto com a da
  // escala logo abaixo dela
  function shiftInScale(key, midi, steps) {
    const sc = key.scale, rel = (((midi - key.tonic) % 12) + 12) % 12, base = midi - rel;
    let i = sc.length - 1;
    while (i > 0 && sc[i] > rel) i--;
    const j = i + steps, n = sc.length;
    return base + 12 * Math.floor(j / n) + sc[((j % n) + n) % n] + (rel - sc[i]);
  }

  F.theory = { TUNINGS, withTuning, justMidi, parseKey, withMode, MODES, mtof, noteName, degreeToMidi, chordDegreeToMidi, shiftInScale, parseNoteName, parseChord, voiceChord, voiceGroup, chordTones };
})(globalThis.Ferret = globalThis.Ferret || {});
