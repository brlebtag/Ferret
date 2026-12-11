#!/usr/bin/env node
/* Ferret — testes de regressão. Para cada exemplo (exemplos/) e cada caso (test/casos/), compara com test/ref/:
   - as notas (<nome>.notas.txt): o que o leitor entendeu, uma nota por linha; muda quando a linguagem muda;
   - o som (<nome>.json): o md5 do WAV e do loop, o volume, o pico e o volume a cada 100 ms (para dizer
     onde o som mudou). Mesmo arquivo, mesmo som: o md5 tem que bater byte a byte;
   - a folha de conferência: o md5 dos pixels (no .json). Quando muda, a folha nova vai para test/out/.
   Os exemplos e os casos não podem dar aviso, nem os do som (--check).
   Os casos de test/casos/erros/ dizem o que esperam numa linha "# espera: …" (um pedaço da mensagem de
   erro ou de aviso, com arquivo:linha:coluna). Com uma linha "# só a escrita", o som não é calculado (a música
   longa demais, que levaria minutos).
   A memória das notas (a página): calcular a versão nova aproveitando o que foi guardado da velha dá o mesmo
   som, byte a byte (test/casos/diff/: antes.ferret e depois.ferret).
   test/comandos.txt roda a linha de comando de verdade (--info, --at, --diff…) e compara a saída com
   test/ref/comandos/<nome>.txt.

     npm test                       compara tudo
     npm run test:update            regrava as referências (só depois de ouvir/conferir que a mudança é desejada)
     node test/regress.js floresta  só os casos (e comandos) cujo nome contém "floresta"
*/
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFile } = require('child_process');
const { F } = require('../cli/runtime');
const { encodePng } = require('../cli/png');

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
function firstDiff(want, got) {
  const a = want.split('\n'), b = got.split('\n');
  let i = 0;
  while (i < Math.max(a.length, b.length) && a[i] === b[i]) i++;
  return { line: i + 1, before: a[i] ?? '(nada)', now: b[i] ?? '(nada)' };
}

// as notas, legíveis: "c3 +0.250  caixinha  A5   dur 0.375  vel 0.80  (linha 30)"
function notesText(score) {
  const k = score.song.key;
  const head = score.music ? `# ${score.file}: ${score.song.tempo} bpm, ${k.name}, ${score.song.meter.join('/')}, ${score.totalWn / score.barWn} compassos${score.loopStart !== null ? `, loop no compasso ${Math.round(score.loopStart / score.barWn) + 1}` : ''}` : `# ${score.file}: só efeitos`;
  // as notas de cada stinger vêm depois, com o nome dele
  const stingers = score.stingers.flatMap((st) => [`# stinger ${st.name}`].concat(st.events.map((e) => `+${e.t.toFixed(3)}  ${e.inst.padEnd(10)} ${(e.midi === null ? 'x' : F.theory.noteName(k, e.midi)).padEnd(4)} dur ${e.dur.toFixed(3)}  vel ${e.vel.toFixed(2)}  (linha ${e.line})`)));
  const lines = score.events.map((e) => {
    const bar = Math.floor(e.t / score.barWn + 1e-9);
    const pos = e.t - bar * score.barWn;
    // (a nota que se curva: Eb4>E4, e o bend= escrito)
    const note = e.midi === null ? 'x' : F.theory.noteName(k, e.midi) + (e.path ? e.path.map((m) => '>' + F.theory.noteName(k, m)).join('') : '');
    return `c${bar + 1} +${pos.toFixed(3)}  ${e.inst.padEnd(10)} ${note.padEnd(4)} dur ${e.dur.toFixed(3)}  vel ${e.vel.toFixed(2)}${e.bend !== undefined ? `  bend ${e.bend}` : ''}  (linha ${e.line})`;
  });
  return [head].concat(lines, stingers).join('\n') + '\n';
}

// os efeitos (sfx e stinger): o WAV de cada um, como a linha de comando grava
function effectsWavs(score, gainDb) {
  const out = {};
  for (const e of score.sfx) F.efeitos.sfxSounds(score, e).forEach((x, k) => { out[e.variations > 1 ? `${e.name}_${k + 1}` : e.name] = F.fx.encodeWav(x.L, x.R, 48000); });
  for (const st of score.stingers) { const x = F.efeitos.stingerSound(score, st, gainDb); out[st.name] = F.fx.encodeWav(x.L, x.R, 48000); }
  return out;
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

// As duas passadas (a música longa): a mistura sem os canais, e cada canal calculado de novo quando é pedido. A música,
// os avisos e as medidas (o --info, o --at de um compasso do meio, o --notes e onde cada um soa) têm que sair iguais
// aos do caminho de sempre. Os exemplos vão pelo caminho da linha de comando (cada canal toca as notas de novo); os
// casos, pela memória das notas (cada canal só mistura de novo), que é o caminho da página e leva menos tempo
const bytes = (a) => Buffer.from(a.buffer, a.byteOffset, a.byteLength);
function twoPassDiff(score, out, text, cli) {
  const two = F.render.render(score, { loop: false, stems: true, twoPass: true, cache: cli ? null : F.render.makeCache() });
  if (!two.twoPass) return 'o render com twoPass: true não fez as duas passadas';
  two.loop = out.loop;
  const mid = Math.max(1, Math.ceil(score.bars.length / 2));
  const see = (o) => JSON.stringify({
    som: md5(bytes(o.L)) + md5(bytes(o.R)), stemLufs: o.stemLufs, avisos: F.check.check(score, o).map((w) => w.message),
    info: F.report.infoData(score, o), at: F.report.atData(score, o, F.report.parseAt(String(mid)), text), notes: F.report.notesData(score, o, text),
    onde: Object.entries(F.analyze.analyze(score, o).insts).map(([n, a]) => [n, md5(bytes(a.spec)), md5(bytes(a.bars))]),
  }, null, 1);
  const a = see(out), b = see(two);
  if (a === b) return null;
  const d = firstDiff(a, b);
  return `as duas passadas (a música longa) deram outros números (linha ${d.line}):\n  uma passada:  ${d.before}\n  duas:         ${d.now}`;
}

// as partes do MuseScore (sound=musescore) de um caso: o som guardado ao lado dele (caso.musescore/), sem chamar o
// MuseScore. Os exemplos tocam com o timbre, como na página sem o modo pasta
function muse(score, file) {
  if (!score.music || path.basename(path.dirname(file)) === 'exemplos') return;
  require('../cli/musescore').prepare(score, path.basename(file), { dir: path.join(path.dirname(file), `${path.basename(file, '.ferret')}.musescore`), readOnly: true });
}

function runNormal(file) {
  const name = path.basename(file, '.ferret');
  const text = fs.readFileSync(file, 'utf8');
  let score;
  try { score = F.lang.parse(text, path.basename(file)); } catch (e) { return fail(name, e.message); }
  muse(score, file);
  // um arquivo só de efeitos não tem música: só os efeitos são conferidos
  const out = score.music ? F.render.render(score, { loop: true, stems: true }) : null;
  const warns = score.warnings.concat(out ? F.check.check(score, out) : []);
  if (warns.length) return fail(name, 'deu aviso (exemplos e casos não podem ter aviso, nem os do som):\n' + warns.map((w) => w.message).join('\n'));
  const wav = out ? F.fx.encodeWav(out.L, out.R, out.sr) : null;
  const sheet = out ? F.sheet.draw(score, out, []) : null;
  const cur = out ? {
    wav: md5(wav), lufs: Number(out.master.lufs.toFixed(2)), peak: Number(out.master.peak.toFixed(2)),
    seconds: Number((out.L.length / out.sr).toFixed(3)), rms: rmsTrack(out.L, out.R, out.sr),
  } : {};
  const fxWavs = effectsWavs(score, out ? out.master.gainDb : null);
  if (Object.keys(fxWavs).length) { cur.efeitos = {}; for (const k in fxWavs) cur.efeitos[k] = md5(fxWavs[k]); }
  let loopWav = null;
  if (out && out.loop) {
    loopWav = F.fx.encodeWav(out.loop.L, out.loop.R, out.sr);
    cur.loop = md5(loopWav); cur.loopSeamOk = out.loop.seam.ok; cur.loopRms = rmsTrack(out.loop.L, out.loop.R, out.sr);
  }
  if (sheet) cur.sheet = md5(Buffer.from(sheet.data.buffer));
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
  const tp = out ? twoPassDiff(score, out, text, path.basename(path.dirname(file)) === 'exemplos') : null;
  if (tp) problems.push(tp);
  const wantNotes = fs.readFileSync(refNotes, 'utf8');
  if (wantNotes !== notes) {
    const d = firstDiff(wantNotes, notes);
    problems.push(`as notas mudaram (linha ${d.line} de ${name}.notas.txt):\n  antes:  ${d.before}\n  agora:  ${d.now}`);
    writeOut(name, 'notas.txt', notes);
  }
  for (const k of new Set(Object.keys(want.efeitos || {}).concat(Object.keys(cur.efeitos || {})))) {
    const a = (want.efeitos || {})[k], b = (cur.efeitos || {})[k];
    if (a === b) continue;
    problems.push(!a ? `o efeito ${k} é novo` : !b ? `o efeito ${k} sumiu` : `o som do efeito ${k} mudou`);
    if (b) writeOut(name, `${k}.wav`, fxWavs[k]);
  }
  if (want.wav !== cur.wav) {
    problems.push(`o som mudou ${whereChanged(want.rms, cur.rms)} (volume ${want.lufs} → ${cur.lufs} LUFS, pico ${want.peak} → ${cur.peak} dBFS)`);
    writeOut(name, 'wav', wav);
  }
  if ((want.loop || null) !== (cur.loop || null)) {
    problems.push(`o loop mudou ${cur.loopRms && want.loopRms ? whereChanged(want.loopRms, cur.loopRms) : '(apareceu ou sumiu)'}`);
    if (loopWav) writeOut(name, 'loop.wav', loopWav);
  }
  if (sheet && want.sheet !== cur.sheet) {
    problems.push('a folha de conferência mudou');
    writeOut(name, 'png', encodePng(sheet));
  }
  if (cur.loop && !cur.loopSeamOk) problems.push('o loop estala na emenda');
  if (problems.length) return fail(name, problems.join('\n') + '\nsaídas em test/out/; se a mudança é de propósito: npm run test:update');
  const nfx = Object.keys(cur.efeitos || {}).length;
  pass(name, paint(90, `  ${out ? `${cur.seconds} s, ${cur.lufs} LUFS` : 'só efeitos'}${nfx ? `${out ? ', ' : ': '}${nfx} efeito${nfx > 1 ? 's' : ''}` : ''}`));
}

function runError(file) {
  const name = 'erros/' + path.basename(file, '.ferret');
  const text = fs.readFileSync(file, 'utf8');
  const expects = [...text.matchAll(/^# espera: (.+)$/gm)].map((m) => m[1].trim());
  if (!expects.length) return fail(name, 'o caso não diz o que espera (uma linha "# espera: …")');
  const msgs = [];
  try {
    const score = F.lang.parse(text, path.basename(file));
    muse(score, file);
    msgs.push(...score.warnings.map((w) => w.message));
    // os avisos que dependem do som
    if (score.music && !/^# só a escrita\s*$/m.test(text)) {
      const out = F.render.render(score, { loop: true, stems: true });
      msgs.push(...F.check.check(score, out).map((w) => w.message));
    }
  } catch (e) {
    if (!(e instanceof F.lang.FerretError)) return fail(name, 'quebrou: ' + e.stack);
    msgs.push(...(e.warnings || []).map((w) => w.message), e.message);
  }
  const missing = expects.filter((x) => !msgs.some((m) => m.includes(x)));
  if (missing.length) return fail(name, `esperava: ${missing.join(' | ')}\nveio:\n${msgs.join('\n') || '(nada)'}`);
  pass(name);
}

// ---------- a memória das notas (a página) ----------
// O que a página faz a cada Ctrl+Enter: guarda o canal de cada instrumento e usa de novo os que não mudaram.
// O som tem que sair igual ao calculado do zero; e a mistura sem ninguém calado, igual à música.
function runCache() {
  const name = 'memória das notas';
  const dir = path.join(__dirname, 'casos', 'diff');
  const read = (f) => F.lang.parse(fs.readFileSync(path.join(dir, f), 'utf8'), f);
  const wavMd5 = (o) => md5(F.fx.encodeWav(o.L, o.R, F.render.SR));
  const a = read('antes.ferret'), b = read('depois.ferret');
  const fresh = F.render.render(b, { loop: true, stems: true });
  const cache = F.render.makeCache();
  cache.gen++; F.render.render(a, { loop: true, cache }); F.render.prune(cache);
  const kept = cache.map.size, keptKeys = new Set(cache.map.keys());
  cache.gen++; const viaCache = F.render.render(b, { loop: true, stems: true, cache }); F.render.prune(cache);
  const problems = [];
  if (wavMd5(viaCache) !== wavMd5(fresh)) problems.push('a música saiu diferente da calculada do zero');
  if (wavMd5(viaCache.loop) !== wavMd5(fresh.loop)) problems.push('o loop saiu diferente do calculado do zero');
  for (const n in fresh.stemLufs) if (fresh.stemLufs[n] !== viaCache.stemLufs[n]) problems.push(`o volume de ${n} saiu diferente`);
  const all = F.render.remix(b, cache, new Set(), viaCache.master.gainDb);
  if (wavMd5(all) !== wavMd5(fresh)) problems.push('a mistura sem ninguém calado saiu diferente da música');
  // só a caixinha, que trocou uma nota, é calculada de novo (na música e no loop); a névoa só mudou de volume
  const reused = [...cache.map.keys()].filter((key) => keptKeys.has(key)).length;
  if (reused !== kept - 2) problems.push(`dos ${kept} canais guardados, ${reused} foram usados de novo; deviam ser ${kept - 2} (todos menos os dois da caixinha)`);
  if (problems.length) return fail(name, problems.join('\n'));
  pass(name);
}
// O balanço também: só o jeito (lfo=) e o tempo de uma volta mudam, e as notas do baixo e do ácido são calculadas de
// novo (a chave da memória leva o balanço); as outras vêm da memória
function runCacheLfo() {
  const name = 'memória das notas (o balanço)';
  const read = (f) => F.lang.parse(fs.readFileSync(path.join(__dirname, 'casos', f), 'utf8'), path.basename(f));
  const wavMd5 = (o) => md5(F.fx.encodeWav(o.L, o.R, F.render.SR));
  const a = read('diff/eletronica_antes.ferret'), b = read('eletronica.ferret');
  const fresh = F.render.render(b, { loop: true });
  const cache = F.render.makeCache();
  cache.gen++; F.render.render(a, { loop: true, cache }); F.render.prune(cache);
  const keptKeys = new Set(cache.map.keys());
  cache.gen++; const viaCache = F.render.render(b, { loop: true, cache }); F.render.prune(cache);
  const problems = [];
  if (wavMd5(viaCache) !== wavMd5(fresh)) problems.push('a música saiu diferente da calculada do zero');
  if (wavMd5(viaCache.loop) !== wavMd5(fresh.loop)) problems.push('o loop saiu diferente do calculado do zero');
  const changed = [...cache.map.keys()].filter((key) => !keptKeys.has(key)).map((key) => JSON.parse(key)[0]);
  if (!changed.includes('baixo') || !changed.includes('acido')) problems.push(`o baixo e o ácido deviam ser calculados de novo; foram: ${[...new Set(changed)].join(', ') || 'nenhum'}`);
  if (changed.some((n) => n !== 'baixo' && n !== 'acido')) problems.push(`só o baixo e o ácido deviam ser calculados de novo; foram: ${[...new Set(changed)].join(', ')}`);
  if (problems.length) return fail(name, problems.join('\n'));
  pass(name);
}

// ---------- o --diff HEAD: um repositório git de verdade, numa pasta temporária ----------
// grava o antes.ferret num commit, troca pelo depois.ferret e compara: tem que dar o mesmo que o --diff entre os dois
// arquivos. E um arquivo que ainda não está no git dá um erro que diz isso.
function runGit() {
  const name = 'comando diff-head (git)';
  const { execFileSync } = require('child_process');
  try { execFileSync('git', ['--version'], { stdio: 'ignore' }); } catch (e) { console.log(`${paint(33, 'pulado')} ${name}: o git não está instalado`); return; }
  const dir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'ferret-git-'));
  const casos = path.join(__dirname, 'casos', 'diff'), cli = path.join(ROOT, 'cli', 'ferret.js');
  const run = (cwd, ...a) => {
    try { return { out: execFileSync(process.execPath, [cli, ...a], { cwd, encoding: 'utf8', stdio: 'pipe' }), code: 0 }; }
    catch (e) { return { out: String(e.stdout || ''), err: String(e.stderr || ''), code: e.status }; }
  };
  try {
    const git = (...a) => execFileSync('git', ['-c', 'user.name=Ferret', '-c', 'user.email=ferret@example.invalid', '-c', 'commit.gpgsign=false', ...a], { cwd: dir, stdio: 'pipe' });
    git('init', '-q');
    fs.copyFileSync(path.join(__dirname, 'casos', 'conversa.ferret'), path.join(dir, 'm.ferret'));
    git('add', 'm.ferret');
    git('commit', '-q', '-m', 'antes');
    fs.copyFileSync(path.join(casos, 'trava.ferret'), path.join(dir, 'm.ferret'));
    const got = run(dir, 'm.ferret', '--diff', 'HEAD');
    // o mesmo que o --diff entre os dois arquivos, com o aviso do lock lido do git: a saída guardada do comando
    // "conversa-trava" de test/comandos.txt (sem a linha do código de saída), para não calcular tudo outra vez
    const want = { out: fs.readFileSync(path.join(__dirname, 'ref', 'comandos', 'conversa-trava.txt'), 'utf8').split('\n').slice(1).join('\n') };
    const body = (s) => s.split('\n').slice(1).join('\n').trimEnd();
    fs.copyFileSync(path.join(casos, 'antes.ferret'), path.join(dir, 'novo.ferret'));
    const outside = run(dir, 'novo.ferret', '--diff', 'HEAD');
    if (!got.out.startsWith('m.ferret comparado com m.ferret no git (HEAD)')) fail(name, `a primeira linha devia dizer "no git (HEAD)", e veio:\n${got.out || got.err}`);
    else if (body(got.out) !== body(want.out)) fail(name, `o --diff HEAD devia dar o mesmo que o --diff entre os arquivos, e deu:\n${got.out}`);
    else if (outside.code !== 1 || !outside.err.includes('não está no git em HEAD')) fail(name, `um arquivo fora do git devia dar "não está no git em HEAD", e deu (saída ${outside.code}):\n${outside.err}`);
    else pass(name);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}

// ---------- a linha de comando de verdade: test/comandos.txt ----------
// cada linha: "nome: argumentos" (os caminhos a partir da raiz do projeto). A saída guardada tem o código de saída
// na primeira linha, depois o que saiu (stdout, depois stderr).
function runCommand(name, cmdArgs) {
  return new Promise((resolve) => {
    execFile(process.execPath, [path.join(ROOT, 'cli', 'ferret.js'), ...cmdArgs], { cwd: ROOT, maxBuffer: 1 << 24 }, (err, stdout, stderr) => {
      const code = err && typeof err.code === 'number' ? err.code : 0;
      // o tempo e a memória da conta (no --info) mudam de máquina para máquina: ficam de fora da comparação
      const got = `# saída: ${code}\n${stdout}${stderr}`.replace(/\r\n/g, '\n')
        .replace(/a conta: [\d,]+ s, pico de memória [\d,]+ [MG]B/g, 'a conta: … s, pico de memória …')
        .replace(/(calculado|conferido) em [\d,]+ s\b/g, '$1 em … s')
        .replace(/"calc": \{\s*"sec": [\d.]+,\s*"peakMemoryMB": \d+\s*\}/g, '"calc": "…"');
      const ref = path.join(REF, 'comandos', `${name}.txt`);
      const label = `comando ${name}`;
      const had = fs.existsSync(ref);
      if (UPDATE || !had) {
        fs.mkdirSync(path.dirname(ref), { recursive: true });
        fs.writeFileSync(ref, got);
        if (had) res.updated++; else res.new++;
        console.log(`${paint(33, had ? 'regravado' : 'novo')}  ${label}`);
      } else {
        const want = fs.readFileSync(ref, 'utf8');
        if (want === got) pass(label);
        else {
          const d = firstDiff(want, got);
          writeOut(`comando-${name}`, 'txt', got);
          fail(label, `a saída mudou (linha ${d.line}):\n  antes:  ${d.before}\n  agora:  ${d.now}\nsaída em test/out/; se a mudança é de propósito: npm run test:update`);
        }
      }
      resolve();
    });
  });
}

async function commands() {
  const file = path.join(__dirname, 'comandos.txt');
  if (!fs.existsSync(file)) return;
  const all = fs.readFileSync(file, 'utf8').split(/\r?\n/).filter((l) => l.trim() && !l.startsWith('#'))
    .map((l) => { const i = l.indexOf(':'); return { name: l.slice(0, i).trim(), args: l.slice(i + 1).trim().split(/\s+/) }; });
  const todo = all.filter((c) => !only.length || only.some((o) => c.name.includes(o)));
  // quatro de cada vez: quando um acaba, o próximo começa (sem esperar o mais lento de cada grupo)
  let next = 0;
  const worker = async () => { while (next < todo.length) { const c = todo[next++]; await runCommand(c.name, c.args); } };
  await Promise.all(Array.from({ length: Math.min(4, todo.length) }, worker));
  const dir = path.join(REF, 'comandos');
  if (!only.length && fs.existsSync(dir)) {
    const names = new Set(all.map((c) => c.name));
    for (const f of fs.readdirSync(dir)) if (!names.has(f.replace(/\.txt$/, ''))) fail(f, `test/ref/comandos/${f} não tem mais comando em test/comandos.txt; apague o arquivo`);
  }
}

(async () => {
  const t0 = Date.now();
  for (const f of normal.filter(pick)) runNormal(f);
  for (const f of errors.filter(pick)) runError(f);
  if (!only.length || only.some((o) => 'memória das notas cache'.includes(o))) runCache();
  if (!only.length || only.some((o) => 'memória das notas cache balanço lfo'.includes(o))) runCacheLfo();
  await commands();
  if (!only.length || only.some((o) => 'diff-head git'.includes(o))) runGit();
  // referências que sobraram (caso apagado ou renomeado)
  if (!only.length && fs.existsSync(REF)) {
    const names = new Set(normal.map((f) => path.basename(f, '.ferret')));
    for (const f of fs.readdirSync(REF)) {
      if (fs.statSync(path.join(REF, f)).isDirectory()) continue;
      const n = f.replace(/\.(notas\.txt|json)$/, '');
      if (!names.has(n)) fail(n, `test/ref/${f} não tem mais caso; apague o arquivo`);
    }
  }
  const secs = ((Date.now() - t0) / 1000).toFixed(1);
  console.log(`\n${res.ok} ok, ${res.fail} falharam${res.new ? `, ${res.new} novos` : ''}${res.updated ? `, ${res.updated} regravados` : ''} (${secs} s)`);
  process.exitCode = res.fail ? 1 : 0;
})();
