/* Ferret — as músicas guardadas no navegador, sem o navegador (js/musicas.js e js/zip.js): o guardado de antes vira
   a primeira da lista, os nomes novos (musica2.ferret), o nome digitado, o aviso quando não coube e o .zip de
   todas, lido de volta. Roda no npm test. */
'use strict';
const path = require('path');
require(path.join(__dirname, '..', 'js', 'musicas.js'));
require(path.join(__dirname, '..', 'js', 'zip.js'));
const F = globalThis.Ferret, M = F.musicas;

let ok = 0;
const problems = [];
function check(what, cond, detail = '') { if (cond) ok++; else problems.push(`${what}${detail ? `: ${detail}` : ''}`); }
// o localStorage de mentira; full: a partir de quantos caracteres ele não guarda mais
function fakeStore(init = {}, full = Infinity) {
  const m = new Map(Object.entries(init));
  return { m, get: (k) => (m.has(k) ? m.get(k) : null), set: (k, v) => { if (String(v).length > full) return false; m.set(k, String(v)); return true; } };
}
const EX = [{ name: 'floresta', text: 'song tempo=84\n' }, { name: 'castelo', text: 'song tempo=60\n' }];

// 1. sem nada guardado: o primeiro exemplo
{
  const r = M.load(fakeStore(), EX);
  check('sem nada guardado, abre o primeiro exemplo', r.current === 'floresta.ferret' && r.files.get('floresta.ferret') === EX[0].text && r.files.size === 1, JSON.stringify([...r.files.keys()]));
}
// 2. o guardado de antes (uma música só) vira a primeira da lista, com o nome dela
{
  const r = M.load(fakeStore({ 'ferret.code': 'song tempo=120\n# minha\n', 'ferret.example': 'tema' }), EX);
  check('a música guardada antes vira a primeira da lista', r.migrated && r.current === 'tema.ferret' && r.files.get('tema.ferret') === 'song tempo=120\n# minha\n' && r.files.size === 1, JSON.stringify([...r.files]));
  const s = M.load(fakeStore({ 'ferret.code': 'x\n' }), EX);
  check('sem o nome guardado, ela vira musica.ferret', s.current === 'musica.ferret', s.current);
  const v = M.load(fakeStore({ 'ferret.code': '  \n' }), EX);
  check('um código vazio não vira música: abre o exemplo', v.current === 'floresta.ferret' && !v.migrated, v.current);
}
// 3. a lista guardada: volta igual, e a aberta também; uma aberta que sumiu dá a primeira em ordem alfabética
{
  const st = fakeStore();
  const files = new Map([['zeta.ferret', 'z'], ['alfa.ferret', 'a'], ['meio.ferret', 'm']]);
  check('a lista grava', M.save(st, files, 'meio.ferret'));
  const r = M.load(st, EX);
  check('a lista volta igual', JSON.stringify([...r.files]) === JSON.stringify([...files]) && r.current === 'meio.ferret');
  st.set('ferret.current', 'sumiu.ferret');
  check('a aberta que sumiu dá a primeira da lista', M.load(st, EX).current === 'alfa.ferret', M.load(st, EX).current);
  check('a lista guardada vale mais que a de antes', M.load(fakeStore({ 'ferret.files': JSON.stringify({ a: 'x' }), 'ferret.code': 'velho' }), EX).current === 'a.ferret');
  check('a ordem alfabética', M.sorted(files).join() === 'alfa.ferret,meio.ferret,zeta.ferret', M.sorted(files).join());
  const bad = M.load(fakeStore({ 'ferret.files': '{quebrado', 'ferret.code': 'velho' }), EX);
  check('a lista quebrada não derruba a página: vale a de antes', bad.current === 'musica.ferret' && bad.files.get('musica.ferret') === 'velho', bad.current);
}
// 4. os nomes novos e o nome digitado
{
  const files = new Map([['musica.ferret', ''], ['musica2.ferret', ''], ['tema.ferret', '']]);
  check('Novo: musica3.ferret', M.uniqueName(files) === 'musica3.ferret', M.uniqueName(files));
  check('um nome livre fica como está', M.uniqueName(files, 'chefe') === 'chefe.ferret');
  check('tema já existe: tema2.ferret', M.uniqueName(files, 'tema.ferret') === 'tema2.ferret');
  check('o nome digitado ganha o .ferret', M.cleanName('  chefe ').name === 'chefe.ferret');
  check('o nome com .ferret fica como está', M.cleanName('chefe.ferret').name === 'chefe.ferret');
  check('o nome vazio não vale', !!M.cleanName('   ').error);
  check('a barra não vale', !!M.cleanName('a/b').error);
  check('o ponto no começo não vale', !!M.cleanName('.oculto').error);
}
// 5. não coube: o save diz que não
{
  const st = fakeStore({}, 20);
  check('quando não coube, o save diz que não', M.save(st, new Map([['grande.ferret', 'x'.repeat(100)]]), 'grande.ferret') === false);
}

// 6. o .zip de todas, lido de volta: os nomes, o texto e o crc de cada uma
async function zipBack() {
  const enc = new TextEncoder(), dec = new TextDecoder();
  const list = [['floresta.ferret', 'song tempo=84\n'], ['ação.ferret', 'song key=Dm\n# acentos: é, ç\n']];
  const blob = F.zip(list.map(([name, text]) => ({ name, data: enc.encode(text) })));
  const u8 = new Uint8Array(await blob.arrayBuffer()), dv = new DataView(u8.buffer);
  const endAt = u8.length - 22;
  check('o .zip termina no índice', dv.getUint32(endAt, true) === 0x06054b50);
  const n = dv.getUint16(endAt + 10, true);
  let p = dv.getUint32(endAt + 16, true);
  const got = [];
  for (let k = 0; k < n; k++) {
    if (dv.getUint32(p, true) !== 0x02014b50) { check('o índice do .zip', false, `entrada ${k}`); return; }
    const crc = dv.getUint32(p + 16, true), size = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), at = dv.getUint32(p + 42, true);
    const name = dec.decode(u8.subarray(p + 46, p + 46 + nl));
    const data = u8.subarray(at + 30 + dv.getUint16(at + 26, true), at + 30 + dv.getUint16(at + 26, true) + size);
    got.push([name, dec.decode(data)]);
    check(`o crc de ${name}`, F.zip.crc32(data) === crc);
    p += 46 + nl;
  }
  check('o .zip tem cada música, com o nome e o texto', JSON.stringify(got) === JSON.stringify(list), JSON.stringify(got));
}

zipBack().then(() => {
  if (problems.length) {
    for (const p of problems) console.log(`FALHOU ${p}`);
    console.log(`musicas: ${problems.length} falharam, ${ok} ok`);
    process.exitCode = 1;
  } else console.log(`musicas ok: ${ok} conferências`);
});
