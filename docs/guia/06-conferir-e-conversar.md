# 6. Conferir e conversar com o Claude

O Ferret foi feito para duas pessoas no mesmo arquivo: você, que ouve, e o Claude, que não ouve, mas lê o código e vê imagens. Este capítulo mostra como o Claude confere uma música sem ouvir, e como vocês conversam dentro do próprio `.ferret`.

## A folha de conferência

```text
node cli/ferret.js fase.ferret --contact
```

O `--contact` grava `fase.png`, a **folha**: uma imagem da música inteira, compasso a compasso.

- **as notas** de cada instrumento, na cor dele, com os acordes em cima;
- **o espectrograma**: onde está a energia do som, do grave ao agudo. Um bloco amarelo no grave quer dizer grave demais, embolado;
- **o volume** ao longo do tempo, para ver os buracos e os picos;
- **os avisos**, marcados nos compassos.

Na página, a aba **Folha** mostra a mesma imagem. Clique num compasso para tocar dali.

## Os comandos de conferir

| comando | o que diz |
|---|---|
| `--check` | os avisos: a escrita e o som (um instrumento que some, o limitador apertando, o estalo na emenda do loop) |
| `--info` | a música em números: as seções, o volume, onde cada instrumento soa e quanto a conta gastou |
| `--at 9` | o compasso 9: as linhas do código que tocam ali |
| `--diff antes.ferret` | o que mudou, nas notas e no som |
| `--diff HEAD` | o que mudou desde a última versão gravada no git |

Quando você diz "o compasso 9 está confuso", o Claude roda `--at 9`, vê as linhas, muda, e confere com o `--diff` que só aquilo mudou. Mas se a música combina com a cena, só quem ouve diz.

## A conversa no arquivo

Vocês conversam com linhas no próprio `.ferret`. Elas não mudam o som:

```ferret
# A conversa: uma nota sua, um pedido do Claude e duas versões do tema
song tempo=90 key=C
inst sino  bell
inst harpa pluck vol=-4
chords roda : I V vi IV
pattern tema step=1/8 oct=5
  sino : 3 - 2 1 2 - - . | 5 - 4 3 2 - - .
pattern tema:b step=1/8 oct=5
  sino : 5 - 3 1 2 - - . | 7, - 2 4 5 - - .
choose tema a b use=b
section a bars=4 chords=roda
  harpa : arp up 1/8 oct=3 lock
  play tema
arrange a
note 3..4 "a harpa está alta aqui"
ask 1..2 "o tema b canta melhor que o a?"
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=dZFLbsJADIb3c4pf6ZakhQS1jRRVFSsuwN6ZWE2UyXiYBxJSL9ND9ARcrAqBBYvu_Pzs337CJ7TYE_tANdJEsBIJIdEKaYLjbugEnWBnKHUMRpcoYK6__HKYM5EnUkHs12w5ad5fMPK52anBhogwWAFaNmbxe_KO4EzSI05imrxSuhffBXjpCDX2OOA0YH9QjmJkb68DECK7Zv38BtGx2Sos4BolcmywxgY5chT4xhY5KpT3yAOmbv8FzW3lA-h1dWVX19RM0r1I4GUfQosUuGlVYB0HsXOEfGgqLHqaWY_CTXAN8g7J4T65hBE9KsAZOi83JO_JfjFIWYmMsigqZHQDcIiXH5CJBDqmIVMURqyLYoNseQFaaLKRMLHpxeOYGAL6yNQf&nome=guia-06-conferir-e-conversar-1)

- `note 3..4 "…"` é uma **nota sua** para o Claude, sobre os compassos 3 e 4. Na página, o **+ Nota** escreve para você, com os compassos escolhidos na folha. Quando o Claude resolve, ele marca `done="baixei a harpa"`; quem apaga a nota é você, depois de ouvir.
- `ask 1..2 "…"` é uma **pergunta do Claude**. Na página, você responde com **sim** ou **não**, e a resposta vai para o arquivo (`answer=`).
- `pattern tema:b` é **outra versão** do tema, e `choose tema a b use=b` diz qual toca. Na página, um clique troca a versão, para comparar de ouvido.
- `lock` no fim de uma linha **trava** o que você aprovou: o Claude não muda essa linha sem perguntar, e a página apaga os controles dela.

O `--notes` mostra a conversa inteira, com o que toca em cada trecho.

## Os dois no mesmo arquivo

```text
npm run web -- --dir musicas
```

Abre a página com os `.ferret` da pasta `musicas`. O que você muda na página vai para o disco meio segundo depois. O que o Claude grava no disco aparece na página na hora, tocando do mesmo compasso. Você ouve e aponta; ele escreve e confere.

## Daqui para a frente

O [capítulo 7](07-outros-estilos.md) leva o Ferret para outros estilos: o lo-fi, a música de pista, o chiptune. A [referência](referencia.md) tem tudo o que o Ferret entende: cada comando, cada opção e os padrões. O [exemplo da floresta](../../exemplos/floresta.ferret) é uma música inteira, e o [dos efeitos](../../exemplos/efeitos.ferret) tem os sons de uma fase.
