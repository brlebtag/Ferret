#!/usr/bin/env node
/* Ferret — os arquivos para fora (o --stems e o -o .mid):
   - os canais: um por instrumento (e o _vinil), do tamanho da música; somados, dão a música (com a fita, o vinil,
     o duck, o eco e a parte do MuseScore); o md5 de cada um, contra test/ref/saidas/saidas.json;
   - o MIDI, lido de volta: cada nota no instante e na altura em que o Ferret toca (também com o andamento de cada
     seção, o balanço e o tempo solto), a bateria no canal 10, o compasso, a armadura de cada seção (também em cada
     trilha de notas) e o nome das seções; o instrumento de cada trilha (o midi=) e as trocas do pizz e do tremolo;
     a força de cada nota e o CC1 da força (dyn=); a nota ligada (legato) encostando na seguinte; o md5 de cada
     arquivo, contra test/ref/saidas/saidas.json;
   - a partitura (MusicXML), lida de volta: cada voz enche o compasso, cada nota no começo escrito e na altura que
     o Ferret toca (desfeita a transposição do clarinete, da trompa…), as partes, as marcas de força de quem tem
     dyn=, as seções em cima; o andamento escrito (também o escondido em cada tempo do rit.) toca cada seção no
     instante do Ferret; o md5 de cada arquivo, contra test/ref/saidas/saidas.json.
     node test/saidas.js            confere
     node test/saidas.js --update   regrava as referências (junto com o npm run test:update)
*/
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { F } = require('../cli/runtime');

const ROOT = path.join(__dirname, '..');
const REF = path.join(__dirname, 'ref', 'saidas', 'saidas.json');
const UPDATE = process.argv.includes('--update');
const STEMS = ['test/casos/mesa.ferret', 'test/casos/eletronica.ferret', 'test/casos/mistura.ferret'];
const MIDI = ['test/casos/forma.ferret', 'test/casos/mesa.ferret', 'test/casos/eletronica.ferret', 'test/casos/forca.ferret', 'test/casos/grupo.ferret', 'test/casos/cordas.ferret', 'test/casos/sopros.ferret', 'test/casos/percussao.ferret', 'test/casos/muse.ferret', 'test/casos/percussao_mundo.ferret', 'test/casos/ritmos.ferret', 'test/casos/compasso_secao.ferret', 'test/casos/rubato.ferret', 'test/casos/bend.ferret', ...fs.readdirSync(path.join(ROOT, 'exemplos')).filter((f) => f.endsWith('.ferret')).sort().map((f) => `exemplos/${f}`)];
const md5 = (b) => crypto.createHash('md5').update(b).digest('hex');
const ref = UPDATE || !fs.existsSync(REF) ? { stems: {}, midi: {}, musicxml: {} } : JSON.parse(fs.readFileSync(REF, 'utf8'));
const got = { stems: {}, midi: {}, musicxml: {} };
let fails = 0, checks = 0;
const check = (ok, what) => { checks++; if (!ok) { fails++; console.log(`FALHOU saídas: ${what}`); } };
const parse = (file) => F.lang.parse(fs.readFileSync(path.join(ROOT, file), 'utf8'), path.basename(file));

// ---------- os canais ----------
for (const file of STEMS) {
  const name = path.basename(file, '.ferret');
  const score = parse(file);
  // (a parte do MuseScore: o som guardado ao lado do caso, test/som-de-fora.js)
  require('../cli/musescore').prepare(score, path.basename(file), { dir: path.join(ROOT, file.replace(/\.ferret$/, '.musescore')), readOnly: true });
  check(!score.warnings.length, `${name}: ${score.warnings.map((w) => w.message).join('; ')}`);
  const res = F.render.render(score, { loop: false, limiter: true });
  const N = res.L.length, sL = new Float64Array(N), sR = new Float64Array(N), sums = {};
  F.render.renderStems(score, res.master.gainDb, res.limiter, (inst, L, R) => {
    check(L.length === N && R.length === N, `${name}: o canal ${inst} tem ${L.length} amostras, e a música ${N}`);
    for (let i = 0; i < N; i++) { sL[i] += L[i]; sR[i] += R[i]; }
    sums[inst] = md5(F.fx.encodeWav(L, R, F.render.SR));
  });
  let d = 0;
  for (let i = 0; i < N; i++) d = Math.max(d, Math.abs(sL[i] - res.L[i]), Math.abs(sR[i] - res.R[i]));
  check(d < 1e-5, `${name}: somados, os canais ficam a ${(20 * Math.log10(d)).toFixed(1)} dB da música`);
  const want = Object.keys(score.insts).filter((n) => score.events.some((e) => e.inst === n)).concat(score.song.vinyl > 0 ? ['_vinil'] : []);
  check(JSON.stringify(Object.keys(sums)) === JSON.stringify(want), `${name}: os canais são ${Object.keys(sums).join(', ')}, e deviam ser ${want.join(', ')}`);
  got.stems[name] = sums;
  if (!UPDATE) check(JSON.stringify(sums) === JSON.stringify(ref.stems[name]), `${name}: o som dos canais mudou (node test/saidas.js --update, se foi de propósito)`);
}

// ---------- o MIDI, lido de volta ----------
function readMidi(b) {
  const u16 = (i) => (b[i] << 8) | b[i + 1], u32 = (i) => ((b[i] << 24) | (b[i + 1] << 16) | (b[i + 2] << 8) | b[i + 3]) >>> 0;
  const str = (i, n) => String.fromCharCode(...b.slice(i, i + n));
  if (str(0, 4) !== 'MThd' || u32(4) !== 6) throw new Error('não começa com MThd');
  const mid = { format: u16(8), ntrk: u16(10), ppq: u16(12), tracks: [] };
  let p = 14;
  for (let k = 0; k < mid.ntrk; k++) {
    if (str(p, 4) !== 'MTrk') throw new Error(`a trilha ${k} não começa com MTrk`);
    const end = p + 8 + u32(p + 4);
    p += 8;
    const evs = [];
    let t = 0, ended = false;
    while (p < end) {
      let d = 0, c;
      do { c = b[p++]; d = (d << 7) | (c & 0x7f); } while (c & 0x80);
      t += d;
      const s = b[p++];
      if (s === 0xff) {
        const type = b[p++];
        let len = 0;
        do { c = b[p++]; len = (len << 7) | (c & 0x7f); } while (c & 0x80);
        evs.push({ t, meta: type, data: b.slice(p, p + len) });
        if (type === 0x2f) ended = true;
        p += len;
      } else {
        const hi = s & 0xf0, ch = s & 15;
        if (hi === 0xc0) { evs.push({ t, ch, kind: 'program', a: b[p++] }); continue; }
        evs.push({ t, ch, kind: hi === 0x90 ? 'on' : hi === 0x80 ? 'off' : hi === 0xb0 ? 'cc' : hi === 0xe0 ? 'bend' : '?', a: b[p], v: b[p + 1] });
        p += 2;
      }
    }
    if (!ended || p !== end) throw new Error(`a trilha ${k} não termina direito`);
    mid.tracks.push(evs);
  }
  if (p !== b.length) throw new Error('sobram bytes no fim');
  return mid;
}

for (const file of MIDI) {
  const name = path.basename(file, '.ferret');
  const score = parse(file);
  const r = F.midi.encode(score, name);
  got.midi[name] = md5(r.bytes);
  if (!UPDATE) check(got.midi[name] === ref.midi[name], `${name}.mid mudou (node test/saidas.js --update, se foi de propósito)`);
  let mid;
  try { mid = readMidi(r.bytes); } catch (e) { check(false, `${name}.mid: ${e.message}`); continue; }
  check(mid.format === 1 && mid.ntrk === r.tracks.length + 1, `${name}.mid: formato ${mid.format}, ${mid.ntrk} trilhas`);
  // o relógio: os tiques viram segundos pelo andamento da trilha 0
  const tempos = mid.tracks[0].filter((e) => e.meta === 0x51).map((e) => ({ t: e.t, us: (e.data[0] << 16) | (e.data[1] << 8) | e.data[2] }));
  check(tempos.length && tempos[0].t === 0, `${name}.mid: o andamento não começa no tique 0`);
  const sec = (tk) => {
    let s = 0, at = 0, us = tempos[0].us;
    for (const x of tempos) { if (x.t > tk) break; s += (x.t - at) * us / mid.ppq / 1e6; at = x.t; us = x.us; }
    return s + (tk - at) * us / mid.ppq / 1e6;
  };
  const ts = mid.tracks[0].find((e) => e.meta === 0x58);
  check(ts && ts.data[0] === score.song.meter[0] && 1 << ts.data[1] === score.song.meter[1], `${name}.mid: o compasso`);
  const marks = mid.tracks[0].filter((e) => e.meta === 0x06).map((e) => ({ t: e.t, text: new TextDecoder().decode(e.data) }));
  check(marks.length === score.sections.length, `${name}.mid: ${marks.length} seções marcadas, e a música tem ${score.sections.length}`);
  const spw = 240 / score.song.tempo;
  score.sections.forEach((s, i) => {
    const m = marks[i];
    if (m) check(m.text.startsWith(s.name) && Math.abs(sec(m.t) - s.start * spw) < 0.002, `${name}.mid: a seção ${s.name} em ${sec(m.t).toFixed(3)} s, e no Ferret em ${(s.start * spw).toFixed(3)} s`);
  });
  const keys = mid.tracks[0].filter((e) => e.meta === 0x59);
  const want = F.midi.keySig(score.song.key);
  check(keys.length && keys[0].t === 0 && (keys[0].data[0] << 24 >> 24) === want.sf && keys[0].data[1] === want.mi, `${name}.mid: a armadura do tom`);
  check(keys.length === 1 + score.sections.reduce((n, s, i, all) => n + ((s.key || score.song.key).name !== ((i ? all[i - 1].key : null) || score.song.key).name ? 1 : 0), 0), `${name}.mid: ${keys.length} armaduras`);
  // as notas: cada uma no instante (até 3 ms) e na altura do Ferret, na trilha do instrumento
  r.tracks.forEach((info, k) => {
    const evs = mid.tracks[k + 1];
    const tn = evs.find((e) => e.meta === 0x03);
    check(tn && new TextDecoder().decode(tn.data) === info.name, `${name}.mid: a trilha ${k + 1} chama ${info.name}`);
    const ons = evs.filter((e) => e.kind === 'on'), offs = evs.filter((e) => e.kind === 'off');
    // a armadura vai também em cada trilha de notas (o MuseScore lê a de cada trilha; sem ela, adivinha o tom)
    const tk = evs.filter((e) => e.meta === 0x59).map((e) => `${e.t}:${e.data[0]}:${e.data[1]}`).join(' ');
    check(info.drum ? tk === '' : tk === keys.map((e) => `${e.t}:${e.data[0]}:${e.data[1]}`).join(' '), `${name}.mid: as armaduras da trilha ${info.name} (${tk || 'nenhuma'})`);
    check(ons.length === offs.length && ons.length === info.notes, `${name}.mid: ${info.name} tem ${ons.length} notas e ${offs.length} solturas, e devia ter ${info.notes}`);
    check(ons.every((e) => e.ch === (info.drum ? 9 : info.channel - 1)), `${name}.mid: ${info.name} fora do canal ${info.channel}`);
    const inst = score.insts[info.name];
    const wantOn = new Map();
    for (const e of score.events) {
      if (e.inst !== info.name) continue;
      const n = inst.drum ? F.midi.drumNote(inst, e) : Math.round(e.midi);
      const key = `${n}|${Math.round(e.t * spw * 1000)}`;
      wantOn.set(key, { n, s: e.t * spw });
    }
    let bad = null;
    for (const e of ons) {
      const s = sec(e.t);
      let ok = false;
      for (let d = -3; d <= 3 && !ok; d++) if (wantOn.has(`${e.a}|${Math.round(s * 1000) + d}`)) ok = true;
      if (!ok) { bad = `${e.a} em ${s.toFixed(4)} s`; break; }
    }
    check(!bad, `${name}.mid: ${info.name} toca ${bad}, e o Ferret não`);
    check(ons.length === wantOn.size, `${name}.mid: ${info.name} tem ${ons.length} notas, e o Ferret toca ${wantOn.size} (contando as que começam juntas uma vez)`);
    // o instrumento: o do midi= (ou o do timbre) no tique 0; o pizz e o tremolo trocam e voltam
    const progs = evs.filter((e) => e.kind === 'program');
    if (!inst.drum) {
      const p0 = F.midi.programOf(inst);
      check(progs.length && progs[0].t === 0 && progs[0].a === p0, `${name}.mid: ${info.name} começa no instrumento ${progs[0] && progs[0].a}, e devia ser ${p0}`);
      // a nota que se curva (3b>3) e a nota entre as notas (o quarto de tom): o pitch bend no canal dela, que volta
      // ao meio quando cada uma solta; acima de
      // 2 semitons, o alcance aberto no tique 0 (o RPN 0)
      const bends = evs.filter((e) => e.kind === 'bend'), curved = score.events.filter((x) => x.inst === info.name && (x.path || (x.midi !== null && Math.abs(x.midi - Math.round(x.midi)) > 1e-6)));
      check(!!bends.length === !!curved.length && (info.bends || 0) === curved.length, `${name}.mid: ${info.name} tem ${bends.length} pitch bends e ${curved.length} notas que se curvam`);
      if (curved.length) {
        const R = Math.max(2, Math.ceil(Math.max(...curved.flatMap((x) => (x.path || [x.midi]).map((m) => Math.abs(m - Math.round(x.midi))))) - 1e-9));
        const rpn = evs.filter((e) => e.kind === 'cc' && e.t === 0 && [101, 100, 6].includes(e.a)).map((e) => `${e.a}:${e.v}`).join(' ');
        check(R > 2 ? rpn.startsWith(`101:0 100:0 6:${R}`) : rpn === '', `${name}.mid: ${info.name} curva até ${R} semitons, e o alcance do bend é "${rpn}"`);
        const last = bends[bends.length - 1];
        check(bends.every((e) => e.ch === info.channel - 1) && (last.a | (last.v << 7)) === 8192, `${name}.mid: ${info.name}: o pitch bend fora do canal ou sem voltar ao meio no fim`);
      }
      // cada nota no instrumento do jeito dela
      let bad2 = null;
      for (const e of score.events.filter((x) => x.inst === info.name)) {
        const tk = Math.round(F.midi.clocks(score).music(e.t) * mid.ppq * 4);
        const cur = progs.filter((x) => x.t <= tk).pop();
        if (cur.a !== F.midi.programFor(p0, e.art)) { bad2 = `a nota em ${tk} (${e.art || 'normal'}) no instrumento ${cur.a}`; break; }
      }
      check(!bad2, `${name}.mid: ${info.name}: ${bad2}`);
    }
    // a força: com dyn=, a força da nota é a do dyn= vezes o vel= (o 0.8 é o normal), e o CC1 começa no tique 0
    const cc1 = evs.filter((e) => e.kind === 'cc' && e.a === 1);
    check(info.dyn ? cc1.length && cc1[0].t === 0 : !cc1.length, `${name}.mid: ${info.name} tem ${cc1.length} CC1${info.dyn ? ', e devia começar no tique 0' : ', e não tem dyn='}`);
    if (info.dyn) {
      const vels = new Set(score.events.filter((x) => x.inst === info.name).map((x) => Math.max(1, Math.min(127, Math.round((x.dyn ?? F.lang.DYN_MF) * x.vel / 0.8 * 127)))));
      const odd = ons.find((e) => !vels.has(e.v));
      check(!odd, `${name}.mid: ${info.name} toca uma nota com a força ${odd && odd.v}, que nenhuma nota do Ferret tem (${[...vels].join(', ')})`);
    }
    // o legato: a nota ligada solta depois de a seguinte começar (uns 20 ms)
    if (score.events.some((x) => x.inst === info.name && x.tie)) {
      const over = offs.some((o) => ons.some((n) => n.t < o.t && n.t > o.t - mid.ppq / 4 && n.a !== o.a));
      check(over, `${name}.mid: ${info.name} tem notas ligadas (legato), e nenhuma encosta na seguinte`);
    }
  });
}

// ---------- a partitura, lida de volta ----------
// as partes: [{ id, measures: [{ number, items: [...] }] }], com cada coisa na ordem em que aparece
function readScore(text) {
  const tag = (x, t) => { const m = new RegExp(`<${t}>([^<]*)</${t}>`).exec(x); return m ? m[1] : null; };
  const parts = [];
  for (const pm of text.matchAll(/<part id="(P\d+)">([\s\S]*?)<\/part>/g)) {
    const measures = [];
    for (const mm of pm[2].matchAll(/<measure number="(\d+)">([\s\S]*?)<\/measure>/g)) {
      const items = [];
      for (const it of mm[2].matchAll(/<(note|backup|attributes|direction)\b[^>]*>([\s\S]*?)<\/\1>/g)) items.push({ kind: it[1], body: it[0], dur: Number(tag(it[0], 'duration') || 0) });
      measures.push({ number: Number(mm[1]), items });
    }
    parts.push({ id: pm[1], measures });
  }
  const list = [...text.matchAll(/<score-part id="(P\d+)"><part-name>([^<]*)<\/part-name>/g)].map((m) => ({ id: m[1], name: m[2].replace(/&amp;/g, '&') }));
  return { parts, list, tag };
}
const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
for (const file of MIDI) {
  const name = path.basename(file, '.ferret');
  const score = parse(file);
  if (!score.music) continue; // só de efeitos: a linha de comando não grava a partitura
  const r = F.partitura.encode(score, name);
  got.musicxml[name] = md5(r.text);
  if (!UPDATE) check(got.musicxml[name] === (ref.musicxml || {})[name], `${name}.musicxml mudou (node test/saidas.js --update, se foi de propósito)`);
  const x = readScore(r.text);
  check(x.parts.length === r.parts.length && x.list.length === r.parts.length, `${name}.musicxml: ${x.parts.length} partes, e o Ferret diz ${r.parts.length}`);
  const BAR = Math.round(score.barWn * F.partitura.D), ck = F.midi.clocks(score);
  // as seções, em cima da primeira parte
  const marks = [...r.text.matchAll(/<rehearsal>([^<]*)<\/rehearsal>/g)].map((m) => m[1]);
  check(marks.length === score.sections.length && marks.every((m, i) => m.startsWith(score.sections[i].name)), `${name}.musicxml: as seções em cima são ${marks.join(', ')}`);
  const tempos = []; // o andamento escrito: { u (divisões), q (semínimas por minuto) }
  x.parts.forEach((p, k) => {
    // (a pauta da bateria de um grupo: as notas das peças, cada uma com o instrumento dela, o da nota do General MIDI)
    const info = r.parts[k], inst = info.kit ? { drum: true } : score.insts[info.name];
    check(x.list[k].name === info.name, `${name}.musicxml: a parte ${p.id} chama ${x.list[k].name}, e devia ser ${info.name}`);
    check(p.measures.length === score.bars.length, `${name}.musicxml: ${info.name} tem ${p.measures.length} compassos, e a música ${score.bars.length}`);
    const tr = info.transpose ? info.transpose[1] + 12 * info.transpose[2] : 0;
    const ons = new Map();
    let slides = 0;
    let bad = null, start = 0, BARm = BAR;
    for (const m of p.measures) {
      // o tamanho do compasso: o do <time> da partitura (2+2+3 em cima soma 7), que é o do Ferret (meter= da seção)
      const tm = m.items.find((i) => i.kind === 'attributes' && i.body.includes('<time>'));
      if (tm) BARm = Math.round(String(x.tag(tm.body, 'beats')).split('+').reduce((a, b) => a + Number(b), 0) / Number(x.tag(tm.body, 'beat-type')) * F.partitura.D);
      const fm = F.lang.meterOf(score, score.bars[m.number - 1]);
      if (!bad && BARm !== Math.round(fm.meter[0] / fm.meter[1] * F.partitura.D)) bad = `o compasso ${m.number} está em ${BARm} divisões, e o Ferret diz ${fm.meter.join('/')}`;
      if (!bad && tm && fm.beats && x.tag(tm.body, 'beats') !== fm.beats.join('+')) bad = `o compasso ${m.number} tem os grupos ${x.tag(tm.body, 'beats')}, e o Ferret diz ${fm.beats.join('+')}`;
      // cada voz (de um backup ao outro) enche o compasso
      let cur = 0, pass = 0, prevStart = 0;
      const close = () => { if (pass !== BARm && !bad) bad = `o compasso ${m.number} tem uma voz de ${pass} divisões, e o compasso ${BARm}`; };
      for (const it of m.items) {
        if (it.kind === 'backup') { close(); cur -= it.dur; pass = 0; continue; }
        if (it.kind === 'direction' && k === 0) {
          const q = /<sound tempo="([\d.]+)"/.exec(it.body);
          if (q) tempos.push({ u: start + cur + Number(x.tag(it.body, 'offset') || 0), q: Number(q[1]) });
        }
        if (it.kind !== 'note') continue;
        const chord = it.body.includes('<chord/>');
        const at = chord ? prevStart : cur;
        if (!chord) { prevStart = cur; cur += it.dur; pass += it.dur; }
        if (it.body.includes('<rest')) continue;
        if (/<tie type="stop"\/>/.test(it.body)) continue;
        // (a nota onde o glissando chega é o caminho de uma nota que se curva: o Ferret começa a nota antes dela)
        if (/<slide type="stop"/.test(it.body)) { slides++; continue; }
        const u = start + at;
        let midi = null;
        if (info.kit) midi = Number((/<instrument id="P\d+-I(\d+)"/.exec(it.body) || [])[1]) - 1;
        else if (!inst.drum) {
          const step = x.tag(it.body, 'step'), alter = Number(x.tag(it.body, 'alter') || 0), oct = Number(x.tag(it.body, 'octave'));
          midi = (oct + 1) * 12 + STEP[step] + alter + tr;
        }
        ons.set(`${u}|${midi}`, true);
      }
      close();
      start += BARm;
    }
    check(!bad, `${name}.musicxml: ${info.name}: ${bad}`);
    // o Ferret: o começo escrito de cada nota (sem o balanço, o tempo solto e o dedilhado), e a altura
    const want = new Set();
    for (const e of score.events) {
      if (info.kit ? !info.kit.includes(e.inst) : e.inst !== info.name || (!inst.drum && e.midi === null)) continue;
      const w = e.w0 !== undefined ? e.w0 : score.tempoMap ? e.mu : e.tq !== undefined ? e.tq : e.t;
      want.add(`${Math.round(w * F.partitura.D)}|${info.kit ? F.midi.drumNote(score.insts[e.inst]) : inst.drum ? null : Math.round(e.midi * 2) / 2}`);
    }
    const extra = [...ons.keys()].find((k2) => !want.has(k2)), miss = [...want].find((k2) => !ons.has(k2));
    check(!extra && !miss, `${name}.musicxml: ${info.name}: ${extra ? `a nota ${extra} (divisão|midi) não está no Ferret` : `falta a nota ${miss} (divisão|midi)`}`);
    check(ons.size + slides === info.notes, `${name}.musicxml: ${info.name} tem ${ons.size + slides} notas, e o Ferret diz ${info.notes}`);
    const path = score.events.filter((e) => e.inst === info.name && e.path).reduce((s, e) => s + e.path.length, 0);
    check(slides === path && (info.bends || 0) === score.events.filter((e) => e.inst === info.name && e.path).length, `${name}.musicxml: ${info.name} tem ${slides} notas de chegada de glissando, e o caminho das notas que se curvam tem ${path}`);
    // as marcas de força: quem tem dyn= tem, quem não tem não tem
    const body = p.measures.map((m) => m.items.map((i) => i.body).join('')).join('');
    check(/<dynamics>/.test(body) === !!info.dyn, `${name}.musicxml: ${info.name} ${info.dyn ? 'tem dyn= e não tem' : 'não tem dyn= e tem'} marcas de força`);
    void ck;
  });
  // o relógio da partitura: cada seção começa (e a última acaba) no instante do Ferret, até 5 ms
  tempos.sort((a, b) => a.u - b.u);
  check(tempos.length && tempos[0].u === 0, `${name}.musicxml: o andamento não começa no compasso 1`);
  const secAt = (u) => { let sec = 0, at = 0, q = tempos[0].q; for (const t of tempos) { if (t.u > u) break; sec += (t.u - at) / (F.partitura.D / 4) * 60 / q; at = t.u; q = t.q; } return sec + (u - at) / (F.partitura.D / 4) * 60 / q; };
  const spw2 = 240 / score.song.tempo;
  for (const sct of score.sections) {
    const u0 = sct.mu !== undefined ? sct.mu : sct.start;
    const u1 = u0 + sct.bars * (sct.barWn || score.barWn);
    for (const [u, w] of [[u0, ck.wall(u0)], [u1, ck.wall(u1)]]) {
      const got2 = secAt(Math.round(u * F.partitura.D)), want2 = w * spw2;
      check(Math.abs(got2 - want2) < 0.005, `${name}.musicxml: na partitura, a seção ${sct.name} passa por ${got2.toFixed(3)} s, e no Ferret por ${want2.toFixed(3)} s`);
    }
  }
}

// ---------- a cifra na partitura: o acorde de cada compasso, quando muda, com o baixo e os dois de um compasso ----------
{
  const code = 'song tempo=100 key=C\ninst piano piano\ninst baixo bass\nchords c : I V/B vi7 IV,V\nsection a bars=4 chords=c\n  piano : chord 1/4 oct=4\n  baixo : root 1/2\narrange a\n';
  const sc = F.lang.parse(code, 'cifra.ferret'), xml = F.partitura.encode(sc, 'cifra').text;
  const hs = [...xml.matchAll(/<harmony[^>]*>(.*?)<\/harmony>/g)].map((m) => m[1].replace(/<staff>.*?<\/staff>/, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
  check(hs.join(' | ') === 'C major | G major B | A minor-seventh | F major | G major', `cifra: a partitura escreveu ${hs.join(' | ')}`);
  check(/<kind text="m7">/.test(xml), 'cifra: o Am7 sem o texto m7');
  check(!/<harmony/.test(F.partitura.encode(sc, 'cifra', { harmony: false }).text), 'cifra: { harmony: false } escreveu a cifra');
  check((() => { try { F.lang.parse(code.replace('vi7', 'BII'), 'x.ferret'); return false; } catch (e) { return /BII/.test(e.message); } })(), 'cifra: o BII não deu erro');
}

// ---------- o --musescore-check, sem o MuseScore: as partes sozinhas, o registro e o conserto ----------
{
  const MS = require('../cli/musescore');
  const r = F.partitura.encode(parse('test/casos/muse.ferret'), 'muse'), solos = MS.soloScores(r.text);
  check(solos.length === r.parts.length, `musescore: ${solos.length} partes sozinhas, e a partitura tem ${r.parts.length}`);
  solos.forEach((x, i) => {
    const one = readScore(x.xml);
    check(x.name === r.parts[i].name && one.parts.length === 1 && one.parts[0].measures.length === 1, `musescore: a parte ${r.parts[i].name} sozinha não é uma parte de um compasso`);
  });
  check(solos.find((x) => x.name === 'bateria').sound === 'drum.group.set', 'musescore: a bateria do grupo não leva o som do Drumset');
  const line = (who, what) => `2026-12-10T18:17:55.514 | INFO  | main_thread     | ${who} | ${what}`;
  const log = [
    line('ConverterController::convertFile', 'in: C:/x/muse.musicxml, out: C:/x/muse_musescore.wav'),
    line('SynthResolver::resolveSynth', 'invalid audio source params for trackId: 2'), line('MuseSamplerWrapper::initSampler', 'Successfully initialized sampler'),
    line('ConverterController::convertFile', 'in: C:/t/ferret_parte_1.musicxml, out: C:/t/ferret_parte_1.wav'),
    line('SynthResolver::resolveSynth', 'invalid audio source params for trackId: 0'), line('FluidSynth::init', 'synth inited'), line('MuseSamplerWrapper::initSampler', 'Successfully initialized sampler'),
    line('ConverterController::convertFile', 'in: C:/t/ferret_parte_2.musicxml, out: C:/t/ferret_parte_2.wav'),
    line('SynthResolver::resolveSynth', 'invalid audio source params for trackId: 0'), line('FluidSynth::init', 'synth inited'),
    line('SynthResolver::resolveSynth', 'invalid audio source params for trackId: 1'), line('FluidSynth::init', 'synth inited'),
  ].join('\r\n');
  const got2 = MS.partSounds(log);
  check(got2['ferret_parte_1.musicxml'] === true && got2['ferret_parte_2.musicxml'] === false, `musescore: o registro leu ${JSON.stringify(got2)}`);
  check(MS.advice({ name: 'chimbal', sound: 'metal.hi-hat' }, ['bumbo', 'caixa', 'chimbal']).includes('group bateria : bumbo caixa chimbal'), 'musescore: o conserto do chimbal sozinho');
  check(MS.advice({ name: 'sax', sound: 'wind.reed.saxophone.tenor' }).includes('Muse Woodwinds'), 'musescore: o conserto do sax');
  check(MS.advice({ name: 'baixo', sound: null }).includes('midi='), 'musescore: o conserto do timbre sem instrumento');
  check(MS.advice({ name: 'cb', sound: 'strings.contrabass' }).includes('midi=basses'), 'musescore: o conserto do contrabaixo sozinho');
  check(MS.advice({ name: 'cajon', sound: 'drum.cajon' }).includes('não têm o cajón'), 'musescore: o cajón, que os Muse Sounds não têm');
}

if (UPDATE) {
  fs.writeFileSync(REF, JSON.stringify(got, null, 2) + '\n');
  console.log(`saídas: referências regravadas (${Object.keys(got.stems).length} com canais, ${Object.keys(got.midi).length} MIDI, ${Object.keys(got.musicxml).length} partituras)`);
} else if (fails) {
  console.log(`saídas: ${fails} de ${checks} conferências falharam`);
  process.exitCode = 1;
} else console.log(`saídas ok: ${checks} conferências`);
