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
  const SHARP_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const FLAT_NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

  // key=Dm, key=D, key=F#m, key=Bb
  function parseKey(s) {
    const m = /^([A-G])([#b]?)(m?)$/.exec(s || '');
    if (!m) return null;
    const tonic = (LETTER[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12) % 12;
    const mode = m[3] ? 'minor' : 'major';
    // tons com bemol escrevem Bb, e não A#
    const flatMajor = [5, 10, 3, 8, 1, 6], flatMinor = [2, 7, 0, 5, 10, 3];
    const flats = m[2] === 'b' || (mode === 'major' ? flatMajor : flatMinor).includes(tonic);
    return { tonic, mode, scale: SCALES[mode], name: s, names: flats ? FLAT_NAMES : SHARP_NAMES };
  }

  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
  // o nome da nota no tom: Bb em fá maior, F# em sol maior; no tom menor, a sétima elevada (a sensível) leva
  // sustenido, como na escrita: C# em ré menor, e não Db
  function noteName(key, midi) {
    const pc = ((midi % 12) + 12) % 12;
    let names = key ? key.names : SHARP_NAMES;
    if (key && key.mode === 'minor' && pc === (key.tonic + 11) % 12) names = SHARP_NAMES;
    return names[pc] + (Math.floor(midi / 12) - 1);
  }

  // Um grau da escala vira nota MIDI. deg 1..7 (8 = 1 uma oitava acima), acc +1/-1, shift em oitavas.
  // oct é a oitava do 1: com key=Dm e oct=4, o 1 é o ré 4 (MIDI 62).
  function degreeToMidi(key, deg, acc, shift, oct) {
    const d = deg - 1;
    const step = ((d % 7) + 7) % 7, up = Math.floor(d / 7);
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
  const QUALITY = { maj: [0, 4, 7], min: [0, 3, 7], dim: [0, 3, 6], aug: [0, 4, 8] };
  const SUFFIX = { '': 'maj', m: 'min', min: 'min', dim: 'dim', '°': 'dim', o: 'dim', aug: 'aug', '+': 'aug' };
  const QNAME = { maj: '', min: 'm', dim: '°', aug: '+' };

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
    else return null;
    return out;
  }

  // Um acorde em grau (i, VI, bVII, V7, ii°) ou com nome (Dm, Bb, C7, Fmaj7). Devolve { root (0..11), ints, name }.
  function parseChord(key, tok) {
    let m = /^([b#]?)(vii|iii|vi|iv|ii|v|i)(°|o|\+)?(maj7|sus2|sus4|add9|7|9|6)?$/i.exec(tok);
    if (m) {
      const upper = m[2] === m[2].toUpperCase();
      if (!upper && m[2] !== m[2].toLowerCase()) return null; // mistura de maiúscula e minúscula
      const deg = ROMAN[m[2].toLowerCase()];
      const acc = m[1] === 'b' ? -1 : m[1] === '#' ? 1 : 0;
      let quality = upper ? 'maj' : 'min';
      if (m[3] === '°' || m[3] === 'o') quality = 'dim';
      if (m[3] === '+') quality = 'aug';
      const ints = extend(QUALITY[quality], quality, m[4]);
      if (!ints) return null;
      const root = (key.tonic + key.scale[deg - 1] + acc + 12) % 12;
      return { root, ints, name: key.names[root] + QNAME[quality] + (m[4] || ''), token: tok };
    }
    m = /^([A-G])([#b]?)(m(?!aj)|min|dim|°|aug|\+)?(maj7|sus2|sus4|add9|7|9|6)?$/.exec(tok);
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

  F.theory = { parseKey, mtof, noteName, degreeToMidi, parseNoteName, parseChord, voiceChord, chordTones };
})(globalThis.Ferret = globalThis.Ferret || {});
