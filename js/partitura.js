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
    // os Muse Sounds (o midi= com nome): o nome decide o instrumento, no MuseScore (medido na etapa 0 do plano
    // todos-os-estilos); o sax e o coro, um por naipe (o voice=)
    piano: ['Piano', 'Pno.', 'keyboard.piano', 'GF'], upright: ['Upright Piano', 'Pno.', 'keyboard.piano.upright', 'GF'],
    harpsichord: ['Harpsichord', 'Hpschd.', 'keyboard.harpsichord', 'GF'], wurly: ['Electric Piano', 'E.Pno.', 'keyboard.piano.electric', 'GF'],
    hammond: ['Hammond Organ', 'Org.', 'keyboard.organ.drawbar', 'GF'],
    guitar: ['Electric Guitar', 'E.Gtr.', 'pluck.guitar.electric', 'G', [0, 0, -1]], nylon: ['Classical Guitar', 'Guit.', 'pluck.guitar.nylon-string', 'G', [0, 0, -1]],
    steel: ['Acoustic Guitar', 'Guit.', 'pluck.guitar.acoustic', 'G', [0, 0, -1]], ebass: ['Electric Bass', 'El. B.', 'pluck.bass.electric', 'F', [0, 0, -1]],
    'sax.soprano': ['Soprano Saxophone', 'S. Sax.', 'wind.reed.saxophone.soprano', 'G', [-1, -2, 0]], 'sax.alto': ['Alto Saxophone', 'A. Sax.', 'wind.reed.saxophone.alto', 'G', [-5, -9, 0]],
    'sax.tenor': ['Tenor Saxophone', 'T. Sax.', 'wind.reed.saxophone.tenor', 'G', [-1, -2, -1]], 'sax.baritone': ['Baritone Saxophone', 'B. Sax.', 'wind.reed.saxophone.baritone', 'G', [-5, -9, -1]],
    'choir.soprano': ['Soprano', 'S.', 'voice.soprano', 'G'], 'choir.alto': ['Alto', 'A.', 'voice.alto', 'G'], 'choir.tenor': ['Tenor', 'T.', 'voice.tenor', 'G', [0, 0, -1]],
    'choir.bass': ['Bass', 'B.', 'voice.bass', 'F'], 'choir.women': ['Women', 'W.', 'voice.female', 'G'], 'choir.men': ['Men', 'M.', 'voice.male', 'F'],
    marimba: ['Marimba', 'Mar.', 'pitched-percussion.marimba', 'GF'], vibraphone: ['Vibraphone', 'Vib.', 'pitched-percussion.vibraphone', 'G'],
    xylophone: ['Xylophone', 'Xyl.', 'pitched-percussion.xylophone', 'G', [0, 0, 1]],
    // as cordas beliscadas que o Ferret calcula (os Muse Sounds não têm: o MuseScore toca com o som básico dele)
    cavaco: ['Cavaquinho', 'Cav.', 'pluck.guitar', 'G'], banjo: ['Banjo', 'Bjo.', 'pluck.banjo', 'G', [0, 0, -1]],
    mandolin: ['Mandolin', 'Mdn.', 'pluck.mandolin', 'G'], sitar: ['Sitar', 'Sit.', 'pluck.sitar', 'G'], koto: ['Koto', 'Ko.', 'pluck.koto', 'G'], shamisen: ['Shamisen', 'Sham.', 'pluck.shamisen', 'G'], biwa: ['Biwa', 'Bi.', 'pluck.biwa', 'G', [0, 0, -1]],
    oud: ['Oud', 'Oud', 'pluck.oud', 'G', [0, 0, -1]], kalimba: ['Kalimba', 'Kal.', 'pitched-percussion.kalimba', 'G'],
    // os teclados que os Muse Sounds não têm: o clavinete, o metalofone do gamelão e o gongo (na pauta do vibrafone e
    // dos sinos)
    clavinet: ['Clavinet', 'Clav.', 'keyboard.clavichord.synth', 'GF'], gamelan: ['Gamelan', 'Gam.', 'pitched-percussion.vibraphone', 'G'],
    gong: ['Gong', 'Gong', 'pitched-percussion.tubular-bells', 'F'], rin: ['Rin', 'Rin', 'metal.singing-bowl', 'G'],
    // os sopros populares (etapa 9; o sax já estava, por naipe)
    accordion: ['Accordion', 'Acc.', 'keyboard.accordion', 'GF'], bandoneon: ['Bandoneon', 'Bn.', 'keyboard.bandoneon', 'GF'],
    harmonica: ['Harmonica', 'Hm.', 'wind.reed.harmonica', 'G'], bagpipe: ['Bagpipe', 'Bagp.', 'wind.pipes.bagpipes', 'G'],
    panflute: ['Pan Flute', 'Pan Fl.', 'wind.flutes.panpipes', 'G'], shakuhachi: ['Shakuhachi', 'Shak.', 'wind.flutes.shakuhachi', 'G'],
    // os do Japão (o sho é o sheng do MusicXML, o órgão de boca)
    shinobue: ['Shinobue', 'Shin.', 'wind.flutes.shinobue', 'G'], nohkan: ['Nohkan', 'Noh.', 'wind.flutes.nohkan', 'G'],
    hichiriki: ['Hichiriki', 'Hich.', 'wind.reed.hichiriki', 'G'], sho: ['Sho', 'Sho', 'wind.reed.sheng', 'G'], kokyu: ['Kokyu', 'Kok.', 'strings.kokyu', 'G'],
    // a voz sem letra (etapa 10): o coro inteiro numa parte, nas duas pautas
    vox: ['Choir', 'Ch.', 'voice.female', 'GF'],
    englishhorn: ['English Horn', 'E.H.', 'wind.reed.english-horn', 'G', [-4, -7, 0]], bassclarinet: ['Bass Clarinet', 'B. Cl.', 'wind.reed.clarinet.bass', 'G', [-1, -2, -1]],
  };
  // a bateria: uma pauta de uma linha por instrumento
  const DRUM = {
    bassdrum: ['Bass Drum', 'B.D.', 'drum.bass-drum'], cymbals: ['Cymbals', 'Cym.', 'metal.cymbal.crash'], triangle: ['Triangle', 'Tri.', 'metal.triangle'],
    kick: ['Kick', 'K.', 'drum.bass-drum'], snare: ['Snare Drum', 'S.D.', 'drum.snare-drum'], hat: ['Hi-hat', 'H.H.', 'metal.hi-hat'],
    cymbal: ['Crash Cymbal', 'Cym.', 'metal.cymbal.crash'], tom: ['Tom-tom', 'T.', 'drum.tom-tom'], clap: ['Hand Clap', 'Cl.', 'effect.hand-clap'],
    shaker: ['Shaker', 'Sh.', 'rattle.shaker'], perc: ['Percussion', 'Perc.', 'drum.conga'],
    // a percussão dos Muse Sounds (midi=conga…), e a bateria numa pauta (o grupo de bateria)
    conga: ['Congas', 'Cga.', 'drum.conga'], bongo: ['Bongos', 'Bgo.', 'drum.bongo'], timbales: ['Timbales', 'Timb.', 'drum.timbale'],
    cuica: ['Cuíca', 'Cui.', 'drum.cuica'], claves: ['Claves', 'Clv.', 'wood.claves'], guiro: ['Güiro', 'Gui.', 'wood.guiro'],
    maracas: ['Maracas', 'Mrcs.', 'rattle.maraca'], cabasa: ['Cabasa', 'Cab.', 'rattle.cabasa'], tambourine: ['Tambourine', 'Tamb.', 'drum.tambourine'],
    castanets: ['Castanets', 'Cast.', 'wood.castanets'], cowbell: ['Cowbell', 'Cowb.', 'metal.bells.cowbell'], woodblock: ['Wood Blocks', 'W.B.', 'wood.wood-block'],
    taiko: ['Taiko', 'Tai.', 'drum.taiko'], tamtam: ['Tam-tam', 'T.T.', 'metal.tamtam'],
    ride: ['Ride Cymbal', 'Ride', 'metal.cymbal.ride'], rim: ['Snare Drum', 'S.D.', 'drum.snare-drum'],
    // a percussão do Brasil e do mundo (os timbres surdo, pandeiro…): a conga, o bongô, a cuíca e o taiko são os de cima
    surdo: ['Surdo', 'Sur.', 'drum.surdo'], zabumba: ['Zabumba', 'Zab.', 'drum.bass-drum'], alfaia: ['Alfaia', 'Alf.', 'drum.bass-drum'],
    tamborim: ['Tamborim', 'Tamb.', 'drum.tamborim'], pandeiro: ['Pandeiro', 'Pand.', 'drum.tambourine'], agogo: ['Agogô Bells', 'Ago.', 'metal.bells.agogo'],
    cajon: ['Cajón', 'Caj.', 'drum.cajon'], djembe: ['Djembe', 'Dj.', 'drum.djembe'], tabla: ['Tablas', 'Tab.', 'drum.tabla'],
    darbuka: ['Darbuka', 'Darb.', 'drum.doumbek'], bodhran: ['Bodhrán', 'Bod.', 'drum.bodhran'],
    shime: ['Shime-daiko', 'Shi.', 'drum.shime-daiko'], tsuzumi: ['Tsuzumi', 'Tsu.', 'drum.tsuzumi'], kane: ['Atarigane', 'Kane', 'metal.triangle'],
    hyoshigi: ['Hyoshigi', 'Hyo.', 'wood.claves'],
    drumset: ['Drumset', 'D. Set', 'drum.group.set'],
  };
  // na bateria numa pauta, o lugar de cada peça (a nota do General MIDI): a altura escrita e a cabeça da nota
  const KIT_POS = {
    35: ['E', 4], 36: ['F', 4], 37: ['C', 5, 'x'], 38: ['C', 5], 39: ['B', 4, 'x'], 40: ['C', 5], 41: ['G', 4], 42: ['G', 5, 'x'], 43: ['A', 4],
    44: ['D', 4, 'x'], 45: ['D', 5], 46: ['G', 5, 'circle-x'], 47: ['D', 5], 48: ['E', 5], 49: ['A', 5, 'x'], 50: ['E', 5], 51: ['F', 5, 'x'],
    52: ['B', 5, 'x'], 53: ['F', 5, 'diamond'], 54: ['B', 5, 'x'], 55: ['B', 5, 'x'], 56: ['E', 5, 'triangle'], 57: ['A', 5, 'x'], 59: ['F', 5, 'x'],
  };
  const kitPos = (dn) => KIT_POS[dn] || ['B', 5, 'x'];
  // o nome de cada peça da bateria, o do General MIDI (35 a 81). O MuseScore reconhece a bateria por eles: com os
  // nomes do Ferret (conducao, chimbal), a pauta com o prato de condução na frente caiu no som básico
  const GM_DRUMS = ['Acoustic Bass Drum', 'Bass Drum 1', 'Side Stick', 'Acoustic Snare', 'Hand Clap', 'Electric Snare', 'Low Floor Tom',
    'Closed Hi-Hat', 'High Floor Tom', 'Pedal Hi-Hat', 'Low Tom', 'Open Hi-Hat', 'Low-Mid Tom', 'Hi-Mid Tom', 'Crash Cymbal 1', 'High Tom',
    'Ride Cymbal 1', 'Chinese Cymbal', 'Ride Bell', 'Tambourine', 'Splash Cymbal', 'Cowbell', 'Crash Cymbal 2', 'Vibraslap', 'Ride Cymbal 2',
    'Hi Bongo', 'Low Bongo', 'Mute Hi Conga', 'Open Hi Conga', 'Low Conga', 'High Timbale', 'Low Timbale', 'High Agogo', 'Low Agogo', 'Cabasa',
    'Maracas', 'Short Whistle', 'Long Whistle', 'Short Guiro', 'Long Guiro', 'Claves', 'Hi Wood Block', 'Low Wood Block', 'Mute Cuica',
    'Open Cuica', 'Mute Triangle', 'Open Triangle'];
  const gmDrum = (dn) => GM_DRUMS[dn - 35] || 'Drum';
  // a ordem da partitura: as madeiras, os metais, a percussão, a harpa e a celesta, os outros e as cordas embaixo
  const ORDER = ['piccolo', 'flute', 'oboe', 'clarinet', 'bassoon', 'horn', 'horns', 'trumpet', 'trumpets', 'trombone', 'trombones', 'tuba',
    'timpani', 'bassdrum', 'cymbals', 'triangle', 'glockenspiel', 'chimes', 'harp', 'celesta', '*', 'violin', 'violins', 'viola', 'violas', 'cello', 'cellos', 'contrabass', 'basses'];
  // (fora da orquestra, só a bateria ganha a chave: as peças juntas)
  const FAMILY = (r) => (ORDER.indexOf(r) < 0 ? (DRUM[r] ? 'perc' : null) : ORDER.indexOf(r) < 5 ? 'wood' : ORDER.indexOf(r) < 12 ? 'brass' : ORDER.indexOf(r) < 18 ? 'perc' : ORDER.indexOf(r) > 20 ? 'strings' : null);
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
    // a nota entre as notas: o quarto de tom é o meio bemol da nota natural de cima (alter -0.5) ou o meio sustenido
    // da de baixo (0.5); a outra fração (a afinação justa, o gamelão) não se escreve: fica a nota mais perto
    const fr = midi - Math.round(midi);
    if (Math.abs(Math.abs(fr) - 0.5) < 1e-6) {
      const hi = spell(Math.ceil(midi), fifths, minor);
      if (hi.alter === 0) return { step: hi.step, alter: -0.5, octave: hi.octave };
      const lo = spell(Math.floor(midi), fifths, minor);
      return { step: lo.step, alter: lo.alter + 0.5, octave: lo.octave };
    }
    if (fr) midi = Math.round(midi);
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

  // a cifra de um acorde (o nome que o Ferret dá: Dm7, G/B, Bb°) no <harmony> da partitura: a fundamental, o tipo e o
  // baixo. O texto do tipo (kind text=) é o do próprio nome, como o MuseScore escreve em cima da pauta
  const KIND = {
    '': { '': 'major', 7: 'dominant', maj7: 'major-seventh', 6: 'major-sixth', 9: 'dominant-ninth', 11: 'dominant-11th', 13: 'dominant-13th', sus2: 'suspended-second', sus4: 'suspended-fourth' },
    m: { '': 'minor', 7: 'minor-seventh', maj7: 'major-minor', 6: 'minor-sixth', 9: 'minor-ninth', 11: 'minor-11th', 13: 'minor-13th' },
    '°': { '': 'diminished', 7: 'diminished-seventh' }, '+': { '': 'augmented', 7: 'augmented-seventh' }, 'ø': { '': 'half-diminished' },
  };
  const FALLBACK = { '': 'major', m: 'minor', '°': 'diminished', '+': 'augmented', 'ø': 'half-diminished' };
  const stepXml = (tag, l, a) => `<${tag}-step>${l}</${tag}-step>${a ? `<${tag}-alter>${a === '#' ? 1 : -1}</${tag}-alter>` : ''}`;
  function harmonyXml(name) {
    const m = /^([A-G])([#b]?)(m|°|\+|ø)?(maj7|sus2|sus4|add9|7b9|7#9|7b5|11|13|7|9|6)?(?:\/([A-G])([#b]?))?$/.exec(name || '');
    if (!m) return null;
    const q = m[3] || '', ext = m[4] || '', kind = (KIND[q] && KIND[q][ext]) || FALLBACK[q];
    return `<root>${stepXml('root', m[1], m[2])}</root><kind text="${esc(q.replace('°', 'dim').replace('+', 'aug').replace('ø', 'm7b5') + ext)}">${kind}</kind>` +
      (m[5] ? `<bass>${stepXml('bass', m[5], m[6])}</bass>` : '');
  }

  // A música em partitura. Devolve { text, parts: [{ name, instrument, clef, transpose, notes, drum?, dyn? }], skipped }.
  // Com { harmony: false }, sem a cifra (a parte que vai sozinha para o MuseScore: a cifra não toca)
  function encode(score, title = 'ferret', opts = {}) {
    const { song, insts } = score;
    const ck = F.midi.clocks(score);
    const BAR = Math.round(score.barWn * D), nBars = score.bars.length;
    // o tempo (a batida): a semínima no 4/4, a semínima pontuada no 6/8
    const [mN, mD] = song.meter, BEAT = mD === 8 && mN % 3 === 0 ? 3 * D / 8 : D / mD;
    // cada compasso: onde começa (M0), o tamanho (ML), o compasso escrito (MS) e o tempo (MB). Sem meter= nas seções,
    // todos iguais, como sempre; com ele, cada um no da sua seção
    const varM = score.bars.some((b) => b.meter);
    const MS = score.bars.map((b) => F.lang.meterOf(score, b));
    const M0 = score.bars.map((b, i) => (varM ? Math.round((b.mu !== undefined ? b.mu : b.start) * D) : i * BAR));
    const ML = MS.map((m) => (varM ? Math.round(m.meter[0] / m.meter[1] * D) : BAR));
    const MB = MS.map((m) => (varM ? Math.round(F.lang.beatOf(m.meter) * D) : BEAT));
    const END = nBars ? M0[nBars - 1] + ML[nBars - 1] : 0;
    // o compasso de uma posição (em divisões)
    const measureAt = (p) => { let lo = 0, hi = nBars - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (M0[m] <= p) lo = m; else hi = m - 1; } return lo; };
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
    // o primeiro compasso de cada seção
    const secBar = (s) => (varM ? measureAt(Math.round(wSec(s) * D)) : Math.round(wSec(s) / score.barWn));
    for (const s of score.sections) {
      const b0 = secBar(s);
      for (let b = b0; b < b0 + s.bars && b < nBars; b++) keyAt[b] = s.key || song.key;
    }
    // a fermata: o último compasso de cada seção com fermata= leva o sinal na barra do fim. Na nota, o MuseScore
    // dobraria o tempo dela (medido no 4.7.8), além do andamento escondido; na barra, ele mostra e não muda o tempo
    const fermatas = new Set(score.sections.filter((s) => s.fermata).map((s) => secBar(s) + s.bars - 1));
    for (let b = 0; b < nBars; b++) { if (!keyAt[b]) keyAt[b] = k0; k0 = keyAt[b]; }
    const fifthsAt = keyAt.map((k) => F.midi.keySig(k)), modeOf = (k) => (F.midi.keySig(k).mi ? 'minor' : 'major');

    const parts = [], skipped = [];
    const names = Object.keys(insts).filter((n) => score.events.some((e) => e.inst === n));
    // o instrumento de verdade: o midi= com nome (o sax e o coro com o naipe: sax.tenor), ou o tipo
    const realOf = (inst) => {
      const m = inst.opts.midi;
      if (m === undefined && F.lang.VOICES[inst.type]) return `${inst.type}.${inst.opts.voice || F.lang.VOICE_DEFAULT[inst.type]}`;
      if (m === undefined || /^\d+$/.test(m)) return inst.type;
      return F.lang.VOICES[m] ? `${m}.${inst.opts.voice || F.lang.VOICE_DEFAULT[m]}` : m;
    };
    // as partes: cada instrumento, ou a bateria numa pauta (um grupo de bateria vira uma parte só, no lugar do
    // primeiro dele que toca)
    const kitOf = {};
    for (const g of Object.values((score.defs && score.defs.groups) || {})) if (g.kit) for (const m of g.members) kitOf[m.w] = g;
    const rank = (n) => { const i = kitOf[n] ? -1 : ORDER.indexOf(realOf(insts[n])); return i < 0 ? ORDER.indexOf('*') : i; };
    names.sort((a, b) => rank(a) - rank(b) || names.indexOf(a) - names.indexOf(b));
    const units = [];
    for (const n of names) {
      const g = kitOf[n];
      if (!g) units.push({ name: n });
      else if (!units.some((u) => u.kit === g)) units.push({ name: g.name, kit: g, members: g.members.map((m) => m.w).filter((w) => names.includes(w)) });
    }

    const body = [], list = [];
    let pid = 0, harmonyDone = opts.harmony === false;
    for (const unit of units) {
      const name = unit.name, kit = unit.kit ? unit : null;
      // (na bateria numa pauta, o inst é o primeiro da pauta: o volume e o pan de cada peça vão em cada uma)
      const inst = kit ? insts[kit.members[0]] : insts[name], real = kit ? 'drumset' : realOf(inst), drum = !!inst.drum;
      const dn = drum ? F.midi.drumNote(inst) : null;
      if (drum && dn === null) { skipped.push(name); continue; }
      const spec = drum ? DRUM[real] || DRUM[inst.type] : INST[real] || null;
      const id = `P${++pid}`;
      // as notas na grade (na bateria numa pauta, cada peça com a nota dela)
      const members = kit ? kit.members : [name];
      const noteOf = (e) => (kit ? F.midi.drumNote(insts[e.inst]) : drum ? dn : Math.round(e.midi * 2) / 2); // (o quarto de tom fica: 63.5 é o mi meio bemol)
      // a nota que se curva (3b>3) vira uma nota por ponto do caminho, ligadas pelo glissando, que o MuseScore toca
      // no fim da nota de onde ele sai: cada nota vai até onde a curva chega na seguinte (o bend= ou um quarto da
      // nota, na grade de semicolcheia ou de fusa)
      let bends = 0;
      let notes = score.events.filter((e) => members.includes(e.inst) && (drum || e.midi !== null)).flatMap((e) => {
        const on = wOn(e) * D, len = wLen(e) * D;
        if (drum || !e.path) return [{ on, endRaw: on + len, midi: noteOf(e), e }];
        bends++;
        const pts = [e.midi].concat(e.path).map((m) => Math.round(m * 2) / 2), legs = pts.length - 1, seg = len / legs, g = seg >= 24 ? 12 : 6;
        const raw = e.bend !== undefined ? e.bend * song.tempo / 240 * len / e.dur : len / 4;
        let b = Math.max(g, Math.round(raw / g) * g);
        if (b > seg - g) b = seg >= 2 * g ? seg - g : seg / 2;
        return pts.map((m, i) => ({ on: i ? on + (i - 1) * seg + b : on, endRaw: i < legs ? on + i * seg + b : on + len, midi: m, e, gs: i < legs, ge: i > 0 }));
      });
      // a grade: a maior figura que acerta o começo de todas as notas
      const G = [48, 24, 16, 12, 8, 6, 4, 3, 2].find((g) => notes.every((n) => Math.abs(n.on / g - Math.round(n.on / g)) < 1e-6)) || 3;
      for (const n of notes) n.on = Math.round(n.on / G) * G;
      // a mesma nota duas vezes no mesmo começo: uma só, a mais longa
      const seen = new Map();
      notes = notes.filter((n) => { const k = `${n.on}|${n.midi}`, p = seen.get(k); if (p) { p.endRaw = Math.max(p.endRaw, n.endRaw); return false; } seen.set(k, n); return true; })
        .filter((n) => n.on < END).sort((a, b) => a.on - b.on || a.midi - b.midi);
      const onsets = [...new Set(notes.map((n) => n.on))];
      // (a nota que acaba bem na barra de outro compasso foi segurada até o fim: a pausa depois dela é de verdade)
      const atBar = (p, on) => { const i = measureAt(Math.round(p)); return i > measureAt(on) && Math.abs(M0[i] - p) < 1e-6; };
      // o fim: a nota que solta pouco antes da próxima (o gate=) vai até ela; as outras, na grade. Na bateria, cada
      // toque vai até o seguinte, sem passar do tempo dele (como o baterista lê: uma colcheia, e não semicolcheia e pausas)
      for (const n of notes) {
        const next = onsets.find((o) => o > n.on);
        if (drum) {
          const mi = varM ? measureAt(n.on) : 0, b0 = varM ? M0[mi] : 0, B = varM ? MB[mi] : BEAT;
          n.end = Math.max(n.on + G, Math.min(next !== undefined ? next : END, b0 + (Math.floor((n.on - b0) / B + 1e-9) + 1) * B));
        }
        else if (next !== undefined && n.endRaw <= next + 1e-6 && next - n.endRaw <= 0.35 * (next - n.on) && !atBar(n.endRaw, n.on)) n.end = next;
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
      const dynOn = !kit && (inst.opts.dyn !== undefined || (score.autos || []).some((a) => a.inst === name && a.key === 'dyn'));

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
      // a cifra, em cima da primeira pauta com notas: o acorde de cada compasso, quando muda (o IV,V vira dois)
      if (!harmonyDone && !drum) {
        harmonyDone = true;
        let last = null;
        score.bars.forEach((bar, b) => {
          const names = (bar.chord || '').split(','), n = names.length;
          names.forEach((nm, i) => {
            const xml = harmonyXml(nm);
            if (!xml || nm === last) return;
            last = nm;
            dirs.push({ pos: M0[b] + Math.round((i * ML[b]) / n), first: true, xml: `<harmony placement="above">${xml}%OFF%${staves > 1 ? '<staff>1</staff>' : ''}</harmony>` });
          });
        });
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
          // o andamento que muda (rit., accel., o rubato, a fermata): a palavra, e um andamento escondido em cada
          // tempo, que o programa de partitura toca (cada tempo dura o mesmo que no Ferret)
          const b0 = secBar(s), SB = varM ? MB[b0] : BEAT, sLen = varM ? M0[Math.min(nBars - 1, b0 + s.bars - 1)] + ML[Math.min(nBars - 1, b0 + s.bars - 1)] - M0[b0] : s.bars * BAR;
          const per = (u) => { const sec = (ck.wall((u + SB) / D) - ck.wall(u / D)) * 240 / T0; return Math.round(SB / D * 4 * 60 / sec * 100) / 100; };
          const moving = a !== b || s.rubato || s.fermata;
          if (a !== cur || moving) dir(at, `<metronome><beat-unit>quarter</beat-unit><per-minute>${a}</per-minute></metronome>`, 'above', `<sound tempo="${moving ? per(at) : a}"/>`);
          if (moving) {
            if (a !== b) dir(at, `<words>${b < a ? 'rit.' : 'accel.'}</words>`, 'above');
            if (s.rubato) dir(at, '<words>rubato</words>', 'above');
            for (let u = at + SB; u < at + sLen - 1e-9; u += SB) {
              const q = per(u);
              dir(u, `<metronome print-object="no"><beat-unit>quarter</beat-unit><per-minute>${q}</per-minute></metronome>`, 'above', `<sound tempo="${q}"/>`);
            }
          }
          // depois de um rit. (do rubato, da fermata), o andamento da seção seguinte vai escrito de novo (a tempo)
          cur = moving ? null : b;
        }
        if (song.swing > 0.5 + 1e-9) {
          const first = Math.round(song.swing * 100), type = song.swingStep >= 1 / 8 - 1e-9 ? 'eighth' : '16th';
          // (o MuseScore 4.7.8 lê o swing ao contrário: põe a colcheia do contratempo em second/first do tempo. Medido
          // no MIDI que ele grava: 64:36 deu 0,56, 2:1 deu 0,50 (sem swing) e 100:64 deu 0,64. Escrito assim, ele toca o
          // swing do Ferret; outro programa lê 100:64 como um swing um pouco mais leve, de 61%)
          dir(0, '<words>Swing</words>', 'above', `<sound><swing><first>100</first><second>${first}</second><swing-type>${type}</swing-type></swing></sound>`);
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
      // a fórmula de compasso (com os grupos: 2+2+3 em cima)
      const timeXml = (m) => `<time><beats>${m.beats ? m.beats.join('+') : m.meter[0]}</beats><beat-type>${m.meter[1]}</beat-type></time>`;
      const sameTime = (x, y) => x.meter[0] === y.meter[0] && x.meter[1] === y.meter[1] && String(x.beats) === String(y.beats);
      for (let b = 0; b < nBars; b++) {
        const m0 = M0[b], m1 = m0 + ML[b], BARm = ML[b];
        W(`    <measure number="${b + 1}">`);
        const attrs = [];
        if (b === 0) {
          attrs.push(`<divisions>${D / 4}</divisions>`, keyXml(0), varM || song.beats ? timeXml(MS[0]) : `<time><beats>${song.meter[0]}</beats><beat-type>${song.meter[1]}</beat-type></time>`);
          if (staves > 1) attrs.push('<staves>2</staves>', clefXml('G', 1), clefXml('F', 2));
          else attrs.push(clefXml(clef));
          if (drum && !kit) attrs.push('<staff-details><staff-lines>1</staff-lines></staff-details>');
          if (tr) attrs.push(`<transpose><diatonic>${tr[0]}</diatonic><chromatic>${tr[1]}</chromatic>${tr[2] ? `<octave-change>${tr[2]}</octave-change>` : ''}</transpose>`);
        } else {
          if (!drum && keyAt[b] !== keyAt[b - 1] && keyAt[b].name !== keyAt[b - 1].name) attrs.push(keyXml(b));
          if (varM && !sameTime(MS[b], MS[b - 1])) attrs.push(timeXml(MS[b]));
        }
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
          if (!first) W(`      <backup><duration>${BARm}</duration></backup>`);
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
            flush(m0, BARm);
            W(`      <note${hidden ? ' print-object="no"' : ''}><rest measure="yes"/><duration>${BARm}</duration><voice>${v.voice}</voice>${staves > 1 ? `<staff>${v.staff}</staff>` : ''}</note>`);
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
              // o glissando da nota que se curva: chega no começo desta, sai do fim dela
              if (n.ge && startOfChord) nt += '<slide type="stop" number="1"/>';
              if (n.gs && endOfChord) nt += '<slide type="start" number="1" line-type="solid"/>';
              let head, nh = '', acc = '';
              if (kit) {
                const [st, oc, h] = kitPos(n.midi);
                head = `<unpitched><display-step>${st}</display-step><display-octave>${oc}</display-octave></unpitched>`;
                if (h) nh = `<notehead>${h}</notehead>`;
              } else if (drum) head = '<unpitched><display-step>E</display-step><display-octave>4</display-octave></unpitched>';
              else {
                const sp = spell(n.midi - shift, fifths, minor);
                head = `<pitch><step>${sp.step}</step>${sp.alter ? `<alter>${sp.alter}</alter>` : ''}<octave>${sp.octave}</octave></pitch>`;
                // o quarto de tom leva o sinal escrito (o MuseScore toca pelo alter e mostra pelo sinal)
                if (sp.alter % 1) acc = `<accidental>${{ '-0.5': 'quarter-flat', '0.5': 'quarter-sharp', '-1.5': 'three-quarters-flat', '1.5': 'three-quarters-sharp' }[String(sp.alter)]}</accidental>`;
              }
              W(`      <note>${j ? '<chord/>' : ''}${head}<duration>${f.len}</duration>${ties}${drum ? `<instrument id="${id}-I${kit ? n.midi + 1 : 1}"/>` : ''}${acc ? tail.replace(/(<\/type>(?:<dot\/>)?)/, '$1' + acc) : tail}${nh}${nt ? `<notations>${nt}</notations>` : ''}</note>`);
              if (startOfChord && f.first) noteCount++;
            });
          }
          flush(m1, 0);
        }
        // a barra dupla no fim de cada seção, e a final no fim da música
        const secEnd = score.sections.some((s) => secBar(s) + s.bars === b + 1);
        const fm = fermatas.has(b) ? '<fermata type="upright"/>' : '';
        if (b === nBars - 1) W(`      <barline location="right"><bar-style>light-heavy</bar-style>${fm}</barline>`);
        else if (secEnd) W(`      <barline location="right"><bar-style>light-light</bar-style>${fm}</barline>`);
        W('    </measure>');
      }
      W('  </part>');
      body.push(out.join('\n'));
      const instName = spec ? spec[0] : name;
      const program = drum ? null : F.midi.programOf(inst);
      // as peças da bateria numa pauta: uma por nota do General MIDI (a primeira peça com a nota dá o nome e o volume)
      const pieces = [];
      if (kit) for (const m of members) { const d = F.midi.drumNote(insts[m]); if (!pieces.some((p) => p.dn === d)) pieces.push({ dn: d, name: m, vol: insts[m].opts.vol ?? 0, pan: insts[m].opts.pan ?? 0 }); }
      list.push({ id, name, real, spec, drum, dn, program, instName, pieces: kit ? pieces : null, abbr: spec ? spec[1] : name.slice(0, 4) + '.', vol: inst.opts.vol ?? 0, pan: inst.opts.pan ?? 0,
        info: Object.assign({ name, instrument: instName, clef, notes: noteCount }, tr ? { transpose: tr } : {}, drum ? { drum: true } : {}, kit ? { kit: members } : {}, dynOn ? { dyn: true } : {}, bends ? { bends } : {}) });
    }

    // a lista das partes, com as chaves das famílias da orquestra
    const head = [];
    const fam = list.map((p) => (p.spec ? FAMILY(p.real) : null));
    let ch = 0;
    list.forEach((p, i) => {
      if (fam[i] && fam[i] !== fam[i - 1] && fam[i] === fam[i + 1]) head.push(`    <part-group type="start" number="1"><group-symbol>bracket</group-symbol></part-group>`);
      const volOf = (v) => Math.max(0, Math.min(100, Math.round(80 * Math.pow(10, v / 40)))), panOf = (v) => Math.round(90 * Math.max(-1, Math.min(1, v)));
      const vol = volOf(p.vol), pan = panOf(p.pan);
      if (p.pieces) {
        // a bateria numa pauta: um instrumento por peça (o som do Drumset vai no primeiro), todos no canal 10
        const si = p.pieces.map((q, k) => `<score-instrument id="${p.id}-I${q.dn + 1}"><instrument-name>${gmDrum(q.dn)}</instrument-name>${k === 0 ? `<instrument-sound>${p.spec[2]}</instrument-sound>` : ''}</score-instrument>`).join('');
        const mi = p.pieces.map((q) => `<midi-instrument id="${p.id}-I${q.dn + 1}"><midi-channel>10</midi-channel><midi-unpitched>${q.dn + 1}</midi-unpitched><volume>${volOf(q.vol)}</volume><pan>${panOf(q.pan)}</pan></midi-instrument>`).join('');
        head.push(`    <score-part id="${p.id}"><part-name>${esc(p.name)}</part-name><part-abbreviation>${esc(p.abbr)}</part-abbreviation>${si}${mi}</score-part>`);
      }
      const midi = p.pieces ? '' : p.drum
        ? `<midi-instrument id="${p.id}-I1"><midi-channel>10</midi-channel><midi-unpitched>${p.dn + 1}</midi-unpitched><volume>${vol}</volume><pan>${pan}</pan></midi-instrument>`
        : `<midi-instrument id="${p.id}-I1"><midi-channel>${[1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16][ch++ % 15]}</midi-channel><midi-program>${p.program + 1}</midi-program><volume>${vol}</volume><pan>${pan}</pan></midi-instrument>`;
      if (!p.pieces) head.push(`    <score-part id="${p.id}"><part-name>${esc(p.name)}</part-name><part-abbreviation>${esc(p.abbr)}</part-abbreviation><score-instrument id="${p.id}-I1"><instrument-name>${esc(p.instName)}</instrument-name>${p.spec ? `<instrument-sound>${p.spec[2]}</instrument-sound>` : ''}</score-instrument>${midi}</score-part>`);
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
