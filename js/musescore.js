/* Ferret — a parte que vem do MuseScore (inst coro pad midi=choir voice=women sound=musescore). O MuseScore Studio
   toca a partitura só dessa parte, escrita pelo Ferret, com os Muse Sounds; o Ferret guarda o som numa pasta ao lado
   da música (musica.musescore/coro.wav) e mistura como um instrumento dele: o vol=, o pan=, a sala, o duck=, o
   volume final, o loop e os trechos do jogo. Quem chama o MuseScore é a linha de comando (cli/musescore.js) ou o
   servidor do modo pasta (cli/web.js); a página só toca o som guardado. Aqui fica o que os dois lados usam igual. */
(function (F) {
  'use strict';
  const SR = 48000;

  // as partes da música que vêm do MuseScore (as que têm notas), na ordem dos inst
  function parts(score) {
    return Object.keys(score.insts).filter((n) => score.insts[n].opts.sound === 'musescore' && score.events.some((e) => e.inst === n));
  }

  // a música de uma parte só: tudo igual (o andamento, o compasso, as seções, o tom), menos os instrumentos e as notas.
  // O volume e o pan ficam no meio: quem acerta os dois é a mistura do Ferret (e mudar o vol= não pede o MuseScore)
  function only(score, name) {
    const s = Object.create(score), inst = score.insts[name];
    s.insts = { [name]: Object.assign({}, inst, { opts: Object.assign({}, inst.opts, { vol: 0, pan: 0 }) }) };
    s.events = score.events.filter((e) => e.inst === name);
    return s;
  }

  // a partitura que o MuseScore toca: a de uma parte só, inteira. É ela que diz se o som guardado vale (o md5 dela)
  function partScore(score, name) {
    return F.partitura.encode(only(score, name), name, { harmony: false }).text;
  }

  // o som guardado: um WAV de 16 bits, estéreo, a 48 kHz (o do F.fx.encodeWav). Devolve { L, R } ou null
  function decode(bytes) {
    const u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
    const tag = (o) => String.fromCharCode(u8[o], u8[o + 1], u8[o + 2], u8[o + 3]);
    if (u8.length < 44 || tag(0) !== 'RIFF' || tag(8) !== 'WAVE') return null;
    let fmt = null, data = null;
    for (let p = 12; p + 8 <= u8.length;) {
      const id = tag(p), size = dv.getUint32(p + 4, true);
      if (id === 'fmt ') fmt = { kind: dv.getUint16(p + 8, true), ch: dv.getUint16(p + 10, true), sr: dv.getUint32(p + 12, true), bits: dv.getUint16(p + 22, true) };
      else if (id === 'data') data = [p + 8, Math.min(size, u8.length - p - 8)];
      p += 8 + size + (size & 1);
    }
    if (!fmt || !data || fmt.kind !== 1 || fmt.ch !== 2 || fmt.bits !== 16 || fmt.sr !== SR) return null;
    const n = Math.floor(data[1] / 4), L = new Float32Array(n), R = new Float32Array(n);
    for (let i = 0; i < n; i++) { L[i] = dv.getInt16(data[0] + i * 4, true) / 32767; R[i] = dv.getInt16(data[0] + i * 4 + 2, true) / 32767; }
    return { L, R };
  }

  F.musescore = { SR, parts, only, partScore, decode };
})(globalThis.Ferret = globalThis.Ferret || {});
