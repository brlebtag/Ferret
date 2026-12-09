/* Ferret — a thread que calcula o som, para a página não travar. Carrega os mesmos módulos da linha de comando,
   com o mesmo ?v= da página (vem no endereço deste arquivo). */
'use strict';
const V = self.location.search || '';
importScripts(...['theory', 'lang', 'synth', 'fx', 'render', 'analyze', 'check', 'job'].map((m) => `${m}.js${V}`));

self.onmessage = (ev) => {
  const { id, text, file } = ev.data;
  let res;
  try {
    res = self.Ferret.job.run(text, file);
  } catch (e) {
    res = { ok: false, error: { message: `erro dentro do Ferret: ${e.message}`, line: 0, col: 0 }, warnings: [] };
  }
  res.id = id;
  const transfer = [];
  if (res.ok) {
    transfer.push(res.L.buffer, res.R.buffer);
    if (res.loop) transfer.push(res.loop.L.buffer, res.loop.R.buffer);
  }
  self.postMessage(res, transfer);
};
