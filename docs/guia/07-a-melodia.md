# 7. A melodia

> **Parte 1 · A música, do zero.** Este capítulo junta o que vem antes: as notas e a escala ([capítulo 4](04-as-escalas-e-o-tom.md)), os acordes ([capítulo 5](05-os-acordes.md)) e o ritmo ([capítulo 6](06-o-ritmo.md)). Depois dele, o [capítulo 8](08-o-arranjo-e-a-forma.md) põe a melodia no meio dos outros instrumentos.

A **melodia** é a parte da música que você assobia. É uma nota de cada vez, uma depois da outra, cada uma com a sua altura e a sua duração. A harmonia é o chão; a melodia é quem anda nele.

Não existe receita para uma melodia bonita. Mas as melodias que a gente lembra têm quase sempre as mesmas peças: um desenho claro, frases que respiram, uma ideia curta que volta, e notas que combinam com os acordes de baixo. Este capítulo mostra cada peça.

Nos exemplos, a melodia é escrita com os **graus** da escala (do [capítulo 4](04-as-escalas-e-o-tom.md)): em dó maior, `1` é dó, `2` é ré, `3` é mi, até o `7`, que é si, e o `8`, o dó de cima. O `-` segura a nota, e o `.` é a pausa.

## O contorno

Ouça três melodias curtas, sobre os mesmos dois acordes. A primeira sobe, a segunda desce, a terceira sobe e desce.

```ferret
# O contorno: uma melodia que sobe, uma que desce e uma que sobe e desce (o arco)
song tempo=96 key=C
inst flauta lead
inst piano  piano vol=-6
chords c : I V
pattern sobe step=1/8 oct=5
  flauta : 1 - 2 - 3 - 4 - | 5 - 6 - 7 - 8 -
pattern desce step=1/8 oct=5
  flauta : 8 - 7 - 6 - 5 - | 4 - 3 - 2 - 1 -
pattern arco step=1/8 oct=5
  flauta : 1 - 3 - 5 - 8 - | 7 - 5 - 2 - 1 -
section sobe bars=2 chords=c
  piano : chord hold
  play sobe
section desce bars=2 chords=c
  piano : chord hold
  play desce
section arco bars=2 chords=c
  piano : chord hold
  play arco
arrange sobe desce arco
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=lZI9a8MwFEV3_YoLXVqoKE7ixDVo6tSpW_cXWU1MbD1XkguB_viiD5supWQS74pz9K7xHd6g2QZ2llvMI2E0A3c94XM28Hw0jymNU2e8NjDrHG-xxPcMcpofhGd7QjDjxOp5j4u5qhfRWx_wMdAcCIOhLgdTT5ZRji8elNwLfWbXeWi0eMW7mCgE42x-ygczqeqpAeugaoHF2KKCxAYSW0jsIPGNGhJ7SBwg0UCuorzs36amMJGtk2lXvNFf_TLFtv-stC2SJokOZVpE3ujQc-l2JOfVBrm-0mL5LG2OcOahi-FA1wSsdC50C56IlU81bsEjIMg5sqfyC-QVUv4D&nome=guia-07-a-melodia-1)

<!-- figura: roll insts=flauta titulo="Três contornos: a escada que sobe, a que desce e o arco" -->
![As três melodias no piano roll: uma escada para cima, uma para baixo e um arco](img/07-contorno.svg)

O desenho que a melodia faz, subindo e descendo, é o **contorno**. Ele é a primeira coisa que o ouvido guarda, antes das notas exatas. Cada contorno tem um jeito:

- **subir** dá energia, abre, pergunta. É o que faz a música crescer;
- **descer** acalma, fecha, conclui. Muitas melodias terminam descendo;
- **o arco**, subir e depois descer, é o contorno mais comum de todos. A melodia sai de casa, chega a um ponto alto e volta. Esse ponto alto, a nota mais aguda da frase, é o **clímax**: o momento de mais força.

Uma melodia que fica parada, na mesma altura, cansa depressa. Uma que só sobe, ou só desce, parece um exercício de escala. As boas misturam os dois.

## O passo e o salto

Agora ouça uma melodia que começa com um pulo grande.

```ferret
# O salto e a volta: a melodia pula uma oitava e depois desce, passo a passo, até perto de onde saiu
song tempo=84 key=C
inst flauta lead
inst piano  piano vol=-6
chords c : I IV V I
pattern salto step=1/8 oct=5
  flauta : 1 - - - 8 - - - | 6 - - 5 4 - - - | 5 - 4 - 2 - - - | 3 - - - 1 - - .
section a bars=4 chords=c
  piano : chord hold
  play salto
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=PY5BasMwEEX3OsWHbuOWtHYIBq2y8qq77KfWNBGVNUIaGwK9UM_Ri5VaTtDiaR7M8J7wjkJBBQzCIkGpB2HiIM4T0hwI80QQr7QQGI6T-ALHZeQdEpUioModSH9_kDirwDEkOkYhP5si8QLlKYk9tvjimz0ZH4viM9CshMDkqkieomDDIsE2BzNeJbuCET0GDGecMZhEqpzj1l6Uk92_HCGj2s7gfrfHHs36jhu_cVjZoX2YDs06vT7M2_ar28-m8KheIggflIttUZPsaO6pfVW4SnD_MtCtthnKmeKFQeYP&nome=guia-07-a-melodia-2)

A melodia anda de dois jeitos:

- pelo **passo** (o grau conjunto): de uma nota da escala para a vizinha, como do 6 para o 5 para o 4. Soa liso, cantado, fácil;
- pelo **salto**: pulando notas, como do 1 para o 8, uma oitava inteira. Soa forte, chama a atenção.

A maior parte de uma boa melodia anda por passos, com um salto aqui e ali. E existe um costume antigo, que quase todos os compositores seguem: **depois de um salto grande, a melodia volta por passos, no sentido contrário**. No exemplo, ela pula uma oitava para cima e depois desce, quase sempre por passos, até o dó de onde saiu. O salto abre um espaço, e os passos o enchem de volta.

## A frase

Ouça uma melodia de oito compassos. Repare onde ela para para respirar.

```ferret
# A frase: duas frases de quatro compassos. A primeira termina no 2, sobre o V, e fica no ar; a segunda termina no 1, sobre o I
song tempo=100 key=C
inst flauta lead
inst piano  piano vol=-6
inst baixo  bass vol=-4
chords pergunta : I IV V V
chords resposta : I IV V I
pattern p step=1/8 oct=5
  flauta : 3 - 2 - 1 - 3 - | 4 - 5 - 6 - 4 - | 5 - 4 - 2 - 7, - | 2 - - - - - . .
pattern r step=1/8 oct=5
  flauta : 3 - 2 - 1 - 3 - | 4 - 5 - 6 - 4 - | 5 - 4 - 2 - 7, - | 1 - - - - - . .
section pergunta bars=4 chords=pergunta
  piano : chord hold
  baixo : root 1/4
  play p
section resposta bars=4 chords=resposta
  piano : chord hold
  baixo : root 1/4
  play r
arrange pergunta resposta
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=rVBBboNADLzzipF6DUlISVpRcYh64gPcDWzSVWG9tZeqkfL4KhBI01ulag87nrHH1jxgj4OQmgxNTzpiRWPw0VMQRs2dJ1XWJfbwYjtjhRCMdNYRHGOzgHIlBoxyAYODrQee5AUENcfeNXcDyW2giJTdEcF0nvNkvca7OeWvkXUacGipD4TWUDMS3pJjXL9PbvN4NwoV2S8GKlId-TSq31gahTdy7F0gZChQlChRTpIY9aw_pSLyFIIRBw8NxufJ6hlch3wbYbomwyNibBAjQTzgM1LE2CLGDvGAz0OVXvueFgN1gdNbYjmvkv9flfxapaYOlt0tjIpE8xRjEPlER1O02ajgjdsmwjXdDMIckKzSS19LJ_jZeI7y3nii_2osEYmQO5rbxbPVNw&nome=guia-07-a-melodia-3)

<!-- figura: roll compassos=8 titulo="A pergunta termina no ré (o 2), sobre o G; a resposta termina no dó (o 1), sobre o C" -->
![As duas frases no piano roll: a primeira termina no ré, a segunda no dó](img/07-pergunta-resposta.svg)

A melodia se divide em pedaços, como um texto se divide em frases. Cada pedaço é uma **frase**: uma ideia que começa, anda e termina numa nota longa, seguida de uma pausa. A pausa é a respiração. Uma pessoa que canta precisa dela, e quem ouve também.

A frase mais comum tem **quatro compassos**, e as frases andam aos pares: oito compassos, dezesseis. O ouvido conta isso sem perceber, e estranha quando uma frase acaba antes ou depois.

### A pergunta e a resposta

As duas frases do exemplo começam **iguais**. Só o fim muda:

- a primeira termina no **ré** (o 2), sobre o acorde **V**. Ela fica no ar, esperando. É a **pergunta**;
- a segunda termina no **dó** (o 1), sobre o acorde **I**. Ela fecha, descansa. É a **resposta**.

É o jogo de tensão e repouso do [capítulo 5](05-os-acordes.md#tensão-e-repouso), agora na melodia. A frase que pergunta termina numa nota que não é a casa, quase sempre sobre o V. A que responde volta para a casa: o 1 sobre o I. O fim de uma frase, com o seu acorde, se chama **cadência**: a que fica no ar é a **cadência suspensa**, e a que fecha é a **cadência conclusiva**.

Começar a resposta igual à pergunta é um truque antigo. O ouvido reconhece o começo, espera o mesmo fim, e a surpresa de ouvir a casa fica mais forte. Muitas cantigas de roda são feitas assim, de uma ponta à outra.

## O motivo

Ouça. Uma ideia de quatro notas aparece logo no primeiro compasso. Conte quantas vezes ela volta.

```ferret
# O motivo: uma ideia curta (sol, sol, lá, sol) que volta em cada compasso, mais baixa, mais alta, e muda no fim
song tempo=100 key=C
inst flauta lead
inst piano  piano vol=-6
inst baixo  bass vol=-4
chords ida   : I vi IV V
chords volta : I vi V I
pattern ida step=1/8 oct=5
  flauta : 5 5 6 - 5 - - . | 3 3 4 - 3 - - . | 8 8 9 - 8 - - . | 7 7 8 - 7 - 5 -
pattern volta step=1/8 oct=5
  flauta : 5 5 6 - 5 - - . | 3 3 4 - 3 - - . | 5 5 7 - 9 - - . | 8 - - - - - . .
section ida bars=4 chords=ida
  piano : chord hold
  baixo : root 1/4
  play ida
section volta bars=4 chords=volta
  piano : chord hold
  baixo : root 1/4
  play volta
arrange ida volta
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=pVDLasMwELzrKwZ6aSHOg9ixY_Cpp5x6y31jKYmo5HUl2TTQn-m39MeKLce0x1IE0u7s7sxoH_ACy0H3XKKzBC2VJtSdC4RHz2aB8TJfn2P0hLdOoWcTCMqiJkmo2bbkPS9gSXucSL_TFJMJtICC7SShYZy1FZ6bC4KyLVeb9Rqv6lY9C934gLOhLhCMIhmBVlPDmJ6eTZXsYmHQYOBE3kc8FfWVnfTQkgCUOKDXOBxxvBei56lwxEG0FIJyzTjhg2qrzaoA16HKBO5WSmTIsEOCDAkSLPGBLbZIkWA7IwUK7JGgmJEc-ZjlcXLWiib-pzb0DLz7H_rJfJZYCq_qoDn-7ETOVyniEiotSdz3WUYQVzZSYFppCcccsFmlQ5-h20AyE0b7vylH7K-kcYico-aiRp8R-QY&nome=guia-07-a-melodia-4)

A ideia é: duas notas curtas iguais, uma nota um passo acima, e a volta para a primeira, longa. **Sol, sol, lá, sol.** Essa ideia curta, que a música repete e transforma, é o **motivo**. Ela é o tijolo da melodia.

O motivo volta em quase todos os compassos, mas nunca exatamente igual:

- no compasso 2, ele volta **mais baixo** (mi, mi, fá, mi), para caber no acorde de lá menor. O mesmo desenho em outra altura se chama **sequência**;
- no compasso 3, volta **mais alto** (dó, dó, ré, dó);
- no compasso 4, volta, e no fim ganha uma nota a mais, que leva para a frase seguinte;
- na segunda frase, os dois primeiros compassos repetem a primeira, e o terceiro **muda o desenho**: o motivo abre num salto (sol, sol, si, ré) e chega ao dó, a casa.

É esse equilíbrio que faz uma melodia ficar na cabeça. **Repetir** dá ao ouvido algo para reconhecer. **Variar** dá algo novo para ouvir. Só repetir cansa; só variar confunde. Os jeitos de variar um motivo são poucos e servem para sempre:

| variação | o que muda | no exemplo |
|---|---|---|
| a repetição | nada | a segunda frase começa igual à primeira |
| a sequência | a altura: o mesmo desenho, mais alto ou mais baixo | os compassos 2 e 3 |
| o ritmo | as durações: as mesmas notas, mais longas ou mais curtas | |
| o intervalo | um passo vira um salto, ou o contrário | o compasso 7 |
| o fim | o motivo começa igual e termina diferente | o compasso 4 |
| a inversão | o desenho de cabeça para baixo: o que subia, desce | |

## A nota do acorde e a nota de passagem

Ouça a mesma ideia duas vezes. Na primeira, a melodia só toca as notas do acorde. Na segunda, ela enche os buracos.

```ferret
# A nota do acorde e a de passagem: primeiro, só as notas do acorde; depois, as notas da escala que ligam uma à outra
song tempo=92 key=C
inst flauta lead
inst piano  piano vol=-6
chords c : I IV V I
pattern so step=1/8 oct=5
  flauta : 1 - 3 - 5 - 3 - | 4 - 6 - 8 - 6 - | 5 - 7 - 9 - 7 - | 8 - - - - - . .
pattern passa step=1/8 oct=5
  flauta : 1 2 3 4 5 4 3 2 | 4 5 6 7 8 7 6 5 | 9 8 7 6 5 6 7 - | 8 - - - - - . .
section so bars=4 chords=c
  piano : chord hold
  play so
section passa bars=4 chords=c
  piano : chord hold
  play passa
arrange so passa
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=lZBBboMwEEX3nOJJ3YZUSYAkVCyqrnKB7KfgJqjAUNtUisRheoceIRerAiTtppUqL771v76fZ-54pFEvFIrkaguDQSgMrTgnB1OntLasTWl1hjt_Im4ouO_GA4VptXSzH5lgXC6V8NYZqvIgNV0tnD_QzlsJnDYHvKlbzbZLXs0pewrKxnleKum8UBkpRqMtpVEmedcqC5MgP6otHDkpO3Z79uyCVrw3tsEpzps2W9xv0NxnccD10ZQFIStC4kl7IkISQjaT9kO2JmQ7aT9k1zNnfkMNK_qTtmRFREzEiuVAi0lYs2FNQkzP9nZPfqE5k_tSh8GexbosYhw_y4PrWtLR4qhVcTErOeH01hz_-Z_y0AjEWmkO5kIejS8&nome=guia-07-a-melodia-5)

<!-- figura: roll de=5 compassos=4 titulo="A melodia com as notas de passagem: nas batidas, as notas do acorde (o C, o F, o G); entre elas, as que ligam" -->
![A melodia e os acordes no piano roll: a flauta em cima, o piano embaixo](img/07-passagem.svg)

No piano roll, a melodia (em cima) anda sobre os acordes do piano (embaixo), e o nome de cada acorde está no alto de cada compasso. Olhe as notas que caem **nas batidas**, nas linhas verticais: no compasso do C, elas são dó, mi, sol, mi, todas do acorde de dó. No compasso do F, fá, lá, dó, lá, todas do acorde de fá.

Isso é quase uma regra: **nos tempos fortes, a melodia toca uma nota do acorde**. Ela combina com a harmonia, e o ouvido sente o acorde mesmo sem ouvir o piano.

Entre as batidas, a melodia pode usar as outras notas da escala. Elas têm nomes:

- **a nota de passagem** liga duas notas do acorde, andando por passo. Do dó ao mi, passa pelo ré. Na segunda metade do exemplo, quase todas as notas entre as batidas são de passagem;
- **a bordadura** (a nota vizinha) sai da nota do acorde, vai à vizinha, e volta: mi, fá, mi. É o que o motivo do exemplo anterior faz (sol, lá, sol);
- **a apojatura** é a nota de fora que cai **na batida**, com peso, e resolve por passo na nota do acorde logo depois. Ela soa como um suspiro, um "ai". Use com cuidado: ela é forte justamente porque é rara.

A primeira metade do exemplo soa como um exercício, quadrada. A segunda soa como uma melodia: as notas de passagem dão movimento, e as notas do acorde, nas batidas, mantêm tudo no lugar.

## A extensão

Ouça uma melodia cantada, e depois as mesmas notas tocadas no piano, cada uma numa oitava diferente.

```ferret
# A extensão: a melodia que cabe numa voz, e depois as mesmas notas espalhadas por três oitavas e meia, que ninguém canta
song tempo=88 key=C
inst voz    vox players=1
inst piano  piano
inst cordas strings vol=-8
chords c : I vi IV V
pattern canta step=1/8 oct=4
  voz : 3 - 4 - 5 - - - | 3 - 1 - 6, - - - | 4 - 3 - 4 - 6 - | 5 - - - 2 - - .
pattern pula step=1/8 oct=4
  piano : 3 - 4' - 5, - - - | 3'' - 1, - 6' - - - | 4, - 3' - 4'' - 6, - | 5' - - - 2, - - .
section canta bars=4 chords=c
  cordas : chord hold
  play canta
section pula bars=4 chords=c
  cordas : chord hold
  play pula
arrange canta pula
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=lZE9bsMwDIV3n-IBHbzELfKLwICHolMukJ2xiUSoLaqiYiRFbtOpvUYuVkiOk6VLIUCCHh_5UdQTXsGnwFavX1KC0HErjSF8HBk17Rj22BF6-ZyA0bAToyBFx9qRwkogBauj9kANKZx4BH_9UYgJ1McgOjY0SQWtsfvj9btDTTZQpmL3CNw5qdZrvPO5esuM1RBxANDLCa6lM3utpkPEGbKC4RiUWnwEa_DG7hW9tFWxzuqD-EZRo8QGvcFmi23mKAT2dqBDA7tq-rKG1KFaZEjUEnMUWKDAEkVal6RMUWA1uUvRMBpXSRnts7Q_31nu2P6BGp5xg-WR9qg9z6MwjcIqfxDjfZ4nfz42c8FydMwmN7ByHYyMj9yR12qBYRxVnWGcVzloOEjbxIZaOo-_ciuQOv9XfszIyHuye77xk_QL&nome=guia-07-a-melodia-6)

<!-- figura: roll insts=voz,piano titulo="A mesma melodia: na voz, entre o lá 3 e o lá 4; no piano, do dó 3 ao fá 6" -->
![A melodia da voz numa faixa estreita e a do piano espalhada de cima a baixo](img/07-extensao.svg)

A distância entre a nota mais grave e a mais aguda de uma melodia é a **extensão** (ou o âmbito). A melodia cantada vai do lá 3 ao lá 4: uma oitava. Qualquer pessoa canta.

A segunda tem **as mesmas notas**, na mesma ordem, cada uma em outra oitava. Os nomes são os mesmos (mi, fá, sol…), mas a melodia some: o ouvido não liga uma nota à outra quando elas estão longe demais, e ouve pontos soltos.

Uma voz comum canta bem numa faixa de uma oitava e meia, mais ou menos. Cada tipo de voz tem a sua:

| voz | faixa confortável, mais ou menos |
|---|---|
| soprano (a voz aguda de mulher) | do dó 4 ao lá 5 |
| contralto (a grave de mulher) | do fá 3 ao ré 5 |
| tenor (a aguda de homem) | do dó 3 ao lá 4 |
| baixo (a grave de homem) | do mi 2 ao mi 4 |

Uma boa melodia cabe nessa faixa, mesmo quando quem toca é um instrumento. O violino e a flauta alcançam bem mais, mas a melodia que **parece** cantável, que dá para assobiar, é a que soa mais fácil de lembrar. As cantigas e os temas de jogo que todo mundo conhece raramente passam de uma oitava e meia.

## Tudo junto

Uma melodia de oito compassos, em lá menor, com o que este capítulo mostrou.

```ferret
# Tudo junto: uma melodia em lá menor com motivo, arco, notas de passagem, pergunta e resposta
song tempo=96 key=Am
inst flauta  lead
inst piano   piano vol=-6
inst baixo   bass vol=-4
inst bumbo   kick vol=-6
inst chimbal hat vol=-12
chords pergunta : i VI VII V
chords resposta : i VI V i
pattern batida
  bumbo   : x . . . . . . . x . . . . . . .
  chimbal : . . x . . . x . . . x . . . x .
pattern p step=1/8 oct=5
  flauta : 5 - 3 4 5 - 8 - | 6 - 5 4 3 - 1 - | 7 - 6 5 4 - 2 - | 7# - - - 5 - . .
pattern r step=1/8 oct=5
  flauta : 5 - 3 4 5 - 8 - | 6 - 5 4 3 - 1 - | 5 - 4 3 2 - 7#, - | 1 - - - - - . .
section pergunta bars=4 chords=pergunta
  piano : chord 1/4
  baixo : root 1/4
  play batida p
section resposta bars=4 chords=resposta
  piano : chord 1/4
  baixo : root 1/4
  play batida r
arrange pergunta resposta
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=pZJNbsIwEIX3PsWT2GKqQIA2UhZdsq_YTxIXXGKPZTsIpF6mZ-nFqvxSqq5azWI075PnjWY8w0tTMd4aGzlDYwhG1VxpgjKoPz9glGWPkg0MR33mOciXPIflSAGVgqMQ6KDMHE75Q2MjQcGr4DhEEoHtAVEZx_nTBid1zZ-N0DZEvNbURAJqRVWvOE2WgSGfuc7lpicF6UtLCgqhB-kAGlO04KTL092L8qhNQTWOFHs9WYryyL4KtzEzaOx32O922I9wHHyC0MJRjMpbFBR1RQKTa4YLFnfxoxaYBsnu-C95snEIUbk8eXgElzFfC4y7yrCGxApplx8h8Y4NJNZIsYJE0ilbSGw6TWLZKzPILtpni29W_p9WLWvr1mY7m3daMnjJwSuoMmq2t7UX5EOeol94PspivHvWEyQPabvq7vIZPHMcJFfTdbgF3NR-Otx9--kj_qm9F-Q92YO6TT81_AI&nome=guia-07-a-melodia-7)

- **O contorno:** o primeiro compasso sobe até o lá de cima (o clímax da frase), e os dois seguintes descem, quase sempre por passos.
- **As notas do acorde:** nas batidas fortes, cada nota é do acorde do compasso. No compasso do Am, mi e mi; no do F, fá e dó; no do G, sol e ré.
- **As notas de passagem:** o ré entre o dó e o mi no primeiro compasso, o mi e o ré descendo no segundo.
- **A pergunta e a resposta:** a primeira frase para no mi (o 5), sobre o acorde de mi maior, o V. A segunda começa igual e termina no lá, a casa.
- **A nota que puxa:** o sol sustenido (`7#`) do acorde de mi maior, meio tom abaixo do lá, é a mesma nota que puxa para casa no tom menor do [capítulo 5](05-os-acordes.md#o-tom-menor). Na resposta, ela vem logo antes do lá final.

## Em resumo

- O **contorno** é o desenho da melodia: subir abre, descer fecha, o **arco** faz os dois. A nota mais alta é o **clímax**.
- A melodia anda por **passos** (notas vizinhas) e por **saltos**. Depois de um salto grande, ela volta por passos, no sentido contrário.
- A melodia se divide em **frases**, quase sempre de quatro compassos, separadas por uma respiração.
- Uma frase **pergunta** (termina fora de casa, sobre o V) e a outra **responde** (termina no 1, sobre o I). O fim de uma frase é a **cadência**.
- O **motivo** é a ideia curta que volta: repetida, em **sequência** (mais alta ou mais baixa), com outro ritmo, com outro fim.
- Nos tempos fortes, a melodia toca **notas do acorde**. Entre elas, as **notas de passagem** e as **bordaduras** ligam uma à outra.
- A **extensão** de uma melodia cantável fica em uma oitava e meia, mais ou menos.

## Para experimentar

1. No exemplo do motivo, troque o motivo inteiro (`5 5 6 - 5 - - .`) por outro seu, de três ou quatro notas, e faça a sequência nos compassos seguintes.
2. No exemplo da frase, troque o último `2` da pergunta por `1`. As duas frases terminam em casa: ouça como a música perde o "ainda não acabou".
3. No exemplo da nota de passagem, ponha uma nota de fora numa batida: troque o primeiro `1` da segunda metade por `2`. Ouça como ela pede para descer ao dó.
4. Escreva uma melodia de quatro compassos sobre `I vi IV V` que suba até um clímax no terceiro compasso e desça no quarto. Confira: nas batidas, as notas são do acorde?

**No Ferret:** o [capítulo 17](17-nota-por-nota.md) (*Nota por nota*) mostra como escrever a melodia: os graus, as notas pelo nome, os sustenidos e os bemóis, as oitavas e o `up=`, que repete o motivo mais alto sem copiar o pattern. O [capítulo 22](22-conferir-sem-ouvir.md) mostra o aviso do Ferret quando uma nota longa, num tempo forte, não é do tom nem do acorde.

**Próximo:** [8. O arranjo e a forma](08-o-arranjo-e-a-forma.md).
