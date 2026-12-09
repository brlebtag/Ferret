/* Ferret — a página: o código (com os números de linha), tocar e parar, os avisos (clicáveis), a folha de
   conferência (clicar num compasso toca dali; arrastar repete um trecho; clicar numa nota leva à linha) e mudo
   e solo. O som é calculado pelos mesmos módulos da linha de comando, numa thread separada (js/worker.js, que
   usa js/job.js), em partes: o som primeiro, depois o loop, depois a folha. O Web Audio só toca o resultado.
   Aberta direto do disco, o navegador pode não deixar criar a thread: aí o mesmo trabalho roda aqui. */
(function (F) {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const code = $('code'), gutter = $('gutter'), exSel = $('exSel'), playBtn = $('play'), stopBtn = $('stop'), loopMode = $('loopMode');
  const posEl = $('pos'), pickEl = $('pick'), pickText = $('pickText'), statusEl = $('status'), msgs = $('msgs'), dl = $('dl'), dlLoop = $('dlLoop');
  const sheetBox = $('sheetBox'), sheetWrap = $('sheetWrap'), canvas = $('sheet'), headEl = $('head'), selEl = $('sel');
  const mixEl = $('mix'), emptyEl = $('sheetEmpty'), splitEl = $('split');
  const KEY = 'ferret.code', KEY_EX = 'ferret.example', KEY_H = 'ferret.sheetH';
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
    result = null; resultText = null; pick = null; sheet = null;
    listen.muted.clear(); listen.solo.clear();
    marks.clear();
    buildGutter(true);
    showSheet();
    drawChips();
    showPick();
    markStale();
    msgs.textContent = '';
    status('Aperte Ctrl+Enter para ouvir.');
  });

  let saveTimer = 0;
  code.addEventListener('input', () => {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => store.set(KEY, code.value), 300);
    buildGutter();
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

  // ---------- os números de linha: os avisos marcados, e as linhas que soam agora ----------
  let gutterN = 0;
  const marks = new Map(); // linha -> 'warn' | 'err'
  let lit = new Set();
  function buildGutter(force = false) {
    const n = code.value.split('\n').length;
    if (n === gutterN && !force) return;
    if (n !== gutterN) marks.clear(); // as linhas andaram: as marcas antigas não valem mais
    gutterN = n;
    const frag = document.createDocumentFragment();
    for (let i = 1; i <= n; i++) {
      const d = document.createElement('div');
      d.textContent = i;
      if (marks.has(i)) d.className = marks.get(i);
      frag.appendChild(d);
    }
    gutter.textContent = '';
    gutter.appendChild(frag);
    lit = new Set();
    gutter.scrollTop = code.scrollTop;
  }
  const gLine = (n) => gutter.children[n - 1] || null;
  function setMarks(items) {
    for (const [l] of marks) { const d = gLine(l); if (d) d.classList.remove('warn', 'err'); }
    marks.clear();
    for (const it of items) {
      if (!it.line || it.cls === 'ok' || it.cls === 'wait') continue;
      if (marks.get(it.line) !== 'err') marks.set(it.line, it.cls);
    }
    for (const [l, c] of marks) { const d = gLine(l); if (d) { d.classList.remove('warn', 'err'); d.classList.add(c); } }
  }
  function lightLines(lines) {
    for (const l of lit) if (!lines.has(l)) { const d = gLine(l); if (d) d.classList.remove('live'); }
    for (const l of lines) if (!lit.has(l)) { const d = gLine(l); if (d) d.classList.add('live'); }
    lit = lines;
  }
  code.addEventListener('scroll', () => { gutter.scrollTop = code.scrollTop; });

  // ---------- calcular: na thread separada, ou aqui ----------
  let worker, local = null, nextId = 0, reqId = 0, lastRun = null, waiting = null;
  function localEngine() {
    if (!local) local = F.job.engine((m) => setTimeout(() => onMsg(m), 0));
    return local;
  }
  function getWorker() {
    if (worker !== undefined) return worker;
    try {
      worker = new Worker(`js/worker.js${VERSION ? `?v=${VERSION}` : ''}`);
      worker.onmessage = (ev) => onMsg(ev.data);
      worker.onerror = (ev) => {
        // a thread não carregou (página aberta do disco): o último pedido é feito aqui
        ev.preventDefault();
        worker = null;
        if (lastRun && lastRun.id === reqId) setTimeout(() => localEngine().handle(lastRun), 30);
      };
    } catch (e) { worker = null; }
    return worker;
  }
  function send(m) {
    if (m.type === 'run') lastRun = m;
    const w = getWorker();
    if (w) w.postMessage(m);
    else setTimeout(() => localEngine().handle(m), 30); // deixa o "Calculando…" aparecer antes
  }

  // ---------- o resultado, em partes ----------
  let result = null, resultText = null, busy = false, sheet = null, waitLoop = false;
  function onMsg(m) {
    if (m.id !== reqId) return; // de uma versão velha
    if (m.type === 'erro') onError(m);
    else if (m.type === 'som') onSound(m);
    else if (m.type === 'loop') onLoop(m);
    else if (m.type === 'folha') onSheet(m);
    else if (m.type === 'mudo') onMute(m);
    else if (m.type === 'mudoLoop') onMuteLoop(m);
  }

  function onError(m) {
    if (m.stage && result && result.id === m.id) { // a música já tocou; só uma parte falhou
      const li = document.createElement('li');
      li.className = 'err'; li.textContent = m.error.message;
      msgs.appendChild(li);
      return;
    }
    result = null; resultText = null;
    showMessages(m.warnings.map(warnItem).concat([{ cls: 'err', text: m.error.message, line: m.error.line, col: m.error.col }]));
    markStale();
    status('Não deu para tocar: corrija o erro (clique nele para ir à linha).');
    sheetBox.classList.remove('stale');
    if (waiting) { const w = waiting; waiting = null; w(false); }
  }

  function onSound(m) {
    const text = lastRun && lastRun.id === m.id ? lastRun.text : code.value;
    const events = m.events.slice().sort((a, b) => a.t - b.t);
    result = Object.assign({}, m, { events, full: { L: m.L, R: m.R }, loop: null, sheetReady: false, warnings: m.warnings });
    resultText = text;
    showMessages(m.warnings.map(warnItem).concat([{ cls: 'wait', text: 'Os avisos do som chegam com a folha…' }]));
    drawChips();
    markStale();
    status(summary(), 'busy');
    if (pick && pick.from !== undefined && pick.from >= m.bars.length) pick = null;
    if (pick && pick.a !== undefined && pick.b >= m.bars.length) pick = null;
    showPick();
    if (waiting) { const w = waiting; waiting = null; w(true); }
  }

  function onLoop(m) {
    if (!result) return;
    result.loop = { L: m.L, R: m.R, heard: m.heard, loopSec: m.loopSec, startSec: m.startSec, seamOk: m.seamOk };
    markStale();
    status(summary(), result.sheetReady ? '' : 'busy');
    if (waitLoop) { waitLoop = false; startAudio(); }
  }

  function onSheet(m) {
    if (!result) return;
    result.sheetReady = true;
    result.stemLufs = m.stemLufs;
    result.warnings = m.warnings;
    sheet = { layout: m.layout, bars: result.bars, barWn: result.barWn };
    canvas.width = m.sheet.w; canvas.height = m.sheet.h;
    canvas.getContext('2d').putImageData(new ImageData(m.sheet.data, m.sheet.w, m.sheet.h), 0, 0);
    showSheet();
    const items = m.warnings.map(warnItem);
    showMessages(items.length ? items : [{ cls: 'ok', text: 'Nenhum aviso.' }]);
    drawChips();
    showPick();
    status(summary());
  }

  function summary() {
    const r = result;
    let s = `Som pronto em ${fmt(r.seconds)} s · ${fmt(r.songSec)} s de música + ${fmt(r.tailSec)} s de cauda · ${fmt(r.master.lufs)} LUFS · pico ${fmt(r.master.peak)} dBFS`;
    if (r.hasLoop) s += r.loop ? ` · loop de ${fmt(r.loop.loopSec)} s, ${r.loop.seamOk ? 'sem estalo na emenda' : 'pode estalar na emenda'}` : ' · calculando o loop…';
    if (!r.sheetReady) s += ' · desenhando a folha…';
    if (r.mute && r.mute.length) s += ` · calados: ${r.mute.join(', ')}`;
    return s;
  }

  function status(text, cls = '') { statusEl.textContent = text; statusEl.className = 'status ' + cls; }
  function markStale() {
    const fresh = result && resultText === code.value;
    dl.disabled = !fresh;
    dlLoop.disabled = !fresh || !result.loop;
    if (result && !fresh && !busy) status('O código mudou: Ctrl+Enter toca a versão nova.');
  }

  // ---------- tocar ----------
  let ctx = null, src = null, playing = null, raf = 0;
  const buffers = new WeakMap();

  async function play() {
    const text = code.value;
    if (!result || resultText !== text) {
      if (busy) return;
      busy = true; playBtn.disabled = true;
      status('Calculando o som…', 'busy');
      if (result) sheetBox.classList.add('stale');
      const id = ++nextId;
      reqId = id;
      const ok = await new Promise((resolve) => {
        waiting = resolve;
        send({ type: 'run', id, text, file: `${current}.ferret`, listen: listenPlain() });
      });
      busy = false; playBtn.disabled = false;
      if (!ok) return;
      markStale();
    }
    startAudio();
  }

  const barSec = (i) => (i >= result.bars.length ? result.totalWn : result.bars[i].start) * 240 / result.tempo;
  const heardOr = (x) => x.heard || x; // o que se ouve (sem os calados), ou a música inteira

  function audioBuffer(x) {
    if (buffers.has(x.L)) return buffers.get(x.L);
    const b = ctx.createBuffer(2, x.L.length, result.sr);
    b.copyToChannel(x.L, 0); b.copyToChannel(x.R, 1);
    buffers.set(x.L, b);
    return b;
  }

  // at: o instante da música onde continuar (depois de calar alguém); sem ele, do começo ou do compasso escolhido
  function startAudio(at = null) {
    stopAudio(true);
    if (!result) return;
    if (!ctx) {
      try { ctx = new AudioContext({ sampleRate: result.sr }); } catch (e) { ctx = new AudioContext(); }
    }
    if (ctx.state === 'suspended') ctx.resume();
    const useLoop = loopMode.checked && result.hasLoop;
    if (loopMode.checked && !result.hasLoop) status(summary() + ' · este arrange não tem loop=, então toca a música inteira');
    if (useLoop && !result.loop) { waitLoop = true; status(summary(), 'busy'); return; }
    const s = ctx.createBufferSource();
    const when = ctx.currentTime + 0.05;
    let p;
    if (useLoop) {
      const lp = result.loop;
      s.buffer = audioBuffer(heardOr(lp)); s.loop = true;
      const off = at === null ? 0 : (((at - lp.startSec) % lp.loopSec) + lp.loopSec) % lp.loopSec;
      p = { kind: 'loop', off };
      s.start(when, off);
    } else if (pick && pick.a !== undefined) {
      const a = barSec(pick.a), b = barSec(pick.b + 1);
      s.buffer = audioBuffer(heardOr(result)); s.loop = true; s.loopStart = a; s.loopEnd = b;
      const off = at !== null && at >= a && at < b ? at : a;
      p = { kind: 'range', a, b, off };
      s.start(when, off);
    } else {
      const off = at !== null ? at : pick ? barSec(pick.from) : 0;
      s.buffer = audioBuffer(heardOr(result));
      p = { kind: 'song', off };
      s.start(when, Math.min(off, s.buffer.duration));
    }
    p.startedAt = when;
    s.connect(ctx.destination);
    s.onended = () => { if (src === s) stopAudio(); };
    src = s; playing = p;
    stopBtn.disabled = false;
    cancelAnimationFrame(raf);
    tick();
  }

  function stopAudio(restarting = false) {
    waitLoop = false;
    if (src) {
      const s = src;
      src = null;
      s.onended = null;
      try { s.stop(); } catch (e) { /* já tinha parado */ }
      s.disconnect();
    }
    cancelAnimationFrame(raf);
    if (restarting) return;
    playing = null;
    stopBtn.disabled = true;
    posEl.textContent = '—';
    headEl.hidden = true;
    lightLines(new Set());
  }

  // o instante da música que está soando agora
  function songTime() {
    const el = Math.max(0, ctx.currentTime - playing.startedAt);
    if (playing.kind === 'loop') return result.loop.startSec + ((playing.off + el) % result.loop.loopSec);
    if (playing.kind === 'range') return playing.a + ((playing.off - playing.a + el) % (playing.b - playing.a));
    return playing.off + el;
  }

  // onde a música está: compasso, seção, acorde e o tempo; a linha na folha; as linhas do código que soam
  function tick() {
    if (!src || !result) return;
    const t = songTime();
    const spw = 240 / result.tempo, barS = result.barWn * spw;
    const extra = playing.kind === 'loop' ? ' · em loop' : playing.kind === 'range' ? ' · repetindo' : '';
    if (t >= result.songSec) posEl.textContent = `cauda · ${clock(t)}`;
    else {
      const i = Math.min(result.bars.length - 1, Math.floor(t / barS + 1e-9));
      const b = result.bars[i];
      posEl.textContent = `compasso ${i + 1} de ${result.bars.length} · ${b.section}${b.chord ? ` · ${b.chord}` : ''} · ${clock(t)}${extra}`;
    }
    moveHead(t);
    const wn = t / spw, lines = new Set();
    if (t < result.songSec) {
      for (const e of result.events) {
        if (e.t > wn + 1e-9) break;
        if (wn < e.t + e.dur) { lines.add(e.line); if (e.play) lines.add(e.play); }
      }
      for (const s of result.sections) if (wn >= s.start && wn < s.start + s.bars * result.barWn) lines.add(s.line);
    }
    lightLines(lines);
    raf = requestAnimationFrame(tick);
  }

  // ---------- a folha: onde está cada coisa ----------
  const k = () => canvas.clientWidth / canvas.width; // pixels da tela por pixel da folha
  const xOf = (sec) => sheet.layout.left + sec / sheet.layout.totalSec * sheet.layout.plotW;
  function moveHead(t) {
    if (!sheet || sheetWrap.hidden) { headEl.hidden = true; return; }
    const L = sheet.layout, s = k();
    headEl.hidden = false;
    headEl.style.left = `${xOf(Math.min(t, L.totalSec)) * s}px`;
    headEl.style.top = `${L.Y.sec * s}px`;
    headEl.style.height = `${(L.loudBottom - L.Y.sec) * s}px`;
  }
  function showSheet() {
    sheetBox.classList.remove('stale');
    sheetWrap.hidden = !sheet;
    emptyEl.hidden = !!sheet;
  }
  function barAtX(px) {
    const L = sheet.layout;
    const sec = (px - L.left) / L.plotW * L.totalSec;
    const wn = sec / L.secPerWn;
    return Math.max(0, Math.min(sheet.bars.length - 1, Math.floor(wn / sheet.barWn + 1e-9)));
  }
  function barX(i) {
    const L = sheet.layout;
    const wn = i >= sheet.bars.length ? sheet.bars.length * sheet.barWn : sheet.bars[i].start;
    return xOf(wn * L.secPerWn);
  }
  // a nota (ou a batida) debaixo do ponteiro, em pixels da folha
  function noteAt(px, py) {
    if (!result || !sheet) return null;
    const L = sheet.layout;
    if (px < L.left || px > L.left + L.plotW) return null;
    const wn = (px - L.left) / L.plotW * L.totalSec / L.secPerWn;
    const tol = 3 / L.plotW * L.totalSec / L.secPerWn; // 3 pixels de folga
    const rollEnd = L.Y.roll + (L.hi - L.lo + 1) * L.rowH;
    let best = null;
    if (py >= L.Y.roll && py < rollEnd) {
      const midi = L.hi - Math.floor((py - L.Y.roll) / L.rowH);
      for (const e of result.events) if (e.midi === midi && wn >= e.t - tol && wn <= e.t + e.dur + tol) best = e;
    } else if (py >= L.Y.drum && py < L.rollBottom) {
      const inst = L.drumNames[Math.floor((py - L.Y.drum) / L.laneH)];
      let d = Infinity;
      for (const e of result.events) if (e.inst === inst && Math.abs(e.t - wn) < Math.min(d, tol * 2)) { d = Math.abs(e.t - wn); best = e; }
    }
    return best;
  }
  function noteLabel(e) {
    const name = e.midi === null ? 'batida' : F.theory.noteName(result.key, e.midi);
    const by = e.play ? ` (pattern ${e.pattern}, tocado pela linha ${e.play})` : '';
    return `${e.inst} · ${name} · linha ${e.line}${by}. Clique para ir à linha.`;
  }

  // escolher de onde tocar: clicar num compasso, ou arrastar por vários (repete o trecho)
  let pick = null, drag = null;
  function showPick() {
    if (!pick || !result) { pickEl.hidden = true; selEl.hidden = true; return; }
    pickEl.hidden = false;
    pickText.textContent = pick.a !== undefined
      ? `↻ repetindo os compassos ${pick.a + 1} a ${pick.b + 1}`
      : `▶ tocando a partir do compasso ${pick.from + 1}`;
    if (!sheet || sheetWrap.hidden) { selEl.hidden = true; return; }
    const L = sheet.layout, s = k();
    const a = pick.a !== undefined ? pick.a : pick.from;
    const x0 = barX(a) * s;
    selEl.hidden = false;
    selEl.className = pick.a !== undefined ? 'sel' : 'sel from';
    selEl.style.left = `${x0}px`;
    selEl.style.width = pick.a !== undefined ? `${barX(pick.b + 1) * s - x0}px` : '';
    selEl.style.top = `${L.Y.sec * s}px`;
    selEl.style.height = `${(L.loudBottom - L.Y.sec) * s}px`;
  }
  function choose(p) {
    pick = p;
    if (loopMode.checked) loopMode.checked = false;
    showPick();
    play();
  }
  $('pickClear').addEventListener('click', () => {
    pick = null; showPick();
    if (src) startAudio();
  });

  function sheetPoint(ev) {
    const r = canvas.getBoundingClientRect(), s = canvas.width / r.width;
    return { px: (ev.clientX - r.left) * s, py: (ev.clientY - r.top) * s };
  }
  canvas.addEventListener('pointerdown', (ev) => {
    if (!sheet || ev.button !== 0) return;
    const { px, py } = sheetPoint(ev);
    const L = sheet.layout;
    if (px < L.left || px > L.left + L.plotW) return;
    drag = { x: ev.clientX, px, py, moved: false };
    canvas.setPointerCapture(ev.pointerId);
  });
  canvas.addEventListener('pointermove', (ev) => {
    if (!sheet) return;
    const { px, py } = sheetPoint(ev);
    if (drag) {
      if (Math.abs(ev.clientX - drag.x) > 6) drag.moved = true;
      if (drag.moved) {
        const a = barAtX(Math.min(drag.px, px)), b = barAtX(Math.max(drag.px, px));
        const s = k(), L = sheet.layout;
        selEl.hidden = false; selEl.className = 'sel';
        selEl.style.left = `${barX(a) * s}px`; selEl.style.width = `${(barX(b + 1) - barX(a)) * s}px`;
        selEl.style.top = `${L.Y.sec * s}px`; selEl.style.height = `${(L.loudBottom - L.Y.sec) * s}px`;
      }
      return;
    }
    const e = noteAt(px, py);
    const L = sheet.layout;
    if (e) canvas.title = noteLabel(e);
    else if (px >= L.left && px <= L.left + L.plotW) {
      const i = barAtX(px), b = sheet.bars[i];
      canvas.title = `Compasso ${i + 1}${b.chord ? ` · ${b.chord}` : ''} · seção ${b.section}. Clique para tocar daqui; arraste para repetir um trecho.`;
    } else canvas.title = '';
  });
  canvas.addEventListener('pointerup', (ev) => {
    if (!drag) return;
    const d = drag;
    drag = null;
    const { px } = sheetPoint(ev);
    if (d.moved) {
      const a = barAtX(Math.min(d.px, px)), b = barAtX(Math.max(d.px, px));
      return choose({ a, b });
    }
    const e = noteAt(d.px, d.py);
    if (e) return goTo(e.line, e.col, true);
    choose({ from: barAtX(d.px) });
  });
  canvas.addEventListener('pointercancel', () => { drag = null; showPick(); });
  window.addEventListener('resize', () => { showPick(); });

  // o tamanho da folha: arrastar a divisória
  const savedH = Number(store.get(KEY_H));
  if (savedH > 60) document.documentElement.style.setProperty('--sheetH', `${savedH}px`);
  splitEl.addEventListener('pointerdown', (ev) => {
    ev.preventDefault();
    splitEl.setPointerCapture(ev.pointerId);
    splitEl.classList.add('drag');
    const y0 = ev.clientY, h0 = sheetBox.getBoundingClientRect().height;
    const move = (e) => {
      const h = Math.max(80, Math.min(window.innerHeight - 160, h0 + (y0 - e.clientY)));
      document.documentElement.style.setProperty('--sheetH', `${h}px`);
      showPick();
    };
    const up = () => {
      splitEl.removeEventListener('pointermove', move);
      splitEl.classList.remove('drag');
      store.set(KEY_H, String(Math.round(sheetBox.getBoundingClientRect().height)));
    };
    splitEl.addEventListener('pointermove', move);
    splitEl.addEventListener('pointerup', up, { once: true });
  });

  // ---------- mudo e solo: só para ouvir (o WAV sai sempre inteiro) ----------
  const listen = { muted: new Set(), solo: new Set() };
  const listenPlain = () => ({ muted: [...listen.muted], solo: [...listen.solo] });
  let muteBusy = false, muteAgain = false;
  function drawChips() {
    mixEl.textContent = '';
    if (!result) return;
    const names = result.insts.map((i) => i.name);
    const off = new Set(F.job.silenced(names, listenPlain()));
    result.insts.forEach((it, i) => {
      const chip = document.createElement('span');
      chip.className = 'chip' + (off.has(it.name) ? ' off' : '');
      const lufs = result.stemLufs && Number.isFinite(result.stemLufs[it.name]) ? `, ${fmt(result.stemLufs[it.name], 0)} LUFS sozinho` : '';
      chip.title = `${it.name} (${it.type}, linha ${it.line}${lufs})`;
      const sw = document.createElement('i');
      sw.style.background = F.sheet.COLORS[i % F.sheet.COLORS.length];
      chip.append(sw, document.createTextNode(it.name));
      for (const [kind, label, tip] of [['muted', 'M', 'calar'], ['solo', 'S', 'ouvir só ele']]) {
        const b = document.createElement('button');
        b.type = 'button'; b.textContent = label;
        b.className = (kind === 'muted' ? 'm' : 's') + (listen[kind].has(it.name) ? ' on' : '');
        b.title = `${tip}: ${it.name}`;
        b.addEventListener('click', () => {
          listen[kind].has(it.name) ? listen[kind].delete(it.name) : listen[kind].add(it.name);
          drawChips();
          syncMute();
        });
        chip.appendChild(b);
      }
      mixEl.appendChild(chip);
    });
    if (off.size) {
      const n = document.createElement('span');
      n.className = 'note'; n.textContent = 'só para ouvir: o WAV sai inteiro';
      mixEl.appendChild(n);
    }
  }
  function syncMute() {
    if (!result || resultText === null) return;
    const want = F.job.silenced(result.insts.map((i) => i.name), listenPlain());
    if (want.join('|') === (result.mute || []).join('|')) return;
    if (muteBusy) { muteAgain = true; return; }
    muteBusy = true;
    status(want.length ? `Misturando de novo sem ${want.join(', ')}…` : 'Misturando de novo com todos…', 'busy');
    send({ type: 'mudo', id: result.id, listen: listenPlain() });
  }
  function onMute(m) {
    muteBusy = false;
    const at = src && playing ? songTime() : null;
    result.mute = m.mute;
    result.heard = m.heard;
    if (result.loop) result.loop.heard = null; // o loop sem eles vem logo depois
    status(summary());
    if (at !== null) startAudio(at);
    if (muteAgain) { muteAgain = false; syncMute(); }
  }
  function onMuteLoop(m) {
    if (!result || !result.loop || m.mute.join('|') !== (result.mute || []).join('|')) return;
    result.loop.heard = m.heard;
    if (src && playing && playing.kind === 'loop') startAudio(songTime());
  }

  // ---------- os avisos e erros: clicar leva à linha ----------
  const warnItem = (w) => ({ cls: 'warn', text: w.message, line: w.line, col: w.col });
  function showMessages(items) {
    msgs.textContent = '';
    for (const it of items) {
      const li = document.createElement('li');
      li.className = it.cls; li.textContent = it.text;
      if (it.line) { li.title = 'Ir para a linha'; li.addEventListener('click', () => goTo(it.line, it.col)); }
      msgs.appendChild(li);
    }
    setMarks(items);
  }
  // word: selecionar só a palavra da coluna (a nota de um pattern); senão, da coluna ao fim da linha
  function goTo(line, col, word = false) {
    const lines = code.value.split('\n');
    let pos = 0;
    for (let i = 0; i < line - 1 && i < lines.length; i++) pos += lines[i].length + 1;
    const text = lines[line - 1] || '';
    const c0 = Math.min(text.length, Math.max(0, (col || 1) - 1));
    const end = word && col ? pos + c0 + (/^\S+/.exec(text.slice(c0)) || [''])[0].length : pos + text.length;
    code.focus({ preventScroll: true });
    code.setSelectionRange(pos + c0, end);
    const lh = parseFloat(getComputedStyle(code).lineHeight) || 21;
    code.scrollTop = Math.max(0, (line - 5) * lh);
    const d = gLine(line);
    if (d) { d.classList.add('flash'); setTimeout(() => d.classList.remove('flash'), 900); }
  }

  // ---------- baixar: sempre a música inteira ----------
  function download(x, name) {
    const blob = new Blob([F.fx.encodeWav(x.L, x.R, result.sr)], { type: 'audio/wav' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  }
  dl.addEventListener('click', () => { if (result) download(result.full, `${current}.wav`); });
  dlLoop.addEventListener('click', () => { if (result && result.loop) download(result.loop, `${current}_loop.wav`); });

  playBtn.addEventListener('click', play);
  stopBtn.addEventListener('click', () => stopAudio());
  loopMode.addEventListener('change', () => {
    if (loopMode.checked && pick) { pick = null; showPick(); }
    if (src) startAudio();
  });

  buildGutter(true);
  showSheet();
  F.app = {
    play, stopAudio, goTo, choose, songTime: () => (src && playing ? songTime() : null),
    get result() { return result; }, get sheet() { return sheet; }, get pick() { return pick; }, listen,
  };
})(globalThis.Ferret = globalThis.Ferret || {});
