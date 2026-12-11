#!/usr/bin/env node
/* Ferret — confere o modo pasta do servidor (npm run web -- --dir): liga o cli/web.js numa pasta temporária e
   confere ler a lista, ler e gravar um .ferret, recusar o que não pode (outro tipo de arquivo, um caminho fora da
   pasta, uma pasta escondida) e o aviso de mudança. Roda no npm test. */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');
const { start } = require('../cli/web.js');

const problems = [];
const check = (ok, what) => { if (!ok) problems.push(what); };

// espera a primeira mensagem de mudança (Server-Sent Events) que satisfaz want
function listen(port) {
  const got = [];
  let wake = null;
  const req = http.get({ host: '127.0.0.1', port, path: '/__dir/events' }, (res) => {
    let buf = '';
    res.setEncoding('utf8');
    res.on('data', (c) => {
      buf += c;
      let i;
      while ((i = buf.indexOf('\n\n')) >= 0) {
        const block = buf.slice(0, i);
        buf = buf.slice(i + 2);
        const m = /^data: (.*)$/m.exec(block);
        if (m) { got.push(JSON.parse(m[1])); if (wake) wake(); }
      }
    });
  });
  req.on('error', () => {});
  return {
    ready: new Promise((ok) => req.once('response', ok)),
    wait(want, ms = 4000) {
      return new Promise((ok) => {
        const end = setTimeout(() => { wake = null; ok(null); }, ms);
        const look = () => { const hit = got.find(want); if (hit) { clearTimeout(end); wake = null; ok(hit); } };
        wake = look;
        look();
      });
    },
    close: () => req.destroy(),
  };
}

(async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ferret-web-'));
  const put = (p, t) => { fs.mkdirSync(path.dirname(path.join(tmp, p)), { recursive: true }); fs.writeFileSync(path.join(tmp, p), t); };
  put('a.ferret', '\uFEFFarrange a\n');
  put('sub/b.ferret', 'arrange b\n');
  put('notas.txt', 'não é música');
  put('.escondida/c.ferret', 'arrange c\n');
  put('node_modules/d.ferret', 'arrange d\n');

  const srv = await start({ port: 0, dir: tmp, quiet: true });
  const base = `http://127.0.0.1:${srv.port}`;
  const ev = listen(srv.port);
  try {
    // a lista: só os .ferret, sem as pastas escondidas e sem o node_modules; a marca BOM sai
    const info = await (await fetch(`${base}/__dir/info`)).json();
    check(info.dir === true && info.name === path.basename(tmp), `info: a pasta (${JSON.stringify([info.dir, info.name])})`);
    check(JSON.stringify(Object.keys(info.files)) === '["a.ferret","sub/b.ferret"]', `info: a lista (${Object.keys(info.files).join(', ')})`);
    check(info.files['a.ferret'] === 'arrange a\n', 'info: a marca BOM do começo do arquivo devia sair');
    check(info.local === true, 'info: o próprio computador devia poder gravar');

    // ler
    const raw = await fetch(`${base}/__dir/raw?p=sub/b.ferret`);
    check(raw.status === 200 && (await raw.text()) === 'arrange b\n', 'raw: ler sub/b.ferret');
    for (const [p, why] of [['../package.json', 'fora da pasta'], ['notas.txt', 'outro tipo de arquivo'], ['.escondida/c.ferret', 'pasta escondida'], ['nada.ferret', 'arquivo que não existe']]) {
      const r = await fetch(`${base}/__dir/raw?p=${encodeURIComponent(p)}`);
      check(r.status >= 400, `raw: ${p} (${why}) devia ser recusado, veio ${r.status}`);
    }

    // gravar: um .ferret novo numa subpasta nova, e o aviso de mudança chega
    await ev.ready;
    const w = await fetch(`${base}/__dir/file?p=novo/c.ferret`, { method: 'PUT', body: 'arrange c\n' });
    check(w.status === 200, `file: gravar novo/c.ferret (veio ${w.status})`);
    check(fs.existsSync(path.join(tmp, 'novo', 'c.ferret')) && fs.readFileSync(path.join(tmp, 'novo', 'c.ferret'), 'utf8') === 'arrange c\n', 'file: novo/c.ferret devia estar no disco');
    for (const [p, why] of [['../fora.ferret', 'fora da pasta'], ['notas.txt', 'outro tipo de arquivo'], ['.escondida/x.ferret', 'pasta escondida'], ['C:/x.ferret', 'caminho do disco']]) {
      const r = await fetch(`${base}/__dir/file?p=${encodeURIComponent(p)}`, { method: 'PUT', body: 'x' });
      check(r.status === 403, `file: gravar ${p} (${why}) devia ser recusado, veio ${r.status}`);
    }
    check(!fs.existsSync(path.join(tmp, '..', 'fora.ferret')), 'file: gravou fora da pasta');

    // o som do MuseScore (sound=musescore), guardado ao lado da música: a página lê; o que não pode é recusado
    put('sub/b.musescore/piano.wav', 'RIFF de mentira');
    const ms = (q, o) => fetch(`${base}/__dir/musescore?${q}`, o);
    const snd = await ms('p=sub/b.ferret&part=piano');
    check(snd.status === 200 && snd.headers.get('content-type') === 'audio/wav' && (await snd.text()) === 'RIFF de mentira', `musescore: ler o som guardado de sub/b.ferret (veio ${snd.status})`);
    for (const [q, want, why] of [['p=sub/b.ferret&part=coro', 404, 'parte sem som'], ['p=sub/b.ferret&part=../a', 400, 'parte com caminho'], ['p=notas.txt&part=piano', 403, 'não é .ferret'], ['p=../fora.ferret&part=piano', 403, 'fora da pasta']]) {
      const r = await ms(q);
      check(r.status === want, `musescore: ${q} (${why}) devia dar ${want}, veio ${r.status}`);
    }
    const none = await ms('p=sub/b.ferret', { method: 'POST', body: JSON.stringify({ parts: [] }) });
    check(none.status === 200 && JSON.stringify((await none.json()).ready) === '[]', `musescore: pedir nenhuma parte (veio ${none.status})`);

    // outro programa grava: a página fica sabendo; apagar também avisa
    fs.writeFileSync(path.join(tmp, 'sub', 'b.ferret'), 'arrange b b\n');
    const m1 = await ev.wait((m) => m.path === 'sub/b.ferret' && !m.gone);
    check(m1, 'events: a mudança em sub/b.ferret não chegou');
    fs.unlinkSync(path.join(tmp, 'a.ferret'));
    const m2 = await ev.wait((m) => m.path === 'a.ferret' && m.gone);
    check(m2, 'events: o arquivo apagado (a.ferret) não chegou como gone');
    fs.writeFileSync(path.join(tmp, 'notas.txt'), 'mudou');
    const m3 = await ev.wait((m) => m.path === 'notas.txt', 500);
    check(!m3, 'events: um arquivo que não é .ferret não devia avisar');

    // a página continua servida, e o escondido do projeto não
    const page = await fetch(`${base}/`);
    check(page.status === 200 && /<title>Ferret/.test(await page.text()), 'a página: / devia ser o index.html');
    const git = await fetch(`${base}/.git/config`);
    check(git.status === 403, `a página: /.git/config devia ser recusado, veio ${git.status}`);
  } finally {
    ev.close();
    await srv.close();
  }

  // sem --dir: a página pergunta e ouve "sem pasta", sem erro
  const plain = await start({ port: 0, quiet: true });
  try {
    const r = await fetch(`http://127.0.0.1:${plain.port}/__dir/info`);
    check(r.status === 200 && (await r.json()).dir === false, 'sem --dir: /__dir/info devia dizer dir: false');
    const f = await fetch(`http://127.0.0.1:${plain.port}/__dir/file?p=a.ferret`, { method: 'PUT', body: 'x' });
    check(f.status === 404, `sem --dir: gravar devia dar 404, veio ${f.status}`);
  } finally { await plain.close(); }

  fs.rmSync(tmp, { recursive: true, force: true });
  if (problems.length) {
    console.error(`web: ${problems.length} problema(s)\n  ` + problems.join('\n  '));
    process.exitCode = 1;
  } else console.log('web ok: o modo pasta lê, grava, recusa o que não pode e avisa as mudanças');
})().catch((e) => { console.error('web: ' + (e.stack || e)); process.exitCode = 1; });
