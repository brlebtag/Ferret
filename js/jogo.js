/* Ferret — a música do jogo, para o Godot 4: os trechos (um para cada vez que uma seção aparece no arrange), o
   som de cada um (as notas dele com a cauda inteira: em fila, os trechos somam a música), as camadas (layer) e o
   texto do .tres (AudioStreamInteractive, com um AudioStreamSynchronized por trecho quando há camadas), dos
   .import (o andamento e os compassos de cada OGG ou MP3) e do ajudante ferret_musica.gd. Tudo aqui é conta e
   texto; o ffmpeg e o Godot ficam na linha de comando (cli/godot.js). */
(function (F) {
  'use strict';
  const MAX_CLIPS = 63; // o limite do AudioStreamInteractive

  // o tempo do Godot: uma batida é a figura de baixo do compasso (a semínima no 4/4, a colcheia no 6/8), então o
  // compasso tem sempre um número inteiro de batidas (o Godot pede pelo menos 2)
  function beat(score, tempo = score.song.tempo, meter = score.song.meter) {
    const [n, d] = meter;
    let bpm = tempo * d / 4, barBeats = n;
    while (barBeats < 2) { bpm *= 2; barBeats *= 2; }
    return { bpm, barBeats };
  }

  // os trechos, na ordem do arrange: [{ name, section, start, bars, line, next }]. A primeira vez de uma seção leva o
  // nome dela; as outras, nome_2, nome_3. next: o trecho seguinte na fila (o último volta para o do loop=; sem
  // loop=, -1: a música para)
  function clips(score) {
    const taken = new Set(score.sections.map((s) => s.name)), count = {}, out = [];
    for (const s of score.sections) {
      count[s.name] = (count[s.name] || 0) + 1;
      let name = s.name;
      if (count[s.name] > 1) {
        let k = count[s.name];
        while (taken.has(`${s.name}_${k}`)) k++;
        name = `${s.name}_${k}`;
        taken.add(name);
      }
      const c = { name, section: s.name, start: s.start, bars: s.bars, line: s.line, next: -1 };
      // com tempo= nas seções: onde o trecho acaba e o andamento dele; o compasso dele (meter=), o rubato e a fermata
      if (score.tempoMap) { c.end = s.end; if (s.tempo) c.tempo = s.tempo; }
      if (s.meter) c.meter = s.meter;
      if (s.rubato) c.rubato = s.rubato;
      if (s.fermata) c.fermata = s.fermata;
      out.push(c);
    }
    const loop = score.loopStart === null ? -1 : out.findIndex((c) => Math.abs(c.start - score.loopStart) < 1e-9);
    out.forEach((c, i) => { c.next = i + 1 < out.length ? i + 1 : loop; });
    return out;
  }

  // as camadas: as do código e, se sobra instrumento, a base (os que não estão em camada nenhuma). Sem layer: null
  function layersOf(score) {
    if (!score.layers || !score.layers.length) return null;
    const used = new Set(score.layers.flatMap((l) => l.insts));
    const rest = Object.keys(score.insts).filter((n) => !used.has(n));
    const out = score.layers.map((l) => ({ name: l.name, insts: l.insts.slice(), off: l.off }));
    if (rest.length) {
      const b = out.find((l) => l.name === 'base');
      if (b) b.insts.push(...rest); else out.unshift({ name: 'base', insts: rest, off: false });
    }
    return out;
  }

  // o som de um trecho: só as notas dele, com a cauda inteira, no ganho final da música (gainDb). only: os
  // instrumentos que entram (uma camada); sem ele, todos. O silêncio do fim da cauda sai (o trecho nunca fica
  // mais curto que os compassos dele).
  function renderClip(score, clip, gainDb, only = null) {
    const end = clip.end !== undefined ? clip.end : clip.start + clip.bars * score.barWn;
    const sub = Object.assign({}, score, { events: score.events.filter((e) => e.t >= clip.start - 1e-9 && e.t < end - 1e-9), totalWn: end, songWn: score.totalWn, songEvents: score.songEvents || score.events });
    const mute = only ? new Set(Object.keys(score.insts).filter((n) => !only.includes(n))) : null;
    const origin = Math.round(clip.start * 240 / score.song.tempo * F.render.SR);
    const mix = F.render.renderMix(sub, clip.start, { mute, stems: false, origin });
    F.render.master(mix.L, mix.R, score.song.target, gainDb);
    const barsN = Math.round((clip.end !== undefined ? clip.end - clip.start : clip.bars * score.barWn) * 240 / score.song.tempo * F.render.SR);
    let n = mix.L.length;
    while (n > barsN && Math.abs(mix.L[n - 1]) < 1e-5 && Math.abs(mix.R[n - 1]) < 1e-5) n--;
    return { L: mix.L.slice(0, n), R: mix.R.slice(0, n), barsN, origin };
  }

  const gdNum = (v) => (Number.isInteger(v) ? `${v}.0` : String(+v.toFixed(6)));
  const KINDS = { ogg: { importer: 'oggvorbisstr', type: 'AudioStreamOggVorbis' }, mp3: { importer: 'mp3', type: 'AudioStreamMP3' } };

  // o .import de um OGG ou MP3: o Godot completa o resto quando importa
  function importText(kind, { loop = false, bpm = 0, beatCount = 0, barBeats = 4 } = {}) {
    const k = KINDS[kind];
    return `[remap]\n\nimporter="${k.importer}"\ntype="${k.type}"\n\n[params]\n\nloop=${loop}\nloop_offset=0\nbpm=${gdNum(bpm)}\nbeat_count=${beatCount}\nbar_beats=${barBeats}\n`;
  }

  // A fila do Godot: [{ clip, name, copy, next }]. O Godot tem um tocador por trecho; quando a fila volta a um trecho
  // cuja cauda ainda soa, ele recomeça esse tocador e a cauda é cortada (medido no 4.7.2). Ele também não passa de
  // um trecho para ele mesmo. Então as voltas do loop se repetem, com cópias do mesmo som (a (2), b (2)), até cada
  // cauda caber antes da volta. barN[i]: os compassos do trecho i, em amostras; tailN[i]: a cauda dele, em amostras.
  function chain(cl, barN, tailN) {
    const loopAt = cl.length ? cl[cl.length - 1].next : -1;
    const pre = loopAt < 0 ? cl.map((c, i) => i) : cl.map((c, i) => i).slice(0, loopAt);
    const cyc = loopAt < 0 ? [] : cl.map((c, i) => i).slice(loopAt);
    const margin = Math.round(0.05 * 48000); // o Godot começa o trecho seguinte até uns 13 ms antes
    let k = 1;
    // a volta de p é preparada quando começa o trecho antes dela: entre o fim de p e isso, tocam os outros M − 2
    const fits = (k) => {
      const M = cyc.length * k;
      if (M < 2) return false;
      for (let p = 0; p < M; p++) {
        let gap = 0;
        for (let j = 1; j <= M - 2; j++) gap += barN[cyc[(p + j) % cyc.length]];
        if (gap < tailN[cyc[p % cyc.length]] + margin) return false;
      }
      return true;
    };
    if (cyc.length) while (!fits(k) && (k + 1) * cyc.length + pre.length <= MAX_CLIPS) k++;
    const out = pre.map((i) => ({ clip: i, name: cl[i].name, copy: 1, next: -1 }));
    for (let c = 1; c <= k; c++) for (const i of cyc) out.push({ clip: i, name: c === 1 ? cl[i].name : `${cl[i].name} (${c})`, copy: c, next: -1 });
    out.forEach((e, j) => { e.next = j + 1 < out.length ? j + 1 : cyc.length ? pre.length : -1; });
    return { entries: out, copies: k, ok: !cyc.length || fits(k) };
  }

  // o .tres da música interativa. entries: a fila (chain); files[i]: o arquivo do trecho i (sem camadas) ou a lista
  // dos arquivos das camadas dele (com camadas, na ordem de layers). As cópias usam o mesmo som. Os caminhos são
  // relativos ao .tres.
  // toques: [{ name, file }], os stingers que o ferret_musica.gd toca por cima (toque("achou"))
  function tresText(entries, files, layers, toques = []) {
    const ext = [], subs = [], head = '[gd_resource type="AudioStreamInteractive" format=3]';
    let id = 0;
    const extId = (file) => { id++; ext.push(`[ext_resource type="AudioStream" path="${file}" id="${id}"]`); return id; };
    const streamOf = {};
    for (const e of entries) {
      const i = e.clip;
      if (streamOf[i]) continue;
      if (!layers) { streamOf[i] = `ExtResource("${extId(files[i])}")`; continue; }
      const ids = files[i].map(extId);
      const sid = `camadas_${i + 1}`;
      subs.push([`[sub_resource type="AudioStreamSynchronized" id="${sid}"]`, `stream_count = ${ids.length}`,
        ...ids.flatMap((x, k) => [`stream_${k}/stream = ExtResource("${x}")`, `stream_${k}/volume = ${layers[k].off ? '-60.0' : '0.0'}`])].join('\n'));
      streamOf[i] = `SubResource("${sid}")`;
    }
    const res = ['[resource]', `clip_count = ${entries.length}`];
    entries.forEach((e, i) => {
      res.push(`clip_${i}/name = &"${e.name}"`, `clip_${i}/stream = ${streamOf[e.clip]}`, `clip_${i}/auto_advance = ${e.next >= 0 ? 1 : 0}`);
      if (e.next >= 0) res.push(`clip_${i}/next_clip = ${e.next}`);
    });
    // as trocas. Quando o jogo pede outro trecho: no próximo compasso (from_time 2), do começo dele (to_time 1), o
    // velho sumindo em uma batida (fade_mode 4). Na fila, de cada trecho para o seguinte, sem sumir (fade_mode 0): o
    // Godot passa no fim dos compassos e deixa a cauda do velho tocar até o fim por cima do novo (com o sumir, ela
    // seria cortada em uma batida). Se o jogo pede o seguinte da fila, o velho para no compasso, sem sumir.
    const tr = (from, to, fade, beats) => [`Vector2i(${from}, ${to}): {`, `"fade_beats": ${beats},`, `"fade_mode": ${fade},`, '"from_time": 2,', '"to_time": 1', '}'];
    const pairs = entries.map((e, i) => [i, e.next]).filter(([, n]) => n >= 0);
    const all = [tr(-1, -1, 4, '1.0'), ...pairs.map(([x, y]) => tr(x, y, 0, '0.0'))];
    res.push('_transitions = {', all.map((t) => t.join('\n')).join(',\n'), '}');
    if (layers) res.push(`metadata/camadas = PackedStringArray(${layers.map((l) => `"${l.name}"`).join(', ')})`);
    if (toques.length) res.push('metadata/toques = {', toques.map((t) => `"${t.name}": ExtResource("${extId(t.file)}")`).join(',\n'), '}');
    return [head, ext.join('\n'), ...subs, res.join('\n')].join('\n\n') + '\n';
  }

  // Tudo da música do jogo, menos o OGG: os trechos, o som de cada um (ou de cada camada), a fila e o texto do .tres e
  // dos .import. base: o começo do nome dos arquivos (floresta: floresta_intro.ogg). onPart({ file, L, R, import })
  // recebe o som de cada arquivo assim que ele fica pronto (para não guardar todos de uma vez).
  function build(score, gainDb, base, onPart, toques = []) {
    const cl = clips(score);
    if (cl.length > MAX_CLIPS) throw new Error(`a música tem ${cl.length} trechos, e o Godot aceita até ${MAX_CLIPS}. Junte seções no arrange`);
    const layers = layersOf(score);
    const { bpm, barBeats } = beat(score);
    // o andamento de um trecho: o da seção (tempo=96); no que muda aos poucos (tempo=96>70), o que dá o tamanho
    // certo do trecho, então a fila emenda no fim dele, mas a troca no meio não cai bem no compasso
    // (no compasso de outro tamanho, as batidas dele; na fermata, como no que muda aos poucos: o que dá o tamanho)
    const clipBeat = (c) => beat(score, c.tempo ? c.tempo[0] : score.song.tempo, c.meter);
    const clipBpm = (c, barsN) => {
      if (!c.tempo && !c.meter && !c.fermata) return bpm;
      if ((!c.tempo || c.tempo[0] === c.tempo[1]) && !c.fermata) return clipBeat(c).bpm;
      return c.bars * clipBeat(c).barBeats * 60 / (barsN / F.render.SR);
    };
    for (const c of cl) if (c.tempo || c.meter || c.fermata) c.bpm = (!c.tempo || c.tempo[0] === c.tempo[1]) && !c.fermata ? clipBeat(c).bpm : null;
    const files = [], barN = [], tailN = [], parts = [];
    for (const c of cl) {
      const want = layers ? layers.map((l) => ({ file: `${base}_${c.name}_${l.name}.ogg`, only: l.insts })) : [{ file: `${base}_${c.name}.ogg`, only: null }];
      let tail = 0, bars = 0;
      for (const p of want) {
        const r = renderClip(score, c, gainDb, p.only);
        const bb = c.meter ? clipBeat(c).barBeats : barBeats;
        onPart({ file: p.file, L: r.L, R: r.R, import: importText('ogg', { bpm: clipBpm(c, r.barsN), beatCount: c.bars * bb, barBeats: bb }) });
        parts.push({ file: p.file, sec: r.L.length / F.render.SR });
        bars = r.barsN; tail = Math.max(tail, r.L.length - r.barsN);
      }
      barN.push(bars); tailN.push(tail);
      files.push(layers ? want.map((p) => p.file) : want[0].file);
    }
    const ch = chain(cl, barN, tailN);
    return { clips: cl, entries: ch.entries, copies: ch.copies, chainOk: ch.ok, layers, bpm, barBeats, files: parts, tres: tresText(ch.entries, files, layers, toques) };
  }

  // o ajudante do jogo: um AudioStreamPlayer com trecho() e camada()
  const HELPER = `extends AudioStreamPlayer
## Ferret: a música do jogo. Ponha este script num AudioStreamPlayer e, no stream, o .tres que o ferret gravou.
##   trecho("b")                   vai para o trecho b no próximo compasso (o nome é o da seção); parado, começa nele
##   camada("perigo", true, 1.0)   liga uma camada aos poucos, em 1 segundo (false desliga)
##   toque("achou")                toca um stinger por cima da música
## Os trechos seguem sozinhos, na ordem do arrange, e voltam para o loop=. As cópias, como "a (2)", têm o som do
## trecho a: com elas, o Godot não corta a cauda de um trecho quando a fila volta para ele.

func _musica() -> AudioStreamInteractive:
	var it := stream as AudioStreamInteractive
	if it == null:
		push_error("Ferret: o stream deste AudioStreamPlayer não é a música do jogo (o .tres que o ferret gravou)")
	return it

func trecho(nome: String) -> void:
	var it := _musica()
	if it == null:
		return
	var nomes := PackedStringArray()
	for i in it.clip_count:
		nomes.append(String(it.get_clip_name(i)))
	var k := nomes.find(nome)
	if k < 0:
		push_error("Ferret: o trecho %s não existe. Os trechos: %s" % [nome, ", ".join(nomes)])
		return
	if not playing:
		it.initial_clip = k
		play()
		return
	var pb := get_stream_playback() as AudioStreamPlaybackInteractive
	if pb:
		pb.switch_to_clip(k)

func camada(nome: String, ligada: bool, segundos := 1.0) -> void:
	var it := _musica()
	if it == null:
		return
	var camadas: PackedStringArray = it.get_meta("camadas", PackedStringArray())
	var k := camadas.find(nome)
	if k < 0:
		push_error("Ferret: a camada %s não existe. As camadas: %s" % [nome, ", ".join(camadas)])
		return
	var feitas := []
	for i in it.clip_count:
		var s := it.get_clip_stream(i) as AudioStreamSynchronized
		if s == null or s in feitas:
			continue
		feitas.append(s)
		var de := db_to_linear(s.get_sync_stream_volume(k)) if s.get_sync_stream_volume(k) > -59.0 else 0.0
		var tw := create_tween()
		tw.tween_method(func(v: float) -> void: s.set_sync_stream_volume(k, linear_to_db(v) if v > 0.001 else -60.0), de, 1.0 if ligada else 0.0, max(segundos, 0.01))

var _toques := {}

func toque(nome: String) -> void:
	var it := _musica()
	if it == null:
		return
	var t: Dictionary = it.get_meta("toques", {})
	if not t.has(nome):
		push_error("Ferret: o toque %s não existe. Os toques: %s" % [nome, ", ".join(PackedStringArray(t.keys()))])
		return
	var p: AudioStreamPlayer = _toques.get(nome)
	if p == null:
		p = AudioStreamPlayer.new()
		p.stream = t[nome]
		add_child(p)
		_toques[nome] = p
	p.bus = bus
	p.volume_db = volume_db
	p.play()
`;

  // os stingers que a música do jogo toca por cima: { name, file } (o OGG que a exportação grava)
  const toquesOf = (score, base) => score.stingers.map((st) => ({ name: st.name, file: `${base}_${st.name}.ogg` }));

  F.jogo = { MAX_CLIPS, beat, clips, chain, layersOf, renderClip, importText, tresText, build, HELPER, toquesOf };
})(globalThis.Ferret = globalThis.Ferret || {});
