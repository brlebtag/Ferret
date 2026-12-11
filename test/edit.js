#!/usr/bin/env node
/* Ferret — confere as trocas de texto do estúdio (js/edit.js): cada gesto troca só o pedaço que mudou, com os
   espaços, os | dos compassos, o comentário e o lock no lugar; o fixar em pattern soa igual; o só aqui toca a
   cópia só na seção escolhida. Roda no npm test. */
'use strict';
const fs = require('fs');
const path = require('path');
const { F } = require('../cli/runtime');
const E = F.edit, T = F.theory;

const problems = [];
let count = 0;
function same(got, want, what) {
  count++;
  const g = JSON.stringify(got), w = JSON.stringify(want);
  if (g !== w) problems.push(`${what}\n    veio:     ${g}\n    esperado: ${w}`);
}

// ---------- os passos de uma linha de pattern ----------
const line = '  sino : 5 - 4 3 | 6 - 5 .  vel=0.5   # o tema lock';
same(E.steps(line).steps.map((x) => x.w), ['5', '-', '4', '3', '6', '-', '5', '.'], 'steps: os passos, sem | e opções');
same(E.setSteps(line, ['5', '-', '4', '7#\'', '6', '-', '5', '.']), '  sino : 5 - 4 7#\' | 6 - 5 .  vel=0.5   # o tema lock', 'setSteps: troca só a palavra que mudou');
same(E.setSteps('  sino : 5 . | 6 .  # c', ['5', '.', '6', '.', '1', '.']), '  sino : 5 . | 6 . 1 .  # c', 'setSteps: os de sobra vão depois do último passo');
same(E.addBar('  sino : 5 - | 6 - vel=0.4', 2), '  sino : 5 - | 6 - | . . vel=0.4', 'addBar: com | quando a linha separa os compassos');
same(E.addBar('  bumbo : x . x .', 4), '  bumbo : x . x . . . . .', 'addBar: sem |, só as pausas');
same(E.addBar('  sino: 5 - |', 2), '  sino: 5 - | . .', 'addBar: depois de um | no fim, sem outro |');

// ---------- as notas numa lista de passos ----------
const st = ['5', '-', '-', '.', '3', '-', '.', '.'];
same(E.spans(st), [{ i: 0, len: 3, tok: '5' }, { i: 4, len: 2, tok: '3' }], 'spans: as notas e a duração');
same(E.placeNote(st, 7, '1'), ['5', '-', '-', '.', '3', '-', '.', '1'], 'placeNote: numa casa vazia');
same(E.placeNote(st, 0, '6'), ['6', '-', '-', '.', '3', '-', '.', '.'], 'placeNote: em cima de uma nota fica com a duração dela');
same(E.placeNote(st, 1, '2'), ['5', '2', '-', '.', '3', '-', '.', '.'], 'placeNote: no meio de uma nota, a de antes acaba ali');
same(E.placeNote(['.', '-', '-'], 0, '1'), ['1', '.', '.'], 'placeNote: numa casa vazia, os - que vêm depois não seguram a nota nova');
same(E.deleteNote(st, 2), ['.', '.', '.', '.', '3', '-', '.', '.'], 'deleteNote: apaga a nota inteira, de qualquer passo dela');
same(E.setLength(st, 0, 5), ['5', '-', '-', '-', '-', '.', '.', '.'], 'setLength: cobre o que está no caminho, e os - de sobra viram pausa');
same(E.setLength(st, 4, 1), ['5', '-', '-', '.', '3', '.', '.', '.'], 'setLength: encurta');
same(E.setLength(st, 4, 9), ['5', '-', '-', '.', '3', '-', '-', '-'], 'setLength: para no fim da linha');
same(['.', 'x', 'X'].map(E.cycleDrum), ['x', 'X', '.'], 'cycleDrum: . x X');

// ---------- graus: de nota para grau e de volta, em vários tons ----------
for (const k of ['Dm', 'C', 'F#m', 'Bb', 'Ebm', 'A']) {
  const key = T.parseKey(k);
  for (const oct of [2, 4, 5]) {
    let bad = null;
    for (let m = 24; m <= 100; m++) {
      const tok = E.degreeToken(key, m, oct);
      if (E.tokenMidi(key, tok, oct) !== m) { bad = `${m} -> ${tok} -> ${E.tokenMidi(key, tok, oct)}`; break; }
    }
    same(bad, null, `degreeToken e tokenMidi voltam à mesma nota (${k}, oct=${oct})`);
  }
}
same(['D4', 'F4', 'C#5', 'A3', 'D5'].map((n) => E.degreeToken(T.parseKey('Dm'), T.parseNoteName(n), 4)), ['1', '3', '7#', '5,', "1'"], 'degreeToken: ré menor');
same(E.usesNames(['A4', '-', 'C5']), true, 'usesNames: com nomes');
same(E.usesNames(['5', 'A4']), false, 'usesNames: com graus');

// ---------- acordes ----------
const ch = 'chords verso : i - VI | III VII   # c';
same(E.chordEntries(ch).map((x) => x.w), ['i', '-', 'VI', 'III', 'VII'], 'chordEntries: o - conta como um acorde');
same(E.setChord(ch, 1, 'iv'), 'chords verso : i iv VI | III VII   # c', 'setChord: troca o -');
same(E.setChord('chords x: Dm Bb', 1, 'F'), 'chords x: Dm F', 'setChord: com o nome grudado nos dois-pontos');
same(E.commonChords(T.parseKey('Dm')).own.length, 7, 'commonChords: sete acordes no tom');

// ---------- arrange ----------
same(E.arrangeLine('arrange intro a b loop=a lock  # ordem', ['a', 'intro', 'b'], 'b'), 'arrange a intro b loop=b lock  # ordem', 'arrangeLine: o lock e o comentário ficam');
same(E.arrangeLine('arrange a b loop=a', ['a', 'b'], null), 'arrange a b', 'arrangeLine: sem loop');

// ---------- gerador ----------
same(E.setGenWords('  harpa : arp up 1/8 vel=0.4..0.7 # c', ['arp', 'down', '1/16']), '  harpa : arp down 1/16 vel=0.4..0.7 # c', 'setGenWords: as opções ficam');
same(E.setGenWords('  pad: chord hold oct=3', ['chord', '1/4']), '  pad: chord 1/4 oct=3', 'setGenWords: nome grudado');

// ---------- linhas novas no fim ----------
same(E.appendBlock('a\nb', ['x', '  y']), 'a\nb\n\nx\n  y\n', 'appendBlock: uma linha vazia antes');
same(E.appendBlock('a\n\n', ['x']), 'a\n\nx\n', 'appendBlock: sem linha vazia a mais');

// ---------- fixar em pattern: o texto guardado, e o mesmo som ----------
const dir = path.join(__dirname, 'casos', 'diff');
const before = fs.readFileSync(path.join(dir, 'fixar_antes.ferret'), 'utf8');
let fixed = before;
for (const ln of [11, 12, 13]) fixed = E.fixGenerator(fixed, ln, 'a').text;
same(fixed, fs.readFileSync(path.join(dir, 'fixar_depois.ferret'), 'utf8'), 'fixGenerator: dá o fixar_depois.ferret guardado');
const evs = (t) => F.lang.parse(t).events.map((e) => [e.inst, +e.t.toFixed(9), +e.dur.toFixed(9), e.midi, +e.vel.toFixed(9)]).sort();
same(evs(fixed), evs(before), 'fixGenerator: as mesmas notas, com a mesma duração e a mesma força');
same(F.lang.parse(fixed).warnings.length, 0, 'fixGenerator: sem aviso');
same(E.fixGenerator(before, 2, 'a').error, 'a linha 2 não é um gerador da seção a', 'fixGenerator: só numa linha de gerador');
// dois acordes num compasso (IV,V): o arpejo fixa as mesmas notas; o hold, que troca no meio, pede um passo
const split = 'song tempo=90 key=C\nchords c : I IV,V\ninst piano keys\nsection a bars=2 chords=c\n  piano : chord hold\n  piano : arp up 1/8\narrange a\n';
const splitFixed = E.fixGenerator(split, 6, 'a').text;
same(evs(splitFixed), evs(split), 'fixGenerator: o arpejo num compasso de dois acordes dá as mesmas notas');
same(/chord 1\/2/.test(E.fixGenerator(split, 5, 'a').error || ''), true, 'fixGenerator: o hold num compasso de dois acordes pede chord 1/2');
// com o balanço e o tempo solto (no song e no gerador), as notas continuam no mesmo lugar depois de fixar
const swung = `song tempo=90 key=Am swing=0.6 loose=5ms
inst baixo bass
inst harpa pluck
chords c : i VI
section a bars=2 chords=c
  baixo : root 1/8 swing=0.66 loose=9ms
  harpa : arp up 1/16
arrange a
`;
let swFixed = E.fixGenerator(swung, 6, 'a').text;
swFixed = E.fixGenerator(swFixed, 7, 'a').text;
same(evs(swFixed), evs(swung), 'fixGenerator: com swing= e loose=, as mesmas notas no mesmo lugar');
// o ritmo (com o - que segura), o walk e uma seção com outro tom e outro andamento (0.13.0): as mesmas notas
const forma = `song tempo=120 key=D mode=dorian
inst baixo bass
inst piano keys
inst violao pluck
chords jazz : ii7 V13 Imaj7 VI7b9
section a bars=2 chords=jazz
  baixo : walk 1/4
section b bars=4 chords=jazz key=E tempo=96>72
  piano : chord x . . x - . x . | . . x . . x - -
  baixo : root x . . x . . x .
  violao : strum 1/4
arrange a b
`;
let fmFixed = E.fixGenerator(forma, 7, 'a').text;
fmFixed = E.fixGenerator(fmFixed, 9, 'b').text;
fmFixed = E.fixGenerator(fmFixed, 10, 'b').text;
same(evs(fmFixed), evs(forma), 'fixGenerator: o walk e o ritmo, também com key= e tempo= na seção, dão as mesmas notas');
same(E.fixGenerator(forma, 11, 'b').error, 'o strum não vira pattern: o pattern não tem o dedilhado. Use chord no lugar dele, e fixe', 'fixGenerator: o strum não vira pattern');
// com uma opção do timbre que muda na seção, a curva continua: numa linha só dela, logo depois do play
const curva = `song tempo=100 key=C
inst baixo bass
chords c : I IV
section a bars=2 chords=c
  baixo : root 1/4 cut=300>3000 vel=0.7
arrange a
`;
const cvFixed = E.fixGenerator(curva, 5, 'a').text;
same(cvFixed.split('\n')[5],'  baixo : cut=300>3000', 'fixGenerator: a curva do timbre fica numa linha da seção');
const evo = (t) => F.lang.parse(t).events.map((e) => [+e.t.toFixed(9), e.midi, +e.vel.toFixed(9), JSON.stringify(e.o), JSON.stringify(e.ramp)]).sort();
same(evo(cvFixed), evo(curva), 'fixGenerator: com a curva, o mesmo som');

// ---------- só aqui: a cópia toca só na seção escolhida ----------
const song = `song tempo=100 key=C
inst sino bell
pattern tema step=1/8 oct=5 lock
  sino : 1 3 5 3 1 3 5 - # o tema
section a bars=1
  play tema
section b bars=1
  play tema
arrange a b
`;
same(E.playsOf(F.lang.parse(song), 'tema').map((p) => `${p.section}:${p.line}`), ['a:6', 'b:8'], 'playsOf: onde o pattern toca');
const here = E.onlyHere(song, 'tema', 8);
same(here.name, 'tema2', 'onlyHere: o nome da cópia');
same(here.text.split('\n').slice(-3), ['pattern tema2 step=1/8 oct=5', '  sino : 1 3 5 3 1 3 5 - # o tema', ''], 'onlyHere: a cópia no fim, sem o lock');
same(here.text.split('\n')[7], '  play tema2', 'onlyHere: o play da seção b toca a cópia');
same(evs(here.text), evs(song), 'onlyHere: o som é o mesmo (a força é fixa)');

// ---------- gate= no pattern ----------
const g = F.lang.parse('song tempo=120\ninst s pluck\npattern p step=1/4 gate=0.5\n  s : 1 - 3 .\nsection a bars=1\n  play p\narrange a\n');
same(g.events.map((e) => +e.dur.toFixed(6)), [0.25, 0.125], 'gate=: metade da duração escrita');

if (problems.length) {
  console.log(`edit: ${problems.length} de ${count} falharam:\n  ${problems.join('\n  ')}`);
  process.exitCode = 1;
} else console.log(`edit ok: ${count} conferências`);
