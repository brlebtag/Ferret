#!/usr/bin/env node
/* Ferret — a versão anda junta: package.json e os ?v= do index.html (que fazem o navegador baixar os arquivos novos).
     npm run versao 0.2.0              troca nos dois
     node tools/versao.js --check      só confere se batem (o npm test usa) */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PKG = path.join(ROOT, 'package.json');
const HTML = path.join(ROOT, 'index.html');
const arg = process.argv[2];

const pkg = JSON.parse(fs.readFileSync(PKG, 'utf8'));
const html = fs.readFileSync(HTML, 'utf8');
const found = [...html.matchAll(/\?v=([0-9]+\.[0-9]+\.[0-9]+)/g)].map((m) => m[1]);

if (arg === '--check' || !arg) {
  const bad = found.filter((v) => v !== pkg.version);
  if (!found.length) { console.error('index.html sem nenhum ?v=: os arquivos de js/ e css/ precisam do ?v= da versão'); process.exitCode = 1; }
  else if (bad.length) { console.error(`index.html tem ?v=${bad[0]}, e o package.json diz ${pkg.version}: rode npm run versao ${pkg.version}`); process.exitCode = 1; }
  else if (!arg) console.log(`versão ${pkg.version} (${found.length} ?v= no index.html)`);
} else {
  if (!/^[0-9]+\.[0-9]+\.[0-9]+$/.test(arg)) { console.error(`"${arg}" não é uma versão (use 0.2.0)`); process.exit(2); }
  pkg.version = arg;
  fs.writeFileSync(PKG, JSON.stringify(pkg, null, 2) + '\n');
  fs.writeFileSync(HTML, html.replace(/\?v=[0-9]+\.[0-9]+\.[0-9]+/g, `?v=${arg}`));
  console.log(`versão ${arg}: package.json e ${found.length} ?v= no index.html`);
}
