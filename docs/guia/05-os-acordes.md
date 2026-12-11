# 5. Os acordes

> **Parte 1 · A música, do zero.** Este capítulo vem depois de [3. Os intervalos](03-os-intervalos.md) e [4. As escalas e o tom](04-as-escalas-e-o-tom.md). Se você ainda não sabe o que é um meio tom ou um grau da escala, comece por eles.

Uma melodia sozinha é uma nota de cada vez. Quando várias notas soam **juntas**, nasce a harmonia. A unidade da harmonia é o **acorde**: três ou mais notas que tocam ao mesmo tempo e soam bem juntas.

Este capítulo explica de onde vêm os acordes, por que uns soam alegres e outros tristes, como eles se encadeiam numa música e por que algumas sequências de acordes aparecem em milhares de canções.

## Três notas empilhadas

Ouça primeiro. O piano toca um dó. No compasso seguinte, entra um mi por cima. No terceiro, um sol.

```ferret
# Uma nota, depois duas, depois três: o dó, o mi e o sol empilhados viram o acorde de dó maior
song tempo=70 key=C
inst piano piano
pattern pilha step=1/4
  piano : C4 - - - | C4 - - - | C4 - - - | C4 - - -
  piano : .  . . . | E4 - - - | E4 - - - | E4 - - -
  piano : .  . . . | .  . . . | G4 - - - | G4 - - -
section a bars=4
  play pilha
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=hY9NCsJADIX3c4oHbusfCEKhKxFP4AGiE3SwMxkmo1Doidx6hF5MbP1bCPJC-ALvhWSErScEyVTAchSnsGfS95BTd9USAtvdCgi8A0OgUoN9dPWRrCguLpGHgPaSLONR3Q2enCSjEg7I7KNUyxlO3FQr44JmREdBhm4i5cwpoN8IzRyr-XRh8DSVWC0w7tX-wa_MBJj0arH-GH_g78wXbj6ZFxrlfXYSQNhR0qo_tqZmeMFQShQODDJ3&nome=guia-05-os-acordes-1)


Com uma nota, o som é só uma altura. Com duas, já aparece uma cor. Com três, o som fica **completo**, como se nada faltasse. Essas três notas juntas são o **acorde de dó maior**.

<!-- figura: teclado notas="C4:C E4:E G4:G" de=C4 ate=B4 meios=sim titulo="O acorde de dó maior (C): o 1, o 3 e o 5 da escala, pulando uma tecla branca" -->
![O acorde de dó maior no teclado: dó, mi e sol](img/05-acorde-do.svg)

Repare no teclado: o acorde pula uma tecla branca entre cada nota. Dó, (ré), mi, (fá), sol. Na escala de dó, são o 1º, o 3º e o 5º graus. Empilhar notas assim, de duas em duas teclas da escala, é a receita de quase todo acorde. Cada salto é uma **terça**, o intervalo do capítulo 3. Por isso o acorde de três notas tem um nome: **tríade**.

As três notas têm nome dentro do acorde:

| nota | nome | o que faz |
|---|---|---|
| dó (o 1) | a **fundamental** | dá o nome ao acorde: o acorde "de dó" |
| mi (o 3) | a **terça** | decide a cor: maior ou menor |
| sol (o 5) | a **quinta** | dá o corpo; quase não muda o caráter |

## Maior e menor

Agora ouça dois acordes que se alternam. O dó e o sol ficam parados. Só a nota do meio muda, meio tom.

```ferret
# Maior e menor: o mesmo dó e o mesmo sol, e só o mi muda meio tom (Eb). Ouça a cor trocar
song tempo=70 key=C
inst piano piano
chords cor : C Cm C Cm A Am A Am
section a bars=8 chords=cor
  piano : chord hold
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=PYxBCsIwEEX3OcUHNwoi7pRCFqW4FM8wTYY22GRkki48kQfoEXox0YibB__B-xtcKYiCETmJNhBEzlHg1wX8X1mmPRh5XT4qIM6eEDkIikRsL_3ugNu8vggEJ4qi4khNljSgcHyIPR1x56ftTEi54BEoSaVxo6jP36xBhy5WtGgrTGZXgiQQetJsz6iFdaIGv6umSowyeUOqlAYGmTc&nome=guia-05-os-acordes-2)


O primeiro soa aberto, claro. O segundo soa fechado, mais escuro. Quase todo mundo ouve o primeiro como "alegre" e o segundo como "triste". Os dois são acordes de dó: o primeiro é **dó maior** (escrito `C`), o segundo é **dó menor** (escrito `Cm`). Depois, o mesmo acontece com o lá: `A` e `Am`.

<!-- figura: teclado notas="C4:C E4:E G4:G | C4:C Eb4:Eb G4:G" de=C4 ate=B4 titulos="C, dó maior: aberto, alegre | Cm, dó menor: fechado, triste" cores="maior|menor" legendas="4 + 3 meios tons | 3 + 4 meios tons" tecla=30 -->
![Dó maior e dó menor lado a lado: só a nota do meio muda](img/05-maior-menor.svg)

A diferença está na distância entre a fundamental e a terça:

- **No acorde maior,** a terça fica a 4 meios tons da fundamental (a terça maior), e a quinta, 3 meios tons acima da terça.
- **No acorde menor,** a terça fica a 3 meios tons (a terça menor), e a quinta, 4 acima dela.

A quinta é a mesma nos dois: 7 meios tons acima da fundamental. Uma nota só, meio tom para baixo, troca a cor do acorde inteiro.

Existem mais dois tipos de tríade, menos comuns:

- **O diminuto** (`C°`): duas terças menores, 3 + 3. A quinta fica meio tom mais baixa. Soa tenso, instável, como um suspense de filme antigo.
- **O aumentado** (`C+`): duas terças maiores, 4 + 4. A quinta fica meio tom mais alta. Soa estranho, flutuando, como um sonho.

## A cifra: o nome escrito do acorde

O nome curto de um acorde se chama **cifra**. É o que aparece em cima da letra de uma música, no violão. A cifra tem a letra da fundamental (C, D, E, F, G, A, B, como no capítulo 2) e um sinal que diz o tipo:

| cifra | lê-se | as notas (a partir de dó) |
|---|---|---|
| `C` | dó maior | C E G |
| `Cm` | dó menor | C Eb G |
| `C°` | dó diminuto | C Eb Gb |
| `C+` | dó aumentado | C E G# |
| `C7` | dó com sétima | C E G Bb |
| `Cmaj7` | dó com sétima maior | C E G B |
| `Cm7` | dó menor com sétima | C Eb G Bb |
| `Csus4` | dó com a quarta no lugar da terça | C F G |
| `F#m` | fá sustenido menor | F# A C# |
| `Bb` | si bemol maior | Bb D F |

As de sétima estão em [A quarta nota: a sétima](#a-quarta-nota-a-sétima), mais abaixo. O `sus4` não tem terça, então não é nem maior nem menor: soa suspenso, esperando.

## Os acordes do tom

Uma música em dó maior não usa qualquer acorde. Ela usa, principalmente, os acordes feitos **só com as notas da escala de dó**, as teclas brancas. Ouça os sete, um por compasso:

```ferret
# Os sete acordes de dó maior, um por compasso, cada um subindo nota por nota e depois junto
song tempo=96 key=C
inst piano piano
inst harpa pluck vol=-4
chords tom : I ii iii IV V vi vii° I
section a bars=8 chords=tom
  piano : chord hold
  harpa : arp up 1/8 oct=5
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=LY2xagMxEER7fcVAWpsQSIJzoCrVVencr6XFt_FJK7TSQf7K4D-wfyzY52YYHjO8F_wYjBuDgtbIhsiItwsSidYNekLRiqCpkJluECjSnVo_SI6KrI0ek0dhRC4qht-emzrTfETjVNR_feLEf_7bSbaGIpR1zRVMVAuhzD2csOjst-8uTFqjoWnCgBEiEBGMe-yxCBaR6xmjMw5NNINwoGp-h_XmmyaHp2dYISado8PTNYBqQS94e91BQ_MfjmqlfGSQ-wc&nome=guia-05-os-acordes-3)


Começando em cada nota da escala e empilhando terças só nas teclas brancas, saem sete acordes:

<!-- figura: teclado notas="C4 E4 G4 | D4 F4 A4 | E4 G4 B4 | F4 A4 C5 | G4 B4 D5 | A4 C5 E5 | B4 D5 F5" de=C4 ate=B5 titulos="I · C | ii · Dm | iii · Em | IV · F | V · G | vi · Am | vii° · B°" cores="maior|menor|menor|maior|maior|menor|dim" legendas="C – E – G | D – F – A | E – G – B | F – A – C | G – B – D | A – C – E | B – D – F" colunas=4 titulo="Os sete acordes de dó maior: cada grau da escala, com a terça e a quinta acima dele, só nas teclas brancas" -->
![Os sete acordes de dó maior, cada um num teclado](img/05-acordes-do-tom.svg)

Alguns saem maiores, outros menores, porque as distâncias entre as teclas brancas não são todas iguais. A ordem é sempre a mesma, em qualquer tom maior:

| grau | I | ii | iii | IV | V | vi | vii° |
|---|---|---|---|---|---|---|---|
| tipo | maior | menor | menor | maior | maior | menor | diminuto |
| em dó maior | C | Dm | Em | F | G | Am | B° |
| em sol maior | G | Am | Bm | C | D | Em | F#° |

Por isso os músicos chamam os acordes pelo **grau**, em algarismos romanos, e não pelo nome: **maiúscula para maior, minúscula para menor**, e o `°` para o diminuto. Escrito em graus, `I V vi IV` vale em qualquer tom. Em dó, é C G Am F; em sol, G D Em C. Mudou o tom, a música inteira muda junto, e continua soando bem.

## Tensão e repouso

Os acordes não são todos iguais em importância. Cada um tem uma função, e as três principais são:

- **O I, a casa (a tônica).** Soa resolvido, parado. Uma música quase sempre termina nele.
- **O V, a tensão (a dominante).** Soa como uma pergunta. Ele "puxa" de volta para o I.
- **O IV, o caminho (a subdominante).** Sai de casa sem pressa. Leva ao V, ou volta ao I.

Ouça a mesma frase duas vezes. Na primeira, ela para no V. Na segunda, volta ao I.

```ferret
# Tensão e repouso: a mesma frase duas vezes. Na primeira ela para no V e fica no ar; na segunda, volta ao I e descansa
song tempo=80 key=C
inst piano piano
inst baixo bass vol=-3
chords pergunta : I IV I V
chords resposta : I IV V I
section a bars=4 chords=pergunta
  piano : chord hold
  baixo : root hold
section b bars=4 chords=resposta
  piano : chord hold
  baixo : root hold
arrange a b
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jY6xSsRQEEX79xUXbFcRtJBIKqs0W0n6m2Q2-zB585h5WVx_x0_xx2TNBsHKZhjuHc6ZG7xK8q9PhcAk6-JagZjFZ-JgdMGw0HGSD_E77IlscZZohExEphFJ0UJwiP3PTntGIlzGJQ3c4aRTIahoIBjEeyZncE0jisxZ66d7vMm5fgkxeUGOTLrONegY3xUd3S-o-vYh9Ee1wZHFxiUVokKDpkWDdqtMPKv_Vi2a4NKXqAlER_P6EettvWECru5qbXDUaQi4-iuYalmzjdT9IW3W_5NoxjTK5afwDQ&nome=guia-05-os-acordes-4)


<!-- figura: roll compassos=8 titulo="A pergunta termina no V (G); a resposta volta ao I (C)" -->
![A pergunta termina no G; a resposta volta ao C](img/05-roll-tensao.svg)

A primeira metade fica no ar, esperando. A segunda fecha, como o ponto final de uma frase. É o mesmo jogo de pergunta e resposta da conversa, e é ele que dá direção à música.

De onde vem a tensão do V? Em dó, o V é sol (G B D). O si fica a meio tom do dó: ele "quer" subir para o dó. O ré quer descer para o dó. Quando o I chega, as duas vontades se resolvem de uma vez.

Os outros acordes do tom fazem as mesmas funções, com outra cor:

- o **vi** e o **iii** substituem o I (têm duas notas em comum com ele);
- o **ii** substitui o IV;
- o **vii°** substitui o V, com mais tensão ainda.

## As progressões

Uma sequência de acordes se chama **progressão**. Algumas são tão boas que aparecem em milhares de músicas. Ouça quatro, uma depois da outra:

```ferret
# Quatro progressões famosas, uma depois da outra: a do pop, a do pop triste, a cantiga e a aventura em menor
song tempo=100 key=C
inst piano piano
inst baixo bass vol=-3
chords pop     : I V vi IV
chords triste  : vi IV I V
chords cantiga : I IV I V
chords aventura : vi IV V iii
section pop bars=4 chords=pop
  piano : chord 1/4
  baixo : root 1/4
section triste bars=4 chords=triste
  piano : chord 1/4
  baixo : root 1/4
section cantiga bars=4 chords=cantiga
  piano : chord 1/4
  baixo : root 1/4
section aventura bars=4 chords=aventura
  piano : chord 1/4
  baixo : root 1/4
arrange pop triste cantiga aventura
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=lZIxbsMwDEV3neIDXVM0QTMZ8NQpYxfvdMy6QmtRIGUjPVhP0IsVtiyj3hoNgvAoPn4BesDrSEkFUaVXNvv5ZsMbDWJkB4wDoeMo3tARZExKFQidIEo8bCck9ZZ4BlcKyfcEBoEmDmlUAg8YOIg6k9Aj8RClPh2P-OCv-sX5YAnRU5C8Z9CSvwlaMsMkn_Xjs7u-i3a2zJtXhQsaTB6XppRyjLm04PlCKZVcc9e-sqUsXQ289874mryEZVxLavUZuaGOEh3WwFWGOD2dHdbMFVQkLahI1mB7T4b3qspD9q6V3ivb3r63FfxfHalS6PnPV9hibqpf&nome=guia-05-os-acordes-5)


<!-- figura: roll compassos=8 titulo="I V vi IV e vi IV I V: o piano muda pouco de um acorde para o outro, e o baixo pula para a fundamental" -->
![I V vi IV e vi IV I V no piano roll: o piano muda pouco, o baixo pula](img/05-roll-progressoes.svg)

| progressão | em dó | como soa |
|---|---|---|
| `I V vi IV` | C G Am F | o pop alegre: sai de casa, tensiona, escurece e volta |
| `vi IV I V` | Am F C G | os mesmos quatro acordes, começando no menor: o pop melancólico |
| `I IV I V` | C F C G | a cantiga, simples, que termina perguntando |
| `vi IV V iii` | Am F G Em | menor e em movimento: boa para aventura |
| `ii V I` | Dm G C | a frase do jazz: o caminho, a tensão e a casa |
| `I vi IV V` | C Am F G | a dos anos 50, a do "doo-wop" |

Repare que a primeira e a segunda usam **os mesmos quatro acordes**. Só a ordem muda, e o caráter muda junto: quem começa a frase dá o tom dela.

## O tom menor

Lá menor tem as mesmas sete notas de dó maior: as teclas brancas. A diferença é o **centro**. Em lá menor, a casa é o lá, e o acorde de casa é o Am.

```ferret
# O tom menor: lá menor tem as mesmas notas de dó maior, mas o centro é o lá. O V maior (E) puxa de volta para casa
song tempo=84 key=Am
inst piano piano
inst baixo bass vol=-3
chords casa : i iv V i | i VI III V
section a bars=8 chords=casa
  piano : chord hold
  baixo : root 1/4
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=LY27asNAEEX7_YoDaRLIgxAXRqDCRQpV7tSPpMVe4t0ROxvjQH4mZep8gn4syOtmGC733HPHnqKR6JPmhtPyU1-Kj4gRvUUxkhYxJs-0_BElaH5kzZXRp5KV5Rdd6Wf29LXB_fsD8-dFVu6spyLMkoVRTJxpOqyOWdvthg__1e6iC8kKc5Ck9dZgkHBRBjFbV9qnNzceNU92HaIhEM70BL4J9B1d19E782MJmhAGydZuqVB7tXOzNDXlqKfJcTM1ZNXC68vGSc6SDh5x_w&nome=guia-05-os-acordes-6)


Contados a partir do lá, os graus mudam de tipo:

| grau | i | ii° | III | iv | v (ou V) | VI | VII |
|---|---|---|---|---|---|---|---|
| em lá menor | Am | B° | C | Dm | Em (ou E) | F | G |

Um detalhe: nas teclas brancas, o v de lá menor é Em, um acorde menor, e ele quase não puxa para casa. Por isso a música em tom menor quase sempre usa o **V maior** (E, com o sol sustenido). O sol# fica a meio tom do lá e puxa para ele, como o si puxa para o dó no tom maior. No exemplo, o `V` maiúsculo pede exatamente esse acorde.

Dó maior e lá menor são **tons relativos**: as mesmas notas, outro centro. Todo tom maior tem o seu relativo menor, três meios tons abaixo.

## A quarta nota: a sétima

Empilhando mais uma terça em cima da tríade, o acorde ganha uma quarta nota: a **sétima**. Ouça primeiro as tríades, depois os mesmos acordes com a sétima.

```ferret
# A quarta nota: primeiro as tríades, depois os mesmos acordes com a sétima. O ii7 V7 Imaj7 é a frase do jazz
song tempo=84 key=C
inst piano piano
inst baixo bass vol=-3
chords triade : ii V I I
chords setima : ii7 V7 Imaj7 Imaj7
section a bars=4 chords=triade
  piano : chord hold
  baixo : root hold
section b bars=4 chords=setima
  piano : chord hold
  baixo : root hold
arrange a b
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jY4xTsNAEEX7PcWXaIGGSEaWXCAqV-nSj71DMiG7Y2YWBLlRCk7hiyFnEwlR0fzij-b9d4MnvL2TFULWQi0mk8RiCnIUm78pst8i8qTiUEdiT-qgUS2yY9QEgs-nIonusYZIg02DPtG-wXwC4cXIGVGxp-MxuOYtCqdJu8cVXvmrew6SvWASylqzFgPJp2Igd3zoobt7CONOLS5aQpHRQgQb9OivB-fF4nz4JXHO4DwW0QzCQObdCvWnq7CAy35be-z0EAMuDi1MtdTuyhn-cOr2_zlkRnnLi0_4AQ&nome=guia-05-os-acordes-7)


Com a sétima, a mesma progressão fica mais macia, mais rica, menos "certinha". É o som do jazz, da bossa e do lo-fi.

<!-- figura: teclado notas="C4:C E4:E G4:G B4:B | C4:C E4:E G4:G Bb4:Bb | D4:D F4:F A4:A C5:C" de=C4 ate=E5 titulos="Cmaj7: C E G B | C7: C E G Bb | Dm7: D F A C" cores="maior|verde|menor" tecla=22 -->
![Três acordes com sétima: Cmaj7, C7 e Dm7](img/05-setima.svg)

São três sétimas comuns:

- **`maj7`, a sétima maior** (C E G **B**): meio tom abaixo da oitava. Soa suave, sonhador. É a cor do I e do IV no jazz.
- **`7`, a sétima menor sobre um acorde maior** (C E G **Bb**): soa com vontade de ir embora. É a cor do V: o `V7` puxa para casa ainda mais que o `V`.
- **`m7`, o acorde menor com sétima** (D F A **C**): menor e macio. É a cor do ii.

Acima da sétima, dá para empilhar mais terças: a nona, a décima primeira e a décima terceira. São as **tensões** do jazz, e o capítulo 16 mostra como escrevê-las.

## A inversão e a condução das vozes

Volte ao piano roll das progressões, mais acima. Repare no piano: de um acorde para o outro, as notas quase não se mexem. Uma ou duas andam um passo, e as outras ficam paradas.

Isso acontece porque um acorde não precisa ter a fundamental embaixo. O dó maior pode ser C E G, mas também E G C, ou G C E. As mesmas notas, em outra ordem, se chamam **inversões**. O acorde continua sendo dó maior.

Um pianista escolhe, para cada acorde, a inversão que fica **mais perto** do acorde anterior. Cada nota anda o mínimo possível, como uma voz cantando uma linha suave. Isso se chama **condução das vozes**. Do C (C E G) para o Am, por exemplo, o dó e o mi ficam, e só o sol sobe um tom até o lá (C E A).

Enquanto isso, o **baixo** faz o contrário: toca a fundamental de cada acorde, e pula se for preciso. É o baixo que diz ao ouvido qual acorde está tocando. Com o baixo firme embaixo, as vozes de cima podem andar devagar.

## Em resumo

- Um **acorde** são três ou mais notas juntas, empilhadas de terça em terça.
- A **terça** decide a cor: 4 meios tons é **maior** (aberto), 3 é **menor** (fechado).
- A **cifra** escreve o acorde pelo nome (`Am`, `G7`); o **grau** escreve pelo lugar no tom (`vi`, `V7`). O grau vale em qualquer tom.
- O **I** é a casa, o **V** é a tensão que volta para casa, o **IV** é o caminho.
- Algumas **progressões** (`I V vi IV`, `ii V I`) aparecem em milhares de músicas.
- No tom **menor**, o centro muda, e o **V maior** puxa de volta para casa.
- A **sétima** deixa o acorde mais rico; o `V7` tem mais tensão que o `V`.
- O piano anda pouco de acorde em acorde (a **condução das vozes**); o baixo marca a fundamental.

## Para experimentar

1. No exemplo das progressões, troque `key=C` por `key=G`, ou por `key=Eb`. Toque de novo: a música inteira muda de altura, e soa igual.
2. Invente uma progressão de quatro acordes com o I, o IV, o V e o vi, e termine no V. Depois termine no I. Qual soa como fim?
3. No exemplo do tom menor, troque o `V` por `v` (minúsculo). Ouça como a volta para casa fica mais fraca.
4. Troque, numa progressão sua, cada acorde pela versão com sétima (`I` → `Imaj7`, `V` → `V7`, `ii` → `ii7`).

**No Ferret:** o capítulo 16 (*Os acordes no Ferret*) mostra tudo o que o `chords` entende: as tensões, os acordes emprestados como `bVII`, o `-` que repete. O capítulo 18 (*Os geradores*) mostra como transformar uma lista de acordes em piano, violão, arpejo e baixo, sem escrever nota por nota.

**Próximo:** [6. O ritmo](06-o-ritmo.md).
