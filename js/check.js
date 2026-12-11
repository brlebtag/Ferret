/* Ferret — a conferência depois do som (--check): o que só dá para saber calculando.
   O leitor já avisa o que está escrito errado (compasso que não fecha, nota fora da faixa, o que não toca);
   aqui entram o volume de cada instrumento, os instrumentos que brigam, o limitador e a emenda do loop. */
(function (F) {
  'use strict';

  const QUIET_LU = 25;   // um instrumento mais de 25 LU abaixo da música mal se ouve
  const LIMIT_DB = 3;    // o limitador apertando mais que 3 dB já muda o som (achata as batidas)
  const MASK_DB = 15;    // na oitava em que um instrumento soa mais, os outros 15 dB acima: ele some
  const MASK_BARS = 2;
  const LEAD_DB = 9;     // a melodia (role=lead): os outros 9 dB acima, já num compasso, e ela perdeu a frente
  const LEAD_BARS = 1;   // … por dois compassos seguidos ou mais (a floresta chega a 13 num compasso só)

  const fmt = (v, d = 1) => v.toFixed(d).replace('.', ',');
  // o vol= sugerido, como se escreve no código (com ponto, sem casas à toa)
  const fmtVol = (v) => String(Math.round(Number(v) * 10) / 10);

  // score: o que o lang.parse devolveu; out: o render(score, { stems: true })
  function check(score, out) {
    const warnings = [];
    const { file, insts, song } = score;
    const warn = (line, col, text, extra) => warnings.push(Object.assign({ file, line, col, text, message: `${file}:${line}:${col} aviso: ${text}` }, extra));
    const secPerWn = 240 / song.tempo;
    const barAt = (sec) => (score.tempoMap ? F.lang.barAt(score, sec / secPerWn) : Math.floor(sec / secPerWn / score.barWn + 1e-9)) + 1;

    // instrumento que mal se ouve
    if (out.stemLufs) {
      for (const n in out.stemLufs) {
        const v = out.stemLufs[n];
        if (!Number.isFinite(v)) continue;
        const below = out.master.lufs - v;
        if (below > QUIET_LU) {
          warn(insts[n].line, 1, `o instrumento ${n} mal se ouve: ${fmt(v, 0)} LUFS sozinho, ${fmt(below, 0)} abaixo da música. Suba o vol= dele (ex.: vol=${Math.round((insts[n].opts.vol ?? 0) + below - 18)}, uns 18 abaixo da música) ou tire o instrumento.`);
        }
      }
    }

    // instrumentos que brigam: na oitava em que um instrumento soa mais, os outros somados passam dele
    if (out.stems) {
      const A = F.analyze;
      for (const r of A.masking(score, out, { db: MASK_DB, minBars: MASK_BARS, lead: { at: F.lang.leadAt, db: LEAD_DB, bars: LEAD_BARS } })) {
        const total = Object.values(r.by).reduce((a, b) => a + b, 0);
        const who = Object.entries(r.by).filter(([, p]) => p >= total * 0.2).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([n]) => n);
        const a = r.bars[0] + 1, b = r.bars[r.bars.length - 1] + 1;
        const where = a === b ? `no compasso ${a}` : b === a + 1 ? `nos compassos ${a} e ${b}` : `nos compassos ${a} a ${b}`;
        const limit = r.lead ? LEAD_DB : MASK_DB;
        const over = Math.round(r.over.reduce((x, y) => x + y, 0) / r.over.length);
        // com a força (dyn=), o aviso diz a de cada um no meio do trecho (a flauta p debaixo das trompas f)
        const mid = score.bars[r.bars[Math.floor(r.bars.length / 2)]].start + (score.bars[r.bars[Math.floor(r.bars.length / 2)]].len || score.barWn) / 2;
        const dynOf = (n) => (score.insts[n].opts.dyn !== undefined || (score.autos || []).some((x) => x.inst === n && x.key === 'dyn') ? F.lang.optAt(score, n, 'dyn', mid) ?? F.lang.DYN_MF : null);
        const tag = (n) => { const d = dynOf(n); if (d === null) return n; const D = F.lang.DYN, k = Object.keys(D).reduce((x, y) => (Math.abs(D[y] - d) < Math.abs(D[x] - d) ? y : x)); return `${n} (${k})`; };
        const lower = dynOf(who[0]) !== null ? 'a força (dyn=)' : 'o vol=';
        const subj = r.lead ? `a melodia, ${tag(r.inst)}, perde a frente` : `o instrumento ${tag(r.inst)} some`, obj = r.lead ? 'dela' : 'dele';
        warn(insts[r.inst].line, 1, `${where}, ${subj}: entre ${A.bandName(r.lo, r.hi)}, onde ${r.lead ? 'ela' : 'ele'} soa mais, ${who.map(tag).join(' e ')} ${who.length > 1 ? 'ficam' : 'fica'} ${over} dB acima ${obj}. Mude a oitava de um deles (oct=) ou baixe ${lower} de ${who[0]}${lower === 'o vol=' ? ` uns ${over - limit + 3} dB (vol=${fmtVol((insts[who[0]].opts.vol ?? 0) - (over - limit + 3))})` : ''}.`, { bars: [a, b] });
      }
    }

    // o limitador apertando demais: quem estava mais forte naquele instante?
    if (out.master.limiterDb > LIMIT_DB && out.stems) {
      const i = out.master.limiterAt;
      let who = null, most = 0;
      for (const n in out.stems) {
        const s = out.stems[n], v = Math.abs(s.L[i] || 0) + Math.abs(s.R[i] || 0);
        if (v > most) { most = v; who = n; }
      }
      const sec = i / out.sr;
      const where = sec < out.songSec ? `no compasso ${barAt(sec)} (${fmt(sec)} s)` : `na cauda (${fmt(sec)} s)`;
      const line = who ? insts[who].line : song.line;
      warn(line, 1, `o limitador apertou ${fmt(out.master.limiterDb)} dB ${where}${who ? `, e quem mais pesa ali é o instrumento ${who}` : ''}. Baixe o vol= ${who ? `dele uns ${Math.ceil(out.master.limiterDb)} dB (vol=${fmtVol((insts[who].opts.vol ?? 0) - Math.ceil(out.master.limiterDb))})` : 'do mais forte'} para as batidas não ficarem achatadas.`, sec < out.songSec ? { bars: [barAt(sec), barAt(sec)] } : undefined);
    }

    // a emenda do loop
    if (out.loop && !out.loop.seam.ok) {
      warn(score.loopLine || song.line, 1, `o loop pode estalar na emenda: salto de ${out.loop.seam.jump.toFixed(3)} contra ${out.loop.seam.local.toFixed(3)} dos saltos em volta. Um som do fim não termina a tempo (use release= menor) ou o começo ataca forte demais.`);
    }
    return warnings;
  }

  F.check = { check, QUIET_LU, LIMIT_DB, MASK_DB, MASK_BARS, LEAD_DB, LEAD_BARS };
})(globalThis.Ferret = globalThis.Ferret || {});
