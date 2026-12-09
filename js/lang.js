/* Ferret — o leitor: texto .ferret -> lista de notas no tempo (a "partitura").
   O tempo aqui é medido em semibreves (1 = um compasso de 4/4); quem converte para segundos é o render.
   Erros param a leitura (FerretError, com arquivo, linha e coluna); avisos vão para a lista warnings. */
(function (F) {
  'use strict';
  const T = F.theory;

  const INST_TYPES = ['pluck', 'bell', 'pad', 'bass', 'kick', 'snare', 'clap', 'hat'];
  const DRUMS = new Set(['kick', 'snare', 'clap', 'hat']);
  const INST_OPTS = {
    common: ['vol', 'pan', 'reverb'],
    pluck: ['decay', 'bright'],
    bell: ['decay', 'bright'],
    pad: ['voices', 'detune', 'attack', 'release', 'cut', 'res', 'width'],
    bass: ['cut', 'res', 'env', 'attack', 'release', 'sub', 'drive'],
    kick: ['tune', 'decay'],
    snare: ['tune', 'decay', 'tone'],
    clap: ['decay', 'tone'],
    hat: ['decay', 'tone'],
  };
  // a faixa em que cada timbre soa bem (MIDI); fora dela o --check avisa
  const RANGE = { bass: [24, 60], pad: [36, 96], pluck: [36, 96], bell: [55, 108] };

  class FerretError extends Error {
    constructor(file, line, col, msg) {
      super(`${file}:${line}:${col} erro: ${msg}`);
      this.file = file; this.line = line; this.col = col; this.text = msg;
    }
  }

  // ---------- pedacinhos ----------
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hash(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  // # só é comentário no começo ou depois de um espaço (o 7# é sustenido)
  function stripComment(line) {
    for (let i = 0; i < line.length; i++) {
      if (line[i] === '#' && (i === 0 || /\s/.test(line[i - 1]))) return line.slice(0, i);
    }
    return line;
  }
  function words(line) {
    const out = [];
    const re = /\S+/g;
    let m;
    while ((m = re.exec(line))) out.push({ w: m[0], col: m.index + 1 });
    return out;
  }
  function fraction(s) {
    const m = /^(\d+)\/(\d+)$/.exec(s);
    if (m) return Number(m[1]) / Number(m[2]);
    const n = Number(s);
    return Number.isFinite(n) ? n : NaN;
  }
  function fmtFrac(x) {
    for (const d of [1, 2, 4, 8, 16, 32, 3, 6, 12, 24]) {
      const n = x * d;
      if (Math.abs(n - Math.round(n)) < 1e-9) return `${Math.round(n)}/${d}`;
    }
    return String(x);
  }

  function parse(text, file = 'arquivo.ferret') {
    const warnings = [];
    const warn = (line, col, msg, extra) => warnings.push(Object.assign({ file, line, col, text: msg, message: `${file}:${line}:${col} aviso: ${msg}` }, extra));
    const fail = (line, col, msg) => { const e = new FerretError(file, line, col, msg); e.warnings = warnings; throw e; };

    const song = { tempo: 100, key: T.parseKey('C'), meter: [4, 4], seed: 1, target: -16, room: 2.2, line: 0 };
    const insts = {}, chords = {}, patterns = {}, sections = {};
    let arrange = null, block = null;

    // separa as opções nome=valor do resto
    function splitOpts(ws, line, known) {
      const rest = [], opts = {};
      for (const x of ws) {
        const eq = x.w.indexOf('=');
        if (eq > 0) {
          const k = x.w.slice(0, eq), v = x.w.slice(eq + 1);
          if (known && !known.includes(k)) warn(line, x.col, `a opção ${k}= não existe aqui; ela é ignorada. Use: ${known.join(', ')}`);
          opts[k] = v; opts['@' + k] = x.col;
        } else rest.push(x);
      }
      return { rest, opts };
    }
    const num = (opts, k, def, line) => {
      if (opts[k] === undefined) return def;
      const v = fraction(String(opts[k]).replace(/lufs$/i, ''));
      if (!Number.isFinite(v)) fail(line, opts['@' + k], `${k}=${opts[k]} não é um número`);
      return v;
    };
    const velOpt = (opts, line, def) => {
      if (opts.vel === undefined) return [def, def];
      const m = /^([\d.]+)\.\.([\d.]+)$/.exec(opts.vel);
      if (m) return [Number(m[1]), Number(m[2])];
      const v = Number(opts.vel);
      if (!Number.isFinite(v)) fail(line, opts['@vel'], `vel=${opts.vel} deve ser um número (0.5) ou uma faixa (0.3..0.6)`);
      return [v, v];
    };

    // "nome : coisas" -> { name, after } ; aceita "nome:" grudado
    function colonSplit(ws) {
      if (ws.length && ws[0].w.endsWith(':') && ws[0].w.length > 1) return { name: ws[0], after: ws.slice(1) };
      if (ws.length >= 2 && ws[1].w === ':') return { name: ws[0], after: ws.slice(2) };
      return null;
    }

    const lines = text.replace(/^﻿/, '').split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      const ln = i + 1;
      const body = stripComment(lines[i]);
      if (!body.trim()) continue;
      const ws = words(body);
      const indented = /^\s/.test(body);

      if (indented) {
        if (!block) fail(ln, ws[0].col, 'linha recuada fora de um pattern ou section. Tire o recuo ou ponha um pattern/section antes.');
        if (block.kind === 'pattern') {
          const cs = colonSplit(ws);
          if (!cs) fail(ln, ws[0].col, `no pattern ${block.name}, cada linha é "instrumento : passos". Ex.: bumbo : x . . . x . . .`);
          const nm = cs.name.w.replace(/:$/, '');
          const { rest, opts } = splitOpts(cs.after, ln, ['step', 'oct', 'vel']);
          block.tracks.push({ inst: nm, instCol: cs.name.col, steps: rest, opts, line: ln });
        } else {
          if (ws[0].w === 'play') {
            const { rest, opts } = splitOpts(ws.slice(1), ln, ['vel']);
            if (!rest.length) fail(ln, ws[0].col, 'play sem pattern. Ex.: play batida tema');
            block.items.push({ kind: 'play', pats: rest, opts, line: ln });
            continue;
          }
          const cs = colonSplit(ws);
          if (!cs || !cs.after.length) fail(ln, ws[0].col, `na section ${block.name}, cada linha é "instrumento : chord hold", "instrumento : arp up 1/8", "instrumento : root 1/4" ou "play pattern".`);
          const nm = cs.name.w.replace(/:$/, '');
          const { rest, opts } = splitOpts(cs.after, ln, ['oct', 'vel', 'gate']);
          block.items.push({ kind: 'gen', inst: nm, instCol: cs.name.col, gen: rest, opts, line: ln });
        }
        continue;
      }

      block = null;
      const cmd = ws[0].w;
      if (cmd === 'song') {
        const { rest, opts } = splitOpts(ws.slice(1), ln, ['tempo', 'key', 'meter', 'seed', 'target', 'room']);
        if (rest.length) warn(ln, rest[0].col, `"${rest[0].w}" sobrando no song; as opções são nome=valor`);
        song.tempo = num(opts, 'tempo', 100, ln);
        if (song.tempo < 20 || song.tempo > 400) fail(ln, opts['@tempo'], `tempo=${song.tempo} fora da faixa (20 a 400 batidas por minuto)`);
        if (opts.key !== undefined) {
          song.key = T.parseKey(opts.key);
          if (!song.key) fail(ln, opts['@key'], `key=${opts.key}: não conheço esse tom. Use Dm (ré menor), D (ré maior), F#m, Bb…`);
        }
        if (opts.meter !== undefined) {
          const m = /^(\d+)\/(\d+)$/.exec(opts.meter);
          if (!m || !(Number(m[1]) > 0) || ![1, 2, 4, 8, 16].includes(Number(m[2]))) fail(ln, opts['@meter'], `meter=${opts.meter}: use a fórmula de compasso, como 4/4, 3/4 ou 6/8`);
          song.meter = [Number(m[1]), Number(m[2])];
        }
        song.seed = num(opts, 'seed', 1, ln);
        song.target = num(opts, 'target', -16, ln);
        song.room = num(opts, 'room', 2.2, ln);
        if (song.room < 0.1 || song.room > 12) fail(ln, opts['@room'], `room=${song.room}: a sala dura de 0.1 a 12 segundos`);
        song.line = ln;
      } else if (cmd === 'inst') {
        if (ws.length < 3) fail(ln, ws[0].col, 'inst precisa de nome e tipo. Ex.: inst harpa pluck decay=2');
        const name = ws[1].w, type = ws[2].w;
        if (!INST_TYPES.includes(type)) fail(ln, ws[2].col, `tipo de instrumento "${type}" não existe. Use: ${INST_TYPES.join(', ')}`);
        if (insts[name]) fail(ln, ws[1].col, `o instrumento ${name} já existe (linha ${insts[name].line})`);
        const known = INST_OPTS.common.concat(INST_OPTS[type]);
        const { rest, opts } = splitOpts(ws.slice(3), ln, known);
        for (const r of rest) {
          if (known.includes(r.w)) opts[r.w] = '1';
          else warn(ln, r.col, `"${r.w}" sobrando no inst ${name}; ele é ignorado`);
        }
        const o = {};
        for (const k of known) if (opts[k] !== undefined) o[k] = num(opts, k, 0, ln);
        insts[name] = { name, type, opts: o, line: ln, drum: DRUMS.has(type), index: Object.keys(insts).length };
      } else if (cmd === 'chords') {
        const cs = colonSplit(ws.slice(1));
        if (!cs) fail(ln, ws[0].col, 'chords precisa de nome e dois-pontos. Ex.: chords verso : i VI III VII');
        const name = cs.name.w.replace(/:$/, '');
        const list = [];
        for (const x of cs.after) {
          if (x.w === '|') continue;
          if (x.w === '-') {
            if (!list.length) fail(ln, x.col, 'o - repete o acorde de antes, e ainda não tem acorde');
            list.push(list[list.length - 1]);
            continue;
          }
          const c = T.parseChord(song.key, x.w);
          if (!c) fail(ln, x.col, `"${x.w}" não é um acorde. Use graus (i, VI, V7, ii°, bVII) ou nomes (Dm, Bb, C7, Fmaj7)`);
          list.push(c);
        }
        if (!list.length) fail(ln, ws[0].col, `chords ${name} sem acordes`);
        chords[name] = { name, list, line: ln, col: cs.name.col };
      } else if (cmd === 'pattern') {
        if (ws.length < 2) fail(ln, ws[0].col, 'pattern precisa de nome. Ex.: pattern batida');
        const { opts } = splitOpts(ws.slice(2), ln, ['step', 'oct', 'vel']);
        block = { kind: 'pattern', name: ws[1].w, opts, tracks: [], line: ln, col: ws[1].col };
        patterns[block.name] = block;
      } else if (cmd === 'section') {
        if (ws.length < 2) fail(ln, ws[0].col, 'section precisa de nome. Ex.: section a bars=8 chords=verso');
        const { opts } = splitOpts(ws.slice(2), ln, ['bars', 'chords']);
        block = { kind: 'section', name: ws[1].w, opts, items: [], line: ln, col: ws[1].col };
        sections[block.name] = block;
      } else if (cmd === 'arrange') {
        const { rest, opts } = splitOpts(ws.slice(1), ln, ['loop']);
        arrange = { list: rest, opts, line: ln };
      } else {
        fail(ln, ws[0].col, `não conheço "${cmd}". Os comandos são: song, inst, chords, pattern, section, arrange`);
      }
    }

    // o arrange que falta iria logo depois da última linha escrita
    let lastLine = lines.length;
    while (lastLine > 0 && !stripComment(lines[lastLine - 1]).trim() && !lines[lastLine - 1].trim()) lastLine--;
    if (!arrange) fail(lastLine + 1, 1, 'falta o arrange (a ordem das seções). Ex.: arrange intro a b a');
    if (!arrange.list.length) fail(arrange.line, 1, 'o arrange está vazio. Ex.: arrange intro a b a');

    // ---------- da escrita para as notas ----------
    const [mNum, mDen] = song.meter;
    const barWn = mNum / mDen; // um compasso, em semibreves
    const events = [], bars = [], secList = [];
    const key = song.key;
    const used = { patterns: new Set(), chords: new Set(), sections: new Set() };

    // um pattern vira notas: devolve { length (semibreves), notes:[{inst,t,dur,midi,vel,line}] }
    const patCache = {};
    function patternNotes(p) {
      if (patCache[p.name]) return patCache[p.name];
      const notes = [];
      let length = 0;
      for (const tr of p.tracks) {
        const inst = insts[tr.inst];
        if (!inst) fail(tr.line, tr.instCol, `o instrumento ${tr.inst} não existe. Crie com: inst ${tr.inst} pluck`);
        const o = Object.assign({}, p.opts, tr.opts);
        const step = o.step !== undefined ? fraction(o.step) : 1 / 16;
        if (!(step > 0)) fail(tr.line, tr.instCol, `step=${o.step} não é uma duração. Use 1/8, 1/16…`);
        const spb = barWn / step;
        if (Math.abs(spb - Math.round(spb)) > 1e-9) fail(tr.line, tr.instCol, `step=${o.step} não divide o compasso ${mNum}/${mDen}`);
        const oct = o.oct !== undefined ? Number(o.oct) : 4;
        const vel = velOpt(o, tr.line, 0.8);
        const rng = mulberry32(hash(`${song.seed}|${p.name}|${tr.inst}|${tr.line}`));
        const pick = () => vel[0] + (vel[1] - vel[0]) * rng();

        // conferir os compassos marcados com |
        let group = [], barNo = 1, idx = 0, sawBar = false;
        const checkGroup = (g, isEnd) => {
          if (!g.length) return;
          if (g.length !== Math.round(spb) && (sawBar || !isEnd)) {
            warn(tr.line, g[0].col, `o compasso ${barNo} de ${p.name}/${tr.inst} tem ${g.length} passos de ${fmtFrac(step)}, e o ${mNum}/${mDen} pede ${Math.round(spb)}. Tire ou junte notas.`);
          }
        };
        let cur = null;
        for (const s of tr.steps) {
          if (s.w === '|') { sawBar = true; checkGroup(group, false); group = []; barNo++; continue; }
          group.push(s);
          const t = idx * step;
          idx++;
          if (s.w === '.') { cur = null; continue; }
          if (s.w === '-') {
            if (cur) cur.dur += step;
            else if (idx === 1) warn(tr.line, s.col, `o - no começo de ${p.name}/${tr.inst} não segura nada (não tem nota antes). Use . para esperar.`);
            continue;
          }
          if (inst.drum) {
            if (s.w !== 'x' && s.w !== 'X') fail(tr.line, s.col, `${tr.inst} é bateria: use x (toca), X (forte), . (espera)`);
            cur = { inst: tr.inst, t, dur: step, midi: null, vel: s.w === 'X' ? 1 : pick(), line: tr.line, col: s.col, kind: 'pat' };
            notes.push(cur);
            continue;
          }
          let midi = null;
          const m = /^(\d+)([#b]?)([',]*)$/.exec(s.w);
          if (m) {
            if (Number(m[1]) < 1) fail(tr.line, s.col, 'os graus começam no 1');
            const shift = (m[3].match(/'/g) || []).length - (m[3].match(/,/g) || []).length;
            midi = T.degreeToMidi(key, Number(m[1]), m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0, shift, oct);
          } else midi = T.parseNoteName(s.w);
          if (midi === null) fail(tr.line, s.col, `"${s.w}" não é um passo. Use um grau (5, 7#, 3', 7,), uma nota (A4), - (segura) ou . (pausa)`);
          cur = { inst: tr.inst, t, dur: step, midi, vel: pick(), line: tr.line, col: s.col, kind: 'pat' };
          notes.push(cur);
        }
        checkGroup(group, true);
        if (!sawBar && idx % Math.round(spb) !== 0) {
          warn(tr.line, tr.instCol, `${p.name}/${tr.inst} tem ${idx} passos de ${fmtFrac(step)}: não fecha o compasso (${Math.round(spb)} por compasso)`);
        }
        length = Math.max(length, idx * step);
      }
      const res = { length: Math.max(barWn, Math.ceil(length / barWn - 1e-9) * barWn), notes };
      patCache[p.name] = res;
      return res;
    }

    let t0 = 0, loopStart = null;
    const occ = {};
    for (const sx of arrange.list) {
      const sec = sections[sx.w];
      if (!sec) fail(arrange.line, sx.col, `a seção ${sx.w} não existe. Crie com: section ${sx.w} bars=4`);
      used.sections.add(sx.w);
      if (arrange.opts.loop === sx.w && loopStart === null) loopStart = t0;
      occ[sx.w] = (occ[sx.w] || 0) + 1;
      const nBars = Number(sec.opts.bars || 4);
      if (!(nBars >= 1) || !Number.isInteger(nBars)) fail(sec.line, sec.opts['@bars'], `bars=${sec.opts.bars} deve ser um número inteiro, 1 ou mais`);
      const len = nBars * barWn;
      let prog = null;
      if (sec.opts.chords) {
        prog = chords[sec.opts.chords];
        if (!prog) fail(sec.line, sec.opts['@chords'], `os acordes ${sec.opts.chords} não existem. Crie com: chords ${sec.opts.chords} : i iv V i`);
        used.chords.add(prog.name);
      }
      const chordAt = (b) => (prog ? prog.list[b % prog.list.length] : null);
      secList.push({ name: sec.name, start: t0, bars: nBars, line: sec.line });
      for (let b = 0; b < nBars; b++) {
        const ch = chordAt(b);
        bars.push({ start: t0 + b * barWn, section: sec.name, chord: ch ? ch.name : '', pcs: ch ? [...new Set(ch.ints.map((i) => (ch.root + i) % 12))] : null });
      }

      for (const it of sec.items) {
        const rng = mulberry32(hash(`${song.seed}|${sec.name}|${occ[sx.w]}|${it.line}`));
        if (it.kind === 'play') {
          for (const px of it.pats) {
            const p = patterns[px.w];
            if (!p) fail(it.line, px.col, `o pattern ${px.w} não existe`);
            used.patterns.add(p.name);
            const pn = patternNotes(p);
            if (pn.length > len + 1e-9 && occ[sx.w] === 1) {
              warn(it.line, px.col, `o pattern ${p.name} tem ${pn.length / barWn} compassos e a seção ${sec.name} só ${nBars}: o fim dele não toca`);
            }
            const velMul = it.opts.vel !== undefined ? Number(it.opts.vel) : 1;
            for (let off = 0; off < len - 1e-9; off += pn.length) {
              for (const n of pn.notes) {
                if (off + n.t >= len - 1e-9) continue;
                events.push(Object.assign({}, n, { t: t0 + off + n.t, dur: Math.min(n.dur, len - off - n.t), vel: n.vel * velMul, play: it.line, pattern: p.name }));
              }
            }
          }
          continue;
        }
        const inst = insts[it.inst];
        if (!inst) fail(it.line, it.instCol, `o instrumento ${it.inst} não existe. Crie com: inst ${it.inst} pad`);
        const g = it.gen.map((x) => x.w);
        const vel = velOpt(it.opts, it.line, 0.8);
        const pick = () => vel[0] + (vel[1] - vel[0]) * rng();
        const kind = g[0];
        if (inst.drum) fail(it.line, it.gen[0].col, `${it.inst} é bateria: toque com um pattern e play`);
        if (!['chord', 'arp', 'root'].includes(kind)) fail(it.line, it.gen[0].col, `"${kind}" não é um gerador. Use chord hold, chord 1/4, arp up 1/8 ou root 1/4`);
        if (!prog) fail(it.line, it.gen[0].col, `"${kind}" precisa de acordes, e a seção ${sec.name} não tem chords=`);
        if (kind === 'chord') {
          const rate = g[1] === 'hold' || g[1] === undefined ? barWn : fraction(g[1]);
          if (!(rate > 0)) fail(it.line, it.gen[1].col, `chord ${g[1]}: use hold ou uma duração (1/4, 1/8)`);
          const gate = it.opts.gate !== undefined ? Number(it.opts.gate) : (g[1] === 'hold' || g[1] === undefined ? 1 : 0.8);
          const oct = it.opts.oct !== undefined ? Number(it.opts.oct) : 3;
          let prev = null;
          for (let b = 0; b < nBars; b++) {
            const v = T.voiceChord(chordAt(b), prev, 12 * (oct + 1) + 7);
            prev = v;
            for (let s = 0; s < barWn - 1e-9; s += rate) {
              const vv = pick();
              for (const midi of v) events.push({ inst: it.inst, t: t0 + b * barWn + s, dur: rate * gate, midi, vel: vv, line: it.line, kind: 'gen' });
            }
          }
        } else {
          const dir = kind === 'arp' ? g[1] : null;
          const rateTok = kind === 'arp' ? g[2] : g[1];
          if (kind === 'arp' && !['up', 'down', 'updown'].includes(dir)) fail(it.line, (it.gen[1] || it.gen[0]).col, 'arp precisa de direção: up, down ou updown. Ex.: arp up 1/8');
          const rate = fraction(rateTok || (kind === 'arp' ? '1/8' : '1/4'));
          if (!(rate > 0)) fail(it.line, it.gen[0].col, `"${rateTok}" não é uma duração. Use 1/4, 1/8, 1/16…`);
          const gate = it.opts.gate !== undefined ? Number(it.opts.gate) : 0.85;
          const oct = it.opts.oct !== undefined ? Number(it.opts.oct) : (kind === 'root' ? 2 : 4);
          for (let b = 0; b < nBars; b++) {
            const ch = chordAt(b);
            let seq;
            if (kind === 'root') {
              // o baixo fica numa faixa de uma oitava em volta do mi da oitava (oct=2: de sol# 1 a sol 2),
              // e não de dó a si: assim não pula uma oitava de ré para si bemol
              const lowB = 12 * (oct + 1) - 4;
              seq = [lowB + ((ch.root - lowB) % 12 + 12) % 12];
            } else {
              const tones = T.chordTones(ch, oct);
              const up = tones.concat([tones[0] + 12]);
              seq = dir === 'up' ? up : dir === 'down' ? up.slice().reverse() : up.concat(up.slice(1, -1).reverse());
            }
            let k = 0;
            for (let s = 0; s < barWn - 1e-9; s += rate, k++) {
              events.push({ inst: it.inst, t: t0 + b * barWn + s, dur: rate * gate, midi: seq[k % seq.length], vel: pick(), line: it.line, kind: 'gen' });
            }
          }
        }
      }
      t0 += len;
    }
    if (arrange.opts.loop !== undefined && loopStart === null) fail(arrange.line, arrange.opts['@loop'], `loop=${arrange.opts.loop}: essa seção não está no arrange`);

    // ---------- o que foi escrito e não toca ----------
    const playing = new Set(events.map((e) => e.inst));
    for (const n in insts) if (!playing.has(n)) warn(insts[n].line, 1, `o instrumento ${n} não toca em nenhuma seção`);
    for (const n in patterns) if (!used.patterns.has(n)) warn(patterns[n].line, patterns[n].col, `o pattern ${n} não toca: nenhuma seção tem play ${n}`);
    for (const n in chords) if (!used.chords.has(n)) warn(chords[n].line, chords[n].col, `os acordes ${n} não são usados: nenhuma seção tem chords=${n}`);
    for (const n in sections) if (!used.sections.has(n)) warn(sections[n].line, sections[n].col, `a seção ${n} não está no arrange, então não toca`);

    // ---------- notas fora da faixa do timbre (um aviso por linha) ----------
    const seen = new Set();
    for (const e of events) {
      if (e.midi === null) continue;
      const type = insts[e.inst].type, r = RANGE[type];
      if (!r || (e.midi >= r[0] && e.midi <= r[1])) continue;
      const k = `${e.line}|${e.inst}`;
      if (seen.has(k)) continue;
      seen.add(k);
      const fix = e.midi < r[0] ? 'Suba com oct= maior.' : 'Desça com oct= menor.';
      const bar = Math.floor(e.t / barWn + 1e-9) + 1;
      warn(e.line, 1, `o instrumento ${e.inst} (${type}) toca ${T.noteName(key, e.midi)} no compasso ${bar}, fora da faixa boa dele (${T.noteName(null, r[0])} a ${T.noteName(null, r[1])}). ${fix}`, { bars: [bar, bar] });
    }

    // ---------- nota fora do tom e do acorde, longa, num tempo forte (um aviso por passo escrito) ----------
    const scalePcs = new Set(key.scale.map((d) => (key.tonic + d) % 12));
    const half = mNum % 2 === 0 && mNum >= 4 ? barWn / 2 : null;
    const seenOut = new Set();
    for (const e of events) {
      if (e.kind !== 'pat' || e.midi === null || e.dur < 0.25 - 1e-9) continue;
      const bi = Math.floor(e.t / barWn + 1e-9), pos = e.t - bi * barWn;
      const strong = Math.abs(pos) < 1e-9 || (half !== null && Math.abs(pos - half) < 1e-9);
      const pcs = bars[bi] && bars[bi].pcs;
      const pc = ((e.midi % 12) + 12) % 12;
      if (!strong || !pcs || scalePcs.has(pc) || pcs.includes(pc)) continue;
      const k = `${e.line}|${e.col}`;
      if (seenOut.has(k)) continue;
      seenOut.add(k);
      warn(e.line, e.col, `o instrumento ${e.inst} toca ${T.noteName(key, e.midi)} no compasso ${bi + 1}, num tempo forte, e ela não é do tom (${key.name}) nem do acorde (${bars[bi].chord}). Se foi sem querer, confira o grau: o # e o b sobem e descem meio tom.`, { bars: [bi + 1, bi + 1] });
    }

    events.sort((a, b) => a.t - b.t || (a.midi || 0) - (b.midi || 0) || (a.inst < b.inst ? -1 : a.inst > b.inst ? 1 : 0));
    warnings.sort((a, b) => a.line - b.line || a.col - b.col);
    return { file, song, insts, events, bars, sections: secList, barWn, totalWn: t0, loopStart, loopLine: arrange.line, warnings };
  }

  F.lang = { parse, FerretError, mulberry32, hash, fmtFrac, INST_TYPES, INST_OPTS, RANGE };
})(globalThis.Ferret = globalThis.Ferret || {});
