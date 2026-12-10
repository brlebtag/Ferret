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
  // perto de −18 LUFS com vol=0 (o chimbal fica uns 6 dB abaixo, que é onde ele mora numa mistura)
  const GAIN = { pluck: 0.5, bell: 0.3, pad: 0.2, bass: 0.26, kick: 0.53, snare: 0.63, clap: 0.95, hat: 0.8 };

  const add = (buf, i, v) => { if (i >= 0 && i < buf.length) buf[i] += v; };

  // uma opção que pode andar dentro da nota (cut=400>4000 numa seção): devolve o valor em t segundos depois do
  // começo da nota. Sem curva, é o número de sempre
  function param(o, ev, k, def) {
    const v = o[k] ?? def, r = ev.rs && ev.rs[k];
    if (!r) return () => v;
    const [a, b, s0, s1, exp] = r;
    return (t) => {
      const x = Math.max(0, Math.min(1, (t - s0) / (s1 - s0)));
      return exp ? a * Math.pow(b / a, x) : a + (b - a) * x;
    };
  }

  // ---------- dedilhado: corda de Karplus-Strong ----------
  function pluck(o, ev, sr, rng, L, R, at) {
    const f = mtof(ev.midi);
    const period = sr / f;
    const N = Math.floor(period - 0.6);
    const frac = period - 0.5 - N;
    const C = (1 - frac) / (1 + frac); // passa-tudo para afinar o pedaço de amostra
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
    const amp = GAIN.pluck * Math.pow(ev.vel, 1.3) / (peak || 1);
    const total = Math.min(Math.ceil((t60 + 0.05) * sr), 10 * sr);
    const M = N + 2, line = new Float64Array(M);
    let w = 0, apX = 0, apY = 0, dc = 0, dcY = 0;
    const fade = Math.floor(0.02 * sr);
    for (let n = 0; n < total; n++) {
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
    const f = mtof(ev.midi);
    const V = Math.max(1, Math.round(o.voices ?? 5)), det = o.detune ?? 12, width = o.width ?? 0.8;
    const attack = o.attack ?? 0.6, release = o.release ?? 1.2, cutF = param(o, ev, 'cut', 1800), resF = param(o, ev, 'res', 0.1);
    const noteN = Math.floor(ev.durSec * sr), relN = Math.ceil(release * sr), total = noteN + relN;
    const voices = [];
    for (let v = 0; v < V; v++) {
      const spread = V > 1 ? (v / (V - 1)) * 2 - 1 : 0;
      const cents = spread * det + (rng() - 0.5) * det * 0.15;
      const pan = spread * width;
      voices.push({ dt: f * Math.pow(2, cents / 1200) / sr, ph: rng(), gl: Math.cos((pan + 1) * Math.PI / 4), gr: Math.sin((pan + 1) * Math.PI / 4) });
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
    const dt = f / sr, flt = new SVF(sr), relK = Math.pow(10, -3 / (release * sr));
    let ph = rng(), sph = 0, env = 0;
    const amp = GAIN.bass * Math.pow(ev.vel, 1.1), td = Math.tanh(drive);
    for (let n = 0; n < total; n++) {
      const t = n / sr;
      if ((n & 15) === 0) flt.set(cutF(t) * (1 + envAmt * Math.exp(-t / 0.09)), resF(t));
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

  const VOICES = { pluck, bell, pad, bass, kick, snare, clap, hat };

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
  function playNote(inst, ev, sr, rng, L, R, at) {
    VOICES[inst.type](ev.o ? Object.assign({}, inst.opts, ev.o) : inst.opts, ev, sr, rng, L, R, at);
  }

  F.synth = { playNote, SVF, GAIN, sfxSound, param, blep };
})(globalThis.Ferret = globalThis.Ferret || {});
