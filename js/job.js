/* Ferret — um trabalho da página: texto -> som pronto, avisos e o que a página precisa para mostrar onde a música está.
   Roda na thread separada (js/worker.js) ou, se o navegador não deixar (página aberta do disco), na própria página.
   Devolve só dados simples e Float32Array, que passam entre threads. */
(function (F) {
  'use strict';

  function run(text, file) {
    const t0 = performance.now();
    let score;
    try {
      score = F.lang.parse(text, file);
    } catch (e) {
      if (!(e instanceof F.lang.FerretError)) throw e;
      return { ok: false, error: { message: e.message, line: e.line, col: e.col }, warnings: (e.warnings || []).map(plain) };
    }
    const out = F.render.render(score, { loop: true, stems: true });
    const warnings = score.warnings.concat(F.check.check(score, out)).map(plain);
    return {
      ok: true, sr: out.sr, L: out.L, R: out.R, songSec: out.songSec, tailSec: out.tailSec,
      master: { lufs: out.master.lufs, peak: out.master.peak, limiterDb: out.master.limiterDb },
      loop: out.loop ? { L: out.loop.L, R: out.loop.R, loopSec: out.loop.loopSec, startSec: out.loop.startSec, seamOk: out.loop.seam.ok } : null,
      warnings, seconds: (performance.now() - t0) / 1000,
      tempo: score.song.tempo, barWn: score.barWn, totalWn: score.totalWn, loopStart: score.loopStart,
      bars: score.bars, sections: score.sections.map((s) => ({ name: s.name, start: s.start, bars: s.bars, line: s.line })),
    };
  }
  const plain = (w) => ({ message: w.message, line: w.line, col: w.col });

  F.job = { run };
})(globalThis.Ferret = globalThis.Ferret || {});
