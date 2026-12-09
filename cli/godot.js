/* Ferret — a ponte com o ffmpeg e o Godot (só na linha de comando): grava o OGG e o MP3, a música do jogo (o .tres
   com um OGG por trecho, ou um por camada) e confere o .tres no Godot 4 (--godot-check), que pode também tocar a
   fila e gravar o que saiu (--ouvir), para comparar com o que o Ferret gravou. As contas e o texto do .tres ficam em
   js/jogo.js; aqui ficam os programas de fora. */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { execFileSync, spawnSync } = require('child_process');
const { F } = require('./runtime');

const SR = 48000;
const fmt = (v, d = 1) => v.toFixed(d).replace('.', ',');

// ---------- achar os programas ----------

// um programa dado por caminho (arquivo ou pasta), por variável de ambiente ou, por último, o do sistema (PATH)
function pickExe(p, pattern) {
  if (!fs.existsSync(p)) return { error: `não achei "${p}"` };
  if (!fs.statSync(p).isDirectory()) return { exe: p };
  for (const dir of [p, path.join(p, 'bin')]) {
    if (!fs.existsSync(dir)) continue;
    const files = fs.readdirSync(dir);
    const hit = pattern.map((re) => files.find((f) => re.test(f))).find(Boolean);
    if (hit) return { exe: path.join(dir, hit) };
  }
  return { error: `não achei o programa dentro da pasta "${p}"` };
}
const runs = (exe, args) => { try { execFileSync(exe, args, { stdio: 'ignore', timeout: 20000 }); return true; } catch (e) { return false; } };

function findFfmpeg(given) {
  const p = given || process.env.FERRET_FFMPEG;
  if (p) return pickExe(p, [/^ffmpeg\.exe$/i, /^ffmpeg$/]);
  return runs('ffmpeg', ['-version']) ? { exe: 'ffmpeg' } : { error: 'não achei o ffmpeg' };
}
const FFMPEG_HELP = 'O OGG e o MP3 saem pelo ffmpeg (https://ffmpeg.org): instale e deixe no PATH, ou diga onde ele está com --ffmpeg caminho (ou a variável FERRET_FFMPEG)';

function findGodot(given) {
  const p = given || process.env.FERRET_GODOT || process.env.WEASEL_GODOT;
  if (!p) return { error: 'não sei onde está o Godot' };
  if (fs.existsSync(p) && !fs.statSync(p).isDirectory()) {
    // no Windows, o Godot.exe não escreve no terminal: o _console.exe do lado escreve
    const con = p.replace(/(\.exe)$/i, '_console$1');
    return { exe: /_console\.exe$/i.test(p) || !/\.exe$/i.test(p) || !fs.existsSync(con) ? p : con };
  }
  return pickExe(p, [/^godot.*_console\.exe$/i, /^godot.*\.exe$/i, /^godot[^.]*$/i]);
}
const GODOT_HELP = 'Diga onde está o Godot 4 com --godot caminho (o programa ou a pasta dele), ou com a variável FERRET_GODOT (a WEASEL_GODOT também vale)';

// ---------- OGG e MP3 ----------

// as opções que dão o mesmo arquivo, byte a byte, a cada vez (com o mesmo ffmpeg)
const CODEC = {
  ogg: ['-c:a', 'libvorbis', '-q:a', '6'],
  mp3: ['-c:a', 'libmp3lame', '-q:a', '2'],
};
function encode(ffmpeg, L, R, file, kind) {
  const wav = Buffer.from(F.fx.encodeWav(L, R, SR));
  const args = ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'wav', '-i', 'pipe:0', ...CODEC[kind],
    '-fflags', '+bitexact', '-flags:a', '+bitexact', '-map_metadata', '-1', file];
  const r = spawnSync(ffmpeg, args, { input: wav, stdio: ['pipe', 'ignore', 'pipe'], maxBuffer: 64 << 20 });
  if (r.error || r.status !== 0) {
    const why = r.error ? r.error.message : String(r.stderr || '').trim().split('\n').pop();
    throw new Error(`o ffmpeg não gravou ${file}: ${why}`);
  }
}
// o som de um OGG ou MP3, em 48 kHz estéreo
function decode(ffmpeg, file) {
  const r = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-i', file, '-f', 'f32le', '-ac', '2', '-ar', String(SR), 'pipe:1'], { maxBuffer: 1 << 30 });
  if (r.error || r.status !== 0) throw new Error(`o ffmpeg não leu ${file}: ${r.error ? r.error.message : String(r.stderr).trim()}`);
  const b = r.stdout, n = b.length / 8, L = new Float32Array(n), Rr = new Float32Array(n);
  for (let i = 0; i < n; i++) { L[i] = b.readFloatLE(i * 8); Rr[i] = b.readFloatLE(i * 8 + 4); }
  return { L, R: Rr };
}

// ---------- a música do jogo ----------

// Grava o .tres, os OGGs (um por trecho, ou um por camada de cada trecho), os .import e o ferret_musica.gd.
// gainDb: o ganho final da música inteira (cada trecho sai no mesmo volume dela). Devolve o que gravou.
function exportGame(score, gainDb, tres, ffmpeg) {
  const dir = path.dirname(path.resolve(tres)), base = path.basename(tres).replace(/.tres$/i, '');
  fs.mkdirSync(dir, { recursive: true });
  const shown = (f) => path.join(path.dirname(tres), f);
  const ogg = (file, L, R, imp) => {
    encode(ffmpeg, L, R, path.join(dir, file), 'ogg');
    fs.writeFileSync(path.join(dir, file + '.import'), imp || F.jogo.importText('ogg', {}));
  };
  // os efeitos: um OGG por versão e, com várias, o AudioStreamRandomizer que sorteia; os toques num OGG cada
  const efeitos = [];
  for (const e of score.sfx) {
    const files = F.efeitos.sfxFiles(base, e, 'ogg'), snd = F.efeitos.sfxSounds(score, e);
    files.forEach((f, k) => ogg(f, snd[k].L, snd[k].R));
    let godot = files[0];
    if (files.length > 1) { godot = `${base}_${e.name}.tres`; fs.writeFileSync(path.join(dir, godot), F.efeitos.randomizerText(files)); }
    efeitos.push({ kind: 'sfx', name: e.name, files: files.map(shown), godot: shown(godot) });
  }
  const toques = F.jogo.toquesOf(score, base);
  score.stingers.forEach((st, k) => {
    const file = toques[k].file, snd = F.efeitos.stingerSound(score, st, gainDb);
    ogg(file, snd.L, snd.R);
    efeitos.push({ kind: 'stinger', name: st.name, files: [shown(file)], godot: shown(file) });
  });
  if (!score.music) return { tres, music: false, efeitos, files: [] };
  const r = F.jogo.build(score, gainDb, base, (p) => ogg(p.file, p.L, p.R, p.import), toques);
  fs.writeFileSync(tres, r.tres);
  fs.writeFileSync(path.join(dir, 'ferret_musica.gd'), F.jogo.HELPER);
  return Object.assign({ tres, music: true, efeitos }, r);
}

// ---------- a conferência no Godot ----------

// lê o .tres que o Ferret grava: os arquivos (relativos a ele) e os trechos
function readTres(tres) {
  const text = fs.readFileSync(tres, 'utf8');
  if (!/^\[gd_resource type="AudioStreamInteractive"/.test(text)) throw new Error(`${tres} não é uma música interativa do Godot (AudioStreamInteractive)`);
  const ext = [...text.matchAll(/^\[ext_resource type="AudioStream" path="([^"]+)" id="([^"]+)"\]/gm)].map((m) => ({ path: m[1], id: m[2] }));
  for (const e of ext) if (/^(res|uid):\/\//.test(e.path) || path.isAbsolute(e.path)) throw new Error(`${tres}: o arquivo ${e.path} não é relativo ao .tres. O --godot-check confere o .tres que o ferret grava (ferret musica.ferret -o pasta/musica.tres)`);
  return { text, ext };
}

function godotProjectFiles(work, tres, info) {
  const src = path.dirname(path.resolve(tres));
  fs.mkdirSync(work, { recursive: true });
  fs.writeFileSync(path.join(work, 'project.godot'), 'config_version=5\n\n[application]\n\nconfig/name="ferret_check"\n\n[audio]\n\ndriver/mix_rate=48000\n');
  fs.copyFileSync(tres, path.join(work, 'musica.tres'));
  const helper = path.join(src, 'ferret_musica.gd');
  if (fs.existsSync(helper)) fs.copyFileSync(helper, path.join(work, 'ferret_musica.gd'));
  for (const e of info.ext) {
    const from = path.join(src, e.path), to = path.join(work, e.path);
    if (!fs.existsSync(from)) throw new Error(`${tres} usa ${e.path}, e ele não existe ao lado do .tres`);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(from, to);
    // o .import: só o que diz o andamento (o Godot completa o resto no projeto de conferência)
    const imp = fs.existsSync(from + '.import') ? fs.readFileSync(from + '.import', 'utf8') : '';
    const kind = /\.mp3$/i.test(e.path) ? 'mp3' : 'ogg';
    const get = (k, d) => { const m = imp.match(new RegExp(`^${k}=(.*)$`, 'm')); return m ? m[1].trim() : d; };
    fs.writeFileSync(to + '.import', F.jogo.importText(kind, { loop: get('loop', 'false') === 'true', bpm: +get('bpm', 0), beatCount: +get('beat_count', 0), barBeats: +get('bar_beats', 4) }));
  }
}

const CHECK_GD = (ouvir, secs) => `extends SceneTree
# Feito pelo ferret --godot-check: abre a música, diz como o Godot a entendeu e, com --ouvir, toca a fila e grava o
# que saiu (ouvido.raw, em float esquerdo e direito).
const OUVIR := ${ouvir}
const SECS := ${secs.toFixed(3)}
var cap: AudioEffectCapture
var got := PackedVector2Array()
var player: AudioStreamPlayer
var frames := 0
var t0 := 0

func stream_info(s: AudioStream) -> Dictionary:
	var d := {"class": s.get_class(), "length": s.get_length()}
	if s is AudioStreamOggVorbis or s is AudioStreamMP3:
		d["bpm"] = s.bpm
		d["beat_count"] = s.beat_count
		d["bar_beats"] = s.bar_beats
		d["loop"] = s.loop
	var sy := s as AudioStreamSynchronized
	if sy:
		var subs := []
		for k in sy.stream_count:
			var sub: AudioStream = sy.get_sync_stream(k)
			var e: Dictionary = stream_info(sub) if sub else {"class": "nada"}
			e["volume"] = sy.get_sync_stream_volume(k)
			subs.append(e)
		d["streams"] = subs
	return d

func _init() -> void:
	var m = load("res://musica.tres")
	if m == null or not (m is AudioStreamInteractive):
		print("FERRET {\\"erro\\": \\"o Godot não abriu a música\\"}")
		quit(1)
		return
	var it := m as AudioStreamInteractive
	var clips := []
	for i in it.clip_count:
		var s := it.get_clip_stream(i)
		clips.append({"name": String(it.get_clip_name(i)), "stream": stream_info(s) if s else {"class": "nada"}, "auto": it.get_clip_auto_advance(i), "next": it.get_clip_auto_advance_next_clip(i)})
	var tr := {}
	if it.has_transition(-1, -1):
		tr = {"from": it.get_transition_from_time(-1, -1), "to": it.get_transition_to_time(-1, -1), "fade": it.get_transition_fade_mode(-1, -1), "beats": it.get_transition_fade_beats(-1, -1)}
	var helper := ""
	if FileAccess.file_exists("res://ferret_musica.gd"):
		var h = load("res://ferret_musica.gd")
		helper = "ok" if h and h.can_instantiate() else "erro"
	var toques := {}
	var tq: Dictionary = it.get_meta("toques", {})
	for k in tq:
		var ts: AudioStream = tq[k]
		toques[k] = ts.get_length() if ts else -1.0
	print("FERRET ", JSON.stringify({"version": Engine.get_version_info().string, "initial": it.initial_clip, "clips": clips, "transition": tr, "camadas": it.get_meta("camadas", PackedStringArray()), "helper": helper, "toques": toques}))
	if not OUVIR:
		quit(0)
		return
	cap = AudioEffectCapture.new()
	cap.buffer_length = 10.0
	AudioServer.add_bus_effect(0, cap)
	player = AudioStreamPlayer.new()
	player.stream = it
	root.add_child(player)

func _process(_delta: float) -> bool:
	if not OUVIR:
		return true
	frames += 1
	if frames == 1:
		cap.clear_buffer()
		player.play()
		t0 = Time.get_ticks_msec()
		return false
	var n := cap.get_frames_available()
	if n > 0:
		got.append_array(cap.get_buffer(n))
	if Time.get_ticks_msec() - t0 > SECS * 1000.0:
		var f := FileAccess.open("res://ouvido.raw", FileAccess.WRITE)
		for v in got:
			f.store_float(v.x)
			f.store_float(v.y)
		f.close()
		print("FERRET_OUVIDO ", got.size())
		return true
	return false
`;

function runGodot(exe, args, timeout) {
  const r = spawnSync(exe, args, { encoding: 'utf8', timeout, maxBuffer: 64 << 20 });
  if (r.error) throw new Error(`o Godot não rodou: ${r.error.message}`);
  return (r.stdout || '') + (r.stderr || '');
}

// a fila a partir do trecho 0: [índice], até voltar a um trecho que já tocou (o loop) ou parar
function queue(clips) {
  const out = [], seen = new Set();
  let i = 0;
  while (i >= 0 && i < clips.length && !seen.has(i)) { seen.add(i); out.push(i); i = clips[i].auto ? clips[i].next : -1; }
  return { order: out, back: i >= 0 && seen.has(i) ? i : -1 };
}
const clipSec = (s) => (s.bpm > 0 && s.beat_count > 0 ? s.beat_count * 60 / s.bpm : s.length);
const firstStream = (s) => (s.streams ? s.streams[0] || {} : s);

// Confere o .tres no Godot. opts: { godot, ffmpeg, ouvir, say }. Devolve { ok, doc } (doc: o que o --json mostra).
function godotCheck(tres, { godot, ffmpeg, ouvir, say }) {
  const info = readTres(tres);
  const work = path.join(os.tmpdir(), 'ferret-godot-' + crypto.createHash('md5').update(path.resolve(tres)).digest('hex').slice(0, 10));
  fs.rmSync(work, { recursive: true, force: true });
  godotProjectFiles(work, tres, info);
  runGodot(godot, ['--headless', '--path', work, '--import'], 300000);
  // a fila e o tempo de ouvir: o Ferret lê os trechos do próprio Godot numa primeira rodada, sem som
  const first = parseOut(runGodot(godot, writeCheck(work, false, 0), 120000));
  if (first.erro) return { ok: false, doc: { error: first.erro }, lines: [`${tres}: ${first.erro}`] };
  const lines = [], problems = [];
  const put = (l) => { lines.push(l); if (say) say(l); };
  const clips = first.clips;
  const q = queue(clips);
  const names = q.order.map((i) => clips[i].name).concat(q.back >= 0 ? [`${clips[q.back].name} (o loop)`] : ['fim']);
  put(`${tres} no Godot ${first.version}: ${clips.length} trecho${clips.length > 1 ? 's' : ''}, na fila ${names.join(' → ')}`);
  const camadas = first.camadas || [];
  for (const c of clips) {
    const s = c.stream, f = firstStream(s);
    let what;
    if (s.class === 'nada') { what = 'SEM SOM (o Godot não abriu o arquivo)'; problems.push(`o trecho ${c.name} está sem som`); }
    else {
      const bars = f.bar_beats ? f.beat_count / f.bar_beats : 0;
      what = f.bpm > 0 && f.beat_count > 0 ? `${fmt(bars, Number.isInteger(bars) ? 0 : 2)} compasso${bars === 1 ? '' : 's'} (${f.beat_count} batidas a ${fmt(f.bpm, Number.isInteger(f.bpm) ? 0 : 2)} por minuto), ${fmt(clipSec(f))} s` : 'SEM ANDAMENTO (a troca no compasso não funciona)';
      if (!(f.bpm > 0 && f.beat_count > 0)) problems.push(`o trecho ${c.name} está sem andamento: o .import dele precisa de bpm e beat_count`);
      if (s.streams) {
        what += `, camadas: ${s.streams.map((x, k) => `${camadas[k] || k}${x.volume <= -59 ? ' (calada)' : ''}`).join(', ')}`;
        for (const x of s.streams) if (x.class === 'nada') problems.push(`uma camada do trecho ${c.name} está sem som`);
        for (const x of s.streams) if (x.bpm !== f.bpm || x.beat_count !== f.beat_count) problems.push(`as camadas do trecho ${c.name} têm tempos diferentes`);
      }
    }
    put(`  ${c.name.padEnd(12)} ${what}`);
  }
  const t = first.transition;
  if (t && t.from !== undefined) {
    const FROM = ['na hora', 'na próxima batida', 'no próximo compasso', 'no fim do trecho'], TO = ['na mesma posição', 'do começo do trecho', 'de onde parou'];
    put(`  quando o jogo pede outro trecho: ${FROM[t.from] || t.from}, ${TO[t.to] || t.to}${t.fade ? `, o velho some em ${fmt(t.beats, t.beats % 1 ? 1 : 0)} batida${t.beats === 1 ? '' : 's'}` : ''}`);
  }
  const tq = first.toques || {};
  if (Object.keys(tq).length) put(`  toques: ${Object.entries(tq).map(([k, v]) => (v >= 0 ? `${k} (${fmt(v, 2)} s)` : `${k} (SEM SOM)`)).join(', ')}`);
  for (const [k, v] of Object.entries(tq)) if (v < 0) problems.push(`o toque ${k} está sem som`);
  if (first.helper) put(`  ferret_musica.gd: ${first.helper === 'ok' ? 'o Godot leu sem erro' : 'O GODOT ACHOU ERRO NELE'}`);
  if (first.helper === 'erro') problems.push('o Godot achou erro no ferret_musica.gd');
  const doc = { tres, godot: first.version, clips, queue: q, transition: t, camadas, helper: first.helper };

  if (ouvir) {
    if (!q.order.length) problems.push('a fila não tem trecho para ouvir');
    else {
      // tocar a fila inteira, a volta para o loop e um pouco mais
      const total = q.order.reduce((a, i) => a + clipSec(firstStream(clips[i].stream)), 0) + (q.back >= 0 ? 2 : clipSec(firstStream(clips[q.order[q.order.length - 1]].stream)) + 1);
      if (say) say(`ouvindo a fila no Godot (${fmt(total)} s, no tempo de verdade)...`);
      const out = runGodot(godot, writeCheck(work, true, total), Math.round((total + 120) * 1000));
      const raw = path.join(work, 'ouvido.raw');
      if (!/FERRET_OUVIDO/.test(out) || !fs.existsSync(raw)) problems.push('o Godot não gravou o que tocou');
      else {
        const heard = compare(raw, work, info, clips, q, ffmpeg, total);
        doc.ouvir = heard;
        for (const s of heard.switches) put(`  ${s.from} → ${s.to}: ${s.found ? `entrou ${s.ms === 0 ? 'no compasso' : `${fmt(Math.abs(s.ms))} ms ${s.ms > 0 ? 'antes' : 'depois'} do compasso`}` : 'NÃO ACHEI A ENTRADA'}`);
        put(`  o som: ${heard.db < -40 ? 'igual ao que o ferret gravou' : 'DIFERENTE do que o ferret gravou'} (a diferença fica ${fmt(-heard.db, 0)} dB abaixo do som)`);
        if (heard.db >= -40) problems.push('o que o Godot tocou não bate com os trechos');
        for (const s of heard.switches) if (!s.found || Math.abs(s.ms) > 30) problems.push(`a troca ${s.from} → ${s.to} saiu do compasso`);
      }
    }
  }
  for (const p of problems) put(`  PROBLEMA: ${p}`);
  doc.problems = problems;
  return { ok: !problems.length, doc, lines };
}

function writeCheck(work, ouvir, secs) {
  fs.writeFileSync(path.join(work, 'ferret_check.gd'), CHECK_GD(ouvir, secs));
  return ['--headless', '--path', work, '-s', 'res://ferret_check.gd'];
}
function parseOut(out) {
  const line = out.split(/\r?\n/).find((l) => l.startsWith('FERRET {'));
  if (!line) return { erro: `o Godot não abriu a música: ${out.trim().split(/\r?\n/).filter((l) => /ERROR|erro/i.test(l)).slice(0, 2).join(' / ') || 'sem resposta'}` };
  return JSON.parse(line.slice(7));
}

// O que o Godot tocou contra os trechos: cada trecho decodificado pelo ffmpeg, posto onde ele entrou de verdade (o
// melhor encaixe perto do compasso). Devolve as trocas (quanto antes ou depois do compasso) e a diferença em dB.
function compare(raw, work, info, clips, q, ffmpeg, total) {
  const b = fs.readFileSync(raw), n = b.length / 8;
  const CL = new Float32Array(n), CR = new Float32Array(n);
  for (let i = 0; i < n; i++) { CL[i] = b.readFloatLE(i * 8); CR[i] = b.readFloatLE(i * 8 + 4); }
  // o som de cada trecho: a soma das camadas, cada uma no volume dela
  const byId = Object.fromEntries(info.ext.map((e) => [e.id, e.path]));
  const res = [...info.text.matchAll(/^clip_(\d+)\/stream = (ExtResource|SubResource)\("([^"]+)"\)/gm)];
  const subs = {};
  for (const m of info.text.matchAll(/\[sub_resource type="AudioStreamSynchronized" id="([^"]+)"\]([\s\S]*?)(?=\n\[|$)/g)) {
    subs[m[1]] = [...m[2].matchAll(/stream_(\d+)\/stream = ExtResource\("([^"]+)"\)\nstream_\1\/volume = ([-\d.]+)/g)].map((x) => ({ id: x[2], db: +x[3] }));
  }
  const sound = {};
  for (const m of res) {
    const parts = m[2] === 'ExtResource' ? [{ id: m[3], db: 0 }] : subs[m[3]] || [];
    let L = null, R = null;
    for (const p of parts) {
      const d = decode(ffmpeg, path.join(work, byId[p.id]));
      const g = Math.pow(10, p.db / 20);
      if (!L) { L = new Float32Array(d.L.length); R = new Float32Array(d.L.length); }
      for (let i = 0; i < Math.min(L.length, d.L.length); i++) { L[i] += d.L[i] * g; R[i] += d.R[i] * g; }
    }
    sound[+m[1]] = { L: L || new Float32Array(0), R: R || new Float32Array(0) };
  }
  const EL = new Float32Array(n), ER = new Float32Array(n);
  const place = (k, at) => { const s = sound[k]; for (let i = 0; i < s.L.length && at + i < n; i++) if (at + i >= 0) { EL[at + i] += s.L[i]; ER[at + i] += s.R[i]; } };
  // o melhor encaixe do começo do trecho k perto de nominal (o que já foi posto sai da conta)
  const fit = (k, nominal, lo, hi) => {
    const s = sound[k], W = Math.min(s.L.length, SR / 2);
    let best = null;
    for (let at = Math.max(0, nominal - lo); at <= nominal + hi && at + W < n; at++) {
      let e = 0;
      for (let i = 0; i < W; i += 4) { const d = CL[at + i] - EL[at + i] - s.L[i]; e += d * d; }
      if (!best || e < best.e) best = { at, e };
    }
    return best;
  };
  const steps = q.order.concat(q.back >= 0 ? [q.back] : []);
  const switches = [];
  let at = null;
  steps.forEach((k, j) => {
    if (j === 0) { const f = fit(k, 0, 0, 4800); at = f ? f.at : 0; place(k, at); return; }
    const prev = steps[j - 1], nominal = at + Math.round(clipSec(firstStream(clips[prev].stream)) * SR);
    const f = fit(k, nominal, 4800, 4800);
    switches.push({ from: clips[prev].name, to: clips[k].name, found: !!f, ms: f ? (nominal - f.at) / SR * 1000 : null });
    at = f ? f.at : nominal;
    place(k, at);
  });
  let es = 0, ss = 0;
  for (let i = 0; i < n; i++) { const dl = CL[i] - EL[i], dr = CR[i] - ER[i]; es += dl * dl + dr * dr; ss += CL[i] * CL[i] + CR[i] * CR[i]; }
  return { switches, db: 10 * Math.log10((es + 1e-20) / (ss + 1e-20)), sec: n / SR };
}

module.exports = { findFfmpeg, findGodot, FFMPEG_HELP, GODOT_HELP, encode, decode, exportGame, godotCheck };
