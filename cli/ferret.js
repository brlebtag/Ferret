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
  ferret musica.ferret --diff HEAD     o que mudou desde a última versão gravada no git
  ferret musica.ferret --notes         a conversa: as notas, os pedidos e as escolhas, com o que toca ali
  ferret musica.ferret --info --json   o mesmo, num objeto JSON (para o Claude ou um script)
  ferret -e "song tempo=90;inst s bell;chords c : i;section a bars=1 chords=c;  s : arp up 1/8;arrange a"
                                       o código direto, com ; no lugar de cada quebra de linha
  ferret - < musica.ferret             lê da entrada padrão

opções:
  -o arquivo.wav   onde gravar o WAV (padrão: o nome do .ferret, na pasta atual); termina em .wav
  --check          conferir sem gravar: os avisos do código e os do som (instrumento que mal se ouve,
                   instrumentos que brigam, limitador apertando, estalo na emenda do loop)
  --contact [x.png]  a folha de conferência: notas, bateria, espectrograma, volume, legenda e avisos
  --info           seções, volume e cada instrumento (notas, volume sozinho, faixa de frequência)
  --at N | M:SS    um compasso (9) ou um instante (0:42, 42s): as linhas que tocam ali
  --diff antes.ferret  o que mudou: notas por compasso e instrumento, volume, onde cada um soa;
                   no lugar do arquivo, HEAD (ou HEAD~1, um commit) compara com a versão do git.
                   O que estava travado (lock) e mudou aparece primeiro
  --notes          as notas (note), os pedidos (ask) e as escolhas (choose): o que é para o Claude,
                   o que espera você, e o volume e as linhas que tocam em cada trecho
  --json           a conferência num objeto JSON só, com os avisos dentro (também o erro)
  --no-loop        não grava o _loop.wav
  -q               quieto: só erros e avisos
  --version        a versão
  -h, --help       esta ajuda

Os comandos de conferência (--check, --contact, --info, --at, --diff, --notes) não gravam o WAV e podem ir juntos;
neles, o -o fica de fora (com um aviso). Um arquivo por vez.
A referência da linguagem está em docs/guia/referencia.md.`;

const fmt = (v, d = 1) => v.toFixed(d).replace('.', ',');

// lê e calcula um arquivo; devolve { score, res } ou { error } (o FerretError, com os avisos de antes dele)
function load(text, label, opts) {
  let score;
  try {
    score = F.lang.parse(text, label);
  } catch (e) {
    if (e instanceof F.lang.FerretError) return { error: e };
    throw e;
  }
  return { score, res: F.render.render(score, opts) };
}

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
const andList = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} e ${xs[xs.length - 1]}`);

function main(argv) {
  let file = null, text = null, out = null, loop = true, quiet = false, asJson = false;
  const want = { check: false, contact: null, info: false, at: null, diff: null, notes: false };
  // o que a linha de comando não faria calada: os arquivos pedidos (um por vez), as opções com valor repetidas
  // (vale a última) e a palavra logo depois do --contact que não termina em .png (ela vira a música)
  const sources = [], given = new Map();
  let afterContact = null;
  const note = (opt, shown) => given.set(opt, { n: (given.get(opt) || { n: 0 }).n + 1, shown });
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '-o') {
      out = argv[++i];
      if (out === undefined || (out.startsWith('-') && out.length > 1)) { console.error('ferret: -o precisa do nome do WAV, como em -o trilha.wav'); return 2; }
      note('-o', `-o ${out}`);
    } else if (a === '-e') { text = (argv[++i] || '').split(';').join('\n'); file = '-e'; sources.push('o -e'); }
    else if (a === '--check') want.check = true;
    else if (a === '--contact') {
      want.contact = argv[i + 1] && /\.png$/i.test(argv[i + 1]) ? argv[++i] : true;
      if (want.contact !== true) note('--contact', `--contact ${want.contact}`);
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
    } else if (a === '--no-loop') loop = false;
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
  const name = file === '-e' || file === '-' ? 'ferret' : path.basename(file).replace(/\.ferret$/i, '');
  const label = file === '-e' || file === '-' ? file : path.basename(file);
  const inspect = want.check || want.contact || want.info || want.at || want.diff || want.notes;

  // o -o grava o WAV: termina em .wav. Numa conferência, que não grava WAV, ele fica de fora, com um aviso
  const forSheet = (o) => (/\.png$/i.test(o) ? `. Para a folha, use --contact ${o}` : '');
  if (out !== null && !inspect && !/\.wav$/i.test(out)) {
    const ext = path.extname(out);
    if (/[\\/]$/.test(out)) console.error(`ferret: -o ${out}: dê o nome do WAV, e não só a pasta: -o ${out}${name}.wav`);
    else if (ext) console.error(`ferret: -o ${out}: o -o grava o WAV, então o nome termina em .wav (${out.slice(0, -ext.length)}.wav)${forSheet(out)}`);
    else console.error(`ferret: -o ${out}: o nome do WAV termina em .wav: use -o ${out}.wav`);
    return 2;
  }
  for (const [opt, g] of given) if (g.n > 1) console.error(`ferret: o ${opt} aparece mais de uma vez; vale o último (${g.shown})`);
  if (out !== null && inspect) console.error(`ferret: o -o ${out} ficou de fora: ele vale só para o WAV, e a conferência não grava WAV${forSheet(out)}`);

  if (text === null) {
    try { text = fs.readFileSync(file, 'utf8'); } catch (e) {
      console.error(`ferret: não consegui ler ${file}: ${e.code === 'ENOENT' ? 'o arquivo não existe' : e.message}`);
      if (e.code === 'ENOENT' && file === afterContact) console.error(`  (se ${file} era o nome da folha, ele termina em .png: --contact ${file}.png)`);
      return 1;
    }
  }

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

  const t0 = performance.now();
  const cur = load(text, label, { loop, stems: !!inspect });
  if (cur.error) return failed(cur.error);
  const { score, res } = cur;
  for (const w of score.warnings) sayErr(w.message);
  doc.warnings = score.warnings.map(F.report.plainWarning);
  const m = res.master;

  if (inspect) {
    // os avisos do som: no --check e na folha
    let more = [];
    if (want.check || want.contact) {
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
      const old = load(oldText, oldLabel, { loop: false, stems: true });
      if (old.error) return failed(old.error, 'diff');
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
      const img = F.sheet.draw(score, res, score.warnings.concat(more));
      fs.mkdirSync(path.dirname(path.resolve(png)), { recursive: true });
      fs.writeFileSync(png, encodePng(img));
      doc.contact = { png, w: img.w, h: img.h };
      if (!quiet) say(`${png}: a folha de conferência (${img.w}×${img.h})`);
    }
    if (want.check || want.contact) {
      if (asJson) doc.check = F.report.checkData(score, res);
      const n = score.warnings.length + more.length;
      const secs = (performance.now() - t0) / 1000;
      if (!quiet || n) say(`${label}: ${n ? `${n} aviso${n > 1 ? 's' : ''}` : 'nenhum aviso'}. ${fmt(res.songSec)} s, ${fmt(m.lufs)} LUFS, pico ${fmt(m.peak)} dBFS (conferido em ${fmt(secs)} s)`);
    }
    return finish(0);
  }

  const secs = (performance.now() - t0) / 1000;
  const wavPath = out || `${name}.wav`;
  fs.mkdirSync(path.dirname(path.resolve(wavPath)), { recursive: true });
  fs.writeFileSync(wavPath, F.fx.encodeWav(res.L, res.R, res.sr));
  doc.wav = { path: wavPath, songSec: res.songSec, tailSec: res.tailSec, lufs: m.lufs, peak: m.peak };
  if (!quiet) say(`${wavPath}: ${fmt(res.songSec + res.tailSec)} s (${fmt(res.songSec)} s de música + ${fmt(res.tailSec)} s de cauda), ${fmt(m.lufs)} LUFS, pico ${fmt(m.peak)} dBFS — calculado em ${fmt(secs)} s`);
  if (res.loop) {
    const lp = wavPath.replace(/(\.wav)?$/i, '_loop.wav');
    fs.writeFileSync(lp, F.fx.encodeWav(res.loop.L, res.loop.R, res.sr));
    const bar = Math.round(score.loopStart / score.barWn) + 1;
    doc.loop = { path: lp, sec: res.loop.loopSec, fromBar: bar, seamOk: res.loop.seam.ok };
    if (!quiet) say(`${lp}: ${fmt(res.loop.loopSec)} s (do compasso ${bar} ao fim), ${res.loop.seam.ok ? 'sem estalo na emenda' : 'PODE ESTALAR NA EMENDA (veja --check)'}`);
  }
  return finish(0);
}

process.exitCode = main(process.argv.slice(2));
