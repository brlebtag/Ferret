/* Ferret — os relatórios: --info (a música por inteiro), --at (um compasso ou um instante: as linhas que tocam
   ali), --diff (o que mudou de uma versão para outra) e --notes (a conversa: as notas, os pedidos e as escolhas).
   Cada um tem duas partes: os números (infoData, atData…, que o --json mostra como estão) e o texto em português
   feito com eles. Recebem a partitura e o som (render com stems). */
(function (F) {
  'use strict';
  const A = F.analyze;
  const { noteName } = F.theory;
  // o nome de uma nota, com o caminho da que se curva (Eb4>E4)
  const bentName = (key, e) => noteName(key, e.midi) + (e.path ? e.path.map((m) => '>' + noteName(key, m)).join('') : '');

  const fmt = (v, d = 1) => (Number.isFinite(v) ? v.toFixed(d).replace('.', ',') : '—');
  const signed = (v, d = 1) => (v > 0 ? '+' : '') + fmt(v, d);
  const clock = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0').replace('.', ',')}`;
  const hz = (r) => (r ? `${A.fmtHz(r.lo)} a ${A.fmtHz(r.hi)} Hz (mais forte perto de ${A.fmtHz(r.peak)})` : '—');
  const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
  const finite = (v) => (Number.isFinite(v) ? v : null);

  // uma tabela de texto: as colunas alinhadas pela mais larga
  function table(rows, indent = '  ') {
    const w = [];
    for (const r of rows) r.forEach((c, i) => { w[i] = Math.max(w[i] || 0, String(c).length); });
    return rows.map((r) => indent + r.map((c, i) => (i === r.length - 1 ? String(c) : String(c).padEnd(w[i]))).join('   ').trimEnd());
  }

  const barSec = (score) => score.barWn * 240 / score.song.tempo;
  // o compasso (do 0) em que começa uma seção ou o loop; com tempo= nas seções, pela tabela dos compassos
  const barOf = (score, t) => (score.tempoMap ? F.lang.barAt(score, t) : Math.round(t / score.barWn));
  const sampleOf = (score, out, sec) => Math.round(sec * out.sr);
  const barsText = (a, b) => (a === b ? `compasso ${a}` : `compassos ${a} a ${b}`);

  // o volume (LUFS) de cada instrumento em cada trecho ([a, b], em amostras), no volume final. Uma volta só pelos
  // canais: numa música longa, cada canal é calculado de novo quando é pedido
  function stemLufsIn(score, out, ranges) {
    const res = ranges.map(() => ({}));
    for (const n in out.stems) {
      const s = out.stems[n];
      ranges.forEach(([a, b], k) => { res[k][n] = A.sliceLufs(s.L, s.R, out.sr, a, b, out.master.gainDb); });
    }
    return res;
  }
  // quem soa num trecho, do mais forte para o mais fraco: [{ name, lufs }]
  const byLoudness = (r) => Object.entries(r).filter(([, v]) => Number.isFinite(v)).sort((x, y) => y[1] - x[1]).map(([name, lufs]) => ({ name, lufs }));
  const loudest = (score, out, a, b) => byLoudness(stemLufsIn(score, out, [[a, b]])[0]);

  // as linhas do código que tocam entre t0 e t1 (em semibreves), com as notas de cada uma
  function playingLines(score, text, t0, t1) {
    const lines = text.split(/\r?\n/);
    const groups = new Map();
    for (const e of score.events) {
      if (e.t < t0 - 1e-9 || e.t >= t1 - 1e-9) continue;
      const k = `${e.line}|${e.play || 0}|${e.inst}`;
      if (!groups.has(k)) groups.set(k, { line: e.line, src: (lines[e.line - 1] || '').trim(), inst: e.inst, pattern: e.pattern || null, play: e.play || null, drum: !!score.insts[e.inst].drum, evs: [] });
      groups.get(k).evs.push(e);
    }
    return [...groups.values()].sort((x, y) => x.line - y.line || x.inst.localeCompare(y.inst));
  }

  // ---------- --info ----------
  function infoData(score, out) {
    const { song, insts, events, bars } = score;
    const an = A.analyze(score, out);
    const d = {
      file: score.file, tempo: song.tempo, key: song.key.name, meter: song.meter.join('/'), seed: song.seed, bars: bars.length,
      songSec: out.songSec, tailSec: out.tailSec, lufs: out.master.lufs, target: song.target, peak: out.master.peak,
      limiterDb: out.master.limiterDb, loop: null, sections: [], insts: [],
    };
    if (out.loop) {
      const lb = barOf(score, score.loopStart);
      d.loop = { bar: lb + 1, section: bars[lb].section, sec: out.loop.loopSec, seamOk: out.loop.seam.ok };
    }
    for (const s of score.sections) {
      const b0 = barOf(score, s.start);
      const a = sampleOf(score, out, s.start * 240 / song.tempo);
      const b = score.tempoMap ? sampleOf(score, out, s.end * 240 / song.tempo) : a + sampleOf(score, out, s.bars * barSec(score));
      // (o compasso da seção, o rubato e a fermata, só quando ela tem)
      d.sections.push(Object.assign({ name: s.name, from: b0 + 1, to: b0 + s.bars, chords: bars.slice(b0, b0 + s.bars).map((x) => x.chord || ''), lufs: A.sliceLufs(out.L, out.R, out.sr, a, b) },
        s.meter ? { meter: s.meter.join('/') } : {}, s.beats && s.meter ? { beats: s.beats.join('+') } : {}, s.rubato ? { rubato: s.rubato } : {}, s.fermata ? { fermata: s.fermata } : {}));
    }
    for (const n in insts) {
      const evs = events.filter((e) => e.inst === n);
      const ps = evs.filter((e) => e.midi !== null).flatMap((e) => (e.path ? [e.midi].concat(e.path) : [e.midi]));
      const r = an.insts[n] && an.insts[n].range;
      d.insts.push({
        name: n, type: insts[n].type, line: insts[n].line, drum: !!insts[n].drum, notes: evs.length,
        // (a parte que vem do MuseScore: o som guardado, e o ganho que acertou ele na força da conta)
        ...(score.external && score.external[n] ? { musescore: { gainDb: score.external[n].gainDb } } : {}),
        low: ps.length ? noteName(song.key, Math.min(...ps)) : null, high: ps.length ? noteName(song.key, Math.max(...ps)) : null,
        lufs: out.stemLufs ? finite(out.stemLufs[n]) : null, hz: r ? { lo: r.lo, hi: r.hi, peak: r.peak } : null,
      });
    }
    // a conta (só na linha de comando, out.calc): quanto tempo levou e o pico de memória, lido no fim (as medidas
    // acima também gastam)
    if (out.calc) d.calc = { sec: Math.round(out.calc.sec * 10) / 10, peakMemoryMB: Math.round(out.calc.peakMB()) };
    return d;
  }
  function info(score, out) {
    const d = infoData(score, out);
    const L = [];
    L.push(`${d.file}: ${d.tempo} bpm, ${d.key}, ${d.meter}, seed ${d.seed}, ${d.bars} compassos`);
    L.push(`duração: ${fmt(d.songSec)} s de música + ${fmt(d.tailSec)} s de cauda`);
    L.push(`volume: ${fmt(d.lufs)} LUFS (meta ${d.target}), pico ${fmt(d.peak)} dBFS, o limitador apertou ${fmt(d.limiterDb)} dB`);
    if (d.loop) L.push(`loop: do compasso ${d.loop.bar} (seção ${d.loop.section}) ao fim, ${fmt(d.loop.sec)} s, ${d.loop.seamOk ? 'sem estalo na emenda' : 'PODE ESTALAR NA EMENDA'}`);
    else L.push('loop: não tem (o arrange não tem loop=)');
    if (d.calc) L.push(`a conta: ${fmt(d.calc.sec)} s, pico de memória ${d.calc.peakMemoryMB < 1000 ? `${d.calc.peakMemoryMB} MB` : `${fmt(d.calc.peakMemoryMB / 1024)} GB`}`);

    L.push('', 'seções, na ordem do arrange');
    const sr = [['compassos', 'seção', 'acordes', 'volume']];
    const extra = (s) => [s.meter ? `${s.meter}${s.beats ? ` em ${s.beats}` : ''}` : '', s.rubato ? `rubato ${s.rubato}` : '', s.fermata ? `fermata ${s.fermata}` : ''].filter(Boolean).join(', ');
    for (const s of d.sections) sr.push([s.to > s.from ? `${s.from} a ${s.to}` : `${s.from}`, extra(s) ? `${s.name} (${extra(s)})` : s.name, s.chords.map((c) => c || '—').join(' '), `${fmt(s.lufs)} LUFS`]);
    L.push(...table(sr));

    L.push('', 'instrumentos');
    const ir = [['nome', 'tipo', 'linha', 'notas', 'do grave ao agudo', 'sozinho', 'onde soa']];
    for (const i of d.insts) {
      ir.push([i.name, i.musescore ? `MuseScore (${i.type} sem ele)` : i.type, i.line, `${i.notes}${i.drum ? ' batidas' : ''}`, i.low ? `${i.low} a ${i.high}` : '—', i.lufs !== null ? `${fmt(i.lufs, 0)} LUFS` : 'mudo', hz(i.hz)]);
    }
    L.push(...table(ir));
    return L.join('\n');
  }

  // ---------- --at ----------
  // onde: { bar: 9 } (1 em diante) ou { sec: 42.5 }. Devolve os números, ou { error }.
  function atData(score, out, where, text) {
    const { song, bars, events } = score;
    const bs = barSec(score);
    let bi, tw = null;
    if (where.bar !== undefined) {
      bi = where.bar - 1;
      if (!(bi >= 0 && bi < bars.length)) return { error: `a música tem ${bars.length} compassos; não tem o compasso ${where.bar}` };
    } else {
      tw = where.sec;
      if (tw < 0) return { error: 'o tempo começa em 0:00' };
      if (tw >= out.songSec) return { tail: true, sec: tw, songSec: out.songSec, tailSec: out.tailSec, bars: bars.length };
      bi = Math.min(bars.length - 1, score.tempoMap ? F.lang.barAt(score, tw * song.tempo / 240) : Math.floor(tw / bs + 1e-9));
    }
    const bar = bars[bi];
    const a = score.tempoMap ? F.lang.barStart(score, bi) * 240 / song.tempo : bi * bs, b = score.tempoMap ? F.lang.barStart(score, bi + 1) * 240 / song.tempo : a + bs;
    const secs = score.sections.filter((s) => s.name === bar.section);
    const d = {
      bar: bi + 1, bars: bars.length, section: bar.section,
      occurrence: secs.length > 1 ? secs.findIndex((s) => bi >= barOf(score, s.start) && bi < barOf(score, s.start) + s.bars) + 1 : null,
      chord: bar.chord || '', from: a, to: b,
    };
    // o compasso de outro tamanho (meter= na seção): 7/8, e os grupos
    if (bar.meter || bar.beats) { const m = F.lang.meterOf(score, bar); d.meter = m.meter.join('/') + (m.beats ? ` (${m.beats.join('+')})` : ''); }
    // o volume ali e quem soa mais
    const sa = sampleOf(score, out, a), sb = sampleOf(score, out, b);
    d.lufs = A.sliceLufs(out.L, out.R, out.sr, sa, sb);
    d.insts = loudest(score, out, sa, sb);
    // no instante pedido: o que soa
    if (tw !== null) {
      // o tempo no compasso dele (no 7/8 de uma seção, a colcheia)
      const bm = F.lang.meterOf(score, bar).meter, beatWn = 1 / bm[1], bw = bm[0] / bm[1];
      const sounding = new Map();
      for (const e of events) {
        if (!(e.t * 240 / song.tempo <= tw + 1e-9 && tw < (e.t + e.dur) * 240 / song.tempo)) continue;
        if (!sounding.has(e.inst)) sounding.set(e.inst, []);
        sounding.get(e.inst).push(e.midi === null ? 'x' : bentName(song.key, e));
      }
      d.at = { sec: tw, beat: Math.floor((score.tempoMap ? (tw - a) / (b - a) : tw / bs - bi) * bw / beatWn + 1e-9) + 1, sounding: [...sounding].map(([inst, notes]) => ({ inst, notes })) };
    }
    // o timbre que uma seção muda neste compasso (cut=400>4000): de quanto a quanto ele vai aqui
    const AV = F.lang.autoValue, w0 = F.lang.barStart(score, bi), w1 = F.lang.barStart(score, bi + 1);
    // (a força vai com os nomes da partitura: dyn=pp>f)
    const tone = (score.autos || []).filter((a) => a.t0 < w1 - 1e-9 && a.t1 > w0 + 1e-9).map((a) => {
      const tx = a.key === 'dyn' ? dynTxt : numTxt;
      // o balanço (cut=300~2400@1/8): quantas voltas ele dá neste compasso
      // (o do inst vale em toda seção que não escreve a mesma opção: wholeSong)
      if (a.lfo) return Object.assign({ line: a.line, inst: a.inst, key: a.key, written: lfoTxt(a.lfo) + (a.lfo.preset ? ` (o do ${score.insts[a.inst].type})` : ''), turns: +(F.lang.lfoPhase(a.lfo, Math.min(w1, a.t1)) - F.lang.lfoPhase(a.lfo, Math.max(w0, a.t0))).toFixed(2) }, a.whole ? { wholeSong: true } : {});
      return { line: a.line, inst: a.inst, key: a.key, written: a.a === a.b ? tx(a.a) : `${tx(a.a)}>${tx(a.b)}`,
        from: AV(a, (w0 - a.t0) / (a.t1 - a.t0)), to: AV(a, (w1 - a.t0) / (a.t1 - a.t0)) };
    });
    if (tone.length) d.tone = tone;
    // as linhas que tocam no compasso: as notas em ordem, as que começam juntas unidas por +
    d.lines = playingLines(score, text, w0, w1).map((g) => {
      const l = { line: g.line, src: g.src, inst: g.inst, pattern: g.pattern, play: g.play, drum: g.drum, count: g.evs.length };
      if (!g.drum) {
        const onsets = [];
        for (const e of g.evs.slice().sort((x, y) => x.t - y.t || x.midi - y.midi)) {
          const last = onsets[onsets.length - 1], nm = bentName(song.key, e);
          if (last && Math.abs(last.t - e.t) < 1e-9) last.n.push(nm); else onsets.push({ t: e.t, n: [nm] });
        }
        l.notes = onsets.map((o) => o.n.join('+'));
      }
      return l;
    });
    return d;
  }
  // o texto de uma linha que toca (do --at e do --notes)
  const viaText = (l) => (!l.play ? '' : l.play === l.line ? `pattern ${l.pattern}, pelo with=` : `pattern ${l.pattern}, tocado pela linha ${l.play}`);
  const andList = (xs) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} e ${xs[xs.length - 1]}` : xs.join(''));
  function at(score, out, where, text) {
    const d = atData(score, out, where, text);
    if (d.error) return d;
    if (d.tail) return { text: `${clock(d.sec)} já é a cauda: a música acaba em ${clock(d.songSec)} (o fim do compasso ${d.bars}), e a cauda vai até ${clock(d.songSec + d.tailSec)}.` };
    const R = [];
    R.push(`compasso ${d.bar} de ${d.bars} · seção ${d.section}${d.occurrence ? `, a ${d.occurrence}ª vez dela` : ''} ${d.meter ? `· em ${d.meter} ` : ''}· acorde ${d.chord || '—'} · de ${clock(d.from)} a ${clock(d.to)}`);
    R.push(`volume ali: ${fmt(d.lufs)} LUFS; cada um sozinho: ${d.insts.map((i) => `${i.name} ${fmt(i.lufs, 0)}`).join(', ') || 'ninguém'}`);
    if (d.at) R.push(`em ${clock(d.at.sec)} (tempo ${d.at.beat} do compasso) soam: ${d.at.sounding.map((s) => `${s.inst} ${s.notes.join('+')}`).join(', ') || 'nada (pausa)'}`);
    R.push('', 'as linhas que tocam aqui:');
    if (!d.lines.length) R.push('  nenhuma: o compasso é só pausa');
    // a linha de um grupo (cordas : chord hold) toca em vários instrumentos: ela sai uma vez, com cada um embaixo
    const same = (x, y) => x && y && x.line === y.line && x.play === y.play;
    d.lines.forEach((l, i) => {
      const many = same(l, d.lines[i - 1]) || same(l, d.lines[i + 1]), who = many ? `${l.inst}, ` : '';
      if (!same(l, d.lines[i - 1])) R.push(`  linha ${l.line}: ${l.src}${l.play ? `   (${viaText(l)})` : ''}`);
      if (l.drum) {
        R.push(`    ${who}${l.count} batida${l.count > 1 ? 's' : ''}`);
        // o rhythm samba: a parte deste instrumento, em x e ., para copiar num pattern e mudar à mão
        const m = /:\s*rhythm\s+(.*)$/.exec(F.lang.stripComment ? F.lang.stripComment(l.src) : l.src);
        const inst = score.insts[l.inst];
        const rp = m && inst ? F.lang.rhythmPart(m[1].trim().split(/\s+/), inst.type, l.inst) : null;
        if (rp && !rp.error) R.push(`    a parte ${rp.part} do rhythm ${rp.name}${rp.side ? ` (o lado ${rp.side})` : ''}, ${rp.r.parts[rp.part].what}: ${rp.grid.join(' ')}`);
        return;
      }
      R.push(`    ${who}${l.count} nota${l.count > 1 ? 's' : ''}: ${l.notes.slice(0, 16).join(' ')}${l.notes.length > 16 ? ` … (mais ${l.notes.length - 16})` : ''}`);
    });
    if (d.tone) {
      // o mesmo timbre numa linha de grupo: os instrumentos juntos
      const tx = (t) => `${t.key}=${t.written}${t.turns !== undefined ? `, neste compasso ${numTxt(t.turns)} ${t.turns === 1 ? 'volta' : 'voltas'}` : ''}${Math.abs(t.from - t.to) > 1e-9 ? `, neste compasso de ${(t.key === 'dyn' ? dynTxt : numTxt)(t.from)} a ${(t.key === 'dyn' ? dynTxt : numTxt)(t.to)}` : ''}`;
      // primeiro o que a seção muda; depois o balanço escrito no inst, que vale na música inteira
      for (const [whole, title] of [[false, 'o timbre que a seção muda aqui:'], [true, 'o balanço escrito no inst, aqui:']]) {
        const rows = new Map();
        for (const t of d.tone) {
          if (!!t.wholeSong !== whole) continue;
          const k = `${t.line}|${tx(t)}`;
          if (!rows.has(k)) rows.set(k, { line: t.line, insts: [], text: tx(t) });
          rows.get(k).insts.push(t.inst);
        }
        if (!rows.size) continue;
        R.push('', title);
        for (const r of rows.values()) R.push(`  linha ${r.line}: ${andList(r.insts)} ${r.text}`);
      }
    }
    return { text: R.join('\n') };
  }

  // um número para ler: a frequência sem casas, o resto com até duas
  // a força: o nome da partitura (pp), ou o número, quando ela fica entre dois nomes
  const dynTxt = (v) => { const w = F.lang.dynName(v); return /^[a-z]+$/.test(w) ? w : numTxt(v); };
  const numTxt = (v) => (typeof v !== 'number' ? String(v) : String(+v.toFixed(Math.abs(v) >= 100 ? 0 : 2)).replace('.', ','));
  // o balanço como foi escrito, com o jeito quando não é o sine: cut=300~2400@1/8 tri
  const lfoTxt = (L) => `${L.text}${L.shape && L.shape !== 'sine' ? ` ${L.shape}` : ''}`;

  // ---------- --diff ----------
  // o que estava travado (lock) na versão de antes e não está igual na de agora: cada bloco travado procurado,
  // linha por linha, no texto novo. opts: { oldText, newText }
  function lockedChanges(old, oldText, newText) {
    if (!old.talk || !oldText || !newText) return [];
    const was = oldText.replace(/^﻿/, '').split(/\r?\n/).map((l) => l.trimEnd());
    const now = newText.replace(/^﻿/, '').split(/\r?\n/).map((l) => l.trimEnd());
    const res = [];
    for (const lk of old.talk.locks) {
      const block = was.slice(lk.from - 1, lk.to);
      let found = false;
      for (let i = 0; i + block.length <= now.length && !found; i++) found = block.every((l, j) => now[i + j] === l);
      if (found) continue;
      // a mesma linha (o comando e o nome) ainda existe? então mudou; senão, saiu
      const head = block[0].trim().split(/\s+/).slice(0, block[0].startsWith(' ') ? 1 : 2).join(' ');
      const at = now.findIndex((l) => l.trim() === head || l.trim().startsWith(head + ' '));
      res.push({ from: lk.from, to: lk.to, head: block[0].trim(), status: at >= 0 ? 'mudou' : 'saiu', line: at >= 0 ? at + 1 : null });
    }
    return res;
  }

  const SONG_KEYS = [
    ['tempo', (s) => s.tempo, (o, n) => `tempo ${o} → ${n} bpm`],
    ['key', (s) => s.key.name, (o, n) => `tom ${o} → ${n}`],
    ['meter', (s) => s.meter.join('/'), (o, n) => `compasso ${o} → ${n}`],
    ['seed', (s) => s.seed, (o, n) => `seed ${o} → ${n}`],
    ['target', (s) => s.target, (o, n) => `meta ${o} → ${n} LUFS`],
    ['room', (s) => s.room, (o, n) => `room ${o} → ${n}`],
  ];
  function diffData(nw, outN, old, outO, opts = {}) {
    const d = { file: nw.file, old: old.file, song: {}, locked: lockedChanges(old, opts.oldText, opts.newText) };
    for (const [k, get] of SONG_KEYS) if (get(nw.song) !== get(old.song)) d.song[k] = [get(old.song), get(nw.song)];
    if (nw.bars.length !== old.bars.length) d.song.bars = [old.bars.length, nw.bars.length];
    const arrN = nw.sections.map((s) => s.name).join(' '), arrO = old.sections.map((s) => s.name).join(' ');
    if (arrN !== arrO) d.song.arrange = [arrO, arrN];

    // as notas: casadas por instrumento e momento
    const key = (e) => `${e.inst}|${e.t.toFixed(6)}`;
    const group = (evs) => { const m = new Map(); for (const e of evs) { const k = key(e); if (!m.has(k)) m.set(k, []); m.get(k).push(e); } return m; };
    const gn = group(nw.events), go = group(old.events);
    const per = new Map(); // "compasso|inst" -> { bar, inst, lines, oldLines, more, less, swaps, durs }
    const slot = (e, sc) => {
      const bar = F.lang.barAt(sc, e.t) + 1;
      const k = `${String(bar).padStart(5, '0')}|${e.inst}`;
      if (!per.has(k)) per.set(k, { bar, inst: e.inst, lines: new Set(), oldLines: new Set(), more: 0, less: 0, swaps: [], durs: 0 });
      return per.get(k);
    };
    const n = { more: 0, less: 0, swaps: 0, durs: 0, vels: 0 };
    const nameOf = (sc, e) => (e.midi === null ? 'x' : bentName(sc.song.key, e));
    const pathOf = (e) => (e.path ? e.path.join('>') : '');
    for (const [k, en] of gn) {
      const eo = go.get(k) || [];
      const a = en.slice().sort((x, y) => (x.midi || 0) - (y.midi || 0)), b = eo.slice().sort((x, y) => (x.midi || 0) - (y.midi || 0));
      const m = Math.min(a.length, b.length);
      for (let i = 0; i < m; i++) {
        const s = slot(a[i], nw);
        if (a[i].midi !== b[i].midi || pathOf(a[i]) !== pathOf(b[i])) { s.swaps.push(`${nameOf(old, b[i])} → ${nameOf(nw, a[i])}`); s.lines.add(a[i].line); n.swaps++; }
        else if (Math.abs(a[i].dur - b[i].dur) > 1e-9) { s.durs++; s.lines.add(a[i].line); n.durs++; }
        else if (Math.abs(a[i].vel - b[i].vel) > 1e-9) { n.vels++; }
      }
      for (let i = m; i < a.length; i++) { const s = slot(a[i], nw); s.more++; s.lines.add(a[i].line); n.more++; }
      for (let i = m; i < b.length; i++) { const s = slot(b[i], old); s.less++; s.oldLines.add(b[i].line); n.less++; }
    }
    for (const [k, eo] of go) {
      if (gn.has(k)) continue;
      for (const e of eo) { const s = slot(e, old); s.less++; s.oldLines.add(e.line); n.less++; }
    }
    n.bars = [...per.entries()].sort((x, y) => (x[0] < y[0] ? -1 : 1)).map(([, s]) => s)
      .filter((s) => s.more || s.less || s.swaps.length || s.durs)
      .map((s) => ({ bar: s.bar, inst: s.inst, lines: [...s.lines].sort((x, y) => x - y), oldLines: [...s.oldLines].sort((x, y) => x - y), swaps: s.swaps, more: s.more, less: s.less, durs: s.durs }));
    d.notes = n;

    // o timbre que as seções mudam (cut=400>4000): o que entrou, saiu ou mudou
    const akey = (a) => `${a.inst}|${a.key}|${a.t0.toFixed(6)}`, tx = (a) => (a.key === 'dyn' ? dynTxt : numTxt), wr = (a) => (a.lfo ? lfoTxt(a.lfo) : a.a === a.b ? tx(a)(a.a) : `${tx(a)(a.a)}>${tx(a)(a.b)}`);
    const aN = new Map((nw.autos || []).map((a) => [akey(a), a])), aO = new Map((old.autos || []).map((a) => [akey(a), a]));
    const tone = [];
    for (const [k, a] of aN) {
      const o = aO.get(k);
      if (!o || o.a !== a.a || o.b !== a.b || wr(o) !== wr(a)) tone.push({ bar: F.lang.barAt(nw, a.t0) + 1, inst: a.inst, key: a.key, line: a.line, was: o ? wr(o) : null, now: wr(a) });
    }
    for (const [k, o] of aO) if (!aN.has(k)) tone.push({ bar: F.lang.barAt(old, o.t0) + 1, inst: o.inst, key: o.key, line: null, was: wr(o), now: null });
    tone.sort((x, y) => x.bar - y.bar || (x.inst < y.inst ? -1 : 1));
    if (tone.length) d.tone = tone;

    // o som
    const same = outN.L.length === outO.L.length && outN.L.every((v, i) => v === outO.L[i]) && outN.R.every((v, i) => v === outO.R[i]);
    if (same) { d.sound = { same: true }; return d; }
    // a música é levada à meta: quando um instrumento sobe, o ganho final desce e todos descem junto.
    // Por isso cada instrumento é comparado sem esse ganho (o que mudou nele mesmo).
    const dGain = outN.master.gainDb - outO.master.gainDb;
    const snd = {
      same: false, lufs: [outO.master.lufs, outN.master.lufs], peak: [outO.master.peak, outN.master.peak],
      limiterDb: [outO.master.limiterDb, outN.master.limiterDb], sec: [outO.songSec, outN.songSec], gainDb: dGain, insts: [], bars: [],
    };
    const anN = A.analyze(nw, outN), anO = A.analyze(old, outO);
    for (const name of new Set(Object.keys(nw.insts).concat(Object.keys(old.insts)))) {
      const vN = outN.stemLufs ? finite(outN.stemLufs[name]) : null, vO = outO.stemLufs ? finite(outO.stemLufs[name]) : null;
      const rN = anN.insts[name] && anN.insts[name].range, rO = anO.insts[name] && anO.insts[name].range;
      if (!(name in nw.insts)) { snd.insts.push({ name, status: 'saiu' }); continue; }
      if (!(name in old.insts)) { snd.insts.push({ name, status: 'entrou', lufs: vN, hz: rN ? { lo: rN.lo, hi: rN.hi, peak: rN.peak } : null }); continue; }
      const it = { name, status: 'mudou' };
      if (vN !== null && vO !== null && Math.abs(vN - vO - dGain) >= 0.5) { it.db = vN - vO - dGain; it.lufs = [vO, vN]; }
      if (rN && rO && Math.abs(Math.log2(rN.peak / rO.peak)) >= 1 / 3) it.peakHz = [rO.peak, rN.peak];
      if (it.db !== undefined || it.peakHz) snd.insts.push(it);
    }
    // compasso a compasso
    const bsN = barSec(nw), bsO = barSec(old);
    for (let i = 0; i < Math.min(nw.bars.length, old.bars.length); i++) {
      const vN = A.sliceLufs(outN.L, outN.R, outN.sr, Math.round(i * bsN * outN.sr), Math.round((i + 1) * bsN * outN.sr));
      const vO = A.sliceLufs(outO.L, outO.R, outO.sr, Math.round(i * bsO * outO.sr), Math.round((i + 1) * bsO * outO.sr));
      if (Number.isFinite(vN) && Number.isFinite(vO) && Math.abs(vN - vO) >= 1) snd.bars.push({ bar: i + 1, lufs: [vO, vN] });
    }
    d.sound = snd;
    return d;
  }
  function diff(nw, outN, old, outO, opts = {}) {
    const d = diffData(nw, outN, old, outO, opts);
    const R = [`${d.file} comparado com ${d.old}`];
    if (d.locked.length) {
      R.push('atenção: mudou o que estava travado (lock):');
      for (const l of d.locked) R.push(`  ${l.to > l.from ? `linhas ${l.from} a ${l.to}` : `linha ${l.from}`} (${l.head}): ${l.status === 'mudou' ? `mudou (agora na linha ${l.line})` : 'saiu'}`);
    }
    const ch = [];
    for (const [k, , say] of SONG_KEYS) if (d.song[k]) ch.push(say(...d.song[k]));
    if (d.song.bars) ch.push(`${d.song.bars[0]} → ${d.song.bars[1]} compassos`);
    if (d.song.arrange) ch.push(`arrange "${d.song.arrange[0]}" → "${d.song.arrange[1]}"`);
    if (ch.length) R.push(ch.join('; '));

    const n = d.notes;
    R.push('');
    if (!n.more && !n.less && !n.swaps && !n.durs) R.push(`as notas: as mesmas${n.vels ? ` (só a força mudou, em ${n.vels}: o sorteio)` : ''}`);
    else {
      const parts = [];
      if (n.more) parts.push(`${n.more} a mais`);
      if (n.less) parts.push(`${n.less} a menos`);
      if (n.swaps) parts.push(`${n.swaps} trocada${n.swaps > 1 ? 's' : ''}`);
      if (n.durs) parts.push(`${n.durs} com outra duração`);
      if (n.vels) parts.push(`${n.vels} com outra força`);
      R.push(`as notas: ${parts.join(', ')}`);
      n.bars.slice(0, 40).forEach((s) => {
        const what = [];
        if (s.swaps.length) what.push(`${s.swaps.length} trocada${s.swaps.length > 1 ? 's' : ''} (${s.swaps.slice(0, 4).join(', ')}${s.swaps.length > 4 ? ', …' : ''})`);
        if (s.more) what.push(`${s.more} a mais`);
        if (s.less) what.push(`${s.less} a menos`);
        if (s.durs) what.push(`${s.durs} com outra duração`);
        const where = [s.lines.length ? `linha ${s.lines.join(', ')}` : '', s.oldLines.length ? `antes na linha ${s.oldLines.join(', ')}` : ''].filter(Boolean).join('; ');
        R.push(`  compasso ${s.bar}, ${s.inst} (${where}): ${what.join(', ')}`);
      });
      if (n.bars.length > 40) R.push(`  … e mais ${n.bars.length - 40} compassos com mudança`);
    }

    if (d.tone) {
      R.push('', 'o timbre nas seções:');
      for (const t of d.tone.slice(0, 30)) R.push(`  compasso ${t.bar}, ${t.inst} ${t.key}=: ${t.was === null ? `entrou, ${t.now}` : t.now === null ? `saiu (era ${t.was})` : `${t.was} → ${t.now}`}${t.line ? ` (linha ${t.line})` : ''}`);
    }
    R.push('');
    const s = d.sound;
    if (s.same) { R.push('o som: igual, amostra por amostra'); return R.join('\n'); }
    R.push(`o som: volume ${fmt(s.lufs[0])} → ${fmt(s.lufs[1])} LUFS, pico ${fmt(s.peak[0])} → ${fmt(s.peak[1])} dBFS, limitador ${fmt(s.limiterDb[0])} → ${fmt(s.limiterDb[1])} dB, ${fmt(s.sec[0])} → ${fmt(s.sec[1])} s`);
    if (Math.abs(s.gainDb) >= 0.1) R.push(`o ganho final mudou ${signed(s.gainDb)} dB (a música é levada à meta: quando um instrumento sobe, os outros descem junto)`);
    const ir = s.insts.map((i) => {
      if (i.status === 'saiu') return `  ${i.name}: saiu`;
      if (i.status === 'entrou') return `  ${i.name}: entrou, ${fmt(i.lufs, 0)} LUFS, ${hz(i.hz)}`;
      const bits = [];
      if (i.db !== undefined) bits.push(`${signed(i.db)} dB nele (sozinho, ${fmt(i.lufs[0], 1)} → ${fmt(i.lufs[1], 1)} LUFS)`);
      if (i.peakHz) bits.push(`onde soa: perto de ${A.fmtHz(i.peakHz[0])} → ${A.fmtHz(i.peakHz[1])} Hz`);
      return `  ${i.name}: ${bits.join('; ')}`;
    });
    R.push(ir.length ? `os instrumentos${Math.abs(s.gainDb) >= 0.1 ? ', sem contar o ganho final' : ''}:` : 'os instrumentos: o volume e a faixa de cada um não mudaram (menos de 0,5 dB)');
    R.push(...ir);
    const br = s.bars.map((b) => `  compasso ${b.bar}: ${fmt(b.lufs[0])} → ${fmt(b.lufs[1])} LUFS (${signed(b.lufs[1] - b.lufs[0])})`);
    R.push(br.length ? 'os compassos que mudaram de volume (1 LU ou mais):' : 'nenhum compasso mudou de volume em 1 LU ou mais');
    R.push(...br.slice(0, 40));
    if (br.length > 40) R.push(`  … e mais ${br.length - 40}`);
    return R.join('\n');
  }

  // ---------- --notes: a conversa ----------
  // cada nota e cada pedido, com o volume e as linhas que tocam naqueles compassos; e as escolhas
  function notesData(score, out, text) {
    const bs = barSec(score), nb = score.bars.length;
    const notes = score.talk.notes.map((t) => {
      const it = {
        kind: t.kind, line: t.line, from: t.from, to: t.to, text: t.text,
        status: t.kind === 'note' ? (t.done ? 'resolvida' : 'aberta') : (t.answer !== null ? 'respondida' : 'sem resposta'),
      };
      if (t.kind === 'note') { it.done = t.done; it.doneText = t.doneText; } else it.answer = t.answer;
      if (t.from > nb) { it.beyond = true; return it; }
      const last = Math.min(t.to, nb), sec = (i) => (score.tempoMap ? F.lang.barStart(score, i) * 240 / score.song.tempo : i * bs);
      const a = sampleOf(score, out, sec(t.from - 1)), b = sampleOf(score, out, sec(last));
      it.lufs = A.sliceLufs(out.L, out.R, out.sr, a, b);
      // (os instrumentos de todas as notas são medidos juntos, depois)
      it.insts = null; it.range = [a, b];
      it.lines = playingLines(score, text, F.lang.barStart(score, t.from - 1), F.lang.barStart(score, last)).map((g) => {
        const bars = g.evs.map((e) => F.lang.barAt(score, e.t) + 1);
        return { line: g.line, src: g.src, inst: g.inst, pattern: g.pattern, play: g.play, drum: g.drum, count: g.evs.length, from: Math.min(...bars), to: Math.max(...bars) };
      });
      return it;
    });
    const asked = notes.filter((it) => it.range);
    stemLufsIn(score, out, asked.map((it) => it.range)).forEach((r, k) => { asked[k].insts = byLoudness(r); delete asked[k].range; });
    const choices = score.talk.choices.map((c) => ({ line: c.line, name: c.name, versions: c.versions, use: c.use }));
    return { file: score.file, bars: nb, notes, choices };
  }
  function notes(score, out, text) {
    const d = notesData(score, out, text);
    const forClaude = d.notes.filter((n) => n.status === 'aberta' || n.status === 'respondida');
    const waiting = d.notes.filter((n) => n.status === 'resolvida' || n.status === 'sem resposta');
    if (!d.notes.length && !d.choices.length) return `${d.file}: nenhuma nota, nenhum pedido e nenhuma escolha.`;
    const R = [`${d.file}: ${forClaude.length} para o Claude, ${waiting.length} esperando você, ${plural(d.choices.length, 'escolha', 'escolhas')}`];
    const head = (n) => `  ${n.kind === 'note' ? 'nota' : 'pedido'} da linha ${n.line}, ${barsText(n.from, n.to)}: "${n.text}"`;
    const detail = (n) => {
      if (n.beyond) return [`    além do fim: a música tem ${d.bars} compassos`];
      const L = [`    volume ali: ${fmt(n.lufs)} LUFS; cada um sozinho: ${n.insts.map((i) => `${i.name} ${fmt(i.lufs, 0)}`).join(', ') || 'ninguém'}`];
      L.push(n.lines.length ? '    as linhas que tocam ali:' : '    nenhuma linha toca ali: é só pausa');
      for (const l of n.lines.slice(0, 12)) {
        const what = `${l.count} ${l.drum ? (l.count > 1 ? 'batidas' : 'batida') : (l.count > 1 ? 'notas' : 'nota')}`;
        L.push(`      linha ${l.line}: ${l.src}   (${[viaText(l), `${barsText(l.from, l.to)}, ${what}`].filter(Boolean).join('; ')})`);
      }
      if (n.lines.length > 12) L.push(`      … e mais ${n.lines.length - 12} linhas`);
      return L;
    };
    if (forClaude.length) {
      R.push('', 'para o Claude:');
      for (const n of forClaude) {
        R.push(head(n));
        if (n.kind === 'ask') R.push(`    resposta: "${n.answer}"`);
        R.push(...detail(n));
      }
    }
    if (waiting.length) {
      R.push('', 'esperando você:');
      for (const n of waiting) {
        R.push(head(n));
        R.push(n.kind === 'note'
          ? `    resolvida${n.doneText ? `: "${n.doneText}"` : ''}. Ouça: se ficou bom, apague a linha; se não, tire o done para reabrir.`
          : '    sem resposta ainda: ouça e responda com answer="sim" ou answer="não, …"');
      }
    }
    if (d.choices.length) {
      R.push('', 'as escolhas:');
      for (const c of d.choices) R.push(`  linha ${c.line}: ${c.name}, as versões ${andList(c.versions)}; toca a ${c.use}`);
    }
    return R.join('\n');
  }

  // ---------- o volume do --check (os avisos vão à parte, em warnings) ----------
  const plainWarning = (w) => Object.assign({ file: w.file, line: w.line, col: w.col, text: w.text }, w.bars ? { bars: w.bars } : {});
  function checkData(score, out) {
    return {
      songSec: out.songSec, tailSec: out.tailSec, lufs: out.master.lufs, peak: out.master.peak,
      limiterDb: out.master.limiterDb, loop: out.loop ? { sec: out.loop.loopSec, seamOk: out.loop.seam.ok } : null,
    };
  }
  // o JSON da linha de comando: os números com até duas casas, e o que não é número (−∞, NaN) vira null
  const json = (v) => JSON.stringify(v, (k, x) => (typeof x === 'number' ? (Number.isFinite(x) ? Math.round(x * 100) / 100 : null) : x), 2);

  // "9", "bar=9", "0:42", "0:42,5", "42s", "42.5s" -> { bar } ou { sec }; null se não entende
  function parseAt(s) {
    let m = /^(?:bar=|c)?(\d+)$/.exec(s);
    if (m) return { bar: Number(m[1]) };
    m = /^(\d+):(\d{1,2}(?:[.,]\d+)?)$/.exec(s);
    if (m) return { sec: Number(m[1]) * 60 + Number(m[2].replace(',', '.')) };
    m = /^(\d+(?:[.,]\d+)?)s$/.exec(s);
    if (m) return { sec: Number(m[1].replace(',', '.')) };
    return null;
  }

  F.report = { info, infoData, at, atData, diff, diffData, notes, notesData, checkData, plainWarning, json, parseAt, clock };
})(globalThis.Ferret = globalThis.Ferret || {});
