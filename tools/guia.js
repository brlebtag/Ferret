#!/usr/bin/env node
/* Ferret — confere o guia (docs/guia/*.md) e o README:
   - cada bloco ```ferret é uma música inteira que o Ferret lê sem erro e sem aviso (nem os do --check). O que mostra um aviso ou
     um erro de propósito leva antes <!-- aviso: um pedaço do aviso --> ou <!-- erro: um pedaço do erro -->;
     um pedaço de código que não é a música inteira vai num bloco ```text;
   - a referência fala de todos os comandos, tipos de instrumento e opções que o leitor aceita;
   - os links para arquivos do projeto e para títulos (#âncora) existem;
   - a folha de atalhos da página (js/atalhos.js) tem toda tecla dos menus.
     node tools/guia.js */
'use strict';
const fs = require('fs');
const path = require('path');
const { F } = require('../cli/runtime');

const ROOT = path.join(__dirname, '..');
const GUIDE = path.join(ROOT, 'docs', 'guia');
const files = fs.readdirSync(GUIDE).filter((f) => f.endsWith('.md')).sort().map((f) => path.join(GUIDE, f))
  .concat([path.join(ROOT, 'README.md')]);
const problems = [];
const rel = (f) => path.relative(ROOT, f).replace(/\\/g, '/');

// a âncora que o GitHub dá a um título
const slug = (h) => h.trim().toLowerCase().replace(/[`*_]/g, '').replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s/g, '-');
const anchors = (text) => new Set([...text.matchAll(/^#{1,6}\s+(.+)$/gm)].map((m) => slug(m[1])));

let blocks = 0;
for (const file of files) {
  const text = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const lines = text.split('\n');

  // os blocos de código
  for (let i = 0; i < lines.length; i++) {
    if (lines[i] !== '```ferret') continue;
    const start = i + 1;
    let end = start;
    while (end < lines.length && lines[end] !== '```') end++;
    const code = lines.slice(start, end).join('\n');
    blocks++;
    const before = (lines[i - 1] || '').trim() || (lines[i - 2] || '').trim();
    const want = /^<!--\s*(aviso|erro):\s*(.+?)\s*-->$/.exec(before);
    const where = `${rel(file)}:${start}`;
    const msgs = [];
    let gotError = false;
    try {
      const score = F.lang.parse(code, 'exemplo.ferret');
      msgs.push(...score.warnings.map((w) => w.message));
      // e os avisos do som, como no --check
      const out = F.render.render(score, { loop: true, stems: true });
      msgs.push(...F.check.check(score, out).map((w) => w.message));
    } catch (e) {
      if (!(e instanceof F.lang.FerretError)) throw e;
      gotError = true;
      msgs.push(...(e.warnings || []).map((w) => w.message), e.message);
    }
    if (!want) {
      if (msgs.length) problems.push(`${where}: o exemplo ${gotError ? 'dá erro' : 'dá aviso'}:\n  ${msgs.join('\n  ')}\n  (se é de propósito, ponha <!-- aviso: … --> ou <!-- erro: … --> antes do bloco; se é um pedaço, use \`\`\`text)`);
    } else if (!msgs.some((m) => m.includes(want[2])) || (want[1] === 'erro') !== gotError) {
      problems.push(`${where}: o exemplo devia dar ${want[1]} "${want[2]}", e deu:\n  ${msgs.join('\n  ') || '(nada)'}`);
    }
    i = end;
  }

  // os links
  const own = anchors(text);
  for (const m of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    const href = m[1];
    if (/^[a-z]+:/i.test(href)) continue;
    const [p, hash] = href.split('#');
    const lineNo = text.slice(0, m.index).split('\n').length;
    if (p) {
      const target = path.join(path.dirname(file), decodeURIComponent(p));
      if (!fs.existsSync(target)) { problems.push(`${rel(file)}:${lineNo}: o link ${href} aponta para um arquivo que não existe`); continue; }
      if (hash && target.endsWith('.md') && !anchors(fs.readFileSync(target, 'utf8')).has(decodeURIComponent(hash))) problems.push(`${rel(file)}:${lineNo}: o título #${hash} não existe em ${p}`);
    } else if (hash && !own.has(decodeURIComponent(hash))) problems.push(`${rel(file)}:${lineNo}: o título #${hash} não existe neste arquivo`);
  }
}

// a referência completa: cada comando, tipo e opção aparece como `palavra` ou `palavra=`
const refFile = path.join(GUIDE, 'referencia.md');
const ref = fs.readFileSync(refFile, 'utf8');
const prose = ref.replace(/^```[^\n]*\n[\s\S]*?^```$/gm, ''); // sem os blocos de código, que desalinham as crases
const words = new Set([...prose.matchAll(/`([^`\n]+)`/g)].flatMap((m) => m[1].split(/\s+/)));
const need = [];
for (const c of ['song', 'inst', 'chords', 'pattern', 'section', 'arrange', 'play', 'note', 'ask', 'choose', 'lock', 'layer', 'sfx', 'stinger']) need.push([c, 'o comando']);
for (const w of F.lang.SFX_WAVES) need.push([w, 'a onda do sfx']);
for (const o of F.lang.SFX_OPTS) need.push([`${o}=`, 'a opção do sfx']);
for (const t of F.lang.INST_TYPES) need.push([t, 'o tipo de instrumento']);
for (const k in F.lang.INST_OPTS) for (const o of F.lang.INST_OPTS[k]) need.push([`${o}=`, `a opção de ${k === 'common' ? 'todos os instrumentos' : k}`]);
for (const o of ['tempo', 'key', 'meter', 'seed', 'target', 'room', 'swing', 'swing.step', 'loose', 'step', 'oct', 'vel', 'bars', 'gate', 'loop', 'done', 'answer', 'use', 'mode', 'follow', 'up']) need.push([`${o}=`, 'a opção']);
for (const w of ['euclid', 'x3', 'x?']) need.push([w, 'o passo']);
for (const g of ['hold', 'up', 'down', 'updown', 'root', 'walk', 'strum']) need.push([g, 'o gerador']);
for (const [w, what] of need) {
  if (![...words].some((x) => x === w || x.startsWith(w))) problems.push(`${rel(refFile)}: falta ${what} \`${w}\``);
}

const help = (/const HELP = `([\s\S]*?)`;/.exec(fs.readFileSync(path.join(ROOT, 'cli', 'ferret.js'), 'utf8')) || [])[1] || '';

// a Parte 2 do guia (os capítulos com "> **Parte 2 ·") fala de tudo o que a referência fala: cada comando, tipo e
// opção acima, e a primeira coluna de cada tabela da referência
const parte2 = files.filter((f) => fs.readFileSync(f, 'utf8').includes('> **Parte 2 ·'));
if (parte2.length >= 14) {
  const p2 = parte2.map((f) => fs.readFileSync(f, 'utf8').replace(/^```[^\n]*\n[\s\S]*?^```$/gm, (m) => m.replace(/^/gm, '`').replace(/$/gm, '`'))).join('\n');
  const p2words = new Set([...p2.matchAll(/`([^`\n]+)`/g)].flatMap((m) => m[1].split(/[\s,]+/)));
  const has = (w) => [...p2words].some((x) => x === w || x.startsWith(w)) || p2.includes('`' + w);
  const falta = new Set();
  for (const [w, what] of need) if (!has(w)) falta.add(`${what} \`${w}\``);
  for (const m of prose.matchAll(/^\| `([^`]+)`/gm)) for (const w of m[1].split(/\s+/)) if (w.length > 1 && !/^[a-z]+\.(wav|ferret|png|mid|ogg|mp3|tres|musicxml)$/.test(w) && !has(w)) falta.add(`\`${w}\``);
  for (const o of new Set(help.match(/--[a-z][a-z-]*/g) || [])) if (!has(o)) falta.add(`a opção da linha de comando \`${o}\``);
  if (falta.size) problems.push(`a Parte 2 do guia não fala de: ${[...falta].join(', ')}`);
}

// e cada opção da ajuda da linha de comando
for (const o of new Set(help.match(/--[a-z][a-z-]*/g) || [])) {
  if (!prose.includes('`' + o)) problems.push(`${rel(refFile)}: falta a opção da linha de comando \`${o}\``);
}

// a folha de atalhos da página (js/atalhos.js) tem toda tecla dos menus (js/app.js)
require('../js/atalhos.js');
const keyList = new Set(globalThis.Ferret.atalhos.groups.flatMap((g) => g.items.flatMap((it) => globalThis.Ferret.atalhos.list(it.k))));
const appText = fs.readFileSync(path.join(ROOT, 'js', 'app.js'), 'utf8');
for (const m of appText.matchAll(/\bkey: '([^']+)'/g)) {
  if (!keyList.has(m[1])) problems.push(`js/atalhos.js: falta o atalho ${m[1]}, que está num menu de js/app.js`);
}

// as imagens e os links "Tocar" (tools/figuras.js): cada bloco ```ferret tem o link com o código dele, e cada
// figura está em dia com o guia
const FIG = require('./figuras');
const built = FIG.build();
problems.push(...built.problems);
const stale = FIG.stale(built);
if (stale.length) problems.push(`as imagens ou os links "Tocar" estão fora de dia em ${stale.join(', ')}: rode npm run docs`);
const nImg = [...built.files.keys()].filter((f) => f.endsWith('.svg')).length;

if (problems.length) {
  console.error(`o guia tem ${problems.length} problema${problems.length > 1 ? 's' : ''}:\n` + problems.join('\n'));
  process.exitCode = 1;
} else console.log(`guia ok: ${blocks} exemplos (cada um com o link Tocar), ${nImg} imagens, ${files.length} arquivos`);
