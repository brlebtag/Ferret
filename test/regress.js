#!/usr/bin/env node
/* Ferret — testes de regressão. Para cada exemplo (exemplos/) e cada caso (test/casos/), compara com test/ref/:
   - as notas (<nome>.notas.txt): o que o leitor entendeu, uma nota por linha; muda quando a linguagem muda;
   - o som (<nome>.json): o md5 do WAV e do loop, o volume, o pico e o volume a cada 100 ms (para dizer
     onde o som mudou). Mesmo arquivo, mesmo som: o md5 tem que bater byte a byte.
   Os casos de test/casos/erros/ dizem o que esperam numa linha "# espera: …" (um pedaço da mensagem de
   erro ou de aviso, com arquivo:linha:coluna); os outros não podem dar aviso nenhum.

     npm test                       compara tudo
     npm run test:update            regrava as referências (só depois de ouvir/conferir que a mudança é desejada)
     node test/regress.js floresta  só os casos cujo nome contém "floresta"
*/
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { F } = require('../cli/runtime');

const ROOT = path.join(__dirname, '..');
const REF = path.join(__dirname, 'ref');
const OUT = path.join(__dirname, 'out');
const args = process.argv.slice(2);
const UPDATE = args.includes('--update');
const only = args.filter((a) => !a.startsWith('--'));

const tty = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (code, s) => (tty ? `\x1b[${code}m${s}\x1b[0m` : s);
const res = { ok: 0, fail: 0, new: 0, updated: 0 };
const md5 = (b) => crypto.createHash('md5').update(b).digest('hex');

function list(dir) {
  return fs.readdirSync(dir).filter((f) => f.endsWith('.ferret')).sort().map((f) => path.join(dir, f));
}
const normal = list(path.join(ROOT, 'exemplos')).concat(list(path.join(__dirname, 'casos')));
const errors = list(path.join(__dirname, 'casos', 'erros'));
const pick = (f) => !only.length || only.some((o) => path.basename(f).includes(o));

function pass(name, extra = '') { res.ok++; console.log(`${paint(32, 'ok')}    ${name}${extra}`); }
function fail(name, why) { res.fail++; console.log(`${paint(31, 'FALHOU')} ${name}\n       ${why.split('\n').join('\n       ')}`); }

// as notas, legíveis: "c3 +0.250  caixinha  A5   dur 0.375  vel 0.80  (linha 30)"
function notesText(score) {
  const k = score.song.key;
  const head = `# ${score.file}: ${score.song.tempo} bpm, ${k.name}, ${score.song.meter.join('/')}, ${score.totalWn / score.barWn} compassos${score.loopStart !== null ? `, loop no compasso ${Math.round(score.loopStart / score.barWn) + 1}` : ''}`;
  const lines = score.events.map((e) => {
    const bar = Math.floor(e.t / score.barWn + 1e-9);
    const pos = e.t - bar * score.barWn;
    const note = e.midi === null ? 'x' : F.theory.noteName(k, e.midi);
    return `c${bar + 1} +${pos.toFixed(3)}  ${e.inst.padEnd(10)} ${note.padEnd(4)} dur ${e.dur.toFixed(3)}  vel ${e.vel.toFixed(2)}  (linha ${e.line})`;
  });
  return [head].concat(lines).join('\n') + '\n';
}

// o volume (RMS) a cada 100 ms, arredondado: serve para dizer onde o som mudou
function rmsTrack(L, R, sr) {
  const blk = Math.round(sr / 10), out = [];
  for (let s = 0; s < L.length; s += blk) {
    let acc = 0;
    const e = Math.min(L.length, s + blk);
    for (let i = s; i < e; i++) acc += L[i] * L[i] + R[i] * R[i];
    out.push(Number(Math.sqrt(acc / (2 * (e - s))).toFixed(5)));
  }
  return out;
}
function whereChanged(a, b) {
  const n = Math.max(a.length, b.length);
  for (let i = 0; i < n; i++) if (Math.abs((a[i] ?? -1) - (b[i] ?? -1)) > 2e-5) return `a partir de ${(i / 10).toFixed(1)} s`;
  return 'em detalhes abaixo de 0,00002 de volume';
}

function writeOut(name, file, data) {
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, `${name}.${file}`), data);
}

function runNormal(file) {
  const name = path.basename(file, '.ferret');
  const text = fs.readFileSync(file, 'utf8');
  let score;
  try { score = F.lang.parse(text, path.basename(file)); } catch (e) { return fail(name, e.message); }
  if (score.warnings.length) return fail(name, 'deu aviso (exemplos e casos não podem ter aviso):\n' + score.warnings.map((w) => w.message).join('\n'));
  const out = F.render.render(score, { loop: true });
  const wav = F.fx.encodeWav(out.L, out.R, out.sr);
  const cur = {
    wav: md5(wav), lufs: Number(out.master.lufs.toFixed(2)), peak: Number(out.master.peak.toFixed(2)),
    seconds: Number((out.L.length / out.sr).toFixed(3)), rms: rmsTrack(out.L, out.R, out.sr),
  };
  let loopWav = null;
  if (out.loop) {
    loopWav = F.fx.encodeWav(out.loop.L, out.loop.R, out.sr);
    cur.loop = md5(loopWav); cur.loopSeamOk = out.loop.seam.ok; cur.loopRms = rmsTrack(out.loop.L, out.loop.R, out.sr);
  }
  const notes = notesText(score);
  const refNotes = path.join(REF, `${name}.notas.txt`), refJson = path.join(REF, `${name}.json`);
  const had = fs.existsSync(refNotes) && fs.existsSync(refJson);
  if (UPDATE || !had) {
    fs.mkdirSync(REF, { recursive: true });
    fs.writeFileSync(refNotes, notes);
    fs.writeFileSync(refJson, JSON.stringify(cur, null, 1) + '\n');
    if (had) res.updated++; else res.new++;
    return console.log(`${paint(33, had ? 'regravado' : 'novo')}  ${name}`);
  }
  const want = JSON.parse(fs.readFileSync(refJson, 'utf8'));
  const problems = [];
  const wantNotes = fs.readFileSync(refNotes, 'utf8');
  if (wantNotes !== notes) {
    const a = wantNotes.split('\n'), b = notes.split('\n');
    let i = 0;
    while (i < Math.max(a.length, b.length) && a[i] === b[i]) i++;
    problems.push(`as notas mudaram (linha ${i + 1} de ${name}.notas.txt):\n  antes:  ${a[i] ?? '(nada)'}\n  agora:  ${b[i] ?? '(nada)'}`);
    writeOut(name, 'notas.txt', notes);
  }
  if (want.wav !== cur.wav) {
    problems.push(`o som mudou ${whereChanged(want.rms, cur.rms)} (volume ${want.lufs} → ${cur.lufs} LUFS, pico ${want.peak} → ${cur.peak} dBFS)`);
    writeOut(name, 'wav', wav);
  }
  if ((want.loop || null) !== (cur.loop || null)) {
    problems.push(`o loop mudou ${cur.loopRms && want.loopRms ? whereChanged(want.loopRms, cur.loopRms) : '(apareceu ou sumiu)'}`);
    if (loopWav) writeOut(name, 'loop.wav', loopWav);
  }
  if (cur.loop && !cur.loopSeamOk) problems.push('o loop estala na emenda');
  if (problems.length) return fail(name, problems.join('\n') + `\nsaídas em test/out/; se a mudança é de propósito: npm run test:update`);
  pass(name, paint(90, `  ${cur.seconds} s, ${cur.lufs} LUFS`));
}

function runError(file) {
  const name = 'erros/' + path.basename(file, '.ferret');
  const text = fs.readFileSync(file, 'utf8');
  const expects = [...text.matchAll(/^# espera: (.+)$/gm)].map((m) => m[1].trim());
  if (!expects.length) return fail(name, 'o caso não diz o que espera (uma linha "# espera: …")');
  const msgs = [];
  try {
    const score = F.lang.parse(text, path.basename(file));
    msgs.push(...score.warnings.map((w) => w.message));
    // os avisos que dependem do som
    const out = F.render.render(score, { loop: true, stems: true });
    msgs.push(...F.check.check(score, out).map((w) => w.message));
  } catch (e) {
    if (!(e instanceof F.lang.FerretError)) return fail(name, 'quebrou: ' + e.stack);
    msgs.push(...(e.warnings || []).map((w) => w.message), e.message);
  }
  const missing = expects.filter((x) => !msgs.some((m) => m.includes(x)));
  if (missing.length) return fail(name, `esperava: ${missing.join(' | ')}\nveio:\n${msgs.join('\n') || '(nada)'}`);
  pass(name);
}

const t0 = Date.now();
for (const f of normal.filter(pick)) runNormal(f);
for (const f of errors.filter(pick)) runError(f);
// referências que sobraram (caso apagado ou renomeado)
if (!only.length && fs.existsSync(REF)) {
  const names = new Set(normal.map((f) => path.basename(f, '.ferret')));
  for (const f of fs.readdirSync(REF)) {
    const n = f.replace(/\.(notas\.txt|json)$/, '');
    if (!names.has(n)) fail(n, `test/ref/${f} não tem mais caso; apague o arquivo`);
  }
}
const secs = ((Date.now() - t0) / 1000).toFixed(1);
console.log(`\n${res.ok} ok, ${res.fail} falharam${res.new ? `, ${res.new} novos` : ''}${res.updated ? `, ${res.updated} regravados` : ''} (${secs} s)`);
process.exitCode = res.fail ? 1 : 0;
