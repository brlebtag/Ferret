# 6. O ritmo

> **Parte 1 · A música, do zero.** Este capítulo vem depois de [5. Os acordes](05-os-acordes.md). Ele não depende dos anteriores: o ritmo é a parte da música que não tem altura. O [capítulo 7](07-a-melodia.md) junta o ritmo com as notas, e faz a melodia.

As notas dizem **o quê** soa. O ritmo diz **quando**. Uma música pode ter só um acorde do começo ao fim e continuar viva, se o ritmo for bom. O contrário quase nunca dá certo.

Este capítulo explica a batida que o corpo sente, como ela se agrupa em compassos, quanto dura cada nota e o que faz um ritmo balançar.

## O pulso

Ouça. O bumbo bate sempre igual, como um relógio. Na primeira metade, devagar. Na segunda, duas vezes mais rápido.

```ferret
# O pulso: o bumbo marca as batidas, primeiro a 60 por minuto (uma por segundo), depois a 120 (duas por segundo)
song tempo=60 key=C
inst bumbo kick
inst piano piano vol=-6
chords c : I IV I V
pattern pulso step=1/4
  bumbo : x x x x
section devagar bars=2 chords=c
  piano : chord hold
  play pulso
section depressa bars=4 chords=c tempo=120
  piano : chord hold
  play pulso
arrange devagar depressa
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jY8xa8MwEIV3_YoHXVJIqW2CB4OmTp66ZT9LwhGxdEInhebfl1ZuaLdycPAex_fuPeEdqW7CExhLDQsjUDYEEixUvCU5ImUfnM8MwtghcUbwsRbGoQb61uLWGi0_H2FdYi8g9EOHg60kfw6UcFxRXEisxw5Xd9dvykcpe_jVm2vTyVPkfd940y-jMhfOVmAwYcZ8xoyzSlSKy7GVgBSXdP96Uth5Ez7aKHGmeI6w7kYrZSyURQ9oTG0U9qypWbjwZr_Mje4N_ouQshOhhjg9EHutfuj-AaOcKa7u8c4PVH0C&nome=guia-06-o-ritmo-1)

Essa batida que se repete, sempre à mesma distância, é o **pulso** (em inglês, o *beat*). É ela que você acompanha batendo o pé. Quase toda música tem um pulso, mesmo quando nenhum instrumento toca exatamente nele.

A velocidade do pulso é o **andamento**. Ele se mede em **batidas por minuto** (o **BPM**, de *beats per minute*): 60 BPM é uma batida por segundo, 120 BPM são duas. No exemplo, o piano troca de acorde a cada quatro batidas, e por isso troca duas vezes mais rápido na segunda metade.

Alguns andamentos e onde eles aparecem:

| andamento | como soa | onde aparece |
|---|---|---|
| 60 a 75 | lento, calmo | a balada, a canção de ninar, a tela de menu |
| 80 a 95 | caminhando | o lo-fi, o hip-hop, a vila do jogo |
| 100 a 120 | animado | o pop, o rock, a música de exploração |
| 120 a 130 | de dançar | o house, o techno, a música de pista |
| 140 a 180 | correndo | o trance, o drum and bass, a luta, a fuga |

Na partitura clássica, o andamento tem nomes em italiano: *largo* e *adagio* (lento), *andante* (no passo de quem anda), *moderato*, *allegro* (alegre, rápido) e *presto* (muito rápido).

## O compasso

Bata o pé no pulso de uma música e conte. Logo você percebe que as batidas não são todas iguais: umas pesam mais que as outras, e o peso volta sempre depois do mesmo número de batidas. Ouça: o bumbo forte marca a primeira de cada grupo.

```ferret
# O compasso: as batidas em grupos de quatro (um-dois-três-quatro) e depois de três (um-dois-três, a valsa)
song tempo=100 key=C
inst bumbo   kick
inst chimbal hat vol=-6
inst piano   piano vol=-4
chords c : I IV V I
pattern quatro step=1/4
  bumbo   : X . . .
  chimbal : . x x x
pattern tres step=1/4
  bumbo   : X . .
  chimbal : . x x
section quatro bars=4 chords=c
  piano : chord 1/4
  play quatro
section valsa bars=4 chords=c meter=3/4
  piano : chord 1/4
  play tres
arrange quatro valsa
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=fVG9TsMwEN79FJ_EQiVSWhExRPLElImtYr04VmIljo3vUtFX4jV4MZSYZigC3WDpu-9P5zu8wgQfiTlUIEZD4lpiWI8uzTEwWov3mSQF3M--aIPjQtLXJxcZ3cGitTG4lblubogPIJxpZNopDlMHsT4GfTwcMNiLflFuYkEz-yYAGJwZMmJ65xsa0ZPgHEZdPGc8OpoWZn7XTalMH1LLMKhQoz7hhFpFErFpurZnsVEfH0uFLazCG_bLKGxxFfb4WGbTS7L8j_q3VrE14sKW3FBiXSJ31EZdu1cZQraNI11-FJvBerZbPbwVm_RTVv3ltLRWlBJN3faBq536Bg&nome=guia-06-o-ritmo-2)

Cada grupo de batidas é um **compasso**. A primeira batida do compasso é o **tempo forte** (o "um"); as outras são os tempos fracos. Na primeira metade, você conta *um*-dois-três-quatro; na segunda, *um*-dois-três.

O compasso se escreve com dois números, um em cima do outro (aqui, com uma barra):

- o **de cima** diz quantos tempos cabem no compasso;
- o **de baixo** diz qual figura vale um tempo: `4` é a semínima, `8` é a colcheia (as figuras vêm logo abaixo, em [As figuras](#as-figuras)).

| compasso | conta | onde aparece |
|---|---|---|
| **4/4** | *um*-dois-três-quatro | quase tudo: o pop, o rock, a música eletrônica. Tão comum que muita gente o chama só de "o quaternário" |
| **3/4** | *um*-dois-três | a valsa, a canção de ninar, a música de caixinha |
| **2/4** | *um*-dois | a marcha, o samba, o frevo |
| **6/8** | *um*-dois-três-*quatro*-cinco-seis | a balada que balança, a tarantela, a música irlandesa |

### Seis colcheias, dois jeitos

O 3/4 e o 6/8 têm o mesmo tamanho: seis colcheias. A diferença é **como elas se agrupam**. Ouça o mesmo chimbal, com seis batidas por compasso, e o bumbo e o piano marcando os grupos:

```ferret
# Seis colcheias, dois jeitos: no 3/4 em três grupos de dois; no 6/8 em dois grupos de três. Depois, o 7/8, que manca
song tempo=100 key=C
inst bumbo   kick
inst chimbal hat vol=-6
inst piano   piano vol=-4
chords c : I IV V I
pattern tres step=1/8
  bumbo   : X . x . x .
  chimbal : x x x x x x
pattern seis step=1/8
  bumbo   : X . . x . .
  chimbal : x x x x x x
pattern sete step=1/8
  bumbo   : X . x . x . .
  chimbal : x x x x x x x
section valsa bars=4 chords=c meter=3/4
  piano : chord 1/4
  play tres
section seis bars=4 chords=c meter=6/8 beats=3+3
  piano : chord x . . x . .
  play seis
section sete bars=4 chords=c meter=7/8 beats=2+2+3
  piano : chord x . x . x . .
  play sete
arrange valsa seis sete
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jZFBTsMwEEX3PsWXWLY0bROVKsgr2HSNVLF13FFjmtjB41bplbgGF0OJIQWVCGRZlv4fv_Ef3-CJDEO7SpdkFE-xc4bxQiY4zmEd0iQD1Qj-_Y2x98fGMXbUl913_ipZd35_7WL35TM8UuMMT-Fwl6yneD0SamW1EuzsHoHqxsnFfI4DneWDMJYDimNdOAAHow9R0aWpC1WhVAEnV8nbVdQbo2xXGc_eyYQund8xNHJssNlii41oVAjkLYInBgdq5CJZCwytcjxjhjZugaFhjvayBgp3AxulRM5_KIH-fMs4B61g0sE4i5OqWKFQnmWGGF9q1BTIyzTJxNeA8mhiEbVKnfuBDJw-1--Y7o8LUoFlOkmvgO2P2D24Y30DBxoB3w3g5WQ5gm6v4YGE8l7ZPX2mj3_S6R8&nome=guia-06-o-ritmo-3)

- No **3/4**, as seis colcheias vão de duas em duas: **um**-e-**dois**-e-**três**-e. São três tempos.
- No **6/8**, vão de três em três: **um**-dois-três-**quatro**-cinco-seis. São dois tempos, cada um dividido em três. É isso que dá ao 6/8 o balanço de barco, de roda.

A terceira parte do exemplo está em **7/8**: sete colcheias, em grupos de 2 + 2 + 3. O último grupo é mais comprido, e o compasso parece "mancar", sempre do mesmo jeito. Os compassos assim, de grupos desiguais, se chamam **compassos ímpares** (ou irregulares). São comuns na música dos Bálcãs, da Grécia e da Turquia, e no rock progressivo. O 5/4 (3 + 2) e o 7/8 (2 + 2 + 3, ou 3 + 2 + 2) são os mais usados.

## As figuras

Dentro do compasso, cada nota tem uma **duração**. Ouça a mesma nota, cinco compassos seguidos. O bumbo marca as quatro batidas; o piano, a cada compasso, divide o compasso em duas vezes mais notas.

```ferret
# As figuras: a mesma nota em semibreve, mínima, semínima, colcheia e semicolcheia, um compasso de cada
song tempo=80 key=C
inst piano piano
inst bumbo kick vol=-8
pattern pulso step=1/4
  bumbo : x x x x
pattern semibreve step=1/1 gate=0.9
  piano : 5
pattern minima step=1/2 gate=0.9
  piano : 5 5
pattern seminima step=1/4 gate=0.9
  piano : 5 5 5 5
pattern colcheia step=1/8 gate=0.9
  piano : 5 5 5 5 5 5 5 5
pattern semicolcheia step=1/16 gate=0.9
  piano : 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5
section a bars=1
  play pulso semibreve
section b bars=1
  play pulso minima
section c bars=1
  play pulso seminima
section d bars=1
  play pulso colcheia
section e bars=1
  play pulso semicolcheia
arrange a b c d e
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jZBRSsQwGITfc4oBX6tuZZVa6MPiSf6mvzW0SUqSLu6hPIUXk9omdNlWJBCSn28mmbnDyeNdtaMjX4Kg2WuCsYHAGp61qh2fOYP-_jJKUzbN4lHaXn6wIvAvGa8ZRg1p9UDeWzQMSQ0Jb02LwHqwVXFAx5fqTSjjAwZFxs77PKhHXVt0SnY42766L8RAIbAzGMbeW_jAQ5U_HgUWtMTnvBKYPh7hHC0Frg4PrwLLiyWeE6_VlCjCT5vwCp_s14LjjuBKlNpaRMUfohvxut-U6eUfDjeOnmVQ1oBQk_NVPkl7usRuY3GJqze5OX-C5K7ZFdZsYjFXwnjXLaHkHJmWpxSQaMDiBw&nome=guia-06-o-ritmo-4)

<!-- figura: roll insts=piano faixa=E4..A4 altura=14 titulo="Semibreve, mínima, semínima, colcheia e semicolcheia: cada uma vale metade da anterior" -->
![As cinco figuras no piano roll: uma nota no primeiro compasso, duas no segundo, quatro, oito e dezesseis](img/06-figuras.svg)

Cada duração tem um nome, a **figura**. E cada figura vale **a metade** da anterior:

| figura | fração | no 4/4 | conta |
|---|---|---|---|
| **semibreve** | `1/1` | o compasso inteiro: 4 tempos | uma por compasso |
| **mínima** | `1/2` | 2 tempos | duas por compasso |
| **semínima** | `1/4` | 1 tempo: a batida | quatro por compasso |
| **colcheia** | `1/8` | meio tempo | oito por compasso |
| **semicolcheia** | `1/16` | um quarto de tempo | dezesseis por compasso |

A fração diz quanto a figura vale da semibreve, a nota inteira: a semínima é `1/4` (um quarto da semibreve), a colcheia é `1/8`. É assim que o Ferret escreve as durações, e é por isso que o de baixo do compasso é um `4` (a semínima) ou um `8` (a colcheia).

O silêncio também tem duração. Cada figura tem a sua **pausa**, do mesmo tamanho: a pausa de semínima, a pausa de colcheia. No Ferret, a pausa é o `.`, e ela dura um passo.

### O ponto

Um **ponto** depois da figura aumenta **a metade** dela. A semínima pontuada vale uma semínima e meia: três colcheias. Ouça a diferença: primeiro, notas de uma semínima; depois, a semínima pontuada seguida de uma colcheia, o par "lon-go, cur-to".

```ferret
# O ponto: primeiro, semínimas retas; depois, a semínima pontuada (três colcheias) e a colcheia, o "lon-go, cur-to"
song tempo=90 key=C
inst piano piano
inst bumbo kick vol=-8
pattern pulso step=1/4
  bumbo : x x x x
pattern retas step=1/8
  piano : 1 - 2 - 3 - 4 - | 5 - 4 - 3 - 2 -
pattern pontuadas step=1/8
  piano : 1 - - 2 3 - - 4 | 5 - - 4 3 - - 2
section a bars=2
  play pulso retas
section b bars=2
  play pulso pontuadas
arrange a b a b
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=dZBfSsQwEMbfc4qP3ReFhnXbCmulTx7AM0y7oYa2mZBJxQVPJHiKvZi0jd0XJSSZzPzmz5c9XuHZRa7ggx2NDZxBzHj9dnYkQTCR5Bln49lKBrrFlrSJzoS7GK5fgpaH9s1YknsY0PbMwNgN7HTHGdop6Mg7Jew6RDN6rp8e0JtL_aKskwhvyfF6ro5mGhtGb9se7zzU-qQ8xWiCg58GYUg0vj4eSoWEVvhY1wYuGn7Bk0JqUuEIjRwaBTRKaHziMVnFGrn1Slr_LTPjxXKXqcxsrZ5ciWmjZQdCQ0HqfE4e6JIkLPNtTPMnsw2gKARy3fzDzbzVDw&nome=guia-06-o-ritmo-5)

Na partitura, o ponto se escreve mesmo como um ponto, ao lado da nota. Em texto, ele vem depois da fração: `1/4.` é a semínima pontuada (3/8 do compasso) e `1/8.` é a colcheia pontuada (3/16). No exemplo, a pontuada é escrita como três colcheias ligadas: a nota e dois `-`, que seguram. O Ferret também entende o ponto direto, num passo ou num gerador: `chord 1/4.` toca o acorde a cada semínima pontuada.

| figura | vale | em colcheias |
|---|---|---|
| mínima pontuada (`1/2.`) | 3 tempos | 6 |
| semínima pontuada (`1/4.`) | 1 tempo e meio | 3 |
| colcheia pontuada (`1/8.`) | três quartos de tempo | 1 e meia |

### A tercina

As figuras sempre dividem em dois: a semínima em duas colcheias, a colcheia em duas semicolcheias. Às vezes, a música quer dividir em **três**. Ouça: primeiro, duas notas por batida; depois, três.

```ferret
# A tercina: primeiro duas colcheias por batida, depois três notas no lugar de duas, as tercinas de colcheia
song tempo=80 key=C
inst piano piano
inst bumbo kick vol=-8
chords c : I V
pattern pulso step=1/4
  bumbo : x x x x
pattern duas step=1/8
  piano : 1 3 5 3 1 3 5 3
pattern tres step=1/12
  piano : 1 3 5 1 3 5 1 3 5 1 3 5
section a bars=2 chords=c
  play pulso duas
section b bars=2 chords=c
  play pulso tres
arrange a b
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=fY9NasQwDIX3PsWDbqe0mWkhBLIoXfUC3SuOyJhkLCM5pXOlXqMXK578bAaK4AnE956fH_CGzOpDpAZJw4WDCvqZDF4mf-ZAhiSKjnLo6YCekwRD1t8fQ5RMRTHNAyl6vjkPINtCrRy3JGcSB2S-JGnrZ4x8bd9diJaRAkVZdDl086UTjMGP-JKpfaydP4v2Bo8GH_h0iXJmjUjzZALLnNrq6cVhdTb4XmYHb39audphfbJBhRNecdr2zmflna-Od4Y7dcY-B4kgdKTWHrE0bn3xTnRdq5YeO9v9z5YOjlQpDlxy3R8&nome=guia-06-o-ritmo-6)

Três notas iguais no lugar de duas se chamam **tercina** (ou quiáltera). A **tercina de colcheia** põe três notas numa batida: cada uma vale um terço da semínima, `1/12` da semibreve. Em texto, ela costuma ganhar um `t`: `1/8t` é a colcheia de tercina. No exemplo, ela é escrita pela conta, com o passo `1/12`; `step=1/8t` dá o mesmo. A tercina de semínima (`1/4t`, ou `1/6`) põe três notas em duas batidas.

A tercina soa redonda, rolando. Ela é a base do 6/8, do blues lento e, como você vai ouvir em [O swing](#o-swing), do balanço do jazz.

## A grade de 16

Num compasso de 4/4 cabem **16 semicolcheias**. A música de hoje (o pop, o rock, a eletrônica, o hip-hop) é quase toda pensada nessa grade de 16 casas, e a bateria é o melhor lugar para vê-la. Ouça a batida mais comum que existe:

```ferret
# A batida do rock: o bumbo no 1 e no 3, a caixa no 2 e no 4, o chimbal em colcheias
song tempo=110 key=C
inst bumbo   kick
inst caixa   snare
inst chimbal hat vol=-6
inst baixo   bass
chords c : I vi IV V
pattern rock step=1/16
  bumbo   : x . . . . . . . x . x . . . . .
  caixa   : . . . . x . . . . . . . x . . .
  chimbal : x . x . x . x . x . x . x . x .
section a bars=4 chords=c
  baixo : root 1/8
  play rock
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=dU_RasMwDHzXVxzstVvnrZRh8EPZU3-g77JjGpPECrZb0r8vSUyggyGE0KE73b3hBMslNIxGkMR1GgJ7G6wgChT8PL53YDgOE8_b1woedhC4NgyWe_gBTnrX-sCZssQrih9GMUp9ovMP80sh5lKFgS64bkVWVSBHTr5CVbPlgrv05v1YyRymmWw5Z3KtpCbDQeOMe8D5gguNXIpPccmBXPxo1F4dCdtfjQkfLzXVrkXYHOmXm7-celut6k3nn6bsXQkSwbCcsjlgDWDc7G4JppFECtT-h4Cx58cSgzgljlcPpic&nome=guia-06-o-ritmo-7)

<!-- figura: grade insts=bumbo,caixa,chimbal compassos=1 passo=1/16 titulo="A batida do rock na grade de 16: o bumbo no 1 e no 3, a caixa no 2 e no 4" -->
![A batida do rock na grade de 16 casas](img/06-grade-rock.svg)

Cada coluna é uma semicolcheia, e as colunas mais escuras são as batidas. Em cima, a contagem: o músico conta as semicolcheias "**um**-e-&-a, **dois**-e-&-a…" (do inglês *one-e-and-a*). O **&** fica no meio da batida: é o **contratempo**, onde o pé sobe.

Leia a imagem:

- o **bumbo** (o grave) toca no 1 e no 3, e mais uma vez no & do 3, para empurrar;
- a **caixa** (o estalo) toca no 2 e no 4. Esse estalo no tempo fraco é o que faz a cabeça balançar: o **backbeat**;
- o **chimbal** (o tique-tique) toca as oito colcheias e enche o espaço.

Mude só onde o bumbo bate, e o estilo muda inteiro. Esta é a batida da música de pista:

```ferret
# A batida da pista (o four on the floor): o bumbo em toda batida, as palmas no 2 e no 4, o chimbal no contratempo
song tempo=124 key=Am
inst bumbo   kick
inst palmas  clap
inst chimbal hat decay=0.12 vol=-6
inst baixo   bass
chords c : i i VI VII
pattern pista step=1/16
  bumbo   : x . . . x . . . x . . . x . . .
  palmas  : . . . . x . . . . . . . x . . .
  chimbal : . . x . . . x . . . x . . . x .
section a bars=4 chords=c
  baixo : root x . x . x . x . x . x . x . x .
  play pista
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=fVDBasMwDL37Kx7sskGXLSH0EPChx_xA74rjNqaJZWy1NH8_nKTdYawY8yRZenrPbzigI3E9oScEl4TwzjjxNYI9ZLA4jczxowGju04dw04Q7mkb24ESAo0TJXhGBZuh3oFhBjd1NObcsJdIYqfAKrE_Ywl1WdW42FkfJuV8km0BcHHmslY2ZpiRwlp5sA4k6K2hWX8XZYUbj_pzv9GQu2eajlJSZuDYJxg0cHA4tji2rQokYqPfHCexQZdf5V7hqaHBHcVy_kGFp7pme_ntKf70PnQ3rzgzqmSNOPbIXxyTrrFa0CarW6w1iMyyDL24WeBI8-pRUYzkzxakfgA&nome=guia-06-o-ritmo-8)

<!-- figura: grade insts=bumbo,palmas,chimbal compassos=1 passo=1/16 titulo="A batida da pista: o bumbo em todas as batidas, o chimbal sempre no &" -->
![A batida da pista na grade de 16 casas](img/06-grade-pista.svg)

O bumbo bate nos quatro tempos (o *four on the floor*, "os quatro no chão"), e o chimbal só no **&**, entre um bumbo e outro. Tum-tss-tum-tss: o contratempo é o que faz dançar.

## A síncope

Ouça o piano. Na primeira metade, ele toca em cima das batidas. Na segunda, toca **entre** elas.

```ferret
# A síncope: o piano primeiro nas batidas; depois em 3 + 3 + 2, caindo entre as batidas
song tempo=96 key=C
inst bumbo kick vol=-6
inst piano piano
inst baixo bass vol=-3
chords c : I vi IV V
pattern pulso step=1/4
  bumbo : x x x x
section reto bars=4 chords=c
  piano : chord 1/4
  baixo : root 1/4
  play pulso
section sincopado bars=4 chords=c
  piano : chord x . . x . . x .
  baixo : root x . . x . . x .
  play pulso
arrange reto sincopado
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=hZBBasMwEEX3OsWHLtumtAmBOmhRusoFsh_LQzo41giNEpxD9RS9WHFkktIuitAsvj7vDbrDG-zrMwZN3ECRhKIiZRlYsiKSoaUiHdkGHScVAw9Y4v5yXx4QSGKn4Fgy49Z2pnGPwkNS_7pGz2f_7iRaQXscWkUvocdJD_5xXeNZPM25RzIqWjKrvaULH5o7Q0CDLU6C7Q47l6gUzhHpeDCFFU7--WnlMHsajPU441BEIzKXCZvNr1CJPjjM_qZGmBGXFRpk1TJH6UDn6roCTabfo-5_6ogFFrf52_D3-YeNcqa457r-Vem-AQ&nome=guia-06-o-ritmo-9)

<!-- figura: grade insts=bumbo,piano compassos=1 de=5 passo=1/8 titulo="A síncope: o piano em 3 + 3 + 2" -->
![O piano em 3 + 3 + 2, contra o bumbo nas batidas](img/06-grade-sincope.svg)

Na segunda metade, o segundo acorde não cai numa batida: ele chega no **&** do 2, um pouco antes do tempo 3, e segura por cima dele. O ouvido esperava um acorde no 3, e ele veio antes. Essa surpresa é a **síncope**: a nota que começa num lugar fraco e passa por cima de um lugar forte.

A síncope dá vontade de mexer o corpo. Ela é o coração do samba, do funk, do reggaeton e de quase toda a música popular das Américas. Este ritmo, 3 + 3 + 2 colcheias, tem nome: é o **tresillo**, que veio da África para Cuba e daí para o mundo.

Uma síncope só funciona se o pulso continua firme. Repare que o bumbo não mudou: ele segura as batidas, e o piano brinca em volta delas.

## O swing

Ouça o mesmo trecho duas vezes. Na segunda, as colcheias deixam de ser iguais.

```ferret
# O swing: as mesmas colcheias, primeiro retas, depois balançadas, com a primeira de cada par mais longa
song tempo=110 key=C
inst piano   piano
inst baixo   bass vol=-3
inst chimbal hat vol=-8
chords c : ii7 V7 Imaj7 vi7
pattern reto step=1/8
  chimbal : x x x x x x x x
pattern balanco step=1/8 swing=0.66
  chimbal : x x x x x x x x
section reto bars=4 chords=c
  piano : arp up 1/8
  baixo : walk 1/4
  play reto
section balanco bars=4 chords=c
  piano : arp up 1/8 swing=0.66
  baixo : walk 1/4
  play balanco
arrange reto balanco
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jZC9TgMxEIR7P8VItEByIspFJ7mioqKj3_NZd0v8J6_JzxPxILwYujgJSgFCLiyPdz7P-A6vkD2HsQMJvBVPAhOdmSyT3CNl9pZzRLZlPg82RRb05Ch8fdIwayZ60GWSMFgYGgiJMjyxwMUwkpIYRhTrU9RNs8TWHvWz4iAFiSlEoO5V6okPs9STCHbR6YenemEm9j05TFSqvlFminkQGHRgbvHW4sXTe4sdtypRKTaHOX2EFJt0s9goXDEdDrfr6jg1ND-m-kt6-bhe_-kXawrH84s9ZdEr1ITaqHNHdKCc8JFQ09S2HfbktmgWq3nO0fHEuAIvgf7DvA37G_5MVJQzhdFeIlfxGw&nome=guia-06-o-ritmo-10)

<!-- figura: roll insts=piano de=4 compassos=2 titulo="Reto e com swing: no compasso 5, cada par de colcheias vira longa e curta" -->
![O mesmo arpejo, reto no compasso 4 e com swing no compasso 5](img/06-swing.svg)

Na primeira metade, cada batida se divide em duas colcheias iguais: meio e meio. Na segunda, a primeira colcheia de cada par fica **mais longa**, e a segunda chega atrasada e mais curta. As notas no piano roll mostram: no compasso 5, os pares viram "lon-go, cur-to".

Isso é o **swing** (o balanço). Ele é a alma do jazz, do blues, do shuffle e de boa parte do hip-hop e do lo-fi. A conta do swing é a tercina: a primeira colcheia vale duas tercinas, e a segunda vale uma. É o "lon-go, cur-to" do ponto, mais solto.

O balanço tem graus:

- **reto** (meio e meio): o rock, a eletrônica, a música clássica;
- **de leve** (uns 60% e 40%): o lo-fi, o hip-hop, o funk;
- **de tercina** (dois terços e um terço, uns 66%): o jazz e o blues;
- **pesado** (75% e 25%): o shuffle mais marcado, quase pontuado.

O swing é mais fácil de ouvir que de escrever: na partitura de jazz, as colcheias são escritas iguais, e o músico sabe que deve balançar.

## O acento

Ouça o chimbal. As notas são sempre as mesmas, oito colcheias por compasso. Só muda **qual delas é mais forte**.

```ferret
# O acento: as mesmas oito colcheias, primeiro todas iguais, depois fortes nas batidas, depois fortes no contratempo
song tempo=100 key=Am
inst chimbal hat
inst baixo   bass vol=-3
chords c : i iv i V
pattern igual step=1/8
  chimbal : x x x x x x x x
pattern batida step=1/8 vel=0.35
  chimbal : X x X x X x X x
pattern contra step=1/8 vel=0.35
  chimbal : x X x X x X x X
section igual bars=4 chords=c
  baixo : root 1/4
  play igual
section batida bars=4 chords=c
  baixo : root 1/4
  play batida
section contra bars=4 chords=c
  baixo : root 1/4
  play contra
arrange igual batida contra
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jY_BasMwDIbvfoofdu3WlHYwAj7sCXYbuyqO14glVrC0kr79WJ2ZlR1WjMBI-sT33-EFFGIyaUGKKepECmETBBnDEJl0gznzFDkLTHpS8PGTWDfo4yyseJdsUZFI0ZFxT39H39eSZbI4zeJU0hGXr981DT7i2T9PjpMawsBTRyMGstLoiBcB0JEqTjL6-70Lg-ReEdCCwScwXt1MZjGni9sItTj73fbJoV5ssVy_ihTpyuAUR9887B-v4Dcsv6vCJdc_8HKNO43BWH5kO8rqDyipfHBYQ7fIIobd9uCAeaRz2a_06n07XoDKr-q38wVwlDOlY6z2F4t19gU&nome=guia-06-o-ritmo-11)

<!-- figura: grade insts=chimbal compassos=1 de=9 passo=1/8 titulo="O acento no contratempo" -->
![O chimbal com o acento no contratempo](img/06-grade-acento.svg)

A nota mais forte que as outras tem um **acento**. Na partitura, ele é um sinal em forma de `>` em cima da nota. O acento muda o ritmo sem mudar nenhuma nota:

- **todas iguais**, as colcheias soam como uma máquina;
- **fortes nas batidas**, soam como uma marcha, firme e quadrada;
- **fortes no contratempo**, puxam para a frente, como no ska, no reggae e no chimbal da música de pista.

O compasso já tem os seus acentos naturais: o tempo forte (o 1) pesa mais, e no 4/4 o 3 pesa um pouco também. Nos compassos ímpares, como o 7/8 de [Seis colcheias, dois jeitos](#seis-colcheias-dois-jeitos), o acento no começo de cada grupo (2 + 2 + 3) é o que faz o ouvido entender a conta.

## Em resumo

- O **pulso** é a batida que o pé acompanha; o **andamento** é a velocidade dele, em **BPM**.
- O **compasso** agrupa as batidas: 4/4 (o mais comum), 3/4 (a valsa), 6/8 (dois grupos de três), 7/8 (grupos desiguais). O **tempo forte** é o primeiro.
- As **figuras** dão a duração: **semibreve** (`1/1`), **mínima** (`1/2`), **semínima** (`1/4`, a batida), **colcheia** (`1/8`), **semicolcheia** (`1/16`). Cada uma vale metade da anterior.
- O **ponto** aumenta metade da figura (`1/4.` vale três colcheias). A **tercina** põe três notas no lugar de duas (`1/8t`).
- A **grade de 16** é o compasso de 4/4 dividido em semicolcheias; o **&** é o contratempo.
- A **síncope** é a nota que cai entre as batidas e passa por cima delas.
- O **swing** faz cada par de colcheias virar longa e curta.
- O **acento** é a nota mais forte; mudar o acento muda o ritmo sem mudar as notas.

## Para experimentar

1. No exemplo da batida do rock, tire o bumbo do passo 11 (troque o terceiro `x` por `.`). Depois ponha um bumbo no passo 15. Ouça como o empurrão muda de lugar.
2. No exemplo do swing, troque `swing=0.66` por `swing=0.6`, e depois por `swing=0.75`. Ouça o balanço ficar mais leve e mais pesado.
3. No exemplo da síncope, troque o ritmo do piano por `chord . x . x . x . x`: todos os acordes no contratempo. Ainda dá para sentir onde cai a batida?
4. No exemplo das seis colcheias, troque o 7/8 por `beats=3+2+2` e o bumbo por `X . . x . x .`. O compasso continua mancando, mas de outro jeito.

**No Ferret:** o capítulo 13 (*A música*) mostra o `tempo=`, o `meter=`, o `beats=` e o `swing=` da música inteira; o [capítulo 17](17-nota-por-nota.md) mostra o `pattern`, o passo, o `x` e o `X`; o [capítulo 19](19-as-secoes.md) mostra o compasso e o andamento de cada seção, o `rubato=` e a `fermata=`.

**Próximo:** [7. A melodia](07-a-melodia.md).
