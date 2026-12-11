# 1. A primeira música

Neste capítulo você escreve uma música de dois compassos, toca e muda. Não precisa saber música: os acordes vêm prontos, e o Ferret escreve as notas.

## Abrir a página

A página do Ferret é o `index.html` da pasta do projeto. Abra no navegador (dois cliques no arquivo). Ela tem três partes:

- **o código**, à esquerda: o texto da música;
- **o botão Tocar** (ou <kbd>Ctrl</kbd>+<kbd>Enter</kbd>), à direita, com o volume e os avisos;
- **o estúdio e a folha**, embaixo: a música desenhada.

As divisórias entre as partes se arrastam, para dar mais espaço a uma delas; dois cliques numa divisória voltam ao tamanho padrão.

As suas músicas ficam guardadas neste navegador. A lista no alto, ao lado do menu, tem todas; os ícones ao lado dela criam uma música nova, renomeiam, excluem e baixam todas num `.zip`. Os exemplos (menu Arquivo › Exemplos) abrem ao lado das suas, sem apagar nada.

A tecla <kbd>F1</kbd> abre a ajuda num painel à direita: a linguagem em um minuto, com um exemplo. <kbd>Shift</kbd>+<kbd>F1</kbd> abre os atalhos do teclado. <kbd>Esc</kbd> fecha o painel.

Apague o que estiver no código e escreva a música abaixo.

## Cinco linhas

```ferret
# A primeira música: dois acordes e uma harpa
song tempo=90 key=C
inst harpa pluck
chords roda : I V
section a bars=2 chords=roda
  harpa : arp up 1/8
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=Lcs9DsIwDIbh3af4JA7AzwSVMiAmLsDuJlYblcSR3QxcjZWLIVTm93l3uKJZLpKNUT5vz5EHJM0OjmpJHIJeGDNbY3KtE1YpTcPlgEVe4Ua5-rpltGePC8VZLTlME2PAHQ9yiWvWCsbI5uGEjYQfIfznAWwNveG4PxObcZ0ETF8&nome=guia-01-primeira-musica-1)

Toque. Você ouve uma harpa subindo pelas notas de dois acordes. Linha por linha:

- `#` começa um **comentário**: o Ferret não lê o resto da linha. Serve para você lembrar do que é a música.
- `song tempo=90 key=C` é a **música**: 90 batidas por minuto, em dó maior (`C` é dó).
- `inst harpa pluck` cria um **instrumento**: o nome é seu (`harpa`), e o tipo é o timbre (`pluck`, uma corda beliscada).
- `chords roda : I V` é uma **lista de acordes**, um por compasso. `I` e `V` são graus: o primeiro e o quinto acordes do tom. Em dó maior, dó e sol.
- `section a bars=2 chords=roda` é um **trecho** de dois compassos, com os acordes da lista `roda`.
- `  harpa : arp up 1/8` (com espaço no começo) diz o que a harpa toca no trecho: o **arpejo** dos acordes, as notas uma de cada vez, subindo, a cada colcheia (`1/8`).
- `arrange a` é a **ordem** dos trechos. Aqui só tem um.

## Mudar e ouvir de novo

Troque um número e toque de novo:

- `tempo=60` deixa a música lenta; `tempo=140`, rápida.
- `key=Am` muda o tom para lá menor. Os graus contam a partir do tom; então, para um acorde menor, use minúscula: `chords roda : i v`. Escrita assim, a música fica triste.
- `arp down 1/8` desce; `arp updown 1/16` sobe e desce, duas vezes mais rápido.
- `bars=4` faz o trecho ter quatro compassos: a lista de dois acordes toca duas vezes.

Se algo estiver errado, a mensagem diz a linha e a coluna, e o que fazer. Clique nela para ir até lá.

## Gravar o som

Na página, **Baixar WAV** grava o som. Pela linha de comando (precisa do [Node](https://nodejs.org) 18 ou mais novo):

```text
node cli/ferret.js minha.ferret
```

O Ferret grava `minha.wav`, com o volume medido, pronto para um jogo ou um vídeo. O mesmo arquivo dá sempre o mesmo som, byte a byte.

**Próximo:** [2. Os acordes e quem toca](02-acordes.md).
