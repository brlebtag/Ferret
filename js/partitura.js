/* Ferret — a partitura (-o musica.musicxml, e "Baixar partitura" na página): cada instrumento na sua pauta, com o
   nome, a clave, a armadura, o compasso, o andamento e o nome de cada seção em cima, para o MuseScore Studio (e os
   outros programas de partitura) tocar e imprimir. A força (dyn=) vira as marcas (p, f) e os sinais de crescendo; os
   jeitos de tocar (art=), os pontos, os acentos, as ligaduras, os riscos do tremolo e as palavras (pizz., arco). O
   clarinete, a trompa e o trompete saem escritos na nota que eles leem. As notas caem na grade: o swing= e o loose=
   saem retos, e o dedilhado (strum) vira o acorde com o sinal de arpejo. O mesmo arquivo dá sempre a mesma
   partitura, byte a byte. */
(function (F) {
  'use strict';

  const D = 192; // as divisões de uma semibreve (48 por semínima): cabem a semifusa e as tercinas

  // o instrumento de verdade na partitura: [nome, abreviação, o som (o nome que o MuseScore procura), a clave
  // (G, F, C, ou GF: duas pautas), a transposição (o escrito vai para o som: [diatônica, cromática, oitavas])]
  const INST = {
    violin: ['Violin', 'Vln.', 'strings.violin', 'G'], violins: ['Violins', 'Vlns.', 'strings.violin', 'G'],
    viola: ['Viola', 'Vla.', 'strings.viola', 'C'], violas: ['Violas', 'Vlas.', 'strings.viola', 'C'],
    cello: ['Violoncello', 'Vc.', 'strings.cello', 'F'], cellos: ['Violoncellos', 'Vcs.', 'strings.cello', 'F'],
    contrabass: ['Contrabass', 'Cb.', 'strings.contrabass', 'F', [0, 0, -1]], basses: ['Contrabasses', 'Cbs.', 'strings.contrabass', 'F', [0, 0, -1]],
    harp: ['Harp', 'Hp.', 'pluck.harp', 'GF'],
    piccolo: ['Piccolo', 'Picc.', 'wind.flutes.flute.piccolo', 'G', [0, 0, 1]], flute: ['Flute', 'Fl.', 'wind.flutes.flute', 'G'],
    oboe: ['Oboe', 'Ob.', 'wind.reed.oboe', 'G'], clarinet: ['Clarinet in B♭', 'Cl.', 'wind.reed.clarinet.bflat', 'G', [-1, -2, 0]],
    bassoon: ['Bassoon', 'Bsn.', 'wind.reed.bassoon', 'F'],
    horn: ['Horn in F', 'Hn.', 'brass.french-horn', 'G', [-4, -7, 0]], horns: ['Horns in F', 'Hns.', 'brass.french-horn', 'G', [-4, -7, 0]],
    trumpet: ['Trumpet in B♭', 'Tpt.', 'brass.trumpet.bflat', 'G', [-1, -2, 0]], trumpets: ['Trumpets in B♭', 'Tpts.', 'brass.trumpet.bflat', 'G', [-1, -2, 0]],
    trombone: ['Trombone', 'Tbn.', 'brass.trombone', 'F'], trombones: ['Trombones', 'Tbns.', 'brass.trombone', 'F'], tuba: ['Tuba', 'Tba.', 'brass.tuba', 'F'],
    timpani: ['Timpani', 'Timp.', 'drum.timpani', 'F'], celesta: ['Celesta', 'Cel.', 'keyboard.celesta', 'GF', [0, 0, 1]],
    glockenspiel: ['Glockenspiel', 'Glk.', 'pitched-percussion.glockenspiel', 'G', [0, 0, 2]], chimes: ['Tubular Bells', 'T.B.', 'pitched-percussion.tubular-bells', 'G'],
  };
  // a bateria: uma pauta de uma linha por instrumento
  const DRUM = {
    bassdrum: ['Bass Drum', 'B.D.', 'drum.bass-drum'], cymbals: ['Cymbals', 'Cym.', 'metal.cymbal.crash'], triangle: ['Triangle', 'Tri.', 'metal.triangle'],
    kick: ['Kick', 'K.', 'drum.bass-drum'], snare: ['Snare Drum', 'S.D.', 'drum.snare-drum'], hat: ['Hi-hat', 'H.H.', 'metal.hi-hat'],
    cymbal: ['Crash Cymbal', 'Cym.', 'metal.cymbal.crash'], tom: ['Tom-tom', 'T.', 'drum.tom-tom'], clap: ['Hand Clap', 'Cl.', 'effect.hand-clap'],
    shaker: ['Shaker', 'Sh.', 'rattle.shaker'], perc: ['Percussion', 'Perc.', 'drum.conga'],
  };
  // a ordem da partitura: as madeiras, os metais, a percussão, a harpa e a celesta, os outros e as cordas embaixo
  const ORDER = ['piccolo', 'flute', 'oboe', 'clarinet', 'bassoon', 'horn', 'horns', 'trumpet', 'trumpets', 'trombone', 'trombones', 'tuba',
    'timpani', 'bassdrum', 'cymbals', 'triangle', 'glockenspiel', 'chimes', 'harp', 'celesta', '*', 'violin', 'violins', 'viola', 'violas', 'cello', 'cellos', 'contrabass', 'basses'];
  const FAMILY = (r) => (ORDER.indexOf(r) < 5 ? 'wood' : ORDER.indexOf(r) < 12 ? 'brass' : ORDER.indexOf(r) < 18 ? 'perc' : ORDER.indexOf(r) > 20 ? 'strings' : null);
  // os timbres de sempre que pedem duas pautas
  const GRAND = new Set(['keys', 'organ', 'pad']);

  // as marcas de força, e o quanto o MuseScore toca cada uma (a força da nota, em % do forte de 90)
  const MARKS = ['ppp', 'pp', 'p', 'mp', 'mf', 'f', 'ff', 'fff'];
  const PLAY = { ppp: 17.78, pp: 36.67, p: 54.44, mp: 71.11, mf: 88.89, f: 106.67, ff: 124.44, fff: 140 };
  const markOf = (v) => MARKS.reduce((best, m) => (Math.abs(F.lang.DYN[m] - v) < Math.abs(F.lang.DYN[best] - v) ? m : best), 'mf');

  // as figuras: [tamanho em divisões, tipo, ponto, tercina]. Na tercina, três cabem no lugar de duas
  const BIN = [[288, 'whole', 1], [192, 'whole', 0], [144, 'half', 1], [96, 'half', 0], [72, 'quarter', 1], [48, 'quarter', 0], [36, 'eighth', 1],
    [24, 'eighth', 0], [18, '16th', 1], [12, '16th', 0], [9, '32nd', 1], [6, '32nd', 0], [3, '64th', 0]];
  const TRI = [[64, 'half', 0, 1], [32, 'quarter', 0, 1], [16, 'eighth', 0, 1], [8, '16th', 0, 1], [4, '32nd', 0, 1], [2, '64th', 0, 1]];
  // um pedaço do compasso (da posição p, com len divisões) em figuras: a maior que cabe e começa no lugar dela (a
  // semínima no tempo, a colcheia pontuada na semínima); o que não cai na grade de 3 vai em tercinas
  function figures(p, len) {
    const out = [];
    while (len > 0) {
      const tri = len % 3 !== 0 || p % 3 !== 0;
      const fits = ([L, , dot]) => L <= len && (dot ? p % (L * 4 / 3) === 0 : p % L === 0);
      const f = (tri ? TRI.find(fits) : BIN.find(fits)) || TRI.find(fits) || BIN.find(fits) || [len, '64th', 0];
      out.push({ p, len: f[0], type: f[1], dot: f[2], tri: f[3] || 0 });
      p += f[0]; len -= f[0];
    }
    return out;
  }

  // ---------- o nome das notas ----------
  const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'], NAT = [0, 2, 4, 5, 7, 9, 11];
  const SHARP_ORDER = [3, 0, 4, 1, 5, 2, 6], FLAT_ORDER = [6, 2, 5, 1, 4, 0, 3];
  // a nota no tom (fifths: os sustenidos, + , ou bemóis, −, da armadura): a da escala; fora dela, a nota natural
  // quando dá (o mi bequadro em mi bemol maior, e não fá bemol), senão o sustenido nos tons de sustenido e o bemol nos
  // de bemol (em dó: C#, Eb, F#, G#, Bb); no menor, a sexta e a sétima elevadas sobem (C# e B em ré menor)
  function spell(midi, fifths, minor) {
    const pc = ((midi % 12) + 12) % 12, alt = [0, 0, 0, 0, 0, 0, 0];
    for (let i = 0; i < Math.abs(fifths); i++) alt[fifths > 0 ? SHARP_ORDER[i] : FLAT_ORDER[i]] = fifths > 0 ? 1 : -1;
    let li = alt.findIndex((a, i) => (NAT[i] + a + 12) % 12 === pc), alter = li >= 0 ? alt[li] : 0;
    if (li < 0) {
      const tonic = (((fifths * 7 + (minor ? 9 : 0)) % 12) + 12) % 12;
      const find = (d) => alt.findIndex((a, i) => (NAT[i] + a + d + 12) % 12 === pc);
      const natural = [1, -1].find((d) => { const i = find(d); return i >= 0 && alt[i] + d === 0; });
      let up = minor && (pc === (tonic + 11) % 12 || pc === (tonic + 9) % 12) ? true : natural !== undefined ? natural > 0 : fifths !== 0 ? fifths > 0 : [1, 6, 8].includes(pc);
      li = find(up ? 1 : -1);
      if (li < 0) { up = !up; li = find(up ? 1 : -1); }
      alter = alt[li] + (up ? 1 : -1);
    }
    return { step: LETTERS[li], alter, octave: Math.floor((midi - alter) / 12) - 1 };
  }
  // a armadura escrita de um instrumento que transpõe: o clarinete em si bemol lê um tom acima (dois sustenidos a mais)
  // (subir um tom são dois sustenidos; uma quinta, um: o 7 vezes o meio-tom, na roda das quintas)
  const writtenFifths = (fifths, tr) => {
    if (!tr || tr[1] % 12 === 0) return fifths;
    let f = fifths + ((((-tr[1] * 7) % 12) + 12) % 12);
    while (f > 6) f -= 12;
    while (f < -6) f += 12;
    return f;
  };

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // A música em partitura. Devolve { text, parts: [{ name, instrument, clef, transpose, notes, drum?, dyn? }], skipped }
  function encode(score, title = 'ferret') {
    const { song, insts } = score;
    const ck = F.midi.clocks(score);
    const BAR = Math.round(score.barWn * D), nBars = score.bars.length, END = nBars * BAR;
    // o tempo (a batida): a semínima no 4/4, a semínima pontuada no 6/8
    const [mN, mD] = song.meter, BEAT = mD === 8 && mN % 3 === 0 ? 3 * D / 8 : D / mD;
    const T0 = song.tempo;
    // o tempo escrito de uma nota (sem o balanço, sem o tempo solto, sem o dedilhado) e o tamanho escrito
    const wOn = (e) => (e.w0 !== undefined ? e.w0 : score.tempoMap ? e.mu : e.tq !== undefined ? e.tq : e.t);
    const wLen = (e) => {
      if (e.dq !== undefined) return e.dq;
      let L = score.tempoMap ? ck.music(e.t + e.dur) - ck.music(e.t) : e.dur;
      if (e.art === 'staccato') L *= 2; else if (e.art === 'marcato') L /= 0.75;
      return L;
    };
    const wSec = (s) => (s.mu !== undefined ? s.mu : s.start);
    // o tom de cada compasso
    const keyAt = [];
    let k0 = song.key;
    for (const s of score.sections) {
      const b0 = Math.round(wSec(s) / score.barWn);
      for (let b = b0; b < b0 + s.bars && b < nBars; b++) keyAt[b] = s.key || song.key;
    }
    for (let b = 0; b < nBars; b++) { if (!keyAt[b]) keyAt[b] = k0; k0 = keyAt[b]; }
    const fifthsAt = keyAt.map((k) => F.midi.keySig(k)), modeOf = (k) => (F.midi.keySig(k).mi ? 'minor' : 'major');

    const parts = [], skipped = [];
    const names = Object.keys(insts).filter((n) => score.events.some((e) => e.inst === n));
    const realOf = (inst) => (inst.opts.midi !== undefined && !/^\d+$/.test(inst.opts.midi) ? inst.opts.midi : inst.type);
    const rank = (n) => { const i = ORDER.indexOf(realOf(insts[n])); return i < 0 ? ORDER.indexOf('*') : i; };
    names.sort((a, b) => rank(a) - rank(b) || names.indexOf(a) - names.indexOf(b));

    const body = [], list = [];
    let pid = 0;
    for (const name of names) {
      const inst = insts[name], real = realOf(inst), drum = !!inst.drum;
      const dn = drum ? F.midi.drumNote(inst) : null;
      if (drum && dn === null) { skipped.push(name); continue; }
      const spec = drum ? DRUM[real] || DRUM[inst.type] : INST[real] || null;
      const id = `P${++pid}`;
      // as notas na grade
      let notes = score.events.filter((e) => e.inst === name && (drum || e.midi !== null)).map((e) => {
        const on = wOn(e) * D;
        return { on, endRaw: on + wLen(e) * D, midi: drum ? dn : Math.round(e.midi), e };
      });
      // a grade: a maior figura que acerta o começo de todas as notas
      const G = [48, 24, 16, 12, 8, 6, 4, 3, 2].find((g) => notes.every((n) => Math.abs(n.on / g - Math.round(n.on / g)) < 1e-6)) || 3;
      for (const n of notes) n.on = Math.round(n.on / G) * G;
      // a mesma nota duas vezes no mesmo começo: uma só, a mais longa
      const seen = new Map();
      notes = notes.filter((n) => { const k = `${n.on}|${n.midi}`, p = seen.get(k); if (p) { p.endRaw = Math.max(p.endRaw, n.endRaw); return false; } seen.set(k, n); return true; })
        .filter((n) => n.on < END).sort((a, b) => a.on - b.on || a.midi - b.midi);
      const onsets = [...new Set(notes.map((n) => n.on))];
      // o fim: a nota que solta pouco antes da próxima (o gate=) vai até ela; as outras, na grade. Na bateria, cada
      // toque vai até o seguinte, sem passar do tempo dele (como o baterista lê: uma colcheia, e não semicolcheia e pausas)
      for (const n of notes) {
        const next = onsets.find((o) => o > n.on);
        if (drum) n.end = Math.max(n.on + G, Math.min(next !== undefined ? next : END, (Math.floor(n.on / BEAT + 1e-9) + 1) * BEAT));
        else if (next !== undefined && n.endRaw <= next + 1e-6 && next - n.endRaw <= 0.35 * (next - n.on)) n.end = next;
        else n.end = Math.max(n.on + G, Math.round(n.endRaw / G) * G);
        n.end = Math.min(n.end, END);
      }
      const clef = drum ? 'perc' : spec ? spec[3] : GRAND.has(inst.type) ? 'GF' : inst.type === 'bass' ? 'F' : (() => {
        const ms = notes.map((n) => n.midi).sort((a, b) => a - b);
        return ms[Math.floor(ms.length / 2)] < 55 ? 'F' : 'G';
      })();
      const tr = !drum && spec ? spec[4] || null : null;
      const shift = tr ? tr[1] + 12 * tr[2] : 0; // o som menos o escrito
      const staves = clef === 'GF' ? 2 : 1;
      const dynOn = inst.opts.dyn !== undefined || (score.autos || []).some((a) => a.inst === name && a.key === 'dyn');

      // os acordes de cada pauta (as notas com o mesmo começo e o mesmo fim), e as vozes: o acorde vai na primeira voz
      // livre; mais de quatro ao mesmo tempo, a mais antiga solta antes
      const voices = [];
      for (let st = 1; st <= staves; st++) {
        // (as duas pautas se dividem no dó central escrito)
        const mine = notes.filter((n) => staves === 1 || (st === 1 ? n.midi - shift >= 60 : n.midi - shift < 60));
        const chords = [];
        const byKey = new Map();
        for (const n of mine) {
          const k = `${n.on}|${n.end}`;
          if (!byKey.has(k)) { const c = { on: n.on, end: n.end, notes: [] }; byKey.set(k, c); chords.push(c); }
          byKey.get(k).notes.push(n);
        }
        chords.sort((a, b) => a.on - b.on || b.end - a.end);
        const vs = [];
        for (const c of chords) {
          let v = vs.find((x) => x.end <= c.on);
          if (!v && vs.length < 4) { v = { end: 0, chords: [] }; vs.push(v); }
          if (!v) {
            v = vs.reduce((a, b) => (a.end <= b.end ? a : b));
            const last = v.chords[v.chords.length - 1];
            if (last.on >= c.on) continue; // o quinto acorde do mesmo instante fica de fora
            last.end = c.on;
          }
          v.chords.push(c); v.end = c.end;
        }
        if (!vs.length) vs.push({ end: 0, chords: [] });
        vs.forEach((v, i) => voices.push({ staff: st, voice: (st - 1) * 4 + i + 1, chords: v.chords }));
      }

      // o que vai por cima das notas (na voz 1): as marcas de força, os sinais de crescendo e as palavras
      const dirs = [];
      const dir = (pos, inner, place = 'below', snd = '') => dirs.push({ pos, xml: `<direction placement="${place}"><direction-type>${inner}</direction-type>%OFF%${staves > 1 ? '<staff>1</staff>' : ''}${snd}</direction>` });
      const allChords = voices.flatMap((v) => v.chords).sort((a, b) => a.on - b.on);
      if (dynOn) {
        const ramps = (score.autos || []).filter((a) => a.inst === name && a.key === 'dyn' && a.a !== a.b)
          .map((a) => ({ on: Math.round(ck.music(a.t0) * D), off: Math.min(END, Math.round(ck.music(a.t1) * D)), a: a.a, b: a.b }));
        const marks = new Map(); // a posição e a marca (a última escrita ali vale)
        const items = [];
        for (const c of allChords) if (!ramps.some((r) => c.on >= r.on && c.on < r.off)) items.push({ pos: c.on, ord: 1, v: c.notes[0].e.dyn ?? F.lang.DYN_MF });
        for (const r of ramps) { items.push({ pos: r.on, ord: 0, v: r.a, wedge: r.b > r.a ? 'crescendo' : 'diminuendo' }); items.push({ pos: r.off, ord: -1, v: r.b, wedge: 'stop' }); }
        items.sort((a, b) => a.pos - b.pos || a.ord - b.ord);
        let last = null;
        for (const it of items) {
          const m = markOf(it.v);
          if (it.wedge === 'stop') { dir(it.pos, '<wedge type="stop"/>'); marks.set(it.pos, m); last = m; continue; }
          if (m !== last || it.wedge) { if (m !== last) marks.set(it.pos, m); last = m; }
          if (it.wedge) dir(it.pos, `<wedge type="${it.wedge}"/>`);
        }
        for (const [pos, m] of marks) dirs.push({ pos, first: true, xml: `<direction placement="below"><direction-type><dynamics><${m}/></dynamics></direction-type>%OFF%${staves > 1 ? '<staff>1</staff>' : ''}<sound dynamics="${PLAY[m]}"/></direction>` });
      }
      // o pizz e o arco, a surdina: a palavra quando o jeito começa e quando ele acaba
      let pizz = false, mute = false;
      for (const c of allChords) {
        const art = c.notes[0].e.art;
        if ((art === 'pizz') !== pizz) { pizz = !pizz; dir(c.on, `<words>${pizz ? 'pizz.' : 'arco'}</words>`, 'above'); }
        if ((art === 'mute') !== mute) { mute = !mute; dir(c.on, `<words>${mute ? 'con sord.' : 'senza sord.'}</words>`, 'above'); }
      }
      // o primeiro instrumento leva o andamento, o balanço e o nome das seções
      if (!list.length) {
        let cur = null;
        for (const s of score.sections) {
          const at = Math.round(wSec(s) * D), [a, b] = s.tempo || [T0, T0];
          const loop = score.loopStart !== null && Math.abs(s.start - score.loopStart) < 1e-9;
          dir(at, `<rehearsal>${esc(loop ? `${s.name} (loop)` : s.name)}</rehearsal>`, 'above');
          // o andamento que muda (rit., accel.): a palavra, e um andamento escondido em cada tempo, que o programa de
          // partitura toca (cada tempo dura o mesmo que no Ferret)
          const per = (u) => { const sec = (ck.wall((u + BEAT) / D) - ck.wall(u / D)) * 240 / T0; return Math.round(BEAT / D * 4 * 60 / sec * 100) / 100; };
          if (a !== cur || a !== b) dir(at, `<metronome><beat-unit>quarter</beat-unit><per-minute>${a}</per-minute></metronome>`, 'above', `<sound tempo="${a !== b ? per(at) : a}"/>`);
          if (a !== b) {
            dir(at, `<words>${b < a ? 'rit.' : 'accel.'}</words>`, 'above');
            for (let u = at + BEAT; u < at + s.bars * BAR - 1e-9; u += BEAT) {
              const q = per(u);
              dir(u, `<metronome print-object="no"><beat-unit>quarter</beat-unit><per-minute>${q}</per-minute></metronome>`, 'above', `<sound tempo="${q}"/>`);
            }
          }
          // depois de um rit., o andamento da seção seguinte vai escrito de novo (a tempo)
          cur = a !== b ? null : b;
        }
        if (song.swing > 0.5 + 1e-9) {
          const first = Math.round(song.swing * 100), type = song.swingStep >= 1 / 8 - 1e-9 ? 'eighth' : '16th';
          dir(0, '<words>Swing</words>', 'above', `<sound><swing><first>${first}</first><second>${100 - first}</second><swing-type>${type}</swing-type></swing></sound>`);
        }
      }
      dirs.sort((a, b) => a.pos - b.pos || (b.first ? 1 : 0) - (a.first ? 1 : 0));

      // o começo de cada pauta: a clave, a armadura (a escrita) e a transposição
      const CLEF = { G: '<sign>G</sign><line>2</line>', F: '<sign>F</sign><line>4</line>', C: '<sign>C</sign><line>3</line>', perc: '<sign>percussion</sign>' };
      const clefXml = (c, n) => `<clef${n ? ` number="${n}"` : ''}>${CLEF[c]}</clef>`;
      const keyXml = (b) => (drum ? '<key><fifths>0</fifths></key>' : `<key><fifths>${writtenFifths(fifthsAt[b].sf, tr)}</fifths><mode>${modeOf(keyAt[b])}</mode></key>`);
      const out = [];
      const W = (s) => out.push(s);
      W(`  <part id="${id}">`);
      let noteCount = 0;
      for (let b = 0; b < nBars; b++) {
        const m0 = b * BAR, m1 = m0 + BAR;
        W(`    <measure number="${b + 1}">`);
        const attrs = [];
        if (b === 0) {
          attrs.push(`<divisions>${D / 4}</divisions>`, keyXml(0), `<time><beats>${song.meter[0]}</beats><beat-type>${song.meter[1]}</beat-type></time>`);
          if (staves > 1) attrs.push('<staves>2</staves>', clefXml('G', 1), clefXml('F', 2));
          else attrs.push(clefXml(clef));
          if (drum) attrs.push('<staff-details><staff-lines>1</staff-lines></staff-details>');
          if (tr) attrs.push(`<transpose><diatonic>${tr[0]}</diatonic><chromatic>${tr[1]}</chromatic>${tr[2] ? `<octave-change>${tr[2]}</octave-change>` : ''}</transpose>`);
        } else if (!drum && keyAt[b] !== keyAt[b - 1] && keyAt[b].name !== keyAt[b - 1].name) attrs.push(keyXml(b));
        if (attrs.length) W(`      <attributes>${attrs.join('')}</attributes>`);
        const fifths = writtenFifths(fifthsAt[b].sf, tr), minor = fifthsAt[b].mi === 1;
        const mdirs = dirs.filter((d) => (d.pos >= m0 && d.pos < m1) || (b === nBars - 1 && d.pos === m1));
        let first = true;
        for (const v of voices) {
          // os pedaços desta voz neste compasso: as pausas e os acordes (cortados na barra, ligados)
          const segs = [];
          let cur = m0;
          for (const c of v.chords) {
            if (c.end <= m0 || c.on >= m1) continue;
            const a = Math.max(m0, c.on), z = Math.min(m1, c.end);
            if (a > cur) segs.push({ p: cur, len: a - cur });
            segs.push({ p: a, len: z - a, c, head: a === c.on, tail: z === c.end });
            cur = z;
          }
          const has = segs.some((s) => s.c);
          // (a voz de baixo de cada pauta escreve as pausas; as outras, só os compassos em que tocam)
          if (!has && v.voice % 4 !== 1) continue;
          if (cur < m1) segs.push({ p: cur, len: m1 - cur });
          if (!first) W(`      <backup><duration>${BAR}</duration></backup>`);
          first = false;
          const lead = v.voice === 1, hidden = v.voice % 4 !== 1;
          let di = 0;
          const flush = (p, len) => {
            while (lead && di < mdirs.length && (mdirs[di].pos < p + len || (p + len === m1 && mdirs[di].pos === m1))) {
              const off = mdirs[di].pos - p;
              W(`      ${mdirs[di].xml.replace('%OFF%', off > 0 ? `<offset>${off}</offset>` : '')}`);
              di++;
            }
          };
          // a voz que só descansa o compasso inteiro: a pausa de compasso
          if (!has) {
            flush(m0, BAR);
            W(`      <note${hidden ? ' print-object="no"' : ''}><rest measure="yes"/><duration>${BAR}</duration><voice>${v.voice}</voice>${staves > 1 ? `<staff>${v.staff}</staff>` : ''}</note>`);
            continue;
          }
          // as figuras de cada pedaço, e as chaves das tercinas
          const figs = [];
          for (const s of segs) {
            const fs = figures(s.p - m0, s.len);
            fs.forEach((f, i) => figs.push(Object.assign(f, { seg: s, first: i === 0, last: i === fs.length - 1 })));
          }
          let open = null;
          for (let i = 0; i < figs.length; i++) {
            const f = figs[i];
            if (!f.tri) { if (open) { figs[i - 1].tupStop = true; open = null; } continue; }
            if (!open) { open = { L: f.len, acc: 0 }; f.tupStart = true; }
            open.acc += f.len;
            if (open.acc % (3 * open.L) === 0 || i === figs.length - 1) { f.tupStop = true; open = null; }
          }
          for (const f of figs) {
            const s = f.seg;
            flush(m0 + f.p, f.len);
            const tail = `<voice>${v.voice}</voice><type>${f.type}</type>${f.dot ? '<dot/>' : ''}${f.tri ? '<time-modification><actual-notes>3</actual-notes><normal-notes>2</normal-notes></time-modification>' : ''}${staves > 1 ? `<staff>${v.staff}</staff>` : ''}`;
            const tup = (f.tupStart ? '<tuplet type="start" bracket="yes"/>' : '') + (f.tupStop ? '<tuplet type="stop"/>' : '');
            if (!s.c) { W(`      <note${hidden ? ' print-object="no"' : ''}><rest/><duration>${f.len}</duration>${tail}${tup ? `<notations>${tup}</notations>` : ''}</note>`); continue; }
            const c = s.c, ev = c.notes[0].e;
            const tieIn = !(s.head && f.first), tieOut = !(s.tail && f.last);
            const startOfChord = s.head && f.first, endOfChord = s.tail && f.last;
            const slurStart = startOfChord && c.notes.some((n) => n.e.tie && !n.e.slur);
            const slurStop = endOfChord && c.notes.some((n) => n.e.slur && !n.e.tie);
            const strum = c.notes.length > 1 && c.notes.some((n) => n.e.w0 !== undefined);
            c.notes.forEach((n, j) => {
              const ties = (tieIn ? '<tie type="stop"/>' : '') + (tieOut ? '<tie type="start"/>' : '');
              let nt = (tieIn ? '<tied type="stop"/>' : '') + (tieOut ? '<tied type="start"/>' : '');
              if (j === 0) {
                nt += tup;
                if (slurStop) nt += `<slur type="stop" number="${v.voice}"/>`;
                if (slurStart) nt += `<slur type="start" number="${v.voice}"/>`;
                if (startOfChord) {
                  const arts = (ev.art === 'staccato' ? '<staccato/>' : '') + (ev.art === 'marcato' ? '<strong-accent type="up"/>' : '') + (drum && ev.vel > 0.95 ? '<accent/>' : '');
                  if (arts) nt += `<articulations>${arts}</articulations>`;
                }
                if (ev.art === 'tremolo') nt += '<ornaments><tremolo type="single">3</tremolo></ornaments>';
              }
              if (strum && startOfChord) nt += '<arpeggiate/>';
              let head;
              if (drum) head = '<unpitched><display-step>E</display-step><display-octave>4</display-octave></unpitched>';
              else {
                const sp = spell(n.midi - shift, fifths, minor);
                head = `<pitch><step>${sp.step}</step>${sp.alter ? `<alter>${sp.alter}</alter>` : ''}<octave>${sp.octave}</octave></pitch>`;
              }
              W(`      <note>${j ? '<chord/>' : ''}${head}<duration>${f.len}</duration>${ties}${drum ? `<instrument id="${id}-I1"/>` : ''}${tail}${nt ? `<notations>${nt}</notations>` : ''}</note>`);
              if (startOfChord && f.first) noteCount++;
            });
          }
          flush(m1, 0);
        }
        // a barra dupla no fim de cada seção, e a final no fim da música
        const secEnd = score.sections.some((s) => Math.round((wSec(s) / score.barWn) + s.bars) === b + 1);
        if (b === nBars - 1) W('      <barline location="right"><bar-style>light-heavy</bar-style></barline>');
        else if (secEnd) W('      <barline location="right"><bar-style>light-light</bar-style></barline>');
        W('    </measure>');
      }
      W('  </part>');
      body.push(out.join('\n'));
      const instName = spec ? spec[0] : name;
      const program = drum ? null : F.midi.programOf(inst);
      list.push({ id, name, real, spec, drum, dn, program, instName, abbr: spec ? spec[1] : name.slice(0, 4) + '.', vol: inst.opts.vol ?? 0, pan: inst.opts.pan ?? 0,
        info: Object.assign({ name, instrument: instName, clef, notes: noteCount }, tr ? { transpose: tr } : {}, drum ? { drum: true } : {}, dynOn ? { dyn: true } : {}) });
    }

    // a lista das partes, com as chaves das famílias da orquestra
    const head = [];
    const fam = list.map((p) => (p.spec ? FAMILY(p.real) : null));
    let ch = 0;
    list.forEach((p, i) => {
      if (fam[i] && fam[i] !== fam[i - 1] && fam[i] === fam[i + 1]) head.push(`    <part-group type="start" number="1"><group-symbol>bracket</group-symbol></part-group>`);
      const vol = Math.max(0, Math.min(100, Math.round(80 * Math.pow(10, p.vol / 40)))), pan = Math.round(90 * Math.max(-1, Math.min(1, p.pan)));
      const midi = p.drum
        ? `<midi-instrument id="${p.id}-I1"><midi-channel>10</midi-channel><midi-unpitched>${p.dn + 1}</midi-unpitched><volume>${vol}</volume><pan>${pan}</pan></midi-instrument>`
        : `<midi-instrument id="${p.id}-I1"><midi-channel>${[1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16][ch++ % 15]}</midi-channel><midi-program>${p.program + 1}</midi-program><volume>${vol}</volume><pan>${pan}</pan></midi-instrument>`;
      head.push(`    <score-part id="${p.id}"><part-name>${esc(p.name)}</part-name><part-abbreviation>${esc(p.abbr)}</part-abbreviation><score-instrument id="${p.id}-I1"><instrument-name>${esc(p.instName)}</instrument-name>${p.spec ? `<instrument-sound>${p.spec[2]}</instrument-sound>` : ''}</score-instrument>${midi}</score-part>`);
      if (fam[i] && fam[i] === fam[i - 1] && fam[i] !== fam[i + 1]) head.push(`    <part-group type="stop" number="1"/>`);
    });
    const text = ['<?xml version="1.0" encoding="UTF-8"?>',
      '<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 4.0 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">',
      '<score-partwise version="4.0">',
      `  <work><work-title>${esc(title)}</work-title></work>`,
      `  <movement-title>${esc(title)}</movement-title>`,
      '  <identification><encoding><software>Ferret</software></encoding></identification>',
      '  <part-list>', ...head, '  </part-list>', ...body, '</score-partwise>', ''].join('\n');
    return { text, parts: list.map((p) => p.info), skipped, bars: nBars };
  }

  F.partitura = { encode, spell, figures, INST, DRUM, D };
})(globalThis.Ferret = globalThis.Ferret || {});
