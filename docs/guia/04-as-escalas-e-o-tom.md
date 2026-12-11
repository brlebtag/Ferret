# 4. As escalas e o tom

> **Parte 1 · A música, do zero.** Este capítulo vem depois de [3. Os intervalos](03-os-intervalos.md): ele usa o meio tom, o tom e a sensível. Ele vem antes de [5. Os acordes](05-os-acordes.md), que monta os acordes a partir das notas da escala.

Das doze notas do teclado, uma música quase nunca usa todas. Ela escolhe sete (às vezes cinco, às vezes outras) e fica nelas. Essa escolha se chama **escala**, e uma das notas escolhidas é a **casa**, a nota onde a música descansa.

Este capítulo mostra a escala maior e a menor, os números que dão nome a cada nota da escala (os graus), o tom da música, os modos, a pentatônica e o blues, e as escalas de outras partes do mundo, com as notas que caem entre as teclas do piano.

## A escala maior

Ouça o piano subindo e descendo só pelas teclas brancas, do dó ao dó de cima.

```ferret
# A escala de dó maior: as teclas brancas, do dó ao dó de cima, subindo e descendo
song tempo=100 key=C
inst piano piano
pattern escala step=1/8 oct=4
  piano : 1 2 3 4 5 6 7 8 | 8 7 6 5 4 3 2 1 | 1 - - - - - . .
section a bars=3
  play escala
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=PY1BasMwFET3OsWDbtM0jp3EBLQoPcm39AmitmT01UUgt-oRerHSJi0DM5vHvCdeUQsyC1GJX58skko9I0bTMIsxVclBbEMsv4DcJyohLbLBPqaUY0GJakFzLM5KvtB0WYvvdjve9erfXMrWWJPkcm-3Smta85_fmq6-exkpofnB8WDPdOzpGThw5MTIjZETRw4M9OzpuNHx_J8tW2caWioZYZJqvv-5m-X6cDmpVfJFEfcN&nome=guia-04-as-escalas-e-o-tom-1)

Essas oito notas soam familiares: é o "dó, ré, mi, fá, sol, lá, si, dó" que muita gente aprende na escola. Ela é a **escala maior**, a mais comum da música do ocidente. Esta começa no dó, então é a **escala de dó maior**.

<!-- figura: teclado notas="C4:1 D4:2 E4:3 F4:4 G4:5 A4:6 B4:7 C5:8" de=C4 ate=C5 legendas="tom · tom · meio · tom · tom · tom · meio" titulo="A escala de dó maior: dois tons, meio tom, três tons, meio tom" -->
![A escala de dó maior no teclado, com os graus de 1 a 8](img/04-escala-maior.svg)

Conte os passos com o que o [capítulo 3](03-os-intervalos.md) ensinou. Do dó ao ré, um tom (pula o dó#). Do ré ao mi, um tom. Do mi ao fá, meio tom (não há tecla preta entre eles). E assim por diante:

| de | dó → ré | ré → mi | mi → fá | fá → sol | sol → lá | lá → si | si → dó |
|---|---|---|---|---|---|---|---|
| o passo | tom | tom | **meio** | tom | tom | tom | **meio** |

**Tom, tom, meio, tom, tom, tom, meio.** Essa é a receita da escala maior. É ela, e não as teclas brancas, que faz a escala soar "maior". Comece em qualquer nota e siga a receita: a escala soa igual, só mais alta ou mais baixa.

## Os graus: as notas pelo número

No código, as notas da escala estão escritas com números: `1 2 3 4 5 6 7 8`. Cada número é o lugar da nota na escala, e se chama **grau**. O 1 é a primeira nota, o 5 é a quinta, o 8 é o 1 de novo, uma oitava acima.

Os graus são úteis porque não dependem da nota de partida. Ouça a mesma linha de números duas vezes: primeiro na escala de dó, depois na de sol.

```ferret
# Os graus: a mesma linha de números em dó maior e em sol maior. A melodia é a mesma, só mais alta
song tempo=110 key=C
inst piano piano
pattern tema step=1/8 oct=4
  piano : 1 2 3 1 5 - 3 - | 4 3 2 5 1 - - .
section em_do bars=2
  play tema
section em_sol bars=2 key=G
  play tema
arrange em_do em_sol
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=Vc-xSsRAEIDhfp_iB1tzuskdyEEKsbD0EWS8DOdidjfsrMWBL2RtZ5sXk1xO0GZg4ONn5oon41jk3fYIUS0KY0ivwqCk-TtqyYZGhvmLKCEXdFktj-u64Z6oYx6CMH_-Nq6x1RsyVnGW05Gqccq997e86al_cCFZZQqS8jrdJLVqSQsUrOrU-5s78qH2W8dF7vG0dHh2NHQ0fLClo2WHp6Fh40wPNeSExuch8yLF-nYJjHI6t_-C5ZFVnK96_OekFElHvYRW7X4A&nome=guia-04-as-escalas-e-o-tom-2)

É a mesma melodia, cantada mais alta. Em sol maior, o 1 é o sol, e a receita tom, tom, meio… cai em sol, lá, si, dó, ré, mi, **fá#**, sol. O fá precisa do sustenido para o último passo continuar sendo meio tom antes da casa.

Cada grau tem um papel. Três são os mais importantes:

| grau | em dó | o nome | o papel |
|---|---|---|---|
| 1 | dó | a **tônica** | a casa, onde a música descansa |
| 5 | sol | a **dominante** | o mais firme depois do 1; puxa de volta para ele |
| 7 | si | a **sensível** | a meio tom da casa: quer subir para o 8 |

Os outros também têm nome (o 2 é a supertônica, o 3 a mediante, o 4 a subdominante, o 6 a superdominante), mas quase todo mundo diz só "o 2", "o 4", "o 6".

## O tom da música e a tônica

Dizer que uma música está **em dó maior** quer dizer duas coisas: que ela usa as notas da escala de dó maior, e que a casa dela é o dó. Esse par, a escala e a casa, é o **tom** da música. A casa é a **tônica**.

A tônica não é escrita em lugar nenhum: o ouvido a encontra. Ouça a mesma melodia, só com teclas brancas, duas vezes. Na primeira, um bordão (uma nota grave segurada) toca o dó. Na segunda, ele toca o lá.

```ferret
# A tônica: a mesma melodia de teclas brancas, com um bordão no dó e depois no lá. Mude a casa, e a melodia muda de cor
song tempo=90 key=C
inst piano piano
inst bordao pad vol=-6
pattern tema step=1/8
  piano : E4 - G4 A4 G4 E4 D4 C4 | D4 - E4 - C4 - A3 - | E4 - G4 A4 C5 B4 A4 G4 | E4 - D4 - E4 - - .
pattern em_do step=1/1
  bordao : C3 | C3 | C3 | C3
pattern em_la step=1/1
  bordao : A2 | A2 | A2 | A2
section a bars=4
  play tema em_do
section b bars=4
  play tema em_la
arrange a b
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=dZFNTsMwEIX3PsWT2DaFUoMgUhYhVKw4A5rYVhVheyLbRaqUyyCOADfIxZCb_kqw-SzPvDfPI1-hRhp_fKeoBMGZ6DIt646gDZJRliLaQF5RnEGxw8ah5aDHL4Zn6PEbBtr03MV8t-PnHK8bbUBQFGkGg9NIt9G7uYqDiOzXSMb1XD3e4N1sq0Z0Pib0HXmeOBVyHDF60vhgWxX3oqeUTPDZTojJ9NXi-kFgby2xkijwIlHLzJXEs0QjMeSzmLpNRr1EgeFc3tzh6eDbN06eAvNjtHFvmg_ZC4HDK0s0SwwXOPdY-tNT32K4gIhGpY49CC2FWMm8naXttPIu_Chp_5FYEhQC-XX-glb8Ag&nome=guia-04-as-escalas-e-o-tom-3)

As notas da melodia são as mesmas, nota por nota. Mas com o dó embaixo, ela soa clara, em dó maior. Com o lá embaixo, ela soa mais escura: agora a casa é o lá, e o lá é a tônica de outra escala, a **menor**.

## A escala menor

A escala de **lá menor** usa as mesmas teclas brancas da escala de dó maior, só que começando no lá. Como a casa mudou, os passos mudam de lugar:

| de | lá → si | si → dó | dó → ré | ré → mi | mi → fá | fá → sol | sol → lá |
|---|---|---|---|---|---|---|---|
| o passo | tom | **meio** | tom | tom | **meio** | tom | tom |

**Tom, meio, tom, tom, meio, tom, tom.** Essa é a receita da escala menor (a **menor natural**). A diferença que o ouvido mais escuta está no 3: na escala maior, ele fica a 4 meios tons da tônica (a terça maior); na menor, a 3 (a terça menor). É a mesma terça que deixa o acorde maior ou menor, no [capítulo 5](05-os-acordes.md).

Ouça a mesma melodia, nos mesmos graus, em dó maior e depois em dó menor:

```ferret
# Maior e menor: os mesmos graus em dó maior, em dó menor e na menor harmônica (com o 7 meio tom acima, a sensível)
song tempo=96 key=C
inst piano piano
inst bordao pad vol=-6
pattern tema step=1/8 oct=4
  piano : 1 2 3 4 5 - 3 - | 6 5 4 3 2 - - - | 3 4 5 6 7 - 6 - | 5 4 3 2 1 - - .
pattern casa step=1/1 oct=3
  bordao : 1 | 1 | 1 | 1
section maior bars=4
  play tema casa
section menor bars=4 key=Cm
  play tema casa
section harmonica bars=4 key=Cm mode=harmonic
  play tema casa
arrange maior menor harmonica
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=dVFBasMwELzrFQO9tBC3OE6cNOBTz33Exl5S0azWSGogkC_11P7AHyuWHIdSipCQdmd2htEdXsmqB0PYqd9BA4SDaMDB00cAC7rhCzKiFvNrxILhaLq-kZfh29mWcN-qQLGBsFVEFVBrhRYgBHZh-Dzx8cEEdQdEll6b5xrvfG5ejHUhorfkNJ-5sFffkaKnDic9NkVteoqRvRvphBC5b8qnLbSNzcpgGrBDiSUqrLBGgQoFLqixxgoVlijSukz9GhsUqFPliigT4nHWainMWmXSqgyu3kaxy22bwG206nJo2JMP2dmRztn0OO2GSglmVE5C_gePQWvK-RcBoh031-ZfOnlP7sCTo9ufpVHmBw&nome=guia-04-as-escalas-e-o-tom-4)

<!-- figura: teclado notas="C4:1 D4:2 E4:3 F4:4 G4:5 A4:6 B4:7 | C4:1 D4:2 Eb4:3 F4:4 G4:5 Ab4:6 Bb4:7 | C4:1 D4:2 Eb4:3 F4:4 G4:5 Ab4:6 B4:7" de=C4 ate=B4 titulos="dó maior | dó menor (a natural) | dó menor harmônica" cores="maior|menor|roxo" legendas="tom tom meio tom tom tom meio | tom meio tom tom meio tom tom | o 7 sobe: o si volta a puxar para o dó" colunas=3 -->
![Dó maior, dó menor e dó menor harmônica, lado a lado no teclado](img/04-maior-e-menor.svg)

Na menor, o 3, o 6 e o 7 descem meio tom (mib, láb, sib). O 1, o 2, o 4 e o 5 ficam.

A terceira parte é uma variação da menor: a **menor harmônica**. Ela sobe o 7 de volta (o si natural), para ele voltar a ser a sensível e puxar para a casa. Entre o 6 (láb) e o 7 (si) fica um passo grande, de um tom e meio, que soa estrangeiro, "do deserto". Existe ainda a **menor melódica**, que sobe o 6 e o 7.

Duas palavras para os tons que se parecem:

- **dó maior e lá menor** são **relativos**: as mesmas notas, outra casa. Todo tom maior tem um relativo menor, três meios tons abaixo da tônica;
- **dó maior e dó menor** são **homônimos**: a mesma casa, outras notas.

## Os modos: a mesma casa, outra cor

A escala maior começa no dó; a menor natural, no lá. E se começar nas outras teclas brancas? Cada nota de partida dá uma escala com os meios tons em outro lugar, e cada uma tem uma cor. Elas se chamam **modos**, e os nomes vêm da Grécia antiga.

Para ouvir a diferença, é mais fácil manter a mesma casa e trocar o modo. Ouça a mesma melodia, nos mesmos graus, com a casa sempre no ré, em seis modos:

```ferret
# Os modos: a mesma melodia, com a casa sempre no ré. Maior, mixolídio, lídio, dórico, menor e frígio, dois compassos cada
song tempo=104 key=D
inst corda pluck
inst bordao pad vol=-6
pattern tema step=1/8 oct=4
  corda : 1 2 3 4 5 6 7 8 | 7 6 5 4 3 2 1 -
pattern casa step=1/1 oct=3
  bordao : 1 | 1
section maior bars=2 mode=major
  play tema casa
section mixolidio bars=2 mode=mixolydian
  play tema casa
section lidio bars=2 mode=lydian
  play tema casa
section dorico bars=2 mode=dorian
  play tema casa
section menor bars=2 mode=minor
  play tema casa
section frigio bars=2 mode=phrygian
  play tema casa
arrange maior mixolidio lidio dorico menor frigio
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=hZFNbsIwEIX3PsWTug1tA-FHSNl1W_UMg21Sl9hj2WnVSFyoC1Y9Qi5WGUMR_YHNWBrrffPmzQ2eIiwrjksQrI421ZaVoQKSLQiSIiFq64OGY4Th4xaPZDgUsOad22GnDBc4vmr4DEZyAasdB2isw7Br9j9sYmJ6ipEjJCkSkV2DTlvPdXlfYaP7-kEYFztIDorg21e5yY1VajA8KbxxW49mwlPX6eCSnhA77evybgGWXV0JHABLlBhjggpTzDDHAlvMMcMUFSYYo8Tom5M3zZxyz5kIHOcm0BaliFp2hh1sigArCrEepwR1bemFgwB8S332lIAnQQrLKMPnotTtlSH3v_K36ppCcbrBmSS1Lknyuc6tuUv7rINpftjyz6Fv_pxCIZBr9CG1UxS5HuxmC5krvgA&nome=guia-04-as-escalas-e-o-tom-5)

<!-- figura: teclado notas="C4:1 D4:2 E4:3 F#4:4 G4:5 A4:6 B4:7 | C4:1 D4:2 E4:3 F4:4 G4:5 A4:6 Bb4:7 | C4:1 D4:2 Eb4:3 F4:4 G4:5 A4:6 Bb4:7 | C4:1 Db4:2 Eb4:3 F4:4 G4:5 Ab4:6 Bb4:7" de=C4 ate=B4 titulos="lídio: o 4 sobe | mixolídio: o 7 desce | dórico: o 6 sobe | frígio: o 2 desce" cores="maior|verde|laranja|menor" legendas="a maior com o fá# | a maior com o sib | a menor com o lá natural | a menor com o réb" colunas=2 tecla=26 titulo="Os modos a partir do dó: cada um é a escala maior ou a menor com uma nota trocada" -->
![Os modos lídio, mixolídio, dórico e frígio a partir do dó](img/04-os-modos.svg)

Um jeito fácil de lembrar cada modo é como a escala maior ou a menor com **uma nota trocada**:

| modo | começa na tecla branca | é como | a nota trocada | a cor |
|---|---|---|---|---|
| **lídio** | fá | a maior | o 4 sobe meio tom | mais clara que a maior, flutuando; o som da fantasia e da trilha de filme |
| **jônio** (a maior) | dó | | | clara, alegre |
| **mixolídio** | sol | a maior | o 7 desce meio tom | maior, mas sem a sensível: o rock, o forró, o som do Nordeste |
| **dórico** | ré | a menor | o 6 sobe meio tom | menor, mas com luz: o funk, o jazz modal, a música celta |
| **eólio** (a menor) | lá | | | escura, triste |
| **frígio** | mi | a menor | o 2 desce meio tom | mais escura que a menor; o flamenco, o metal |
| **lócrio** | si | a menor | o 2 e o 5 descem | a mais instável: a casa nem tem uma quinta firme. Quase não se usa |

Do mais claro ao mais escuro: lídio, maior, mixolídio, dórico, menor, frígio, lócrio. Cada passo para baixo troca uma nota.

## A pentatônica: cinco notas

Tire da escala maior as duas notas que formam os meios tons, o 4 e o 7. Sobram cinco: o 1, o 2, o 3, o 5 e o 6. Ouça:

```ferret
# A pentatônica: cinco notas, sem meio tom. Primeiro a maior (em dó), depois a menor (em lá). Qualquer ordem soa bem
song tempo=112 key=C
inst corda pluck
inst bordao pad vol=-6
pattern maior step=1/8 oct=4
  corda : 1 2 3 5 6 8 6 5 | 3 5 2 3 1 - - . | 6 5 3 2 3 5 6 8 | 9 8 6 5 6 - - .
pattern casa_do step=1/1
  bordao : C3 | C3 | C3 | C3
pattern menor step=1/8 oct=4
  corda : 1 3 4 5 7 8 7 5 | 4 5 3 4 1 - - . | 8 7 5 4 5 7 8 10 | 8 - 7 5 8 - - .
pattern casa_la step=1/1
  bordao : A2 | A2 | A2 | A2
section a bars=4
  play maior casa_do
section b bars=4 key=Am
  play menor casa_la
arrange a b
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=fZFBasMwEEX3PsWHbhqI0zp2HDfgRcgF2hOUsS2CiKVRJaUQ8GV6hvYGuVixoqQJhG4G9P9n5s3oAWsYoT3544-WLa3QSt0yNHtyUzihoIRkeFYzvFqphLQMgiLJFo9CoTt-T6bohGHpRkPoaPTHr8kMb3vqP_bCgm0nFBwTGqESx3oLL5ThOsvm2IlDvUmkdh4t245g-n27OwnNKDAMdfjkvk7LxJD3wuoI4bwwdfZUgVtfFwlihxUyzJFjgRIVSiwwhNeoZUiRYoYh6PlVbsBLTJenzGVYS47eOz6PyxKcyVbY5Bhuyh9iOMc_iDkKLLBEhWVALAJQcYV4cs6p7DlIaRCre4w93WVczzHclMSJ1kvWIDRkXeAyPR3iWeO-l1QTU-Gv1uoSDgvGwQlZS3orxpbJLw&nome=guia-04-as-escalas-e-o-tom-6)

Essa escala de cinco notas é a **pentatônica**. Sem nenhum meio tom, nenhuma nota esbarra na outra: qualquer sequência soa bem, e quase nada soa errado. Por isso ela está no mundo inteiro: na música da China e do Japão, nas canções antigas da Escócia, no rock, no blues, no samba.

- **A pentatônica maior** (em dó: dó, ré, mi, sol, lá) são as notas 1 2 3 5 6 da escala maior.
- **A pentatônica menor** (em lá: lá, dó, ré, mi, sol) são as notas 1 3 4 5 7 da escala menor. Repare: são as mesmas cinco teclas da maior de dó, com outra casa. Relativas, de novo.

As cinco teclas pretas do piano formam uma pentatônica. Toque só nelas, em qualquer ordem, e a melodia soa bem.

## O blues: a nota que sobra

Na pentatônica menor, ponha mais uma nota, entre o 4 e o 5: o 4 sustenido (ou o 5 bemol, que é a mesma tecla). Ouça:

```ferret
# A escala do blues: a pentatônica menor de lá com a "blue note" (o ré#, entre o ré e o mi). Com o balanço do blues
song tempo=84 key=Am swing=0.66 swing.step=1/8
inst corda pluck decay=2.4
inst bordao pad vol=-6
pattern lick step=1/8 oct=4
  corda : 1 3 4 4# 5 - 4 3 | 1 - 7, - 1 - . . | 5 7 8 7 5 4# 4 3 | 4 4# 5 - 3 - 1 -
pattern casa step=1/1
  bordao : A2 | A2 | A2 | A2
section a bars=4
  play lick casa
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=VY7NasMwEITveoqP5NJC7NaJ80PAh9AnWcsimMiSkZSWQF6mp9J738AvVhw3gV52Z5nZmZlzwEQtVmg8tT2buEfojUuShh_XaqEzzgcagx0-0b5DmI1KnE9mxpMnDN_zBcalYLhdjLtrn3PefIenFitu-PKPEBW9O5JM1_tqV3Iyl-rQET9ad6xe881mgnlMpq-Kl51qXUxoHxqht2d9ojFaLtUyLyeqHilPLw3v3lbZRvWSkgkO2-oTdx-8TlWp-LPaU7CipJyzJqNkxZWCjO2C7AZycq6s2bJjy3pUTqrH02pSPvK0RLnnFYp7sz2HJdd_Q0WjU-sdQi0h3nr1Vi5T5dFHSQjijgZRvw&nome=guia-04-as-escalas-e-o-tom-7)

<!-- figura: teclado notas="C4:1 D4:2 E4:3 G4:5 A4:6 | A3:1 C4:3 D4:4 E4:5 G4:7 | A3:1 C4:3 D4:4 D#4:4# E4:5 G4:7" de=A3 ate=A4 titulos="pentatônica maior de dó | pentatônica menor de lá | blues de lá" cores="maior|menor|laranja" legendas="sem o 4 e o 7 | as mesmas teclas, outra casa | com a blue note: o ré#" colunas=3 -->
![A pentatônica maior de dó, a pentatônica menor de lá e a escala do blues de lá](img/04-pentatonica-e-blues.svg)

Essa é a **escala do blues**. A nota nova, o ré#, é a **blue note**: ela fica a meio tom do 4 e do 5, aperta os dois e quase nunca para nela. Ela passa, de raspão, de um para o outro. Junto com o balanço (o swing, do [capítulo 6](06-o-ritmo.md)), é o som do blues, do rock antigo e de muito jazz.

No blues de verdade, o cantor e o guitarrista também curvam a nota, de um lugar a outro do caminho, entre as teclas do piano. A guitarra sobe a terça menor até quase a maior, por exemplo. O [capítulo 17](17-nota-por-nota.md) mostra como o Ferret escreve essa curva.

## O círculo das quintas: os tons vizinhos

Existem doze tons maiores, um para cada nota, e doze menores. Alguns são parecidos, e outros, bem diferentes. Ouça a mesma melodia em dó, em sol, de volta em dó e em fá sustenido:

```ferret
# Os tons vizinhos: a mesma melodia em dó, em sol (o vizinho, uma nota diferente), em dó de novo, e em fá# (o mais longe)
song tempo=112 key=C
inst piano piano
inst bordao pad vol=-6
pattern tema step=1/8 oct=4
  piano : 1 3 5 8 7 5 4 2 | 3 - 2 - 1 - - .
pattern casa step=1/1 oct=3
  bordao : 1 | 1
section em_do bars=2
  play tema casa
section em_sol bars=2 key=G
  play tema casa
section de_volta bars=2
  play tema casa
section em_fa_sust bars=2 key=F#
  play tema casa
arrange em_do em_sol de_volta em_fa_sust
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jZBBasMwEEX3OsWHbBqwW-QkbQh4VWiXPUKYRONE1NIYSzGk5DI9Q4-QixXFjlMohW5GMPz__tdM8BYQxQd09sP6vYQVCI6DS7MWYwnsYM5fWXqD1LiTqzbDwRG8RIKxFbfsI0-zQQ_D8NJJBk6b6vw5SVZHNqAWv-OpCuJ3iOwaKbUu8M7H8llZHyIaS1762S820hoSNGTQSV3mj6qhGLn1yU8IkZtSPywh21jOFQbAChozLLDEExaYo8AJM-QokEMjR477kbOlMHL0hTNTuOYm0AlaBd5GKx7s1kawoTaURUqr6dgXSZSfqnSwXnb53uvfYsPrTupI_6FWtA6HdJUb-WXy20FtS37HQ9uhzZhz46hv&nome=guia-04-as-escalas-e-o-tom-8)

A passagem de dó para sol soa suave: das sete notas, só uma muda (o fá vira fá#). A passagem de dó para fá# soa como um salto para outro lugar: das sete, só duas ficam iguais.

<!-- figura: circulo destaque="C G F Am" titulo="O círculo das quintas: cada tom fica a uma quinta do vizinho e tem uma nota diferente dele. Dó maior, os vizinhos (sol e fá) e o relativo (lá menor)" -->
![O círculo das quintas, com dó, sol, fá e lá menor marcados](img/04-circulo-das-quintas.svg)

O **círculo das quintas** põe os doze tons numa roda, de quinta em quinta: dó, sol (uma quinta acima de dó), ré (uma quinta acima de sol), lá, mi… Andando para a direita, cada tom ganha um sustenido; para a esquerda, um bemol. Depois de doze passos, a roda volta ao dó.

Ele responde a três perguntas:

- **Quantos sustenidos ou bemóis tem o tom?** O número fica do lado de fora: sol tem um sustenido (o fá#), fá tem um bemol (o sib).
- **Quais tons são vizinhos?** Os que ficam lado a lado na roda: eles têm seis notas em comum. Uma música troca de tom (a **modulação**) com mais facilidade para um vizinho.
- **Qual é o relativo menor?** O de dentro, no mesmo lugar: o de dó maior é lá menor.

Os vizinhos de dó (o fá e o sol) são também o IV e o V do tom, os acordes do [capítulo 5](05-os-acordes.md). Não é coincidência: os acordes mais importantes de um tom são os tons mais perto dele na roda.

## As escalas do mundo: as notas entre as notas

Tudo até aqui usou as doze teclas do piano. Mas o piano é uma escolha: dividir a oitava em doze meios tons iguais. Muitas músicas do mundo dividem de outro jeito, e usam notas que caem **entre as teclas**.

### O maqam: o quarto de tom

Na música árabe e na turca, uma nota pode ficar no meio do caminho entre o bemol e o natural: a meio caminho do meio tom, o **quarto de tom**. Ouça um tema no maqam rast (o modo árabe mais comum) e depois no bayati, com um bordão no ré.

```ferret
# O maqam: o rast tem o 3 e o 7 no meio, entre o bemol e o natural (o quarto de tom); o bayati tem o 2 no meio
song tempo=88 key=D mode=rast room=1.4
inst ud oud
inst bordao cello vol=-8
pattern tema step=1/8 oct=4
  ud : 1 2 3 - 4 3 2 - | 3 4 5 - - - 4 3 | 5 6 7 6 5 4 3 2 | 1 - - - - - . .
pattern casa step=1/1 oct=3
  bordao : 1 | 1 | 1 | 1
section rast bars=4
  play tema casa
section bayati bars=4 mode=bayati
  play tema casa
arrange rast bayati
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=ZVDLasMwELz7KwZ6aaF28SOJSdCt937D2l6CqaV1pHXB4I8v8iM9lEUgZmdnhnnBFyw9yF4h8BQUyhaCEgzBBU5guZd3sFMfoYatDOvSkU6eBrwKHhN5FXQMFft2izSaSftdrDhkkiDuHsFRTF3jm2fzCSsdm9Xai1iTZ1XSu6CYOsjUbf9GfEeClodB8CODSetkJFX2LsoRgvJo8o8a0qqpEsTrK3IUKJGiQokCKRaUqHBCuk5EF5xwxgVnnHbWgnzfx8mQPY1aCk-jfDUqExzRotny95LArfbitk4b8mFNNQ40b4Gj2JO0t7XRtkI26P8JeU_uzofuSvoF&nome=guia-04-as-escalas-e-o-tom-9)

No rast, o 3 não é o fá (a terça menor) nem o fá# (a maior): fica no meio dos dois, a 3 meios tons e meio da tônica. O 7 também. No bayati, é o 2 que fica no meio. Para um ouvido acostumado ao piano, essas notas soam "desafinadas" de propósito, e são o coração do som árabe.

Cada **maqam** (os maqamat, no plural) é um modo, com a sua cor e o seu caminho. Os principais:

| maqam | as notas (em meios tons a partir da tônica; o ,5 é o quarto de tom) | a cor |
|---|---|---|
| rast | 0 · 2 · 3,5 · 5 · 7 · 9 · 10,5 | o mais comum, solene |
| bayati | 0 · 1,5 · 3 · 5 · 7 · 8 · 10 | o lamento |
| saba | 0 · 1,5 · 3 · 4 · 7 · 8 · 10 | o mais triste, com o 4 abaixado |
| hijaz | 0 · 1 · 4 · 5 · 7 · 8 · 10 | o "som do deserto": o 2 baixo e o 3 alto, com um tom e meio entre eles |
| nahawand | 0 · 2 · 3 · 5 · 7 · 8 · 11 | parecido com a menor harmônica |
| kurd | 0 · 1 · 3 · 5 · 7 · 8 · 10 | parecido com o frígio |

O maqam não tem acordes como os do [capítulo 5](05-os-acordes.md): a melodia anda sobre um bordão, uma nota grave segurada, como no exemplo.

### O raga: a escala com hora para tocar

Na música clássica da Índia, a escala se chama **raga**. Cada raga tem as suas notas, o seu caminho, e muitas vezes a sua hora do dia. Ouça dois, com um bordão no dó: o bhairav, da manhã, e o yaman, da noite.

```ferret
# O raga: o bhairav (da manhã, com o 2 e o 6 abaixados) e o yaman (da noite, com o 4 acima), sobre o bordão no dó
song tempo=80 key=C mode=bhairav room=1.6
inst sitar sitar
inst bordao pad vol=-8
pattern tema step=1/8 oct=4
  sitar : 1 - 2 1 3 - 4 3 | 5 - 6 5 4 3 2 - | 3 4 5 6 7 - 8 - | 7 6 5 4 3 2 1 -
pattern casa step=1/1 oct=3
  bordao : 1 | 1 | 1 | 1
section manha bars=4
  play tema casa
section noite bars=4 mode=yaman
  play tema casa
arrange manha noite
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=ZZBdasMwEITfdYqBvjQQtfVPHBPQUw_QM6xt4YhGWiOJ0EBukyP0CL5YsfzTQh-0oOXbmWGe8AFPPZ3AaM5kPF3x3BEsufP42KNlC0YODUYFash8UcdhlxY3suQS7thEvdIlqDWWdnsEbvwENuy78cFwjG78FoFdj6jtwKp-w6e-qXdY7rRaE3hmq7KXShgXIoKJ5Oc5LyY5YgzU4coXJWsxUIzau0mUEKIeVPZag9uoSoFF4IQMEjkyFJAoUeCOAyQqHNIvh8QdBUocUOEIiTptjn-IDHLzailsXlnyKgTWbJPZ_feJoNto2KVeCQ35kJINF7rNoSe1jUp1LtTcTKr6_wF5T67Xi2w6Ez8&nome=guia-04-as-escalas-e-o-tom-10)

O **bhairav** (0 · 1 · 4 · 5 · 7 · 8 · 11) tem o 2 e o 6 meio tom abaixo, e o 3 e o 7 no lugar: dois passos de um tom e meio, que soam solenes. O **yaman** (0 · 2 · 4 · 6 · 7 · 9 · 11) é a escala maior com o 4 acima, o mesmo do modo lídio. E o **kafi** é o dórico. Os ragas usam as doze notas do piano; a diferença está no jeito de chegar em cada uma, que a escala sozinha não diz.

### O gamelão: outra divisão da oitava

Em Java e em Bali, a orquestra de metal (o **gamelão**) não usa os doze meios tons. Ela tem duas escalas próprias, e nenhuma cai nas teclas do piano. Ouça o **pelog**, de sete notas desiguais:

```ferret
# O pelog: as sete notas do gamelão, com passos desiguais, fora das teclas do piano. O gongo marca o fim de cada frase
song tempo=92 key=D tuning=pelog room=1.8
inst metal gamelan
inst gongo gong vol=-6
pattern tema step=1/8 oct=4
  metal : 1 2 3 - 5 - 3 2 | 1 2 3 5 6 - 5 - | 5 6 7 8 7 6 5 3 | 2 3 1 - - - . .
pattern batida step=1/1 oct=3
  gongo : . | . | . | 1
section a bars=4
  play tema batida
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=PY5NasQwDIX3PsWDbicpSTo_DXjX_ZxBk2iMaWwZy1MYyG16lF6sTBKCkBAP6b3vDVcknsT1IIVyYUQppBgFjgJPf79ywCABiVRFMbJ69yCvB9wlE0ZSFB6m9SV5ilLjCifRCQLlgSC4-4CRMdBIuGdSNirRoXBIYj9bfPPTfqE8oo_OLjjIIsE29cX4qAWBC00rEMVVWhNeEz8y2epkEpXCOb5sCVo42eb9AhmK_TDYLHo0aNGhwhEVOrSYN-WI06bOy37GBWeccESHebloUC1Vo96zblT8uKc1S1pnsNH1qDHv3RjloXiJINwo64KVJnquxKuVoZwpOgaZfw&nome=guia-04-as-escalas-e-o-tom-11)

E o **slendro**, de cinco notas quase iguais, cada passo um pouco maior que um tom:

```ferret
# O slendro: cinco notas na oitava, com passos quase iguais (cada um um pouco maior que um tom). O 6 já é o 1 de cima
song tempo=96 key=D tuning=slendro room=1.8
inst metal gamelan
inst gongo gong vol=-6
pattern tema step=1/8 oct=4
  metal : 1 2 3 5 4 3 2 1 | 2 3 4 5 6 - 5 4 | 3 - 2 - 1 2 3 4 | 3 2 1 - - - . .
pattern batida step=1/1 oct=3
  gongo : . | . | . | 1
section a bars=4
  play tema batida
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=PY5NasMwEIX3OsWDblqoXRQnJjVo133OMJGFUGtpHGkcCOQyXfYcuVjxD2F-YB7De98LTiiDS33mDjYky0gsVJAIHISu9A7LESOVwgWXiYpD8BOFgldLPWGKc488WUakwBmXyc2ScHyrcUKL78cvHn9gaPQONkRShZOHuDiy-Wzx427mCzKlkLzZcJCZo9H1UYVUBNEJDfAU3UBplTwnz8vGlQdTtWokEZfTbEwo4kajP45gK2avsFl00NihwQF7NNhB477cexzQolr0OxpU2KHafldl_q2WqlE_s84koX-m6SWtUdjoOtS4P0er4qwETiCcKZcFaxzothKvVopypuQdSP0D&nome=guia-04-as-escalas-e-o-tom-12)

| escala | quantas notas | os passos (em meios tons) |
|---|---|---|
| pelog | sete | 1,2 · 1,5 · 2,7 · 1,3 · 1,15 · 1,65 · 2,5: uns pequenos, outros grandes |
| slendro | cinco | 2,4 · 2,4 · 2,4 · 2,4 · 2,4: todos iguais |

No slendro, a oitava tem cinco passos, e o 6 já é o 1 da oitava de cima. Cada gamelão de verdade é afinado do seu jeito, e dois gamelões nunca soam iguais; essas são medidas médias.

Nenhuma dessas escalas é "desafinada". O piano é que escolheu uma divisão, a de doze partes iguais, que serve bem para os acordes. Outras músicas escolheram outras, que servem bem para o que elas fazem.

## Em resumo

- Uma **escala** é a escolha de notas que a música usa. A **escala maior** segue a receita tom, tom, meio, tom, tom, tom, meio.
- Os **graus** (1 a 7) dão o lugar de cada nota na escala. O 1 é a **tônica**, o 5 a **dominante**, o 7 a **sensível**.
- O **tom** da música é a escala e a casa: "em dó maior". O ouvido acha a casa sozinho.
- A **escala menor** é tom, meio, tom, tom, meio, tom, tom: o 3, o 6 e o 7 descem. A **menor harmônica** sobe o 7 de volta.
- **Relativos** têm as mesmas notas e outra casa (dó maior e lá menor); **homônimos**, a mesma casa e outras notas (dó maior e dó menor).
- Os **modos** são as escalas que começam em cada tecla branca. Do mais claro ao mais escuro: lídio, maior, mixolídio, dórico, menor, frígio, lócrio.
- A **pentatônica** tem cinco notas, sem meio tom; o **blues** põe nela a **blue note**.
- O **círculo das quintas** mostra os tons vizinhos, quantos sustenidos e bemóis cada um tem, e o relativo menor.
- O **maqam** e o **raga** são os modos da música árabe e da indiana; o maqam usa o **quarto de tom**. O **pelog** e o **slendro** do gamelão dividem a oitava de outro jeito.

## Para experimentar

1. No exemplo dos graus, troque o `key=G` por `key=Eb`, ou por `key=A`. A melodia continua a mesma, só em outra altura.
2. No exemplo dos modos, ponha a seção `lidio` no fim, depois do `frigio`. Ouça o salto do mais escuro para o mais claro.
3. No exemplo da pentatônica, escreva uma melodia sua só com `1 2 3 5 6` e `8`, em qualquer ordem. Ela soa bem?
4. No exemplo do maqam, troque o `mode=bayati` por `mode=hijaz`, depois por `mode=saba`. Cada um muda a cor do mesmo tema.
5. No exemplo do pelog, troque o `tuning=pelog` por `tuning=slendro`. O tema é o mesmo, nos mesmos graus, com outras notas.

**No Ferret:** o `key=`, o `mode=` e o `tuning=` (na música e em cada seção) estão no [capítulo 13](13-a-musica.md) e no [capítulo 19](19-as-secoes.md); os graus, o `#` e o `b` depois do número, e a nota que se curva, no [capítulo 17](17-nota-por-nota.md). A [referência](referencia.md#as-notas-entre-as-notas) tem a tabela de todos os maqams e ragas.

**Próximo:** [5. Os acordes](05-os-acordes.md).
