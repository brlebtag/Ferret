/* Ferret — os timbres. Cada nota é calculada amostra por amostra e somada no canal do instrumento.
   Nada de Web Audio para calcular: só contas, então o mesmo arquivo dá o mesmo som (o Web Audio só toca o resultado).
   Filtros com realimentação zeram os restos minúsculos (subnormais), que deixariam a conta até 100× mais lenta. */
(function (F) {
  'use strict';
  const { mtof } = F.theory;
  const TAU = Math.PI * 2;

  // filtro de estado variável (TPT, Zavalishin/Simper): passa-baixa, passa-faixa e passa-alta
  class SVF {
    constructor(sr) { this.sr = sr; this.ic1 = 0; this.ic2 = 0; this.low = 0; this.band = 0; this.high = 0; this.set(1000, 0); }
    set(fc, res) {
      fc = Math.max(10, Math.min(fc, this.sr * 0.45));
      const g = Math.tan(Math.PI * fc / this.sr);
      this.k = 1.414 - 1.364 * Math.min(1, Math.max(0, res));
      this.a1 = 1 / (1 + g * (g + this.k)); this.a2 = g * this.a1; this.a3 = g * this.a2;
    }
    run(v0) {
      const v3 = v0 - this.ic2;
      const v1 = this.a1 * this.ic1 + this.a2 * v3;
      const v2 = this.ic2 + this.a2 * this.ic1 + this.a3 * v3;
      this.ic1 = 2 * v1 - this.ic1; this.ic2 = 2 * v2 - this.ic2;
      if (this.ic1 > -1e-30 && this.ic1 < 1e-30) this.ic1 = 0; // nada de subnormais (conta lenta)
      if (this.ic2 > -1e-30 && this.ic2 < 1e-30) this.ic2 = 0;
      this.low = v2; this.band = v1; this.high = v0 - this.k * v1 - v2;
      return v2;
    }
  }

  // dente de serra sem o chiado de serrilhado (PolyBLEP)
  function blep(t, dt) {
    if (t < dt) { t /= dt; return t + t - t * t - 1; }
    if (t > 1 - dt) { t = (t - 1) / dt; return t * t + t + t + 1; }
    return 0;
  }

  // quanto cada tipo soa, para os volumes começarem parecidos: medido no timbres.ferret, cada um sozinho
  // perto de −18 LUFS com vol=0 (o chimbal fica uns 4 dB abaixo, e o prato e o chocalho uns 2: é onde eles moram
  // numa mistura). Os novos foram medidos com a mesma frase (arp updown 1/8; os de acorde, o pad, o strings, o
  // organ e o keys, com o acorde: chord hold, e chord 1/2 no keys)
  const GAIN = { pluck: 0.5, bell: 0.3, pad: 0.2, bass: 0.26, kick: 0.53, snare: 0.63, clap: 0.95, hat: 0.8,
    synth: 0.28, lead: 0.27, strings: 0.13, chip: 0.17, supersaw: 0.13, wobble: 0.32, reese: 0.25, acid: 0.43, sub: 0.28, fm: 0.36, keys: 0.24, organ: 0.09,
    tom: 0.47, cymbal: 0.39, shaker: 0.34, perc: 0.47, riser: 0.42,
    violin: 1.55, viola: 1.55, cello: 1.55, contrabass: 1.55, violins: 0.78, violas: 0.8, cellos: 0.72, basses: 0.72,
    piccolo: 1.48, flute: 1.47, oboe: 1.51, clarinet: 1.43, bassoon: 1.43, horn: 1.35, horns: 0.65, trumpet: 1.38, trumpets: 0.72,
    trombone: 1.37, trombones: 0.82, tuba: 0.95,
    timpani: 1.58, harp: 1.26, celesta: 1.41, glockenspiel: 1.41, chimes: 1.26, bassdrum: 0.5, cymbals: 0.35, triangle: 0.1,
    // a percussão do mundo: cada uma sozinha no volume do tom, com a mesma frase (X . x . em semicolcheias, a 100 bpm)
    surdo: 3.1, zabumba: 3.46, alfaia: 3.33, tamborim: 3.34, pandeiro: 3.5, cuica: 2.53, agogo: 3.13, conga: 3.46, bongo: 3.27, 
    cajon: 3.36, djembe: 3.3, tabla: 3.08, darbuka: 3.32, bodhran: 3.46, taiko: 2.75,
    // as cordas beliscadas e a guitarra (a mesma frase do timbres.ferret)
    guitar: 0.97, nylon: 1.366, steel: 1.366, cavaco: 1.379, banjo: 1.377, mandolin: 1.379, sitar: 1.366, koto: 1.368, shamisen: 1.37, oud: 1.372, kalimba: 1.26,
    // os teclados (etapa 8)
    piano: 1.379, harpsichord: 1.374, clavinet: 1.377, marimba: 1.352, xylophone: 1.374, vibraphone: 1.017, gamelan: 1.132, gong: 1.172,
    // os sopros populares (etapa 9)
    vox: 1.315, sax: 1.375, accordion: 1.383, bandoneon: 1.513, harmonica: 1.366, bagpipe: 1.367, panflute: 1.373, shakuhachi: 1.46,
    // os do Japão
    shinobue: 1.46, nohkan: 1.46, hichiriki: 1.4, sho: 1.6, kokyu: 1.4, biwa: 1.37, rin: 1.17,
    shime: 3.6, tsuzumi: 3.3, kane: 3.1, hyoshigi: 3.55, kakegoe: 1.7 };

  // shape: o drive= e o crush= da nota que está tocando (null: o som passa como está)
  let shape = null;
  const add = (buf, i, v) => { if (i >= 0 && i < buf.length) buf[i] += shape ? shape(v) : v; };

  // uma opção que pode andar dentro da nota (cut=400>4000 numa seção): devolve o valor em t segundos depois do
  // começo da nota. Sem curva, é o número de sempre
  function param(o, ev, k, def) {
    // o balanço (cut=300~2400@1/8): a conta do relógio da música, feita no render.js
    if (ev.rl && ev.rl[k]) return ev.rl[k];
    const v = o[k] ?? def, r = ev.rs && ev.rs[k];
    if (!r) return () => v;
    const [a, b, s0, s1, exp] = r;
    return (t) => {
      const x = Math.max(0, Math.min(1, (t - s0) / (s1 - s0)));
      return exp ? a * Math.pow(b / a, x) : a + (b - a) * x;
    };
  }

  // ---------- dedilhado: corda de Karplus-Strong ----------
  function pluck(o, ev, sr, rng, L, R, at, gain = GAIN.pluck) {
    const f = mtof(ev.midi);
    const period = sr / f;
    let N = Math.floor(period - 0.6);
    let frac = period - 0.5 - N;
    let C = (1 - frac) / (1 + frac); // passa-tudo para afinar o pedaço de amostra
    // a nota que se curva (3b>3): a corda esticada, o caminho dentro da corda fica mais curto
    const bend = ev.path ? F.lang.bendCurve(ev, ev.durSec) : null;
    const t60 = (o.decay ?? 2.0) * Math.pow(220 / f, 0.35);
    const rho = Math.pow(10, -3 / (t60 * f));
    const bright = o.bright ?? 0.5;
    const len = N + 1;
    const exc = new Float64Array(len);
    for (let i = 0; i < len; i++) exc[i] = rng() * 2 - 1;
    // a palheta: ruído filtrado (mais escuro com bright menor e com nota fraca)
    const fc = Math.min(sr * 0.45, Math.max(3 * f, 150 * Math.pow(2, bright * 7.5) * (0.55 + 0.45 * ev.vel)));
    const a = Math.exp(-TAU * fc / sr);
    for (let pass = 0; pass < 2; pass++) {
      let y = 0;
      for (let i = 0; i < len; i++) { y = (1 - a) * exc[i] + a * y; exc[i] = y; }
    }
    // onde a corda é tocada (tira alguns harmônicos, soa menos como ruído)
    const P = Math.max(1, Math.round(0.17 * len));
    for (let i = len - 1; i >= P; i--) exc[i] -= exc[i - P];
    let mean = 0, peak = 0;
    for (let i = 0; i < len; i++) mean += exc[i];
    mean /= len;
    for (let i = 0; i < len; i++) { exc[i] -= mean; peak = Math.max(peak, Math.abs(exc[i])); }
    const amp = gain * Math.pow(ev.vel, 1.3) / (peak || 1);
    const total = Math.min(Math.ceil((t60 + 0.05) * sr), 10 * sr);
    const M = (bend ? Math.floor(sr / mtof(Math.min(ev.midi, ...ev.path)) - 0.6) : N) + 2, line = new Float64Array(M);
    let w = 0, apX = 0, apY = 0, dc = 0, dcY = 0;
    const fade = Math.floor(0.02 * sr);
    for (let n = 0; n < total; n++) {
      if (bend && (n & 15) === 0) {
        const p = sr / (f * Math.pow(2, bend(n / sr) / 12));
        N = Math.min(M - 2, Math.floor(p - 0.6)); frac = p - 0.5 - N; C = (1 - frac) / (1 + frac);
      }
      const x1 = line[(w - N + M) % M], x2 = line[(w - N - 1 + M) % M];
      const avg = 0.5 * (x1 + x2);
      const ap = C * avg + apX - C * apY; apX = avg; apY = ap;
      const y = rho * ap + (n < len ? exc[n] : 0);
      line[w] = y; w = (w + 1) % M;
      // tira o nível contínuo
      dcY = y - dc + 0.995 * dcY; dc = y;
      let v = dcY * amp;
      if (n > total - fade) v *= (total - n) / fade;
      add(L, at + n, v); add(R, at + n, v);
    }
  }

  // ---------- caixinha de música: dentes de metal (parciais que não são harmônicos) ----------
  function bell(o, ev, sr, rng, L, R, at) {
    const f = mtof(ev.midi);
    const t60 = (o.decay ?? 2.0) * Math.pow(440 / f, 0.4);
    const b = 0.4 + (o.bright ?? 0.5);
    // [razão, volume, fração do tempo de queda]; o 1.0018 é o segundo dente quase igual, que faz o "brilho" ondular
    const parts = [[1, 1, 1], [1.0018, 0.4, 0.85], [2.0, 0.12 * b, 0.35], [6.267, 0.2 * b, 0.18], [17.55, 0.06 * b, 0.06]];
    const total = Math.ceil((t60 + 0.05) * sr);
    const amp = GAIN.bell * Math.pow(ev.vel, 1.2);
    const osc = parts.filter((p) => f * p[0] < sr * 0.45).map(([r, v, d]) => {
      const wv = TAU * f * r / sr;
      const ph = rng() * TAU;
      return { c: Math.cos(wv), s: Math.sin(wv), x: Math.cos(ph), y: Math.sin(ph), g: v, k: Math.pow(10, -3 / (t60 * d * sr)) };
    });
    const atk = Math.floor(0.0015 * sr), fade = Math.floor(0.02 * sr);
    let hp = 0, hpX = 0;
    for (let n = 0; n < total; n++) {
      let s = 0;
      for (const p of osc) {
        const x = p.x * p.c - p.y * p.s, y = p.x * p.s + p.y * p.c;
        p.x = x; p.y = y; s += y * p.g; p.g *= p.k;
      }
      // o toque no dente: um estalinho agudo bem curto
      if (n < 0.004 * sr) {
        const z = (rng() * 2 - 1) * 0.15 * b * Math.exp(-n / (0.0008 * sr));
        hp = 0.7 * (hp + z - hpX); hpX = z; s += hp;
      }
      let v = s * amp;
      if (n < atk) v *= n / atk;
      if (n > total - fade) v *= (total - n) / fade;
      add(L, at + n, v); add(R, at + n, v);
    }
  }

  // ---------- pad: várias serras desafinadas, abertas no estéreo, num filtro que respira ----------
  function pad(o, ev, sr, rng, L, R, at) {
    const f = mtof(ev.midi), bend = ev.path ? F.lang.bendCurve(ev, ev.durSec) : null;
    const V = Math.max(1, Math.round(o.voices ?? 5)), det = o.detune ?? 12, width = o.width ?? 0.8;
    const attack = o.attack ?? 0.6, release = o.release ?? 1.2, cutF = param(o, ev, 'cut', 1800), resF = param(o, ev, 'res', 0.1);
    const noteN = Math.floor(ev.durSec * sr), relN = Math.ceil(release * sr), total = noteN + relN;
    const voices = [];
    for (let v = 0; v < V; v++) {
      const spread = V > 1 ? (v / (V - 1)) * 2 - 1 : 0;
      const cents = spread * det + (rng() - 0.5) * det * 0.15;
      const pan = spread * width;
      voices.push({ dt: f * Math.pow(2, cents / 1200) / sr, ph: rng(), gl: Math.cos((pan + 1) * Math.PI / 4), gr: Math.sin((pan + 1) * Math.PI / 4) });
      voices[v].dt0 = voices[v].dt;
    }
    const norm = GAIN.pad * Math.pow(ev.vel, 1.1) / Math.sqrt(V);
    const fl = new SVF(sr), fr = new SVF(sr);
    const lfoPh = rng() * TAU, lfoHz = 0.11 + rng() * 0.08;
    const relK = Math.pow(10, -3 / (release * sr));
    let env = 0;
    for (let n = 0; n < total; n++) {
      if ((n & 31) === 0) {
        const c = cutF(n / sr) * (1 + 0.18 * Math.sin(lfoPh + TAU * lfoHz * n / sr)), res = resF(n / sr);
        fl.set(c, res); fr.set(c, res);
        if (bend) { const k = Math.pow(2, bend(n / sr) / 12); for (const vo of voices) vo.dt = vo.dt0 * k; }
      }
      let l = 0, r = 0;
      for (const vo of voices) {
        const s = 2 * vo.ph - 1 - blep(vo.ph, vo.dt);
        vo.ph += vo.dt; if (vo.ph >= 1) vo.ph -= 1;
        l += s * vo.gl; r += s * vo.gr;
      }
      if (n < noteN) {
        // subida em curva suave (sem o "clique" de uma reta)
        const a = Math.min(1, n / (attack * sr));
        env = a < 1 ? 0.5 - 0.5 * Math.cos(Math.PI * a) : 1;
      } else env *= relK;
      add(L, at + n, fl.run(l) * env * norm); add(R, at + n, fr.run(r) * env * norm);
    }
  }

  // ---------- baixo: serra + uma oitava abaixo, filtro que fecha depois do ataque ----------
  function bass(o, ev, sr, rng, L, R, at) {
    const f = mtof(ev.midi);
    const cutF = param(o, ev, 'cut', 420), resF = param(o, ev, 'res', 0.2), envAmt = o.env ?? 2.5, sub = o.sub ?? 0.5, drive = o.drive ?? 1.6;
    const attack = o.attack ?? 0.004, release = o.release ?? 0.12;
    const noteN = Math.floor(ev.durSec * sr), relN = Math.ceil(release * sr), total = noteN + relN;
    const flt = new SVF(sr), relK = Math.pow(10, -3 / (release * sr)), bend = ev.path ? F.lang.bendCurve(ev, ev.durSec) : null;
    let dt = f / sr, ph = rng(), sph = 0, env = 0;
    const amp = GAIN.bass * Math.pow(ev.vel, 1.1), td = Math.tanh(drive);
    for (let n = 0; n < total; n++) {
      const t = n / sr;
      if ((n & 15) === 0) flt.set(cutF(t) * (1 + envAmt * Math.exp(-t / 0.09)), resF(t));
      if (bend && (n & 15) === 0) dt = f * Math.pow(2, bend(t) / 12) / sr;
      const saw = 2 * ph - 1 - blep(ph, dt);
      ph += dt; if (ph >= 1) ph -= 1;
      sph += dt * 0.5; if (sph >= 1) sph -= 1;
      const s = flt.run(saw) + sub * Math.sin(TAU * sph);
      if (n < noteN) {
        const a = Math.min(1, t / attack);
        env = a * (0.75 + 0.25 * Math.exp(-t / 0.2));
      } else env *= relK;
      const v = Math.tanh(drive * s * env) / td * amp;
      add(L, at + n, v); add(R, at + n, v);
    }
  }

  // ---------- bateria ----------
  function kick(o, ev, sr, rng, L, R, at) {
    const tune = o.tune ?? 48, decay = o.decay ?? 0.4;
    const total = Math.ceil(decay * 1.6 * sr);
    const amp = GAIN.kick * Math.pow(ev.vel, 1.2);
    let ph = 0, hp = 0, hpX = 0;
    for (let n = 0; n < total; n++) {
      const t = n / sr;
      ph += (tune + tune * 3.2 * Math.exp(-t / 0.026)) / sr;
      const body = Math.sin(TAU * ph) * Math.exp(-t / (decay * 0.38));
      const z = (rng() * 2 - 1) * Math.exp(-t / 0.0015) * 0.35;
      hp = 0.82 * (hp + z - hpX); hpX = z;
      let v = Math.tanh(1.5 * (body + hp)) * amp;
      if (n < 24) v *= n / 24;
      add(L, at + n, v); add(R, at + n, v);
    }
  }

  function snare(o, ev, sr, rng, L, R, at) {
    const decay = o.decay ?? 0.17, tone = o.tone ?? 0.4, tune = o.tune ?? 185;
    const total = Math.ceil(decay * 5 * sr);
    const amp = GAIN.snare * Math.pow(ev.vel, 1.2);
    const hp = new SVF(sr), lp = new SVF(sr);
    hp.set(1100, 0); lp.set(9000, 0);
    for (let n = 0; n < total; n++) {
      const t = n / sr;
      const body = (0.6 * Math.sin(TAU * tune * t) + 0.4 * Math.sin(TAU * tune * 1.78 * t)) * Math.exp(-t / 0.045);
      lp.run(rng() * 2 - 1); hp.run(lp.low);
      const noise = hp.high * Math.exp(-t / decay);
      const v = (tone * body + (1 - tone) * noise * 1.6) * amp;
      add(L, at + n, v); add(R, at + n, v);
    }
  }

  function clap(o, ev, sr, rng, L, R, at) {
    const decay = o.decay ?? 0.14, tone = o.tone ?? 0.5;
    const total = Math.ceil((0.03 + decay * 5) * sr);
    const amp = GAIN.clap * Math.pow(ev.vel, 1.2);
    const bp = new SVF(sr);
    bp.set(900 + 900 * tone, 0.35);
    for (let n = 0; n < total; n++) {
      const t = n / sr;
      let e = 0;
      for (const ti of [0, 0.011, 0.023]) if (t >= ti) e = Math.max(e, Math.exp(-(t - ti) / 0.0035));
      if (t >= 0.03) e = Math.max(e, 0.7 * Math.exp(-(t - 0.03) / decay));
      bp.run(rng() * 2 - 1);
      const v = bp.band * e * 2.2 * amp;
      add(L, at + n, v); add(R, at + n, v);
    }
  }

  function hat(o, ev, sr, rng, L, R, at) {
    const decay = o.decay ?? 0.045, tone = o.tone ?? 0.5;
    const total = Math.ceil(decay * 7 * sr);
    const amp = GAIN.hat * Math.pow(ev.vel, 1.2);
    // seis ondas quadradas em frequências que não combinam (o som metálico do 808)
    const fr = [205.3, 304.4, 369.6, 522.7, 540, 800];
    const ph = fr.map(() => rng());
    const hp = new SVF(sr), bp = new SVF(sr);
    hp.set(7000 + 2000 * tone, 0.1); bp.set(10000, 0.2);
    for (let n = 0; n < total; n++) {
      const t = n / sr;
      let m = 0;
      for (let k = 0; k < fr.length; k++) {
        ph[k] += fr[k] / sr; if (ph[k] >= 1) ph[k] -= 1;
        m += ph[k] < 0.5 ? 1 : -1;
      }
      const s = m / 6 * 0.6 + (rng() * 2 - 1) * 0.4;
      bp.run(s); hp.run(bp.band);
      let v = hp.high * Math.exp(-t / decay) * 2.5 * amp;
      if (n < 8) v *= n / 8;
      add(L, at + n, v); add(R, at + n, v);
    }
  }

  // ---------- o envelope das duas máquinas: sobe em attack, cai até sustain em decay (o decay é o tempo de cair
  // 60 dB; com sustain=0, a nota some nele, como a corda), e sai em release depois do fim da nota ----------
  function adsr(o, sr, ev, def) {
    const attack = Math.max(0.001, o.attack ?? def.attack), decay = Math.max(0.005, o.decay ?? def.decay);
    const sustain = Math.max(0, Math.min(1, o.sustain ?? def.sustain)), release = Math.max(0.005, o.release ?? def.release);
    const noteN = Math.max(1, Math.floor(ev.durSec * sr)), relN = Math.ceil(release * sr);
    const dK = Math.pow(10, -3 / (decay * sr)), relK = Math.pow(10, -3 / (release * sr)), atkN = attack * sr;
    let env = 0, fall = 1;
    // devolve o envelope da amostra n (chamada em ordem, uma vez por amostra)
    const at = (n) => {
      if (n < noteN) {
        if (n < atkN) { const a = n / atkN; env = 0.5 - 0.5 * Math.cos(Math.PI * a); }
        else { fall *= dK; env = sustain + (1 - sustain) * fall; }
      } else env *= relK;
      return env;
    };
    return { at, total: noteN + relN, decay, sustain };
  }

  // a altura de cada momento: escorrega da nota de antes (glide=, em segundos), se curva (3b>3) e balança (vibrato=,
  // em semitons, 5,5 vezes por segundo, entrando aos poucos depois de 0,15 s)
  function pitchOf(o, ev, def) {
    const f = mtof(ev.midi), glide = Math.max(0, o.glide ?? def.glide ?? 0), vib = o.vibrato ?? def.vibrato ?? 0;
    const f0 = glide > 0 && ev.prev !== undefined && ev.prev !== null ? mtof(ev.prev) : f;
    const bend = ev.path ? F.lang.bendCurve(ev, ev.durSec) : null;
    return (t) => {
      let x = f;
      if (f0 !== f && t < glide) x = f * Math.pow(f0 / f, 1 - t / glide);
      if (bend) x *= Math.pow(2, bend(t) / 12);
      if (vib) x *= Math.pow(2, vib / 12 * Math.sin(TAU * 5.5 * t) * Math.max(0, Math.min(1, (t - 0.15) / 0.3)));
      return x;
    };
  }

  // ---------- synth: uma ou duas ondas, uma ou mais vozes desafinadas, o filtro que abre no ataque ----------
  // PRESETS: os nomes prontos (lead, strings, chip) são um synth com estas opções; o que a linha escreve vale por cima
  const PRESETS = {
    synth: { wave: 'saw', voices: 1, detune: 10, width: 0.5, duty: 0.5, attack: 0.005, decay: 0.4, sustain: 0.7, release: 0.15, cut: 12000, res: 0.1, env: 0, glide: 0, vibrato: 0 },
    lead: { wave: 'saw', voices: 2, detune: 7, width: 0.3, duty: 0.5, attack: 0.004, decay: 0.6, sustain: 0.75, release: 0.12, cut: 2800, res: 0.25, env: 2, glide: 0.04, vibrato: 0.12 },
    strings: { wave: 'saw', voices: 5, detune: 12, width: 0.9, duty: 0.5, attack: 0.35, decay: 1, sustain: 1, release: 0.7, cut: 3200, res: 0.05, env: 0, glide: 0, vibrato: 0.08 },
    chip: { wave: 'square', voices: 1, detune: 0, width: 0, duty: 0.5, attack: 0.002, decay: 0.15, sustain: 0.75, release: 0.03, cut: 20000, res: 0, env: 0, glide: 0, vibrato: 0 },
    // os nomes prontos da eletrônica: o supersaw (sete serras abertas, o trance), o wobble (o baixo com o filtro que
    // balança: o balanço dele está no lang.js, LFO_PRESET), o reese (duas serras graves desafinadas, o drum and bass),
    // o acid (o 303: a serra, o filtro que canta, o acento na força e o glide) e o sub (o grave longo do trap, o 808)
    supersaw: { wave: 'saw', voices: 7, detune: 22, width: 0.9, duty: 0.5, attack: 0.01, decay: 0.5, sustain: 0.85, release: 0.25, cut: 9000, res: 0.05, env: 0, glide: 0, vibrato: 0 },
    wobble: { wave: 'saw+square', voices: 2, detune: 9, width: 0.2, duty: 0.5, attack: 0.005, decay: 0.3, sustain: 1, release: 0.08, cut: 250, res: 0.45, env: 0, glide: 0.03, vibrato: 0 },
    reese: { wave: 'saw', voices: 2, detune: 16, width: 0.25, duty: 0.5, attack: 0.008, decay: 0.4, sustain: 1, release: 0.12, cut: 1100, res: 0.15, env: 0, glide: 0.02, vibrato: 0 },
    acid: { wave: 'saw', voices: 1, detune: 0, width: 0, duty: 0.5, attack: 0.002, decay: 0.22, sustain: 0.35, release: 0.05, cut: 380, res: 0.82, env: 5, glide: 0.06, vibrato: 0 },
    sub: { wave: 'sine', voices: 1, detune: 0, width: 0, duty: 0.5, attack: 0.004, decay: 2, sustain: 0.85, release: 0.15, cut: 20000, res: 0, env: 0, glide: 0.07, vibrato: 0 },
    fm: { ratio: 1, index: 2, attack: 0.003, decay: 1.5, sustain: 0, release: 0.3, vibrato: 0 },
    keys: { ratio: 1, index: 1.6, attack: 0.002, decay: 2.2, sustain: 0, release: 0.35, vibrato: 0 },
    organ: { ratio: 2, index: 0.9, attack: 0.008, decay: 0.2, sustain: 1, release: 0.06, vibrato: 0.08 },
  };
  function synthVoice(type) {
    return (o0, ev, sr, rng, L, R, at) => {
      const def = PRESETS[type], o = Object.assign({}, def, o0);
      const waves = String(o.wave).split('+');
      const V = Math.max(1, Math.min(16, Math.round(o.voices))), det = o.detune, width = V > 1 ? o.width : 0;
      const duty = Math.max(0.05, Math.min(0.95, o.duty)), dc = 2 * duty - 1;
      const env = adsr(o, sr, ev, def), pitch = pitchOf(o, ev, def);
      // no acid, o acento (a nota forte, X) abre mais o filtro, como no 303
      const cutF = param(o, ev, 'cut', def.cut), resF = param(o, ev, 'res', def.res), envAmt = type === 'acid' ? o.env * (0.35 + 0.9 * ev.vel * ev.vel) : o.env, envT = env.decay / 3;
      const voices = [];
      for (let v = 0; v < V; v++) {
        const spread = V > 1 ? (v / (V - 1)) * 2 - 1 : 0;
        const cents = spread * det + (V > 1 ? (rng() - 0.5) * det * 0.15 : 0);
        const pan = spread * width;
        voices.push({ k: Math.pow(2, cents / 1200), dt: 0, ph: V > 1 ? rng() : 0, np: 0, nz: 0, gl: Math.cos((pan + 1) * Math.PI / 4) * Math.SQRT2, gr: Math.sin((pan + 1) * Math.PI / 4) * Math.SQRT2 });
      }
      const amp = (GAIN[type] || GAIN.synth) * Math.pow(ev.vel, 1.1) / Math.sqrt(V) / Math.sqrt(waves.length);
      const fl = new SVF(sr), fr = new SVF(sr), stereo = V > 1 && width > 0;
      for (let n = 0; n < env.total; n++) {
        const t = n / sr;
        if ((n & 15) === 0) {
          const f = pitch(t);
          for (const vo of voices) vo.dt = Math.min(0.45, f * vo.k / sr);
          const c = cutF(t) * (1 + envAmt * Math.exp(-t / envT)), res = resF(t);
          fl.set(c, res); if (stereo) fr.set(c, res);
        }
        let l = 0, r = 0;
        for (const vo of voices) {
          const ph = vo.ph, dt = vo.dt;
          let s = 0;
          for (const w of waves) {
            if (w === 'saw') s += 2 * ph - 1 - blep(ph, dt);
            else if (w === 'square') s += (ph < duty ? 1 : -1) - dc + blep(ph, dt) - blep((ph - duty + 1) % 1, dt); // sem o nível contínuo do duty
            else if (w === 'triangle') s += 4 * Math.abs(ph - 0.5) - 1;
            else if (w === 'sine') s += Math.sin(TAU * ph);
            else {
              // noise: um valor sorteado, trocado 16 vezes por volta (como no sfx: a nota muda a cor do ruído)
              vo.np += Math.min(1, dt * 16);
              if (vo.np >= 1 || n === 0) { vo.np -= Math.floor(vo.np); vo.nz = rng() * 2 - 1; }
              s += vo.nz;
            }
          }
          vo.ph = ph + dt; if (vo.ph >= 1) vo.ph -= 1;
          l += s * vo.gl; r += s * vo.gr;
        }
        const e = env.at(n) * amp;
        if (stereo) { add(L, at + n, fl.run(l) * e); add(R, at + n, fr.run(r) * e); }
        else { const v = fl.run(l) * e; add(L, at + n, v); add(R, at + n, v); }
      }
    };
  }

  // ---------- fm: uma onda (a moduladora, em ratio= vezes a nota) mexe na outra; index= é quanto ela mexe ----------
  // O brilho segue o volume: a nota começa brilhante e escurece enquanto cai (o piano elétrico, o sino de metal)
  function fmVoice(type) {
    return (o0, ev, sr, rng, L, R, at) => {
      const def = PRESETS[type], o = Object.assign({}, def, o0);
      const env = adsr(o, sr, ev, def), pitch = pitchOf(o, ev, def);
      const ratio = Math.max(0.01, o.ratio), index = Math.max(0, o.index) * (0.55 + 0.45 * ev.vel);
      const amp = (GAIN[type] || GAIN.fm) * Math.pow(ev.vel, 1.1);
      let pc = rng(), pm = rng(), f = mtof(ev.midi);
      // com ratio=1, uma das faixas da FM cai em 0 Hz (um nível contínuo, que o envelope vira um baque): um corte
      // de grave em 20 Hz tira ele
      const hpR = 1 - TAU * 20 / sr;
      let hx = 0, hy = 0;
      for (let n = 0; n < env.total; n++) {
        if ((n & 15) === 0) f = pitch(n / sr);
        const e = env.at(n);
        const mod = Math.sin(TAU * pm) * index * e;
        const x = Math.sin(TAU * pc + mod) * e * amp;
        hy = x - hx + hpR * hy; hx = x;
        if (hy > -1e-30 && hy < 1e-30) hy = 0; // nada de subnormais
        pc += f / sr; if (pc >= 1) pc -= 1;
        pm += f * ratio / sr; if (pm >= 1) pm -= Math.floor(pm);
        add(L, at + n, hy); add(R, at + n, hy);
      }
    };
  }

  // ---------- a bateria nova ----------
  // tom: o bumbo mais agudo, que desce um pouco; tone= é o quanto da baqueta se ouve
  function tom(o, ev, sr, rng, L, R, at) {
    const tune = o.tune ?? 110, decay = o.decay ?? 0.45, tone = o.tone ?? 0.3;
    const total = Math.ceil(decay * 1.5 * sr), amp = GAIN.tom * Math.pow(ev.vel, 1.2);
    const lp = new SVF(sr); lp.set(3000, 0);
    let ph = 0;
    for (let n = 0; n < total; n++) {
      const t = n / sr;
      ph += (tune + tune * 0.7 * Math.exp(-t / 0.04)) / sr;
      const body = Math.sin(TAU * ph) * Math.exp(-t / (decay * 0.35));
      const stick = lp.run(rng() * 2 - 1) * Math.exp(-t / 0.005) * tone;
      let v = Math.tanh(1.3 * (body + stick)) * amp;
      if (n < 24) v *= n / 24;
      add(L, at + n, v); add(R, at + n, v);
    }
  }
  // o prato: o metal do chimbal, mais grave e mais longo (decay= é o tempo de sumir: 0.3 é curto, 2 é o prato de ataque)
  function cymbal(o, ev, sr, rng, L, R, at, gain = GAIN.cymbal) {
    const decay = Math.max(0.05, o.decay ?? 1.4), tone = o.tone ?? 0.5;
    const total = Math.ceil(decay * sr), amp = gain * Math.pow(ev.vel, 1.2);
    const fr = [205.3, 304.4, 369.6, 522.7, 540, 800, 1126, 1457].map((x) => x * 1.12);
    const ph = fr.map(() => rng());
    const hp = new SVF(sr), bp = new SVF(sr);
    hp.set(3500 + 3000 * tone, 0.05); bp.set(7000 + 3000 * tone, 0.1);
    const k = Math.pow(10, -3 / (decay * sr));
    let e = 1;
    for (let n = 0; n < total; n++) {
      let m = 0;
      for (let j = 0; j < fr.length; j++) { ph[j] += fr[j] / sr; if (ph[j] >= 1) ph[j] -= 1; m += ph[j] < 0.5 ? 1 : -1; }
      const s = m / fr.length * 0.5 + (rng() * 2 - 1) * 0.5;
      bp.run(s); hp.run(bp.band + 0.3 * s);
      e *= k;
      let v = hp.high * (n < 0.01 * sr ? 1.6 : 1) * e * 1.8 * amp;
      if (n < 48) v *= n / 48;
      add(L, at + n, v); add(R, at + n, v);
    }
  }
  // o chocalho: um chiado que cresce um pouco antes de cair (a mão sacudindo)
  function shaker(o, ev, sr, rng, L, R, at) {
    const decay = Math.max(0.01, o.decay ?? 0.08), tone = o.tone ?? 0.5;
    const total = Math.ceil((0.02 + decay * 6) * sr), amp = GAIN.shaker * Math.pow(ev.vel, 1.2);
    const bp = new SVF(sr), hp = new SVF(sr);
    bp.set(4500 + 5000 * tone, 0.3); hp.set(2500, 0);
    for (let n = 0; n < total; n++) {
      const t = n / sr;
      const e = t < 0.02 ? Math.pow(t / 0.02, 2) : Math.exp(-(t - 0.02) / decay);
      bp.run(rng() * 2 - 1); hp.run(bp.band);
      const v = hp.high * e * 2 * amp;
      add(L, at + n, v); add(R, at + n, v);
    }
  }
  // a percussão de mão: tone=0 é a pele (conga, bloco de madeira, pelo tune=), tone=1 é o metal (o cowbell)
  function perc(o, ev, sr, rng, L, R, at) {
    const tune = o.tune ?? 400, decay = Math.max(0.01, o.decay ?? 0.15), tone = Math.max(0, Math.min(1, o.tone ?? 0.3));
    const total = Math.ceil(decay * 4 * sr), amp = GAIN.perc * Math.pow(ev.vel, 1.2);
    const bp = new SVF(sr); bp.set(tune * 2.2, 0.5);
    let p1 = 0, p2 = 0, p3 = 0;
    for (let n = 0; n < total; n++) {
      const t = n / sr;
      p1 += (tune * (1 + 0.5 * Math.exp(-t / 0.008))) / sr;
      const skin = Math.sin(TAU * p1) * Math.exp(-t / (decay * 0.5)) * 1.3;
      p2 += tune / sr; if (p2 >= 1) p2 -= 1;
      p3 += tune * 1.48 / sr; if (p3 >= 1) p3 -= 1;
      const metal = bp.run((p2 < 0.5 ? 1 : -1) + (p3 < 0.5 ? 1 : -1)) * Math.exp(-t / decay) * 0.42; // a pele e o metal soam parecidos
      let v = (Math.cos(tone * Math.PI / 2) * skin + Math.sin(tone * Math.PI / 2) * metal) * amp; // a mistura não afunda no meio
      if (n < 12) v *= n / 12;
      add(L, at + n, v); add(R, at + n, v);
    }
  }
  // o ruído que sobe: do tamanho da nota (x - - - segura), o filtro sobe e o volume cresce; tone= é até onde ele sobe
  function riser(o, ev, sr, rng, L, R, at) {
    const tone = Math.max(0, Math.min(1, o.tone ?? 0.6));
    const noteN = Math.max(1, Math.floor(ev.durSec * sr)), fade = Math.floor(0.03 * sr), total = noteN + fade;
    const amp = GAIN.riser * Math.pow(ev.vel, 1.2), top = 3000 + 9000 * tone;
    const bpl = new SVF(sr), bpr = new SVF(sr);
    for (let n = 0; n < total; n++) {
      const x = Math.min(1, n / noteN);
      if ((n & 15) === 0) { const c = 250 * Math.pow(top / 250, x); bpl.set(c, 0.55); bpr.set(c, 0.55); }
      let e = x * x;
      if (n >= noteN) e *= 1 - (n - noteN) / fade;
      bpl.run(rng() * 2 - 1); bpr.run(rng() * 2 - 1); // o passa-faixa sai em .band (o run devolve o passa-baixa)
      add(L, at + n, bpl.band * e * amp); add(R, at + n, bpr.band * e * amp);
    }
  }

  // ---------- as cordas da orquestra: a serra com o corpo de madeira ----------
  // A corda escorrega do arco uma vez por volta (a serra), passa por um filtro que abre com a força (o forte é mais
  // brilhante), ganha o chiado do arco (mais no piano, quando o arco mal encosta) e passa pelo corpo de madeira:
  // ressonâncias fixas (o ar da caixa, a madeira, o cavalete), na escala do tamanho do instrumento. O naipe são
  // players= músicos, cada um com o seu vibrato, um fio de desafinação, um começo uns milissegundos depois e o seu
  // lugar no estéreo. (A etapa 0 do plano da orquestra comparou com o arco de verdade, o atrito: nele, a força não
  // mandava no som.) A força (dyn=) é desta voz: o volume e o brilho, dentro da nota
  const BODY = [[275, 10, 1.0], [460, 14, 0.7], [550, 14, 0.8], [1050, 5, 0.45], [2800, 2.5, 0.6], [4400, 3, 0.25]];
  // o corpo de pele do kokyu, o shamisen com arco: menos grave que a madeira, e anasalado no meio
  const HIDE = [[430, 6, 0.8], [900, 5, 1.0], [1500, 5, 0.9], [2300, 4, 0.5], [3600, 3, 0.2]];
  function bodyFilter(sr, scale, mute, hide = false) {
    const list = hide ? HIDE : BODY;
    // a surdina (art=mute) pesa no cavalete: o agudo do corpo quase some
    const fl = list.map(([hz, q, g]) => { const s = new SVF(sr); s.set(hz * scale, Math.min(0.97, 1 - 1 / q)); return { s, g: mute && hz > 1000 ? g * 0.3 : g }; });
    return (x) => { let y = 0.35 * x; for (const b of fl) { b.s.run(x); y += b.s.band * b.g; } return y; };
  }
  // O corpo ressoa mais em umas notas que em outras: sem conta, o volume pulava até 16 dB de uma nota para a
  // vizinha. Cada altura é medida uma vez (a serra pura, no brilho do mf, pelo corpo, com o peso do ouvido, o do
  // LUFS) e a nota vai para o mesmo volume. bodyLevel devolve o quanto multiplicar
  const LEVEL = new Map(), BODY_REF = -20;
  function bodyLevel(type, midi, sr) {
    const key = `${type}|${midi.toFixed(2)}|${sr}`;
    if (LEVEL.has(key)) return LEVEL.get(key);
    const f = mtof(midi), n = Math.floor(0.5 * sr), x = new Float32Array(n), dt = f / sr;
    const lp = new SVF(sr), body = bodyFilter(sr, F.lang.ORCH[type].body, false, F.lang.ORCH[type].hide);
    lp.set(Math.max(3 * f, 900 * Math.pow(2, F.lang.DYN_MF * 3.2)), 0.05);
    let ph = 0;
    for (let i = 0; i < n; i++) { x[i] = body(lp.run(2 * ph - 1 - blep(ph, dt))); ph += dt; if (ph >= 1) ph -= 1; }
    const g = Math.pow(10, (BODY_REF - kRms(x, Math.floor(0.2 * sr), n)) / 20);
    LEVEL.set(key, g);
    return g;
  }
  // o volume com o peso do ouvido (o do LUFS), em dB, das amostras de a até b
  function kRms(x, a, b) {
    const k = F.fx.kweight(x);
    let s = 0;
    for (let i = a; i < b; i++) s += k[i] * k[i];
    return 10 * Math.log10(s / Math.max(1, b - a) + 1e-20);
  }
  function bowed(type) {
    return (o, ev, sr, rng, L, R, at) => {
      const spec = F.lang.ORCH[type], DB = F.lang.dynDb, art = ev.art;
      const P = Math.max(1, Math.min(16, Math.round(o.players ?? spec.players)));
      const dynF = param(o, ev, 'dyn', F.lang.DYN_MF);
      if (art === 'pizz') { pizz(type, o, ev, sr, rng, L, R, at, spec, P, dynF); return; }
      const f = mtof(ev.midi), mute = art === 'mute', trem = art === 'tremolo', marc = art === 'marcato';
      const bend = ev.path ? F.lang.bendCurve(ev, ev.durSec) : null;
      // o legato: a nota que vem ligada da de antes não tem arco novo (entra rápido, com o vibrato já andando), e a
      // que liga na seguinte sai rápido; o staccato é o arco curto; o marcato, o arco que morde no começo
      const slur = !!ev.slur, tie = !!ev.tie;
      const attack = slur ? 0.02 : art === 'staccato' ? 0.03 : marc ? 0.025 : Math.max(0.005, o.attack ?? 0.09);
      const release = tie ? 0.06 : art === 'staccato' ? 0.1 : Math.max(0.02, o.release ?? 0.3);
      const noteN = Math.max(1, Math.floor(ev.durSec * sr)), total = noteN + Math.ceil(release * sr);
      const vib = o.vibrato ?? 0.13, bright = Math.pow(2, ((o.bright ?? 0.5) - 0.5) * 2) * (mute ? 0.55 : 1);
      const pl = [];
      for (let k = 0; k < P; k++) {
        const pan = P > 1 ? (k / (P - 1)) * 0.7 - 0.35 : 0;
        pl.push({ k: Math.pow(2, (P > 1 ? (rng() * 2 - 1) * 7 : 0) / 1200), vib: vib * (P > 1 ? 0.8 + 0.4 * rng() : 1), rate: 5 + rng() * 1.4, vph: rng() * TAU,
          j: 0, jt: 0, ph: rng(), dt: f / sr, late: P > 1 && !slur ? Math.floor(rng() * 0.03 * sr) : 0, tr: rng(), trLen: 1 / (12 + 4 * rng()),
          gl: Math.cos((pan + 1) * Math.PI / 4) * Math.SQRT2, gr: Math.sin((pan + 1) * Math.PI / 4) * Math.SQRT2 });
      }
      const lpL = new SVF(sr), lpR = new SVF(sr), nz = new SVF(sr);
      const bodyL = bodyFilter(sr, spec.body, mute, spec.hide), bodyR = bodyFilter(sr, spec.body, mute, spec.hide);
      const atkN = attack * sr, relK = Math.pow(10, -3 / (release * sr));
      const amp = (GAIN[type] || 0.2) * Math.pow(ev.vel, 1.1) / Math.sqrt(P) * (mute ? 0.75 : 1) * bodyLevel(type, ev.midi, sr);
      let d = dynF(0), gD = 1, e = 0;
      for (let n = 0; n < total; n++) {
        const t = n / sr;
        if ((n & 15) === 0) {
          d = dynF(t); gD = Math.pow(10, DB(d) / 20);
          const c = Math.max(3 * f, 900 * Math.pow(2, d * 3.2) * bright);
          lpL.set(c, 0.05); lpR.set(c, 0.05); nz.set(Math.min(9000, 2 * c), 0.1);
          // a altura de cada músico: o vibrato entra devagar (na nota ligada, já está lá) e um fio que anda sozinho
          const vin = slur ? 1 : Math.max(0, Math.min(1, (t - 0.18) / 0.35)), bs = bend ? bend(t) : 0;
          for (const x of pl) {
            if ((n & 255) === 0) x.jt = (rng() * 2 - 1) * 4;
            x.j += (x.jt - x.j) * 0.031;
            x.dt = Math.min(0.45, f * x.k * Math.pow(2, (x.vib * vin * Math.sin(x.vph + TAU * x.rate * t) + x.j / 100 + bs) / 12) / sr);
          }
        }
        nz.run(rng() * 2 - 1);
        // o chiado do arco: mais no piano; no marcato, a mordida do começo
        const hiss = (0.25 + 0.5 * (1 - d)) * (marc && t < 0.06 ? 3 : 1);
        let l = 0, r = 0;
        for (const x of pl) {
          if (n < x.late) continue;
          let s = 2 * x.ph - 1 - blep(x.ph, x.dt);
          s += nz.low * (x.ph < 0.15 ? 1 : 0.25) * hiss;
          if (trem) {
            // o tremolo: o arco vai e volta de 12 a 16 vezes por segundo, nunca certinho, cada músico no seu
            x.tr += 1 / (x.trLen * sr);
            if (x.tr >= 1) { x.tr -= 1; x.trLen = 1 / (12 + 4 * rng()); }
            s *= 0.35 + 0.65 * Math.sin(Math.PI * x.tr);
          }
          x.ph += x.dt; if (x.ph >= 1) x.ph -= 1;
          l += s * x.gl; r += s * x.gr;
        }
        if (n < noteN) {
          const a = Math.min(1, n / atkN);
          e = a < 1 ? 0.5 - 0.5 * Math.cos(Math.PI * a) : 1;
          if (marc) e *= 1 + 0.5 * Math.exp(-t / 0.06);
        } else e *= relK;
        const g = amp * e * gD;
        add(L, at + n, bodyL(lpL.run(l)) * g); add(R, at + n, bodyR(lpR.run(r)) * g);
      }
    };
  }
  // o pizz: a corda beliscada pelo dedo (a do pluck, escura e curta) passando pelo mesmo corpo de madeira. No naipe,
  // até quatro dedos, um pouco fora do tempo um do outro. Como no arco, o corpo ressoa mais em umas notas: cada
  // pizz é medido depois de pronto (os primeiros 250 ms, com o peso do ouvido) e começa no volume do arco (+PIZZ_UP dB)
  const PIZZ_UP = 0;
  function pizz(type, o, ev, sr, rng, L, R, at, spec, P, dynF) {
    const f = mtof(ev.midi), decay = 0.45 / Math.sqrt(spec.body), Pz = Math.min(P, 4);
    const n = Math.min(Math.ceil((decay * Math.pow(220 / f, 0.35) + 0.08) * sr), 10 * sr);
    const bL = new Float32Array(n), bR = new Float32Array(n), one = new Float32Array(n);
    const sh = shape; shape = null; // o drive= e o crush= valem uma vez só, no fim
    try {
      for (let k = 0; k < Pz; k++) {
        one.fill(0);
        const late = Pz > 1 ? Math.floor(rng() * 0.012 * sr) : 0, cents = Pz > 1 ? (rng() * 2 - 1) * 6 : 0;
        pluck({ decay, bright: 0.3 }, Object.assign({ midi: ev.midi + cents / 100, vel: ev.vel, durSec: ev.durSec }, ev.path ? { path: ev.path.map((m) => m + cents / 100), bend: ev.bend } : {}), sr, rng, one, one, late);
        const pan = Pz > 1 ? (k / (Pz - 1)) * 0.7 - 0.35 : 0, gl = Math.cos((pan + 1) * Math.PI / 4) * Math.SQRT2, gr = Math.sin((pan + 1) * Math.PI / 4) * Math.SQRT2;
        for (let i = 0; i < n; i++) { bL[i] += one[i] * gl; bR[i] += one[i] * gr; }
      }
    } finally { shape = sh; }
    const bodyL = bodyFilter(sr, spec.body, false, spec.hide), bodyR = bodyFilter(sr, spec.body, false, spec.hide);
    const m = Math.min(n, Math.floor(0.25 * sr)), mono = new Float32Array(m);
    for (let i = 0; i < n; i++) {
      bL[i] = bodyL(bL[i]); bR[i] = bodyR(bR[i]);
      if (i < m) mono[i] = (bL[i] + bR[i]) / 2;
    }
    const lv = kRms(mono, 0, m), DB = F.lang.dynDb;
    const g0 = lv > -150 ? (GAIN[type] || 0.2) * Math.pow(ev.vel, 1.1) * Math.pow(10, (BODY_REF + PIZZ_UP - lv) / 20) : 0;
    let g = g0;
    for (let i = 0; i < n; i++) {
      if ((i & 15) === 0) g = g0 * Math.pow(10, DB(dynF(i / sr)) / 20);
      add(L, at + i, bL[i] * g); add(R, at + i, bR[i] * g);
    }
  }

  // ---------- os sopros da orquestra ----------
  // Os metais: a FM 1:1 (uma onda mexe na outra, da mesma altura), com o índice que cresce com a força: o piano é
  // quase redondo, o forte rasga. Os agudos entram uns 25 ms depois do ataque (o lábio acerta a vibração), a nota
  // sobe de leve até o lugar, e a campana de cada um é um filtro: o trompete brilhante, a trompa escura e redonda.
  // A surdina (art=mute) tira o grave e deixa o som fanhoso (mute: onde ele fica fanhoso, em Hz)
  const BRASS = {
    trumpet: { lo: 300, hi: 1500, q: 0.45, idx: [0.35, 6], mute: 1800 },
    horn: { lo: 0, hi: 900, q: 0.2, idx: [0.3, 4], mute: 1200 },
    trombone: { lo: 0, hi: 1400, q: 0.3, idx: [0.35, 5], mute: 1400 },
    tuba: { lo: 0, hi: 700, q: 0.2, idx: [0.3, 3.6], mute: 900 },
  };
  // as palhetas duplas: um som rico por ressonâncias fixas (Hz, Q, ganho), que não andam com a nota: o fanhoso
  const REED = { oboe: [[1100, 6, 1], [2700, 5, 0.45], [4000, 4, 0.2]], bassoon: [[480, 5, 1], [1150, 5, 0.6], [2400, 4, 0.2]] };
  const WIND_BASE = { horns: 'horn', trumpets: 'trumpet', trombones: 'trombone' };

  // a altura de um músico: o vibrato (entra devagar; na nota ligada, já está lá) e um fio que anda sozinho. A conta
  // anda de 8 em 8 amostras (o vibrato é lento), e a nota de um metal ainda sobe de leve até o lugar (slide)
  // (bend: a nota que se curva, 3b>3)
  function wobble(rng, f, vib, rate, cents, slur, slide = 0, bend = null, slideT = 0.03) {
    let j = 0, jt = 0, last = f;
    const ph = rng() * TAU;
    return (t, n) => {
      if ((n & 7) !== 0) return last;
      if ((n & 255) === 0) jt = (rng() * 2 - 1) * cents;
      j += (jt - j) * 0.016;
      const k = vib * Math.sin(ph + TAU * rate * t) * (slur ? 1 : Math.max(0, Math.min(1, (t - 0.18) / 0.35)));
      return (last = f * Math.pow(2, (k + j / 100 - (slide && t < 0.3 ? slide * Math.exp(-t / slideT) : 0) + (bend ? bend(t) : 0)) / 12));
    };
  }
  // um metal: a nota de um músico, em mono, em out a partir de off (c: a conta da nota)
  function brassCore(base, sr, rng, out, off, c) {
    const B = BRASS[base], f = c.f, flt = new SVF(sr), hp = B.lo ? new SVF(sr) : null;
    if (hp) hp.set(B.lo, 0);
    const mhp = c.mute ? new SVF(sr) : null, mbp = c.mute ? new SVF(sr) : null;
    if (c.mute) { mhp.set(Math.max(400, 1.5 * f), 0.1); mbp.set(B.mute, 0.6); }
    const pitch = wobble(rng, f, c.vib, 5, 2, c.slur, c.slur ? 0 : 0.35, c.bend);
    let ph = 0, ie = 0;
    for (let n = 0; n < c.total; n++) {
      const t = n / sr, e = c.env(n, t);
      if ((n & 15) === 0) flt.set(Math.min(sr * 0.45, Math.max(2 * f, B.hi * (0.4 + 1.4 * c.dynF(t)) * c.bright)), B.q);
      ie += (e - ie) / (0.025 * sr);
      const fq = pitch(t, n);
      const d = c.dynF(t), index = (B.idx[0] + (B.idx[1] - B.idx[0]) * d) * ie;
      let x = Math.sin(TAU * ph + index * Math.sin(TAU * ph)) * e;
      ph += fq / sr; if (ph >= 1) ph -= 1;
      x = flt.run(hp ? (hp.run(x), hp.high) : x) * 0.6 + x * 0.4;
      if (mhp) { mhp.run(x); const y = mhp.high; mbp.run(y); x = 0.5 * y + 1.5 * mbp.band; }
      out[off + n] += x;
    }
  }
  // a flauta e o flautim: quase uma onda pura, o sopro em volta da nota, o ar e o "t" curto do começo
  // o muraiki do shakuhachi (muraiki=, de 0 a 1): o ar estoura no começo, passa da nota e cai até um chiado que fica; a
  // nota demora a firmar (começa fora do lugar e treme), e a oitava de cima aparece por um instante. A nota fraca quase
  // não estoura; a ligada não estoura
  function muraikiCore(sr, rng, out, off, c, m) {
    const f = c.f, force = Math.min(1, Math.pow(c.vel / 0.8, 1.6)), M = c.slur ? 0 : m * force;
    const pitch = wobble(rng, f, c.vib, 5, 3, c.slur, 0, c.bend);
    // o ar: em volta da nota (near), nas ressonâncias do tubo (b1 a b3), largo (wide) e o chiado de cima (hi)
    const lim = (hz) => Math.min(sr * 0.4, hz), near = new SVF(sr), b1 = new SVF(sr), b2 = new SVF(sr), b3 = new SVF(sr), wide = new SVF(sr), hi = new SVF(sr);
    near.set(f, 0.85); b1.set(lim(f), 0.45); b2.set(lim(2.05 * f), 0.5); b3.set(lim(3.1 * f), 0.5); wide.set(lim(3200), 0); hi.set(lim(7500), 0);
    const tau = 0.07 + 0.07 * m, off0 = (rng() < 0.7 ? -1 : 0.6) * (0.5 + 0.4 * rng()) * M;
    let ph = 0, jit = 0, jt = 0, gust = 0, gt = 0, ea = 0, last = 1, fall = 1;
    for (let n = 0; n < c.total; n++) {
      const t = n / sr, d = c.dynF(t), e = c.env(n, t);
      // o ar nunca é liso (gust), e a nota treme enquanto não firma (jit)
      if ((n & 511) === 0) { gt = rng() * 2 - 1; jt = rng() * 2 - 1; }
      gust += (gt - gust) * 0.003; jit += (jt - jit) * 0.004;
      const loose = Math.exp(-t / 0.13), semi = (off0 + jit * 0.9 * M) * loose;
      const s1 = Math.sin(TAU * ph), c1 = Math.cos(TAU * ph);
      ph += pitch(t, n) * (semi ? Math.pow(2, semi / 12) : 1) / sr; if (ph >= 1) ph -= 1;
      const over = M * 1.1 * Math.exp(-Math.pow((t - 0.075) / 0.045, 2));
      const tone = (s1 + (0.44 * s1 * c1 + 0.07 * s1 * (3 - 4 * s1 * s1)) * d * c.bright) * (1 - 0.7 * M * loose) * (1 - 0.35 * m) + 2 * s1 * c1 * over * 0.6;
      const z = rng() * 2 - 1;
      near.run(z); b1.run(z); b2.run(z); b3.run(z); wide.run(z); hi.run(z);
      const air = b1.band * 0.5 + b2.band * 0.42 + b3.band * 0.3 + (wide.low - near.low * 0.3) * 0.1 + hi.band * 0.1;
      const burst = 2.6 * M * Math.exp(-t / tau), stay = (0.5 + 1.3 * m) * m * (0.45 + 0.55 * force) * (1 + 0.5 * gust);
      // o ar entra quase de uma vez, a nota no ataque dela; no fim, os dois saem juntos, sem degrau
      if (n < c.noteN) { ea = c.slur ? e : Math.min(1, t / 0.012) * (c.roll ? c.roll(t) : 1); last = e; } else { if (n === c.noteN) fall = last > 0 ? ea / last : 1; ea = e * fall; }
      out[off + n] += (tone + near.band * 0.35 * AIR.shakuhachi * (1 - 0.5 * m)) * e + air * (burst + stay) * ea;
    }
  }
  function fluteCore(base, sr, rng, out, off, c) {
    if (base === 'shakuhachi' && c.o.muraiki > 0) return muraikiCore(sr, rng, out, off, c, c.o.muraiki);
    const f = c.f, bp = new SVF(sr), hs = new SVF(sr), ch = new SVF(sr);
    bp.set(f, 0.85); hs.set(Math.min(sr * 0.4, 7000), 0); ch.set(Math.min(sr * 0.4, 2.5 * f + 1500), 0.4);
    const pitch = wobble(rng, f, c.vib, 5, 3, c.slur, c.slur ? 0 : SCOOP[base] || 0, c.bend), over = OVER[base] || 1, chiff = CHIFF[base] || 1;
    let ph = 0;
    for (let n = 0; n < c.total; n++) {
      const t = n / sr, d = c.dynF(t), e = c.env(n, t) * (1 + 0.04 * Math.sin(TAU * 5 * t));
      // o 2º e o 3º harmônicos a partir do 1º (sen 2x = 2 sen x cos x; sen 3x = sen x (3 − 4 sen² x))
      const s1 = Math.sin(TAU * ph), c1 = Math.cos(TAU * ph);
      let s = s1 + (0.44 * s1 * c1 + 0.07 * s1 * (3 - 4 * s1 * s1)) * d * c.bright * over;
      ph += pitch(t, n) / sr; if (ph >= 1) ph -= 1;
      const z = rng() * 2 - 1;
      bp.run(z); hs.run(z); ch.run(z);
      // o sopro em volta da nota, e o ar (mais no piano)
      const air = AIR[base] || 1;
      s += bp.band * 0.35 * air + hs.low * 0.05 * (1.3 - d) * air;
      if (!c.slur && t < 0.05) s += ch.band * 0.6 * chiff * Math.exp(-t / 0.015);
      out[off + n] += s * e;
    }
  }
  // as palhetas: o clarinete só com os harmônicos ímpares (o tubo reto: o som oco); o oboé e o fagote, a serra
  // pelas ressonâncias fixas da palheta dupla
  function reedCore(base, sr, rng, out, off, c) {
    const sf = base === 'sax' ? SAX_F[c.o.voice || 'alto'] : 1, breath = base === 'sax' ? new SVF(sr) : null;
    if (breath) breath.set(Math.min(sr * 0.4, 1800 * sf), 0.3);
    const f = c.f, lp = new SVF(sr), fm = REED[base] ? REED[base].map(([hz, q, g]) => { const s = new SVF(sr); s.set(Math.min(sr * 0.4, hz * sf), Math.min(0.97, 1 - 1 / q)); return { s, g }; }) : null;
    const pitch = wobble(rng, f, c.vib, 5.2, 2, c.slur, c.slur ? 0 : SCOOP[base] || 0, c.bend, 0.07), high = c.midi > 70;
    let ph = 0;
    for (let n = 0; n < c.total; n++) {
      const t = n / sr, e = c.env(n, t), fq = pitch(t, n), dt = fq / sr;
      let s;
      if (!fm) {
        s = (ph < 0.5 ? 1 : -1) + blep(ph, dt) - blep((ph + 0.5) % 1, dt);
        if (high) s += 0.25 * (2 * ph - 1 - blep(ph, dt));
        if ((n & 15) === 0) lp.set(Math.min(sr * 0.4, fq * (2.5 + 7 * c.dynF(t)) * c.bright), 0.1);
        s = lp.run(s);
      } else {
        if ((n & 15) === 0) lp.set(Math.min(sr * 0.4, (1500 + 6000 * c.dynF(t)) * c.bright), 0);
        const x = lp.run(2 * ph - 1 - blep(ph, dt));
        s = 0.12 * x;
        for (const b of fm) { b.s.run(x); s += b.s.band * b.g; }
        if (breath) { breath.run(rng() * 2 - 1); s += breath.band * 0.05 * (1.2 - c.dynF(t)); }
      }
      ph += dt; if (ph >= 1) ph -= 1;
      out[off + n] += s * e;
    }
  }
  // Os sopros populares (o plano todos-os-estilos, etapa 9). O sax é a palheta simples no tubo cônico: a serra (todos
  // os harmônicos), mais escura no piano, pelas ressonâncias do tubo, que descem do soprano ao barítono (voice=), e o
  // ar em volta. A palheta livre (a sanfona, o bandoneón, a gaita) é a lâmina que bate num buraco: o pulso estreito,
  // rico, sem vibrato; a sanfona tem três palhetas, uma no lugar e duas desafinadas (musette=, em centésimos: o som
  // que ondula); o bandoneón, duas a uma oitava (a de cima mais fraca), mais escuro; a gaita, uma só, com a mão que faz o vibrato. A gaita de
  // foles é o tubo anasalado e forte, sem respirar. A flauta de pã e o shakuhachi são a flauta com mais ar
  const SAX_F = { soprano: 1.3, alto: 1, tenor: 0.78, baritone: 0.6 };
  REED.sax = [[650, 3, 1], [1500, 3.5, 0.55], [2900, 3, 0.25]];
  REED.bagpipe = [[1000, 5, 1], [2300, 5, 0.7], [3800, 4, 0.35]];
  const FREE = {
    accordion: { reeds: (m) => [[0, 1], [-m, 0.8], [m, 0.8]], width: 0.18, lp: [1800, 5000], vib: 0 },
    bandoneon: { reeds: () => [[0, 1], [1200, 0.4]], width: 0.3, lp: [1000, 2800], vib: 0 },
    harmonica: { reeds: () => [[0, 1]], width: 0.12, lp: [2200, 6500], vib: 1 },
    // o sho: o tubo de bambu com a palheta de metal, claro e parado, com a oitava e a quinta de cima
    sho: { reeds: () => [[0, 1], [1200, 0.45], [1902, 0.2]], width: 0.3, lp: [2600, 6000], vib: 0 },
  };
  function freeReedCore(base, sr, rng, out, off, c) {
    const S = FREE[base], mus = base === 'accordion' ? Math.max(0, c.o.musette ?? 14) : 0;
    const reeds = S.reeds(mus).map(([cents, g]) => ({ k: Math.pow(2, cents / 1200), g, ph: rng() }));
    const pitch = wobble(rng, c.f, c.vib * S.vib, 5.5, 1, c.slur, 0, c.bend), lp = new SVF(sr), bp = new SVF(sr);
    bp.set(Math.min(sr * 0.4, 2500), 0.5);
    let norm = 0;
    for (const r of reeds) norm += r.g;
    for (let n = 0; n < c.total; n++) {
      const t = n / sr, e = c.env(n, t), fq = pitch(t, n), d = c.dynF(t);
      if ((n & 15) === 0) lp.set(Math.min(sr * 0.42, Math.max(2 * fq, (S.lp[0] + (S.lp[1] - S.lp[0]) * d) * c.bright)), 0.15);
      let s = 0;
      for (const r of reeds) {
        const dt = fq * r.k / sr;
        // o pulso estreito (a lâmina aberta uma fração do ciclo), sem o degrau que chia (o blep)
        let p = (r.ph < S.width ? 1 : 0) + blep(r.ph, dt) * 0.5 - blep((r.ph + 1 - S.width) % 1, dt) * 0.5;
        s += (p - S.width) * r.g;
        r.ph += dt; if (r.ph >= 1) r.ph -= 1;
      }
      s = lp.run(s / norm * 2);
      bp.run(rng() * 2 - 1);
      out[off + n] += (s + bp.band * 0.015) * e;
    }
  }
  // a flauta com mais ar: a de pã (o ar que bate na borda do tubo) e o shakuhachi (o sopro que aparece; o forte é o muraikiCore)
  const AIR = { panflute: 2.2, shakuhachi: 3.5, shinobue: 1.7, nohkan: 2.6 };
  // Os sopros do Japão (o plano os-instrumentos-do-japao): o nohkan e o hichiriki entram por baixo da nota e sobem até
  // ela (SCOOP, em semitons; a nota ligada já entra no lugar); a flauta de bambu tem mais do 2º harmônico (OVER) e
  // o "t" do começo mais forte (CHIFF). O hichiriki é a palheta dupla larga, forte no médio
  const SCOOP = { nohkan: 1.4, hichiriki: 1.6 }, OVER = { shinobue: 1.2, nohkan: 1.6 }, CHIFF = { shinobue: 1.3, nohkan: 2 };
  REED.hichiriki = [[850, 4, 1], [1750, 4, 0.85], [3000, 3, 0.4]];
  const WOOD_CORE = { flute: fluteCore, piccolo: fluteCore, panflute: fluteCore, shakuhachi: fluteCore, shinobue: fluteCore, nohkan: fluteCore, sho: freeReedCore, accordion: freeReedCore, bandoneon: freeReedCore, harmonica: freeReedCore };
  const WIND_CORE = { brass: brassCore, wood: (base, ...a) => (WOOD_CORE[base] || reedCore)(base, ...a) };

  // a conta de uma nota de sopro para um músico: a altura, a força, o ataque e o jeito de tocar
  function windNote(type, o, ev, sr, rng, dynF, P) {
    const spec = F.lang.ORCH[type], art = ev.art, slur = !!ev.slur, stac = art === 'staccato', marc = art === 'marcato', trem = art === 'tremolo';
    const attack = slur ? 0.015 : stac ? Math.min(0.02, o.attack ?? spec.attack) : Math.max(0.005, o.attack ?? spec.attack);
    const release = ev.tie ? 0.04 : stac ? 0.06 : Math.max(0.02, o.release ?? spec.release);
    const noteN = Math.max(1, Math.floor(ev.durSec * sr)), atkN = Math.max(1, attack * sr), relK = Math.pow(10, -3 / (release * sr));
    const brass = spec.family === 'brass';
    // o tremolo dos sopros é o frulato: a língua que rola, o som tremendo de 18 a 24 vezes por segundo
    const tRate = 18 + 6 * rng(), tPh = rng() * TAU, roll = (t) => 1 - 0.45 * (0.5 + 0.5 * Math.sin(tPh + TAU * tRate * t));
    let last = 0;
    const env = (n, t) => {
      if (n >= noteN) return (last *= relK);
      const a = Math.min(1, n / atkN);
      let e = a < 1 ? 0.5 - 0.5 * Math.cos(Math.PI * a) : 1;
      if (brass && !slur) e *= 0.85 + 0.15 * Math.exp(-t / 0.15);
      if (marc) e *= 1 + 0.6 * Math.exp(-t / 0.05);
      if (trem) e *= roll(t);
      return (last = e);
    };
    return { o, vel: ev.vel ?? 0.8, roll: trem ? roll : null, f: mtof(ev.midi), midi: ev.midi, bend: ev.path ? F.lang.bendCurve(ev, ev.durSec) : null, noteN, total: noteN + Math.ceil(release * sr), dynF, slur, env, mute: art === 'mute' && brass,
      vib: (o.vibrato ?? spec.vibrato) * (P > 1 ? 0.8 + 0.4 * rng() : 1), bright: Math.pow(2, ((o.bright ?? 0.5) - 0.5) * 2) };
  }
  // cada altura de um sopro, medida uma vez: um músico, em mf, com as opções de partida (com o peso do ouvido, o do
  // LUFS). A nota vai para o mesmo volume em toda a faixa, como nas cordas. A surdina tira o grave: ela é medida à
  // parte, e fica MUTE_DB abaixo do metal aberto, por igual
  const WIND_LEVEL = new Map(), MUTE_DB = -4;
  function windLevel(type, midi, sr, mute, voice, muraiki) {
    const key = `${type}|${midi.toFixed(2)}|${sr}|${mute ? 1 : 0}|${voice || ''}|${muraiki || 0}`;
    if (WIND_LEVEL.has(key)) return WIND_LEVEL.get(key);
    const spec = F.lang.ORCH[type], base = WIND_BASE[type] || type, mf = () => F.lang.DYN_MF;
    const c = windNote(type, voice ? { voice } : muraiki ? { muraiki } : {}, { midi, durSec: 0.8 }, sr, mulberry(1), mf, 1);
    c.mute = !!mute;
    const out = new Float32Array(c.total);
    WIND_CORE[spec.family](base, sr, mulberry(2), out, 0, c);
    const g = Math.pow(10, (BODY_REF + (mute ? MUTE_DB : 0) - kRms(out, Math.floor(0.3 * sr), Math.floor(0.8 * sr))) / 20);
    WIND_LEVEL.set(key, g);
    return g;
  }
  const mulberry = (s) => F.lang.mulberry32(s);
  function windVoice(type) {
    const base = WIND_BASE[type] || type;
    return (o, ev, sr, rng, L, R, at) => {
      const spec = F.lang.ORCH[type], DB = F.lang.dynDb;
      const P = Math.max(1, Math.min(16, Math.round(o.players ?? spec.players)));
      const dynF = param(o, ev, 'dyn', F.lang.DYN_MF), slur = !!ev.slur;
      const lateMax = P > 1 && !slur ? Math.floor(0.02 * sr) : 0;
      let n = 0, bL = null, bR = null, one = null;
      for (let k = 0; k < P; k++) {
        // o naipe: cada músico com a sua altura (±5 cents), o seu vibrato, um começo até 20 ms depois e o seu lugar
        const cents = P > 1 ? (rng() * 2 - 1) * 5 : 0, late = lateMax ? Math.floor(rng() * lateMax) : 0;
        const c = windNote(type, o, ev, sr, rng, dynF, P);
        c.f *= Math.pow(2, cents / 1200);
        if (!bL) { n = c.total + lateMax; bL = new Float32Array(n); bR = new Float32Array(n); one = new Float32Array(n); }
        one.fill(0);
        WIND_CORE[spec.family](base, sr, rng, one, late, c);
        const pan = P > 1 ? (k / (P - 1)) * 0.5 - 0.25 : 0, gl = Math.cos((pan + 1) * Math.PI / 4) * Math.SQRT2, gr = Math.sin((pan + 1) * Math.PI / 4) * Math.SQRT2;
        for (let i = 0; i < n; i++) { bL[i] += one[i] * gl; bR[i] += one[i] * gr; }
      }
      const amp = (GAIN[type] || 0.2) * Math.pow(ev.vel, 1.1) / Math.sqrt(P) * windLevel(type, ev.midi, sr, ev.art === 'mute' && spec.family === 'brass', type === 'sax' ? o.voice : undefined, o.muraiki);
      let g = amp;
      for (let i = 0; i < n; i++) {
        if ((i & 15) === 0) g = amp * Math.pow(10, DB(dynF(i / sr)) / 20);
        add(L, at + i, bL[i] * g); add(R, at + i, bR[i] * g);
      }
    };
  }

  // ---------- a voz sem letra (o plano todos-os-estilos, etapa 10) ----------
  // A voz é a serra da garganta (a glote) passando por cinco ressonâncias da boca (os formantes): cada vogal tem as
  // suas. A tabela é a do soprano e a do baixo; a nota do meio mistura as duas (do C3 ao G4). O coro (players=, 8 de
  // partida) é cada cantor com a sua altura (±9 centésimos), o seu vibrato, um começo até 40 ms depois e um fio que
  // anda; a vogal (vowel=) vai de 0 (a) a 4 (u), e numa seção anda de uma a outra (vowel=a>o)
  const VOX = {
    soprano: [[[800, 1150, 2900, 3900, 4950], [0, -6, -32, -20, -50], [80, 90, 120, 130, 140]],
      [[350, 2000, 2800, 3600, 4950], [0, -20, -15, -40, -56], [60, 100, 120, 150, 200]],
      [[270, 2140, 2950, 3900, 4950], [0, -12, -26, -26, -44], [60, 90, 100, 120, 120]],
      [[450, 800, 2830, 3800, 4950], [0, -11, -22, -22, -50], [70, 80, 100, 130, 135]],
      [[325, 700, 2700, 3800, 4950], [0, -16, -35, -40, -60], [50, 60, 170, 180, 200]]],
    bass: [[[600, 1040, 2250, 2450, 2750], [0, -7, -9, -9, -20], [60, 70, 110, 120, 130]],
      [[400, 1620, 2400, 2800, 3100], [0, -12, -9, -12, -18], [40, 80, 100, 120, 120]],
      [[250, 1750, 2600, 3050, 3340], [0, -30, -16, -22, -28], [60, 90, 100, 120, 120]],
      [[400, 750, 2400, 2600, 2900], [0, -11, -21, -20, -40], [40, 80, 100, 120, 120]],
      [[350, 600, 2400, 2675, 2950], [0, -20, -32, -28, -36], [40, 80, 100, 120, 120]]],
  };
  // os formantes de uma vogal (v de 0 a 4, com vírgula entre duas) numa altura: [Hz, ganho, largura] de cada um
  function voxFormants(v, midi) {
    const w = Math.max(0, Math.min(1, (midi - 48) / 19)), i = Math.max(0, Math.min(3, Math.floor(v))), x = Math.max(0, Math.min(1, v - i));
    const out = [];
    for (let j = 0; j < 5; j++) {
      const at = (tab, k) => tab[i][k][j] + (tab[Math.min(4, i + 1)][k][j] - tab[i][k][j]) * x;
      const mix = (k) => at(VOX.bass, k) + (at(VOX.soprano, k) - at(VOX.bass, k)) * w;
      out.push([mix(0), Math.pow(10, mix(1) / 20), mix(2)]);
    }
    return out;
  }
  function voxCore(o, ev, sr, rng, P) {
    const f0 = mtof(ev.midi), attack = Math.max(0.01, o.attack ?? 0.18), release = Math.max(0.05, ev.tie ? 0.05 : o.release ?? 0.35);
    const noteN = Math.max(1, Math.floor(ev.durSec * sr)), relN = Math.ceil(release * sr), total = noteN + relN + Math.floor(0.04 * sr);
    const src = new Float32Array(total), vib = o.vibrato ?? 0.2, bend = ev.path ? F.lang.bendCurve(ev, ev.durSec) : null;
    for (let c = 0; c < P; c++) {
      const det = P > 1 ? (c / (P - 1) - 0.5) * 14 + (rng() - 0.5) * 4 : 0, f = f0 * Math.pow(2, det / 1200), vr = 4.8 + rng() * 1.4, vd = vib * (0.8 + rng() * 0.5), ph0 = rng() * TAU;
      const late = P > 1 && !ev.slur ? Math.floor(rng() * 0.04 * sr) : 0;
      let ph = rng(), jit = 0, jt = 0, last = 2 * ph - 1;
      for (let i = late; i < total; i++) {
        const t = (i - late) / sr;
        if ((i & 255) === 0) jt = (rng() - 0.5) * 0.12;
        jit += (jt - jit) * 0.004;
        const k = (ev.slur ? 1 : Math.min(1, t / 0.5)) * vd * Math.sin(ph0 + TAU * vr * t);
        const dt = f * Math.pow(2, (k + jit + (bend ? bend(t) : 0)) / 12) / sr;
        ph += dt; if (ph >= 1) ph -= 1;
        // o pulso da glote: a diferença da serra (sem o degrau que chia, o blep), com os harmônicos por igual; a
        // tabela das vogais já diz a altura de cada ressonância
        const saw = 2 * ph - 1 - blep(ph, dt), s = (saw - last) / (8 * dt + 0.02);
        last = saw;
        const n = i - late, a = n < attack * sr ? 0.5 - 0.5 * Math.cos(Math.PI * n / (attack * sr)) : 1;
        const e = n < noteN ? a : a * Math.max(0, 1 - (n - noteN) / relN);
        src[i] += s * e;
      }
    }
    // as cinco ressonâncias, em paralelo; a vogal muda devagar (a conta de 32 em 32 amostras)
    const vowelF = param(o, ev, 'vowel', 0), fl = [0, 1, 2, 3, 4].map(() => new SVF(sr)), tilt = new SVF(sr);
    tilt.set(Math.min(sr * 0.45, 5200 * Math.pow(2, ((o.bright ?? 0.5) - 0.5) * 2)), 0);
    let fs = null;
    const out = new Float32Array(total), norm = 1 / Math.sqrt(P);
    for (let i = 0; i < total; i++) {
      if ((i & 31) === 0) {
        fs = voxFormants(vowelF(i / sr), ev.midi);
        for (let j = 0; j < 5; j++) { const [hz, , bw] = fs[j]; fl[j].set(hz, (1.414 - Math.max(0.02, Math.min(1.4, bw / hz))) / 1.364); }
      }
      let v = 0;
      for (let j = 0; j < 5; j++) { fl[j].run(src[i]); v += fl[j].band * fs[j][1] * fl[j].k; }
      out[i] = tilt.run(v) * norm;
    }
    return out;
  }
  // cada altura medida uma vez (um cantor, a vogal a, em mf), para a nota ir ao mesmo volume na faixa toda
  const VOX_LEVEL = new Map();
  function voxLevel(midi, sr) {
    const key = `${midi.toFixed(2)}|${sr}`;
    if (VOX_LEVEL.has(key)) return VOX_LEVEL.get(key);
    const x = voxCore({}, { midi, durSec: 0.6 }, sr, F.lang.mulberry32(1), 1);
    const g = Math.pow(10, (BODY_REF - kRms(x, Math.floor(0.2 * sr), Math.floor(0.6 * sr))) / 20);
    VOX_LEVEL.set(key, g);
    return g;
  }
  const voxVoice = (o, ev, sr, rng, L, R, at) => {
    const P = Math.max(1, Math.min(16, Math.round(o.players ?? 8)));
    const x = voxCore(o, ev, sr, rng, P), g = (GAIN.vox || 1) * Math.pow(ev.vel, 1.1) * voxLevel(ev.midi, sr);
    for (let i = 0; i < x.length; i++) { add(L, at + i, x[i] * g); add(R, at + i, x[i] * g); }
  };

  // ---------- a percussão da orquestra e a harpa ----------
  // Cada uma faz a nota em mono, num buffer (core), sem a força da nota (vel); a casca mede cada altura uma vez (o
  // começo da nota, 250 ms, com o peso do ouvido do LUFS) e põe todas no mesmo volume, como nas cordas e nos sopros.
  // (a conta custa de 2 a 7 ms por segundo de som; a primeira nota de cada altura, mais uns 10 ms da medida)
  const HIT_LEVEL = new Map();
  function hitVoice(type, core, each = false) {
    const level = (midi, sr) => {
      const key = `${type}|${midi.toFixed(2)}|${sr}`;
      if (HIT_LEVEL.has(key)) return HIT_LEVEL.get(key);
      const x = core({}, { midi, vel: 0.8, durSec: 0.5 }, sr, F.lang.mulberry32(1), () => F.lang.DYN_MF);
      const g = Math.pow(10, (BODY_REF - kRms(x, 0, Math.min(x.length, Math.floor(0.25 * sr)))) / 20);
      HIT_LEVEL.set(key, g);
      return g;
    };
    return (o, ev, sr, rng, L, R, at) => {
      const dynF = param(o, ev, 'dyn', F.lang.DYN_MF);
      const x = core(o, ev, sr, rng, dynF);
      // (a corda beliscada sai diferente a cada nota, pelo sorteio do dedo: ela é medida depois de pronta)
      const lv = each ? Math.pow(10, (BODY_REF - kRms(x, 0, Math.min(x.length, Math.floor(0.25 * sr)))) / 20) : level(ev.midi, sr);
      const g = (GAIN[type] || 0.2) * Math.pow(ev.vel, 1.2) * lv;
      for (let i = 0; i < x.length; i++) { const v = x[i] * g; add(L, at + i, v); add(R, at + i, v); }
    };
  }
  // os modos de uma pele presa e tocada, um tanto [razão, volume, fração do tempo de queda]
  function modes(list, f, sr, t60) {
    return list.filter(([r]) => f * r < sr * 0.45).map(([r, g, dk]) => {
      const w = TAU * f * r / sr;
      return { c: Math.cos(w), s: Math.sin(w), x: 0, y: 0, g, k: Math.pow(10, -3 / (Math.max(0.02, t60 * dk) * sr)) };
    });
  }
  // O tímpano: os modos de uma pele não são harmônicos, mas o ar da caldeira puxa os principais para perto da série
  // harmônica (1, 1,5, 2, 2,5…), e o tímpano tem nota. A baqueta mais dura (bright=) e a força mais forte acordam os
  // modos de cima. O art=tremolo é o rufo: 12 a 16 toques por segundo, as duas mãos, nunca certinho, cada toque na
  // força daquele instante (o rufo que cresce); o art=staccato abafa a pele no fim da nota
  const TIMPANI = [[1, 1, 1], [1.504, 0.55, 0.7], [1.742, 0.25, 0.4], [2.0, 0.35, 0.55], [2.245, 0.15, 0.3], [2.494, 0.2, 0.35], [2.8, 0.1, 0.25], [2.95, 0.08, 0.2]];
  function timpaniCore(o, ev, sr, rng, dynF) {
    const f = mtof(ev.midi), bright = o.bright ?? 0.5, DB = F.lang.dynDb;
    const t60 = Math.max(0.2, o.decay ?? 2.8) * Math.pow(110 / f, 0.4);
    const roll = ev.art === 'tremolo', damp = ev.art === 'staccato', dur = Math.max(0.02, ev.durSec);
    const strokes = [[0, roll ? 0.8 : 1]];
    if (roll) {
      const rate = 12 + 4 * rng();
      for (let t = 1 / rate; t < dur - 0.02; t += (0.9 + 0.2 * rng()) / rate) strokes.push([Math.floor(t * sr), 0.55 * (0.85 + 0.3 * rng())]);
    }
    const endN = damp ? Math.floor(dur * sr) : Infinity;
    const total = Math.min(Math.ceil(((roll ? dur : 0) + (damp ? Math.min(dur, t60) + 0.15 : t60 + 0.1)) * sr), 14 * sr);
    const osc = modes(TIMPANI, f, sr, t60), kDamp = Math.pow(10, -3 / (0.12 * sr));
    const lp = new SVF(sr), out = new Float32Array(total);
    let si = 0, hit = -1, hitA = 0;
    for (let n = 0; n < total; n++) {
      while (si < strokes.length && strokes[si][0] <= n) {
        // o toque: cada modo ganha um empurrão, mais forte nos de cima com a baqueta dura e a força forte
        const d = dynF(n / sr), a = strokes[si][1] * Math.pow(10, DB(d) / 20), h = 0.5 + bright * d;
        for (let i = 0; i < osc.length; i++) osc[i].x += a * osc[i].g * Math.pow(h, i * 0.35);
        lp.set(600 + 3500 * bright * d, 0);
        hit = n; hitA = a; si++;
      }
      let s = 0;
      for (const p of osc) {
        const k = n >= endN ? kDamp : p.k, x = (p.x * p.c - p.y * p.s) * k, y = (p.x * p.s + p.y * p.c) * k;
        p.x = x; p.y = y; s += y;
      }
      // a baqueta: um estalo curto e abafado em cada toque
      if (hit >= 0 && n - hit < 0.008 * sr) s += lp.run(rng() * 2 - 1) * 0.5 * hitA * Math.exp(-(n - hit) / (0.0015 * sr));
      out[n] = s;
    }
    return out;
  }
  // A celesta, o glockenspiel e os sinos: uma barra (ou um tubo) de metal batida, com os parciais dela
  // [razão, volume, fração do tempo de queda]. A celesta tem martelo de feltro e caixa (quase uma onda pura); o
  // glockenspiel, barras de aço e baqueta dura (os parciais 2,76 e 5,40 da barra solta, brilhantes); os sinos, o
  // tubo: a nota que se ouve é a dos parciais 2, 3 e 4,17, com o 1,21 (a terça menor que dá o som de sino de igreja);
  // o 4,17 puxa a nota que se ouve uns 23 cents para cima, e o tubo inteiro desce esses 23 cents (× 0,9868).
  // O art=staccato abafa no fim da nota
  const MALLET = {
    celesta: { ref: 440, decay: 1.4, parts: [[1, 1, 1], [2, 0.08, 0.5], [3.98, 0.12, 0.25], [10.2, 0.03, 0.08]], click: [2500, 0.003, 0.12] },
    glockenspiel: { ref: 880, decay: 2.6, parts: [[1, 1, 1], [2.76, 0.22, 0.45], [5.4, 0.12, 0.25], [8.93, 0.05, 0.12]], click: [9000, 0.002, 0.35] },
    // a kalimba: a lingueta de metal presa numa ponta (o parcial de cima, uns 6× a nota) sobre a caixa de madeira
    // os teclados de barra (o plano todos-os-estilos, etapa 8): a marimba (a barra de madeira afinada em 1, 4 e 10,
    // o tubo embaixo, a baqueta macia), o xilofone (afinado em 1 e 3, a baqueta dura, curto), o vibrafone (o alumínio,
    // longo, com o motor), o metalofone do gamelão (o bronze, com as duas barras que batem) e o gongo (o grave longo)
    marimba: { ref: 440, decay: 1.1, parts: [[1, 1, 1], [3.99, 0.22, 0.3], [9.9, 0.04, 0.1]], click: [1400, 0.004, 0.25] },
    xylophone: { ref: 880, decay: 0.7, parts: [[1, 1, 1], [3.0, 0.45, 0.45], [6.1, 0.12, 0.2]], click: [7000, 0.002, 0.4] },
    vibraphone: { ref: 440, decay: 4.5, parts: [[1, 1, 1], [4.0, 0.18, 0.3], [10.0, 0.05, 0.12]], click: [3500, 0.002, 0.12], motor: true },
    gamelan: { ref: 523, decay: 3.5, parts: [[1, 1, 1], [2.74, 0.3, 0.4], [5.6, 0.12, 0.2]], click: [4000, 0.002, 0.35], beat: 5 },
    gong: { ref: 110, decay: 7, parts: [[1, 1, 1], [2.0, 0.4, 0.6], [2.95, 0.2, 0.4], [4.1, 0.12, 0.25], [5.3, 0.06, 0.15]], click: [600, 0.01, 0.3], beat: 1.2 },
    // o rin: a tigela de bronze do templo, com a borda que ondula devagar e a cauda longa
    rin: { ref: 523, decay: 8, parts: [[1, 1, 1], [2.72, 0.35, 0.55], [5.1, 0.14, 0.3], [8.1, 0.05, 0.12]], click: [1800, 0.003, 0.12], beat: 0.9, mix: 0.78 },
    kalimba: { ref: 523, decay: 1.8, parts: [[1, 1, 1], [5.95, 0.1, 0.25], [15.4, 0.03, 0.08]], click: [3200, 0.002, 0.25] },
    chimes: { ref: 440, decay: 5, parts: [[0.617, 0.12, 1], [1, 0.2, 0.9], [1.21, 0.25, 0.85], [2, 0.7, 0.7], [2.99, 0.5, 0.6], [4.17, 0.35, 0.45], [5.55, 0.18, 0.3]].map(([r, v, d]) => [r * 0.9868, v, d]), click: [5000, 0.003, 0.3] },
  };
  const malletCore = (kind) => (o, ev, sr, rng) => {
    const M = MALLET[kind], f = mtof(ev.midi), b = 0.4 + (o.bright ?? 0.5);
    const t60 = Math.max(0.1, o.decay ?? M.decay) * Math.pow(M.ref / f, 0.4);
    const endN = ev.art === 'staccato' ? Math.floor(Math.max(0.02, ev.durSec) * sr) : Infinity;
    const total = Math.min(Math.ceil((Math.min(t60, endN / sr) + (endN < Infinity ? 0.15 : 0.05)) * sr), 14 * sr);
    const base = kind === 'chimes' ? 1 : 0; // o parcial da nota: o bright= não mexe nele
    const parts = M.parts.map(([r, v, d], i) => [r, i === base ? v : v * b, d]), kDamp = Math.pow(10, -3 / (0.1 * sr));
    let osc = modes(parts, f, sr, t60);
    // o gamelão: cada nota são duas barras, uma uns Hz acima da outra, que batem (o ombak, a onda do som). No rin, a
    // segunda é mais fraca (mix): o som ondula sem parar
    if (M.beat) { osc = modes(parts, f - M.beat / 2, sr, t60).concat(modes(parts, f + M.beat / 2, sr, t60)); osc.forEach((p, i) => { p.g *= !M.mix ? 0.5 : i < osc.length / 2 ? M.mix : 1 - M.mix; }); }
    for (const p of osc) p.x = p.g;
    // o motor do vibrafone (motor=, voltas por segundo): os discos abrem e fecham o tubo, e o volume ondula
    const motor = M.motor ? Math.max(0, o.motor ?? 4.5) : 0;
    const lp = new SVF(sr), out = new Float32Array(total), [cHz, cT, cA] = M.click;
    lp.set(Math.min(sr * 0.45, cHz), 0);
    const fade = Math.floor(0.02 * sr);
    for (let n = 0; n < total; n++) {
      let s = 0;
      for (const p of osc) {
        const k = n >= endN ? kDamp : p.k, x = (p.x * p.c - p.y * p.s) * k, y = (p.x * p.s + p.y * p.c) * k;
        p.x = x; p.y = y; s += y;
      }
      if (motor) s *= 1 - 0.35 * (0.5 - 0.5 * Math.cos(TAU * motor * n / sr));
      if (n < 6 * cT * sr) s += lp.run(rng() * 2 - 1) * cA * b * Math.exp(-n / (cT * sr));
      if (n > total - fade) s *= (total - n) / fade;
      out[n] = s;
    }
    return out;
  };
  // a harpa: a corda beliscada (o pluck), com a corda que soa mais (no grave, uns 5 s) e o dedo macio
  const harpCore = (o, ev, sr, rng) => {
    const t60 = Math.max(0.1, o.decay ?? 3.2) * Math.pow(220 / mtof(ev.midi), 0.35);
    const n = Math.min(Math.ceil((t60 + 0.05) * sr), 10 * sr), L = new Float32Array(n), R = new Float32Array(n);
    // (a força da nota muda o brilho do dedo no pluck; o volume dela, quem põe é a casca)
    const vel = Math.max(0.01, ev.vel);
    pluck(Object.assign({ decay: 3.2, bright: 0.3 }, o), { midi: ev.midi, vel, durSec: ev.durSec }, sr, rng, L, R, 0, Math.pow(vel, -1.3));
    return L;
  };
  // O bumbo da orquestra: a pele grande e frouxa (os modos de uma pele, a partir do tune=, uns 50 Hz), a baqueta de
  // feltro, e a nota que cai um pouco no começo; soa longe (o decay= de 1,6 s). Os modos começam desencontrados e a
  // pele satura de leve: o pico passava 16 dB do volume (o kick passa 9), e o limitador apertava em cada batida
  const BASSDRUM = [[1, 1, 1], [1.59, 0.5, 0.6], [2.14, 0.35, 0.45], [2.3, 0.3, 0.4], [2.65, 0.2, 0.3], [2.92, 0.15, 0.25], [3.16, 0.1, 0.2]];
  // (a pele é a mesma em toda batida: ela é feita uma vez e guardada; o feltro, sorteado, é feito em cada uma)
  const BASSDRUM_BODY = new Map();
  function bassdrumBody(f, decay, sr) {
    const key = `${f}|${decay}|${sr}`;
    if (BASSDRUM_BODY.has(key)) return BASSDRUM_BODY.get(key);
    const total = Math.ceil((decay + 0.05) * sr), body = new Float32Array(total);
    const ph = BASSDRUM.map((_, i) => (i * 0.37) % 1);
    const env = BASSDRUM.map(([, g]) => g), k = BASSDRUM.map(([, , dk]) => Math.exp(-6.9 / (decay * dk * sr)));
    for (let n = 0; n < total; n++) {
      const bend = 1 + 0.06 * Math.exp(-n / sr / 0.05);
      let s = 0;
      for (let i = 0; i < BASSDRUM.length; i++) {
        ph[i] += f * BASSDRUM[i][0] * bend / sr; if (ph[i] >= 1) ph[i] -= 1;
        s += Math.sin(TAU * ph[i]) * env[i]; env[i] *= k[i];
      }
      body[n] = s;
    }
    BASSDRUM_BODY.set(key, body);
    return body;
  }
  function bassdrum(o, ev, sr, rng, L, R, at) {
    const f = o.tune ?? 50, decay = Math.max(0.2, o.decay ?? 1.6), body = bassdrumBody(f, decay, sr), total = body.length;
    const amp = GAIN.bassdrum * Math.pow(ev.vel, 1.2), lp = new SVF(sr);
    lp.set(400, 0);
    const fade = Math.floor(0.03 * sr), felt = Math.min(total, Math.floor(0.1 * sr));
    for (let n = 0; n < total; n++) {
      const s = n < felt ? body[n] + lp.run(rng() * 2 - 1) * 0.6 * Math.exp(-n / sr / 0.012) : body[n];
      let v = Math.tanh(1.2 * s) * amp;
      if (n < 48) v *= n / 48;
      if (n > total - fade) v *= (total - n) / fade;
      add(L, at + n, v); add(R, at + n, v);
    }
  }
  // os pratos a dois: o prato que soa longo e aberto
  const cymbals = (o, ev, sr, rng, L, R, at) => cymbal(Object.assign({ decay: 2.8, tone: 0.65 }, o), ev, sr, rng, L, R, at, GAIN.cymbals);
  // o triângulo: uma barra de aço dobrada, os parciais altos que não são harmônicos, cada um em dois (a barra dobrada
  // separa os modos), o que faz o brilho ondular; soa muito tempo (decay=, 3,5 s). O tone= é o brilho
  const TRIANGLE = [[1, 1, 1], [2.76, 0.7, 0.8], [5.4, 0.5, 0.6], [8.93, 0.35, 0.5], [13.34, 0.25, 0.4], [18.64, 0.15, 0.3]];
  function triangle(o, ev, sr, rng, L, R, at) {
    const decay = Math.max(0.1, o.decay ?? 3.5), tone = o.tone ?? 0.5, f = 1150, total = Math.ceil((decay + 0.05) * sr);
    const amp = GAIN.triangle * Math.pow(ev.vel, 1.2), lp = new SVF(sr);
    lp.set(Math.min(sr * 0.45, 12000), 0);
    const osc = [];
    for (const [r, g, dk] of TRIANGLE) for (const sp of [0.997, 1.003]) if (f * r * sp < sr * 0.45) osc.push(...modes([[r * sp, g * Math.pow(0.4 + tone, r > 1 ? 1 : 0) / 2, dk]], f, sr, decay));
    for (const p of osc) p.x = p.g;
    const fade = Math.floor(0.03 * sr);
    for (let n = 0; n < total; n++) {
      let s = 0;
      for (const p of osc) { const x = (p.x * p.c - p.y * p.s) * p.k, y = (p.x * p.s + p.y * p.c) * p.k; p.x = x; p.y = y; s += y; }
      if (n < 0.01 * sr) s += lp.run(rng() * 2 - 1) * 0.3 * Math.exp(-n / (0.0015 * sr));
      let v = s * amp;
      if (n < 12) v *= n / 12;
      if (n > total - fade) v *= (total - n) / fade;
      add(L, at + n, v); add(R, at + n, v);
    }
  }

  // ---------- a percussão do Brasil e do mundo ----------
  // Cada uma é uma pele (os modos de uma membrana presa num aro, que não são harmônicos), o que bate nela (a mão, a
  // baqueta, a maceta: um estalo de ruído, mais escuro ou mais claro) e o que ela tem a mais: as platinelas do
  // pandeiro, a esteira do cajón, o atrito da cuíca, o metal do agogô, a pele carregada da tabla (os modos quase
  // harmônicos, que dão a nota) e o aro do taiko. Cada uma tem dois toques: o X (o aberto, o grave, o do centro) e o x
  // (o abafado, o agudo, o da borda). O tune= muda a nota da pele, em Hz (o outro toque vai junto), o decay= o tempo
  // que ela soa e o tone= o brilho do toque.
  // Um toque: f (Hz), t60 (o tempo de sumir da nota de baixo), modes, up (o volume dos modos de cima), bend (a nota
  // começa bend[0] acima e chega na dela em bend[1] s; negativo, começa abaixo), hit ([o filtro do estalo em Hz, o
  // tempo dele, o volume]), skin (o volume da pele), lv (o x, em dB abaixo do X) e os de mais: jingle (as
  // platinelas), wires (a esteira), wood (o aro: [Hz, tempo, volume]), friction (a cuíca) e sat (a pele que satura)
  const MEMBRANE = [[1, 1, 1], [1.594, 0.55, 0.6], [2.136, 0.4, 0.45], [2.296, 0.3, 0.4], [2.653, 0.22, 0.3], [2.918, 0.18, 0.28], [3.156, 0.14, 0.24], [3.5, 0.1, 0.2]];
  const LOADED = [[1, 1, 1], [2, 0.65, 0.8], [3, 0.4, 0.6], [4, 0.25, 0.5], [5, 0.15, 0.4], [6, 0.08, 0.3]];
  // o kane (o prato de bronze na mão) e o hyoshigi (o bloco de madeira dura): os modos do prato e os da barra
  const PLATE = [[1, 1, 1], [1.73, 0.7, 0.7], [2.41, 0.5, 0.5], [3.36, 0.4, 0.35], [4.7, 0.25, 0.2]];
  const BLOCK = [[1, 1, 1], [2.55, 0.45, 0.45], [4.6, 0.2, 0.25]];
  const AGOGO = [[1, 1, 1], [2.32, 0.45, 0.55], [4.25, 0.25, 0.35], [6.63, 0.12, 0.25]];
  const SKIN = {
    surdo: { X: { f: 58, t60: 1.1, up: 0.5, bend: [0.05, 0.05], hit: [500, 0.012, 0.2] },
      x: { f: 61, t60: 0.14, up: 0.4, bend: [0.03, 0.03], hit: [500, 0.01, 0.2], lv: -5 } },
    zabumba: { X: { f: 78, t60: 0.5, up: 0.5, bend: [0.06, 0.04], hit: [700, 0.01, 0.24] },
      x: { f: 170, t60: 0.06, up: 1, skin: 0.5, hit: [5000, 0.004, 0.48], lv: -5 } },
    alfaia: { X: { f: 88, t60: 0.6, up: 0.7, bend: [0.05, 0.04], hit: [2500, 0.006, 0.36] },
      x: { f: 92, t60: 0.3, up: 0.55, bend: [0.04, 0.03], hit: [2000, 0.006, 0.28], lv: -4 } },
    tamborim: { X: { f: 620, t60: 0.16, up: 0.8, bend: [0.03, 0.01], hit: [9000, 0.003, 0.2], sat: 2.5 },
      x: { f: 690, t60: 0.05, up: 0.7, hit: [9000, 0.003, 0.2], sat: 2.5, lv: -3 } },
    pandeiro: { X: { f: 170, t60: 0.22, up: 0.5, bend: [0.04, 0.02], hit: [900, 0.008, 0.2], jingle: 0.6, sat: 2 },
      x: { f: 190, t60: 0.05, up: 0.3, skin: 0.25, hit: [3000, 0.004, 0.12], jingle: 1, sat: 2, lv: -5 } },
    cuica: { X: { f: 260, friction: true }, x: { f: 520, friction: true, lv: -2 } },
    agogo: { X: { f: 640, t60: 0.6, modes: AGOGO, up: 1, hit: [4000, 0.002, 0.24] },
      x: { f: 900, t60: 0.5, modes: AGOGO, up: 1, hit: [5000, 0.002, 0.24], lv: -2 } },
    conga: { X: { f: 205, t60: 0.5, up: 0.6, bend: [0.03, 0.015], hit: [2500, 0.004, 0.24] },
      x: { f: 225, t60: 0.07, up: 0.5, hit: [3500, 0.004, 0.36], lv: -5 } },
    bongo: { X: { f: 300, t60: 0.3, up: 0.6, bend: [0.03, 0.01], hit: [4000, 0.003, 0.28] },
      x: { f: 430, t60: 0.22, up: 0.6, bend: [0.02, 0.01], hit: [5000, 0.003, 0.32], lv: -2 } },
    cajon: { X: { f: 88, t60: 0.28, up: 0.3, bend: [0.08, 0.02], hit: [600, 0.006, 0.16], wires: 0.15 },
      x: { f: 380, t60: 0.05, up: 1, skin: 0.4, hit: [3000, 0.004, 0.36], wires: 1, sat: 2, lv: -3 } },
    djembe: { X: { f: 72, t60: 0.28, up: 0.3, bend: [0.05, 0.03], hit: [400, 0.008, 0.16] },
      x: { f: 340, t60: 0.2, up: 0.7, hit: [4000, 0.003, 0.32], lv: -2 } },
    tabla: { X: { f: 95, t60: 0.7, up: 0.5, bend: [-0.2, 0.12], hit: [600, 0.006, 0.16] },
      x: { f: 330, t60: 0.55, modes: LOADED, up: 0.8, hit: [6000, 0.002, 0.36], lv: -2 } },
    darbuka: { X: { f: 110, t60: 0.45, up: 0.4, bend: [0.04, 0.02], hit: [700, 0.006, 0.16] },
      x: { f: 620, t60: 0.08, up: 1, hit: [7000, 0.003, 0.48], sat: 2.5, lv: -3 } },
    bodhran: { X: { f: 82, t60: 0.5, up: 0.5, bend: [0.04, 0.03], hit: [1800, 0.006, 0.24] },
      x: { f: 120, t60: 0.12, up: 0.4, hit: [1800, 0.006, 0.24], lv: -5 } },
    taiko: { X: { f: 68, t60: 1.3, up: 0.55, bend: [0.06, 0.05], hit: [1200, 0.012, 0.32], sat: 1.4 },
      x: { f: 0, wood: [1800, 0.012, 1], lv: -6 } },
    // os do Japão (o plano os-instrumentos-do-japao): o shime (pequeno e esticado: o ten, forte, e o tsu, a baqueta
    // que só encosta); o tsuzumi (o pon, a mão que aperta as cordas depois do toque: a nota sobe, e o ta, seco); o kane
    // (o centro do prato, que soa, e a borda abafada na mão); o hyoshigi (o estalo e o toque leve); e o grito
    shime: { X: { f: 265, t60: 0.2, up: 0.8, bend: [0.03, 0.01], hit: [5500, 0.003, 0.34], sat: 2 },
      x: { f: 280, t60: 0.07, up: 0.4, hit: [3000, 0.003, 0.16], lv: -7 } },
    tsuzumi: { X: { f: 235, t60: 0.42, up: 0.35, bend: [-0.2, 0.07], hit: [1500, 0.004, 0.2] },
      x: { f: 540, t60: 0.06, up: 0.8, hit: [6000, 0.003, 0.4], sat: 2, lv: -3 } },
    kane: { X: { f: 1180, t60: 0.9, modes: PLATE, up: 1, hit: [7000, 0.002, 0.3] },
      x: { f: 1420, t60: 0.07, modes: PLATE, up: 1, hit: [7000, 0.002, 0.3], lv: -4 } },
    hyoshigi: { X: { f: 1450, t60: 0.17, modes: BLOCK, up: 1, hit: [9000, 0.0015, 0.5], sat: 1.5 },
      x: { f: 1450, t60: 0.06, modes: BLOCK, up: 0.7, hit: [6000, 0.0015, 0.3], lv: -6 } },
    kakegoe: { X: { f: 220, t60: 0.75, shout: { vowel: [2, 3], pitch: [-2, 5, 3], turn: 0.3 } },
      x: { f: 175, t60: 0.32, shout: { vowel: [3, 3], pitch: [2, 0, -3], turn: 0.15, breath: 1 }, lv: -2 } },
  };
  // o kakegoe: a voz de um músico, gritada: a serra da garganta pelas ressonâncias da boca (as do vox), que vai de uma
  // vogal à outra (o "iyo": do i ao o) enquanto a altura sobe e volta (pitch, em semitons, no começo, em turn e no fim).
  // O "ho" começa com um sopro. A garganta apertada treme um pouco e satura
  function shoutBody(s, f, len, tone, sr, rng) {
    const S = s.shout, total = Math.ceil((len + 0.06) * sr), out = new Float32Array(total), midi = 69 + 12 * Math.log2(f / 440);
    const fl = [0, 1, 2, 3, 4].map(() => new SVF(sr)), air = new SVF(sr), k = Math.pow(2, 0.12);
    air.set(1500, 0.4);
    let ph = 0, last = 0, fs = null, jit = 0, jt = 0;
    for (let n = 0; n < total; n++) {
      const t = n / sr, x = Math.min(1, t / len);
      const semi = x < S.turn ? S.pitch[0] + (S.pitch[1] - S.pitch[0]) * (0.5 - 0.5 * Math.cos(Math.PI * x / S.turn))
        : S.pitch[1] + (S.pitch[2] - S.pitch[1]) * Math.pow((x - S.turn) / (1 - S.turn), 2);
      if ((n & 255) === 0) jt = (rng() - 0.5) * 0.7;
      jit += (jt - jit) * 0.01;
      const dt = f * Math.pow(2, (semi + jit) / 12) / sr;
      ph += dt; if (ph >= 1) ph -= 1;
      const saw = 2 * ph - 1 - blep(ph, dt), z = rng() * 2 - 1, src = (saw - last) / (8 * dt + 0.02) + z * 0.06;
      last = saw;
      if ((n & 31) === 0) {
        fs = voxFormants(S.vowel[0] + (S.vowel[1] - S.vowel[0]) * Math.min(1, x / Math.max(0.01, S.turn)), midi);
        // (o grito abre a boca: as ressonâncias sobem, e as de cima ficam mais fortes que na voz cantada)
        for (let j = 0; j < 5; j++) { const [hz, , bw] = fs[j]; fl[j].set(Math.min(sr * 0.4, hz * k), (1.414 - Math.max(0.02, Math.min(1.4, 1.6 * bw / hz))) / 1.364); }
      }
      let v = 0;
      for (let j = 0; j < 5; j++) { fl[j].run(src); v += fl[j].band * Math.pow(fs[j][1], 0.55 + 0.35 * (1 - tone)) * fl[j].k; }
      const e = Math.min(1, t / 0.03) * (t > len * 0.6 ? Math.max(0, 1 - (t - len * 0.6) / (len * 0.4 + 0.05)) : 1);
      if (S.breath) { air.run(z); v = v * Math.min(1, t / 0.05) + air.band * 0.5 * Math.exp(-t / 0.03); }
      out[n] = Math.tanh(v * 1.5) * e;
    }
    return out;
  }
  // a pele de um toque, sem o estalo (ela é a mesma em toda batida com o mesmo tune= e decay=: é feita uma vez)
  const SKIN_BODY = new Map();
  function skinBody(s, f, t60, up, sr) {
    const key = `${f}|${t60}|${up}|${s.bend}|${s.modes === LOADED ? 'l' : s.modes === AGOGO ? 'a' : s.modes === PLATE ? 'p' : s.modes === BLOCK ? 'b' : 'm'}|${sr}`;
    if (SKIN_BODY.has(key)) return SKIN_BODY.get(key);
    const list = (s.modes || MEMBRANE).filter(([r]) => f * r < sr * 0.45);
    const total = Math.ceil((t60 + 0.05) * sr), body = new Float32Array(total);
    // (os modos começam desencontrados: juntos, eles somavam um pico no começo, e o limitador apertava cada batida)
    const ph = list.map((_, i) => (i * 0.37) % 1), env = list.map(([, g], i) => g * (i ? up : 1)), ramp = Math.floor(0.001 * sr);
    const k = list.map(([, , dk]) => Math.pow(10, -3 / (Math.max(0.01, t60 * dk) * sr)));
    const [b, bt] = s.bend || [0, 1];
    for (let n = 0; n < total; n++) {
      const bend = 1 + b * Math.exp(-n / sr / bt);
      let v = 0;
      for (let i = 0; i < list.length; i++) {
        ph[i] += f * list[i][0] * bend / sr; if (ph[i] >= 1) ph[i] -= 1;
        v += Math.sin(TAU * ph[i]) * env[i]; env[i] *= k[i];
      }
      body[n] = n < ramp ? v * n / ramp : v;
    }
    SKIN_BODY.set(key, body);
    return body;
  }
  // as platinelas do pandeiro: pares de discos de metal que batem um no outro (os parciais altos fora da série e o
  // chiado, que chacoalham umas vezes antes de parar)
  const JINGLE = [2630, 3720, 4590, 6110, 7340, 8810];
  function jingle(n, sr, rng, st) {
    const t = n / sr;
    let m = 0;
    for (let j = 0; j < JINGLE.length; j++) { st.ph[j] += JINGLE[j] / sr; if (st.ph[j] >= 1) st.ph[j] -= 1; m += st.ph[j] < 0.5 ? 1 : -1; }
    st.bp.run(m / JINGLE.length * 0.5 + (rng() * 2 - 1) * 0.6);
    const shake = 1 + 0.6 * Math.sin(TAU * 38 * t) * Math.exp(-t / 0.05);
    return st.bp.band * Math.exp(-t / 0.07) * shake;
  }
  // a cuíca: a vareta presa na pele, esfregada com um pano úmido, agarra e solta (o atrito), e a pele canta na altura
  // do aperto do dedo. A nota sobe no começo e cai no fim; o tamanho dela é o da nota escrita (x - - segura)
  function cuica(f, dur, sr, rng) {
    const len = Math.max(0.08, Math.min(0.7, dur)), total = Math.ceil((len + 0.06) * sr), out = new Float32Array(total);
    const bp = new SVF(sr), lp = new SVF(sr);
    bp.set(f * 2.1, 0.5); lp.set(3200, 0);
    let ph = 0;
    for (let n = 0; n < total; n++) {
      const t = n / sr;
      const rise = 0.75 + 0.25 * (1 - Math.exp(-t / 0.025)), fall = t > len * 0.7 ? 1 - 0.15 * Math.min(1, (t - len * 0.7) / (len * 0.3 + 0.06)) : 1;
      ph += f * rise * fall * (1 + 0.012 * Math.sin(TAU * 6 * t)) / sr; if (ph >= 1) ph -= 1;
      const src = (2 * ph - 1) + (rng() * 2 - 1) * 0.08;
      bp.run(src); lp.run(src);
      const e = Math.min(1, t / 0.012) * (t > len ? Math.max(0, 1 - (t - len) / 0.05) : 1);
      out[n] = (bp.band * 1.4 + lp.low * 0.5) * e;
    }
    return out;
  }
  // um toque, em mono, sem a força (vel) e sem o volume do timbre
  function skinCore(spec, o, X, vel, durSec, sr, rng) {
    const s = X ? spec.X : spec.x;
    const tone = Math.max(0, Math.min(1, o.tone ?? 0.5));
    const tuneK = o.tune !== undefined ? o.tune / spec.X.f : 1, decayK = o.decay !== undefined && spec.X.t60 ? Math.max(0.02, o.decay) / spec.X.t60 : 1;
    const f = s.f * tuneK;
    if (s.friction) return cuica(f, durSec, sr, rng);
    if (s.shout) return shoutBody(s, f, s.t60 * decayK, tone, sr, rng);
    const up = Math.min(1.5, (s.up || 0) * (0.4 + 1.2 * tone) * (0.6 + 0.5 * vel));
    const body = s.f ? skinBody(s, f, s.t60 * decayK, +up.toFixed(3), sr) : null;
    const skinG = s.skin ?? 1, sat = s.sat || 0;
    const hit = s.hit, hitLp = new SVF(sr);
    if (hit) hitLp.set(hit[0] * Math.pow(2, (tone - 0.5) * 2), 0);
    const jst = s.jingle ? { ph: JINGLE.map(() => rng()), bp: new SVF(sr) } : null;
    if (jst) jst.bp.set(7500 + 2000 * tone, 0.2);
    const wires = s.wires ? new SVF(sr) : null;
    if (wires) wires.set(5000, 0.3);
    const wood = s.wood ? new SVF(sr) : null;
    if (wood) wood.set(s.wood[0], 0.8);
    const total = Math.max(body ? body.length : 0, Math.ceil(((s.jingle ? 0.35 : 0) + (s.wires ? 0.3 : 0) + (s.wood ? 0.08 : 0) + 0.02) * sr));
    const out = new Float32Array(total), fade = Math.floor(0.02 * sr);
    for (let n = 0; n < total; n++) {
      const t = n / sr;
      let v = body && n < body.length ? body[n] * skinG : 0;
      if (hit && t < hit[1] * 8) v += hitLp.run(rng() * 2 - 1) * hit[2] * Math.exp(-t / hit[1]) * (n < 4 ? n / 4 : 1);
      if (jst) v += jingle(n, sr, rng, jst) * s.jingle;
      if (wires) { wires.run(rng() * 2 - 1); v += wires.band * s.wires * Math.exp(-t / 0.09) * 1.5; }
      if (wood) { wood.run(rng() * 2 - 1); v += (wood.band * 2 + Math.sin(TAU * s.wood[0] * t) * 0.6) * s.wood[2] * Math.exp(-t / s.wood[1]); }
      if (sat) v = Math.tanh(sat * v) / Math.tanh(sat);
      if (n > total - fade) v *= (total - n) / fade;
      out[n] = v;
    }
    return out;
  }
  // Cada toque é medido uma vez (os primeiros 100 ms, com o peso do ouvido do LUFS, na força 0.8 e com o sorteio
  // fixo) e vai para o volume dele: o X no mesmo volume em toda a percussão, o x uns dB abaixo (o lv do toque). Sem
  // isso, o x do bacalhau ficava 23 dB abaixo da maceta, e o tune= e o decay= mudavam o volume
  const SKIN_LEVEL = new Map();
  function skinVoice(type) {
    const spec = SKIN[type];
    const level = (o, X, sr) => {
      const key = `${type}|${X}|${o.tune}|${o.decay}|${o.tone}|${sr}`;
      if (SKIN_LEVEL.has(key)) return SKIN_LEVEL.get(key);
      const x = skinCore(spec, o, X, 0.8, 0.15, sr, F.lang.mulberry32(1));
      const w = (X ? spec.X : spec.x).shout ? 0.3 : 0.1; // (o grito entra mais devagar que uma batida)
      const g = Math.pow(10, (BODY_REF + ((X ? spec.X : spec.x).lv || 0) - kRms(x, 0, Math.min(x.length, Math.floor(w * sr)))) / 20);
      SKIN_LEVEL.set(key, g);
      return g;
    };
    return (o, ev, sr, rng, L, R, at) => {
      const X = !!ev.X, x = skinCore(spec, o, X, ev.vel, ev.durSec, sr, rng);
      const g = (GAIN[type] || 0.4) * Math.pow(ev.vel, 1.2) * level(o, X, sr);
      for (let n = 0; n < x.length; n++) { const v = x[n] * g; add(L, at + n, v); add(R, at + n, v); }
    };
  }

  // ---------- as cordas beliscadas e a guitarra (o plano todos-os-estilos, etapa 7) ----------
  // A corda é a do pluck (Karplus-Strong): o dedo (um ruído filtrado), o lugar onde ela é tocada e o tempo de queda.
  // A diferença: o dedo abafa a corda no fim da nota escrita (stopN: dali, ela cai em stopT60 segundos). Devolve o som
  // em escala 1 (o pico do dedo é 1), vezes a força
  function kstring(f, sr, rng, { t60, bright, vel, pick, total, bend = null, minF = f, stopN = Infinity, stopT60 = 0.1 }) {
    let period = sr / f;
    const rho = Math.pow(10, -3 / (t60 * f)), rhoStop = Math.pow(10, -3 / (Math.max(0.01, stopT60) * f));
    const len = Math.max(2, Math.floor(period - 0.6) + 1), exc = new Float64Array(len);
    for (let i = 0; i < len; i++) exc[i] = rng() * 2 - 1;
    const fc = Math.min(sr * 0.45, Math.max(3 * f, 150 * Math.pow(2, bright * 7.5) * (0.55 + 0.45 * vel))), a = Math.exp(-TAU * fc / sr);
    for (let pass = 0; pass < 2; pass++) { let y = 0; for (let i = 0; i < len; i++) { y = (1 - a) * exc[i] + a * y; exc[i] = y; } }
    const P = Math.max(1, Math.round(pick * len));
    for (let i = len - 1; i >= P; i--) exc[i] -= exc[i - P];
    let mean = 0, peak = 0;
    for (let i = 0; i < len; i++) mean += exc[i];
    mean /= len;
    for (let i = 0; i < len; i++) { exc[i] -= mean; peak = Math.max(peak, Math.abs(exc[i])); }
    const amp = Math.pow(vel, 1.3) / (peak || 1);
    const M = Math.floor(sr / minF) + 4, line = new Float64Array(M), out = new Float32Array(total);
    let w = 0, dc = 0, dcY = 0, apX = 0, apY = 0;
    let N = Math.floor(period - 0.6), C = (1 - (period - 0.5 - N)) / (1 + (period - 0.5 - N));
    for (let n = 0; n < total; n++) {
      if (bend && (n & 15) === 0) {
        period = sr / (f * Math.pow(2, bend(n / sr) / 12));
        N = Math.min(M - 3, Math.floor(period - 0.6)); const fr = period - 0.5 - N; C = (1 - fr) / (1 + fr);
      }
      const x1 = line[(w - N + M) % M], x2 = line[(w - N - 1 + M) % M], avg = 0.5 * (x1 + x2);
      const ap = C * avg + apX - C * apY; apX = avg; apY = ap;
      let y = (n >= stopN ? rhoStop : rho) * ap + (n < len ? exc[n] : 0);
      if (y > -1e-30 && y < 1e-30) y = 0;
      line[w] = y; w = (w + 1) % M;
      dcY = y - dc + 0.995 * dcY; dc = y;
      out[n] = dcY * amp;
    }
    return out;
  }
  // A ponte curva do sitar (jawari): a corda encosta nela no alto de cada volta, e o pedaço que passa do ponto de
  // contato vira um zumbido agudo. O ponto de contato sobe com o tempo (a corda balança menos e encosta menos), e o
  // zumbido muda de cor enquanto a nota cai. buzz= é o quanto ela encosta (0: sem ponte)
  function bridge(x, sr, buzz) {
    const hp = new SVF(sr), rel = Math.exp(-1 / (0.05 * sr));
    hp.set(1200, 0.1);
    let env = 0;
    for (let i = 0; i < x.length; i++) {
      const v = x[i], av = Math.abs(v);
      env = av > env ? av : env * rel;
      const th = env * (0.1 + 0.6 * (1 - Math.exp(-i / (0.8 * sr))));
      hp.run(v > th ? v - th : 0);
      x[i] = v + buzz * 5 * hp.high;
    }
  }
  // O piano (o plano todos-os-estilos, etapa 8): a corda dura estica os parciais (o parcial k fica em
  // k·f·√(1 + B·k²), um pouco acima da série: é o que faz o piano soar piano); duas ou três cordas por nota, um
  // fio desafinadas, dão o batimento e a cauda que cai em dois tempos; o martelo forte acende os agudos (a força e
  // o bright=); os parciais de cima caem mais rápido. O abafador para a corda no fim da nota, menos com o pedal
  // (pedal=1: soa até sumir; 0.5, o meio pedal) e nas teclas de cima, que não têm abafador. decay= é o tempo de queda
  // no dó 4 (no grave, mais). Cada parcial é um oscilador que gira (sem tabela), e o parcial fraco demais fica de fora
  const pianoCore = (o, ev, sr, rng) => {
    const m = ev.midi, f0 = mtof(m), vel = Math.max(0.05, Math.min(1, ev.vel)), bright = o.bright ?? 0.5;
    const B = Math.min(0.004, 0.00012 * Math.pow(2, (m - 60) / 13)) * (m < 40 ? 0.6 : 1);
    const tau0 = Math.max(0.2, o.decay ?? 12) / 6.9 * Math.min(3, Math.pow(2, -(m - 60) / 18));
    const hard = Math.min(1.2, (0.35 + 0.65 * vel) * (0.6 + 0.8 * bright));
    const fh = f0 * (3 + 14 * hard * hard) + 600 * hard;
    const nStr = m < 34 ? 1 : m < 46 ? 2 : 3;
    const pedal = Math.max(0, Math.min(1, o.pedal ?? 0)), free = m >= 89;
    const off = Math.floor(Math.max(0.02, ev.durSec) * sr);
    const dampT = free ? Infinity : 0.07 + pedal * pedal * 30;
    const ringSec = Math.min(10, 6.9 * tau0 * 1.3), total = Math.min(Math.ceil((Math.min(ringSec, ev.durSec + Math.min(dampT * 1.2, ringSec)) + 0.05) * sr), 10 * sr);
    const out = new Float32Array(total), kDamp = Number.isFinite(dampT) ? Math.exp(-6.9 / (dampT * sr)) : 1;
    let a1 = 0;
    for (let k = 1; k <= 48; k++) {
      const fk = k * f0 * Math.sqrt(1 + B * k * k);
      if (fk > sr * 0.42) break;
      const a = Math.pow(k, -0.9) * Math.exp(-fk / fh);
      if (k === 1) a1 = a;
      if (a < 1e-4 * a1) continue;
      const tau = tau0 / (1 + 0.00035 * fk + 0.0000002 * fk * fk);
      const n = Math.min(total, Math.ceil(Math.min(9.2 * tau, 10) * sr) + off);
      for (let s = 0; s < nStr; s++) {
        const cents = nStr === 1 ? 0 : (s - (nStr - 1) / 2) * 0.9 + (rng() - 0.5) * 0.3;
        const w = TAU * fk * Math.pow(2, cents / 1200) / sr, c = Math.cos(w), sn = Math.sin(w);
        const kd = Math.exp(-1 / (tau * sr));
        let re = 1, im = 0, env = a / nStr;
        for (let i = 0; i < n; i++) {
          out[i] += env * im;
          const r2 = re * c - im * sn; im = re * sn + im * c; re = r2;
          env *= i < off ? kd : kd * kDamp;
          if (env < 3e-5 * a1) break;
        }
      }
    }
    // a pancada do martelo: um estalo curto e escuro
    const thump = new SVF(sr);
    thump.set(400 + 2500 * vel, 0);
    for (let i = 0; i < Math.min(total, Math.floor(0.012 * sr)); i++) out[i] += thump.run((rng() * 2 - 1) * Math.exp(-i / (0.0025 * sr))) * 0.15 * vel * a1;
    const fade = Math.min(total, Math.floor(0.02 * sr));
    for (let i = 0; i < fade; i++) out[total - 1 - i] *= i / fade;
    return out;
  };
  // cada corda: o tempo de queda na nota ref (no grave, mais), o dedo (bright), onde a corda é tocada (pick), o corpo
  // (a escala das ressonâncias do corpo do violino; o banjo é uma pele, mais aguda), as cordas em par (courses:
  // quantas e quantos centésimos de diferença: o bandolim e o oud), o captador da guitarra (onde ele fica, na
  // corda) e o tempo que a corda leva para parar quando o dedo abafa (stop)
  const PLUCKED = {
    guitar: { decay: 3.5, ref: 110, bright: 0.62, pick: 0.12, pickup: 0.11, stop: 0.06 },
    nylon: { decay: 3, ref: 110, bright: 0.36, pick: 0.2, body: 0.4, stop: 0.25 },
    steel: { decay: 3.5, ref: 110, bright: 0.6, pick: 0.15, body: 0.43, stop: 0.25 },
    cavaco: { decay: 1.6, ref: 330, bright: 0.66, pick: 0.13, body: 0.75, stop: 0.12 },
    banjo: { decay: 0.9, ref: 196, bright: 0.78, pick: 0.1, body: 1.5, stop: 0.08 },
    mandolin: { decay: 1.4, ref: 330, bright: 0.66, pick: 0.12, body: 0.85, courses: [2, 4], stop: 0.12 },
    sitar: { decay: 4, ref: 220, bright: 0.75, pick: 0.08, body: 0.5, buzz: 0.5, stop: 0.8 },
    koto: { decay: 2.4, ref: 220, bright: 0.7, pick: 0.15, body: 0.3, stop: 0.4 },
    // (a pele do banjo num corpo maior; o zumbido só no grave e a batida da palheta: shamisenVoice, abaixo)
    shamisen: { decay: 0.9, ref: 196, bright: 0.8, pick: 0.08, body: 1.25, buzz: 0.35, stop: 0.07 },
    // a biwa: a corda grossa, o zumbido em todas as notas e a palheta que bate na madeira (shamisenVoice também)
    biwa: { decay: 1.8, ref: 110, bright: 0.72, pick: 0.07, body: 0.6, buzz: 0.6, stop: 0.12 },
    oud: { decay: 1.7, ref: 110, bright: 0.42, pick: 0.16, body: 0.36, courses: [2, 3], stop: 0.2 },
    // os teclados de corda beliscada e de captador (etapa 8): o cravo (a pena belisca duas cordas, brilhante, e o
    // abafador para a corda quando a tecla sobe) e o clavinete (a corda batida perto do captador: curto e anasalado)
    harpsichord: { decay: 3, ref: 220, bright: 0.9, pick: 0.07, body: 0.6, courses: [2, 3], stop: 0.06 },
    clavinet: { decay: 1.5, ref: 220, bright: 0.85, pick: 0.06, pickup: 0.09, stop: 0.03 },
  };
  const plucked = (type) => (o, ev, sr, rng) => {
    const S = PLUCKED[type], f = mtof(ev.midi), mute = ev.art === 'mute';
    // o abafado com a palma (art=mute): a corda para logo e fica escura
    const t60 = mute ? 0.16 * Math.pow(110 / f, 0.2) : Math.max(0.1, o.decay ?? S.decay) * Math.pow(S.ref / f, 0.35);
    const bright = Math.max(0, Math.min(1, (o.bright ?? S.bright) - (mute ? 0.3 : 0))), buzz = o.buzz ?? S.buzz ?? 0;
    const stopN = Math.floor(Math.max(0.02, ev.durSec) * sr), stop = mute ? 0.04 : S.stop;
    const total = Math.min(Math.ceil((Math.min(t60, ev.durSec + stop) + 0.08) * sr), 12 * sr);
    const bend = ev.path ? F.lang.bendCurve(ev, ev.durSec) : null, minF = bend ? mtof(Math.min(ev.midi, ...ev.path)) : f;
    const [nc, cents] = S.courses || [1, 0], out = new Float32Array(total);
    for (let c = 0; c < nc; c++) {
      const k = nc > 1 ? Math.pow(2, ((c / (nc - 1)) - 0.5) * cents / 1200) : 1;
      const x = kstring(f * k, sr, rng, { t60, bright, vel: Math.max(0.05, ev.vel), pick: S.pick, total, bend, minF: minF * k * 0.98, stopN, stopT60: stop });
      for (let i = 0; i < total; i++) out[i] += x[i] / nc;
    }
    if (buzz > 0) bridge(out, sr, Math.min(1, buzz));
    // o captador da guitarra, perto da ponte: um pente que tira os harmônicos do lugar dele
    if (S.pickup) {
      const P = Math.max(1, Math.round(S.pickup * sr / f));
      for (let i = total - 1; i >= P; i--) out[i] -= 0.6 * out[i - P];
    }
    if (S.body) {
      const body = bodyFilter(sr, S.body, mute);
      for (let i = 0; i < total; i++) out[i] = body(out[i]);
    }
    // o fim: sem estalo
    const fade = Math.min(total, Math.floor(0.01 * sr));
    for (let i = 0; i < fade; i++) out[total - 1 - i] *= i / fade;
    return out;
  };
  // O shamisen (o plano o-shamisen): a corda de sempre, mais três coisas dele.
  // O zumbido (o sawari, buzz=): inteiro na corda grave (até o fá 3), sumindo até o dó 5.
  // A batida do bachi (tone=): a palheta acerta a pele junto com a corda. A altura é a da pele, sempre a mesma, e a
  // batida cresce mais depressa que a força: a nota fraca quase não tem, a forte estala.
  // A nota ligada (art=legato) é da mão esquerda, que puxa a corda ou bate nela: sem a palheta, mais macia e mais baixa
  const DO_SKIN = [[1, 1, 1], [1.58, 0.7, 0.7], [2, 0.45, 0.5], [2.24, 0.4, 0.45], [2.55, 0.3, 0.35], [2.92, 0.2, 0.25]];
  // (a biwa: a mesma palheta, na madeira do tampo, mais grave e mais curta; e o zumbido em todas as cordas)
  const BACHI = { shamisen: { parts: DO_SKIN, f: 310, t60: 0.11, low: true }, biwa: { parts: [[1, 1, 1], [2.1, 0.6, 0.6], [3.4, 0.4, 0.4], [5.2, 0.25, 0.3]], f: 185, t60: 0.08 } };
  function bachi(type, tone, sr, rng) {
    const B = BACHI[type], ms = modes(B.parts, B.f, sr, B.t60), lp = new SVF(sr), total = Math.floor(0.13 * sr), out = new Float32Array(total), fade = Math.floor(0.02 * sr);
    lp.set(2200 + 3000 * tone, 0.1);
    // (os modos começam desencontrados, para a batida não fazer um pico só)
    ms.forEach((m, i) => { m.x = Math.cos(i * 2.3); m.y = Math.sin(i * 2.3); });
    for (let n = 0; n < total; n++) {
      let v = 0;
      for (const m of ms) { const x = (m.x * m.c - m.y * m.s) * m.k; m.y = (m.x * m.s + m.y * m.c) * m.k; m.x = x; v += m.y * m.g; }
      v = (v * 0.4 + lp.run(rng() * 2 - 1) * 0.9 * Math.exp(-n / (0.005 * sr))) * (n < 16 ? n / 16 : 1);
      out[n] = n > total - fade ? v * (total - n) / fade : v;
    }
    return out;
  }
  function shamisenVoice(type) {
    const string = plucked(type);
    const level = (x, sr) => Math.pow(10, (BODY_REF - kRms(x, 0, Math.min(x.length, Math.floor(0.25 * sr)))) / 20);
    let HIT = null;
    return (o, ev, sr, rng, L, R, at) => {
      const left = !!ev.slur, low = BACHI[type].low ? Math.max(0, Math.min(1, (72 - ev.midi) / 19)) : 1;
      const S = PLUCKED[type], so = Object.assign({}, o, { buzz: (o.buzz ?? S.buzz) * low });
      if (left) so.bright = Math.max(0, (o.bright ?? S.bright) - 0.25);
      const x = string(so, ev, sr, rng), g = GAIN[type] * Math.pow(ev.vel, 1.2), gs = g * level(x, sr) * (left ? 0.7 : 1);
      for (let i = 0; i < x.length; i++) { const v = x[i] * gs; add(L, at + i, v); add(R, at + i, v); }
      const tone = Math.max(0, Math.min(1, o.tone ?? 0.5));
      if (left || !(tone > 0)) return;
      // (a batida é medida uma vez, sozinha, com o sorteio fixo; com tone=0.5, na nota forte, fica uns 5 dB abaixo da corda)
      if (!HIT || HIT.sr !== sr) HIT = { sr, g: level(bachi(type, 0.5, sr, F.lang.mulberry32(1)), sr) };
      const b = bachi(type, tone, sr, rng), gb = g * HIT.g * 1.1 * tone * Math.pow(ev.vel, 1.3) * (ev.art === 'mute' ? 0.3 : 1);
      for (let i = 0; i < b.length; i++) { const v = b[i] * gb; add(L, at + i, v); add(R, at + i, v); }
    };
  }
  // O amplificador da guitarra: o canal inteiro passa por ele (o acorde distorce junto, como no amplificador de
  // verdade). O drive= é o ganho de entrada: 0 é limpo, 3 já suja, 8 é o metal. A curva achata o pico (um lado um
  // pouco mais que o outro), o médio-agudo distorce mais, e a caixa do alto-falante corta o grave e o agudo (o que
  // faz a distorção soar guitarra, e não chiado). O volume fica parecido com qualquer drive= (medido: ampLevel)
  // drives: [amostra, drive] na ordem (o drive= de cada nota, que uma seção pode mudar)
  const AMP_IN = 1 / (0.3 * 1.3); // o canal na escala da distorção (a nota de pico vai perto de 1)
  // (o volume que a distorção tira: medido de 0 a 10, a menos de 1 dB do limpo)
  function ampMakeup(drive) { const g = Math.pow(10, drive * 0.28); return Math.sqrt(1 + 0.072 * 0.072 * g * g); }
  function guitarAmp(L, R, sr, drives) {
    const st = [L, R].map(() => ({ pre: new SVF(sr), hp: new SVF(sr), pk: new SVF(sr), lp1: new SVF(sr), lp2: new SVF(sr) }));
    for (const s of st) { s.pre.set(700, 0.1); s.hp.set(90, 0); s.pk.set(1900, 0.55); s.lp1.set(4800, 0.2); s.lp2.set(5200, 0.1); }
    let di = 0, drive = drives.length ? drives[0][1] : 0;
    const n = L.length;
    for (let i = 0; i < n; i++) {
      while (di < drives.length && drives[di][0] <= i) drive = drives[di++][1];
      const g = Math.pow(10, drive * 0.28), tb = Math.tanh(0.15), norm = 1 / (g * (1 - tb * tb)), mk = ampMakeup(drive);
      for (let c = 0; c < 2; c++) {
        const s = st[c], buf = c ? R : L;
        let x = buf[i] * AMP_IN * 0.5;
        if (drive > 0) {
          s.pre.run(x); x += s.pre.high * (drive / 10) * 1.5;
          x = (Math.tanh(g * x + 0.15) - tb) * norm;
        }
        s.hp.run(x); x = s.hp.high;
        s.pk.run(x); x += s.pk.band * 0.6;
        x = s.lp2.run(s.lp1.run(x));
        buf[i] = x * mk * 2 / AMP_IN;
      }
    }
  }

  const VOICES = { pluck, bell, pad, bass, kick, snare, clap, hat, tom, cymbal, shaker, perc, riser, bassdrum, cymbals, triangle,
    synth: synthVoice('synth'), lead: synthVoice('lead'), strings: synthVoice('strings'), chip: synthVoice('chip'),
    supersaw: synthVoice('supersaw'), wobble: synthVoice('wobble'), reese: synthVoice('reese'), acid: synthVoice('acid'), sub: synthVoice('sub'),
    fm: fmVoice('fm'), keys: fmVoice('keys'), organ: fmVoice('organ') };
  for (const t of ['violin', 'viola', 'cello', 'contrabass', 'violins', 'violas', 'cellos', 'basses', 'kokyu']) VOICES[t] = bowed(t);
  for (const t of ['piccolo', 'flute', 'oboe', 'clarinet', 'bassoon', 'horn', 'horns', 'trumpet', 'trumpets', 'trombone', 'trombones', 'tuba',
    'sax', 'accordion', 'bandoneon', 'harmonica', 'bagpipe', 'panflute', 'shakuhachi', 'shinobue', 'nohkan', 'hichiriki', 'sho']) VOICES[t] = windVoice(t);
  VOICES.vox = voxVoice;
  VOICES.timpani = hitVoice('timpani', timpaniCore);
  VOICES.harp = hitVoice('harp', harpCore, true);
  for (const t of ['celesta', 'glockenspiel', 'chimes']) VOICES[t] = hitVoice(t, malletCore(t));
  for (const t in SKIN) VOICES[t] = skinVoice(t);
  for (const t in PLUCKED) VOICES[t] = hitVoice(t, plucked(t), true);
  for (const t in BACHI) VOICES[t] = shamisenVoice(t);
  for (const t of ['kalimba', 'marimba', 'xylophone', 'vibraphone', 'gamelan', 'gong', 'rin']) VOICES[t] = hitVoice(t, malletCore(t));
  VOICES.piano = hitVoice('piano', pianoCore);

  // ---------- os efeitos (sfx): ondas simples, a altura e o filtro indo de um valor a outro ----------
  // e: { waves, pitch:[de, para] (Hz), time, attack, cut:[de, para] ou null, res, duty }. rng: o sorteio do ruído.
  // Devolve o som (mono), de amplitude perto de 1, que js/efeitos.js leva ao volume certo.
  function sfxSound(e, sr, rng) {
    const n = Math.max(2, Math.round(e.time * sr));
    const out = new Float32Array(n);
    const atk = Math.max(1, Math.round(e.attack * sr));
    const [p0, p1] = e.pitch, cut = e.cut;
    const svf = cut ? new SVF(sr) : null;
    let ph = 0, nPh = 0, nV = rng() * 2 - 1;
    for (let i = 0; i < n; i++) {
      const x = i / n;
      const f = p0 * Math.pow(p1 / p0, x); // a altura vai de p0 a p1 por igual, nota a nota
      const dt = Math.min(0.45, f / sr);
      let v = 0;
      for (const w of e.waves) {
        if (w === 'square') {
          const d = e.duty;
          v += (ph < d ? 1 : -1) + blep(ph, dt) - blep((ph - d + 1) % 1, dt);
        } else if (w === 'saw') v += 2 * ph - 1 - blep(ph, dt);
        else if (w === 'sine') v += Math.sin(TAU * ph);
        else if (w === 'triangle') v += 4 * Math.abs(ph - 0.5) - 1;
        else v += nV; // noise: um valor sorteado, trocado 16 vezes por volta (a altura muda a cor do ruído)
      }
      v /= e.waves.length;
      ph += dt; if (ph >= 1) ph -= 1;
      nPh += Math.min(1, f * 16 / sr);
      if (nPh >= 1) { nPh -= 1; nV = rng() * 2 - 1; }
      if (svf) {
        if ((i & 15) === 0) svf.set(cut[0] * Math.pow(cut[1] / cut[0], x), e.res);
        v = svf.run(v);
      }
      // a entrada e o fim: sobe em attack= e desce até o silêncio no fim do time=
      const env = i < atk ? i / atk : Math.pow(1 - (i - atk) / Math.max(1, n - atk), 2);
      out[i] = v * env;
    }
    return out;
  }

  // ev.o: as opções do timbre que a seção da nota muda (por cima das do inst)
  // o drive= (a saturação) e o crush= (menos bits) de qualquer timbre, nota a nota: o som da nota é medido pelo
  // volume do timbre (GAIN), então o efeito soa igual com qualquer vol=. O bass tem o drive= dele, dentro da voz
  function shapeOf(type, o) {
    const drive = type === 'bass' || type === 'guitar' ? 0 : o.drive || 0, bits = o.crush || 0;
    if (!(drive > 0) && !(bits >= 2)) return null;
    const G = GAIN[type] || 0.3, td = drive > 0 ? Math.tanh(drive) : 1, q = bits >= 2 ? Math.pow(2, Math.min(16, bits) - 1) : 0;
    return (v) => {
      let x = v / G;
      if (drive > 0) x = Math.tanh(drive * x) / td;
      if (q) x = Math.round(x * q) / q;
      return x * G;
    };
  }
  function playNote(inst, ev, sr, rng, L, R, at) {
    const o = ev.o ? Object.assign({}, inst.opts, ev.o) : inst.opts;
    shape = shapeOf(inst.type, o);
    try { VOICES[inst.type](o, ev, sr, rng, L, R, at); } finally { shape = null; }
  }

  F.synth = { playNote, guitarAmp, PLUCKED, SVF, GAIN, PRESETS, sfxSound, param, blep };
})(globalThis.Ferret = globalThis.Ferret || {});
