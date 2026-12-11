/* Ferret — o MuseScore Studio toca a partitura (--musescore-check). Ele grava o som da partitura, com os Muse Sounds
   quando eles estão instalados. O Ferret mede esse som ao lado do dele: o volume, o pico e o volume de cada seção
   em relação à música inteira (o crescendo que chegou, a seção que ficou forte demais). O registro do MuseScore
   diz o som de cada parte: os Muse Sounds ou o som básico dele, com o conserto. */
'use strict';
const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');
const zlib = require('zlib');
const { spawnSync } = require('child_process');
const { F } = require('./runtime');

const SR = 48000;
const HELP = 'Diga onde está o MuseScore Studio 4 com --musescore caminho (o programa ou a pasta dele), ou com a variável FERRET_MUSESCORE. Ele é de graça: https://musescore.org';

// o MuseScore: o do --musescore (o programa ou a pasta), o da FERRET_MUSESCORE, ou o do lugar de sempre
function findMuseScore(given) {
  const p = given || process.env.FERRET_MUSESCORE;
  const isFile = (f) => { try { return fs.statSync(f).isFile(); } catch (e) { return false; } };
  if (p) {
    const list = isFile(p) ? [p] : ['MuseScore4.exe', 'bin/MuseScore4.exe', 'mscore', 'bin/mscore', 'Contents/MacOS/mscore'].map((x) => path.join(p, x));
    const exe = list.find(isFile);
    return exe ? { exe } : { error: `não achei o MuseScore em ${p}` };
  }
  const known = process.platform === 'win32' ? [path.join(process.env.ProgramFiles || 'C:/Program Files', 'MuseScore 4', 'bin', 'MuseScore4.exe')]
    : process.platform === 'darwin' ? ['/Applications/MuseScore 4.app/Contents/MacOS/mscore'] : ['/usr/bin/mscore4portable', '/usr/bin/musescore', '/usr/bin/mscore', '/usr/local/bin/mscore'];
  const exe = known.find(isFile);
  return exe ? { exe } : { error: `não achei o MuseScore Studio: procurei em ${known.join(', ')}` };
}

// ---------- o WAV do MuseScore ----------
// lê um WAV (16, 24 ou 32 bits, ou ponto flutuante) e devolve os dois lados e a taxa
function readWav(file) {
  const b = fs.readFileSync(file);
  if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WAVE') throw new Error(`${file} não é um WAV`);
  let fmt = null, data = null;
  for (let p = 12; p + 8 <= b.length;) {
    const id = b.toString('ascii', p, p + 4), size = b.readUInt32LE(p + 4);
    if (id === 'fmt ') {
      let tag = b.readUInt16LE(p + 8);
      if (tag === 0xfffe) tag = b.readUInt16LE(p + 32);
      fmt = { tag, ch: b.readUInt16LE(p + 10), sr: b.readUInt32LE(p + 12), bits: b.readUInt16LE(p + 22) };
    } else if (id === 'data') data = [p + 8, Math.min(size, b.length - p - 8)];
    p += 8 + size + (size & 1);
  }
  if (!fmt || !data) throw new Error(`${file}: o WAV não tem o formato ou o som`);
  const bytes = fmt.bits / 8, n = Math.floor(data[1] / (bytes * fmt.ch)), L = new Float32Array(n), R = new Float32Array(n);
  const at = (i, c) => {
    const o = data[0] + (i * fmt.ch + c) * bytes;
    if (fmt.tag === 3) return fmt.bits === 64 ? b.readDoubleLE(o) : b.readFloatLE(o);
    if (fmt.bits === 16) return b.readInt16LE(o) / 32768;
    if (fmt.bits === 24) return b.readIntLE(o, 3) / 8388608;
    if (fmt.bits === 32) return b.readInt32LE(o) / 2147483648;
    throw new Error(`${file}: o WAV de ${fmt.bits} bits`);
  };
  for (let i = 0; i < n; i++) { L[i] = at(i, 0); R[i] = at(i, fmt.ch > 1 ? 1 : 0); }
  return { L, R, sr: fmt.sr };
}
// a taxa do Ferret (48 kHz), pela janela de Lanczos (16 pontos): o LUFS só conhece 48 kHz
function to48k(x, sr) {
  if (sr === SR) return x;
  const A = 8, ratio = sr / SR, fc = Math.min(1, SR / sr), n = Math.floor(x.length / ratio), y = new Float32Array(n);
  const RES = 512, tab = new Float32Array(A * RES + 2);
  for (let i = 0; i < tab.length; i++) {
    const t = i / RES, s = (u) => (u === 0 ? 1 : Math.sin(Math.PI * u) / (Math.PI * u));
    tab[i] = t >= A ? 0 : fc * s(fc * t) * s(t / A);
  }
  const k = (d) => { const u = Math.abs(d) * RES, i = Math.floor(u), f = u - i; return i + 1 < tab.length ? tab[i] + (tab[i + 1] - tab[i]) * f : 0; };
  const W = Math.ceil(A / fc);
  for (let i = 0; i < n; i++) {
    const c = i * ratio, j0 = Math.floor(c);
    let s = 0;
    for (let j = j0 - W + 1; j <= j0 + W; j++) if (j >= 0 && j < x.length) s += x[j] * k((c - j) * fc) ;
    y[i] = s;
  }
  return y;
}

// ---------- o som de cada parte ----------
// O registro do MuseScore não diz o nome da parte, e numera as faixas numa ordem que muda de uma vez para outra.
// Então, na mesma rodada (a lista de trabalhos, -j), o MuseScore toca também cada parte sozinha, no primeiro
// compasso (ele escolhe o som pelo instrumento, e não pelas notas): é coisa de meio segundo por parte.

// a partitura de cada parte sozinha, no primeiro compasso, a partir do MusicXML que o Ferret gravou
function soloScores(xml) {
  const top = xml.slice(0, xml.indexOf('  <part-list>'));
  const bodies = Object.fromEntries([...xml.matchAll(/^ {2}<part id="(P\d+)">[\s\S]*?^ {2}<\/part>$/gm)].map((m) => [m[1], m[0]]));
  return [...xml.matchAll(/^ {4}<score-part id="(P\d+)">.*<\/score-part>$/gm)].map((m) => {
    const body = bodies[m[1]] || '', i = body.indexOf('    <measure number="2"');
    const get = (tag) => { const x = new RegExp(`<${tag}>([^<]*)</${tag}>`).exec(m[0]); return x ? x[1] : null; };
    return {
      name: get('part-name'), instrument: get('instrument-name'), sound: get('instrument-sound'),
      xml: `${top}  <part-list>\n${m[0]}\n  </part-list>\n${i > 0 ? `${body.slice(0, i)}  </part>` : body}\n</score-partwise>\n`,
    };
  });
}

// as pastas dos registros do MuseScore 4, e o registro da vez: o mais novo depois de since que fala do arquivo
function logDirs() {
  return process.platform === 'win32' ? [path.join(process.env.LOCALAPPDATA || '', 'MuseScore', 'MuseScore4', 'logs')]
    : process.platform === 'darwin' ? [path.join(os.homedir(), 'Library', 'Application Support', 'MuseScore', 'MuseScore4', 'logs')]
      : [path.join(os.homedir(), '.local', 'share', 'MuseScore', 'MuseScore4', 'logs')];
}
function findLog(since, mark) {
  for (const dir of logDirs()) {
    let files;
    try { files = fs.readdirSync(dir).filter((f) => /\.log$/i.test(f)).map((f) => path.join(dir, f)); } catch (e) { continue; }
    const fresh = files.map((f) => ({ f, t: fs.statSync(f).mtimeMs })).filter((x) => x.t >= since - 2000).sort((a, b) => b.t - a.t);
    for (const x of fresh) {
      const text = fs.readFileSync(x.f, 'utf8');
      if (text.includes(mark)) return text;
    }
  }
  return null;
}

// O som de cada trabalho da lista, pelo registro: cada um começa numa linha "convertFile | in: arquivo". Numa
// partitura de uma parte só, a parte tocou com os Muse Sounds quando o MuseScore abriu o sampler dele
// (MuseSamplerWrapper::initSampler); com o som básico, ele diz "invalid audio source params" uma vez a mais (uma
// vez é sempre: a faixa do metrônomo, que não é parte nenhuma). Devolve { arquivo: true (Muse Sounds) ou false }
function partSounds(log) {
  const out = {};
  for (const block of log.split(/^.*ConverterController::convertFile \| in: /m).slice(1)) {
    const file = block.slice(0, block.search(/, out: |\r?\n/)).trim();
    const invalid = (block.match(/invalid audio source params/g) || []).length;
    out[path.basename(file)] = /MuseSamplerWrapper::initSampler/.test(block) && invalid <= 1;
  }
  return out;
}

// a coleção dos Muse Sounds de cada instrumento da partitura, pelo som dele (o instrument-sound do MusicXML), e o
// conserto da parte que tocou com o som básico
const COLLECTIONS = [
  [/^pluck\.harp/, 'Muse Harp'], [/^strings\./, 'Muse Strings'], [/^wind\./, 'Muse Woodwinds'], [/^brass\./, 'Muse Brass'],
  [/^keyboard\./, 'Muse Keys'], [/^pluck\./, 'Muse Guitars Vol 1'], [/^voice\./, 'Muse Choir'],
  [/^(drum|metal|wood|effect|rattle|pitched-percussion)\./, 'Muse Percussion'],
];
// (kit: as peças da música que podem ir na pauta da bateria, para o exemplo do grupo)
function advice(p, kit) {
  if (p.sound === 'strings.contrabass') return 'os Muse Sounds não têm o contrabaixo sozinho, só o naipe: use midi=basses';
  const onlyKit = { 'metal.hi-hat': 'o chimbal', 'metal.cymbal.ride': 'o prato de condução' }[p.sound];
  if (onlyKit) return `os Muse Sounds não têm ${onlyKit} sozinho, só dentro da bateria: junte as peças num grupo (group bateria : ${kit && kit.length > 1 ? kit.join(' ') : `bumbo caixa ${p.name}`}), que vira a pauta do Drum Kit`;
  // (medido no MuseScore 4.7.8, com a Muse Percussion instalada: estes não estão nela)
  const none = { 'metal.bells.agogo': 'o agogô', 'drum.cajon': 'o cajón', 'drum.djembe': 'o djembê', 'drum.tabla': 'a tabla' }[p.sound];
  if (none) return `os Muse Sounds não têm ${none}: ele toca com o som básico do MuseScore (o som do Ferret é o da conta)`;
  const c = p.sound && COLLECTIONS.find(([re]) => re.test(p.sound));
  if (c) return `confira no Muse Hub se a coleção ${c[1]} está instalada`;
  return 'o timbre não tem um instrumento de verdade: escreva um com midi= (piano, guitar, sax, choir, violin, cello, flute, trumpet, os da orquestra; o upright é o piano de armário, e o baixo acústico é contrabass)';
}

// ---------- a conferência ----------
// o volume de cada seção (em relação à música inteira), num som em 48 kHz, com as seções em segundos
function sectionLevels(L, R, spans) {
  const all = F.fx.loudness(L, R, SR).integrated;
  return spans.map(([a, b]) => {
    const i0 = Math.max(0, Math.round(a * SR)), i1 = Math.min(L.length, Math.round(b * SR));
    if (i1 - i0 < 0.4 * SR) return null;
    const v = F.fx.loudness(L.subarray(i0, i1), R.subarray(i0, i1), SR).integrated;
    return Number.isFinite(v) ? v - all : null;
  });
}

// O MuseScore grava o som da partitura (xml) em wav, e o Ferret compara com o som dele (res, o do render).
// Na mesma rodada, ele toca cada parte sozinha (soloScores), e o registro diz o som de cada uma.
// Devolve { exe, wav, sec, museSounds, parts: [{ name, instrument, muse, advice }], lufs, peak,
// sections: [{ name, from, to, ferret, musescore }] }; museSounds e o muse de cada parte são null sem o registro
function check(xml, wav, score, res, { musescore, kit }) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ferret-musescore-'));
  try { return checkIn(dir, xml, wav, score, res, musescore, kit); } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}
function checkIn(dir, xml, wav, score, res, musescore, kit) {
  const slash = (f) => path.resolve(f).split(path.sep).join('/');
  const solos = soloScores(fs.readFileSync(xml, 'utf8'));
  const jobs = [{ in: slash(xml), out: slash(wav) }];
  solos.forEach((s, i) => {
    s.file = `ferret_parte_${i + 1}.musicxml`;
    fs.writeFileSync(path.join(dir, s.file), s.xml);
    jobs.push({ in: slash(path.join(dir, s.file)), out: slash(path.join(dir, `ferret_parte_${i + 1}.wav`)) });
  });
  const job = path.join(dir, 'trabalhos.json');
  fs.writeFileSync(job, JSON.stringify(jobs));
  const since = Date.now();
  const tries = [['-d', '--sound-profile', 'MuseSounds', '-j', job], ['-d', '-j', job]];
  let r = null;
  for (const args of tries) {
    try { fs.unlinkSync(wav); } catch (e) { /* ainda não existe */ }
    r = spawnSync(musescore, args, { stdio: ['ignore', 'pipe', 'pipe'], timeout: 15 * 60 * 1000, maxBuffer: 64 << 20 });
    if (!r.error && fs.existsSync(wav)) break;
  }
  if (!fs.existsSync(wav)) {
    const why = r.error ? r.error.message : String(r.stderr || r.stdout || '').trim().split('\n').pop() || `saiu com o código ${r.status}`;
    throw new Error(`o MuseScore não gravou o som da partitura: ${why}`);
  }
  const w = readWav(wav), L = to48k(w.L, w.sr), R = to48k(w.R, w.sr);
  const lufs = F.fx.loudness(L, R, SR).integrated, peak = F.fx.peakDb(L, R);
  // as seções, no relógio do Ferret: a partitura leva o andamento de cada tempo (também no rit. e no accel.), e o
  // MuseScore toca no mesmo relógio
  const spw = 240 / score.song.tempo, ck = F.midi.clocks(score);
  const spans = score.sections.map((s) => { const u = s.mu !== undefined ? s.mu : s.start; return [ck.wall(u) * spw, ck.wall(u + s.bars * (s.barWn || score.barWn)) * spw]; });
  const fl = sectionLevels(res.L, res.R, spans), ml = sectionLevels(L, R, spans);
  let bar = 1;
  const sections = score.sections.map((s, i) => { const x = { name: s.name, from: bar, to: bar + s.bars - 1, ferret: fl[i], musescore: ml[i] }; bar += s.bars; return x; });
  // o som de cada parte, pelo registro da rodada
  // (o registro da vez: o que fala da pasta desta rodada, que tem um nome só dela)
  const log = solos.length ? findLog(since, slash(path.join(dir, solos[0].file))) : null, got = log ? partSounds(log) : {};
  const parts = solos.map((s) => {
    const muse = got[s.file] === undefined ? null : got[s.file];
    return Object.assign({ name: s.name, instrument: s.instrument, muse }, muse === false ? { advice: advice(s, kit) } : {});
  });
  const museSounds = parts.some((p) => p.muse === null) ? null : parts.filter((p) => p.muse).length;
  return { exe: musescore, wav, sec: L.length / SR, museSounds, parts, lufs, peak, sections };
}

// ---------- a parte do MuseScore na mistura (sound=musescore) ----------
// A partitura de cada parte (js/musescore.js) vira um .mscz no MuseScore; o Ferret desliga a sala dele (o retorno
// do reverb, o aux, mudo, no audiosettings.json) e o MuseScore toca o .mscz. Sem a sala dele, a sala é a do Ferret.
// Medido no 4.7.8: o piano acaba 1 s antes, o coro 1,5 s, e o volume quase não muda (0,2 dB)
const DRY = { activeSoundProfile: 'MuseSounds', aux: [{ auxSends: [], balance: 0, fxChain: {}, volumeDb: -100 }], master: { balance: 0, fxChain: {}, volumeDb: 0 }, tracks: [] };

// o .mscz é um zip: lido (guardado ou comprimido) e gravado (guardado, sem compressão)
function unzip(buf) {
  const out = {};
  for (let p = 0; p + 30 <= buf.length && buf.readUInt32LE(p) === 0x04034b50;) {
    const method = buf.readUInt16LE(p + 8), size = buf.readUInt32LE(p + 18), nlen = buf.readUInt16LE(p + 26), xlen = buf.readUInt16LE(p + 28);
    const at = p + 30 + nlen + xlen, data = buf.subarray(at, at + size);
    out[buf.toString('utf8', p + 30, p + 30 + nlen)] = method === 8 ? zlib.inflateRawSync(data) : Buffer.from(data);
    p = at + size;
  }
  return out;
}
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = (b) => { let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
function zip(files) {
  const parts = [], central = [];
  let off = 0;
  for (const [name, data] of Object.entries(files)) {
    const nm = Buffer.from(name, 'utf8'), crc = crc32(data), h = Buffer.alloc(30), c = Buffer.alloc(46);
    h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt32LE(crc, 14); h.writeUInt32LE(data.length, 18); h.writeUInt32LE(data.length, 22); h.writeUInt16LE(nm.length, 26);
    c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); c.writeUInt16LE(20, 6); c.writeUInt32LE(crc, 16); c.writeUInt32LE(data.length, 20); c.writeUInt32LE(data.length, 24); c.writeUInt16LE(nm.length, 28); c.writeUInt32LE(off, 42);
    parts.push(h, nm, data); central.push(c, nm);
    off += 30 + nm.length + data.length;
  }
  const cd = Buffer.concat(central), end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(central.length / 2, 8); end.writeUInt16LE(central.length / 2, 10); end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(off, 16);
  return Buffer.concat([...parts, cd, end]);
}

// a versão do MuseScore ("4.7.8"), ou null
function versionOf(exe) {
  const r = spawnSync(exe, ['--version'], { encoding: 'utf8', timeout: 120000 });
  const m = /(\d+\.\d+(\.\d+)*)/.exec(`${r.stdout || ''} ${r.stderr || ''}`);
  return m ? m[1] : null;
}

const fmt = (v, d = 1) => v.toFixed(d).replace('.', ',');
const andList = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} e ${xs[xs.length - 1]}`);
const md5 = (x) => crypto.createHash('md5').update(x).digest('hex');
const readJson = (f) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return null; } };

// O som de cada parte do MuseScore. dir: a pasta do som guardado (musica.musescore), ou null; parts: [{ name, xml }],
// a partitura de cada parte (F.musescore.partScore). Usa o som guardado quando a partitura da parte não mudou (o md5
// no nome.json); as outras, o MuseScore toca numa rodada só. readOnly: só lê o guardado (a versão de antes do --diff).
// Devolve { sounds: { nome: { L, R } }, made: [nomes], sec, missing: { nome: por quê }, basic: { nome: true },
// version, old: { nome: versão } (o som guardado feito em outra versão do MuseScore) }
function soundsOf(dir, parts, { musescore = null, readOnly = false } = {}) {
  const res = { sounds: {}, made: [], sec: 0, missing: {}, basic: {}, version: null, old: {} };
  const todo = [], metas = {};
  for (const p of parts) {
    const sum = md5(p.xml), meta = dir && readJson(path.join(dir, `${p.name}.json`));
    metas[p.name] = meta;
    const bytes = meta && meta.partitura === sum ? (() => { try { return fs.readFileSync(path.join(dir, `${p.name}.wav`)); } catch (e) { return null; } })() : null;
    const snd = bytes && F.musescore.decode(bytes);
    if (snd) { res.sounds[p.name] = snd; if (meta.museSounds === false) res.basic[p.name] = true; } else todo.push(Object.assign({ sum, stale: !!meta }, p));
  }
  if (!todo.length) return res;
  const why = !dir ? 'nofile' : readOnly ? 'old' : !musescore ? 'nomusescore' : null;
  if (why) { for (const p of todo) res.missing[p.name] = why; return res; }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ferret-mistura-'));
  try {
    const t0 = Date.now();
    playParts(tmp, dir, todo, musescore, res);
    res.sec = (Date.now() - t0) / 1000;
  } catch (e) {
    for (const p of todo) if (!res.sounds[p.name]) res.missing[p.name] = e.message;
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
  // o som guardado das outras partes, feito em outra versão do MuseScore: ele continua valendo, e o Ferret avisa
  for (const p of parts) if (!todo.includes(p) && metas[p.name] && res.version && metas[p.name].musescore && metas[p.name].musescore !== res.version) res.old[p.name] = metas[p.name].musescore;
  return res;
}

function playParts(tmp, dir, todo, musescore, res) {
  const slash = (f) => path.resolve(f).split(path.sep).join('/');
  const run = (args, what) => {
    const r = spawnSync(musescore, args, { stdio: ['ignore', 'pipe', 'pipe'], timeout: 30 * 60 * 1000, maxBuffer: 64 << 20 });
    if (r.error) throw new Error(`o MuseScore não ${what}: ${r.error.message}`);
    return r;
  };
  res.version = versionOf(musescore);
  // 1. a partitura de cada parte vira .mscz
  const files = todo.map((p, i) => ({ p, xml: path.join(tmp, `ferret_${i + 1}.musicxml`), mscz: path.join(tmp, `ferret_${i + 1}.mscz`), dry: path.join(tmp, `ferret_${i + 1}_seca.mscz`), wav: path.join(tmp, `ferret_${i + 1}.wav`) }));
  for (const f of files) fs.writeFileSync(f.xml, f.p.xml);
  const job1 = path.join(tmp, 'partituras.json');
  fs.writeFileSync(job1, JSON.stringify(files.map((f) => ({ in: slash(f.xml), out: slash(f.mscz) }))));
  run(['-j', job1], 'abriu as partituras');
  // 2. sem a sala do MuseScore
  for (const f of files) {
    if (!fs.existsSync(f.mscz)) throw new Error(`o MuseScore não abriu a partitura de ${f.p.name}`);
    const z = unzip(fs.readFileSync(f.mscz));
    z['audiosettings.json'] = Buffer.from(JSON.stringify(DRY, null, 4));
    fs.writeFileSync(f.dry, zip(z));
  }
  // 3. o som, com os Muse Sounds; o registro diz quem tocou com eles
  const job2 = path.join(tmp, 'sons.json');
  fs.writeFileSync(job2, JSON.stringify(files.map((f) => ({ in: slash(f.dry), out: slash(f.wav) }))));
  const since = Date.now();
  run(['-d', '--sound-profile', 'MuseSounds', '-j', job2], 'tocou as partes');
  const log = findLog(since, slash(files[0].dry)), got = log ? partSounds(log) : {};
  fs.mkdirSync(dir, { recursive: true });
  for (const f of files) {
    if (!fs.existsSync(f.wav)) { res.missing[f.p.name] = 'o MuseScore não gravou o som'; continue; }
    // na taxa do Ferret (48 kHz), em 16 bits, com o pico em -1 dBFS (os 16 bits inteiros: o volume na mistura é
    // acertado depois, pela força da conta), sem o silêncio do fim (o MuseScore grava uns segundos a mais)
    const w = readWav(f.wav), L = to48k(w.L, w.sr), R = to48k(w.R, w.sr);
    let pk = 0;
    for (let i = 0; i < L.length; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i]));
    const k = pk > 0 ? Math.pow(10, -1 / 20) / pk : 1;
    for (let i = 0; i < L.length; i++) { L[i] *= k; R[i] *= k; }
    let n = L.length;
    while (n > 0 && Math.abs(L[n - 1]) < 1 / 32767 && Math.abs(R[n - 1]) < 1 / 32767) n--;
    const bytes = F.fx.encodeWav(L.subarray(0, n), R.subarray(0, n), SR);
    const muse = got[path.basename(f.dry)];
    fs.writeFileSync(path.join(dir, `${f.p.name}.wav`), bytes);
    fs.writeFileSync(path.join(dir, `${f.p.name}.json`), JSON.stringify({ parte: f.p.name, partitura: f.p.sum, som: md5(bytes), musescore: res.version, museSounds: muse === undefined ? null : muse, ganho: Math.round(20 * Math.log10(k) * 100) / 100 }, null, 2) + '\n');
    res.sounds[f.p.name] = F.musescore.decode(bytes);
    res.made.push(f.p.name);
    if (muse === false) res.basic[f.p.name] = true;
  }
}

// As partes que vêm do MuseScore (sound=musescore, js/musescore.js): o som guardado na pasta ao lado da música, ou o
// MuseScore toca agora as que mudaram. A que fica sem o som do MuseScore toca com o timbre escrito, com um aviso
// readOnly: só o som guardado, sem chamar o MuseScore (a versão de antes do --diff, os testes); readOnlyWhy: o que
// dizer da parte sem o som guardado
function prepare(score, label, { dir, musescoreAt = null, readOnly = false, readOnlyWhy = null, sayErr = null }) {
  const names = F.musescore.parts(score);
  if (!names.length) return null;
  const found = readOnly ? {} : findMuseScore(musescoreAt);
  const parts = names.map((n) => ({ name: n, xml: F.musescore.partScore(score, n) }));
  const r = soundsOf(dir, parts, { musescore: found.exe || null, readOnly });
  // (a pasta como a pessoa escreveria: a partir da pasta atual, com /)
  const shown = dir ? path.relative(process.cwd(), dir).split(path.sep).join('/') || '.' : '';
  if (r.made.length && sayErr) sayErr(`o MuseScore tocou ${andList(r.made)} com os Muse Sounds (${fmt(r.sec)} s): o som ficou em ${shown}`);
  const warn = (name, text) => {
    const inst = score.insts[name], col = (inst.cols && inst.cols.sound) || 1;
    score.warnings.push({ file: label, line: inst.line, col, text, message: `${label}:${inst.line}:${col} aviso: ${text}` });
  };
  for (const [n, why] of Object.entries(r.missing)) {
    const head = `${n} tocou com o som da conta (${score.insts[n].type}), e não com o do MuseScore`;
    warn(n, why === 'nomusescore' ? `${head}: ${found.error || 'não achei o MuseScore'}. ${HELP}`
      : why === 'nofile' ? `${head}: o som do MuseScore fica guardado numa pasta ao lado da música, e esta não veio de um arquivo`
        : why === 'old' ? `${head}: ${readOnlyWhy || `em ${shown} não há o som desta versão da parte. Grave a música (-o) para o MuseScore tocar`}`
          : `${head}: ${why}`);
  }
  for (const n in r.basic) {
    const p = parts.find((x) => x.name === n), snd = /<instrument-sound>([^<]*)</.exec(p.xml);
    warn(n, `${n} tocou com o som básico do MuseScore, e não com os Muse Sounds: ${advice({ name: n, sound: snd ? snd[1] : null })}`);
  }
  for (const [n, v] of Object.entries(r.old)) warn(n, `o som guardado de ${n} foi feito no MuseScore ${v}, e este é o ${r.version}: ele continua valendo. Para o MuseScore tocar de novo, apague ${shown}/${n}.json`);
  if (Object.keys(r.sounds).length) F.render.useMuseScore(score, r.sounds);
  return Object.assign(r, { dir, names });
}

module.exports = { prepare, findMuseScore, check, readWav, to48k, soloScores, partSounds, advice, soundsOf, unzip, zip, HELP };
