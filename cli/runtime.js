/* Ferret — carrega o motor da página no Node. Os módulos de js/ são scripts de navegador que põem o que
   fazem em globalThis.Ferret; aqui eles só são carregados na ordem. Usado pela linha de comando e pelos testes. */
'use strict';
const path = require('path');

const MODULES = ['theory', 'lang', 'edit', 'synth', 'fx', 'render', 'efeitos', 'jogo', 'midi', 'partitura', 'musescore', 'analyze', 'check', 'font', 'raster', 'sheet', 'report'];

if (!globalThis.Ferret || !globalThis.Ferret.report) {
  for (const f of MODULES) require(path.join(__dirname, '..', 'js', f + '.js'));
}

module.exports = { F: globalThis.Ferret, MODULES };
