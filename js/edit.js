/* Ferret — as trocas de texto do estúdio. Cada gesto da página (arrastar uma seção, trocar um acorde, pôr uma
   nota no piano roll, fixar um gerador em pattern) vira uma troca pequena numa linha do código: só o pedaço que
   mudou, com os espaços, os | dos compassos, o comentário e o lock no lugar. Tudo aqui é texto entrando e texto
   saindo, sem página: o test/edit.js confere no Node. */
(function (F) {
  'use strict';
  const T = F.theory;

  // ---------- uma linha: as palavras, o comentário e o lock ----------
  // as palavras do corpo (sem o comentário), com a coluna de cada uma (começa no 1), sem o lock
  function parts(line) {
    const body = F.lang.stripComment(line);
    const ws = F.lang.words(body).filter((x, j) => !(j >= 1 && x.w === 'lock'));
    return { body, comment: line.slice(body.length), ws };
  }
  const isOpt = (w) => w.indexOf('=') > 0;
  const locked = (line) => F.lang.words(F.lang.stripComment(line)).some((x, j) => j >= 1 && x.w === 'lock');

  // troca a palavra old que começa na coluna col por neu
  function replaceAt(line, col, old, neu) {
    if (line.substr(col - 1, old.length) !== old) throw new Error(`na coluna ${col} não está "${old}"`);
    return line.slice(0, col - 1) + neu + line.slice(col - 1 + old.length);
  }

  // o que vem depois de "nome :" (ou "nome:"), sem as opções: os passos de um pattern, os acordes de um chords
  function afterColon(ws) {
    if (ws.length && ws[0].w.endsWith(':') && ws[0].w.length > 1) return ws.slice(1);
    if (ws.length >= 2 && ws[1].w === ':') return ws.slice(2);
    return null;
  }

  // ---------- os passos de uma linha de pattern ----------
  // "  sino : 5 - 4 3 | 6 - 5 . vel=0.5" -> os passos (sem os | e as opções), com a coluna de cada um
  function steps(line) {
    const a = afterColon(parts(line).ws);
    if (!a) return null;
    const items = a.filter((x) => !isOpt(x.w));
    return { steps: items.filter((x) => x.w !== '|'), items, bars: items.some((x) => x.w === '|') };
  }
  // troca os passos de uma linha por outros (o mesmo número, ou mais: os de sobra vão no fim, depois do último
  // passo). Só as palavras que mudaram são trocadas.
  function setSteps(line, toks) {
    const s = steps(line);
    if (!s) throw new Error('a linha não é "instrumento : passos"');
    if (toks.length < s.steps.length) throw new Error('setSteps não tira passos');
    let out = line;
    const extra = toks.slice(s.steps.length);
    if (extra.length) {
      const last = s.items[s.items.length - 1];
      const at = last.col - 1 + last.w.length;
      out = out.slice(0, at) + ' ' + extra.join(' ') + out.slice(at);
    }
    for (let i = s.steps.length - 1; i >= 0; i--) if (toks[i] !== s.steps[i].w) out = replaceAt(out, s.steps[i].col, s.steps[i].w, toks[i]);
    return out;
  }
  // + compasso: n pausas no fim dos passos, depois de um | quando a linha separa os compassos
  function addBar(line, n) {
    const s = steps(line);
    if (!s) throw new Error('a linha não é "instrumento : passos"');
    const last = s.items[s.items.length - 1];
    const at = last ? last.col - 1 + last.w.length : line.length;
    const add = (s.bars && last && last.w !== '|' ? ' |' : '') + ' .'.repeat(n);
    return line.slice(0, at) + add + line.slice(at);
  }

  // as notas de uma lista de passos: [{ i, len, tok }] (o - segura a nota de antes; depois de um ., não segura nada)
  function spans(toks) {
    const out = [];
    let cur = null;
    toks.forEach((t, i) => {
      if (t === '-') { if (cur) cur.len++; return; }
      if (t === '.' || t === '|') { cur = null; return; }
      cur = { i, len: 1, tok: t };
      out.push(cur);
    });
    return out;
  }
  // a nota que cobre o passo i (começa nele ou segura até ele)
  const noteAt = (toks, i) => spans(toks).find((s) => i >= s.i && i < s.i + s.len) || null;
  // os - logo depois de k viram pausas (eles seguravam uma nota que acabou antes)
  function cutHolds(toks, k) { while (k < toks.length && toks[k] === '-') toks[k++] = '.'; }
  // põe a nota tok no passo i. Numa casa vazia, ela dura um passo; em cima de uma nota, troca a nota (e fica com
  // a duração dela); no meio de uma nota, a de antes acaba ali e a nova segue até onde a outra ia
  function placeNote(toks, i, tok) {
    const out = toks.slice();
    const at = noteAt(out, i);
    out[i] = tok;
    if (!at) cutHolds(out, i + 1);
    return out;
  }
  function deleteNote(toks, i) {
    const out = toks.slice();
    const at = noteAt(out, i);
    if (!at) return out;
    for (let k = at.i; k < at.i + at.len; k++) out[k] = '.';
    return out;
  }
  // a nota do passo i passa a durar n passos (ela cobre o que estava no caminho)
  function setLength(toks, i, n) {
    const out = toks.slice();
    const at = noteAt(out, i);
    if (!at) return out;
    const end = Math.min(out.length, at.i + Math.max(1, n));
    for (let k = at.i + 1; k < end; k++) out[k] = '-';
    for (let k = end; k < at.i + at.len; k++) out[k] = '.';
    cutHolds(out, end);
    return out;
  }
  // a bateria: . -> x -> X -> . (o x3 e o x? guardam o que vem depois do x: x3 -> X3 -> .)
  const cycleDrum = (t) => { const m = /^([xX])(.*)$/.exec(t || ''); return !m ? 'x' : m[1] === 'x' ? 'X' + m[2] : '.'; };

  // ---------- notas e graus ----------
  // o passo vira nota MIDI (ou null): 5, 7#, 3', 7, e A4 (o 5? é o 5, que toca às vezes; o 3b>3, o 3b)
  function tokenMidi(key, tok, oct) {
    tok = String(tok).replace(/\?[\d.]*$/, '').split('>')[0];
    const m = /^(\d+)([#b]?)([',]*)$/.exec(tok);
    if (m) {
      if (Number(m[1]) < 1) return null;
      const shift = (m[3].match(/'/g) || []).length - (m[3].match(/,/g) || []).length;
      return T.degreeToMidi(key, Number(m[1]), m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0, shift, oct);
    }
    return T.parseNoteName(tok);
  }
  // a nota que se curva (3b>3): as notas do caminho, a primeira inclusive ([63, 64]); null se alguma não é nota
  function tokenPath(key, tok, oct) {
    const ms = String(tok).replace(/\?[\d.]*$/, '').split('>').map((p) => (p === '' ? null : tokenMidi(key, p, oct)));
    return ms.some((m) => m === null) ? null : ms;
  }
  // a nota MIDI vira grau no tom, com a oitava da linha: 5, 7# (meio tom acima do 7), 3' (uma oitava acima), 7,
  function degreeToken(key, midi, oct) {
    const rel = midi - (12 * (oct + 1) + key.tonic);
    const shift = Math.floor(rel / 12), r = rel - 12 * shift;
    let d = key.scale.indexOf(r), acc = '';
    if (d < 0) { d = key.scale.indexOf(r - 1); acc = '#'; }
    return `${d + 1}${acc}${shift > 0 ? "'".repeat(shift) : ','.repeat(-shift)}`;
  }
  // o mesmo, com nome (A4, Bb3): para as linhas escritas com nomes
  const nameToken = (key, midi) => T.noteName(key, midi);
  // a linha usa nomes (A4) em vez de graus?
  const usesNames = (toks) => toks.some((t) => /^[A-G][#b]?-?\d$/.test(t)) && !toks.some((t) => /^\d/.test(t));

  // ---------- os acordes de uma linha chords ----------
  function chordEntries(line) {
    const a = afterColon(parts(line).ws.slice(1));
    return a ? a.filter((x) => x.w !== '|' && !isOpt(x.w)) : null;
  }
  function setChord(line, i, tok) {
    const e = chordEntries(line);
    if (!e || !e[i]) throw new Error(`a linha não tem o acorde ${i + 1}`);
    return replaceAt(line, e[i].col, e[i].w, tok);
  }
  // os acordes comuns no tom: os do tom e os emprestados mais usados
  function commonChords(key) {
    const own = key.mode === 'minor' ? ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII'] : ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'];
    const borrowed = key.mode === 'minor' ? ['V', 'V7', 'iv7', 'bII'] : ['bVII', 'iv', 'V7', 'bVI'];
    return { own, borrowed };
  }

  // ---------- o arrange ----------
  // a linha nova com a ordem e o loop; o comentário e o lock ficam
  function arrangeLine(line, names, loop) {
    const p = parts(line);
    const others = p.ws.slice(1).filter((x) => isOpt(x.w) && !x.w.startsWith('loop=')).map((x) => x.w);
    const lead = /^\s*/.exec(line)[0];
    const trail = /\s*$/.exec(p.body)[0];
    let b = `${lead}arrange ${names.join(' ')}`;
    if (loop) b += ` loop=${loop}`;
    if (others.length) b += ' ' + others.join(' ');
    if (locked(line)) b += ' lock';
    return b + (p.comment ? (trail || ' ') + p.comment : '');
  }

  // ---------- as palavras de um gerador (arp up 1/8), sem mexer nas opções ----------
  function genWords(line) {
    const a = afterColon(parts(line).ws);
    return a ? a.filter((x) => !isOpt(x.w)) : null;
  }
  function setGenWords(line, neu) {
    const g = genWords(line);
    if (!g || !g.length) throw new Error('a linha não é "instrumento : gerador"');
    const first = g[0], last = g[g.length - 1];
    return line.slice(0, first.col - 1) + neu.join(' ') + line.slice(last.col - 1 + last.w.length);
  }

  // ---------- linhas novas no fim do arquivo ----------
  // no fim, elas não mudam o número de nenhuma outra (a força sorteada usa o número da linha)
  function appendBlock(text, lines) {
    let t = text;
    if (t && !t.endsWith('\n')) t += '\n';
    if (t.trim() && !/\n\s*\n$/.test(t)) t += '\n';
    return t + lines.join('\n') + '\n';
  }
  // um nome livre: pattern1, pattern2… (ou tema2, tema3…)
  function freeName(base, taken, from = 1) {
    for (let n = from; ; n++) if (!taken.has(`${base}${n}`)) return `${base}${n}`;
  }
  const lineAt = (text, n) => text.split('\n')[n - 1];
  function setLine(text, n, fn) {
    const ls = text.split('\n');
    ls[n - 1] = fn(ls[n - 1]);
    return ls.join('\n');
  }

  // ---------- fixar em pattern: as notas de um gerador, escritas nota por nota ----------
  // text: o código; line: a linha do gerador; secName: a seção dele. Devolve { text, name } ou { error }.
  function fixGenerator(text, line, secName) {
    let score;
    try { score = F.lang.parse(text); } catch (e) { return { error: 'o código tem um erro: corrija antes de fixar' }; }
    const d = score.defs, sec = d.sections[secName];
    const it = sec && sec.items.find((x) => x.kind === 'gen' && x.line === line);
    if (!it) return { error: `a linha ${line} não é um gerador da seção ${secName}` };
    if (locked(lineAt(text, line))) return { error: 'a linha está travada (lock)' };
    const where = score.sections.find((s) => s.name === secName);
    if (!where) return { error: `a seção ${secName} não toca (não está no arrange)` };
    // com tempo= nas seções, as notas guardam o tempo escrito (mu), na grade da música
    const barWn = where.barWn || score.barWn, t0 = where.mu !== undefined ? where.mu : where.start, t1 = t0 + where.bars * barWn;
    const g = it.gen.map((x) => x.w), kind = g[0];
    if (kind === 'strum') return { error: 'o strum não vira pattern: o pattern não tem o dedilhado. Use chord no lugar dele, e fixe' };
    const fr = (s) => F.lang.fraction(s);
    // o ritmo escrito (chord x . . x): os passos dele, e o - que segura
    const rtoks = /^[xX.|-]$/.test(g[1] || '') ? g.slice(1) : null;
    const rper = rtoks ? rtoks.indexOf('|') < 0 ? rtoks.length : rtoks.indexOf('|') : 0;
    const rflat = rtoks ? rtoks.filter((x) => x !== '|') : null;
    const rate = rtoks ? barWn / rper : kind === 'chord' ? (g[1] === 'hold' || g[1] === undefined ? barWn : fr(g[1])) : fr((kind === 'arp' ? g[2] : g[1]) || (kind === 'arp' ? '1/8' : '1/4'));
    const gateDef = kind === 'chord' && !rtoks ? (g[1] === 'hold' || g[1] === undefined ? 1 : 0.8) : 0.85;
    const gate = it.opts.gate !== undefined ? Number(it.opts.gate) : gateDef;
    // o tempo escrito (tq): com o balanço ou o tempo solto, a nota soa fora da grade, mas foi escrita nela
    const tw = (e) => (e.mu !== undefined ? e.mu : e.tq !== undefined ? e.tq : e.t);
    const evs = score.events.filter((e) => e.line === line && tw(e) >= t0 - 1e-9 && tw(e) < t1 - 1e-9);
    // o hold num compasso de dois acordes (IV,V) toca no meio do compasso, fora da grade do hold
    if (!rtoks && (g[1] === 'hold' || (kind === 'chord' && g[1] === undefined)) && evs.some((e) => { const k = (tw(e) - t0) / rate; return Math.abs(k - Math.round(k)) > 1e-6 && !e.w0; })) return { error: 'a lista tem dois acordes num compasso (IV,V), e o hold troca no meio dele: troque para chord 1/2 (ou um passo menor), e fixe' };
    const n = Math.round((t1 - t0) / rate), spb = Math.round(barWn / rate);
    // num grupo (cordas : chord hold), cada instrumento ganha a sua linha, do agudo para o grave
    const gr = !d.insts[it.inst] && d.groups && d.groups[it.inst];
    const lanes = gr ? gr.voices.slice().reverse().map((v) => v.name) : [it.inst];
    const atOf = (name) => {
      const at = []; for (let k = 0; k < n; k++) at.push([]);
      for (const e of evs) { const k = Math.round((tw(e) - t0) / rate); if (k >= 0 && k < n && e.inst === name) at[k].push(e.midi); }
      for (const a of at) a.sort((x, y) => x - y);
      return at;
    };
    const key = where.key || score.song.key, all = evs.map((e) => e.midi);
    // a oitava que deixa menos ' e , nos graus
    let oct = 4, best = Infinity;
    for (let o = 0; o <= 8; o++) {
      const cost = all.reduce((s, m) => s + Math.abs(Math.floor((m - (12 * (o + 1) + key.tonic)) / 12)), 0);
      if (cost < best) { best = cost; oct = o; }
    }
    const taken = new Set(Object.keys(d.patterns));
    const name = freeName('pattern', taken);
    const indent = /^\s*/.exec(lineAt(text, line))[0] || '  ';
    const extra = [];
    if (it.opts.vel !== undefined) extra.push(`vel=${it.opts.vel}`);
    if (Math.abs(gate - 1) > 1e-9) extra.push(`gate=${+gate.toFixed(4)}`);
    for (const k of ['swing', 'swing.step', 'loose']) if (it.opts[k] !== undefined) extra.push(`${k}=${it.opts[k]}`);
    const block = [`pattern ${name} step=${F.lang.fmtFrac(rate)} oct=${oct}`];
    for (const lane of lanes) {
      const at = atOf(lane), voices = Math.max(1, ...at.map((a) => a.length));
      for (let v = 0; v < voices; v++) {
        const toks = at.map((a, k) => (a.length > v ? degreeToken(key, a[v], oct) : rflat && rflat[k % rflat.length] === '-' ? '-' : '.'));
        const bars = [];
        for (let k = 0; k < toks.length; k += spb) bars.push(toks.slice(k, k + spb).join(' '));
        block.push(`${indent}${lane} : ${bars.join(' | ')}${extra.length ? ' ' + extra.join(' ') : ''}`);
      }
    }
    // as opções do timbre da linha (cut=400>4000) continuam valendo na seção, numa linha só delas
    const genKeys = ['oct', 'vel', 'gate', 'swing', 'swing.step', 'loose'];
    const tone = Object.keys(it.opts).filter((k) => k[0] !== '@' && !genKeys.includes(k)).map((k) => `${k}=${it.opts[k]}`);
    // a linha do gerador vira play, no mesmo lugar (o comentário fica)
    let out = setLine(text, line, (l) => { const p = parts(l); return `${indent}play ${name}${p.comment ? ' ' + p.comment : ''}${tone.length ? `
${indent}${it.inst} : ${tone.join(' ')}` : ''}`; });
    out = appendBlock(out, block);
    return { text: out, name };
  }

  // ---------- só aqui: uma cópia do pattern para uma seção ----------
  // patName: o pattern que o play toca (ou a escolha); playLine: a linha do play. Devolve { text, name } ou { error }.
  function onlyHere(text, patName, playLine) {
    let score;
    try { score = F.lang.parse(text); } catch (e) { return { error: 'o código tem um erro: corrija antes' }; }
    const d = score.defs;
    const ch = d.chooses[patName];
    const p = ch ? d.versionOf(patName, ch.use) : d.patterns[patName];
    if (!p) return { error: `o pattern ${patName} não existe` };
    if (locked(lineAt(text, playLine))) return { error: 'a linha do play está travada (lock)' };
    const base = p.name.replace(/:.*$/, '').replace(/\d+$/, '');
    const name = freeName(base, new Set(Object.keys(d.patterns)), 2);
    const ls = text.split('\n');
    const block = [];
    // a linha do pattern, com o nome novo e sem o lock (a cópia é para mexer); as linhas recuadas dele
    const head = ls[p.line - 1];
    const hw = parts(head).ws;
    let h = replaceAt(head, hw[1].col, hw[1].w, name);
    h = h.replace(/(\s+)lock(?=\s|$)/, '');
    block.push(h);
    for (let k = p.line; k < ls.length; k++) {
      const l = ls[k];
      if (!F.lang.stripComment(l).trim()) { if (/^\s+#/.test(l)) continue; break; }
      if (!/^\s/.test(l)) break;
      block.push(l.replace(/(\s+)lock(?=\s|$)/, ''));
    }
    // o play passa a tocar a cópia
    const pw = parts(ls[playLine - 1]).ws;
    const tok = pw.slice(1).find((x) => x.w === patName);
    if (!tok) return { error: `a linha ${playLine} não toca ${patName}` };
    let out = setLine(text, playLine, (l) => replaceAt(l, tok.col, tok.w, name));
    out = appendBlock(out, block);
    return { text: out, name };
  }

  // onde um pattern toca: as linhas de play (e as seções delas) que o tocam, direto ou pela escolha
  function playsOf(score, patName) {
    const d = score.defs, out = [];
    for (const s in d.sections) {
      for (const it of d.sections[s].items) {
        if (it.kind !== 'play') continue;
        for (const px of it.pats) {
          const ch = d.chooses[px.w];
          const p = ch ? d.versionOf(px.w, ch.use) : d.patterns[px.w];
          if (p && p.name === patName) out.push({ section: s, line: it.line, token: px.w, played: score.sections.some((x) => x.name === s) });
        }
      }
    }
    return out;
  }

  F.edit = {
    parts, locked, replaceAt, steps, setSteps, addBar, spans, noteAt, placeNote, deleteNote, setLength, cycleDrum,
    tokenMidi, tokenPath, degreeToken, nameToken, usesNames, chordEntries, setChord, commonChords, arrangeLine, genWords,
    setGenWords, appendBlock, freeName, fixGenerator, onlyHere, playsOf,
  };
})(globalThis.Ferret = globalThis.Ferret || {});
