/* Ferret — carrega o motor da página no Node. Os módulos de js/ são scripts de navegador que põem o que
   fazem em globalThis.Ferret; aqui eles só são carregados na ordem. Usado pela linha de comando e pelos testes. */
'use strict';
const path = require('path');

const MODULES = ['theory', 'lang', 'synth', 'fx', 'render', 'check'];

if (!globalThis.Ferret || !globalThis.Ferret.check) {
  for (const f of MODULES) require(path.join(__dirname, '..', 'js', f + '.js'));
}

module.exports = { F: globalThis.Ferret, MODULES };
