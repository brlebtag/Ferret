/* Ferret — os efeitos: o som de cada sfx (todas as versões) e de cada stinger, e o texto do AudioStreamRandomizer do
   Godot (um efeito que sorteia uma versão a cada vez). A página e a linha de comando usam os dois. */
(function (F) {
  'use strict';
  const SR = 48000;
  const { mulberry32, hash } = F.lang;

  // a versão k de um efeito: a 0 é a escrita; as outras mudam a altura e o filtro (vary=) e a duração (metade disso)
  function variant(song, e, k) {
    if (k === 0) return e;
    const rng = mulberry32(hash(`${song.seed}|sfx|${e.name}|${k}`));
    const by = (amt) => 1 + (rng() * 2 - 1) * amt;
    const p = by(e.vary), c = by(e.vary), t = by(e.vary / 2);
    const time = e.time * t;
    return Object.assign({}, e, {
      pitch: e.pitch.map((v) => Math.min(20000, v * p)),
      cut: e.cut && e.cut.map((v) => Math.min(20000, v * c)),
      time, attack: Math.min(e.attack, time),
    });
  }

  // todas as versões de um efeito, no volume certo: o pico da mais alta em −3 dBFS, mais o vol= (o mesmo ganho para
  // todas, então uma versão mais fraca continua mais fraca). Devolve [{ L, R }]
  function sfxSounds(score, e) {
    const raw = [];
    for (let k = 0; k < e.variations; k++) {
      const rng = mulberry32(hash(`${score.song.seed}|sfx|${e.name}|${k}|ruido`));
      raw.push(F.synth.sfxSound(variant(score.song, e, k), SR, rng));
    }
    let peak = 0;
    for (const x of raw) for (let i = 0; i < x.length; i++) { const a = Math.abs(x[i]); if (a > peak) peak = a; }
    const g = peak > 0 ? Math.pow(10, (-3 + e.vol) / 20) / peak : 0;
    return raw.map((x) => {
      const L = new Float32Array(x.length);
      for (let i = 0; i < x.length; i++) L[i] = x[i] * g;
      return { L, R: L.slice() };
    });
  }

  // o som de um stinger: as notas dele, com a sala da música e o ganho final dela (gainDb); sem música (null), o
  // pico vai a −3 dBFS. O silêncio do fim da cauda sai
  function stingerSound(score, st, gainDb) {
    const sub = Object.assign({}, score, { events: st.events, totalWn: st.length });
    const mix = F.render.renderMix(sub, 0, { stems: false });
    let g = gainDb;
    if (g === null) {
      const pk = F.fx.peakDb(mix.L, mix.R);
      g = Number.isFinite(pk) ? -3 - pk : 0;
    }
    F.render.master(mix.L, mix.R, score.song.target, g);
    let n = mix.L.length;
    while (n > 1 && Math.abs(mix.L[n - 1]) < 1e-5 && Math.abs(mix.R[n - 1]) < 1e-5) n--;
    return { L: mix.L.slice(0, n), R: mix.R.slice(0, n) };
  }

  // os arquivos de um efeito: base_nome.ext (uma versão) ou base_nome_1.ext … (várias)
  const sfxFiles = (base, e, ext) => (e.variations === 1 ? [`${base}_${e.name}.${ext}`] : Array.from({ length: e.variations }, (x, k) => `${base}_${e.name}_${k + 1}.${ext}`));

  // o efeito com versões, no Godot: sorteia uma a cada vez, sem repetir a última (o padrão do AudioStreamRandomizer)
  function randomizerText(files) {
    return ['[gd_resource type="AudioStreamRandomizer" format=3]', files.map((f, i) => `[ext_resource type="AudioStream" path="${f}" id="${i + 1}"]`).join('\n'),
      ['[resource]', `streams_count = ${files.length}`, ...files.map((f, i) => `stream_${i}/stream = ExtResource("${i + 1}")`)].join('\n')].join('\n\n') + '\n';
  }

  F.efeitos = { variant, sfxSounds, stingerSound, sfxFiles, randomizerText };
})(globalThis.Ferret = globalThis.Ferret || {});
