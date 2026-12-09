#!/usr/bin/env node
/* Ferret — gera js/examples.js (os exemplos da página) a partir de exemplos/*.ferret.
   A página abre direto do disco (file://), onde não dá para ler outros arquivos; por isso os exemplos vão dentro de um .js.
     npm run exemplos        regrava js/examples.js
     node tools/exemplos.js --check   só confere se está em dia (o npm test usa) */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DIR = path.join(ROOT, 'exemplos');
const OUT = path.join(ROOT, 'js', 'examples.js');

function build() {
  const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.ferret')).sort();
  const items = files.map((f) => {
    const text = fs.readFileSync(path.join(DIR, f), 'utf8').replace(/\r\n/g, '\n');
    // o título é a primeira linha de comentário, sem o "#"
    const title = (/^#\s*(.+)$/m.exec(text) || [null, f])[1].split(' — ')[0].trim();
    return `    { name: ${JSON.stringify(f.replace(/\.ferret$/, ''))}, title: ${JSON.stringify(title)}, text: ${JSON.stringify(text)} },`;
  });
  return `/* Ferret — os exemplos da página. GERADO por tools/exemplos.js a partir de exemplos/*.ferret: não edite aqui
   (mude o .ferret e rode npm run exemplos). */
(function (F) {
  'use strict';
  F.examples = [
${items.join('\n')}
  ];
})(globalThis.Ferret = globalThis.Ferret || {});
`;
}

const want = build();
if (process.argv.includes('--check')) {
  const have = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
  if (have !== want) {
    console.error('js/examples.js não bate com exemplos/*.ferret: rode npm run exemplos');
    process.exitCode = 1;
  }
} else {
  fs.writeFileSync(OUT, want);
  console.log(`js/examples.js: ${want.split('{ name:').length - 1} exemplos`);
}
