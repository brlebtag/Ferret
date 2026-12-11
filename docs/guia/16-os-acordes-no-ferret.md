# 16. Os acordes (`chords`)

> **Parte 2 · O Ferret, tudo o que ele faz.** Este capítulo mostra como escrever no Ferret os acordes que o [capítulo 5](05-os-acordes.md) ensina: a tríade, o grau, a cifra, a sétima. Ele vem antes do capítulo 17 (*Nota por nota*), e o [capítulo 18](18-os-geradores.md) mostra como os acordes viram piano, violão, arpejo e baixo.

Uma música do Ferret quase sempre começa pela harmonia: uma lista de acordes. Os instrumentos tiram as notas dela. Troque a lista, e a música inteira muda junto.

Este capítulo mostra tudo o que a lista entende: os graus, as cifras, o `-` que repete, os acordes emprestados de outro tom, as tensões do jazz e o que fazer quando você quer dois acordes num compasso.

## Uma lista, um acorde por compasso

A lista de acordes é uma linha com `chords`, um nome seu, dois pontos e os acordes:

```text
chords roda : I V vi IV
```

A lista sozinha não toca. Ela toca quando uma `section` a chama com `chords=roda`. A seção anda pela lista **um acorde por compasso**, e volta ao começo quando ela acaba:

```ferret
# Uma lista de quatro acordes numa seção de oito compassos: a lista toca duas vezes
song tempo=96 key=C
inst piano piano
inst baixo bass
chords roda : I V vi IV
section a bars=8 chords=roda
  piano : chord hold
  baixo : root 1/4
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=NYxBbsJAFEP3cwpLPUCFVFUlUlZdcQDYOzNfMIKMw_wJansdFj0IF0MosPHi-dlv2I7EKXsjkuE8s1WBUTWZo8wj4Xb7v131qJWbEDVOdJd3eC2bIpFmOi72Zx5cZY9m46R-_Ymj_fbfIRdvmDKLllzAwPwjDHQP8aCaHFWJ6LDBDpeMzS64xZZVQAys3n9hEfuHGPC87BaKg04p4HnboUoNq_ePwFpZ9gaGOw&nome=guia-16-os-acordes-no-ferret-1)


<!-- figura: roll compassos=8 titulo="chords roda : I V vi IV numa seção de 8 compassos: C G Am F, duas vezes" -->
![Oito compassos: C, G, Am, F e de novo C, G, Am, F](img/16-roda.svg)

No piano roll, o nome de cada acorde aparece em cima do compasso dele: C, G, Am, F, e de novo C, G, Am, F. A lista tem quatro acordes, e a seção tem oito compassos, então a lista toca duas vezes.

Uma lista serve para várias seções. Uma música pode ter várias listas, uma para o verso e outra para o refrão, e cada seção escolhe a sua. Uma lista que nenhuma seção usa dá aviso: `os acordes ponte não são usados: nenhuma seção tem chords=ponte`.

## Os graus

O jeito mais comum de escrever os acordes é **pelo grau**, em algarismos romanos, como no capítulo 5. O grau conta a partir do tom do `song` (o `key=`):

| escrita | o que é | em dó maior (`key=C`) | em ré menor (`key=Dm`) |
|---|---|---|---|
| `I` `IV` `V` | maiúscula: o acorde maior | C, F, G | D, G, A |
| `i` `ii` `vi` | minúscula: o acorde menor | Cm, Dm, Am | Dm, Em, Bbm |
| `vii°` ou `viio` | o diminuto | B° | C#° |
| `iiø` ou `ii7b5` | o meio diminuto (o m7b5) | Dø | Eø |
| `III+` | o aumentado | E+ | F+ |

Quem decide se o acorde é maior ou menor é você, pela letra, e não o tom. Em dó maior, o ii "do tom" é menor, então você escreve `ii`. Mas nada impede `II`: o ré maior, um acorde de fora do tom.

O `o` minúsculo vale no lugar do `°`, que é difícil de digitar: `viio` é o mesmo que `vii°`.

Ouça os acordes de cor mais escura num tom menor: o meio diminuto, a sétima do V e o aumentado.

```ferret
# Lá menor com cores escuras: o meio diminuto (iiø), o V com sétima (V7) e o aumentado (III+)
song tempo=84 key=Am
inst piano piano
inst baixo bass
chords sombra : i iv iiø V7 | i VI III+ V
section a bars=8 chords=sombra
  piano : chord hold
  baixo : root 1/4
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=LY2xSsRAFEX7-YoDNhsURFjYJZDCMmCd_iUZdh8685Z5E1HwZyz9A_v8mKzZ5haXe-6542X9JsVshckSk5XoRJ-WIt5ipKjGrEnzUo2d6vrbPGAM_3Nff6omYTccGiKGLCnmKrOx6_v-vglu-USN6WLdcc9r_OyeU9DslYtKti23YhT9MEZxD9PZyuy4pbEILYq-c3UzHPhCGXqu_wzB41TVMsIoxbsjG9ttbODmabees73NgZurpZhVnh73QUqRfIpI-AM&nome=guia-16-os-acordes-no-ferret-2)


O `iiø` (Bø: B D F A) e o `V7` (E7) fazem o caminho do jazz em tom menor até a casa. O `III+` (C+: C E G#) soa estranho, flutuando. O sol# dele já é a terça do `V` que vem depois (E: E G# B), e o mi fica parado: a passagem é curta.

## As cifras

O outro jeito é **pelo nome**, a cifra do violão: a letra da fundamental, o sustenido ou o bemol e o tipo.

| escrita | o que é |
|---|---|
| `C` `Bb` `F#` | maior |
| `Dm` `F#m` `Cmin` | menor |
| `C°` `Cdim` | diminuto |
| `Eaug` `G+` | aumentado |
| `Bø` | meio diminuto |

A letra é sempre maiúscula. O `#` e o `b` vêm logo depois dela: `F#m`, `Bb`, `Ebmaj7`.

### Graus ou cifras?

Os dois tocam igual. A diferença aparece quando o tom muda:

- **o grau segue o tom.** `I vi IV V` é C Am F G em dó, e D Bm G A em ré;
- **a cifra fica.** `C Am F G` é sempre C Am F G, em qualquer tom.

```ferret
# Graus ou cifras: a mesma progressão três vezes. Os graus mudam com o tom da seção b; as cifras, na seção c, ficam
song tempo=96 key=C
inst piano piano
inst baixo bass
chords graus : I vi IV V
chords nomes : C Am F G
section a bars=4 chords=graus
  piano : chord hold
  baixo : root 1/4
section b bars=4 chords=graus key=D
  piano : chord hold
  baixo : root 1/4
section c bars=4 chords=nomes key=D
  piano : chord hold
  baixo : root 1/4
arrange a b c
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=lY_BSgNBEETv8xUFXoMiBMGVPUjEkFNuuffMdjaDzvQyPRuiv-NB8Df2x2R3NgriJZc-VHW96r7COlGvkB7O7xNpBUJgDYQuSZtYdfgQ5DR8KY78znqNraKdQqFvKMBJgCBLQENQHj7HgH0A6YxcIP4aboG9dxSMSmyROXRS39_hhd_qlfFRMzpPUcosgiV_ElhSNe4gqTnXV9jg6LHZYXc2ogQejRUeA56xNsoue4kgWEpaL1EW64lgMJdVRcZBXhuDubBCEsm4vVn-UOx_lOn2p4tZ7g-rnH4Zi1Ki2PL4HZz5Bg&nome=guia-16-os-acordes-no-ferret-3)


A seção `b` tem outro tom (`key=D`, no [capítulo 19](19-as-secoes.md)). Com os graus, ela toca D Bm G A: a música sobe um tom inteiro, e continua soando como ela mesma. A seção `c` tem o mesmo `key=D`, mas a lista em cifras: ela volta para C Am F G.

Prefira os graus. Com eles, trocar o `key=` do `song` muda a música inteira de tom numa palavra. Use a cifra para um acorde que você quer exato, de fora do tom, ou para copiar a cifra de uma música que já existe.

### O modo muda os graus

Os graus contam na escala do tom. Com um modo (o `mode=` do `song`, no [capítulo 13](13-a-musica.md)), a escala muda, e a fundamental de alguns graus muda junto. No ré dórico, a escala é a de ré menor com o 6 meio tom acima (o si, e não o si bemol):

```ferret
# O ré dórico: a mesma letra IV, que no ré menor seria Gm, aqui é o sol maior, e o v é o lá menor
song tempo=100 key=D mode=dorian
inst orgao organ
inst baixo bass
chords dorico : i IV i IV | i IV v IV
section a bars=8 chords=dorico
  orgao : chord 1/4
  baixo : root 1/8
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=LY2xasNAEET7-4qBtAJb4MIIrgsEVenUr6RFWaK7jXfPJoH8TErX-QT9WIhPzQw85jFPeIVtd8zbr8mkHQiJPRFWLkbohwaXKyPrY5U4q8HZhPCSGtDlKtjuULiuSCRqDRiKW6Xr9lOd4JoXFE4fGtvjEe_8FZ-RdOY4qwnlINkL1BbSR-5gJPlUjOQepje12fE_nxQdBP1Q47vWDf0QnKcimkEYyTyeUbVYtYD9oqsc7eEUsL90MNWC9nAOZEZ5YVD4Aw&nome=guia-16-os-acordes-no-ferret-4)


Os acordes saem Dm G Dm G, Dm G Am G. A letra `IV` pede o acorde maior; a escala dórica diz que a fundamental é o sol. O `i IV` é o balanço do dórico, o som do funk e de muita música celta.

## O `-` que repete

O `-` repete o acorde de antes. Com ele, um acorde dura vários compassos sem você escrever o mesmo grau de novo:

```text
chords lenta : I - IV - | V - - - | vi - IV - | I - - -
```

E a barra `|` só organiza a leitura: ela não toca nada e não muda nada. Separe a lista em grupos de quatro, e fica fácil achar o compasso 9.

```ferret
# O - que repete: cada acorde dura dois compassos, e o V dura quatro. A barra | só ajuda a ler
song tempo=110 key=G
inst cordas strings vol=-3
inst baixo bass
chords lenta : I - IV - | V - - - | vi - IV - | I - - -
section a bars=16 chords=lenta
  cordas : chord hold
  baixo : root 1/2
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=RY8xTgQxDEX7nOJLtAQYkChGmoJqNRXd9p7Emg3MxrN2ZgXS3oojcDGUDYjGst6X3rdv8AqP08ZQXrlwj0CRQEE0MuKmhCjJEOS4kpnYLRiCfYtOGxWVO7xgIlXCBfb9BXrbqgILqzPJMwofVxm67gHv_DnsXMpWUBvIYEVTng1nWQb_1KKJ0odgIjMXDqLRsHAuhB4jPMY9PC6o01-3c_qnY6POOJQkGVQvs6F7RjMNV5PDX33fOA6yRIff5h4qUtDdP7r6Vp4Z5H4A&nome=guia-16-os-acordes-no-ferret-5)


Repare: com o `chord hold`, o acorde toca de novo no começo de cada compasso, mesmo quando é o mesmo. O `-` da lista não liga um compasso no outro; ele só poupa você de escrever o acorde de novo.

A lista não pode começar com `-`: não há acorde antes para repetir. O Ferret dá um erro: `o - repete o acorde de antes, e ainda não tem acorde`.

## Os acordes emprestados

Um acorde de fora do tom, que entra por um compasso e dá uma cor nova, se chama **acorde emprestado**: ele vem de outro tom, quase sempre do tom menor com a mesma casa. No Ferret, ele se escreve com o `b` ou o `#` **antes** do grau: o grau meio tom abaixo ou acima.

| escrita | o que é | em dó maior |
|---|---|---|
| `bVII` | o sétimo grau meio tom abaixo, maior | Bb |
| `bVI` | o sexto meio tom abaixo, maior | Ab |
| `bIII` | o terceiro meio tom abaixo, maior | Eb |
| `bII` | o segundo meio tom abaixo, maior (o napolitano) | Db |
| `iv` | o quarto, menor | Fm |
| `#iv°` | o quarto meio tom acima, diminuto | F#° |

```ferret
# Os emprestados: o bVII (Bb) do rock, e o bVI bVII I, a chegada de herói dos videogames
song tempo=112 key=C
inst piano piano
inst baixo bass
chords heroi : I bVII IV I | I bVI bVII I
section a bars=8 chords=heroi
  piano : chord 1/4
  baixo : root 1/8
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=NY0xCsJAEEX7PcUHG4VAiFiEQBqtUtmln80OyRKyE3YWUfBWHsGLiW5sPswb_n87XBW8rJE1kRNtILB912F_tgc4QZRhLsAZ51dXgDBMPJIjOMbE8f3ycKK4eccy0sJqVMKIxMsqbVUdMfOjvRgfNGH1FCRnBpb8XWBJ1QyTRKffSfFo8Df26PDM10aM8pC8BBAsRW1r5Gr7qxpsliZjVOXJYBM1iCIJVVkbipHCyCDzAQ&nome=guia-16-os-acordes-no-ferret-6)


<!-- figura: teclado notas="C4 E4 G4 | A#3:Bb D4 F4 | G#3:Ab C4 D#4:Eb" de=G3 ate=G4 titulos="I · C | bVII · Bb | bVI · Ab" cores="maior|laranja|laranja" legendas="do tom | emprestado: o si bemol | emprestado: o lá bemol e o mi bemol" tecla=24 titulo="Os emprestados em dó maior: cada um traz teclas pretas de fora do tom" -->
![O C, o Bb e o Ab no teclado: os dois emprestados usam teclas pretas](img/16-emprestados.svg)

O `bVII IV I` é a volta do rock: o si bemol, que não está na escala de dó, deixa o fim mais largo, menos "certinho" que o `V I`. O `bVI bVII I` sobe em dois passos de um tom até a casa: é a chegada triunfal de muita música de videogame.

O `b` e o `#` contam a partir do grau **da escala maior** do mesmo tom, como na teoria. Em dó, o `bVII` é o Bb. Em lá menor, ele é o G, o mesmo acorde do `VII`: no tom menor, o sétimo grau já é meio tom mais baixo. Os dois jeitos de escrever dão o mesmo som, e o `bVII` diz de onde o acorde veio. Sem o `b` e o `#`, o grau é o da escala do tom: em lá menor, o `VI` é o F, e o `bVI` também.

O `#` antes do grau sobe meio tom. O mais usado é o `#iv°`, o diminuto que liga o IV ao V subindo pelo baixo: fá, fá sustenido, sol.

```ferret
# O #iv°: do IV ao V, o baixo sobe de meio em meio tom (fá, fá sustenido, sol), e o diminuto puxa para o V
song tempo=84 key=C
inst piano piano
inst baixo bass
chords sobe : I IV #iv° V
section a bars=4 chords=sobe
  piano : chord 1/4
  baixo : root 1/2
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=LY4xigJBEEXzPsUHExcGRJlgGZjIyMhs8hq7dJu1-w9dPYt7HG-wZ1gvJmOb1IfP59Vb4YhV-Pn_6-CJwwAhhgbEKOFGGEeFV0QNhMaahRHr8-Pe4Py4w2YrmoJnA-P1o4GC8CGGNBdimm-CSbKAGJwxXVA0Tuw_W3zrb793IVnBFCSx3lrU96OYudMXs7eq0uGwSL6MF56eSmCCYJRsfYu67Zetw5va1RbbTevwBnfIZMF2s3OSs6SLQtwT&nome=guia-16-os-acordes-no-ferret-7)

Na linha `chords`, o `#` depois de um espaço costuma começar um comentário. O grau com sustenido é a exceção: `#iv°`, `#IV` e `#ii7` são acordes. O comentário de sempre, com um espaço depois do `#`, continua valendo na mesma linha (`chords sobe : I IV #iv° V   # a subida`).

## As tensões

Uma **extensão** gruda no fim do acorde, nos dois jeitos (`V7`, `G7`), e soma notas a ele:

| escrita | as notas, a partir do dó | o que soma |
|---|---|---|
| `C7` | C E G Bb | a sétima menor (no diminuto, `C°7`, a diminuta: C Eb Gb A) |
| `Cmaj7` | C E G B | a sétima maior |
| `C6` | C E G A | a sexta |
| `Cadd9` | C E G D | a nona, sem a sétima |
| `C9` | C E G Bb D | a sétima e a nona |
| `Csus2` | C D G | a segunda no lugar da terça |
| `Csus4` | C F G | a quarta no lugar da terça |

Ouça as cores, uma por compasso, sobre o mesmo dó:

```ferret
# As cores do mesmo dó, uma por compasso: a tríade, maj7, 6, add9, 9, sus2, sus4 e de novo a tríade
song tempo=72 key=C
inst piano keys
inst baixo bass
chords cores : C Cmaj7 C6 Cadd9 | C9 Csus2 Csus4 C
section a bars=8 chords=cores
  piano : chord hold
  baixo : root hold
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=RY5BasMwEEX3OsWDbrUKIakNXhSdZGyJxG2lMRontJArZdUj5GLFdko3H-bB_29eeDMGrcmISk6Wlfj48VyyMGll0DyJmbYIc33cJSZPlvej5-CRGBtP47GL7dbck4iJolf9bzjTcmJOedLuuOMjfXfBjcVmplGKLsC2u5fxS-nFzA1nrfHvuZZAWLSEA2HRciM0hEW85p7gLA3zqAWhl2rdK9tGt244nrZ2w5z1MzqeypaqOm9MapVySoj7BQ&nome=guia-16-os-acordes-no-ferret-8)


<!-- figura: teclado notas="C4 E4 G4 B4 | C4 E4 G4 A4 | C4 E4 G4 D5 | C4 D4 G4 | C4 F4 G4" de=C4 ate=E5 titulos="Cmaj7 | C6 | Cadd9 | Csus2 | Csus4" cores="maior|maior|maior|verde|verde" legendas="+ o si | + o lá | + o ré de cima | o ré no lugar do mi | o fá no lugar do mi" colunas=5 tecla=18 titulo="As extensões: a nota que cada uma soma ao dó maior (ou troca)" -->
![Cinco teclados: Cmaj7, C6, Cadd9, Csus2 e Csus4](img/16-extensoes.svg)

O `sus2` e o `sus4` não têm terça. Sem ela, o acorde não é maior nem menor: soa suspenso, esperando. Quase sempre ele resolve no acorde com a terça, no compasso seguinte (`Vsus4 V`).

As extensões grudam em qualquer tipo de acorde: `iv7` (o menor com sétima), `VImaj7`, `VIIsus4`, `ii9`.

### As tensões do jazz

| escrita | o que é |
|---|---|
| `11` | a sétima, a nona e a décima primeira. No acorde maior, sem a terça, que briga com a décima primeira |
| `13` | a sétima, a nona e a décima terceira |
| `7b9` `7#9` | a sétima com a nona meio tom abaixo ou acima: o V que pede muito para resolver |
| `7b5` | a sétima com a quinta diminuta. No menor, `m7b5` é o meio diminuto, o mesmo que `ø` |

```ferret
# As tensões do jazz: o ii com nona, o V com décima terceira, a casa com sétima maior, e a volta com a nona aumentada
song tempo=88 key=F swing=0.62 swing.step=1/8
inst piano keys
inst baixo bass
chords jazz : ii9 V13 Imaj7 VI7b9 | ii11 V7#9 Imaj7 Imaj7
section a bars=8 chords=jazz
  piano : chord x . . x . . x .
  baixo : walk 1/4
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=RU5JasNAELzPKwp8FXKUhGgBHXwJ-AO6t6RBadszLaYnsWPyIT8gL9DHghbIpeiqaqpqh4MiWq_Tr1X0ghPd7xUEzOjEwYunBIJmYf306NgRog2d5UAJCB0pLaZOjzibjlhCAgvCl1ziatKSBPp01kfqyaj4AdG6UeqiwNl-1-_QK_uhfkrfntcz1WjHOtsXhr1GjExe5lddeUt8E7SkaroPCb0u41GBuUSTveDo6JSjOeZtiR8wZxmafFdu-oJGbRdZPAgtBa0LrFH1HGWwdVarihtSpP9osG2ocKXLGdn-1VAI5AcLMn8&nome=guia-16-os-acordes-no-ferret-9)


O piano de verdade não toca todas as notas de um acorde de seis notas. O Ferret também não empilha tudo em oitavas: no `chord`, cada nota do acorde entra uma vez, dentro de pouco mais de uma oitava, na inversão que anda menos desde o acorde de antes. O `V13` em fá maior (o C13: C E G Bb D A) sai com as seis notas diferentes numa mão só: G3 Bb3 D4 A4 C5 E5.

Um detalhe do grau: em dó maior, o `vii7` é o Bm7 (a minúscula pede o menor). O acorde do sétimo grau "do tom" é o meio diminuto: escreva `viiø`.

## Dois acordes num compasso

A lista dá um acorde por compasso. Para trocar de acorde no meio do compasso, junte os acordes com uma vírgula, sem espaço: `IV,V` é o F na primeira metade e o G na segunda. Três acordes (`I,IV,V`) dividem o compasso em três partes iguais.

```ferret
# Dois acordes num compasso: o IV,V troca do F para o G no meio do compasso
song tempo=96 key=C
inst piano piano
inst baixo bass
chords volta : I vi IV,V I
section a bars=4 chords=volta
  piano : chord 1/4
  baixo : root 1/4
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=NY1BCsIwFET3OcWAW0EEEQxkpSi9QPe_aahBmyn5sejtxaZuZvF4vNngwqgQz9wHRXqN8BwnUaUF0bTbFiXTC3riikmygLghEWOI_NG_b5RpQAnjRHc64hE-7mxi0oIpSmLdCjqJb6ITVePvzL1i5rMILBrMsb42RoMvkQmCTrK6A6rrFtdgzdqKsd8dDNayRSbLgiRnSUOAmC8&nome=guia-16-os-acordes-no-ferret-10)

<!-- figura: roll titulo="IV,V: o compasso 3 troca de acorde no meio" largura=620 -->
![Quatro compassos: C, Am, F e G no mesmo compasso, C](img/16-virgula.svg)

Todo gerador segue a troca: o `chord`, o `root`, o `arp`, o `strum`, o `walk` (que anda até o acorde seguinte em cada metade) e o pattern com `follow=chord`. A folha e o `--at` escrevem o compasso como `F,G`.

**O compasso menor.** Quando a música inteira troca de acorde a cada duas batidas, há outro caminho. Uma seção com `meter=2/4` (no [capítulo 19](19-as-secoes.md)) tem compassos de duas batidas. Cada acorde da lista dura meio compasso de 4/4:

```ferret
# Dois acordes por compasso: a seção em 2/4 troca de acorde a cada duas batidas
song tempo=96 key=C
inst piano piano
inst baixo bass
chords rapida : I V vi IV
section a bars=8 chords=rapida meter=2/4
  piano : chord hold
  baixo : root 1/4
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=Lc0xagMxFIThXqcYyAGWmMUkC6qcxhdwPys9bBGvnnhPNvZ5XOQgvliK3WaK4YP_Az9aHExqWRxNDUmXRnedQLi8_94vhSzYDSO6aSKybB5EYibyjY6ZvWR6cK1ndFmaxu89fuUZD6FU72iFVdddj5nloZjpHtJFLTuMrWRiwhEn3AuOp-CSetEKYqZ5_MJK40YX6WJxN4wBW2BaBS56zQFbZIKpdnwOY6AZ61nA8A8&nome=guia-16-os-acordes-no-ferret-11)


<!-- figura: roll titulo="meter=2/4: oito compassos de duas batidas, um acorde em cada" largura=620 -->
![Oito compassos curtos: C G Am F, duas vezes, cada um de duas batidas](img/16-dois-por-compasso.svg)

A seção tem oito compassos de 2/4: o tempo de quatro compassos de 4/4. O `bars=` conta os compassos curtos, e a folha e o `--at` também.

**O pattern.** Para uma troca fora das partes iguais (o acorde novo na última batida), escreva as notas à mão, num `pattern` (no [capítulo 17](17-nota-por-nota.md)), uma linha por voz.

## O baixo trocado

Na cifra do violão, `C/E` é o dó maior com o mi no baixo. O Ferret escreve igual: `C/E`, ou, em grau, `I/3` (o acorde do grau I com o grau 3 do tom no baixo). O `root` e o `walk` tocam a nota de depois da barra, o grupo da orquestra põe ela no instrumento mais grave, e o resto do acorde fica como estava.

O exemplo mais famoso é o baixo que desce por baixo de acordes que quase não mudam: C, G/B, Am, Am/G.

```ferret
# O baixo que desce: V/7 é o G com o si no baixo, e vi/5 é o Am com o sol no baixo
song tempo=80 key=C
inst piano piano
inst baixo bass
chords desce : I V/7 vi vi/5
section a bars=8 chords=desce
  piano : chord hold
  baixo : root 1/2
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=Pc4xCsJAEAXQfk7xwVaICmIIbCEWYmVnv9kMyaLZiTtr0CN5Di8mZKPNFJ_H_7PAGbX1T8H9wWhYHVe4FDt83hAc4aSHQD2CZLcEY_TFNoN9_xNy-xNSCS0S94OYcoUrv8yBfNCEwdsg-eYgT9dWlVwnsdH8Aiqcpi9GP42RskteAixqG9WUyNpMmjAXVzlGJ7eGMJdXiCIJ62JDNkYbWoalLw&nome=guia-16-os-acordes-no-ferret-12)


O piano toca os acordes da lista, e o baixo desce um degrau por compasso: dó, si, lá, sol. Depois da barra vem uma letra (`C/E`, `Am/G`, `D/F#`) ou um grau do tom, de 1 a 7, que aceita o `b` e o `#` (`I/b7`: o C com o si bemol embaixo). O grau conta o tom, e não o acorde: em dó, `V/7` tem o si no baixo, a sétima nota da escala.

Um baixo que não está em nenhum acorde da lista (uma linha que corre) ainda se escreve num `pattern`.

## O acorde de quinta: `chord power`

O acorde de quinta da guitarra (o power chord, que a cifra escreve `C5`) não se escreve na lista: ele é um jeito de tocar a lista. Escreva os acordes normais, e o gerador `chord power` toca só a fundamental, a quinta e a oitava de cada um:

```text
chords rock : i VI VII i
section a bars=4 chords=rock
  guitarra : chord power 1/8
```

O [capítulo 18](18-os-geradores.md#o-rock-chord-power) mostra o `chord power` inteiro.

## Para conferir: que acordes tocaram

O `--info` mostra, para cada seção, os acordes já com o nome:

```text
$ ferret emprestados.ferret --info
seções, na ordem do arrange
  compassos   seção   acordes              volume
  1 a 8       a       C A# F C C G# A# C   -16,0 LUFS
```

Em dó maior, os nomes saem com o sustenido (`A#` é a mesma tecla do Bb); num tom com bemóis, como fá maior, saem com o bemol. O `--at` mostra o acorde de um compasso e as notas que cada instrumento tocou nele:

```text
$ ferret emprestados.ferret --at 2
compasso 2 de 8 · seção a · acorde A# · de 0:02,1 a 0:04,3
```

Um acorde que o Ferret não entende dá um erro, com a linha e a coluna: `"Hm" não é um acorde. Use graus (i, VI, V7, ii°, bVII) ou nomes (Dm, Bb, C7, Fmaj7), com o baixo depois da barra (C/E) e dois num compasso com a vírgula (IV,V)`.

Na página, o **Estúdio** tem a linha **acordes** em cima das faixas. Um clique num acorde mostra os acordes do tom, e a troca vai para o código.

## Em resumo

| escrita | o que é |
|---|---|
| `chords nome : I V vi IV` | a lista: um acorde por compasso, que volta ao começo |
| `section a chords=nome` | a seção que toca a lista |
| `I` `vi` | o grau: maiúscula maior, minúscula menor; segue o tom e o modo |
| `C` `Am` `F#m` `Bb` | a cifra: fica igual em qualquer tom |
| `vii°` `viio` `C°` `Cdim` | o diminuto |
| `iiø` `ii7b5` `Bø` `Bm7b5` | o meio diminuto |
| `III+` `Eaug` `G+` | o aumentado |
| `bVII` `#iv` | o grau meio tom abaixo ou acima: os emprestados |
| `C/E` `I/3` | o baixo trocado: o mi no baixo |
| `IV,V` | dois acordes num compasso, meio compasso cada |
| `7` `maj7` `6` `add9` `9` `sus2` `sus4` | as extensões |
| `11` `13` `7b9` `7#9` `7b5` | as tensões do jazz |
| `-` | repete o acorde de antes |
| <code>&#124;</code> | só organiza a leitura |

## Para experimentar

1. No primeiro exemplo, troque `key=C` por `key=Eb`. A mesma lista toca em mi bemol.
2. No exemplo dos emprestados, troque o `bVII` por `V`. Ouça como a volta fica mais "certinha".
3. No exemplo do `-`, troque o `V - - -` por `V - Vsus4 V`. O sus4 segura a tensão um compasso a mais antes de resolver.
4. Pegue a cifra de uma música que você conhece (C G Am F, por exemplo) e escreva em graus. Depois troque o tom.

**Próximo:** [17. Nota por nota](17-nota-por-nota.md).
