#!/usr/bin/env node
/* Ferret — a música do jogo (js/jogo.js e cli/godot.js), sem o Godot:
   - os trechos somam a música inteira, cada um no seu lugar (antes do limitador, que mexe pouco);
   - a fila, com as cópias do loop: nenhuma cauda é cortada quando a fila volta a um trecho;
   - o texto do .tres e dos .import, contra test/ref/jogo/<nome>.tres;
   - o som de cada trecho (e de cada camada): o md5 do WAV, contra test/ref/jogo/<nome>.json;
   - com o ffmpeg no PATH (ou em FERRET_FFMPEG): a música do jogo sai igual, byte a byte, em duas gravações.
     node test/jogo.js            confere
     node test/jogo.js --update   regrava as referências (junto com o npm run test:update)
*/
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { F } = require('../cli/runtime');
const G = require('../cli/godot');

const ROOT = path.join(__dirname, '..');
const REF = path.join(__dirname, 'ref', 'jogo');
const UPDATE = process.argv.includes('--update');
const CASES = ['test/casos/camadas.ferret', 'exemplos/floresta.ferret'];
const md5 = (b) => crypto.createHash('md5').update(b).digest('hex');
let fails = 0, checks = 0;
const check = (ok, what) => { checks++; if (!ok) { fails++; console.log(`FALHOU jogo: ${what}`); } };

function load(file) {
  const score = F.lang.parse(fs.readFileSync(path.join(ROOT, file), 'utf8'), path.basename(file));
  const res = F.render.render(score, { loop: false });
  return { score, res };
}

for (const file of CASES) {
  const name = path.basename(file, '.ferret');
  const { score, res } = load(file);
  const gain = res.master.gainDb;

  // os trechos somam a música (sem camadas: cada trecho inteiro; com camadas: as camadas de cada trecho)
  const sum = new Float32Array(res.L.length + 48000 * 20);
  const sound = {}, imports = [];
  const built = F.jogo.build(score, gain, name, (p) => {
    sound[p.file] = md5(Buffer.from(F.fx.encodeWav(p.L, p.R, 48000)));
    imports.push(`# ${p.file}.import
${p.import}`);
    const c = built0(p.file);
    const at = Math.round(c.start * 240 / score.song.tempo * 48000);
    for (let i = 0; i < p.L.length; i++) sum[at + i] += p.L[i];
  });
  function built0(f) { return F.jogo.clips(score).find((c) => f.startsWith(`${name}_${c.name}_`) || f === `${name}_${c.name}.ogg`); }
  let worst = 0;
  if (res.master.limiterDb < 0.5) for (let i = 0; i < res.L.length; i++) worst = Math.max(worst, Math.abs(sum[i] - res.L[i]));
  check(worst < 1e-4, `${name}: os trechos somados diferem da música em ${worst.toExponential(2)}`);

  // a fila: cada trecho passa para o seguinte, o último volta para o loop, e nenhuma cauda é cortada
  check(built.chainOk, `${name}: a fila corta a cauda de algum trecho`);
  const e = built.entries;
  check(e.every((x, i) => x.next === (i + 1 < e.length ? i + 1 : x.next)), `${name}: a fila não segue a ordem`);
  if (score.loopStart !== null) check(e[e.length - 1].next >= 0 && e[e[e.length - 1].next].copy === 1, `${name}: o último trecho não volta para o loop`);

  // o texto e o som, contra a referência
  const txt = `${built.tres}\n${imports.join('\n')}`;
  const refTres = path.join(REF, `${name}.tres`), refJson = path.join(REF, `${name}.json`);
  const json = JSON.stringify({ queue: e.map((x) => x.name), sound }, null, 1) + '\n';
  if (UPDATE || !fs.existsSync(refTres)) {
    fs.mkdirSync(REF, { recursive: true });
    fs.writeFileSync(refTres, txt);
    fs.writeFileSync(refJson, json);
    console.log(`jogo: ${name}: referência gravada`);
  } else {
    check(fs.readFileSync(refTres, 'utf8') === txt, `${name}: o .tres mudou (compare com test/ref/jogo/${name}.tres)`);
    const want = JSON.parse(fs.readFileSync(refJson, 'utf8'));
    for (const f of Object.keys(sound)) check(want.sound[f] === sound[f], `${name}: o som de ${f} mudou`);
    check(JSON.stringify(want.queue) === JSON.stringify(e.map((x) => x.name)), `${name}: a fila mudou: ${e.map((x) => x.name).join(' → ')}`);
  }
}

// a fila sozinha: um loop de uma seção curta pede mais cópias; uma música sem loop não tem cópias
{
  const cl = [{ name: 'i', next: 1 }, { name: 'a', next: 1 }];
  const ch = F.jogo.chain(cl, [48000, 48000], [10, 90000]);
  check(ch.entries.map((x) => x.name).join(' ') === 'i a a (2) a (3) a (4)' && ch.ok, `a fila de um loop curto: ${ch.entries.map((x) => x.name).join(' ')}`);
  const lin = F.jogo.chain([{ name: 'i', next: 1 }, { name: 'b', next: -1 }], [48000, 48000], [90000, 90000]);
  check(lin.entries.length === 2 && lin.entries[1].next === -1 && lin.copies === 1, 'a fila sem loop');
}

// com o ffmpeg: a mesma música do jogo, byte a byte, em duas gravações (o OGG depende da versão do ffmpeg, então
// só se compara uma gravação com a outra)
const ff = G.findFfmpeg();
if (ff.error) console.log('jogo: sem o ffmpeg, a gravação do OGG não foi conferida');
else {
  const { score, res } = load(CASES[0]);
  const dirs = [1, 2].map((k) => fs.mkdtempSync(path.join(os.tmpdir(), `ferret-jogo${k}-`)));
  for (const d of dirs) G.exportGame(score, res.master.gainDb, path.join(d, 'camadas.tres'), ff.exe);
  const files = fs.readdirSync(dirs[0]).sort();
  check(files.join(' ') === fs.readdirSync(dirs[1]).sort().join(' '), 'as duas gravações têm arquivos diferentes');
  for (const f of files) check(fs.readFileSync(path.join(dirs[0], f)).equals(fs.readFileSync(path.join(dirs[1], f))), `${f} saiu diferente na segunda gravação`);
  check(files.filter((f) => f.endsWith('.ogg')).length === 4 && files.includes('ferret_musica.gd'), `a gravação: ${files.join(', ')}`);
  for (const d of dirs) fs.rmSync(d, { recursive: true, force: true });
}

if (fails) { console.log(`jogo: ${fails} de ${checks} conferências falharam`); process.exit(1); }
console.log(`jogo ok: ${checks} conferências${ff.error ? '' : ' (com o ffmpeg)'}`);
