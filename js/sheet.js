/* Ferret — a folha de conferência: o som virado imagem, para quem não ouve (o Claude) e para achar o compasso.
   De cima para baixo: seções, compassos e acordes (com os avisos marcados); as notas (piano roll); a bateria;
   o espectrograma; o volume; a legenda (volume e faixa de cada instrumento); os avisos por extenso. */
(function (F) {
  'use strict';
  const { Raster } = F.raster;
  const A = F.analyze;
  const { noteName } = F.theory;

  const COLORS = ['#ffb347', '#6ec6ff', '#c792ea', '#7ee787', '#ff7b72', '#f2cc60', '#56d4dd', '#ff9bd2', '#a5d6a7', '#ffab91'];
  const SEC_COLORS = ['#2b3245', '#3a2f45', '#2f4537', '#45392b', '#2b4045', '#452b33'];
  const INFERNO = [[0, 0, 4], [40, 11, 84], [101, 21, 110], [159, 42, 99], [212, 72, 66], [245, 125, 21], [250, 193, 39], [252, 255, 164]];
  const BG = '#14161d', TEXT = '#e8e6e3', DIM = '#a9a6a0', FAINT = '#8f8b85', LANE = '#1d2029', WARN = '#ff7b72';
  const fmt = (v, d = 1) => (Number.isFinite(v) ? v.toFixed(d).replace('.', ',') : '—');
  const fmtN = (v) => String(+Number(v).toFixed(3));

  function colormap(t) {
    t = Math.max(0, Math.min(1, t)) * (INFERNO.length - 1);
    const i = Math.min(INFERNO.length - 2, Math.floor(t)), f = t - i;
    return INFERNO[i].map((v, k) => Math.round(v + (INFERNO[i + 1][k] - v) * f));
  }

  // quebra um texto em linhas que cabem em maxW (na fonte de tamanho s)
  function wrap(text, maxW, s) {
    const out = [];
    let line = '';
    for (const w of text.split(' ')) {
      const t = line ? `${line} ${w}` : w;
      if (Raster.textWidth(t, s) > maxW && line) { out.push(line); line = w; } else line = t;
    }
    if (line) out.push(line);
    return out;
  }

  // a largura do desenho das notas: 1688 pontos, ou 40 por compasso quando a música é longa (mais de 42 compassos),
  // vezes o zoom da página
  const PLOT_W = 1688, MIN_BAR = 40;
  const plotWidth = (score, zoom = 1) => Math.round(Math.max(PLOT_W, score.bars.length * MIN_BAR) * zoom);

  // score: a partitura (F.lang.parse); out: o som (F.render.render com stems); warnings: os avisos (opcional)
  // opts.plotW: a largura do desenho (o zoom da página); opts.bars: [9, 16], só esses compassos (o --bars)
  function draw(score, out, warnings = [], opts = {}) {
    const { song, insts, events, bars, sections } = score;
    const an = A.analyze(score, out);
    const secPerWn = 240 / song.tempo;
    const totalSec = out.L.length / out.sr;
    const left = 92, right = 20, plotW = opts.plotW || PLOT_W, W = left + plotW + right;
    // a janela de tempo desenhada: a música inteira, ou só os compassos do opts.bars (o que sai dela é cortado)
    const win = opts.bars ? barWindow(score, opts.bars, secPerWn) : null;
    const t0 = win ? win[0] : 0, span = win ? win[1] - win[0] : totalSec;
    const x = win ? (sec) => left + Math.max(0, Math.min(1, (sec - t0) / span)) * plotW : (sec) => left + (sec - t0) / span * plotW;
    const inWin = (a, b) => !win || (b > win[0] + 1e-9 && a < win[1] - 1e-9);
    const S = 2; // tamanho da fonte

    const pitched = events.filter((e) => e.midi !== null);
    const drumNames = Object.keys(insts).filter((n) => insts[n].drum && events.some((e) => e.inst === n));
    let lo = 48, hi = 72;
    if (pitched.length) {
      lo = pitched.reduce((m, e) => Math.min(m, e.midi, ...(e.path || [])), 127) - 2;
      hi = pitched.reduce((m, e) => Math.max(m, e.midi, ...(e.path || [])), 0) + 2;
    }
    const PR = Math.max(260, Math.min(560, (hi - lo + 1) * 8));
    const Y = { sec: 62, bar: 96, roll: 116 };
    Y.drum = Y.roll + PR + 6;
    // as curvas: uma faixa por opção do timbre escrita numa seção (baixo cut=400>4000)
    // (só as de número: o wave= troca de onda, e não tem curva)
    const autoKeys0 = [...new Set((score.autos || []).filter((a) => typeof a.a === 'number').map((a) => `${a.inst}|${a.key}`))];
    // a opção escrita numa linha de grupo (cordas : dyn=pp>f), igual em todos os instrumentos dele: uma faixa só,
    // com o nome do grupo
    const groups = (score.defs && score.defs.groups) || {};
    const autosOf = (n, k) => score.autos.filter((a) => a.inst === n && a.key === k);
    const sameAs = (n, m, k) => {
      const A = autosOf(n, k), B = autosOf(m, k);
      return A.length === B.length && (insts[n].opts[k] ?? null) === (insts[m].opts[k] ?? null)
        && A.every((a, i) => a.grp && a.grp === B[i].grp && a.a === B[i].a && a.b === B[i].b && Math.abs(a.t0 - B[i].t0) < 1e-9);
    };
    const autoKeys = [], grpDone = new Set();
    for (const ak of autoKeys0) {
      const [n, k] = ak.split('|'), a0 = autosOf(n, k)[0], gr = a0.grp && groups[a0.grp];
      if (gr && gr.members.every((m) => sameAs(n, m.w, k))) {
        if (!grpDone.has(`${gr.name}|${k}`)) { grpDone.add(`${gr.name}|${k}`); autoKeys.push(`${n}|${k}|${gr.name}`); }
      } else autoKeys.push(ak);
    }
    Y.auto = Y.drum + drumNames.length * 22;
    // o duck=: uma faixa por instrumento que abaixa, com o volume dele descendo a cada batida de quem manda
    const duckNames = Object.keys(insts).filter((n) => insts[n].opts.duck && insts[n].opts.duck !== n && insts[insts[n].opts.duck]);
    Y.duck = Y.auto + autoKeys.length * 22;
    // o chop=: uma faixa por instrumento recortado, com o volume abrindo e fechando
    const chopNames = Object.keys(insts).filter((n) => insts[n].opts.chop !== undefined || (score.autos || []).some((a) => a.inst === n && a.key === 'chop'));
    Y.chop = Y.duck + duckNames.length * 22;
    Y.spec = Y.chop + chopNames.length * 22 + 14;
    const SH = 220;
    Y.loud = Y.spec + SH + 16;
    const LH = 120;
    Y.legend = Y.loud + LH + 22;

    // a legenda e os avisos decidem a altura
    const names = Object.keys(insts);
    const legend = names.map((n) => {
      const r = an.insts[n] && an.insts[n].range;
      const lv = out.stemLufs && Number.isFinite(out.stemLufs[n]) ? `  ${fmt(out.stemLufs[n], 0)} LUFS` : '  mudo';
      const mel = score.roles && (score.roles.insts.includes(n) || Object.values(score.roles.bySection).some((s) => s.includes(n))) ? ', a melodia' : '';
      return { n, label: `${n} (${score.external && score.external[n] ? 'MuseScore' : insts[n].type}${mel})${lv}${r ? `  ${A.fmtHz(r.lo)}–${A.fmtHz(r.hi)} Hz` : ''}` };
    });
    const legendRows = [];
    let row = [], rowW = 0;
    for (const it of legend) {
      const w = 22 + Raster.textWidth(it.label, S) + 36;
      if (rowW + w > PLOT_W && row.length) { legendRows.push(row); row = []; rowW = 0; }
      row.push(it); rowW += w;
    }
    if (row.length) legendRows.push(row);
    const warnLines = [];
    for (const w of warnings) wrap(`! ${w.message}`, PLOT_W, S).forEach((l, i) => warnLines.push({ text: i ? `  ${l}` : l }));
    Y.warn = Y.legend + legendRows.length * 26 + 14;
    const H = Y.warn + (warnLines.length ? warnLines.length * 22 + 14 : 0) + 6;

    const g = new Raster(W, H, BG);
    const colorOf = {};
    names.forEach((n, i) => { colorOf[n] = COLORS[i % COLORS.length]; });

    // título
    const m = out.master;
    g.text(`${score.file}  ·  ${song.tempo} bpm${sections.some((x) => x.tempo && (x.tempo[0] !== song.tempo || x.tempo[1] !== song.tempo)) ? ' (e o das seções)' : ''}  ·  ${song.key.name}  ·  ${song.meter.join('/')}${sections.some((x) => x.meter) ? ' (e o das seções)' : ''}  ·  ${bars.length} compassos  ·  ${fmt(out.songSec)} s + ${fmt(out.tailSec)} s de cauda`, left, 18, TEXT, S);
    let sub = `volume ${fmt(m.lufs)} LUFS (meta ${song.target})  ·  pico ${fmt(m.peak)} dBFS  ·  limitador ${fmt(m.limiterDb)} dB  ·  seed ${song.seed}`;
    if (out.loop) sub += `  ·  loop ${fmt(out.loop.loopSec)} s, ${out.loop.seam.ok ? 'sem estalo' : 'PODE ESTALAR'}`;
    if (win) sub += `  ·  só os compassos ${opts.bars[0]} a ${opts.bars[1]}`;
    g.text(sub, left, 40, DIM, S);

    // seções
    // (o compasso da seção, quando muda: b 7/8; e o rubato e a fermata dela)
    sections.forEach((s, i) => {
      if (!inWin(s.start * secPerWn, F.lang.secEnd(score, s) * secPerWn)) return;
      const a = x(s.start * secPerWn), b = x(F.lang.secEnd(score, s) * secPerWn);
      const m = s.meter || song.meter, pm = i ? sections[i - 1].meter || song.meter : song.meter;
      const tag = (m[0] !== pm[0] || m[1] !== pm[1] ? ` ${m.join('/')}${s.beats ? ` (${s.beats.join('+')})` : ''}` : '') + (s.rubato ? ' rubato' : '') + (s.fermata ? ' fermata' : '');
      g.rect(a, Y.sec, b - a - 1, 22, SEC_COLORS[i % SEC_COLORS.length]);
      g.text(s.name + tag, a + 6, Y.sec + 11, TEXT, S);
    });
    g.text('seção', 8, Y.sec + 11, FAINT, S);
    g.text('comp.', 8, Y.bar, FAINT, S);

    // compassos e acordes: o rótulo de cada um, se couber; senão, a cada tantos
    const barW = plotW * (score.tempoMap ? Math.min(...bars.map((b) => b.len)) : score.barWn) * secPerWn / span;
    const widest = bars.reduce((mx, b, i) => Math.max(mx, Raster.textWidth(`${i + 1} ${b.chord}`, S)), 0) + 10;
    const every = barW >= widest ? 1 : [2, 4, 8, 16, 32].find((k) => barW * k >= Raster.textWidth(String(bars.length), S) + 10) || 64;
    bars.forEach((b, i) => {
      if (i % every || !inWin(b.start * secPerWn, (b.start + (b.len || score.barWn)) * secPerWn)) return;
      const a = x(b.start * secPerWn);
      g.text(every === 1 ? `${i + 1} ${b.chord}` : String(i + 1), a + 4, Y.bar, '#cfcac2', S);
    });
    // os compassos com aviso: um traço vermelho embaixo do rótulo
    for (const w of warnings) {
      if (!w.bars || !bars[w.bars[0] - 1]) continue;
      const a = x(bars[w.bars[0] - 1].start * secPerWn);
      const lastB = bars[Math.min(bars.length, w.bars[1]) - 1];
      const b = x((lastB.start + (lastB.len || score.barWn)) * secPerWn);
      g.rect(a + 1, Y.bar + 10, b - a - 2, 3, WARN);
    }

    // o fundo do piano roll: uma faixa por nota, os dós marcados
    const rowH = PR / (hi - lo + 1);
    const yOf = (midi) => Y.roll + (hi - midi) * rowH;
    for (let p = lo; p <= hi; p++) {
      const black = [1, 3, 6, 8, 10].includes(((p % 12) + 12) % 12);
      g.rect(left, yOf(p), plotW, rowH, black ? '#191c25' : LANE);
      if (p % 12 === 0) {
        g.rect(left, yOf(p) + rowH - 1, plotW, 1, '#3a3f4d');
        g.text(noteName(null, p), left - 10, yOf(p) + rowH / 2, FAINT, S, 'right');
      }
    }
    // as linhas dos compassos (as das seções mais claras)
    const secStarts = new Set(sections.map((s) => s.start.toFixed(6)));
    bars.forEach((b) => {
      if (win && (b.start * secPerWn < win[0] - 1e-9 || b.start * secPerWn > win[1] + 1e-9)) return;
      g.rect(Math.round(x(b.start * secPerWn)), Y.roll, 1, Y.drum + drumNames.length * 22 - Y.roll, secStarts.has(b.start.toFixed(6)) ? '#6b7080' : '#343846');
    });
    // as notas (as da melodia, role=lead, por cima das outras)
    const leads = new Set(score.roles ? score.roles.insts.concat(...Object.values(score.roles.bySection)) : []);
    for (const e of leads.size ? [...pitched].sort((p, q) => leads.has(p.inst) - leads.has(q.inst)) : pitched) {
      if (!inWin(e.t * secPerWn, (e.t + e.dur) * secPerWn)) continue;
      const a = x(e.t * secPerWn), w = Math.max(2, x((e.t + e.dur) * secPerWn) - a - 1);
      // (a melodia, role=lead, ganha um contorno claro em volta: se acha de longe)
      if (leads.has(e.inst)) g.rect(a - 1, yOf(e.midi), w + 2, Math.max(2, rowH - 2) + 2, '#f4efe6', 0.85);
      if (!e.path) { g.rect(a, yOf(e.midi) + 1, w, Math.max(2, rowH - 2), colorOf[e.inst], 0.35 + 0.65 * Math.min(1, e.vel)); continue; }
      // a nota que se curva (3b>3): um pedaço a cada dois pontos, na altura de cada momento
      // (na janela, a nota cortada no começo continua a curva de onde ela está)
      const dSec = e.dur * secPerWn, curve = F.lang.bendCurve(e, dSec), skip = win ? Math.max(0, t0 - e.t * secPerWn) : 0;
      for (let p = 0; p < w; p += 2) g.rect(a + p, yOf(e.midi + curve(skip + p / w * (dSec - skip))) + 1, Math.min(2, w - p), Math.max(2, rowH - 2), colorOf[e.inst], 0.35 + 0.65 * Math.min(1, e.vel));
    }
    // a bateria: uma faixa por instrumento, a altura é a força
    drumNames.forEach((n, i) => {
      const y0 = Y.drum + i * 22;
      g.rect(left, y0, plotW, 20, LANE);
      g.text(n, 8, y0 + 10, FAINT, S);
      for (const e of events) if (e.inst === n && inWin(e.t * secPerWn, e.t * secPerWn + 1e-6)) {
        const hgt = Math.max(3, 18 * Math.min(1, e.vel));
        g.rect(x(e.t * secPerWn), y0 + 19 - hgt, 3, hgt, colorOf[n]);
      }
    });
    // as curvas: o valor de cada opção ao longo da música (forte nas seções que a escrevem; fraco, o do inst)
    autoKeys.forEach((ak, i) => {
      const [n, k, grp] = ak.split('|'), y0 = Y.auto + i * 22;
      // (a força sem dyn= no inst é o mf: o volume de sempre)
      const list = score.autos.filter((a) => a.inst === n && a.key === k), base = insts[n].opts[k] ?? (k === 'dyn' ? F.lang.DYN_MF : undefined);
      g.rect(left, y0, plotW, 20, LANE);
      g.text(k, 8, y0 + 10, colorOf[n], S);
      // (o balanço, cut=300~2400@1/8, vai do a ao b: a faixa desenha a onda, ponto a ponto)
      const vals = list.flatMap((a) => (a.lfo ? [a.lfo.a, a.lfo.b] : [a.a, a.b])).concat(base !== undefined ? [base] : []), wave = list.some((a) => a.lfo);
      const logk = /^(cut|tune)$/.test(k), tr = (v) => (logk ? Math.log(Math.max(1e-6, v)) : v);
      const lo = Math.min(...vals.map(tr)), hi = Math.max(...vals.map(tr));
      const yv = (v) => y0 + 17 - (hi > lo ? (tr(v) - lo) / (hi - lo) : 0.5) * 14;
      const mix = F.lang.MIX_KEYS.includes(k) ? F.render.mixCurve(score, n, k, base ?? ({ reverb: 0.2, 'echo.mix': 0.3 }[k] ?? 0), secPerWn) : null;
      for (let px = 0; px < plotW; px += wave ? 1 : 2) {
        const tw = (t0 + (px / plotW) * span) / secPerWn;
        const a = list.find((q) => tw >= q.t0 - 1e-9 && tw < q.t1 - 1e-9);
        const v = mix ? mix(tw) : a ? F.lang.autoValue(a, (tw - a.t0) / (a.t1 - a.t0)) : base;
        if (v === undefined || tw > score.totalWn + 1e-9) continue;
        g.rect(left + px, Math.round(yv(v)), 2, 2, a ? colorOf[n] : DIM);
      }
      let prev = null;
      for (const a of [...list].sort((p, q) => p.t0 - q.t0)) {
        const fv = k === 'dyn' ? F.lang.dynName : fmtN;
        const lab = `${grp || n} ${a.lfo ? `${a.lfo.text}${a.lfo.shape !== 'sine' ? ` ${a.lfo.shape}` : ''}` : a.a === a.b ? fv(a.a) : `${fv(a.a)}>${fv(a.b)}`}`;
        // o mesmo balanço seguido (o do inst, seção após seção) leva o nome uma vez só
        if (!(prev && prev.lab === lab && Math.abs(prev.t1 - a.t0) < 1e-9) && inWin(a.t0 * secPerWn, a.t1 * secPerWn)) {
          // o nome leva o fundo da faixa, para não ficar por cima da linha (nem da onda)
          g.rect(Math.round(x(a.t0 * secPerWn)) + 2, y0 + 3, Raster.textWidth(lab, S) + 4, 14, LANE);
          g.text(lab, Math.round(x(a.t0 * secPerWn)) + 4, y0 + 10, TEXT, S);
        }
        prev = { lab, t1: a.t1 };
      }
    });
    duckNames.forEach((n, i) => {
      const y0 = Y.duck + i * 22, dk = F.render.duckGain(score, n, secPerWn);
      g.rect(left, y0, plotW, 20, LANE);
      g.text('duck', 8, y0 + 10, colorOf[n], S);
      if (!dk) return;
      // 0 dB em cima, −24 dB embaixo
      for (let px = 0; px < plotW; px++) {
        const ts = t0 + (px / plotW) * span;
        if (ts > score.totalWn * secPerWn + 1e-9) break;
        const db = Math.max(-24, 20 * Math.log10(Math.max(1e-6, dk(ts * F.render.SR))));
        g.rect(left + px, Math.round(y0 + 2 - (db / 24) * 15), 1, 2, colorOf[n]);
      }
      g.text(`${n} abaixa no ${insts[n].opts.duck}`, left + 4, y0 + 10, TEXT, S);
    });
    chopNames.forEach((n, i) => {
      const y0 = Y.chop + i * 22, ch = F.render.chopGain(score, n, secPerWn);
      g.rect(left, y0, plotW, 20, LANE);
      g.text('chop', 8, y0 + 10, colorOf[n], S);
      // aberto em cima, fechado embaixo; um ponto por pixel, pegando o mais aberto (um passo curto não some)
      const songEnd = score.totalWn * secPerWn, spp = span / plotW;
      for (let px = 0; px < plotW; px++) {
        const tp = t0 + px * spp;
        if (tp > songEnd + 1e-9) break;
        let gmax = 0, gmin = 1;
        for (let k = 0; k < 4; k++) { const gg = ch(Math.round((tp + (k + 0.5) * spp / 4) * F.render.SR)); gmax = Math.max(gmax, gg); gmin = Math.min(gmin, gg); }
        const y1 = Math.round(y0 + 17 - gmax * 14), y2 = Math.round(y0 + 17 - gmin * 14);
        g.rect(left + px, y1, 1, Math.max(2, y2 - y1 + 2), colorOf[n]);
      }
      g.rect(left + 2, y0 + 3, Raster.textWidth(`${n} recorta`, S) + 4, 14, LANE);
      g.text(`${n} recorta`, left + 4, y0 + 10, TEXT, S);
    });
    // o começo do loop e o fim da música (o resto é cauda)
    const dashed = (px, color, w) => { for (let y = Y.sec; y < Y.loud + LH; y += 8) g.rect(px, y, w, 4, color); };
    const seen = (sec) => !win || (sec >= win[0] - 1e-9 && sec <= win[1] + 1e-9);
    if (score.loopStart !== null && seen(score.loopStart * secPerWn)) {
      const lx = Math.round(x(score.loopStart * secPerWn));
      dashed(lx, '#7ee787', 2);
      g.text('loop', lx + 6, Y.roll + 12, '#7ee787', S);
    }
    if (seen(score.totalWn * secPerWn)) dashed(Math.round(x(score.totalWn * secPerWn)), TEXT, 1);

    // o espectrograma (frequência em oitavas)
    const i0 = Math.round(t0 * out.sr), i1 = win ? Math.min(out.L.length, Math.round(win[1] * out.sr)) : out.L.length;
    const sp = win ? A.spectrogram(out.L.subarray(i0, i1), out.R.subarray(i0, i1), out.sr, plotW, SH) : A.spectrogram(out.L, out.R, out.sr, plotW, SH);
    const img = new Uint8ClampedArray(plotW * SH * 4);
    for (let i = 0; i < plotW * SH; i++) {
      const c = colormap((sp.data[i] - (sp.max - 85)) / 85);
      img[i * 4] = c[0]; img[i * 4 + 1] = c[1]; img[i * 4 + 2] = c[2]; img[i * 4 + 3] = 255;
    }
    g.image(left, Y.spec, plotW, SH, img);
    for (const f of [50, 100, 200, 500, 1000, 2000, 5000, 10000]) {
      const yy = Y.spec + (1 - Math.log(f / 40) / Math.log(16000 / 40)) * SH;
      g.text(f >= 1000 ? `${f / 1000}k` : `${f}`, left - 10, yy, FAINT, S, 'right');
      g.rect(left, Math.round(yy), plotW, 1, '#ffffff', 0.12);
    }
    g.text('Hz', 8, Y.spec + 10, FAINT, S);

    // o volume momentâneo (LUFS, janela de 400 ms) e a meta
    g.rect(left, Y.loud, plotW, LH, LANE);
    const lmin = -40, lmax = -4;
    const ly = (v) => Y.loud + (1 - (Math.max(lmin, Math.min(lmax, v)) - lmin) / (lmax - lmin)) * LH;
    for (const v of [-36, -24, -12]) {
      g.text(`${v}`, left - 10, ly(v), FAINT, S, 'right');
      g.rect(left, Math.round(ly(v)), plotW, 1, '#ffffff', 0.08);
    }
    g.text('LUFS', 8, Y.loud + 10, FAINT, S);
    for (let xx = left; xx < left + plotW; xx += 10) g.rect(xx, Math.round(ly(song.target)), 5, 1, WARN);
    g.path(m.momentary.map((v, i) => [m.times[i], v]).filter(([t], i, a) => seen(t) || (a[i + 1] && seen(a[i + 1][0])) || (a[i - 1] && seen(a[i - 1][0]))).map(([t, v]) => [x(t), ly(v)]), '#6ec6ff', 2);

    // a legenda: cor, nome, tipo, volume sozinho e onde soa
    legendRows.forEach((r, ri) => {
      let lx = left;
      const y = Y.legend + ri * 26;
      for (const it of r) {
        g.rect(lx, y - 7, 14, 14, colorOf[it.n]);
        lx += 22 + g.text(it.label, lx + 22, y, '#cfcac2', S) + 36;
      }
    });

    // os avisos por extenso
    warnLines.forEach((l, i) => g.text(l.text, left, Y.warn + i * 22, WARN, S));
    // onde ficou cada coisa, para a página saber o que foi clicado (não muda os pixels)
    g.layout = {
      W, H, left, plotW, totalSec, t0, span, secPerWn, Y: Object.assign({}, Y), lo, hi, rowH, laneH: 22, drumNames, autoKeys, duckNames, chopNames,
      rollBottom: Y.drum + drumNames.length * 22, loudBottom: Y.loud + LH, colors: colorOf,
    };
    return g;
  }

  // os compassos a..b (contando de 1) em segundos: [começo, fim]
  function barWindow(score, [a, b], secPerWn) {
    const bs = score.bars, last = bs[b - 1];
    return [bs[a - 1].start * secPerWn, (last.start + (last.len || score.barWn)) * secPerWn];
  }

  F.sheet = { draw, colormap, wrap, COLORS, PLOT_W, MIN_BAR, plotWidth };
})(globalThis.Ferret = globalThis.Ferret || {});
