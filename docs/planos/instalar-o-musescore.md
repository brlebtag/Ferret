# Instalar o MuseScore e os Muse Sounds: o guia diz o que falta

O Ferret toca tudo com os sons dele, calculados em JavaScript, e não precisa de nada instalado. Mas duas funções usam o **MuseScore Studio 4** e os **Muse Sounds** (as gravações de instrumentos de verdade, de graça pelo Muse Hub):

- `sound=musescore` num `inst`: o MuseScore toca a parte, e o Ferret mistura com as outras (o piano de verdade, o coro, o sax soam bem melhor assim);
- `--musescore-check`, junto do `-o musica.musicxml`: o MuseScore toca a partitura, e o Ferret mede.

Hoje o guia fala dos Muse Sounds de passagem e nunca explica como instalar. Este plano junta o que falta numa seção só.

Nada disso muda o som de uma música que existe. Só o guia, a ajuda e a mensagem de erro mudam.

## 1. O que o guia diz hoje

- **Capítulo 14** (`docs/guia/14-os-instrumentos-no-ferret.md`, a seção do `sound=musescore`): diz que algumas coisas as contas ainda não fazem bem e que os Muse Sounds são "de graça pelo Muse Hub". Não diz como instalar, nem que é opcional.
- **Capítulo 24** (`docs/guia/24-para-fora.md`) e a **referência**: a mensagem "confira no Muse Hub se a coleção Muse Woodwinds está instalada", quando uma parte toca com o som básico.
- **A referência**, na lista dos instrumentos dos Muse Sounds: "de graça pelo Muse Hub".
- **O README**: lista os nomes do `midi=` para os Muse Sounds, sem dizer que eles pedem um programa instalado.

## 2. O que falta

1. **O passo a passo**, sem nenhum link hoje:
   1. baixar e instalar o MuseScore Studio 4 (https://musescore.org);
   2. instalar o Muse Hub, que vem junto no instalador do Windows e do Mac;
   3. no Muse Hub, instalar as coleções dos instrumentos que a música usa.
2. **Quais coleções pedir.** O `cli/musescore.js` já sabe (a tabela do `advice`), mas o guia não mostra:

   | o instrumento (`midi=`) | a coleção |
   |---|---|
   | as cordas (`violin`, `violins`, `cello`…) | Muse Strings |
   | as madeiras, o sax | Muse Woodwinds |
   | os metais | Muse Brass |
   | o piano e os teclados | Muse Keys |
   | as guitarras e o baixo elétrico | Muse Guitars Vol 1 |
   | a harpa | Muse Harp |
   | o coro | Muse Choir |
   | a bateria e a percussão | Muse Percussion |

   Mais os buracos já medidos (MuseScore 4.7.8): o contrabaixo sozinho, o chimbal e o ride fora de um grupo, e o agogô, o cajón, o djembê e a tabla não têm Muse Sounds.
3. **Que é opcional.** Sem o MuseScore, tudo funciona: o WAV, o loop, a página, o MIDI e a partitura em MusicXML. Só o `sound=musescore` e o `--musescore-check` precisam dele.
4. **Onde o Ferret procura o programa.** No Windows, `C:\Program Files\MuseScore 4\bin\MuseScore4.exe`; no Mac, `/Applications/MuseScore 4.app`; no Linux, `mscore` ou `musescore` em `/usr/bin` e `/usr/local/bin`. Em outro lugar, use `--musescore caminho` ou a variável `FERRET_MUSESCORE`. Hoje isso só está no código e no comentário do `cli/web.js`.
5. **Como conferir que deu certo.** O `--musescore-check` num exemplo com piano e coro (o `exemplos/coral.ferret`) diz quem tocou com os Muse Sounds. É o teste da instalação.
6. **A licença**, em uma linha: a música feita com os Muse Sounds é sua; o som cru deles não pode ser redistribuído. Por isso o git não leva os `*.musescore/` (o `todos-os-estilos.md`, §9, mediu e explicou).

## 3. O que muda no Ferret

- **Capítulo 24:** uma seção nova, "Instalar o MuseScore e os Muse Sounds", antes do `--musescore-check`, com os itens 1 a 6.
- **Capítulo 14:** na seção do `sound=musescore`, uma frase dizendo que é opcional e um link para a seção nova.
- **A referência:** um parágrafo curto com a tabela das coleções e os lugares onde o Ferret procura o programa, junto da lista dos instrumentos dos Muse Sounds.
- **O README:** na linha dos Muse Sounds, "pede o MuseScore Studio 4 instalado (veja o capítulo 24)".
- **A mensagem "não achei o MuseScore Studio"** (`cli/musescore.js`): ela já diz o `--musescore` e o link. Ela ganharia o lugar onde procurou ("procurei em C:\Program Files\MuseScore 4\bin\MuseScore4.exe"), para quem instalou noutro lugar entender por quê.
- **A skill** (`.claude/skills/ferret/SKILL.md`): uma linha dizendo que, sem o MuseScore, o Claude não usa o `sound=musescore` e avisa o usuário.

## 4. O que muda no jogo

Nada. O WAV, o loop e o `.tres` não dependem do MuseScore. Uma música com `sound=musescore` usa o som guardado em `musica.musescore/`; quem gera os arquivos do jogo numa máquina sem o MuseScore precisa dessa pasta.

## 5. Recomendações

1. Fazer tudo numa etapa só: é texto, mais uma mudança pequena na mensagem de erro.
2. A seção fica no capítulo 24 (o das saídas para fora), e não num capítulo novo: o MuseScore só aparece ali e no 14.
3. Não mostrar a tela do Muse Hub numa imagem: ela muda a cada versão. O texto diz o nome das coleções, e isso basta.
4. Conferir a seção numa instalação de verdade (a do usuário, MuseScore 4.7.8) antes de escrever os nomes das coleções e os caminhos.

## 6. O que falta decidir

1. A mensagem "não achei o MuseScore Studio" passa a dizer onde procurou?
2. O README ganha uma linha "o que instalar (nada; o MuseScore é opcional)" logo no começo, perto do Node 18?

## 7. Como ficou (0.50.0)

O usuário pôs o plano na fila (11/12/2026), e ele foi feito numa etapa só, com as recomendações do §5. As duas perguntas do §6 ficaram com o sim.

- **Capítulo 24:** a seção nova "Instalar o MuseScore e os Muse Sounds", antes do `--musescore-check`, com o passo a passo, a tabela das coleções, os instrumentos que não têm Muse Sounds, onde o Ferret procura o programa, como conferir (o coral) e a licença em duas frases.
- **Conferido na instalação do usuário** (MuseScore 4.7.8): as oito coleções da tabela estão no Muse Hub com esses nomes (há também a Muse Handbells, que o Ferret não usa), o programa está em `C:\Program Files\MuseScore 4\bin\MuseScore4.exe`, e o `--musescore-check` do coral diz "com os Muse Sounds nas 3 partes".
- **Capítulo 14, referência, README e skill:** que é opcional, as coleções e onde o Ferret procura; o README diz, junto do Node 18, que o MuseScore é opcional.
- **A mensagem** agora diz onde procurou: "não achei o MuseScore Studio: procurei em C:\Program Files\MuseScore 4\bin\MuseScore4.exe".
- O som não muda.
