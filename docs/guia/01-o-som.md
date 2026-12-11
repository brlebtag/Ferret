# 1. O som

> **Parte 1 · A música, do zero.** Este é o primeiro capítulo do livro. Ele não pede nada antes: nem saber música, nem saber programar. Depois dele vem [2. As notas](02-as-notas.md).

Este livro ensina música do zero e, depois, tudo o que o Ferret faz. Ele tem três partes:

- **A Parte 1** (capítulos 1 a 11) é a teoria musical para quem nunca estudou: o som, as notas, as escalas, os acordes, o ritmo, a melodia, o arranjo e a mistura.
- **A Parte 2** (capítulos 12 a 25) mostra cada função do Ferret, uma por uma.
- **A Parte 3** (capítulos 26 a 28) tem receitas curtas, uma por estilo.

**Como ouvir os exemplos.** Cada exemplo é uma música pequena, escrita em código. Logo abaixo dele há um link **▶ Tocar na página**: ele abre a música na página do Ferret, no navegador. Lá, aperte <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (ou o botão Tocar) para ouvir. Você pode mudar o código e tocar de novo; nada se estraga.

Na Parte 1, você não precisa entender o código. Leia a primeira linha, a que começa com `#`: ela diz o que ouvir. O [capítulo 12](12-comecar.md) ensina a escrever.

Este capítulo começa antes da música: no próprio som. O que é um som, e o que faz um som ser grave ou agudo, forte ou fraco, curto ou longo, de piano ou de flauta.

## Uma coisa que vibra

Ouça uma corda tocada uma vez.

```ferret
# Uma corda tocada uma vez: ela vibra, e o som vai sumindo até a corda parar
song tempo=60 key=C
inst corda pluck decay=4
pattern toque step=1/1
  corda : A2 | -
section a bars=2
  play toque
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=NcvBCQIxEAXQe6r44FXRFfEg5CDWYAHf7CDBTSYmswsrNmQdNuZBvb-3wDkRQWtPmAb2xJiISR4HyEBM8VK5hEDRNGFiRBtTzL2C9n7hfwsrq2uarzBJRf1-g5vM_uRibvZHwxhu6CVw9jtXaCY1w_Q-CppJ8d26c_jhA45bPLFyTYJFzSAurM1vHVAGzt_nWCvzVUD3AQ&nome=guia-01-o-som-1)

Todo som é uma coisa que **vibra**. A corda do violão vai e volta, muito rápido, centenas de vezes por segundo. A cada ida, ela empurra o ar; a cada volta, puxa. O ar em volta vai e volta junto, e esse empurra e puxa anda pelo ar até a sua orelha. Lá dentro, uma pele fina (o tímpano) vibra igual à corda, e o cérebro ouve o som.

Quando a corda para de vibrar, o som acaba. Foi o que você ouviu no fim do exemplo: a vibração foi perdendo força até sumir.

Um som tem quatro qualidades, e todo o resto da música é feito delas:

| qualidade | a pergunta | depende de |
|---|---|---|
| a **altura** | é grave ou agudo? | quantas vezes por segundo a coisa vibra |
| a **força** | é forte ou fraco? | o tamanho da vibração |
| a **duração** | é curto ou longo? | quanto tempo a vibração dura |
| o **timbre** | é piano, flauta ou voz? | o jeito da vibração |

## A altura

Ouça a mesma nota, o lá, em quatro alturas. No fim, um som sobe sem parar, como uma sirene.

```ferret
# A altura: o mesmo lá em quatro alturas, cada uma vibrando o dobro da de baixo. No fim, uma sirene que sobe sem degraus
song tempo=60 key=A
inst onda synth wave=sine
pattern alturas step=1/1
  onda : A2 | A3 | A4 | A5 | A3>A5 | -  bend=3.5
section a bars=6
  play alturas
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=NY5RTsMwEET_fYqR-C2FUtqPSq6UC3CHdb0Ei3g33XUKkbgMZ-FiqIH-zGg0T6O5Qwca2mR0gKKyV8Xw8w2uOE_UTP9bX-FEmTBVwqUkI8kKRdZkikzIjETlU9d4UbyWulpIL8bCOE8M18RwrsjcG00eXKVH4zpq3D_inefYhSLeoJIJPkt7wwddOHoRDiO1xia3N_DGY9w8bAL--AO6J3yh217l-Sq7JR4XvwcSS47b9S44n1pRASGRedwHYBxovi0HMiPpGRR-AQ&nome=guia-01-o-som-2)

Do primeiro compasso ao quarto, o som fica mais **agudo** (mais fino). Para baixo, ele fica mais **grave** (mais grosso). Essa diferença se chama **altura**.

A altura depende de **quantas vezes por segundo** a coisa vibra. Esse número é a **frequência**, e se mede em **hertz** (Hz): 1 Hz é uma vibração por segundo. Quanto mais vibrações, mais agudo o som.

| a nota do exemplo | vibrações por segundo |
|---|---|
| o primeiro lá (A2) | 110 Hz |
| o segundo (A3) | 220 Hz |
| o terceiro (A4) | 440 Hz |
| o quarto (A5) | 880 Hz |

Repare: cada lá vibra **o dobro** do lá de baixo. E, mesmo mais agudos, os quatro soam como "a mesma nota". Esse dobro tem nome, a **oitava**, e é o assunto do [próximo capítulo](02-as-notas.md).

O lá de 440 Hz é a nota que os músicos usam para afinar: a orquestra afina por ele antes do concerto. O Ferret também conta todas as notas a partir dele.

A sirene, no fim, mostra que a altura não precisa andar em degraus: ela pode subir aos poucos, passando por todas as alturas do meio. A música escolhe alguns degraus dessa subida e dá nome a eles. São as **notas**.

**Até onde se ouve.** A orelha humana ouve de uns 20 Hz (um ronco tão grave que se sente no peito) até uns 20.000 Hz (um chiado finíssimo). Com a idade, o agudo vai diminuindo. As notas da música ficam bem no meio: a tecla mais grave do piano vibra 27,5 vezes por segundo, e a mais aguda, umas 4.186.

## A força

Agora o mesmo dó do piano, quatro vezes em cada compasso: do mais fraco ao mais forte.

```ferret
# A força: o mesmo dó, quatro vezes em cada compasso, do mais fraco ao mais forte
song tempo=90 key=C
inst piano piano
pattern forca step=1/4
  piano : C4 C4 C4 C4 | .  .  .  .  | .  .  .  .  | .  .  .  .   vel=0.15
  piano : .  .  .  .  | C4 C4 C4 C4 | .  .  .  .  | .  .  .  .   vel=0.4
  piano : .  .  .  .  | .  .  .  .  | C4 C4 C4 C4 | .  .  .  .   vel=0.7
  piano : .  .  .  .  | .  .  .  .  | .  .  .  .  | C4 C4 C4 C4  vel=1
section a bars=4
  play forca
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jdBRagJBDAbg9znFD30V68JKqTAPxZP8nY2y1JlMJ1NB8T49QI_gxaS6on2wLIRA4M9HyBPesNJy_OYCiigWFd3xZ4LPL9ai2MpeDBIR2BFBY6aZTtApInvDqjAoeJ20VHGmaY0qMat_neFDdn7p-mQVuWfSS3eZtUpJvyuBsCrZN8-twxBaYNne6oApbvXfhK1s_GzazO-kv-mx7iC1D6Gx7AC9jIQes2eocSah9ppAvLOYPx-44e7yScdSmNYCuhM&nome=guia-01-o-som-3)

A altura não mudou: é sempre o mesmo dó. O que mudou foi a **força**: o quanto a corda vai longe em cada ida e volta. Uma vibração pequena empurra pouco o ar, e o som sai fraco. Uma grande empurra muito, e o som sai forte.

Duas coisas para notar:

- **A orelha ouve a força aos saltos, não em linha reta.** Para um som parecer "o dobro de forte", ele precisa de muito mais que o dobro de energia. Por isso o volume se mede numa escala especial, o **decibel** (dB). No Ferret, `vol=-6` deixa um instrumento com metade da força, e `vol=+6`, com o dobro.
- **Num instrumento de verdade, a força muda também a cor.** No piano, o martelo que bate forte acende os agudos da corda: a nota forte sai mais alta **e** mais brilhante. É assim também no Ferret (o piano dele foi feito desse jeito).

Na música, a força tem nomes em italiano, do mais fraco ao mais forte: *pianissimo* (`pp`), *piano* (`p`), *mezzo-forte* (`mf`), *forte* (`f`), *fortissimo* (`ff`). O [capítulo 10](10-a-mistura.md) volta à força, quando os instrumentos tocam juntos.

## A duração

Uma nota pode ser curta ou longa. Ouça o órgão:

```ferret
# A duração: o órgão toca o mesmo dó, primeiro curto, depois médio, depois longo
song tempo=90 key=C
inst orgao organ
pattern tempos step=1/8
  orgao : C4 . C4 . C4 . C4 . | C4 - - - C4 - - - | C4 - - - - - - - | - - - - - - - .
section a bars=4
  play tempos
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=XU1JCgIxELznFQVeHRfwoMIcZF7SzjQhaNKhkzkM-BsP4tkn5GPiwrhQUBsFNcEOXa9ULuUsWwjKTW05C7K0BIHn5AVduU0R1Xl2Kmh7zTJFx1Fcgi_Xzn3iUYIVkyRYZPZR6s0CBx7qxriQMkQtyZODiZQza3jtElLmWC_na4P3aotmhdk_nR5SPTGar64aq988M4nb7CSAsCdN9coA8UjD-96QKgXLIHMH&nome=guia-01-o-som-4)

O órgão soa enquanto a tecla fica apertada. Por isso a duração do som é exatamente a duração escrita: curta, média, longa. O ritmo da música, que o [capítulo 6](06-o-ritmo.md) explica, é feito de durações assim.

Mas nem todo instrumento é igual. Ouça três notas, uma de cada instrumento, cada uma escrita com o mesmo tamanho: um compasso.

```ferret
# Três jeitos de uma nota viver: a corda cai logo, o órgão fica parado enquanto segura, e o pad entra devagar
song tempo=60 key=C
inst corda pluck
inst orgao organ
inst nevoa pad
pattern tres step=1/1
  corda : C4 | .  | .
  orgao : .  | C4 | .
  nevoa : .  | .  | C4
section a bars=3
  play tres
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=LY0xTgMxEEV7n-JLtBEQgShW2ipX4AI_68EySWbM2LtSJG5DR8sR9mIoWTe_eF967wHvvv5WfEpuVhEF84VQa8SSF_EBxGQeiYkZZ0u2g2H987T-GD7yRBQ6o0H0a6Y2Q5U0O3cQGAojRJsTURYmeqimCU0uxca3Z5zkOh5C1tp6pZzn6bQB80S7r25AZbFbLobC1sQVzaWiNinj_mkf0B0DDq_4xiNuE9BFwwa2K6DbOu1XqDK1bAriSK_jSwDKmdd7KNCdmgQM_w&nome=guia-01-o-som-5)

<!-- figura: envelope timbres="pluck|organ|pad" titulos="a corda (pluck)|o órgão (organ)|o pad" nota=C4 segundos=4 titulo="O volume de uma nota de quatro segundos, do começo ao fim" -->
![O volume de uma nota no tempo: a corda cai logo, o órgão fica parado, o pad sobe devagar](img/01-envelope.svg)

O desenho mostra o volume de cada nota ao longo do tempo. Esse caminho do volume se chama **envelope**, e ele tem quatro partes:

1. **A entrada** (o *attack*): quanto tempo o som leva para chegar ao mais forte. A corda e o órgão entram de uma vez; o pad entra devagar, em mais de meio segundo.
2. **A queda** (o *decay*): logo depois da entrada, o som cai um pouco.
3. **O que fica** (o *sustain*): o volume enquanto a nota está segurada. O órgão fica parado no alto. A corda não tem o que ficar: ela cai até sumir, mesmo com a nota segurada.
4. **A saída** (o *release*): quanto tempo o som leva para sumir depois de soltar.

É por isso que uma nota longa de violão e uma nota longa de órgão soam tão diferentes, mesmo escritas igual. O envelope é uma parte grande do que faz um instrumento soar como ele mesmo.

## O timbre

Agora o mais curioso. Ouça o mesmo lá, com a mesma força e a mesma duração, em quatro sons diferentes.

```ferret
# O timbre: o mesmo lá, a mesma força e a mesma duração, em quatro formas de onda. Do mais liso ao mais áspero
song tempo=60 key=A
inst pura synth wave=sine
inst triangulo synth wave=triangle
inst quadrada synth wave=square vol=-4
inst serra synth wave=saw vol=-4
pattern quatro step=1/1
  pura      : A3 | .  | .  | .
  triangulo : .  | A3 | .  | .
  quadrada  : .  | .  | A3 | .
  serra     : .  | .  | .  | A3
section a bars=4
  play quatro
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=XY9BTsMwEEX3PsWX2JZCRcUiUhaV2HOGKRmCRexJZpxWkbhMxaIHycVQ66QEvLA0_z-Nn-_wiuTDXrmAILAFQTOeVqDrQHgXHc8EvgVVrzSex29ZgQO6npLKhQpkqBgSK1rjRRDIGxpvApqG8WQtqziTWCNxaKV8fsQnD-XO-WgJba8EG2L6wJEOXJqPnJuknmLdN7Ksc9hMSNdTpVT9XdD1pIyDNOX9NmPG-u8ROs5ASymxxvlTlrgtNw8bh2x2PQV2T_jCGrfLYaFX5HDBOPyqzfWCcZiU8vLF3sw447fkJYKwJ7Vye7FpaJgkHalSrBnkfgA&nome=guia-01-o-som-6)

As quatro notas têm a mesma altura: 220 vibrações por segundo. Mesmo assim, você diz na hora que são sons diferentes. O primeiro é liso, como um assobio. O último é áspero e cheio, como um serrote. Essa diferença se chama **timbre**: a cor do som.

O timbre vem do **jeito** da vibração. Desenhe o vai e vem do ar ao longo do tempo, e cada som tem uma **forma de onda**:

<!-- figura: onda timbres="synth wave=sine|synth wave=triangle|synth wave=square|synth wave=saw" titulos="a onda pura (sine)|o triângulo (triangle)|a quadrada (square)|a serra (saw)" nota=A3 titulo="Quatro formas de onda do mesmo lá (220 Hz), e os harmônicos de cada uma" -->
![Quatro formas de onda e os harmônicos de cada uma: a pura tem só um, a serra tem todos](img/01-ondas.svg)

À esquerda, a forma de cada onda: a pura é uma curva lisa; a quadrada pula de cima para baixo; a serra sobe devagar e cai de uma vez. À direita, a explicação do porquê: os **harmônicos**.

### Os harmônicos

Quase nenhum som é uma vibração só. Uma corda vibra inteira, mas também em duas metades, em três terços, em quatro quartos, tudo ao mesmo tempo. Cada pedaço vibra mais rápido que a corda inteira:

| a corda vibra… | a frequência | no lá de 110 Hz |
|---|---|---|
| inteira (o 1º harmônico, a **fundamental**) | 1 × a nota | 110 Hz |
| em duas metades (o 2º) | 2 × a nota | 220 Hz |
| em três terços (o 3º) | 3 × a nota | 330 Hz |
| em quatro quartos (o 4º) | 4 × a nota | 440 Hz |
| … | … | … |

A orelha não ouve esses sons em separado. Ela junta tudo e ouve **uma nota só**, a da fundamental. Os outros harmônicos não mudam a altura: eles mudam a **cor**. O timbre de um som é a receita de quanto ele tem de cada harmônico.

Volte ao desenho, às barras da direita. Cada barra é um harmônico, e a altura dela é a força dele:

- **A onda pura** tem só a fundamental. Por isso soa lisa, quase sem cor.
- **O triângulo** tem os harmônicos ímpares (o 3º, o 5º, o 7º), bem fracos. Soa macio.
- **A quadrada** tem os ímpares, mais fortes. Soa oca, como o videogame antigo.
- **A serra** tem todos, um pouco mais fracos a cada passo. Soa cheia e brilhante.

Dá para ouvir isso ao contrário: construir um timbre somando ondas puras. Ouça um lá grave, e a cada compasso, um harmônico a mais por cima, cada um mais fraco que o anterior.

```ferret
# Os harmônicos de um lá, um a cada compasso, cada um mais fraco: no fim, eles se juntam num som só, mais cheio
song tempo=72 key=A tuning=just
inst h synth wave=sine
pattern serie step=1/1
  h : A2 | -   | -  | -  | -   | -  | -  | -   vel=0.8
  h : .  | A3  | -  | -  | -   | -  | -  | -   vel=0.4
  h : .  | .   | E4 | -  | -   | -  | -  | -   vel=0.27
  h : .  | .   | .  | A4 | -   | -  | -  | -   vel=0.2
  h : .  | .   | .  | .  | C#5 | -  | -  | -   vel=0.16
  h : .  | .   | .  | .  | .   | E5 | -  | -   vel=0.13
  h : .  | .   | .  | .  | .   | .  | A5 | -   vel=0.1
section a bars=8
  play serie
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jdFLTsMwEAbgvU_xS92GQF8UVfIiQqw5w5BOG5d4HHmcokhchjPADXox1KYSoNLH5rfGmk8ejQd4VlQU_fZLXBkUC0brUW8_st1JKGlBKINvSDVkfdl6eHKKZaQyzCEBS-czcM0KZaxbSeQhrYcGD91-Zn1_WbELRoOskNg3wc5GeOXOFkitOFnZdavJONGECtpJqvBGG7bqhE1DKXEUKEfH0MSNHd4ODVBhjmKEd9wAff7EUb3h2t7lDweW766L8bVs8pvl-7anyWU2mh27_uXJeXeC7eNxMD3Bhvfn3GHs6T9ufNn1Y0__OqNcJhcEhBeKanfbbWrq-q8yFCPJikHmGw&nome=guia-01-o-som-7)

As notas que entram são o lá (2 vezes 110 Hz), o mi (3 vezes), o lá de novo (4 vezes), o dó sustenido (5 vezes), o mi (6 vezes) e o lá (8 vezes). O `tuning=just` põe cada uma no múltiplo exato. No começo, você ouve cada nota entrar. No fim, com todas juntas, fica mais difícil separar: o lá grave parece só ter ficado mais brilhante. É assim que a orelha ouve os harmônicos de um instrumento.

Repare também nas notas: a série dos harmônicos traz a oitava, a quinta (o mi) e a terça (o dó sustenido). São as notas do acorde de lá maior, que o [capítulo 5](05-os-acordes.md) vai mostrar. Não é por acaso: os harmônicos são uma das razões de esse acorde soar tão bem.

### O timbre dos instrumentos

Os instrumentos de verdade também têm a sua receita de harmônicos. Ouça o mesmo lá (o de 440 Hz) no piano, na flauta, no clarinete e no violino.

```ferret
# O mesmo lá em quatro instrumentos: o piano, a flauta, o clarinete e o violino
song tempo=60 key=A
inst piano piano
inst flauta flute
inst clarinete clarinet
inst violino violin
pattern quatro step=1/1
  piano     : A4 | .  | .  | .
  flauta    : .  | A4 | .  | .
  clarinete : .  | .  | A4 | .
  violino   : .  | .  | .  | A4
section a bars=4
  play quatro
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=VY5BigIxEEX3dYoPbmVGQVw09MITzBlKKSVMUtWTVAvCXGbO4sWkTVp7sqiEXz_v_xW-kKQkQ7z_QRJ-RvZsCFo8j0nUrXQwDIHV1mCcI4_OaxhOkXNQcYHAcA0WgxoV0wtc0mD9foNvufUHmmCVUGcVKgnnOLpU5U2cX1Vv7HbTwO6Sda5aXIZ--7kltIzpdDjs8IsPvAZhTnyun-LCQ1jEd4uP1UN4tcC_dfNQkZMHUzCOnEu_m9pEvrWSxDmzXgRMDw&nome=guia-01-o-som-8)

<!-- figura: onda timbres="piano|flute|clarinet|violin" titulos="o piano|a flauta|o clarinete|o violino" nota=A4 titulo="O mesmo lá (440 Hz) em quatro instrumentos do Ferret" -->
![A forma da onda e os harmônicos do piano, da flauta, do clarinete e do violino](img/01-instrumentos.svg)

Cada um tem o seu desenho:

- **A flauta** é quase uma onda pura, com um pouco do sopro em volta. Por isso soa doce e simples.
- **O clarinete** tem quase só os harmônicos ímpares, como a onda quadrada. O tubo reto do clarinete faz isso, e é o que dá a ele o som oco, de madeira.
- **O piano** tem os primeiros harmônicos fortes, e os de cima somem logo. Com a nota mais forte, o martelo acende mais deles (como você viu [na força](#a-força)).
- **O violino** tem todos os harmônicos, como a serra. O arco prende a corda e solta, uma vez por volta, e ela vibra quase em forma de serra. Depois, o corpo de madeira reforça algumas frequências e abafa outras.

Além dos harmônicos, o timbre tem mais duas partes que você já conhece: o **envelope** (o piano bate e cai; o violino entra com o arco e fica) e o **começo** da nota (o ruído do martelo, do sopro, do arco). Corte o começo de uma nota de piano numa gravação, e muita gente não reconhece mais o piano.

## O som sem altura

Nem todo som tem uma nota. Ouça a bateria:

```ferret
# O som sem altura: o bumbo, a caixa e o chimbal não têm nota. No fim, a mesma batida com um baixo, que tem
song tempo=96 key=C
inst bumbo kick
inst caixa snare
inst chimbal hat
inst baixo bass
pattern batida step=1/8
  bumbo   : x . . . x . . . | x . . . x . . . | x . . . x . . . | x . . . x . . .
  caixa   : . . x . . . x . | . . x . . . x . | . . x . . . x . | . . x . . . x .
  chimbal : x x x x x x x x | x x x x x x x x | x x x x x x x x | x x x x x x x x
  baixo   : . . . . . . . . | . . . . . . . . | A1 - . A1 C2 - D2 . | E2 - . E2 D2 - C2 .
section a bars=4
  play batida
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=nZFBasMwEEX3OsWHbmOXmFLagBclzbY9w8hVExFL40pjcMC36a7XyMWKbBlS6MrMYqSn0f8z0h3eEdkhGgdqpQ-0A0P3TvMGhIbsQDBgNCfrNLXw12-GXH8cPAuVeGN8WpdqnYmOoEnsB6Fhh95Bkx14g6_eQIxTkf0xLTqunx9xNpd6r6yPMhvibJvzvJ99o6dgMsj2J5J8IylDU4yqIxET_GIdxXT19v5JIcsCOwwop1jyuIYo5MaS4m3lMFWvIEkxT5Z6_BvjGpKmnp5m6fE2xn_IyxYFypT2FQq8VhM9VBM9VAkU6ahU0TRi2SN9coj1gwK6li753RWFQP5oQOoX&nome=guia-01-o-som-9)

O chimbal e a caixa não vibram em uma frequência só, com harmônicos certinhos. Eles vibram em **muitas frequências ao mesmo tempo, misturadas ao acaso**. Isso é o **ruído**: o chiado do rádio fora da estação, o barulho da chuva, o "shhh". Não dá para cantar a nota de um chimbal, porque ele não tem uma.

O bumbo fica no meio do caminho: ele tem um grave que dá para sentir, mas que cai rápido e se mistura com a batida da pele. Já o baixo, que entra na metade, tem notas: dá para cantar junto.

A música usa as duas coisas: os sons com altura fazem a melodia e a harmonia; os sons sem altura (quase todos da bateria) fazem o ritmo.

## Em resumo

- Todo som é uma coisa que **vibra** e faz o ar vibrar até a orelha.
- A **altura** é quantas vezes por segundo o som vibra: a **frequência**, em **hertz** (Hz). Mais vibrações, mais agudo. O lá da afinação vibra 440 vezes por segundo.
- O dobro da frequência dá a mesma nota, mais aguda: a **oitava**.
- A **força** é o tamanho da vibração. Ela se mede em **decibéis** (dB): −6 dB é metade da força.
- A **duração** é quanto o som dura. O **envelope** (a entrada, a queda, o que fica e a saída) diz como o volume da nota anda no tempo.
- O **timbre** é a cor do som. Ele vem dos **harmônicos**: as vibrações de 2, 3, 4… vezes a nota, que soam junto com ela. A onda pura tem só um; a serra tem todos.
- O **ruído** não tem altura: são muitas frequências misturadas. Quase toda a bateria é ruído.

## Para experimentar

1. No exemplo da altura, troque `A2` por `A1`. Com 55 vibrações por segundo, o som fica tão grave que um alto-falante pequeno mal toca.
2. No exemplo das quatro formas de onda, troque `A3` por `A2` nas quatro linhas. Qual das ondas perde mais a cor no grave?
3. No exemplo dos harmônicos, apague a linha do `C#5`. O som final fica um pouco menos brilhante?
4. No exemplo das três notas, troque `inst nevoa pad` por `inst nevoa pad attack=2`. A entrada fica ainda mais lenta.

**No Ferret:** o [capítulo 9](09-os-instrumentos-e-o-timbre.md) volta ao timbre, instrumento por instrumento; o [capítulo 15](15-o-catalogo-de-timbres.md) mostra todos os timbres do Ferret, e o [capítulo 14](14-os-instrumentos-no-ferret.md), como mudar o envelope e o filtro de cada um.

**Próximo:** [2. As notas](02-as-notas.md).
