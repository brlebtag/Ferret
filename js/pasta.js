/* Ferret — o modo pasta na página (npm run web -- --dir pasta): os .ferret da pasta, lidos e gravados no disco
   pelo cli/web.js. Grava meio segundo depois da última mudança, uma gravação de cada vez, e avisa quando outro
   programa (o Claude) grava ou apaga um arquivo. Não sabe nada da página: quem decide o que fazer com cada
   mudança é o js/app.js. Fora do próprio computador (o GitHub Pages, o arquivo aberto direto), não há pasta. */
(function (F) {
  'use strict';
  const here = () => typeof location !== 'undefined' && /^https?:$/.test(location.protocol)
    && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);

  // onChange({ path, text, before, isNew }) ou ({ path, gone: true }): um arquivo mudou no disco, por outro programa
  // onState(path, { kind: 'ok' | 'busy' | 'err', text }): como está a gravação do arquivo; path null é a conexão
  async function connect({ onChange, onState }) {
    if (!here()) return null;
    let info;
    try {
      const r = await fetch('__dir/info', { cache: 'no-store' });
      if (!r.ok) return null;
      info = await r.json();
    } catch (e) { return null; }
    if (!info || !info.dir) return null;

    const files = new Map(Object.entries(info.files)); // o texto mais novo de cada arquivo (o seu, ou o do disco)
    const disk = new Map(files); // o texto que está no disco (o último lido ou gravado)
    const writing = new Map(); // o que está indo para o disco agora
    const wanted = new Map(); // o que espera a vez de ir
    const errors = new Map();
    let timer = 0, chain = Promise.resolve();
    const tell = (p) => onState && onState(p, state(p));
    function state(p) {
      if (!info.local) return { kind: 'err', text: 'só para ver: este computador não grava na pasta' };
      if (errors.has(p)) return { kind: 'err', text: errors.get(p) };
      if (writing.has(p) || wanted.has(p)) return { kind: 'busy', text: 'gravando…' };
      return { kind: 'ok', text: 'gravado' };
    }

    async function write(p, text) {
      if (!info.local) return false;
      if (disk.get(p) === text && !errors.has(p)) return true;
      writing.set(p, text);
      tell(p);
      try {
        const r = await fetch('__dir/file?p=' + encodeURIComponent(p), { method: 'PUT', body: text, keepalive: text.length < 60000 });
        if (!r.ok) { errors.set(p, `não gravei: ${await r.text()}`); return false; }
        disk.set(p, text);
        errors.delete(p);
        return true;
      } catch (e) {
        errors.set(p, 'não gravei (o servidor parou?)');
        return false;
      } finally {
        if (writing.get(p) === text) writing.delete(p);
        tell(p);
      }
    }
    // grava o que espera, uma gravação de cada vez (duas ao mesmo tempo poderiam chegar fora de ordem)
    function flush() {
      clearTimeout(timer);
      const all = [...wanted];
      wanted.clear();
      const run = chain.then(async () => {
        let ok = true;
        for (const [p, t] of all) ok = (await write(p, t)) && ok;
        return ok;
      });
      chain = run.catch(() => false);
      return run;
    }
    // o texto novo do arquivo p (o que você escreveu): vai para o disco meio segundo depois da última mudança
    function schedule(p, text) {
      files.set(p, text);
      if (disk.get(p) === text && !errors.has(p) && !writing.has(p)) { wanted.delete(p); tell(p); return; }
      wanted.set(p, text);
      tell(p);
      clearTimeout(timer);
      timer = setTimeout(flush, 500);
    }
    // um arquivo novo: vai para o disco na hora
    async function create(p, text) {
      files.set(p, text);
      wanted.set(p, text);
      return flush();
    }

    // um arquivo mudou no disco: lê, e avisa se não foi a nossa própria gravação
    async function changed(p, gone) {
      if (gone) {
        if (!files.has(p)) return;
        files.delete(p); disk.delete(p); wanted.delete(p);
        onChange({ path: p, gone: true });
        return;
      }
      let text;
      try {
        const r = await fetch('__dir/raw?p=' + encodeURIComponent(p), { cache: 'no-store' });
        if (!r.ok) return;
        text = await r.text();
      } catch (e) { return; }
      if (text === disk.get(p) || text === writing.get(p)) return; // a nossa própria gravação
      const before = disk.get(p), isNew = !files.has(p);
      disk.set(p, text);
      files.set(p, text);
      wanted.delete(p);
      onChange({ path: p, text, before, isNew });
    }
    let lost = false;
    const es = new EventSource('__dir/events');
    es.onmessage = (ev) => {
      let m;
      try { m = JSON.parse(ev.data); } catch (e) { return; }
      if (m && m.path) changed(m.path, m.gone);
    };
    es.onerror = () => {
      if (lost) return;
      lost = true;
      onState && onState(null, { kind: 'err', text: 'sem contato com a pasta (o servidor parou?)' });
    };
    // voltou o contato: o que mudou enquanto isso chega como mudança
    es.onopen = async () => {
      if (!lost) return;
      lost = false;
      onState && onState(null, { kind: 'ok', text: '' });
      try {
        const now = await (await fetch('__dir/info', { cache: 'no-store' })).json();
        for (const p of files.keys()) if (!(p in now.files)) changed(p, true);
        for (const p of Object.keys(now.files)) if (now.files[p] !== disk.get(p)) changed(p, false);
      } catch (e) { /* tenta de novo na próxima volta */ }
    };
    // fechar a página (ou trocar de aba) grava o que falta
    addEventListener('pagehide', () => { if (wanted.size) flush(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden && wanted.size) flush(); });

    return {
      name: info.name, local: info.local, files,
      list: () => [...files.keys()].sort((a, b) => a.localeCompare(b)),
      onDisk: (p) => disk.get(p),
      pending: (p) => wanted.has(p) || writing.has(p),
      state, schedule, flush, create,
    };
  }

  F.pasta = { connect };
})(globalThis.Ferret = globalThis.Ferret || {});
