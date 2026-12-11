/* Ferret — a thread que calcula o som, para a página não travar. Carrega os mesmos módulos da linha de comando,
   com o mesmo ?v= da página (vem no endereço deste arquivo). O trabalho em si está em js/job.js. */
'use strict';
const V = self.location.search || '';
importScripts(...['theory', 'lang', 'synth', 'fx', 'render', 'midi', 'partitura', 'musescore', 'analyze', 'check', 'font', 'raster', 'sheet', 'job'].map((m) => `${m}.js${V}`));

const eng = self.Ferret.job.engine((msg, transfer) => self.postMessage(msg, transfer || []));
self.onmessage = (ev) => eng.handle(ev.data);
