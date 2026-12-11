# 11. Ler e escrever música

> **Parte 1 · A música, do zero.** Este é o último capítulo da Parte 1. Ele usa os nomes das notas do [capítulo 2](02-as-notas.md), as figuras do [capítulo 6](06-o-ritmo.md) e as cifras do [capítulo 5](05-os-acordes.md). Depois dele começa a Parte 2, que mostra o Ferret por inteiro.

Durante séculos, a música só existiu de dois jeitos: tocada na hora ou escrita no papel. O jeito de escrever que o mundo inteiro usa hoje é a **partitura**: as notas desenhadas em cinco linhas, com o tempo indo da esquerda para a direita.

Você não precisa ler partitura para fazer música no Ferret. Mas saber o básico ajuda a conversar com quem toca, a entender uma música que alguém mandou, e a levar a sua para outro programa. Este capítulo mostra só o começo: a pauta, as duas claves mais comuns, a duração das notas, os acordes, a cifra, e os dois arquivos que o Ferret escreve para fora, a partitura e o MIDI.

## A pauta

Ouça a escala de dó, do dó central até o dó de cima, uma nota por tempo.

```ferret
# A escala de dó, do dó central até o dó de cima: oito notas, uma por tempo
song tempo=80 key=C
inst piano piano
pattern escala step=1/4
  piano : C4 D4 E4 F4 | G4 A4 B4 C5
section a bars=2
  play escala
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=NU1LCsIwFNznFANuC36IIIUuav2c49k8SrDNC8lzUfBCrj1CLyaldTMzDPPZoAbnlnqCY7jpW8DJzGg5aKIepNMHi-UYrR-ohHgVBFHKBV4DIUqC8hDFZAndIqvTDk8eq8b4kBXRU5AFTSRVTuF_nJVjtd9agzVVorG4WFwtbhZv3C1qi7NFczSZW_USQHhQytVhLvU0rluGUqLQMcj8AA&nome=guia-11-ler-e-escrever-musica-1)

Agora veja as mesmas oito notas escritas:

<!-- figura: pauta notas="C4 D4 E4 F4 G4 A4 B4 C5" clave=sol legendas="dó ré mi fá sol lá si dó" titulo="A escala de dó na pauta, com a clave de sol: cada nota sobe um degrau" -->
![A escala de dó na pauta com a clave de sol, do dó central ao dó de cima](img/11-pauta-escala.svg)

As cinco linhas se chamam **pauta** (ou pentagrama). Cada nota é uma bolinha, e o lugar dela diz a altura: **mais alto na pauta, mais agudo o som**. A bolinha pode ficar **numa linha** (a linha passa pelo meio dela) ou **num espaço** (entre duas linhas). De uma linha para o espaço logo acima é um degrau: a nota seguinte da escala.

Repare na primeira nota, o dó central. Ela fica abaixo da pauta, com um tracinho no meio. Esse tracinho é uma **linha suplementar**: um pedaço de linha a mais, para as notas que não cabem nas cinco.

A pauta lembra o teclado deitado: subir um degrau na pauta é andar uma tecla branca. As teclas pretas (o sustenido e o bemol) não ganham degrau próprio; elas usam um sinal, mais abaixo.

## A clave de sol

Sozinha, a pauta não diz que nota é cada linha. Quem diz é o desenho no começo dela, a **clave**. A da figura acima é a **clave de sol**: o caracol dela enrola na segunda linha de baixo para cima, e diz "esta linha é o sol 4". Dali, contando degraus, saem todas as outras notas.

Com a clave de sol, as linhas e os espaços são sempre estes:

<!-- figura: pauta notas="E4 G4 B4 D5 F5 | F4 A4 C5 E5" clave=sol legendas="mi sol si ré fá | fá lá dó mi" titulo="Na clave de sol: as cinco linhas (mi, sol, si, ré, fá) e os quatro espaços (fá, lá, dó, mi)" -->
![As notas das linhas e dos espaços na clave de sol](img/11-clave-sol.svg)

- **nas linhas**, de baixo para cima: mi, sol, si, ré, fá;
- **nos espaços**: fá, lá, dó, mi.

A clave de sol serve para a região do meio para cima: a melodia, a flauta, o violino, a mão direita do piano, a voz da cantora. É a clave que quase todo mundo aprende primeiro.

## A clave de fá

Uma música tem também o grave: o baixo, o violoncelo, a mão esquerda do piano. Na clave de sol, essas notas ficariam muito abaixo da pauta, cheias de linhas suplementares. Para elas existe outra clave. Ouça a mesma escala uma oitava abaixo:

```ferret
# A mesma escala uma oitava abaixo, do dó 3 ao dó central: é a região da clave de fá
song tempo=80 key=C
inst piano piano
pattern escala step=1/4
  piano : C3 D3 E3 F3 | G3 A3 B3 C4
section a bars=2
  play escala
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=NY1NTsMwGET3PsWT2CLx4y5QpSxKKJxjmnxEFokd2W5FJS6DuuqaI-RiCLVsRrN48-aGDZOVSVjpNIr9JFKoOgjtFD7TLX2iX37w6FI6izVrXLOcEdmGsJwSvehGHYzeeF--XUlxoNo0p-bpng87Nq0LsVTmoJgu6WbVajn-n5dqc_Nwt3JcqTWt58Wz9bx6vnjzbDzPnnblinU1pIjYKZfm8W806nh1OeWsOBhyvw&nome=guia-11-ler-e-escrever-musica-2)

<!-- figura: pauta notas="C3 D3 E3 F3 G3 A3 B3 C4" clave=fa legendas="dó ré mi fá sol lá si dó" titulo="A escala de dó 3 ao dó central, com a clave de fá: o dó central agora fica acima da pauta" -->
![A escala de dó uma oitava abaixo, na pauta com a clave de fá](img/11-clave-fa.svg)

É a **clave de fá**. Os dois pontinhos dela ficam em volta da quarta linha de baixo para cima e dizem "esta linha é o fá 3". As outras notas saem dali:

- **nas linhas**, de baixo para cima: sol, si, ré, fá, lá;
- **nos espaços**: lá, dó, mi, sol.

Repare na última nota: o dó central de novo, agora **acima** da pauta, com uma linha suplementar. Na clave de sol, ele ficava uma linha suplementar abaixo. É a mesma nota, o mesmo dó 4, nas duas claves.

O piano usa as duas de uma vez: uma pauta de clave de sol em cima (a mão direita) e uma de clave de fá embaixo (a mão esquerda), ligadas por uma chave. O dó central fica no meio das duas, e cada mão lê a sua.

Existem outras claves (a de dó, que a viola usa, é a mais comum delas), mas a de sol e a de fá cobrem quase toda a música que você vai encontrar.

## O sustenido e o bemol na pauta

As teclas pretas não têm um lugar próprio na pauta. A nota fica no degrau da tecla branca vizinha, e um sinal antes dela diz para subir ou descer meio tom:

<!-- figura: pauta notas="F4 F#4 B4 Bb4 C5 C#5" clave=sol legendas="fá fá♯ si si♭ dó dó♯" titulo="O sustenido (♯) sobe a nota meio tom; o bemol (♭) desce meio tom. A nota fica no mesmo degrau" -->
![Fá e fá sustenido, si e si bemol, dó e dó sustenido na pauta](img/11-sustenido-bemol.svg)

- **o sustenido** (♯) sobe meio tom: fá vira fá♯;
- **o bemol** (♭) desce meio tom: si vira si♭.

Numa música em sol maior, todo fá é sustenido (o capítulo 4 mostrou por quê: é a escala do tom). Escrever ♯ antes de cada fá cansaria. Então a partitura escreve o sustenido uma vez só, no começo de cada linha, logo depois da clave. Esse grupo de sinais no começo se chama **armadura** (a armadura de clave), e ele diz o tom: nenhum sinal é dó maior (ou lá menor); um sustenido é sol maior (ou mi menor); um bemol é fá maior (ou ré menor). Daí em diante, cada fá da pauta é lido como fá♯, sem sinal.

## A figura na pauta (a duração)

A altura está no lugar da nota. A **duração** está no desenho dela. Ouça uma nota que dura o compasso inteiro, depois duas, quatro, oito e dezesseis:

```ferret
# As figuras: no primeiro compasso, uma nota que dura o compasso inteiro; depois duas, quatro, oito e dezesseis
song tempo=80 key=C
inst piano piano
pattern figuras step=1/16
  piano : C4 - - - - - - - - - - - - - - - | E4 - - - - - - - G4 - - - - - - - | C5 - - - G4 - - - E4 - - - G4 - - - | C4 - E4 - G4 - E4 - C4 - E4 - G4 - E4 - | C4 D4 E4 F4 G4 F4 E4 D4 C4 D4 E4 F4 G4 A4 B4 C5
section a bars=5
  play figuras
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=fY_RasMwDEXf_RUX9pqyFZwyOvLQpWu_Q2u0YNZYrmU_dPTjh9M2g2wMgZDuPULSAzaKD9fnSLqGF4ToBnZRcJAhkKpUyAPBSyKcMqPLkfDjwvlU8Bd0HMQpukxa4ZQpRakgLgkYHX-xKjs1Kr5H4iFI8_yETz43rXFeE4Kjsr1kEygljv5-FzRxaJaPy5XBjVujtVj8Gxe8zZG9_cW09dybpiblcl02Gvup-ksbya0tzc4WfTfWWzvXNxavFm1tlA_JiQfhnaI2dfnwSOf764ZiJN8zyHwD&nome=guia-11-ler-e-escrever-musica-3)

<!-- figura: roll compassos=5 titulo="As figuras: 1 nota por compasso, depois 2, 4, 8 e 16. Cada uma dura a metade da anterior" -->
![Cinco compassos no piano roll: uma nota longa, depois duas, quatro, oito e dezesseis](img/11-roll-figuras.svg)

Cada compasso tem o dobro de notas do anterior, e cada nota dura a metade. Essas durações são as **figuras** do capítulo 6, e cada uma tem o seu desenho na partitura:

| figura | o desenho | quanto dura no 4/4 | no Ferret |
|---|---|---|---|
| a **semibreve** | a bolinha vazia, sem haste | o compasso inteiro (4 tempos) | `1/1` |
| a **mínima** | a bolinha vazia, com haste | meio compasso (2 tempos) | `1/2` |
| a **semínima** | a bolinha cheia, com haste | um tempo | `1/4` |
| a **colcheia** | a semínima com uma bandeirinha | meio tempo | `1/8` |
| a **semicolcheia** | a semínima com duas bandeirinhas | um quarto de tempo | `1/16` |

Quando várias colcheias ou semicolcheias vêm em seguida, as bandeirinhas viram uma barra que liga as hastes (uma barra na colcheia, duas na semicolcheia). Fica mais fácil de contar os tempos com os olhos.

<!-- figura: pauta notas="C5/1 | C5/2 C5/2 | C5/4 C5/4 C5/8 C5/8 C5/16 C5/16 C5/16 C5/16" clave=sol compasso=4/4 legendas="semibreve mínima - semínima - colcheia - - semicolcheia - -" titulo="As figuras na pauta: a bolinha vazia ou cheia, a haste e as bandeirinhas" -->
![Três compassos de 4/4: uma semibreve; duas mínimas; duas semínimas, duas colcheias e quatro semicolcheias](img/11-figuras.svg)

As outras imagens da pauta deste capítulo desenham toda nota como uma bolinha vazia: elas mostram só a altura.

Mais três sinais completam a duração:

- **A pausa** é o silêncio contado. Cada figura tem a sua pausa, do mesmo tamanho: a pausa de semínima dura um tempo, a de colcheia, meio tempo. No Ferret, é o `.`.
- **O ponto**, depois de uma nota, aumenta metade dela: a semínima pontuada dura um tempo e meio. No Ferret, é o `1/4.` do passo, ou uma nota seguida de `-` na medida certa.
<!-- figura: pauta notas="G4/4. A4/8 G4/4 | E4/2 r/4" clave=sol compasso=3/4 armadura=1# legendas="pontuada colcheia semínima mínima pausa" titulo="O ponto e a pausa, em sol maior (um sustenido, no fá) e em 3/4" -->
![Dois compassos de 3/4 em sol maior: a semínima pontuada, a colcheia e a semínima; a mínima e a pausa](img/11-ponto-pausa.svg)

- **A ligadura**, uma curva ligando duas notas iguais, soma as duas numa nota só. Ela serve, por exemplo, para uma nota que passa da barra de compasso. No Ferret, é o `-` que segura.

Ouça uma frase com as três coisas:

```ferret
# A pausa e o ponto: a pausa é um tempo de silêncio contado; a nota com ponto dura metade a mais
song tempo=84 key=C
inst piano piano
pattern frase step=1/8
  piano : E4 - - D4 C4 - . . | E4 - - D4 C4 - . . | G4 - - F4 E4 - D4 - | C4 - - - . . . .
section a bars=4
  play frase
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=bY5NasNADIX3c4oHXdulMIuQ4kVJ0p7j1VbD0FgaZuRFIBdKrpGLFTNedvMQnz79vOADmUslBIZs6rYHN_S8Y5nhMmfDJKjp8nzomAyjqXOydxBqTow2t1lMSyFmcU4CYmaqoZqe25JhF_Er1-EQklZHTlRrGTLdpSh-CquguuTh7XUXsEl7nCI6dDhGHNaqR4_b__Crwc_Y2sc1bk3oNqlHH6qMnkxBfLPUIa63Lry2DwJLoZ4FDH8&nome=guia-11-ler-e-escrever-musica-4)

O primeiro mi dura três colcheias: é a semínima pontuada. O ré, uma colcheia. O dó, uma semínima. Depois, duas colcheias de pausa (uma pausa de semínima, na partitura). No último compasso, o dó dura meio compasso (uma mínima), e a outra metade é pausa.

Por fim, os dois números no começo da pauta, um em cima do outro, são a **fórmula de compasso** do capítulo 6: `4/4` diz quatro tempos de semínima em cada compasso, `3/4`, três. As **barras de compasso**, as linhas verticais que cortam a pauta, separam um compasso do outro, como o `|` do Ferret.

## Os acordes na pauta

Na pauta, as notas que tocam juntas ficam **empilhadas**, uma em cima da outra, na mesma coluna. Ouça os quatro acordes da progressão mais comum do pop, segurados:

```ferret
# Os acordes na pauta: C, Am, F e G, segurados, um por compasso
song tempo=80 key=C
inst piano piano
chords c : I vi IV V
section a bars=4 chords=c
  piano : chord hold
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=LYsxC8IwEEb3-xUfuGZwcJBCBikondy6n8nRBk0u5NKC_96hLm94vHfC08BBWxRDYVTeOg8YHW7Z4Q7Bw8Fk2RpHNYcto2pD0FzZTMm0LOiSq_rrGW_5-pFSsY6auOhBCqu2aAgYMGFPmGbMZBJ60gLGi5v5C47KB8J_Hg6FVT-RuDUui4DpBw&nome=guia-11-ler-e-escrever-musica-5)

<!-- figura: pauta notas="C4 E4 G4 | C4 E4 A4 | C4 F4 A4 | B3 D4 G4" clave=sol acorde=sim legendas="C | Am | F | G" titulo="Os quatro acordes do exemplo, como o piano toca: cada coluna é um acorde" -->
![Os acordes C, Am, F e G empilhados na pauta](img/11-acordes.svg)

O primeiro acorde, dó maior, é um **boneco de neve**: três bolinhas, todas em linhas (ou todas em espaços), uma em cima da outra. É o desenho da tríade do capítulo 5: as notas puladas de uma em uma, de terça em terça. Qualquer tríade na posição fundamental tem esse desenho.

Os outros três não são bonecos de neve perfeitos. O piano do exemplo escolhe, para cada acorde, a inversão mais perto do acorde de antes (a condução das vozes do capítulo 5). O Am fica dó, mi, lá: o dó e o mi parados, e só o sol sobe para o lá. Na pauta, isso se vê na hora: as bolinhas quase não andam de uma coluna para a outra.

## A cifra

Ler acorde por acorde na pauta é lento. Por isso a música popular usa outra escrita, mais curta: **a cifra**. Em vez das notas, só o nome do acorde, escrito em cima da melodia ou da letra da música. Quem toca violão ou piano lê o nome e monta o acorde do jeito que quiser.

```ferret
# A cifra: os acordes pelo nome, como no violão. A melodia na flauta, os acordes no piano
song tempo=92 key=C
inst piano piano vol=-4
inst flauta flute
inst baixo bass vol=-6
chords cifra : C Am7 Fmaj7 G7
pattern tema step=1/8 oct=5
  flauta : 5 - 3 - 1 - 3 - | 6 - 5 - 3 - - . | 4 - 6 - 8 - 7 6 | 5 - - - 2 - - .
section a bars=4 chords=cifra
  piano : chord 1/4
  baixo : root 1/2
  play tema
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=TY9RasMwEET_dYqB_kYJdh07NejDBNpzrG05VSprjaSEBnybHqUXK7bcUgTS8nZ2NPuEBp0ZPNXgAOrY9zpg0pbheNQ7dDwuJe6G7fcX79Fg1JZ7Q3CEwdIt0u7_rGNMhhyLwO6CqMeJ1UuOD_1QZ2FciKm93Xe2ShaJJzMM9hZ1Ii2ZT0ZLISRhKbp39n1IkVHjjGas8DrStcJbJSaKUXu3_EoIUU8qO5zAXVRHgV__GkdIPEMi294ZJeQfldhjRgG50hMkKpSY1_5y8qQRQXfRsAOhJR9UgZRNrdkEtgXrhJEdCoFtoRqeOSI75IvM0mMNLMh7chcNEj8&nome=guia-11-ler-e-escrever-musica-6)

Os acordes aqui estão escritos pelo nome, e não pelo grau: `C Am7 Fmaj7 G7`. É a cifra do capítulo 5, a mesma que aparece nas revistinhas de violão. Numa folha de música popular, ela ficaria assim, em cima da melodia:

```text
C                   Am7                 Fmaj7                 G7
sol  mi  dó  mi  |  lá  sol  mi      |  fá  lá  dó  si  lá  |  sol     ré
```

A partitura diz tudo: cada nota, cada duração. A cifra diz só a harmonia, e deixa o resto para o músico. As duas são escrita de música; a primeira é a da orquestra, a segunda é a da roda de violão. Muita partitura de música popular junta as duas: a melodia na pauta, e a cifra em cima.

Quando você escreve no Ferret, a lista de acordes (`chords`) é a sua cifra, em nomes (`Am7`) ou em graus (`vi7`). E os geradores do capítulo 18 fazem o papel do músico que lê a cifra e escolhe como tocar.

## A partitura que o Ferret escreve

O Ferret toca a música, mas também sabe escrevê-la. Com um nome terminado em `.musicxml`, ele grava a partitura, em vez do som:

```text
node cli/ferret.js cifra.ferret -o cifra.musicxml
```

Ele responde o que escreveu:

```text
cifra.musicxml: a partitura, 3 partes e 82 notas, 4 compassos de 4/4, no tom de C, a 92 batidas por minuto
  as pautas: flauta (Flute), piano (Piano, em duas pautas) e baixo
  o timbre, a sala e os efeitos ficam no Ferret: o programa de partitura toca com os sons dele
```

O **MusicXML** é o formato que os programas de partitura entendem. O mais conhecido, e de graça, é o **MuseScore Studio**: ele abre o arquivo, mostra a partitura, toca com os sons dele e imprime. Na página do Ferret, é o **Arquivo › Baixar a partitura**, o mesmo arquivo.

O que você vê lá é tudo o que este capítulo mostrou:

- **cada instrumento na sua pauta,** com o nome que você deu (`flauta`, `piano`, `baixo`), na ordem da orquestra (a flauta em cima, o piano no meio);
- **a clave de cada um:** o instrumento de verdade decide (a flauta em sol, o violoncelo em fá); nos outros, o Ferret olha onde as notas caem (o baixo, no grave, vai para a clave de fá). O piano ganha as duas pautas ligadas, a de sol e a de fá, e as notas do dó central para cima vão para a de cima;
- **a armadura, a fórmula de compasso e o andamento** no começo, e o nome de cada seção em cima, como uma letra de ensaio;
- **as figuras:** cada nota com a duração dela, as pausas, e a ligadura quando a nota passa da barra;
- **a cifra**, em cima da primeira pauta: o nome do acorde de cada compasso (`C`, `Am7`, `Fmaj7`, `G7`), como numa revistinha de violão. Os graus viram nomes: no tom de C, o `vi7` sai `Am7`.

O que a partitura não leva é o que não é nota: o timbre, a sala, o eco. O MuseScore toca com os instrumentos dele, então a música soa parecida, mas não igual.

## O MIDI

Há um segundo jeito de levar a música para fora, ainda mais simples: o **MIDI**. Ele não é som, nem desenho: é uma lista de notas. Cada nota diz qual tecla, quando começa, quando acaba e com que força. É como o rolo de papel furado de uma pianola, que manda tocar, mas não toca.

```text
node cli/ferret.js cifra.ferret -o cifra.mid
```

```text
cifra.mid: as notas em MIDI, 3 trilhas e 82 notas, a 92 batidas por minuto, em 4/4, no tom de C
  as notas: piano (canal 1, piano), flauta (canal 2, flute) e baixo (canal 3)
  só as notas: o timbre, a sala e os efeitos ficam no Ferret. No outro programa, escolha o instrumento de cada trilha (as com midi= já vão com o dele)
```

Cada instrumento vira uma **trilha**, e cada trilha pode tocar com qualquer som: um piano de verdade gravado, uma orquestra, um sintetizador. Os programas de fazer música (o Reaper, o FL Studio, o Ableton, o GarageBand) abrem o MIDI e põem um instrumento em cada trilha. O número da nota no MIDI é o mesmo do capítulo 2: o dó central é o 60.

A diferença entre os dois:

| | a partitura (MusicXML) | o MIDI |
|---|---|---|
| o que leva | as notas escritas, para ler | as notas tocadas, para outro programa tocar |
| o tempo | na grade das figuras | no instante exato em que o Ferret toca (com o balanço e o tempo solto) |
| para quem | quem lê e imprime: o MuseScore | quem grava e mistura: os programas de música |
| na página | Arquivo › Baixar a partitura | Arquivo › Baixar MIDI |

Os dois levam só as notas. O som do Ferret, com a sala e o volume medido, só sai no WAV.

## Em resumo

- **A pauta** tem cinco linhas. A nota fica numa linha ou num espaço; mais alto é mais agudo. A **linha suplementar** é para o que não cabe.
- **A clave** diz que nota é cada linha. **A de sol** (o sol 4 na segunda linha) é para o meio e o agudo; **a de fá** (o fá 3 na quarta linha) é para o grave. O dó central fica entre as duas.
- **O sustenido** (♯) e **o bemol** (♭) sobem e descem meio tom. A **armadura**, no começo da linha, diz o tom.
- **A figura** diz a duração: a semibreve (4 tempos), a mínima (2), a semínima (1), a colcheia (meio), a semicolcheia (um quarto). **A pausa** é o silêncio contado; **o ponto** aumenta metade; **a ligadura** soma duas notas.
- **O acorde** na pauta são notas empilhadas; a tríade é o "boneco de neve".
- **A cifra** escreve só o nome do acorde, e deixa o músico escolher como tocar.
- O Ferret escreve **a partitura** (`-o musica.musicxml`, para o MuseScore) e **o MIDI** (`-o musica.mid`, para os programas de música). Os dois levam só as notas.

## Para experimentar

1. Na figura da escala, ache o sol 4, a nota em que a clave de sol enrola. Depois ache o fá 3 na figura da clave de fá.
2. Escreva no Ferret as notas das linhas da clave de sol (`E4 G4 B4 D5 F5`), uma por tempo, e depois as dos espaços (`F4 A4 C5 E5`). Os espaços formam uma palavra em inglês: qual?
3. No exemplo das figuras, conte os `-` depois do primeiro `C4`: quantos passos de semicolcheia cabem numa semibreve? Depois mude o segundo compasso para uma mínima pontuada e uma semínima (`E4 - - - - - - - - - - - G4 - - -`).
4. Grave a partitura de um exemplo deste capítulo (`-o exemplo.musicxml`) e abra no MuseScore Studio. Ache a clave, a fórmula de compasso e as figuras.
5. Grave o MIDI do exemplo da cifra e abra num programa de música. Troque o instrumento da trilha da flauta por um violino.

**No Ferret:** o capítulo 24 (*Para fora*) mostra a partitura, o MIDI e os canais (`--stems`) por inteiro: a força e os jeitos de tocar que vão para a partitura, o `midi=` que escolhe o instrumento de verdade, e o MuseScore tocando a partitura para o Ferret medir.

**Próximo:** começa a Parte 2, com [12. Começar](12-comecar.md).
