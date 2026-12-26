#!/usr/bin/env node
/* Ferret — linha de comando. Lê um .ferret, calcula o som e grava o WAV (e o loop sem emenda); ou só confere,
   em texto (--check, --info, --at, --diff, --notes) e em imagem (--contact). Com --json, a conferência sai num
   objeto JSON só, para o Claude (ou um script) ler os números. Usa os mesmos arquivos de js/ que a página, então o
   som sai igual. */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { F } = require('./runtime');
const { encodePng } = require('./png');
const G = require('./godot');
const MS = require('./musescore');
const VERSION = require(path.join(__dirname, '..', 'package.json')).version;

const HELP = `Ferret ${VERSION} — música por código

uso:
  ferret musica.ferret                 grava musica.wav (e musica_loop.wav, se o arrange tem loop=), e os
                                       efeitos (sfx, stinger) ao lado: musica_moeda.wav, musica_achou.wav
  ferret musica.ferret -o trilha.wav   grava trilha.wav (e trilha_loop.wav)
  ferret musica.ferret -o trilha.ogg   o mesmo em OGG (ou .mp3), pelo ffmpeg
  ferret musica.ferret --stems         grava também um arquivo por instrumento, na pasta musica_stems/:
                                       somados, eles dão a música (para mixar em outro programa)
  ferret musica.ferret -o trilha.mid   a música em MIDI: as notas de cada instrumento numa trilha, com o
                                       andamento e o tom (para levar a outro programa, como o MuseScore); o
                                       midi= escolhe o instrumento, a força (dyn=) vai na força das notas, e
                                       a nota que se curva (3b>3), no pitch bend
  ferret musica.ferret -o godot/trilha.tres   a música do jogo, para o Godot 4: um OGG por trecho (um por camada,
                                       com layer), em fila, que o jogo troca no compasso (cada trecho no
                                       andamento da sua seção); e os efeitos, com o
                                       sorteio das versões (AudioStreamRandomizer)
  ferret godot/trilha.tres --godot-check   o Godot abre a música e diz como entendeu; com --ouvir, toca e compara
  ferret musica.ferret -o musica.musicxml   a partitura: cada instrumento na sua pauta, com a clave, o tom, a força
                                       (p, f, os crescendos), os jeitos de tocar e a nota que se curva (3b>3, no
                                       glissando), para o MuseScore Studio tocar e
                                       imprimir; o midi= escreve o instrumento de verdade (os da orquestra e os dos
                                       Muse Sounds: piano, guitar, sax, choir…), e o group de bateria junta as
                                       peças numa pauta; com --musescore-check, o MuseScore toca e o Ferret mede
  ferret musica.ferret --check         só confere: lê, calcula o som e mostra os avisos (não grava nada)
  ferret musica.ferret --contact       a folha de conferência, musica.png (e os avisos)
  ferret musica.ferret --contact x.png --bars 9..16   a folha só dos compassos 9 a 16
  ferret musica.ferret --info          a música em números: seções, volume, cada instrumento e onde ele soa
  ferret musica.ferret --at 9          o compasso 9: as linhas que tocam ali e quem soa mais
  ferret musica.ferret --at 0:42       o mesmo, no instante 0:42 (e o que soa nele)
  ferret musica.ferret --diff antes.ferret   o que mudou nas notas e no som
  ferret musica.ferret --diff HEAD     o que mudou desde a última versão gravada no git
  ferret musica.ferret --notes         a conversa: as notas, os pedidos e as escolhas, com o que toca ali
  ferret musica.ferret --info --json   o mesmo, num objeto JSON (para o Claude ou um script)
  ferret -e "song tempo=90;inst s bell;chords c : i;section a bars=1 chords=c;  s : arp up 1/8;arrange a"
                                       o código direto, com ; no lugar de cada quebra de linha
  ferret - < musica.ferret             lê da entrada padrão

opções:
  -o arquivo.wav   onde gravar o som (padrão: o nome do .ferret, em WAV, na pasta atual). O fim do nome diz o
                   formato: .wav, .ogg e .mp3 (pelo ffmpeg), .tres (a música do jogo, para o Godot 4), .mid
                   (as notas, em MIDI: o timbre, a sala e os efeitos ficam no Ferret) ou .musicxml (a partitura)
  --stems          um arquivo por instrumento, no formato do -o, na pasta musica_stems/ (ou trilha_stems/), do
                   tamanho da música, com a sala e o volume final de cada um; somados, dão a música. O chiado do
                   vinil (song vinyl=) sai no _vinil
  --ffmpeg caminho onde está o ffmpeg (ou a variável FERRET_FFMPEG; sem eles, o ffmpeg do PATH)
  --godot-check    o Godot 4 abre o .tres (o do -o, ou o arquivo dado) e diz os trechos, a fila e as camadas
  --ouvir          com o --godot-check: o Godot toca a fila, e o Ferret compara com os trechos e mede cada troca
  --godot caminho  onde está o Godot 4 (ou a variável FERRET_GODOT; a WEASEL_GODOT também vale)
  --musescore-check  com o -o .musicxml: o MuseScore Studio toca a partitura (com os Muse Sounds, se estiverem
                   instalados) e grava musica_musescore.wav; o Ferret mede o volume dele e o de cada seção, ao lado
                   do som do Ferret, e diz quais partes tocaram com os Muse Sounds e quais com o som básico
                   dele, cada uma com o conserto (a coleção que falta, o instrumento de verdade no midi=)
  --musescore caminho  onde está o MuseScore Studio 4 (ou a variável FERRET_MUSESCORE; sem elas, o do lugar de sempre),
                   para o --musescore-check e para as partes com sound=musescore: o MuseScore toca cada uma com os
                   Muse Sounds, e o som fica na pasta musica.musescore/, ao lado da música (ele só toca de novo
                   quando as notas da parte mudam). Sem ele, a parte toca com o timbre do inst, com um aviso
  --check          conferir sem gravar: os avisos do código e os do som (instrumento que mal se ouve,
                   instrumentos que brigam, limitador apertando, estalo na emenda do loop)
  --contact [x.png]  a folha de conferência: notas, bateria, espectrograma, volume, legenda e avisos
  --bars 9..16     com o --contact: a folha só desses compassos, na largura inteira (o zoom do trecho)
  --info           seções, volume e cada instrumento (notas, volume sozinho, faixa de frequência),
                   e a conta: quanto tempo levou e o pico de memória
  --at N | M:SS    um compasso (9) ou um instante (0:42, 42s): as linhas que tocam ali (e o timbre que a seção muda)
  --diff antes.ferret  o que mudou: notas por compasso e instrumento, volume, onde cada um soa;
                   no lugar do arquivo, HEAD (ou HEAD~1, um commit) compara com a versão do git.
                   O que estava travado (lock) e mudou aparece primeiro
  --notes          as notas (note), os pedidos (ask) e as escolhas (choose): o que é para o Claude,
                   o que espera você, e o volume e as linhas que tocam em cada trecho
  --json           a conferência num objeto JSON só, com os avisos dentro (também o erro)
  --no-loop        não grava o _loop.wav (nem o _loop.ogg, o _loop.mp3)
  -q               quieto: só erros e avisos
  --version        a versão
  -h, --help       esta ajuda

Os comandos de conferência (--check, --contact, --info, --at, --diff, --notes) não gravam o WAV e podem ir juntos;
neles, o -o fica de fora (com um aviso). Um arquivo por vez.
O guia passo a passo está em docs/guia/README.md, e a referência da linguagem em docs/guia/referencia.md.`;

const fmt = (v, d = 1) => v.toFixed(d).replace('.', ',');

// lê e calcula um arquivo; devolve { score, res } ou { error } (o FerretError, com os avisos de antes dele)
// muse: { dir, musescoreAt, readOnly, sayErr }, para as partes do MuseScore (sound=musescore)
function load(text, label, opts) {
  let score;
  try {
    score = F.lang.parse(text, label);
  } catch (e) {
    if (e instanceof F.lang.FerretError) return { error: e };
    throw e;
  }
  const muse = score.music && opts.muse ? MS.prepare(score, label, opts.muse) : null;
  // um arquivo só de efeitos (sfx, stinger) não tem música para calcular
  return { score, muse, res: score.music ? F.render.render(score, opts) : null };
}

// a pasta do som das partes do MuseScore: ao lado da música (tema.ferret: tema.musescore/). Sem arquivo, nenhuma
const museDirOf = (file) => (file && file !== '-' && file !== '-e' ? path.join(path.dirname(file), `${path.basename(file).replace(/\.ferret$/i, '')}.musescore`) : null);


// a versão de um arquivo no git: "HEAD", "HEAD~1", um commit. Devolve { text } ou { error }
const GIT_REV = /^(HEAD([~^]\d*)*|[0-9a-f]{7,40})$/;
function fromGit(rev, file) {
  const dir = path.dirname(path.resolve(file)), base = path.basename(file);
  try {
    return { text: execFileSync('git', ['show', `${rev}:./${base}`], { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }) };
  } catch (e) {
    if (e.code === 'ENOENT') return { error: 'o git não está instalado (ou não está no PATH)' };
    const why = String(e.stderr || e.message || '');
    if (/not a git repository/i.test(why)) return { error: `a pasta de ${base} não é um repositório git` };
    if (/exists on disk, but not in|does not exist in|path .* does not exist/i.test(why)) return { error: `${base} não está no git em ${rev}: ele ainda não foi gravado num commit?` };
    if (/unknown revision|bad revision|invalid object name/i.test(why)) return { error: `não achei ${rev} no git` };
    return { error: `o git não deu a versão ${rev} de ${base}: ${why.trim()}` };
  }
}

// "a, b e c"
// os instrumentos que não têm nota lá fora (o riser, o grito do kakegoe): "o riser não tem nota no MIDI: x ficou de fora"
const noNote = (score, names, where) => {
  const types = [...new Set(names.map((n) => score.insts[n].type))];
  return `  ${andList(types.map((t) => `o ${t}`))} não ${types.length > 1 ? 'têm' : 'tem'} nota ${where}: ${andList(names)} ${names.length > 1 ? 'ficaram' : 'ficou'} de fora`;
};
const andList = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} e ${xs[xs.length - 1]}`);

const OUT_KINDS = /\.(wav|ogg|mp3|tres|mid|musicxml)$/i;

// "4 efeitos (11 versões) e 1 toque"
function effectsLine(score) {
  const v = score.sfx.reduce((a, e) => a + e.variations, 0), parts = [];
  if (score.sfx.length) parts.push(`${score.sfx.length} efeito${score.sfx.length > 1 ? 's' : ''}${v > score.sfx.length ? ` (${v} versões)` : ''}`);
  if (score.stingers.length) parts.push(`${score.stingers.length} toque${score.stingers.length > 1 ? 's' : ''}`);
  return andList(parts);
}

// os efeitos (sfx e stinger), ao lado da música: base_nome.ext. write(arquivo, L, R) grava no formato do -o;
// gainDb: o ganho final da música (o stinger sai no volume dela), ou null sem música. Devolve false se não gravou
function writeEffects(score, gainDb, base, ext, write, o) {
  const list = [];
  for (const e of score.sfx) {
    const files = F.efeitos.sfxFiles(base, e, ext), snd = F.efeitos.sfxSounds(score, e);
    for (let k = 0; k < files.length; k++) if (!write(files[k], snd[k].L, snd[k].R)) return false;
    const secs = snd.map((x) => x.L.length / 48000);
    list.push({ kind: 'sfx', name: e.name, files, secs });
    if (!o.quiet) o.say(`${files[0]}${files.length > 1 ? ` … ${path.basename(files[files.length - 1])}` : ''}: o efeito ${e.name}, ${files.length > 1 ? `${files.length} versões, ` : ''}${fmt(Math.min(...secs), 2)}${files.length > 1 ? ` a ${fmt(Math.max(...secs), 2)}` : ''} s`);
  }
  for (const st of score.stingers) {
    const file = `${base}_${st.name}.${ext}`, snd = F.efeitos.stingerSound(score, st, gainDb);
    if (!write(file, snd.L, snd.R)) return false;
    list.push({ kind: 'stinger', name: st.name, files: [file], secs: [snd.L.length / 48000] });
    if (!o.quiet) o.say(`${file}: o toque ${st.name}, ${fmt(snd.L.length / 48000, 2)} s`);
  }
  if (list.length) o.doc.efeitos = list;
  return true;
}

// a música do jogo: o .tres, os OGGs e os .import; com o --godot-check, a conferência no Godot logo depois
function writeGame(score, m, tres, ffmpeg, o) {
  let r;
  try { r = G.exportGame(score, m ? m.gainDb : null, tres, ffmpeg); } catch (e) { console.error(`ferret: -o ${tres}: ${e.message}`); return 1; }
  const secs = (performance.now() - o.t0) / 1000;
  if (r.efeitos.length) o.doc.efeitos = r.efeitos;
  if (!r.music) {
    if (!o.quiet) for (const e of r.efeitos) o.say(`${e.godot}: ${e.kind === 'sfx' ? `o efeito ${e.name}${e.files.length > 1 ? `, que sorteia uma de ${e.files.length} versões` : ''}` : `o toque ${e.name}`}`);
    if (o.godotCheck) { console.error('ferret: o --godot-check confere a música do jogo, e este arquivo só tem efeitos'); return 2; }
    return o.finish(0);
  }
  o.doc.godot = { tres, clips: r.clips.map((c) => Object.assign({ name: c.name, section: c.section, bars: c.bars }, c.tempo ? { tempo: c.tempo[0] === c.tempo[1] ? c.tempo[0] : `${c.tempo[0]}>${c.tempo[1]}` } : {}, c.meter ? { meter: c.meter.join('/') } : {}, c.rubato ? { rubato: c.rubato } : {}, c.fermata ? { fermata: c.fermata } : {})), queue: r.entries.map((e) => ({ name: e.name, clip: e.clip, next: e.next })), layers: r.layers, bpm: r.bpm, barBeats: r.barBeats, files: r.files };
  if (!o.quiet) {
    const q = r.entries.map((e) => e.name), back = r.entries[r.entries.length - 1].next;
    o.say(`${tres}: a música do jogo, ${r.clips.length} trecho${r.clips.length > 1 ? 's' : ''}, a ${fmt(r.bpm, Number.isInteger(r.bpm) ? 0 : 2)} batidas por minuto — calculado em ${fmt(secs)} s`);
    o.say(`  a fila: ${q.join(' → ')}${back >= 0 ? ` → ${r.entries[back].name}, o loop` : ', e para'}`);
    if (r.copies > 1) o.say(`  as cópias (${r.entries.filter((e) => e.copy > 1).map((e) => e.name).join(', ')}) têm o mesmo som: com elas, o Godot não corta a cauda de um trecho quando a fila volta para ele`);
    if (!r.chainOk) o.say(`  AVISO: a cauda de algum trecho do loop é mais longa que a volta, e o Godot vai cortá-la. Aumente as seções do loop`);
    const own = r.clips.filter((c) => c.tempo && c.tempo[0] === c.tempo[1] && !c.fermata), ramp = r.clips.filter((c) => (c.tempo && c.tempo[0] !== c.tempo[1]) || c.fermata);
    if (own.length) o.say(`  andamento próprio: ${own.map((c) => `${c.name} a ${fmt(c.bpm, Number.isInteger(c.bpm) ? 0 : 2)}`).join(', ')} (cada trecho troca no compasso dele)`);
    const meters = r.clips.filter((c) => c.meter);
    if (meters.length) o.say(`  compasso próprio: ${meters.map((c) => `${c.name} em ${c.meter.join('/')}`).join(', ')} (o .import de cada um conta as batidas do compasso dele)`);
    if (ramp.length) o.say(`  AVISO: ${ramp.map((c) => `${c.name} (${c.fermata ? `fermata=${c.fermata}` : `tempo=${c.tempo[0]}>${c.tempo[1]}`})`).join(', ')}: o andamento muda aos poucos, e o Godot conta os compassos com um andamento só. A fila emenda no fim do trecho, mas trecho() e camada() no meio dele não caem no compasso. Para trocar no meio, use um andamento só na seção (tempo=80)`);
    const rub = r.clips.filter((c) => c.rubato);
    if (rub.length) o.say(`  o rubato (${rub.map((c) => c.name).join(', ')}): cada frase de quatro compassos dura o mesmo que sem ele, então a troca cai certa no fim de cada frase; no meio dela, um pouco antes ou depois do compasso`);
    if (r.layers) o.say(`  camadas: ${r.layers.map((l) => `${l.name} (${l.insts.join(', ')})${l.off ? ', começa calada' : ''}`).join('; ')}`);
    o.say(`  ${r.files.length} OGG${r.files.length > 1 ? 's' : ''} com o .import ao lado (${r.files[0].file}…), e o ferret_musica.gd, para usar no jogo`);
    for (const e of r.efeitos) o.say(`  ${e.godot}: ${e.kind === 'sfx' ? `o efeito ${e.name}${e.files.length > 1 ? `, que sorteia uma de ${e.files.length} versões` : ''}` : `o toque ${e.name} (no jogo: toque("${e.name}"))`}`);
  }
  if (!o.godotCheck) return o.finish(0);
  return checkInGodot(tres, { ffmpegAt: null, ffmpeg, godotAt: o.godotAt, ouvir: o.ouvir, quiet: o.quiet, asJson: o.asJson, doc: o.doc, finish: o.finish });
}

// o .tres no Godot
function checkInGodot(tres, o) {
  const doc = o.doc || { file: o.label };
  const finish = o.finish || ((code) => { if (o.asJson) console.log(F.report.json(doc)); return code; });
  if (!fs.existsSync(tres)) { console.error(`ferret: não consegui ler ${tres}: o arquivo não existe`); return 1; }
  const gd = G.findGodot(o.godotAt);
  if (gd.error) { console.error(`ferret: --godot-check: ${gd.error}. ${G.GODOT_HELP}`); return 1; }
  let ffmpeg = o.ffmpeg;
  if (o.ouvir && !ffmpeg) {
    const ff = G.findFfmpeg(o.ffmpegAt);
    if (ff.error) { console.error(`ferret: --ouvir: ${ff.error}. O --ouvir lê os OGGs pelo ffmpeg para comparar. ${G.FFMPEG_HELP}`); return 1; }
    ffmpeg = ff.exe;
  }
  let r;
  try { r = G.godotCheck(tres, { godot: gd.exe, ffmpeg, ouvir: o.ouvir, say: o.asJson ? null : (s) => console.log(s) }); } catch (e) { console.error(`ferret: --godot-check: ${e.message}`); return 1; }
  doc.godotCheck = r.doc;
  return finish(r.ok ? 0 : 1);
}

function main(argv) {
  let file = null, text = null, out = null, loop = true, quiet = false, asJson = false;
  let ffmpegAt = null, godotAt = null, godotCheck = false, ouvir = false, wantStems = false, musescoreAt = null, musescoreCheck = false;
  const want = { check: false, contact: null, info: false, at: null, diff: null, notes: false, bars: null };
  // o que a linha de comando não faria calada: os arquivos pedidos (um por vez), as opções com valor repetidas
  // (vale a última) e a palavra logo depois do --contact que não termina em .png (ela vira a música)
  const sources = [], given = new Map();
  let afterContact = null;
  const note = (opt, shown) => given.set(opt, { n: (given.get(opt) || { n: 0 }).n + 1, shown });
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '-o') {
      out = argv[++i];
      if (out === undefined || (out.startsWith('-') && out.length > 1)) { console.error('ferret: -o precisa do nome do arquivo, como em -o trilha.wav (ou .ogg, .mp3, .mid, .musicxml, ou .tres para o Godot)'); return 2; }
      note('-o', `-o ${out}`);
    } else if (a === '-e') { text = (argv[++i] || '').split(';').join('\n'); file = '-e'; sources.push('o -e'); }
    else if (a === '--check') want.check = true;
    else if (a === '--contact') {
      want.contact = argv[i + 1] && /\.png$/i.test(argv[i + 1]) ? argv[++i] : true;
      if (want.contact !== true) note('--contact', `--contact ${want.contact}`);
    }
    else if (a === '--bars') {
      // só uns compassos na folha: --bars 9..16 (ou --bars 9, um só)
      const v = argv[++i], mm = /^(\d+)(?:\.\.(\d+))?$/.exec(v || '');
      if (!mm || +mm[1] < 1 || (mm[2] && +mm[2] < +mm[1])) { console.error(`ferret: --bars ${v || ''}: diga os compassos, do primeiro ao último: --bars 9..16 (ou --bars 9, um só)`); return 2; }
      want.bars = [+mm[1], +(mm[2] || mm[1])];
      note('--bars', `--bars ${v}`);
    }
    else if (a === '--info') want.info = true;
    else if (a === '--notes') want.notes = true;
    else if (a === '--json') asJson = true;
    else if (a === '--at') {
      const v = argv[++i];
      want.at = v === undefined ? null : F.report.parseAt(v);
      if (!want.at) { console.error(`ferret: --at ${v || ''}: use o número do compasso (--at 9) ou um instante (--at 0:42, --at 42s)`); return 2; }
      note('--at', `--at ${v}`);
    } else if (a === '--diff') {
      want.diff = argv[++i];
      if (!want.diff) { console.error('ferret: --diff precisa do arquivo de antes (--diff antes.ferret) ou de uma versão do git (--diff HEAD)'); return 2; }
      note('--diff', `--diff ${want.diff}`);
    } else if (a === '--ffmpeg' || a === '--godot' || a === '--musescore') {
      const v = argv[++i];
      if (!v || (v.startsWith('-') && v.length > 1)) { console.error(`ferret: ${a} precisa do caminho do programa (ou da pasta dele), como em ${a} C:/programas/${a.slice(2)}`); return 2; }
      if (a === '--ffmpeg') ffmpegAt = v; else if (a === '--godot') godotAt = v; else musescoreAt = v;
      note(a, `${a} ${v}`);
    } else if (a === '--godot-check') godotCheck = true;
    else if (a === '--musescore-check') musescoreCheck = true;
    else if (a === '--ouvir') ouvir = true;
    else if (a === '--no-loop') loop = false;
    else if (a === '--stems') wantStems = true;
    else if (a === '-q') quiet = true;
    else if (a === '--version') { console.log(VERSION); return 0; }
    else if (a === '-h' || a === '--help') { console.log(HELP); return 0; }
    else if (a === '-') { text = fs.readFileSync(0, 'utf8'); file = '-'; sources.push('a entrada padrão (-)'); }
    else if (a.startsWith('-') && a.length > 1) { console.error(`ferret: não conheço a opção ${a}. Veja ferret --help`); return 2; }
    else {
      file = a;
      sources.push(a);
      if (argv[i - 1] === '--contact' && !/\.ferret$/i.test(a)) afterContact = a;
    }
  }
  if (sources.length > 1) {
    if (afterContact) console.error(`ferret: --contact ${afterContact}: o nome da folha termina em .png: use --contact ${afterContact}.png`);
    else console.error(`ferret: um arquivo por vez: recebi ${andList(sources)}. Para conferir ${sources.length > 2 ? 'todos' : 'os dois'}, rode um comando para cada`);
    return 2;
  }
  if (!file) { console.error(HELP); return 2; }
  if (want.bars && !want.contact) { console.error(`ferret: o --bars ${want.bars.join('..')} escolhe os compassos da folha: use junto com o --contact (--contact olhar.png --bars ${want.bars.join('..')})`); return 2; }
  const name = file === '-e' || file === '-' ? 'ferret' : path.basename(file).replace(/\.ferret$/i, '');
  const label = file === '-e' || file === '-' ? file : path.basename(file);
  const inspect = want.check || want.contact || want.info || want.at || want.diff || want.notes;

  // o -o grava o som: o fim do nome diz o formato. Numa conferência, que não grava som, ele fica de fora, com um aviso
  const forSheet = (o) => (/\.png$/i.test(o) ? `. Para a folha, use --contact ${o}` : '');
  if (out !== null && !inspect && !OUT_KINDS.test(out)) {
    const ext = path.extname(out);
    if (/[\\/]$/.test(out)) console.error(`ferret: -o ${out}: dê o nome do arquivo, e não só a pasta: -o ${out}${name}.wav`);
    else if (ext) console.error(`ferret: -o ${out}: o -o grava o som (.wav, .ogg, .mp3), a música do jogo (.tres), as notas (.mid) ou a partitura (.musicxml), então o nome termina num desses (${out.slice(0, -ext.length)}.wav)${forSheet(out)}`);
    else console.error(`ferret: -o ${out}: o nome termina em .wav, .ogg, .mp3, .tres, .mid ou .musicxml: use -o ${out}.wav`);
    return 2;
  }
  for (const [opt, g] of given) if (g.n > 1) console.error(`ferret: o ${opt} aparece mais de uma vez; vale o último (${g.shown})`);
  if (out !== null && inspect) console.error(`ferret: o -o ${out} ficou de fora: ele vale só para gravar o som, e a conferência não grava som${forSheet(out)}`);
  const kind = out === null ? 'wav' : path.extname(out).slice(1).toLowerCase();
  if (ouvir && !godotCheck) { console.error('ferret: o --ouvir vai junto com o --godot-check: ferret musica.tres --godot-check --ouvir'); return 2; }
  if (godotCheck && inspect) { console.error('ferret: o --godot-check confere o .tres no Godot e não vai junto com as conferências do som (--check, --info…): rode um comando para cada'); return 2; }
  // o --godot-check de um .tres pronto: não lê música nenhuma
  if (godotCheck && /\.tres$/i.test(file)) {
    if (out !== null) { console.error(`ferret: o -o ${out} não vale aqui: o ${file} já é a música do jogo`); return 2; }
    return checkInGodot(file, { ffmpegAt, godotAt, ouvir, quiet, asJson, label });
  }
  if (wantStems && inspect) console.error('ferret: o --stems ficou de fora: ele vale só para gravar o som, e a conferência não grava som');
  else if (wantStems && kind === 'tres') { console.error('ferret: o --stems grava um arquivo por instrumento junto do som (.wav, .ogg ou .mp3). Na música do jogo, as camadas (layer) já saem separadas'); return 2; }
  else if (wantStems && kind === 'mid') { console.error('ferret: o --stems grava o som de cada instrumento; o MIDI já tem uma trilha por instrumento. Rode um comando para cada: -o musica.mid e --stems'); return 2; }
  else if (wantStems && kind === 'musicxml') { console.error('ferret: o --stems grava o som de cada instrumento; a partitura já tem uma pauta por instrumento. Rode um comando para cada: -o musica.musicxml e --stems'); return 2; }
  if (musescoreCheck && inspect) { console.error('ferret: o --musescore-check confere a partitura no MuseScore e não vai junto com as conferências do som (--check, --info…): rode um comando para cada'); return 2; }
  if (musescoreCheck && kind !== 'musicxml') { console.error(`ferret: o --musescore-check confere a partitura: ferret ${label} -o ${name}.musicxml --musescore-check`); return 2; }
  if (godotCheck && kind !== 'tres') { console.error(`ferret: o --godot-check confere a música do jogo, o .tres: ferret ${label} -o godot/${name}.tres --godot-check (ou ferret godot/${name}.tres --godot-check, se ele já existe)`); return 2; }
  // o OGG, o MP3 e o .tres saem pelo ffmpeg: achar antes de calcular o som
  let ffmpeg = null;
  if (!inspect && kind !== 'wav' && kind !== 'mid' && kind !== 'musicxml') {
    const ff = G.findFfmpeg(ffmpegAt);
    if (ff.error) { console.error(`ferret: ${ff.error}. ${G.FFMPEG_HELP}`); return 1; }
    ffmpeg = ff.exe;
  } else if (ffmpegAt) console.error(`ferret: o --ffmpeg ficou de fora: ele vale só para gravar .ogg, .mp3 ou .tres`);
  if (godotAt && !godotCheck && kind === 'mid') console.error(`ferret: o --godot ficou de fora: ele vale só com o --godot-check`);
  if (godotAt && !godotCheck) console.error(`ferret: o --godot ficou de fora: ele vale só com o --godot-check`);

  if (text === null) {
    try { text = fs.readFileSync(file, 'utf8'); } catch (e) {
      console.error(`ferret: não consegui ler ${file}: ${e.code === 'ENOENT' ? 'o arquivo não existe' : e.message}`);
      if (e.code === 'ENOENT' && file === afterContact) console.error(`  (se ${file} era o nome da folha, ele termina em .png: --contact ${file}.png)`);
      return 1;
    }
  }

  if (musescoreAt && !musescoreCheck && !/\bsound\s*=\s*musescore\b/.test(text)) console.error('ferret: o --musescore ficou de fora: ele vale com o --musescore-check e nas partes com sound=musescore');

  // o --json junta tudo num objeto só; sem ele, o texto sai como sempre
  const doc = { file: label };
  const say = (s) => { if (!asJson) console.log(s); };
  const sayErr = (s) => { if (!asJson) console.error(s); };
  const finish = (code) => { if (asJson) console.log(F.report.json(doc)); return code; };
  const failed = (e, which) => {
    if (asJson) {
      doc.warnings = (e.warnings || []).map(F.report.plainWarning);
      doc.error = { file: e.file, line: e.line, col: e.col, text: e.text };
      if (which) doc.error.in = which;
      return finish(1);
    }
    for (const w of e.warnings || []) console.error(w.message);
    console.error(e.message);
    return 1;
  };

  // a versão de antes do --diff é lida primeiro: um arquivo fora do git dá o erro sem esperar o som
  let oldText, oldLabel;
  if (want.diff) {
    oldLabel = path.basename(want.diff);
    if (!fs.existsSync(want.diff) && GIT_REV.test(want.diff)) {
      if (file === '-e' || file === '-') { console.error(`ferret: --diff ${want.diff} precisa de um arquivo, para achar a versão dele no git`); return 2; }
      const g = fromGit(want.diff, file);
      if (g.error) { console.error(`ferret: --diff ${want.diff}: ${g.error}`); return 1; }
      oldText = g.text; oldLabel = `${label} no git (${want.diff})`;
    } else {
      try { oldText = fs.readFileSync(want.diff, 'utf8'); } catch (e) { console.error(`ferret: não consegui ler ${want.diff}: ${e.code === 'ENOENT' ? 'o arquivo não existe' : e.message}`); return 1; }
    }
  }

  if (kind === 'mid' && !inspect) return writeMidi(text, label, out, { quiet, asJson, doc, finish, failed, say, sayErr });
  if (kind === 'musicxml' && !inspect) return writeScore(text, label, out, { quiet, asJson, doc, finish, failed, say, sayErr, musescoreCheck, musescoreAt, loop });

  const t0 = performance.now();
  const museDir = museDirOf(file);
  const cur = load(text, label, { loop, stems: !!inspect, limiter: wantStems && !inspect, muse: { dir: museDir, musescoreAt, sayErr } });
  if (cur.error) return failed(cur.error);
  const { score, res } = cur;
  // a conta, para o --info: o tempo e o pico de memória do processo (maxRSS, em KB)
  if (res) res.calc = { sec: (performance.now() - t0) / 1000, peakMB: () => process.resourceUsage().maxRSS / 1024 };
  for (const w of score.warnings) sayErr(w.message);
  doc.warnings = score.warnings.map(F.report.plainWarning);
  const m = res && res.master;

  // só efeitos: as conferências da música não valem
  if (!score.music) {
    const which = ['--contact', '--info', '--at', '--diff', '--notes'].filter((k, i) => [want.contact, want.info, want.at, want.diff, want.notes][i]);
    if (which.length) { console.error(`ferret: ${label} só tem efeitos (sfx, stinger), sem arrange: ${andList(which)} confere${which.length > 1 ? 'm' : ''} a música. Para os efeitos, use --check, ou grave com ferret ${label}`); return 2; }
  }

  if (inspect) {
    // os avisos do som: no --check e na folha
    let more = [];
    if ((want.check || want.contact) && res) {
      more = F.check.check(score, res);
      for (const w of more) sayErr(w.message);
      doc.warnings = doc.warnings.concat(more.map(F.report.plainWarning));
    }
    const blocks = [];
    if (want.info) {
      if (asJson) doc.info = F.report.infoData(score, res);
      else blocks.push(F.report.info(score, res));
    }
    if (want.at) {
      const r = asJson ? F.report.atData(score, res, want.at, text) : F.report.at(score, res, want.at, text);
      if (r.error) { console.error(`ferret: --at: ${r.error}`); return 2; }
      if (asJson) doc.at = r; else blocks.push(r.text);
    }
    if (want.diff) {
      // (a versão de antes usa o som guardado da de agora, nas partes do MuseScore que não mudaram)
      const old = load(oldText, oldLabel, { loop: false, stems: true, muse: { dir: museDir, musescoreAt, readOnly: true, readOnlyWhy: 'nesta versão, o som guardado é o da versão de agora' } });
      if (old.error) return failed(old.error, 'diff');
      if (!old.res) { console.error(`ferret: --diff: ${oldLabel} só tem efeitos (sfx, stinger), sem música para comparar`); return 2; }
      const opts = { oldText, newText: text };
      if (asJson) doc.diff = F.report.diffData(score, res, old.score, old.res, opts);
      else blocks.push(F.report.diff(score, res, old.score, old.res, opts));
    }
    if (want.notes) {
      if (asJson) doc.notes = F.report.notesData(score, res, text);
      else blocks.push(F.report.notes(score, res, text));
    }
    if (blocks.length) console.log(blocks.join('\n\n'));
    if (want.contact) {
      const png = typeof want.contact === 'string' ? want.contact : `${name}.png`;
      if (want.bars && want.bars[1] > score.bars.length) { console.error(`ferret: --bars ${want.bars.join('..')}: a música tem ${score.bars.length} compassos`); return 2; }
      const img = F.sheet.draw(score, res, score.warnings.concat(more), want.bars ? { bars: want.bars } : {});
      fs.mkdirSync(path.dirname(path.resolve(png)), { recursive: true });
      fs.writeFileSync(png, encodePng(img));
      doc.contact = { png, w: img.w, h: img.h };
      if (!quiet) say(`${png}: a folha de conferência (${img.w}×${img.h})`);
    }
    if (want.check || want.contact) {
      if (asJson && res) doc.check = F.report.checkData(score, res);
      const n = score.warnings.length + more.length;
      const secs = (performance.now() - t0) / 1000;
      const fx = effectsLine(score);
      if (!quiet || n) say(`${label}: ${n ? `${n} aviso${n > 1 ? 's' : ''}` : 'nenhum aviso'}. ${res ? `${fmt(res.songSec)} s, ${fmt(m.lufs)} LUFS, pico ${fmt(m.peak)} dBFS` : 'Só efeitos'}${fx ? `${res ? ';' : ':'} ${fx}` : ''} (conferido em ${fmt(secs)} s)`);
    }
    return finish(0);
  }

  if (kind === 'tres') return writeGame(score, m, out, ffmpeg, { godotCheck, godotAt, ouvir, quiet, asJson, say, doc, finish, t0 });
  const secs = (performance.now() - t0) / 1000;
  const wavPath = out || `${name}.wav`;
  fs.mkdirSync(path.dirname(path.resolve(wavPath)), { recursive: true });
  const write = (file, L, R) => {
    try { if (kind === 'wav') fs.writeFileSync(file, F.fx.encodeWav(L, R, 48000)); else G.encode(ffmpeg, L, R, file, kind); return true; } catch (e) { console.error(`ferret: ${e.message}`); return false; }
  };
  const fxBase = wavPath.replace(/\.(wav|ogg|mp3)$/i, '');
  if (!res) return writeEffects(score, null, fxBase, kind, write, { quiet, say, doc }) ? finish(0) : 1;
  if (!write(wavPath, res.L, res.R)) return 1;
  // o tempo da música, para quem põe o som num filme (o Weasel): onde começa cada seção, em segundos
  const wn = 240 / score.song.tempo;
  doc.wav = {
    path: wavPath, songSec: res.songSec, tailSec: res.tailSec, lufs: m.lufs, peak: m.peak,
    tempo: score.song.tempo, meter: score.song.meter.join('/'), bars: score.bars.length, barSec: Number((score.barWn * wn).toFixed(6)),
    sections: score.sections.map((x) => Object.assign({ name: x.name, bar: (score.tempoMap ? F.lang.barAt(score, x.start) : Math.round(x.start / score.barWn)) + 1, bars: x.bars, sec: Number((x.start * wn).toFixed(6)) }, x.tempo ? { tempo: x.tempo[0] === x.tempo[1] ? x.tempo[0] : `${x.tempo[0]}>${x.tempo[1]}` } : {}, x.meter ? { meter: x.meter.join('/') } : {}, x.rubato ? { rubato: x.rubato } : {}, x.fermata ? { fermata: x.fermata, end: Number((x.end * wn).toFixed(6)) } : {})),
  };
  if (!quiet) say(`${wavPath}: ${fmt(res.songSec + res.tailSec)} s (${fmt(res.songSec)} s de música + ${fmt(res.tailSec)} s de cauda), ${fmt(m.lufs)} LUFS, pico ${fmt(m.peak)} dBFS — calculado em ${fmt(secs)} s`);
  if (res.loop) {
    const lp = wavPath.replace(/(\.(wav|ogg|mp3))?$/i, `_loop.${kind}`);
    if (!write(lp, res.loop.L, res.loop.R)) return 1;
    const bar = (score.tempoMap ? F.lang.barAt(score, score.loopStart) : Math.round(score.loopStart / score.barWn)) + 1;
    doc.loop = { path: lp, sec: res.loop.loopSec, fromBar: bar, seamOk: res.loop.seam.ok };
    if (!quiet) say(`${lp}: ${fmt(res.loop.loopSec)} s (do compasso ${bar} ao fim), ${res.loop.seam.ok ? 'sem estalo na emenda' : 'PODE ESTALAR NA EMENDA (veja --check)'}`);
  }
  if (!writeEffects(score, m.gainDb, fxBase, kind, write, { quiet, say, doc })) return 1;
  if (wantStems && !writeStems(score, res, `${fxBase}_stems`, kind, write, { quiet, say, doc })) return 1;
  return finish(0);
}

// os canais (--stems): um arquivo por instrumento, um de cada vez, e a soma deles comparada com a música
function writeStems(score, res, dir, kind, write, { quiet, say, doc }) {
  const t = performance.now();
  fs.mkdirSync(dir, { recursive: true });
  const N = res.L.length, sL = new Float64Array(N), sR = new Float64Array(N), files = [];
  let ok = true;
  F.render.renderStems(score, res.master.gainDb, res.limiter, (name, L, R) => {
    for (let i = 0; i < N; i++) { sL[i] += L[i]; sR[i] += R[i]; }
    const file = `${dir}/${name.replace(/[\\/:*?"<>|]/g, '_')}.${kind}`;
    if (ok && !write(file, L, R)) ok = false;
    files.push({ inst: name, path: file });
  });
  if (!ok) return false;
  let d = 0;
  for (let i = 0; i < N; i++) d = Math.max(d, Math.abs(sL[i] - res.L[i]), Math.abs(sR[i] - res.R[i]));
  const db = 20 * Math.log10(d || 1e-20), sumOk = db < -100;
  doc.stems = { dir, files, sumOk };
  const insts = files.filter((f) => f.inst !== '_vinil').map((f) => f.inst);
  if (!quiet) say(`${dir}/: ${insts.length} cana${insts.length > 1 ? 'is' : 'l'}, um por instrumento (${andList(insts)})${files.length > insts.length ? ', e o chiado do disco (_vinil)' : ''}, do tamanho da música — calculado em ${fmt((performance.now() - t) / 1000)} s`);
  // (a licença dos Muse Sounds deixa a música feita com eles, e não o som avulso: o canal de uma parte do MuseScore
  // é quase o som do instrumento sozinho; docs/planos/todos-os-estilos.md, seção 9.1)
  const muse = insts.filter((n) => score.external && score.external[n]);
  if (muse.length) say(`  AVISO: ${andList(muse)} ${muse.length > 1 ? 'vêm' : 'vem'} dos Muse Sounds. O canal de uma parte sozinha é quase o som do instrumento, e a licença deles não deixa distribuir o som avulso: use o canal para mixar, e confirme com a Muse Group antes de pôr num jogo vendido`);
  if (!quiet || !sumOk) say(sumOk ? '  somados, dão a música (a diferença fica abaixo de -100 dB)' : `  AVISO: somados, os canais ficam a ${fmt(db)} dB da música. Conte isso no Ferret: é um errodele`);
  return true;
}

// o MIDI: lê a música e grava as notas, sem calcular o som
function writeMidi(text, label, out, { quiet, asJson, doc, finish, failed, say, sayErr }) {
  let score;
  try { score = F.lang.parse(text, label); } catch (e) {
    if (e instanceof F.lang.FerretError) return failed(e);
    throw e;
  }
  for (const w of score.warnings) sayErr(w.message);
  doc.warnings = score.warnings.map(F.report.plainWarning);
  if (!score.music) { console.error(`ferret: ${label} só tem efeitos (sfx, stinger), sem arrange: o MIDI leva as notas da música`); return 2; }
  const name = path.basename(out).replace(/\.mid$/i, '');
  const r = F.midi.encode(score, name);
  fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
  try { fs.writeFileSync(out, r.bytes); } catch (e) { console.error(`ferret: não consegui gravar ${out}: ${e.message}`); return 1; }
  const notes = r.tracks.reduce((s, x) => s + x.notes, 0);
  const tempo = score.song.tempo, own = score.sections.filter((s) => s.tempo);
  doc.midi = { path: out, ppq: r.ppq, tempo, tracks: r.tracks, skipped: r.skipped };
  if (quiet) return finish(0);
  say(`${out}: as notas em MIDI, ${r.tracks.length} trilha${r.tracks.length > 1 ? 's' : ''} e ${notes} nota${notes > 1 ? 's' : ''}, a ${tempo} batidas por minuto${own.length ? ' (e o andamento de cada seção)' : ''}, em ${score.song.meter.join('/')}${score.sections.some((x) => x.meter) ? ' (e o compasso de cada seção)' : ''}, no tom de ${score.song.key.name}`);
  const melodic = r.tracks.filter((x) => !x.drum), drums = r.tracks.filter((x) => x.drum);
  if (melodic.length) say(`  as notas: ${andList(melodic.map((x) => `${x.name} (canal ${x.channel}${x.midi ? `, ${x.midi}` : ''})`))}`);
  if (drums.length) say(`  a bateria, no canal 10: ${andList(drums.map((x) => (x.midi ? `${x.name} (${x.midi})` : x.name)))}`);
  const dyn = r.tracks.filter((x) => x.dyn);
  if (dyn.length) say(`  a força (dyn=) vai na força de cada nota e no CC1: ${andList(dyn.map((x) => x.name))}`);
  const bends = r.tracks.filter((x) => x.bends);
  if (bends.length) say(`  as notas que se curvam (3b>3)${bends.some((x) => x.micro) ? ' e as notas entre as notas (o quarto de tom)' : ''} vão no pitch bend, que vale o canal inteiro: ${andList(bends.map((x) => `${x.name} (${x.bends})`))}`);
  if (r.skipped.length) say(noNote(score, r.skipped, 'no MIDI'));
  if (r.shared) say('  AVISO: mais de 15 instrumentos de notas, e o MIDI tem 15 canais para eles: alguns dividem o canal');
  const free = melodic.filter((x) => !x.midi).length + drums.filter((x) => !x.midi).length;
  say(`  só as notas: o timbre, a sala e os efeitos ficam no Ferret.${!free ? '' : ` No outro programa, escolha o instrumento de cada trilha${free < r.tracks.length ? ' (as com midi= já vão com o dele)' : ''}`}`);
  return finish(0);
}

// a partitura: lê a música e grava o MusicXML; com o --musescore-check, o MuseScore toca e o Ferret mede
function writeScore(text, label, out, { quiet, asJson, doc, finish, failed, say, sayErr, musescoreCheck, musescoreAt }) {
  let score;
  try { score = F.lang.parse(text, label); } catch (e) {
    if (e instanceof F.lang.FerretError) return failed(e);
    throw e;
  }
  for (const w of score.warnings) sayErr(w.message);
  doc.warnings = score.warnings.map(F.report.plainWarning);
  if (!score.music) { console.error(`ferret: ${label} só tem efeitos (sfx, stinger), sem arrange: a partitura leva as notas da música`); return 2; }
  // achar o MuseScore antes de gravar
  let exe = null;
  if (musescoreCheck) {
    const f = MS.findMuseScore(musescoreAt);
    if (f.error) { console.error(`ferret: ${f.error}. ${MS.HELP}`); return 1; }
    exe = f.exe;
  }
  const name = path.basename(out).replace(/\.musicxml$/i, '');
  const r = F.partitura.encode(score, name);
  fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
  try { fs.writeFileSync(out, r.text); } catch (e) { console.error(`ferret: não consegui gravar ${out}: ${e.message}`); return 1; }
  const notes = r.parts.reduce((s, x) => s + x.notes, 0), song = score.song;
  doc.partitura = { path: out, bars: r.bars, parts: r.parts, skipped: r.skipped };
  const TR = { '-2': 'a escrita um tom acima', '-7': 'a escrita uma quinta acima', '-9': 'a escrita uma sexta acima', '12': 'a escrita uma oitava abaixo', '-12': 'a escrita uma oitava acima',
    '-14': 'a escrita uma nona acima', '-21': 'a escrita uma oitava e uma sexta acima', '24': 'a escrita duas oitavas abaixo' };
  if (!quiet) {
    say(`${out}: a partitura, ${r.parts.length} parte${r.parts.length > 1 ? 's' : ''} e ${notes} nota${notes > 1 ? 's' : ''}, ${r.bars} compasso${r.bars > 1 ? 's' : ''} de ${song.meter.join('/')}${score.sections.some((x) => x.meter) ? ' (e o compasso de cada seção)' : ''}, no tom de ${song.key.name}, a ${song.tempo} batidas por minuto${score.sections.some((s) => s.tempo) ? ' (e o andamento de cada seção)' : ''}`);
    const desc = (p) => {
      const what = [p.instrument !== p.name ? p.instrument : null, p.clef === 'GF' ? 'em duas pautas' : null, p.transpose ? TR[String(p.transpose[1] + 12 * p.transpose[2])] : null].filter(Boolean);
      return what.length ? `${p.name} (${what.join(', ')})` : p.name;
    };
    const melodic = r.parts.filter((p) => !p.drum), drums = r.parts.filter((p) => p.drum && !p.kit), kits = r.parts.filter((p) => p.kit);
    if (melodic.length) say(`  as pautas: ${andList(melodic.map(desc))}`);
    const bent = r.parts.filter((p) => p.bends);
    if (bent.length) say(`  as notas que se curvam (3b>3) vão no glissando, que o MuseScore toca no fim da nota de onde ele sai: ${andList(bent.map((p) => `${p.name} (${p.bends})`))}`);
    for (const p of kits) say(`  a bateria numa pauta (o Drumset, que o MuseScore toca com o Drum Kit dos Muse Sounds): ${p.name}, com ${andList(p.kit)}`);
    if (drums.length) say(`  a percussão, numa linha cada: ${andList(drums.map(desc))}`);
    const dyn = r.parts.filter((p) => p.dyn);
    if (dyn.length) say(`  a força (dyn=) vira as marcas (p, f) e os sinais de crescendo: ${andList(dyn.map((p) => p.name))}`);
    if (r.skipped.length) say(noNote(score, r.skipped, 'na partitura'));
    if (song.swing > 0.5 + 1e-9 || song.loose > 0 || score.events.some((e) => e.dq !== undefined && e.w0 === undefined)) say('  as notas vão na grade: o balanço (swing=) e o tempo solto (loose=) saem retos, e a partitura diz "Swing" em cima');
    say('  o timbre, a sala e os efeitos ficam no Ferret: o programa de partitura toca com os sons dele');
  }
  if (!musescoreCheck) return finish(0);
  // o MuseScore toca, e o Ferret mede os dois sons
  const res = F.render.render(score, { loop: false });
  const wav = path.join(path.dirname(out), `${name}_musescore.wav`);
  let c;
  // (as peças que podem ir na pauta da bateria: as da bateria sem pauta própria)
  const kit = Object.values(score.insts).filter((i) => i.drum && i.type !== 'riser' && i.opts.midi === undefined && !F.lang.MIDI_DRUM[i.type]).map((i) => i.name);
  try { c = MS.check(out, wav, score, res, { musescore: exe, kit }); } catch (e) { console.error(`ferret: --musescore-check: ${e.message}`); return 1; }
  const m = res.master, fmt1 = (v) => (v === null || !Number.isFinite(v) ? '—' : `${v > 0 ? '+' : ''}${fmt(v)}`);
  doc.musescore = { wav, sec: c.sec, museSounds: c.museSounds, parts: c.parts, lufs: c.lufs, peak: c.peak, ferret: { lufs: m.lufs, peak: m.peak }, sections: c.sections };
  const n = c.parts.length, basic = c.parts.filter((p) => p.muse === false);
  const ms = c.museSounds === null ? 'sem saber quais partes usaram os Muse Sounds (não achei o registro do MuseScore)'
    : c.museSounds === 0 ? 'com o som básico dele: os Muse Sounds não tocaram (instale pelo Muse Hub, de graça, e confira de novo)'
      : c.museSounds === n ? `com os Muse Sounds ${n > 1 ? `nas ${n} partes` : 'na parte'}`
        : `com os Muse Sounds em ${c.museSounds} das ${n} partes; ${basic.length > 1 ? 'as outras tocaram' : 'a outra tocou'} com o som básico dele`;
  say(`o MuseScore Studio tocou a partitura (${wav}, ${fmt(c.sec)} s), ${ms}`);
  // as partes do som básico, juntas pelo conserto
  const byFix = new Map();
  for (const p of basic) byFix.set(p.advice, (byFix.get(p.advice) || []).concat(p));
  if (c.museSounds) for (const [fix, ps] of byFix) say(`  ${andList(ps.map((p) => `${p.name}${p.instrument && p.instrument !== p.name ? ` (${p.instrument})` : ''}`))}, com o som básico: ${fix}`);
  const gain = m.lufs - c.lufs;
  say(`  o volume: ${fmt(c.lufs)} LUFS, pico ${fmt(c.peak)} dBFS; o do Ferret: ${fmt(m.lufs)} LUFS, pico ${fmt(m.peak)} dBFS${Math.abs(gain) >= 1 ? ` (no volume do Ferret, o som do MuseScore precisa de ${gain > 0 ? '+' : ''}${fmt(gain)} dB)` : ''}`);
  say('  cada seção, em relação à música inteira (dB):');
  const w = Math.max(...c.sections.map((s) => `${s.name} (${s.from} a ${s.to})`.length));
  say(`    ${''.padEnd(w)}  Ferret  MuseScore`);
  for (const s of c.sections) say(`    ${`${s.name} (${s.from} a ${s.to})`.padEnd(w)}  ${fmt1(s.ferret).padStart(6)}  ${fmt1(s.musescore).padStart(9)}`);
  const both = c.sections.filter((s) => s.ferret !== null && s.musescore !== null);
  if (both.length > 1) {
    const worst = both.reduce((a, b) => (Math.abs(b.musescore - b.ferret) > Math.abs(a.musescore - a.ferret) ? b : a));
    const d = worst.musescore - worst.ferret;
    say(Math.abs(d) < 2 ? '  as seções ficaram a menos de 2 dB do Ferret: a forma (os crescendos, as seções fortes e fracas) chegou'
      : `  a seção que mais muda: ${worst.name}, ${fmt(Math.abs(d))} dB mais ${d > 0 ? 'forte' : 'fraca'} no MuseScore`);
  }
  return finish(0);
}

// a memória que acabou no meio da conta: a mensagem diz o tamanho da música e o que fazer
try {
  process.exitCode = main(process.argv.slice(2));
} catch (e) {
  if (!e.memoria) throw e;
  console.error(`ferret: ${e.message}`);
  process.exitCode = 1;
}
