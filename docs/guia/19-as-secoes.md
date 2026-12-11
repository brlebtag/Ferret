# 19. As seções (`section`)

> **Parte 2 · O Ferret, tudo o que ele faz.** Este capítulo usa o que [8. O arranjo e a forma](08-o-arranjo-e-a-forma.md) ensina (a música feita de trechos que mudam), o `song` do [capítulo 13](13-a-musica.md), o `pattern` do [capítulo 17](17-nota-por-nota.md) e os geradores do [capítulo 18](18-os-geradores.md). Ele vem antes do capítulo 20 (*A orquestra*), que mostra a força do músico e os jeitos de tocar.

Uma música não toca igual do começo ao fim. O verso é calmo, o refrão abre, a ponte muda de tom, o fim freia. No Ferret, cada trecho desses é uma **seção** (`section`): um bloco de compassos com os seus acordes, os seus instrumentos e o seu jeito de soar. O `arrange` diz a ordem em que as seções tocam (o [capítulo 21](21-a-forma-e-o-jogo.md) explica o `arrange`, o loop e o jogo).

Este capítulo mostra tudo o que uma seção muda: quem toca, o tom, o andamento, o compasso, o timbre e o som que balança no tempo da música.

## A linha da seção

```text
section refrao bars=8 chords=refrao tempo=100
  piano : chord 1/4
  baixo : walk 1/4
  play bateria
```

A primeira linha dá o nome da seção e as opções dela. As linhas recuadas, embaixo, dizem o que toca. As opções da primeira linha:

| opção | padrão | o que faz |
|---|---|---|
| `bars=` | `4` | quantos compassos a seção tem |
| `chords=` | (nenhum) | a lista de acordes da seção (um `chords` do [capítulo 16](16-os-acordes-no-ferret.md)). Os geradores precisam dela |
| `key=` `mode=` | os do `song` | outro tom, ou outro modo, só nesta seção |
| `tempo=` | o do `song` | outro andamento só nesta seção (`tempo=96`), ou um que muda ao longo dela (`tempo=96>70`) |
| `meter=` `beats=` | os do `song` | outro compasso só nesta seção (`meter=7/8`) e os grupos dele (`beats=2+2+3`) |
| `rubato=` | o do `song` | o andamento que respira só nesta seção, de 0 a 0.5 |
| `fermata=` | (nenhuma) | o último tempo da seção segura mais estes tempos, de 0.5 a 8 |

Cada uma tem a sua parte neste capítulo. Fora da seção, vale o que o `song` diz.

As linhas recuadas são de três tipos:

1. **um gerador** (`piano : chord 1/4`): o Ferret escreve as notas a partir dos acordes. É o [capítulo 18](18-os-geradores.md);
2. **um `play`** (`play bateria`): toca os patterns escritos nota por nota;
3. **uma linha só do timbre** (`baixo : cut=400>4000`): não toca nada, só muda o som do instrumento nesta seção. Está em [O timbre numa seção](#o-timbre-numa-seção).

No lugar do instrumento, a linha pode ter um grupo (`cordas : chord hold`), que reparte o acorde entre vários instrumentos. Isso é da orquestra, no [capítulo 20](20-a-orquestra.md).

## Quem toca em cada seção

A regra mais simples de todas: **numa seção, toca só quem está escrito nela.** Um instrumento que não aparece fica quieto. É assim que o arranjo cresce e diminui.

```ferret
# Duas seções: no verso, só o piano e o baixo, segurados; no refrão, o piano marca o tempo, o baixo anda e a harpa entra
song tempo=96 key=C
inst piano piano
inst baixo bass
inst harpa pluck vol=-6
chords verso : I vi IV V
chords refrao : IV V iii vi
section verso bars=4 chords=verso
  piano : chord hold
  baixo : root hold
section refrao bars=4 chords=refrao
  piano : chord 1/4
  baixo : walk 1/4
  harpa : arp up 1/8 oct=5
arrange verso refrao
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=ZY9BTsMwEEX3PsWX2BZVlUoFQVmVTS-Q_TQxiZXUY804Ac7DggMgTpCLocQuArGx5Dd_nr9v8DSSQu38MX9ZLeAZkxXlDXT-BCM48gwLxpnc64JtOwo1rI9LVuyzzO-8-UleSGoCI9pLWPG6BvINwYLQkQSC9VHIKPs2BcuHA3r7Vh6N8xqzaj0TSJIzqaZ7soRhrHtMPJS3B1N3LI2m8ihwwuRwqlBdB0tTWicVKjjnMDmjto6Ofd46k2i5R1ooV2aQyxQJo-OhMciFCghzTOyqyu_8dSX4T7bb7n-5XmjoM0r_K0ASMAbstvfgOpZ3hkTItzYXztpv&nome=guia-19-as-secoes-1)

A harpa existe desde o começo (o `inst`), mas só toca no refrão. O piano e o baixo tocam nas duas seções, cada vez com um gerador diferente: segurados no verso, andando no refrão. Cada seção também tem os seus acordes (`chords=verso`, `chords=refrao`).

## O `play`: os patterns numa seção

O `play` toca um ou mais patterns ao mesmo tempo: `play batida tema` toca os dois juntos. Ele tem três opções, que valem só ali:

| opção | o que faz | exemplo |
|---|---|---|
| `vel=` | multiplica a força de todas as notas dos patterns | `play tema vel=0.7` |
| `up=` | sobe todas as notas alguns graus na escala do tom, sem copiar o pattern | `up=2` (uma terça acima), `up=-2` (abaixo), `up=7` (uma oitava) |
| `with=` | toca as notas em outro instrumento | `with=flauta` (no [capítulo 20](20-a-orquestra.md#a-melodia-dobrada-with)) |

```ferret
# O play com up=: o mesmo tema, uma terça acima e mais fraco na segunda seção, sem copiar o pattern
song tempo=100 key=C
inst flauta flute
inst piano  piano vol=-4
chords c : I vi IV V
pattern tema step=1/4 oct=5
  flauta : 1 2 3 - | 3 2 1 - | 1 2 3 5 | 2 - - .
section a bars=4 chords=c
  piano : chord hold
  play tema
section b bars=4 chords=c
  piano : chord hold
  play tema up=2 vel=0.7
arrange a b
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=lZA9bgIxEIV7n-JJaVmyuyyKtJKrVFTp6AczgBXbY9leJCRuk4KDcLHILKRP9Uaf9H40b_hCdHSBEY8p6hECz9kLCntaYPKEwul-I5CxnsDwZDMOiYwgEDIfp7Cver_df2SBzB5GoqUEQaRSOAWVJRxrYhTdtS2--aI_lQ254OBoKoSDmwrPJFoKgqecxelmUOYkaZ9hMGKDs8Vmi616hj-WIheOunsfIKbotcIreESHHis0uGKFHt3jmtkaV_Ro0GCpMptiJYCwo5T1gLlSG_WaMs4IJ3H7CuvXavWfdfdva_14jzM73S4_FKVE4ch1gvoF&nome=guia-19-as-secoes-2)

<!-- figura: roll insts=flauta largura=760 titulo="play tema e, na seção b, play tema up=2: o mesmo desenho, dois graus acima" -->
![O tema na seção a e, na seção b, o mesmo tema dois graus acima](img/19-play-up.svg)

O `up=2` sobe **graus da escala**, e não meios-tons: o dó vira mi, o ré vira fá, o mi vira sol. Por isso o tema continua dentro do tom, e o desenho fica igual. As notas escritas com nome (`A4`) sobem junto, pela escala; a bateria fica onde está.

Para dobrar uma melodia (a mesma melodia, em duas alturas), escreva duas linhas `play` do mesmo pattern: `play tema` e `play tema up=7`.

## O tom e o modo de uma seção

### Outro tom: `key=`

Uma seção com `key=` toca em outro tom. Os graus dos patterns (`1 2 3`) e os acordes escritos em graus (`I vi IV V`) mudam de nota junto; os escritos com nome (`Dm`, `A4`) ficam onde estão.

```ferret
# O tom de uma seção: o mesmo tema e os mesmos graus, primeiro em dó, depois um tom acima, em ré
song tempo=100 key=C
inst piano keys
inst baixo bass
inst sino  bell vol=-6
chords c : I vi ii V
pattern tema step=1/4 oct=5
  sino : 5 3 4 2 | 3 1 2 7 | 1 - 3 - | 5 - - .
section a bars=4 chords=c
  piano : chord hold
  baixo : root 1/2
  play tema
section b bars=4 chords=c key=D
  piano : chord hold
  baixo : root 1/2
  play tema
arrange a b
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=nZA9TsNAEEb7PcWTaGOI8wOSpa2goaKjX9urZIXXY-1sIiLlNhSImiP4YshxREFJ-X0zevM0N7yQJdJ6DtGhfvwcP6RCiF6jkH10eETnrOySO-iCIYXoQxJ8pB2_F7R-kKAc4gXnmhDdYhqm8cuo9LuJNIgtl0ve_Mk-mtBrZgiul6nQOdcuvAu102vW0AvUvus4SmeLe9PsJbVKQ8Uzx0AIvJrB5exTP9tq9oMt7zZIk-3WMEMqtqzZsOLMmpIVD5wpKVhTcGZLQcGtUd_kID2O2iW1G-aDtjFcbau5Yi9da7gqVySRTHm3mvY6d7q4_NLqv7TLE57-xXQpuX7nJ0PzAw&nome=guia-19-as-secoes-3)

<!-- figura: roll titulo="key=D na seção b: tudo sobe um tom, a melodia, os acordes e o baixo" -->
![A mesma música em dó e, na seção b, em ré: tudo sobe um tom](img/19-key.svg)

No piano roll, a seção b é a seção a, dois meios-tons acima: a melodia, os acordes e o baixo. Os acordes ganham os nomes do tom novo (D, Bm, Em, A). É a **modulação** do [capítulo 4](04-as-escalas-e-o-tom.md): a música que sobe um tom no último refrão, para dar uma energia nova.

O tom da seção vale também para o `up=` do `play` e para o `follow=chord` do pattern. O aviso de nota fora do tom olha o tom de cada compasso: na seção b, o fá# é do tom.

### Outro modo: `mode=`

O `mode=` troca a escala sem trocar a nota de partida. Os mesmos graus caem em notas um pouco diferentes:

```ferret
# O modo de uma seção: os mesmos graus em ré menor e depois em ré dórico, com o si natural
song tempo=92 key=Dm
inst piano keys
inst flauta flute
chords c : i iv i iv
pattern tema step=1/8 oct=5
  flauta : 1 2 3 4 5 - 6 - | 5 - 4 - 3 - - . | 1 2 3 4 5 - 6 - | 5 - - - - - - .
section a bars=4 chords=c
  piano : chord hold
  play tema
section b bars=4 chords=c mode=dorian
  piano : chord hold
  play tema
arrange a b
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=hZBBasNADEX3c4oP3dYpSZzSGmaXfc-gzCjOUM_IjMaFQG7TRem6R_DFiu02hUIpAiE99D8f3eAJUbzAM4ZIUB7fxldpIIrIGkXRZhoUHJHHd0ROksHw3Eu4Uj9-5ODkFk4iBBqQqAyZOqOSWhSOvdjHDZ75bPfRhKQFfaAkE9FlP3Y0FMKxGwobd5LsFQ4NAsLL3ExPpXBOkx1BC_d2ffcAccXuDL71DdbYYIsaO1S4R4XLPNWosEWFCitc_rj5qZVRdiVIAuFAWW2NJZJ1Bl_RmwXhJJ2fYEfnOdpVevgtnT7N1ksOlP63oZwptTwlMJ8&nome=guia-19-as-secoes-4)

Na seção a, o grau 6 de ré menor é o si bemol. Na seção b, no modo dórico, o mesmo 6 é o si natural: a frase ganha a cor mais clara do dórico. Os acordes ficam iguais: o `iv` minúsculo pede o acorde menor, Gm, nos dois modos. O `--at 5` mostra: `D5 E5 F5 G5 A5 B5`.

Valem todos os modos do `song` ([capítulo 13](13-a-musica.md)), também os da música árabe e indiana: `mode=bayati` numa seção troca o maqam só ali. O `tuning=` (o pelog, o slendro, a afinação justa) vale a música inteira, e não muda numa seção.

## O andamento de uma seção: `tempo=`

`tempo=130` numa seção faz ela correr mais (ou menos) que o resto. Com dois números, `tempo=110>70`, o andamento muda ao longo da seção: de 110 até 70 é o **rit.** (ritardando, a música que freia); de 90 a 120 é o **accel.** (accelerando, a música que acelera).

```ferret
# O andamento de uma seção: a seção b corre mais, e o fim freia de 110 até 70
song tempo=110 key=G
inst violao nylon
inst baixo  bass
chords c : I V vi IV
section a bars=4 chords=c
  violao : strum x . x x . x x .
  baixo  : root 1/4
section b bars=4 chords=c tempo=130
  violao : strum x . x x . x x .
  baixo  : walk 1/4
section fim bars=4 chords=c tempo=110>70
  violao : strum 1/2
  baixo  : root 1/2
arrange a b fim
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=ldCxagMxDAbg3U_xQ9fQnNNA4OC6hkzdsst3SmpytorlJJfn6VD6HPdixYRLaUmHLkII6UPSA15AsaPAMQs6xjEQlMeP8V1q3FI4tJISI5DXGRiCnQ_YJfZUpqytQHn8xKoyKnGPzOFNmlI-8KVZGx814-SlJ0G89BKvFUd-EMCRqmlfJXWKFjU22OLksdka5TZ7iSA4Stosce1qWoOJq6E5HQMGPGL4jgaTXiOJZNj58sa539y08FP1L_hM_eEHXL7yB22r59Ud3c4Xd1ZdGEqJ4p7L5UU1Xw&nome=guia-19-as-secoes-5)

- **O `tempo=110>70` anda em linha reta,** tempo a tempo, de um número ao outro. Os compassos do fim ficam cada vez mais longos: o `--at 11` diz que o compasso 11 vai de 0:20,9 a 0:23,8, quase três segundos, contra pouco mais de dois no começo da música.
- **O balanço e o tempo solto** (`swing=`, `loose=`) contam no andamento de cada compasso. **O eco no tempo** (`echo=1/8.`) e o chorus seguem o andamento do `song`.
- **A folha, o `--at`, o `--info` e o estúdio** contam os compassos pelo andamento de cada um.
- **Na música do jogo,** cada trecho ganha o andamento da sua seção. Com o andamento que muda (`110>70`), o Godot conta os compassos com um andamento só, e a troca no meio do trecho não cai no compasso; o `-o musica.tres` avisa. O [capítulo 21](21-a-forma-e-o-jogo.md) explica.

## O compasso, o rubato e a fermata

```ferret
# O compasso de uma seção: uma introdução livre, uma dança em 7/8 e um fim que segura
song tempo=120 key=Dm
inst sanfona accordion vol=-4
inst baixo   bass
inst darbuka darbuka
chords roda : i iv V i
pattern tambor step=1/8
  darbuka : X . x . X x x
section intro bars=4 chords=roda rubato=0.25
  sanfona : chord hold
  baixo   : root hold
section danca bars=4 chords=roda meter=7/8 beats=2+2+3
  sanfona : chord . x . x . x x oct=4
  baixo   : root x . x . x . .
  play tambor
section fim bars=1 chords=roda fermata=2
  sanfona : chord hold
  baixo   : root hold
arrange intro danca fim
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=lVG7TsMwFN39FUdiLPQRiqgieWNnQ11vYqe1GvuGa6dKv4ehH9IfQ0naCEQXBsvy8fV5-QHvKNk3FCPDWLSeEO3lfPnifDi4kIRNOyCo3VHs44AbCpczwXq8LjboH6JyHp-tRbS7VkhFDjsk6xvWq2yJgz3pN69ciAmRQsWBQGXJYhwHHLnWT-vxtiDXMYCCYhwRQ1K0B7rtqtyzmAhhQ8jh4I74gFMNpWQlIJEvWBCTbfRqsVGYCHJsMUeHObbo0Kloy9TLDylRkES9xsiuB3ZpC0qsl_PsRWHynY8z2HNtFCbDOYQ5jeiN2VAo6R6zt8mK7ssrLKWos1k2e76jMdodVwcuk17_lex-jM0V0NR0utYwOem_Z_Cx-uWjsuIpkc7-l49EKOzstbkxZeW8-gY&nome=guia-19-as-secoes-6)

<!-- figura: roll titulo="A intro em 4/4, a dança em 7/8 (os compassos mais curtos) e o fim" largura=900 -->
![A introdução em 4/4, a dança em 7/8 com os compassos mais curtos, e o fim](img/19-compasso.svg)

É a dança dos Bálcãs: começa solta, dança num compasso ímpar e acaba segurando. São três opções da seção.

### O compasso: `meter=` e `beats=`

- **`meter=7/8`** vale só na dança. A introdução e o fim ficam no 4/4 do `song`. No piano roll, os compassos da dança ficam mais curtos: sete colcheias, e não oito.
- **O pattern conta os passos no compasso da seção:** a darbuka tem sete colcheias (`X . x . X x x`). Quando um pattern não fecha, o Ferret avisa ("7 por compasso no 7/8"). O `chord 1/8`, o `arp` e o ritmo escrito (`chord . x . x . x x`) também contam no compasso dela.
- **`beats=2+2+3`** diz onde caem os tempos fortes: um-dois, um-dois, um-dois-três. No começo de cada grupo, o acorde e o arpejo tocam um pouco mais forte, e o `euclid` toca forte (`X`). Os grupos precisam somar o número de cima do compasso. Sem `meter=` na seção, o `beats=` dela vale no compasso do `song`.

O [capítulo 6](06-o-ritmo.md) explica os compassos e por que o 7/8 manca de um jeito bom.

### O andamento que respira: `rubato=`

O **rubato** faz o andamento respirar, como um músico que toca sozinho, sem metrônomo. Em cada frase de quatro compassos, ele segura no começo, corre no meio e segura de novo no fim. A curva de cada frase é sorteada pelo `seed=`: o mesmo arquivo respira sempre igual.

- **O número vai de 0 a 0.5:** `0.1` é de leve; `0.25`, como na introdução de cima, já se ouve bem.
- **Cada frase dura o mesmo que sem rubato.** Por isso a dança começa exatamente onde começaria, e o loop, as camadas e as seções seguintes não andam do lugar.
- **O `rubato=` do `song` vale em toda seção** que não escreve o dela. `rubato=0` numa seção desliga o do `song` ali: a peça respira, e a dança fica firme.

### O tempo que segura: `fermata=`

A **fermata** é o sinal da partitura que diz "segure esta nota". `fermata=2` segura o último tempo da seção por mais dois tempos: ele dura três. O andamento cai ali, então **todos os instrumentos seguram juntos**, e a seção seguinte começa depois.

- **O tempo** é a figura de baixo do compasso: a semínima no 4/4, a semínima pontuada no 6/8, ou o último grupo do `beats=`.
- **O número vai de 0.5 a 8.**
- **Junto com o `tempo=96>72`,** a fermata vem depois do rit.: a música freia e depois segura.

### Para conferir

A folha mostra, na faixa das seções, o compasso de cada uma quando ele muda (`danca 7/8 (2+2+3)`), o rubato e a fermata. O `--info` também:

```text
$ ferret balcas.ferret --info
seções, na ordem do arrange
  compassos   seção                  acordes      volume
  1 a 4       intro (rubato 0.25)    Dm Gm A Dm   -16,3 LUFS
  5 a 8       danca (7/8 em 2+2+3)   Dm Gm A Dm   -15,5 LUFS
  9           fim (fermata 2)        Dm           -16,5 LUFS
```

E o `--at 6` diz o compasso do trecho: `compasso 6 de 9 · seção danca · em 7/8 (2+2+3)`.

Na música do jogo, o trecho de cada seção conta as batidas do compasso dela (sete no 7/8). A fermata conta como um andamento que muda, e o `-o musica.tres` avisa; no rubato, cada frase de quatro compassos acaba no lugar certo, e só no meio dela a troca de trecho cai um pouco antes ou depois do compasso.

## O timbre numa seção

Uma opção do timbre escrita numa linha da seção vale **só naquela seção**. Com dois números, `a>b`, ela vai de um ao outro ao longo da seção. É o filtro que abre na subida, o tapete que cresce, a caixa que vai ficando mais forte antes da batida voltar.

```ferret
# O timbre numa seção: na subida, o filtro do tapete abre e tudo cresce; na chegada, volta o timbre do inst
song tempo=120 key=Am
inst tapete pad cut=900 vol=-10
inst baixo  synth wave=saw cut=500 res=0.3
inst bumbo  kick
inst caixa  snare
chords c : i VI III VII
pattern batida step=1/16
  bumbo : x . . . x . . . x . . . x . . .
pattern rufo step=1/16
  caixa : x . x . x . x . x x x x x x x x
section subida bars=4 chords=c
  tapete : chord hold cut=900>5000 vol=-10>-4
  baixo  : root 1/8 cut=500>2500 res=0.3>0.6
  caixa  : vol=-22>-8
  play batida rufo
section chegada bars=4 chords=c
  tapete : chord hold
  baixo  : root 1/8
  play batida
arrange subida chegada
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jZFBTsMwEEX3PsWX2NLiFIogyJFYZsWu-4kztFYbT2Q70J6HBQfpxVBI0lIJJDSyLHk8T9_PV3hBck0VGL5rCJGPn8cPyeEJsatcTdcQvLpdCoJakKjlxKB-gJG6WmADR8tP_YTd8Jr6kTfZJYJM6FrgfEwqil8jcdOKyRYaWz6Y50b1rQncUg3bJfOodQ8xs0wP_YrcXoB48GmDd3pjE-n9--pSawSORs9vx6tdUwmwdXY7HFhyewKip8DKbiTUERY5HFYlyrLEqixVSylx8KgouZoQE7cmu8nuFUZgjj3m3_XHfkKE7lUuAEOAAXC5LkpFtsmJH82johDNHYbExipMlvLhDBvZnXQVS312Vszu-tyDsxxBJCG7eZh8FYsf0go9P2dEPiAWi2L2oIB2R4dJSf-sU8Txq_-X8bcsl3BFIZBf8_T0Ea--AA&nome=guia-19-as-secoes-7)

São dois jeitos de escrever:

- **no fim da linha do gerador** (`tapete : chord hold cut=900>5000`): o gerador toca, e o timbre muda;
- **numa linha só do timbre** (`caixa : vol=-22>-8`): ela não toca nada. O que a caixa toca vem do `play rufo`; a linha só diz como ela soa. Vale também para a bateria.

Na seção `chegada`, nenhuma linha muda o timbre: volta o do `inst`.

### O que vale numa seção

- **Qualquer opção do timbre daquele instrumento** (as do `inst`, como `cut=`, `res=`, `decay=`, `attack=`, `bright=`; o [capítulo 15](15-o-catalogo-de-timbres.md) tem as de cada timbre), e mais `vol=`, `pan=` e `reverb=`.
- **Da mesa de efeitos, três:** o `echo.mix=` (o eco que cresce: `echo.mix=0.1>0.5`), o `drive=` e o `crush=`. O `echo=`, o `duck=` e o `chorus=` valem o instrumento inteiro: numa seção, o Ferret avisa e diz para escrever na linha do `inst`. O `midi=`, o `voice=` e o `sound=` também são do instrumento inteiro.
- **A onda** (`wave=saw`) troca de uma vez, na seção inteira, sem `>`.
- **As opções de cada timbre também mudam numa seção:** `guitarra : drive=8` (o amplificador que suja no refrão), `piano : pedal=0` (o piano sem pedal ali), `coro : chord 1/1 vowel=a>o` (o coro que fecha a boca), `violinos : players=2>6` (o naipe que vai entrando gente; no [capítulo 20](20-a-orquestra.md)).
- **Uma opção que não existe** para aquele timbre dá aviso, com a lista das que existem.

### Como o valor anda

- **O número escrito é o valor, e não uma soma.** `vol=-22>-8` vai de −22 dB a −8 dB, seja qual for o `vol=` do `inst`. Fora da seção, volta o do `inst`.
- **O `vol=`, o `pan=`, o `reverb=` e o `echo.mix=` giram como um botão,** a cada instante. A troca na virada de uma seção leva 10 ms, sem estalo.
- **O `cut=` e o `res=` andam dentro da nota:** o acorde segurado do tapete abre aos poucos enquanto soa.
- **As outras (`decay=`, `bright=`, `drive=`…) valem nota a nota:** cada nota pega o valor do momento em que começa.
- **A frequência anda por igual, em notas.** `cut=400>4000` passa por 1265 Hz no meio da seção, e não por 2200: de 400 a 1265 é a mesma distância, para o ouvido, que de 1265 a 4000. As outras opções andam em linha reta.
- **Cada vez que a seção toca, a curva começa de novo.** Uma subida que toca duas vezes no `arrange` abre o filtro duas vezes.
- **A mesma opção escrita duas vezes** para o mesmo instrumento na mesma seção é erro: deixe uma só.

### Para conferir

O `--at` diz de quanto a quanto cada opção vai naquele compasso:

```text
$ ferret subida.ferret --at 3
o timbre que a seção muda aqui:
  linha 13: tapete cut=900>5000, neste compasso de 2121 a 3257
  linha 13: tapete vol=-10>-4, neste compasso de -7 a -5,5
  linha 14: baixo cut=500>2500, neste compasso de 1118 a 1672
  linha 14: baixo res=0,3>0,6, neste compasso de 0,45 a 0,52
  linha 15: caixa vol=-22>-8, neste compasso de -15 a -11,5
```

A folha de conferência ganha uma faixa para cada opção que muda, com o valor ao longo da música, e o `--diff` diz o que mudou no timbre das seções. O [capítulo 22](22-conferir-sem-ouvir.md) explica os três.

## O som que balança: `~`

Na música eletrônica, o som se mexe no tempo da música: o filtro do baixo vai e volta a cada colcheia (o *wobble* do dubstep), o tapete cresce e some a cada dois compassos, o sino passeia de um lado para o outro. No Ferret, isso é o **balanço**: um til (`~`) entre dois valores e uma arroba (`@`) com o tempo de uma volta.

```text
cut=300~2400@1/8     o filtro vai de 300 até 2400 Hz e volta, uma volta a cada colcheia
```

O tempo de uma volta é uma duração, como no `step=`: `1/8`, `1/4.`, `1/8t`, `2/1` (dois compassos), de 1/64 a 16/1. Por trás, é o que os sintetizadores chamam de LFO (o oscilador lento).

O [capítulo 14](14-os-instrumentos-no-ferret.md#o-balanço-abtempo) apresentou o balanço no `inst`, valendo a música inteira. Aqui está tudo dele, e o que ele faz numa seção.

```ferret
# O balanço: o filtro do baixo vai e volta a cada colcheia; no drop, a cada semicolcheia e aos pulos
song tempo=140 key=Fm
inst baixo synth wave=saw cut=300~2400@1/8 res=0.5
inst bumbo kick
inst caixa snare
chords c : i VI III VII
pattern batida step=1/16
  bumbo : x . . . . . . . . . x . . . . .
  caixa : . . . . . . . . x . . . . . . .
section a bars=4 chords=c
  baixo : root 1/4
  play batida
section drop bars=4 chords=c
  baixo : root 1/4 cut=300~2400@1/16 lfo=square
  play batida
arrange a drop loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jVDJTsMwEL37K57EFbUJhAoFWeKElBO33ifOtLXqeIztdLnwO3wIP4bSpohFQmhOs7xl3hWe0ZIj__4mNQQr63IUdIKW7EGwIwvGTlwmEAx1BCPObNjSA7ygixKuL5vEvb1swSBJCIOTpJL4NTL3QXRZFdjyUT_1yvqUJ5l09HmDPe1YJ9rDDFnfFsXrTVUUj-X8HpGTLmZ3E2ToW8HWmu25N2QPhOQpsjIbiV2CQQ2LZYOmabBsGhUoZ44eLWU7Os0cdDkvFwoTXY0DZr_qy0xhEqr_ujpdJjbZigehpZh0hbMrbUa10781okhGOa8UEBwdJ2Of0DHXf6B_JlUu4Fai08swhvGdmmIkv2bQmdyJBE3qAw&nome=guia-19-as-secoes-8)

- **No `inst`,** o balanço vale a música inteira, menos nas seções que escrevem a mesma opção. **Numa seção,** vale só ali: no `drop`, o filtro vai e volta duas vezes mais rápido.
- **O relógio é o da música.** As voltas contam desde o começo dela e caem junto com o compasso, também numa seção com o andamento que muda (`tempo=140>110`: o balanço freia junto).
- **Onde vale:** no `cut=` e no `res=` (o filtro anda dentro da nota: um acorde segurado abre e fecha) e no `vol=`, no `pan=` e no `echo.mix=` (como um botão girando). No `cut=`, a frequência anda por igual em notas, como no `cut=400>4000`.

### O jeito da onda: `lfo=`

O `lfo=` diz como o valor vai de um lado ao outro:

| `lfo=` | o jeito |
|---|---|
| `sine` | o padrão: redondo, começa em `a` |
| `tri` | sobe e desce em linha reta |
| `square` | pula: metade da volta em `a`, metade em `b` |
| `saw` | sobe de `a` até `b` e pula de volta |
| `down` | desce de `b` até `a` e pula de volta |
| `random` | um valor sorteado a cada volta, pelo `seed=` |

O `lfo=` vale para todos os balanços do instrumento: o do `inst`, na música inteira; o de uma seção, só ali. Os pulos (no `square`, no `saw`, no `down`, no `random`) levam uns 4 ms, sem estalo.

### Os balanços lentos

O balanço não precisa ser rápido. Com uma volta de um ou dois compassos, ele vira um movimento que o ouvido sente sem contar:

```ferret
# Os balanços lentos: o tapete cresce e some a cada dois compassos, e o sino passeia de um lado para o outro
song tempo=80 key=D
inst tapete pad vol=-14~-6@2/1
inst sino   bell pan=-0.6~0.6@1/1 lfo=tri vol=-8
chords c : I IV vi V
section a bars=4 chords=c
  tapete : chord hold
  sino   : arp updown 1/8 oct=5
section b bars=4 chords=c
  tapete : chord hold
  sino   : arp updown 1/8 oct=5 pan=-0.6~0.6@1/4
arrange a b loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=rZAxbsMwDEV3neIDXZvYLtLAMCAgQ5ZM3bLTEpsIlUVBlFN0yXV6kF6sSI106Nz1kf99kA94UYwUKX19iiJyqqIDBJUyV4YrrI7BUJkYBEee4CUonEyZVEUfwRBoSIIb4EDwjHlCJH9DhSCQuRYxKumEylMW27d44w-7NyFpvbdl8rhItKtuc11td09Nt4x_5MDIMSJTsqt2vb226-2uazrEV7G1hCXYG3eW4hUOAw44HHEJOBplV4MkEEYqajdYtqwzuHcPC8NZoje4Vw6gkjFnL-8JXdNDXLXPv77xf3x_j9oYKoXS6fbxEVEkWzLf&nome=guia-19-as-secoes-9)

O tapete respira: `vol=-14~-6@2/1` sobe e desce 8 dB a cada dois compassos. O sino anda da esquerda para a direita e volta a cada compasso, em linha reta (`lfo=tri`). Na seção b, ele passeia quatro vezes mais rápido, só ali.

### O balanço que acelera

Numa seção, o tempo da volta também pode andar: `@1/8>1/32` começa em colcheias e acaba em fusas. É a subida da música eletrônica, que acelera até a batida voltar. `@1/16>1/2` faz o contrário, freia.

```ferret
# O balanço que acelera: na subida, as voltas do filtro vão de colcheias a fusas
song tempo=140 key=Fm
inst baixo wobble
inst bumbo kick
chords c : i VI III VII
pattern batida step=1/4
  bumbo : x x x x
section a bars=4 chords=c
  baixo : root 1/2
  play batida
section subida bars=4 chords=c
  baixo : root 1/2 cut=250~2400@1/8>1/32
section drop bars=4 chords=c
  baixo : root 1/4
  play batida
arrange a subida drop loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jZA9TgMxEEZ7n-KTaJH2h0VCKxmlQnJFl37sdRJrvR5je0PScBkKDpKLIdglBQ1outG8NzPfDZ6hyVO4fDBeZgsy1ttEPQIhz9oNdAvKOLIvlDEwds6XxDhe3hmDhWFvDtZRBmE3Z8oic9ij2CmybLoaoz3Lp0m4kAs0uRPjlbX2du3Mk2aMzozCHDgNGQY9HLYKSilslRKRSrEpQFNxAyEXG2VTdQIr3OO0lMjWFMcBBE0pyw6LUpqv2e_VPRJzQVO1Aoiezqv1ii4v_4OHmYts7-u3tqvrTVM9PDbVXXv1DInj35bu1xWUEoW9xU_0i8YzR0niEw&nome=guia-19-as-secoes-10)

O `wobble` já vem balançando: ele é o `cut=250~2400@1/8`. Escrever o `cut=` (no `inst` ou numa seção) troca o balanço dele, como na subida. No drop, sem `cut=` escrito, volta o balanço de sempre.

O `--at` conta as voltas: `baixo cut=250~2400@1/8>1/32, neste compasso 13,52 voltas`.

## O recorte: `chop=`

O **recorte** abre e fecha o volume no ritmo, como um portão. O tapete segura o acorde (`chord hold`), e o `chop=` faz dele uma batida: é o tapete picado do trance. O [capítulo 14](14-os-instrumentos-no-ferret.md#o-recorte-chop) mostrou o recorte no `inst`; numa seção, ele muda só ali.

```ferret
# O recorte: o tapete segura o acorde, e o chop= faz o ritmo. Na quebra, ele para de picar; no fim, pica ao acaso
song tempo=136 key=Am
inst tapete supersaw chop=x.xx.xx.x.xx.xx. vol=-6
inst bumbo  kick
chords c : i VI III VII
pattern batida step=1/4
  bumbo : x x x x
section a bars=4 chords=c
  tapete : chord hold
  play batida
section quebra bars=4 chords=c
  tapete : chord hold chop=x
section fim bars=4 chords=c
  tapete : chord hold chop=x?x?x?x?x?x?x?x?
  play batida
arrange a quebra fim
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=lZE9T8MwEIZ3_4pXYg1FFVWHIAt19AJb94tzTa0mOXN2oOXXo-I0Ekygs2Sdpee5D9_hFcpeNHMNQabImZG4m5QgIC_acgWGwB8lWhzoEwINeZAVXghvEzdKFbhnRFJCy4jBkz5hFBzCUH2noKuMkpgkY4fMQxS7ftzixBe7G0wYU16qT5E10UepeF6dy5lvvEtv77eFaKahEeAU_Mn4o2ib4FEjYO_gnMPeORMpZ9YRDeXQElLmaNcPG4OZrnEuYRL7HGQEoSFNdoOitN7g1ltd3nCUvjVA7Okyixe6bORvinnEhT2E4V_g88_41RGp0tgxbr901Zsv&nome=guia-19-as-secoes-11)

- **Cada letra é um passo,** e o compasso se divide pelo número de letras: 16 letras no 4/4 são as semicolcheias. `x` abre, `.` fecha.
- **`x?` abre metade das vezes:** um sorteio a cada passo, pelo `seed=`. É o *glitch*: o recorte nunca repete igual, e o mesmo arquivo dá sempre o mesmo som. No fim de cima, são oito colcheias sorteadas.
- **`chop=x`** deixa o compasso inteiro aberto: numa seção, para de recortar (a quebra).
- **A borda leva 5 ms,** sem estalo. O recorte age antes da sala e do eco: a cauda deles continua soando no buraco.

## Na música com loop

Duas coisas o Ferret confere quando o `arrange` tem `loop=`:

- **O timbre que salta.** Quando quem soa no fim da música volta, de uma vez, para outro timbre no começo do loop, a volta daria um salto que a música inteira não tem. Se a música de cima tivesse `loop=a`, o aviso seria este:

  ```text
  aviso: com o loop, tapete salta na volta: no fim da música e no começo do loop, o timbre é outro
  (chop x?x?x?x?x?x?x?x? → x.xx.xx.x.xx.xx.). Se não é de propósito, termine a última seção no valor
  do começo do loop (chop=x.xx.xx.x.xx.xx.), ou escreva o mesmo valor nas seções do loop
  ```

- **O balanço que não fecha a volta.** Se o loop acaba no meio de uma volta do balanço, a emenda daria um salto, e o Ferret avisa. Um tempo de volta que cabe nos compassos do loop (`@1/8`, `@1/4`, `@1/1`) sempre fecha.

Na música do jogo, cada trecho sai com o balanço e o recorte no lugar, e os trechos em fila emendam como na música inteira. No MIDI e na partitura, só as notas saem: o balanço e o recorte ficam no som do Ferret ([capítulo 24](24-para-fora.md)).

## Em resumo

| onde | o que | exemplo |
|---|---|---|
| a linha da seção | quantos compassos e quais acordes | `bars=8 chords=refrao` |
| a linha da seção | o tom e o modo | `key=D`, `mode=dorian` |
| a linha da seção | o andamento, fixo ou que muda | `tempo=130`, `tempo=110>70` |
| a linha da seção | o compasso e os grupos | `meter=7/8 beats=2+2+3` |
| a linha da seção | o andamento que respira, o tempo que segura | `rubato=0.25`, `fermata=2` |
| dentro | um gerador | `piano : chord 1/4` |
| dentro | os patterns, mais fortes ou fracos, mais altos, em outro instrumento | `play tema vel=0.7 up=2 with=flauta` |
| dentro | o timbre só ali, ou andando | `tapete : cut=900>5000 vol=-10>-4` |
| dentro ou no `inst` | o balanço e o jeito dele | `cut=300~2400@1/8 lfo=square` |
| dentro ou no `inst` | o recorte | `chop=x.xx.xx.x.xx.xx.` |

## Para experimentar

1. No exemplo de [Quem toca em cada seção](#quem-toca-em-cada-seção), tire a linha da harpa do refrão e ponha no verso. Ouça como o arranjo muda de lugar.
2. No exemplo do tom, troque `key=D` por `key=Eb` e depois por `key=A`. O salto pequeno (meio tom) e o grande (uma sexta) dão energias diferentes.
3. No exemplo da dança, troque `beats=2+2+3` por `beats=3+2+2`. A darbuka toca as mesmas sete colcheias, mas o acorde acentua outros lugares.
4. No exemplo da subida, troque `cut=900>5000` por `cut=5000>900`: o filtro fecha em vez de abrir.
5. No primeiro exemplo do balanço, troque `lfo=square` por `lfo=random`, e depois por `lfo=saw`.

**Próximo:** [20. A orquestra](20-a-orquestra.md).
