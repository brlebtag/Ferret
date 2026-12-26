/* Ferret — o estúdio da página: a aba Estúdio (a régua, o arranjo, os acordes e uma faixa por instrumento) e,
   à direita, as Propriedades do que está escolhido e o Mixer. Cada gesto vira uma troca pequena numa linha do
   código (js/edit.js), com o Ctrl+Z, e o som é calculado de novo logo depois. O código continua sendo a fonte da
   verdade: o estúdio lê o texto a cada mudança e desenha de novo. A página (js/app.js) chama F.studio.init com o
   que ela sabe fazer (o texto, tocar, o mudo e o solo). */
(function (F) {
  'use strict';
  const E = F.edit, T = F.theory;
  const $ = (id) => document.getElementById(id);
  const LOCKED = 'A linha está travada (lock): tire o lock no código para mudar.';
  const KEY_TAB = 'ferret.tab';
  const LAB = 136; // a coluna dos nomes, em pixels
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* sem onde guardar */ } },
  };

  // as opções de cada timbre: [mínimo, máximo, passo, padrão, unidade]. O padrão é o do js/synth.js.
  const COMMON = { vol: [-24, 12, 0.5, 0, 'dB'], pan: [-1, 1, 0.05, 0, ''], reverb: [0, 1, 0.05, 0.2, ''] };
  const SPEC = {
    pluck: { decay: [0.2, 8, 0.1, 2, 's'], bright: [0, 1, 0.05, 0.5, ''] },
    bell: { decay: [0.2, 8, 0.1, 2, 's'], bright: [0, 1, 0.05, 0.5, ''] },
    pad: { voices: [1, 9, 1, 5, ''], detune: [0, 50, 1, 12, ''], attack: [0.01, 4, 0.01, 0.6, 's'], release: [0.05, 6, 0.05, 1.2, 's'], cut: [200, 8000, 50, 1800, 'Hz'], res: [0, 0.95, 0.05, 0.1, ''], width: [0, 1, 0.05, 0.8, ''] },
    bass: { cut: [80, 3000, 10, 420, 'Hz'], res: [0, 0.95, 0.05, 0.2, ''], env: [0, 6, 0.1, 2.5, ''], attack: [0.001, 0.2, 0.001, 0.004, 's'], release: [0.02, 1, 0.01, 0.12, 's'], sub: [0, 1, 0.05, 0.5, ''], drive: [1, 6, 0.1, 1.6, ''] },
    kick: { tune: [30, 90, 1, 48, 'Hz'], decay: [0.1, 1.5, 0.05, 0.4, 's'] },
    snare: { tune: [120, 300, 1, 185, 'Hz'], decay: [0.05, 0.6, 0.01, 0.17, 's'], tone: [0, 1, 0.05, 0.4, ''] },
    clap: { decay: [0.05, 0.5, 0.01, 0.14, 's'], tone: [0, 1, 0.05, 0.5, ''] },
    hat: { decay: [0.01, 0.5, 0.005, 0.045, 's'], tone: [0, 1, 0.05, 0.5, ''] },
    tom: { tune: [50, 300, 1, 110, 'Hz'], decay: [0.1, 1.5, 0.05, 0.45, 's'], tone: [0, 1, 0.05, 0.3, ''] },
    cymbal: { decay: [0.1, 4, 0.05, 1.4, 's'], tone: [0, 1, 0.05, 0.5, ''] },
    shaker: { decay: [0.02, 0.4, 0.01, 0.08, 's'], tone: [0, 1, 0.05, 0.5, ''] },
    perc: { tune: [100, 1200, 5, 400, 'Hz'], decay: [0.03, 0.8, 0.01, 0.15, 's'], tone: [0, 1, 0.05, 0.3, ''] },
    riser: { tone: [0, 1, 0.05, 0.6, ''] },
    // a percussão da orquestra e a harpa (o decay= de partida é o de cada um)
    timpani: { decay: [0.2, 8, 0.1, 2.8, 's'], bright: [0, 1, 0.05, 0.5, ''] },
    harp: { decay: [0.2, 8, 0.1, 3.2, 's'], bright: [0, 1, 0.05, 0.3, ''] },
    celesta: { decay: [0.2, 8, 0.1, 1.4, 's'], bright: [0, 1, 0.05, 0.5, ''] },
    glockenspiel: { decay: [0.2, 8, 0.1, 2.6, 's'], bright: [0, 1, 0.05, 0.5, ''] },
    chimes: { decay: [0.5, 10, 0.1, 5, 's'], bright: [0, 1, 0.05, 0.5, ''] },
    bassdrum: { tune: [30, 120, 1, 50, 'Hz'], decay: [0.2, 4, 0.05, 1.6, 's'] },
    cymbals: { decay: [0.3, 6, 0.1, 2.8, 's'], tone: [0, 1, 0.05, 0.65, ''] },
    triangle: { decay: [0.3, 8, 0.1, 3.5, 's'], tone: [0, 1, 0.05, 0.5, ''] },
  };
  // as cordas beliscadas e a guitarra: o tempo de queda e o dedo de partida de cada uma (js/synth.js, PLUCKED)
  for (const t in F.synth.PLUCKED) {
    const d = F.synth.PLUCKED[t];
    SPEC[t] = { decay: [0.2, 8, 0.1, d.decay, 's'], bright: [0, 1, 0.05, d.bright, ''] };
  }
  SPEC.guitar.drive = [0, 10, 0.1, 0, ''];
  SPEC.sitar.buzz = [0, 1, 0.05, 0.5, ''];
  SPEC.shamisen.tone = [0, 1, 0.05, 0.5, ''];
  SPEC.shamisen.buzz = [0, 1, 0.05, 0.35, ''];
  SPEC.biwa.tone = [0, 1, 0.05, 0.5, ''];
  SPEC.biwa.buzz = [0, 1, 0.05, 0.6, ''];
  SPEC.kalimba = { decay: [0.2, 8, 0.1, 1.8, 's'], bright: [0, 1, 0.05, 0.5, ''] };
  // os teclados (o cravo e o clavinete já vieram com as cordas beliscadas)
  SPEC.piano = { decay: [1, 30, 0.5, 12, 's'], bright: [0, 1, 0.05, 0.5, ''], pedal: [0, 1, 0.05, 0, ''] };
  for (const [t, d] of [['marimba', 1.1], ['xylophone', 0.7], ['vibraphone', 4.5], ['gamelan', 3.5], ['gong', 7], ['rin', 8]]) SPEC[t] = { decay: [0.2, t === 'rin' ? 20 : 12, 0.1, d, 's'], bright: [0, 1, 0.05, 0.5, ''] };
  SPEC.vibraphone.motor = [0, 12, 0.1, 4.5, 'Hz'];
  // a percussão do mundo: a nota da pele (o toque X), o tempo que ela soa e o brilho do toque
  for (const [t, tu, dc] of [['surdo', [40, 90, 1, 58], [0.2, 3, 0.05, 1.1]], ['zabumba', [50, 120, 1, 78], [0.1, 1.5, 0.05, 0.5]],
    ['alfaia', [50, 140, 1, 88], [0.1, 2, 0.05, 0.6]], ['tamborim', [400, 1000, 5, 620], [0.05, 0.5, 0.01, 0.16]],
    ['pandeiro', [120, 300, 1, 170], [0.05, 1, 0.01, 0.22]], ['cuica', [150, 700, 5, 260], null], ['agogo', [400, 1200, 5, 640], [0.1, 2, 0.05, 0.6]],
    ['conga', [150, 350, 1, 205], [0.1, 1.5, 0.05, 0.5]], ['bongo', [200, 500, 1, 300], [0.05, 1, 0.01, 0.3]], ['cajon', [60, 140, 1, 88], [0.1, 1, 0.01, 0.28]],
    ['djembe', [50, 120, 1, 72], [0.1, 1, 0.01, 0.28]], ['tabla', [60, 160, 1, 95], [0.2, 2, 0.05, 0.7]], ['darbuka', [70, 200, 1, 110], [0.1, 1.5, 0.05, 0.45]],
    ['bodhran', [50, 140, 1, 82], [0.1, 1.5, 0.05, 0.5]], ['taiko', [40, 120, 1, 68], [0.3, 4, 0.05, 1.3]],
    ['shime', [150, 450, 5, 265], [0.05, 1, 0.01, 0.2]], ['tsuzumi', [150, 450, 5, 235], [0.1, 1.5, 0.01, 0.42]], ['kane', [700, 2200, 10, 1180], [0.1, 3, 0.05, 0.9]],
    ['hyoshigi', [800, 2800, 10, 1450], [0.05, 0.6, 0.01, 0.17]], ['kakegoe', [120, 440, 5, 220], [0.2, 2, 0.05, 0.75]]]) {
    SPEC[t] = dc ? { tune: [...tu, 'Hz'], decay: [...dc, 's'], tone: [0, 1, 0.05, 0.5, ''] } : { tune: [...tu, 'Hz'] };
  }
  // as duas máquinas e os nomes prontos: o padrão de cada opção é o do nome pronto (js/synth.js, PRESETS).
  // O wave= é uma escolha, e não um controle de arrastar (o mínimo e o máximo dele ficam null)
  for (const t of ['synth', 'lead', 'strings', 'chip', 'supersaw', 'wobble', 'reese', 'acid', 'sub']) {
    const d = F.synth.PRESETS[t];
    SPEC[t] = { wave: [null, null, null, d.wave, ''], voices: [1, 9, 1, d.voices, ''], detune: [0, 50, 1, d.detune, ''], width: [0, 1, 0.05, d.width, ''],
      duty: [0.05, 0.95, 0.05, d.duty, ''], attack: [0.001, 2, 0.001, d.attack, 's'], decay: [0.02, 6, 0.01, d.decay, 's'], sustain: [0, 1, 0.05, d.sustain, ''],
      release: [0.01, 4, 0.01, d.release, 's'], cut: [100, 20000, 50, d.cut, 'Hz'], res: [0, 0.95, 0.05, d.res, ''], env: [0, 6, 0.1, d.env, ''],
      glide: [0, 0.5, 0.01, d.glide, 's'], vibrato: [0, 1, 0.01, d.vibrato, ''] };
  }
  for (const t of ['fm', 'keys', 'organ']) {
    const d = F.synth.PRESETS[t];
    SPEC[t] = { ratio: [0.5, 16, 0.05, d.ratio, ''], index: [0, 10, 0.1, d.index, ''], attack: [0.001, 2, 0.001, d.attack, 's'], decay: [0.02, 6, 0.01, d.decay, 's'],
      sustain: [0, 1, 0.05, d.sustain, ''], release: [0.01, 4, 0.01, d.release, 's'], vibrato: [0, 1, 0.01, d.vibrato, ''] };
  }
  for (const t in F.lang.ORCH) {
    const d = F.lang.ORCH[t];
    SPEC[t] = { players: [1, 16, 1, d.players, ''], vibrato: [0, 1, 0.01, d.vibrato, ''], attack: [0.005, 1, 0.005, d.attack, 's'], release: [0.02, 3, 0.01, d.release, 's'], bright: [0, 1, 0.05, 0.5, ''] };
  }
  SPEC.accordion.musette = [0, 50, 1, 14, ' cents'];
  SPEC.shakuhachi.muraiki = [0, 1, 0.05, 0, ''];
  // a voz sem letra: a vogal vai de 0 (a) a 4 (u)
  SPEC.vox = { players: [1, 16, 1, 8, ''], vowel: [0, 4, 0.1, 0, ''], vibrato: [0, 1, 0.01, 0.2, ''], attack: [0.01, 2, 0.01, 0.18, 's'], release: [0.05, 3, 0.01, 0.35, 's'], bright: [0, 1, 0.05, 0.5, ''] };
  // o pan= e o reverb= que valem sem escrever: os da orquestra têm o lugar no palco
  const commonOf = (type) => (F.lang.STAGE[type] ? Object.assign({}, COMMON, { pan: COMMON.pan.slice(0, 3).concat(F.lang.STAGE[type].pan, ''), reverb: COMMON.reverb.slice(0, 3).concat(F.lang.STAGE[type].reverb, '') }) : COMMON);
  const WAVE_CHOICES = ['saw', 'square', 'triangle', 'sine', 'noise', 'saw+square', 'square+triangle', 'saw+sine'];
  // a mesa de efeitos: vale em todo timbre. O crush= começa em 2 bits (0 é sem crush); o drive= do bass é o dele
  const FX_SPEC = { 'echo.mix': [0, 1, 0.05, 0.3, ''], 'echo.feedback': [0, 0.9, 0.05, 0.35, ''], 'duck.amount': [0, 1, 0.05, 0.6, ''],
    chorus: [0, 1, 0.05, 0, ''], crush: [0, 16, 1, 0, 'bits'], drive: [0, 10, 0.1, 0, ''] };
  const ECHO_CHOICES = ['1/4', '1/8.', '1/8', '1/16', '1/4.', '1/2', '1/4t', '1/8t'];
  // numa seção: o echo.mix=, o drive= e o crush= (o crush, com um valor que já se ouve)
  const FX_SECTION_SPEC = { 'echo.mix': FX_SPEC['echo.mix'], drive: FX_SPEC.drive, crush: [2, 16, 1, 8, 'bits'] };
  const TIP = {
    vol: 'o volume, em dB: −6 é a metade, +6 o dobro', pan: 'de −1 (esquerda) a 1 (direita)', reverb: 'quanto vai para a sala (o eco)',
    decay: 'quanto tempo leva para sumir', bright: 'de 0 (abafado) a 1 (brilhante)', voices: 'quantas vozes', detune: 'quanto as vozes desafinam entre si (centésimos de semitom)',
    attack: 'quanto tempo para entrar', release: 'quanto tempo para sair', cut: 'o filtro: menos é mais escuro', res: 'o filtro canta', width: 'de 0 (no meio) a 1 (aberto)',
    env: 'quanto o filtro abre no ataque', sub: 'a oitava de baixo', drive: 'a saturação: mais é mais sujo', tune: 'a altura da batida', tone: 'de 0 (mais corpo) a 1 (mais chiado)',
    wave: 'a onda: saw (serra, cheia), square (quadrada, do videogame), triangle (macia), sine (pura), noise (ruído); duas juntas com +',
    duty: 'a largura da onda quadrada: 0.5 é a cheia; 0.25 e 0.12 soam mais finas', sustain: 'o volume enquanto a nota segura, depois do decay: 0 some, 1 fica',
    glide: 'quanto tempo a nota leva escorregando da anterior (0: pula direto)', vibrato: 'o quanto a nota balança, em semitons (0.15 é discreto)',
    ratio: 'a onda que mexe, em vezes a nota: 1 e 2 soam afinados; 3.5 e 1.41, como sino de metal', index: 'quanto uma onda mexe na outra: mais é mais brilhante',
    echo: 'o eco no tempo da música: 1/8. (colcheia pontuada) é o eco clássico; 1/4t, de tercina', 'echo.mix': 'quanto do som vai para o eco',
    'echo.feedback': 'quantas vezes o eco volta: 0.2 volta pouco; 0.7, muitas vezes', duck: 'abaixa este instrumento quando o outro toca: o bombear da música de pista',
    'duck.amount': 'o quanto abaixa: 0.6 é uns 8 dB', chorus: 'o som ondula e abre para os lados', crush: 'menos bits: o som gasto, de videogame; 0 é sem crush, 4 já é bem sujo',
    tape: 'a fita: a altura oscila de leve e o agudo cai', vinyl: 'o vinil: o chiado e os estalos do disco',
    lfo: 'o jeito do balanço (cut=300~2400@1/8): sine (redondo), tri (em linha reta), square (pula de um ao outro), saw (sobe e cai), down (cai e sobe), random (um valor sorteado a cada volta)',
    chop: 'o recorte: o volume abre e fecha no ritmo das letras, uma por passo do compasso (x abre, . fecha, x? abre metade das vezes, sorteado pelo seed=). 16 letras no 4/4 são semicolcheias',
    players: 'quantos músicos tocam: 1 é o solista; o naipe de violinos tem 6, o de trompas, 4. Menos é mais rápido de calcular',
  };
  // a dica que muda com o timbre
  const TIP_OF = { perc: { tone: 'de 0 (a pele: conga, bloco de madeira) a 1 (o metal: cowbell)' }, riser: { tone: 'até onde o filtro sobe: 0 para no médio, 1 chega no agudo' },
    cymbal: { decay: 'quanto tempo leva para sumir: 0.3 é curto, 2 é o prato de ataque' }, fm: {}, keys: {}, organ: {},
    timpani: { bright: 'a baqueta: de 0 (de feltro macio) a 1 (dura); a força (dyn=) também acorda os agudos da pele', decay: 'quanto tempo a pele soa (no grave, mais)' },
    harp: { bright: 'o dedo: de 0 (macio, escuro) a 1 (a unha, brilhante)', decay: 'quanto tempo a corda soa (no grave, mais)' },
    triangle: { tone: 'o brilho: de 0 (mais redondo) a 1 (mais agudo)' },
    guitar: { drive: 'o amplificador: 0 é a guitarra limpa, 3 já suja (o blues, o rock de garagem), 8 é o metal. O acorde distorce junto', bright: 'a palheta: de 0 (o dedo, escuro) a 1 (a palheta dura, brilhante)' },
    piano: { pedal: 'o pedal: 0 é sem pedal (o fim da nota abafa a corda), 1 é a corda que soa até sumir, 0.5 o meio pedal', decay: 'quanto tempo a corda soa no dó 4, sem o abafador (no grave, mais)', bright: 'o martelo: de 0 (macio) a 1 (duro); a força da nota também acende os agudos' },
    vox: { vowel: 'a vogal: 0 é a, 1 é e, 2 é i, 3 é o, 4 é u; com vírgula, fica entre duas (no código, vowel=o)', players: 'quantos cantores: cada um com a sua altura e o seu vibrato' },
    accordion: { musette: 'o musette: o quanto as três palhetas de cada nota desafinam entre si, em centésimos; 0 é uma palheta só, e o som ondula mais quanto maior' },
    shakuhachi: { muraiki: 'o sopro forte: de 0 (o sopro calmo) a 1 (quase só vento no começo da nota). A nota forte estoura mais; a nota ligada (art=legato) não estoura, só chia' },
    vibraphone: { motor: 'o motor: as voltas por segundo dos discos que abrem e fecham os tubos (o volume ondula); 0 desliga' },
    shamisen: { tone: 'a batida da palheta na pele: de 0 (só a corda) a 1 (estala muito). A nota forte bate mais; a nota ligada (art=legato) não bate', buzz: 'o zumbido da corda grave: de 0 (corda lisa) a 1 (zumbe muito); some nas notas agudas' },
    biwa: { tone: 'a batida da palheta na madeira: de 0 (só a corda) a 1 (estala muito). A nota forte bate mais; a nota ligada (art=legato) não bate', buzz: 'o zumbido das cordas: de 0 (corda lisa) a 1 (zumbe muito)' },
    sitar: { buzz: 'a ponte que zumbe: de 0 (sem ponte, uma corda lisa) a 1 (zumbe muito). O zumbido muda de cor enquanto a nota cai' } };
  for (const t of ['nylon', 'steel', 'cavaco', 'banjo', 'mandolin', 'koto', 'shamisen', 'biwa', 'oud']) TIP_OF[t] = Object.assign({ bright: 'o dedo ou a palheta: de 0 (macio, escuro) a 1 (brilhante)', decay: 'quanto tempo a corda soa (no grave, mais); o fim da nota escrita abafa a corda' }, TIP_OF[t]);
  for (const t of F.lang.SKIN_TYPES) {
    TIP_OF[t] = { tune: 'a nota da pele, em Hz: a do toque X (o aberto, o grave); o x vai junto', decay: 'quanto tempo a pele soa', tone: 'o brilho do toque: de 0 (a mão macia) a 1 (a baqueta dura)' };
  }
  TIP_OF.kakegoe = { tune: 'a altura do grito, em Hz: a do X (o iyo); o x (o ho) vai junto. 110 a 200 é voz de homem; 250 a 400, de mulher', decay: 'quanto dura o grito, em segundos', tone: 'a garganta: de 0 (a voz solta) a 1 (apertada, que corta)' };
  TIP_OF.cuica = { tune: 'a nota da cuíca, em Hz: a do toque X (o grave); o x (o agudo) vai junto. O tamanho da nota é o escrito: x - - segura' };
  for (const t in F.lang.ORCH) {
    const what = { bowed: 'do arco', brass: 'do metal', wood: 'do sopro' }[F.lang.ORCH[t].family];
    TIP_OF[t] = Object.assign({ bright: `o brilho ${what}: de 0 (escuro) a 1 (brilhante); a força (dyn=) também abre o brilho`, vibrato: 'o quanto a nota balança, em semitons: entra devagar, cada músico no seu' }, TIP_OF[t]);
  }
  const DRIVE_TIP = 'a saturação: 0 é limpo, 2 já esquenta, 6 é sujo';
  const tipOf = (type, k) => (TIP_OF[type] && TIP_OF[type][k]) || TIP[k];
  const TYPE_NAME = { pluck: 'corda beliscada', bell: 'caixinha de música', pad: 'tapete de som', bass: 'baixo', kick: 'bumbo', snare: 'caixa', clap: 'palmas', hat: 'chimbal',
    synth: 'sintetizador', fm: 'sintetizador FM', lead: 'melodia de sintetizador', keys: 'piano elétrico', organ: 'órgão', strings: 'cordas', chip: 'videogame',
    supersaw: 'serras abertas (o trance)', wobble: 'baixo que balança (o dubstep)', reese: 'baixo grave desafinado (o drum and bass)', acid: 'baixo ácido (o 303)', sub: 'grave longo (o 808 do trap)',
    tom: 'tom', cymbal: 'prato', shaker: 'chocalho', perc: 'percussão de mão', riser: 'ruído que sobe',
    violin: 'violino', viola: 'viola', cello: 'violoncelo', contrabass: 'contrabaixo', violins: 'o naipe de violinos', violas: 'o naipe de violas', cellos: 'o naipe de violoncelos', basses: 'o naipe de contrabaixos',
    piccolo: 'flautim', flute: 'flauta', oboe: 'oboé', clarinet: 'clarinete', bassoon: 'fagote', horn: 'trompa', horns: 'o naipe de trompas',
    trumpet: 'trompete', trumpets: 'o naipe de trompetes', trombone: 'trombone', trombones: 'o naipe de trombones', tuba: 'tuba',
    sax: 'saxofone (o naipe no voice=)', accordion: 'sanfona', bandoneon: 'bandoneón', harmonica: 'gaita de boca', bagpipe: 'gaita de foles', panflute: 'flauta de pã', shakuhachi: 'shakuhachi',
    shinobue: 'a flauta dos festivais do Japão', nohkan: 'a flauta do teatro nô', hichiriki: 'a palheta da corte do Japão', sho: 'o órgão de boca do Japão', kokyu: 'o shamisen tocado com arco', vox: 'coro sem letra (a vogal no vowel=)',
    timpani: 'tímpano', harp: 'harpa', celesta: 'celesta', glockenspiel: 'glockenspiel', chimes: 'sinos (o sino tubular)',
    bassdrum: 'bumbo da orquestra', cymbals: 'pratos a dois', triangle: 'triângulo',
    surdo: 'o grave do samba', zabumba: 'o bumbo do forró', alfaia: 'o tambor do maracatu', tamborim: 'o tamborzinho do samba',
    pandeiro: 'a pele com platinelas', cuica: 'o tambor que geme', agogo: 'os dois sinos', conga: 'o tambor alto de Cuba',
    bongo: 'os dois tamborzinhos de Cuba', cajon: 'a caixa de madeira do flamenco', djembe: 'o tambor da África do Oeste',
    tabla: 'os tambores da Índia', darbuka: 'o tambor do mundo árabe', bodhran: 'o tambor da Irlanda', taiko: 'o tambor grande do Japão', shime: 'o tambor pequeno do Japão', tsuzumi: 'o tambor de ombro do teatro nô',
    kane: 'o sininho de mão do festival', hyoshigi: 'os blocos de madeira do kabuki', kakegoe: 'o grito dos músicos (iyo, ho)',
    guitar: 'guitarra elétrica, com o amplificador', nylon: 'violão de náilon', steel: 'violão de aço', cavaco: 'cavaquinho', banjo: 'banjo',
    mandolin: 'bandolim', sitar: 'sitar, a corda que zumbe', koto: 'koto, a harpa deitada do Japão', shamisen: 'shamisen, as três cordas do Japão', biwa: 'biwa, o alaúde do Japão', oud: 'oud, o alaúde árabe', kalimba: 'kalimba, as linguetas de metal',
    piano: 'piano acústico', harpsichord: 'cravo', clavinet: 'clavinete, o teclado do funk', marimba: 'marimba', vibraphone: 'vibrafone, com o motor',
    xylophone: 'xilofone', gamelan: 'metalofone do gamelão', gong: 'gongo', rin: 'a tigela que soa no templo' };
  const KEYS = 'C C# D Eb E F F# G Ab A Bb B Cm C#m Dm Ebm Em Fm F#m Gm G#m Am Bbm Bm'.split(' ');
  // os modos (mode=): a escala do tom
  const MODE_CHOICES = ['dorian', 'phrygian', 'lydian', 'mixolydian', 'locrian', 'harmonic', 'melodic'];
  const MODE_TIP = 'a escala: dorian (menor com o 6 maior), phrygian (menor com o 2 meio tom abaixo), lydian (maior com o 4 meio tom acima), mixolydian (maior com o 7 meio tom abaixo), locrian, e as menores harmonic e melodic';
  const tempoOk = (v) => v === '' || (/^\d+(\.\d+)?(>\d+(\.\d+)?)?$/.test(v) && v.split('>').every((x) => Number(x) >= 20 && Number(x) <= 400));
  const METERS = ['4/4', '3/4', '2/4', '6/8', '5/4', '7/8', '5/8', '9/8', '12/8'];
  // os grupos do compasso (beats=) e o rubato, nas propriedades da música e da seção
  const BEATS_TIP = 'os grupos do compasso, somados com +: 2+2+3 no 7/8, 3+3+2 no 8/8. O começo de cada grupo é o tempo forte. Vazio: sem grupos';
  const beatsOk = (v) => v === '' || /^\d+(\+\d+)+$/.test(v);
  const RUBATO_TIP = 'o andamento respira: corre e segura um pouco dentro de cada frase de quatro compassos, e cada frase dura o mesmo. 0.1 é de leve, 0.3 é muito';
  const GENS = ['chord hold', 'chord 1/2', 'chord 1/4', 'chord 1/8', 'chord x . . x . . x .', 'chord x . . x . . x . . . x . x . . .', 'strum 1/2', 'strum 1/4', 'strum 1/8', 'strum x . x x . x . x', 'arp up 1/8', 'arp up 1/16', 'arp down 1/8', 'arp down 1/16', 'arp updown 1/8', 'arp updown 1/16', 'root hold', 'root 1/2', 'root 1/4', 'root 1/8', 'root x . . x . . x .', 'walk 1/4', 'walk 1/8'];
  // o gerador com um ritmo escrito (chord x . . x)
  const isRhythm = (w) => /^[xX.|-]$/.test(w || '');
  const STEPS = ['1/2', '1/4', '1/8', '1/16', '1/12', '1/24', '1/32'];
  const num = (v) => String(+Number(v).toFixed(4));
  const near = (a, b) => Math.abs(a - b) < 1e-9;
  const fmtVal = (v, s) => `${s[2] < 1 ? num(v).replace('.', ',') : Math.round(v)}${s[4] ? ' ' + s[4] : ''}`;

  let api = null, score = null, bad = null, sel = { type: 'song' }, tab = 'studio', geo = null, timer = 0, refreshTimer = 0;
  let els = {}, headEl = null;

  // ---------- começar ----------
  function init(a) {
    api = a;
    els = { tabs: $('tabs'), studio: $('studio'), sheetPane: $('sheetPane'), mix: $('mix'), props: $('propsBody'), what: $('propsWhat'), mixer: $('mixerBody') };
    tab = store.get(KEY_TAB) === 'sheet' ? 'sheet' : 'studio';
    for (const b of els.tabs.querySelectorAll('button')) b.addEventListener('click', () => setTab(b.dataset.tab));
    // o cursor no código escolhe o que ele está em cima (só quando é você mexendo no código)
    const code = $('code');
    const follow = () => { if (document.activeElement === code) followCursor(); };
    code.addEventListener('keyup', follow);
    code.addEventListener('mouseup', follow);
    if (window.ResizeObserver) new ResizeObserver(() => drawStudio()).observe(els.studio);
    new MutationObserver(() => drawStudio()).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    setTab(tab, false);
    changed(true);
    requestAnimationFrame(headLoop);
  }
  function setTab(t, save = true) {
    tab = t === 'sheet' ? 'sheet' : 'studio';
    if (save) store.set(KEY_TAB, tab);
    for (const b of els.tabs.querySelectorAll('button')) b.setAttribute('aria-selected', String(b.dataset.tab === tab));
    els.studio.hidden = tab !== 'studio';
    els.sheetPane.hidden = tab !== 'sheet';
    $('sheetZoom').hidden = tab !== 'sheet';
    if (api.tabChanged) api.tabChanged(tab);
    drawStudio();
  }

  // ---------- o código mudou: ler de novo ----------
  function changed(now = false) {
    if (!api) return;
    clearTimeout(timer);
    // o controle com o foco volta a ter o foco depois de desenhar de novo (para o teclado continuar nele)
    const go = () => {
      const a = document.activeElement, k = a && a.dataset ? a.dataset.k : null;
      reparse(); drawStudio(); renderProps(); renderMixer();
      if (k) { const b = document.querySelector(`[data-k="${CSS.escape(k)}"]`); if (b && b !== a) b.focus({ preventScroll: true }); }
    };
    if (now) go(); else timer = setTimeout(go, 120);
  }
  function reparse() {
    try { score = F.lang.parse(api.text(), api.file ? api.file() : 'arquivo.ferret'); bad = null; } catch (e) { bad = e; }
    if (!score) return;
    // o escolhido ainda existe?
    const d = score.defs;
    if (sel.type === 'inst' && !d.insts[sel.name]) sel = { type: 'song' };
    if (sel.type === 'section' && !d.sections[sel.name]) sel = { type: 'song' };
    if (sel.type === 'line' && !lineKind(sel.line)) sel = { type: 'song' };
  }
  const lines = () => api.text().split('\n');
  const lineText = (n) => lines()[n - 1] || '';
  const isLocked = (n) => n > 0 && E.locked(lineText(n));

  // o que é a linha n: o song, um inst, uma section, uma linha de section (gerador ou play), um pattern ou uma
  // linha de pattern
  // o grupo que uma linha de seção nomeia (cordas : chord hold), ou null
  const groupOf = (name) => (score && !score.insts[name] && score.defs.groups && score.defs.groups[name]) || null;
  const listTxt = (xs) => xs.join(', ').replace(/, ([^,]*)$/, ' e $1');
  function lineKind(n) {
    if (!score) return null;
    const d = score.defs;
    if (score.song.line === n) return { type: 'song' };
    for (const k in d.insts) if (d.insts[k].line === n) return { type: 'inst', name: k };
    for (const k in d.sections) {
      const s = d.sections[k];
      if (s.line === n) return { type: 'section', name: k };
      const it = s.items.find((x) => x.line === n);
      if (it) return { type: 'line', line: n, kind: it.kind, item: it, section: k };
    }
    for (const k in d.patterns) {
      const p = d.patterns[k];
      if (p.line === n) return { type: 'line', line: n, kind: 'pattern', pattern: p };
      const tr = p.tracks.find((x) => x.line === n);
      if (tr) return { type: 'line', line: n, kind: 'track', pattern: p, track: tr };
    }
    return null;
  }
  function followCursor() {
    if (!score) return;
    const code = $('code');
    const n = (code.value.slice(0, code.selectionStart).match(/\n/g) || []).length + 1;
    const k = lineKind(n);
    if (!k) return;
    select(k.type === 'line' ? { type: 'line', line: n } : k);
  }
  function select(s) {
    sel = s;
    drawStudio();
    renderProps();
  }

  // ---------- trocar o código ----------
  // troca a linha n (começa no 1); nada, se ela está travada
  function edit(n, fn) {
    const ls = lines();
    if (n < 1 || n > ls.length || E.locked(ls[n - 1])) return false;
    let nl;
    try { nl = fn(ls[n - 1]); } catch (e) { return false; }
    if (nl === ls[n - 1]) return false;
    ls[n - 1] = nl;
    commit(ls.join('\n'));
    return true;
  }
  function commit(text) {
    api.setText(text);
    changed(true);
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(() => api.refresh(), 500);
  }
  // uma opção numa linha: o valor padrão apaga a opção
  const setOpt = (n, k, v, def) => edit(n, (l) => F.lang.setOption(l, k, v === null || (def !== undefined && near(Number(v), def)) ? null : String(v)));

  // ---------- desenhar: pequenos ajudantes ----------
  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function button(text, title, run, cls = '') {
    const b = el('button', cls, text);
    b.type = 'button';
    if (title) b.title = title;
    b.addEventListener('click', run);
    return b;
  }
  const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const colorOf = (name) => {
    const i = Object.keys(score.insts).indexOf(name);
    return F.sheet.COLORS[(i < 0 ? 0 : i) % F.sheet.COLORS.length];
  };

  // ---------- a aba Estúdio ----------
  function drawStudio() {
    const box = els.studio;
    if (!box || tab !== 'studio' || !box.clientWidth) return;
    const old = box.querySelector('.stScroll'), oldEd = box.querySelector('.stEdScroll');
    const left = old ? old.scrollLeft : 0, edLeft = oldEd ? oldEd.scrollLeft : 0;
    box.textContent = '';
    if (bad) {
      const b = el('div', 'stBad');
      b.append(`O código tem um erro na linha ${bad.line || '?'}. O estúdio mostra a última versão boa; corrija o erro para mexer de novo. `);
      if (bad.line) b.append(button('ir à linha', 'Leva ao erro no código', () => api.goTo(bad.line, bad.col)));
      box.appendChild(b);
    }
    if (!score) { box.appendChild(el('div', 'stEmpty', 'Escreva uma música no código: o estúdio aparece aqui.')); return; }
    const fx = effectsBox();
    if (!score.music) { if (fx) box.appendChild(fx); return; }
    const nb = score.bars.length, barWn = score.barWn;
    const avail = box.clientWidth - LAB - 14;
    const bp = Math.max(34, Math.min(170, avail / nb));
    geo = { bp, W: Math.round(bp * nb), nb, barWn };
    const scroll = el('div', 'stScroll');
    const grid = el('div', 'stGrid' + (bad ? ' frozen' : ''));
    grid.style.width = `${LAB + geo.W}px`;
    grid.append(rulerRow(), arrangeRow(), chordsRow());
    for (const name of Object.keys(score.insts)) grid.appendChild(trackRow(name));
    headEl = el('div', 'stHead');
    headEl.hidden = true;
    grid.appendChild(headEl);
    scroll.appendChild(grid);
    box.appendChild(scroll);
    scroll.scrollLeft = left;
    if (fx) box.appendChild(fx);
    const ed = editorBox();
    if (ed) { box.appendChild(ed); const es = ed.querySelector('.stEdScroll'); if (es) es.scrollLeft = edLeft; }
  }
  function row(cls, label, title) {
    const r = el('div', 'stRow ' + cls);
    const l = el('div', 'stLab');
    if (typeof label === 'string') l.textContent = label; else if (label) l.appendChild(label);
    if (title) l.title = title;
    const lane = el('div', 'stLane');
    lane.style.width = `${geo.W}px`;
    r.append(l, lane);
    return { r, lane };
  }
  // o compasso em que começa um instante (com tempo= nas seções, pela tabela dos compassos)
  const barStart = (wn) => (score.tempoMap ? F.lang.barAt(score, wn) : Math.round(wn / geo.barWn));
  const xBar = (b) => b * geo.bp;

  // a régua: clicar toca dali; arrastar repete o trecho
  function rulerRow() {
    const { r, lane } = row('ruler', 'compassos', 'Clique num compasso para tocar dali; arraste para repetir um trecho');
    for (let b = 0; b < geo.nb; b++) {
      const s = el('span', 'stBar', String(b + 1));
      s.style.left = `${xBar(b)}px`;
      s.style.width = `${geo.bp}px`;
      lane.appendChild(s);
    }
    const pick = api.pick && api.pick();
    if (pick) {
      const a = pick.a !== undefined ? pick.a : pick.from, b = pick.a !== undefined ? pick.b + 1 : a + 1;
      const band = el('div', 'stPick' + (pick.a !== undefined ? '' : ' from'));
      band.style.left = `${xBar(a)}px`; band.style.width = `${xBar(b) - xBar(a)}px`;
      lane.appendChild(band);
    }
    let down = null;
    const barAt = (ev) => Math.max(0, Math.min(geo.nb - 1, Math.floor((ev.clientX - lane.getBoundingClientRect().left) / geo.bp)));
    lane.addEventListener('pointerdown', (ev) => { if (ev.button !== 0) return; down = { b: barAt(ev), x: ev.clientX }; lane.setPointerCapture(ev.pointerId); });
    lane.addEventListener('pointerup', (ev) => {
      if (!down) return;
      const b = barAt(ev), d = down;
      down = null;
      if (Math.abs(ev.clientX - d.x) > 6 && b !== d.b) api.choose({ a: Math.min(b, d.b), b: Math.max(b, d.b) });
      else api.choose({ from: d.b });
      setTimeout(drawStudio, 50);
    });
    return r;
  }

  // o arranjo: um bloco por seção, na ordem do arrange
  function arrangeRow() {
    const d = score.defs, ar = d.arrange;
    const lockedAr = isLocked(ar.line);
    const { r, lane } = row('arr', 'arranjo', lockedAr ? LOCKED : 'Arraste um bloco para mudar a ordem; ⟲ marca onde o loop começa; × tira do arrange');
    const names = ar.list.map((x) => x.w), loop = ar.opts.loop || null;
    const blocks = [];
    score.sections.forEach((s, i) => {
      const b0 = barStart(s.start);
      const blk = el('div', 'stBlock');
      if (sel.type === 'section' && sel.name === s.name) blk.classList.add('on');
      const isLoop = score.loopStart !== null && near(score.loopStart, s.start);
      if (isLoop) blk.classList.add('loop');
      blk.style.left = `${xBar(b0) + 1}px`;
      blk.style.width = `${xBar(s.bars) - 2}px`;
      blk.title = `seção ${s.name}: ${s.bars} compassos (linha ${s.line})`;
      blk.appendChild(el('span', 'nm', s.name));
      if (!lockedAr) {
        const lp = button('⟲', loop === s.name ? 'Tirar o loop' : 'O loop começa aqui', (e) => { e.stopPropagation(); writeArrange(names, loop === s.name ? null : s.name); }, 'lp' + (isLoop ? ' on' : ''));
        const x = button('×', 'Tirar do arrange', (e) => { e.stopPropagation(); const n = names.slice(); n.splice(i, 1); writeArrange(n, n.includes(loop) ? loop : null); }, 'x');
        x.disabled = names.length < 2;
        blk.append(lp, x);
      } else if (isLoop) blk.appendChild(el('span', 'lp on', '⟲'));
      lane.appendChild(blk);
      blocks.push({ blk, x: xBar(b0), w: xBar(s.bars) });
      // arrastar muda a ordem; clicar escolhe a seção
      let drag = null;
      blk.addEventListener('pointerdown', (ev) => {
        if (ev.button !== 0 || ev.target.tagName === 'BUTTON') return;
        drag = { x: ev.clientX, moved: false };
        blk.setPointerCapture(ev.pointerId);
      });
      blk.addEventListener('pointermove', (ev) => {
        if (!drag || lockedAr) return;
        const dx = ev.clientX - drag.x;
        if (Math.abs(dx) > 5) drag.moved = true;
        if (drag.moved) { blk.style.transform = `translateX(${dx}px)`; blk.classList.add('drag'); }
      });
      blk.addEventListener('pointerup', (ev) => {
        if (!drag) return;
        const dr = drag;
        drag = null;
        if (!dr.moved) { select({ type: 'section', name: s.name }); return; }
        const center = blocks[i].x + blocks[i].w / 2 + (ev.clientX - dr.x);
        let to = 0;
        blocks.forEach((o, k) => { if (k !== i && o.x + o.w / 2 < center) to++; });
        const n = names.slice();
        const [m] = n.splice(i, 1);
        n.splice(to, 0, m);
        if (n.join(' ') === names.join(' ')) { drawStudio(); return; }
        writeArrange(n, loop);
      });
    });
    if (!lockedAr) {
      const plus = button('+', 'Pôr uma seção no fim do arrange', (ev) => {
        const items = Object.keys(d.sections).map((k) => ({ label: `seção ${k}`, run: () => writeArrange(names.concat([k]), loop) }));
        items.push('-', { label: 'Seção nova', run: newSection });
        const b = ev.currentTarget.getBoundingClientRect();
        api.popup(items, b.left, b.bottom + 2);
      }, 'stPlus');
      plus.style.left = `${geo.W + 4}px`;
      lane.appendChild(plus);
    }
    return r;
  }
  function writeArrange(names, loop) {
    edit(score.defs.arrange.line, (l) => E.arrangeLine(l, names, loop));
  }
  function newSection() {
    const d = score.defs, names = d.arrange.list.map((x) => x.w);
    const name = E.freeName('section', new Set(Object.keys(d.sections)));
    const first = Object.keys(d.chords)[0];
    let text = lines();
    const ar = d.arrange.line;
    if (E.locked(text[ar - 1])) return;
    text[ar - 1] = E.arrangeLine(text[ar - 1], names.concat([name]), d.arrange.opts.loop || null);
    text = E.appendBlock(text.join('\n'), [`section ${name} bars=4${first ? ` chords=${first}` : ''}`]);
    sel = { type: 'section', name };
    commit(text);
  }

  // os acordes: um por compasso, como estão escritos
  function chordsRow() {
    const { r, lane } = row('chords', 'acordes', 'Clique num acorde para trocar');
    const d = score.defs;
    for (const s of score.sections) {
      const def = d.sections[s.name], cname = def.opts.chords, list = cname && d.chords[cname];
      if (!list) continue;
      const entries = E.chordEntries(lineText(list.line)) || [];
      const b0 = barStart(s.start);
      for (let k = 0; k < s.bars; k++) {
        const idx = k % entries.length;
        let tok = entries[idx] ? entries[idx].w : '';
        let j = idx;
        while (tok === '-' && j > 0) tok = entries[--j].w;
        const bar = score.bars[b0 + k];
        const c = button(tok, `compasso ${b0 + k + 1}: ${bar.chord} (lista ${cname}, linha ${list.line}). Clique para trocar.`, (ev) => chordMenu(ev, list, idx), 'stChord' + (entries[idx] && entries[idx].w === '-' ? ' rep' : ''));
        c.style.left = `${xBar(b0 + k) + 1}px`;
        c.style.width = `${geo.bp - 2}px`;
        if (isLocked(list.line)) { c.disabled = true; c.title = LOCKED; }
        lane.appendChild(c);
      }
    }
    return r;
  }
  function chordMenu(ev, list, idx) {
    const key = score.song.key, { own, borrowed } = E.commonChords(key);
    const entries = E.chordEntries(lineText(list.line));
    const cur = entries[idx].w;
    // onde a troca vale: os compassos de todas as seções que usam a lista, naquela posição
    const bars = [];
    for (const s of score.sections) {
      if (score.defs.sections[s.name].opts.chords !== list.name) continue;
      const b0 = barStart(s.start);
      for (let k = 0; k < s.bars; k++) if (k % entries.length === idx) bars.push(b0 + k + 1);
    }
    const item = (tok) => {
      const c = T.parseChord(key, tok);
      return { label: `${tok}  ·  ${c ? c.name : ''}`, radio: true, on: tok === cur, run: () => edit(list.line, (l) => E.setChord(l, idx, tok)) };
    };
    const items = [{ head: `No tom de ${key.name}` }, ...own.map(item), '-', { head: 'Emprestados' }, ...borrowed.map(item)];
    if (bars.length > 1) items.push('-', { head: `Vale nos compassos ${bars.slice(0, 8).join(', ')}${bars.length > 8 ? '…' : ''}` });
    const b = ev.currentTarget.getBoundingClientRect();
    api.popup(items, b.left, b.bottom + 2);
  }

  // uma faixa por instrumento: as notas de pattern cheias, as de gerador listradas
  function trackRow(name) {
    const inst = score.insts[name];
    const lab = el('div', 'stTrackLab');
    const sw = el('i', 'sw');
    sw.style.background = colorOf(name);
    const nm = button(name, `${name} (${inst.type}, linha ${inst.line}): clique para ver o instrumento`, () => select({ type: 'inst', name }), 'nm' + (sel.type === 'inst' && sel.name === name ? ' on' : ''));
    lab.append(sw, nm);
    const ls = api.listen();
    for (const [kind, label, tip] of [['muted', 'M', 'calar'], ['solo', 'S', 'ouvir só ele']]) {
      lab.appendChild(button(label, `${tip}: ${name} (só para ouvir: o WAV sai inteiro)`, () => { api.toggleListen(kind, name); drawStudio(); }, (kind === 'muted' ? 'm' : 's') + (ls[kind].has(name) ? ' on' : '')));
    }
    const { r, lane } = row('track', lab);
    const H = inst.drum ? 30 : 46;
    lane.style.height = `${H}px`;
    const cv = el('canvas', 'stNotes');
    const dpr = window.devicePixelRatio || 1;
    cv.width = Math.round(geo.W * dpr); cv.height = Math.round(H * dpr);
    cv.style.width = `${geo.W}px`; cv.style.height = `${H}px`;
    lane.appendChild(cv);
    const evs = score.events.filter((e) => e.inst === name);
    const mids = evs.filter((e) => e.midi !== null).map((e) => e.midi);
    const lo = mids.length ? Math.min(...mids) - 1 : 0, hi = mids.length ? Math.max(...mids) + 1 : 1;
    const rh = Math.max(2, Math.min(7, (H - 6) / (hi - lo + 1)));
    const yOf = (e) => (e.midi === null ? 6 + (1 - e.vel) * (H - 18) : 3 + (hi - e.midi) / Math.max(1, hi - lo) * (H - 6 - rh));
    const hOf = (e) => (e.midi === null ? H - 12 - (1 - e.vel) * (H - 18) : rh);
    const g = cv.getContext('2d');
    g.scale(dpr, dpr);
    const line = css('--line'), color = colorOf(name), text = css('--text');
    g.fillStyle = line;
    for (let b = 0; b <= geo.nb; b++) g.fillRect(Math.round(xBar(b)) - (b === geo.nb ? 1 : 0), 0, 1, H);
    const pick = selLines();
    const xOf = (wn) => (score.tempoMap ? F.lang.barPos(score, wn) : wn / geo.barWn) * geo.bp;
    const hits = [];
    for (const e of evs) {
      const x = xOf(e.t), w = Math.max(2, (score.tempoMap ? xOf(e.t + e.dur) - x : xOf(e.dur)) - 1), y = yOf(e), h = hOf(e);
      const gen = e.kind === 'gen';
      g.globalAlpha = gen ? 0.4 + 0.4 * e.vel : 0.55 + 0.45 * e.vel;
      g.fillStyle = color;
      g.fillRect(x, y, w, h);
      if (gen && w > 4) { g.globalAlpha = 1; g.strokeStyle = color; g.lineWidth = 1; g.strokeRect(x + 0.5, y + 0.5, w - 1, Math.max(1, h - 1)); }
      g.globalAlpha = 1;
      if (pick.has(e.line) || (e.play && pick.has(e.play))) { g.strokeStyle = text; g.lineWidth = 1.5; g.strokeRect(x - 0.5, y - 0.5, w + 1, h + 1); }
      hits.push({ e, x, y, w, h });
    }
    cv.addEventListener('pointerdown', (ev) => {
      if (ev.button !== 0) return;
      const rc = cv.getBoundingClientRect(), px = ev.clientX - rc.left, py = ev.clientY - rc.top;
      let hit = null;
      for (const h of hits) if (px >= h.x - 1 && px <= h.x + h.w + 1 && py >= h.y - 3 && py <= h.y + h.h + 3) hit = h;
      if (!hit) { select({ type: 'inst', name }); return; }
      const bar = F.lang.barAt(score, hit.e.t);
      select({ type: 'line', line: hit.e.line, play: hit.e.play || 0, bar, section: score.bars[bar] && score.bars[bar].section });
    });
    cv.title = `${name}: clique numa nota para ver a linha que a escreveu`;
    return r;
  }
  // as linhas do escolhido (para acender as notas delas)
  function selLines() {
    const s = new Set();
    if (sel.type === 'line') s.add(sel.line);
    if (sel.type === 'section') for (const it of score.defs.sections[sel.name].items) s.add(it.line);
    return s;
  }

  // a linha que anda enquanto toca
  function headLoop() {
    requestAnimationFrame(headLoop);
    if (!headEl || !geo || tab !== 'studio') return;
    const t = api.songTime();
    const res = api.result();
    if (t === null || !res) { headEl.hidden = true; return; }
    const wn = t * res.tempo / 240;
    if (wn > (score.tempoMap ? score.totalWn : geo.nb * geo.barWn)) { headEl.hidden = true; return; }
    headEl.hidden = false;
    headEl.style.left = `${LAB + (score.tempoMap ? F.lang.barPos(score, wn) : wn / geo.barWn) * geo.bp}px`;
  }

  // ---------- o editor de notas (0.6.1): o piano roll e a grade da bateria ----------
  // Aparece embaixo das faixas quando uma linha de pattern está escolhida. Cada gesto reescreve os passos da
  // linha (E.setSteps): os |, os espaços, as opções e o comentário ficam no lugar.
  let edSel = null; // a nota escolhida no piano roll: { line, i } (o passo em que ela começa)
  const RH = 11, ED_LAB = 46; // a altura de uma fileira; a coluna dos nomes das notas
  function editorTarget() {
    if (!score || sel.type !== 'line') return null;
    const k = lineKind(sel.line);
    if (!k || (k.kind !== 'track' && k.kind !== 'pattern')) return null;
    const p = k.pattern;
    if (!p.tracks.length) return null;
    const tr = k.kind === 'track' ? k.track : p.tracks[0];
    const inst = score.insts[tr.inst];
    if (!inst) return null;
    return { p, tr, inst, drum: inst.drum };
  }
  // o compasso em que o pattern toca: o da primeira seção com meter= que dá play nele (ou na versão dele), senão o da música
  function patBarWn(p) {
    const base = p.name.split(':')[0];
    for (const x of Object.values(score.defs.sections)) {
      if (!x.opts.meter || !x.items.some((it) => it.kind === 'play' && it.pats.some((q) => q.w === p.name || q.w === base))) continue;
      const m = String(x.opts.meter).split('/').map(Number);
      if (m[0] > 0 && m[1] > 0) return m[0] / m[1];
    }
    return score.barWn;
  }
  function trackGeo(p, tr) {
    const o = Object.assign({}, p.opts, tr.opts);
    const step = o.step !== undefined ? F.lang.fraction(o.step) : 1 / 16;
    const spb = Math.max(1, Math.round(patBarWn(p) / step));
    return { step, spb, oct: o.oct !== undefined ? Number(o.oct) : 4 };
  }
  const stepsOf = (n) => { const s = E.steps(lineText(n)); return s ? s.steps.map((x) => x.w) : []; };
  const setStepsAt = (n, toks) => edit(n, (l) => E.setSteps(l, toks));

  function editorBox() {
    const tg = editorTarget();
    if (!tg) return null;
    const { p, tr, inst } = tg;
    const box = el('div', 'stEd');
    const head = el('div', 'stEdHead');
    head.appendChild(el('b', '', `pattern ${p.name}`));
    // as linhas do pattern: escolher outra
    for (const t of p.tracks) {
      const on = tg.drum ? score.insts[t.inst] && score.insts[t.inst].drum : t.line === tr.line;
      head.appendChild(button(t.inst, `linha ${t.line}: ${lineText(t.line).trim()}`, () => select({ type: 'line', line: t.line }), 'edTrack' + (on ? ' on' : '')));
    }
    const g = trackGeo(p, tr);
    const lines = tg.drum ? p.tracks.filter((t) => score.insts[t.inst] && score.insts[t.inst].drum) : [tr];
    const anyLock = lines.some((t) => isLocked(t.line));
    const add = button('+ compasso', 'Põe um compasso de pausas no fim da linha', () => {
      const ls = api.text().split('\n');
      for (const t of lines) if (!E.locked(ls[t.line - 1])) ls[t.line - 1] = E.addBar(ls[t.line - 1], trackGeo(p, t).spb);
      commit(ls.join('\n'));
    });
    add.disabled = anyLock;
    head.appendChild(add);
    if (isLocked(p.line) || anyLock) head.appendChild(el('span', 'pLock', 'travada (lock)'));
    // um pattern que toca em vários lugares: a mudança vale em todos; o só aqui faz uma cópia para um deles
    const places = E.playsOf(score, p.name).filter((x) => x.played);
    if (places.length > 1) {
      head.appendChild(el('span', 'edWarn', `toca em ${places.length} lugares: mudar aqui muda em todos`));
      head.appendChild(button('só aqui…', 'Faz uma cópia do pattern (no fim do arquivo) para tocar só num lugar', (ev) => {
        const items = places.map((pl) => ({
          label: `seção ${pl.section} (linha ${pl.line})`,
          enabled: !isLocked(pl.line),
          run: () => onlyHere(p, tr, pl.line),
        }));
        const b = ev.currentTarget.getBoundingClientRect();
        api.popup([{ head: 'A cópia toca só em:' }, ...items], b.left, b.bottom + 2);
      }));
    }
    box.appendChild(head);
    box.appendChild(tg.drum ? drumGrid(p, lines) : pianoRoll(p, tr, inst, g));
    return box;
  }
  function onlyHere(p, tr, playLine) {
    const idx = p.tracks.indexOf(tr);
    const r = E.onlyHere(api.text(), p.name, playLine);
    if (!r || r.error) return;
    commit(r.text);
    const cp = score && score.defs.patterns[r.name];
    if (cp && cp.tracks[idx]) select({ type: 'line', line: cp.tracks[idx].line });
  }

  // o piano roll: uma coluna por passo, uma fileira por nota (as do tom mais claras)
  function pianoRoll(p, tr, inst, g) {
    const n = tr.line, lk = isLocked(n);
    const key = score.song.key;
    let toks = stepsOf(n);
    const names = E.usesNames(toks);
    const tokFor = (midi) => (names ? E.nameToken(key, midi) : E.degreeToken(key, midi, g.oct));
    // (a nota que se curva, 3b>3: path são as notas do caminho, a primeira inclusive)
    const notes = () => E.spans(toks).map((s) => { const p = E.tokenPath(key, s.tok, g.oct); return Object.assign(s, { midi: E.tokenMidi(key, s.tok, g.oct), path: p && p.length > 1 ? p : null }); }).filter((s) => s.midi !== null);
    // mudar de altura uma nota que se curva leva o caminho inteiro junto
    const moved = (tok, m0, m1) => { const p = E.tokenPath(key, tok, g.oct); return p && p.length > 1 ? p.map((m) => tokFor(m + m1 - m0)).join('>') : tokFor(m1); };
    const ms = notes().flatMap((s) => s.path || [s.midi]);
    const base = T.degreeToMidi(key, 1, 0, 0, g.oct);
    let lo = Math.min(base, ...ms) - 2, hi = Math.max(base + 7, ...ms) + 2;
    while (hi - lo < 17) { lo--; hi++; }
    lo = Math.max(12, lo); hi = Math.min(120, hi);
    const rows = hi - lo + 1;
    const nSteps = Math.max(toks.length, g.spb);
    const avail = Math.max(200, els.studio.clientWidth - ED_LAB - 30);
    const cw = Math.max(14, Math.min(30, avail / nSteps));
    const W = Math.round(cw * nSteps), TOP = 14, H = TOP + rows * RH;
    const wrap = el('div', 'edWrap');
    const labs = el('canvas', 'edLabs'), grid = el('canvas', 'edGrid');
    const sc = el('div', 'stEdScroll');
    const dpr = window.devicePixelRatio || 1;
    const size = (c, w, h) => { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); c.style.width = `${w}px`; c.style.height = `${h}px`; const x = c.getContext('2d'); x.scale(dpr, dpr); return x; };
    const scale = new Set(key.scale.map((i) => (key.tonic + i) % 12));
    const color = colorOf(tr.inst);
    // os nomes das notas
    const lx = size(labs, ED_LAB, H);
    lx.font = '10px ui-monospace, Consolas, monospace';
    lx.textBaseline = 'middle';
    for (let m = hi; m >= lo; m--) {
      const y = TOP + (hi - m) * RH;
      lx.fillStyle = scale.has(m % 12) ? css('--raise') : css('--bg');
      lx.fillRect(0, y, ED_LAB, RH);
      lx.fillStyle = m % 12 === key.tonic ? css('--accent-text') : css('--faint');
      lx.fillText(T.noteName(key, m), 4, y + RH / 2 + 0.5);
    }
    const gx = size(grid, W, H);
    let drag = null; // { mode: 'move' | 'len', s, midi, len }
    function draw() {
      gx.clearRect(0, 0, W, H);
      for (let m = hi; m >= lo; m--) {
        const y = TOP + (hi - m) * RH;
        gx.fillStyle = scale.has(m % 12) ? css('--raise') : css('--bg');
        gx.fillRect(0, y, W, RH);
        if (m % 12 === key.tonic) { gx.fillStyle = css('--line'); gx.fillRect(0, y + RH - 1, W, 1); }
      }
      gx.font = '10px ui-monospace, Consolas, monospace';
      gx.textBaseline = 'top';
      for (let i = 0; i <= nSteps; i++) {
        const bar = i % g.spb === 0;
        gx.fillStyle = css('--line');
        gx.globalAlpha = bar ? 1 : 0.35;
        gx.fillRect(Math.round(i * cw), bar ? 0 : TOP, 1, H);
        gx.globalAlpha = 1;
        if (bar && i < nSteps) { gx.fillStyle = css('--faint'); gx.fillText(String(i / g.spb + 1), i * cw + 3, 2); }
      }
      if (toks.length < nSteps) { gx.fillStyle = css('--bg'); gx.globalAlpha = 0.6; gx.fillRect(toks.length * cw, TOP, W, H); gx.globalAlpha = 1; }
      for (const s of notes()) {
        let midi = s.midi, len = s.len;
        if (drag && drag.s.i === s.i) { midi = drag.midi; len = drag.len; }
        const x = s.i * cw + 1, y = TOP + (hi - midi) * RH + 1, w = len * cw - 2;
        gx.fillStyle = color;
        gx.globalAlpha = lk ? 0.45 : 0.9;
        gx.fillRect(x, y, w, RH - 2);
        gx.globalAlpha = 1;
        gx.fillStyle = 'rgba(0,0,0,.35)';
        gx.fillRect(x + w - 3, y, 3, RH - 2); // a ponta que muda a duração
        if (edSel && edSel.line === n && edSel.i === s.i) { gx.strokeStyle = css('--text'); gx.lineWidth = 1.5; gx.strokeRect(x - 0.5, y - 0.5, w + 1, RH - 1); }
        if (s.path) {
          // a curva: do meio da nota de partida, na altura de cada momento (com o bend= de fora, num quarto da nota)
          const curve = F.lang.bendCurve({ midi: s.path[0], path: s.path.slice(1) }, len);
          gx.strokeStyle = css('--text'); gx.lineWidth = 2; gx.beginPath();
          for (let p = 0; p <= w; p += 2) { const yy = TOP + (hi - (midi + curve(p / w * len))) * RH + RH / 2; if (p) gx.lineTo(x + p, yy); else gx.moveTo(x + p, yy); }
          gx.stroke();
        }
      }
    }
    draw();
    const at = (ev) => {
      const r = grid.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
      return { x, y, i: Math.floor(x / cw), midi: Math.max(lo, Math.min(hi, hi - Math.floor((y - TOP) / RH))) };
    };
    const hit = (pt) => notes().find((s) => pt.i >= s.i && pt.i < s.i + s.len && s.midi === pt.midi) || null;
    grid.tabIndex = 0;
    grid.title = lk ? LOCKED : 'Clique numa casa vazia para pôr uma nota; arraste a nota para cima ou para baixo para mudar (a nota que se curva, 3b>3, leva a curva junto); arraste a ponta direita para mudar a duração; botão direito ou Delete apaga';
    grid.addEventListener('contextmenu', (ev) => {
      ev.preventDefault();
      if (lk) return;
      const pt = at(ev), s = E.noteAt(toks, pt.i);
      if (s) { edSel = null; setStepsAt(n, E.deleteNote(toks, pt.i)); }
    });
    grid.addEventListener('pointerdown', (ev) => {
      if (ev.button !== 0 || lk) return;
      grid.focus({ preventScroll: true });
      const pt = at(ev);
      if (pt.i >= toks.length || pt.y < TOP) return;
      const s = hit(pt);
      if (s) {
        edSel = { line: n, i: s.i };
        drag = { mode: pt.x > (s.i + s.len) * cw - 6 ? 'len' : 'move', s, midi: s.midi, len: s.len };
        grid.setPointerCapture(ev.pointerId);
        draw();
        return;
      }
      const tok = tokFor(pt.midi);
      edSel = { line: n, i: pt.i };
      testNote(tr.inst, pt.midi);
      setStepsAt(n, E.placeNote(toks, pt.i, tok));
    });
    grid.addEventListener('pointermove', (ev) => {
      if (!drag) return;
      const pt = at(ev);
      if (drag.mode === 'move') drag.midi = pt.midi;
      else drag.len = Math.max(1, Math.min(toks.length - drag.s.i, Math.round((pt.x - drag.s.i * cw) / cw)));
      draw();
    });
    grid.addEventListener('pointerup', () => {
      if (!drag) return;
      const d = drag;
      drag = null;
      if (d.mode === 'move' && d.midi !== d.s.midi) {
        const t = toks.slice();
        t[d.s.i] = moved(d.s.tok, d.s.midi, d.midi);
        testNote(tr.inst, d.midi);
        setStepsAt(n, t);
      } else if (d.mode === 'len' && d.len !== d.s.len) setStepsAt(n, E.setLength(toks, d.s.i, d.len));
      else draw();
    });
    grid.addEventListener('keydown', (ev) => {
      if (lk || !edSel || edSel.line !== n) return;
      const s = E.noteAt(toks, edSel.i);
      if (!s) return;
      if (ev.key === 'Delete' || ev.key === 'Backspace') { ev.preventDefault(); edSel = null; setStepsAt(n, E.deleteNote(toks, s.i)); }
      else if (ev.key === 'ArrowUp' || ev.key === 'ArrowDown') {
        ev.preventDefault();
        const m0 = E.tokenMidi(key, s.tok, g.oct), m = m0 + (ev.key === 'ArrowUp' ? 1 : -1) * (ev.shiftKey ? 12 : 1);
        const t = toks.slice();
        t[s.i] = moved(s.tok, m0, m);
        testNote(tr.inst, m);
        setStepsAt(n, t);
      }
    });
    sc.appendChild(grid);
    wrap.append(labs, sc);
    return wrap;
  }

  // a grade da bateria: uma fileira por linha de bateria do pattern; clicar troca . → x → X → .
  function drumGrid(p, lines) {
    const wrap = el('div', 'edWrap');
    const sc = el('div', 'stEdScroll');
    const rowsBox = el('div', 'edDrums');
    let nSteps = 0;
    for (const t of lines) nSteps = Math.max(nSteps, stepsOf(t.line).length, trackGeo(p, t).spb);
    const avail = Math.max(200, els.studio.clientWidth - 120);
    const cw = Math.max(16, Math.min(30, avail / nSteps));
    for (const t of lines) {
      const n = t.line, lk = isLocked(n), g = trackGeo(p, t);
      const r = el('div', 'edDrumRow');
      const lab = el('span', 'edDrumLab');
      const sw = el('i', 'sw'); sw.style.background = colorOf(t.inst);
      lab.append(sw, t.inst);
      lab.title = `linha ${n}`;
      r.appendChild(lab);
      let toks = stepsOf(n);
      // euclid 3 8: as batidas que ele espalha, só para ver (muda no código)
      // (o rhythm samba também: a parte deste instrumento no ritmo com nome)
      let euc = toks[0] === 'euclid' ? toks.slice(0, 4).join(' ') : null;
      if (euc) {
        const [k, m, r] = toks.slice(1).map(Number);
        const cyc = m > 0 ? F.lang.euclid(k, m, r || 0) : [];
        toks = Array.from({ length: Math.max(nSteps, g.spb) }, (_, i) => (cyc.length && cyc[i % cyc.length] ? 'x' : '.'));
      } else if (toks[0] === 'rhythm') {
        euc = toks.join(' ');
        const inst = score && score.insts[t.inst];
        const rp = F.lang.rhythmPart(toks.slice(1), inst ? inst.type : '', t.inst);
        toks = rp.error ? [] : Array.from({ length: Math.max(nSteps, g.spb) }, (_, i) => rp.grid[i % rp.grid.length]);
      }
      const cells = el('div', 'edCells');
      for (let i = 0; i < nSteps; i++) {
        const w = toks[i] || '';
        const c = el('button', 'edCell' + (/^x/.test(w) ? ' x' : /^X/.test(w) ? ' X' : '') + (i % g.spb === 0 ? ' bar' : '') + (i >= toks.length ? ' out' : ''));
        c.type = 'button';
        c.style.width = `${cw}px`;
        c.style.setProperty('--c', colorOf(t.inst));
        if (/^[xX]./.test(w)) c.textContent = w.slice(1); // o 3 do x3, o ? do x?
        c.title = lk ? LOCKED : euc ? `${t.inst}: a linha é ${euc}; mude no código` : `${t.inst}, passo ${i + 1}: ${w || '(fora da linha)'} — clique para trocar (. x X)`;
        c.disabled = lk || !!euc || i >= toks.length;
        c.addEventListener('click', () => {
          const tk = stepsOf(n);
          tk[i] = E.cycleDrum(tk[i]);
          if (tk[i] !== '.') testNote(t.inst, null, tk[i] === 'X');
          setStepsAt(n, tk);
        });
        cells.appendChild(c);
      }
      r.appendChild(cells);
      rowsBox.appendChild(r);
    }
    sc.appendChild(rowsBox);
    wrap.appendChild(sc);
    return wrap;
  }

  // ---------- as propriedades ----------
  // um controle deslizante: muda o texto ao arrastar, e o código ao soltar
  function slider(label, s, value, onSet, { disabled = false, tip = '' } = {}) {
    const r = el('label', 'pRow');
    r.title = disabled ? LOCKED : tip;
    const l = el('span', 'pLab', label);
    const inp = el('input');
    inp.type = 'range'; inp.min = s[0]; inp.max = s[1]; inp.step = s[2]; inp.value = value; inp.disabled = disabled;
    inp.dataset.k = 'p:' + label;
    const out = el('output', 'pVal', fmtVal(value, s));
    if (!near(value, s[3])) out.classList.add('set');
    inp.addEventListener('input', () => { out.textContent = fmtVal(Number(inp.value), s); });
    inp.addEventListener('change', () => onSet(Number(inp.value)));
    // dois cliques no valor voltam ao padrão
    out.title = `padrão: ${fmtVal(s[3], s)} (dois cliques voltam a ele)`;
    out.addEventListener('dblclick', () => { if (!disabled) onSet(s[3]); });
    r.append(l, inp, out);
    return r;
  }
  function choice(label, options, value, onSet, { disabled = false, tip = '' } = {}) {
    const r = el('label', 'pRow');
    r.title = disabled ? LOCKED : tip;
    const s = el('select');
    for (const o of options) {
      const op = el('option', '', typeof o === 'string' ? o : o.label);
      op.value = typeof o === 'string' ? o : o.value;
      s.appendChild(op);
    }
    if (!options.some((o) => (typeof o === 'string' ? o : o.value) === value)) { const op = el('option', '', value); op.value = value; s.prepend(op); }
    s.value = value; s.disabled = disabled;
    s.dataset.k = 'p:' + label;
    s.addEventListener('change', () => onSet(s.value));
    r.append(el('span', 'pLab', label), s);
    return r;
  }
  function field(label, value, onSet, { disabled = false, tip = '', check = null, width = 7 } = {}) {
    const r = el('label', 'pRow');
    r.title = disabled ? LOCKED : tip;
    const inp = el('input');
    inp.type = 'text'; inp.value = value; inp.disabled = disabled; inp.size = width;
    inp.dataset.k = 'p:' + label;
    inp.addEventListener('change', () => {
      const v = inp.value.trim();
      if (check && !check(v)) { inp.value = value; inp.classList.add('bad'); setTimeout(() => inp.classList.remove('bad'), 900); return; }
      onSet(v);
    });
    r.append(el('span', 'pLab', label), inp);
    return r;
  }
  const lineLink = (n) => button(`linha ${n}`, 'Leva à linha no código', () => api.goTo(n, 1), 'link');

  function renderProps() {
    const body = els.props;
    if (!body) return;
    body.textContent = '';
    if (!score) { els.what.textContent = ''; return; }
    const box = el('fieldset', 'pBox');
    if (bad) { box.disabled = true; box.title = 'O código tem um erro: corrija para mexer de novo'; }
    if (sel.type === 'inst') propsInst(box, sel.name);
    else if (sel.type === 'section') propsSection(box, sel.name);
    else if (sel.type === 'line') propsLine(box, sel.line);
    else propsSong(box);
    body.appendChild(box);
  }
  function head(box, what, line, extra) {
    els.what.textContent = what;
    const h = el('div', 'pHead');
    if (line) h.appendChild(lineLink(line));
    if (extra) h.appendChild(extra);
    if (sel.type !== 'song') h.appendChild(button('a música', 'Mostra as opções da música inteira', () => select({ type: 'song' }), 'link'));
    if (line && isLocked(line)) h.appendChild(el('span', 'pLock', 'travada (lock)'));
    box.appendChild(h);
  }

  function propsSong(box) {
    const s = score.song, n = s.line;
    head(box, 'a música', n);
    if (!n) {
      box.appendChild(el('p', 'pNote', 'Sem a linha song, a música usa os padrões. Escreva a linha para mudar o andamento, o tom e a sala.'));
      box.appendChild(button('escrever a linha song', 'Põe "song tempo=100 key=C" na primeira linha', () => commit(`song tempo=100 key=C\n${api.text()}`)));
      return;
    }
    const dis = { disabled: isLocked(n) };
    box.appendChild(field('andamento', String(s.tempo), (v) => setOpt(n, 'tempo', Number(v), 100), Object.assign({ tip: 'batidas por minuto (20 a 400)', check: (v) => Number(v) >= 20 && Number(v) <= 400 }, dis)));
    box.appendChild(choice('tom', KEYS, s.key.modeName ? s.key.name.split(' ')[0] : s.key.name, (v) => setOpt(n, 'key', v === 'C' ? null : v), Object.assign({ tip: 'm no fim é menor: Dm é ré menor' }, dis)));
    box.appendChild(choice('modo', [{ value: '', label: '(maior ou menor, pelo tom)' }, ...MODE_CHOICES], s.key.modeName || '', (v) => setOpt(n, 'mode', v || null), Object.assign({ tip: MODE_TIP }, dis)));
    box.appendChild(choice('compasso', METERS, `${s.meter[0]}/${s.meter[1]}`, (v) => setOpt(n, 'meter', v === '4/4' ? null : v), dis));
    box.appendChild(field('grupos', s.beats ? s.beats.join('+') : '', (v) => setOpt(n, 'beats', v || null), Object.assign({ tip: BEATS_TIP, check: beatsOk, width: 8 }, dis)));
    box.appendChild(slider('rubato', [0, 0.5, 0.05, 0, ''], s.rubato || 0, (v) => setOpt(n, 'rubato', num(v), 0), Object.assign({ tip: RUBATO_TIP }, dis)));
    box.appendChild(slider('sala', [0.1, 12, 0.1, 2.2, 's'], s.room, (v) => setOpt(n, 'room', num(v), 2.2), Object.assign({ tip: 'quanto tempo o eco leva para sumir' }, dis)));
    box.appendChild(slider('volume final', [-30, -6, 0.5, -16, 'LUFS'], s.target, (v) => setOpt(n, 'target', num(v), -16), Object.assign({ tip: 'a meta: −16 é bom para jogo' }, dis)));
    const sd = field('sorteio (seed)', String(s.seed), (v) => setOpt(n, 'seed', Number(v), 1), Object.assign({ tip: 'muda a força sorteada das notas (vel=0.4..0.7)', check: (v) => /^\d+$/.test(v) }, dis));
    sd.appendChild(button('outro', 'Sorteia de novo: o seed seguinte', () => setOpt(n, 'seed', s.seed + 1, 1)));
    box.appendChild(sd);
    feelSliders(box, [n, n], s.swing, s.loose, dis.disabled, [0.5, 0], 'o segundo passo de cada par chega atrasado: 0.5 é reto, 0.66 o balanço de tercina (na grade de 1/16)');
    for (const k of ['tape', 'vinyl']) box.appendChild(slider(k === 'tape' ? 'fita' : 'vinil', [0, 1, 0.05, 0, ''], s[k] ?? 0, (v) => setOpt(n, k, num(v), 0), Object.assign({ tip: TIP[k] }, dis)));
  }
  // o balanço e o tempo solto de uma linha (song, pattern, linha ou gerador)
  // n: as linhas do swing= e do loose=; def: o que vale sem escrever (o do song, numa linha)
  function feelSliders(box, [n, nl], swing, looseSec, disabled, [defSw, defLo], tip) {
    box.appendChild(slider('balanço', [0.5, 0.75, 0.01, 0.5, ''], swing, (v) => setOpt(n, 'swing', num(v), defSw), { disabled, tip }));
    box.appendChild(slider('tempo solto', [0, 30, 1, 0, 'ms'], Math.round(looseSec * 1000), (v) => setOpt(nl, 'loose', Math.round(v) === Math.round(defLo * 1000) ? null : `${Math.round(v)}ms`), { disabled, tip: 'adianta ou atrasa cada nota um pouco, sorteado, como de gente tocando' }));
  }
  const looseSecs = (v) => (v === undefined ? undefined : /ms$/i.test(String(v)) ? Number(String(v).replace(/ms$/i, '')) / 1000 : Number(String(v).replace(/s$/i, '')));

  function propsInst(box, name) {
    const inst = score.insts[name], n = inst.line, lk = isLocked(n);
    head(box, `${name}, ${TYPE_NAME[inst.type]}`, n, button('▶ nota de teste', 'Toca uma nota só deste instrumento', () => testNote(name)));
    box.appendChild(choice('timbre', F.lang.INST_TYPES.map((t) => ({ value: t, label: `${t} (${TYPE_NAME[t]})` })), inst.type, (t) => changeType(name, t), { disabled: lk }));
    const all = Object.assign({}, commonOf(inst.type), SPEC[inst.type]);
    for (const k in all) {
      const s = all[k], v = inst.opts[k] !== undefined ? inst.opts[k] : s[3];
      const L = inst.lfo && inst.lfo[k];
      if (L && !L.preset) {
        box.appendChild(field(k, L.text, (x) => setOpt(n, k, x === '' ? null : x), { disabled: lk, check: (x) => x === '' || Number.isFinite(Number(x)) || !!F.lang.parseLfo(x), tip: `${tipOf(inst.type, k)}. Balançando: ${L.text} vai de ${num(L.a)} a ${num(L.b)} e volta, a cada ${L.text.split('@')[1]} (o tempo de uma volta). Um número só para de balançar` }));
        continue;
      }
      if (k === 'wave') {
        const opts = WAVE_CHOICES.includes(String(v)) ? WAVE_CHOICES : [String(v)].concat(WAVE_CHOICES);
        box.appendChild(choice(k, opts, String(v), (x) => setOpt(n, k, x === s[3] ? null : x), { disabled: lk, tip: tipOf(inst.type, k) }));
        continue;
      }
      box.appendChild(slider(k, s, v, (x) => setOpt(n, k, num(x), s[3]), { disabled: lk, tip: tipOf(inst.type, k) }));
    }
    swayBox(box, inst, n, lk);
    playBox(box, inst, n, lk);
    fxBox(box, inst, n, lk);
  }
  // o balanço e o recorte: o lfo= (o jeito do balanço, só quando alguma opção balança) e o chop=
  function swayBox(box, inst, n, lk) {
    const o = inst.opts, sways = Object.keys(inst.lfo || {}).length > 0;
    const sub = el('p', 'pNote pSub', 'O balanço e o recorte');
    sub.title = 'uma opção balança com dois números e o tempo de uma volta (cut=300~2400@1/8); o chop= recorta o volume no ritmo';
    box.appendChild(sub);
    if (sways || o.lfo !== undefined) box.appendChild(choice('lfo', [{ value: '', label: '(sine, o redondo)' }, ...F.lang.LFO_SHAPES.filter((x) => x !== 'sine')], o.lfo || '', (v) => setOpt(n, 'lfo', v || null), { disabled: lk, tip: TIP.lfo }));
    box.appendChild(field('chop', o.chop || '', (v) => setOpt(n, 'chop', v || null), { disabled: lk, width: 16, check: (v) => v === '' || !!F.lang.parseChop(v), tip: `${TIP.chop}. Vazio: sem recorte` }));
  }
  // a força, o jeito de tocar e o instrumento do MIDI: o caminho para a orquestra
  const DYN_TIP = 'a força do músico, de ppp a fff: nas cordas, nos sopros e no tímpano da orquestra (violins, horns, flute, timpani…), o som fica mais alto e mais brilhante (nos metais, ele rasga); nos outros timbres, muda o volume (cada degrau, uns 4 dB; o mf é o volume de sempre); no MIDI, vai na força de cada nota';
  const ART_TIP = 'o jeito de tocar: legato (as notas ligadas), staccato (curta), marcato (o ataque forte); nas cordas da orquestra, também o tremolo (o arco indo e voltando), o pizz (a corda beliscada) e o mute (a surdina, mais escura); nos sopros, o tremolo é o frulato (a língua que rola) e, nos metais, o mute é a surdina fanhosa; no tímpano, o tremolo é o rufo, e o staccato abafa a pele; nos outros timbres, esses três só valem no MIDI';
  const MIDI_TIP = 'o instrumento de verdade desta trilha, no MIDI e na partitura (o som do Ferret não muda): os da orquestra e os dos Muse Sounds (piano, guitar, sax, choir, marimba, a percussão…), que o MuseScore toca; com ele, o --check confere a faixa do instrumento de verdade';
  const VOICE_TIP = 'o naipe do sax (soprano, alto, tenor, baritone) e do coro (soprano, alto, tenor, bass, women, men): o instrumento da partitura, a faixa do --check e o programa do MIDI';
  const SOUND_TIP = 'de onde vem o som: a conta do Ferret, ou o MuseScore Studio com os Muse Sounds (sound=musescore, com o midi= do instrumento de verdade). O som do MuseScore fica guardado numa pasta ao lado da música e chega na página do modo pasta (npm run web -- --dir); sem ele, toca o timbre';
  function playBox(box, inst, n, lk) {
    const o = inst.opts;
    const sub = el('p', 'pNote pSub', 'Para a orquestra e o MuseScore');
    sub.title = 'a força (dyn=), o jeito de tocar (art=) e o instrumento de verdade, no MIDI e na partitura (midi=, voice=)';
    box.appendChild(sub);
    const dv = o.dyn !== undefined ? F.lang.dynName(o.dyn) : '';
    box.appendChild(choice('dyn', [{ value: '', label: '(mf, a de sempre)' }, ...Object.keys(F.lang.DYN)], dv, (v) => setOpt(n, 'dyn', v || null), { disabled: lk, tip: DYN_TIP }));
    box.appendChild(choice('art', [{ value: '', label: '(normal)' }, ...F.lang.ARTS], o.art || '', (v) => setOpt(n, 'art', v || null), { disabled: lk, tip: ART_TIP }));
    const names = Object.keys(inst.drum ? F.lang.MIDI_DRUM : F.lang.MIDI_INST);
    // (o naipe vale só no sax e no coro: trocar o midi= tira o voice= que não vale mais, e o coro já começa num naipe)
    const setMidi = (v) => edit(n, (l) => {
      const vs = F.lang.VOICES[v];
      let x = F.lang.setOption(l, 'midi', v || null);
      if (!vs) x = F.lang.setOption(x, 'voice', null);
      else if (!vs[o.voice]) x = F.lang.setOption(x, 'voice', F.lang.VOICE_DEFAULT[v] ? null : Object.keys(vs)[0]);
      return x;
    });
    box.appendChild(choice('midi', [{ value: '', label: '(o do timbre)' }, ...names], o.midi || '', setMidi, { disabled: lk, tip: MIDI_TIP }));
    const vs = F.lang.VOICES[o.midi];
    if (vs) {
      const def = F.lang.VOICE_DEFAULT[o.midi];
      box.appendChild(choice('voice', [...(def ? [{ value: '', label: `(${def}, o de sempre)` }] : []), ...Object.keys(vs)], o.voice || '', (v) => setOpt(n, 'voice', v || null), { disabled: lk, tip: VOICE_TIP }));
    }
    // (a bateria numa pauta, o grupo de bateria, ainda não vem do MuseScore)
    const inKit = Object.values((score.defs && score.defs.groups) || {}).some((g) => g.kit && g.members.some((m) => m.w === n));
    if (!inKit) box.appendChild(choice('sound', [{ value: '', label: '(a conta do Ferret)' }, 'musescore'], o.sound || '', (v) => setOpt(n, 'sound', v || null), { disabled: lk, tip: SOUND_TIP }));
  }
  // a mesa de efeitos do instrumento: o eco, o duck, o chorus, o crush e o drive (o echo.mix e o duck.amount só
  // aparecem com o eco e o duck escritos)
  function fxBox(box, inst, n, lk) {
    const o = inst.opts;
    const sub = el('p', 'pNote pSub', 'A mesa de efeitos');
    sub.title = 'o eco, o duck, o chorus, o crush e o drive deste instrumento';
    box.appendChild(sub);
    const clear = (keys) => edit(n, (l) => keys.reduce((x, k) => F.lang.setOption(x, k, null), l));
    box.appendChild(choice('echo', [{ value: '', label: '(sem eco)' }, ...ECHO_CHOICES], o.echo || '', (v) => (v ? setOpt(n, 'echo', v) : clear(['echo', 'echo.mix', 'echo.feedback'])), { disabled: lk, tip: TIP.echo }));
    if (o.echo) for (const k of ['echo.mix', 'echo.feedback']) box.appendChild(slider(k, FX_SPEC[k], o[k] ?? FX_SPEC[k][3], (x) => setOpt(n, k, num(x), FX_SPEC[k][3]), { disabled: lk, tip: TIP[k] }));
    const others = Object.keys(score.insts).filter((x) => x !== inst.name);
    box.appendChild(choice('duck', [{ value: '', label: '(não abaixa)' }, ...others], o.duck || '', (v) => (v ? setOpt(n, 'duck', v) : clear(['duck', 'duck.amount'])), { disabled: lk, tip: TIP.duck }));
    if (o.duck) box.appendChild(slider('duck.amount', FX_SPEC['duck.amount'], o['duck.amount'] ?? 0.6, (x) => setOpt(n, 'duck.amount', num(x), 0.6), { disabled: lk, tip: TIP['duck.amount'] }));
    box.appendChild(slider('chorus', FX_SPEC.chorus, o.chorus ?? 0, (x) => setOpt(n, 'chorus', num(x), 0), { disabled: lk, tip: TIP.chorus }));
    box.appendChild(slider('crush', FX_SPEC.crush, o.crush ?? 0, (x) => setOpt(n, 'crush', x < 2 ? null : Math.round(x), 0), { disabled: lk, tip: TIP.crush }));
    if (!(SPEC[inst.type] || {}).drive) box.appendChild(slider('drive', FX_SPEC.drive, o.drive ?? 0, (x) => setOpt(n, 'drive', num(x), 0), { disabled: lk, tip: DRIVE_TIP }));
  }
  // trocar o timbre: as opções que o novo não tem saem da linha
  function changeType(name, t) {
    const inst = score.insts[name];
    const known = F.lang.INST_OPTS.common.concat(F.lang.INST_OPTS[t], F.lang.FX_OPTS);
    edit(inst.line, (l) => {
      const ws = E.parts(l).ws;
      let out = E.replaceAt(l, ws[2].col, ws[2].w, t);
      for (const k of Object.keys(inst.opts)) if (!known.includes(k)) out = F.lang.setOption(out, k, null);
      if (inst.opts.midi !== undefined && F.lang.DRUMS.has(t) !== inst.drum) out = F.lang.setOption(out, 'midi', null);
      return out;
    });
  }
  // os efeitos (sfx e stinger): o nome leva à linha, o ▶ toca (o sfx, uma versão por vez; os números, cada versão)
  function effectsBox() {
    if (!score.sfx.length && !score.stingers.length) return null;
    const b = el('div', 'stFx');
    b.appendChild(el('span', 'stFxHead', 'efeitos'));
    for (const e of score.sfx) {
      const g = el('span', 'stFxItem');
      g.append(button(e.name, `sfx ${e.name} (linha ${e.line}): clique para ir à linha`, () => api.goTo(e.line, 1), 'link'));
      g.append(button('▶', e.variations > 1 ? `Toca a próxima das ${e.variations} versões (no jogo, o Godot sorteia)` : 'Toca o efeito', () => playSfx(e, null)));
      if (e.variations > 1) for (let k = 0; k < e.variations; k++) g.append(button(String(k + 1), `Toca a versão ${k + 1}${k ? '' : ' (a escrita)'}`, () => playSfx(e, k), 'stFxVar'));
      b.appendChild(g);
    }
    for (const st of score.stingers) {
      const g = el('span', 'stFxItem');
      g.append(button(st.name, `stinger ${st.name} (linha ${st.line}): clique para ir à linha`, () => api.goTo(st.line, 1), 'link'));
      g.append(button('▶', 'Toca o toque, no volume da música', () => {
        const r = api.result && api.result(), gain = r && r.master ? r.master.gainDb : null;
        try { const s = F.efeitos.stingerSound(score, st, gain); api.preview(s.L, s.R, F.render.SR); } catch (err) { /* sem som */ }
      }));
      b.appendChild(g);
    }
    return b;
  }
  // as versões calculadas guardam até a linha mudar; o ▶ sem número toca a versão seguinte (como o jogo, sem repetir)
  const fxMemo = new Map();
  let fxLast = -1;
  function playSfx(e, k) {
    const key = `${score.song.seed}|${lineText(e.line)}`;
    let snd = fxMemo.get(key);
    if (!snd) { snd = F.efeitos.sfxSounds(score, e); fxMemo.clear(); fxMemo.set(key, snd); }
    if (k === null) {
      k = (fxLast + 1) % snd.length;
    }
    fxLast = k;
    api.preview(snd[k].L, snd[k].R, F.render.SR);
  }

  // uma nota só, calculada aqui (é curta), com o timbre e as opções de agora
  function testNote(name, midi = null, loud = false) {
    const inst = score.insts[name];
    // (o wave= é uma palavra, e vai como está)
    const opts = Object.keys(inst.opts).filter((k) => !['vol', 'pan', 'duck', 'duck.amount'].includes(k)).map((k) => `${k}=${typeof inst.opts[k] === 'number' ? num(inst.opts[k]) : inst.opts[k]}`).join(' ');
    const C = T.parseKey('C');
    const mid = F.lang.STAGE[inst.type] && F.lang.RANGE[inst.type] ? T.noteName(C, Math.round((F.lang.RANGE[inst.type][0] * 3 + F.lang.RANGE[inst.type][1] * 2) / 5)) : null;
    // (a percussão do mundo toca os dois toques, o X e o x, no botão da nota de teste)
    const tok = inst.drum ? (F.lang.SKIN_TYPES.has(inst.type) && midi === null && !loud && arguments.length === 1 ? 'X . x .' : `${loud ? 'X' : 'x'} . . .`) : midi !== null ? `${T.noteName(C, midi)} . . .` : `${mid || { bass: 'C2', bell: 'C5' }[inst.type] || 'C4'} - - -`;
    const text = `song tempo=120 key=C room=${num(score.song.room)}\ninst t ${inst.type} ${opts}\npattern p step=1/4\n  t : ${tok}\nsection a bars=1\n  play p\narrange a\n`;
    try {
      const sc = F.lang.parse(text, 'nota.ferret');
      const mix = F.render.renderMix(sc, 0, { stems: false });
      F.render.master(mix.L, mix.R, -18);
      api.preview(mix.L, mix.R, F.render.SR);
    } catch (e) { /* uma opção sem sentido: sem nota */ }
  }

  function propsSection(box, name) {
    const d = score.defs, s = d.sections[name], n = s.line, lk = isLocked(n);
    const where = score.sections.filter((x) => x.name === name);
    const play = where.length ? button('▶ tocar a seção', 'Repete os compassos dela', () => { const b0 = barStart(where[0].start); api.choose({ a: b0, b: b0 + where[0].bars - 1 }); }) : null;
    head(box, `a seção ${name}`, n, play);
    box.appendChild(field('compassos', String(s.opts.bars || 4), (v) => setOpt(n, 'bars', Number(v), 4), { disabled: lk, check: (v) => /^\d+$/.test(v) && Number(v) >= 1 && Number(v) <= 256, width: 4 }));
    box.appendChild(choice('acordes', [{ value: '', label: '(nenhum)' }, ...Object.keys(d.chords)], s.opts.chords || '', (v) => setOpt(n, 'chords', v || null), { disabled: lk }));
    box.appendChild(choice('tom', [{ value: '', label: '(o da música)' }, ...KEYS], s.opts.key || '', (v) => setOpt(n, 'key', v || null), { disabled: lk, tip: 'outro tom só nesta seção: os graus e os acordes escritos em graus mudam de nota' }));
    box.appendChild(choice('modo', [{ value: '', label: '(o da música)' }, ...MODE_CHOICES], s.opts.mode || '', (v) => setOpt(n, 'mode', v || null), { disabled: lk, tip: `só nesta seção. ${MODE_TIP}` }));
    box.appendChild(choice('compasso', [{ value: '', label: '(o da música)' }, ...METERS], s.opts.meter || '', (v) => setOpt(n, 'meter', v || null), { disabled: lk, tip: 'outro compasso só nesta seção: 7/8 numa dança, 3/4 numa valsa no meio' }));
    box.appendChild(field('grupos', s.opts.beats || '', (v) => setOpt(n, 'beats', v || null), { disabled: lk, check: beatsOk, width: 8, tip: BEATS_TIP }));
    box.appendChild(slider('rubato', [0, 0.5, 0.05, 0, ''], s.opts.rubato !== undefined ? Number(s.opts.rubato) : 0, (v) => setOpt(n, 'rubato', num(v), 0), { disabled: lk, tip: RUBATO_TIP }));
    box.appendChild(field('fermata', s.opts.fermata || '', (v) => setOpt(n, 'fermata', v || null), { disabled: lk, check: (v) => v === '' || (/^\d*\.?\d+$/.test(v) && Number(v) >= 0.5 && Number(v) <= 8), width: 4, tip: 'o último tempo da seção segura mais estes tempos, com todos juntos: 2 faz ele durar três. Vazio: sem fermata' }));
    box.appendChild(field('andamento', s.opts.tempo || '', (v) => setOpt(n, 'tempo', v === '' ? null : v), { disabled: lk, check: tempoOk, width: 8, tip: 'vazio: o da música. Um número (96), ou dois, de um ao outro ao longo da seção (96>70: freia)' }));
    if (!where.length) box.appendChild(el('p', 'pNote', 'Esta seção não está no arrange: ela não toca. O + do arranjo põe ela no fim.'));
    const ul = el('ul', 'pLines');
    for (const it of s.items) {
      const li = el('li');
      li.appendChild(button(lineText(it.line).trim(), 'Mostra esta linha', () => select({ type: 'line', line: it.line }), 'link'));
      ul.appendChild(li);
    }
    if (s.items.length) box.appendChild(ul);
  }

  function propsLine(box, n) {
    const k = lineKind(n);
    if (!k) { propsSong(box); return; }
    const lk = isLocked(n);
    if (k.kind === 'gen') {
      const it = k.item, words = E.genWords(lineText(n)).map((x) => x.w), cur = words.join(' ');
      const kind = words[0];
      const gr = groupOf(it.inst);
      head(box, gr ? `o grupo ${it.inst}: ${cur} (seção ${k.section})` : `${it.inst}: ${cur} (seção ${k.section})`, n);
      box.appendChild(choice('gerador', gr ? GENS.filter((x) => x.startsWith('chord')) : GENS, cur, (v) => edit(n, (l) => E.setGenWords(l, v.split(' '))), { disabled: lk, tip: 'chord x . . x: o acorde no ritmo escrito (x toca, - segura, . espera); strum: dedilhado; walk: o baixo que anda até o acorde seguinte' }));
      const octDef = kind === 'chord' || kind === 'strum' ? 3 : kind === 'root' || kind === 'walk' ? 2 : 4;
      if (gr) box.appendChild(el('p', 'pNote', `O acorde repartido entre ${listTxt(gr.members.map((m) => m.w))}, cada um na sua faixa (a do midi=): o mais grave na fundamental, a terça uma vez só, e cada voz anda o menos possível.`));
      else box.appendChild(field('oitava', String(it.opts.oct !== undefined ? it.opts.oct : octDef), (v) => setOpt(n, 'oct', Number(v), octDef), { disabled: lk, check: (v) => /^-?\d$/.test(v), width: 3, tip: 'a oitava: 4 é a do meio' }));
      box.appendChild(field('força', it.opts.vel || '0.8', (v) => setOpt(n, 'vel', v === '0.8' ? null : v), { disabled: lk, check: (v) => /^(0?\.\d+|1(\.0+)?)(\.\.(0?\.\d+|1(\.0+)?))?$/.test(v), tip: 'um número (0.6) ou uma faixa sorteada (0.4..0.7)' }));
      const gateDef = words[1] === 'hold' || (kind === 'chord' && !words[1]) ? 1 : kind === 'chord' && !isRhythm(words[1]) ? 0.8 : 0.85;
      box.appendChild(slider('gate', [0.1, 1, 0.05, gateDef, ''], it.opts.gate !== undefined ? Number(it.opts.gate) : gateDef, (v) => setOpt(n, 'gate', num(v), gateDef), { disabled: lk, tip: 'quanto de cada passo a nota soa' }));
      feelSliders(box, [n, n], it.opts.swing !== undefined ? Number(it.opts.swing) : score.song.swing, it.opts.loose !== undefined ? looseSecs(it.opts.loose) : score.song.loose, lk, [score.song.swing, score.song.loose], 'o segundo passo de cada par chega atrasado (no passo deste gerador): 0.5 é reto');
      toneInSection(box, n, it, lk);
      // fixar em pattern: as notas que o gerador toca viram um pattern escrito nota por nota, para mexer uma a uma
      const fix = button('fixar em pattern', 'As notas que este gerador toca na seção viram um pattern escrito nota por nota (no fim do arquivo), e esta linha vira play', () => {
        const r = E.fixGenerator(api.text(), n, k.section);
        if (!r || r.error) { els.what.textContent = r ? r.error : ''; return; }
        commit(r.text);
        const p = score && score.defs.patterns[r.name];
        if (p && p.tracks.length) select({ type: 'line', line: p.tracks[0].line });
      });
      fix.disabled = lk;
      const fr = el('div', 'pRow pAct');
      fr.append(el('span', 'pLab', ''), fix);
      box.appendChild(fr);
      const vel = String(it.opts.vel || '');
      box.appendChild(el('p', 'pNote', vel.includes('..')
        ? `O fixar soa igual, menos a força: o vel=${vel} vira um sorteio novo no pattern (e igual em toda volta da seção).`
        : 'O fixar soa igual, amostra por amostra; depois, as notas mudam uma a uma no editor, embaixo do estúdio.'));
      return;
    }
    if (k.kind === 'set') {
      head(box, `${groupOf(k.item.inst) ? 'o grupo ' : ''}${k.item.inst} nesta seção (${k.section})`, n);
      toneInSection(box, n, k.item, lk);
      return;
    }
    if (k.kind === 'play') {
      head(box, `play ${k.item.pats.map((x) => x.w).join(' ')} (seção ${k.section})`, n);
      const ul = el('ul', 'pLines');
      for (const px of k.item.pats) {
        const ch = score.defs.chooses[px.w];
        const p = ch ? score.defs.versionOf(px.w, ch.use) : score.defs.patterns[px.w];
        if (!p) continue;
        const li = el('li');
        li.appendChild(button(`pattern ${p.name}${ch ? ` (a versão ${ch.use})` : ''}`, 'Mostra o pattern', () => select({ type: 'line', line: p.line }), 'link'));
        ul.appendChild(li);
      }
      box.appendChild(ul);
      const withs = [{ value: '', label: '(o do pattern)' }].concat(Object.keys(score.insts).filter((x) => !score.insts[x].drum), Object.keys(score.defs.groups || {}).map((x) => ({ value: x, label: `${x} (o grupo)` })));
      box.appendChild(choice('tocar com', withs, String(k.item.opts.with || ''), (v) => setOpt(n, 'with', v || null), { disabled: lk, tip: 'with=: as notas do pattern tocam neste instrumento, no lugar do escrito nele (a bateria fica de fora). Com outra linha play do mesmo pattern, a melodia sai dobrada' }));
      const up = k.item.opts.up || '0';
      box.appendChild(field('graus acima', up, (v) => setOpt(n, 'up', v === '0' ? null : v), { disabled: lk, check: (v) => /^-?\d+$/.test(v) && Math.abs(Number(v)) <= 21, width: 4, tip: 'o tema mais alto (2: dois graus acima) ou mais baixo (-2), na escala do tom' }));
      return;
    }
    // um pattern, ou uma linha dele: as opções ficam na linha do pattern, menos a que a própria linha escreve
    const p = k.pattern, pn = p.line;
    const places = E.playsOf(score, p.name).filter((x) => x.played);
    head(box, k.kind === 'track' ? `${k.track.inst} no pattern ${p.name}` : `o pattern ${p.name}`, n);
    const own = (key) => k.kind === 'track' && k.track.opts[key] !== undefined;
    const val = (key) => (own(key) ? k.track.opts[key] : p.opts[key]);
    const at = (key) => (own(key) ? n : pn);
    const dis = (key) => ({ disabled: isLocked(at(key)) });
    const mine = ['step', 'oct', 'vel', 'gate', 'bend', 'follow'].filter(own);
    if (k.kind === 'track' && pn !== n) box.appendChild(el('p', 'pNote', `As opções abaixo são da linha ${pn} (pattern ${p.name}) e valem para todas as linhas dele${mine.length ? `, menos ${mine.join(', ').replace(/, ([^,]*)$/, ' e $1')}, que esta linha escreve` : ''}.`));
    box.appendChild(choice('passo', STEPS, val('step') || '1/16', (v) => setOpt(at('step'), 'step', v === '1/16' && !own('step') ? null : v), Object.assign({ tip: 'a duração de cada passo: 1/16 é uma semicolcheia' }, dis('step'))));
    box.appendChild(choice('os graus', [{ value: '', label: 'no tom' }, { value: 'chord', label: 'no acorde' }], val('follow') || '', (v) => setOpt(at('follow'), 'follow', v || null), Object.assign({ tip: 'no acorde (follow=chord): o 1 é a fundamental do acorde de cada compasso, o 3 e o 5 são os dele' }, dis('follow'))));
    box.appendChild(field('oitava', String(val('oct') !== undefined ? val('oct') : 4), (v) => setOpt(at('oct'), 'oct', Number(v), own('oct') ? undefined : 4), Object.assign({ check: (v) => /^-?\d$/.test(v), width: 3, tip: 'a oitava do 1: 4 é a do meio' }, dis('oct'))));
    box.appendChild(field('força', val('vel') || '0.8', (v) => setOpt(at('vel'), 'vel', v === '0.8' && !own('vel') ? null : v), Object.assign({ check: (v) => /^(0?\.\d+|1(\.0+)?)(\.\.(0?\.\d+|1(\.0+)?))?$/.test(v), tip: 'um número (0.6) ou uma faixa sorteada (0.4..0.7)' }, dis('vel'))));
    box.appendChild(slider('gate', [0.1, 1, 0.05, 1, ''], val('gate') !== undefined ? Number(val('gate')) : 1, (v) => setOpt(at('gate'), 'gate', num(v), own('gate') ? undefined : 1), Object.assign({ tip: 'quanto da duração escrita a nota soa' }, dis('gate'))));
    // bend=: só quando alguma nota se curva (3b>3), ou quando ele já está escrito
    const bendy = (k.kind === 'track' ? [k.track] : p.tracks).some((t) => t.steps.some((x) => x.w.includes('>')));
    if (bendy || val('bend') !== undefined) box.appendChild(field('curva (s)', val('bend') !== undefined ? String(val('bend')) : '', (v) => setOpt(at('bend'), 'bend', v === '' ? null : v), Object.assign({ check: (v) => v === '' || (/^\d*\.?\d+$/.test(v) && Number(v) >= 0.01 && Number(v) <= 4), width: 5, tip: 'bend=: em quantos segundos a nota que se curva (3b>3) chega na outra, de 0.01 a 4; vazio, num quarto da nota' }, dis('bend'))));
    feelSliders(box, [at('swing'), at('loose')], val('swing') !== undefined ? Number(val('swing')) : score.song.swing, val('loose') !== undefined ? looseSecs(val('loose')) : score.song.loose, dis('swing').disabled, [own('swing') ? undefined : score.song.swing, own('loose') ? -1 : score.song.loose], 'o segundo passo de cada par chega atrasado (no passo deste pattern): 0.5 é reto');
    if (places.length > 1) box.appendChild(el('p', 'pNote', `Este pattern toca em ${places.length} lugares (seções ${[...new Set(places.map((x) => x.section))].join(', ')}): mudar aqui muda em todos.`));
    box.appendChild(el('p', 'pNote', 'As notas mudam no editor, embaixo das faixas do estúdio.'));
  }

  // O timbre só nesta seção: as opções do inst escritas na linha (cut=400>4000 vai de 400 a 4000 ao longo dela).
  // Cada uma é um campo (um número, ou dois com >); "mudar nesta seção" escreve mais uma, com o valor do inst.
  function toneInSection(box, n, it, lk) {
    const gr = groupOf(it.inst), names = gr ? gr.members.map((m) => m.w) : [it.inst];
    const inst = score.insts[names[0]];
    if (!inst) return;
    // num grupo, as opções de um timbre só aparecem quando todos são desse timbre
    const one = new Set(names.map((x) => score.insts[x] && score.insts[x].type)).size === 1;
    const spec = Object.assign({}, COMMON, { dyn: [0, 1, 0.125, F.lang.DYN_MF, ''], art: [null, null, null, '', ''], lfo: [null, null, null, '', ''], chop: [null, null, null, '', ''] }, FX_SECTION_SPEC, one ? SPEC[inst.type] || {} : {});
    const written = Object.keys(spec).filter((key) => it.opts[key] !== undefined);
    const sub = el('p', 'pNote pSub', gr ? `O timbre do grupo ${it.inst} (${listTxt(names)}) só nesta seção` : `O timbre de ${it.inst} só nesta seção`);
    sub.title = 'escrito aqui, vale só nesta seção; com dois números (400>4000), vai de um ao outro ao longo dela';
    box.appendChild(sub);
    const okVal = (v) => (/^-?[\d.]+(>-?[\d.]+)?$/.test(v) && v.split('>').every((x) => Number.isFinite(Number(x)))) || (v.includes('~') && !!F.lang.parseLfo(v));
    for (const key of written) {
      const sp = spec[key];
      if (key === 'lfo') {
        box.appendChild(choice('lfo', F.lang.LFO_SHAPES, String(it.opts.lfo), (v) => setOpt(n, 'lfo', v), { disabled: lk, tip: `${TIP.lfo}. Vale a seção inteira` }));
        continue;
      }
      if (key === 'chop') {
        box.appendChild(field('chop', String(it.opts.chop), (v) => setOpt(n, 'chop', v === '' ? null : v), { disabled: lk, width: 16, check: (v) => v === '' || !!F.lang.parseChop(v), tip: `${TIP.chop}. Vale a seção inteira. Vazio: volta ao do inst` }));
        continue;
      }
      if (key === 'art') {
        box.appendChild(choice('art', F.lang.ARTS, String(it.opts.art), (v) => setOpt(n, 'art', v), { disabled: lk, tip: `${ART_TIP}. Vale a seção inteira` }));
        continue;
      }
      if (key === 'dyn') {
        const okDyn = (v) => v === '' || (v.split('>').length <= 2 && v.split('>').every((x) => Number.isFinite(F.lang.dynValue(x))));
        box.appendChild(field('dyn', String(it.opts.dyn), (v) => setOpt(n, 'dyn', v === '' ? null : v), { disabled: lk, check: okDyn, tip: `${DYN_TIP}. Uma força (mf), ou duas: dyn=pp>f cresce ao longo da seção, e a nota segurada cresce por dentro. Vazio: volta à do inst` }));
        continue;
      }
      if (key === 'wave') {
        const cur = String(it.opts[key]), opts = WAVE_CHOICES.includes(cur) ? WAVE_CHOICES : [cur].concat(WAVE_CHOICES);
        box.appendChild(choice(key, opts, cur, (v) => setOpt(n, key, v), { disabled: lk, tip: `${tipOf(inst.type, key)}. Vale a seção inteira` }));
        continue;
      }
      box.appendChild(field(key, String(it.opts[key]), (v) => setOpt(n, key, v === '' ? null : v), { disabled: lk, check: (v) => v === '' || okVal(v), tip: `${(key === 'drive' && !(SPEC[inst.type] || {}).drive ? DRIVE_TIP : tipOf(inst.type, key)) || ''}${sp[4] ? ` (${sp[4]})` : ''}. Um número, ou dois: ${key}=${num(sp[0])}>${num(sp[1])} vai de um ao outro ao longo da seção; com ~ e @, balança (${key}=${num(sp[0])}~${num(sp[1])}@1/4: vai e volta a cada semínima). Vazio: volta ao do inst` }));
    }
    const rest = Object.keys(spec).filter((key) => !written.includes(key));
    if (rest.length && !lk) {
      box.appendChild(choice('mudar nesta seção', [{ value: '', label: '(escolha)' }, ...rest], '', (v) => {
        if (!v) return;
        if (v === 'dyn') { setOpt(n, 'dyn', inst.opts.dyn !== undefined ? F.lang.dynName(inst.opts.dyn) : 'mf'); return; }
        if (v === 'art') { setOpt(n, 'art', inst.opts.art || 'legato'); return; }
        if (v === 'lfo') { setOpt(n, 'lfo', inst.opts.lfo || 'tri'); return; }
        if (v === 'chop') { setOpt(n, 'chop', inst.opts.chop || 'x.x.x.x.x.x.x.x.'); return; }
        const cur = inst.opts[v] !== undefined ? inst.opts[v] : spec[v][3];
        setOpt(n, v, v === 'wave' ? String(cur) : num(cur));
      }, { tip: 'escreve a opção nesta linha, com o valor do inst: depois, mude o número (ou escreva 400>4000)' }));
    }
  }

  // ---------- o mixer ----------
  function renderMixer() {
    const body = els.mixer;
    if (!body) return;
    body.textContent = '';
    if (!score) return;
    const box = el('fieldset', 'pBox mixBox');
    if (bad) box.disabled = true;
    const hd = el('div', 'mxRow mxHead');
    hd.append(el('span', '', ''), el('span', '', 'volume'), el('span', '', 'pan'), el('span', '', 'sala'));
    box.appendChild(hd);
    for (const name of Object.keys(score.insts)) {
      const inst = score.insts[name], n = inst.line, lk = isLocked(n);
      const r = el('div', 'mxRow');
      const nm = button(name, `${name}: clique para ver o instrumento`, () => select({ type: 'inst', name }), 'link');
      const sw = el('i', 'sw'); sw.style.background = colorOf(name);
      const lab = el('span', 'mxName'); lab.append(sw, nm);
      r.appendChild(lab);
      for (const k of ['vol', 'pan', 'reverb']) {
        const s = commonOf(inst.type)[k], v = inst.opts[k] !== undefined ? inst.opts[k] : s[3];
        const inp = el('input');
        inp.type = 'range'; inp.min = s[0]; inp.max = s[1]; inp.step = s[2]; inp.value = v; inp.disabled = lk;
        inp.dataset.k = `m:${name}:${k}`;
        inp.title = lk ? LOCKED : `${name}, ${TIP[k]}: ${fmtVal(v, s)} (dois cliques voltam ao padrão, ${fmtVal(s[3], s)})`;
        inp.addEventListener('input', () => { inp.title = `${name}: ${fmtVal(Number(inp.value), s)}`; });
        inp.addEventListener('change', () => setOpt(n, k, num(inp.value), s[3]));
        inp.addEventListener('dblclick', () => setOpt(n, k, s[3], s[3]));
        r.appendChild(inp);
      }
      box.appendChild(r);
    }
    // as camadas do jogo (layer): um clique cala ou solta todos os instrumentos da camada, para ouvir como no jogo
    const lays = F.jogo ? F.jogo.layersOf(score) : null;
    if (lays) {
      const ls = api.listen(), r = el('div', 'mxLayers');
      r.appendChild(el('span', 'mxHead', 'camadas do jogo'));
      for (const l of lays) {
        const off = l.insts.every((n) => ls.muted.has(n));
        r.appendChild(button(l.name, `camada ${l.name}: ${l.insts.join(', ')}${l.off ? '; no jogo, ela começa calada' : ''}. Clique para ${off ? 'ouvir' : 'calar'} a camada (só para ouvir: o WAV sai inteiro)`, () => api.setListen('muted', l.insts, !off), 'lay' + (off ? ' on' : '') + (l.off ? ' quiet' : '')));
      }
      box.appendChild(r);
    }
    const sl = score.song.line;
    if (sl) box.appendChild(slider('sala da música', [0.1, 12, 0.1, 2.2, 's'], score.song.room, (v) => setOpt(sl, 'room', num(v), 2.2), { disabled: isLocked(sl), tip: 'quanto tempo o eco leva para sumir' }));
    body.appendChild(box);
  }

  F.studio = {
    init, changed, setTab, select,
    get tab() { return tab; }, get selection() { return sel; }, redraw: () => { drawStudio(); renderMixer(); },
  };
})(globalThis.Ferret = globalThis.Ferret || {});
