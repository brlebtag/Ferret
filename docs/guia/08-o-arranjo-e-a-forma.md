# 8. O arranjo e a forma

> **Parte 1 · A música, do zero.** Este capítulo junta o que vem antes: os acordes do [capítulo 5](05-os-acordes.md), o ritmo do [capítulo 6](06-o-ritmo.md) e a melodia do [capítulo 7](07-a-melodia.md). Ele vem antes de [9. Os instrumentos e o timbre](09-os-instrumentos-e-o-timbre.md).

Você já sabe fazer uma melodia, uma sequência de acordes e uma batida. Agora falta juntar tudo: decidir **quem toca o quê**, em que altura, e em que ordem as partes da música aparecem.

Juntar as partes se chama **arranjo**. A ordem das partes, do começo ao fim, se chama **forma**. Este capítulo fala dos dois, e termina na música que mais importa para um jogo: a que repete sem cansar.

## Quem faz o quê

Ouça uma música que se monta aos poucos. A cada dois compassos, entra um instrumento novo.

```ferret
# Quem faz o quê: o baixo entra sozinho, depois a harmonia, depois a melodia, e por fim a batida
song tempo=100 key=C
inst baixo  bass
inst piano  piano vol=-4
inst flauta flute
inst bumbo  kick
inst caixa  snare vol=-4
inst chimbal hat vol=-8
chords c : I vi IV V
pattern tema step=1/8 oct=5
  flauta : 3 - - 2 1 - 2 3 | 3 - 3 - 3 - - . | 2 - 2 - 2 - - . | 3 - 5 - 5 - - .
pattern batida
  bumbo   : x . . . . . . . x . x . . . . .
  caixa   : . . . . x . . . . . . . x . . .
  chimbal : x . x . x . x . x . x . x . x .
section baixo bars=2 chords=c
  baixo : root 1/4
section harmonia bars=2 chords=c
  baixo : root 1/4
  piano : chord 1/4
section melodia bars=4 chords=c
  baixo : root 1/4
  piano : chord 1/4
  play tema
section tudo bars=4 chords=c
  baixo : root 1/4
  piano : chord 1/4
  play tema batida
arrange baixo harmonia melodia tudo
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=rVLLasMwELzrKwZ6rZM4DwgGn3rKsZfc17Yci9haV5KDE_JF_Y3-WLElm6ZQaKGIsWF2Z3ZXqye8drJBSTcw3rqP9wSMjFTPkNoZguWb0hU_o5AtKwtCRaZhregL1ciai4GRaNmgVA0IGTlVkLCsT3CyaTmNVyuc5TV9EUpbF8ogI2s90SrSjPC7cJ1GWx8oa-ocoaw7J4O2azIGzio_eyIn1RNgNRn5oM0r1WRUoyLn-b3IKzaFRY4EB1wUDkccRUvOSaOHVgnWyTaNl3tw7tKdwNRBgg0iRFgjHr8b3EdmQoQF7liPMQ_PDLFdQITFXCzcEaZ5kKDH4uH0AeEITKMiecj5rgm5Yfpk9vkBwsrcKdZhKxkZm67hbyrNhw5HPoFhdoiX21kwvYffaKblJj7rwSc8Im-z_bMN0NZ0Hdc3W7qu4H_wm9ZExpA-yaCf554aH6qJTw&nome=guia-08-o-arranjo-e-a-forma-1)

Cada instrumento que entra traz uma coisa que faltava. São quatro funções, e quase toda música tem as quatro:

| função | o que faz | quem costuma fazer |
|---|---|---|
| **o baixo** | o chão: diz ao ouvido qual é o acorde, tocando a fundamental | o baixo, o contrabaixo, o violoncelo, a mão esquerda do piano |
| **a harmonia** | o recheio: os acordes, o tapete que dá a cor | o piano, o violão, o órgão, as cordas, o pad |
| **a melodia** | a frente: a linha que se canta, a que a gente lembra | a voz, a flauta, o violino, o trompete, o sintetizador |
| **a percussão** | o motor: o pulso e o balanço | a bateria, o pandeiro, as palmas |

Um mesmo instrumento pode fazer mais de uma coisa. O piano sozinho faz o baixo com a mão esquerda e a melodia com a direita. Mas, quando há vários instrumentos, cada um fica com uma função, e eles não brigam.

Nem toda música precisa das quatro. Uma canção de ninar pode ser só melodia e harmonia. Uma música de tensão num jogo pode ser só um baixo e uma percussão. O que importa é saber **qual função está faltando de propósito**.

## A região de cada um

Repare onde cada instrumento toca, no exemplo de cima: o baixo lá embaixo, o piano no meio, a flauta em cima. Veja no piano roll, com os quatro compassos do fim:

```ferret
# A região de cada um: o baixo no grave, o piano e a harpa no meio, a flauta no agudo
song tempo=100 key=C
inst baixo  bass
inst piano  piano vol=-4
inst harpa  pluck vol=-6
inst flauta flute
chords c : I vi IV V
pattern tema step=1/8 oct=5
  flauta : 3 - - 2 1 - 2 3 | 3 - 3 - 3 - - . | 2 - 2 - 2 - - . | 3 - 5 - 5 - - .
section a bars=4 chords=c
  baixo : root 1/4
  piano : chord hold
  harpa : arp up 1/8 oct=3
  play tema
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=NY9BasMwEEX3OsWHbuMkjp1SDFqErnKB7Mey4ojIGiHJpoHcpkfpxYotezEj-G808_8HLgi6N3-_jE5DUUcYhwaMlswPwzH6QJPegeENOYYG4UHB08wGbXgHwt3SmBaF-rFjEdn1SHrwLMvjEU_9kt_CuJjWtWgpxizkreszsZVFnUE-Am9H9czgM4P12N2OSQv14NBFKDS4YjK43nATnlLSwc0OCDFpL8vDF1gleRbY_jeoUKDACeXSK7wXZasCe7xxWliurMzsvFaBvYhaJcMOhJZClDWyJakE1rQNAnNCeajFFrTJU3iw7QTWrA0oeIwem9tqnrf0WoIICoFcr0HiHw&nome=guia-08-o-arranjo-e-a-forma-2)

<!-- figura: roll titulo="Cada um na sua faixa: o baixo embaixo, o piano e a harpa no meio, a flauta em cima" -->
![O piano roll do arranjo: o baixo embaixo, o piano e a harpa no meio, a flauta em cima](img/08-roll-regioes.svg)

O piano roll fica dividido em faixas, quase sem notas umas em cima das outras. As notas vão de grave a agudo como as teclas do piano, e o arranjo usa três regiões:

- **O grave** (abaixo do dó 3): o baixo. Uma nota de cada vez, quase sempre a fundamental.
- **O meio** (do dó 3 ao dó 5): a harmonia. Os acordes e os arpejos.
- **O agudo** (do dó 5 para cima): a melodia, os enfeites, o brilho.

Cada instrumento na sua faixa é o jeito mais simples de fazer todos se ouvirem. Duas notas na mesma altura, em dois instrumentos, viram uma coisa só para o ouvido, e o mais forte cobre o mais fraco.

Por que o baixo toca uma nota só, e não o acorde? Notas graves juntas, perto umas das outras, embolam: o som fica turvo, como uma lama. Por isso os acordes moram no meio, com as notas espaçadas, e o grave fica com uma linha só.

## Quando todos brigam

Agora ouça o contrário. O sino toca a melodia baixinho, e um tapete forte segura os acordes bem na altura dele.

<!-- aviso: some -->
```ferret
# Quando todos brigam: o tapete forte toca na mesma altura do sino, e a melodia some no meio dos acordes
song tempo=100 key=C
inst baixo  bass
inst tapete pad vol=4 cut=5000 voices=7
inst sino   bell vol=-14
chords c : I vi IV V
pattern tema step=1/8 oct=5
  sino : 3 - - 2 1 - 2 3 | 3 - 3 - 3 - - . | 2 - 2 - 2 - - . | 3 - 5 - 5 - - .
section a bars=4 chords=c
  baixo  : root 1/4
  tapete : chord hold oct=4
  play tema
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=NU-7bsMwENv1FQS61omdB1oY0NQpY5fsZ-maCJV1hnQOGiAfX1hOBt5AEkfyDd8zJS9Q8VIw5HChsYdAaWJl_EhWhoojJMLIZSRQ1DkTvKCEJO9gLEoUHwhFRkYSjBwEy0dykj0XUyRdoDxOYru2xS_f7ZcJqSgGCn8CDFTKSjyjJ_K4SbQHuFntsW1b3CQ4LvZj9S3pAAaOsRqb7mDcVbIvcOhxwi3gdMbZTKTKOS3xhKI82W77CXFqjwbrmx57NGiwQ1fvHo_KvNBggwd2VVuxMot2fKLBxhR2GiSBMFAuS_dayDqD19AeWUTRbQ8Gr6396sNVoq_FFm2KdK-dDeVM6cIg8w8&nome=guia-08-o-arranjo-e-a-forma-3)

A melodia ainda está lá, nota por nota, mas fica difícil de seguir. O tapete soa nas mesmas alturas, muito mais forte, e cobre o sino. O Ferret confere isso e avisa: nos compassos 2 a 4, o sino **some**, e o tapete fica uns 17 dB acima dele, justo na faixa em que o sino soa mais.

Há três saídas, e todo arranjador usa as três:

1. **Mudar a força:** o acompanhamento toca mais baixo que a melodia. Aqui, é o que resolve: com o tapete em `vol=-6`, o aviso some.
2. **Mudar a altura:** um dos dois muda de oitava, e cada um volta para a sua faixa. Ajuda muito quando os dois têm força parecida.
3. **Abrir espaço no tempo:** quando a melodia toca, o acompanhamento segura ou espera; quando a melodia respira, ele responde.

## O tapete, a resposta e o enfeite

Além das quatro funções, um arranjo costuma ter partes menores, que enchem sem atrapalhar:

- **O tapete** (o pad): um acorde longo, macio, que fica no fundo. Quase não se nota, mas, quando sai, a música fica vazia.
- **A resposta** (a contramelodia): uma segunda linha que toca quando a melodia para, como alguém que responde na conversa.
- **O enfeite**: um arpejo rápido, um sino, um brilho no agudo, de vez em quando.

Ouça a melodia sozinha com o baixo, e depois com o tapete e a resposta:

```ferret
# O tapete e a resposta: a mesma melodia, primeiro só com o baixo, depois com o tapete no fundo e o violino respondendo
song tempo=90 key=Am
inst baixo   bass
inst tapete  strings vol=-10
inst flauta  flute
inst violino violin vol=-4
chords c : i VI III VII
pattern tema step=1/8 oct=5
  flauta : 1 - 2 - 3 - - - | . . . . . . . . | 5 - 4 - 3 - - - | . . . . . . . .
pattern resposta step=1/8 oct=4
  violino : . . . . . . . . | 5 - 6 - 5 - 3 - | . . . . . . . . | 2 - 3 - 2 - 7, -
section so bars=4 chords=c
  baixo : root 1/4
  play tema
section cheio bars=4 chords=c
  baixo  : root 1/4
  tapete : chord hold
  play tema resposta
arrange so cheio
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=fZFNasMwEIX3OsWDbqM2bpz-GLzo0qvuslfsSSJqa4RGCQ3kVj1CL1Zs2aYppAxoYDTzzdPTHd4RjadIIBgEEs8STQGDjqTrz5YbaxbwwXZkA0O-v1BzB8bW2E9eoCHPVsbaCHOM3dE1DALjZLm1jhPdNeQaVsJuj0id5_J1iQ86l2-dsk5iogLYGpFUGZmQGKzbC07cljpbpstda47RALv2GCmVpn0pp_Zc1QcOjaBGAYtNhaqqsKkq5U2MFFwvxkAi-TJ7eAHXsVwrTPgCGTQeobGCHuKC-z9xwRoa-X8987LJ6OuFucIsvrjBf4Ie8uqGhkljn58X0EqojpYdpP-wIGWO5ERZK4xmFwjMEdlDL8C35jyYMU_WB7K3h6-nx78qUh8O3Da_mfPDlQnBuD31sga--gE&nome=guia-08-o-arranjo-e-a-forma-4)

<!-- figura: roll de=5 compassos=4 titulo="A flauta toca nos compassos ímpares; o violino responde nos pares, mais embaixo" -->
![A flauta e o violino se revezam: um toca enquanto o outro espera](img/08-roll-resposta.svg)

No piano roll, a flauta e o violino nunca tocam ao mesmo tempo: um fala, o outro escuta. E o violino fica um pouco mais embaixo que a flauta, então, mesmo que se encostassem, cada um teria a sua faixa.

## Entrar e sair: a energia

Um arranjo não fica igual do começo ao fim. Ele **cresce** e **diminui**, e o jeito mais forte de fazer isso não é o volume: é quantos instrumentos tocam.

- Com poucos instrumentos, a música fica íntima, calma, esperando.
- Com todos, a música fica cheia, forte, o ponto alto.
- Tirar a batida de repente é uma surpresa: a música "respira", e a volta dela soa maior.

Ouça a mesma sequência de acordes três vezes: só o tapete, depois o tapete e o arpejo, e por fim tudo, com a batida.

```ferret
# Entrar e sair: os mesmos acordes três vezes, cada vez com mais instrumentos, e a batida só no fim
song tempo=110 key=Em
inst tapete  pad vol=-6
inst harpa   pluck vol=-4
inst baixo   bass
inst bumbo   kick
inst caixa   snare vol=-4
inst chimbal hat vol=-8
chords c : i VI III VII
pattern batida
  bumbo   : x . . . . . . . x . x . . . . .
  caixa   : . . . . x . . . . . . . x . . .
  chimbal : x . x . x . x . x . x . x . x .
section calmo bars=4 chords=c
  tapete : chord hold
section meio bars=4 chords=c
  tapete : chord hold
  harpa  : arp up 1/8
section cheio bars=4 chords=c
  tapete : chord hold
  harpa  : arp up 1/8
  baixo  : root 1/8
  play batida
arrange calmo meio cheio
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=pVHLasMwELzrKwZ6TR-BUILAxxz8A7mvZTUWtrRCKwenn9RrPyE_Vhw_SgqFQlkWxOzOzuzqAYeQEyVYCLmkwQJvxbOADKfaCnK6fgjO9t3KBoZqGt8w7OHJCVyQnHpvQ2bZwIJQUXY1Qa6fCIw355VwOCFbH7nYbl_Q2ktx8GpkIlO02QKRapy5Kx5fJ7yhFAlA7HrTTpXdVKnIDQygIpEZ6X01Iq0z7YQYcsPIlkDJ3rFN43xFHRrKE75XpuFUCww0HI4lyrLEsSxVpJxtCvM-CquOxoCnuxjmnENhdaDven5y5t7Zk17n_JJKrMmOAwx1nlFRkmKHyX9hFJZr6glDw129crx1f6VgOb8GpYg-Yvu8_xZv_jsJyydqJOY8Y7Gjy3JsSonCyc6L3qzfZNUX&nome=guia-08-o-arranjo-e-a-forma-5)

O tapete é o mesmo nos doze compassos. O que muda é o que está **em volta** dele. É assim que um arranjador conta uma história sem mudar os acordes.

## A forma: as partes da música

Agora a outra metade do capítulo: a ordem das partes. Ouça uma música curta, com começo, meio e fim:

```ferret
# A forma: a introdução, o A, o refrão, a ponte e o fim, cada parte com os seus acordes
song tempo=104 key=C
inst baixo  bass
inst piano  piano vol=-4
inst flauta flute
inst bumbo  kick
inst caixa  snare vol=-4
chords verso   : I vi IV V
chords refrao  : IV V I vi
chords ponte   : vi V
chords fim     : I
pattern verso step=1/8 oct=5
  flauta : 3 - - 2 1 - 2 3 | 3 - 3 - 3 - - . | 2 - 2 - 2 - - . | 3 - 5 - 5 - - .
pattern refrao step=1/8 oct=5
  flauta : 6 - 6 - 5 - 4 - | 5 - - - 2 - - . | 3 - 4 - 5 - 8 - | 6 - - - 5 - - .
pattern batida
  bumbo : x . . . . . . . x . x . . . . .
  caixa : . . . . x . . . . . . . x . . .
section intro bars=2 chords=verso
  piano : chord hold
section a bars=4 chords=verso
  baixo : root 1/4
  piano : chord 1/4
  play verso
section refrao bars=4 chords=refrao
  baixo : root 1/8
  piano : chord 1/8
  play refrao batida
section ponte bars=2 chords=ponte
  baixo : root hold
  piano : chord hold
section fim bars=1 chords=fim fermata=2
  baixo : root hold
  piano : chord hold
arrange intro a refrao ponte fim
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jVLLTsMwELznK0bi2hRSAqoi5VBx6g_0vkmcYjXxRrZTFal_w4EP4cdQ_ChqCghZ6ygzO2Pveu-wQcu6pwIEqazmZvz8-HznBRibadOi1e6fMLCyAgKMVvYL1NQQBtJWoOYebGDEaEA160aYxLDaw4p-4DJ7yHEQb-VLIpWxqEieGKjIGA8MkhQjfI7clWnuibaj0RLabrQiaMe-YuAg64MHapInAowiLaK2fmXdGByFNgygwBZHie0Ou0hNVRE7aoed4yPlq5yoo_wWtLIHvFcykLVCq-BvrBjK7H4Nrm35lCBeusAjUqRYIXP7I84OiZFiiTNWjvPhkYl7CpFieTktXPn3456RupiEOVKcg8XcPA85a5fzHHLmx1VkZUMJQscLnLC8WqcQYSUIT1FcZcwVU6YRtZWs_LyhIm3KFXyfS9fTJM5C4WG8ctdcZOQl-Vzix6qAZrbI7vMbl4B19Oaf7uIYWntt68Fb3_UPvuvoe3FyzYv-fqSuC3XY3N3V-Wfx0xw6oywaTUgrdE-WytX_DUlrUnsRHoHizf1VW9knXw&nome=guia-08-o-arranjo-e-a-forma-6)

<!-- figura: roll compassos=13 largura=760 titulo="A forma inteira: a intro (1–2), o A (3–6), o refrão (7–10), a ponte (11–12) e o fim (13)" -->
![A forma no piano roll: a introdução, o A, o refrão, a ponte e o fim](img/08-roll-forma.svg)

Cada parte tem um nome e um trabalho:

| parte | o que faz | no exemplo |
|---|---|---|
| **a introdução** | prepara: mostra o tom e o andamento antes da melodia | dois compassos de acordes segurados |
| **o A** (a estrofe, o verso) | conta: a melodia principal, mais calma | a flauta com o tema, o piano marcando o tempo |
| **o refrão** | o ponto alto: a parte que todo mundo lembra, que volta igual | outra melodia, mais aguda, a batida, o baixo mais rápido |
| **a ponte** | o contraste: uma parte diferente, que faz o refrão soar novo quando volta | outros acordes, sem melodia, sem batida |
| **o fim** | fecha: para no I, quase sempre segurando | o dó maior, com a última nota segurada mais um pouco |

Repare no piano roll: o refrão fica **mais alto** e **mais cheio** que o A. A melodia sobe, as notas do baixo ficam mais curtas e mais juntas, e a batida entra. A ponte esvazia de novo. A forma é feita de **contraste**: uma parte só soa grande se a de antes foi menor.

### As letras: A, B, AABA

Os músicos escrevem a forma com letras. Cada letra é uma parte; uma letra que volta é a mesma parte, de novo.

- **AABA:** o A duas vezes, um B de contraste, e o A de volta. É a forma de muitas canções antigas e de jazz.
- **ABAB** (estrofe, refrão, estrofe, refrão): a forma da canção pop. Muitas vezes com uma ponte (C) antes do último refrão: ABABCB.
- **ABA:** uma parte, uma diferente, e a primeira de novo. A volta do A soa como chegar em casa, como o I do capítulo 5.

Uma parte que volta quase igual, com uma mudança pequena, ganha um apóstrofo: **A'** (lê-se "A linha"). O mesmo tema, mas com outro fim, ou uma oitava acima, ou com mais instrumentos.

## Repetir e variar

A repetição é o que faz a gente lembrar de uma música. A variação é o que faz a gente continuar ouvindo. Uma música boa tem as duas: repete o bastante para ficar familiar, e muda o bastante para não cansar.

Ouça o mesmo tema duas vezes. Na segunda vez, ele vem uma terça acima, com a harpa por baixo e o fim mudado.

```ferret
# Repetir e variar: o A e o A'. O mesmo tema, mas na segunda vez uma terça acima, com a harpa e outro fim
song tempo=96 key=G
inst baixo  bass
inst piano  piano vol=-6
inst harpa  pluck vol=-6
inst flauta flute
chords c   : I IV V I
chords c2  : I IV V V
pattern tema step=1/8 oct=5
  flauta : 1 - 2 - 3 - 1 - | 4 - 3 - 2 - - . | 5 - 4 - 3 - 2 - | 1 - - - - - - .
section a bars=4 chords=c2
  baixo : root 1/4
  piano : chord hold
  play tema
section a2 bars=4 chords=c
  baixo : root 1/4
  piano : chord hold
  harpa : arp up 1/8
  play tema up=2
arrange a a2
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=lZA9bgIxEIV7n-JJKdJkQbsBlKzkIlVEFSkF_WAGsNj1WP5BIeI-OUguFu0uBEgXWbLHb54-j98d3tlzsgGMPQVLoYbgBdzt9yO8oeXYChK39ICWIhwh8ia7FWHPn8gtIXH4_iKQsZ3JSAvCloKnDpNTEKxtq6K4Tcfxop9n2PFBvyrrYsKS7IcAS4pxELwlJzgde2l0MRsaAxS-yWZ301g3lBNh3eTEymwlrCIMgBpzzBdYYP6rVlfqQnlKiYPr_4eY2Oty_AQxSU8VztgaJQpUKPCIoq-PmJxunVpghCOmKG7UY--8rJGKbJIVB8KSQtQTDDNpUymcUqgRRBLK8USdA6gHG7bSrDqxoUM_7gVX_eX9AzdEWoOCR_Yox0_XbyB7XSkKgdyGQaBK_QA&nome=guia-08-o-arranjo-e-a-forma-7)

O primeiro A termina no V, perguntando (como no capítulo 5). O A' sobe a melodia, ganha a harpa e termina no I, respondendo. O ouvido reconhece o tema, e ainda assim ouve algo novo.

Alguns jeitos de variar sem perder o tema:

- **mudar a altura:** o tema uma terça ou uma oitava acima;
- **mudar quem toca:** o tema passa da flauta para o violino;
- **mudar o acompanhamento:** os mesmos acordes, mas do segurado para o arpejo;
- **mudar o fim:** a primeira vez pergunta (no V), a segunda responde (no I).

## A música que repete sem cansar: o loop do jogo

Num jogo, a música não tem fim: o jogador pode ficar dez minutos na mesma fase. A música toca uma **introdução** uma vez e depois repete uma parte para sempre. Essa parte que repete se chama **loop** (a volta).

Ouça uma música de fase: a introdução toca uma vez, e o A e o B repetem.

```ferret
# O loop do jogo: a intro toca uma vez; depois o A e o B repetem. O B termina no V, que puxa de volta para o A
song tempo=96 key=Em
inst tapete pad vol=-6
inst baixo  bass
inst harpa  pluck vol=-4
inst sino   bell vol=-2
chords verso : i VI III VII
chords ponte : iv i V V
pattern tema step=1/8 oct=5
  sino : 5 - - 3 1 - - . | 3 - - 5 6 - - . | 5 - 3 - 2 - 1 - | 2 - - - - - - .
section intro bars=2 chords=verso
  tapete : chord hold
section a bars=4 chords=verso
  tapete : chord hold
  baixo  : root 1/4
  harpa  : arp up 1/8
section b bars=4 chords=ponte
  baixo  : root 1/8
  harpa  : arp updown 1/8
  play tema
arrange intro a b loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jVK7bsMwDNz1FQd0rRM4L6QuPDRAB0_ZstM2kbixRVWS06TIxxeW4hRoOxQaRNzxjtRBD9iiFTGoBW-ylwyERnsr8FIR-o5w4s9n1GykcRC8gCHYwLJhz90EW2zg2XaNJmjB7hHvPcP0Z0LNOEnrCYYsDVrlRO_huTOSP61w5Ev-2qlGOw9Pgx8M1YMmT1YRLqk5C1CScxE4kDUEmLavjrFzEQnXaAFQcttGfKaqg9ja4cTWCTI02BUoigK7ohg5I9rzwJ0GGjtlyHu2eliS4DybPJ2uIZXPlwpxSIYlEiSYIw33BFfMQ7XE6o4sQ0eCGZLQdw3V95kox5VvRN_yLsm6fIa4Vx52VhhjySKOg7T1XUdRs_iPBmOSGayIRzpdKIxhZiBr0Buk0_XdvfzhHpL6w2f926eWD31jTEuXkKUia0nv-fZaQhn-XU7qCw&nome=guia-08-o-arranjo-e-a-forma-8)

O `loop=a` diz onde a volta começa: depois do B, a música volta para o A, e não para a introdução. O Ferret grava a música inteira e, junto, só a parte que repete, pronta para emendar nela mesma.

Uma música de loop tem regras um pouco diferentes de uma canção:

- **Não tem fim.** O último compasso do loop não fecha: ele termina no V, ou num acorde que pede o próximo, e o primeiro compasso do loop é a resposta. No exemplo, o B termina em `V V`, e o A começa no `i`: a pergunta e a resposta de novo, a cada volta.
- **Não tem ponto alto demais.** Um refrão enorme, ouvido pela vigésima vez, cansa. O loop do jogo fica num meio-termo: cheio o bastante para dar vida à fase, calmo o bastante para ficar no fundo.
- **Tem variação dentro.** Um loop de quatro compassos cansa em um minuto. Com duas partes (o A e o B, como no exemplo), ou com uma melodia que entra só na segunda metade, o ouvido demora muito mais para cansar.
- **A melodia respira.** Uma melodia que nunca para gruda no ouvido e incomoda. Deixar partes só com o acompanhamento (como o A do exemplo) dá descanso.
- **A emenda não se ouve.** O som do fim (o eco, as notas soltando) continua no começo da volta seguinte. O Ferret soma essa cauda de volta no começo do loop, para a emenda não ter estalo.

O capítulo 21 (*A forma e o jogo*) mostra o resto: as camadas que o jogo liga e desliga, e os trechos que trocam no compasso certo.

## Em resumo

- O **arranjo** decide quem toca o quê. As quatro funções: o **baixo** (o chão), a **harmonia** (o recheio), a **melodia** (a frente) e a **percussão** (o motor).
- Cada instrumento na sua **região**: o baixo no grave, a harmonia no meio, a melodia no agudo. Dois instrumentos na mesma altura brigam, e um some.
- O grave leva uma nota só; os acordes ficam no meio, espaçados.
- O **tapete**, a **resposta** e o **enfeite** enchem sem atrapalhar.
- A **energia** cresce com mais instrumentos e cai com menos. Tirar a batida faz a volta dela soar maior.
- A **forma** é a ordem das partes: a introdução, o A, o refrão, a ponte e o fim. As letras (AABA, ABAB) escrevem a forma.
- A música precisa de **repetição** para ser lembrada e de **variação** para não cansar.
- O **loop** do jogo não tem fim: o último compasso pede o primeiro, e a música tem variação dentro dela.

## Para experimentar

1. No exemplo de [Quando todos brigam](#quando-todos-brigam), troque o `vol=4` do tapete por `vol=-6`. O sino volta a aparecer, e o aviso some. Depois, em vez disso, suba o sino para `vol=-2`.
2. No exemplo da forma, troque a ordem no `arrange`: `arrange intro a refrao a refrao ponte refrao fim`. A música fica mais longa, e a forma vira ABAB com ponte.
3. No exemplo de [Entrar e sair](#entrar-e-sair-a-energia), ponha a seção `meio` de novo no fim (`arrange calmo meio cheio meio`). Ouça como a música respira depois do ponto alto.
4. No exemplo do loop, troque `chords ponte : iv i V V` por `chords ponte : iv i i i`. O B passa a terminar em casa, e a volta para o A fica menos natural.

**No Ferret:** o capítulo 19 (*As seções*) mostra tudo o que uma seção muda (o tom, o andamento, o timbre); o capítulo 20 (*A orquestra*) mostra como repartir um acorde entre vários instrumentos; o capítulo 21 (*A forma e o jogo*) mostra o `arrange`, o loop, as camadas e o Godot.

**Próximo:** [9. Os instrumentos e o timbre](09-os-instrumentos-e-o-timbre.md).
