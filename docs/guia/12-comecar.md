# 12. Começar

> **Parte 2 · O Ferret, tudo o que ele faz.** Este é o primeiro capítulo da Parte 2. Ele não pede que você saiba música: as palavras de música que aparecem aqui (o acorde, o arpejo, o compasso) estão explicadas na [Parte 1](01-o-som.md). Depois dele vêm o capítulo 13 (*A música*) e o 14 (*Os instrumentos*), que contam tudo o que cada linha do arquivo aceita.

O Ferret é uma linguagem para escrever música em texto. Você escreve o tom, os acordes, quem toca e o quê, uma linha de cada vez. O Ferret calcula o som e grava um arquivo de áudio (o WAV) pronto para um jogo ou um vídeo.

Este capítulo mostra onde escrever, como ouvir, como gravar, e o que quer dizer cada linha de uma música pequena.

## Três jeitos de usar

O Ferret é o mesmo nos três. O mesmo arquivo dá o mesmo som, byte a byte, em qualquer um deles:

| onde | precisa instalar | serve para |
|---|---|---|
| **a página publicada** | nada | escrever, ouvir e baixar o WAV, no navegador |
| **a página no seu computador** | o Node 18 | o mesmo, e trabalhar com os arquivos de uma pasta (e junto com o Claude) |
| **a linha de comando** | o Node 18 | gravar o WAV e o loop, conferir a música sem ouvir, levar para o jogo |

Para começar, a página publicada basta.

## A página publicada

Abra [https://brlebtag.github.io/Ferret/](https://brlebtag.github.io/Ferret/). A página tem três partes:

- **o código**, à esquerda: o texto da música;
- **o botão ▶ Tocar**, à direita, com o volume e os avisos. O atalho é <kbd>Ctrl</kbd>+<kbd>Enter</kbd>, e o <kbd>Esc</kbd> para;
- **o Estúdio e a Folha**, embaixo: a música desenhada, uma faixa por instrumento.

As divisórias entre as partes se arrastam; dois cliques numa delas voltam ao tamanho de antes.

A tecla <kbd>F1</kbd> abre a ajuda num painel à direita: a linguagem em um minuto, com um exemplo. <kbd>Shift</kbd>+<kbd>F1</kbd> abre os atalhos do teclado.

**As suas músicas ficam guardadas no navegador.** A lista em cima do código tem todas. Os ícones ao lado dela criam uma música nova, renomeiam a aberta, excluem e baixam todas num `.zip`. O menu **Arquivo › Exemplos** abre os exemplos do Ferret ao lado das suas, sem apagar nada.

**Os exemplos deste guia tocam na página.** Depois de cada exemplo há um link **▶ Tocar na página**. Ele leva o código dentro do próprio endereço: a página abre o exemplo como uma música nova, ao lado das suas.

**Para gravar**, o botão **Baixar WAV** baixa a música inteira, e o **Baixar o loop** baixa só a parte que repete (mais abaixo, em [O loop](#o-loop)).

O [capítulo 25](25-a-pagina.md) mostra a página inteira: os menus, o Estúdio, o Mixer, a conversa.

## A página no seu computador

Para usar a página sem internet, ou para trabalhar com os arquivos de uma pasta, baixe o projeto e abra a página no seu computador. Há dois jeitos.

**Abrir o `index.html` direto**, com dois cliques no arquivo da pasta do projeto. É a mesma página publicada, e as músicas ficam guardadas no navegador, do mesmo jeito.

**Pelo servidor do Ferret**, que precisa do Node (veja [a linha de comando](#a-linha-de-comando), logo abaixo):

```text
npm run web                        a página em http://localhost:5318
npm run web -- --port 8080         a mesma, em outra porta
npm run web -- --dir musicas/      o modo pasta: a página abre os .ferret da pasta musicas/
```

O `--` separa as opções do `npm` das opções do Ferret: tudo o que vem depois dele vai para o servidor.

### O modo pasta (`--dir`)

Com `--dir`, cada música da página é um **arquivo** da pasta (e das subpastas), e não uma música guardada no navegador:

- **O que você muda vai para o disco** meio segundo depois que você para de digitar. A barra de baixo diz "gravado". O <kbd>Ctrl</kbd>+<kbd>S</kbd> grava na hora.
- **O que outro programa grava aparece na hora.** Se o arquivo muda no disco (porque você mudou no editor de texto, ou porque o Claude mudou), a página lê de novo e toca a versão nova do mesmo compasso.
- **Cada arquivo tem um endereço:** `http://localhost:5318/#temas/chefe.ferret` abre o `chefe.ferret` da subpasta `temas`.
- **Arquivo › Novo** cria um `.ferret` na pasta.

É o jeito de trabalhar junto com o Claude: ele escreve e confere pelo código, e você ouve e corrige pela página, nos mesmos arquivos. O [capítulo 23](23-a-conversa-no-arquivo.md) conta como os dois conversam dentro do arquivo.

## A linha de comando

A linha de comando grava o WAV sem abrir a página. É o jeito de gravar muitas músicas de uma vez, de conferir uma música sem ouvir e de levar a música para o jogo.

**1. Instale o Node 18 ou mais novo**, em [nodejs.org](https://nodejs.org). Para conferir, abra o terminal e escreva:

```text
node --version
```

A resposta deve começar com `v18` ou um número maior.

**2. Baixe o projeto do Ferret**, de [github.com/brlebtag/Ferret](https://github.com/brlebtag/Ferret) (pelo botão **Code › Download ZIP** do GitHub, ou com o `git clone`). O Ferret não tem dependências: não há nada para instalar além do Node.

**3. Na pasta do projeto**, grave uma música:

```text
node cli/ferret.js musica.ferret
```

Os exemplos do Ferret estão na pasta `exemplos/`. Experimente com um deles: `node cli/ferret.js exemplos/floresta.ferret` grava o `floresta.wav` na pasta onde você está.

**Neste guia, `ferret` quer dizer `node cli/ferret.js`.** Quando aparecer `ferret musica.ferret --check`, escreva `node cli/ferret.js musica.ferret --check`.

Três comandos para guardar desde já:

| comando | o que faz |
|---|---|
| `ferret musica.ferret` | grava `musica.wav` (e o loop, se a música tem um) |
| `ferret musica.ferret -o trilha.wav` | grava com outro nome, ou em outra pasta (`-o sons/trilha.wav`) |
| `ferret --help` | a ajuda, com todos os comandos |

O `-o` escolhe o nome do arquivo, e o fim do nome escolhe o formato: `.wav`, e também `.ogg` e `.mp3` (pelo [ffmpeg](https://ffmpeg.org)), `.mid` (as notas, em MIDI), `.musicxml` (a partitura) e `.tres` (a música do jogo, para o Godot). O [capítulo 24](24-para-fora.md) mostra cada um, e o [capítulo 21](21-a-forma-e-o-jogo.md), o Godot.

Os outros comandos conferem a música sem gravar (`--check`, `--info`, `--at`, `--contact`): eles ficam para o [capítulo 22](22-conferir-sem-ouvir.md). Por enquanto, guarde só o `--check`, que diz se a música tem algum problema.

## O primeiro arquivo

Escreva esta música na página (ou num arquivo `primeira.ferret`, num editor de texto) e toque:

```ferret
# A primeira música: quatro acordes, uma harpa, um baixo e um bumbo
song tempo=90 key=C
inst harpa pluck
inst baixo bass
inst bumbo kick
chords roda : I V vi IV
pattern batida
  bumbo : x . . . x . . . x . . . x . . .
section a bars=4 chords=roda
  harpa : arp up 1/8
  baixo : root 1/4
  play batida
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=dY49akMxEIR7nWIgbYhjcJEIXhFS-QLuR3rCFs_Syisp2FdLm4uF95MybLEzC9_OPOEDRWMKUYn0812jp8Wts6mAXnQM9Rk9ERdq4SzhGO-CsMienJgq-YwWUpHh_RVTeAyfJubaVgbl2v20HlbUsdbNzzym6CfjL6JjhcpIWBxxwlfE8WQKWwua4djiSIONsbjjZZl_tqnBtygZhKPW4YA1YZgTDLZuFtSCXrDfvc2_l34WKtKw3x0MUK58_IVTlfkcQPML&nome=guia-12-comecar-1)

Você ouve uma harpa subindo pelas notas de quatro acordes, um baixo que marca cada batida e um bumbo junto com ele.

<!-- figura: roll titulo="A primeira música: a harpa em cima, o baixo embaixo" largura=620 -->
![A primeira música no piano roll: a harpa sobe em escada, o baixo toca a fundamental a cada batida](img/12-primeira.svg)

### Linha por linha

**`# A primeira música…`** é um **comentário**. O `#` no começo da linha (ou depois de um espaço) faz o Ferret pular o resto da linha. Serve para você lembrar do que é a música.

**`song tempo=90 key=C`** é a **música**: 90 batidas por minuto, no tom de dó maior (`C` é dó). O [capítulo 13](13-a-musica.md) mostra tudo o que o `song` aceita.

**`inst harpa pluck`** cria um **instrumento**. A primeira palavra é o nome, e é você quem escolhe (`harpa`, `violao`, `nevoa`); a segunda é o **timbre**, o tipo de som (`pluck` é uma corda beliscada). Um nome, um timbre, e depois as opções, se quiser. O [capítulo 14](14-os-instrumentos-no-ferret.md) explica o `inst`, e o [15](15-o-catalogo-de-timbres.md), cada timbre.

**`chords roda : I V vi IV`** é uma **lista de acordes**, um por compasso. `roda` é o nome da lista. `I`, `V`, `vi` e `IV` são graus: o primeiro, o quinto, o sexto e o quarto acordes do tom (em dó maior: C, G, Am e F). A maiúscula é o acorde maior, e a minúscula, o menor. O [capítulo 16](16-os-acordes-no-ferret.md) tem tudo dos acordes.

**`pattern batida`** começa um **pattern**: um ritmo ou uma melodia escrita nota por nota. As linhas recuadas embaixo dele (com espaço no começo) pertencem a ele.

**`  bumbo : x . . . x . . . x . . . x . . .`** diz o que o bumbo toca: `x` bate, `.` espera. São 16 passos de semicolcheia, um compasso de 4/4: o bumbo bate nos quatro tempos. O [capítulo 17](17-nota-por-nota.md) ensina a escrever nota por nota.

**`section a bars=4 chords=roda`** é um **trecho** (uma seção) chamado `a`, de quatro compassos, com os acordes da lista `roda`. As linhas recuadas embaixo dela dizem quem toca no trecho.

**`  harpa : arp up 1/8`** e **`  baixo : root 1/4`** são **geradores**: eles tiram as notas dos acordes por você. O `arp up 1/8` toca as notas do acorde uma de cada vez, subindo, a cada colcheia; o `root 1/4` toca a fundamental de cada acorde, a cada batida. O [capítulo 18](18-os-geradores.md) mostra todos.

**`  play batida`** toca o pattern `batida` dentro da seção, repetido até ela acabar.

**`arrange a`** é a **ordem** dos trechos. Aqui só tem um. É a única linha que toda música precisa ter.

Os seis comandos aparecem sempre nesta ordem: `song`, `inst`, `chords`, `pattern`, `section` e `arrange`. Do geral para o detalhe: primeiro a música, depois quem toca, o que toca, e em que ordem.

### O que tem padrão

Quase tudo tem um valor de partida. Sem o `song`, a música fica em 100 batidas por minuto, em dó maior, no compasso de 4/4. Esta música, sem a linha `song`, ainda toca:

```ferret
# Sem o song: 100 batidas por minuto, em dó maior
inst harpa pluck
chords roda : I V vi IV
section a bars=4 chords=roda
  harpa : arp up 1/8
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=LcxBCsIwEEDRfU7xwa1gBRdS6AG6FrqfNqENmkyYpF7MI3gxEd0_3oFbSChV89pz7jpmadFLpaiRYt6bHgkJ_36RJKq5mGtjEytCeezL3S2bmq-YeqFnZOIZGSdXw9KiZoRZrA4XfnD4Qse_6BEr7IXz6erETPIaEPcB&nome=guia-12-comecar-2)

Só o `arrange` é obrigatório. Sem ele, o Ferret não sabe o que tocar. E cada nome usado precisa existir: um `harpa :` numa seção pede um `inst harpa`, e um `chords=roda` pede um `chords roda`.

## As regras da escrita

Poucas regras valem para o arquivo inteiro:

- **Uma ordem por linha.** As linhas recuadas (com espaço no começo) pertencem ao `pattern` ou à `section` de cima. Quantos espaços, tanto faz: um ou dez.
- **As opções são `nome=valor`**, sem espaço em volta do `=`: `tempo=90`, `vol=-4`, `step=1/8`.
- **Os números** aceitam fração e decimal: `1/8`, `0.6`, `-4`. Use o ponto, e não a vírgula: `0.6`, e não `0,6`.
- **As durações** são frações da nota inteira (a semibreve): `1/4` é a semínima, uma batida no 4/4; `1/8` é a colcheia, meia batida; `1/16` é a semicolcheia. Um compasso de 4/4 tem 16 passos de `1/16`.
- **O comentário** começa com `#` no começo da linha ou depois de um espaço. Grudado num número, o `#` é o sustenido: `7#` é o sétimo grau meio tom acima. Por isso, um comentário no fim da linha leva um espaço antes do `#`.
- **Um texto vai entre aspas:** `"a harpa some"`. Dentro das aspas, o `#` não começa comentário. Aspas dentro do texto não valem (use `'`), e aspas que abrem e não fecham dão erro. O texto aparece nas conversas com o Claude ([capítulo 23](23-a-conversa-no-arquivo.md)).
- **Os nomes da linguagem são em inglês** (`song`, `chord`, `arp`); os seus nomes (os instrumentos, as seções, os patterns) são seus: `harpa`, `refrao`, `batida`.

Os mesmos acordes, com comentários no fim das linhas:

```ferret
# Os comentários: no começo da linha, ou depois de um espaço
song tempo=90 key=C            # dó maior, 90 batidas por minuto
inst harpa pluck               # a corda beliscada
chords roda : I V vi IV        # um acorde por compasso
section a bars=4 chords=roda
  harpa : arp up 1/8           # subindo, a cada colcheia
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=VY4xagMxFER7nWLA7UIcSBEvbJXKVTr3s5LwfrzSF_orQ46TygfIEfZiYZ1A4ikH5s3b4d3gNcW8rJ9V1HpkvRfrTRGIWfLEDtoQYlExhIiWEK1wvakzzWcsMRUdDntc4sfwhn_ZIaxfSBStHQ57jFwk0FC0IkluizrJtmBiLUSZm7_gMTsQXmsgxjiLeQY6P2kNhqqB6HHECVfB8fQ3aQncRvF-5DUVmqmz6BfRDGJkteEFP6BhAzn8SvRgLWgFz0-vDx7WRslBu02IYbOa_RSFjrUynyPovgE&nome=guia-12-comecar-3)

## Mudar e ouvir de novo

O jeito de aprender o Ferret é mudar um número e tocar de novo. Na primeira música, experimente:

- `tempo=60` deixa a música lenta; `tempo=140`, rápida.
- `key=G` muda o tom para sol maior: tudo sobe junto, e a música soa igual, mais aguda.
- `arp down 1/8` desce; `arp updown 1/16` sobe e desce, duas vezes mais rápido.
- `bars=8` faz o trecho ter oito compassos: a lista de quatro acordes toca duas vezes.
- `chords roda : i VI III VII` com `key=Am` deixa a música em lá menor. Os graus contam a partir do tom.

### Quando algo dá errado

Se algo estiver errado, o Ferret para e diz **onde** (o arquivo, a linha e a coluna) e **o que fazer**:

<!-- erro: "Q7" não é um acorde -->
```ferret
# Um erro de propósito: Q7 não é um acorde
song tempo=90 key=C
inst harpa pluck
chords roda : I Q7
section a bars=2 chords=roda
  harpa : arp up 1/8
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=Lcu9DcIwEAbQ_qb4JAbgpwlEckVFmYIBDvuURCG-09kpmIeKmhGyGELQv7fBdYa4K5LAXG19l7Fqi65BXp-K9YVlBkf1JFQ096gym4bTDpM8wpnGXCoGdmPYfYkTxUE9FbgmRosLuoaKxDpqBuPGXsIBPxO-hvDfLdgNi2G_PRK7c-4FTB8&nome=guia-12-comecar-4)

```text
exemplo.ferret:4:17 erro: "Q7" não é um acorde. Use graus (i, VI, V7, ii°, bVII) ou nomes (Dm, Bb, C7, Fmaj7), com o baixo depois da barra (C/E) e dois num compasso com a vírgula (IV,V)
```

O `4:17` quer dizer linha 4, coluna 17. Na página, a mensagem aparece embaixo, e um clique nela leva o cursor até lá.

Um **erro** é uma coisa que o Ferret não entende: ele para, e não toca. Um **aviso** é uma coisa que ele entende, mas que provavelmente não é o que você quis (um instrumento que ninguém ouve, uma nota fora do tom): a música toca, e o aviso aparece ao lado. O [capítulo 22](22-conferir-sem-ouvir.md) mostra cada aviso, com o conserto.

## Gravar o WAV

Na página, o **Baixar WAV**. Na linha de comando:

```text
$ ferret primeira.ferret
primeira.wav: 15,4 s (10,7 s de música + 4,7 s de cauda), -16,0 LUFS, pico -3,2 dBFS — calculado em 1,9 s
```

A linha diz tudo o que saiu:

- **10,7 s de música**: quatro compassos de 4/4 a 90 batidas por minuto.
- **4,7 s de cauda**: depois da última nota, o som ainda soa um pouco, como numa sala de verdade. O Ferret grava esse fim inteiro, até sumir (o tamanho da cauda depende da sala, no [capítulo 13](13-a-musica.md#a-sala-room)).
- **-16,0 LUFS**: o volume da música. O Ferret mede o som e leva ao volume certo para um jogo, sozinho. Você não precisa acertar o volume; o `vol=` de cada instrumento é só o equilíbrio entre eles.
- **pico -3,2 dBFS**: o ponto mais alto da onda. O Ferret segura os picos abaixo de −1, para o som nunca rachar.

O WAV sai em 48 kHz, 16 bits, estéreo. O mesmo arquivo grava sempre o mesmo WAV, byte a byte: você pode apagar o WAV e gravar de novo quando quiser.

Com `-q` (quieto), o Ferret não escreve nada, só os erros e os avisos.

## O loop

No jogo, a música não acaba: ela repete enquanto o jogador está na fase. Muitas vezes há uma **introdução**, que toca uma vez, e uma parte que **repete**.

No `arrange`, o `loop=` diz onde a repetição começa:

```ferret
# Uma fase: a introdução toca uma vez, e o a repete para sempre
song tempo=90 key=Am
inst tapete pad vol=-6
inst harpa  pluck
inst baixo  bass
inst bumbo  kick
chords roda : i VI III VII
pattern batida
  bumbo : x . . . x . . . x . . . x . . .
section intro bars=2 chords=roda
  tapete : chord hold
section a bars=4 chords=roda
  tapete : chord hold
  harpa  : arp up 1/8
  baixo  : root 1/4
  play batida
arrange intro a loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jZC9TsNAEIT7e4qRaIEQFCGw5ILSD0D6sb0kJ__sae8cJbwOBQ-SF0PmbDoktMVKox3NfHuDt4F4Z5QChB-TaTtdv66fiqQNMQ3EST5uIVAQJkGSINCIKEMwcVHHA5IMQcuXB3RyKV8H58eYkLgctzhpX949ZflICwRCPzVdVmr6swI1Y1yEaagV6HzTueao1kaYtkQBj32FqqqwryoXmJLYiJrJt3RYfAXOuP-ZP7aL0iSvY-ZFTYvlI3JQOQc5rOWLLOOofftrY7bs_mHBiluAFjAFbDfPc9OMXMBUE7abnZs_wsvKQjOOB1kaEr1qKOm-AQ&nome=guia-12-comecar-5)

<!-- figura: roll titulo="A introdução (compassos 1 e 2) e o a, que repete (3 a 6)" largura=720 -->
![A fase no piano roll: dois compassos só do tapete, depois quatro com todos](img/12-loop.svg)

Com `loop=`, o Ferret grava **dois arquivos**:

```text
$ ferret fase.ferret
fase.wav: 20,7 s (16,0 s de música + 4,7 s de cauda), -16,0 LUFS, pico -1,5 dBFS — calculado em 3,3 s
fase_loop.wav: 10,7 s (do compasso 3 ao fim), sem estalo na emenda
```

- **`fase.wav`**: a música inteira, do começo, com a cauda no fim. É para ouvir, ou para um vídeo.
- **`fase_loop.wav`**: só a parte que repete, do compasso 3 (onde o `a` começa) até o fim. A cauda (o eco e as notas que ainda soavam no fim) vai somada de volta no começo, que é o que se ouviria na segunda volta. Posto em loop, ele emenda em si mesmo, sem estalo.

No jogo, toque o `fase.wav` uma vez e emende o `fase_loop.wav` em loop. Na página, a caixa **Repetir o loop** toca assim, para você ouvir a emenda; o **Baixar o loop** baixa o `_loop.wav`.

Sem introdução, o loop é a música inteira: `arrange a loop=a`. Uma música sem `loop=` grava só o WAV.

O `loop=` aponta para a **primeira** vez que a seção aparece no `arrange`: em `arrange intro a b a loop=a`, a música volta sempre para o primeiro `a`. O [capítulo 21](21-a-forma-e-o-jogo.md) mostra a forma inteira, as camadas que entram com o perigo e a troca de trecho no Godot.

Quando você não quer o loop num comando, o `--no-loop` grava só a música inteira.

## Em resumo

| para | escreva |
|---|---|
| abrir a página | [brlebtag.github.io/Ferret](https://brlebtag.github.io/Ferret/), e <kbd>Ctrl</kbd>+<kbd>Enter</kbd> toca |
| a página com os arquivos de uma pasta | `npm run web -- --dir pasta` |
| gravar o WAV | `node cli/ferret.js musica.ferret` (ou **Baixar WAV**, na página) |
| gravar com outro nome | `-o trilha.wav` |
| uma parte que repete no jogo | `arrange intro a loop=a`, que grava também o `_loop.wav` |
| conferir se há problema | `--check` |

- Uma música tem seis comandos, nesta ordem: `song`, `inst`, `chords`, `pattern`, `section` e `arrange`. Só o `arrange` é obrigatório.
- As linhas recuadas pertencem ao `pattern` ou à `section` de cima.
- O `#` começa um comentário; grudado num número, é o sustenido.
- O Ferret leva o volume ao certo sozinho, e o mesmo arquivo dá sempre o mesmo som.

## Para experimentar

1. Na primeira música, troque `pluck` por `bell`, e depois por `pad`. É o mesmo arpejo, com outro timbre.
2. Ainda nela, troque o `root 1/4` do baixo por `root 1/8`. O baixo toca duas vezes mais.
3. Na fase, mude a introdução para quatro compassos (`bars=4`) e grave. Confira, na linha que o Ferret escreve, de que compasso o loop começa agora.
4. Escreva um erro de propósito (um `inst` com um timbre que não existe, como `inst harpa harpa`) e leia o que o Ferret diz.

**Próximo:** [13. A música (`song`)](13-a-musica.md).
