# 17. Nota por nota (`pattern`)

> **Parte 2 · O Ferret, tudo o que ele faz.** Este capítulo usa os graus da escala do [capítulo 4](04-as-escalas-e-o-tom.md), as figuras e a grade do [capítulo 6](06-o-ritmo.md) e a melodia do [capítulo 7](07-a-melodia.md). Ele vem depois do [capítulo 16](16-os-acordes-no-ferret.md) (*Os acordes*) e antes do [capítulo 18](18-os-geradores.md) (*Os geradores*).

Os geradores escrevem as notas a partir dos acordes. A melodia, a bateria e tudo o que você quer exato, você escreve **nota por nota**, num `pattern`.

Este capítulo mostra tudo o que um pattern entende: as notas, as pausas, as durações, a força, as notas que tocam às vezes, o rufo, a nota que se curva, a linha que segue o acorde, o `play` e as versões.

## Um pattern

```text
pattern tema step=1/8 oct=5
  sino : 3 - 2 1 2 - 3 . | 4 - 3 2 1 - - .
```

- **`pattern tema`** cria um bloco chamado `tema`. As linhas recuadas embaixo dele são os instrumentos: o nome, dois pontos e os **passos**, separados por espaço.
- **`step=1/8`** diz quanto dura cada passo: aqui, uma colcheia, meia batida.
- **`oct=5`** diz a oitava do grau 1.

O pattern sozinho não toca. Ele toca quando uma seção o chama com **`play`**, e **se repete até encher a seção**: um pattern de 4 compassos numa seção de 8 toca duas vezes.

```ferret
# Um pattern: a melodia do sino escrita nota por nota, sobre a harpa que tira as notas dos acordes
song tempo=100 key=C
inst sino  bell
inst harpa pluck vol=-4
chords roda : I IV V I
pattern tema step=1/8 oct=5
  sino : 3 - 2 1 2 - 3 . | 4 - 3 2 1 - - . | 5 - 4 3 2 - 3 4 | 3 - 2 - 1 - - .
section a bars=4 chords=roda
  harpa : arp up 1/8 oct=3
  play tema
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=NY7NasMwEITveooPeq3a_DhQDDr1lAdo7htbJCaOVl0phUAevthObrMzu7PfGz9XstQaLbUI1zhqPwi9UoakxNLZUIWkVchqs3in6NEiwlksC7-3SB1MkDLnhV4L0qn1sbii6USN16xhvVpxiffw7YZU6vKBYxzHZV7a8njrLvzpGHzjurNaXzDthZY9-wMH9u5JPNUKpcYc1p9faFfDzrH0tmzxbFizwbPlgwfNrCbP42dnh6eZvSlpeDyv_GvHldjVQRPCUayEhgUpTEiOJ3OLWOaWeWFsHeRR7jOhEzNJp4i4fw&nome=guia-17-nota-por-nota-1)


<!-- figura: roll titulo="O tema do sino por cima, e a harpa do arp embaixo" largura=620 -->
![O piano roll do tema: o sino desenha a melodia em cima, a harpa sobe em escada embaixo](img/17-tema.svg)

Uma música pode misturar os dois jeitos: a harpa vem de um gerador, o sino de um pattern, na mesma seção.

## O passo: `step=`

O `step=` é uma fração da semibreve, como no [capítulo 6](06-o-ritmo.md): `1/4` é a semínima, `1/8` a colcheia, `1/16` a semicolcheia, `1/2` a mínima, `1/1` o compasso inteiro de 4/4. Sem ele, o passo é `1/16`: dezesseis por compasso de 4/4, a grade da bateria. O passo precisa dividir o compasso: um `step=1/4` cabe três vezes num 3/4, mas um `step=1/2` não cabe, e o Ferret dá erro.

Cada linha pode ter o seu passo, escrito no fim dela:

```ferret
# O passo de cada linha: o bumbo em semínimas, a caixa em colcheias, o chimbal em semicolcheias
song tempo=96 key=C
inst bumbo   kick
inst caixa   snare vol=-4
inst chimbal hat   vol=-8
pattern batida
  bumbo   : x . x .  step=1/4
  caixa   : . . x . . . x .  step=1/8
  chimbal : x x x x x x x x x x x x x x x x
section a bars=4
  play batida
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=fY5NSgQxEIX3OcUDt9oiDDI2ZOUBPEMlXUwXnT9SUWYO5Sm8mMSOvXAhRW3e9_iq7vCGQqoZC8PTQgiSVpqR4d6jy-AI5fj1mSSS3oPgSa7UY5-DX1l6muFXiY7CqMvBjOZ0QeNYsn15xsY3-2okaRt6YBO_7cluBjRRZXzkYB9Ogwz7Sg3YydkUao1rgqMmCxkcxhlXTD8LbVzs0-PJ4LDPmAad_rTOvTUudce_Y5R9k5xAcFTV9hMl0O33HaqV0oVB5hs&nome=guia-17-nota-por-nota-2)


<!-- figura: grade compassos=1 passo=1/16 titulo="Um compasso: o bumbo em 4 passos, a caixa em 8, o chimbal em 16" -->
![A grade de um compasso: o bumbo no 1 e no 3, a caixa no 2 e no 4, o chimbal em todas as semicolcheias](img/17-grade-passos.svg)

As três linhas duram um compasso, cada uma com um número de passos. Escreva cada uma no passo que deixa ela mais fácil de ler.

## As notas

### Os graus

Um número é um **grau** da escala do tom (o `key=` do `song`). O `oct=` diz onde mora o 1 (sem ele, na oitava 4).

| passo | o que toca |
|---|---|
| `1` a `7` | o grau da escala. Em sol maior: sol, lá, si, dó, ré, mi, fá# |
| `8` `9` `10` | o 1, o 2 e o 3 uma oitava acima, e assim por diante |
| `4#` `7b` | o grau meio tom acima ou abaixo: o `#` e o `b` vêm **depois** do número |
| `5'` `5''` | uma ou duas oitavas acima |
| `5,` `7#,` | uma oitava abaixo (o `,` vem depois do `#`) |

<!-- figura: teclado notas="G4:1 A4:2 B4:3 C5:4 D5:5 E5:6 F#5:7 G5:8" de=G4 ate=G5 meios=sim titulo="key=G oct=4: os graus de 1 a 8 em sol maior" -->
![Os graus em sol maior: o 1 é o sol 4, o 7 é o fá sustenido, o 8 é o sol de cima](img/17-graus.svg)

O grau segue o tom. Troque `key=G` por `key=A`, e a mesma melodia toca um tom acima. Num tom menor, o 3 é a terça menor; com um modo (`mode=dorian`), o grau segue a escala do modo.

### Os nomes

Uma nota também se escreve pelo nome, com a oitava: `A4`, `C#5`, `Bb3`. O nome **não depende do tom**: o `A4` é sempre o lá 4.

```ferret
# Os graus em sol maior: a escala, o 4 com sustenido, uma nota uma oitava abaixo e outra acima, e um nome (D6)
song tempo=100 key=G
inst flauta lead vol=-3
inst bumbo  kick
pattern frase step=1/8 oct=5
  flauta : 1 2 3 - 5 - 3 . | 4# 5 6 5 3 - 1 . | D6 - 7 6 5 - 5, - | 1 - - - 1' - - .
  bumbo  : x . . . x . . . | x . . . x . . . | x . . . x . . . | x . x . X . . .
section a bars=4
  play frase
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jc9Ba8MwDIbhu3_FCz1sg6Rr1qYbhdwKO-66q5J6xTS2gu2UFvrjx1x6H0J84jlIaMFX4hhlTlhP0hEvTuMOwaZBRqlQNgzqSXPKNriDVsxeCJqlDOqynAXpxV0Ui845CjI4LxWW2RPUW5732xeTNBzJ1k_aNasVJ3vtPo0LKfMzypyF0cqBs45dvb57P_te4eSGk5kkZxsDP1GSJWU7dc3rBzrkrjU8VuxoeGNNTUvNmiU3NgtatrSFm0L7LTXvBWvaipobDXWp5qnE0vC4v-PCstQjb_-Wv_6-i0l2yE4DQi8xdRsD0yjX-0tGYpRwtIj5BQ&nome=guia-17-nota-por-nota-3)


- O `4#` é o dó sustenido, meio tom acima do dó de sol maior: uma nota de passagem até o 5.
- O `D6` é o ré 6: aqui, com `oct=5`, a mesma nota do `5`. O nome é bom para uma nota que você quer exata, que não muda quando o tom muda.
- O `5,` é o ré 5, uma oitava abaixo do `5`; o `1'` é o sol 6, uma oitava acima do `1`.

## A duração: o `-` e o `.`

O tamanho de uma nota é o número de passos dela:

| passo | o que faz |
|---|---|
| `-` | segura a nota de antes por mais um passo |
| `.` | pausa: um passo de silêncio |
| <code>&#124;</code> | a barra de compasso: não toca nada |

Com `step=1/8`, `5` é uma colcheia, `5 -` uma semínima, `5 - - -` uma mínima, e `5 - - - - - - -` o compasso inteiro. A nota soa até o próximo passo que não seja `-`: uma nota nova, ou uma pausa.

A barra `|` não toca nada, mas o Ferret conta os passos entre duas barras. Se um compasso tem passos a mais ou a menos, ele avisa onde:

<!-- aviso: e o 4/4 pede 8 -->
```ferret
# O aviso da barra: o segundo compasso tem só sete colcheias
song tempo=100 key=C
inst sino bell
pattern tema step=1/8 oct=5
  sino : 1 2 3 4 5 - - . | 5 4 3 2 1 - . | 1 - - - - - - .
section a bars=4
  play tema
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=NY9BSgNBFET3fYoHrhPTyQxIoFcewDP8dD5j46R_M78VAt7KI3gxmVGpVVEPquqBF-SjuHEVLrIscsZwnd7r1ch2a-JudL3h31-4diXbnF-1iAe3Oq1ZsxQPB970np5Dqd7xUo2LznNo0rsudcUE79pSfHzCck9j4Jc7EzlyYmBkx449n4wMnDgS_3zckn_tg2vuxSrbak9DgDbLfasJ6486KRJ-AA&nome=guia-17-nota-por-nota-4)


O aviso diz: `o compasso 2 de tema/sino tem 7 passos de 1/8, e o 4/4 pede 8. Tire ou junte notas.` Sem a barra, o Ferret só confere se a linha inteira fecha um número de compassos.

Um `-` no começo da linha não tem o que segurar, e também dá aviso: use `.` para esperar.

## Várias linhas

Cada linha do pattern é uma voz. Duas linhas do mesmo instrumento tocam juntas, e é assim que um pattern escreve acordes: uma linha por nota.

```ferret
# Três vozes no mesmo piano, uma linha cada: as linhas tocam juntas e viram os acordes I, IV, V e I
song tempo=72 key=C
inst piano piano
pattern coral step=1/2 oct=4
  piano : 5 5 | 6 6 | 5 4 | 3 -
  piano : 3 3 | 4 4 | 2 2 | 1 -
  piano : 1 1 | 1 1 | 7, 7, | 1 -
section a bars=4
  play coral
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=VY7NSgNBEITv8xQfeF2R_UsgsCdPe5fc280QVzPTy_QkENkn8jV8MUnGg0JRUP0VVD_wkr6_jIt-eiMqwVtQllmiVpyDcJrjmzDJQXaIlWhknSTwfo5ZDM9lThJQQyZNB2-MFeO-Yo9ndKbxSPZh0WHb8OGvw7Obo-UyU9wtkrNPkUmTnLDsl6F-atApD53jt7qjp2dlw4aVno6Vlsc_vKVlpbuThoaV-h-vqe-3m2-rm0rD_JRnjQivkqxMnuRa3nGSksSjR9wP&nome=guia-17-nota-por-nota-5)


As linhas podem ter tamanhos diferentes: o pattern dura o da linha mais longa, arredondado para compassos inteiros. Um cuidado: a linha mais curta **não se repete sozinha** dentro do pattern. Uma linha de 1 compasso num pattern de 4 toca no compasso 1 e espera o pattern inteiro voltar. Para uma batida de 1 compasso debaixo de uma melodia de 4, faça dois patterns e toque os dois: `play batida tema`.

Como isso quase sempre é sem querer, o Ferret avisa quando uma linha dura a metade do pattern ou menos. Se for de propósito (uma virada só no primeiro compasso), complete a linha com `.` até o fim: o aviso some e o som fica igual.

## As opções do pattern

As opções vão na linha do `pattern` (valem para todas as linhas) ou no fim de uma linha (valem só para ela). A da linha vence.

| opção | padrão | o que faz |
|---|---|---|
| `step=` | `1/16` | quanto dura cada passo |
| `oct=` | `4` | a oitava do grau 1. Em `key=Dm`, `oct=4` faz o 1 ser o ré 4 |
| `vel=` | `0.8` | a força das notas, de 0 a 1; ou uma faixa sorteada nota a nota: `vel=0.3..0.6` |
| `gate=` | `1` | quanto do que está escrito a nota soa: com `1`, até o próximo passo; com `0.5`, solta na metade |
| `swing=` `swing.step=` `loose=` | os do `song` | o balanço e o tempo solto só deste pattern ou desta linha (no [capítulo 13](13-a-musica.md)) |
| `bend=` | um quarto da nota | o tempo da [nota que se curva](#a-nota-que-se-curva-3b3) |
| `follow=chord` | (no tom) | os graus seguem o acorde: [a linha que segue o acorde](#a-linha-que-segue-o-acorde-followchord) |
| `ahead=` | (no compasso) | com `follow=chord`, troca de acorde um pouco antes do compasso: [o baixo que antecipa](#o-baixo-que-antecipa-ahead) |

### A força e o tamanho: `vel=` e `gate=`

Ouça a mesma frase três vezes: forte e ligada, depois fraca e curta, depois com a força que varia.

```ferret
# A força e o tamanho: a mesma frase forte e ligada (vel=0.9), fraca e curta (vel=0.35 gate=0.4) e com a força sorteada
song tempo=100 key=Am
inst piano piano
pattern forte step=1/8 oct=4 vel=0.9
  piano : 1 2 3 5 8 5 3 2
pattern curta step=1/8 oct=4 vel=0.35 gate=0.4
  piano : 1 2 3 5 8 5 3 2
pattern viva step=1/8 oct=4 vel=0.3..0.9
  piano : 1 2 3 5 8 5 3 2
section a bars=2
  play forte
section b bars=2
  play curta
section c bars=2
  play viva
arrange a b c
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jY9NasMwEIX3OsWDbBoorn9iSANa5CgTZeKKWJKRpoacKAfJxYJi15TQlm5m8817880Ke5xCvF0JjAAhR_4j7EBwnBzhFClx3hAGo7cdHQkvI_e6LN7Xr5mbHDWfURbQtOhIWJfFZp1ZcKCvKylX0ZFUCr6DsBuCrsoSZ77ovVPWJ8FgyYdpqoFEOPpZIQkPunrbIhjRG8weCnNkhwo1GrTYokWDeolPfj_Gv9n-o2i04289RfG3S2IjNngQDhSTrvNqT5fptYUenujDfKHmiWYdRTGS7zgXw6g7&nome=guia-17-nota-por-nota-6)


<!-- figura: roll largura=900 titulo="A mesma frase: forte e ligada, fraca e curta, e com a força sorteada (a nota mais clara é a mais fraca)" -->
![A mesma frase três vezes: as notas longas e escuras, depois curtas e claras, depois de tons diferentes](img/17-forca.svg)

- O `gate=0.4` deixa cada nota soar 40% do passo: as notas ficam soltas, picadas (o staccato).
- A faixa `vel=0.3..0.9` sorteia a força de cada nota. O sorteio sai do `seed=` do `song`: o mesmo arquivo toca sempre igual. Uma melodia rápida com todas as notas na mesma força soa como uma máquina; um pouco de faixa a deixa mais humana.

Na melodia, a força é a mesma para a linha toda (ou a faixa). Para uma nota mais forte, escreva-a numa linha com outro `vel=`, ou use a bateria, que tem o `X`.

## A bateria escrita

A bateria (o `kick`, o `snare`, o `hat` e os outros do [capítulo 15](15-o-catalogo-de-timbres.md)) só toca em pattern, e não aceita graus. Ela tem as letras dela:

| passo | o que faz |
|---|---|
| `x` | toca, com a força do `vel=` |
| `X` | toca forte (força 1). Na percussão do mundo (o surdo, a conga), o `X` é o outro toque: o aberto, o grave |
| `x3` `X2` | o rufo: três (ou duas) batidas iguais dentro do passo, de 1 a 16 |
| `x?` | toca metade das vezes |
| `x?0.3` | toca três vezes em dez |
| `x3?` | o rufo inteiro, às vezes (as três batidas juntas) |
| `.` `-` | espera; o `-` segura, como na melodia (no `riser`, o ruído que sobe, ele dá o tamanho) |

```ferret
# A bateria escrita: o X forte no 1, o rufo (x3) no fim, a caixa que entra às vezes (x?0.3) e o chimbal que falha (x?)
song tempo=92 key=C seed=4
inst bumbo   kick
inst caixa   snare vol=-4
inst chimbal hat   vol=-8
pattern batida
  bumbo   : X . . . . . x . x . . . . . . .
  caixa   : . . . . x . . . . . . x?0.3 x . x3 .
  chimbal : x x x? x x x x? x x x x? x x x x? x  vel=0.4..0.7
section a bars=4
  play batida
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=dU9RasMwDP33KR7sp4HOZEtga8CUsUv0V0mVxiSxM9sJ6U6zu-xiI3Mauo_xEBLSe3rSA95QUmCnCewrpwMVsDihti4wjMXTHhZurC12c5YsnVr3exAq0jPhY2SwCY7w_eUx8Sd77OZjKrMEDIuq0X1J3S-vpq6hZZoIb80FgfvBqsMzWr6qd3jms8qFNj6gHPvSAmh11cZOtAO8IceYbKceV-7NoqEAxMmrGCgEdmZ5Tp9JYNtY4AS5YV7jDgKbV_GHd6da_ovaLArWEwrMC44x_Vdg4k6lMpcylS_CcxW0NSCU5LzKBTB0dL1dTs6RuTBI_AA&nome=guia-17-nota-por-nota-7)


<!-- figura: grade compassos=2 passo=1/16 titulo="Dois compassos da batida: as batidas com ? mudam de um compasso para o outro" -->
![A grade de dois compassos: o bumbo, a caixa e o chimbal, com batidas que aparecem num compasso e somem no outro](img/17-grade-bateria.svg)

O `x?` sorteia de novo a cada volta do pattern, e por isso os compassos não ficam iguais. O sorteio sai do `seed=`: troque o `seed=4` por outro número, e as falhas mudam de lugar, mas o mesmo número dá sempre o mesmo som.

Duas linhas inteiras se escrevem sozinhas, no lugar dos passos: **`euclid 3 8`** (três batidas espalhadas por igual em oito passos) e **`rhythm samba`** (a parte do instrumento num ritmo com nome). O [capítulo 18](18-os-geradores.md#a-bateria-que-se-escreve-sozinha) mostra os dois.

### O `?` nas notas

O `?` vale também na melodia: `5?` toca metade das vezes, `5?0.7` sete vezes em dez.

```ferret
# As notas que tocam às vezes: o sino escreve oito gotas por compasso, e cada volta toca só algumas
song tempo=84 key=Dm seed=2
inst sino bell vol=-2
inst tapete pad vol=-8
chords noite : i VI III VII
pattern gotas step=1/8 oct=5
  sino : 1 5? 3 5? 8?0.7 5 3? 5?
section a bars=8 chords=noite
  tapete : chord hold
  play gotas
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=NY5NasNADEb3c4oPuu1fmpoaw2AK3fgC2Stj4ZiOR9ORYkhP0zv0CLlYsZ1utHiI7707vCuSGCm-zgyTQBOuP4qZv1kbCHRMAtZQeGbIaIJhfc9SEGTKpCr3YATqCbNEo3UFev0FxeE8kTqVNMB4yuLrV3zyxX9MUObev7gxqW2SI8e4LPiHGzXKbIxM_YZrF05S-iV4NEaDEYcOXdfh0HUukxmXdMtT4-x3TzUkmK8cNkWDHaoW--XU7fPjGyrsW1StUw42SgLhSEV9jU3lV5XDf0uzcZwk9g7IkS6b0FEplAYGuT8&nome=guia-17-nota-por-nota-8)


Um compasso escrito vira oito compassos diferentes. É um jeito de uma música de jogo repetir sem cansar.

## A nota que se curva: `3b>3`

Na guitarra, o músico puxa a corda e a nota sobe sem parar de soar: o **bend**. No Ferret, ele se escreve com `>` entre duas notas:

| passo | o que faz |
|---|---|
| `3b>3` | sai do `3b` e chega no `3` durante a própria nota |
| `5>6>5` | o caminho: sobe na primeira metade da nota e volta na segunda |
| `Eb4>E4` | o mesmo, com nomes |

```ferret
# O bend do blues: a terça menor sobe até a maior (3b>3), o 4 sobe um tom (4>5), o 5 sobe e volta (5>6>5)
song tempo=88 key=A swing=0.66 swing.step=1/8
inst guitarra steel decay=2.4
inst baixo bass vol=-4
chords blues : I7 IV7 I7 V7
pattern lick step=1/8 oct=4 bend=0.12
  guitarra : . . 3b>3 - 1 - . . | 4>5 - - - 3 1 . . | . . 3b>3 - 1 - 5 - | 5>6>5 - - - - - . .
section a bars=4 chords=blues
  baixo : root 1/4
  play lick
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=XVBBasMwELzrFQO9JFA7cSInwSBDjzn1lvvaXlwTW2skpW0g_yl9Rz5WbKUUig7SzswyM3rCKyq2DRpB1V_YFyAEdvcvwsBWHLxUDAr3bxAG6sRhsa3K7fIZAh3Zy4AgAxa6zGc4jzDjXfpAWOTlrsyXyottEXgYxRwOOPPVvMB_dLY163S3i8_UBx5NtjqozvqA9tIFco7gA3OPhmu6mk2qI1tR9ymoyPvJySRa1W_iGh-boMBxj-NpP12nvRopBHYWfVef8WsDqYPR8xeYdZptFP48C6RIMZVFggzJPN6gyxzJfLbIHtg_4SS4Ya79kCZxXXmuQycWhIqcNxoxsZkTKzwqFXAiAdlKK2Ds6TqHVlMq2zJI_QA&nome=guia-17-nota-por-nota-9)


<!-- figura: roll insts=guitarra titulo="A nota que se curva: o 3b>3 sobe meio tom, o 4>5 um tom, o 5>6>5 sobe e volta" largura=620 altura=12 -->
![A guitarra no piano roll: cada nota que se curva desenha uma rampa, do 3b ao 3, do 4 ao 5, e do 5 ao 6 e de volta](img/17-bend.svg)

- O `-` depois da curva segura a nota de chegada.
- **`bend=`** diz em quantos segundos a nota chega na outra, de `0.01` a `4`: `bend=0.12` é o bend rápido da guitarra; `bend=0.5`, um deslize lento. Sem ele, a curva leva um quarto da nota (um quarto de cada trecho, no `5>6>5`).
- A curva vai até duas oitavas longe da primeira nota.
- **Quem curva:** o `synth` e os nomes prontos dele (o `lead`, o `acid`, o `sub`…), o `fm` (o `keys`, o `organ`), o `pluck`, o `pad`, o `bass`, as cordas e os sopros da orquestra e as cordas beliscadas (a guitarra, o violão). O `bell`, a `harp`, o `timpani`, a `celesta`, o `glockenspiel` e os `chimes` não curvam: tocam a primeira nota, e o `--check` avisa.
- O `glide=` do timbre é outra coisa: ele escorrega da nota de antes até a nova. O `>` curva a própria nota.

O aviso de nota fora do tom olha onde a curva chega: o `3b>3` sai de fora do tom e chega no `3`, e não dá aviso.

## A linha que segue o acorde: `follow=chord`

Com **`follow=chord`**, os graus deixam de contar a partir do tom e passam a contar a partir do **acorde de cada compasso**:

- o `1` é a fundamental do acorde; o `3` e o `5`, a terça e a quinta dele (a terça menor no Am); o `7`, a sétima dele;
- o `2`, o `4` e o `6` são os da escala do tom, a partir da fundamental;
- o `1` fica perto do mi da oitava, como no `root`: com `oct=2`, entre o sol# 1 e o sol 2.

Uma linha de baixo escrita uma vez serve para todos os acordes:

```ferret
# follow=chord: a linha de baixo escrita uma vez (1 - - 5 8 - 5 3) segue o acorde de cada compasso
song tempo=104 key=C
inst baixo bass
inst piano piano vol=-4
chords roda : I vi IV V
pattern linha step=1/8 oct=2 follow=chord
  baixo : 1 - - 5 8 - 5 3
section a bars=4 chords=roda
  piano : chord 1/4
  play linha
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=XY-xasQwEER7fcVAmqQwFycOHAZVqe4Hrl9LG5-IrBVanZPL1wef1STNwA4M7-0DPiRG-bLuIsWPIMSQLgTPmCh8C1hdCZVwXQgr_-CxR4cObzje8_UJyvOVISAnxfO2dOQJTpZMqmJU0ozKSxbbPw_45Jt9NyFpbYSJVPc7B0rScpVou8HctRRFPGHECWvA6YyzyVQrl9RstXK2_eEIcdW-_HnJoGFG_DM3yq4GSSBMVNQO2GF2gxk0j3Fv0R-GrYt025mGSqE0M8j8Ag&nome=guia-17-nota-por-nota-10)


<!-- figura: roll insts=baixo titulo="A mesma linha em quatro acordes: o desenho fica, as notas mudam" largura=620 -->
![A linha de baixo nos quatro compassos: o mesmo desenho, mais alto ou mais baixo conforme o acorde](img/17-follow.svg)

No compasso do C, a linha toca C2 G2 C3 G2 E2; no do Am, A1 E2 A2 E2 C2, com a terça menor. O lá ficou abaixo do dó: o `1` mora entre o sol# 1 e o sol 2, então o baixo não pula de oitava de um acorde para o outro. A seção precisa de `chords=`: sem ela, o Ferret dá erro.

### O baixo que antecipa: `ahead=`

O baixo da salsa e o do jazz chegam no acorde **antes** dele: a última nota do compasso já é a do acorde seguinte. Com **`ahead=1/8`**, a nota que cai na última colcheia do compasso conta a partir do próximo acorde. No último compasso da seção, o próximo é o primeiro da seção seguinte.

```ferret
# ahead=1/4: o último tempo de cada compasso já toca o 1 do acorde seguinte (o tumbao do baixo da salsa)
song tempo=100 key=C
inst baixo bass
inst piano piano vol=-6
chords montuno : I IV V IV
pattern tumbao step=1/4 oct=2 follow=chord ahead=1/4
  baixo : 1 5 5 1
section a bars=4 chords=montuno
  piano : chord 1/4
  play tumbao
arrange a loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=RY-xTsQwEER7f8VINFAgLuiOIpIrqvxA-o1t7gyOx_I6wH0Ov0F7P4aOBNGstJrdeTM3kFMQb7uHfQ_i8p1anIkW5kL4ACde4DgXUSVeL19odAKigyfEsfoADccl5hZwS7RlnoRXcZL4SXiBSlK5M8p8XI1tt9vhLZzts4lZ23Y5ieq6lyiZ23xnsvdPxp1YvWJmbksmegwYRowYRlOktVDzH1lbKNc6oGv2ES9MiR_29_-_q8EG7dHhgAM6o8G1yAzBJFXtHivSbkiDLVC_ClhdSpLzRjZSq-RjgCCRxYr5AQ&nome=guia-17-nota-por-nota-11)

No compasso do C, o baixo toca C2 G2 G2 e, no quarto tempo, o F2: o fá do acorde seguinte, que chega um tempo antes. O `--at` mostra as notas de cada compasso. O `ahead=` é uma duração (`1/8`, `1/4`, `1/8.`) menor que o compasso, e só vale com `follow=chord`.

## O `play`

O `play` vai dentro da seção e toca um ou mais patterns ao mesmo tempo: `play batida tema`. As opções dele valem para todos os patterns da linha:

| opção | o que faz |
|---|---|
| `vel=` | multiplica a força de todas as notas: `vel=0.7` é um pouco mais fraco |
| `up=` | sobe todas as notas alguns graus na escala do tom: `up=2` é o tema uma terça acima, `up=-7` uma oitava abaixo. As notas com nome sobem junto; a bateria fica |
| `with=` | toca as notas num outro instrumento, no lugar do escrito no pattern (a bateria fica de fora). Com vírgula, em vários: `with=flauta,oboe` |

Com duas linhas `play` do mesmo pattern, a melodia sai dobrada, sem você copiar nada:

```ferret
# O play: o tema sozinho; depois dobrado uma terça acima (up=2); depois na flauta, uma oitava abaixo (with= e up=-7)
song tempo=96 key=G
inst sino   bell
inst flauta lead vol=-6
inst harpa  pluck vol=-6
chords roda : I IV V I
pattern tema step=1/8 oct=5
  sino : 1 - 2 3 5 - 3 . | 4 - 3 2 1 - - .
section a bars=4 chords=roda
  harpa : arp up 1/8 oct=3
  play tema
section b bars=4 chords=roda
  harpa : arp up 1/8 oct=3
  play tema
  play tema up=2 vel=0.7
section c bars=4 chords=roda
  harpa : arp up 1/8 oct=3
  play tema with=flauta up=-7
arrange a b c
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=pZFNTsMwEIX3PsWT2LQSCTT9gyCvUVfsup84prHqeizbKRRxHw7CxVCctmINu9HM6H3z3tzgBd7SqQYj6QMh8odxHT-h1Z5NRMtNoJbRHwhJh-8vAilzIEx6L6vpdc8RXi31iW7zKptERwI1ZN4ZkzeTOgmN3stiPRWR3W7AeZaPK-z1ST4L42JCNI4BNNrasTFqwmpqcWQri9XY7yh4Arzt1f4yUB2HNiJwS6ixwWaLLTbCU0o6uLO9pL2c3T2AVZJLgZFYY4YCFeZYosAcJT6xyFWVJwVKEbVKhh0IDYUoFxhxcsAJnA-qQcGj97gg5gI530y_ajT_0PhVD3FWOGor78v1VVz9XRz5T-fM868EhUBupwfbUOIH&nome=guia-17-nota-por-nota-12)


O `up=` sobe pela escala, e não por meios tons: em sol maior, o `up=2` põe o si em cima do sol e o dó em cima do lá, sempre dentro do tom. Por isso a voz dobrada soa bem. O [capítulo 20](20-a-orquestra.md) usa o `with=` para dobrar a melodia na orquestra.

## As versões: `pattern tema:b`

Quando você não sabe qual de duas melodias é melhor, escreva as duas. O **`pattern tema:b`** é a versão b do `pattern tema` (que é a versão a), e o **`choose`** diz qual toca:

```ferret
# As versões: duas melodias para o mesmo lugar. O choose escolhe a do play tema; a seção b toca sempre a b
song tempo=96 key=Am
inst sino  bell
inst harpa pluck vol=-4
chords roda : i VI III VII
pattern tema step=1/8 oct=5
  sino : 5 - 4 3 1 - - . | 6 - 5 4 3 - - .
pattern tema:b step=1/8 oct=5
  sino : 5 - 6 5 3 - - . | 4 - 3 2 1 - - .
choose tema a b use=a
section a bars=4 chords=roda
  harpa : arp up 1/8
  play tema
section b bars=4 chords=roda
  harpa : arp up 1/8
  play tema:b
arrange a b
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=nVExboNAEOzvFSOlxpZjsByiK1xSpXO_wAqQD_Z0e1iy5N-kyAvyAn8sAuxEaVKknNHOaGb2CQfFmYPePllz1CMpenZSd6TwFAiCnrUXuLGhsMIbqlZEGayVuJZBqAXe0QWRe3oFQfn2cXsXlIhSTbD3YborjcrQTGde7MsOJ77YQ2-6QSO0GwQo2bkFtxQ8wbuxOuEsziapqVoJtSJITcjR4VigKAoci8J4ipHDMCeARvZ2s95Dqmgzg8U7R4YEKbbYIEGCFa7YIUE2czPzyyYv_zTaIXvIcEWKBFs8P6zNfaI5DqHEqGzJKFexk2FiKKhNsTSyUyODe-UcFDxGj816b_Az7Le6_I86Lw2FQEOz_OEL&nome=guia-17-nota-por-nota-13)


- O `choose tema a b` lista as versões, e o `use=` escolhe a que toca. Sem o `use=`, toca a primeira da lista.
- O `play tema` toca a versão escolhida; o `play tema:b` toca sempre a b.
- O nome da versão é o do pattern, dois-pontos e uma letra ou um número: `tema:b`, `tema:2`. Para deixar claro, a primeira também pode ser `pattern tema:a`.
- Uma versão que não está em nenhum `choose` não toca, e dá aviso.

Troque `use=a` por `use=b` e ouça de novo: só a seção `a` muda. É o jeito de você e o Claude compararem ideias no próprio arquivo, e o [capítulo 23](23-a-conversa-no-arquivo.md) mostra a conversa inteira.

## Para conferir: o que o pattern tocou

O `--at` mostra cada linha que toca num compasso, com as notas que saíram dela. Num pattern, diz também qual `play` o tocou:

```text
$ ferret blues.ferret --at 1
compasso 1 de 4 · seção a · acorde A7 · de 0:00,0 a 0:02,7
volume ali: -16,5 LUFS; cada um sozinho: guitarra -17, baixo -19

as linhas que tocam aqui:
  linha 7: guitarra : . . 3b>3 - 1 - . . | 4>5 - - - 3 1 . . | . . 3b>3 - 1 - 5 - | 5>6>5 - - - - - . .   (pattern lick, tocado pela linha 10)
    2 notas: C5>C#5 A4
  linha 9: baixo : root 1/4
    4 notas: A1 A1 A1 A1
```

A nota que se curva aparece com o caminho (`C5>C#5`).

Na página, no **Estúdio**, um clique numa nota de um pattern abre o **editor de notas**: o piano roll para a melodia (clique põe uma nota, arrastar muda, o botão direito apaga) e a grade para a bateria (cada clique troca `.` → `x` → `X`). Cada gesto muda o texto do pattern, e o <kbd>Ctrl</kbd>+<kbd>Z</kbd> desfaz.

## Em resumo

| escrita | o que é |
|---|---|
| `pattern nome step=1/8 oct=5` | o bloco, com o passo e a oitava do 1 |
| `1` a `7`, `8`… | os graus do tom |
| `4#` `7b` `5'` `5,` | meio tom acima e abaixo, uma oitava acima e abaixo |
| `A4` `C#5` `Bb3` | a nota pelo nome |
| `-` `.` <code>&#124;</code> | segura, pausa, a barra de compasso |
| `x` `X` `x3` | a bateria: toca, forte, o rufo |
| `x?` `5?` `x?0.3` | toca às vezes |
| `3b>3` `5>6>5` `bend=` | a nota que se curva |
| `vel=` `gate=` | a força e o tamanho da nota |
| `follow=chord` | os graus seguem o acorde |
| `play a b vel= up= with=` | toca os patterns na seção |
| `pattern tema:b` + `choose tema a b use=b` | as versões |

## Para experimentar

1. No primeiro exemplo, troque o `step=1/8` por `step=1/16`. A melodia toca duas vezes mais rápido, e a barra avisa: cada compasso agora tem só meio compasso de passos.
2. Na bateria escrita, troque o `seed=4` por `seed=5`. As falhas do chimbal mudam de lugar.
3. No exemplo do `follow=chord`, troque a lista por `chords roda : i iv V i` e o `key=C` por `key=Am`. A mesma linha de baixo serve.
4. No exemplo das versões, escreva uma `pattern tema:c` sua, ponha o `c` no `choose` e escolha ela com o `use=`.

**Próximo:** [18. Os geradores](18-os-geradores.md).
