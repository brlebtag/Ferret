# Planos

Toda ideia nova vira um plano aqui: o que muda no Ferret, o que muda no jogo, as recomendações e o que falta decidir. Nada começa sem o "pode fazer". No fim de cada etapa, o plano conta como ficou.

## Ainda abertos

- [Viabilidade e etapas](viabilidade.md): por que uma linguagem de música por código, o rascunho dela, os "ouvidos" para o Claude e as cinco etapas. A etapa 0 (o protótipo), a etapa 1 (o núcleo, a linha de comando e uma página simples, 0.1.0), a etapa 2 (os ouvidos, 0.2.0) a etapa 3 (o editor, 0.3.0) e, na ordem nova do plano do estúdio, a etapa 4 (a mesa, 0.4.0) estão feitas.
- [Os ouvidos (etapa 2)](ouvidos.md): a folha de conferência sem dependência, `--info`, `--at`, `--diff`, e os avisos de instrumentos que brigam e de nota fora do tom e do acorde. Feito na 0.2.0; ficou aberto: o aviso de briga não sabe qual instrumento é a melodia.
- [O editor (etapa 3)](editor.md): a folha de conferência na página, tocar a partir de um compasso e repetir um trecho, a nota que leva à linha, números de linha, mudo e solo, e a página mais rápida (cada instrumento guarda as notas já calculadas). Feito na 0.3.0; ficou aberto: zoom na folha e conferir o Firefox.
- [O estúdio: você na interface, o Claude no código](estudio.md): o Ferret como o Weasel, com as três vistas (Código, Dividido e Estúdio), temas e uma interface rica; e o Ferret como harness do Claude: o mesmo arquivo ao vivo, as notas que você deixa na folha, os pedidos de escuta, a escolha entre versões, as travas e a skill `ferret`. Muda a ordem das etapas que faltam: 4 a mesa, 5 a conversa, 6 o estúdio, 7 o jogo, 8 o guia. As decisões foram tomadas em 09/12/2026. A etapa 4 (a mesa: o modo pasta, as vistas, os temas e os menus) saiu na 0.4.0, e a 5 (a conversa: `note`, `ask`, `choose`, `lock`, `--notes`, `--diff HEAD`, `--json` e a skill `ferret`) na 0.5.0. A 6 (o estúdio) espera o "pode fazer".
