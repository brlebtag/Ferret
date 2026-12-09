/* Ferret — a página: o código, o botão de tocar, os avisos (clicáveis) e onde a música está enquanto toca.
   O som é calculado pelos mesmos módulos da linha de comando, numa thread separada (js/worker.js); o Web Audio
   só toca o resultado. Aberta direto do disco, o navegador pode não deixar criar a thread: aí calcula aqui mesmo. */
(function (F) {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const code = $('code'), exSel = $('exSel'), playBtn = $('play'), stopBtn = $('stop'), loopMode = $('loopMode');
  const posEl = $('pos'), statusEl = $('status'), msgs = $('msgs'), dl = $('dl'), dlLoop = $('dlLoop');
  const KEY = 'ferret.code', KEY_EX = 'ferret.example';
  const me = document.querySelector('script[src*="app.js"]');
  const VERSION = ((me && me.src.match(/\?v=([\d.]+)/)) || [])[1] || '';
  $('ver').textContent = VERSION;

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* sem onde guardar: tudo bem */ } },
  };
  const fmt = (v, d = 1) => v.toFixed(d).replace('.', ',').replace('-', '−');
  const clock = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0').replace('.', ',')}`;

  // ---------- os exemplos e o código guardado ----------
  for (const ex of F.examples) {
    const o = document.createElement('option');
    o.value = ex.name; o.textContent = ex.title;
    exSel.appendChild(o);
  }
  let current = store.get(KEY_EX) || F.examples[0].name;
  const saved = store.get(KEY);
  if (saved && saved.trim()) code.value = saved;
  else {
    const ex = F.examples.find((e) => e.name === current) || F.examples[0];
    code.value = ex.text; current = ex.name;
  }
  if (F.examples.some((e) => e.name === current)) exSel.value = current;

  exSel.addEventListener('change', () => {
    const ex = F.examples.find((e) => e.name === exSel.value);
    const untouched = F.examples.some((e) => e.text === code.value);
    if (!untouched && code.value.trim() && !confirm('Trocar o código pelo exemplo? O que você escreveu aqui some.')) {
      exSel.value = F.examples.some((e) => e.name === current) ? current : F.examples[0].name;
      return;
    }
    stopAudio();
    code.value = ex.text; current = ex.name;
    store.set(KEY, code.value); store.set(KEY_EX, current);
    markStale();
    msgs.textContent = '';
    status('Aperte Ctrl+Enter para ouvir.');
  });

  let saveTimer = 0;
  code.addEventListener('input', () => {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => store.set(KEY, code.value), 300);
    markStale();
  });

  // o recuo conta na linguagem (as linhas de um pattern e de uma section): Tab põe dois espaços
  code.addEventListener('keydown', (e) => {
    if (e.key === 'Tab' && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey) {
      e.preventDefault();
      if (!document.execCommand || !document.execCommand('insertText', false, '  ')) code.setRangeText('  ', code.selectionStart, code.selectionEnd, 'end');
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); play(); }
    else if (e.key === 'Escape') stopAudio();
  });

  // ---------- calcular: na thread separada, ou aqui ----------
  let worker, nextId = 1;
  const pending = new Map();
  function runHere(text, file) {
    try { return F.job.run(text, file); } catch (e) {
      return { ok: false, error: { message: `erro dentro do Ferret: ${e.message}`, line: 0, col: 0 }, warnings: [] };
    }
  }
  function getWorker() {
    if (worker !== undefined) return worker;
    try {
      worker = new Worker(`js/worker.js${VERSION ? `?v=${VERSION}` : ''}`);
      worker.onmessage = (ev) => {
        const job = pending.get(ev.data.id);
        pending.delete(ev.data.id);
        if (job) job.resolve(ev.data);
      };
      worker.onerror = (ev) => {
        // a thread não carregou (página aberta do disco): os trabalhos que esperavam são feitos aqui
        ev.preventDefault();
        worker = null;
        for (const [id, job] of pending) { pending.delete(id); job.resolve(runHere(job.text, job.file)); }
      };
    } catch (e) { worker = null; }
    return worker;
  }
  function compute(text, file) {
    return new Promise((resolve) => {
      const w = getWorker();
      if (w) {
        const id = nextId++;
        pending.set(id, { text, file, resolve });
        w.postMessage({ id, text, file });
      } else setTimeout(() => resolve(runHere(text, file)), 30); // deixa o "Calculando…" aparecer antes
    });
  }

  // ---------- tocar ----------
  let result = null, resultText = null, busy = false;
  let ctx = null, src = null, startedAt = 0, playingLoop = false, raf = 0;
  const buffers = new WeakMap();

  function status(text, cls = '') { statusEl.textContent = text; statusEl.className = 'status ' + cls; }
  function markStale() {
    const fresh = result && resultText === code.value;
    dl.disabled = !fresh;
    dlLoop.disabled = !fresh || !result.loop;
    if (result && !fresh && !busy) status('O código mudou: Ctrl+Enter toca a versão nova.');
  }
  function summary(r) {
    let s = `Calculado em ${fmt(r.seconds)} s · ${fmt(r.songSec)} s de música + ${fmt(r.tailSec)} s de cauda · ${fmt(r.master.lufs)} LUFS · pico ${fmt(r.master.peak)} dBFS`;
    if (r.loop) s += ` · loop de ${fmt(r.loop.loopSec)} s, ${r.loop.seamOk ? 'sem estalo na emenda' : 'pode estalar na emenda'}`;
    return s;
  }

  async function play() {
    const text = code.value;
    if (!result || resultText !== text) {
      if (busy) return;
      busy = true; playBtn.disabled = true;
      status('Calculando o som…', 'busy');
      const r = await compute(text, `${current}.ferret`);
      busy = false; playBtn.disabled = false;
      showMessages(r);
      if (!r.ok) { result = null; resultText = null; markStale(); status('Não deu para tocar: corrija o erro (clique nele para ir à linha).'); return; }
      result = r; resultText = text;
      markStale();
      status(summary(r));
      if (code.value !== text) markStale();
    }
    startAudio();
  }

  function audioBuffer(L, R) {
    if (buffers.has(L)) return buffers.get(L);
    const b = ctx.createBuffer(2, L.length, result.sr);
    b.copyToChannel(L, 0); b.copyToChannel(R, 1);
    buffers.set(L, b);
    return b;
  }

  function startAudio() {
    stopAudio();
    if (!ctx) {
      try { ctx = new AudioContext({ sampleRate: result.sr }); } catch (e) { ctx = new AudioContext(); }
    }
    if (ctx.state === 'suspended') ctx.resume();
    const useLoop = loopMode.checked && !!result.loop;
    if (loopMode.checked && !result.loop) status(summary(result) + ' · este arrange não tem loop=, então toca a música inteira');
    const s = ctx.createBufferSource();
    s.buffer = useLoop ? audioBuffer(result.loop.L, result.loop.R) : audioBuffer(result.L, result.R);
    s.loop = useLoop;
    s.connect(ctx.destination);
    s.onended = () => { if (src === s) stopAudio(); };
    startedAt = ctx.currentTime + 0.05;
    s.start(startedAt);
    src = s; playingLoop = useLoop;
    stopBtn.disabled = false;
    cancelAnimationFrame(raf);
    tick();
  }

  function stopAudio() {
    if (src) {
      const s = src;
      src = null;
      s.onended = null;
      try { s.stop(); } catch (e) { /* já tinha parado */ }
      s.disconnect();
    }
    cancelAnimationFrame(raf);
    stopBtn.disabled = true;
    posEl.textContent = '—';
  }

  // onde a música está: compasso, seção, acorde e o tempo
  function tick() {
    if (!src || !result) return;
    const el = Math.max(0, ctx.currentTime - startedAt);
    const t = playingLoop ? result.loop.startSec + (el % result.loop.loopSec) : el;
    const barSec = result.barWn * 240 / result.tempo;
    if (t >= result.songSec) posEl.textContent = `cauda · ${clock(t)}`;
    else {
      const i = Math.min(result.bars.length - 1, Math.floor(t / barSec));
      const b = result.bars[i];
      posEl.textContent = `compasso ${i + 1} de ${result.bars.length} · ${b.section}${b.chord ? ` · ${b.chord}` : ''} · ${clock(t)}${playingLoop ? ' · em loop' : ''}`;
    }
    raf = requestAnimationFrame(tick);
  }

  // ---------- os avisos e erros: clicar leva à linha ----------
  function showMessages(r) {
    msgs.textContent = '';
    const items = r.warnings.map((w) => ({ cls: 'warn', text: w.message, line: w.line, col: w.col }));
    if (!r.ok) items.push({ cls: 'err', text: r.error.message, line: r.error.line, col: r.error.col });
    if (r.ok && !items.length) items.push({ cls: 'ok', text: 'Nenhum aviso.' });
    for (const it of items) {
      const li = document.createElement('li');
      li.className = it.cls; li.textContent = it.text;
      if (it.line) { li.title = 'Ir para a linha'; li.addEventListener('click', () => goTo(it.line, it.col)); }
      msgs.appendChild(li);
    }
  }
  function goTo(line, col) {
    const lines = code.value.split('\n');
    let pos = 0;
    for (let i = 0; i < line - 1 && i < lines.length; i++) pos += lines[i].length + 1;
    const end = pos + (lines[line - 1] || '').length;
    code.focus();
    code.setSelectionRange(Math.min(end, pos + Math.max(0, (col || 1) - 1)), end);
    const lh = parseFloat(getComputedStyle(code).lineHeight) || 21;
    code.scrollTop = Math.max(0, (line - 5) * lh);
  }

  // ---------- baixar ----------
  function download(L, R, name) {
    const blob = new Blob([F.fx.encodeWav(L, R, result.sr)], { type: 'audio/wav' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  }
  dl.addEventListener('click', () => { if (result) download(result.L, result.R, `${current}.wav`); });
  dlLoop.addEventListener('click', () => { if (result && result.loop) download(result.loop.L, result.loop.R, `${current}_loop.wav`); });

  playBtn.addEventListener('click', play);
  stopBtn.addEventListener('click', stopAudio);
  loopMode.addEventListener('change', () => { if (src) startAudio(); });

  F.app = { play, stopAudio, goTo, get result() { return result; } };
})(globalThis.Ferret = globalThis.Ferret || {});
