#!/usr/bin/env node
/* Ferret — as imagens do guia e os links "Tocar", feitos a partir do próprio guia (docs/guia/*.md e o README):
   - depois de cada bloco ```ferret, um link [▶ Tocar na página](…#codigo=…&nome=…) que leva o código, comprimido,
     para a página publicada: ela abre o exemplo ao lado das suas músicas (js/musicas.js, parseLink);
   - cada imagem pedida por um comentário logo antes dela:
       <!-- figura: roll compassos=4 titulo="walk 1/4" -->      o piano roll do bloco ```ferret de cima, com as notas
       ![…](img/roll-walk.svg)                                  que o Ferret calcula, os compassos e os acordes
       <!-- figura: teclado notas="C4:1 E4:3 G4:5" de=C4 ate=B4 cor=maior meios=sim titulo="…" -->
       ![…](img/acorde-do.svg)                                  o teclado, com as notas marcadas
     No teclado, | separa vários teclados lado a lado (notas="C4 E4 G4 | C4 Eb4 G4", titulos="…|…", cores="maior|menor").
   As imagens são SVG escritos aqui, sem dependência, e sempre iguais byte a byte para o mesmo guia.
     node tools/figuras.js           grava as imagens e os links que mudaram (o npm run docs chama)
     node tools/figuras.js --check   só diz o que está fora de dia (o tools/guia.js usa o build daqui) */
'use strict';
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { F } = require('../cli/runtime');

const ROOT = path.join(__dirname, '..');
const GUIDE = path.join(ROOT, 'docs', 'guia');
const PAGE = 'https://brlebtag.github.io/Ferret/';
const TOCAR = '▶ Tocar na página';
const rel = (f) => path.relative(ROOT, f).replace(/\\/g, '/');

// ---------- o link ----------
const encodeLink = (code, name) => `${PAGE}#codigo=${zlib.deflateRawSync(Buffer.from(code, 'utf8'), { level: 9 }).toString('base64url')}&nome=${encodeURIComponent(name)}`;
// o código de um link (ou null, se não é um link do guia)
function decodeLink(url) {
  const m = /#codigo=([A-Za-z0-9_-]+)&nome=([^)&\s]*)$/.exec(url);
  if (!m) return null;
  try { return { code: zlib.inflateRawSync(Buffer.from(m[1], 'base64url')).toString('utf8'), name: decodeURIComponent(m[2]) }; } catch (e) { return null; }
}
const LINK_RE = /^\[▶ Tocar na página\]\((\S+)\)$/;

// ---------- o desenho ----------
const NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const BLACK = new Set([1, 3, 6, 8, 10]);
const FONT = 'font-family="system-ui, -apple-system, Segoe UI, sans-serif"';
const INK = '#1f2328', SOFT = '#656d76', LINE = '#d0d7de';
const COR = { maior: '#2f81f7', menor: '#bf3989', dim: '#9a6700', diminuto: '#9a6700', verde: '#1a7f37', laranja: '#bc4c00', roxo: '#8250df' };
const PALETA = ['#2f81f7', '#bf3989', '#1a7f37', '#bc4c00', '#8250df', '#0a7d8c'];
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const num = (x) => (Math.round(x * 10) / 10).toString();
function midiOf(n) {
  const m = /^([A-G])(#|b)?(-?\d)$/.exec(n);
  if (!m) throw new Error(`"${n}" não é uma nota (escreva como C4, Eb3, F#5)`);
  return NAMES.indexOf(m[1]) + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12 * (+m[3] + 1);
}
const texto = (x, y, t, { size = 13, cor = INK, anchor = 'start', peso = 400 } = {}) =>
  `<text x="${num(x)}" y="${num(y)}" font-size="${size}" fill="${cor}" text-anchor="${anchor}" font-weight="${peso}" ${FONT}>${esc(t)}</text>`;
const svgDoc = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${num(w)} ${num(h)}" width="${num(w)}" height="${num(h)}">\n<rect width="100%" height="100%" fill="#fff"/>\n${body}\n</svg>\n`;

// um teclado em (x0, y0); marks: Map midi → { label, cor }. Devolve o SVG, a largura e onde cada tecla branca fica
function teclado(x0, y0, lo, hi, marks, w, h) {
  const whites = [];
  for (let m = lo; m <= hi; m++) if (!BLACK.has(((m % 12) + 12) % 12)) whites.push(m);
  const xOf = new Map(whites.map((m, i) => [m, x0 + i * w]));
  let s = '';
  for (const m of whites) {
    const mk = marks.get(m);
    s += `<rect x="${num(xOf.get(m))}" y="${y0}" width="${w}" height="${h}" rx="3" fill="${mk ? mk.cor + '33' : '#fff'}" stroke="${INK}"/>`;
  }
  for (let m = lo; m <= hi; m++) {
    if (!BLACK.has(m % 12) || !xOf.has(m - 1)) continue;
    const mk = marks.get(m);
    s += `<rect x="${num(xOf.get(m - 1) + w * 0.7)}" y="${y0}" width="${num(w * 0.6)}" height="${num(h * 0.62)}" rx="2" fill="${mk ? mk.cor : INK}" stroke="${INK}"/>`;
  }
  const r = Math.min(10, w * 0.32);
  const centro = (m) => (BLACK.has(m % 12) ? [xOf.get(m - 1) + w, y0 + h * 0.62 - r - 4] : [xOf.get(m) + w / 2, y0 + h - r - 14]);
  for (const [m, mk] of marks) {
    if (m < lo || m > hi) continue;
    const [cx, cy] = centro(m);
    s += `<circle cx="${num(cx)}" cy="${num(cy)}" r="${num(r)}" fill="${mk.cor}"/>`;
    if (mk.label && r >= 7) s += texto(cx, cy + 4, mk.label, { size: mk.label.length > 2 ? 9 : 11, cor: '#fff', anchor: 'middle', peso: 600 });
  }
  return { svg: s, width: whites.length * w, centro };
}

// <!-- figura: teclado … -->
function figTeclado(p) {
  const grupos = (p.notas || '').split('|').map((g) => g.trim().split(/\s+/).filter(Boolean));
  if (!grupos[0].length) throw new Error('o teclado precisa de notas="C4 E4 G4"');
  const titulos = (p.titulos || '').split('|').map((t) => t.trim());
  const cores = (p.cores || p.cor || 'maior').split('|').map((c) => COR[c.trim()] || c.trim());
  const subs = (p.legendas || '').split('|').map((t) => t.trim());
  const cols = Math.min(grupos.length, +(p.colunas || grupos.length));
  // a faixa: a escrita, ou a das notas, de dó a si
  const all = grupos.flat().map((n) => midiOf(n.split(':')[0]));
  const lo = p.de ? midiOf(p.de) : Math.floor(Math.min(...all) / 12) * 12;
  const hi = p.ate ? midiOf(p.ate) : Math.floor(Math.max(...all) / 12) * 12 + 11;
  let whites = 0;
  for (let m = lo; m <= hi; m++) if (!BLACK.has(m % 12)) whites++;
  const w = +(p.tecla || (grupos.length === 1 ? 40 : Math.max(14, Math.min(30, Math.floor(860 / cols / whites)))));
  const h = Math.round(w * (grupos.length === 1 ? 3.5 : 4.2));
  const gap = 36, top = p.titulo ? 34 : 8;
  const kw = whites * w;
  const rowH = (titulos[0] ? 22 : 0) + h + (p.meios === 'sim' ? 46 : 0) + (subs[0] ? 24 : 6) + 12;
  let s = p.titulo ? texto(20, 22, p.titulo, { size: 14, peso: 600 }) : '';
  grupos.forEach((g, i) => {
    const x = 20 + (i % cols) * (kw + gap), y = top + Math.floor(i / cols) * rowH;
    const cor = cores[i] || cores[0];
    const marks = new Map(g.map((n) => { const [nota, label] = n.split(':'); return [midiOf(nota), { label: label ?? nota.replace(/-?\d$/, ''), cor }]; }));
    const yk = y + (titulos[i] ? 22 : 0);
    if (titulos[i]) s += texto(x, y + 14, titulos[i], { size: 14, peso: 700, cor: grupos.length > 1 ? cor : INK });
    const k = teclado(x, yk, lo, hi, marks, w, h);
    s += k.svg;
    let yb = yk + h;
    if (p.meios === 'sim') {
      const ms = [...marks.keys()].sort((a, b) => a - b);
      for (let j = 1; j < ms.length; j++) {
        const xa = k.centro(ms[j - 1])[0], xb = k.centro(ms[j])[0], yy = yb + 10 + (j % 2) * 0;
        s += `<path d="M${num(xa)} ${num(yy)} v8 H${num(xb)} v-8" fill="none" stroke="${SOFT}"/>`;
        s += texto((xa + xb) / 2, yy + 24, `${ms[j] - ms[j - 1]} meios tons`, { size: 12, cor: SOFT, anchor: 'middle' });
      }
      yb += 46;
    }
    if (subs[i]) s += texto(x, yb + 18, subs[i], { size: 12, cor: SOFT });
  });
  const rows = Math.ceil(grupos.length / cols);
  const width = Math.max(40 + cols * kw + (cols - 1) * gap, p.titulo ? 40 + p.titulo.length * 7.2 : 0);
  return svgDoc(width, top + rows * rowH, s);
}

// <!-- figura: roll … --> do bloco ```ferret de cima
function figRoll(p, code, file) {
  const score = F.lang.parse(code, file);
  const insts = p.insts ? p.insts.split(',') : null;
  const ordem = Object.keys(score.insts).filter((n) => !score.insts[n].drum && (!insts || insts.includes(n)));
  const de = +(p.de || 1) - 1, nb = +(p.compassos || score.bars.length - de);
  const startOf = (b) => (b < score.bars.length ? score.bars[b].start : score.totalWn);
  const bar0 = startOf(de), bar1 = startOf(de + nb);
  const evs = score.events.filter((e) => ordem.includes(e.inst) && e.midi != null && e.t >= bar0 - 1e-9 && e.t < bar1 - 1e-9);
  if (!evs.length) throw new Error('o piano roll não tem notas nesses compassos');
  let lo = Math.round(Math.min(...evs.map((e) => e.midi))) - 2, hi = Math.round(Math.max(...evs.map((e) => e.midi))) + 2;
  if (p.faixa) [lo, hi] = p.faixa.split('..').map(midiOf);
  const width = +(p.largura || 760), hNota = +(p.altura || Math.max(4, Math.min(8, Math.floor(220 / (hi - lo + 1)))));
  const L = 44, T = p.titulo ? 48 : 26, H = (hi - lo + 1) * hNota, W = width - L - 12;
  const xOf = (t) => L + ((t - bar0) / (bar1 - bar0)) * W;
  const yOf = (m) => T + (hi - m) * hNota;
  let s = p.titulo ? texto(L, 20, p.titulo, { size: 14, peso: 600 }) : '';
  for (let m = lo; m <= hi; m++) {
    if (BLACK.has(m % 12)) s += `<rect x="${L}" y="${num(yOf(m))}" width="${num(W)}" height="${hNota}" fill="#f3f4f6"/>`;
    if (m % 12 === 0) s += `<line x1="${L}" x2="${num(L + W)}" y1="${num(yOf(m) + hNota)}" y2="${num(yOf(m) + hNota)}" stroke="${LINE}"/>` + texto(L - 6, yOf(m) + hNota - 1, `C${m / 12 - 1}`, { size: 10, cor: SOFT, anchor: 'end' });
  }
  for (let b = de; b <= de + nb; b++) {
    const t = startOf(b), x = num(xOf(t));
    if (b < de + nb) {
      const t1 = startOf(b + 1);
      for (let q = 1; q < 4; q++) { const xq = num(xOf(t + ((t1 - t) * q) / 4)); s += `<line x1="${xq}" x2="${xq}" y1="${T}" y2="${num(T + H)}" stroke="#e5e8eb"/>`; }
    }
    s += `<line x1="${x}" x2="${x}" y1="${T - 6}" y2="${num(T + H)}" stroke="${b === de || b === de + nb ? INK : '#aab1b9'}"/>`;
    if (b < de + nb && score.bars[b].chord) s += texto(xOf(t) + 5, T - 8, score.bars[b].chord, { size: 12, peso: 700 });
  }
  const corDe = new Map(ordem.map((n, i) => [n, PALETA[i % PALETA.length]]));
  for (const e of evs) {
    const x = xOf(e.t), x2 = Math.min(xOf(e.t + e.dur), L + W);
    const op = 0.45 + 0.55 * Math.min(1, e.vel ?? 0.8);
    s += `<rect x="${num(x)}" y="${num(yOf(e.midi) + 0.5)}" width="${num(Math.max(2, x2 - x - 1))}" height="${hNota - 1}" rx="1.5" fill="${corDe.get(e.inst)}" fill-opacity="${op.toFixed(2)}"/>`;
  }
  let lx = L;
  const ly = T + H + 20, used = ordem.filter((n) => evs.some((e) => e.inst === n));
  if (used.length > 1) for (const n of used) {
    s += `<rect x="${num(lx)}" y="${ly - 9}" width="10" height="10" rx="2" fill="${corDe.get(n)}"/>` + texto(lx + 14, ly, `${n} (${score.insts[n].type})`, { size: 12, cor: SOFT });
    lx += 24 + 7.2 * (n.length + score.insts[n].type.length + 3);
  }
  return svgDoc(width, T + H + (used.length > 1 ? 30 : 12), s);
}

// as opções do comentário: tipo chave=valor chave="valor com espaço"
function parseFig(s) {
  const m = /^\s*(\S+)\s*(.*)$/.exec(s);
  const p = { tipo: m[1] };
  for (const o of m[2].matchAll(/([a-z]+)=(?:"([^"]*)"|(\S+))/g)) p[o[1]] = o[2] ?? o[3];
  return p;
}

// ---------- o guia inteiro ----------
// { files: Map caminho → texto que devia estar lá, problems: [] }. Não grava nada
function build() {
  const files = new Map(), problems = [];
  const docs = fs.readdirSync(GUIDE).filter((f) => f.endsWith('.md')).sort().map((f) => path.join(GUIDE, f)).concat([path.join(ROOT, 'README.md')]);
  for (const file of docs) {
    const lines = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n').split('\n');
    const stem = path.basename(file, '.md').toLowerCase();
    const out = [];
    let lastCode = null, n = 0;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      // um link solto (o de cada bloco é lido junto com ele, abaixo): é de um bloco que saiu, e sai também
      if (LINK_RE.test(line)) { if (out[out.length - 1] === '' && lines[i + 1] === '') i++; continue; }
      out.push(line);
      if (line === '```ferret') {
        let end = i + 1;
        while (end < lines.length && lines[end] !== '```') end++;
        const code = lines.slice(i + 1, end).join('\n') + '\n';
        out.push(...lines.slice(i + 1, end + 1));
        lastCode = code;
        n++;
        const url = encodeLink(code, `guia-${stem === 'readme' ? 'readme' : stem}-${n}`);
        // o link vem logo depois do bloco, com uma linha em branco antes e depois
        let j = end + 1;
        let old = null;
        if (lines[j] === '' && LINK_RE.test(lines[j + 1] || '')) { old = LINK_RE.exec(lines[j + 1])[1]; j += 2; }
        const dec = old && decodeLink(old);
        const keep = dec && dec.code === code && dec.name === `guia-${stem === 'readme' ? 'readme' : stem}-${n}`;
        out.push('', `[${TOCAR}](${keep ? old : url})`);
        if (lines[j] !== '' && j < lines.length) out.push('');
        i = j - 1;
        continue;
      }
      const fig = /^<!--\s*figura:\s*(.+?)\s*-->$/.exec(line);
      if (fig) {
        const img = /!\[[^\]]*\]\((img\/[^)\s]+\.svg)\)/.exec(lines[i + 1] || '');
        const where = `${rel(file)}:${i + 1}`;
        if (!img) { problems.push(`${where}: a figura precisa da imagem na linha de baixo: ![o que mostra](img/nome.svg)`); continue; }
        try {
          const p = parseFig(fig[1]);
          let svg;
          if (p.tipo === 'roll') {
            if (!lastCode) throw new Error('o piano roll desenha o bloco ```ferret de cima, e não tem nenhum antes');
            svg = figRoll(p, lastCode, where);
          } else if (p.tipo === 'teclado') svg = figTeclado(p);
          else throw new Error(`"${p.tipo}" não é uma figura (são: roll, teclado)`);
          const dest = path.join(path.dirname(file), img[1]);
          if (files.has(dest)) problems.push(`${where}: a imagem ${img[1]} já é feita por outra figura`);
          files.set(dest, svg);
        } catch (e) {
          if (e instanceof F.lang.FerretError) problems.push(`${where}: o bloco de cima dá erro: ${e.message}`);
          else problems.push(`${where}: ${e.message}`);
        }
      }
    }
    files.set(file, out.join('\n'));
  }
  return { files, problems };
}

// o que está fora de dia: [caminho relativo]
function stale(built) {
  const out = [];
  for (const [f, text] of built.files) {
    let now = null;
    try { now = fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n'); } catch (e) { now = null; }
    if (now !== text) out.push(rel(f));
  }
  return out;
}

module.exports = { build, stale, encodeLink, decodeLink, LINK_RE };

if (require.main === module) {
  const check = process.argv.includes('--check');
  const b = build();
  for (const p of b.problems) console.error(p);
  const st = stale(b);
  if (check) {
    if (st.length) console.error(`fora de dia (rode npm run docs): ${st.join(', ')}`);
    else if (!b.problems.length) console.log('figuras ok');
    process.exit(st.length || b.problems.length ? 1 : 0);
  }
  for (const f of st) {
    const abs = path.join(ROOT, f);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, b.files.get(abs));
    console.log(`gravei ${f}`);
  }
  if (!st.length) console.log('figuras: nada mudou');
  process.exit(b.problems.length ? 1 : 0);
}
