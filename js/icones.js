/* Ferret — os ícones dos menus: 16×16, feitos de linhas na cor do texto (as partes com class="f" são cheias).
   Os do Weasel (js/icones.js de lá), com os mesmos nomes, mais os da música (tocar, parar, o loop, o MIDI, a partitura).
   F.icone(nome) devolve o <svg>; um nome que não existe dá um espaço vazio do mesmo tamanho. */
(function (F) {
  'use strict';

  const ICONES = {
    // Arquivo (do Weasel)
    novo: '<path d="M9.5 1.5H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V5zM9.5 1.5V5H13M8 7.5V12M5.75 9.75h4.5"/>',
    abrir: '<path d="M1.5 12.5v-9a1 1 0 0 1 1-1h3.2l1.6 1.6h5.2a1 1 0 0 1 1 1v1.4M1.5 12.5l2-6h11l-2 6z"/>',
    exemplos: '<path d="M8 1.5l1.8 4.2 4.5.4-3.4 3 1 4.4L8 11.2l-3.9 2.3 1-4.4-3.4-3 4.5-.4z"/>',
    pasta: '<path d="M1.5 12.5v-9a1 1 0 0 1 1-1h3.2l1.6 1.6h5.2a1 1 0 0 1 1 1v6.9a.5.5 0 0 1-.5.5h-12z"/>',
    salvar: '<path d="M2.5 2.5h9l2 2v9h-11zM5 2.5v3h5.5v-3M4.5 13.5V9.5h7v4"/>',
    zip: '<path d="M1.8 3h12.4v3H1.8zM2.8 6v7.5h10.4V6M8 7.5v4M6 9.8l2 2 2-2"/>',
    renomear: '<path d="M10.8 2.2a1.4 1.4 0 0 1 2 2L5.5 11.5l-2.8.8.8-2.8zM9.5 3.5l3 3"/>',
    excluir: '<path d="M2.5 4.5h11M6 4.5V3a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 .5.5v1.5M4 4.5l.7 9a1 1 0 0 0 1 .9h4.6a1 1 0 0 0 1-.9l.7-9M6.7 7v4.5M9.3 7v4.5"/>',
    // Arquivo: baixar o som, as notas e a partitura
    baixar: '<path d="M8 2v8.5M4.8 7.3 8 10.5l3.2-3.2M2.5 12v1.5h11V12"/>',
    loop: '<path d="M12.6 6A5 5 0 0 0 3.3 6.4M3.4 10a5 5 0 0 0 9.3.4M12.8 2.6V6H9.4M3.2 13.4V10h3.4"/>',
    midi: '<path d="M1.5 3.5h13v9h-13zM5.5 9v3.5M8 9v3.5M10.5 9v3.5"/><rect class="f" x="4.4" y="3.5" width="2.2" height="5.5"/><rect class="f" x="9.4" y="3.5" width="2.2" height="5.5"/>',
    partitura: '<path d="M1.5 3.5h13M1.5 6h13M1.5 8.5h13M1.5 11h13M10.4 12.2V2.5l2.3 1.2"/><ellipse class="f" cx="8.6" cy="12.2" rx="2" ry="1.4"/>',
    // Editar
    desfazer: '<path d="M5.5 3 2.5 6l3 3M2.5 6h7a3.5 3.5 0 0 1 0 7H7"/>',
    refazer: '<path d="M10.5 3l3 3-3 3M13.5 6h-7a3.5 3.5 0 0 0 0 7H9"/>',
    irPara: '<path d="M2 8h8M7 5l3 3-3 3M12.5 3v10"/>',
    // Tocar
    tocar: '<path d="M4.5 2.5v11l9-5.5z"/>',
    parar: '<path d="M3.5 3.5h9v9h-9z"/>',
    doComeco: '<path d="M3 2.5v11M13 2.5v11L5.5 8z"/>',
    // Exibir: as vistas (a de código e a dividida, do Weasel) e o tema
    vistaCodigo: '<path d="M2 2.5h12v11H2zM4.5 5.5h5M4.5 8h7M4.5 10.5h4"/>',
    vistaDividida: '<path d="M2 2.5h12v11H2zM8 2.5v11M3.8 5.5h2.4M3.8 8h2.4M10 5.5h2v2h-2zM10 10h2"/>',
    vistaEstudio: '<path d="M2 2.5h12v11H2zM2 6h12M2 9.5h12"/><rect class="f" x="4" y="3.6" width="4" height="1.3"/><rect class="f" x="7" y="7.1" width="5" height="1.3"/><rect class="f" x="4.5" y="10.6" width="3" height="1.3"/>',
    sol: '<path d="M8 5a3 3 0 1 0 0 6a3 3 0 1 0 0-6M8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M3 3l1 1M12 12l1 1M3 13l1-1M12 4l1-1"/>',
    lua: '<path d="M13.5 10A6 6 0 0 1 6 2.5a6 6 0 1 0 7.5 7.5z"/>',
    sistema: '<path d="M2 2.5h12v8.5H2zM5.5 14h5M8 11v3"/>',
    // Ajuda (do Weasel)
    ajuda: '<path d="M8 1.5a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13M6 6.2a2 2 0 1 1 2.8 1.8c-.5.3-.8.7-.8 1.3v.4M8 11.6v.2"/>',
    atalhos: '<path d="M1.5 4h13v8.5h-13zM4 6.5h.2M6.5 6.5h.2M9 6.5h.2M11.5 6.5h.2M4 9h.2M11.5 9h.2M6.5 9h3"/>',
    guia: '<path d="M3 2.5h8.5a1 1 0 0 1 1 1V14H4a1 1 0 0 1-1-1zM3 12a1 1 0 0 1 1-1h8.5"/>',
    link: '<path d="M9 2.5h4.5V7M13.5 2.5 7.5 8.5M11.5 9.5v4h-9v-9h4"/>',
  };
  F.icones = ICONES;
  F.icone = (nome) => (ICONES[nome] ? `<svg class="i" viewBox="0 0 16 16" aria-hidden="true">${ICONES[nome]}</svg>` : '<span class="i"></span>');
})(globalThis.Ferret = globalThis.Ferret || {});
