/* Ferret — o trabalho da página: texto -> som, em partes, para o som chegar primeiro.
   Roda na thread separada (js/worker.js) ou, se o navegador não deixar (página aberta do disco), na própria página.
   Cada pedido de cálculo responde em três partes, na ordem:
     'som'   o som e os avisos da escrita (já dá para tocar);
     'loop'  a parte que repete, para o jogo (só se o arrange tem loop=);
     'folha' a folha de conferência e todos os avisos (os do som também).
   Se outro pedido chega no meio, o que faltava do anterior é descartado. A memória das notas fica aqui:
   o que não mudou não é calculado de novo. Mudo e solo pedem 'mudo': a mesma música sem os calados, e depois
   'mudoLoop', o loop sem eles.
   Só dados simples e Float32Array saem daqui (passam entre threads). */
(function (F) {
  'use strict';
  const plain = (w) => ({ message: w.message, line: w.line, col: w.col, bars: w.bars || null });

  // quem fica calado: com algum solo, todos menos os solos; senão, os mudos (nomes que não existem mais não contam)
  function silenced(names, listen) {
    const solo = ((listen && listen.solo) || []).filter((n) => names.includes(n));
    if (solo.length) return names.filter((n) => !solo.includes(n));
    const muted = (listen && listen.muted) || [];
    return names.filter((n) => muted.includes(n));
  }

  // post(msg, transfer): manda uma parte para a página
  function engine(post) {
    const cache = F.render.makeCache();
    // o som das partes do MuseScore (sound=musescore) que a página já trouxe do servidor: a partitura da parte (o
    // texto, js/musescore.js) dá o som. A parte que muda tem outra partitura, e pede o som de novo
    const museSounds = new Map();
    let cur = null, latest = 0;
    // a próxima parte, depois de a página respirar; um erro ali vira mensagem, sem perder o que já foi
    const later = (id, stage, fn) => setTimeout(() => {
      try { fn(); } catch (e) { post({ type: 'erro', id, stage, error: { message: e.memoria ? e.message : `erro dentro do Ferret (${stage}): ${e.message}`, line: 0, col: 0 }, warnings: [] }); }
    }, 0);

    let zoom = 1; // o zoom da folha na página (1: a largura de sempre)
    function run(id, text, file, listen, z) {
      if (z) zoom = z;
      latest = id;
      const t0 = performance.now();
      let score;
      try {
        score = F.lang.parse(text, file);
      } catch (e) {
        if (!(e instanceof F.lang.FerretError)) throw e;
        post({ type: 'erro', id, error: { message: e.message, line: e.line, col: e.col }, warnings: (e.warnings || []).map(plain) });
        return;
      }
      // um arquivo só de efeitos (sfx, stinger): não tem música; os efeitos tocam no estúdio, um por um
      if (!score.music) {
        cur = null;
        post({ type: 'efeitos', id, warnings: score.warnings.map(plain), sfx: score.sfx.map((e) => ({ name: e.name, variations: e.variations, line: e.line })), stingers: score.stingers.map((s) => ({ name: s.name, line: s.line })) });
        return;
      }
      // 1. o som: as notas (da memória, se não mudaram), a mistura, a sala e o volume final. O canal de cada
      // instrumento (com o volume e o pan) não fica guardado: a folha mistura cada um de novo, da memória das notas,
      // quando precisa dele (docs/planos/memoria.md)
      // Numa música longa (a memória das notas passaria de 1 GB), a conta vai sem ela: cada Ctrl+Enter calcula tudo
      // de novo, mais devagar, mas a aba não fica com gigas de memória. memo: a memória desta conta (ou null)
      cache.gen++;
      const R = F.render;
      const names = Object.keys(score.insts);
      const memo = R.longMix(score, null, R.CACHE_BYTES) ? null : cache;
      if (!memo) cache.map.clear();
      // as partes do MuseScore: as que a página já tem tocam com o som dele; as outras, com o timbre, e a página pede
      const museParts = F.musescore.parts(score), museMissing = [], sounds = {};
      for (const n of museParts) {
        const xml = F.musescore.partScore(score, n), s = museSounds.get(xml);
        if (s) sounds[n] = s; else museMissing.push({ name: n, xml, type: score.insts[n].type, line: score.insts[n].line });
      }
      if (Object.keys(sounds).length) R.useMuseScore(score, sounds, memo);
      const mix = R.renderMix(score, 0, { cache: memo, stems: false });
      const m = R.master(mix.L, mix.R, score.song.target);
      const out = { sr: R.SR, L: mix.L, R: mix.R, master: m, songSec: mix.songSec, tailSec: mix.tailSec, stems: R.lazyStems(score, names, memo), loop: null };
      cur = { id, score, out, memo };
      const mute = silenced(names, listen);
      const muted = mute.length ? new Set(mute) : null;
      const heard = muted ? R.remix(score, memo, muted, m.gainDb) : null;
      const msg = {
        type: 'som', id, sr: out.sr, L: out.L.slice(), R: out.R.slice(), heard, mute, key: score.song.key, memo: !!memo,
        songSec: out.songSec, tailSec: out.tailSec, seconds: (performance.now() - t0) / 1000,
        master: { lufs: m.lufs, peak: m.peak, limiterDb: m.limiterDb, gainDb: m.gainDb },
        warnings: score.warnings.map(plain),
        musescore: museParts.length ? { parts: museParts, missing: museMissing } : null,
        tempo: score.song.tempo, barWn: score.barWn, totalWn: score.totalWn, loopStart: score.loopStart, hasLoop: score.loopStart !== null,
        // com tempo= nas seções, os compassos têm tamanhos diferentes: a página conta pela tabela (F.lang.barAt)
        tempoMap: score.tempoMap,
        bars: score.bars.map((b) => Object.assign({ start: b.start, chord: b.chord, section: b.section }, b.len !== undefined ? { len: b.len } : {})),
        sections: score.sections.map((s) => Object.assign({ name: s.name, start: s.start, bars: s.bars, line: s.line }, s.end !== undefined ? { end: s.end } : {})),
        insts: names.map((n) => ({ name: n, type: score.insts[n].type, line: score.insts[n].line, drum: !!score.insts[n].drum })),
        events: score.events.map((e) => ({ inst: e.inst, t: e.t, dur: e.dur, midi: e.midi, vel: e.vel, line: e.line, col: e.col || 0, play: e.play || 0, pattern: e.pattern || '' })),
      };
      const tr = [msg.L.buffer, msg.R.buffer];
      if (heard) tr.push(heard.L.buffer, heard.R.buffer);
      post(msg, tr);
      later(id, 'no loop', () => loop(id, muted));
    }

    // 2. o loop (da memória também: as notas do loop são guardadas à parte)
    function loop(id, muted) {
      if (id !== latest || !cur) return;
      const { score, out } = cur;
      if (score.loopStart !== null) {
        const t0 = performance.now();
        const l = F.render.renderLoop(score, out.master.gainDb, { cache: cur.memo });
        out.loop = { loopSec: l.loopSec, startSec: l.startSec, seam: l.seam, master: l.master };
        const heard = muted ? F.render.renderLoop(score, out.master.gainDb, { cache: cur.memo, mute: muted }) : null;
        const msg = {
          type: 'loop', id, L: l.L, R: l.R, heard: heard && { L: heard.L, R: heard.R },
          loopSec: l.loopSec, startSec: l.startSec, seamOk: l.seam.ok, seconds: (performance.now() - t0) / 1000,
        };
        const tr = [l.L.buffer, l.R.buffer];
        if (heard) tr.push(heard.L.buffer, heard.R.buffer);
        post(msg, tr);
      }
      later(id, 'na folha', () => sheet(id));
    }

    // 3. o volume de cada um, os avisos do som e a folha (a mesma do --contact)
    function sheet(id) {
      if (id !== latest || !cur) return;
      const { score, out } = cur;
      // (cada canal uma vez: o volume dele e onde ele soa; a folha e os avisos usam o que foi medido)
      F.render.measureStems(score, out);
      const warnings = score.warnings.concat(F.check.check(score, out));
      cur.warnings = warnings;
      draw(id);
      // o resto não precisa mais ficar: a memória das notas guarda o que vale guardar. A mistura (out.L, out.R) e
      // a medida de cada um (out.analysis) ficam, para o zoom desenhar a folha de novo sem calcular o som
      F.render.prune(cache);
      out.stems = null;
    }
    function draw(id) {
      const { score, out, warnings } = cur, t0 = performance.now();
      const g = F.sheet.draw(score, out, warnings, { plotW: F.sheet.plotWidth(score, zoom) });
      post({
        type: 'folha', id, warnings: warnings.map(plain), stemLufs: out.stemLufs,
        sheet: { w: g.w, h: g.h, data: g.data }, layout: g.layout, seconds: (performance.now() - t0) / 1000,
      }, [g.data.buffer]);
    }
    // o zoom mudou: a mesma folha, mais larga ou mais estreita (sem calcular o som de novo)
    function rezoom(id, z) {
      zoom = z;
      if (!cur || cur.id !== id || !cur.warnings) return;
      later(id, 'na folha', () => { if (cur && cur.id === id) draw(id); });
    }

    // mudo e solo: a mesma música sem os calados, com o mesmo ganho final (os outros não sobem de volume);
    // depois, o loop sem eles
    function mute(id, listen) {
      if (!cur || cur.id !== id) return;
      const t0 = performance.now();
      const { score, out } = cur;
      const list = silenced(Object.keys(score.insts), listen);
      const muted = list.length ? new Set(list) : null;
      const heard = muted ? F.render.remix(score, cur.memo, muted, out.master.gainDb) : null;
      post({ type: 'mudo', id, mute: list, heard, seconds: (performance.now() - t0) / 1000 }, heard ? [heard.L.buffer, heard.R.buffer] : []);
      if (muted && score.loopStart !== null) {
        later(id, 'no loop sem os calados', () => {
          if (!cur || cur.id !== id) return;
          const l = F.render.renderLoop(score, out.master.gainDb, { cache: cur.memo, mute: muted });
          post({ type: 'mudoLoop', id, mute: list, heard: { L: l.L, R: l.R } }, [l.L.buffer, l.R.buffer]);
        });
      }
    }

    function handle(m) {
      try {
        if (m.type === 'run') run(m.id, m.text, m.file, m.listen, m.zoom);
        else if (m.type === 'zoom') rezoom(m.id, m.zoom);
        else if (m.type === 'mudo') mute(m.id, m.listen);
        else if (m.type === 'musescoreSom') {
          museSounds.set(m.xml, { L: m.L, R: m.R });
          // (as oito mais novas: uma parte que muda muito não enche a memória)
          while (museSounds.size > 8) museSounds.delete(museSounds.keys().next().value);
        }
      } catch (e) {
        // (a memória que acabou já vem com a mensagem do que fazer)
        post({ type: 'erro', id: m.id, error: { message: e.memoria ? e.message : `erro dentro do Ferret: ${e.message}`, line: 0, col: 0 }, warnings: [] });
      }
    }
    return { handle };
  }

  F.job = { engine, silenced };
})(globalThis.Ferret = globalThis.Ferret || {});
