#!/usr/bin/env node
/* Ferret — linha de comando. Lê um .ferret, calcula o som e grava o WAV (e o loop sem emenda); ou só confere,
   em texto (--check, --info, --at, --diff) e em imagem (--contact). Usa os mesmos arquivos de js/ que a página,
   então o som sai igual. */
'use strict';
const fs = require('fs');
const path = require('path');
const { F } = require('./runtime');
const { encodePng } = require('./png');
const VERSION = require(path.join(__dirname, '..', 'package.json')).version;

const HELP = `Ferret ${VERSION} — música por código

uso:
  ferret musica.ferret                 grava musica.wav (e musica_loop.wav, se o arrange tem loop=)
  ferret musica.ferret -o trilha.wav   grava trilha.wav (e trilha_loop.wav)
  ferret musica.ferret --check         só confere: lê, calcula o som e mostra os avisos (não grava nada)
  ferret musica.ferret --contact       a folha de conferência, musica.png (e os avisos)
  ferret musica.ferret --info          a música em números: seções, volume, cada instrumento e onde ele soa
  ferret musica.ferret --at 9          o compasso 9: as linhas que tocam ali e quem soa mais
  ferret musica.ferret --at 0:42       o mesmo, no instante 0:42 (e o que soa nele)
  ferret musica.ferret --diff antes.ferret   o que mudou nas notas e no som
  ferret -e "song tempo=90;inst s bell;chords c : i;section a bars=1 chords=c;  s : arp up 1/8;arrange a"
                                       o código direto, com ; no lugar de cada quebra de linha
  ferret - < musica.ferret             lê da entrada padrão

opções:
  -o arquivo.wav   onde gravar (padrão: o nome do .ferret, na pasta atual)
  --check          conferir sem gravar: os avisos do código e os do som (instrumento que mal se ouve,
                   instrumentos que brigam, limitador apertando, estalo na emenda do loop)
  --contact [x.png]  a folha de conferência: notas, bateria, espectrograma, volume, legenda e avisos
  --info           seções, volume e cada instrumento (notas, volume sozinho, faixa de frequência)
  --at N | M:SS    um compasso (9) ou um instante (0:42, 42s): as linhas que tocam ali
  --diff antes.ferret  o que mudou: notas por compasso e instrumento, volume, onde cada um soa
  --no-loop        não grava o _loop.wav
  -q               quieto: só erros e avisos
  --version        a versão
  -h, --help       esta ajuda

Os comandos de conferência (--check, --contact, --info, --at, --diff) não gravam o WAV e podem ir juntos.
A referência da linguagem está em docs/guia/referencia.md.`;

const fmt = (v, d = 1) => v.toFixed(d).replace('.', ',');

// lê e calcula um arquivo; devolve { score, res } ou o código de saída (1) depois de mostrar o erro
function load(text, label, opts) {
  let score;
  try {
    score = F.lang.parse(text, label);
  } catch (e) {
    if (e instanceof F.lang.FerretError) {
      for (const w of e.warnings || []) console.error(w.message);
      console.error(e.message);
      return 1;
    }
    throw e;
  }
  return { score, res: F.render.render(score, opts) };
}

function main(argv) {
  let file = null, text = null, out = null, loop = true, quiet = false;
  const want = { check: false, contact: null, info: false, at: null, diff: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '-o') out = argv[++i];
    else if (a === '-e') { text = (argv[++i] || '').split(';').join('\n'); file = '-e'; }
    else if (a === '--check') want.check = true;
    else if (a === '--contact') want.contact = argv[i + 1] && /\.png$/i.test(argv[i + 1]) ? argv[++i] : true;
    else if (a === '--info') want.info = true;
    else if (a === '--at') {
      const v = argv[++i];
      want.at = v === undefined ? null : F.report.parseAt(v);
      if (!want.at) { console.error(`ferret: --at ${v || ''}: use o número do compasso (--at 9) ou um instante (--at 0:42, --at 42s)`); return 2; }
    } else if (a === '--diff') {
      want.diff = argv[++i];
      if (!want.diff) { console.error('ferret: --diff precisa do arquivo de antes. Ex.: --diff antes.ferret'); return 2; }
    } else if (a === '--no-loop') loop = false;
    else if (a === '-q') quiet = true;
    else if (a === '--version') { console.log(VERSION); return 0; }
    else if (a === '-h' || a === '--help') { console.log(HELP); return 0; }
    else if (a === '-') { text = fs.readFileSync(0, 'utf8'); file = '-'; }
    else if (a.startsWith('-') && a.length > 1) { console.error(`ferret: não conheço a opção ${a}. Veja ferret --help`); return 2; }
    else file = a;
  }
  if (!file) { console.error(HELP); return 2; }
  if (text === null) {
    try { text = fs.readFileSync(file, 'utf8'); } catch (e) { console.error(`ferret: não consegui ler ${file}: ${e.code === 'ENOENT' ? 'o arquivo não existe' : e.message}`); return 1; }
  }
  const name = file === '-e' || file === '-' ? 'ferret' : path.basename(file).replace(/\.ferret$/i, '');
  const label = file === '-e' || file === '-' ? file : path.basename(file);
  const inspect = want.check || want.contact || want.info || want.at || want.diff;

  const t0 = performance.now();
  const cur = load(text, label, { loop, stems: !!inspect });
  if (typeof cur === 'number') return cur;
  const { score, res } = cur;
  for (const w of score.warnings) console.error(w.message);
  const m = res.master;

  if (inspect) {
    // os avisos do som: no --check e na folha
    let more = [];
    if (want.check || want.contact) {
      more = F.check.check(score, res);
      for (const w of more) console.error(w.message);
    }
    const blocks = [];
    if (want.info) blocks.push(F.report.info(score, res));
    if (want.at) {
      const r = F.report.at(score, res, want.at, text);
      if (r.error) { console.error(`ferret: --at: ${r.error}`); return 2; }
      blocks.push(r.text);
    }
    if (want.diff) {
      let oldText;
      try { oldText = fs.readFileSync(want.diff, 'utf8'); } catch (e) { console.error(`ferret: não consegui ler ${want.diff}: ${e.code === 'ENOENT' ? 'o arquivo não existe' : e.message}`); return 1; }
      const old = load(oldText, path.basename(want.diff), { loop: false, stems: true });
      if (typeof old === 'number') return old;
      blocks.push(F.report.diff(score, res, old.score, old.res));
    }
    if (blocks.length) console.log(blocks.join('\n\n'));
    if (want.contact) {
      const png = typeof want.contact === 'string' ? want.contact : `${name}.png`;
      const img = F.sheet.draw(score, res, score.warnings.concat(more));
      fs.mkdirSync(path.dirname(path.resolve(png)), { recursive: true });
      fs.writeFileSync(png, encodePng(img));
      if (!quiet) console.log(`${png}: a folha de conferência (${img.w}×${img.h})`);
    }
    if (want.check || want.contact) {
      const n = score.warnings.length + more.length;
      const secs = (performance.now() - t0) / 1000;
      if (!quiet || n) console.log(`${label}: ${n ? `${n} aviso${n > 1 ? 's' : ''}` : 'nenhum aviso'}. ${fmt(res.songSec)} s, ${fmt(m.lufs)} LUFS, pico ${fmt(m.peak)} dBFS (conferido em ${fmt(secs)} s)`);
    }
    return 0;
  }

  const secs = (performance.now() - t0) / 1000;
  const wavPath = out || `${name}.wav`;
  fs.mkdirSync(path.dirname(path.resolve(wavPath)), { recursive: true });
  fs.writeFileSync(wavPath, F.fx.encodeWav(res.L, res.R, res.sr));
  if (!quiet) console.log(`${wavPath}: ${fmt(res.songSec + res.tailSec)} s (${fmt(res.songSec)} s de música + ${fmt(res.tailSec)} s de cauda), ${fmt(m.lufs)} LUFS, pico ${fmt(m.peak)} dBFS — calculado em ${fmt(secs)} s`);
  if (res.loop) {
    const lp = wavPath.replace(/(\.wav)?$/i, '_loop.wav');
    fs.writeFileSync(lp, F.fx.encodeWav(res.loop.L, res.loop.R, res.sr));
    const bar = Math.round(score.loopStart / score.barWn) + 1;
    if (!quiet) console.log(`${lp}: ${fmt(res.loop.loopSec)} s (do compasso ${bar} ao fim), ${res.loop.seam.ok ? 'sem estalo na emenda' : 'PODE ESTALAR NA EMENDA (veja --check)'}`);
  }
  return 0;
}

process.exitCode = main(process.argv.slice(2));
