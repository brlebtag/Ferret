/* Ferret — o leitor: texto .ferret -> lista de notas no tempo (a "partitura").
   O tempo aqui é medido em semibreves (1 = um compasso de 4/4); quem converte para segundos é o render.
   Erros param a leitura (FerretError, com arquivo, linha e coluna); avisos vão para a lista warnings. */
(function (F) {
  'use strict';
  const T = F.theory;

  const INST_TYPES = ['pluck', 'bell', 'pad', 'bass', 'synth', 'fm', 'lead', 'keys', 'organ', 'strings', 'chip',
    'supersaw', 'wobble', 'reese', 'acid', 'sub',
    'violin', 'viola', 'cello', 'contrabass', 'violins', 'violas', 'cellos', 'basses',
    'piccolo', 'flute', 'oboe', 'clarinet', 'bassoon', 'horn', 'horns', 'trumpet', 'trumpets', 'trombone', 'trombones', 'tuba',
    'timpani', 'harp', 'celesta', 'glockenspiel', 'chimes',
    'guitar', 'nylon', 'steel', 'cavaco', 'banjo', 'mandolin', 'sitar', 'koto', 'shamisen', 'biwa', 'oud', 'kalimba',
    'piano', 'harpsichord', 'clavinet', 'marimba', 'vibraphone', 'xylophone', 'gamelan', 'gong', 'rin',
    'sax', 'accordion', 'bandoneon', 'harmonica', 'bagpipe', 'panflute', 'shakuhachi', 'shinobue', 'nohkan', 'hichiriki', 'sho', 'kokyu', 'vox',
    'kick', 'snare', 'clap', 'hat', 'tom', 'cymbal', 'shaker', 'perc', 'riser', 'bassdrum', 'cymbals', 'triangle',
    'surdo', 'zabumba', 'alfaia', 'tamborim', 'pandeiro', 'cuica', 'agogo', 'conga', 'bongo', 'cajon', 'djembe', 'tabla', 'darbuka', 'bodhran', 'taiko', 'shime', 'tsuzumi', 'kane', 'hyoshigi', 'kakegoe'];
  // a percussão do Brasil e do mundo (js/synth.js): cada uma tem dois toques, o X (o aberto, o grave, o do centro) e o x
  // (o abafado, o agudo, o da borda)
  const SKIN_TYPES = new Set(['surdo', 'zabumba', 'alfaia', 'tamborim', 'pandeiro', 'cuica', 'agogo', 'conga', 'bongo', 'cajon', 'djembe', 'tabla', 'darbuka', 'bodhran', 'taiko', 'shime', 'tsuzumi', 'kane', 'hyoshigi', 'kakegoe']);
  const DRUMS = new Set(['kick', 'snare', 'clap', 'hat', 'tom', 'cymbal', 'shaker', 'perc', 'riser', 'bassdrum', 'cymbals', 'triangle', ...SKIN_TYPES]);
  // as duas máquinas (synth e fm) e os nomes prontos feitos com elas: lead é um synth com as opções já escolhidas
  const BASE = { lead: 'synth', strings: 'synth', chip: 'synth', keys: 'fm', organ: 'fm',
    supersaw: 'synth', wobble: 'synth', reese: 'synth', acid: 'synth', sub: 'synth' };
  // a nota que se curva (3b>3): os timbres que não curvam (o metal e a corda que só se tocam e soam sozinhos)
  const NO_BEND = new Set(['bell', 'timpani', 'harp', 'celesta', 'glockenspiel', 'chimes', 'kalimba', 'accordion', 'bandoneon', 'bagpipe', 'sho',
    'piano', 'harpsichord', 'clavinet', 'marimba', 'vibraphone', 'xylophone', 'gamelan', 'gong', 'rin']);
  // as cordas beliscadas e a guitarra (o plano todos-os-estilos, etapa 7; o som, em js/synth.js)
  const PLUCKED = ['guitar', 'nylon', 'steel', 'cavaco', 'banjo', 'mandolin', 'sitar', 'koto', 'shamisen', 'biwa', 'oud', 'kalimba'];
  // os teclados (etapa 8): o piano, o cravo, o clavinete e os de barra (a marimba, o vibrafone, o xilofone, o
  // metalofone do gamelão e o gongo)
  const KEYBOARDS = ['piano', 'harpsichord', 'clavinet', 'marimba', 'vibraphone', 'xylophone', 'gamelan', 'gong', 'rin'];
  // a nota que se curva (3b>3, 5>6>5): onde ela está, em semitons acima da primeira, t segundos depois do começo.
  // A nota se divide em partes iguais, uma por trecho; cada trecho anda nos primeiros bend= segundos dele (sem o
  // bend=, num quarto da nota), numa curva suave, e segura a nota de chegada até o trecho seguinte
  function bendCurve(e, durSec) {
    const pts = [e.midi].concat(e.path), legs = pts.length - 1, seg = durSec / legs;
    const b = Math.max(1e-4, Math.min(seg, e.bend !== undefined ? e.bend : durSec / 4));
    return (t) => {
      const i = Math.max(0, Math.min(legs - 1, Math.floor(t / seg)));
      const x = Math.max(0, Math.min(1, (t - i * seg) / b));
      return pts[i] - pts[0] + (pts[i + 1] - pts[i]) * (0.5 - 0.5 * Math.cos(Math.PI * x));
    };
  }
  // a música longa: o aviso (acima de 30 min) e o limite do WAV (o tamanho é um número de 32 bits: até 6 h 12 min e
  // uns segundos de som em 48 kHz, 16 bits, estéreo; a sobra fica para a cauda)
  const LONG_SEC = 30 * 60, WAV_SEC = 6 * 3600 + 12 * 60;
  // a duração de uma música longa, em palavras: 45 s, 31 min, 1 h 23 min, 111 horas
  function longDur(sec) {
    const m = Math.round(sec / 60), h = Math.floor(m / 60);
    return sec < 90 ? `${Math.round(sec)} s` : m < 60 ? `${m} min` : h >= 10 ? `${Math.round(sec / 3600)} horas` : m % 60 ? `${h} h ${m % 60} min` : `${h} h`;
  }
  const SYNTH_OPTS = ['wave', 'voices', 'detune', 'width', 'duty', 'attack', 'decay', 'sustain', 'release', 'cut', 'res', 'env', 'glide', 'vibrato'];
  const FM_OPTS = ['ratio', 'index', 'attack', 'decay', 'sustain', 'release', 'vibrato'];
  const INST_OPTS = {
    common: ['vol', 'pan', 'reverb', 'dyn', 'art', 'midi', 'voice', 'lfo', 'chop', 'sound', 'role'],
    pluck: ['decay', 'bright'],
    bell: ['decay', 'bright'],
    pad: ['voices', 'detune', 'attack', 'release', 'cut', 'res', 'width'],
    bass: ['cut', 'res', 'env', 'attack', 'release', 'sub', 'drive'],
    synth: SYNTH_OPTS, lead: SYNTH_OPTS, strings: SYNTH_OPTS, chip: SYNTH_OPTS,
    supersaw: SYNTH_OPTS, wobble: SYNTH_OPTS, reese: SYNTH_OPTS, acid: SYNTH_OPTS, sub: SYNTH_OPTS,
    fm: FM_OPTS, keys: FM_OPTS, organ: FM_OPTS,
    kick: ['tune', 'decay'],
    snare: ['tune', 'decay', 'tone'],
    clap: ['decay', 'tone'],
    hat: ['decay', 'tone'],
    tom: ['tune', 'decay', 'tone'],
    cymbal: ['decay', 'tone'],
    shaker: ['decay', 'tone'],
    perc: ['tune', 'decay', 'tone'],
    riser: ['tone'],
  };
  for (const t of SKIN_TYPES) INST_OPTS[t] = ['tune', 'decay', 'tone'];
  INST_OPTS.cuica = ['tune']; // (a cuíca soa o tamanho da nota escrita)
  // os timbres da orquestra (js/synth.js): as cordas com arco (bowed), os metais (brass) e as madeiras (wood). O
  // plural é o naipe; o singular, o solista. Cada nome traz quantos músicos tocam (players=), o lugar no palco (pan= e
  // reverb=, que a linha pode mudar), o vibrato, o attack e o release de partida e, no MIDI e no --check, o
  // instrumento de verdade (o próprio nome). Nas cordas, o tamanho do corpo (a escala das ressonâncias da madeira);
  // nos sopros, quantos segundos o músico toca sem respirar (breath)
  const S = (body, players, pan) => ({ family: 'bowed', body, players, pan, reverb: 0.35, vibrato: 0.13, attack: 0.09, release: 0.3 });
  const W = (family, players, pan, reverb, vibrato, attack, release, breath) => ({ family, players, pan, reverb, vibrato, attack, release, breath });
  const ORCH = {
    violin: S(1, 1, -0.4), viola: S(0.85, 1, 0.1), cello: S(0.45, 1, 0.35), contrabass: S(0.3, 1, 0.5),
    violins: S(1, 6, -0.4), violas: S(0.85, 4, 0.1), cellos: S(0.45, 4, 0.35), basses: S(0.3, 3, 0.5),
    piccolo: W('wood', 1, -0.2, 0.4, 0.1, 0.05, 0.1, 10), flute: W('wood', 1, -0.15, 0.4, 0.12, 0.06, 0.1, 10),
    oboe: W('wood', 1, 0.1, 0.4, 0.1, 0.04, 0.08, 15), clarinet: W('wood', 1, -0.1, 0.4, 0, 0.04, 0.08, 12),
    bassoon: W('wood', 1, 0.15, 0.4, 0.08, 0.04, 0.08, 12),
    horn: W('brass', 1, -0.45, 0.5, 0, 0.07, 0.12, 12), horns: W('brass', 4, -0.45, 0.5, 0, 0.07, 0.12, 12),
    trumpet: W('brass', 1, 0.25, 0.45, 0, 0.035, 0.12, 12), trumpets: W('brass', 3, 0.25, 0.45, 0, 0.035, 0.12, 12),
    trombone: W('brass', 1, 0.4, 0.45, 0, 0.05, 0.12, 10), trombones: W('brass', 3, 0.4, 0.45, 0, 0.05, 0.12, 10),
    tuba: W('brass', 1, 0.5, 0.45, 0, 0.07, 0.12, 8),
    // os sopros populares e a palheta livre (o plano todos-os-estilos, etapa 9). A sanfona, o bandoneón e a gaita de
    // foles não respiram (o fole, o saco): sem o aviso do fôlego
    sax: W('wood', 1, 0.2, 0.35, 0.12, 0.03, 0.1, 12), accordion: W('wood', 1, -0.15, 0.3, 0, 0.04, 0.08, 0),
    bandoneon: W('wood', 1, -0.15, 0.35, 0, 0.05, 0.1, 0), harmonica: W('wood', 1, 0.1, 0.3, 0.1, 0.02, 0.06, 15),
    bagpipe: W('wood', 1, 0, 0.4, 0, 0.02, 0.05, 0), panflute: W('wood', 1, 0, 0.45, 0.03, 0.04, 0.12, 8),
    shakuhachi: W('wood', 1, 0, 0.5, 0.15, 0.08, 0.15, 10),
    // os do Japão (o plano os-instrumentos-do-japao). O sho soa soprando e puxando o ar: não respira. O kokyu é um
    // shamisen com arco: o corpo dele é a pele, e não a madeira (js/synth.js, bodyFilter)
    shinobue: W('wood', 1, 0, 0.45, 0.1, 0.04, 0.1, 10), nohkan: W('wood', 1, 0, 0.5, 0.08, 0.05, 0.12, 8),
    hichiriki: W('wood', 1, 0.1, 0.45, 0.12, 0.06, 0.1, 8), sho: W('wood', 1, -0.1, 0.5, 0, 0.35, 0.5, 0),
    kokyu: Object.assign(S(1, 1, 0.1), { vibrato: 0.18, hide: true }),
  };
  // a percussão da orquestra e a harpa: o lugar no palco. As de nota (o tímpano, a harpa, a celesta, o glockenspiel e
  // os sinos) tocam em qualquer linha; o bumbo, os pratos e o triângulo são da bateria (só no pattern)
  const PERC = {
    timpani: { pan: 0.2, reverb: 0.5 }, harp: { pan: -0.55, reverb: 0.4 }, celesta: { pan: 0.35, reverb: 0.45 },
    glockenspiel: { pan: 0.3, reverb: 0.45 }, chimes: { pan: 0.25, reverb: 0.5 },
    bassdrum: { pan: 0.1, reverb: 0.5 }, cymbals: { pan: 0.15, reverb: 0.5 }, triangle: { pan: 0.3, reverb: 0.5 },
  };
  // o lugar no palco de cada nome da orquestra: o pan= e o reverb= que valem sem escrever
  const STAGE = Object.assign({}, ORCH, PERC);
  // os timbres em que a força (dyn=) é do músico, dentro da voz: o brilho e o volume (a mistura não aplica de novo)
  const VOICE_DYN = new Set([...Object.keys(ORCH), 'timpani']);
  // o jeito de tocar que muda o som de cada um (o tremolo, o pizz, o mute); nos outros nomes da orquestra, ele não muda
  // nada, e o Ferret avisa. Nos timbres de sempre (o pad, o pluck), ele vale no MIDI
  const ART_SOUND = { bowed: ['tremolo', 'pizz', 'mute'], brass: ['tremolo', 'mute'], wood: ['tremolo'], timpani: ['tremolo'], harp: [], celesta: [], glockenspiel: [], chimes: [] };
  const ART_WHAT = { tremolo: 'o tremolo (o arco que treme, o frulato, o rufo do tímpano)', pizz: 'o pizz (a corda beliscada)', mute: 'a surdina (mute)' };
  function artMiss(type, art, name) {
    const fam = ORCH[type] ? ORCH[type].family : PERC[type] ? type : null, ok = ART_SOUND[fam];
    if (!ok || !ART_WHAT[art] || ok.includes(art)) return null;
    if (art === 'pizz') return `o pizz é das cordas: ${name} (${type}) não belisca, e o art=pizz não muda nada nele`;
    if (art === 'mute' && fam === 'wood') return `a surdina (mute) é das cordas e dos metais: ${name} (${type}) não tem, e o art=mute não muda nada nele`;
    return `${ART_WHAT[art]} não muda o som de ${name} (${type}): ele vale nas cordas, nos sopros${art === 'tremolo' ? ' e no tímpano' : ''}`;
  }
  for (const t in ORCH) INST_OPTS[t] = ['players', 'vibrato', 'attack', 'release', 'bright'];
  INST_OPTS.accordion = INST_OPTS.accordion.concat('musette');
  INST_OPTS.shakuhachi = INST_OPTS.shakuhachi.concat('muraiki');
  // a voz sem letra (o plano todos-os-estilos, etapa 10): o coro que canta uma vogal (vowel=, de a até u)
  INST_OPTS.vox = ['players', 'vowel', 'vibrato', 'attack', 'release', 'bright'];
  const VOWELS = ['a', 'e', 'i', 'o', 'u'];
  // a vogal: a letra ou o número de 0 (a) a 4 (u); o número com vírgula fica entre duas (1.5: entre o e e o i)
  const vowelValue = (s) => { const i = VOWELS.indexOf(String(s)); const n = i >= 0 ? i : /^\d*\.?\d+$/.test(String(s)) ? Number(s) : NaN; return n >= 0 && n <= 4 ? n : NaN; };
  const vowelErr = (v) => `vowel=${v}: a vogal é a, e, i, o ou u (ou um número de 0 a 4: 1.5 fica entre o e e o i); numa seção, vowel=a>o vai de uma à outra ao longo dela`;
  for (const t of ['timpani', 'harp', 'celesta', 'glockenspiel', 'chimes']) INST_OPTS[t] = ['decay', 'bright'];
  Object.assign(INST_OPTS, { bassdrum: ['tune', 'decay'], cymbals: ['decay', 'tone'], triangle: ['decay', 'tone'] });
  for (const t of PLUCKED) INST_OPTS[t] = ['decay', 'bright'];
  INST_OPTS.guitar = ['decay', 'bright', 'drive'];
  INST_OPTS.sitar = ['decay', 'bright', 'buzz'];
  INST_OPTS.shamisen = INST_OPTS.biwa = ['decay', 'bright', 'tone', 'buzz'];
  for (const t of KEYBOARDS) INST_OPTS[t] = ['decay', 'bright'];
  INST_OPTS.piano = ['decay', 'bright', 'pedal'];
  INST_OPTS.vibraphone = ['decay', 'bright', 'motor'];
  // a faixa em que cada timbre soa bem (MIDI); fora dela o --check avisa
  const RANGE = { bass: [24, 60], pad: [36, 96], pluck: [36, 96], bell: [55, 108],
    synth: [24, 108], fm: [24, 108], lead: [48, 96], keys: [36, 96], organ: [36, 96], strings: [36, 96], chip: [36, 108],
    supersaw: [36, 96], wobble: [24, 60], reese: [24, 60], acid: [28, 72], sub: [21, 55] };
  // o wave= é a única opção de palavra: uma onda, ou duas juntas (wave=saw+square)
  const WAVES = ['saw', 'square', 'triangle', 'sine', 'noise'];
  const waveOk = (v) => String(v).split('+').every((w) => WAVES.includes(w));
  // a mesa de efeitos: vale em todo instrumento, na linha do inst. Numa seção, só o echo.mix= (um botão da mistura),
  // o drive= e o crush= (nota a nota); o resto vale o instrumento inteiro
  const FX_OPTS = ['echo', 'echo.mix', 'echo.feedback', 'duck', 'duck.amount', 'chorus', 'crush', 'drive'];
  const FX_SECTION = ['echo.mix', 'drive', 'crush'];
  // o tamanho do eco: uma duração da música (1/8), pontuada (1/8., uma vez e meia) ou de tercina (1/8t, dois terços)
  function noteLen(s) {
    const m = /^(\d+)\/(\d+)(\.|t)?$/.exec(String(s));
    if (!m || !Number(m[2])) return NaN;
    return (Number(m[1]) / Number(m[2])) * (m[3] === '.' ? 1.5 : m[3] === 't' ? 2 / 3 : 1);
  }
  // as faixas das opções da mesa (o que passa delas é erro)
  const FX_RANGE = { 'echo.mix': [0, 1, 'a parte do som que vai para o eco'], 'echo.feedback': [0, 0.9, 'o quanto cada volta do eco volta de novo'],
    'duck.amount': [0, 1, 'o quanto o volume abaixa'], chorus: [0, 1, 'o chorus'], crush: [2, 16, 'o crush, em bits,'], drive: [0, 10, 'o drive'] };
  // a força do músico (dyn=): os nomes da partitura, de ppp a fff, ou um número de 0 a 1. O mf (0.625) é o volume
  // de sempre; cada degrau muda uns 4 dB no som e 16 na força do MIDI (como o MuseScore toca o p e o f)
  const DYN = { ppp: 0.125, pp: 0.25, p: 0.375, mp: 0.5, mf: 0.625, f: 0.75, ff: 0.875, fff: 1 };
  const DYN_MF = DYN.mf;
  function dynValue(s) {
    const w = String(s);
    if (Object.prototype.hasOwnProperty.call(DYN, w)) return DYN[w];
    const v = /^\d*\.?\d+$/.test(w) ? Number(w) : NaN;
    return v >= 0 && v <= 1 ? v : NaN;
  }
  // o nome de uma força (0.25: pp), ou o número, quando ela fica entre dois nomes
  function dynName(v) {
    for (const k in DYN) if (Math.abs(DYN[k] - v) < 1e-9) return k;
    return String(+Number(v).toFixed(3));
  }
  // o volume que a força dá aos timbres de hoje, em dB (o mf é 0)
  const dynDb = (v) => 32 * (v - DYN_MF);
  // os jeitos de tocar (art=): o staccato, o marcato e o legato mudam as notas; os outros valem no MIDI (e nos
  // timbres da orquestra, quando eles chegarem)
  const ARTS = ['legato', 'staccato', 'marcato', 'tremolo', 'pizz', 'mute'];
  // os instrumentos de verdade do midi=: o número do General MIDI (contado do 0), a faixa (a nota que soa) e o nome
  // em português (para os avisos). O plural é o naipe: no MIDI é uma trilha só, e o dos violinos é o 48, que o
  // MuseScore abre como "Violins (section)". A bateria (canal 10) leva a nota da peça
  const MIDI_INST = {
    violin: [40, 55, 100, 'o violino'], viola: [41, 48, 88, 'a viola'], cello: [42, 36, 81, 'o celo'], contrabass: [43, 28, 67, 'o contrabaixo'],
    violins: [48, 55, 100, 'os violinos'], violas: [41, 48, 88, 'as violas'], cellos: [42, 36, 81, 'os celos'], basses: [43, 28, 67, 'os contrabaixos'],
    harp: [46, 24, 103, 'a harpa'],
    piccolo: [72, 74, 108, 'o flautim'], flute: [73, 60, 96, 'a flauta'], oboe: [68, 58, 91, 'o oboé'], clarinet: [71, 50, 94, 'o clarinete'], bassoon: [70, 34, 75, 'o fagote'],
    horn: [60, 35, 77, 'a trompa'], horns: [60, 35, 77, 'as trompas'], trumpet: [56, 52, 84, 'o trompete'], trumpets: [56, 52, 84, 'os trompetes'],
    trombone: [57, 40, 74, 'o trombone'], trombones: [57, 40, 74, 'os trombones'], tuba: [58, 26, 65, 'a tuba'],
    timpani: [47, 38, 60, 'o tímpano'], celesta: [8, 60, 108, 'a celesta'], glockenspiel: [9, 79, 108, 'o glockenspiel'], chimes: [14, 60, 77, 'os sinos'],
  };
  // os instrumentos dos Muse Sounds (o plano todos-os-estilos, etapa 2): no Ferret, o som é o do timbre escrito; na
  // partitura, o MuseScore toca o instrumento de verdade. [programa do General MIDI (0 a 127), a faixa, o nome]
  const ORCH_MIDI = Object.keys(MIDI_INST);
  Object.assign(MIDI_INST, {
    piano: [0, 21, 108, 'o piano'], upright: [0, 21, 108, 'o piano de armário'], harpsichord: [6, 29, 89, 'o cravo'],
    wurly: [4, 33, 96, 'o piano elétrico'], hammond: [16, 36, 96, 'o órgão Hammond'],
    guitar: [27, 40, 86, 'a guitarra'], nylon: [24, 40, 83, 'o violão de náilon'], steel: [25, 40, 83, 'o violão de aço'], ebass: [33, 28, 67, 'o baixo elétrico'],
    sax: [65, 49, 80, 'o sax alto'], choir: [52, 40, 81, 'o coro'],
    marimba: [12, 45, 96, 'a marimba'], vibraphone: [11, 53, 89, 'o vibrafone'], xylophone: [13, 65, 108, 'o xilofone'],
    englishhorn: [69, 52, 81, 'o corne inglês'], bassclarinet: [71, 37, 75, 'o clarone'],
  });
  // os instrumentos que os Muse Sounds não têm, e que o Ferret calcula (o timbre com o mesmo nome)
  const OTHER_MIDI = {
    cavaco: [24, 62, 93, 'o cavaquinho'], banjo: [105, 48, 88, 'o banjo'], mandolin: [25, 55, 91, 'o bandolim'], sitar: [104, 48, 84, 'o sitar'],
    koto: [107, 55, 89, 'o koto'], shamisen: [106, 48, 84, 'o shamisen'], oud: [24, 40, 77, 'o oud'], kalimba: [108, 60, 88, 'a kalimba'],
    clavinet: [7, 29, 89, 'o clavinete'], gamelan: [11, 55, 88, 'o metalofone do gamelão'], gong: [14, 36, 72, 'o gongo'], rin: [14, 60, 96, 'o rin'],
    sax: [65, 36, 87, 'o sax'], accordion: [21, 41, 93, 'a sanfona'], bandoneon: [23, 36, 91, 'o bandoneón'], harmonica: [22, 60, 96, 'a gaita'],
    bagpipe: [109, 45, 81, 'a gaita de foles'], vox: [52, 36, 84, 'o coro'], panflute: [75, 60, 96, 'a flauta de pã'], shakuhachi: [77, 62, 88, 'o shakuhachi'],
    shinobue: [72, 69, 98, 'o shinobue'], nohkan: [72, 72, 98, 'o nohkan'], hichiriki: [111, 67, 81, 'o hichiriki'], sho: [20, 69, 90, 'o sho'],
    biwa: [106, 40, 76, 'a biwa'], kokyu: [110, 57, 88, 'o kokyu'],
  };
  const MUSE_NAMES = Object.keys(MIDI_INST).filter((x) => !ORCH_MIDI.includes(x));
  Object.assign(MIDI_INST, OTHER_MIDI);
  // o naipe (voice=) do sax e do coro: o programa, a faixa e o nome de cada um. O sax sem voice= é o alto; o coro
  // pede o naipe (o MuseScore não tem o coro inteiro numa pauta: ele escolhe um naipe sozinho)
  const VOICES = {
    sax: { soprano: [64, 56, 87, 'o sax soprano'], alto: [65, 49, 80, 'o sax alto'], tenor: [66, 44, 75, 'o sax tenor'], baritone: [67, 36, 68, 'o sax barítono'] },
    choir: { soprano: [52, 60, 81, 'as sopranos'], alto: [52, 53, 77, 'as contraltos'], tenor: [52, 48, 69, 'os tenores'], bass: [52, 40, 64, 'os baixos do coro'],
      women: [52, 53, 81, 'as vozes femininas'], men: [52, 40, 69, 'as vozes masculinas'] },
  };
  const VOICE_DEFAULT = { sax: 'alto' };
  // o instrumento de verdade de um inst: o do midi= com nome (com o naipe), ou o do tipo da orquestra. null: nenhum
  function realInst(inst) {
    // (o timbre que tem naipe, como o sax, usa o voice= também sem o midi=)
    const m = inst.opts.midi !== undefined ? inst.opts.midi : VOICES[inst.type] ? inst.type : undefined;
    if (VOICES[m]) return VOICES[m][inst.opts.voice || VOICE_DEFAULT[m]] || null;
    return MIDI_INST[m] || (m === undefined ? MIDI_INST[inst.type] : null) || null;
  }
  // a faixa de um instrumento: a do instrumento de verdade (o nome no midi=, ou o número do mesmo programa), ou a boa do timbre
  function rangeOf(inst) {
    const m = inst.opts.midi;
    // (o número do General MIDI vale a faixa de um instrumento da orquestra com o mesmo programa)
    const mi = realInst(inst) || (/^\d+$/.test(String(m)) ? ORCH_MIDI.map((k) => MIDI_INST[k]).find((x) => x[0] === Number(m) - 1) : null);
    return mi ? [mi[1], mi[2]] : RANGE[inst.type];
  }
  for (const t in ORCH) RANGE[t] = MIDI_INST[t].slice(1, 3);
  for (const t of ['timpani', 'harp', 'celesta', 'glockenspiel', 'chimes', ...PLUCKED, ...KEYBOARDS, 'vox']) RANGE[t] = MIDI_INST[t].slice(1, 3);
  const MIDI_DRUM = { bassdrum: [35, 'o bumbo da orquestra'], cymbals: [49, 'os pratos'], triangle: [81, 'o triângulo'] };
  const ORCH_DRUMS = Object.keys(MIDI_DRUM);
  // a percussão dos Muse Sounds: cada uma é um instrumento na partitura (e a nota dela no canal 10 do MIDI)
  const PERC_MUSE = {
    conga: [63, 'a conga'], bongo: [60, 'o bongô'], timbales: [65, 'os timbales'], cuica: [79, 'a cuíca'], claves: [75, 'as claves'],
    guiro: [73, 'o güiro'], maracas: [70, 'as maracas'], cabasa: [69, 'a cabaça'], tambourine: [54, 'a pandeirola'], castanets: [85, 'as castanholas'],
    cowbell: [56, 'o cowbell'], woodblock: [76, 'o bloco de madeira'], taiko: [87, 'o taiko'], tamtam: [52, 'o tam-tam'],
  };
  // as peças da bateria que o timbre não escolhe sozinho: elas vão na pauta da bateria (o grupo), e o timbre de
  // cada uma é o do exemplo do erro
  const KIT_MIDI = { ride: [51, 'o prato de condução', 'cymbal'], rim: [37, 'o aro da caixa', 'snare'] };
  // a percussão do Brasil e do mundo que os Muse Sounds não têm (a conga, o bongô, a cuíca e o taiko são de lá): o
  // nome dela no midi= e a nota no MIDI
  const WORLD = { surdo: [87, 'o surdo'], zabumba: [35, 'a zabumba'], alfaia: [43, 'a alfaia'], tamborim: [76, 'o tamborim'],
    pandeiro: [54, 'o pandeiro'], agogo: [68, 'o agogô'], cajon: [36, 'o cajón'], djembe: [64, 'o djembê'], tabla: [45, 'a tabla'],
    darbuka: [47, 'a darbuka'], bodhran: [41, 'o bodhrán'],
    shime: [60, 'o shime'], tsuzumi: [63, 'o tsuzumi'], kane: [81, 'o kane'], hyoshigi: [75, 'o hyoshigi'] };
  Object.assign(MIDI_DRUM, PERC_MUSE, KIT_MIDI, WORLD);
  // os dois toques no MIDI (o X e o x): a nota do General MIDI de cada um (o surdo, a do General MIDI 2)
  const STROKES = { surdo: [87, 86], zabumba: [35, 37], alfaia: [43, 43], tamborim: [76, 76], pandeiro: [54, 54], cuica: [79, 78],
    agogo: [68, 67], conga: [63, 62], bongo: [61, 60], cajon: [36, 40], djembe: [64, 64], tabla: [45, 48], darbuka: [47, 50],
    bodhran: [41, 41], taiko: [87, 37],
    shime: [60, 61], tsuzumi: [63, 62], kane: [81, 80], hyoshigi: [75, 75] }; // (o kakegoe, o grito, não tem nota)
  // as opções do timbre numa seção: as da mistura mudam como um botão girando; as do filtro andam dentro da nota.
  // A força (dyn=) também é da mistura, nos timbres de hoje: ela muda o volume
  const MIX_KEYS = ['vol', 'pan', 'reverb', 'echo.mix', 'dyn'];
  const RAMP_KEYS = ['cut', 'res', 'vowel'];
  // o valor de uma opção que vai de a até b, em x (de 0 a 1): a frequência anda por igual em notas (cut, tune)
  function autoValue(au, x) {
    // o balanço (cut=300~2400@1/8) segue o relógio da música, também depois do fim da seção (a cauda)
    if (au.lfo) return lfoValue(au.lfo, au.t0 + x * (au.t1 - au.t0));
    x = Math.max(0, Math.min(1, x));
    if (au.a === au.b) return au.a;
    if (au.key === 'voices' || au.key === 'players') return Math.round(au.a + (au.b - au.a) * x);
    return /^(cut|tune)$/.test(au.key) ? au.a * Math.pow(au.b / au.a, x) : au.a + (au.b - au.a) * x;
  }
  // o valor de uma opção de um instrumento no tempo t (no relógio da música): a da seção em que t está, ou a do inst
  function optAt(score, name, key, t) {
    for (const a of score.autos || []) if (a.inst === name && a.key === key && t >= a.t0 - 1e-9 && t < a.t1 - 1e-9) return autoValue(a, (t - a.t0) / (a.t1 - a.t0));
    return score.insts[name].opts[key];
  }
  // ---------- o som que balança: o LFO e o recorte ----------
  // O balanço: a opção vai e volta entre a e b, uma volta a cada tempo, no relógio da música (a fase 0 no começo dela):
  // cut=300~2400@1/8. Numa seção, o tempo pode andar (@1/8>1/32: as voltas aceleram ao longo dela).
  // Vale nas opções que já mudam aos poucos: o filtro (dentro da nota) e o volume e o pan (na mistura)
  const LFO_KEYS = ['cut', 'res', 'vol', 'pan', 'echo.mix'];
  // o jeito da onda (lfo=): sine começa em a e chega em b no meio da volta; tri sobe e desce reto; square fica
  // metade em a e metade em b; saw sobe de a até b; down desce de b até a; random sorteia um valor a cada volta
  const LFO_SHAPES = ['sine', 'tri', 'square', 'saw', 'down', 'random'];
  // os nomes prontos que já balançam: o wobble é o baixo com o filtro indo e voltando a cada colcheia
  const LFO_PRESET = { wobble: { cut: '250~2400@1/8' } };
  function parseLfo(s) {
    const m = /^(-?\d*\.?\d+)~(-?\d*\.?\d+)@([^>]+)(?:>(.+))?$/.exec(String(s));
    if (!m) return null;
    const a = Number(m[1]), b = Number(m[2]), p0 = noteLen(m[3]), p1 = m[4] !== undefined ? noteLen(m[4]) : p0;
    if (![a, b, p0, p1].every(Number.isFinite) || !(p0 >= 1 / 64 && p0 <= 16) || !(p1 >= 1 / 64 && p1 <= 16)) return null;
    return { a, b, p0, p1, text: String(s) };
  }
  // a fase do balanço em voltas, no tempo t (semibreves). Com o tempo que anda (p0 > p1), as voltas aceleram por igual
  // em oitavas (como o cut= de uma seção), a partir da fase do começo da seção no relógio da música
  function lfoPhase(L, t) {
    if (L.mu) t = L.mu(t); // o relógio volta ao tempo escrito (a seção com tempo=140>110)
    if (L.p0 === L.p1 || L.t1 === undefined) return t / L.p0;
    const len = L.t1 - L.t0, u = Math.max(0, Math.min(len, t - L.t0)), f0 = 1 / L.p0, r = L.p0 / L.p1;
    const w = Math.abs(r - 1) < 1e-12 ? f0 * u : (f0 * len / Math.log(r)) * (Math.pow(r, u / len) - 1);
    return L.t0 / L.p0 + w + (t - L.t0 - u) / L.p1;
  }
  function lfoPeriod(L, t) {
    if (L.mu) t = L.mu(t);
    if (L.p0 === L.p1 || L.t1 === undefined) return L.p0;
    const x = Math.max(0, Math.min(1, (t - L.t0) / (L.t1 - L.t0)));
    return L.p0 * Math.pow(L.p1 / L.p0, x);
  }
  // o valor do balanço no tempo t. As voltas que saltam (o square, a volta do saw, o random) passam de um valor ao
  // outro em uns 4 ms (L.spw: segundos por semibreve), sem estalo
  function lfoValue(L, t) {
    const ph = lfoPhase(L, t), cyc = Math.floor(ph + 1e-9), x = Math.max(0, ph - cyc);
    const e = L.spw ? Math.max(0.002, Math.min(0.25, 0.004 / (lfoPeriod(L, t) * L.spw))) : 0.02;
    const rnd = (c) => mulberry32(hash(`${L.seed || ''}|${c}`))();
    let w;
    switch (L.shape) {
      case 'tri': w = x < 0.5 ? 2 * x : 2 - 2 * x; break;
      case 'square': w = x < 0.5 - e ? 0 : x < 0.5 ? (x - 0.5 + e) / e : x < 1 - e ? 1 : (1 - x) / e; break;
      case 'saw': w = x < 1 - e ? x / (1 - e) : (1 - x) / e; break;
      case 'down': w = x < 1 - e ? 1 - x / (1 - e) : 1 - (1 - x) / e; break;
      case 'random': { const v = rnd(cyc); w = x < e ? rnd(cyc - 1) + (v - rnd(cyc - 1)) * (x / e) : v; break; }
      default: w = 0.5 - 0.5 * Math.cos(2 * Math.PI * x);
    }
    return L.key === 'cut' && L.a > 0 && L.b > 0 ? L.a * Math.pow(L.b / L.a, w) : L.a + (L.b - L.a) * w;
  }
  // O recorte (chop=): x abre o som, . fecha, um passo por letra, e o compasso se divide pelo número de passos
  // (16 letras no 4/4: semicolcheias). x? abre metade das vezes, sorteado a cada passo pelo seed=. Devolve a lista
  // de passos (1 aberto, 0 fechado, 0.5 sorteado), ou null
  function parseChop(s) {
    const out = [];
    for (const c of String(s)) {
      if (c === 'x' || c === 'X') out.push(1);
      else if (c === '.') out.push(0);
      else if (c === '?' && out.length && out[out.length - 1] === 1) out[out.length - 1] = 0.5;
      else return null;
    }
    return out.length >= 1 && out.length <= 64 ? out : null;
  }
  // o passo do recorte cai numa batida? Cada passo dura uma nota inteira, de colcheia, de tercina…: 1/16, 1/12
  function chopFits(n, barWn) {
    const inv = n / barWn;
    if (Math.abs(inv - Math.round(inv)) > 1e-9) return false;
    let k = Math.round(inv);
    if (k % 3 === 0) k /= 3;
    return (k & (k - 1)) === 0;
  }

  // os efeitos (sfx): as ondas e as opções
  const SFX_WAVES = ['square', 'saw', 'sine', 'triangle', 'noise'];
  const SFX_OPTS = ['pitch', 'time', 'attack', 'cut', 'res', 'duty', 'vol', 'variations', 'vary'];

  class FerretError extends Error {
    constructor(file, line, col, msg) {
      super(`${file}:${line}:${col} erro: ${msg}`);
      this.file = file; this.line = line; this.col = col; this.text = msg;
    }
  }

  // ---------- pedacinhos ----------
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hash(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  // # só é comentário no começo ou depois de um espaço (o 7# é sustenido), e fora das aspas. O grau de acorde com
  // sustenido (#iv, #IV°, #ii7, #iv°/5, #iv°,V) também não: ele é o acorde, como os músicos escrevem
  const SHARP_DEG = /^#(vii|iii|vi|iv|ii|v|i)(°|o|\+|ø)?(maj7|sus2|sus4|add9|7b9|7#9|7b5|11|13|7|9|6)?(\/(?:[A-G][#b]?|[b#]?[1-7]))?(,\S*)?$/i;
  function stripComment(line) {
    let q = false;
    for (let i = 0; i < line.length; i++) {
      if (line[i] === '"') q = !q;
      else if (!q && line[i] === '#' && (i === 0 || /\s/.test(line[i - 1])) && !(i > 0 && SHARP_DEG.test(line.slice(i).split(/\s/)[0]))) return line.slice(0, i);
    }
    return line;
  }
  // as palavras da linha; um texto entre aspas ("a harpa some", answer="não, some no 11") é uma palavra só.
  // open: as aspas abriram e não fecharam
  function words(line) {
    const out = [];
    let i = 0;
    while (i < line.length) {
      if (/\s/.test(line[i])) { i++; continue; }
      const start = i;
      let q = false;
      while (i < line.length && (q || !/\s/.test(line[i]))) { if (line[i] === '"') q = !q; i++; }
      const x = { w: line.slice(start, i), col: start + 1 };
      if (q) x.open = true;
      out.push(x);
    }
    return out;
  }
  const unquote = (s) => (s.length >= 2 && s[0] === '"' && s[s.length - 1] === '"' ? s.slice(1, -1) : s);
  // um texto pronto para ir entre aspas: sem aspas dentro e numa linha só
  const quote = (s) => `"${String(s).replace(/"/g, "'").replace(/\s*[\r\n]+\s*/g, ' ').trim()}"`;

  // ---------- os jeitos de tocar (art=) ----------
  // O staccato toca metade da nota; o marcato acentua (a força sobe um terço, até 1) e solta um pouco (três quartos);
  // o legato tira o respiro entre uma nota e a próxima da mesma linha: a nota vai até a seguinte começar. Uma pausa
  // escrita fica: só liga quando o respiro é menos da metade do tempo até a nota seguinte. As notas ligadas guardam
  // e.tie = true (o MIDI encosta uma na outra)
  function applyArt(events) {
    const groups = new Map();
    for (const e of events) {
      if (e.art === 'staccato') e.dur *= 0.5;
      else if (e.art === 'marcato') { e.dur *= 0.75; e.vel = Math.min(1, e.vel * 4 / 3); }
      else if (e.art === 'legato' && e.midi !== null) {
        const k = `${e.inst}|${e.line}|${e.play || 0}`;
        if (!groups.has(k)) groups.set(k, []);
        groups.get(k).push(e);
      }
    }
    for (const list of groups.values()) {
      const onsets = [...new Set(list.map((e) => e.t))].sort((a, b) => a - b);
      for (const e of list) {
        const i = onsets.findIndex((t) => t > e.t + 1e-9);
        if (i < 0) continue;
        const next = onsets[i], gap = next - (e.t + e.dur);
        if (gap > -1e-9 && gap < 0.5 * (next - e.t)) {
          e.dur = next - e.t; e.tie = true;
          for (const x of list) if (Math.abs(x.t - next) < 1e-9) x.slur = true;
        }
      }
    }
  }

  // ---------- a conversa: note, ask e choose ----------
  // note 9..12 "texto" [done | done="o que mudou"] · ask 9..12 "texto" [answer="sim"] · choose nome a b [use=b]
  // fail e warn são os do parse; o talk() passa uns que só pulam a linha
  function readTalk(ws, ln, fail, warn) {
    const cmd = ws[0].w;
    if (cmd === 'choose') {
      if (ws.length < 2) fail(ln, ws[0].col, 'choose precisa do nome do pattern e das versões. Ex.: choose tema a b use=b');
      const name = ws[1].w;
      if (name.includes(':')) fail(ln, ws[1].col, `no choose vai só o nome do pattern (${name.split(':')[0]}), sem a versão. Ex.: choose ${name.split(':')[0]} a b`);
      const versions = [], cols = {};
      let use = null, useCol = 0;
      for (const x of ws.slice(2)) {
        const eq = x.w.indexOf('=');
        if (eq > 0) {
          if (x.w.slice(0, eq) === 'use') { use = x.w.slice(eq + 1); useCol = x.col; } else warn(ln, x.col, `a opção ${x.w.slice(0, eq)}= não existe no choose; ela é ignorada. Use: use=`);
          continue;
        }
        if (!/^[a-z0-9]+$/i.test(x.w)) fail(ln, x.col, `"${x.w}" não é o nome de uma versão. Use letras ou números: choose ${name} a b`);
        if (versions.includes(x.w)) fail(ln, x.col, `a versão ${x.w} aparece duas vezes no choose ${name}`);
        versions.push(x.w); cols[x.w] = x.col;
      }
      if (versions.length < 2) fail(ln, ws[1].col, `choose ${name} precisa de duas versões ou mais. Ex.: choose ${name} a b`);
      if (use !== null && !versions.includes(use)) fail(ln, useCol, `use=${use}: essa versão não está na lista do choose (${versions.join(', ')})`);
      return { kind: 'choose', line: ln, col: ws[1].col, name, versions, cols, use: use === null ? versions[0] : use };
    }
    const ex = cmd === 'note' ? 'note 9..12 "a harpa some"' : 'ask 9..12 "a melodia aparece?"';
    const r = ws[1] && /^(\d+)(?:\.\.(\d+))?$/.exec(ws[1].w);
    if (!r) fail(ln, (ws[1] || ws[0]).col, `${cmd} precisa dos compassos: um (9) ou um trecho (9..12). Ex.: ${ex}`);
    const from = Number(r[1]), to = r[2] ? Number(r[2]) : from;
    if (from < 1) fail(ln, ws[1].col, 'os compassos começam no 1');
    if (to < from) fail(ln, ws[1].col, `${ws[1].w}: o trecho vai do menor para o maior (${to}..${from})`);
    const t = ws[2];
    if (!t || !/^".*"$/.test(t.w)) fail(ln, (t || ws[1]).col, `${cmd} precisa de um recado entre aspas. Ex.: ${ex}`);
    if (!unquote(t.w).trim()) fail(ln, t.col, `o recado do ${cmd} está vazio. Ex.: ${ex}`);
    const item = { kind: cmd, line: ln, col: ws[0].col, from, to, text: unquote(t.w), done: false, doneText: '', answer: null };
    for (const x of ws.slice(3)) {
      const eq = x.w.indexOf('=');
      const k = eq > 0 ? x.w.slice(0, eq) : x.w, v = eq > 0 ? unquote(x.w.slice(eq + 1)) : null;
      if (cmd === 'note' && k === 'done') { item.done = true; item.doneText = v || ''; continue; }
      if (cmd === 'ask' && k === 'answer' && v !== null) { item.answer = v; continue; }
      warn(ln, x.col, `"${x.w}" sobrando no ${cmd}; ele é ignorado. ${cmd === 'note' ? 'Use done="o que mudou"' : 'Use answer="sim"'}`);
    }
    return item;
  }

  // só a conversa de um texto (as notas, os pedidos, as escolhas e as travas), sem ler a música: a página mostra
  // enquanto você escreve. Uma linha com erro é pulada (o parse é quem diz o erro).
  // locks: [{ from, to }]; o lock na linha de um pattern ou de uma section trava as linhas recuadas dele
  function talk(text) {
    const out = { notes: [], choices: [], locks: [] };
    const SKIP = {}, skip = () => { throw SKIP; }, nop = () => {};
    let head = null;
    text.replace(/^﻿/, '').split(/\r?\n/).forEach((raw, i) => {
      const ln = i + 1, body = stripComment(raw);
      if (!body.trim()) return;
      const all = words(body), indented = /^\s/.test(body);
      let locked = false;
      const ws = all.filter((x, j) => (j >= 1 && x.w === 'lock' ? ((locked = true), false) : true));
      if (indented) {
        if (head) head.to = ln;
        if (locked) out.locks.push({ from: ln, to: ln });
        return;
      }
      head = null;
      if (locked) {
        const l = { from: ln, to: ln };
        out.locks.push(l);
        if (ws[0].w === 'pattern' || ws[0].w === 'section') head = l;
      }
      if (!['note', 'ask', 'choose'].includes(ws[0].w) || all.some((x) => x.open)) return;
      try {
        const t = readTalk(ws, ln, skip, nop);
        t.lock = locked;
        (t.kind === 'choose' ? out.choices : out.notes).push(t);
      } catch (e) { if (e !== SKIP) throw e; }
    });
    return out;
  }

  // muda, põe ou tira uma opção numa linha, sem mexer no resto (o lock continua no fim, o comentário também):
  // setOption('ask 9 "oi"', 'answer', '"sim"') -> 'ask 9 "oi" answer="sim"'; token true: a palavra solta; null: tira
  function setOption(line, key, token) {
    const body = stripComment(line), comment = line.slice(body.length);
    let b = body;
    const ws = words(body);
    for (let j = ws.length - 1; j >= 1; j--) {
      const x = ws[j];
      if (x.w !== key && !x.w.startsWith(key + '=')) continue;
      let s = x.col - 1;
      const e = s + x.w.length;
      while (s > 0 && /[ \t]/.test(b[s - 1])) s--;
      b = b.slice(0, s) + b.slice(e);
    }
    if (token !== null && token !== undefined) {
      const add = token === true ? key : `${key}=${token}`;
      const trimmed = b.replace(/\s+$/, ''), tail = b.slice(trimmed.length);
      const m = /(\s+lock)$/.exec(trimmed);
      b = m ? `${trimmed.slice(0, m.index)} ${add}${m[1]}${tail}` : `${trimmed} ${add}${tail}`;
    }
    return b + comment;
  }
  // uma duração ou um número: 1/8, 1/8. (pontuada: uma vez e meia), 1/8t (de tercina: dois terços), 0.5. A conta
  // multiplica antes de dividir, para 1/8t dar exatamente o mesmo número que 1/12
  // a opção com o nome parecido: a palavra em português (brilho= é o bright=) ou uma letra trocada (relase=)
  const OPT_PT = { brilho: ['bright', 'cut', 'tone'], tom: ['key', 'tone'], volume: 'vol', sala: 'reverb', eco: 'echo', oitava: 'oct', forca: 'vel', 'força': 'vel', corte: 'cut', ataque: 'attack', soltura: 'release', duracao: 'decay', 'duração': 'decay', passo: 'step', andamento: 'tempo', modo: 'mode', compasso: 'meter', balanco: 'swing', 'balanço': 'swing', semente: 'seed', afinacao: 'tuning', 'afinação': 'tuning', lado: 'pan', meta: 'target', distorcao: 'drive', 'distorção': 'drive' };
  function similarOpt(k, known) {
    const low = k.toLowerCase();
    for (const o of [].concat(OPT_PT[low] || [])) if (known.includes(o)) return o;
    const dist = (a, b) => {
      const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
      for (let j = 1; j <= b.length; j++) d[0][j] = j;
      for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      return d[a.length][b.length];
    };
    let best = null, bd = Infinity;
    for (const o of known) { const v = dist(low, o.toLowerCase()); if (v < bd) { bd = v; best = o; } }
    return best && bd <= Math.max(1, Math.floor(Math.min(low.length, best.length) / 3)) ? best : null;
  }
  function fraction(s) {
    const m = /^(\d+)\/(\d+)(\.|t)?$/.exec(s);
    if (m) return m[3] === '.' ? (Number(m[1]) * 3) / (Number(m[2]) * 2) : m[3] === 't' ? (Number(m[1]) * 2) / (Number(m[2]) * 3) : Number(m[1]) / Number(m[2]);
    const n = Number(s);
    return Number.isFinite(n) ? n : NaN;
  }
  // ---------- os ritmos com nome (rhythm samba) ----------
  // A parte de cada instrumento, em semicolcheias, uma volta. Na percussão do mundo, o X e o x são os dois toques (o
  // aberto e o abafado, o grave e o agudo); nos outros timbres, o X é forte. x? toca às vezes (cada volta sorteia de
  // novo, pelo seed=). meters: os compassos do estilo; types: os timbres que tocam a parte sem dizer o nome dela ('*':
  // todos); sides: o lado da clave (3-2, o de sempre, ou 2-3: as duas metades trocadas). As claves e os sinos do samba
  // e do partido-alto são os da enciclopédia (en.wikipedia.org, Clave (rhythm)); os outros, as levadas conhecidas
  const RHYTHMS = {
    samba: { what: 'o samba', meters: ['2/4', '4/4'], parts: {
      surdo: { grid: 'x . . . X . . . x . . . X . . .', types: ['surdo', 'kick', 'bassdrum'], what: 'o surdo de primeira: abafado no 1, aberto no 2' },
      segunda: { grid: 'X . . . x . . . X . . . x . . .', what: 'o surdo de segunda: aberto no 1, abafado no 2' },
      terceira: { grid: 'x . . . X . X . x . . . X X . X', what: 'o surdo de terceira, que corta' },
      tamborim: { grid: 'x . x . . x . x . x . . x . x .', types: ['tamborim'], what: 'o teleco-teco' },
      agogo: { grid: '. X . X . x . x X . X . X . x .', types: ['agogo'], what: 'as duas bocas: X a grave, x a aguda' },
      pandeiro: { grid: 'X x x x X x x x X x x x X x x x', types: ['pandeiro'], what: 'o polegar no tempo (X) e as platinelas (x)' },
      snare: { grid: 'x x? x X x x? x X x x? x X x x? x X', types: ['snare'], what: 'a caixa, forte na última semicolcheia de cada tempo' },
      shaker: { grid: 'x x x X x x x X x x x X x x x X', types: ['shaker'], what: 'o ganzá' },
      cuica: { grid: '. . x . X . . x . . x . X . . x?', types: ['cuica'], what: 'a cuíca: x a aguda, X a grave' },
    } },
    partido: { what: 'o partido-alto', meters: ['2/4', '4/4'], parts: {
      surdo: { grid: 'x . . . X . . . x . . . X . . .', types: ['surdo', 'kick', 'bassdrum'], what: 'o surdo: abafado no 1, aberto no 2' },
      pandeiro: { grid: 'X x X x x X x X x X x x X x X x', types: ['pandeiro'], what: 'o polegar (X) no desenho do partido-alto, as platinelas (x) no resto' },
      tamborim: { grid: 'x . x . . x . x . x . . x . x .', types: ['tamborim'], what: 'o desenho do partido-alto' },
      clap: { grid: 'x . x . . x . x . x . . x . x .', types: ['clap'], what: 'as palmas, no desenho do partido-alto' },
    } },
    baiao: { what: 'o baião', meters: ['2/4', '4/4'], parts: {
      zabumba: { grid: 'X . . X . . x . X . . X . . x .', types: ['zabumba', 'kick', 'bassdrum', 'surdo'], what: 'a maceta (X) na colcheia pontuada e na semicolcheia, o bacalhau (x) no contratempo' },
      triangle: { grid: 'x x X x x x X x x x X x x x X x', types: ['triangle'], what: 'o triângulo nas semicolcheias, forte no contratempo' },
    } },
    son: { what: 'a clave do son', meters: ['4/4', '2/4', '2/2'], sides: true, parts: {
      clave: { grid: 'x . . x . . x . . . x . x . . .', types: '*', what: 'a clave do son' },
    } },
    rumba: { what: 'a clave da rumba', meters: ['4/4', '2/4', '2/2'], sides: true, parts: {
      clave: { grid: 'x . . x . . . x . . x . x . . .', types: '*', what: 'a clave da rumba' },
    } },
    tresillo: { what: 'o tresillo', meters: ['4/4', '2/4', '2/2'], parts: {
      tresillo: { grid: 'x . . x . . x . x . . x . . x .', types: '*', what: 'o tresillo: 3 + 3 + 2' },
    } },
    bossa: { what: 'a bossa nova', meters: ['4/4', '2/4', '2/2'], sides: true, parts: {
      kick: { grid: 'x . . . . . x . x . . . . . x .', types: ['kick', 'bassdrum', 'surdo'], what: 'o bumbo: a semínima pontuada e a colcheia' },
      snare: { grid: 'x . . x . . x . . . x . . x . .', types: ['snare', 'perc'], what: 'o aro da caixa, na clave da bossa' },
      hat: { grid: 'x . x . x . x . x . x . x . x .', types: ['hat', 'shaker'], what: 'o chimbal nas colcheias' },
    } },
    onedrop: { what: 'o one drop (o reggae)', meters: ['4/4'], parts: {
      kick: { grid: '. . . . . . . . X . . . . . . .', types: ['kick', 'bassdrum'], what: 'o bumbo só no 3' },
      snare: { grid: '. . . . . . . . X . . . . . . .', types: ['snare'], what: 'o aro da caixa, junto com o bumbo no 3' },
      hat: { grid: 'x . x . x . x . x . x . x . x .', types: ['hat', 'shaker'], what: 'o chimbal nas colcheias' },
    } },
    dembow: { what: 'o dembow (o reggaeton)', meters: ['4/4'], parts: {
      kick: { grid: 'X . . . X . . . X . . . X . . .', types: ['kick', 'bassdrum'], what: 'o bumbo nos quatro tempos' },
      snare: { grid: '. . . x . . x . . . . x . . x .', types: ['snare', 'clap'], what: 'a caixa no 3 + 3 + 2 de cada metade' },
      hat: { grid: 'x . x . x . x . x . x . x . x .', types: ['hat', 'shaker'], what: 'o chimbal nas colcheias' },
    } },
    bulerias: { what: 'a bulería', meters: ['12/8', '6/8', '3/4'], parts: {
      clap: { grid: 'X . x . x . X . x . x . X . x . X . x . X . x .', types: ['clap'], what: 'as palmas nos 12 tempos, fortes no 12, 3, 6, 8 e 10' },
      cajon: { grid: 'X . x . . . X . x . . . X . x . X . . . X . x .', types: ['cajon'], what: 'o grave do cajón (X) nos tempos fortes' },
    } },
  };
  for (const r of Object.values(RHYTHMS)) for (const p of Object.values(r.parts)) p.grid = p.grid.split(' ');
  // a, b ou c
  const orList = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} ou ${a[a.length - 1]}`);
  // as palavras depois do rhythm (o nome, o lado da clave, a parte) e o timbre do instrumento: { r, name, part, side,
  // grid } ou { error, at } (at: a palavra do erro, contada do nome)
  function rhythmPart(ws, type, instName) {
    const ex = 'rhythm samba, rhythm son 2-3, rhythm samba segunda';
    if (!ws.length) return { error: `diga o ritmo: ${orList(Object.keys(RHYTHMS))}. Ex.: ${instName} : rhythm samba`, at: -1 };
    const name = ws[0], r = RHYTHMS[name];
    if (!r) return { error: `rhythm ${name}: não conheço esse ritmo. Os ritmos: ${Object.keys(RHYTHMS).join(', ')}`, at: 0 };
    let side = null, partName = null;
    for (let i = 1; i < ws.length; i++) {
      const w = ws[i];
      if (/^\d-\d$/.test(w)) {
        if (!r.sides) return { error: `rhythm ${name} ${w}: o lado da clave (3-2, 2-3) vale no son, na rumba e na bossa`, at: i };
        if (w !== '3-2' && w !== '2-3') return { error: `rhythm ${name} ${w}: o lado da clave é 3-2 (o de sempre) ou 2-3`, at: i };
        if (side) return { error: `rhythm ${name}: o lado da clave já foi escrito (${side})`, at: i };
        side = w;
      } else if (r.parts[w]) {
        if (partName) return { error: `rhythm ${name}: a parte já foi escrita (${partName}): uma linha toca uma parte`, at: i };
        partName = w;
      } else return { error: `rhythm ${name} ${w}: ${r.what} não tem a parte ${w}. As partes: ${Object.keys(r.parts).join(', ')}. Ex.: ${ex}`, at: i };
    }
    if (!partName) {
      partName = Object.keys(r.parts).find((k) => r.parts[k].types === '*' || (r.parts[k].types || []).includes(type));
      if (!partName) return { error: `rhythm ${name}: ${r.what} não tem uma parte para o ${type} (${instName}). Diga qual: rhythm ${name} ${Object.keys(r.parts)[0]} (as partes: ${Object.keys(r.parts).join(', ')})`, at: 0 };
    }
    let grid = r.parts[partName].grid;
    // o lado 2-3: as duas metades da volta trocadas
    if (side === '2-3') grid = [...grid.slice(grid.length / 2), ...grid.slice(0, grid.length / 2)];
    return { r, name, part: partName, side: r.sides ? side || '3-2' : null, grid };
  }

  // euclid k n: k batidas espalhadas o mais por igual em n passos (o ritmo euclidiano), começando numa batida;
  // rot: começa rot passos depois. Devolve [true, false, …]
  function euclid(k, n, rot = 0) {
    const out = [];
    for (let i = 0; i < n; i++) out.push(Math.floor((i * k) / n) !== Math.floor(((i - 1) * k) / n) || i === 0);
    if (k === 0) out.fill(false);
    const r = ((rot % n) + n) % n;
    return out.slice(n - r).concat(out.slice(0, n - r));
  }
  function fmtFrac(x) {
    for (const d of [1, 2, 4, 8, 16, 32, 3, 6, 12, 24]) {
      const n = x * d;
      if (Math.abs(n - Math.round(n)) < 1e-9) return `${Math.round(n)}/${d}`;
    }
    return String(x);
  }

  function parse(text, file = 'arquivo.ferret') {
    const warnings = [];
    const warn = (line, col, msg, extra) => warnings.push(Object.assign({ file, line, col, text: msg, message: `${file}:${line}:${col} aviso: ${msg}` }, extra));
    const fail = (line, col, msg) => { const e = new FerretError(file, line, col, msg); e.warnings = warnings; throw e; };

    const song = { tempo: 100, key: T.parseKey('C'), meter: [4, 4], seed: 1, target: -16, room: 2.2, swing: 0.5, swingStep: 1 / 16, loose: 0, line: 0 };
    const insts = {}, chords = {}, patterns = {}, sections = {};
    let arrange = null, block = null;

    // separa as opções nome=valor do resto
    function splitOpts(ws, line, known) {
      const rest = [], opts = {};
      for (const x of ws) {
        const eq = x.w.indexOf('=');
        if (eq > 0) {
          const k = x.w.slice(0, eq), v = x.w.slice(eq + 1);
          if (known && !known.includes(k)) warn(line, x.col, k === 'players' && known.includes('vol') ? 'o players= (quantos músicos tocam) só vale nos instrumentos da orquestra: as cordas (violins, cello…) e os sopros (horns, flute…); ele é ignorado' : `a opção ${k}= não existe aqui; ela é ignorada.${(() => { const s = similarOpt(k, known); return s ? ` Era ${s}=?` : ''; })()} Use: ${known.join(', ')}`);
          opts[k] = v; opts['@' + k] = x.col;
        } else rest.push(x);
      }
      return { rest, opts };
    }
    const num = (opts, k, def, line) => {
      if (opts[k] === undefined) return def;
      const v = fraction(String(opts[k]).replace(/lufs$/i, ''));
      if (!Number.isFinite(v)) fail(line, opts['@' + k], `${k}=${opts[k]} não é um número`);
      return v;
    };
    // o compasso (meter=7/8): [7, 8]
    const readMeter = (opts, ln) => {
      const m = /^(\d+)\/(\d+)$/.exec(opts.meter);
      if (!m || !(Number(m[1]) > 0) || ![1, 2, 4, 8, 16].includes(Number(m[2]))) fail(ln, opts['@meter'], `meter=${opts.meter}: use a fórmula de compasso, como 4/4, 3/4 ou 6/8`);
      return [Number(m[1]), Number(m[2])];
    };
    // os grupos do compasso (beats=2+2+3): somam o número de cima do compasso
    const beatsOf = (v, ln, col, meter) => {
      const n = meter[0], ex = n % 2 === 0 ? Array(n / 2).fill(2).join('+') : Array((n - 3) / 2).fill(2).concat(3).join('+');
      const p = String(v).split('+').map(Number);
      if (p.length < 2 || p.some((x) => !Number.isInteger(x) || x < 1)) fail(ln, col, `beats=${v}: os grupos do compasso, somados com +. Ex.: beats=${n >= 4 ? ex : '2+2+3'}${n >= 4 ? ` (no ${meter.join('/')})` : ' (no 7/8)'}`);
      const sum = p.reduce((a, b) => a + b, 0);
      if (sum !== n) fail(ln, col, `beats=${v}: os grupos somam ${sum}, e o compasso ${meter.join('/')} tem ${n}.${n >= 4 ? ` Ex.: beats=${ex}` : ' Num compasso tão curto, não precisa de grupos'}`);
      return p;
    };
    // o andamento que respira, de 0 (nada) a 0.5 (muito)
    const rubatoOf = (opts, ln) => {
      const v = Number(opts.rubato);
      if (!(v >= 0 && v <= 0.5)) fail(ln, opts['@rubato'], `rubato=${opts.rubato}: o quanto o andamento respira, de 0 (nada) a 0.5 (muito). Ex.: rubato=0.15`);
      return v;
    };
    // o balanço escrito (cut=300~2400@1/8): confere e devolve { a, b, p0, p1, key, text }. inSection: o tempo pode andar
    const lfoOf = (k, v, line, col, inSection, quiet = false) => {
      const s = String(v);
      if (!LFO_KEYS.includes(k)) fail(line, col, `${k}=${s}: o balanço (~) vale no ${LFO_KEYS.map((x) => `${x}=`).join(', ').replace(/, ([^,]*)$/, ' e $1')}`);
      if (!s.includes('@')) fail(line, col, `${k}=${s}: o balanço precisa do tempo de cada volta: ${k}=${s}@1/8 vai e volta a cada colcheia`);
      const L = parseLfo(s);
      if (!L) fail(line, col, `${k}=${s}: escreva os dois valores e o tempo de uma volta, de 1/64 a 16/1: ${k}=${k === 'cut' ? '300~2400' : k === 'pan' ? '-0.5~0.5' : k === 'vol' ? '-12~0' : '0.1~0.7'}@1/8 (com . a pontuada, com t a de tercina)`);
      if (!inSection && L.p1 !== L.p0) fail(line, col, `${k}=${s}: o tempo que anda (@1/8>1/32) vale numa seção, onde ele vai de um ao outro ao longo dela. No inst, escreva um tempo só`);
      if (k === 'cut' && !(L.a > 0 && L.b > 0)) fail(line, col, `${k}=${s}: a frequência precisa ser maior que 0`);
      if ((k === 'res' || k === 'echo.mix') && [L.a, L.b].some((x) => x < 0 || x > 1)) fail(line, col, `${k}=${s}: o ${k}= vai de 0 a 1`);
      if (k === 'pan' && [L.a, L.b].some((x) => x < -1 || x > 1)) fail(line, col, `${k}=${s}: o pan= vai de -1 (esquerda) a 1 (direita)`);
      if (L.a === L.b && !quiet) warn(line, col, `${k}=${s}: os dois valores são iguais, então nada balança. Escreva dois valores diferentes (${k}=${L.a}~${k === 'cut' ? L.a * 4 : k === 'vol' ? L.a - 12 : k === 'pan' ? (L.a ? -L.a : 0.5) : +(L.a < 0.5 ? L.a + 0.4 : L.a - 0.4).toFixed(2)}@${s.split('@')[1]})`);
      L.key = k;
      return L;
    };
    const lfoShapeErr = (v) => `lfo=${v}: o jeito do balanço é ${LFO_SHAPES.join(', ')} (o sine é o padrão)`;
    const chopErr = (v) => `chop=${v}: o recorte é feito de x (abre), . (fecha) e x? (abre metade das vezes, sorteado), um passo por letra, até 64 passos: chop=x.xx.xx.x.xx.xx.`;
    const velOpt = (opts, line, def) => {
      if (opts.vel === undefined) return [def, def];
      const m = /^([\d.]+)\.\.([\d.]+)$/.exec(opts.vel);
      if (m) return [Number(m[1]), Number(m[2])];
      const v = Number(opts.vel);
      if (!Number.isFinite(v)) fail(line, opts['@vel'], `vel=${opts.vel} deve ser um número (0.5) ou uma faixa (0.3..0.6)`);
      return [v, v];
    };

    // o balanço e o tempo solto: swing=0.6 (de 0.5, reto, a 0.75), swing.step=1/8 (a grade) e loose=8ms.
    // Conferidos na linha em que estão escritos; FEEL: as opções que toda linha com notas aceita
    const FEEL = ['swing', 'swing.step', 'loose'];
    const seconds = (raw, line, col, k, max) => {
      const s = String(raw), ms = /ms$/i.test(s);
      const v = Number(s.replace(/m?s$/i, '')) / (ms ? 1000 : 1);
      if (!Number.isFinite(v) || v < 0 || v > max) fail(line, col, `${k}=${raw}: use de 0 a ${max * 1000}ms (ou em segundos, como 0.008)`);
      return v;
    };
    function checkFeel(opts, line) {
      if (opts.swing !== undefined) {
        const v = Number(opts.swing);
        if (!Number.isFinite(v) || v < 0.5 || v > 0.75) fail(line, opts['@swing'], `swing=${opts.swing}: o balanço vai de 0.5 (reto) a 0.75; 0.66 é o balanço de tercina`);
      }
      if (opts['swing.step'] !== undefined) {
        const v = fraction(opts['swing.step']);
        if (!(v > 0) || v > 1 / 8 + 1e-9) fail(line, opts['@swing.step'], `swing.step=${opts['swing.step']}: a grade do balanço é 1/8 ou 1/16 (o segundo passo de cada par chega atrasado)`);
      }
      if (opts.loose !== undefined) seconds(opts.loose, line, opts['@loose'], 'loose', 0.05);
    }
    // o balanço e o tempo solto de uma linha: own são as opções dela (as do pattern e as da linha, ou as do gerador);
    // step, o passo dela. Escrito na linha (ou no pattern), o balanço vale na grade do passo dela; no song, na de 1/16
    // key= e mode=: o tom (Dm, F#) e o modo (dorian…); só o mode= usa a nota do tom de base
    function readKey(opts, ln, base) {
      let k = base;
      if (opts.key !== undefined) {
        k = T.parseKey(opts.key);
        if (!k) fail(ln, opts['@key'], `key=${opts.key}: não conheço esse tom. Use Dm (ré menor), D (ré maior), F#m, Bb…`);
      }
      if (opts.mode !== undefined) {
        const m = T.withMode(k, opts.mode);
        if (!m) fail(ln, opts['@mode'], `mode=${opts.mode}: não conheço esse modo. Use ${Object.keys(T.MODES).filter((x) => x !== 'ionian' && x !== 'aeolian').join(', ')}`);
        k = m;
      }
      // o tuning=pelog e o slendro trocam a escala pelas notas do gamelão, no tom escrito
      return song.tuning ? T.withTuning(k, song.tuning) : k;
    }

    function feelOf(own, step) {
      let amt = song.swing, grid = song.swingStep;
      if (own.swing !== undefined) { amt = Number(own.swing); grid = step; }
      if (own['swing.step'] !== undefined) grid = fraction(own['swing.step']);
      const loose = own.loose !== undefined ? seconds(own.loose, 0, 0, 'loose', 0.05) : song.loose;
      return { sw: amt > 0.5 + 1e-9 && grid <= 1 / 8 + 1e-9 ? [amt, grid] : null, loose: loose > 0 ? loose : 0 };
    }

    // "nome : coisas" -> { name, after } ; aceita "nome:" grudado
    function colonSplit(ws) {
      if (ws.length && ws[0].w.endsWith(':') && ws[0].w.length > 1) return { name: ws[0], after: ws.slice(1) };
      if (ws.length >= 2 && ws[1].w === ':') return { name: ws[0], after: ws.slice(2) };
      return null;
    }

    const chooses = {}, notes = [], layers = [], sfx = {}, stingers = {}, groups = {};
    const lines = text.replace(/^﻿/, '').split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      const ln = i + 1;
      const body = stripComment(lines[i]);
      if (!body.trim()) continue;
      const all = words(body);
      const indented = /^\s/.test(body);
      const open = all.find((x) => x.open);
      if (open) fail(ln, open.col, 'as aspas abertas aqui não fecham. Feche o texto com outra " (aspas dentro do texto não valem: use \').');
      // lock: uma palavra solta que trava a linha; o som não muda, então ela sai daqui
      if (!indented && all[1] && all[1].w === 'lock' && ['inst', 'chords', 'pattern', 'section', 'choose'].includes(all[0].w)) {
        fail(ln, all[1].col, `lock é a palavra que trava a linha, e não pode ser um nome. Ex.: ${all[0].w} tema … lock`);
      }
      const ws = all.filter((x, j) => !(j >= 1 && x.w === 'lock'));

      if (indented) {
        if (!block) fail(ln, ws[0].col, 'linha recuada fora de um pattern ou section. Tire o recuo ou ponha um pattern/section antes.');
        if (block.kind === 'pattern' || block.kind === 'stinger') {
          const cs = colonSplit(ws);
          if (!cs) fail(ln, ws[0].col, `no ${block.kind} ${block.name}, cada linha é "instrumento : passos". Ex.: bumbo : x . . . x . . .`);
          const nm = cs.name.w.replace(/:$/, '');
          const { rest, opts } = splitOpts(cs.after, ln, ['step', 'oct', 'vel', 'gate', 'bend'].concat(block.kind === 'pattern' ? ['follow', 'ahead'] : [], FEEL));
          checkFeel(opts, ln);
          block.tracks.push({ inst: nm, instCol: cs.name.col, steps: rest, opts, line: ln });
        } else {
          if (ws[0].w === 'play') {
            const { rest, opts } = splitOpts(ws.slice(1), ln, ['vel', 'up', 'with']);
            if (!rest.length) fail(ln, ws[0].col, 'play sem pattern. Ex.: play batida tema');
            if (opts.up !== undefined && !(/^[+-]?\d+$/.test(opts.up) && Math.abs(Number(opts.up)) <= 21)) fail(ln, opts['@up'], `up=${opts.up}: use um número inteiro de graus, como up=2 (o tema dois graus acima) ou up=-3 (três abaixo)`);
            block.items.push({ kind: 'play', pats: rest, opts, line: ln });
            continue;
          }
          const cs = colonSplit(ws);
          if (!cs || !cs.after.length) fail(ln, ws[0].col, `na section ${block.name}, cada linha é "instrumento : chord hold", "instrumento : arp up 1/8", "instrumento : root 1/4", "instrumento : cut=400>4000" (uma opção do timbre só nesta seção) ou "play pattern".`);
          const nm = cs.name.w.replace(/:$/, '');
          // as opções do timbre (cut=400>4000) também valem aqui: são conferidas depois, quando o instrumento é conhecido
          const { rest, opts } = splitOpts(cs.after, ln, null);
          checkFeel(opts, ln);
          // sem gerador, a linha só muda o timbre nesta seção: baixo : cut=400>4000
          block.items.push({ kind: rest.length ? 'gen' : 'set', inst: nm, instCol: cs.name.col, gen: rest, opts, line: ln });
        }
        continue;
      }

      block = null;
      const cmd = ws[0].w;
      if (cmd === 'song') {
        const { rest, opts } = splitOpts(ws.slice(1), ln, ['tempo', 'key', 'mode', 'tuning', 'meter', 'beats', 'rubato', 'seed', 'target', 'room', 'tape', 'vinyl'].concat(FEEL));
        checkFeel(opts, ln);
        // a afinação: equal (os doze meios-tons iguais, a de sempre), just, pelog, slendro
        if (opts.tuning !== undefined) {
          if (!['equal', 'just', 'pelog', 'slendro'].includes(opts.tuning)) fail(ln, opts['@tuning'], `tuning=${opts.tuning}: a afinação é equal (a de sempre), just (a justa: os acordes não batem), pelog ou slendro (as do gamelão)`);
          if (opts.tuning !== 'equal') song.tuning = opts.tuning;
          if (T.TUNINGS[opts.tuning] && opts.mode !== undefined) warn(ln, opts['@mode'], `o tuning=${opts.tuning} já diz as notas da escala (as do gamelão): o mode=${opts.mode} fica de fora. Tire um dos dois`);
        }
        if (opts.swing !== undefined) song.swing = Number(opts.swing);
        if (opts['swing.step'] !== undefined) song.swingStep = fraction(opts['swing.step']);
        if (opts.loose !== undefined) song.loose = seconds(opts.loose, ln, opts['@loose'], 'loose', 0.05);
        if (rest.length) warn(ln, rest[0].col, `"${rest[0].w}" sobrando no song; as opções são nome=valor`);
        song.tempo = num(opts, 'tempo', 100, ln);
        if (song.tempo < 20 || song.tempo > 400) fail(ln, opts['@tempo'], `tempo=${song.tempo} fora da faixa (20 a 400 batidas por minuto)`);
        song.key = readKey(opts, ln, song.key);
        if (opts.meter !== undefined) song.meter = readMeter(opts, ln);
        // os grupos do compasso (beats=2+2+3, no 7/8): os tempos fortes da música
        if (opts.beats !== undefined) song.beats = beatsOf(opts.beats, ln, opts['@beats'], song.meter);
        // o andamento que respira (rubato=0.15), em toda seção que não escreve o dela
        if (opts.rubato !== undefined) song.rubato = rubatoOf(opts, ln);
        song.seed = num(opts, 'seed', 1, ln);
        song.target = num(opts, 'target', -16, ln);
        song.room = num(opts, 'room', 2.2, ln);
        // o som gasto da música inteira: a fita e o vinil, de 0 (nada) a 1
        for (const k of ['tape', 'vinyl']) {
          if (opts[k] === undefined) continue;
          song[k] = num(opts, k, 0, ln);
          if (song[k] < 0 || song[k] > 1) fail(ln, opts['@' + k], `${k}=${opts[k]}: vai de 0 (nada) a 1 (muito)`);
        }
        if (song.room < 0.1 || song.room > 12) fail(ln, opts['@room'], `room=${song.room}: a sala dura de 0.1 a 12 segundos`);
        song.line = ln;
      } else if (cmd === 'inst') {
        if (ws.length < 3) fail(ln, ws[0].col, 'inst precisa de nome e tipo. Ex.: inst harpa pluck decay=2');
        const name = ws[1].w, type = ws[2].w;
        if (!INST_TYPES.includes(type)) fail(ln, ws[2].col, `tipo de instrumento "${type}" não existe. Use: ${INST_TYPES.join(', ')}`);
        if (insts[name]) fail(ln, ws[1].col, `o instrumento ${name} já existe (linha ${insts[name].line})`);
        const known = [...new Set(INST_OPTS.common.concat(INST_OPTS[type], FX_OPTS))];
        const { rest, opts } = splitOpts(ws.slice(3), ln, known);
        for (const r of rest) {
          if (known.includes(r.w)) opts[r.w] = '1';
          else warn(ln, r.col, `"${r.w}" sobrando no inst ${name}; ele é ignorado`);
        }
        const o = {}, lfo = {};
        for (const k of known) {
          if (opts[k] === undefined) continue;
          if (k === 'lfo') {
            if (!LFO_SHAPES.includes(String(opts[k]))) fail(ln, opts['@lfo'], lfoShapeErr(opts[k]));
            o[k] = String(opts[k]);
            continue;
          }
          if (k === 'chop') {
            if (!parseChop(opts[k])) fail(ln, opts['@chop'], chopErr(opts[k]));
            o[k] = String(opts[k]);
            continue;
          }
          if (String(opts[k]).includes('~')) {
            const L = lfoOf(k, opts[k], ln, opts['@' + k], false);
            o[k] = L.a; lfo[k] = L;
            continue;
          }
          if (k === 'echo') {
            const w = noteLen(opts[k]);
            if (!(w >= 1 / 64 && w <= 1)) fail(ln, opts['@echo'], `echo=${opts[k]}: o eco é uma duração da música, de 1/64 a 1/1: echo=1/8, echo=1/8. (pontuada), echo=1/8t (de tercina)`);
            o[k] = String(opts[k]);
            continue;
          }
          if (k === 'duck') { o[k] = String(opts[k]); continue; } // o nome de outro instrumento: conferido no fim
          if (k === 'dyn') {
            o[k] = dynValue(opts[k]);
            if (!Number.isFinite(o[k])) fail(ln, opts['@dyn'], `dyn=${opts[k]}: a força vai de ppp a fff (ppp, pp, p, mp, mf, f, ff, fff), ou de 0 a 1. Ex.: dyn=mf`);
            continue;
          }
          if (k === 'art') {
            if (!ARTS.includes(String(opts[k]))) fail(ln, opts['@art'], `art=${opts[k]}: os jeitos de tocar são ${ARTS.join(', ')}`);
            o[k] = String(opts[k]);
            const miss = artMiss(type, o[k], name);
            if (miss) warn(ln, opts['@art'], miss);
            continue;
          }
          if (k === 'voice') { o[k] = String(opts[k]); continue; }
          // o papel do instrumento: role=lead é a melodia, que o aviso de briga confere mais de perto
          if (k === 'role') {
            if (String(opts[k]) !== 'lead') fail(ln, opts['@role'], `role=${opts[k]}: o papel que o Ferret conhece é role=lead, a melodia (o aviso de briga confere ela mais de perto)`);
            o[k] = 'lead';
            continue;
          }
          // o som que vem do MuseScore (js/musescore.js): o timbre escrito toca quando falta o MuseScore
          if (k === 'sound') {
            if (String(opts[k]) !== 'musescore') fail(ln, opts['@sound'], `sound=${opts[k]}: o som de fora é o do MuseScore Studio, com os Muse Sounds: sound=musescore. Sem o sound=, o som é o do timbre (${type})`);
            o[k] = 'musescore';
            continue;
          }
          if (k === 'midi') {
            const w = String(opts[k]), drum = DRUMS.has(type);
            const n = /^\d+$/.test(w) ? Number(w) : NaN;
            if (drum ? !MIDI_DRUM[w] : !MIDI_INST[w] && !(n >= 1 && n <= 128)) {
              fail(ln, opts['@midi'], drum ? `midi=${w}: na bateria, o midi= é uma peça da orquestra (${ORCH_DRUMS.join(', ')}), da bateria (${Object.keys(KIT_MIDI).join(', ')}) ou da percussão (${[...Object.keys(PERC_MUSE), ...Object.keys(WORLD)].join(', ')})`
                : MIDI_DRUM[w] ? `midi=${w}: ${MIDI_DRUM[w][1]} não ${/^(os|as) /.test(MIDI_DRUM[w][1]) ? 'têm' : 'tem'} nota: vai num instrumento de bateria (inst ${name} ${SKIN_TYPES.has(w) ? w : `${PERC_MUSE[w] ? 'perc' : KIT_MIDI[w] ? KIT_MIDI[w][2] : 'kick'} midi=${w}`})`
                  : `midi=${w}: use um instrumento da orquestra (${ORCH_MIDI.join(', ')}), um dos Muse Sounds (${MUSE_NAMES.join(', ')}), outro instrumento (${Object.keys(OTHER_MIDI).join(', ')}) ou o número do General MIDI, de 1 a 128`);
            }
            o[k] = w;
            continue;
          }
          if (k === 'vowel') {
            o[k] = vowelValue(opts[k]);
            if (!Number.isFinite(o[k])) fail(ln, opts['@vowel'], vowelErr(opts[k]));
            continue;
          }
          if (k !== 'wave') {
            o[k] = num(opts, k, 0, ln);
            if (k === 'musette' && !(o[k] >= 0 && o[k] <= 50)) fail(ln, opts['@musette'], `musette=${opts[k]}: o quanto as palhetas da sanfona desafinam entre si, em centésimos, de 0 (uma palheta só) a 50; o de partida é 14`);
            if (k === 'muraiki' && !(o[k] >= 0 && o[k] <= 1)) fail(ln, opts['@muraiki'], `muraiki=${opts[k]}: o sopro forte do shakuhachi vai de 0 (o sopro calmo, o de partida) a 1 (quase só vento no começo da nota)`);
            if (k === 'pedal' && !(o[k] >= 0 && o[k] <= 1)) fail(ln, opts['@pedal'], `pedal=${opts[k]}: o pedal do piano vai de 0 (sem pedal: o fim da nota abafa a corda) a 1 (a corda soa até sumir); 0.5 é o meio pedal`);
            if (k === 'motor' && !(o[k] >= 0 && o[k] <= 12)) fail(ln, opts['@motor'], `motor=${opts[k]}: o motor do vibrafone, em voltas por segundo, vai de 0 (desligado) a 12; o de partida é 4.5`);
            if (k === 'buzz' && !(o[k] >= 0 && o[k] <= 1)) fail(ln, opts['@buzz'], `buzz=${opts[k]}: ${type === 'shamisen' ? 'o zumbido da corda grave do shamisen vai de 0 (corda lisa) a 1 (zumbe muito); o de partida é 0.35' : type === 'biwa' ? 'o zumbido das cordas da biwa vai de 0 (corda lisa) a 1 (zumbe muito); o de partida é 0.6' : 'a ponte do sitar vai de 0 (sem ponte) a 1 (zumbe muito); o de partida é 0.5'}`);
            if (k === 'tone' && (type === 'shamisen' || type === 'biwa') && !(o[k] >= 0 && o[k] <= 1)) fail(ln, opts['@tone'], `tone=${opts[k]}: a batida da palheta ${type === 'biwa' ? 'na madeira da biwa' : 'na pele do shamisen'} vai de 0 (só a corda) a 1 (estala muito); o de partida é 0.5`);
            if (k === 'players' && !(Number.isInteger(o[k]) && o[k] >= 1 && o[k] <= 16)) fail(ln, opts['@players'], `players=${opts[k]}: quantos músicos tocam, um número inteiro de 1 a 16 (o naipe de violinos tem ${ORCH.violins.players}; 1 é o solista)`);
            const r = FX_RANGE[k];
            if (r && (o[k] < r[0] || o[k] > r[1]) && !(k === 'drive' && type === 'bass')) fail(ln, opts['@' + k], `${k}=${opts[k]}: ${r[2]} vai de ${r[0]} a ${r[1]}`);
            continue;
          }
          if (!waveOk(opts[k])) fail(ln, opts['@wave'] || ws[2].col, `wave=${opts[k]}: as ondas são ${WAVES.join(', ')}; duas juntas com + (wave=saw+square)`);
          o[k] = String(opts[k]);
        }
        // o naipe (voice=): só no sax e no coro dos Muse Sounds; o coro pede o naipe
        if (o.voice !== undefined || o.midi === 'choir') {
          const vs = VOICES[o.midi !== undefined ? o.midi : type];
          if (o.voice !== undefined && !vs) {
            fail(ln, opts['@voice'], /^\d+$/.test(o.voice) ? `voice=${o.voice}: o número de vozes do timbre é voices= (voices=${o.voice}). O voice= é o naipe do sax e do coro: midi=sax voice=tenor`
              : `voice=${o.voice}: o naipe vale com midi=sax (${Object.keys(VOICES.sax).join(', ')}) e com midi=choir (${Object.keys(VOICES.choir).join(', ')})`);
          }
          if (o.voice !== undefined && !vs[o.voice]) fail(ln, opts['@voice'], `voice=${o.voice}: o naipe ${(o.midi ?? type) === 'sax' ? 'do sax' : 'do coro'} é ${Object.keys(vs).join(', ')}`);
          if (o.midi === 'choir' && o.voice === undefined) fail(ln, opts['@midi'], `midi=choir: diga o naipe com voice= (${Object.keys(VOICES.choir).join(', ')}). O coro inteiro é um grupo, com um inst para cada naipe: group coro : sopranos contraltos tenores baixos`);
        }
        const cols = Object.fromEntries(Object.keys(o).map((k) => [k, opts['@' + k]]));
        if (STAGE[type]) for (const k of ['pan', 'reverb']) if (o[k] === undefined) o[k] = STAGE[type][k];
        // o nome pronto que já balança (o wobble), quando a linha não escreve a opção
        for (const k in LFO_PRESET[type] || {}) if (o[k] === undefined) lfo[k] = Object.assign(parseLfo(LFO_PRESET[type][k]), { key: k, preset: true });
        insts[name] = { name, type, opts: o, line: ln, drum: DRUMS.has(type), index: Object.keys(insts).length, cols };
        if (Object.keys(lfo).length) insts[name].lfo = lfo;
      } else if (cmd === 'chords') {
        const cs = colonSplit(ws.slice(1));
        if (!cs) fail(ln, ws[0].col, 'chords precisa de nome e dois-pontos. Ex.: chords verso : i VI III VII');
        const name = cs.name.w.replace(/:$/, '');
        const list = [];
        for (const x of cs.after) {
          if (x.w === '|') continue;
          if (x.w === '-') {
            if (!list.length) fail(ln, x.col, 'o - repete o acorde de antes, e ainda não tem acorde');
            list.push(list[list.length - 1]);
            continue;
          }
          const c = T.parseChord(song.key, x.w);
          if (!c) fail(ln, x.col, `"${x.w}" não é um acorde. Use graus (i, VI, V7, ii°, bVII) ou nomes (Dm, Bb, C7, Fmaj7), com o baixo depois da barra (C/E) e dois num compasso com a vírgula (IV,V)`);
          list.push(c);
        }
        if (!list.length) fail(ln, ws[0].col, `chords ${name} sem acordes`);
        chords[name] = { name, list, toks: cs.after, line: ln, col: cs.name.col };
      } else if (cmd === 'pattern') {
        if (ws.length < 2) fail(ln, ws[0].col, 'pattern precisa de nome. Ex.: pattern batida');
        const name = ws[1].w;
        // uma versão: pattern tema:b (o choose escolhe qual toca)
        if (name.includes(':') && !/^[^:]+:[a-z0-9]+$/i.test(name)) fail(ln, ws[1].col, `${name}: o nome de uma versão é o do pattern, dois-pontos e uma letra ou número. Ex.: pattern tema:b`);
        const { opts } = splitOpts(ws.slice(2), ln, ['step', 'oct', 'vel', 'gate', 'bend', 'follow', 'ahead'].concat(FEEL));
        checkFeel(opts, ln);
        block = { kind: 'pattern', name, opts, tracks: [], line: ln, col: ws[1].col };
        patterns[block.name] = block;
      } else if (cmd === 'section') {
        if (ws.length < 2) fail(ln, ws[0].col, 'section precisa de nome. Ex.: section a bars=8 chords=verso');
        const { opts } = splitOpts(ws.slice(2), ln, ['bars', 'chords', 'key', 'mode', 'tempo', 'meter', 'beats', 'rubato', 'fermata']);
        block = { kind: 'section', name: ws[1].w, opts, items: [], line: ln, col: ws[1].col };
        // outro compasso só nesta seção (meter=7/8), com os grupos dele (beats=2+2+3; eles são conferidos na conta,
        // quando o compasso da música já foi lido)
        if (opts.meter !== undefined) block.meter = readMeter(opts, ln);
        // o andamento que respira nesta seção (rubato=0.15), e o último tempo dela que segura (fermata=2)
        if (opts.rubato !== undefined) block.rubato = rubatoOf(opts, ln);
        if (opts.fermata !== undefined) {
          const v = Number(opts.fermata);
          if (!(v >= 0.5 && v <= 8)) fail(ln, opts['@fermata'], `fermata=${opts.fermata}: quantos tempos o último tempo da seção segura a mais, de 0.5 a 8. Ex.: fermata=2 (o último tempo dura três)`);
          block.fermata = v;
        }
        // outro tom só nesta seção (key=E, mode=lydian); o mode= sozinho usa a nota do tom da música
        if (opts.key !== undefined || opts.mode !== undefined) block.key = readKey(opts, ln, song.key);
        // outro andamento só nesta seção (tempo=96), ou um que muda ao longo dela (tempo=96>70)
        if (opts.tempo !== undefined) {
          const p = String(opts.tempo).split('>').map(Number);
          if (p.length > 2 || p.some((v) => !(v >= 20 && v <= 400))) fail(ln, opts['@tempo'], `tempo=${opts.tempo}: use um andamento de 20 a 400 (tempo=96), ou dois, de um ao outro ao longo da seção (tempo=96>70)`);
          block.tempo = [p[0], p[p.length - 1]];
        }
        sections[block.name] = block;
      } else if (cmd === 'arrange') {
        const { rest, opts } = splitOpts(ws.slice(1), ln, ['loop']);
        arrange = { list: rest, opts, line: ln };
      } else if (cmd === 'stinger') {
        // um toque curto por cima da música: stinger achou : caixinha 1 3 5 8 step=1/16 (ou um bloco, como o pattern)
        if (ws.length < 2) fail(ln, ws[0].col, 'stinger precisa de nome. Ex.: stinger achou : caixinha 1 3 5 8 step=1/16');
        const cs = colonSplit(ws.slice(1));
        const nameW = cs ? cs.name : ws[1], name = nameW.w.replace(/:$/, '');
        if (stingers[name]) fail(ln, nameW.col, `o stinger ${name} já existe (linha ${stingers[name].line})`);
        if (cs) {
          if (!cs.after.length || cs.after[0].w.includes('=')) fail(ln, nameW.col, `stinger ${name}: depois dos dois-pontos vêm o instrumento e os passos. Ex.: stinger ${name} : caixinha 1 3 5 8 step=1/16`);
          const { rest, opts } = splitOpts(cs.after.slice(1), ln, ['step', 'oct', 'vel', 'gate', 'bend'].concat(FEEL));
          checkFeel(opts, ln);
          if (!rest.length) fail(ln, cs.after[0].col, `stinger ${name}: faltam os passos. Ex.: stinger ${name} : ${cs.after[0].w} 1 3 5 8`);
          stingers[name] = { kind: 'stinger', name, opts: {}, tracks: [{ inst: cs.after[0].w, instCol: cs.after[0].col, steps: rest, opts, line: ln }], line: ln, col: nameW.col };
        } else {
          const { opts } = splitOpts(ws.slice(2), ln, ['step', 'oct', 'vel', 'gate', 'bend'].concat(FEEL));
          checkFeel(opts, ln);
          block = { kind: 'stinger', name, opts, tracks: [], line: ln, col: nameW.col };
          stingers[name] = block;
        }
      } else if (cmd === 'sfx') {
        // um efeito curto: sfx coleta square pitch=880>1320 time=0.12 variations=5
        if (ws.length < 3) fail(ln, ws[0].col, 'sfx precisa de nome e onda. Ex.: sfx coleta square pitch=880>1320 time=0.12');
        const name = ws[1].w;
        if (sfx[name]) fail(ln, ws[1].col, `o efeito ${name} já existe (linha ${sfx[name].line})`);
        if (ws[2].w.includes('=')) fail(ln, ws[2].col, `sfx ${name}: depois do nome vem a onda (${SFX_WAVES.join(', ')}). Ex.: sfx ${name} square ${ws[2].w}`);
        const waves = ws[2].w.split('+');
        for (const w of waves) if (!SFX_WAVES.includes(w)) fail(ln, ws[2].col, `a onda "${w}" não existe. Use: ${SFX_WAVES.join(', ')}, ou some duas com + (noise+saw)`);
        const { rest, opts } = splitOpts(ws.slice(3), ln, SFX_OPTS);
        for (const r of rest) warn(ln, r.col, `"${r.w}" sobrando no sfx ${name}; ele é ignorado. As opções são nome=valor`);
        // um valor ou dois (de um a outro: 880>1320); hz: aceita uma nota (A5)
        const range = (k, def, lo, hi, what, hz) => {
          if (opts[k] === undefined) return def;
          const parts = String(opts[k]).split('>');
          if (parts.length > 2) fail(ln, opts['@' + k], `${k}=${opts[k]}: use um valor (${k}=880) ou dois, de um ao outro (${k}=880>1320)`);
          const vals = parts.map((p) => {
            const m = hz ? T.parseNoteName(p) : null;
            const v = m !== null && m !== undefined ? 440 * Math.pow(2, (m - 69) / 12) : Number(p);
            if (!Number.isFinite(v) || v < lo || v > hi) fail(ln, opts['@' + k], `${k}=${opts[k]}: ${what} vai de ${lo} a ${hi}${hz ? ' Hz (ou uma nota, como A5)' : ''}`);
            return v;
          });
          return [vals[0], vals[vals.length - 1]];
        };
        const one = (k, def, lo, hi, what) => {
          if (opts[k] === undefined) return def;
          const raw = String(opts[k]), ms = /ms$/i.test(raw);
          const v = Number(raw.replace(/m?s$/i, '')) / (ms ? 1000 : 1);
          if (!Number.isFinite(v) || v < lo || v > hi) fail(ln, opts['@' + k], `${k}=${opts[k]}: ${what} vai de ${lo} a ${hi}`);
          return v;
        };
        const time = one('time', 0.3, 0.01, 10, 'a duração (em segundos: 0.12, ou 120ms)');
        const e = {
          kind: 'sfx', name, waves, line: ln, col: ws[1].col, time,
          pitch: range('pitch', [440, 440], 20, 20000, 'a altura', true),
          attack: one('attack', 0.005, 0, time, `a entrada (em segundos, até o time=${time})`),
          cut: range('cut', null, 20, 20000, 'o filtro', true),
          res: one('res', 0, 0, 0.95, 'a ressonância'),
          duty: one('duty', 0.5, 0.05, 0.95, 'a largura do square'),
          vol: one('vol', 0, -60, 3, 'o volume (em dB, a partir do pico em −3 dBFS)'),
          variations: one('variations', 1, 1, 16, 'o número de versões'),
          vary: one('vary', 0.1, 0, 0.5, 'o quanto cada versão muda'),
        };
        if (!Number.isInteger(e.variations)) fail(ln, opts['@variations'], `variations=${opts.variations}: use um número inteiro de versões, de 1 a 16`);
        sfx[name] = e;
      } else if (cmd === 'group') {
        // o grupo da orquestra: group cordas : violinos violas celos baixos. Numa seção, cordas : chord hold reparte
        // o acorde entre eles, cada um na sua faixa
        const cs = colonSplit(ws.slice(1));
        if (!cs) fail(ln, ws[0].col, 'group precisa de nome e dois-pontos. Ex.: group cordas : violinos violas celos baixos');
        const name = cs.name.w.replace(/:$/, '');
        if (groups[name]) fail(ln, cs.name.col, `o grupo ${name} já existe (linha ${groups[name].line})`);
        const members = [];
        for (const x of cs.after) {
          if (x.w.includes('=')) fail(ln, x.col, `"${x.w}" no group ${name}: o grupo leva só os nomes dos instrumentos. As opções vão na linha da seção (${name} : chord hold dyn=p)`);
          if (members.some((m) => m.w === x.w)) fail(ln, x.col, `o ${x.w} está duas vezes no grupo ${name}`);
          members.push(x);
        }
        if (members.length < 2) fail(ln, ws[0].col, `o grupo ${name} precisa de dois instrumentos ou mais. Ex.: group ${name} : violinos violas celos`);
        groups[name] = { name, members, line: ln, col: cs.name.col };
      } else if (cmd === 'layer') {
        // as camadas da música do jogo: layer perigo : bumbo palma off. O som do WAV não muda
        const cs = colonSplit(ws.slice(1));
        if (!cs) fail(ln, ws[0].col, 'layer precisa de nome e dois-pontos. Ex.: layer perigo : bumbo palma');
        const name = cs.name.w.replace(/:$/, '');
        const old = layers.find((x) => x.name === name);
        if (old) fail(ln, cs.name.col, `a camada ${name} já existe (linha ${old.line})`);
        const lay = { name, insts: [], off: false, line: ln, col: cs.name.col };
        for (const x of cs.after) {
          if (x.w === 'off') lay.off = true;
          else if (x.w.includes('=')) warn(ln, x.col, `"${x.w}" sobrando no layer ${name}: ele é ignorado. O layer aceita os instrumentos e off (começa calada)`);
          else lay.insts.push(x);
        }
        if (!lay.insts.length) fail(ln, ws[0].col, `layer ${name} precisa de instrumentos. Ex.: layer ${name} : bumbo palma`);
        layers.push(lay);
      } else if (cmd === 'note' || cmd === 'ask') {
        notes.push(readTalk(ws, ln, fail, warn));
      } else if (cmd === 'choose') {
        const c = readTalk(ws, ln, fail, warn);
        if (chooses[c.name]) fail(ln, c.col, `a escolha de ${c.name} já existe (linha ${chooses[c.name].line})`);
        chooses[c.name] = c;
      } else {
        fail(ln, ws[0].col, `não conheço "${cmd}". Os comandos são: song, inst, chords, pattern, section, arrange, group, layer, stinger, sfx, e a conversa: note, ask, choose`);
      }
    }

    // os grupos: de instrumentos que existem e têm notas. A faixa de cada um é a do midi= (a do instrumento de
    // verdade) ou a do timbre; do grave para o agudo (na mesma faixa, quem vem antes no grupo fica em cima)
    for (const name in groups) {
      const gr = groups[name];
      if (insts[name]) fail(gr.line, gr.col, `o grupo ${name} tem o nome de um instrumento (linha ${insts[name].line}): dê outro nome a um dos dois`);
      // o grupo de bateria (o primeiro do grupo é bateria): as peças juntas numa pauta da partitura (o Drum Kit dos
      // Muse Sounds). O som não muda
      const first = insts[gr.members[0].w];
      if (first && first.drum) {
        for (const x of gr.members) {
          const inst = insts[x.w];
          if (!inst) fail(gr.line, x.col, `o instrumento ${x.w} não existe. Crie com: inst ${x.w} kick`);
          if (!inst.drum) fail(gr.line, x.col, `${x.w} tem nota, e ${gr.members[0].w} é bateria: o grupo de bateria junta só as peças da bateria, numa pauta da partitura. Tire ${x.w} do grupo ${name}`);
          const own = inst.opts.midi !== undefined && !KIT_MIDI[inst.opts.midi] ? inst.opts.midi : MIDI_DRUM[inst.type] ? inst.type : null;
          const nm = MIDI_DRUM[own] && MIDI_DRUM[own][1], art = nm && nm.split(' ')[0];
          if (own) fail(gr.line, x.col, `${x.w} é ${nm}, que ${/s$/.test(art) ? 'têm' : 'tem'} uma pauta só ${{ o: 'dele', a: 'dela', os: 'deles', as: 'delas' }[art] || 'dele'} na partitura. O grupo de bateria junta as peças da bateria (kick, snare, clap, hat, tom, cymbal, shaker, perc): tire ${x.w} do grupo ${name}`);
          if (inst.type === 'riser' || inst.type === 'kakegoe') fail(gr.line, x.col, `${x.w} é um ${inst.type}, que não tem nota na partitura: tire ele do grupo ${name}`);
          if (inst.opts.sound === 'musescore') fail(gr.line, x.col, `${x.w} tem sound=musescore, e a bateria numa pauta (o grupo ${name}) ainda não vem do MuseScore: tire o sound=musescore, ou tire ${x.w} do grupo`);
        }
        gr.kit = true;
        continue;
      }
      gr.voices = gr.members.map((x, i) => {
        const inst = insts[x.w];
        if (!inst) fail(gr.line, x.col, `o instrumento ${x.w} não existe. Crie com: inst ${x.w} strings midi=violins`);
        if (inst.drum) fail(gr.line, x.col, `${x.w} é bateria, e o grupo reparte as notas do acorde: tire ele do grupo ${name}`);
        const r = rangeOf(inst);
        return { name: x.w, lo: r[0], hi: r[1], home: Math.round(r[0] + 0.4 * (r[1] - r[0])), i };
      }).sort((a, b) => a.lo + a.hi - (b.lo + b.hi) || b.i - a.i);
    }

    // as camadas: cada instrumento existe e fica numa camada só (um grupo vale os instrumentos dele)
    const layerOf = {};
    for (const lay of layers) {
      lay.insts = lay.insts.flatMap((x) => (!insts[x.w] && groups[x.w] ? groups[x.w].members.map((m) => ({ w: m.w, col: x.col })) : [x]));
      for (const x of lay.insts) {
        if (!insts[x.w]) fail(lay.line, x.col, `o instrumento ${x.w} não existe. Crie com: inst ${x.w} pluck`);
        if (layerOf[x.w]) fail(lay.line, x.col, `o instrumento ${x.w} já está na camada ${layerOf[x.w].name} (linha ${layerOf[x.w].line}): um instrumento fica numa camada só`);
        layerOf[x.w] = lay;
      }
    }

    // as versões de cada escolha: a versão v é o pattern nome:v; a versão a também pode ser o próprio pattern nome
    const versionOf = (name, v) => patterns[`${name}:${v}`] || (v === 'a' ? patterns[name] : undefined);
    for (const name in chooses) {
      const c = chooses[name];
      for (const v of c.versions) {
        if (v === 'a' && patterns[name] && patterns[`${name}:a`]) fail(c.line, c.cols[v], `a versão a pode ser o pattern ${name} (linha ${patterns[name].line}) ou o ${name}:a (linha ${patterns[`${name}:a`].line}): apague um dos dois ou mude o nome`);
        if (!versionOf(name, v)) fail(c.line, c.cols[v], v === 'a' ? `a versão a não existe. Ela é o pattern ${name} (ou ${name}:a): crie com pattern ${name}` : `a versão ${v} não existe. Crie com: pattern ${name}:${v}`);
      }
    }

    // o arrange que falta iria logo depois da última linha escrita
    let lastLine = lines.length;
    while (lastLine > 0 && !stripComment(lines[lastLine - 1]).trim() && !lines[lastLine - 1].trim()) lastLine--;
    // os efeitos dão nome a arquivos (sons_coleta.wav): o nome não pode ser o de uma seção, o de outro efeito nem "loop"
    for (const [kind, list] of [['sfx', sfx], ['stinger', stingers]]) {
      for (const n in list) {
        const x = list[n];
        if (sections[n]) fail(x.line, x.col, `o ${kind} ${n} tem o nome da seção ${n} (linha ${sections[n].line}), e os arquivos dos dois teriam o mesmo nome. Mude um deles`);
        if (n === 'loop') fail(x.line, x.col, `loop é o nome do arquivo do loop (musica_loop.wav): dê outro nome ao ${kind}`);
      }
    }
    for (const n in stingers) if (sfx[n]) fail(stingers[n].line, stingers[n].col, `o stinger ${n} tem o nome do sfx ${n} (linha ${sfx[n].line}), e os arquivos dos dois teriam o mesmo nome. Mude um deles`);
    // um arquivo só de efeitos (sfx, stinger) não precisa de música
    const music = !!arrange || !(Object.keys(sfx).length || Object.keys(stingers).length);
    if (!arrange && music) fail(lastLine + 1, 1, 'falta o arrange (a ordem das seções). Ex.: arrange intro a b a');
    if (arrange && !arrange.list.length) fail(arrange.line, 1, 'o arrange está vazio. Ex.: arrange intro a b a');

    // ---------- da escrita para as notas ----------
    // o compasso e os grupos dele mudam de seção para seção (meter=7/8 beats=2+2+3): mNum, mDen, barWn e mGroups são os
    // da seção que está sendo escrita; fora das seções, os da música. SBW é o compasso da música
    let [mNum, mDen] = song.meter;
    let barWn = mNum / mDen; // um compasso, em semibreves
    let mGroups = song.beats || null;
    const SBW = barWn;
    // onde começa cada grupo do compasso (em semibreves, do começo do compasso)
    const groupStarts = (gs, den) => { const out = []; let a = 0; for (const g of gs) { out.push(a); a += g / den; } return out; };
    const strongPos = (s) => !!mGroups && groupStarts(mGroups, mDen).some((x) => Math.abs(x - s) < 1e-9);
    // o acento do começo de cada grupo, no chord, no arp e no euclid
    const accent = (s, v) => (strongPos(s) ? Math.min(1, v + 0.2) : v);
    // o tamanho escrito de uma seção e de um compasso
    const secWl = (s) => s.bars * (s.barWn || SBW);
    const bwOf = (b) => (b.meter ? b.meter[0] / b.meter[1] : SBW);
    const events = [], bars = [], secList = [];
    // as opções do timbre escritas numa seção: { inst, key, a, b, t0, t1 } (de a até b, de t0 a t1, em semibreves)
    const autos = [];
    const secLeads = {}; // a melodia de cada seção, quando ela escreve role=lead
    const key = song.key;
    const used = { patterns: new Set(), chords: new Set(), sections: new Set(), chooses: new Set(), groups: new Set() };
    // a linha de um grupo (cordas : chord hold dyn=p) vira uma linha para cada instrumento dele: as opções valem para
    // todos, e o chord dá a cada um a sua nota do acorde repartido
    const expandGroups = (items) => items.flatMap((it) => {
      const gr = it.kind !== 'play' && !insts[it.inst] && groups[it.inst];
      if (!gr) return [it];
      if (gr.kit) fail(it.line, it.instCol, `o grupo ${gr.name} é de bateria: ele junta as peças numa pauta da partitura, e não toca numa seção. Escreva a linha de cada peça (${gr.members[0].w} : x . x .), ou um pattern`);
      used.groups.add(gr.name);
      return gr.voices.map((v, idx) => Object.assign({}, it, { inst: v.name, grp: gr, idx }));
    });
    // as notas de cada instrumento no with= (play tema with=flauta): um grupo vale os instrumentos dele
    const withInsts = (it) => {
      const out = [], col = it.opts['@with'], txt = `with=${it.opts.with}`;
      const names = String(it.opts.with).split(',').filter(Boolean);
      if (!names.length) fail(it.line, col, `${txt}: diga o instrumento que toca o pattern. Ex.: with=flauta`);
      for (const w of names) {
        const gr = !insts[w] && groups[w];
        if (gr) used.groups.add(w);
        for (const nm of gr ? gr.members.map((m) => m.w) : [w]) {
          if (!insts[nm]) fail(it.line, col, `${txt}: o instrumento ${nm} não existe. Crie com: inst ${nm} lead midi=flute`);
          if (insts[nm].drum) fail(it.line, col, `${txt}: ${nm} é bateria, e o with= leva as notas do pattern para outro instrumento`);
          if (!out.includes(nm)) out.push(nm);
        }
      }
      return out;
    };
    // a voz de cada grupo no acorde de antes: cada voz anda o menos possível, também de uma seção para a outra
    const grpPrev = {};
    // os avisos de uma linha de grupo saem uma vez só
    const warned = new Set();
    const warn1 = (l, c, m) => { const k = `${l}|${c}|${m}`; if (!warned.has(k)) { warned.add(k); warn(l, c, m); } };

    // um pattern vira notas: devolve { length (semibreves), notes:[{inst,t,dur,midi,vel,line}] }
    const patCache = {};
    function patternNotes(p) {
      // (o mesmo pattern num compasso de outro tamanho é outra conta)
      const ck = `${p.kind}:${p.name}|${mNum}/${mDen}|${mGroups ? mGroups.join('+') : ''}`, free = p.kind === 'stinger';
      if (patCache[ck]) return patCache[ck];
      const notes = [];
      let length = 0, followed = false;
      const lens = [];
      for (const tr of p.tracks) {
        const inst = insts[tr.inst];
        if (!inst) fail(tr.line, tr.instCol, `o instrumento ${tr.inst} não existe. Crie com: inst ${tr.inst} pluck`);
        const o = Object.assign({}, p.opts, tr.opts);
        const step = o.step !== undefined ? fraction(o.step) : 1 / 16;
        if (!(step > 0)) fail(tr.line, tr.instCol, `step=${o.step} não é uma duração. Use 1/8, 1/16, 1/8. (pontuada), 1/8t (de tercina)…`);
        const spb = barWn / step;
        if (Math.abs(spb - Math.round(spb)) > 1e-9) fail(tr.line, tr.instCol, `step=${o.step} não divide o compasso ${mNum}/${mDen}`);
        const oct = o.oct !== undefined ? Number(o.oct) : 4;
        // follow=chord: os graus contam a partir do acorde de cada compasso (o 1 é a fundamental, o 3 e o 5 são os dele)
        if (o.follow !== undefined && o.follow !== 'chord') fail(tr.opts.follow !== undefined ? tr.line : p.line, tr.opts.follow !== undefined ? tr.opts['@follow'] : p.opts['@follow'], `follow=${o.follow}: o valor é chord (follow=chord: os graus seguem o acorde de cada compasso)`);
        if (tr.opts.follow !== undefined && inst.drum) fail(tr.line, tr.opts['@follow'], `follow=chord é para as notas, e ${tr.inst} é bateria`);
        const follow = !free && !inst.drum && o.follow === 'chord';
        if (follow) followed = true;
        // ahead=1/8: o follow=chord troca de acorde uma colcheia antes do compasso (o baixo da salsa e do jazz)
        const aheadAt = tr.opts.ahead !== undefined ? [tr.line, tr.opts['@ahead']] : [p.line, p.opts['@ahead']];
        const ahead = o.ahead !== undefined ? fraction(String(o.ahead)) : 0;
        if (o.ahead !== undefined && !(ahead > 0 && ahead < barWn)) fail(aheadAt[0], aheadAt[1], `ahead=${o.ahead}: é o quanto antes do compasso a nota troca de acorde, uma duração menor que o compasso. Ex.: ahead=1/8`);
        if (o.ahead !== undefined && !follow) warn1(aheadAt[0], aheadAt[1], `ahead=${o.ahead} só vale com follow=chord: os graus de ${p.name}/${tr.inst} contam do tom, e não do acorde`);
        const vel = velOpt(o, tr.line, 0.8);
        // gate=: quanto da duração escrita a nota soa (sem ele, soa inteira, como sempre)
        const gate = o.gate !== undefined ? num(o, 'gate', 1, tr.line) : 1;
        if (!(gate > 0)) fail(tr.line, (tr.opts['@gate'] || p.opts['@gate'] || tr.instCol), `gate=${o.gate}: use um número maior que 0, como 0.85 (a nota soa 85% do passo)`);
        // bend=: em quantos segundos a nota que se curva (3b>3) chega na outra (sem ele, num quarto da nota)
        const bendAt = tr.opts.bend !== undefined ? [tr.line, tr.opts['@bend']] : [p.line, p.opts['@bend']];
        const bend = o.bend !== undefined ? num(o, 'bend', null, bendAt[0]) : null;
        if (bend !== null && !(bend >= 0.01 && bend <= 4)) fail(bendAt[0], bendAt[1], `bend=${o.bend}: são os segundos que a nota que se curva (3b>3) leva para chegar na outra, de 0.01 a 4. Ex.: bend=0.15`);
        let bent = false;
        const first = notes.length;
        const rng = mulberry32(hash(`${song.seed}|${p.name}|${tr.inst}|${tr.line}`));
        const pick = () => vel[0] + (vel[1] - vel[0]) * rng();
        const feel = feelOf(o, step), skin = SKIN_TYPES.has(inst.type);
        // euclid 3 8: as batidas espalhadas por igual, e o ciclo repete até fechar compassos inteiros
        let toks = tr.steps;
        // rhythm samba: a parte deste instrumento no ritmo com nome, repetida até fechar compassos inteiros
        if (toks.length && toks[0].w === 'rhythm') {
          const e = toks[0];
          if (!inst.drum) fail(tr.line, e.col, `o rhythm é para a bateria e a percussão, e ${tr.inst} é ${inst.type}. Ex.: surdo : rhythm samba`);
          if (o.step !== undefined && Math.abs(step - 1 / 16) > 1e-9) {
            if (tr.opts.step !== undefined) fail(tr.line, tr.opts['@step'], `o rhythm escreve em semicolcheias: tire o step=${o.step} desta linha`);
            fail(tr.line, e.col, `o rhythm escreve em semicolcheias, e o pattern ${p.name} tem step=${o.step} (linha ${p.line}): ponha o rhythm num pattern sem o step=`);
          }
          const rp = rhythmPart(toks.slice(1).map((x) => x.w), inst.type, tr.inst);
          if (rp.error) fail(tr.line, (toks[rp.at + 1] || e).col, rp.error);
          if (!rp.r.meters.includes(`${mNum}/${mDen}`)) warn(tr.line, toks[1].col, `${rp.r.what} é em ${orList(rp.r.meters)}, e aqui o compasso é ${mNum}/${mDen}: a volta do ritmo (${rp.grid.length} semicolcheias) atravessa o compasso`);
          const n = rp.grid.length, spbN = Math.round(spb);
          let total = n;
          while (total % spbN && total < 4 * spbN) total += n;
          if (total % spbN) total = Math.ceil(n / spbN) * spbN;
          toks = [];
          for (let i = 0; i < total; i++) toks.push({ w: rp.grid[i % n], col: e.col });
        }
        if (toks.length && toks[0].w === 'euclid') {
          const e = toks[0], nums = toks.slice(1).map((x) => Number(x.w));
          const ex = `${tr.inst} : euclid 3 8 (três batidas em oito passos)`;
          if (!inst.drum) fail(tr.line, e.col, `o euclid é para a bateria, e ${tr.inst} é ${inst.type}. Ex.: ${ex}`);
          if (nums.length < 2 || nums.length > 3 || nums.some((v) => !Number.isInteger(v))) fail(tr.line, e.col, `o euclid pede as batidas e os passos, e um giro se quiser: euclid 3 8 (ou euclid 3 8 2). Ex.: ${ex}`);
          const [k, n, r = 0] = nums;
          if (!(n >= 1 && n <= 64)) fail(tr.line, toks[2].col, `euclid ${k} ${n}: os passos vão de 1 a 64`);
          if (!(k >= 0 && k <= n)) fail(tr.line, toks[1].col, `euclid ${k} ${n}: as batidas vão de 0 a ${n} (não cabem mais batidas que passos)`);
          const cyc = euclid(k, n, r), spbN = Math.round(spb);
          let total = n;
          while (total % spbN && total < 4 * spbN) total += n;
          if (total % spbN) total = Math.ceil(n / spbN) * spbN;
          toks = [];
          // (com beats=, a batida no começo de um grupo é forte)
          for (let i = 0; i < total; i++) toks.push({ w: cyc[i % n] ? (strongPos((i % spbN) * step) ? 'X' : 'x') : '.', col: e.col });
        }

        // conferir os compassos marcados com |
        let group = [], barNo = 1, idx = 0, sawBar = false;
        const checkGroup = (g, isEnd) => {
          if (!g.length) return;
          if (!free && g.length !== Math.round(spb) && (sawBar || !isEnd)) {
            warn(tr.line, g[0].col, `o compasso ${barNo} de ${p.name}/${tr.inst} tem ${g.length} passos de ${fmtFrac(step)}, e o ${mNum}/${mDen} pede ${Math.round(spb)}. Tire ou junte notas.`);
          }
        };
        let cur = null;
        // o que toda nota desta linha leva: o balanço, o tempo solto e, com ?, a chance de tocar
        const mark = (n, prob, at) => {
          if (feel.sw) n.sw = feel.sw;
          if (feel.loose) n.loose = feel.loose;
          if (prob !== null) { n.prob = prob; n.pt = at; }
          return n;
        };
        for (const s of toks) {
          if (s.w === '|') { sawBar = true; checkGroup(group, false); group = []; barNo++; continue; }
          group.push(s);
          const t = idx * step;
          idx++;
          if (s.w === '.') { cur = null; continue; }
          if (s.w === '-') {
            if (cur) cur.dur += step;
            else if (idx === 1) warn(tr.line, s.col, `o - no começo de ${p.name}/${tr.inst} não segura nada (não tem nota antes). Use . para esperar.`);
            continue;
          }
          // x? toca metade das vezes; x?0.3, três vezes em dez (sorteado em cada volta)
          let w = s.w, prob = null;
          const q = /\?([\d.]*)$/.exec(w);
          if (q) {
            prob = q[1] === '' ? 0.5 : Number(q[1]);
            if (!(prob > 0 && prob <= 1)) fail(tr.line, s.col, `${s.w}: depois do ? vem a chance de tocar, de 0 a 1 (x?0.3 toca três vezes em dez; x? sozinho, metade das vezes)`);
            w = w.slice(0, q.index);
          }
          if (inst.drum) {
            // x3: três batidas no passo (o rufo)
            const d = /^([xX])(\d*)$/.exec(w);
            if (!d) fail(tr.line, s.col, `${tr.inst} é bateria: use x (toca), X (forte), x3 (três batidas no passo), x? (às vezes) ou . (espera)`);
            const hits = d[2] === '' ? 1 : Number(d[2]);
            if (!(hits >= 1 && hits <= 16)) fail(tr.line, s.col, `${s.w}: o número depois do x diz quantas batidas cabem no passo, de 1 a 16`);
            for (let j = 0; j < hits; j++) {
              const nn = { inst: tr.inst, t: t + (j * step) / hits, dur: step / hits, midi: null, vel: d[1] === 'X' ? 1 : pick(), line: tr.line, col: s.col, kind: 'pat' };
              // na percussão do mundo, o X é o outro toque (o aberto, o grave): ele vai na nota
              if (skin && d[1] === 'X') nn.X = 1;
              cur = mark(nn, prob, t);
              notes.push(cur);
            }
            continue;
          }
          // uma nota: um grau (5, 7#, 3', 7,) ou um nome (A4); o grau escrito vai junto (para o tom de outra seção, o
          // up= e o follow=chord)
          const one = (x) => {
            const m = /^(\d+)([#b]?)([',]*)$/.exec(x);
            if (!m) return { midi: T.parseNoteName(x), dg: null };
            if (Number(m[1]) < 1) fail(tr.line, s.col, 'os graus começam no 1');
            const acc = m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0, shift = (m[3].match(/'/g) || []).length - (m[3].match(/,/g) || []).length;
            return { midi: T.degreeToMidi(key, Number(m[1]), acc, shift, oct), dg: [Number(m[1]), acc, shift, oct, follow, ahead] };
          };
          // 3b>3: a nota sai do 3b e chega no 3 durante a nota (5>6>5: sobe e volta)
          const pieces = w.split('>');
          if (pieces.length > 1 && pieces.some((x) => x === '')) fail(tr.line, s.col, `${s.w}: dos dois lados do > vem uma nota, e a nota sai da primeira e chega na outra. Ex.: 3b>3 (a terça menor sobe até a maior), 5>6>5 (sobe e volta)`);
          const pts = pieces.map(one);
          if (pieces.length === 1 && pts[0].midi === null) fail(tr.line, s.col, `"${s.w}" não é um passo. Use um grau (5, 7#, 3', 7,), uma nota (A4), - (segura) ou . (pausa)`);
          const bad = pts.findIndex((x) => x.midi === null);
          if (bad >= 0) fail(tr.line, s.col, `"${pieces[bad]}" (em ${s.w}) não é uma nota: dos dois lados do > vem um grau (3b>3) ou um nome (Eb4>E4)`);
          const midi = pts[0].midi;
          cur = mark({ inst: tr.inst, t, dur: step, midi, vel: pick(), line: tr.line, col: s.col, kind: 'pat' }, prob, t);
          // (o grau escrito fica fora das notas copiadas)
          if (pts[0].dg) Object.defineProperty(cur, 'dg', { value: pts[0].dg });
          if (pts.length > 1) {
            const far = pts.find((x) => Math.abs(x.midi - midi) > 24);
            if (far) fail(tr.line, s.col, `${s.w}: a nota que se curva vai até duas oitavas (24 semitons) longe da primeira`);
            if (pts.some((x, k) => k && x.midi === pts[k - 1].midi)) warn1(tr.line, s.col, `${s.w}: as duas notas de um > são a mesma, e ali a nota não se curva`);
            if (NO_BEND.has(inst.type)) warn1(tr.line, s.col, `${tr.inst} é ${inst.type}, que não curva a nota: o ${s.w} toca só a primeira. A nota se curva no synth (e nos nomes prontos dele), no fm, no pluck, no pad, no bass, nas cordas e nos sopros da orquestra e nas cordas beliscadas (a guitarra, o violão, o sitar…)`);
            cur.path = pts.slice(1).map((x) => x.midi);
            if (bend !== null) cur.bend = bend;
            Object.defineProperty(cur, 'pp', { value: pts.slice(1) });
            bent = true;
          }
          notes.push(cur);
        }
        checkGroup(group, true);
        if (gate !== 1) for (let k = first; k < notes.length; k++) notes[k].dur *= gate;
        if (tr.opts.bend !== undefined && !bent) warn1(tr.line, tr.opts['@bend'], `bend=${tr.opts.bend} não muda nada: nenhum passo de ${p.name}/${tr.inst} se curva. Ex.: 3b>3 (a nota sai do 3b e chega no 3)`);
        if (!free && !sawBar && idx % Math.round(spb) !== 0) {
          warn(tr.line, tr.instCol, `${p.name}/${tr.inst} tem ${idx} passos de ${fmtFrac(step)}: não fecha o compasso (${Math.round(spb)} por compasso${mNum !== song.meter[0] || mDen !== song.meter[1] ? ` no ${mNum}/${mDen}` : ''})`);
        }
        length = Math.max(length, idx * step);
        lens.push([tr, idx * step]);
      }
      if (p.opts.bend !== undefined && !notes.some((n) => n.path)) warn1(p.line, p.opts['@bend'], `bend=${p.opts.bend} não muda nada: nenhum passo do ${p.kind} ${p.name} se curva. Ex.: 3b>3 (a nota sai do 3b e chega no 3)`);
      const res = { length: Math.max(barWn, Math.ceil(length / barWn - 1e-9) * barWn), raw: length, notes, follow: followed };
      // a linha curta num pattern longo toca uma vez só, e espera o pattern voltar: quase sempre é sem querer
      const fmtBars = (x) => { const n = Math.round((x / barWn) * 100) / 100; return n === 1 ? '1 compasso' : n < 1 ? `${String(n).replace('.', ',')} compasso` : `${String(n).replace('.', ',')} compassos`; };
      if (!free) for (const [tr, ln] of lens) {
        if (ln > 0 && ln <= res.length / 2 + 1e-9) warn1(tr.line, tr.instCol, `${p.name}/${tr.inst} dura ${fmtBars(ln)}, e o pattern ${p.name} dura ${fmtBars(res.length)}: ela toca uma vez só, no começo, e espera o pattern voltar. Para repetir, ponha a linha num pattern dela (play ${p.name} outro); se for de propósito, complete com . até o fim`);
      }
      patCache[ck] = res;
      return res;
    }

    // x?: a nota toca ou não, sorteado pelo instrumento e pelo lugar dela na música (cada volta sorteia de novo;
    // as batidas de um x3? vão juntas, porque o sorteio é o do começo do passo)
    const chance = (n, at) => mulberry32(hash(`${song.seed}|talvez|${n.inst}|${at.toFixed(6)}|${n.midi}`))() < n.prob;

    const withFeel = (e, feel) => { if (feel.sw) e.sw = feel.sw; if (feel.loose) e.loose = feel.loose; return e; };

    // os acordes no tom de uma seção (key=): os graus mudam de nota; os nomes (Dm) ficam
    const progCache = new Map();
    function progIn(prog, k) {
      if (k === song.key) return prog.list;
      const ck = `${prog.name}|${k.name}`;
      if (!progCache.has(ck)) {
        const list = [];
        for (const x of prog.toks) if (x.w !== '|') list.push(x.w === '-' ? list[list.length - 1] : T.parseChord(k, x.w));
        progCache.set(ck, list);
      }
      return progCache.get(ck);
    }
    // o ritmo escrito depois do gerador (chord x . . x . . x .): um compasso, ou vários entre |, que se repete
    function rhythmOf(it) {
      const name = it.gen[0].w, ex = `${name} x . . x . . x .`, groups = [[]];
      for (const x of it.gen.slice(1)) {
        if (x.w === '|') { groups.push([]); continue; }
        if (!/^[xX.-]$/.test(x.w)) fail(it.line, x.col, `"${x.w}" no ritmo do ${name}: use x (toca), X (forte), - (segura) ou . (espera). Ex.: ${ex}`);
        groups[groups.length - 1].push(x);
      }
      const gs = groups.filter((g) => g.length);
      if (!gs.length) fail(it.line, it.gen[0].col, `o ritmo do ${name} não tem passos. Ex.: ${ex}`);
      const per = gs[0].length;
      for (const g of gs) if (g.length !== per) fail(it.line, g[0].col, `os compassos do ritmo do ${name} têm tamanhos diferentes (${gs.map((x) => x.length).join(', ')} passos): cada compasso, entre as |, tem os mesmos passos`);
      const flat = gs.flat(), hits = [];
      if (flat[0].w === '-') fail(it.line, flat[0].col, `o ritmo do ${name} começa com -, e não tem batida antes para segurar. Use x (toca) ou . (espera)`);
      let open = null;
      flat.forEach((x, i) => {
        if (x.w === 'x' || x.w === 'X') { open = { i, len: 1, strong: x.w === 'X' }; hits.push(open); } else if (x.w === '-') { if (open) open.len++; } else open = null;
      });
      return { per, step: barWn / per, cycle: gs.length, hits };
    }
    // a fundamental do acorde numa faixa de uma oitava em volta do mi da oitava (oct=2: de sol# 1 a sol 2)
    const rootIn = (ch, oct) => { const low = 12 * (oct + 1) - 4, b = ch.bass !== undefined ? ch.bass : ch.root; return low + (((b - low) % 12) + 12) % 12; };
    // o baixo que anda: as notas do acorde subindo e descendo, e a última, meio tom ao lado da fundamental seguinte
    function walkLine(ch, nx, oct, n) {
      const low = 12 * (oct + 1) - 4, r = low + (((ch.root - low) % 12) + 12) % 12;
      if (n <= 1) return [rootIn(ch, oct)];
      const ints = ch.ints.map((i) => ((i % 12) + 12) % 12), has = (lo, hi) => ints.find((i) => i >= lo && i <= hi);
      const third = has(3, 4) ?? has(2, 2) ?? has(5, 5) ?? 4, fifth = has(6, 8) ?? 7, top = has(9, 11) ?? 12;
      const shape = [0, third, fifth, top, fifth, third], out = [];
      if (ch.bass !== undefined) {
        // com o baixo trocado (G/B), sobe pelas notas do acorde a partir do baixo: si, ré, sol, si
        const b0 = rootIn(ch, oct), ups = [...new Set(ch.ints.map((i) => (((ch.root + i - ch.bass) % 12) + 12) % 12))].filter((x) => x).sort((x, y) => x - y);
        const st = [0].concat(ups.slice(0, 2), [ups[2] !== undefined ? ups[2] : 12]), sh = st.concat([st[2], st[1]]);
        for (let k = 0; k < n - 1; k++) out.push(b0 + sh[k % sh.length]);
      } else for (let k = 0; k < n - 1; k++) out.push(r + shape[k % shape.length]);
      const last = out[out.length - 1], nr = rootIn(nx, oct);
      const cands = [nr - 12, nr, nr + 12].filter((x) => x >= low - 3 && x <= low + 20);
      const target = (cands.length ? cands : [nr]).reduce((a, x) => (Math.abs(x - last) < Math.abs(a - last) ? x : a));
      let ap = target > last ? target - 1 : target + 1;
      if (ap === last) ap = target > last ? target + 1 : target - 1;
      out.push(ap);
      return out;
    }
    // o andamento no tempo da música (em semibreves escritas): o do song, ou o da seção (que pode andar de a até b)
    const tempoAt = (u) => {
      for (const s of secList) {
        if (!s.tempo || u < s.start - 1e-9 || u >= s.start + secWl(s) - 1e-9) continue;
        return s.tempo[0] + (s.tempo[1] - s.tempo[0]) * (u - s.start) / secWl(s);
      }
      return song.tempo;
    };
    const barKeys = []; // o tom de cada compasso (só quando a seção tem key= ou mode=)

    // ---------- a música muito longa: um aviso acima de 30 min, e um erro acima do que o WAV guarda ----------
    // A conta sai do arrange, antes das notas: um bars= errado (bars=200000) daria milhões de notas antes do erro.
    // O andamento de cada seção entra (tempo=96>70 anda em linha reta, como no relógio da música)
    if (arrange) {
      let sec = 0, nb = 0;
      const per = {};
      for (const sx of arrange.list) {
        const s = sections[sx.w], n = s ? Number(s.opts.bars || 4) : NaN;
        if (!(n >= 1) || !Number.isInteger(n)) continue;
        const L = n * (s.meter ? s.meter[0] / s.meter[1] : barWn), [a, b] = s.tempo || [song.tempo, song.tempo];
        sec += Math.abs(b - a) < 1e-9 ? L * 240 / a : 240 * L / (b - a) * Math.log(b / a);
        nb += n; per[sx.w] = (per[sx.w] || 0) + n;
      }
      if (sec > LONG_SEC) {
        const big = Object.keys(per).reduce((x, k) => (per[k] > per[x] ? k : x));
        const what = `a música tem ${longDur(sec)} (${String(nb).replace(/\B(?=(\d{3})+(?!\d))/g, '.')} compasso${nb > 1 ? 's' : ''})`;
        const fix = `Confira o bars= da seção ${big} e o arrange`;
        if (sec > WAV_SEC) fail(arrange.line, 1, `${what}, e o WAV só guarda até 6 h 12 min de som. ${fix}`);
        warn(arrange.line, 1, `${what}. ${fix}`);
      }
    }

    let t0 = 0, loopStart = null;
    const occ = {};
    for (const sx of arrange ? arrange.list : []) {
      const sec = sections[sx.w], ai = arrange.list.indexOf(sx);
      if (!sec) fail(arrange.line, sx.col, `a seção ${sx.w} não existe. Crie com: section ${sx.w} bars=4`);
      used.sections.add(sx.w);
      if (arrange.opts.loop === sx.w && loopStart === null) loopStart = t0;
      occ[sx.w] = (occ[sx.w] || 0) + 1;
      const nBars = Number(sec.opts.bars || 4);
      if (!(nBars >= 1) || !Number.isInteger(nBars)) fail(sec.line, sec.opts['@bars'], `bars=${sec.opts.bars} deve ser um número inteiro, 1 ou mais`);
      // o compasso desta seção (meter=7/8) e os grupos dele (beats=2+2+3). Sem meter=, os da música; com um meter=
      // diferente do da música e sem beats=, nenhum grupo
      [mNum, mDen] = sec.meter || song.meter;
      barWn = mNum / mDen;
      const sameMeter = !sec.meter || (sec.meter[0] === song.meter[0] && sec.meter[1] === song.meter[1]);
      mGroups = sec.opts.beats !== undefined ? beatsOf(sec.opts.beats, sec.line, sec.opts['@beats'], [mNum, mDen]) : sameMeter ? song.beats || null : null;
      const rub = sec.rubato !== undefined ? sec.rubato : song.rubato || 0;
      const len = nBars * barWn;
      let prog = null;
      if (sec.opts.chords) {
        prog = chords[sec.opts.chords];
        if (!prog) fail(sec.line, sec.opts['@chords'], `os acordes ${sec.opts.chords} não existem. Crie com: chords ${sec.opts.chords} : i iv V i`);
        used.chords.add(prog.name);
      }
      const skey = sec.key || key, plist = prog ? progIn(prog, skey) : null;
      const chordAt = (b) => (plist ? plist[b % plist.length] : null);
      // os acordes de um compasso (C,G: dois, meio compasso cada), com o começo e o fim de cada um no compasso
      const piecesAt = (b) => {
        const ch = chordAt(b);
        if (!ch || !ch.split) return [{ ch, a: 0, z: barWn, i: 0 }];
        const n = ch.split.length;
        return ch.split.map((c, i) => ({ ch: c, a: (i * barWn) / n, z: ((i + 1) * barWn) / n, i }));
      };
      const pieceAt = (ps, s) => { for (const p of ps) if (s < p.z - 1e-9) return p; return ps[ps.length - 1]; };
      const firstOf = (ch) => (ch && ch.split ? ch.split[0] : ch);
      const pcsOf = (ch) => (ch.split ? [...new Set(ch.split.flatMap((c) => pcsOf(c)))] : [...new Set(ch.ints.map((i) => (ch.root + i) % 12).concat(ch.bass !== undefined ? [ch.bass] : []))]);
      const sl = { name: sec.name, start: t0, bars: nBars, line: sec.line };
      if (sec.tempo) sl.tempo = sec.tempo;
      if (sec.key) sl.key = skey;
      if (sec.meter) { sl.meter = [mNum, mDen]; sl.barWn = barWn; }
      if (mGroups) sl.beats = mGroups;
      if (rub > 0) sl.rubato = rub;
      if (sec.fermata) sl.fermata = sec.fermata;
      secList.push(sl);
      for (let b = 0; b < nBars; b++) {
        const ch = chordAt(b);
        const bo = { start: t0 + b * barWn, section: sec.name, chord: ch ? ch.name : '', pcs: ch ? pcsOf(ch) : null };
        // o compasso de cada compasso, quando a seção escreve o dela (sem ele, o da música: song.meter, song.beats)
        if (sec.meter || sec.opts.beats !== undefined) { bo.meter = [mNum, mDen]; if (mGroups) bo.beats = mGroups; }
        bars.push(bo);
        if (sec.key) barKeys[bars.length - 1] = skey;
      }
      // o acorde depois do último compasso: o primeiro da seção seguinte (ou da do loop, no fim)
      const nextChord = () => {
        const nm = ai + 1 < arrange.list.length ? arrange.list[ai + 1].w : arrange.opts.loop;
        const ns = nm && sections[nm], np = ns && ns.opts.chords && chords[ns.opts.chords];
        return firstOf(np ? progIn(np, ns.key || key)[0] : chordAt(nBars));
      };

      // o acorde repartido de um grupo, compasso a compasso (o primeiro instrumento calcula, os outros leem)
      const grpNotes = {};
      const groupChord = (it, b, p) => {
        const k = `${it.line}|${b}|${p ? p.i : 0}`;
        if (!grpNotes[k]) {
          const gr = it.grp, ch = p ? p.ch : firstOf(chordAt(b)), r = T.voiceGroup(ch, gr.voices, grpPrev[gr.name]);
          grpPrev[gr.name] = r.notes;
          grpNotes[k] = r.notes;
          if (!r.ok && occ[sx.w] === 1) {
            const bar = bars.length - nBars + b + 1;
            warn(it.line, it.instCol, `no compasso ${bar}, o acorde ${ch.name} não cabe nas faixas do grupo ${gr.name}: ${r.level === 2 ? 'dois instrumentos tocam a mesma nota' : 'as vozes se cruzam'}. Ponha no grupo um instrumento mais agudo ou mais grave, ou troque o midi= de um deles`, { bars: [bar, bar] });
          }
        }
        return grpNotes[k][it.idx];
      };
      for (const it of expandGroups(sec.items)) {
        const rng = mulberry32(hash(`${song.seed}|${sec.name}|${occ[sx.w]}|${it.line}`));
        if (it.kind === 'play') {
          for (const px of it.pats) {
            // play tema: a versão escolhida no choose tema (play tema:b toca sempre a b)
            const ch = chooses[px.w];
            const p = ch ? versionOf(px.w, ch.use) : patterns[px.w];
            if (!p) fail(it.line, px.col, `o pattern ${px.w} não existe`);
            used.patterns.add(p.name);
            if (ch) used.chooses.add(px.w);
            const pn = patternNotes(p);
            if (pn.length > len + 1e-9 && occ[sx.w] === 1) {
              warn(it.line, px.col, `o pattern ${p.name} tem ${pn.length / barWn} compassos e a seção ${sec.name} só ${nBars}: o fim dele não toca`);
            }
            const velMul = it.opts.vel !== undefined ? Number(it.opts.vel) : 1;
            // with=flauta: as notas do pattern tocam na flauta, no lugar do instrumento escrito nele (a bateria fica de fora)
            const withs = it.opts.with !== undefined ? withInsts(it) : null;
            if (withs && pn.notes.every((n) => n.midi === null)) fail(it.line, it.opts['@with'], `o pattern ${p.name} só tem bateria: o with= leva as notas dele para outro instrumento`);
            if (withs && pn.notes.some((n) => n.path)) for (const w of withs) if (NO_BEND.has(insts[w].type)) warn1(it.line, it.opts['@with'], `${w} é ${insts[w].type}, que não curva a nota: as notas que se curvam no pattern ${p.name} (3b>3) tocam só a primeira`);
            const up = it.opts.up !== undefined ? Number(it.opts.up) : 0;
            if (pn.follow && !prog) fail(it.line, px.col, `o pattern ${p.name} segue o acorde (follow=chord), e a seção ${sec.name} não tem chords=`);
            // a nota no tom da seção, up= graus acima, e no acorde do compasso (follow=chord)
            const noteIn = (n, at) => {
              const dg = n.dg;
              if (dg && dg[4]) {
                // (com ahead=, o acorde de um pouco depois; depois do último compasso, o da seção seguinte)
                const a2 = at + (dg[5] || 0), b = Math.floor(a2 / barWn + 1e-9);
                const ch = b >= nBars ? firstOf(nextChord()) : pieceAt(piecesAt(b), a2 - b * barWn).ch;
                return T.chordDegreeToMidi(skey, ch, dg[0] + up, dg[1], dg[2], dg[3]);
              }
              if (dg) return T.degreeToMidi(skey, dg[0] + up, dg[1], dg[2], dg[3]);
              return T.shiftInScale(skey, n.midi, up);
            };
            for (let off = 0; off < len - 1e-9; off += pn.length) {
              for (const n of pn.notes) {
                if (off + n.t >= len - 1e-9) continue;
                if (n.prob !== undefined && !chance(n, t0 + off + n.pt)) continue;
                const ev = Object.assign({}, n, { t: t0 + off + n.t, dur: Math.min(n.dur, len - off - n.t), vel: n.vel * velMul, play: it.line, pattern: p.name });
                if (n.midi !== null && (up || (n.dg && (n.dg[4] || skey !== key)))) ev.midi = noteIn(n, off + n.t);
                // a nota que se curva: cada nota do caminho também no tom da seção, no up= e no acorde
                if (n.path) ev.path = n.pp.map((x) => (up || (x.dg && (x.dg[4] || skey !== key)) ? noteIn(x, off + n.t) : x.midi));
                if (!withs) events.push(ev);
                else if (n.midi !== null) for (const w of withs) events.push(Object.assign({}, ev, { inst: w, line: it.line, col: it.opts['@with'], with: true }));
              }
            }
          }
          continue;
        }
        const inst = insts[it.inst];
        if (!inst) fail(it.line, it.instCol, `o instrumento ${it.inst} não existe. Crie com: inst ${it.inst} pad`);
        // as opções do timbre escritas aqui valem só nesta seção; com a>b, vão de a até b ao longo dela
        const tone = [...new Set(INST_OPTS.common.concat(INST_OPTS[inst.type], FX_SECTION))].filter((k) => k !== 'midi' && k !== 'voice' && k !== 'sound');
        const genOpts = it.kind === 'gen' ? ['oct', 'vel', 'gate'].concat(FEEL) : [];
        for (const k of Object.keys(it.opts)) {
          if (k[0] === '@' || genOpts.includes(k)) continue;
          const col = it.opts['@' + k];
          // role=lead numa seção: a melodia desta seção é este instrumento (e os outros com role=lead nela)
          if (k === 'role') {
            if (String(it.opts[k]) !== 'lead') fail(it.line, col, `role=${it.opts[k]}: o papel que o Ferret conhece é role=lead, a melodia; numa seção, ele diz quem é a melodia ali`);
            (secLeads[sec.name] || (secLeads[sec.name] = new Set())).add(it.inst);
            continue;
          }
          if (!tone.includes(k)) {
            const where = it.grp ? `de cada instrumento do grupo ${it.grp.name}` : `do inst ${it.inst}`;
            if (occ[sx.w] === 1 && (k === 'midi' || k === 'voice' || k === 'sound')) warn1(it.line, col, `o ${k}= vale o instrumento inteiro: escreva na linha ${where}`);
            else if (occ[sx.w] === 1 && FX_OPTS.includes(k)) warn1(it.line, col, `a opção ${k}= vale o instrumento inteiro: escreva na linha ${where}. Numa seção, da mesa de efeitos, só o echo.mix=, o drive= e o crush=`);
            else if (occ[sx.w] === 1) warn1(it.line, col, ['oct', 'vel', 'gate'].concat(FEEL).includes(k) ? `a opção ${k}= só vale numa linha com gerador (chord, arp, root); ela é ignorada` : `a opção ${k}= não existe aqui; ela é ignorada. Use as do gerador (oct, vel, gate, swing, loose) ou as do timbre ${inst.type}: ${tone.join(', ')}`);
            continue;
          }
          // o balanço (cut=300~2400@1/8), o jeito dele (lfo=) e o recorte (chop=): valem a seção inteira
          if (k === 'lfo' || k === 'chop' || String(it.opts[k]).includes('~')) {
            const v = String(it.opts[k]);
            let L = null;
            if (k === 'lfo') { if (!LFO_SHAPES.includes(v)) fail(it.line, col, lfoShapeErr(v)); }
            else if (k === 'chop') { if (!parseChop(v)) fail(it.line, col, chopErr(v)); }
            else L = lfoOf(k, v, it.line, col, true, occ[sx.w] !== 1);
            const dup = autos.find((a) => a.inst === it.inst && a.key === k && a.t0 === t0);
            if (dup) fail(it.line, col, `o ${k}= de ${it.inst} já está escrito nesta seção, na linha ${dup.line}. Deixe um só`);
            autos.push(Object.assign({ inst: it.inst, key: k, a: L ? L.a : v, b: L ? L.a : v, t0, t1: t0 + len, line: it.line, col }, L ? { lfo: L } : {}, it.grp ? { grp: it.grp.name } : {}));
            continue;
          }
          const parts = String(it.opts[k]).split('>');
          let vals = parts.map(k === 'dyn' ? dynValue : k === 'vowel' ? vowelValue : Number);
          if (k === 'vowel' && (parts.length > 2 || vals.some((v) => !Number.isFinite(v)))) fail(it.line, col, vowelErr(it.opts[k]));
          // a onda troca de uma vez, na seção inteira (não anda de uma à outra)
          if (k === 'wave') {
            if (parts.length > 1 || !waveOk(it.opts[k])) fail(it.line, col, `wave=${it.opts[k]}: a onda vale a seção inteira (sem >): ${WAVES.join(', ')}, ou duas juntas (wave=saw+square)`);
            vals = [String(it.opts[k])];
          } else if (k === 'art') {
            // o jeito de tocar também vale a seção inteira
            if (parts.length > 1 || !ARTS.includes(String(it.opts[k]))) fail(it.line, col, `art=${it.opts[k]}: o jeito de tocar vale a seção inteira (sem >): ${ARTS.join(', ')}`);
            vals = [String(it.opts[k])];
            const miss = artMiss(inst.type, vals[0], it.inst);
            if (miss) warn1(it.line, col, miss);
          } else if (k === 'dyn' && (parts.length > 2 || vals.some((v) => !Number.isFinite(v)))) {
            fail(it.line, col, `dyn=${it.opts[k]}: a força vai de ppp a fff (ppp, pp, p, mp, mf, f, ff, fff) ou de 0 a 1; com >, anda ao longo da seção (dyn=pp>f)`);
          } else if (parts.length > 2 || vals.some((v) => !Number.isFinite(v))) fail(it.line, col, `${k}=${it.opts[k]}: use um número (${k}=1200) ou dois, de um ao outro ao longo da seção (${k}=400>4000)`);
          if (/^(cut|tune)$/.test(k) && vals.some((v) => v <= 0)) fail(it.line, col, `${k}=${it.opts[k]}: a frequência precisa ser maior que 0`);
          if (k === 'players' && vals.some((v) => !(Number.isInteger(v) && v >= 1 && v <= 16))) fail(it.line, col, `players=${it.opts[k]}: quantos músicos tocam, um número inteiro de 1 a 16 (ou dois: players=2>6 vai entrando gente ao longo da seção)`);
          const dup = autos.find((a) => a.inst === it.inst && a.key === k && a.t0 === t0);
          if (dup) fail(it.line, col, `o ${k}= de ${it.inst} já está escrito nesta seção, na linha ${dup.line}. Deixe um só`);
          autos.push(Object.assign({ inst: it.inst, key: k, a: vals[0], b: vals[vals.length - 1], t0, t1: t0 + len, line: it.line, col }, it.grp ? { grp: it.grp.name } : {}));
        }
        if (it.kind === 'set') continue;
        // o acorde de quinta (chord power 1/8, strum power x . x x): a fundamental, a quinta e a oitava, sempre nessa
        // ordem, do acorde de cada compasso (o rock, o punk, o metal)
        if (it.power === undefined) {
          it.power = ['chord', 'strum'].includes(it.gen[0].w) && !!it.gen[1] && it.gen[1].w === 'power';
          if (it.power) it.gen.splice(1, 1);
          if (it.power && it.grp) fail(it.line, it.gen[0].col, `o grupo ${it.grp.name} reparte o acorde entre os instrumentos dele: o power vale na linha de um instrumento só (guitarra : chord power 1/8)`);
        }
        const g = it.gen.map((x) => x.w);
        // (a fundamental do acorde de quinta, do mi da oitava para cima: oct=2 vai do mi 2 ao ré# 3, como na guitarra)
        const voice = it.power ? (ch, prev, low) => { const lo = low - 3, r = lo + ((ch.root - lo) % 12 + 12) % 12; return [r, r + 7, r + 12]; } : T.voiceChord;
        const octP = it.power ? 2 : 3;
        const vel = velOpt(it.opts, it.line, 0.8);
        const pick = () => vel[0] + (vel[1] - vel[0]) * rng();
        const kind = g[0];
        if (inst.drum) fail(it.line, it.gen[0].col, `${it.inst} é bateria: toque com um pattern e play`);
        if (it.grp && kind !== 'chord') fail(it.line, it.gen[0].col, `o grupo ${it.grp.name} toca o acorde repartido entre os instrumentos dele: use chord (chord hold, chord 1/4, chord x . . x). Para ${kind}, escreva a linha de um instrumento do grupo`);
        if (it.grp && it.opts.oct !== undefined && occ[sx.w] === 1) warn1(it.line, it.opts['@oct'], `o grupo ${it.grp.name} reparte o acorde pela faixa de cada instrumento: o oct= fica de fora. Para mudar a faixa de um deles, troque o midi= dele`);
        if (!['chord', 'arp', 'root', 'walk', 'strum'].includes(kind)) fail(it.line, it.gen[0].col, `"${kind}" não é um gerador. Use chord hold, chord 1/4, chord x . . x (num ritmo), strum 1/4, arp up 1/8, root 1/4 ou walk 1/4`);
        if (!prog) fail(it.line, it.gen[0].col, `"${kind}" precisa de acordes, e a seção ${sec.name} não tem chords=`);
        // o acorde dedilhado: as notas uma logo atrás da outra (12 ms), de baixo para cima, e de cima para baixo no
        // contratempo; o dedilhado não passa de um quarto do passo. (w0 e dq: o acorde escrito, para a partitura)
        const strumAt = (v, t, dur, vv, up, step, feel) => {
          const per = Math.min(0.012 * tempoAt(t) / 240, step / (4 * Math.max(1, v.length - 1)));
          (up ? v.slice().reverse() : v).forEach((midi, k) => events.push(withFeel({ inst: it.inst, t: t + k * per, dur: Math.max(dur - k * per, dur / 2), midi, vel: vv * (up ? 0.85 : 1), line: it.line, kind: 'gen', w0: t, dq: dur }, feel)));
        };
        const rhy = ['chord', 'strum', 'root'].includes(kind) && it.gen.length > 1 && /^[xX.|-]$/.test(g[1]) ? rhythmOf(it) : null;
        if (rhy) {
          // chord x . . x . . x . : o acorde (ou a fundamental, ou o dedilhado) nas batidas do ritmo, compasso a compasso
          const gate = it.opts.gate !== undefined ? Number(it.opts.gate) : 0.85;
          const oct = it.opts.oct !== undefined ? Number(it.opts.oct) : (kind === 'root' ? 2 : octP);
          const feel = feelOf(it.opts, rhy.step);
          let prev = null;
          for (let b = 0; b < nBars; b++) {
            const ps = piecesAt(b), vs = ps.map((p) => { const v = kind === 'root' ? [rootIn(p.ch, oct)] : it.grp ? [groupChord(it, b, p)] : voice(p.ch, prev, 12 * (oct + 1) + 7); if (kind !== 'root') prev = v; return v; });
            const c0 = (b % rhy.cycle) * rhy.per;
            for (const h of rhy.hits) {
              if (h.i < c0 || h.i >= c0 + rhy.per) continue;
              const off = (h.i - c0) * rhy.step, p = pieceAt(ps, off), v = vs[p.i];
              const t = t0 + b * barWn + off, dur = Math.min(h.len * rhy.step * gate, t0 + len - t, p.i < ps.length - 1 ? p.z - off : Infinity), vv = pick();
              if (kind === 'strum') strumAt(v, t, dur, h.strong ? 1 : vv, (h.i - c0) % 2 === 1, rhy.step, feel);
              else for (const midi of v) events.push(withFeel({ inst: it.inst, t, dur, midi, vel: h.strong ? 1 : kind === 'chord' ? accent((h.i - c0) * rhy.step, vv) : vv, line: it.line, kind: 'gen' }, feel));
            }
          }
        } else if (kind === 'strum') {
          const rate = fraction(g[1] || '1/4');
          if (!(rate > 0)) fail(it.line, it.gen[1].col, `strum ${g[1]}: use uma duração (strum 1/4) ou um ritmo (strum x . x x . x . x)`);
          const gate = it.opts.gate !== undefined ? Number(it.opts.gate) : 0.85;
          const oct = it.opts.oct !== undefined ? Number(it.opts.oct) : octP;
          const feel = feelOf(it.opts, rate);
          let prev = null;
          for (let b = 0; b < nBars; b++) {
            const ps = piecesAt(b), vs = ps.map((p) => (prev = voice(p.ch, prev, 12 * (oct + 1) + 7)));
            let k = 0;
            for (let s = 0; s < barWn - 1e-9; s += rate, k++) strumAt(vs[pieceAt(ps, s).i], t0 + b * barWn + s, rate * gate, pick(), k % 2 === 1, rate, feel);
          }
        } else if (kind === 'walk') {
          const rate = fraction(g[1] || '1/4');
          if (!(rate > 0)) fail(it.line, it.gen[1].col, `walk ${g[1]}: use uma duração (walk 1/4: uma nota por tempo)`);
          const gate = it.opts.gate !== undefined ? Number(it.opts.gate) : 0.85;
          const oct = it.opts.oct !== undefined ? Number(it.opts.oct) : 2;
          const feel = feelOf(it.opts, rate);
          for (let b = 0; b < nBars; b++) {
            const ps = piecesAt(b), steps = [];
            for (let s = 0; s < barWn - 1e-9; s += rate) steps.push(s);
            const seqs = ps.map((p, i) => walkLine(p.ch, i + 1 < ps.length ? ps[i + 1].ch : firstOf(b + 1 < nBars ? chordAt(b + 1) : nextChord()), oct, steps.filter((s) => pieceAt(ps, s) === p).length));
            const ks = ps.map(() => 0);
            for (const s of steps) { const p = pieceAt(ps, s); events.push(withFeel({ inst: it.inst, t: t0 + b * barWn + s, dur: rate * gate, midi: seqs[p.i][ks[p.i]++], vel: pick(), line: it.line, kind: 'gen' }, feel)); }
          }
        } else if (kind === 'chord') {
          const rate = g[1] === 'hold' || g[1] === undefined ? barWn : fraction(g[1]);
          if (!(rate > 0)) fail(it.line, it.gen[1].col, `chord ${g[1]}: use hold ou uma duração (1/4, 1/8)`);
          const gate = it.opts.gate !== undefined ? Number(it.opts.gate) : (g[1] === 'hold' || g[1] === undefined ? 1 : 0.8);
          const oct = it.opts.oct !== undefined ? Number(it.opts.oct) : octP;
          let prev = null;
          const feel = feelOf(it.opts, rate);
          const holdAll = g[1] === 'hold' || g[1] === undefined;
          for (let b = 0; b < nBars; b++) {
            const ps = piecesAt(b), vs = ps.map((p) => (prev = it.grp ? [groupChord(it, b, p)] : voice(p.ch, prev, 12 * (oct + 1) + 7)));
            for (let s = 0; s < barWn - 1e-9; s += rate) {
              const vv = accent(s, pick());
              if (holdAll && ps.length > 1) { for (const p of ps) for (const midi of vs[p.i]) events.push(withFeel({ inst: it.inst, t: t0 + b * barWn + p.a, dur: (p.z - p.a) * gate, midi, vel: vv, line: it.line, kind: 'gen' }, feel)); continue; }
              for (const midi of vs[pieceAt(ps, s).i]) events.push(withFeel({ inst: it.inst, t: t0 + b * barWn + s, dur: rate * gate, midi, vel: vv, line: it.line, kind: 'gen' }, feel));
            }
          }
        } else {
          const dir = kind === 'arp' ? g[1] : null;
          const rateTok = kind === 'arp' ? g[2] : g[1];
          if (kind === 'arp' && !['up', 'down', 'updown'].includes(dir)) fail(it.line, (it.gen[1] || it.gen[0]).col, 'arp precisa de direção: up, down ou updown. Ex.: arp up 1/8');
          const hold = kind === 'root' && rateTok === 'hold';
          const rate = hold ? barWn : fraction(rateTok || (kind === 'arp' ? '1/8' : '1/4'));
          if (!(rate > 0)) fail(it.line, it.gen[0].col, `"${rateTok}" não é uma duração. Use ${kind === 'root' ? 'hold, ' : ''}1/4, 1/8, 1/16, 1/8. (pontuada), 1/8t (de tercina)…`);
          const gate = it.opts.gate !== undefined ? Number(it.opts.gate) : hold ? 1 : 0.85;
          const oct = it.opts.oct !== undefined ? Number(it.opts.oct) : (kind === 'root' ? 2 : 4);
          const feel = feelOf(it.opts, rate);
          for (let b = 0; b < nBars; b++) {
            const ps = piecesAt(b);
            const seqs = ps.map(({ ch }) => {
              // o baixo fica numa faixa de uma oitava em volta do mi da oitava (oct=2: de sol# 1 a sol 2),
              // e não de dó a si: assim não pula uma oitava de ré para si bemol (rootIn; com o baixo trocado, o baixo)
              if (kind === 'root') return [rootIn(ch, oct)];
              const tones = T.chordTones(ch, oct);
              const up = tones.concat([tones[0] + 12]);
              return dir === 'up' ? up : dir === 'down' ? up.slice().reverse() : up.concat(up.slice(1, -1).reverse());
            });
            const ks = ps.map(() => 0);
            for (let s = 0; s < barWn - 1e-9; s += rate) {
              const p = pieceAt(ps, s), seq = seqs[p.i], k = ks[p.i]++;
              const dur = hold && ps.length > 1 ? (p.z - p.a) * gate : rate * gate;
              if (hold && ps.length > 1) { for (const q of ps) events.push(withFeel({ inst: it.inst, t: t0 + b * barWn + q.a, dur: (q.z - q.a) * gate, midi: seqs[q.i][0], vel: pick(), line: it.line, kind: 'gen' }, feel)); continue; }
              events.push(withFeel({ inst: it.inst, t: t0 + b * barWn + s, dur, midi: seq[k % seq.length], vel: kind === 'arp' ? accent(s, pick()) : pick(), line: it.line, kind: 'gen' }, feel));
            }
          }
        }
      }
      t0 += len;
    }
    // fora das seções (os stingers, as conferências), o compasso da música
    [mNum, mDen] = song.meter;
    barWn = SBW;
    mGroups = song.beats || null;
    if (arrange && arrange.opts.loop !== undefined && loopStart === null) fail(arrange.line, arrange.opts['@loop'], `loop=${arrange.opts.loop}: essa seção não está no arrange`);
    // o compasso do tempo escrito u (antes do relógio): { i, start, len }. Sem compasso nas seções, a conta de sempre
    const varBars = secList.some((s) => s.meter);
    function wbar(u) {
      const n = bars.length;
      if (!varBars || !n) { const i = Math.floor(u / SBW + 1e-9); return { i, start: i * SBW, len: SBW }; }
      const last = bars[n - 1], lw = bwOf(last), end = last.start + lw;
      if (u >= end - 1e-9) { const k = Math.floor((u - end) / lw + 1e-9); return { i: n + k, start: end + k * lw, len: lw }; }
      if (u < bars[0].start - 1e-9) { const fw = bwOf(bars[0]), k = Math.floor((u - bars[0].start) / fw + 1e-9); return { i: k, start: bars[0].start + k * fw, len: fw }; }
      let lo = 0, hi = n - 1;
      while (lo < hi) { const m = (lo + hi + 1) >> 1; if (bars[m].start <= u + 1e-9) lo = m; else hi = m - 1; }
      return { i: lo, start: bars[lo].start, len: bwOf(bars[lo]) };
    }

    // os stingers: as notas de cada um, a partir do 0
    const stingerList = Object.values(stingers).map((st) => {
      if (!st.tracks.length) fail(st.line, st.col, `o stinger ${st.name} não tem passos. Ex.: stinger ${st.name} : caixinha 1 3 5 8 step=1/16`);
      const r = patternNotes(st);
      return { name: st.name, line: st.line, length: r.raw, events: r.notes.filter((n) => n.prob === undefined || chance(n, n.pt)).map((n) => Object.assign({}, n, { stinger: st.name })) };
    });

    // o balanço: o segundo passo de cada par (na grade g) chega atrasado. O par de 2g vira amt·2g e (1−amt)·2g;
    // conta dentro do compasso, e um par que não cabe inteiro no fim do compasso fica reto
    function warpT(t, [amt, g]) {
      const wb = wbar(t), b0 = wb.start, p = t - b0, pair = 2 * g;
      const k = Math.floor(p / pair + 1e-9), q = p - k * pair;
      if ((k + 1) * pair > wb.len + 1e-9) return t;
      return b0 + k * pair + (q < g - 1e-9 ? q * 2 * amt : 2 * g * amt + (q - g) * 2 * (1 - amt));
    }
    // o balanço e o tempo solto mudam o tempo de uma nota (tq guarda o tempo escrito, para o estúdio, e dq o tamanho
    // escrito, para a partitura). O tempo solto não passa do começo do compasso da nota: o loop e os trechos do jogo
    // cortam no compasso
    function applyFeel(e) {
      if ((e.sw || e.loose) && e.dq === undefined) e.dq = e.dur;
      if (e.sw) {
        const t = warpT(e.t, e.sw), end = warpT(e.t + e.dur, e.sw);
        e.tq = e.t; e.t = t; e.dur = end - t;
      }
      if (e.loose) {
        const t = e.tq !== undefined ? e.tq : e.t, b0 = wbar(t).start;
        const r = mulberry32(hash(`${song.seed}|solto|${e.inst}|${t.toFixed(6)}|${e.midi}`))();
        e.tq = t;
        e.t = Math.max(b0, e.t + (r * 2 - 1) * e.loose * tempoAt(t) / 240);
      }
      delete e.sw; delete e.loose; delete e.prob; delete e.pt;
    }

    // ---------- o que foi escrito e não toca ----------
    const playing = new Set(events.map((e) => e.inst).concat(stingerList.flatMap((s) => s.events.map((e) => e.inst))));
    for (const n in insts) if (!playing.has(n)) warn(insts[n].line, 1, `o instrumento ${n} não toca em nenhuma seção`);
    // as versões de uma escolha não tocam todas: quem avisa é a escolha que não toca
    const inChoose = new Set();
    for (const name in chooses) for (const v of chooses[name].versions) inChoose.add(versionOf(name, v).name);
    for (const n in patterns) {
      if (used.patterns.has(n) || inChoose.has(n)) continue;
      const m = /^(.+):([a-z0-9]+)$/i.exec(n), c = m && chooses[m[1]];
      const why = !m ? `nenhuma seção tem play ${n}` : c ? `a escolha da linha ${c.line} não tem a versão ${m[2]}` : `falta escolher a versão: choose ${m[1]} a ${m[2]}`;
      warn(patterns[n].line, patterns[n].col, `o pattern ${n} não toca: ${why}`);
    }
    for (const n in groups) if (!used.groups.has(n) && !groups[n].kit) warn(groups[n].line, groups[n].col, `o grupo ${n} não toca: nenhuma seção tem uma linha dele (${n} : chord hold)`);
    for (const n in chooses) if (!used.chooses.has(n)) warn(chooses[n].line, chooses[n].col, `a escolha ${n} não toca: nenhuma seção tem play ${n}`);
    // as notas e os pedidos além do fim (o arrange pode ter encolhido)
    for (const t of notes) {
      if (t.to <= bars.length) continue;
      const what = t.kind === 'note' ? 'a nota' : 'o pedido';
      warn(t.line, t.col, t.from > bars.length ? `${what} fala do compasso ${t.from}, e a música tem ${bars.length}. Mude os compassos ou apague a linha.` : `${what} vai até o compasso ${t.to}, e a música acaba no ${bars.length}. Mude os compassos.`);
    }
    for (const n in chords) if (!used.chords.has(n)) warn(chords[n].line, chords[n].col, `os acordes ${n} não são usados: nenhuma seção tem chords=${n}`);
    for (const n in sections) if (!used.sections.has(n)) warn(sections[n].line, sections[n].col, `a seção ${n} não está no arrange, então não toca`);

    // ---------- notas fora da faixa do timbre (um aviso por linha) ----------
    const seen = new Set();
    for (const e of events) {
      if (e.midi === null) continue;
      const type = insts[e.inst].type, mi = realInst(insts[e.inst]), r = mi ? [mi[1], mi[2]] : RANGE[type];
      if (!r || (e.midi >= r[0] && e.midi <= r[1])) continue;
      const k = `${e.line}|${e.inst}`;
      if (seen.has(k)) continue;
      seen.add(k);
      const fix = e.midi < r[0] ? 'Suba com oct= maior.' : 'Desça com oct= menor.';
      const bar = wbar(e.t).i + 1;
      const pl = mi && /^(os|as) /.test(mi[3]);
      if (mi) warn(e.line, 1, `o instrumento ${e.inst} (${insts[e.inst].opts.midi !== undefined ? `midi=${insts[e.inst].opts.midi}` : type}) toca ${T.noteName(key, e.midi)} no compasso ${bar}, e ${mi[3]} ${e.midi < r[0] ? `não ${pl ? 'descem' : 'desce'} abaixo de ${T.noteName(null, r[0])}` : `não ${pl ? 'sobem' : 'sobe'} acima de ${T.noteName(null, r[1])}`}. ${fix}`, { bars: [bar, bar] });
      else warn(e.line, 1, `o instrumento ${e.inst} (${type}) toca ${T.noteName(key, e.midi)} no compasso ${bar}, fora da faixa boa dele (${T.noteName(null, r[0])} a ${T.noteName(null, r[1])}). ${fix}`, { bars: [bar, bar] });
    }

    // ---------- nota fora do tom e do acorde, longa, num tempo forte (um aviso por passo escrito) ----------
    // (a nota entre as notas: a conta com fração arredonda no milionésimo, para o 3.5 do maqam bater com a escala)
    const r6 = (x) => Math.round(x * 1e6) / 1e6, pcsOf = (k) => new Set(k.scale.concat(k.blue || []).map((d) => r6((k.tonic + d) % 12)));
    const scalePcs = pcsOf(key);
    const seenOut = new Set();
    for (const e of events) {
      if (e.kind !== 'pat' || e.midi === null || e.dur < 0.25 - 1e-9) continue;
      const wb = wbar(e.t), bi = wb.i, pos = e.t - wb.start;
      // os tempos fortes: o começo do compasso e, num compasso par de 4 ou mais tempos, o meio; com beats=, o começo
      // de cada grupo
      const own = bars[bi] && bars[bi].meter, [bn, bd] = own ? bars[bi].meter : song.meter, bg = own ? bars[bi].beats : song.beats;
      const strong = Math.abs(pos) < 1e-9 || (bg ? groupStarts(bg, bd).some((x) => Math.abs(x - pos) < 1e-9) : bn % 2 === 0 && bn >= 4 && Math.abs(pos - wb.len / 2) < 1e-9);
      const pcs = bars[bi] && bars[bi].pcs, kk = barKeys[bi] || key;
      // (a nota que se curva vale pela nota onde ela chega: o 3b>3 do blues sai de fora do tom e chega no 3)
      const em = e.path ? e.path[e.path.length - 1] : e.midi, pc = r6(((em % 12) + 12) % 12);
      if (!strong || !pcs || (kk === key ? scalePcs : pcsOf(kk)).has(pc) || pcs.some((x) => r6(x) === pc)) continue;
      const k = `${e.line}|${e.col}`;
      if (seenOut.has(k)) continue;
      seenOut.add(k);
      warn(e.line, e.col, `o instrumento ${e.inst} toca ${T.noteName(kk, em)}${e.path ? ' (onde a nota que se curva chega)' : ''} no compasso ${bi + 1}, num tempo forte, e ela não é do tom (${kk.name}) nem do acorde (${bars[bi].chord}). Se foi sem querer, confira o grau: o # e o b sobem e descem meio tom.`, { bars: [bi + 1, bi + 1] });
    }

    // a afinação justa (tuning=just): cada nota vai para o intervalo justo a partir do tom do compasso (a terça uns
    // 14 centésimos abaixo, a quinta 2 acima), também onde a nota que se curva chega
    if (song.tuning === 'just') {
      for (const e of events) {
        if (e.midi === null || e.midi === undefined) continue;
        const kk = barKeys[wbar(e.t).i] || key;
        e.midi = T.justMidi(e.midi, kk.tonic);
        if (e.path) e.path = e.path.map((m) => T.justMidi(m, kk.tonic));
      }
    }

    // o balanço escrito no inst vale em toda seção que não escreve a mesma opção (a seção que escreve, manda)
    for (const n in insts) {
      for (const k in insts[n].lfo || {}) {
        for (const s of secList) {
          const s0 = s.start, s1 = s.start + secWl(s);
          if (autos.some((a) => a.inst === n && a.key === k && a.t0 < s1 - 1e-9 && a.t1 > s0 + 1e-9)) continue;
          autos.push({ inst: n, key: k, a: insts[n].lfo[k].a, b: insts[n].lfo[k].a, t0: s0, t1: s1, line: insts[n].line, col: (insts[n].cols || {})[k] || 1, lfo: Object.assign({}, insts[n].lfo[k]), whole: true });
        }
      }
    }
    // o jeito (lfo=) e o sorteio de cada balanço: o da seção, ou o do inst
    for (const a of autos) {
      if (!a.lfo) continue;
      const sh = autos.find((x) => x.inst === a.inst && x.key === 'lfo' && x.t0 <= a.t0 + 1e-9 && x.t1 > a.t0 + 1e-9);
      Object.assign(a.lfo, { shape: sh ? sh.a : insts[a.inst].opts.lfo || 'sine', seed: `${song.seed}|${a.inst}|${a.key}`, spw: 240 / song.tempo, t0: a.t0, t1: a.t1 });
    }
    // o lfo= sem nada balançando
    for (const n in insts) {
      if (insts[n].opts.lfo === undefined || autos.some((a) => a.inst === n && a.lfo)) continue;
      warn(insts[n].line, insts[n].cols.lfo, `lfo=${insts[n].opts.lfo}: ${n} não balança nada. Escreva o balanço numa opção (cut=300~2400@1/8, vol=-12~0@1/4), ou apague o lfo=`);
    }
    // cada nota leva as opções do timbre da seção em que começa (e, no cut= e no res=, a curva inteira: o filtro
    // anda dentro da nota longa). O vol=, o pan= e o reverb= mudam na mistura, como um botão girando
    // (a força, no começo da nota, fica em e.dyn: o MIDI leva ela na força da nota)
    for (const e of events) {
      const io = insts[e.inst].opts;
      if (io.art) e.art = io.art;
      if (io.dyn !== undefined) e.dyn = io.dyn;
      for (const a of autos) {
        if (a.inst !== e.inst || e.t < a.t0 - 1e-9 || e.t >= a.t1 - 1e-9) continue;
        if (a.key === 'dyn') {
          e.dyn = autoValue(a, (e.t - a.t0) / (a.t1 - a.t0));
          // nas cordas da orquestra, a força é da voz (o brilho e o volume, dentro da nota); nos outros, um volume
          if (VOICE_DYN.has(insts[e.inst].type)) { (e.o || (e.o = {})).dyn = e.dyn; if (a.a !== a.b) (e.ramp || (e.ramp = {})).dyn = [a.a, a.b, a.t0, a.t1]; }
          continue;
        }
        if (MIX_KEYS.includes(a.key)) continue;
        if (a.key === 'lfo' || a.key === 'chop') continue;
        // o balanço do filtro anda dentro da nota (o vol= e o pan= balançam na mistura)
        if (a.lfo) { (e.o || (e.o = {}))[a.key] = a.lfo.a; (e.lfo || (e.lfo = {}))[a.key] = a.lfo; continue; }
        if (a.key === 'art') { e.art = a.a; continue; }
        (e.o || (e.o = {}))[a.key] = autoValue(a, (e.t - a.t0) / (a.t1 - a.t0));
        if (a.a !== a.b && RAMP_KEYS.includes(a.key)) (e.ramp || (e.ramp = {}))[a.key] = [a.a, a.b, a.t0, a.t1];
      }
    }
    // ---------- o grave que embola: duas notas perto demais, lá embaixo (um aviso por par de instrumentos) ----------
    // Os limites de sempre dos arranjadores: abaixo deles, o intervalo vira um borrão. A segunda menor embola abaixo
    // do mi 3, a segunda maior abaixo do mib 3, a terça menor abaixo do dó 3 e a terça maior abaixo do sib 2. Duas
    // notas do mesmo instrumento só contam se começam juntas (o acorde), e não quando uma ainda soa da anterior. A nota
    // curta (o pizz, o staccato, a corda abafada) não fica soando: não embola
    {
      const LOW = { 1: 52, 2: 51, 3: 48, 4: 46 };
      const low = events.filter((e) => e.midi !== null && e.midi !== undefined && e.midi < 52 && !(insts[e.inst] && insts[e.inst].drum) && !['pizz', 'staccato', 'mute'].includes(e.art)).sort((x, y) => x.t - y.t);
      const said = new Set();
      for (let i = 0; i < low.length; i++) {
        const a = low[i];
        for (let j = i + 1; j < low.length && low[j].t < a.t + a.dur - 1 / 16; j++) {
          const b = low[j], iv = Math.round(Math.abs(a.midi - b.midi));
          if (!LOW[iv] || Math.min(a.midi, b.midi) >= LOW[iv]) continue;
          if (a.inst === b.inst ? Math.abs(a.t - b.t) > 1e-6 : Math.min(a.t + a.dur, b.t + b.dur) - b.t < 1 / 16 - 1e-9) continue;
          const [lo, hi] = a.midi < b.midi ? [a, b] : [b, a], k = [lo.inst, hi.inst].sort().join('|');
          if (said.has(k)) continue;
          said.add(k);
          const bar = wbar(b.t).i + 1, kk = barKeys[bar - 1] || key, nm = (e) => T.noteName(kk, e.midi);
          const who = lo.inst === hi.inst ? `o instrumento ${hi.inst} toca ${nm(lo)} e ${nm(hi)} juntos` : `o instrumento ${hi.inst} toca ${nm(hi)} junto com o ${nm(lo)} de ${lo.inst}`;
          warn(hi.line, hi.col || 1, `no compasso ${bar}, ${who}: ${iv === 1 ? 'meio tom' : `${iv} meios-tons`} de distância, lá embaixo, embolam o grave. Suba ${hi.inst} uma oitava (oct=) e deixe ${lo.inst === hi.inst ? 'uma nota só lá embaixo' : `o grave só para o instrumento ${lo.inst}`}`, { bars: [bar, bar] });
        }
      }
    }

    // com loop=, o timbre que muda numa seção precisa voltar ao do começo do loop: senão, a volta dá um salto. Só
    // conta quem soa dos dois lados da volta, e só quando a música não tem essa mesma troca de seção (aí ela já se ouve)
    const lastSec = secList[secList.length - 1], firstLoop = secList.find((s) => Math.abs(s.start - loopStart) < 1e-9);
    const heard = lastSec && firstLoop && secList.some((s, i) => i > 0 && secList[i - 1].name === lastSec.name && s.name === firstLoop.name);
    if (loopStart !== null && !heard) {
      const fv = (v) => (v === undefined ? 'do inst' : typeof v !== 'number' ? String(v) : String(+v.toFixed(3))); // o wave= é uma palavra
      const fk = (k, v) => (k === 'dyn' && typeof v === 'number' ? dynName(v) : fv(v)); // a força, pelo nome (dyn=p)
      const sounds = (nm, a, b) => events.some((e) => e.inst === nm && e.t < b - 1e-9 && e.t + e.dur > a + 1e-9);
      const lastBw = bars.length ? bwOf(bars[bars.length - 1]) : SBW, loopBw = wbar(loopStart).len;
      const jumps = new Map(); // a linha que avisa -> os saltos dela
      for (const ik of new Set(autos.map((a) => `${a.inst}|${a.key}`))) {
        const [nm, k] = ik.split('|'), list = autos.filter((a) => a.inst === nm && a.key === k);
        // sem a opção no inst, vale a do nome pronto (o chip já é wave=square); o synth.js carrega depois, mas a
        // conta só roda na hora de ler a música
        const preset = (F.synth && F.synth.PRESETS[insts[nm].type]) || {};
        const base = insts[nm].opts[k] !== undefined ? insts[nm].opts[k] : preset[k];
        if (k === 'glide' || k === 'art') continue; // o glide= e o art= são o jeito de ir de uma nota à outra: não saltam
        if (k === 'lfo') continue; // o jeito do balanço: quem avisa é o balanço, logo abaixo
        if (!sounds(nm, t0 - lastBw, t0) || !sounds(nm, loopStart, loopStart + loopBw)) continue;
        const inA = list.find((a) => loopStart >= a.t0 - 1e-9 && loopStart < a.t1 - 1e-9);
        const v0 = inA ? autoValue(inA, (loopStart - inA.t0) / (inA.t1 - inA.t0)) : base;
        const last = list.find((a) => Math.abs(a.t1 - t0) < 1e-9), v1 = last ? last.b : base;
        if ((inA && inA.lfo) || (last && last.lfo)) continue; // o balanço tem a conferência dele, logo abaixo
        if (v0 === v1 || (typeof v0 === 'number' && typeof v1 === 'number' && Math.abs(v0 - v1) <= 1e-6 * Math.max(1, Math.abs(v0)))) continue;
        const at = last || inA;
        // numa linha de grupo, o salto é do grupo, e sai uma vez só
        if (!jumps.has(at.line)) jumps.set(at.line, { col: at.col, nm: at.grp ? `o grupo ${at.grp}` : nm, list: [], ex: null, same: false });
        const j = jumps.get(at.line), txt = `${k} ${fk(k, v1)} → ${fk(k, v0)}`;
        if (!j.list.includes(txt)) j.list.push(txt);
        // a mesma linha começa e termina o loop: o crescendo recomeça a cada volta
        if (last && inA && last.line === inA.line) j.same = true;
        else if (!j.ex && v0 !== undefined) j.ex = last && last.a !== last.b ? `${k}=${fk(k, last.a)}>${fk(k, v0)}` : `${k}=${fk(k, v0)}`;
      }
      for (const [line, j] of jumps) {
        warn(line, j.col, j.same
          ? `com o loop, ${j.nm} salta na volta (${j.list.join('; ')}): a mudança desta seção recomeça a cada volta. Para ela acontecer uma vez só, ponha esta seção antes do loop e escreva o valor do fim nas seções do loop`
          : `com o loop, ${j.nm} salta na volta: no fim da música e no começo do loop, o timbre é outro (${j.list.join('; ')}). Se não é de propósito, termine a última seção no valor do começo do loop${j.ex ? ` (${j.ex})` : ''}, ou escreva o mesmo valor nas seções do loop`);
      }
    }
    // o balanço na volta do loop: a fase do fim da música precisa ser a do começo do loop, senão a volta dá um salto
    if (loopStart !== null) {
      const sounds = (nm, a, b) => events.some((e) => e.inst === nm && e.t < b - 1e-9 && e.t + e.dur > a + 1e-9);
      const lastBw = bars.length ? bwOf(bars[bars.length - 1]) : SBW, loopBw = wbar(loopStart).len;
      for (const ik of new Set(autos.filter((a) => a.lfo).map((a) => `${a.inst}|${a.key}`))) {
        const [nm, k] = ik.split('|'), list = autos.filter((a) => a.inst === nm && a.key === k);
        const inA = list.find((a) => loopStart >= a.t0 - 1e-9 && loopStart < a.t1 - 1e-9), last = list.find((a) => Math.abs(a.t1 - t0) < 1e-9);
        if (!inA || !last || !(inA.lfo || last.lfo)) continue;
        if (!sounds(nm, t0 - lastBw, t0) || !sounds(nm, loopStart, loopStart + loopBw)) continue;
        const A = inA.lfo, B = last.lfo;
        if (A && B && A.a === B.a && A.b === B.b && A.shape === B.shape) {
          const d = lfoPhase(A, loopStart) - lfoPhase(B, t0);
          if (Math.abs(d - Math.round(d)) < 1e-6) continue;
        }
        const fx = (v) => String(+Number(v).toFixed(k === 'cut' ? 0 : 2));
        const v0 = autoValue(inA, (loopStart - inA.t0) / (inA.t1 - inA.t0)), v1 = B ? lfoValue(B, t0) : last.b;
        // os dois lados da emenda no mesmo valor: o balanço muda de jeito, mas não salta
        if (k === 'cut' ? Math.abs(Math.log(v0 / v1)) < 0.03 : Math.abs(v0 - v1) < (k === 'vol' ? 0.5 : 0.02)) continue;
        warn(last.line, last.col, A && B
          ? `com o loop, o balanço do ${k}= de ${nm} não fecha a volta: no fim da música ele está em ${fx(v1)} e, no começo do loop, em ${fx(v0)}. Use um tempo de volta que caiba nos compassos do loop (@1/8, @1/4, @1/1), ou um loop de mais compassos`
          : `com o loop, o ${k}= de ${nm} salta na volta: no fim da música ele está em ${fx(v1)} e, no começo do loop, ${A ? 'balança' : 'está'} em ${fx(v0)}. Se não é de propósito, termine a última seção com o mesmo ${A ? `balanço do começo do loop (${k}=${A.text})` : `valor do começo do loop (${k}=${fx(v0)})`}`);
      }
    }
    for (const e of events) applyFeel(e);
    for (const st of stingerList) for (const e of st.events) applyFeel(e);
    // ---------- o andamento de cada seção (tempo=96, tempo=96>70), o rubato e a fermata ----------
    // As notas foram escritas no tempo da música; aqui elas vão para o relógio, ainda contado em semibreves do
    // andamento do song: o compasso de uma seção mais lenta ocupa mais. No tempo=a>b, o andamento anda em linha reta
    // ao longo dos tempos escritos. O rubato e a fermata são mais pedaços na mesma tabela, cada um com o andamento
    // em linha reta. Sem tempo=, meter=, rubato= e fermata= nas seções, nada muda (o compasso de outro tamanho também
    // usa a tabela: com ela, cada compasso sabe onde começa)
    // O rubato: cada frase de quatro compassos (a última pode ser menor) ganha uma curva de andamento sorteada pelo
    // seed=, que corre na frente no meio da frase e respira no começo e no fim: a soma de três ondas (a primeira
    // sempre para a frente), do tamanho rubato= no ponto mais longe. Depois, a frase inteira é acertada para durar
    // o mesmo que sem o rubato: o loop e as camadas do jogo não andam. Oito pedaços por compasso, cada um com o
    // andamento em linha reta
    function rubatoPieces(x, L, a, b, span) {
      const bw = x.barWn || SBW, P = 4 * bw, out = [];
      const base = (u) => a + (b - a) * u / L;
      for (let p0 = 0, ph = 0; p0 < L - 1e-9; p0 += P, ph++) {
        const pl = Math.min(P, L - p0), K = Math.max(4, Math.round(pl / bw * 8));
        const r = mulberry32(hash(`${song.seed}|rubato|${x.name}|${ph}`));
        const A = 0.5 + 0.5 * r(), B = (r() * 2 - 1) * 0.5, C = (r() * 2 - 1) * 0.3;
        const d = (s) => A * Math.sin(Math.PI * s) + B * Math.sin(2 * Math.PI * s) + C * Math.sin(3 * Math.PI * s);
        let mx = 0;
        for (let j = 0; j <= 64; j++) mx = Math.max(mx, Math.abs(d(j / 64)));
        const tk = [];
        for (let j = 0; j <= K; j++) tk.push(base(p0 + pl * j / K) * (1 + x.rubato * d(j / K) / (mx || 1)));
        let Wr = 0;
        for (let j = 0; j < K; j++) Wr += span(pl / K, pl / K, tk[j], tk[j + 1]);
        const k = Wr / span(pl, pl, base(p0), base(p0 + pl));
        for (let j = 0; j < K; j++) out.push({ start: x.start + p0 + pl * j / K, len: pl / K, a: tk[j] * k, b: tk[j + 1] * k });
      }
      return out;
    }
    // A fermata: o último tempo da seção (o último grupo do beats=; a semínima pontuada no 6/8; senão, a figura de
    // baixo do compasso) dura fermata= tempos a mais. O andamento cai ali, então todos os instrumentos seguram juntos
    function fermataPieces(x, L, pcs) {
      const [n, d] = x.meter || song.meter, beat = x.beats ? x.beats[x.beats.length - 1] / d : d === 8 && n % 3 === 0 ? 3 / 8 : 1 / d;
      const u = x.start + L - Math.min(beat, L), out = [], k = 1 + x.fermata;
      for (const g of pcs) {
        if (g.start + g.len <= u + 1e-12) { out.push(g); continue; }
        if (g.start < u - 1e-12) {
          const m = g.a + (g.b - g.a) * (u - g.start) / g.len;
          out.push({ start: g.start, len: u - g.start, a: g.a, b: m });
          out.push({ start: u, len: g.start + g.len - u, a: m / k, b: g.b / k });
        } else out.push({ start: g.start, len: g.len, a: g.a / k, b: g.b / k });
      }
      return out;
    }
    let tempoMap = null, tempoInv = null, endWn = t0;
    if (secList.some((x) => (x.tempo && (x.tempo[0] !== song.tempo || x.tempo[1] !== song.tempo)) || x.meter || x.rubato || x.fermata)) {
      const T0 = song.tempo;
      const span = (x, L, a, b) => (Math.abs(b - a) < 1e-9 ? x * T0 / a : T0 * L / (b - a) * Math.log(1 + (b - a) * x / (a * L)));
      tempoMap = [];
      let w = 0;
      for (const x of secList) {
        const [a, b] = x.tempo || [T0, T0], L = secWl(x);
        let pcs = [{ start: x.start, len: L, a, b }];
        if (x.rubato) pcs = rubatoPieces(x, L, a, b, span);
        if (x.fermata) pcs = fermataPieces(x, L, pcs);
        for (const g of pcs) {
          tempoMap.push({ start: g.start, len: g.len, w, a: g.a, b: g.b });
          w += span(g.len, g.len, g.a, g.b);
        }
      }
      const segs = tempoMap, lastS = segs[segs.length - 1];
      const M = (u) => {
        if (u >= lastS.start + lastS.len) return lastS.w + span(lastS.len, lastS.len, lastS.a, lastS.b) + (u - lastS.start - lastS.len) * T0 / lastS.b;
        let lo = 0, hi = segs.length - 1;
        while (lo < hi) { const m = (lo + hi + 1) >> 1; if (segs[m].start <= u + 1e-12) lo = m; else hi = m - 1; }
        const g = segs[lo];
        return u < g.start ? (u - g.start) * T0 / g.a : g.w + span(u - g.start, g.len, g.a, g.b);
      };
      for (const e of events) {
        const t = M(e.t), end = M(e.t + e.dur);
        e.mu = e.tq !== undefined ? e.tq : e.t;
        if (e.tq !== undefined) e.tq = M(e.tq);
        if (e.ramp) for (const k in e.ramp) { const r = e.ramp[k]; e.ramp[k] = [r[0], r[1], M(r[2]), M(r[3])]; }
        e.t = t; e.dur = end - t;
      }
      for (const b of bars) { const a = M(b.start); b.mu = b.start; b.len = M(b.start + bwOf(b)) - a; b.start = a; }
      for (const x of secList) { x.mu = x.start; x.end = M(x.start + secWl(x)); x.start = M(x.start); }
      // o caminho de volta, do relógio ao tempo escrito: o balanço e o recorte seguem o compasso, também na seção
      // que freia (o lfo.t0 e o lfo.t1 ficam no tempo escrito)
      const endW = lastS.w + span(lastS.len, lastS.len, lastS.a, lastS.b);
      tempoInv = (w) => {
        if (w >= endW) return lastS.start + lastS.len + (w - endW) * lastS.b / T0;
        if (w < 0) return segs[0].start + w * segs[0].a / T0;
        let lo = 0, hi = segs.length - 1;
        while (lo < hi) { const m = (lo + hi + 1) >> 1; if (segs[m].w <= w + 1e-12) lo = m; else hi = m - 1; }
        const g = segs[lo], d = w - g.w;
        return g.start + (Math.abs(g.b - g.a) < 1e-9 ? d * g.a / T0 : (Math.exp(d * (g.b - g.a) / (T0 * g.len)) - 1) * g.a * g.len / (g.b - g.a));
      };
      for (const a of autos) {
        a.t0 = M(a.t0); a.t1 = M(a.t1);
        if (a.lfo) Object.defineProperty(a.lfo, 'mu', { value: tempoInv, enumerable: false, configurable: true });
      }
      if (loopStart !== null) loopStart = M(loopStart);
      endWn = M(t0);
    }
    events.sort((a, b) => a.t - b.t || (a.midi || 0) - (b.midi || 0) || (a.inst < b.inst ? -1 : a.inst > b.inst ? 1 : 0));
    applyArt(events);
    // ---------- o sopro que não respira: a nota, ou as notas emendadas, além do fôlego do músico ----------
    // (só o solista: o naipe respira em revezamento). Por instrumento, o primeiro trecho; os da mesma linha e do mesmo
    // trecho (um grupo) num aviso só
    {
      const secPerWn = 240 / song.tempo, barOf = (t) => { let i = 0; while (i + 1 < bars.length && bars[i + 1].start <= t + 1e-9) i++; return i + 1; };
      const found = new Map();
      for (const name in insts) {
        const inst = insts[name], spec = ORCH[inst.type];
        if (!spec || !spec.breath || (inst.opts.players ?? spec.players) > 1) continue;
        const long = [];
        let a = null, end = -1, first = null;
        const close = () => { if (a !== null && (end - a) * secPerWn > spec.breath + 1e-6) long.push({ a, end, e: first }); };
        for (const e of events) {
          if (e.inst !== name || e.midi === null) continue;
          // uma pausa de 100 ms já dá para respirar
          if (a === null || (e.t - end) * secPerWn >= 0.1 - 1e-6) { close(); a = e.t; first = e; }
          end = Math.max(end, e.t + e.dur);
        }
        close();
        if (!long.length) continue;
        const L0 = long[0], k = `${L0.e.line}|${L0.a}|${L0.end}`;
        if (!found.has(k)) found.set(k, { L0, list: [] });
        found.get(k).list.push({ name, type: inst.type, breath: spec.breath, more: long.length - 1 });
      }
      for (const { L0, list } of found.values()) {
        const sec = String(+((L0.end - L0.a) * secPerWn).toFixed(1)).replace('.', ','), b0 = barOf(L0.a), b1 = barOf(L0.end - 1e-6);
        const where = b0 === b1 ? `no compasso ${b0}` : `do compasso ${b0} ao ${b1}`, more = Math.max(...list.map((x) => x.more));
        const plus = more ? ` (e mais ${more} ${more > 1 ? 'vezes' : 'vez'} na música)` : '';
        const fix = `${L0.e.kind === 'gen' ? 'Ponha gate=0.9 na linha (a nota solta um pouco antes da seguinte)' : 'Ponha uma pausa (uma colcheia basta)'}, ou mais gente no naipe (players=2): o naipe respira em revezamento.`;
        const one = list[0], bs = [...new Set(list.map((x) => x.breath))].sort((x, y) => x - y);
        warn(L0.e.line, 1, list.length === 1
          ? `o instrumento ${one.name} (${one.type}) toca ${sec} s sem respirar, ${where}${plus}, e ${MIDI_INST[one.type][3]} segura uns ${one.breath} s. ${fix}`
          : `os instrumentos ${list.map((x) => x.name).join(', ').replace(/, ([^,]*)$/, ' e $1')} tocam ${sec} s sem respirar, ${where}${plus}, e eles seguram uns ${bs.length > 1 ? `${bs[0]} a ${bs[bs.length - 1]}` : bs[0]} s. ${fix}`, { bars: [b0, b1] });
      }
    }
    // o glide= (a nota escorrega da anterior): cada nota de um synth (e dos nomes prontos dele) guarda a nota de
    // antes do mesmo instrumento; num acorde, a mais perto dela
    const glides = new Set(Object.keys(insts).filter((n) => (BASE[insts[n].type] || insts[n].type) === 'synth'));
    if (glides.size) {
      const st = {};
      for (const e of events) {
        if (!glides.has(e.inst) || e.midi === null) continue;
        const s = st[e.inst] || (st[e.inst] = { t: -1, cur: [], before: [] });
        if (e.t > s.t + 1e-9) { if (s.cur.length) s.before = s.cur; s.cur = []; s.t = e.t; }
        // (a nota que se curva acaba na última do caminho: a seguinte escorrega de lá)
        s.cur.push(e.path ? e.path[e.path.length - 1] : e.midi);
        if (s.before.length) e.prev = s.before.reduce((m, x) => (Math.abs(x - e.midi) < Math.abs(m - e.midi) ? x : m));
      }
    }
    // a mesa de efeitos: o duck= abaixa o volume quando outro instrumento toca; o eco que volta por cima de muitas
    // notas diferentes embola a melodia
    for (const n in insts) {
      const o = insts[n].opts, cols = insts[n].cols || {};
      if (o.duck !== undefined) {
        if (!insts[o.duck]) fail(insts[n].line, cols.duck, `duck=${o.duck}: o instrumento ${o.duck} não existe. O duck= abaixa ${n} quando outro instrumento toca (duck=bumbo)`);
        if (o.duck === n) fail(insts[n].line, cols.duck, `duck=${n}: ${n} não abaixa por ele mesmo. Escreva o instrumento que manda (duck=bumbo)`);
        if (!events.some((e) => e.inst === o.duck)) warn(insts[n].line, cols.duck, `duck=${o.duck}: ${o.duck} não toca nenhuma nota, então ${n} nunca abaixa`);
      } else if (o['duck.amount'] !== undefined) warn(insts[n].line, cols['duck.amount'], `duck.amount= sem duck=: escreva quem faz ${n} abaixar (duck=bumbo)`);
      if (o.echo === undefined) {
        for (const k of ['echo.mix', 'echo.feedback']) if (o[k] !== undefined) warn(insts[n].line, cols[k], `${k}= sem echo=: escreva o tamanho do eco (echo=1/8.)`);
        const au = autos.find((x) => x.inst === n && x.key === 'echo.mix');
        if (au) warn(au.line, au.col, `echo.mix= sem eco: ${n} não tem echo= no inst. Escreva o tamanho do eco lá (inst ${n} … echo=1/8.)`);
        continue;
      }
      if (insts[n].drum) continue;
      // cada nota volta até ficar uns 20 dB abaixo; nesse tempo, quantas notas diferentes ela cobre?
      const d = noteLen(o.echo), mix = o['echo.mix'] ?? 0.3, fb = o['echo.feedback'] ?? 0.35;
      const turns = mix <= 0.1 ? 0 : fb <= 0.01 ? 1 : Math.ceil(Math.log(0.1 / mix) / Math.log(fb));
      const span = turns * d, mine = events.filter((e) => e.inst === n && e.midi !== null);
      if (!mine.length || turns < 2) continue;
      const onsets = [...new Set(mine.map((e) => e.t))];
      let sum = 0;
      for (const e of mine) {
        const other = new Set();
        for (const x of mine) if (x.t > e.t + 1e-9 && x.t < e.t + span - 1e-9 && x.midi !== e.midi) other.add(x.midi * 1000 + Math.round(x.t * 64));
        sum += other.size;
      }
      const avg = sum / mine.length;
      if (avg >= 6 && onsets.length > 4) warn(insts[n].line, cols.echo, `o eco de ${n} embola: cada nota volta ${turns} vezes e passa por cima de umas ${Math.round(avg)} notas diferentes. Diminua o echo.feedback= (ex.: 0.3) ou o echo.mix=, ou use um eco mais curto (echo=1/16)`);
    }
    // o recorte que não cai na batida: cada passo precisa durar uma nota (1/16, 1/8, 1/12…). O do inst vale em
    // todo compasso da música (um aviso para o primeiro que não cabe); o de uma seção, no compasso dela
    const chopWarn = (v, line, col, meter) => {
      const n = parseChop(v).length, bw = meter[0] / meter[1];
      if (chopFits(n, bw)) return true;
      const ok = [4, 8, 16, 32, 3, 6, 12, 24].map((x) => x * bw).filter((x) => Number.isInteger(Math.round(x * 1e9) / 1e9) && chopFits(Math.round(x), bw)).map((x) => Math.round(x));
      warn(line, col, `chop=${v}: são ${n} passos num compasso de ${meter.join('/')}, e o recorte não cai nas batidas. Use ${[...new Set(ok)].sort((a, b) => a - b).join(', ')} letras (16, no 4/4, são semicolcheias)`);
      return false;
    };
    const meters = [song.meter].concat(secList.filter((s) => s.meter).map((s) => s.meter)).filter((m, i, all) => all.findIndex((x) => x[0] === m[0] && x[1] === m[1]) === i);
    for (const n in insts) if (insts[n].opts.chop !== undefined) meters.every((m) => chopWarn(insts[n].opts.chop, insts[n].line, insts[n].cols.chop, m));
    const chopSeen = new Set();
    for (const a of autos) {
      if (a.key !== 'chop' || chopSeen.has(`${a.line}|${a.col}`)) continue;
      chopSeen.add(`${a.line}|${a.col}`);
      const s = secList.find((x) => Math.abs(x.start - a.t0) < 1e-6);
      chopWarn(a.a, a.line, a.col, (s && s.meter) || song.meter);
    }
    warnings.sort((a, b) => a.line - b.line || a.col - b.col);
    const conversa = { notes, choices: Object.values(chooses), locks: talk(text).locks };
    // o que foi escrito, para o estúdio da página (js/edit.js): as linhas de cada coisa, com as palavras e as colunas
    const defs = { insts, chords, patterns, sections, arrange, chooses, versionOf, sfx, stingers, groups };
    const roles = { insts: Object.keys(insts).filter((n) => insts[n].opts.role === 'lead'), bySection: Object.fromEntries(Object.entries(secLeads).map(([s, v]) => [s, [...v]])) };
    return { file, song, insts, events, bars, sections: secList, barWn, totalWn: endWn, tempoMap, tempoInv, roles, loopStart, loopLine: arrange ? arrange.line : null, warnings, talk: conversa, defs,
      music, sfx: Object.values(sfx), stingers: stingerList, autos,
      layers: layers.map((l) => ({ name: l.name, insts: l.insts.map((x) => x.w), off: l.off, line: l.line })) };
  }

  // Qual compasso é este (o tempo no relógio, em semibreves do andamento do song, como nas notas). Sem tempo= nas
  // seções, a conta de sempre; com ele, a tabela dos começos dos compassos
  function barAt(score, t) {
    const bs = score.bars, n = bs.length;
    if (!score.tempoMap || !n) return Math.floor(t / score.barWn + 1e-9);
    const last = bs[n - 1], end = last.start + last.len;
    if (t >= end - 1e-9) return n + Math.floor((t - end) / last.len + 1e-9);
    if (t < bs[0].start - 1e-9) return Math.floor((t - bs[0].start) / bs[0].len + 1e-9);
    let lo = 0, hi = n - 1;
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (bs[m].start <= t + 1e-9) lo = m; else hi = m - 1; }
    return lo;
  }
  // onde começa o compasso i (contado do 0)
  function barStart(score, i) {
    const bs = score.bars, n = bs.length;
    if (!score.tempoMap || !n) return i * score.barWn;
    if (i < 0) return bs[0].start + i * bs[0].len;
    if (i < n) return bs[i].start;
    return bs[n - 1].start + bs[n - 1].len * (i - n + 1);
  }
  // o compasso com a fração (2.5: o meio do terceiro), para desenhar
  function barPos(score, t) {
    if (!score.tempoMap) return t / score.barWn;
    const i = barAt(score, t), a = barStart(score, i);
    return i + (t - a) / (barStart(score, i + 1) - a);
  }
  // onde acaba uma seção
  const secEnd = (score, s) => (score.tempoMap ? s.end : s.start + s.bars * score.barWn);
  // o compasso de um compasso (meter=7/8 numa seção): { meter, beats }. Sem meter= na seção, os da música
  const meterOf = (score, b) => (b && b.meter ? { meter: b.meter, beats: b.beats || null } : { meter: score.song.meter, beats: score.song.beats || null });
  // o tempo de um compasso (a figura que conta): o último grupo do beats=, a semínima pontuada no 6/8, senão a de
  // baixo do compasso
  const beatOf = (meter) => (meter[1] === 8 && meter[0] % 3 === 0 ? 3 / 8 : 1 / meter[1]);
  // o compasso no tempo escrito u (em semibreves escritas): { i, start, len }. Sem compasso nas seções, a conta de sempre
  function muBar(score, u) {
    const bs = score.bars, n = bs.length, SB = score.barWn;
    if (!n || !score.tempoMap || !bs.some((b) => b.meter)) { const i = Math.floor(u / SB + 1e-9); return { i, start: i * SB, len: SB }; }
    const mu = (b) => (b.mu !== undefined ? b.mu : b.start), wl = (b) => (b.meter ? b.meter[0] / b.meter[1] : SB);
    const last = bs[n - 1], end = mu(last) + wl(last);
    if (u >= end - 1e-9) { const k = Math.floor((u - end) / wl(last) + 1e-9); return { i: n + k, start: end + k * wl(last), len: wl(last) }; }
    if (u < mu(bs[0]) - 1e-9) { const k = Math.floor((u - mu(bs[0])) / wl(bs[0]) + 1e-9); return { i: k, start: mu(bs[0]) + k * wl(bs[0]), len: wl(bs[0]) }; }
    let lo = 0, hi = n - 1;
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (mu(bs[m]) <= u + 1e-9) lo = m; else hi = m - 1; }
    return { i: lo, start: mu(bs[lo]), len: wl(bs[lo]) };
  }

  // o instrumento é a melodia no compasso b? (role=lead na seção vale ali; senão, o do inst)
  function leadAt(score, inst, b) {
    const r = score.roles, bar = score.bars[b];
    if (!r || !bar) return false;
    const s = r.bySection[bar.section];
    return s ? s.includes(inst) : r.insts.includes(inst);
  }
  F.lang = { leadAt, VOWELS, NO_BEND, PLUCKED, KEYBOARDS, OTHER_MIDI, bendCurve, SKIN_TYPES, WORLD, STROKES, RHYTHMS, rhythmPart, LFO_KEYS, LFO_SHAPES, LFO_PRESET, parseLfo, lfoPhase, lfoValue, parseChop, chopFits, parse, talk, barAt, barStart, barPos, secEnd, meterOf, beatOf, muBar, setOption, quote, unquote, stripComment, words, fraction, euclid, autoValue, noteLen, MIX_KEYS, RAMP_KEYS, DYN, DYN_MF, dynValue, dynName, dynDb, ARTS, MIDI_INST, MIDI_DRUM, ORCH_MIDI, PERC_MUSE, VOICES, VOICE_DEFAULT, realInst, ORCH, PERC, STAGE, VOICE_DYN, optAt, FX_OPTS, FX_SECTION, FerretError, mulberry32, hash, fmtFrac, INST_TYPES, INST_OPTS, RANGE, DRUMS, BASE, WAVES, SFX_WAVES, SFX_OPTS, longDur };
})(globalThis.Ferret = globalThis.Ferret || {});
