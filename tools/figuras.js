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
     A nota entre as notas leva os centésimos (F4+50): ela fica num losango acima, entre as duas teclas.
       <!-- figura: grade compassos=1 passo=1/16 -->            a grade dos passos do bloco de cima, um instrumento por linha
                                                                (com meter= ou beats=, a conta segue os grupos: 1 2 1 2 1 2 3)
       <!-- figura: onda timbres="sine|saw|pluck" nota=A3 -->   a forma da onda e os harmônicos de cada timbre (uma nota, sem sala)
       <!-- figura: envelope timbres="pluck|pad" segundos=3 --> o volume de uma nota ao longo do tempo (dura=2: a nota
                                                                acaba em 2 s, e a saída aparece; a bateria também vale)
       <!-- figura: circulo destaque="C G F" -->                 o círculo das quintas
       <!-- figura: pauta notas="C4 D4 E4" clave=sol legendas="dó ré mi" acorde=sim -->   a pauta, com as notas
       <!-- figura: pauta notas="C4/4 D4/8 E4/8 | r/2" compasso=4/4 armadura=2b -->       com as figuras, a pausa e o compasso
       <!-- figura: folha partes="notas,espectro" numeros=sim -->  a folha de conferência do bloco de cima, só com as partes
                                                                pedidas (a imagem dela, em PNG, dentro do SVG)
       <!-- figura: pagina -->                                  as partes da tela da página, com rótulos
     No roll, a nota que se curva (3b>3) desenha o caminho.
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
  const m = /^([A-G])(#|b)?(-?\d)([+-]\d+)?$/.exec(n);
  if (!m) throw new Error(`"${n}" não é uma nota (escreva como C4, Eb3, F#5; com centésimos, Eb4+50)`);
  return NAMES.indexOf(m[1]) + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12 * (+m[3] + 1) + (m[4] ? +m[4] / 100 : 0);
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
    if (m !== Math.round(m)) {
      // a nota entre as notas: o losango em cima do teclado, no meio do caminho entre as duas teclas, e um fio até lá
      const a = Math.floor(m), b = a + 1, fr = m - a;
      const xa = BLACK.has(a % 12) ? xOf.get(a - 1) + w : xOf.get(a) + w / 2, xb = BLACK.has(b % 12) ? xOf.get(b - 1) + w : xOf.get(b) + w / 2;
      const cx = xa + (xb - xa) * fr, cy = y0 - r - 6;
      s += `<line x1="${num(cx)}" x2="${num(cx)}" y1="${num(cy + r)}" y2="${y0}" stroke="${mk.cor}" stroke-dasharray="2 2"/>`;
      s += `<path d="M${num(cx)} ${num(cy - r - 2)} L${num(cx + r + 2)} ${num(cy)} L${num(cx)} ${num(cy + r + 2)} L${num(cx - r - 2)} ${num(cy)} Z" fill="${mk.cor}"/>`;
      if (mk.label && r >= 7) s += texto(cx, cy + 4, mk.label, { size: mk.label.length > 2 ? 9 : 11, cor: '#fff', anchor: 'middle', peso: 600 });
      continue;
    }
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
  const entre = all.some((m) => m !== Math.round(m)) ? 30 : 0;
  let whites = 0;
  for (let m = lo; m <= hi; m++) if (!BLACK.has(m % 12)) whites++;
  const w = +(p.tecla || (grupos.length === 1 ? 40 : Math.max(14, Math.min(30, Math.floor(860 / cols / whites)))));
  const h = Math.round(w * (grupos.length === 1 ? 3.5 : 4.2));
  const gap = 36, top = (p.titulo ? 34 : 8) + entre;
  const kw = whites * w;
  const rowH = (titulos[0] ? 22 : 0) + h + (p.meios === 'sim' ? 46 : 0) + (subs[0] ? 24 : 6) + 12;
  let s = p.titulo ? texto(20, 22, p.titulo, { size: 14, peso: 600 }) : '';
  grupos.forEach((g, i) => {
    const x = 20 + (i % cols) * (kw + gap), y = top + Math.floor(i / cols) * (rowH + entre);
    const cor = cores[i] || cores[0];
    const marks = new Map(g.map((n) => { const [nota, label] = n.split(':'); return [midiOf(nota), { label: label ?? nota.replace(/-?\d([+-]\d+)?$/, ''), cor }]; }));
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
        s += texto((xa + xb) / 2, yy + 24, `${ms[j] - ms[j - 1]} ${ms[j] - ms[j - 1] === 1 ? "meio tom" : "meios tons"}`, { size: 12, cor: SOFT, anchor: 'middle' });
      }
      yb += 46;
    }
    if (subs[i]) s += texto(x, yb + 18, subs[i], { size: 12, cor: SOFT });
  });
  const rows = Math.ceil(grupos.length / cols);
  const width = Math.max(40 + cols * kw + (cols - 1) * gap, p.titulo ? 40 + p.titulo.length * 7.2 : 0);
  return svgDoc(width, top + rows * rowH + (rows - 1) * entre, s);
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
  const alturas = evs.flatMap((e) => [e.midi].concat(e.path || []));
  let lo = Math.round(Math.min(...alturas)) - 2, hi = Math.round(Math.max(...alturas)) + 2;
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
    if (e.path && e.path.length) {
      // o caminho (e.path são as notas de chegada): cada passo começa no seu pedaço da nota e chega no tempo do
      // bend= (em segundos; sem ele, num quarto do pedaço), e segura até o próximo. A nota de saída fica clarinha
      const pts = [e.midi].concat(e.path), n = pts.length - 1, seg = (x2 - x) / n, yc = (m) => yOf(m) + hNota / 2;
      const ramp = e.bend ? Math.min(seg, xOf(e.t + (e.bend * score.song.tempo) / 240) - x) : seg / 4;
      let d = `M${num(x + 1)} ${num(yc(pts[0]))}`;
      for (let k = 1; k <= n; k++) d += ` L${num(x + (k - 1) * seg + Math.max(3, ramp))} ${num(yc(pts[k]))} L${num(Math.max(x + 4, x + k * seg - 1))} ${num(yc(pts[k]))}`;
      s += `<rect x="${num(x)}" y="${num(yOf(e.midi) + 0.5)}" width="${num(Math.max(2, x2 - x - 1))}" height="${hNota - 1}" rx="1.5" fill="${corDe.get(e.inst)}" fill-opacity="0.15"/>`;
      s += `<path d="${d}" fill="none" stroke="${corDe.get(e.inst)}" stroke-opacity="${op.toFixed(2)}" stroke-width="${Math.max(2, hNota - 3)}" stroke-linejoin="round" stroke-linecap="round"/>`;
      continue;
    }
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

// o som de uma nota só, de um timbre, sem a sala: { sr, x (o canal esquerdo), f0 }
function umaNota(timbre, nota, dur, dura) {
  const [tipo, ...opts] = timbre.trim().split(/\s+/);
  const n = nota || 'A3', bars = Math.max(1, Math.ceil((dur || 1) / 4));
  // (tempo=60: um compasso de 4/4 dura 4 s, e cada semicolcheia, 0,25 s. Com dura=, a nota soa esse tanto, e o
  // resto do tempo é pausa, para a figura mostrar a saída do som; sem dura=, a nota segura o compasso inteiro)
  const linha = (nt) => {
    if (dura === undefined) return nt;
    const k = Math.max(1, Math.round(dura * 4)), passos = [nt].concat(Array(k - 1).fill('-'), Array(Math.max(0, bars * 16 - k)).fill('.'));
    return passos.join(' ') + ' step=1/16';
  };
  const srcDe = (nt) => `song tempo=60 key=C\ninst t ${tipo} reverb=0 ${opts.join(' ')}\npattern p${dura === undefined ? ' step=1/1' : ''}\n  t : ${linha(nt)}\nsection a bars=${bars}\n  play p\narrange a\n`;
  let score;
  // a bateria não tem nota: ela toca com x
  try { score = F.lang.parse(srcDe(n), 'figura.ferret'); } catch (e) { score = F.lang.parse(srcDe('x'), 'figura.ferret'); }
  const out = F.render.render(score, {});
  return { sr: out.sr, x: out.L, f0: 440 * 2 ** ((midiOf(n) - 69) / 12) };
}
// quanto do som há na frequência f (Goertzel), entre a e b
function energia(x, a, b, f, sr) {
  const w = (2 * Math.PI * f) / sr, c = 2 * Math.cos(w);
  let s1 = 0, s2 = 0;
  for (let i = a; i < b; i++) { const hann = 0.5 - 0.5 * Math.cos((2 * Math.PI * (i - a)) / (b - a)); const s0 = x[i] * hann + c * s1 - s2; s2 = s1; s1 = s0; }
  return Math.sqrt(Math.max(0, s1 * s1 + s2 * s2 - c * s1 * s2));
}

// <!-- figura: onda timbres="sine|saw|pluck" nota=A3 titulos="…|…" --> a forma da onda e os harmônicos de cada timbre
function figOnda(p) {
  const ts = (p.timbres || p.timbre || 'sine').split('|').map((t) => t.trim());
  const titulos = (p.titulos || '').split('|').map((t) => t.trim());
  const nh = +(p.harmonicos || 12);
  const top = p.titulo ? 34 : 8, rowH = 134, W1 = 300, W2 = 330;
  let s = p.titulo ? texto(20, 22, p.titulo, { size: 14, peso: 600 }) : '';
  ts.forEach((t, i) => {
    const { sr, x, f0 } = umaNota(t, p.nota);
    const y = top + i * rowH, cor = PALETA[i % PALETA.length];
    s += texto(20, y + 16, titulos[i] || t, { size: 14, peso: 700, cor });
    // a forma: três voltas, a 0,2 s do começo, começando onde a onda sobe pelo zero
    let a = Math.round(sr * +(p.em || 0.2));
    while (a < x.length - 2 && !(x[a] <= 0 && x[a + 1] > 0)) a++;
    const per = sr / f0, len = Math.round(per * 3);
    let peak = 1e-9;
    for (let k = 0; k < len; k++) peak = Math.max(peak, Math.abs(x[a + k]));
    const ox = 20, oy = y + 26, oh = 80;
    s += `<rect x="${ox}" y="${oy}" width="${W1}" height="${oh}" fill="#f6f8fa" stroke="${LINE}"/>`;
    s += `<line x1="${ox}" x2="${ox + W1}" y1="${oy + oh / 2}" y2="${oy + oh / 2}" stroke="${LINE}"/>`;
    let d = '';
    for (let k = 0; k <= 300; k++) { const idx = a + Math.round((k / 300) * len); d += `${k ? 'L' : 'M'}${num(ox + (k / 300) * W1)} ${num(oy + oh / 2 - (x[idx] / peak) * (oh / 2 - 6))}`; }
    s += `<path d="${d}" fill="none" stroke="${cor}" stroke-width="2"/>`;
    s += texto(ox + W1 / 2, oy + oh + 14, 'a forma da onda (três voltas)', { size: 11, cor: SOFT, anchor: 'middle' });
    // os harmônicos: a força de cada múltiplo da nota, em dB, de -60 a 0
    const b0 = a, b1 = Math.min(x.length, a + 8192);
    const hs = []; for (let h = 1; h <= nh; h++) hs.push(energia(x, b0, b1, f0 * h, sr));
    const mx = Math.max(...hs, 1e-12);
    const hx = ox + W1 + 40, bw = W2 / nh;
    s += `<line x1="${hx}" x2="${hx + W2}" y1="${oy + oh}" y2="${oy + oh}" stroke="${LINE}"/>`;
    hs.forEach((v, k) => {
      const db = Math.max(-60, 20 * Math.log10(v / mx)), hgt = ((db + 60) / 60) * oh;
      if (hgt > 0.5) s += `<rect x="${num(hx + k * bw + 2)}" y="${num(oy + oh - hgt)}" width="${num(bw - 4)}" height="${num(hgt)}" rx="1.5" fill="${cor}"/>`;
      if (k < 9 || (k + 1) % 2 === 0) s += texto(hx + k * bw + bw / 2, oy + oh + 14, String(k + 1), { size: 10, cor: SOFT, anchor: 'middle' });
    });
    s += texto(hx + W2 + 6, oy + oh + 14, '× a nota', { size: 10, cor: SOFT });
    s += texto(hx, oy - 4, 'os harmônicos (a força de cada um)', { size: 11, cor: SOFT });
  });
  return svgDoc(20 + W1 + 40 + W2 + 60, top + ts.length * rowH + 6, s);
}

// <!-- figura: envelope timbres="pluck|pad" nota=C4 segundos=3 --> o volume de uma nota ao longo do tempo
function figEnvelope(p) {
  const ts = (p.timbres || p.timbre || 'pluck').split('|').map((t) => t.trim());
  const titulos = (p.titulos || '').split('|').map((t) => t.trim());
  const secs = +(p.segundos || 3);
  const L = 50, T = p.titulo ? 40 : 14, W = 620, H = 170;
  let s = p.titulo ? texto(20, 22, p.titulo, { size: 14, peso: 600 }) : '';
  s += `<rect x="${L}" y="${T}" width="${W}" height="${H}" fill="#f6f8fa" stroke="${LINE}"/>`;
  if (p.dura !== undefined) { const xd = num(L + (+p.dura / secs) * W); s += `<line x1="${xd}" x2="${xd}" y1="${T}" y2="${T + H}" stroke="${INK}" stroke-dasharray="4 3"/>` + texto(L + (+p.dura / secs) * W + 4, T + 14, 'a nota acaba', { size: 11, cor: SOFT }); }
  for (let k = 0; k <= secs; k++) { const xx = num(L + (k / secs) * W); s += `<line x1="${xx}" x2="${xx}" y1="${T}" y2="${T + H}" stroke="#e5e8eb"/>` + texto(L + (k / secs) * W, T + H + 14, `${k} s`, { size: 10, cor: SOFT, anchor: 'middle' }); }
  s += texto(L - 6, T + 8, 'forte', { size: 10, cor: SOFT, anchor: 'end' }) + texto(L - 6, T + H, 'nada', { size: 10, cor: SOFT, anchor: 'end' });
  let lx = L, ly = T + H + 26;
  ts.forEach((t, i) => {
    const { sr, x } = umaNota(t, p.nota || 'C4', secs, p.dura !== undefined ? +p.dura : undefined);
    const cor = PALETA[i % PALETA.length], step = Math.round(sr * 0.04), pts = [];
    let mx = 1e-9;
    for (let a = 0; a < secs * sr && a + step < x.length; a += step) { let e = 0; for (let k = a; k < a + step; k++) e += x[k] * x[k]; e = Math.sqrt(e / step); pts.push(e); mx = Math.max(mx, e); }
    let d = '';
    pts.forEach((v, k) => { d += `${k ? 'L' : 'M'}${num(L + ((k * step) / sr / secs) * W)} ${num(T + H - (v / mx) * (H - 8))}`; });
    s += `<path d="${d}" fill="none" stroke="${cor}" stroke-width="2"/>`;
    const lab = titulos[i] || t, lw = 30 + lab.length * 6.6;
    if (lx > L && lx + lw > L + W) { lx = L; ly += 20; }
    s += `<rect x="${num(lx)}" y="${ly}" width="10" height="10" rx="2" fill="${cor}"/>` + texto(lx + 14, ly + 9, lab, { size: 12, cor: SOFT });
    lx += lw;
  });
  return svgDoc(L + W + 20, ly + 20, s);
}

// <!-- figura: grade compassos=1 passo=1/16 --> a grade dos passos do bloco de cima: uma linha por instrumento
function figGrade(p, code, file) {
  const score = F.lang.parse(code, file);
  const [pn, pd] = (p.passo || '1/16').split('/').map(Number), step = pn / pd;
  const de = +(p.de || 1) - 1, nb = +(p.compassos || 1);
  const startOf = (b) => (b < score.bars.length ? score.bars[b].start : score.totalWn);
  const t0 = startOf(de), t1 = startOf(de + nb), n = Math.round((t1 - t0) / step);
  const insts = (p.insts ? p.insts.split(',') : Object.keys(score.insts)).filter((k) => score.insts[k]);
  const cw = Math.max(18, Math.min(34, Math.floor(640 / n))), rh = 26, L = 90, T = p.titulo ? 56 : 30;
  const minW = p.titulo ? 20 + p.titulo.length * 7.2 : 0;
  let s = p.titulo ? texto(20, 22, p.titulo, { size: 14, peso: 600 }) : '';
  const den = Array.isArray(score.song.meter) ? score.song.meter[1] : 4, porTempo = Math.max(1, Math.round(1 / den / step));
  // o compasso de cada compasso: com meter= ou beats= (na seção ou no song), a conta segue os grupos (2+2+3: 1 2 1 2 1 2 3)
  const barOf = (b) => score.bars[Math.min(b, score.bars.length - 1)];
  const grupos = (b) => barOf(b).beats || score.song.beats || null;
  const proprio = [...Array(nb).keys()].some((i) => barOf(de + i).meter || grupos(de + i));
  const marcas = [];
  if (proprio) {
    for (let i = 0; i < nb; i++) {
      const bo = barOf(de + i), [, bd] = bo.meter || score.song.meter, gs = grupos(de + i) || [Math.round((bo.meter || score.song.meter)[0])];
      const pt = Math.max(1, Math.round(1 / bd / step)), b0 = Math.round((startOf(de + i) - t0) / step);
      let k = b0;
      gs.forEach((g, gi) => { for (let c = 0; c < g; c++) { marcas[k] = { lab: String(c + 1), forte: c === 0, grupo: gi }; for (let q = 1; q < pt; q++) marcas[k + q] = { lab: '', forte: false }; k += pt; } });
    }
  }
  for (let k = 0; k < n; k++) {
    if (proprio) {
      const mk = marcas[k] || { lab: '', forte: false };
      s += texto(L + k * cw + cw / 2, T - 8, mk.lab, { size: mk.forte ? 12 : 11, cor: mk.forte ? INK : SOFT, anchor: 'middle', peso: mk.forte ? 700 : 400 });
      continue;
    }
    const beat = k % porTempo === 0, lab = beat ? String(Math.floor(k / porTempo) % (n / nb / porTempo) + 1) : porTempo === 2 ? 'e' : porTempo === 4 ? ['', 'e', '&', 'a'][k % 4] : '';
    s += texto(L + k * cw + cw / 2, T - 8, lab, { size: beat ? 12 : 10, cor: beat ? INK : SOFT, anchor: 'middle', peso: beat ? 700 : 400 });
  }
  insts.forEach((name, r) => {
    const y = T + r * rh, cor = PALETA[r % PALETA.length];
    s += texto(L - 8, y + rh / 2 + 4, name, { size: 12, anchor: 'end' });
    for (let k = 0; k < n; k++) s += `<rect x="${L + k * cw + 1}" y="${y + 2}" width="${cw - 2}" height="${rh - 4}" rx="3" fill="${(proprio ? marcas[k] && marcas[k].forte : k % porTempo === 0) ? '#eaeef2' : '#f6f8fa'}" stroke="${LINE}"/>`;
    for (const e of score.events) {
      if (e.inst !== name || e.t < t0 - 1e-9 || e.t >= t1 - 1e-9) continue;
      const k = Math.round((e.t - t0) / step);
      const op = 0.35 + 0.65 * Math.min(1, e.vel ?? 0.8);
      s += `<rect x="${L + k * cw + 4}" y="${y + 5}" width="${cw - 8}" height="${rh - 10}" rx="2" fill="${cor}" fill-opacity="${op.toFixed(2)}"/>`;
    }
  });
  for (let b = 0; b <= nb; b++) { const xx = proprio ? L + Math.round((startOf(de + b) - t0) / step) * cw : L + (b * n * cw) / nb; s += `<line x1="${xx}" x2="${xx}" y1="${T - 4}" y2="${T + insts.length * rh}" stroke="${INK}"/>`; }
  return svgDoc(Math.max(L + n * cw + 20, Math.ceil(minW)), T + insts.length * rh + 10, s);
}

// <!-- figura: circulo destaque="C G D" --> o círculo das quintas: os tons maiores por fora, os menores por dentro
function figCirculo(p) {
  const maj = ['C', 'G', 'D', 'A', 'E', 'B', 'F#', 'Db', 'Ab', 'Eb', 'Bb', 'F'];
  const min = ['Am', 'Em', 'Bm', 'F#m', 'C#m', 'G#m', 'D#m', 'Bbm', 'Fm', 'Cm', 'Gm', 'Dm'];
  const sinais = ['', '1♯', '2♯', '3♯', '4♯', '5♯', '6♯', '5♭', '4♭', '3♭', '2♭', '1♭'];
  const dest = new Set((p.destaque || '').split(/\s+/).filter(Boolean));
  const cx = 230, cy = (p.titulo ? 40 : 10) + 210, R1 = 185, R2 = 135, R3 = 90;
  let s = p.titulo ? texto(20, 22, p.titulo, { size: 14, peso: 600 }) : '';
  s += `<circle cx="${cx}" cy="${cy}" r="${R1 + 20}" fill="#f6f8fa" stroke="${LINE}"/><circle cx="${cx}" cy="${cy}" r="${R2 + 2}" fill="#fff" stroke="${LINE}"/><circle cx="${cx}" cy="${cy}" r="${R3 - 22}" fill="#f6f8fa" stroke="${LINE}"/>`;
  for (let i = 0; i < 12; i++) {
    const a = ((i * 30 - 90) * Math.PI) / 180, c = Math.cos(a), sn = Math.sin(a);
    const on = dest.has(maj[i]), onm = dest.has(min[i]);
    if (on) s += `<circle cx="${num(cx + c * (R1 - 18))}" cy="${num(cy + sn * (R1 - 18))}" r="22" fill="${COR.maior}"/>`;
    if (onm) s += `<circle cx="${num(cx + c * (R3 + 12))}" cy="${num(cy + sn * (R3 + 12))}" r="18" fill="${COR.menor}"/>`;
    s += texto(cx + c * (R1 - 18), cy + sn * (R1 - 18) + 6, maj[i], { size: 17, peso: 700, anchor: 'middle', cor: on ? '#fff' : INK });
    s += texto(cx + c * (R3 + 12), cy + sn * (R3 + 12) + 4, min[i], { size: 12, anchor: 'middle', cor: onm ? '#fff' : COR.menor, peso: 600 });
    s += texto(cx + c * (R1 + 34), cy + sn * (R1 + 34) + 4, sinais[i], { size: 11, anchor: 'middle', cor: SOFT });
  }
  s += texto(cx, cy - 4, 'uma volta:', { size: 11, anchor: 'middle', cor: SOFT }) + texto(cx, cy + 12, 'quinta a quinta', { size: 11, anchor: 'middle', cor: SOFT });
  return svgDoc(cx * 2, cy + R1 + 50, s);
}

// <!-- figura: pauta notas="C4 E4 G4" clave=sol legendas="dó mi sol" acorde=sim --> a pauta, com as notas
function figPauta(p) {
  const grupos = (p.notas || 'C4').split('|').map((g) => g.trim().split(/\s+/).filter(Boolean));
  const legs = (p.legendas || '').split('|').map((g) => g.trim().split(/\s+/).filter(Boolean));
  const clave = p.clave === 'fa' ? 'fa' : 'sol';
  const acorde = p.acorde === 'sim';
  const gap = 10, T = (p.titulo ? 60 : 34) + 30, L = 20;
  // o degrau de cada nota (dó=0, ré=1… por oitava), e a linha de baixo da pauta: mi 4 (sol) ou sol 2 (fá)
  const LET = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 };
  const deg = (n) => { const m = /^([A-G])(#|b)?(-?\d)$/.exec(n); return LET[m[1]] + 7 * +m[3]; };
  const base = clave === 'sol' ? deg('E4') : deg('G2');
  const yOf = (d) => T + 4 * gap - (d - base) * (gap / 2);
  const cols = acorde ? grupos.length : grupos.reduce((a, g) => a + g.length, 0);
  const cw = 46, W = 70 + cols * cw + 20;
  let s = p.titulo ? texto(L, 22, p.titulo, { size: 14, peso: 600 }) : '';
  for (let i = 0; i < 5; i++) s += `<line x1="${L}" x2="${L + W}" y1="${T + i * gap}" y2="${T + i * gap}" stroke="${INK}"/>`;
  s += `<text x="${L + 4}" y="${clave === 'sol' ? T + 4 * gap + 9 : T + 3 * gap - 1}" font-size="${clave === 'sol' ? 58 : 34}" fill="${INK}" font-family="Segoe UI Symbol, Noto Music, Bravura, serif">${clave === 'sol' ? '𝄞' : '𝄢'}</text>`;
  let col = 0, maxY = T + 4 * gap, minY = T;
  const desenha = (nota, x, leg) => {
    const m = /^([A-G])(#|b)?(-?\d)$/.exec(nota), d = deg(nota), y = yOf(d);
    for (let dd = base - 2; dd >= d; dd -= 2) s += `<line x1="${num(x - 11)}" x2="${num(x + 11)}" y1="${num(yOf(dd))}" y2="${num(yOf(dd))}" stroke="${INK}"/>`;
    for (let dd = base + 10; dd <= d; dd += 2) s += `<line x1="${num(x - 11)}" x2="${num(x + 11)}" y1="${num(yOf(dd))}" y2="${num(yOf(dd))}" stroke="${INK}"/>`;
    s += `<ellipse cx="${num(x)}" cy="${num(y)}" rx="6.5" ry="4.6" transform="rotate(-20 ${num(x)} ${num(y)})" fill="none" stroke="${INK}" stroke-width="2"/>`;
    if (m[2]) s += texto(x - 16, y + 5, m[2] === '#' ? '♯' : '♭', { size: 16, anchor: 'middle' });
    maxY = Math.max(maxY, y); minY = Math.min(minY, y);
    return leg;
  };
  const labels = [];
  grupos.forEach((g, gi) => {
    if (acorde) { const x = L + 80 + col * cw; g.forEach((n) => desenha(n, x)); labels.push([x, (legs[gi] || []).join(' ')]); col++; }
    else g.forEach((n, k) => { const x = L + 80 + col * cw; desenha(n, x); labels.push([x, (legs[gi] || [])[k] || '']); col++; });
  });
  const ly = Math.max(maxY, T + 4 * gap) + 26;
  for (const [x, t] of labels) if (t) s += texto(x, ly, t, { size: 12, cor: SOFT, anchor: 'middle' });
  s += `<line x1="${L + W}" x2="${L + W}" y1="${T}" y2="${T + 4 * gap}" stroke="${INK}"/>`;
  return svgDoc(Math.max(L + W + 20, Math.ceil(p.titulo ? 40 + p.titulo.length * 7.2 : 0)), ly + 12, s);
}

// <!-- figura: folha partes="notas,espectro" numeros=sim largura=900 --> a folha de conferência do bloco de cima,
// só com as partes pedidas (cabecalho, secoes, notas, bateria, curvas, espectro, volume, legenda, avisos), uma embaixo da
// outra. Com numeros=sim, cada parte ganha um número na margem, na ordem
const PARTES = ['cabecalho', 'secoes', 'notas', 'bateria', 'curvas', 'espectro', 'volume', 'legenda', 'avisos'];
function figFolha(p, code, file) {
  const { encodePng } = require('../cli/png');
  // (o nome no cabeçalho da folha: arquivo=mistura.ferret, como no comando do capítulo)
  const score = F.lang.parse(code, p.arquivo || 'musica.ferret');
  const out = F.render.render(score, { stems: true });
  const warns = score.warnings.concat(F.check.check(score, out));
  const img = F.sheet.draw(score, out, warns), Y = img.layout.Y, H = img.h;
  const faixas = {
    cabecalho: [0, Y.sec - 8], secoes: [Y.sec - 6, Y.roll - 4], notas: [Y.roll - 4, Y.drum - 2], bateria: [Y.drum - 2, Y.auto], curvas: [Y.auto, Y.spec - 10],
    espectro: [Y.spec - 8, Y.loud - 8], volume: [Y.loud - 8, Y.legend - 16], legenda: [Y.legend - 18, Y.warn - 8], avisos: warns.length ? [Y.warn - 8, H] : [0, 0],
  };
  const pedidas = (p.partes || PARTES.join(',')).split(',').map((x) => x.trim()).filter((x) => {
    if (!faixas[x]) throw new Error(`"${x}" não é uma parte da folha (são: ${PARTES.join(', ')})`);
    const [a, b] = faixas[x];
    return b - a > 4;
  });
  if (!pedidas.length) throw new Error('nenhuma das partes pedidas aparece na folha desse bloco');
  // as faixas, uma embaixo da outra, com 6 pontos de folga entre elas
  const gapY = pedidas.length > 1 && p.numeros !== 'sim' ? 6 : 0;
  const alt = pedidas.reduce((s, x) => s + Math.round(faixas[x][1] - faixas[x][0]), 0) + gapY * (pedidas.length - 1);
  const data = new Uint8ClampedArray(img.w * alt * 4).fill(255);
  let y = 0;
  const onde = [];
  for (const x of pedidas) {
    const [a, b] = faixas[x].map(Math.round);
    data.set(img.data.subarray(a * img.w * 4, b * img.w * 4), y * img.w * 4);
    onde.push([x, y, y + b - a]);
    y += b - a + gapY;
  }
  // a folha desenha o texto em dobro: pela metade (a média de cada quadrado de 2×2), ela fica com a letra de 1 ponto, e o
  // arquivo, uns quatro vezes menor
  let pw = img.w, ph = alt, pd = data;
  if (+(p.largura || 900) <= img.w / 2) {
    pw = Math.floor(img.w / 2); ph = Math.floor(alt / 2); pd = new Uint8ClampedArray(pw * ph * 4);
    for (let yy = 0; yy < ph; yy++) for (let xx = 0; xx < pw; xx++) for (let c = 0; c < 4; c++) {
      const i = ((2 * yy) * img.w + 2 * xx) * 4 + c, j = i + img.w * 4;
      pd[(yy * pw + xx) * 4 + c] = (data[i] + data[i + 4] + data[j] + data[j + 4] + 2) >> 2;
    }
  }
  const png = encodePng({ w: pw, h: ph, data: pd }).toString('base64');
  const largura = +(p.largura || 900), k = largura / img.w, M = p.numeros === 'sim' ? 34 : 0, T = p.titulo ? 34 : 0;
  let s = p.titulo ? texto(M || 20, 22, p.titulo, { size: 14, peso: 600 }) : '';
  s += `<image x="${M}" y="${T}" width="${num(largura)}" height="${num(alt * k)}" href="data:image/png;base64,${png}"/>`;
  if (p.numeros === 'sim') onde.forEach(([, a, b], i) => {
    const cy = T + ((a + b) / 2) * k;
    s += `<line x1="${M - 4}" x2="${M - 4}" y1="${num(T + a * k + 2)}" y2="${num(T + b * k - 2)}" stroke="${COR.maior}" stroke-width="2"/>`;
    s += `<circle cx="15" cy="${num(cy)}" r="11" fill="${COR.maior}"/>` + texto(15, cy + 4.5, String(i + 1), { size: 13, cor: '#fff', anchor: 'middle', peso: 700 });
  });
  return svgDoc(M + largura, T + alt * k, s);
}

// <!-- figura: pagina --> as partes da página, num desenho com rótulos (o capítulo 25)
function figPagina(p) {
  const W = 880, Hh = 520;
  const caixa = (x, y, w, h, n, nome, linhas, cor = '#f6f8fa') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${cor}" stroke="${LINE}"/>` +
    `<circle cx="${x + 16}" cy="${y + 17}" r="10" fill="${COR.maior}"/>` + texto(x + 16, y + 21.5, String(n), { size: 12, cor: '#fff', anchor: 'middle', peso: 700 }) +
    texto(x + 32, y + 22, nome, { size: 13, peso: 700 }) + (linhas || []).map((l, i) => texto(x + 14, y + 44 + i * 18, l, { size: 12, cor: SOFT })).join('');
  let s = p.titulo ? texto(10, 18, p.titulo, { size: 14, peso: 600 }) : '';
  const T = p.titulo ? 30 : 0;
  s += caixa(10, T + 10, W - 20, 44, 1, 'A barra do alto', []);
  s += texto(160, T + 37, 'Ferret 0.x · Arquivo Editar Tocar Exibir Ajuda · (no modo pasta, a pasta) · Código | Dividido | Estúdio', { size: 12, cor: SOFT });
  s += caixa(10, T + 64, 470, 250, 2, 'O código', ['em cima, a lista das músicas ▾ e os ícones', '(nova, renomear, excluir, baixar todas)', '', 'o .ferret, com os números de linha', 'e as cores da linguagem'], '#fff');
  s += caixa(490, T + 64, W - 500, 250, 3, 'A coluna da direita', ['▶ Tocar  ■ Parar  ☐ Repetir o loop', 'o compasso que toca, e o que a página fez', 'Baixar WAV · Baixar o loop', 'os avisos', 'as Propriedades', 'o Mixer', 'A conversa']);
  s += caixa(10, T + 324, W - 20, 140, 4, 'Embaixo, duas abas: o Estúdio e a Folha', ['o Estúdio: as seções em ordem, os acordes, uma faixa por instrumento e o editor de notas', 'a Folha: a folha de conferência, a mesma do --contact; clique num compasso para tocar dali']);
  s += caixa(10, T + 474, W - 20, 36, 5, 'A barra de baixo', []);
  s += texto(200, T + 497, '(no Estúdio, o nome da música) · gravado · linha 12, coluna 5 · -16,0 LUFS · 2 avisos', { size: 12, cor: SOFT });
  return svgDoc(W, T + Hh, s);
}

// <!-- figura: pauta notas="C4/4 D4/8 E4/8 r/4 G4/2. | …" compasso=4/4 armadura=2b --> com as figuras: a cabeça
// cheia ou vazia, a haste, a bandeirinha, o ponto, a pausa, a barra de compasso, a armadura e o compasso
function figPautaFiguras(p) {
  const toks = (p.notas || 'C4/4').trim().split(/\s+/);
  const clave = p.clave === 'fa' ? 'fa' : 'sol';
  const gap = 10, T = (p.titulo ? 60 : 34) + 30, L = 20;
  const LET = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 };
  const deg = (n) => { const m = /^([A-G])(#|b)?(-?\d)$/.exec(n); if (!m) throw new Error(`"${n}" não é uma nota da pauta (C4, Eb4)`); return LET[m[1]] + 7 * +m[3]; };
  const base = clave === 'sol' ? deg('E4') : deg('G2');
  const yOf = (d) => T + 4 * gap - (d - base) * (gap / 2);
  const MUS = 'font-family="Segoe UI Symbol, Noto Music, Bravura, serif"';
  let s = p.titulo ? texto(L, 22, p.titulo, { size: 14, peso: 600 }) : '';
  s += `<text x="${L + 4}" y="${clave === 'sol' ? T + 4 * gap + 9 : T + 3 * gap - 1}" font-size="${clave === 'sol' ? 58 : 34}" fill="${INK}" ${MUS}>${clave === 'sol' ? '𝄞' : '𝄢'}</text>`;
  let x = L + 66;
  // a armadura: 2b, 3# (na ordem de sempre: fá dó sol ré lá mi si, ou si mi lá ré sol dó fá)
  if (p.armadura) {
    const m = /^(\d)(#|b)$/.exec(p.armadura);
    if (!m) throw new Error('armadura= é o número e o sinal: 2b, 3#');
    const sus = ['F5', 'C5', 'G5', 'D5', 'A4', 'E5', 'B4'], bem = ['B4', 'E5', 'A4', 'D5', 'G4', 'C5', 'F4'];
    const off = clave === 'sol' ? 0 : -14;
    (m[2] === '#' ? sus : bem).slice(0, +m[1]).forEach((n) => { s += texto(x, yOf(deg(n) + off) + 5, m[2] === '#' ? '♯' : '♭', { size: 17, anchor: 'middle' }); x += 10; });
    x += 8;
  }
  if (p.compasso) {
    const [a, b] = p.compasso.split('/');
    s += texto(x + 6, T + 2 * gap - 2, a, { size: 21, anchor: 'middle', peso: 700 }) + texto(x + 6, T + 4 * gap - 2, b, { size: 21, anchor: 'middle', peso: 700 });
    x += 30;
  }
  const legs = (p.legendas || '').split(/\s+/).filter(Boolean);
  const labels = [];
  let maxY = T + 4 * gap, li = 0;
  const PAUSA = { 1: '𝄻', 2: '𝄼', 4: '𝄽', 8: '𝄾', 16: '𝄿' };
  for (const tk of toks) {
    if (tk === '|') { s += `<line x1="${num(x)}" x2="${num(x)}" y1="${T}" y2="${T + 4 * gap}" stroke="${INK}"/>`; x += 18; continue; }
    const m = /^(r|[A-G](?:#|b)?-?\d)\/(1|2|4|8|16)(\.)?$/.exec(tk);
    if (!m) throw new Error(`"${tk}" não é uma figura: escreva a nota e o valor (C4/4, D4/8, E4/2.), a pausa (r/4) ou a barra (|)`);
    const v = +m[2], ponto = !!m[3], cw = 22 + 50 * Math.sqrt(4 / v) * (ponto ? 1.2 : 1);
    const cx = x + 12;
    if (m[1] === 'r') {
      if (v === 1) s += `<rect x="${num(cx - 7)}" y="${T + gap}" width="14" height="5" fill="${INK}"/>`;
      else if (v === 2) s += `<rect x="${num(cx - 7)}" y="${T + 2 * gap - 5}" width="14" height="5" fill="${INK}"/>`;
      else s += `<text x="${num(cx)}" y="${T + 3 * gap + 4}" font-size="${v === 4 ? 30 : 26}" text-anchor="middle" fill="${INK}" ${MUS}>${PAUSA[v]}</text>`;
      if (ponto) s += `<circle cx="${num(cx + 12)}" cy="${T + 1.5 * gap}" r="2" fill="${INK}"/>`;
    } else {
      const nm = /^([A-G])(#|b)?(-?\d)$/.exec(m[1]), d = deg(m[1]), y = yOf(d);
      for (let dd = base - 2; dd >= d; dd -= 2) s += `<line x1="${num(cx - 11)}" x2="${num(cx + 11)}" y1="${num(yOf(dd))}" y2="${num(yOf(dd))}" stroke="${INK}"/>`;
      for (let dd = base + 10; dd <= d; dd += 2) s += `<line x1="${num(cx - 11)}" x2="${num(cx + 11)}" y1="${num(yOf(dd))}" y2="${num(yOf(dd))}" stroke="${INK}"/>`;
      const cheia = v >= 4;
      s += `<ellipse cx="${num(cx)}" cy="${num(y)}" rx="6.5" ry="4.6" transform="rotate(-20 ${num(cx)} ${num(y)})" fill="${cheia ? INK : 'none'}" stroke="${INK}" stroke-width="2"/>`;
      if (nm[2]) s += texto(cx - 16, y + 5, nm[2] === '#' ? '♯' : '♭', { size: 16, anchor: 'middle' });
      if (ponto) s += `<circle cx="${num(cx + 12)}" cy="${num(d % 2 === base % 2 ? y - gap / 2 : y)}" r="2" fill="${INK}"/>`;
      if (v >= 2) {
        // a haste: para cima até a linha do meio, para baixo dali em diante; a bandeirinha na ponta
        const up = d < base + 4, sx = up ? cx + 6 : cx - 6, sy = up ? y - 34 : y + 34;
        s += `<line x1="${num(sx)}" x2="${num(sx)}" y1="${num(y)}" y2="${num(sy)}" stroke="${INK}" stroke-width="1.6"/>`;
        for (let f = 0; f < (v === 8 ? 1 : v === 16 ? 2 : 0); f++) {
          const fy = up ? sy + f * 8 : sy - f * 8;
          s += `<path d="M${num(sx)} ${num(fy)} q 10 ${up ? 8 : -8} 8 ${up ? 20 : -20}" fill="none" stroke="${INK}" stroke-width="2"/>`;
        }
        maxY = Math.max(maxY, up ? y : sy);
      }
      maxY = Math.max(maxY, y);
    }
    labels.push([cx, legs[li++] || '']);
    x += cw;
  }
  s = s.replace(/^/, '');
  let linhas = '';
  for (let i = 0; i < 5; i++) linhas += `<line x1="${L}" x2="${num(x)}" y1="${T + i * gap}" y2="${T + i * gap}" stroke="${INK}"/>`;
  linhas += `<line x1="${num(x)}" x2="${num(x)}" y1="${T}" y2="${T + 4 * gap}" stroke="${INK}" stroke-width="2"/>`;
  const ly = maxY + 26;
  // (a legenda - fica em branco; o _ vira espaço)
  for (const [lx, tx] of labels) if (tx && tx !== '-') s += texto(lx, ly, tx.replace(/_/g, ' '), { size: 12, cor: SOFT, anchor: 'middle' });
  return svgDoc(Math.max(x + 20, Math.ceil(p.titulo ? 40 + p.titulo.length * 7.2 : 0)), ly + 12, linhas + s);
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
function build({ only } = {}) {
  const files = new Map(), problems = [];
  let docs = fs.readdirSync(GUIDE).filter((f) => f.endsWith('.md')).sort().map((f) => path.join(GUIDE, f)).concat([path.join(ROOT, 'README.md')]);
  if (only) docs = [path.resolve(only)];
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
          } else if (p.tipo === 'grade') {
            if (!lastCode) throw new Error('a grade desenha o bloco ```ferret de cima, e não tem nenhum antes');
            svg = figGrade(p, lastCode, where);
          } else if (p.tipo === 'teclado') svg = figTeclado(p);
          else if (p.tipo === 'onda') svg = figOnda(p);
          else if (p.tipo === 'envelope') svg = figEnvelope(p);
          else if (p.tipo === 'circulo') svg = figCirculo(p);
          else if (p.tipo === 'pauta') svg = /\/(1|2|4|8|16)\b/.test(p.notas || '') || p.compasso || p.armadura ? figPautaFiguras(p) : figPauta(p);
          else if (p.tipo === 'folha') {
            if (!lastCode) throw new Error('a folha desenha o bloco ```ferret de cima, e não tem nenhum antes');
            svg = figFolha(p, lastCode, where);
          } else if (p.tipo === 'pagina') svg = figPagina(p);
          else throw new Error(`"${p.tipo}" não é uma figura (são: roll, grade, teclado, onda, envelope, circulo, pauta, folha, pagina)`);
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

module.exports = { build, stale, encodeLink, decodeLink, LINK_RE, figs: { figTeclado, figRoll, figGrade, figOnda, figEnvelope, figCirculo, figPauta, figPautaFiguras, figFolha, figPagina } };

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
