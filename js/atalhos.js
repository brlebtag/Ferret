/* Ferret — os atalhos da página (Ajuda › Atalhos do teclado, Shift+F1 ou Ctrl+?), como a folha de atalhos do Weasel.
   A lista é só dados: o painel à direita lê ela, com uma busca em cima, e o tools/guia.js (no npm test) confere que toda tecla
   dos menus (js/app.js) está aqui. Um atalho novo na página precisa de uma linha nova nesta lista.

   Cada linha: k = a tecla (ou uma lista de teclas que fazem o mesmo; o mouse também), d = o que faz, w = onde vale. */
(function (F) {
  'use strict';

  const ANY = 'em qualquer lugar';
  const groups = [
    { title: 'Tocar e arquivo', items: [
      { k: 'Ctrl+Enter', d: 'calcula o som e toca (do compasso escolhido na folha, ou do começo)', w: ANY },
      { k: 'Esc', d: 'fecha a ajuda e esta folha; com elas fechadas, para o som', w: ANY },
      { k: 'Ctrl+S', d: 'salva: baixa o .ferret aberto (no modo pasta, grava no disco na hora)', w: ANY },
      { k: 'Ctrl+O', d: 'abre .ferret do computador, ao lado das suas músicas (no modo pasta, os arquivos da pasta)', w: ANY },
      { k: 'F1', d: 'abre e fecha a ajuda: a linguagem em um minuto', w: ANY },
      { k: ['Shift+F1', 'Ctrl+?'], d: 'abre e fecha esta folha de atalhos', w: ANY },
    ] },
    { title: 'No código', items: [
      { k: 'Tab', d: 'recua dois espaços (as linhas de um pattern e de uma section ficam recuadas)', w: 'no código' },
      { k: 'Ctrl+Z', d: 'desfaz (também o que o estúdio mudou no código)', w: ANY },
      { k: ['Ctrl+Y', 'Ctrl+Shift+Z'], d: 'refaz', w: ANY },
      { k: 'Ctrl+G', d: 'vai para uma linha', w: ANY },
      { k: 'clique num aviso', d: 'leva à linha e à coluna do aviso', w: 'na lista dos avisos' },
    ] },
    { title: 'Na folha', items: [
      { k: 'clique num compasso', d: 'toca dali', w: 'na folha' },
      { k: 'arrastar por vários compassos', d: 'repete o trecho, em volta', w: 'na folha' },
      { k: 'clique numa nota', d: 'leva à linha que escreveu a nota', w: 'na folha' },
      { k: 'Ctrl+roda do mouse', d: 'muda o zoom da folha (os botões − e +, à direita das abas)', w: 'na folha' },
    ] },
    { title: 'No estúdio', items: [
      { k: 'arrastar uma seção', d: 'muda a ordem do arrange', w: 'no estúdio' },
      { k: 'clique num acorde', d: 'troca o acorde', w: 'no estúdio' },
      { k: 'clique num instrumento ou numa nota', d: 'mostra as Propriedades dele, à direita', w: 'no estúdio' },
      { k: ['M', 'S'], d: 'os botões de cada faixa: M cala o instrumento, S deixa só ele (só para ouvir: o WAV sai inteiro)', w: 'no estúdio e no Mixer' },
      { k: 'dois cliques num botão deslizante', d: 'volta ao padrão', w: 'nas Propriedades e no Mixer' },
    ] },
    { title: 'No editor de notas', note: 'Uma linha de pattern, escolhida no estúdio, abre o editor de notas embaixo.', items: [
      { k: 'clique numa casa vazia', d: 'põe uma nota', w: 'no editor de notas' },
      { k: 'arrastar uma nota', d: 'muda a altura (a nota que se curva, 3b>3, leva a curva junto)', w: 'no editor de notas' },
      { k: 'arrastar a ponta direita', d: 'muda a duração', w: 'no editor de notas' },
      { k: ['botão direito', 'Delete'], d: 'apaga a nota', w: 'no editor de notas' },
      { k: ['↑', '↓'], d: 'sobe ou desce meio tom a nota escolhida', w: 'no editor de notas' },
      { k: ['Shift+↑', 'Shift+↓'], d: 'sobe ou desce uma oitava', w: 'no editor de notas' },
    ] },
    { title: 'Na página', items: [
      { k: 'arrastar uma divisória', d: 'muda o tamanho das partes (o código, a folha, a coluna da direita)', w: ANY },
      { k: 'dois cliques numa divisória', d: 'volta ao tamanho padrão', w: ANY },
      { k: ['←', '→', '↑', '↓', 'Enter', 'Esc'], d: 'andam pelos menus, escolhem e fecham', w: 'num menu aberto' },
    ] },
  ];
  const list = (k) => (Array.isArray(k) ? k : [k]);
  const intro = 'Os atalhos de teclado e os gestos do mouse da página. No Mac, ⌘ no lugar do Ctrl.';

  // ---------- o painel (só na página) ----------
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // a busca não liga para maiúsculas nem acentos ("duracao" acha "duração")
  const fold = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  // o que parece tecla vira <kbd>; o gesto do mouse fica em texto
  const isKey = (k) => /^(Ctrl|Shift|Alt|Tab|Esc|Enter|Delete|F\d|[A-Z]$|[←→↑↓]$)/.test(k);
  function build(body) {
    let h = `<p class="keysIntro">${esc(intro)}</p>`;
    for (const g of groups) {
      h += `<section><h3>${esc(g.title)}</h3>${g.note ? `<p class="keysNote">${esc(g.note)}</p>` : ''}<table>`;
      for (const it of g.items) {
        const ks = list(it.k);
        const text = fold([g.title, ...ks, it.d, it.w || ''].join(' '));
        h += `<tr data-t="${esc(text)}"><td>${ks.map((k) => (isKey(k) ? `<kbd>${esc(k)}</kbd>` : `<span class="gesture">${esc(k)}</span>`)).join(' ')}</td><td>${esc(it.d)}${it.w ? ` <small>· ${esc(it.w)}</small>` : ''}</td></tr>`;
      }
      h += '</table></section>';
    }
    h += '<p class="keysNone" hidden>Nenhum atalho com esse texto.</p>';
    body.innerHTML = h;
  }
  function filter(body, q) {
    q = fold(q.trim());
    let any = false;
    for (const sec of body.querySelectorAll('section')) {
      let n = 0;
      for (const tr of sec.querySelectorAll('tr')) {
        const on = !q || tr.dataset.t.includes(q);
        tr.hidden = !on;
        if (on) n++;
      }
      sec.hidden = !n;
      if (n) any = true;
    }
    body.querySelector('.keysNone').hidden = any;
  }

  F.atalhos = { groups, list, intro, build, filter };
})(globalThis.Ferret = globalThis.Ferret || {});
