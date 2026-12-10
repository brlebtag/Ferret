/* Ferret — as músicas guardadas neste navegador (a página), como os desenhos do Weasel: o nome e o texto de cada
   uma (ferret.files) e a que está aberta (ferret.current). Aqui fica só a regra, sem a página: o teste
   (test/musicas.js) usa um guardado de mentira. store: { get(chave), set(chave, valor) → false se não coube }. */
(function (F) {
  'use strict';
  const KEY = 'ferret.files', KEY_CUR = 'ferret.current';
  // o guardado de antes da 0.24.0: uma música só, o código e o nome dela
  const OLD = 'ferret.code', OLD_NAME = 'ferret.example';

  const withExt = (name) => (/\.ferret$/i.test(name) ? name : `${name}.ferret`);
  const baseName = (file) => file.replace(/\.ferret$/i, '');
  // a lista, em ordem alfabética
  const sorted = (files) => [...files.keys()].sort((a, b) => a.localeCompare(b, 'pt-BR'));

  // Lê a lista: { files: Map nome → texto, current: o nome aberto, migrated }. Na primeira vez, a música guardada
  // de antes vira a primeira da lista, com o nome dela (migrated: true); sem nada guardado, o primeiro exemplo
  function load(store, examples) {
    const files = new Map();
    let saved = null;
    try { saved = JSON.parse(store.get(KEY) || 'null'); } catch (e) { saved = null; }
    if (saved && typeof saved === 'object') for (const [k, v] of Object.entries(saved)) if (typeof v === 'string') files.set(withExt(k), v);
    if (files.size) {
      const cur = store.get(KEY_CUR);
      return { files, current: files.has(cur) ? cur : sorted(files)[0], migrated: false };
    }
    const old = store.get(OLD);
    if (old && old.trim()) {
      const name = withExt(store.get(OLD_NAME) || 'musica');
      files.set(name, old);
      return { files, current: name, migrated: true };
    }
    const ex = examples[0];
    files.set(withExt(ex.name), ex.text);
    return { files, current: withExt(ex.name), migrated: false };
  }

  // grava a lista e a aberta; false: não coube (o navegador dá uns 5 MB para a página)
  function save(store, files, current) {
    const a = store.set(KEY, JSON.stringify(Object.fromEntries(files)));
    const b = store.set(KEY_CUR, current);
    return a !== false && b !== false;
  }

  // um nome livre: musica.ferret, musica2.ferret, musica3.ferret…
  function uniqueName(files, base = 'musica.ferret') {
    base = withExt(base);
    if (!files.has(base)) return base;
    const stem = baseName(base);
    for (let i = 2; ; i++) if (!files.has(`${stem}${i}.ferret`)) return `${stem}${i}.ferret`;
  }

  // o nome que a pessoa digitou (Renomear): sem espaços nas pontas e com o .ferret no fim. { name } ou { error }
  function cleanName(text) {
    const t = String(text || '').trim();
    if (!t) return { error: 'o nome está vazio' };
    if (/[\\/:*?"<>|]/.test(t)) return { error: `"${t}": o nome não pode ter / \\ : * ? " < > |` };
    if (/^\./.test(t)) return { error: `"${t}": o nome não pode começar com um ponto` };
    return { name: withExt(t) };
  }

  F.musicas = { load, save, uniqueName, cleanName, sorted, withExt, baseName, KEY, KEY_CUR };
})(globalThis.Ferret = globalThis.Ferret || {});
