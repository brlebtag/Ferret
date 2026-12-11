#!/usr/bin/env node
/* Ferret — um servidor local para a página (npm run web). A página também abre direto do index.html; pelo
   servidor, ela ganha o modo pasta e o MuseScore. O som é calculado na própria página, como sem o servidor.

     npm run web                        http://localhost:5318
     npm run web -- --port 8080         outra porta
     npm run web -- --dir musicas/      o modo pasta: a página abre os .ferret dessa pasta (e das subpastas),
                                        grava neles o que você muda e recarrega o que outro programa (o Claude)
                                        grava lá
     npm run web -- --dir musicas/ --musescore caminho   onde está o MuseScore Studio 4 (ou a variável
                                        FERRET_MUSESCORE), para as partes com sound=musescore

   No modo pasta, a página pergunta a lista em /__dir/info e ouve as mudanças em /__dir/events. As partes com
   sound=musescore pedem o som em /__dir/musescore: o servidor usa o guardado ao lado da música (tema.musescore/)
   ou chama o MuseScore. Sem --dir (ou no
   GitHub Pages, ou aberta direto do disco), ela guarda o código no navegador, como sempre. O servidor só atende o
   próprio computador. */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const MS = require('./musescore');

const ROOT = path.join(__dirname, '..');
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8', '.ferret': 'text/plain; charset=utf-8', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.wav': 'audio/wav',
};
const SKIP = new Set(['.git', 'node_modules']);
const MAX = 4 * 1024 * 1024; // um .ferret nunca chega perto disso
const isFerret = (n) => /\.ferret$/i.test(n);

// os .ferret da pasta (com as subpastas), pelo caminho dentro dela, com /
function listFiles(dir) {
  const out = [];
  const walk = (d) => {
    let list;
    try { list = fs.readdirSync(d, { withFileTypes: true }); } catch (e) { return; }
    for (const e of list.sort((a, b) => a.name.localeCompare(b.name))) {
      if (SKIP.has(e.name) || e.name.startsWith('.')) continue;
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.isFile() && isFerret(e.name)) out.push(path.relative(dir, p).split(path.sep).join('/'));
    }
  };
  walk(dir);
  return out;
}

// o caminho p (dentro da pasta, com /) no disco; null se sai dela ou passa por uma pasta escondida
function inDir(dir, p) {
  if (!p || typeof p !== 'string' || /^[\\/]|^[A-Za-z]:/.test(p)) return null;
  const f = path.resolve(dir, p);
  const r = path.relative(dir, f);
  if (!r || r.startsWith('..') || path.isAbsolute(r)) return null;
  if (r.split(path.sep).some((x) => SKIP.has(x) || x.startsWith('.'))) return null;
  return f;
}

// as mudanças na pasta, para a página (Server-Sent Events)
function watchDir(dir, clients) {
  const timers = new Map();
  const changed = (name) => {
    if (!name) return;
    const p = String(name).split(path.sep).join('/');
    if (p.split('/').some((x) => SKIP.has(x) || x.startsWith('.')) || !isFerret(p)) return;
    clearTimeout(timers.get(p));
    timers.set(p, setTimeout(() => {
      timers.delete(p);
      const msg = `data: ${JSON.stringify({ path: p, gone: !fs.existsSync(path.join(dir, p)) })}\n\n`;
      for (const res of clients) res.write(msg);
    }, 120));
  };
  const watchers = [];
  try { watchers.push(fs.watch(dir, { recursive: true }, (ev, name) => changed(name))); } catch (e) {
    // sem recursive (Linux com Node antigo): uma vigia por pasta
    const dirs = new Set([dir]);
    for (const p of listFiles(dir)) dirs.add(path.dirname(path.join(dir, p)));
    for (const d of dirs) watchers.push(fs.watch(d, (ev, name) => changed(name && path.relative(dir, path.join(d, name)))));
  }
  // um comentário de vez em quando, para a conexão não cair
  const beat = setInterval(() => { for (const res of clients) res.write(': ainda aqui\n\n'); }, 20000);
  beat.unref();
  return () => { clearInterval(beat); for (const w of watchers) w.close(); for (const t of timers.values()) clearTimeout(t); };
}

// liga o servidor; devolve { server, port, close }
function start({ port = 5318, dir = null, quiet = false, musescore = null } = {}) {
  const clients = new Set();
  const unwatch = dir ? watchDir(dir, clients) : () => {};
  const local = (req) => ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(req.socket.remoteAddress);

  function dirApi(req, res, rel, q) {
    const json = (code, v) => { res.writeHead(code, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }); res.end(JSON.stringify(v)); };
    const send = (code, msg) => { res.writeHead(code, { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' }); res.end(msg); };
    // sem --dir, a página pergunta e ouve "sem pasta" (um 404 apareceria como erro no console)
    if (rel === '/__dir/info') {
      if (!dir) return json(200, { dir: false });
      const files = {};
      for (const p of listFiles(dir)) files[p] = fs.readFileSync(path.join(dir, p), 'utf8').replace(/^﻿/, '');
      return json(200, { dir: true, name: path.basename(dir), files, local: local(req) });
    }
    if (!dir) return send(404, 'sem pasta (abra com npm run web -- --dir <pasta>)');
    if (rel === '/__dir/events') {
      res.writeHead(200, { 'content-type': 'text/event-stream; charset=utf-8', 'cache-control': 'no-store', connection: 'keep-alive' });
      res.write(': conectado\n\n');
      clients.add(res);
      req.on('close', () => clients.delete(res));
      return;
    }
    if (rel === '/__dir/musescore') return museApi(req, res, q, json, send);
    if (rel !== '/__dir/raw' && rel !== '/__dir/file') return send(404, 'não achei');
    const f = inDir(dir, q.get('p'));
    if (!f) return send(403, 'fora da pasta');
    if (req.method === 'PUT') {
      if (rel !== '/__dir/file' || !isFerret(f)) return send(403, 'só grava .ferret');
      if (!local(req)) return send(403, 'gravar, só do próprio computador');
      const chunks = [];
      let size = 0;
      req.on('data', (c) => { size += c.length; if (size <= MAX) chunks.push(c); });
      req.on('end', () => {
        if (size > MAX) return send(413, 'arquivo grande demais');
        try {
          fs.mkdirSync(path.dirname(f), { recursive: true });
          fs.writeFileSync(f, Buffer.concat(chunks));
          send(200, 'gravado');
        } catch (e) { send(500, `não consegui gravar (${e.code || e.message})`); }
      });
      return;
    }
    if (!isFerret(f)) return send(403, 'só lê .ferret');
    fs.readFile(f, 'utf8', (err, text) => {
      if (err) return send(404, 'não achei');
      res.writeHead(200, { 'content-type': TYPES['.ferret'], 'cache-control': 'no-store' });
      res.end(text.replace(/^﻿/, ''));
    });
  }

  // As partes do MuseScore (sound=musescore): o som fica na pasta ao lado da música (tema.musescore/), como na linha
  // de comando. POST com { parts: [{ name, xml }] }: o servidor usa o som guardado, ou o MuseScore toca as que
  // mudaram, e responde o que tem; GET com part=nome: o som guardado da parte (o WAV de 16 bits, a 48 kHz)
  function museApi(req, res, q, json, send) {
    const f = inDir(dir, q.get('p'));
    if (!f || !isFerret(f)) return send(403, 'só para um .ferret da pasta');
    const mdir = path.join(path.dirname(f), `${path.basename(f).replace(/\.ferret$/i, '')}.musescore`);
    if (req.method === 'GET') {
      const part = String(q.get('part') || '');
      if (!/^[\w.-]+$/.test(part)) return send(400, 'parte estranha');
      return fs.readFile(path.join(mdir, `${part}.wav`), (err, data) => {
        if (err) return send(404, 'não achei o som dessa parte');
        res.writeHead(200, { 'content-type': 'audio/wav', 'cache-control': 'no-store' });
        res.end(data);
      });
    }
    if (req.method !== 'POST') return send(405, 'use GET ou POST');
    if (!local(req)) return send(403, 'o MuseScore, só do próprio computador');
    const chunks = [];
    let size = 0;
    req.on('data', (c) => { size += c.length; if (size <= 16 * MAX) chunks.push(c); });
    req.on('end', () => {
      let body;
      try { body = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch (e) { return send(400, 'o pedido não é JSON'); }
      const parts = (body.parts || []).filter((p) => p && /^[\w.-]+$/.test(String(p.name)) && typeof p.xml === 'string');
      const found = MS.findMuseScore(musescore);
      // (o MuseScore leva alguns segundos; enquanto isso, o servidor espera)
      const r = MS.soundsOf(mdir, parts, { musescore: found.exe || null });
      if (!quiet && r.made.length) console.log(`  o MuseScore tocou ${r.made.join(', ')} (${r.sec.toFixed(1)} s): ${path.relative(dir, mdir)}`);
      json(200, { ready: Object.keys(r.sounds), made: r.made, missing: r.missing, basic: Object.keys(r.basic), error: found.error || null, help: MS.HELP });
    });
  }

  const server = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://x');
    let p;
    try { p = decodeURIComponent(url.pathname); } catch (e) { res.writeHead(400); return res.end('endereço estranho'); }
    if (p.startsWith('/__dir/')) return dirApi(req, res, p, url.searchParams);
    if (p.endsWith('/')) p += 'index.html';
    const file = path.join(ROOT, p);
    // só arquivos de dentro do projeto, e nada escondido (.git, .claude)
    if (!file.startsWith(ROOT + path.sep) || /(^|[\\/])\./.test(path.relative(ROOT, file))) { res.writeHead(403); return res.end('não'); }
    fs.readFile(file, (err, data) => {
      if (err) { res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }); return res.end('não achei ' + p); }
      res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-cache' });
      res.end(data);
    });
  });

  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', () => {
      const real = server.address().port;
      if (!quiet) {
        console.log(`Ferret: http://localhost:${real}`);
        if (dir) console.log(`  a pasta: ${dir} (${listFiles(dir).length} arquivos .ferret)`);
      }
      resolve({
        server, port: real,
        close: () => new Promise((ok) => { unwatch(); for (const c of clients) c.end(); server.close(() => ok()); }),
      });
    });
  });
}

module.exports = { start, listFiles, inDir };

if (require.main === module) {
  const args = process.argv.slice(2);
  const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? (args[i + 1] === undefined ? '' : args[i + 1]) : null; };
  const port = opt('--port') !== null ? Number(opt('--port')) : Number(process.env.PORT) || 5318;
  if (!Number.isInteger(port) || port < 0 || port > 65535) { console.error(`ferret web: --port ${opt('--port')}: use um número de 1 a 65535`); process.exit(2); }
  let dir = opt('--dir');
  if (dir !== null) {
    if (!dir) { console.error('ferret web: use --dir <pasta>, como em npm run web -- --dir musicas/'); process.exit(2); }
    // o npm run roda na pasta do Ferret: o caminho vale a partir de onde você chamou
    const full = path.resolve(process.env.INIT_CWD || process.cwd(), dir);
    if (!fs.existsSync(full) || !fs.statSync(full).isDirectory()) { console.error(`ferret web: não achei a pasta "${dir}" (${full})`); process.exit(2); }
    dir = full;
  }
  start({ port, dir, musescore: opt('--musescore') || null }).catch((e) => {
    console.error(e.code === 'EADDRINUSE' ? `ferret web: a porta ${port} já está em uso. Use outra: npm run web -- --port 8080` : `ferret web: ${e.message}`);
    process.exit(1);
  });
}
