/* Ferret — os relatórios em texto: --info (a música por inteiro), --at (um compasso ou um instante: as linhas
   que tocam ali) e --diff (o que mudou de uma versão para outra). Recebem a partitura e o som (render com stems). */
(function (F) {
  'use strict';
  const A = F.analyze;
  const { noteName } = F.theory;

  const fmt = (v, d = 1) => (Number.isFinite(v) ? v.toFixed(d).replace('.', ',') : '—');
  const signed = (v, d = 1) => (v > 0 ? '+' : '') + fmt(v, d);
  const clock = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0').replace('.', ',')}`;
  const hz = (r) => (r ? `${A.fmtHz(r.lo)} a ${A.fmtHz(r.hi)} Hz (mais forte perto de ${A.fmtHz(r.peak)})` : '—');

  // uma tabela de texto: as colunas alinhadas pela mais larga
  function table(rows, indent = '  ') {
    const w = [];
    for (const r of rows) r.forEach((c, i) => { w[i] = Math.max(w[i] || 0, String(c).length); });
    return rows.map((r) => indent + r.map((c, i) => (i === r.length - 1 ? String(c) : String(c).padEnd(w[i]))).join('   ').trimEnd());
  }

  const barSec = (score) => score.barWn * 240 / score.song.tempo;
  const sampleOf = (score, out, sec) => Math.round(sec * out.sr);

  // o volume (LUFS) de cada instrumento num trecho, no volume final
  function stemLufsIn(score, out, a, b) {
    const res = {};
    for (const n in out.stems) res[n] = A.sliceLufs(out.stems[n].L, out.stems[n].R, out.sr, a, b, out.master.gainDb);
    return res;
  }

  // ---------- --info ----------
  function info(score, out) {
    const { song, insts, events, bars } = score;
    const an = A.analyze(score, out);
    const L = [];
    L.push(`${score.file}: ${song.tempo} bpm, ${song.key.name}, ${song.meter.join('/')}, seed ${song.seed}, ${bars.length} compassos`);
    L.push(`duração: ${fmt(out.songSec)} s de música + ${fmt(out.tailSec)} s de cauda`);
    L.push(`volume: ${fmt(out.master.lufs)} LUFS (meta ${song.target}), pico ${fmt(out.master.peak)} dBFS, o limitador apertou ${fmt(out.master.limiterDb)} dB`);
    if (out.loop) {
      const lb = Math.round(score.loopStart / score.barWn);
      L.push(`loop: do compasso ${lb + 1} (seção ${bars[lb].section}) ao fim, ${fmt(out.loop.loopSec)} s, ${out.loop.seam.ok ? 'sem estalo na emenda' : 'PODE ESTALAR NA EMENDA'}`);
    } else L.push('loop: não tem (o arrange não tem loop=)');

    L.push('', 'seções, na ordem do arrange');
    const sr = [['compassos', 'seção', 'acordes', 'volume']];
    for (const s of score.sections) {
      const b0 = Math.round(s.start / score.barWn);
      const a = sampleOf(score, out, s.start * 240 / song.tempo), b = a + sampleOf(score, out, s.bars * barSec(score));
      const chords = bars.slice(b0, b0 + s.bars).map((x) => x.chord || '—').join(' ');
      sr.push([s.bars > 1 ? `${b0 + 1} a ${b0 + s.bars}` : `${b0 + 1}`, s.name, chords, `${fmt(A.sliceLufs(out.L, out.R, out.sr, a, b))} LUFS`]);
    }
    L.push(...table(sr));

    L.push('', 'instrumentos');
    const ir = [['nome', 'tipo', 'linha', 'notas', 'do grave ao agudo', 'sozinho', 'onde soa']];
    for (const n in insts) {
      const evs = events.filter((e) => e.inst === n);
      const ps = evs.filter((e) => e.midi !== null).map((e) => e.midi);
      const range = ps.length ? `${noteName(song.key, Math.min(...ps))} a ${noteName(song.key, Math.max(...ps))}` : '—';
      const lufs = out.stemLufs && Number.isFinite(out.stemLufs[n]) ? `${fmt(out.stemLufs[n], 0)} LUFS` : 'mudo';
      ir.push([n, insts[n].type, insts[n].line, `${evs.length}${insts[n].drum ? ' batidas' : ''}`, range, lufs, hz(an.insts[n] && an.insts[n].range)]);
    }
    L.push(...table(ir));
    return L.join('\n');
  }

  // ---------- --at ----------
  // onde: { bar: 9 } (1 em diante) ou { sec: 42.5 }. Devolve { text } ou { error }.
  function at(score, out, where, text) {
    const { song, bars, events } = score;
    const bs = barSec(score);
    const lines = text.split(/\r?\n/);
    let bi, tw = null;
    if (where.bar !== undefined) {
      bi = where.bar - 1;
      if (!(bi >= 0 && bi < bars.length)) return { error: `a música tem ${bars.length} compassos; não tem o compasso ${where.bar}` };
    } else {
      tw = where.sec;
      if (tw < 0) return { error: 'o tempo começa em 0:00' };
      if (tw >= out.songSec) {
        return { text: `${clock(tw)} já é a cauda: a música acaba em ${clock(out.songSec)} (o fim do compasso ${bars.length}), e a cauda vai até ${clock(out.songSec + out.tailSec)}.` };
      }
      bi = Math.min(bars.length - 1, Math.floor(tw / bs + 1e-9));
    }
    const bar = bars[bi], a = bi * bs, b = a + bs;
    const secs = score.sections.filter((s) => s.name === bar.section);
    const occ = secs.length > 1 ? `, a ${secs.findIndex((s) => bi >= Math.round(s.start / score.barWn) && bi < Math.round(s.start / score.barWn) + s.bars) + 1}ª vez dela` : '';
    const R = [];
    R.push(`compasso ${bi + 1} de ${bars.length} · seção ${bar.section}${occ} · acorde ${bar.chord || '—'} · de ${clock(a)} a ${clock(b)}`);

    // o volume ali e quem soa mais
    const sa = sampleOf(score, out, a), sb = sampleOf(score, out, b);
    const per = Object.entries(stemLufsIn(score, out, sa, sb)).filter(([, v]) => Number.isFinite(v)).sort((x, y) => y[1] - x[1]);
    R.push(`volume ali: ${fmt(A.sliceLufs(out.L, out.R, out.sr, sa, sb))} LUFS; cada um sozinho: ${per.map(([n, v]) => `${n} ${fmt(v, 0)}`).join(', ') || 'ninguém'}`);

    // no instante pedido: o que soa
    if (tw !== null) {
      const beatWn = 1 / song.meter[1];
      const beat = Math.floor((tw / bs - bi) * score.barWn / beatWn + 1e-9) + 1;
      const now = events.filter((e) => e.t * 240 / song.tempo <= tw + 1e-9 && tw < (e.t + e.dur) * 240 / song.tempo);
      const byInst = {};
      for (const e of now) (byInst[e.inst] = byInst[e.inst] || []).push(e.midi === null ? 'x' : noteName(song.key, e.midi));
      R.push(`em ${clock(tw)} (tempo ${beat} do compasso) soam: ${Object.entries(byInst).map(([n, ns]) => `${n} ${ns.join('+')}`).join(', ') || 'nada (pausa)'}`);
    }

    // as linhas que tocam no compasso
    R.push('', 'as linhas que tocam aqui:');
    const t0 = bi * score.barWn, t1 = t0 + score.barWn;
    const groups = new Map();
    for (const e of events) {
      if (e.t < t0 - 1e-9 || e.t >= t1 - 1e-9) continue;
      const k = `${e.line}|${e.play || 0}|${e.inst}`;
      if (!groups.has(k)) groups.set(k, { line: e.line, play: e.play, pattern: e.pattern, inst: e.inst, evs: [] });
      groups.get(k).evs.push(e);
    }
    const list = [...groups.values()].sort((x, y) => x.line - y.line || x.inst.localeCompare(y.inst));
    if (!list.length) R.push('  nenhuma: o compasso é só pausa');
    for (const gp of list) {
      const src = (lines[gp.line - 1] || '').trim();
      const via = gp.play ? `   (pattern ${gp.pattern}, tocado pela linha ${gp.play})` : '';
      R.push(`  linha ${gp.line}: ${src}${via}`);
      if (score.insts[gp.inst].drum) {
        R.push(`    ${gp.evs.length} batida${gp.evs.length > 1 ? 's' : ''}`);
        continue;
      }
      // as notas em ordem, as que começam juntas unidas por +
      const onsets = [];
      for (const e of gp.evs.slice().sort((x, y) => x.t - y.t || x.midi - y.midi)) {
        const last = onsets[onsets.length - 1];
        const nm = noteName(song.key, e.midi);
        if (last && Math.abs(last.t - e.t) < 1e-9) last.n.push(nm); else onsets.push({ t: e.t, n: [nm] });
      }
      const shown = onsets.slice(0, 16).map((o) => o.n.join('+')).join(' ');
      R.push(`    ${gp.evs.length} nota${gp.evs.length > 1 ? 's' : ''}: ${shown}${onsets.length > 16 ? ` … (mais ${onsets.length - 16})` : ''}`);
    }
    return { text: R.join('\n') };
  }

  // ---------- --diff ----------
  function diff(nw, outN, old, outO) {
    const R = [`${nw.file} comparado com ${old.file}`];
    const sn = nw.song, so = old.song;
    const ch = [];
    if (sn.tempo !== so.tempo) ch.push(`tempo ${so.tempo} → ${sn.tempo} bpm`);
    if (sn.key.name !== so.key.name) ch.push(`tom ${so.key.name} → ${sn.key.name}`);
    if (sn.meter.join('/') !== so.meter.join('/')) ch.push(`compasso ${so.meter.join('/')} → ${sn.meter.join('/')}`);
    if (sn.seed !== so.seed) ch.push(`seed ${so.seed} → ${sn.seed}`);
    if (sn.target !== so.target) ch.push(`meta ${so.target} → ${sn.target} LUFS`);
    if (sn.room !== so.room) ch.push(`room ${so.room} → ${sn.room}`);
    if (nw.bars.length !== old.bars.length) ch.push(`${old.bars.length} → ${nw.bars.length} compassos`);
    const arrN = nw.sections.map((s) => s.name).join(' '), arrO = old.sections.map((s) => s.name).join(' ');
    if (arrN !== arrO) ch.push(`arrange "${arrO}" → "${arrN}"`);
    if (ch.length) R.push(ch.join('; '));

    // as notas: casadas por instrumento e momento
    const key = (e) => `${e.inst}|${e.t.toFixed(6)}`;
    const group = (evs) => { const m = new Map(); for (const e of evs) { const k = key(e); if (!m.has(k)) m.set(k, []); m.get(k).push(e); } return m; };
    const gn = group(nw.events), go = group(old.events);
    const per = new Map(); // "compasso|inst" -> { bar, inst, lines:Set, oldLines:Set, more, less, swaps:[], durs, vels }
    const slot = (e, sc) => {
      const bar = Math.floor(e.t / sc.barWn + 1e-9) + 1;
      const k = `${String(bar).padStart(5, '0')}|${e.inst}`;
      if (!per.has(k)) per.set(k, { bar, inst: e.inst, lines: new Set(), oldLines: new Set(), more: 0, less: 0, swaps: [], durs: 0, vels: 0 });
      return per.get(k);
    };
    let more = 0, less = 0, swaps = 0, durs = 0, vels = 0;
    const nameOf = (sc, m) => (m === null ? 'x' : noteName(sc.song.key, m));
    for (const [k, en] of gn) {
      const eo = go.get(k) || [];
      const a = en.slice().sort((x, y) => (x.midi || 0) - (y.midi || 0)), b = eo.slice().sort((x, y) => (x.midi || 0) - (y.midi || 0));
      const n = Math.min(a.length, b.length);
      for (let i = 0; i < n; i++) {
        const s = slot(a[i], nw);
        if (a[i].midi !== b[i].midi) { s.swaps.push(`${nameOf(old, b[i].midi)} → ${nameOf(nw, a[i].midi)}`); s.lines.add(a[i].line); swaps++; }
        else if (Math.abs(a[i].dur - b[i].dur) > 1e-9) { s.durs++; s.lines.add(a[i].line); durs++; }
        else if (Math.abs(a[i].vel - b[i].vel) > 1e-9) { vels++; }
      }
      for (let i = n; i < a.length; i++) { const s = slot(a[i], nw); s.more++; s.lines.add(a[i].line); more++; }
      for (let i = n; i < b.length; i++) { const s = slot(b[i], old); s.less++; s.oldLines.add(b[i].line); less++; }
    }
    for (const [k, eo] of go) {
      if (gn.has(k)) continue;
      for (const e of eo) { const s = slot(e, old); s.less++; s.oldLines.add(e.line); less++; }
    }
    R.push('');
    if (!more && !less && !swaps && !durs) R.push(`as notas: as mesmas${vels ? ` (só a força mudou, em ${vels}: o sorteio)` : ''}`);
    else {
      const parts = [];
      if (more) parts.push(`${more} a mais`);
      if (less) parts.push(`${less} a menos`);
      if (swaps) parts.push(`${swaps} trocada${swaps > 1 ? 's' : ''}`);
      if (durs) parts.push(`${durs} com outra duração`);
      if (vels) parts.push(`${vels} com outra força`);
      R.push(`as notas: ${parts.join(', ')}`);
      const rows = [...per.entries()].sort((x, y) => (x[0] < y[0] ? -1 : 1)).map(([, s]) => s)
        .filter((s) => s.more || s.less || s.swaps.length || s.durs);
      rows.slice(0, 40).forEach((s) => {
        const what = [];
        if (s.swaps.length) what.push(`${s.swaps.length} trocada${s.swaps.length > 1 ? 's' : ''} (${s.swaps.slice(0, 4).join(', ')}${s.swaps.length > 4 ? ', …' : ''})`);
        if (s.more) what.push(`${s.more} a mais`);
        if (s.less) what.push(`${s.less} a menos`);
        if (s.durs) what.push(`${s.durs} com outra duração`);
        const where = [s.lines.size ? `linha ${[...s.lines].sort((x, y) => x - y).join(', ')}` : '', s.oldLines.size ? `antes na linha ${[...s.oldLines].sort((x, y) => x - y).join(', ')}` : ''].filter(Boolean).join('; ');
        R.push(`  compasso ${s.bar}, ${s.inst} (${where}): ${what.join(', ')}`);
      });
      if (rows.length > 40) R.push(`  … e mais ${rows.length - 40} compassos com mudança`);
    }

    // o som
    R.push('');
    const same = outN.L.length === outO.L.length && outN.L.every((v, i) => v === outO.L[i]) && outN.R.every((v, i) => v === outO.R[i]);
    if (same) { R.push('o som: igual, amostra por amostra'); return R.join('\n'); }
    R.push(`o som: volume ${fmt(outO.master.lufs)} → ${fmt(outN.master.lufs)} LUFS, pico ${fmt(outO.master.peak)} → ${fmt(outN.master.peak)} dBFS, limitador ${fmt(outO.master.limiterDb)} → ${fmt(outN.master.limiterDb)} dB, ${fmt(outO.songSec)} → ${fmt(outN.songSec)} s`);
    // a música é levada à meta: quando um instrumento sobe, o ganho final desce e todos descem junto.
    // Por isso cada instrumento é comparado sem esse ganho (o que mudou nele mesmo).
    const dGain = outN.master.gainDb - outO.master.gainDb;
    if (Math.abs(dGain) >= 0.1) R.push(`o ganho final mudou ${signed(dGain)} dB (a música é levada à meta: quando um instrumento sobe, os outros descem junto)`);
    const anN = A.analyze(nw, outN), anO = A.analyze(old, outO);
    const names = [...new Set(Object.keys(nw.insts).concat(Object.keys(old.insts)))];
    const ir = [];
    for (const n of names) {
      const vN = outN.stemLufs ? outN.stemLufs[n] : undefined, vO = outO.stemLufs ? outO.stemLufs[n] : undefined;
      if (!(n in nw.insts)) { ir.push(`  ${n}: saiu`); continue; }
      if (!(n in old.insts)) { ir.push(`  ${n}: entrou, ${fmt(vN, 0)} LUFS, ${hz(anN.insts[n] && anN.insts[n].range)}`); continue; }
      const bits = [];
      if (Number.isFinite(vN) && Number.isFinite(vO) && Math.abs(vN - vO - dGain) >= 0.5) bits.push(`${signed(vN - vO - dGain)} dB nele (sozinho, ${fmt(vO, 1)} → ${fmt(vN, 1)} LUFS)`);
      const rN = anN.insts[n] && anN.insts[n].range, rO = anO.insts[n] && anO.insts[n].range;
      if (rN && rO && Math.abs(Math.log2(rN.peak / rO.peak)) >= 1 / 3) bits.push(`onde soa: perto de ${A.fmtHz(rO.peak)} → ${A.fmtHz(rN.peak)} Hz`);
      if (bits.length) ir.push(`  ${n}: ${bits.join('; ')}`);
    }
    R.push(ir.length ? `os instrumentos${Math.abs(dGain) >= 0.1 ? ', sem contar o ganho final' : ''}:` : 'os instrumentos: o volume e a faixa de cada um não mudaram (menos de 0,5 dB)');
    R.push(...ir);
    // compasso a compasso
    const bsN = barSec(nw), bsO = barSec(old);
    const nb = Math.min(nw.bars.length, old.bars.length);
    const br = [];
    for (let i = 0; i < nb; i++) {
      const vN = A.sliceLufs(outN.L, outN.R, outN.sr, Math.round(i * bsN * outN.sr), Math.round((i + 1) * bsN * outN.sr));
      const vO = A.sliceLufs(outO.L, outO.R, outO.sr, Math.round(i * bsO * outO.sr), Math.round((i + 1) * bsO * outO.sr));
      if (Number.isFinite(vN) && Number.isFinite(vO) && Math.abs(vN - vO) >= 1) br.push(`  compasso ${i + 1}: ${fmt(vO)} → ${fmt(vN)} LUFS (${signed(vN - vO)})`);
    }
    R.push(br.length ? 'os compassos que mudaram de volume (1 LU ou mais):' : 'nenhum compasso mudou de volume em 1 LU ou mais');
    R.push(...br.slice(0, 40));
    if (br.length > 40) R.push(`  … e mais ${br.length - 40}`);
    return R.join('\n');
  }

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

  F.report = { info, at, diff, parseAt, clock };
})(globalThis.Ferret = globalThis.Ferret || {});
