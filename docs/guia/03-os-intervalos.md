# 3. Os intervalos

> **Parte 1 · A música, do zero.** Este capítulo vem depois de [2. As notas](02-as-notas.md), que mostra o teclado, as doze notas e as oitavas. Ele vem antes de [4. As escalas e o tom](04-as-escalas-e-o-tom.md), que usa os intervalos para montar as escalas.

Uma nota sozinha é só uma altura. A música começa quando aparece a segunda nota: a distância entre as duas é o que o ouvido escuta. Essa distância se chama **intervalo**.

Este capítulo mede os intervalos (em meios tons, contando teclas), dá o nome dos mais usados (a terça, a quinta, a oitava) e mostra por que uns soam parados e tranquilos e outros pedem para andar.

## O passo menor: o meio tom

O [capítulo 2](02-as-notas.md) já deu o nome do menor passo do teclado. Aqui ele vira a régua. Ouça primeiro. O piano sai do dó e sobe tecla por tecla, sem pular nenhuma, a branca e a preta, até o dó de cima. Depois sobe de novo, agora pulando uma tecla de cada vez.

```ferret
# O meio tom e o tom: primeiro o dó sobe tecla por tecla (meio tom de cada vez); depois, pulando uma (um tom de cada vez)
song tempo=90 key=C
inst piano piano
pattern meio step=1/8
  piano : C4 C#4 D4 D#4 E4 F4 F#4 G4 | G#4 A4 A#4 B4 C5 - - .
pattern inteiro step=1/8
  piano : C4 - D4 - E4 - F#4 - | G#4 - A#4 - C5 - - .
section a bars=2
  play meio
section b bars=2
  play inteiro
arrange a b
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=bc9dasMwDAfwd5_iD37pYN4XHqwdeejStY87g5KIYhZbxnYGHbvVjrCLjaQhg20vskDST7LGCzw7QREPxvRuEJPz7JJA0H19IkvDKNz2hChpzlbLWMdoqSO88fvFIzqO4vIl4tBT6ASDJ6wG_6dTZQlHFPZRqvUNXvlU1cqFXBAdBTlHFakUTuF8Yy4cq9vrB4W5Z4PaotYWO4udtni22FvstcXB4gMHbbG12GqLJ4v6HgYGV4vpQpk--T9rRtSMpJlEM4Nm8swPl7ktTgIIDaVc3Y1MT6fp5KXY_CrOuxWlROHI47D6Bg&nome=guia-03-os-intervalos-1)

Na primeira subida, cada passo é o menor que o piano consegue dar: de uma tecla para a vizinha. Esse passo se chama **meio tom** (o semitom). Do dó ao dó de cima são doze meios tons.

Na segunda subida, cada passo pula uma tecla: são dois meios tons. Esse passo se chama **tom** (ou tom inteiro). Com passos de um tom, o dó chega ao dó de cima em seis passos, e a subida soa diferente: sem nenhum passo pequeno, ela flutua, como num sonho.

<!-- figura: teclado notas="C4 C#4 | E4 F4 | C4 D4 | E4 F#4" de=C4 ate=B4 titulos="meio tom: dó e dó# | meio tom: mi e fá | tom: dó e ré | tom: mi e fá#" cores="laranja|laranja|maior|maior" legendas="as duas teclas são vizinhas | não há tecla preta entre elas | pula a tecla preta | pula o fá" colunas=2 tecla=28 -->
![O meio tom e o tom no teclado: dó e dó#, mi e fá, dó e ré, mi e fá#](img/03-meio-tom-e-tom.svg)

Repare no segundo teclado. Entre o mi e o fá não existe tecla preta: as duas brancas já são vizinhas. O mesmo acontece entre o si e o dó. Por isso, entre as teclas brancas, quase todo passo é um tom, mas dois deles são só meio tom. Esse detalhe vai fazer toda a diferença no [capítulo 4](04-as-escalas-e-o-tom.md), nas escalas.

Medir um intervalo é contar meios tons: comece na nota de baixo e conte as teclas, as brancas e as pretas, até a nota de cima. Do dó ao mi: dó#, ré, ré#, mi. São 4 meios tons.

## A terça, a quinta e a oitava

Agora ouça três intervalos, um por compasso. Em cada um, o dó toca, depois a outra nota, e por fim as duas juntas.

```ferret
# A terça, a quinta e a oitava: em cada compasso, o dó, depois a outra nota, depois as duas juntas
song tempo=72 key=C
inst piano piano
pattern tres step=1/4
  piano : C4 E4 C4 - | C4 G4 C4 - | C4 C5 C4 - | C4 E4 G4 C5
  piano : .  .  E4 - | .  .  G4 - | .  .  C5 - | .  .  .  .
section a bars=4
  play tres
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=TY5RSsRAEET_5xQF_kZFSRAW8iEh7DnKpFlGzfQ43REWvI8H8Ah7MZmNYKCo5nVXQ93gGS7l8s0GxMcakxMCQqPzkwfIgokzMemSaaYNFPPlp8EsWaPV5OqFSOr8XxrmlYbXNTktmKYTXJas_dMj3uTcDyEmc-TIpJuHTHcpCV7EYC65f7hvA_4yBwwtxrb6Lb7qOO5h6HYwbsdu93yHqnGLbHDcw9DtoCqYTB41gXhhsf7a5J3na73AUphOAoZf&nome=guia-03-os-intervalos-2)

<!-- figura: teclado notas="C4:dó E4:mi G4:sol C5:dó" de=C4 ate=C5 meios=sim titulo="Do dó ao mi, 4 meios tons; ao sol, mais 3 (7 ao todo); ao dó de cima, mais 5 (12 ao todo)" -->
![O dó, o mi, o sol e o dó de cima, com os meios tons entre eles](img/03-terca-quinta-oitava.svg)

Os três têm nome:

- **A terça** (dó e mi, 4 meios tons). As duas notas juntas soam doces, cheias. É o intervalo que, no [capítulo 5](05-os-acordes.md), decide se um acorde é maior ou menor.
- **A quinta** (dó e sol, 7 meios tons). Soa forte, aberta, quase vazia. É o intervalo do bordão da gaita de foles e da guitarra do rock.
- **A oitava** (dó e dó de cima, 12 meios tons). As duas notas soam tão parecidas que têm o mesmo nome. A de cima vibra duas vezes mais rápido que a de baixo.

E de onde vêm os nomes "terça" e "quinta"? Da contagem das notas da escala, contando a primeira: dó (1), ré (2), mi (**3**). Dó (1), ré (2), mi (3), fá (4), sol (**5**). Do dó ao dó de cima são oito notas: a **oitava**. O nome conta as notas brancas; o número de meios tons conta todas as teclas. Os dois servem, e os músicos usam os dois.

## A oitava: a mesma nota, mais alta

A oitava é tão parecida que dá para tocar uma melodia em duas oitavas ao mesmo tempo, e ela continua sendo uma melodia só, só que mais cheia. Ouça a mesma frase no grave, depois no agudo, depois nas duas alturas juntas.

```ferret
# A oitava: a mesma frase no grave, depois no agudo, depois nas duas alturas juntas. Juntas, soam como uma só
song tempo=96 key=C
inst grave piano
inst agudo piano
pattern so_grave step=1/8 oct=3
  grave : 1 2 3 5 3 2 1 - | 3 4 5 - 5 4 3 -
pattern so_agudo step=1/8 oct=5
  agudo : 1 2 3 5 3 2 1 - | 3 4 5 - 5 4 3 -
section a bars=2
  play so_grave
section b bars=2
  play so_agudo
section c bars=2
  play so_grave so_agudo
arrange a b c
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jY5BSsRAEEX3OcUDtxMlyUR0IAtx5yWkJmlDdNIVujoDA97KI3gxmSRkFBFcNTxe_ddXPKBdlKPsEHpnvfASxBxeaYMc3YbGDdrZGUg7NnoBYjSjGHKIYxDjdfRR7Jqn6d1gKj219srYC_b5kZj6luj6Qav7W97cqXpMOm9xTjF04nUGU2oBg8Togsf0efYsuqHKbu7QOlZFwnK-IyOnoKQgJyPlnYItJSklWwrS71tz4sdWmbCU_7Nlro6deoS9BKvyBIaDnNZ_rsL-tzBVVqH-Y-FiSgjiW3duUSdf&nome=guia-03-os-intervalos-3)

Os números (`1 2 3 5`) são as notas da escala, que o [capítulo 4](04-as-escalas-e-o-tom.md) explica; o `oct=3` e o `oct=5` só mudam a oitava. No fim, o ouvido não escuta duas melodias, e sim uma, mais larga. É por isso que, no piano, a mão esquerda dobra tantas vezes a direita uma ou duas oitavas abaixo.

## Todos os intervalos

Entre o dó e o dó de cima cabem doze intervalos. Ouça todos, dois por compasso: o dó fica embaixo, e a nota de cima sobe meio tom de cada vez.

```ferret
# Os doze intervalos a partir do dó, dois por compasso: o dó embaixo, e a nota de cima sobe meio tom de cada vez
song tempo=80 key=C
inst piano piano
pattern todos step=1/2
  piano : C4  C4 | C4 C4 | C4  C4 | C4 C4 | C4 C4  | C4 C4
  piano : C#4 D4 | D#4 E4 | F4 F#4 | G4 G#4 | A4 A#4 | B4 C5
section a bars=6
  play todos
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=ZY5NagMxDIX3PsWD2Qb6g1tKYBbJpMmyZ9CMRTCNLWOJkITcqkfoxYonKRS60NPH05NQhw9FkAsjZuN6pIMoCIWqxYogCN9fCwSJiiIVk6RCqrLEPAGnkeJJFmAQshghMKaYCCojI3EUmKTZpUA48sWp5D2MU5H-7RGffO4HF7MaSqQsN3WFzLhmmARRqHHpnx6eHe6hJQaPVtcmv_2f0bw7_F3tPDYtsek83htsPbZdg53HboaVx2qGtcfw4pQni5JBGKlq_9quHeh8e89RrZT3DHI_&nome=guia-03-os-intervalos-4)

<!-- figura: teclado notas="C4 C#4 | C4 D4 | C4 Eb4 | C4 E4 | C4 F4 | C4 F#4 | C4 G4 | C4 Ab4 | C4 A4 | C4 Bb4 | C4 B4 | C4 C5" de=C4 ate=C5 titulos="1 · segunda menor | 2 · segunda maior | 3 · terça menor | 4 · terça maior | 5 · quarta | 6 · trítono | 7 · quinta | 8 · sexta menor | 9 · sexta maior | 10 · sétima menor | 11 · sétima maior | 12 · oitava" cores="laranja|laranja|verde|verde|verde|laranja|verde|verde|verde|laranja|laranja|verde" legendas="dissonante | dissonante | consonante | consonante | consonante | dissonante | consonante | consonante | consonante | dissonante | dissonante | consonante" colunas=4 titulo="Os doze intervalos a partir do dó: em verde os que soam parados (consonantes), em laranja os que pedem para andar (dissonantes)" -->
![Os doze intervalos a partir do dó, cada um num teclado, em verde os consonantes e em laranja os dissonantes](img/03-os-doze-intervalos.svg)

| meios tons | o intervalo | a partir do dó | como soa |
|---|---|---|---|
| 0 | o uníssono | dó e dó | a mesma nota |
| 1 | a segunda menor | dó e dó# (ou réb) | o mais apertado: as notas se esfregam |
| 2 | a segunda maior | dó e ré | o passo de uma melodia; junto, um pouco áspero |
| 3 | a terça menor | dó e mib | doce e escura |
| 4 | a terça maior | dó e mi | doce e clara |
| 5 | a quarta (a quarta justa) | dó e fá | aberta, um pouco suspensa |
| 6 | o trítono | dó e fá# | o mais instável: no meio exato da oitava |
| 7 | a quinta (a quinta justa) | dó e sol | forte, aberta, firme |
| 8 | a sexta menor | dó e láb | doce, um pouco triste |
| 9 | a sexta maior | dó e lá | doce e aberta |
| 10 | a sétima menor | dó e sib | quer andar, mas sem aperto |
| 11 | a sétima maior | dó e si | apertada: a nota de cima quer subir para o dó |
| 12 | a oitava | dó e dó de cima | a mesma nota, mais alta |

**Maior e menor** aqui não querem dizer alegre e triste: querem dizer **um meio tom a mais ou a menos**. A terça maior tem 4 meios tons; a menor, 3. A **quarta**, a **quinta** e a **oitava** não têm versão maior e menor: são as "justas", as mais firmes de todas.

O **trítono** tem esse nome porque são três tons inteiros (dó, ré, mi, fá#). Ele divide a oitava ao meio, e por isso é o intervalo mais instável: não tem lado para cair.

## O intervalo de cabeça para baixo

Do dó subindo até o sol é uma quinta (7 meios tons). E do sol subindo até o dó de cima? Sol#, lá, lá#, si, dó: 5 meios tons, uma quarta.

As duas são o mesmo par de notas, dó e sol, só que com outra nota embaixo. Um intervalo e o seu "avesso" (a **inversão**) sempre somam uma oitava, 12 meios tons:

| o intervalo | meios tons | o avesso | meios tons |
|---|---|---|---|
| a quinta | 7 | a quarta | 5 |
| a terça maior | 4 | a sexta menor | 8 |
| a terça menor | 3 | a sexta maior | 9 |
| a segunda maior | 2 | a sétima menor | 10 |
| a segunda menor | 1 | a sétima maior | 11 |
| o trítono | 6 | o trítono | 6 |

Repare que o avesso de um intervalo doce é doce também (a terça e a sexta), e o de um apertado continua apertado (a segunda e a sétima). Só o trítono é o avesso dele mesmo.

## O parado e o que pede para andar

Ouça agora o pad segurando dois intervalos por vez, dois compassos cada: a quinta, depois a segunda menor, depois o trítono, e de volta à quinta.

```ferret
# Consonância e dissonância: a quinta (parada), a segunda menor (se esfrega), o trítono (instável) e a quinta de novo
song tempo=80 key=C
inst pad pad
pattern par step=1/1
  pad : C4 | C4 | C4  | C4  | C4  | C4  | C4 | C4
  pad : G4 | G4 | C#4 | C#4 | F#4 | F#4 | G4 | G4
section a bars=8
  play par
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=dY5BagJREET3_xQFbkYQEsGFCLMaSM7R8bfDJ9r97W4FIZdJ9jnFXCx8CWM2WfSDorqKWmBQcZXpS_aFwMjFZ7kD4XwpEoSuklGm5QoE5_EimXBiUUPnDPaD8dhcRdj0HSqKrojH9Hnl4xL8aMoM0asmVxkRfKrab5_xzrd-SC2BSrldqhTBJqhk8ODar5_WCXd7h2GDjxn_sWFOvDZ9x7B48OUPfz-S8z6KCghvZN5vW8WRbm1IIjOSkUHpBw&nome=guia-03-os-intervalos-5)

A quinta soa parada, tranquila: dá para ouvir por muito tempo sem cansar. A segunda menor parece balançar e chiar: as duas notas são tão perto que se esfregam, e o som treme. O trítono não treme tanto, mas fica no ar, sem chão. Quando a quinta volta, o ouvido descansa.

Os músicos chamam isso de:

- **consonância**: o intervalo que soa estável, que pode parar ali (a terça, a quinta, a sexta, a oitava);
- **dissonância**: o intervalo que soa tenso, que pede para andar até um consonante (a segunda, a sétima, o trítono).

Dissonância **não** é erro. É tensão, e a música precisa de tensão: sem ela, nada anda. Um filme de suspense vive de dissonâncias; uma canção de ninar quase não tem. O segredo é **para onde a dissonância vai** depois.

Por que uns intervalos soam parados? Na oitava, a nota de cima vibra exatamente duas vezes para cada vez da de baixo. Na quinta, três vezes para cada duas. São contas simples, e as ondas das duas notas se encaixam. Na segunda menor, a conta é complicada, as ondas não se encaixam, e o ouvido escuta o tremor.

## A resolução: a tensão que chega em casa

Uma dissonância pede para ir a algum lugar. Quando ela vai, chama-se **resolução**. Ouça o trítono si e fá, que se fecha em dó e mi: o si sobe meio tom, o fá desce meio tom.

```ferret
# A resolução: o trítono (si e fá) se fecha na terça (dó e mi). O si sobe meio tom, o fá desce meio tom. Duas vezes
song tempo=72 key=C
inst piano piano
pattern resolve step=1/2
  piano : B3 C4 | B3 C4 | F4 - | B3 C4
  piano : F4 E4 | F4 E4 | B4 - | F4 E4
section a bars=4
  play resolve
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=TY5BTgJREET3_xSVuIFEMeIkJiSzEJStZ2iGAn9kfk9-NyQYL2NcsHLlEf7FjAyom65U96tUX-AemaabbTmUD51A4bl8uibFwCKIVXkfwogVm2dBEjhzOQgGy_IFoo3DEZ5gEaYLomVUuLaX0J8klrTmbzvCw1YMO77Sgmlaw9l2Wt-N8cJ9PQsxmaOLkrSfoRN35tT_uCPM2dU31-OAEzbB9BazCm-_Oq9wdbb_sHmFx9P5qNMeO9pgbDxqgmAh2epjbiP7c22QnCWtCQnf&nome=guia-03-os-intervalos-6)

<!-- figura: roll compassos=4 faixa=A3..C5 titulo="O si sobe para o dó e o fá desce para o mi: cada nota anda só meio tom. No terceiro compasso, o trítono fica no ar" -->
![O trítono si e fá resolvendo em dó e mi, no piano roll](img/03-roll-resolucao.svg)

Cada nota anda **meio tom**, o menor passo possível, e o intervalo apertado se abre numa terça. No terceiro compasso, o trítono fica sem resolver, e a música parece parar no meio de uma frase. No último, ela resolve de novo.

O meio tom puxa. Uma nota a meio tom de outra mais estável tende a ir até ela. É assim com o si, que fica a meio tom do dó. Ouça a escala subindo e parando no si; depois, a mesma escala chegando no dó.

```ferret
# A nota que puxa: a escala para no si e fica esperando; na segunda vez, chega no dó e descansa
song tempo=100 key=C
inst piano piano
pattern sem_fim step=1/8 oct=4
  piano : 1 2 3 4 5 6 7 - | - - - - - - . .
pattern com_fim step=1/8 oct=4
  piano : 1 2 3 4 5 6 7 8 | - - - - - - . .
section a bars=2
  play sem_fim
section b bars=2
  play com_fim
arrange a b
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=lY5BSgNBEEX3fYoPbpOYiVFDpBfiQeSnpzI2Zqo7XT1ixFt5BC8mozGIuJGC2rz_X9UZbqGpEvtBkIdnrkGIBe6IzEJogkUItjGMIEuhtukGSph0g7bEk7xMEB6k-0y3728QtKNDjc6SdqjS5-Sb-RyPcvB3LqpV5EhNX9tl1ipFYdLfb2MPq5J9c75CCtUvHY7hNRoscIElLnGFa0zxiumPmWF2UoX0L9XqD5VJqDEpiA2L-cVY3vHw_eWJb37x42nHUqidjH33AQ&nome=guia-03-os-intervalos-7)

Na primeira vez, a escala fica pendurada no si. Quase todo mundo tem vontade de cantar o dó que falta. Na segunda, ele chega, e a frase fecha. Essa nota que puxa para casa tem nome: a **sensível**. Ela aparece de novo no [capítulo 4](04-as-escalas-e-o-tom.md), como o 7º grau da escala, e no [capítulo 5](05-os-acordes.md), dentro do acorde de tensão, o V.

## O intervalo na melodia: o passo e o salto

Até aqui, quase sempre as duas notas tocaram juntas. Numa melodia, elas tocam uma depois da outra, e o intervalo vira **movimento**. Ouça duas frases: a primeira anda de nota vizinha em nota vizinha; a segunda pula.

```ferret
# O passo e o salto: a primeira frase anda por graus vizinhos (segundas); a segunda pula (terças, quintas, a oitava)
song tempo=100 key=C
inst corda pluck
pattern passos step=1/8 oct=4
  corda  : 3 4 5 4 3 2 1 2 | 3 - 2 - 1 - - .
pattern saltos step=1/8 oct=4
  corda  : 1 5 3 8 5 3 1 5, | 1 - 8 - 1 - - .
section a bars=2
  play passos
section b bars=2
  play saltos
arrange a b
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=fY9BbsJADEX3c4ondQMSaUkCEqLKqgfoGUyYpiPCzHQ8QaLiPj1IL1YFIlR10Y1l69vvfz_wShTVgCWg0uewRYjJHa1LwlsStYjfCzEkuiSDcnKfzr8HZaa2G_xedP6MMA3EoRdm2abvL9EFH4PzeWyE4LKcZG40-I5sjzE05XLJwZ6bF-O8ZtqQRkI_tAcTJWeb_C2fotnGpnzaENrcrAzTLltqVqxZUVNRUnGhpqCioKSg4PGOuj74H6pkTc3mWkvWCy5XxuYXS22bXfAIO0naVAZiL-cp5l3e_ZFv1kZSEt_Z8dr8AA&nome=guia-03-os-intervalos-8)

- **O passo** (a segunda, meio tom ou um tom) é o caminho mais natural para a voz. Soa como fala, como canto. A maioria das melodias anda quase só assim.
- **O salto** (a terça, a quinta, a oitava) chama a atenção. Soa como um chamado, uma fanfarra. Um salto grande costuma ser seguido de um passo para o lado contrário, para a melodia voltar ao chão.

O [capítulo 7](07-a-melodia.md) volta a isso, com o contorno e a frase.

## Em resumo

- Um **intervalo** é a distância entre duas notas. Mede-se em **meios tons**: as teclas de uma até a outra, as brancas e as pretas.
- O **meio tom** é o passo de uma tecla para a vizinha; o **tom** são dois meios tons. Entre mi e fá, e entre si e dó, as teclas brancas já ficam a meio tom.
- A **terça** (3 ou 4 meios tons) é doce; a **quinta** (7) é firme; a **oitava** (12) é a mesma nota, mais alta.
- **Maior e menor** querem dizer um meio tom a mais ou a menos. A quarta, a quinta e a oitava são as **justas**.
- Um intervalo e o seu **avesso** somam 12 meios tons: a quinta e a quarta, a terça e a sexta.
- A **consonância** soa parada; a **dissonância** pede para andar. A dissonância que anda até uma consonância **resolve**.
- O meio tom puxa: a **sensível** (o si, em dó) quer subir para a casa.
- Na melodia, o **passo** soa como fala, e o **salto** chama a atenção.

## Para experimentar

1. No exemplo da terça, da quinta e da oitava, troque o `E4` por `Eb4` (nas duas linhas). Ouça a terça menor: as mesmas duas notas juntas, mais escuras.
2. No exemplo do pad, troque o `C#4` por `D4` (a segunda maior) e o `F#4` por `F4` (a quarta). Os compassos do meio ficam menos tensos?
3. No exemplo da resolução, troque o `E4` por `G4`: o fá agora sobe, em vez de descer. A tensão ainda resolve?
4. Na frase dos saltos, troque o `8` por `7` no último compasso (`1 - 7 - 1 - - .`). Ouça o salto de sétima.

**No Ferret:** as notas pelo nome (`C4`, `F#4`, `Bb3`), os graus (`1`, `5`, `7#`) e as oitavas (`oct=`, `5'`, `5,`) estão no [capítulo 17](17-nota-por-nota.md).

**Próximo:** [4. As escalas e o tom](04-as-escalas-e-o-tom.md).
