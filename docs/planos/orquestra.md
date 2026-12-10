# A orquestra, sempre em código

**Situação:** ideia de 10/12/2026. No mesmo dia, você disse "trabalhe no próximo plano, comita e envie": as etapas seguem as recomendações da seção 7, e o que pedia o seu ouvido foi decidido pela medida (seção 8). A etapa 0, a 0.15.0 (a força, os jeitos de tocar e o MIDI da orquestra), a 0.16.0 (o grupo e o with=), a 0.17.0 (as cordas com arco e o naipe), a 0.18.0 (os sopros), a 0.19.0 (a percussão e a harpa) e a 0.20.0 (a partitura e o MuseScore que toca) estão prontas: o plano está feito. O som de cada etapa espera o seu ouvido.

**O pedido.** Existem programas que tocam uma orquestra sinfônica, com cada instrumento. Você perguntou se o Ferret consegue, e pediu um plano para dois caminhos:

1. **A orquestra de verdade, por fora:** o Ferret faz a música, e um programa de orquestra (o MuseScore Studio, por exemplo) toca as notas dele.
2. **A orquestra calculada, por dentro:** o Ferret ganha os instrumentos da orquestra, calculados com contas, como o `pluck` já calcula uma corda.

**A regra deste plano:** "O Ferret é sempre música procedural" (você, 10/12/2026). A música nasce de regras e do `seed=`: os geradores (`chord`, `arp`, `walk`, `strum`, `euclid`), os patterns e a forma. O som é calculado amostra por amostra. Nada de gravações de instrumentos (samples): nem dentro do Ferret, nem baixadas por ele. No caminho 1, a orquestra de fora toca as notas que o Ferret gerou, e o Ferret não vira um programa de orquestra. Como sempre, uma palavra nova só age quando é escrita, e as músicas de hoje continuam soando igual.

## 1. O que o Ferret tem hoje

| tem | não tem |
|---|---|
| `strings`: as cordas de sintetizador (cinco serras que entram devagar) | a corda tocada com arco: o arco que prende e solta a corda, o corpo de madeira |
| `pluck`: a corda beliscada (a harpa, o pizzicato) | o corpo do violino no pizzicato; a harpa com a ressonância longa |
| `bell`: perto da celesta e do glockenspiel | o sino tubular, o triângulo |
| `organ`, `synth`, `fm` | os metais (trompa, trompete, trombone, tuba) e as madeiras (flauta, oboé, clarinete, fagote) |
| `tom`, `cymbal`, `kick` | o tímpano (afinado na nota), o bumbo de orquestra, os pratos a dois |
| `vel=`: a força no ataque da nota; `vol=-20>-6`: o volume que cresce na seção, como um botão na mistura | a força do músico: a nota forte fica mais brilhante, e a fraca, mais escura; o crescendo dentro de uma nota longa |
| `gate=` e `glide=` | os jeitos de tocar: ligado (legato), curto (staccato), o tremolo, o pizzicato na mesma linha do arco, a surdina |
| `vibrato=`, que entra aos poucos | o naipe (o grupo que toca o mesmo instrumento): oito violinos, cada um com o seu vibrato e um pouco fora do tempo |
| a sala (`room=`), até 12 segundos | o lugar de cada um no palco: os violinos à esquerda, os celos à direita, os metais no fundo |
| o aviso de nota fora da faixa do timbre | a faixa do instrumento de verdade (o violino não desce abaixo do sol 3) |
| o MIDI (0.14.0): uma trilha por instrumento, o andamento, a armadura, as seções, o instrumento do General MIDI mais perto | o instrumento de orquestra certo em cada trilha, a força que muda durante a nota, os jeitos de tocar, a partitura |

## 2. Os dois caminhos

**Caminho 1: por fora.** O MIDI já existe, mas chega pobre num programa de orquestra. Cada trilha vem com o instrumento mais perto do timbre (o `strings` vira "String Ensemble", o `organ` vira órgão), e você troca à mão. A força só existe no ataque de cada nota. Nos programas de orquestra, quem faz a nota longa crescer é um controle do MIDI que muda durante a nota (o CC1, a dinâmica, e o CC11, a expressão). Sem ele, o crescendo do Ferret chega reto. E o staccato, o legato e o pizzicato não chegam.

O programa para ouvir: o **MuseScore Studio**, que é de graça e tem os **Muse Sounds** (a orquestra gravada, também de graça). Ele abre o MIDI e, melhor ainda, a partitura (MusicXML). Também valem as bibliotecas de orquestra num programa de gravação (DAW).

**Caminho 2: por dentro.** Cada família ganha a sua conta: a corda com o arco, o tubo com o sopro, a pele do tímpano. O som chega mais perto de uma orquestra, com a força viva (o forte mais brilhante, o crescendo dentro da nota), mas nunca igual a uma gravação. O alvo é a orquestra de trilha de jogo, calculada, que sai igual, byte a byte, em qualquer lugar.

Os dois caminhos dividem quase tudo: os nomes dos instrumentos, as faixas, a força do músico e os jeitos de tocar. Um `.ferret` escrito para a orquestra soa no Ferret (caminho 2) e sai no MIDI ou na partitura com cada instrumento certo (caminho 1).

## 3. O que muda no Ferret

São oito frentes, e uma seção sobre como conferir sem ouvir. Os nomes são propostas.

### 3.1 Os nomes da orquestra (os dois caminhos)

```text
inst violinos violins        # o naipe de violinos (o plural é o naipe)
inst solo     violin         # um violino só (o singular é o solista)
inst celos    cellos
inst trompas  horns
inst flauta   flute
inst timpano  timpani
```

Cada nome traz quatro coisas: o timbre (caminho 2), o instrumento do MIDI e da partitura (caminho 1), a faixa do instrumento de verdade (para o `--check`) e o lugar no palco (um `pan=` e um `reverb=` padrão, que se pode mudar).

| família | nomes | faixa (a nota que soa) | no MIDI (General MIDI) |
|---|---|---|---|
| cordas | `violin`, `viola`, `cello`, `contrabass` (e `violins`, `violas`, `cellos`, `basses`) | G3 a E7, C3 a E6, C2 a A5, E1 a G4 | Violin, Viola, Cello, Contrabass |
| harpa | `harp` | C1 a G7 | Orchestral Harp |
| madeiras | `piccolo`, `flute`, `oboe`, `clarinet`, `bassoon` | D5 a C8, C4 a C7, Bb3 a G6, D3 a Bb6, Bb1 a Eb5 | Piccolo, Flute, Oboe, Clarinet, Bassoon |
| metais | `horn`, `trumpet`, `trombone`, `tuba` (e `horns`, `trumpets`, `trombones`) | B1 a F5, E3 a C6, E2 a D5, D1 a F4 | French Horn, Trumpet, Trombone, Tuba |
| percussão | `timpani`, `celesta`, `glockenspiel`, `chimes` (o sino tubular) | D2 a C4, C4 a C8, G5 a C8, C4 a F5 | Timpani, Celesta, Glockenspiel, Tubular Bells |
| percussão sem nota | `bassdrum`, `cymbals` (os pratos a dois), `triangle` | | na bateria (canal 10) |

- **O Ferret escreve sempre a nota que soa.** O clarinete e a trompa leem uma nota diferente da que soa; quem cuida disso é a partitura (3.4), não o `.ferret`.
- As faixas vêm dos livros de orquestração. Elas são conferidas na etapa 0, e o aviso diz o instrumento: "o violino não desce abaixo de G3".
- O `strings` de hoje continua como está: as cordas de sintetizador.

### 3.2 A força do músico e os jeitos de tocar (os dois caminhos)

```text
section abertura bars=8 chords=a
  celos    : root hold dyn=pp>f          # do pianíssimo ao forte, ao longo da seção
  violinos : chord 1/8 art=staccato dyn=mf
  trompas  : chord hold art=legato dyn=p
  violas   : chord 1/4 art=pizz          # o pizzicato numa linha da seção; fora dela, o arco
```

- **`dyn=`, a força do músico**, de `ppp` a `fff` (ou de 0 a 1). O `vol=` é um botão na mistura e só muda o volume. O `dyn=` muda o som: o forte do trompete fica brilhante e rasgado, o piano fica escuro e redondo. Com `a>b`, ele anda ao longo da seção (como o `cut=400>4000` da 0.10.0), e uma nota segurada cresce por dentro.
- **O `vel=` continua sendo a força de cada nota**: o acento e a variação de uma nota para a outra. A nota soa com os dois juntos.
- **`art=`, o jeito de tocar:** `legato` (as notas ligadas: um arco ou um sopro só, sem ataque novo), `staccato` (curta e solta), `marcato` (o ataque forte), `tremolo` (o arco que treme, ou o rufo do tímpano), `pizz` (nas cordas: beliscada), `mute` (a surdina, nas cordas e nos metais). Numa linha da seção, vale só ali, como as opções da 0.10.0.
- **Nos timbres de hoje,** o `dyn=` muda o volume (e o `art=` só vale no `staccato` e no `legato`). No MIDI e na partitura, ele vale para todos.

### 3.3 O MIDI para a orquestra (caminho 1)

- **Cada nome da orquestra sai com o seu instrumento** no MIDI. Qualquer `inst` escolhe com `midi=`: `inst tema lead midi=flute` sai como flauta no MIDI, e o som do Ferret não muda. Com `midi=`, o `--check` usa a faixa do instrumento de verdade.
- **A força que muda vira os controles do MIDI:** o `dyn=` vira o CC1 (a dinâmica, que as bibliotecas de orquestra usam) e o CC11 (a expressão, que os tocadores do General MIDI usam), a cada semicolcheia, como o andamento que freia da 0.13.0. A força da nota (`vel=` com o `dyn=` daquele instante) vai no ataque.
- **Os jeitos de tocar:** o `staccato` encurta a nota; o `legato` faz cada nota encostar um pouco na próxima (uns 20 ms), que é como as bibliotecas reconhecem a nota ligada; o `pizz` e o `tremolo` trocam o instrumento da trilha ali (os do General MIDI: Pizzicato Strings e Tremolo Strings) e voltam no fim da linha.
- **O naipe é uma trilha**, com o nome no plural: os programas de orquestra já têm o som do naipe.

### 3.4 A partitura (caminho 1)

`-o musica.musicxml` grava a partitura: cada instrumento na sua pauta, com o nome, a clave pela faixa, a armadura, o compasso, o andamento e o nome de cada seção em cima (a letra de ensaio). O `dyn=` vira as marcas de força (`p`, `f`, e os sinais de crescendo); o `art=`, os pontos do staccato, os acentos, os riscos do tremolo e as palavras "pizz." e "arco". O clarinete e a trompa saem escritos na nota que eles leem.

- **Por que vale o trabalho:** o MuseScore toca a partitura como um músico lê, com as marcas de força e os jeitos de tocar. É a melhor porta para os Muse Sounds. E a música procedural vira uma partitura que gente de verdade pode tocar.
- **O que é difícil:** a partitura pede figuras inteiras. As notas do Ferret já caem na grade do `step=`, então viram colcheias e semínimas, com a ligadura quando passam do compasso. O `step=1/12` vira tercinas. O `swing=` e o `loose=` saem retos (a partitura escreve "swing" em cima). Duas notas do mesmo instrumento que começam juntas e terminam em tempos diferentes viram duas vozes na pauta.
- **Só de saída:** o Ferret não lê a partitura nem o MIDI de volta. A música nasce no `.ferret`.

### 3.5 As cordas com arco (caminho 2)

O `pluck` de hoje já é uma corda calculada: um pedaço de som que corre de uma ponta à outra e perde o brilho a cada volta. O arco é o mesmo caminho, com o atrito no lugar do beliscão: a corda gruda no arco, escorrega e gruda de novo, muitas vezes por segundo. A força do arco e a velocidade dele saem do `dyn=`.

- **O corpo de madeira:** um punhado de filtros que ressoam onde o corpo do violino ressoa (o ar dentro da caixa, a madeira, o cavalete). O corpo muda com o tamanho: violino, viola, celo, contrabaixo.
- **O naipe:** `players=` cópias (proposta: 6 violinos, 4 violas, 4 celos, 3 contrabaixos), cada uma com o seu vibrato, um fio de desafinação, um começo uns milissegundos antes ou depois e o seu lugar no estéreo. Tudo sorteado pelo `seed=`.
- **Os jeitos de tocar:** o `legato` muda a nota sem arco novo (a corda encurta com o arco correndo); o `staccato` é o arco curto; o `tremolo`, o arco indo e voltando de 12 a 16 vezes por segundo, nunca certinho; o `pizz` é o `pluck` passando pelo corpo do instrumento; a `mute` escurece o corpo.
- **O plano B**, se o atrito não convencer o ouvido: a corda "pelo que o ouvido ouve", uma serra com o corpo de madeira, o chiado do arco e o brilho que segue o `dyn=`. A etapa 0 compara os dois.

### 3.6 Os sopros (caminho 2)

- **Os metais:** a regra deles é que o forte abre os harmônicos agudos: o trompete piano é quase redondo, o fortíssimo rasga. A conta segue isso, com o `dyn=` mandando nos harmônicos, os agudos entrando um pouco depois no ataque (o lábio que acerta a vibração), a nota que sobe de leve até o lugar e a campana de cada instrumento: o trompete brilhante, a trompa escura e redonda, o trombone, a tuba. A surdina (`art=mute`) tira o grave e deixa o som fanhoso.
- **As madeiras:** a flauta é quase uma onda pura com o sopro (o ruído) em volta da nota e um sopro curto no ataque. O clarinete tem só os harmônicos ímpares (o tubo reto), que dão o som oco dele. O oboé e o fagote têm a palheta dupla: um som rico passando por ressonâncias fixas, que não andam com a nota, e isso é o que soa fanhoso.
- **O vibrato padrão** de cada um: a flauta e o oboé com vibrato, o clarinete e a trompa sem, como os músicos fazem.

### 3.7 A percussão da orquestra e a harpa (caminho 2)

- **`timpani`:** a pele afinada na nota. Os modos de uma pele não são harmônicos, mas o ar dentro da caldeira puxa os principais para perto da série harmônica, e é por isso que o tímpano tem nota. A baqueta mais dura ou mais macia, pelo `bright=`; o rufo, pelo `art=tremolo` ou pelo `x3` da 0.9.0.
- **`celesta`, `glockenspiel`, `chimes`:** nomes prontos sobre o `bell`, cada um com os seus harmônicos.
- **`harp`:** o `pluck` com a ressonância longa e o corpo da harpa; o glissando é um `strum` rápido.
- **`bassdrum`, `cymbals`, `triangle`:** nomes prontos sobre a bateria de hoje.

### 3.8 A orquestração por regra (os dois caminhos)

O coração procedural do plano. O Ferret já gera os acordes com a condução de vozes. Aqui ele reparte o acorde entre os instrumentos, cada um na sua faixa, com as regras dos livros de orquestração.

```text
group cordas : violinos violas celos baixos

section a bars=8 chords=tema
  cordas : chord hold dyn=p>mf             # cada um pega uma voz do acorde, dentro da sua faixa
  play tema                                 # a melodia nos violinos
  play tema with=flauta up=7                # a mesma melodia, uma oitava acima, na flauta
```

- **As regras do `group`:** o mais grave pega a fundamental; as vozes ficam abertas no grave e mais juntas no agudo (como a série harmônica); quando há mais instrumentos que notas, dobram a fundamental e a quinta, e a terça não dobra; cada voz anda o menos possível de um acorde para o outro (o `chord` já faz isso).
- **`with=`:** a melodia dobrada em outro instrumento, sem copiar o pattern.
- **O `--check` avisa** quando o acorde não cabe nas faixas do grupo, e quando um instrumento fraco some debaixo de outro forte na mesma altura (a flauta piano debaixo das trompas forte). É o aviso de "instrumentos que brigam" que já existe, sabendo agora a força de cada um.

### 3.9 Para conferir sem ouvir

- **A folha de conferência** ganha a curva do `dyn=` de cada instrumento, como as curvas da 0.10.0.
- **O `--check`** avisa da nota fora da faixa do instrumento de verdade, do sopro que segura uma nota longa demais sem respirar, e do instrumento que some debaixo de outro.
- **Um teste para cada timbre novo** toca a faixa inteira dele, nota por nota, e mede a afinação e o volume de cada uma. Uma conta de atrito pode, em alguma nota, não pegar (o silêncio), chiar ou sair desafinada; o teste acha onde.
- **A orquestra de fora, medida:** se o MuseScore gravar o som pela linha de comando, o Ferret mede o som dele (o volume, o espectro, a folha), como o `--godot-check --ouvir` faz com o Godot. A etapa 0 confere se dá.

## 4. O que fica de fora

- **As gravações de instrumentos (samples):** o Ferret é sempre música procedural.
- **Editar a partitura:** a partitura é uma saída. Mexer nas notas numa pauta é o trabalho do MuseScore; o Ferret não lê a partitura nem o MIDI de volta.
- **Os interruptores de cada biblioteca (keyswitches):** cada biblioteca tem os seus. O MIDI fica no General MIDI e nos controles que todas entendem.
- **Tocar instrumentos de outros programas por dentro do Ferret (plugins):** o Ferret calcula o próprio som.
- **A voz e o coro:** ficam de fora, como no plano dos estilos. O piano também: não é da orquestra, e pode virar outro plano.

## 5. Como fazer

**Etapa 0, os dois protótipos**, em `.claude/prototipos/orquestra/`:

- **Caminho 1:** um trecho curto de orquestra com o Ferret de hoje (o `strings`, o `pluck` como pizzicato, o `bell`, o `organ` no lugar dos sopros, uma sala grande), saído em `.mid`. Você abre no MuseScore Studio, com os Muse Sounds, e diz o que chega errado: os instrumentos, a força, os jeitos de tocar. A etapa também confere se o MuseScore grava o som pela linha de comando.
- **Caminho 2:** a mesma frase no violino, no celo e no naipe, nos dois jeitos da seção 3.5, ao lado do `strings` de hoje; a trompa e o trompete; a flauta e o clarinete; o tímpano. Cada um com a folha, o volume, o espectro e o tempo de conta por segundo de som. Você ouve e escolhe, família por família.

Depois, cada etapa:

- é uma versão, a partir da 0.15.0, e espera o seu "pode fazer";
- ganha casos em `test/casos/` (e os avisos, em `test/casos/erros/`), e o `test/saidas.js` lê de volta o MIDI e a partitura;
- funciona na música do jogo: o naipe, o legato e o `dyn=` somam nos trechos do `.tres`, e o `test/jogo.js` ganha um caso;
- leva o estúdio junto: o `dyn=`, o `art=` e os nomes novos nas Propriedades;
- e leva o guia junto: a referência, as ajudas, o README e um capítulo novo, "8. A orquestra", com um exemplo (`exemplos/orquestra.ferret`).

A ordem que eu recomendo, se a etapa 0 não disser outra coisa:

1. **A força, os jeitos de tocar e o MIDI da orquestra** (3.2 e 3.3): é médio, e já leva a música do Ferret para os Muse Sounds com cada instrumento e cada crescendo.
2. **A orquestração por regra** (3.8): é o que faz o Ferret compor para a orquestra, e funciona com os timbres de hoje e com o MIDI.
3. **As cordas com arco** (3.5), com os nomes das cordas (3.1): são a base da orquestra.
4. **Os sopros** (3.6), com os nomes deles.
5. **A percussão e a harpa** (3.7).
6. **A partitura** (3.4): é o maior trabalho de fora. Sobe na fila se a etapa 0 mostrar que o MIDI perde demais no MuseScore.

## 6. Riscos

- **O som de plástico.** A conta chega perto, nunca igual à gravação. O seu ouvido decide em cada família, na etapa 0. Uma família que não convencer fica só no caminho 1, pelo `midi=`.
- **A página mais lenta.** Um naipe de seis é seis vezes a conta de uma corda, em cada nota. Cada etapa mede quanto tempo um compasso leva, antes e depois. A página guarda as notas já calculadas de cada instrumento, e isso continua; o `players=` menor é a saída para quem tiver pressa.
- **A conta do arco que não pega** em alguma nota da faixa. O teste da faixa inteira (3.9) acha onde, antes do seu ouvido.
- **A linguagem crescer demais.** Quem começa continua escrevendo `inst violinos violins` e ouvindo. O `dyn=`, o `art=` e o `group` têm padrões que soam bem, e o guia só fala deles no capítulo 8.
- **Os programas de fora mudam.** O MIDI e o MusicXML são formatos parados há anos; os testes conferem o que o Ferret grava, e o som no MuseScore é conferido pelo seu ouvido (e pela medida, se a linha de comando dele gravar).

## 7. O que falta decidir

1. **Começar pela etapa 0?** Recomendo que sim: ela diz o que o MIDI perde no MuseScore e qual conta de cada família convence o ouvido.
2. **A ordem.** Recomendo a da seção 5: primeiro o caminho 1 e a orquestração, que dão orquestra logo; depois os timbres, família por família.
3. **O plural é o naipe, e o singular é o solista** (`violins` e `violin`)? Recomendo que sim.
4. **Os nomes entram junto com o timbre de cada família, ou todos de uma vez, com um som provisório?** Recomendo junto com o timbre, para nada mudar de som depois. Até lá, o `midi=` escolhe o instrumento no MIDI.
5. **O `dyn=` ao lado do `vel=`?** Recomendo que sim: o `dyn=` é a força do trecho e a curva dentro da nota; o `vel=`, o acento de cada nota.
6. **O crescendo dentro do pattern** (`1 < < <`: a nota segura crescendo), **ou só o `dyn=a>b` na seção?** Recomendo começar só com o `dyn=a>b`, que já faz o crescendo de uma nota longa. O `<` e o `>` no pattern, só se fizerem falta.
7. **Os jeitos de tocar numa linha da seção (`art=`), ou marcados nota a nota** (`5'` curta, `5^` forte)? Recomendo a linha primeiro; as marcas por nota, depois, se fizerem falta.
8. **No MIDI, o CC1, o CC11 ou os dois?** Recomendo os dois: as bibliotecas de orquestra leem um, os tocadores do General MIDI leem o outro.
9. **A conta das cordas: o arco de verdade (o atrito) ou a serra com o corpo?** Recomendo decidir na etapa 0, pelo ouvido. Nos metais, recomendo a conta dos harmônicos que abrem com a força: é mais firme e mais barata que a do lábio.
10. **Quantos músicos num naipe, por padrão?** Recomendo 6 violinos, 4 violas, 4 celos, 3 contrabaixos e 4 trompas, com o `players=` para mudar. A etapa 0 mede o custo.
11. **A partitura (MusicXML) entra?** Recomendo que sim, como última etapa, ou antes, se a etapa 0 mostrar que o MIDI perde demais.
12. **Os nomes da orquestração:** `group` e `with=`? São propostas; a etapa 2 pode achar nomes melhores.

## 8. Como ficou

### Etapa 0: o MIDI de hoje no MuseScore e os protótipos de cada família

Tudo em `.claude/prototipos/orquestra/`: o `trecho.ferret` (um trecho de orquestra com os timbres de hoje), o MIDI dele, o que o MuseScore fez com ele (`ms_trecho.wav`, `ms_trecho-1.png`) e os timbres em protótipo (`vozes.js`), com uma frase para ouvir de cada um (`ouvir_*.wav`).

**Caminho 1, o MIDI no MuseScore Studio 4.7.8:**

- **O MuseScore escolhe o instrumento pelo número do General MIDI:** o `strings` virou "Violins", o `pluck` violão, o `bell` crotales, o `organ` órgão Hammond, o `lead` sintetizador. Com o número certo de cada instrumento da orquestra, ele escolhe o violino, a trompa, a flauta. O tímpano feito com o `tom` foi para a bateria: o tímpano precisa ser um instrumento de nota (o 48 do General MIDI, num canal que não é o 10).
- **O crescendo se perde:** a abertura do trecho cresce com `vol=-24>-6`. No Ferret, o volume sobe de −23 para −19 dB; no MuseScore, fica reto (−17, −15, −16, −16). É o que o CC1 e o CC11 da seção 3.3 resolvem.
- **O MuseScore grava o som pela linha de comando:** `MuseScore4 -o musica.wav musica.mid` leva 2,6 s para 40 s de música. Então o Ferret pode medir o som dele (seção 3.9). Ele passou do teto: pico de +0,7 dBFS.
- **Os Muse Sounds não estão instalados** (eles vêm pelo MuseHub). Sem eles, o MuseScore toca com o som básico dele; com eles, a linha de comando aceita `--sound-profile MuseSounds`.
- **O `root hold` do exemplo da seção 3.2 não existe:** hoje é `root 1/1`. A 0.15.0 aceita o `root hold`, como o `chord hold`.

**Caminho 2, os protótipos**, medidos nota a nota em toda a faixa do instrumento de verdade (`tocar.js`) e em pp, mf e ff (`brilho.js`):

| família | afinação na faixa | a força muda o brilho? | conta por segundo de som |
|---|---|---|---|
| cordas A, o arco de verdade (o atrito) | depois de acertar o atraso do filtro da ponte, ±15 cents; o topo do violino 27 cents baixo | não: o pp saiu mais alto que o ff. A corda só soa limpa numa faixa estreita de pressão do arco | 11 ms (um músico) |
| cordas B, a serra com o corpo | ±11 cents (é o vibrato) | sim: o centro do espectro vai de 860 Hz (pp) a 2070 Hz (ff), e o volume sobe 6 dB | 9 ms (um), 20 ms (seis) |
| metais (a FM 1:1, o índice que cresce com a força) | exata | o trompete vai de 980 a 1940 Hz; a trompa e a tuba quase não mudam, de propósito (a campana escura) | 5 a 6 ms |
| flauta | ±12 cents (o vibrato) | o pp fica com mais sopro | 7 ms |
| clarinete, oboé, fagote | exata no clarinete; ±8 cents nos outros (o vibrato) | sim, de 960 a 1540 Hz no clarinete | 3,5 a 6,5 ms |
| tímpano (os modos da pele) | ±27 cents na medida (o som não é harmônico; a medida acha a nota do modo principal) | pouco | 6 ms |

Para comparar: o `strings` de hoje custa 5,6 ms por segundo de som.

**As decisões que eram do ouvido, tomadas pela medida** (você pode trocar depois de ouvir):

- **As cordas são a B, a serra com o corpo** (decisão 9). O arco de verdade pega na faixa toda, mas a força não manda nele: para soar limpo, a pressão do arco precisa ficar dentro de uma faixa que muda com a nota e com a velocidade (o diagrama de Schelleng), e o `dyn=` sairia aos saltos. A frase dos dois está nos `ouvir_violinoA.wav` e `ouvir_violinoB.wav`.
- **O naipe padrão** (decisão 10): 6 violinos, 4 violas, 4 celos, 3 contrabaixos e 4 trompas. Seis músicos custam 3,6 vezes o `strings` de hoje, nota a nota; o `players=` menor deixa mais rápido.
- **As outras decisões seguem as recomendações:** a etapa 0 primeiro; a ordem da seção 5; o plural é o naipe e o singular o solista; os nomes entram com o timbre de cada família (até lá, o `midi=`); o `dyn=` ao lado do `vel=`; o crescendo só com `dyn=a>b`; o `art=` na linha; o CC1 e o CC11 juntos; a partitura como última etapa; `group` e `with=`.

### 0.15.0: a força, os jeitos de tocar e o MIDI da orquestra

- **`dyn=`, a força do músico**, de `ppp` a `fff` (de 0.125 a 1, em degraus de 0.125), ou um número de 0 a 1. No `inst`, vale a música inteira; numa linha da seção, só ali, e `dyn=pp>f` anda ao longo dela (a nota segurada cresce por dentro). Nos timbres de hoje, ela muda o volume na mistura, como o `vol=`: uns 4 dB por degrau, e o `mf` é o volume de sempre.
- **`art=`, o jeito de tocar**, no `inst` ou numa linha da seção (sem `>`): o `staccato` toca metade da nota; o `marcato` sobe a força um terço (até 1) e solta em três quartos da nota; o `legato` leva cada nota até a próxima da mesma linha (tira o respiro do `gate=`, e deixa as pausas escritas). O `tremolo`, o `pizz` e o `mute` valem no MIDI; o som deles chega com os timbres da orquestra.
- **`midi=`**, o instrumento da trilha no MIDI: os nomes da seção 3.1 (o plural é o naipe; o dos violinos é o 48, que o MuseScore abre como "Violins (section)"), ou o número do General MIDI, de 1 a 128. Na bateria, `bassdrum`, `cymbals` e `triangle`. Com um nome, o `--check` usa a faixa do instrumento de verdade: "os celos não descem abaixo de C2".
- **`root hold`**, a fundamental segurada o compasso inteiro (o exemplo da seção 3.2 já usava).
- **O MIDI:** a força de cada nota é a do `dyn=` no começo dela vezes o `vel=` (o 0.8 é o normal): pp 32, mf 79, ff 111, a mesma tabela com que o MuseScore toca o p e o f. A força que muda vai também no CC1, a cada semicolcheia. A nota ligada encosta 20 ms na seguinte; nas cordas, o `pizz` e o `tremolo` trocam para o 45 e o 44 do General MIDI e voltam na primeira nota sem eles; no trompete, o `mute` troca para o 59. A linha de comando diz o instrumento de cada trilha e quem leva a força.
- **A decisão 8 mudou, pela medida:** o MuseScore 4.7.8, ao abrir um MIDI, só lê a força de cada nota. O CC1, o CC7 e o CC11 ficam de fora, até numa nota longa (`.claude/prototipos/orquestra/cc.js`: a mesma nota com a força subindo por um caminho de cada vez; só a força da nota mudou o volume, de −47 a −21 dB). Por isso a força vai na nota e no CC1 (o das bibliotecas de orquestra), e o CC11 fica de fora: nos tocadores do General MIDI, ele somaria com a força da nota, e o pp sairia duas vezes mais baixo. O crescendo de uma nota longa só chega ao MuseScore com a partitura (3.4). Medido com o exemplo da orquestra: no MuseScore, a abertura agora cresce de −33 para −24 dB, a cada compasso (o acorde que recomeça leva a força nova), e o fim cai de −29 para −37 dB; no Ferret, de −31 para −19 e de −23 para −33. Na etapa 0, o crescendo do `vol=` ficava reto no MuseScore.
- **Para conferir:** a folha ganha a curva da força de cada instrumento que escreve `dyn=` numa seção, com os nomes (`celos pp>f`); o `--at` e o `--diff` escrevem a força com os nomes.
- **No estúdio:** as Propriedades do instrumento ganham `dyn`, `art` e `midi` ("Para a orquestra"); as de uma linha da seção, o `dyn` (com `>`) e o `art`, também no "mudar nesta seção"; o gerador ganha o `root hold`.
- **O exemplo** `exemplos/orquestra.ferret` (a abertura de um castelo) e o capítulo 8 do guia, "A orquestra". O caso `forca` confere as notas; o `test/saidas.js` lê o MIDI de volta (o instrumento, as trocas do pizz e do tremolo, a força de cada nota, o CC1 e o legato); o `test/jogo.js` confere que os trechos do jogo, com a força que muda, somam a música; nove casos de erro conferem as mensagens.
- **Nada mudou no que existe:** as referências de todos os exemplos e casos (as notas, os WAV, os MIDI e os trechos do jogo) continuam iguais, byte a byte.

O som espera o seu ouvido: o exemplo da orquestra, na página, e o MIDI dele no MuseScore.

### 0.16.0: o grupo e o with= (a orquestração por regra)

- **`group cordas : violinos violas celos baixos`** junta dois instrumentos ou mais (com nota). Numa seção, **`cordas : chord hold`** reparte o acorde entre eles (`T.voiceGroup`, no `theory.js`), com as regras da seção 3.8: o mais grave na fundamental; em cima, a terça, a sétima e a nona, depois a quinta e a fundamental (a terça não dobra; quando faltam instrumentos, sai a quinta); as vozes não se cruzam e ficam a uma oitava ou menos uma da outra (o baixo, a duas); abaixo do dó 3, nada mais perto que uma quinta; e cada voz anda o menos possível, também de uma seção para a outra.
- **A faixa de cada um** é a do `midi=` (o nome, ou o número do mesmo programa: `midi=61` é a trompa) ou, sem ele, a faixa boa do timbre. A ordem no grupo não importa: o mais grave é quem tem a faixa mais grave (na mesma faixa, quem vem antes no grupo fica em cima, como numa partitura).
- **Medido:** sem nada que puxe as vozes, em 16 compassos de `i VI III VII iv i V V7`, as cordas desciam uma quinta (as violas chegavam ao G3). Com um puxão leve para o meio da faixa (meio ponto por semitom, contra um ponto por semitom andado), a segunda volta repete a primeira, e o baixo fica no grave do contrabaixo (Bb1, C2). O meio da faixa é a 40% dela, de baixo para cima: violinos C#5, violas E4, celos F#3, baixos G#2.
- **O grupo toca só o `chord`** (`hold`, `1/4`, o ritmo escrito). O `oct=` numa linha de grupo fica de fora, com aviso. As opções do timbre da linha (`dyn=`, `art=`, `vol=`…) valem para cada um, e uma linha só do timbre (`cordas : dyn=f>p`) também. Um grupo vale numa camada (`layer`) e no `with=`.
- **`with=`**, decidido pelo exemplo da seção 3.8: `play tema with=flauta up=7` toca o pattern na flauta, **no lugar** do instrumento escrito nele; com a linha `play tema` de antes, a melodia sai dobrada. A bateria do pattern fica de fora. Com vírgula, vários (`with=flauta,oboe`). As notas do `with=` levam a linha do `play`: o `--at`, o estúdio e o aviso de faixa apontam para ela.
- **O `--check`:** o aviso de instrumentos que brigam diz a força de cada um e, quando quem cobre usa a força, pede o `dyn=` no lugar do `vol=` ("o instrumento flauta (pp) some: … trompas (ff) fica 20 dB acima dele … baixe a força (dyn=) de trompas"). Novos: o acorde que não cabe nas faixas do grupo, o grupo que não toca, o `oct=` na linha do grupo. O aviso do loop que salta diz "o grupo cordas salta na volta" (uma vez) e escreve a força pelo nome (`dyn=p`, e não `0.375`).
- **Para conferir:** o `--at` mostra a linha do grupo uma vez, com a nota de cada instrumento embaixo; a folha mostra a força do grupo numa faixa só (`cordas pp>mf`).
- **No estúdio:** a linha de um grupo mostra só os geradores do `chord`, sem a oitava, e o timbre do grupo inteiro; o **fixar em pattern** dá uma linha do pattern para cada instrumento (as notas saem iguais); a linha de `play` ganha o **tocar com** (`with=`).
- **Os testes:** o caso `grupo` (com o `with=`, a camada, o `midi=` com número e um instrumento sem `midi=`) também no `test/jogo.js` e no MIDI do `test/saidas.js`; quinze casos de erro e aviso; o `--at` dele em `test/comandos.txt`. Ao montar o caso, o `--check` achou três brigas de verdade (a flauta e o oboé cobrindo os violinos; as cordas em f cobrindo as trompas em p), acertadas com o `dyn=` e o `vol=`.
- **Nada mudou no que existe:** as referências de todos os exemplos e casos continuam iguais. Mudaram dois textos: a lista de comandos do erro "não conheço" ganhou o `group`, e o aviso do loop escreve a força pelo nome.

O som espera o seu ouvido: o exemplo do grupo no capítulo 8 do guia (cole na página).

### 0.17.0: as cordas com arco e o naipe

- **Os oito nomes viram timbres:** `violin`, `viola`, `cello` e `contrabass` (o solista) e `violins`, `violas`, `cellos` e `basses` (o naipe). Cada um traz o som, a faixa do `--check` ("os celos não descem abaixo de C2", sem o `midi=`), o instrumento do MIDI e o lugar no palco: `pan=` de −0,4 (os violinos) a 0,5 (os contrabaixos) e `reverb=0.35`, que a linha pode mudar. O `strings` continua como está.
- **A voz é a B da etapa 0, no `synth.js`:** a serra (a corda que escorrega do arco), o chiado do arco perto da volta, um filtro que abre com a força e o corpo de madeira (seis ressonâncias, na escala do tamanho: 1 no violino, 0,85 na viola, 0,45 no celo, 0,3 no contrabaixo). Opções: `players=` (1 no solista; 6, 4, 4 e 3 no naipe; de 1 a 16, e numa seção `players=2>6`), `vibrato=0.13`, `attack=0.09`, `release=0.3` e `bright=0.5`.
- **O naipe:** cada músico com o seu vibrato (5 a 6,4 vezes por segundo), um fio de desafinação (±7 cents), um começo até 30 ms depois e o seu lugar no estéreo, tudo pelo `seed=`.
- **A força é da voz** nesses timbres: o `dyn=` muda o brilho (o filtro vai de uns 1.600 Hz no `pp` a uns 6.300 no `ff`), o chiado do arco (mais no piano) e o volume (os mesmos 4 dB por degrau). A curva `dyn=pp>f` chega à nota, e a nota longa cresce e abre por dentro; a mistura não aplica a força de novo.
- **Os jeitos de tocar soam:** o `legato` (a nota ligada entra em 20 ms, sem arco novo e com o vibrato já andando; a que liga sai em 60 ms), o `staccato` (o arco curto), o `marcato` (a mordida do começo: mais volume e mais chiado nos primeiros 60 ms), o `tremolo` (o arco de 12 a 16 vezes por segundo, cada músico no seu ritmo e nunca certinho), o `pizz` (o `pluck` escuro passando pelo mesmo corpo; até quatro dedos no naipe) e o `mute` (o agudo do corpo a 30% e o filtro mais fechado: o som mais escuro e 2,5 dB mais baixo).
- **Medido: o volume pulava de nota em nota.** O corpo ressoa mais em umas notas que em outras, e o arco ia de −14 a −30 dB pela faixa do violino, com saltos de 6 dB entre notas vizinhas; o pizz, de 7 a 25 dB acima do arco. Agora cada altura é medida uma vez (a serra pelo corpo, com o peso do ouvido do LUFS), e a nota vai para o mesmo volume; o pizz é medido depois de pronto e começa no volume do arco. Resultado: o solista e o pizz ficam a 0,2 dB de uma nota para outra; no naipe, os músicos batem entre si e uma nota varia até uns 2,6 dB com o sorteio.
- **O teste da faixa** (`test/faixa.js`, no `npm test`): cada timbre, a faixa inteira de 2 em 2 semitons, com o arco e o pizz; a afinação (até 14 cents, que é o vibrato), a clareza da nota (0,73 ou mais) e o volume perto das vizinhas (até 4 dB).
- **O volume de partida:** cada um sozinho perto do `strings` e do `pad` (±1 dB no `--info`), como os outros timbres. **A conta:** uns 7 ms por segundo de nota no solista e 11 ms no naipe de 6; o exemplo da orquestra calcula em 2,8 s na página.
- **No estúdio:** os oito nomes na escolha do timbre, com o `players=` e as outras opções nas Propriedades, e o `pan=` e o `reverb=` do palco como padrão (voltar a eles apaga a opção do código). A nota de teste toca no meio da faixa de cada um. As dicas do `dyn=` e do `art=` dizem o que soa nas cordas.
- **O MIDI:** a trilha leva o instrumento do nome (`violins` é o 49), e a linha de comando diz qual ("violinos (canal 1, violins)").
- **O exemplo da orquestra** passou a usar as cordas da orquestra; as trompas, a flauta e a celesta continuam com os timbres de sintetizador e o `midi=`. O `--check` achou uma briga nova: os violinos em f, agora mais brilhantes, cobriam a celesta na ponte; ela subiu uma oitava ali. A flauta e as trompas ganharam 2 dB, para voltar ao equilíbrio de antes. Os capítulos 4 e 8 do guia e a referência ganharam as cordas ("As cordas da orquestra").
- **Os testes:** o caso `cordas` (os oito nomes, o `players=` no `inst` e numa seção, cada jeito de tocar, o grupo e a força que anda) também no `test/jogo.js` e no MIDI do `test/saidas.js`; o MIDI dele em `test/comandos.txt`; quatro casos de erro e aviso (o `players=` fora de 1 a 16, no `inst` e na seção, o `players=` num timbre que não é corda e a nota fora da faixa do celo sem `midi=`).
- **O que mudou no que existe:** só o exemplo da orquestra (o som, as notas da celesta na ponte e o MIDI), de propósito. As referências dos outros exemplos e casos continuam iguais, byte a byte.

O som espera o seu ouvido: o exemplo da orquestra na página (Arquivo › Exemplos › Orquestra), e os jeitos de tocar no caso `test/casos/cordas.ferret`.

### 0.18.0: os sopros

- **Os doze nomes viram timbres:** as madeiras `piccolo`, `flute`, `oboe`, `clarinet` e `bassoon` (solistas; o `players=` faz o naipe) e os metais `horn`, `trumpet`, `trombone` e `tuba`, com o naipe `horns` (4), `trumpets` (3) e `trombones` (3). Cada um traz o som, a faixa do `--check`, o instrumento do MIDI e o lugar no palco: `pan=` de −0,45 (as trompas) a 0,5 (a tuba), `reverb=0.4` nas madeiras, `0.5` na trompa (ela soa virada para trás) e `0.45` nos outros metais. A tabela `ORCH` do `lang.js` passou a dizer a família de cada nome (o arco, o metal, a madeira) e o vibrato, o attack e o release de partida.
- **As vozes são as da etapa 0, no `synth.js`:** o metal é a FM 1:1, com o índice que cresce com a força (no trompete, de 1,8 no `pp` a 5,3 no `ff`) e só depois de uns 25 ms do ataque; a nota sobe um terço de semitom até o lugar em uns 30 ms; a campana de cada um é um filtro que também abre com a força (no trompete, de uns 1.100 Hz a 2.400). A flauta e o flautim: a onda pura com o 2º e o 3º harmônicos (mais no forte), o sopro em volta da nota, o ar (mais no piano) e o "t" de 50 ms no começo. O clarinete: a onda quadrada (só os ímpares), com um pouco de serra do B4 para cima. O oboé e o fagote: a serra pelas três ressonâncias fixas da palheta dupla. O vibrato de partida segue a seção 3.6: a flauta 0,12, o flautim e o oboé 0,1, o fagote 0,08, o clarinete e os metais 0.
- **A força é da voz,** como nas cordas: o `dyn=` muda o brilho e o volume (os mesmos 4 dB por degrau).
- **Os jeitos de tocar soam:** o `legato` (a nota ligada entra em 15 ms, sem o "t" da flauta e sem a subida do metal, com o vibrato já andando), o `staccato`, o `marcato` (60% mais forte no começo, caindo em uns 50 ms), o `tremolo` (o frulato: o som tremendo de 18 a 24 vezes por segundo) e o `mute` nos metais (a surdina: sem o grave, com a ressonância fanhosa de cada um, de 900 Hz na tuba a 1.800 no trompete, 4 dB abaixo do metal aberto). O `pizz` num sopro, e o `mute` numa madeira, dão um aviso ("o pizz é das cordas: fl (flute) não belisca…"), e o som não muda.
- **O fôlego, no `--check`** (seção 3.9): o solista que toca sem respirar mais do que o fôlego dele ganha um aviso, contando as notas emendadas; uma pausa de 100 ms já é um respiro. O fôlego: a tuba 8 s, o trombone e a flauta 10, o flautim 10, a trompa, o trompete, o clarinete e o fagote 12, o oboé 15 (os primeiros valores, uns 2 s menores, avisavam em quase todo arpejo de colcheias). O aviso junta os instrumentos da mesma linha (um grupo) e sugere o `gate=0.9` na linha de gerador, a pausa no pattern ou mais gente no naipe, que respira em revezamento e não tem aviso. Um cuidado: o `legato` engole a pausa que é menos da metade do tempo até a nota seguinte, então o respiro no pattern ligado precisa de duas colcheias (`3 - . .`).
- **Medido: o volume de cada nota.** Como nas cordas, cada altura é medida uma vez (um músico, em mf, com o peso do ouvido do LUFS) e vai para o mesmo volume; a surdina tirava o grave e deixava as notas de baixo até 22 dB mais fracas, e agora é medida à parte. O teste da faixa (`test/faixa.js`) ganhou os sopros e a surdina: a afinação fica até 15 cents (o vibrato), a clareza em 0,93 ou mais e o volume a 0,2 dB das vizinhas no solista (no naipe, até 3,4 dB, os músicos batendo entre si).
- **O volume de partida:** cada um sozinho perto do `strings` (como as cordas, o naipe medido com o acorde e o solista com o arpejo), menos a tuba, uns 3 dB abaixo: ela quase sempre toca no grupo dos metais, com uma nota só por naipe, e soava 5 dB acima dos trombones. Fica para o seu ouvido: o equilíbrio entre as famílias segue a regra de cada um sozinho, não a orquestra de verdade, em que quatro trompas cobrem uma flauta.
- **A conta:** de 3 ms (o clarinete) a 10 ms (o oboé) por segundo de nota no solista, e uns 12 ms no naipe de 4 trompas; o vibrato anda de 8 em 8 amostras e os harmônicos da flauta saem do primeiro, o que deixou a flauta duas vezes mais rápida. O caso `sopros` calcula em 3,6 s na página.
- **No estúdio:** os doze nomes na escolha do timbre, com o vibrato, o attack e o release de partida de cada um nas Propriedades, e as dicas do brilho (o arco, o metal, o sopro), do `dyn=` e do `art=` falando dos sopros. **Consertado:** a mesa (volume, lado e sala) mostrava o padrão de sempre (pan 0) nos instrumentos da orquestra, e dois cliques não voltavam ao lugar no palco; agora usa o mesmo padrão das Propriedades.
- **O exemplo da orquestra** passou a usar as trompas (`horns`) e a flauta (`flute`) de verdade; a celesta continua com o `bell` e o `midi=`. Medido com o `--at`, a flauta e as trompas em `p` ficaram onde estavam, perto das cordas; as trompas em `ff` na ponte ficavam 9 dB acima de antes (o metal forte rasga), e passaram para `f`, só 1 dB acima dos violinos. A primeira frase da flauta ganhou uma pausa (`3 .`): o respiro, que o `--check` pedia. O capítulo 8 do guia ganhou "Os sopros" (uma fanfarra), e os exemplos dele usam a flauta de verdade; a referência ganhou "Os sopros da orquestra"; o capítulo 4, o README, a skill e a ajuda da página ganharam os nomes.
- **Os testes:** o caso `sopros` (os doze nomes, o `players=` no `inst` e numa seção, cada jeito de tocar, os dois grupos e a força que anda) também no `test/jogo.js` e no MIDI do `test/saidas.js`; o MIDI dele em `test/comandos.txt`; três casos de aviso (o fôlego, num pattern e num grupo; o `pizz` na flauta; o `mute` no oboé). O aviso do `players=` num timbre sem músicos agora fala das cordas e dos sopros.
- **O que mudou no que existe:** só o exemplo da orquestra (o som, a pausa da flauta, a força das trompas na ponte e o MIDI), de propósito. As referências dos outros exemplos e casos continuam iguais, byte a byte.

O som espera o seu ouvido: o exemplo da orquestra na página, e cada sopro no caso `test/casos/sopros.ferret` (a seção `a` cresce do `p` ao `ff`, a `b` é o staccato e o marcato, a `c` o frulato das madeiras e a `d` a surdina). Dois pontos para ouvir com atenção: o ar da flauta (uns 30 dB abaixo da nota, acima de 4 kHz) e a surdina, que pode ter ficado escura demais.

### 0.19.0: a percussão da orquestra e a harpa

- **Oito nomes viram timbres.** Com nota: `timpani` (o tímpano), `harp` (a harpa), `celesta`, `glockenspiel` e `chimes` (os sinos), com `decay=` e `bright=`. Na bateria (só no `pattern`, com `x` e `X`): `bassdrum` (o bumbo da orquestra), `cymbals` (os pratos a dois) e `triangle` (o triângulo). Cada um traz a faixa do `--check` (os cinco com nota), o instrumento do MIDI (o tímpano no 48, a harpa no 47; o bumbo, os pratos e o triângulo nas notas 35, 49 e 81 do canal 10) e o lugar no palco: a harpa à esquerda (`pan=-0.55`), a percussão à direita (de 0,1 a 0,35), e a sala de 0,4 a 0,5. A tabela `PERC` do `lang.js` guarda esse lugar, ao lado da `ORCH`.
- **A seção 3.7 pedia "nomes prontos sobre o `bell`" e "sobre a bateria de hoje".** Ficou mais perto do instrumento: o `bell` tem uma tabela de parciais só, e a celesta, o glockenspiel e os sinos têm cada um a sua (a celesta quase uma onda pura, o martelo de feltro; o glockenspiel com os parciais 2,76 e 5,40 da barra solta; os sinos com o 1,21, a terça menor do sino de igreja). O bumbo e o triângulo são vozes novas (a pele grande com sete modos; a barra dobrada com os parciais em pares, que fazem o brilho ondular). Os pratos usam o `cymbal` de sempre, mais longo e mais aberto, e a harpa, o `pluck`, com a corda mais longa e o dedo macio. O `bell`, o `pluck` e o `cymbal` continuam iguais, byte a byte.
- **O tímpano** é o da etapa 0: os oito modos da pele (1; 1,5; 1,74; 2…), cada um com o seu tempo de queda (2,8 s no lá 2, mais no grave). A força é da voz, como nas cordas e nos sopros: o `ff` e a baqueta dura (`bright=`) acordam os modos de cima, e o volume sobe os mesmos 4 dB por degrau. O `art=tremolo` é o rufo: de 12 a 16 toques por segundo, nunca certinhos (o espaço e a força de cada um, sorteados do `seed=`), cada toque na força daquele instante, então o `dyn=pp>ff` faz o rufo crescer. O `art=staccato` abafa a pele no fim da nota (a mão do músico). O `tremolo` num instrumento que não tem (a celesta) dá aviso, como o `pizz` na flauta.
- **Medido: a nota e o volume de cada altura.** O `test/faixa.js` ganhou os cinco com nota: a afinação fica a até 4 cents, a clareza em 0,6 ou mais (a pele) e o volume a 0,1 dB das vizinhas (cada altura é medida uma vez, nos primeiros 250 ms; a harpa, em cada nota, porque o dedo sorteado muda o som). **Consertado no caminho:** os sinos soavam 23 cents acima da nota (o parcial 4,17 puxa a nota que se ouve para cima, e o tubo todo desceu esses 23 cents). O YIN se confundia na pele do tímpano e no glockenspiel; nos dois, a nota é medida pelo pico do espectro.
- **O volume de partida:** os cinco com nota, sozinhos, perto do `strings` (de −15 a −17 LUFS, contra −16 das cordas); o bumbo 2 dB abaixo do `kick`, os pratos perto do `cymbal`, e o triângulo uns 8 dB abaixo das cordas (ele corta a mistura mesmo baixo). **O bumbo apertava o limitador:** o pico passava 16 dB do volume (o `kick` passa 9), e o limitador apertava 4 dB em cada batida. Os modos da pele agora começam desencontrados, com uma saturação leve, e o pico passa 10 dB.
- **A conta:** de 2 a 7 ms por segundo de som (o rufo é o mais caro); a primeira nota de cada altura, mais uns 10 ms da medida. O bumbo faz a pele uma vez e guarda: cada batida custa uns 8 ms, contra 60 na primeira versão. O caso `percussao` calcula em uns 6 s na página, a maior parte na sala e nas cordas.
- **No estúdio:** os oito nomes na escolha do timbre, com o `decay=`, o `bright=`, o `tune=` e o `tone=` de partida de cada um, as dicas da baqueta, do dedo e do brilho, e o lugar no palco na mesa. A nota de teste toca no meio da faixa do instrumento.
- **O exemplo da orquestra:** a celesta deixou o `bell` com o `midi=` e virou a `celesta`, com `vol=-5`; medida com o `--at`, ela ficou no mesmo lugar de antes contra os violinos. Agora todo o exemplo usa os instrumentos da orquestra. O capítulo 8 do guia ganhou "A percussão e a harpa" (a entrada do rei: o rufo que cresce e o golpe do bumbo e dos pratos), e o `midi=` passou a ser explicado como a troca do instrumento no MIDI; a referência ganhou "A percussão da orquestra e a harpa"; o capítulo 4, o README, a skill e a ajuda da página ganharam os nomes.
- **Os testes:** o caso `percussao` (o rufo que cresce, a pele abafada, a força e a baqueta, o glissando da harpa, a celesta, o glockenspiel, os sinos e as três peças de bateria), também no `test/jogo.js` e no MIDI do `test/saidas.js`; o MIDI dele em `test/comandos.txt`; o caso de aviso do `tremolo` na celesta.
- **O que mudou no que existe:** só o exemplo da orquestra (a celesta), de propósito. As referências dos outros exemplos e casos continuam iguais, byte a byte.

O som espera o seu ouvido: o exemplo da orquestra e o caso `test/casos/percussao.ferret` (a seção `a` é o rufo que cresce, a `b` a pele abafada com a harpa, a celesta e o bumbo, a `c` o glissando, o glockenspiel e os sinos, a `d` o golpe dos pratos). Três pontos para ouvir com atenção: o rufo (se os toques soam como duas mãos ou como uma metralhadora), os sinos (se lembram o sino de igreja) e o volume do triângulo.

### 0.20.0: a partitura (MusicXML) e o MuseScore que toca

- **`-o musica.musicxml` grava a partitura** (e, na página, **Arquivo › Baixar a partitura**, o mesmo arquivo). Cada instrumento vem na sua pauta, na ordem da orquestra, com a chave de cada família; a pauta leva o nome do `inst` e o instrumento de verdade (o `instrument-sound` do MusicXML), e o MuseScore escolhe o som por ele: no castelo, os sete instrumentos chegaram certos (Violins, Violas, Violoncellos, Contrabasses, Horns in F, Flute, Celesta). A clave vem do instrumento ou de onde as notas caem; a harpa, a celesta, o `keys`, o `organ` e o `pad` ganham duas pautas, e cada peça da bateria, uma linha. O código mora em `js/partitura.js`, o mesmo na página e na linha de comando (a partitura sai igual, byte a byte).
- **A nota que o músico lê:** o clarinete e o trompete um tom acima, a trompa uma quinta acima, o flautim e a celesta uma oitava abaixo, o glockenspiel duas, o contrabaixo uma oitava acima, cada um com a armadura dele. Os acidentes seguem o tom: no tom, a letra dele; fora, o natural quando dá, o 6 e o 7 que sobem no menor, e o sustenido nos tons de sustenido (o bemol nos de bemol).
- **As figuras:** cada nota no tempo escrito (o balanço, o tempo solto e o dedilhado guardam o tempo escrito, em campos novos das notas que o som não usa), com a ligadura na barra, as tercinas do `step=1/12`, até quatro vozes por pauta, e a nota que solta pouco antes da próxima (o `gate=`) escrita até ela. **Consertado no caminho:** a bateria saía em semicolcheias com pausas (o tamanho do toque); agora cada toque vai até o seguinte, sem passar do tempo dele.
- **A força e os jeitos de tocar:** as marcas de `ppp` a `fff`, o sinal de crescendo do `dyn=pp>f`, o ponto do `staccato`, o acento do `marcato`, a ligadura do `legato`, os riscos do `tremolo`, as palavras "pizz.", "arco", "con sord." e "senza sord.", e o sinal de arpejo do `strum`. O nome de cada seção vai em cima, como letra de ensaio ("(loop)" na do loop), com o andamento; o `swing=` vira "Swing", que o MuseScore toca balançado.
- **O rit. que o MuseScore toca:** a palavra "rit." sozinha não muda o andamento no MuseScore (medido: o caso `forma` acabava 1,5 s antes). Cada tempo do rit. leva um andamento escondido, que dura o mesmo que no Ferret, e o MuseScore freia junto. O `test/saidas.js` confere que cada seção começa no mesmo instante do Ferret, até 5 ms.
- **`--musescore-check` (a seção 3.9):** com o `-o musica.musicxml`, o MuseScore Studio 4 grava `musica_musescore.wav` com os Muse Sounds (uns 10 s no castelo), e o Ferret mede: o volume e o pico, e cada seção em relação à música inteira, ao lado do Ferret, apontando a seção que mais muda. O registro do MuseScore diz quantas partes tocaram com os Muse Sounds (no castelo, 7 de 7; no caso `forma`, 3 de 5, e as outras duas tocaram com o som básico dele). O MuseScore mora em `--musescore`, na `FERRET_MUSESCORE` ou no lugar de sempre. O código fica em `cli/musescore.js`.
- **Medido no castelo:** o MuseScore toca 2 dB abaixo do Ferret, e a forma chega: o tema e a ponte ficam a 1 dB. A abertura fica 6 dB mais fraca: o crescendo dos celos chega lá (do compasso 1 ao 4, o MuseScore sobe 15 dB e o Ferret 9), mas o `pp` dos Muse Sounds é bem mais baixo que o do Ferret. **Para o seu ouvido:** a força do Ferret varia menos que a das gravações (do `pp` ao `f`, uns 9 dB contra 15). Se a abertura do Ferret soar forte demais no começo, o degrau do `dyn=` pode crescer; é uma mudança no som, e fica para quando você ouvir.
- **Os testes:** o `test/saidas.js` lê de volta a partitura de cada exemplo e dos casos da orquestra: cada voz enche o compasso, cada nota no tempo escrito e na altura que o Ferret toca (desfeita a transposição), as marcas de força só em quem tem `dyn=`, as seções em cima, o relógio, e o md5 de cada uma. O `test/comandos.txt` ganhou a partitura de quatro músicas e os erros (o `--stems` com a partitura, o `--musescore-check` sem a partitura ou numa conferência, o MuseScore que não existe). O `--musescore-check` de verdade não entra no `npm test`, porque pede o MuseScore instalado; ele foi conferido à mão no castelo, no `forma`, na percussão, nos sopros e no lo-fi (as folhas em `.claude/prototipos/orquestra/`).
- **O guia:** a referência ganhou "A partitura (MusicXML)"; o capítulo 8, "Para o MuseScore" com a partitura e o `--musescore-check`; o README, a skill, a ajuda da linha de comando e a da página falam dela.
- **O que mudou no que existe:** nada no som: as referências dos exemplos e dos casos continuam iguais, byte a byte. O MIDI também.
