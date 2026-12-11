#!/usr/bin/env node
/* Ferret — o som "de fora" dos casos com sound=musescore. O teste não chama o MuseScore, e o git não leva o som
   dos Muse Sounds (a licença deles não deixa distribuir o som de um instrumento sozinho). Para cada parte com
   sound=musescore de um caso, este script grava caso.musescore/parte.wav e parte.json como o MuseScore gravaria
   (48 kHz, 16 bits, o pico em -1 dBFS, sem o silêncio do fim), mas com o som do próprio Ferret: a parte sozinha,
   com o timbre do inst. O teste confere a mistura (o nível, o vol=, o pan=, a sala, o loop, os canais), e não o
   som do MuseScore.
   Rode quando a partitura de uma parte muda (o teste avisa "não há o som desta versão da parte"):
     node test/som-de-fora.js                       todos os casos de test/casos/
     node test/som-de-fora.js test/casos/x.ferret   só esse
*/
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { F } = require('../cli/runtime');

const md5 = (b) => crypto.createHash('md5').update(b).digest('hex');
const CASOS = path.join(__dirname, 'casos');
const files = process.argv.slice(2).length ? process.argv.slice(2)
  : fs.readdirSync(CASOS).filter((f) => f.endsWith('.ferret')).map((f) => path.join(CASOS, f));

let n = 0;
for (const file of files) {
  const text = fs.readFileSync(file, 'utf8');
  if (!/\bsound\s*=\s*musescore\b/.test(text)) continue;
  const score = F.lang.parse(text, path.basename(file));
  const dir = path.join(path.dirname(file), `${path.basename(file, '.ferret')}.musescore`);
  for (const name of F.musescore.parts(score)) {
    const xml = F.musescore.partScore(score, name);
    const out = F.render.render(F.musescore.only(score, name), { loop: false });
    // como o MuseScore: o pico em -1 dBFS, e sem o silêncio do fim
    let peak = 0, end = 0;
    for (let i = 0; i < out.L.length; i++) peak = Math.max(peak, Math.abs(out.L[i]), Math.abs(out.R[i]));
    const g = peak > 0 ? Math.pow(10, -1 / 20) / peak : 1;
    for (let i = 0; i < out.L.length; i++) if (Math.abs(out.L[i] * g) >= 1 / 32767 || Math.abs(out.R[i] * g) >= 1 / 32767) end = i + 1;
    const L = new Float32Array(end), R = new Float32Array(end);
    for (let i = 0; i < end; i++) { L[i] = out.L[i] * g; R[i] = out.R[i] * g; }
    const wav = F.fx.encodeWav(L, R, F.musescore.SR);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, `${name}.wav`), wav);
    const meta = { parte: name, partitura: md5(xml), som: md5(wav), musescore: 'nenhum: o som do Ferret, para o teste (test/som-de-fora.js)', museSounds: true, ganho: Number((20 * Math.log10(g)).toFixed(2)) };
    fs.writeFileSync(path.join(dir, `${name}.json`), JSON.stringify(meta, null, 2) + '\n');
    console.log(`${path.relative(process.cwd(), path.join(dir, name + '.wav')).split(path.sep).join('/')}: ${(end / F.musescore.SR).toFixed(1)} s`);
    n++;
  }
}
if (!n) console.log('nenhuma parte com sound=musescore');
