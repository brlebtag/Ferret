/* Ferret — a página: o código (com os números de linha), tocar e parar, os avisos (clicáveis), a folha de
   conferência (clicar num compasso toca dali; arrastar repete um trecho; clicar numa nota leva à linha; o cursor
   numa linha acende as notas dela) e mudo e solo. Em volta: os menus, as três vistas (Código, Dividido e
   Estúdio), o tema e a barra de baixo. Com npm run web -- --dir pasta, o código é um arquivo da pasta, gravado no
   disco e recarregado quando outro programa (o Claude) muda (js/pasta.js).
   O som é calculado pelos mesmos módulos da linha de comando, numa thread separada (js/worker.js, que usa
   js/job.js), em partes: o som primeiro, depois o loop, depois a folha. O Web Audio só toca o resultado. Aberta
   direto do disco, o navegador pode não deixar criar a thread: aí o mesmo trabalho roda aqui. */
(function (F) {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const code = $('code'), gutter = $('gutter'), playBtn = $('play'), stopBtn = $('stop'), loopMode = $('loopMode');
  const posEl = $('pos'), pickEl = $('pick'), pickText = $('pickText'), statusEl = $('status'), msgs = $('msgs'), dl = $('dl'), dlLoop = $('dlLoop');
  const sheetScroll = $('sheetScroll'), sheetBox = $('sheetBox'), sheetWrap = $('sheetWrap'), canvas = $('sheet'), marksEl = $('marks'), headEl = $('head'), selEl = $('sel');
  const mixEl = $('mix'), emptyEl = $('sheetEmpty'), splitEl = $('split');
  const fileSel = $('fileSel'), openFile = $('openFile');
  const barSave = $('barSave'), barCursor = $('barCursor'), barLufs = $('barLufs'), barWarn = $('barWarn');
  const KEY_H = 'ferret.sheetH', KEY_VIEW = 'ferret.view';
  const KEY_CW = 'ferret.codeW', KEY_SW = 'ferret.sideW';
  const REF_URL = 'https://github.com/brlebtag/Ferret/blob/master/docs/guia/referencia.md';
  const me = document.querySelector('script[src*="app.js"]');
  const VERSION = ((me && me.src.match(/\?v=([\d.]+)/)) || [])[1] || '';
  $('ver').textContent = VERSION;

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    // false: não coube (ou o navegador não deixa guardar)
    set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } },
  };
  const fmt = (v, d = 1) => v.toFixed(d).replace('.', ',').replace('-', '−');
  const clock = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0').replace('.', ',')}`;
  const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

  // a música nova do Arquivo › Novo (sem aviso nenhum)
  const TEMPLATE = `# Uma música nova: mude à vontade e aperte Ctrl+Enter para ouvir
song tempo=90 key=C seed=1

inst harpa pluck
inst baixo bass

chords roda : I V vi IV

section a bars=4 chords=roda
  harpa : arp up 1/8
  baixo : root 1/4

arrange a loop=a
`;

  // ---------- o código: as músicas guardadas no navegador, ou um arquivo da pasta ----------
  // songs: as músicas deste navegador, como os desenhos do Weasel (js/musicas.js): files, o nome com o .ferret e
  // o texto de cada uma. Na primeira vez, a música guardada antes (uma só) vira a primeira da lista.
  // current: o nome da música aberta, sem o .ferret (os arquivos baixados levam ele); clean: o texto como foi aberto
  const M = F.musicas;
  const songs = M.load(store, F.examples);
  let current = M.baseName(songs.current), clean = null, songsFull = false;
  let pasta = null, curPath = null; // o modo pasta: a conexão e o arquivo aberto (o caminho dentro da pasta)
  code.value = songs.files.get(songs.current);
  if (songs.migrated) M.save(store, songs.files, songs.current);
  const curFile = () => `${current}.ferret`;
  const fileLabel = () => (pasta ? curPath || '(nenhum arquivo)' : curFile());

  // troca o texto do código; com undo, a troca entra no Ctrl+Z (um Ctrl+Z traz de volta o que estava). Só o
  // pedaço que mudou é trocado: escolher tudo e trocar faz o Chrome perder a primeira linha no Ctrl+Y.
  // keep: o cursor e a rolagem ficam onde estavam (o mesmo arquivo, recarregado); senão, vão para o começo.
  function setCode(text, { undo = true, keep = false } = {}) {
    if (code.value === text) return;
    const active = document.activeElement, c = code.selectionStart, top = code.scrollTop;
    let done = false;
    if (undo && document.execCommand) {
      try {
        const old = code.value, max = Math.min(old.length, text.length);
        let a = 0, b = 0;
        while (a < max && old[a] === text[a]) a++;
        while (b < max - a && old[old.length - 1 - b] === text[text.length - 1 - b]) b++;
        code.focus({ preventScroll: true });
        code.setSelectionRange(a, old.length - b);
        done = document.execCommand('insertText', false, text.slice(a, text.length - b)) && code.value === text;
      } catch (e) { done = false; }
    }
    if (!done) code.value = text;
    const p = keep ? Math.min(c, text.length) : 0;
    code.setSelectionRange(p, p);
    code.scrollTop = keep ? top : 0;
    if (active !== code) { if (active && active !== document.body && active.focus) active.focus({ preventScroll: true }); else code.blur(); }
    codeChanged();
  }

  let saveTimer = 0;
  function codeChanged() {
    if (pasta) { if (curPath) pasta.schedule(curPath, code.value); }
    else { songs.files.set(curFile(), code.value); clearTimeout(saveTimer); saveTimer = setTimeout(saveSongs, 300); }
    buildGutter();
    markStale();
    cursorMoved();
    talkChanged();
    if (F.studio) F.studio.changed();
  }
  code.addEventListener('input', codeChanged);

  // uma música nova no lugar desta: zera o que era da outra
  function resetMusic(msg = 'Aperte Ctrl+Enter para ouvir.') {
    stopAudio();
    result = null; resultText = null; pick = null; sheet = null;
    listen.muted.clear(); listen.solo.clear();
    marks.clear();
    buildGutter(true);
    showSheet();
    drawChips();
    showPick();
    markStale();
    showMessages([]);
    showLufs();
    showName();
    cursorMoved();
    status(msg);
  }

  // ---------- as músicas do navegador ----------
  // grava a lista; se não coube, a barra de baixo diz o que fazer
  function saveSongs() {
    clearTimeout(saveTimer);
    songsFull = !M.save(store, songs.files, curFile());
    if (!pasta) showSaveLocal();
  }
  function showSaveLocal() {
    barSave.textContent = songsFull ? 'não coube neste navegador: baixe todas (.zip) e exclua as velhas' : 'guardado neste navegador';
    barSave.className = songsFull ? 'save err' : 'save';
    barSave.title = songsFull ? 'O navegador dá uns 5 MB para a página. O ícone da caixa baixa todas num .zip; a lixeira exclui a aberta.' : 'As músicas ficam neste navegador. Arquivo › Salvar baixa o .ferret aberto.';
  }
  // a lista no alto, em ordem alfabética
  function fillSongs() {
    if (pasta) return;
    fileSel.textContent = '';
    for (const n of M.sorted(songs.files)) {
      const o = document.createElement('option');
      o.value = n; o.textContent = n;
      fileSel.appendChild(o);
    }
    fileSel.value = curFile();
    $('fileZip').hidden = songs.files.size < 2;
  }
  // abre uma música da lista (text: ela entra na lista com esse texto). A que sai fica guardada como está
  // (leaving: false, quando ela acabou de sair da lista). O mudo, o solo e o som calculado zeram
  function openSong(name, text, { leaving = true } = {}) {
    if (leaving) songs.files.set(curFile(), code.value);
    if (text !== undefined) songs.files.set(name, text);
    current = M.baseName(name);
    setCode(songs.files.get(name), { undo: false }); // trocar de música não entra no Ctrl+Z
    clean = code.value;
    saveSongs();
    fillSongs();
    resetMusic();
  }
  // Arquivo › Exemplos: o exemplo abre ao lado das suas músicas, com o nome dele. Se você já abriu e mudou, a página
  // pergunta se troca pelo original; se não, abre o seu
  function openExample(name) {
    const ex = F.examples.find((e) => e.name === name);
    if (!ex) return;
    const file = M.withExt(ex.name), mine = file === curFile() ? code.value : songs.files.get(file);
    if (mine !== undefined && mine !== ex.text && !confirm(`Você já abriu "${file}" e mudou. Trocar pelo exemplo original? (Cancelar abre o seu.)`)) {
      if (file !== curFile()) openSong(file);
      return;
    }
    openSong(file, ex.text);
    status(`Exemplo aberto em ${file}, ao lado das suas músicas. Aperte Ctrl+Enter para ouvir.`);
  }
  // o link "Tocar" do guia (#codigo=…): o exemplo abre ao lado das suas músicas. O endereço volta ao normal, para
  // recarregar a página não abrir o exemplo de novo. No modo pasta, a página não guarda músicas: só avisa
  async function openLink() {
    const l = M.parseLink(location.hash);
    if (!l) return;
    history.replaceState(null, '', location.pathname + location.search);
    if (pasta) { status(`O link do guia abre na página sem pasta (a do GitHub, ou o index.html direto do disco): aqui, as músicas são os arquivos de ${pasta.name}.`); return; }
    let text;
    try { text = await M.decodeLink(l.data); } catch (e) { status(`Não abri o exemplo do link: ${e.message}.`); return; }
    songs.files.set(curFile(), code.value);
    const r = M.fromLink(songs.files, l.name, text);
    if (r.name === curFile() && !r.add) { status(`${r.name} já está aberto. Aperte Ctrl+Enter para ouvir.`); return; }
    openSong(r.name, r.add ? text : undefined);
    status(`Exemplo do guia aberto em ${r.name}, ao lado das suas músicas. Aperte Ctrl+Enter para ouvir.`);
  }
  window.addEventListener('hashchange', () => { openLink(); });
  // Abrir… e arrastar: os .ferret entram na lista (um nome que já existe pergunta se troca), e o primeiro abre
  async function addSongs(list) {
    const ok = list.filter((f) => /\.(ferret|txt)$/i.test(f.name));
    if (!ok.length) { status(`Solte músicas .ferret ("${list[0].name}" não é uma).`); return; }
    songs.files.set(curFile(), code.value);
    let first = null, n = 0;
    for (const f of ok) {
      const text = (await f.text()).replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
      const name = M.withExt(f.name.replace(/\.txt$/i, ''));
      const had = name === curFile() ? code.value : songs.files.get(name);
      if (had !== undefined && had !== text && !confirm(`Já existe "${name}" neste navegador. Trocar pela do arquivo?`)) continue;
      songs.files.set(name, text);
      if (!first) first = name;
      n++;
    }
    if (!first) return;
    openSong(first, undefined, { leaving: false });
    const skipped = list.length - ok.length;
    status(`${n > 1 ? `${n} músicas abertas: estão na lista, no alto` : `${first} aberta`}${skipped ? ` (${skipped} ${skipped > 1 ? 'arquivos ficaram' : 'arquivo ficou'} de fora: só .ferret)` : ''}.`);
  }
  function renameSong() {
    if (pasta) { status(`No modo pasta, renomeie o arquivo na própria pasta (${pasta.name}): a lista mostra o nome novo sozinha.`); return; }
    const t = prompt('O nome novo da música:', curFile());
    if (t === null) return;
    const r = M.cleanName(t);
    if (r.error) { status(`Não renomeei: ${r.error}.`); return; }
    if (r.name === curFile()) return;
    if (songs.files.has(r.name)) { status(`Já existe "${r.name}" neste navegador: escolha outro nome.`); return; }
    songs.files.delete(curFile());
    current = M.baseName(r.name);
    songs.files.set(r.name, code.value);
    saveSongs();
    fillSongs();
    showName();
    status(`A música agora se chama ${r.name}.`);
  }
  function deleteSong() {
    if (pasta) { status(`No modo pasta, apague o arquivo na própria pasta (${pasta.name}): a lista tira ele sozinha.`); return; }
    if (songs.files.size < 2) { status('Esta é a única música, e ela não sai. Para começar outra, use a Nova música.'); return; }
    if (!confirm(`Excluir "${curFile()}" deste navegador? (o arquivo baixado, se houver, continua no seu computador)`)) return;
    const gone = curFile();
    songs.files.delete(gone);
    openSong(M.sorted(songs.files)[0], undefined, { leaving: false });
    status(`"${gone}" saiu deste navegador.`);
  }
  function zipSongs() {
    if (pasta) { status(`No modo pasta, as músicas já estão na pasta ${pasta.name}.`); return; }
    songs.files.set(curFile(), code.value);
    const enc = new TextEncoder();
    downloadBlob(F.zip(M.sorted(songs.files).map((n) => ({ name: n, data: enc.encode(songs.files.get(n)) }))), 'ferret_musicas.zip');
  }
  $('fileAdd').addEventListener('click', () => newFile());
  $('fileRen').addEventListener('click', renameSong);
  $('fileDel').addEventListener('click', deleteSong);
  $('fileZip').addEventListener('click', zipSongs);
  // arrastar músicas para a janela: elas entram na lista. Soltar nunca deixa o navegador trocar a página pelo arquivo
  const hasFiles = (e) => !!e.dataTransfer && [...e.dataTransfer.types].includes('Files');
  let dropOff = 0;
  window.addEventListener('dragover', (e) => {
    if (!hasFiles(e)) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = pasta ? 'none' : 'copy';
    if (!pasta) document.documentElement.classList.add('drop-on');
    clearTimeout(dropOff);
    dropOff = setTimeout(() => document.documentElement.classList.remove('drop-on'), 150);
  });
  window.addEventListener('drop', (e) => {
    if (!hasFiles(e)) return;
    e.preventDefault();
    document.documentElement.classList.remove('drop-on');
    if (pasta) { status(`No modo pasta, ponha o arquivo na própria pasta (${pasta.name}): a lista mostra ele sozinha.`); return; }
    addSongs([...e.dataTransfer.files]);
  });

  // Arquivo › Novo: no navegador, troca o código; na pasta, cria um arquivo
  async function newFile() {
    if (pasta) {
      let name = prompt(`O nome do arquivo novo, na pasta ${pasta.name}:`, 'musica.ferret');
      if (name === null) return;
      name = name.trim().replace(/\\/g, '/');
      if (!name) return;
      if (!/\.ferret$/i.test(name)) name += '.ferret';
      if (/^\/|^[A-Za-z]:|(^|\/)\.\.?(\/|$)|(^|\/)\./.test(name)) { alert(`"${name}": use um nome dentro da pasta, como musica.ferret ou temas/chefe.ferret`); return; }
      if (pasta.files.has(name)) { openPath(name); return; }
      const ok = await pasta.create(name, TEMPLATE);
      if (!ok) { alert(`Não consegui criar "${name}": ${pasta.state(name).text}`); return; }
      fillFiles();
      openPath(name);
      return;
    }
    // no navegador: uma música nova na lista (musica.ferret, musica2.ferret…), ao lado das outras
    openSong(M.uniqueName(songs.files), TEMPLATE);
    status(`${curFile()}: uma música nova, ao lado das outras. Aperte Ctrl+Enter para ouvir.`);
  }

  // Arquivo › Abrir: na pasta, a lista de arquivos; no navegador, .ferret do computador (vários de uma vez)
  function openDialog() {
    if (pasta) {
      fileSel.focus();
      try { fileSel.showPicker(); } catch (e) { /* o navegador não abre a lista sozinho: ela fica com o foco */ }
      return;
    }
    openFile.value = '';
    openFile.click();
  }
  openFile.addEventListener('change', () => {
    const list = [...(openFile.files || [])];
    if (list.length) addSongs(list);
  });

  // Arquivo › Salvar (Ctrl+S): na pasta, grava agora; no navegador, baixa o .ferret
  function saveNow() {
    if (pasta) {
      if (!curPath) return;
      pasta.schedule(curPath, code.value);
      pasta.flush();
      return;
    }
    downloadBlob(new Blob([code.value], { type: 'text/plain;charset=utf-8' }), `${current}.ferret`);
    clean = code.value;
  }

  function showName() {
    fileSel.title = pasta ? `Os arquivos .ferret da pasta ${pasta.name} (Ctrl+O)` : 'As músicas guardadas neste navegador (Arquivo › Salvar baixa a aberta)';
    fileSel.value = pasta ? curPath || '' : curFile();
    document.title = `${pasta ? curPath || pasta.name : curFile()} — Ferret`;
    // a música aberta na barra de baixo (só se vê na vista Estúdio), e a pasta na barra de cima
    $('barFile').textContent = pasta ? curPath || `${pasta.name}/` : curFile();
    const tag = $('folderTag');
    tag.hidden = !pasta;
    if (pasta) tag.lastChild.textContent = pasta.name;
    if (!pasta) showSaveLocal();
  }

  // ---------- o modo pasta ----------
  function fillFiles() {
    fileSel.textContent = '';
    const list = pasta.list();
    if (!list.length) {
      const o = document.createElement('option');
      o.value = ''; o.textContent = `${pasta.name}/ (nenhum .ferret)`;
      fileSel.appendChild(o);
    }
    for (const p of list) {
      const o = document.createElement('option');
      o.value = p; o.textContent = p;
      fileSel.appendChild(o);
    }
    fileSel.value = curPath || '';
  }
  fileSel.addEventListener('change', () => {
    const v = fileSel.value;
    if (!v) return;
    if (pasta) openPath(v); else if (v !== curFile()) openSong(v);
  });

  // abre um arquivo da pasta: o que estava aberto já foi (ou está indo) para o disco
  function openPath(p) {
    if (!pasta.files.has(p)) return;
    if (curPath && curPath !== p) pasta.flush();
    curPath = p;
    current = p.replace(/^.*\//, '').replace(/\.ferret$/i, '') || 'musica';
    store.set(`ferret.dir.${pasta.name}`, p);
    try { history.replaceState(null, '', '#' + encodeURI(p)); } catch (e) { /* aberta de um jeito sem endereço */ }
    setCode(pasta.files.get(p), { undo: false }); // trocar de arquivo não entra no Ctrl+Z
    clean = code.value;
    resetMusic('Calculando…');
    showSave(p, pasta.state(p));
    refresh();
  }

  function showSave(p, st) {
    if (!pasta || (p !== null && p !== curPath)) return;
    barSave.textContent = p === null ? st.text || pasta.state(curPath).text : st.text;
    barSave.className = 'save ' + st.kind;
    barSave.title = `A pasta: ${pasta.name}`;
  }

  // outro programa mudou um arquivo da pasta
  function onDiskChange(m) {
    if (m.gone) {
      fillFiles();
      if (m.path === curPath) { barSave.textContent = 'apagado na pasta: Ctrl+S grava de novo'; barSave.className = 'save err'; }
      return;
    }
    if (m.isNew) fillFiles();
    if (m.path !== curPath) return;
    const mine = code.value;
    if (mine === m.text) return;
    // você também mexeu, e a sua mudança ainda não estava no disco: pergunta qual fica
    if (mine !== m.before && !confirm(`"${m.path}" mudou na pasta (outro programa gravou), e você também mexeu nele.\n\nOK: fica a versão da pasta (a sua volta com Ctrl+Z).\nCancelar: fica a sua, gravada por cima.`)) {
      pasta.schedule(curPath, mine);
      pasta.flush();
      return;
    }
    setCode(m.text, { keep: true }); // entra no Ctrl+Z
    clean = m.text;
    status(`"${m.path}" mudou na pasta: recarregado.`, 'busy');
    refresh();
  }

  if (!F.pasta) openLink();
  if (F.pasta) {
    F.pasta.connect({ onChange: onDiskChange, onState: showSave }).then((p) => {
      if (!p) { openLink(); return; }
      pasta = p;
      document.documentElement.classList.add('folder');
      // os ícones: Novo cria na pasta; renomear e excluir, na própria pasta
      // no modo pasta, os ícones dizem (também para o leitor de tela) o que fazem ali
      const tip = (id, t) => { $(id).title = t; $(id).setAttribute('aria-label', t); };
      tip('fileAdd', `Novo arquivo na pasta ${pasta.name}`);
      tip('fileRen', 'No modo pasta, renomeie o arquivo na própria pasta');
      tip('fileDel', 'No modo pasta, apague o arquivo na própria pasta');
      $('fileZip').hidden = true;
      fillFiles();
      const list = pasta.list();
      if (M.parseLink(location.hash)) openLink();
      let want = '';
      try { want = decodeURI(location.hash.slice(1)); } catch (e) { want = ''; }
      const first = [want, store.get(`ferret.dir.${pasta.name}`)].find((x) => x && pasta.files.has(x)) || list[0];
      if (first) openPath(first);
      else {
        setCode('', { undo: false });
        resetMusic(`A pasta ${pasta.name} não tem nenhum .ferret: Arquivo › Novo cria um.`);
      }
    });
  }

  // ---------- o teclado ----------
  // o recuo conta na linguagem (as linhas de um pattern e de uma section): Tab põe dois espaços
  code.addEventListener('keydown', (e) => {
    if (e.key === 'Tab' && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey) {
      e.preventDefault();
      if (!document.execCommand || !document.execCommand('insertText', false, '  ')) code.setRangeText('  ', code.selectionStart, code.selectionEnd, 'end');
    }
  });
  document.addEventListener('keydown', (e) => {
    const ctrl = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
    if (e.key === 'Enter' && ctrl) { e.preventDefault(); play(); }
    // a ajuda e os atalhos: F1, e Shift+F1 ou Ctrl+? (Ctrl+Shift+/; no teclado brasileiro, a tecla /? ao lado do Shift direito)
    else if (e.key === 'F1' && !e.shiftKey && !ctrl && !e.altKey) { e.preventDefault(); togglePanel('help'); }
    else if ((e.key === 'F1' && e.shiftKey && !ctrl) || (ctrl && !e.altKey && (e.key === '?' || (e.shiftKey && e.code === 'IntlRo')))) { e.preventDefault(); togglePanel('keys'); }
    // Esc fecha o painel aberto; sem painel, para o som
    else if (e.key === 'Escape') { if (panelOpen()) togglePanel(panelOpen(), false); else stopAudio(); }
    else if (ctrl && !e.shiftKey && !e.altKey && k === 's') { e.preventDefault(); saveNow(); }
    else if (ctrl && !e.shiftKey && !e.altKey && k === 'o') { e.preventDefault(); openDialog(); }
    else if (ctrl && !e.shiftKey && !e.altKey && k === 'g') { e.preventDefault(); askLine(); }
    else if (ctrl && !e.altKey && (k === 'z' || k === 'y') && !/^(TEXTAREA|INPUT)$/.test(e.target.tagName)) {
      e.preventDefault();
      editCmd(k === 'y' || e.shiftKey ? 'redo' : 'undo');
    }
  });
  function askLine() {
    const n = code.value.split('\n').length;
    const a = prompt(`Ir para a linha (1 a ${n}):`, String(cursorAt().line));
    if (a === null) return;
    const line = Math.round(Number(a.trim()));
    if (line >= 1 && line <= n) goTo(line, 1);
  }
  // Editar › Desfazer e Refazer: os do próprio código
  // Na vista Estúdio o código fica escondido: desfaz nele e devolve o foco a quem tinha
  function editCmd(cmd) {
    const active = document.activeElement;
    code.focus({ preventScroll: true });
    try { document.execCommand(cmd); } catch (e) { /* o navegador não deixa: use Ctrl+Z no código */ }
    if (view === 'studio' && active && active !== code && active.isConnected && active.focus) active.focus({ preventScroll: true });
    // desfeito pelo estúdio (fora do código): o som acompanha, como num gesto
    if (active !== code && result) { clearTimeout(undoTimer); undoTimer = setTimeout(refresh, 500); }
  }
  let undoTimer = 0;

  // ---------- os números de linha: os avisos marcados, e as linhas que soam agora ----------
  let gutterN = 0, lockedLines = new Set(); // as linhas travadas (lock), marcadas pela conversa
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
      if (lockedLines.has(i)) d.classList.add('lock');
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
  let result = null, resultText = null, busy = false, again = false, sheet = null, waitLoop = false;
  function onMsg(m) {
    if (m.id !== reqId) return; // de uma versão velha
    if (m.type === 'erro') onError(m);
    else if (m.type === 'som') onSound(m);
    else if (m.type === 'loop') onLoop(m);
    else if (m.type === 'folha') onSheet(m);
    else if (m.type === 'mudo') onMute(m);
    else if (m.type === 'mudoLoop') onMuteLoop(m);
    else if (m.type === 'efeitos') onEffects(m);
  }

  // um arquivo só de efeitos: nada para tocar com o ▶; cada efeito toca no estúdio
  function onEffects(m) {
    stopAudio();
    result = null; resultText = null;
    const n = m.sfx.length + m.stingers.length;
    const v = m.sfx.reduce((a, e) => a + e.variations, 0);
    showMessages(m.warnings.map(warnItem));
    markStale();
    showLufs();
    drawMarks();
    sheetBox.classList.remove('stale');
    status(`Só efeitos: ${n} (${m.sfx.length} sfx${v > m.sfx.length ? `, ${v} versões` : ''}${m.stingers.length ? `, ${m.stingers.length} stinger${m.stingers.length > 1 ? 's' : ''}` : ''}), sem música. Toque cada um no estúdio.`);
    if (waiting) { const w = waiting; waiting = null; w(false); }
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
    showLufs();
    drawMarks();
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
    showLufs();
    status(summary(), 'busy');
    if (pick && pick.from !== undefined && pick.from >= m.bars.length) pick = null;
    if (pick && pick.a !== undefined && pick.b >= m.bars.length) pick = null;
    showPick();
    museFetch(m);
    if (waiting) { const w = waiting; waiting = null; w(true); }
  }

  // ---------- as partes do MuseScore (sound=musescore, js/musescore.js) ----------
  // No modo pasta, o servidor acha o som guardado ao lado da música (tema.musescore/) ou o MuseScore toca as partes
  // que mudaram; a página traz o som de cada uma e calcula de novo. Fora dele, as partes tocam com o timbre
  let museAsked = null, museNote = '';
  const andList = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} e ${xs[xs.length - 1]}`);
  function museFetch(m) {
    const miss = m.musescore ? m.musescore.missing : [];
    const names = andList(miss.map((x) => x.name)), verb = miss.length > 1 ? 'tocam' : 'toca';
    if (!miss.length) { museNote = ''; return; }
    if (!pasta || !curPath) { museNote = `${names} ${verb} com o som da conta: o som do MuseScore vem com a página no modo pasta (npm run web -- --dir pasta)`; status(summary(), 'busy'); return; }
    const key = curPath + '\n' + miss.map((x) => x.xml).join('\n');
    if (museAsked === key) return;
    museAsked = key;
    museNote = `${names}: o MuseScore está tocando (alguns segundos); por enquanto, ${verb} com o som da conta`;
    status(summary(), 'busy');
    const p = encodeURIComponent(curPath);
    fetch(`__dir/musescore?p=${p}`, { method: 'POST', body: JSON.stringify({ parts: miss.map((x) => ({ name: x.name, xml: x.xml })) }) })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`o servidor respondeu ${r.status}`))))
      .then(async (j) => {
        const got = [];
        for (const x of miss) {
          if (!j.ready.includes(x.name)) continue;
          const b = await fetch(`__dir/musescore?p=${p}&part=${encodeURIComponent(x.name)}`, { cache: 'no-store' }).then((r) => (r.ok ? r.arrayBuffer() : null));
          const s = b && F.musescore.decode(b);
          if (s) { send({ type: 'musescoreSom', xml: x.xml, L: s.L, R: s.R }); got.push(x.name); }
        }
        const bad = miss.filter((x) => !got.includes(x.name));
        const why = bad.length ? (j.error ? `${j.error}. ${j.help}` : j.missing[bad[0].name] || 'o MuseScore não gravou o som') : '';
        museNote = bad.length ? `${andList(bad.map((x) => x.name))} ${bad.length > 1 ? 'tocam' : 'toca'} com o som da conta: ${why}` : '';
        if (got.length) { museAsked = null; resultText = null; refresh(); } else if (result) status(summary());
      })
      .catch((e) => { museNote = `${names} ${verb} com o som da conta: ${e.message}`; if (result) status(summary()); });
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
    // a folha mais larga que a de sempre (o zoom, ou a música longa) fica do tamanho dela, com rolagem
    sheetWrap.style.width = m.sheet.w > SHEET_W ? `${(m.sheet.w / SHEET_W) * 100}%` : '';
    if (zoomAt) { const z = zoomAt; zoomAt = null; requestAnimationFrame(() => { sheetScroll.scrollLeft = z.x * k() - z.px; }); }
    canvas.getContext('2d').putImageData(new ImageData(m.sheet.data, m.sheet.w, m.sheet.h), 0, 0);
    marksEl.width = m.sheet.w; marksEl.height = m.sheet.h;
    showSheet();
    const items = m.warnings.map(warnItem);
    showMessages(items.length ? items : [{ cls: 'ok', text: 'Nenhum aviso.' }]);
    drawChips();
    showPick();
    drawMarks();
    cursorMoved();
    status(summary());
  }

  function summary() {
    const r = result;
    let s = `Som pronto em ${fmt(r.seconds)} s · ${fmt(r.songSec)} s de música + ${fmt(r.tailSec)} s de cauda · ${fmt(r.master.lufs)} LUFS · pico ${fmt(r.master.peak)} dBFS`;
    if (r.hasLoop) s += r.loop ? ` · loop de ${fmt(r.loop.loopSec)} s, ${r.loop.seamOk ? 'sem estalo na emenda' : 'pode estalar na emenda'}` : ' · calculando o loop…';
    if (!r.sheetReady) s += ' · desenhando a folha…';
    if (r.mute && r.mute.length) s += ` · calados: ${r.mute.join(', ')}`;
    // a música longa: a página calcula sem a memória das notas (cada mudança calcula tudo de novo)
    if (r.memo === false) s += ' · música longa: cada mudança calcula tudo de novo, para caber na memória';
    if (museNote) s += ` · ${museNote}`;
    return s;
  }

  function status(text, cls = '') { statusEl.textContent = text; statusEl.className = 'status ' + cls; }
  const fresh = () => !!result && resultText === code.value;
  function markStale() {
    const ok = fresh();
    dl.disabled = !ok;
    dlLoop.disabled = !ok || !result.loop;
    barLufs.classList.toggle('stale', !!result && !ok);
    if (result && !ok && !busy) status('O código mudou: Ctrl+Enter toca a versão nova.');
    if (result && !ok) drawMarks();
  }
  function showLufs() {
    barLufs.textContent = result ? `${fmt(result.master.lufs)} LUFS · pico ${fmt(result.master.peak)} dBFS` : '';
    barLufs.title = result ? 'O volume da música inteira (a meta de jogo é −16 LUFS)' : '';
  }

  // ---------- tocar ----------
  let ctx = null, src = null, playing = null, raf = 0;
  const buffers = new WeakMap();

  // calcula o código de agora, se ainda não foi; true quando o resultado é dele
  async function ensure() {
    if (fresh()) return true;
    if (busy) { again = true; return false; }
    busy = true; playBtn.disabled = true;
    status('Calculando o som…', 'busy');
    if (result) sheetBox.classList.add('stale');
    const id = ++nextId;
    reqId = id;
    const ok = await new Promise((resolve) => {
      waiting = resolve;
      send({ type: 'run', id, text: code.value, file: fileLabel(), listen: listenPlain(), zoom });
    });
    busy = false; playBtn.disabled = false;
    // o código mudou enquanto calculava (o arquivo foi recarregado): calcula de novo
    if (again) { again = false; if (resultText !== code.value) return ensure(); }
    if (!ok) return false;
    markStale();
    return true;
  }
  async function play() { if (await ensure()) startAudio(); }
  // o código mudou por fora (o arquivo da pasta): calcula e, se estava tocando, troca para a versão nova no ponto
  // em que ela fica pronta (a velha continua tocando enquanto isso), no mesmo compasso mesmo se o tempo mudou
  async function refresh() {
    const oldTempo = result ? result.tempo : null;
    if (!(await ensure()) || !src || !playing) return;
    let at = songTime();
    if (oldTempo && oldTempo !== result.tempo) at = at * oldTempo / result.tempo;
    startAudio(Math.min(at, result.songSec + result.tailSec - 0.05));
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
      p = { kind: 'loop', off, startSec: lp.startSec, loopSec: lp.loopSec };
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

  function preview(L, R, sr) {
    if (!ctx) { try { ctx = new AudioContext({ sampleRate: sr }); } catch (e) { ctx = new AudioContext(); } }
    if (ctx.state === 'suspended') ctx.resume();
    const b = ctx.createBuffer(2, L.length, sr);
    b.copyToChannel(L, 0); b.copyToChannel(R, 1);
    const s = ctx.createBufferSource();
    s.buffer = b; s.connect(ctx.destination); s.start();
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
    if (playing.kind === 'loop') return playing.startSec + ((playing.off + el) % playing.loopSec);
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
      const i = Math.min(result.bars.length - 1, result.tempoMap ? F.lang.barAt(result, t / spw) : Math.floor(t / barS + 1e-9));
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
      for (const s of result.sections) if (wn >= s.start && wn < F.lang.secEnd(result, s)) lines.add(s.line);
    }
    lightLines(lines);
    raf = requestAnimationFrame(tick);
  }

  // ---------- o zoom da folha: − e +, e Ctrl+roda em cima dela ----------
  // (cada passo desenha a folha de novo, mais larga, sem calcular o som; o texto fica do mesmo tamanho)
  const SHEET_W = 1800, ZOOMS = [1, 1.5, 2, 3, 4, 6, 8], KEY_ZOOM = 'ferret.sheetZoom';
  let zoom = ZOOMS.includes(Number(store.get(KEY_ZOOM))) ? Number(store.get(KEY_ZOOM)) : 1, zoomAt = null;
  const zoomOut = $('zoomOut'), zoomIn = $('zoomIn'), zoomVal = $('zoomVal');
  function showZoom() {
    zoomVal.textContent = `${Math.round(zoom * 100)}%`;
    zoomOut.disabled = zoom === ZOOMS[0];
    zoomIn.disabled = zoom === ZOOMS[ZOOMS.length - 1];
  }
  // dir: +1 ou −1; px: onde, na tela, fica parado (o meio da folha, ou o mouse)
  function setZoom(dir, px = sheetScroll.clientWidth / 2) {
    const z = ZOOMS[Math.max(0, Math.min(ZOOMS.length - 1, ZOOMS.indexOf(zoom) + dir))];
    if (z === zoom) return;
    if (sheet && canvas.clientWidth) { const xs = (sheetScroll.scrollLeft + px) / k(); zoomAt = { x: sheet.layout.left + (xs - sheet.layout.left) * z / zoom, px }; }
    zoom = z;
    store.set(KEY_ZOOM, String(z));
    showZoom();
    if (result && result.sheetReady) { sheetBox.classList.add('stale'); send({ type: 'zoom', id: result.id, zoom }); }
  }
  zoomOut.addEventListener('click', () => setZoom(-1));
  zoomIn.addEventListener('click', () => setZoom(1));
  sheetWrap.addEventListener('wheel', (ev) => {
    if (!ev.ctrlKey) return;
    ev.preventDefault();
    setZoom(ev.deltaY < 0 ? 1 : -1, ev.clientX - sheetScroll.getBoundingClientRect().left);
  }, { passive: false });
  showZoom();

  // ---------- a folha: onde está cada coisa ----------
  const k = () => canvas.clientWidth / canvas.width; // pixels da tela por pixel da folha
  const xOf = (sec) => sheet.layout.left + sec / sheet.layout.totalSec * sheet.layout.plotW;
  function moveHead(t) {
    if (!sheet || sheetWrap.hidden || !canvas.clientWidth) { headEl.hidden = true; return; }
    const L = sheet.layout, s = k();
    headEl.hidden = false;
    const hx = xOf(Math.min(t, L.totalSec)) * s;
    headEl.style.left = `${hx}px`;
    // a folha mais larga que a tela anda junto: o compasso que toca fica à vista
    const sc = sheetScroll;
    if (src && sc.scrollWidth > sc.clientWidth + 1 && (hx < sc.scrollLeft || hx > sc.scrollLeft + sc.clientWidth - 40)) sc.scrollLeft = Math.max(0, hx - 80);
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
    return Math.max(0, Math.min(sheet.bars.length - 1, result.tempoMap ? F.lang.barAt(result, wn) : Math.floor(wn / sheet.barWn + 1e-9)));
  }
  function barX(i) {
    const L = sheet.layout;
    const wn = i >= sheet.bars.length ? (result.tempoMap ? F.lang.barStart(result, i) : sheet.bars.length * sheet.barWn) : sheet.bars[i].start;
    return xOf(wn * L.secPerWn);
  }
  // o compasso (0, 1, …) em que cai o instante wn (em notas inteiras)
  function barOfWn(wn) {
    const bars = result.bars;
    let lo = 0, hi = bars.length - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (bars[mid].start <= wn + 1e-9) lo = mid; else hi = mid - 1; }
    return lo;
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
    const what = view === 'studio' ? 'Clique para tocar deste compasso.' : 'Clique para ir à linha.';
    return `${e.inst} · ${name} · linha ${e.line}${by}. ${what}`;
  }

  // escolher de onde tocar: clicar num compasso, ou arrastar por vários (repete o trecho)
  let pick = null, drag = null;
  function showPick() {
    if (F.studio) F.studio.redraw();
    if (!pick || !result) { pickEl.hidden = true; selEl.hidden = true; return; }
    pickEl.hidden = false;
    pickText.textContent = pick.a !== undefined
      ? `↻ repetindo os compassos ${pick.a + 1} a ${pick.b + 1}`
      : `▶ tocando a partir do compasso ${pick.from + 1}`;
    if (!sheet || sheetWrap.hidden || !canvas.clientWidth) { selEl.hidden = true; return; }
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
  // Tocar › Do começo
  function fromStart() {
    pick = null; showPick();
    if (loopMode.checked) loopMode.checked = false;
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
    // no Estúdio não há código para ir: a nota toca do compasso dela
    const e = view !== 'studio' && noteAt(d.px, d.py);
    if (e) return goTo(e.line, e.col, true);
    choose({ from: barAtX(d.px) });
  });
  canvas.addEventListener('pointercancel', () => { drag = null; showPick(); });
  window.addEventListener('resize', () => { showPick(); });

  // ---------- as divisórias: a altura da folha, a largura do código e a da coluna da direita (no Estúdio) ----------
  // Cada uma se arrasta e guarda o tamanho no navegador; dois cliques voltam ao padrão (o do CSS)
  const rootStyle = document.documentElement.style;
  const sizes = {
    // a altura do estúdio e da folha (no Dividido), em px
    sheetH: (h) => rootStyle.setProperty('--sheetH', `${h}px`),
    // a largura do código, em % da página (Código e Dividido); a coluna da direita fica com pelo menos 326 px
    codeW: (p) => rootStyle.setProperty('--codeW', `min(${p}%, calc(100% - 326px))`),
    // a largura da coluna da direita, em px (Estúdio); o estúdio fica com pelo menos 360 px
    sideW: (w) => rootStyle.setProperty('--sideW', `min(${w}px, calc(100vw - 366px))`),
  };
  const relayout = () => {
    showPick();
    if (src && playing) moveHead(songTime());
  };
  function divider(el, key, prop, size) {
    const saved = Number(store.get(key));
    if (saved > 0) sizes[prop](saved);
    el.addEventListener('pointerdown', (ev) => {
      if (ev.button !== 0) return;
      ev.preventDefault();
      el.setPointerCapture(ev.pointerId);
      el.classList.add('drag');
      let last = null;
      const move = (e) => { last = size(e); sizes[prop](last); relayout(); };
      const up = () => {
        el.removeEventListener('pointermove', move);
        el.classList.remove('drag');
        if (last !== null) store.set(key, String(last));
      };
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerup', up, { once: true });
      el.addEventListener('pointercancel', up, { once: true });
    });
    el.addEventListener('dblclick', () => {
      rootStyle.removeProperty(`--${prop}`);
      store.set(key, '');
      relayout();
    });
  }
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const mainEl = document.querySelector('main');
  divider(splitEl, KEY_H, 'sheetH', (e) => {
    const top = sheetBox.getBoundingClientRect().bottom;
    return Math.round(clamp(top - e.clientY - 3, 80, window.innerHeight - 160));
  });
  divider($('codeSplit'), KEY_CW, 'codeW', (e) => {
    const r = mainEl.getBoundingClientRect();
    return Math.round(clamp((e.clientX - r.left - 3) / r.width * 100, 260 / r.width * 100, Math.min(85, (r.width - 326) / r.width * 100)) * 10) / 10;
  });
  divider($('sideSplit'), KEY_SW, 'sideW', (e) => Math.round(clamp(window.innerWidth - e.clientX - 3, 260, window.innerWidth - 366)));

  // ---------- o cursor no código: a linha, os compassos, e as notas dela acesas na folha ----------
  function cursorAt() {
    const pos = code.selectionStart || 0, before = code.value.slice(0, pos);
    return { line: (before.match(/\n/g) || []).length + 1, col: pos - before.lastIndexOf('\n') };
  }
  // as notas da linha do cursor (as que ela escreve, ou as que um play dela toca) e a nota debaixo do cursor
  function lineNotes() {
    if (!fresh()) return null;
    const { line, col } = cursorAt();
    const evs = result.events.filter((e) => e.line === line || e.play === line);
    const own = evs.filter((e) => e.line === line && e.col);
    let at = [];
    if (own.length) {
      const c = Math.max(0, ...own.filter((e) => e.col <= col).map((e) => e.col));
      const word = (code.value.split('\n')[line - 1] || '').slice(c - 1).match(/^\S*/)[0];
      if (c && col <= c + word.length) at = own.filter((e) => e.col === c);
    }
    const secs = result.sections.filter((s) => s.line === line); // uma section toca onde o arrange pôr
    return { line, col, evs, at, secs };
  }
  const ranges = (nums) => {
    const out = [];
    for (const n of nums) {
      const r = out[out.length - 1];
      if (r && n === r[1] + 1) r[1] = n; else out.push([n, n]);
    }
    const txt = out.slice(0, 6).map(([a, b]) => (a === b ? `${a}` : `${a}–${b}`)).join(', ');
    return out.length > 6 ? `${txt}…` : txt;
  };
  function cursorMoved() {
    const { line, col } = cursorAt();
    let txt = `linha ${line}, coluna ${col}`;
    const n = lineNotes();
    if (n) {
      if (n.secs.length) {
        const bars = [];
        for (const s of n.secs) for (let i = 0; i < s.bars; i++) bars.push(barOfWn(s.start) + i + 1);
        txt += ` · section ${n.secs[0].name} · compassos ${ranges(bars.sort((a, b) => a - b))}`;
      } else if (n.evs.length) {
        const list = n.at.length ? n.at : n.evs;
        const bars = [...new Set(list.map((e) => barOfWn(e.t) + 1))].sort((a, b) => a - b);
        const insts = [...new Set(list.map((e) => e.inst))].join(', ');
        const what = n.at.length ? `a nota ${n.at[0].midi === null ? 'da batida' : F.theory.noteName(result.key, n.at[0].midi)}` : plural(n.evs.length, 'nota', 'notas');
        txt += ` · ${insts} · ${what} · ${bars.length === 1 ? 'compasso' : 'compassos'} ${ranges(bars)}`;
      }
    } else if (result && !fresh()) txt += ' · o código mudou: Ctrl+Enter mostra os compassos';
    barCursor.textContent = txt;
    drawMarks(n);
  }
  let lastMarks = '';
  // as notas e os pedidos da conversa: uma faixa em cima dos compassos (amarela a nota aberta, azul o pedido,
  // cinza o que já foi resolvido ou respondido). O que está aberto fica por cima: primeiro o cinza, depois o
  // pedido, e a nota por último
  function drawPins(g) {
    const L = sheet.layout, nb = sheet.bars.length;
    const shutOf = (t) => (t.kind === 'note' ? t.done : t.answer !== null);
    const rank = (t) => (shutOf(t) ? 0 : t.kind === 'ask' ? 1 : 2);
    for (const t of talk.notes.slice().sort((x, y) => rank(x) - rank(y))) {
      if (t.from > nb) continue;
      const a = barX(t.from - 1), b = barX(Math.min(t.to, nb));
      const shut = shutOf(t);
      g.fillStyle = shut ? '#7d7a74' : t.kind === 'note' ? '#f2cc60' : '#6ec6ff';
      g.fillRect(a + 1, L.Y.sec - 9, Math.max(3, b - a - 2), 5);
    }
  }
  function drawMarks(n = undefined) {
    if (n === undefined) n = lineNotes();
    const g = marksEl.getContext('2d');
    const pins = sheet ? JSON.stringify(talk.notes.map((t) => [t.kind, t.from, t.to, t.done, t.answer !== null])) : '';
    const key = (n && sheet ? `${n.line}:${n.at.length ? n.at[0].col : 0}` : '') + `|${sheet ? `${result && result.id}:${marksEl.width}` : ''}|${pins}`;
    if (key === lastMarks) return;
    lastMarks = key;
    g.clearRect(0, 0, marksEl.width, marksEl.height);
    if (!sheet) return;
    drawPins(g);
    if (!n) return;
    const L = sheet.layout, x = (wn) => xOf(wn * L.secPerWn);
    for (const s of n.secs) {
      const a = x(s.start), b = x(F.lang.secEnd(result, s));
      g.fillStyle = 'rgba(255, 255, 255, 0.07)';
      g.fillRect(a, L.Y.sec, b - a, L.rollBottom - L.Y.sec);
      g.fillStyle = 'rgba(255, 255, 255, 0.55)';
      g.fillRect(a, L.Y.sec, 2, L.rollBottom - L.Y.sec);
      g.fillRect(b - 2, L.Y.sec, 2, L.rollBottom - L.Y.sec);
    }
    const strong = new Set(n.at);
    const box = (e) => {
      if (e.midi === null || e.midi === undefined) {
        const lane = L.drumNames.indexOf(e.inst);
        if (lane < 0) return null;
        return [x(e.t) - 2, L.Y.drum + lane * L.laneH - 1, 7, 22];
      }
      if (e.midi < L.lo || e.midi > L.hi) return null;
      const a = x(e.t);
      return [a - 1, L.Y.roll + (L.hi - e.midi) * L.rowH - 1, Math.max(4, x(e.t + e.dur) - a + 1), Math.max(4, L.rowH + 2)];
    };
    // as notas da linha com um contorno branco; a nota do cursor, cheia de branco
    g.lineWidth = 3;
    for (const pass of [0, 1]) {
      for (const e of n.evs) {
        if (strong.has(e) !== (pass === 1)) continue;
        const b = box(e);
        if (!b) continue;
        if (pass) { g.fillStyle = '#ffffff'; g.fillRect(b[0] - 1, b[1] - 1, b[2] + 2, b[3] + 2); continue; }
        g.strokeStyle = '#ffffff';
        g.strokeRect(b[0] - 0.5, b[1] - 0.5, b[2] + 1, b[3] + 1);
      }
    }
  }
  for (const ev of ['keyup', 'click', 'focus']) code.addEventListener(ev, cursorMoved);
  document.addEventListener('selectionchange', () => { if (document.activeElement === code) cursorMoved(); });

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
        b.addEventListener('click', () => toggleListen(kind, it.name));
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
  function toggleListen(kind, name) {
    listen[kind].has(name) ? listen[kind].delete(name) : listen[kind].add(name);
    drawChips();
    if (F.studio) F.studio.redraw();
    syncMute();
  }
  // várias de uma vez (as camadas do jogo, no Mixer): uma mistura só
  function setListen(kind, names, on) {
    for (const n of names) { if (on) listen[kind].add(n); else listen[kind].delete(n); }
    drawChips();
    if (F.studio) F.studio.redraw();
    syncMute();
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

  // ---------- a conversa: as notas (note), os pedidos (ask) e as escolhas (choose) do código ----------
  // Lida do texto a cada mudança (sem calcular o som). Cada gesto vira uma mudança pequena no código, com Ctrl+Z.
  const talkList = $('talkList'), talkNote = $('talkNote');
  let talk = F.lang.talk(code.value), talkTimer = 0;
  const LOCKED = 'A linha está travada (lock): tire o lock no código para mudar.';
  const barsText = (a, b) => (a === b ? `compasso ${a}` : `compassos ${a} a ${b}`);
  function talkChanged(now = false) {
    clearTimeout(talkTimer);
    const go = () => { talk = F.lang.talk(code.value); renderTalk(); markLocks(); drawMarks(); };
    if (now) go(); else talkTimer = setTimeout(go, 150);
  }
  // troca uma linha do código (n começa no 1)
  function editLine(n, fn) {
    const ls = code.value.split('\n');
    if (n < 1 || n > ls.length) return;
    const nl = fn(ls[n - 1]);
    if (nl === ls[n - 1]) return;
    ls[n - 1] = nl;
    setCode(ls.join('\n'), { keep: true });
  }
  // apaga uma linha. A força sorteada (vel=0.4..0.7) usa o número da linha: se tem música recuada depois dela, a
  // linha fica vazia no lugar, para nada andar
  function dropLine(n) {
    const ls = code.value.split('\n');
    if (n < 1 || n > ls.length) return;
    if (ls.slice(n).some((l) => /^\s+[^\s#]/.test(l))) ls[n - 1] = ''; else ls.splice(n - 1, 1);
    setCode(ls.join('\n'), { keep: true });
  }
  // os compassos para uma nota nova: os escolhidos na folha, o que está tocando, ou o compasso de onde toca
  function noteBars() {
    if (pick && pick.a !== undefined) return [pick.a + 1, pick.b + 1];
    if (result && src && playing) { const t = songTime(); if (t < result.songSec) { const b = barOfWn(t * result.tempo / 240) + 1; return [b, b]; } }
    if (pick && pick.from !== undefined) return [pick.from + 1, pick.from + 1];
    return null;
  }
  // + Nota: a linha nova vai para o fim do arquivo, onde não muda o número de nenhuma outra
  function addNote() {
    let bars = noteBars();
    if (!bars) {
      const a = prompt('Os compassos da nota: um (9) ou um trecho (9..12). Dica: arraste por eles na folha antes.', '1');
      if (a === null) return;
      const m = /^\s*(\d+)\s*(?:(?:\.\.|-|a)\s*(\d+))?\s*$/.exec(a);
      if (!m) { alert('Escreva um compasso (9) ou um trecho (9..12).'); return; }
      bars = [Number(m[1]), Number(m[2] || m[1])].sort((x, y) => x - y);
    }
    const text = prompt(`Nota para o Claude, ${barsText(bars[0], bars[1])}: o que você ouviu?`, '');
    if (text === null || !text.trim()) return;
    let t = code.value;
    if (t && !t.endsWith('\n')) t += '\n';
    if (!talk.notes.length && t.trim()) t += '\n';
    t += `note ${bars[0] === bars[1] ? bars[0] : `${bars[0]}..${bars[1]}`} ${F.lang.quote(text)}\n`;
    setCode(t, { keep: true });
    talkChanged(true);
  }
  function answer(it, yes) {
    let txt = 'sim';
    if (!yes) {
      const r = prompt('O que não ficou bom? (pode deixar vazio)', '');
      if (r === null) return;
      txt = r.trim() ? `não, ${r.trim()}` : 'não';
    }
    editLine(it.line, (l) => F.lang.setOption(l, 'answer', F.lang.quote(txt)));
    talkChanged(true);
  }
  // trocar a versão: grava o use= e calcula de novo (tocando, continua do mesmo ponto)
  function pickVersion(c, v) {
    editLine(c.line, (l) => F.lang.setOption(l, 'use', v));
    talkChanged(true);
    refresh();
  }
  function renderTalk() {
    talkList.textContent = '';
    const btn = (label, title, run, opts = {}) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = label; b.title = title;
      if (opts.cls) b.className = opts.cls;
      if (opts.locked) { b.disabled = true; b.title = LOCKED; }
      if (opts.pressed !== undefined) b.setAttribute('aria-pressed', String(opts.pressed));
      b.addEventListener('click', run);
      return b;
    };
    const div = (cls, text) => { const d = document.createElement('div'); d.className = cls; if (text !== undefined) d.textContent = text; return d; };
    if (!talk.notes.length && !talk.choices.length) {
      const li = document.createElement('li');
      li.className = 'tiEmpty';
      li.textContent = 'Nada ainda. Arraste por uns compassos na folha e aperte + Nota para apontar um trecho ao Claude.';
      talkList.appendChild(li);
      return;
    }
    for (const it of talk.notes) {
      const li = document.createElement('li');
      const st = it.kind === 'note' ? (it.done ? 'done' : 'open') : (it.answer !== null ? 'done' : 'open');
      li.className = `ti ${it.kind} ${st}`;
      const head = div('tiHead');
      const tag = document.createElement('span');
      tag.className = 'tag'; tag.textContent = it.kind === 'note' ? (it.done ? 'nota resolvida' : 'nota') : (it.answer !== null ? 'pedido respondido' : 'pedido do Claude');
      const where = document.createElement('span');
      where.className = 'where'; where.textContent = barsText(it.from, it.to);
      head.append(tag, where, div('grow'),
        btn('▶', `Repete ${barsText(it.from, it.to)}`, () => { const nb = result ? result.bars.length : Infinity; if (it.from <= nb) choose({ a: it.from - 1, b: Math.min(it.to, nb) - 1 }); }, { cls: 'mini' }),
        btn(`linha ${it.line}`, 'Ir à linha no código', () => goTo(it.line, 1), { cls: 'mini link' }));
      li.append(head, div('tiText', it.text));
      const acts = div('tiActs');
      if (it.kind === 'note') {
        if (it.done) li.appendChild(div('tiDone', it.doneText ? `O Claude: ${it.doneText}` : 'O Claude marcou como resolvida.'));
        if (it.done) acts.appendChild(btn('reabrir', 'Não ficou bom: tira o done e a nota volta para o Claude', () => { editLine(it.line, (l) => F.lang.setOption(l, 'done', null)); talkChanged(true); }, { locked: it.lock }));
        acts.appendChild(btn('apagar', it.done ? 'Ficou bom: apaga a nota' : 'Apaga a nota', () => { dropLine(it.line); talkChanged(true); }, { locked: it.lock }));
      } else {
        if (it.answer !== null) li.appendChild(div('tiDone', `Você: ${it.answer}`));
        acts.append(
          btn('sim', 'Responde sim', () => answer(it, true), { locked: it.lock, pressed: it.answer !== null && /^sim\b/i.test(it.answer) }),
          btn('não…', 'Responde não, com um recado (opcional)', () => answer(it, false), { locked: it.lock, pressed: it.answer !== null && /^não\b/i.test(it.answer) }));
      }
      li.appendChild(acts);
      talkList.appendChild(li);
    }
    for (const c of talk.choices) {
      const li = document.createElement('li');
      li.className = 'ti choose';
      const head = div('tiHead');
      const tag = document.createElement('span');
      tag.className = 'tag'; tag.textContent = 'versões';
      const where = document.createElement('span');
      where.className = 'where'; where.textContent = `pattern ${c.name}`;
      head.append(tag, where, div('grow'), btn(`linha ${c.line}`, 'Ir à linha no código', () => goTo(c.line, 1), { cls: 'mini link' }));
      const acts = div('tiActs');
      for (const v of c.versions) acts.appendChild(btn(v, `Toca a versão ${v} (${v === 'a' ? `pattern ${c.name}` : `pattern ${c.name}:${v}`})`, () => { if (v !== c.use) pickVersion(c, v); }, { locked: c.lock, pressed: v === c.use, cls: 'ver' }));
      li.append(head, acts);
      talkList.appendChild(li);
    }
  }
  // o número das linhas travadas ganha uma marca
  function markLocks() {
    const now = new Set();
    for (const l of talk.locks) for (let i = l.from; i <= l.to; i++) now.add(i);
    for (const i of lockedLines) if (!now.has(i)) { const d = gLine(i); if (d) d.classList.remove('lock'); }
    for (const i of now) { const d = gLine(i); if (d) d.classList.add('lock'); }
    lockedLines = now;
  }
  talkNote.addEventListener('click', addNote);

  // ---------- os avisos e erros: clicar leva à linha ----------
  const warnItem = (w) => ({ cls: 'warn', text: w.message, line: w.line, col: w.col });
  let firstItem = null;
  function showMessages(items) {
    msgs.textContent = '';
    for (const it of items) {
      const li = document.createElement('li');
      li.className = it.cls; li.textContent = it.text;
      if (it.line) { li.title = 'Ir para a linha'; li.addEventListener('click', () => goTo(it.line, it.col)); }
      msgs.appendChild(li);
    }
    setMarks(items);
    // a barra de baixo: o erro, ou quantos avisos
    const err = items.find((it) => it.cls === 'err'), warns = items.filter((it) => it.cls === 'warn');
    firstItem = err || warns.find((it) => it.line) || null;
    barWarn.hidden = !items.length;
    barWarn.className = 'warnBtn ' + (err ? 'err' : warns.length ? 'warn' : 'ok');
    barWarn.textContent = err ? (err.line ? `erro na linha ${err.line}` : 'erro') : warns.length ? plural(warns.length, 'aviso', 'avisos') : items.some((it) => it.cls === 'wait') ? 'avisos…' : 'sem avisos';
    barWarn.title = firstItem ? 'Ir para a linha' : '';
  }
  barWarn.addEventListener('click', () => { if (firstItem) goTo(firstItem.line, firstItem.col); });

  // word: selecionar só a palavra da coluna (a nota de um pattern); senão, da coluna ao fim da linha.
  // No Estúdio, o código aparece (a vista Dividido) para mostrar a linha.
  function goTo(line, col, word = false) {
    if (view === 'studio') setView('split');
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
    cursorMoved();
  }

  // ---------- baixar: sempre a música inteira ----------
  function downloadBlob(blob, name) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  }
  const download = (x, name) => downloadBlob(new Blob([F.fx.encodeWav(x.L, x.R, result.sr)], { type: 'audio/wav' }), name);
  const dlWav = () => { if (fresh()) download(result.full, `${current}.wav`); };
  const dlLoopWav = () => { if (fresh() && result.loop) download(result.loop, `${current}_loop.wav`); };
  // o MIDI: as notas de cada instrumento numa trilha, para levar a outro programa (o mesmo do -o musica.mid)
  const dlMidi = () => {
    if (!fresh()) return;
    let score;
    try { score = F.lang.parse(code.value, `${current}.ferret`); } catch (e) { return; }
    if (!score.music) return;
    downloadBlob(new Blob([F.midi.encode(score, current).bytes], { type: 'audio/midi' }), `${current}.mid`);
  };
  // a partitura: cada instrumento na sua pauta, para o MuseScore Studio tocar e imprimir (o mesmo do -o .musicxml)
  const dlScore = () => {
    if (!fresh()) return;
    let score;
    try { score = F.lang.parse(code.value, `${current}.ferret`); } catch (e) { return; }
    if (!score.music) return;
    downloadBlob(new Blob([F.partitura.encode(score, current).text], { type: 'application/vnd.recordare.musicxml+xml' }), `${current}.musicxml`);
  };
  dl.addEventListener('click', dlWav);
  dlLoop.addEventListener('click', dlLoopWav);

  playBtn.addEventListener('click', play);
  stopBtn.addEventListener('click', () => stopAudio());
  loopMode.addEventListener('change', () => {
    if (loopMode.checked && pick) { pick = null; showPick(); }
    if (src) startAudio();
  });

  // ---------- as vistas: Código, Dividido e Estúdio ----------
  const VIEWS = { code: 'Código', split: 'Dividido', studio: 'Estúdio' };
  let view = store.get(KEY_VIEW);
  if (!VIEWS[view]) view = 'split';
  const viewBtns = [...document.querySelectorAll('#views button')];
  function setView(v) {
    if (!VIEWS[v]) return;
    view = v;
    document.documentElement.dataset.view = v;
    store.set(KEY_VIEW, v);
    for (const b of viewBtns) b.setAttribute('aria-pressed', String(b.dataset.view === v));
    // a folha mudou de tamanho: o que vai por cima dela anda junto
    requestAnimationFrame(() => {
      showPick();
      if (src && playing) moveHead(songTime());
      else headEl.hidden = true;
    });
  }
  for (const b of viewBtns) b.addEventListener('click', () => setView(b.dataset.view));

  // a ajuda (F1) e os atalhos (Shift+F1 ou Ctrl+?): dois painéis à direita, por cima da página, no mesmo lugar.
  // Abrir um fecha o outro; Esc fecha. O painel não trava a página: dá para ler e tocar ao mesmo tempo.
  const panels = { help: $('help'), keys: $('keys') };
  let keysBuilt = false, panelBack = null;
  $('helpVer').textContent = VERSION;
  const panelOpen = () => Object.keys(panels).find((k) => !panels[k].hidden) || null;
  // on: true abre, false fecha, sem nada troca. Ao abrir os atalhos, o cursor vai para a busca; ao fechar, volta para onde estava.
  function togglePanel(name, on) {
    const el = panels[name], open = on === undefined ? el.hidden : !!on;
    if (open === !el.hidden) return;
    if (open) {
      for (const k in panels) if (k !== name) panels[k].hidden = true;
      document.documentElement.style.setProperty('--topH', `${Math.round(document.querySelector('.top').getBoundingClientRect().bottom)}px`);
      if (name === 'keys' && !keysBuilt) { F.atalhos.build($('keysBody')); keysBuilt = true; }
      if (!panelBack) panelBack = document.activeElement;
      el.hidden = false;
      if (name === 'keys') { $('keysFind').focus(); $('keysFind').select(); }
    } else {
      el.hidden = true;
      const a = document.activeElement;
      if (!panelOpen() && (!a || a === document.body || el.contains(a))) {
        if (panelBack && panelBack !== document.body && panelBack.isConnected && panelBack.focus) panelBack.focus({ preventScroll: true });
        else if (a && el.contains(a)) a.blur();
      }
      if (!panelOpen()) panelBack = null;
    }
  }
  $('helpClose').addEventListener('click', () => togglePanel('help', false));
  $('keysClose').addEventListener('click', () => togglePanel('keys', false));
  $('keysFind').addEventListener('input', () => F.atalhos.filter($('keysBody'), $('keysFind').value));

  // ---------- os menus ----------
  const THEMES = { dark: 'Escuro', light: 'Claro', system: 'Do sistema' };
  const menus = F.menu.menubar($('menubar'), [
    { label: 'Arquivo', items: () => [
      { label: pasta ? 'Novo…' : 'Novo', icon: 'novo', run: newFile },
      { label: pasta ? 'Abrir da pasta' : 'Abrir…', icon: 'abrir', key: 'Ctrl+O', run: openDialog },
      { label: pasta ? 'Gravar agora' : 'Salvar (baixa o .ferret)', icon: 'salvar', key: 'Ctrl+S', run: saveNow, enabled: !pasta || !!curPath },
      { label: 'Baixar todas (.zip)', icon: 'zip', visible: !pasta, enabled: songs.files.size > 1, run: zipSongs },
      { label: 'Renomear esta música…', icon: 'renomear', visible: !pasta, run: renameSong },
      { label: 'Excluir esta música…', icon: 'excluir', visible: !pasta, enabled: songs.files.size > 1, run: deleteSong },
      '-',
      { label: 'Exemplos', icon: 'exemplos', visible: !pasta, sub: () => F.examples.map((ex) => ({ label: ex.title, radio: true, on: current === ex.name, run: () => openExample(ex.name) })) },
      { head: pasta ? `Na pasta ${pasta.name}` : '', visible: !!pasta },
      ...(pasta ? pasta.list().slice(0, 40).map((p) => ({ label: p, icon: 'pasta', radio: true, on: p === curPath, run: () => openPath(p) })) : []),
      '-',
      { label: 'Baixar WAV', icon: 'baixar', run: dlWav, enabled: fresh() },
      { label: 'Baixar o loop', icon: 'loop', run: dlLoopWav, enabled: fresh() && !!result.loop },
      { label: 'Baixar MIDI (só as notas)', icon: 'midi', run: dlMidi, enabled: fresh() },
      { label: 'Baixar a partitura (MusicXML)', icon: 'partitura', run: dlScore, enabled: fresh() },
    ] },
    { label: 'Editar', items: () => [
      { label: 'Desfazer', icon: 'desfazer', key: 'Ctrl+Z', run: () => editCmd('undo') },
      { label: 'Refazer', icon: 'refazer', key: 'Ctrl+Y', run: () => editCmd('redo') },
      '-',
      { label: 'Ir para a linha…', icon: 'irPara', key: 'Ctrl+G', run: askLine },
    ] },
    { label: 'Tocar', items: () => [
      { label: 'Tocar', icon: 'tocar', key: 'Ctrl+Enter', run: play },
      { label: 'Parar', icon: 'parar', key: 'Esc', run: () => stopAudio(), enabled: !!src },
      { label: 'Do começo', icon: 'doComeco', run: fromStart },
      '-',
      { label: 'Repetir o loop', icon: 'loop', on: loopMode.checked, run: () => { loopMode.checked = !loopMode.checked; loopMode.dispatchEvent(new Event('change')); } },
    ] },
    { label: 'Exibir', items: () => [
      ...Object.keys(VIEWS).map((v) => ({ label: VIEWS[v], icon: { code: 'vistaCodigo', split: 'vistaDividida', studio: 'vistaEstudio' }[v], radio: true, on: view === v, run: () => setView(v) })),
      '-',
      { head: 'Tema' },
      ...Object.keys(THEMES).map((t) => ({ label: THEMES[t], icon: { dark: 'lua', light: 'sol', system: 'sistema' }[t], radio: true, on: F.theme.pref() === t, run: () => F.theme.set(t) })),
    ] },
    { label: 'Ajuda', items: () => [
      { label: 'A linguagem em um minuto', icon: 'ajuda', key: 'F1', on: !panels.help.hidden, run: () => togglePanel('help') },
      { label: 'Atalhos do teclado', icon: 'atalhos', key: 'Shift+F1', on: !panels.keys.hidden, run: () => togglePanel('keys') },
      '-',
      { label: 'O guia, passo a passo (no GitHub)', icon: 'guia', run: () => window.open(REF_URL.replace('referencia.md', 'README.md'), '_blank', 'noopener') },
      { label: 'A referência (no GitHub)', icon: 'guia', run: () => window.open(REF_URL, '_blank', 'noopener') },
      { label: 'O Ferret no GitHub', icon: 'link', run: () => window.open('https://github.com/brlebtag/Ferret', '_blank', 'noopener') },
    ] },
  ]);

  code.setSelectionRange(0, 0); // o cursor começa no alto, e não no fim do texto
  talkChanged(true);
  buildGutter(true);
  showSheet();
  fillSongs();
  showName();
  showMessages([]);
  setView(view);
  cursorMoved();
  // o estúdio (js/studio.js): mexe no código pelas trocas pequenas, com o Ctrl+Z
  F.studio.init({
    text: () => code.value,
    setText: (t) => setCode(t, { keep: true }),
    file: fileLabel, refresh, choose, goTo, preview, toggleListen, setListen,
    pick: () => pick, listen: () => listen, result: () => result,
    songTime: () => (src && playing ? songTime() : null),
    popup: (items, x, y) => menus.popup(items, x, y),
    tabChanged: () => requestAnimationFrame(() => {
      showPick();
      if (src && playing) moveHead(songTime()); else headEl.hidden = true;
    }),
  });
  F.app = {
    play, stopAudio, goTo, choose, setView, openPath, newFile, refresh, addNote, answer, pickVersion,
    get talk() { return talk; },
    songTime: () => (src && playing ? songTime() : null),
    get result() { return result; }, get sheet() { return sheet; }, get pick() { return pick; }, listen,
    get view() { return view; }, get pasta() { return pasta; }, get file() { return fileLabel(); },
  };
})(globalThis.Ferret = globalThis.Ferret || {});
