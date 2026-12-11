# 2. As notas

> **Parte 1 · A música, do zero.** Este capítulo vem depois de [1. O som](01-o-som.md). Se você ainda não sabe o que é a frequência, ou por que o lá de 440 Hz e o de 880 Hz soam como a mesma nota, comece por ele.

No capítulo 1, a sirene subia passando por todas as alturas, sem degraus. A música não usa todas: ela escolhe alguns degraus e dá um nome a cada um. Esses degraus são as **notas**.

Este capítulo mostra quais são as notas, onde elas ficam no teclado do piano e os jeitos de chamar cada uma: dó, ré, mi; C, D, E; C4; e o número 60.

## As doze notas

Ouça o piano subindo, tecla por tecla, sem pular nenhuma.

```ferret
# As doze notas: o piano sobe de tecla em tecla, sem pular nenhuma, de um dó até o dó de cima
song tempo=80 key=C
inst piano piano
pattern sobe step=1/8
  piano : C4 C#4 D4 D#4 E4 F4 F#4 G4 | G#4 A4 A#4 B4 C5 - - - | . . . . . . . . | . . . . . . . .
  piano : . . . . . . . . | . . . . . . . . | C4 - - - - - - - | C5 - - - - - - -
section a bars=4
  play sobe
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=hY9NasNADIX3c4oHs03aFBQIAS8c5-ccii1SU89omBkvUnyhrnuEXCzYMfRvUT4QD_HgkyzKhEbfBV4zpy0UoWWvSHoWNIIsdccQ9wgLJHEIfccRXvxr73gxtnqH5vYJzrcP6BQbQd06Nkn9BVlc0GKzwptci8q0PuVZM00TOGeJ_iFNWULx8rwxmDtbVITKEvaEvSUcCEfC0RJOhAEnSygJpSXsCNUay4kBT7_4s_lm-LeLYbxi-YPhyzZjktS5VQ_GmWMqaFR0fJ0-Mxwj-4uAzR0&nome=guia-02-as-notas-1)

Cada passo sobe um degrau pequeno, sempre do mesmo tamanho. Depois de **doze** passos, algo curioso acontece: a nota de chegada soa como a de saída, só que mais aguda. No fim do exemplo, as duas tocam uma depois da outra: é a "mesma" nota.

A música do Ocidente usa **doze notas**. Depois da décima segunda, elas se repetem, mais agudas; antes da primeira, se repetem mais graves. Do grave ao agudo, o piano tem 88 teclas, mas só doze nomes.

O degrau entre uma nota e a vizinha se chama **meio tom** (ou semitom). É a menor distância entre duas notas no piano. Dois meios tons fazem um **tom**. O [capítulo 3](03-os-intervalos.md) mede tudo com essa régua.

## O teclado

As doze notas ficam no teclado do piano assim:

<!-- figura: teclado notas="C4:C C#4:C# D4:D D#4:D# E4:E F4:F F#4:F# G4:G G#4:G# A4:A A#4:A# B4:B" de=C4 ate=B4 titulo="As doze notas no teclado: sete teclas brancas e cinco pretas" -->
![As doze notas no teclado: sete teclas brancas, C D E F G A B, e cinco pretas entre elas](img/02-doze-notas.svg)

Repare no desenho das teclas pretas: elas vêm em grupos de **duas** e de **três**, alternados. É assim que se acha uma nota no piano sem contar teclas:

- o **dó** (C) é a tecla branca logo à esquerda do grupo de **duas** pretas;
- o **fá** (F) é a tecla branca logo à esquerda do grupo de **três** pretas.

As teclas brancas têm os sete nomes: C, D, E, F, G, A, B (dó, ré, mi, fá, sol, lá, si). As pretas ficam entre elas e ganham o nome da vizinha, com um sinal: o sustenido ou o bemol, mais abaixo.

Entre o mi e o fá, e entre o si e o dó, **não há tecla preta**. Ali, duas teclas brancas vizinhas já estão a meio tom uma da outra. Em todos os outros lugares, entre duas brancas há uma preta, e elas ficam a um tom.

Ouça só as brancas, e depois só as pretas:

```ferret
# Só as teclas brancas (a escala de dó maior), e depois só as pretas: cinco notas que soam bem em qualquer ordem
song tempo=96 key=C
inst piano piano
pattern brancas step=1/8
  piano : C4 D4 E4 F4 G4 A4 B4 C5 | - - - - - - - . | C5 B4 A4 G4 F4 E4 D4 C4 | - - - - - - - .
pattern pretas step=1/8
  piano : C#4 D#4 F#4 G#4 A#4 C#5 - - | A#4 G#4 F#4 - D#4 F#4 C#4 - | F#4 G#4 A#4 C#5 D#5 C#5 A#4 - | F#4 - - - - - - .
section a bars=4
  play brancas
section b bars=4 key=F#
  play pretas
arrange a b
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=bZBNasMwEIX3PsUDbVpoWgqT0ga8SJzYB-gJxvYQTG3J0SiLgG-VI-RixXJiGlIEEqP3vfkz-L6cwYogVcuK0rOtWPHEEK24ZdSC-nJGx43zzy8Q1NK7RqGTr_cSWFeoGls5WBdYcTgK1HGHUjpIh8OR28NRPJyvpUvU2T2CdL1Lvz7wI6c0SxqrAX3D1k130nMI4u3ckAbp0_e3zwRXbIWMsCXsCDmhIKwJG0K2xIDF3XnFMH5vIlJEfBetGT2yc-FpsH_rGsLWEHJDKAxhbQiZWUb_EKPiqi5mLovR8ODZmmV813_0-35UqtA4C0bJXlMaG2n5dFvMrJdXPS40NzdsGiNh79nuZcyS_AI&nome=guia-02-as-notas-2)

As sete brancas, de dó a dó, são a **escala de dó maior**, a escala mais conhecida da música. As cinco pretas formam uma escala de cinco notas (a **pentatônica**), que soa bem em quase qualquer ordem: é por isso que tanta gente improvisa nelas sem saber nada de música. O [capítulo 4](04-as-escalas-e-o-tom.md) explica as duas.

## A oitava

Ouça o mesmo dó em três alturas, primeiro um de cada vez, depois todos juntos.

```ferret
# A oitava: o mesmo dó em três alturas, um de cada vez e depois os três juntos. Juntos, eles quase viram um som só
song tempo=72 key=C
inst piano piano
pattern oitavas step=1/2
  piano : C3 - | C4 - | C5 - | C3 -
  piano : .  . | .  . | .  . | C4 -
  piano : .  . | .  . | .  . | C5 -
section a bars=4
  play oitavas
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=hY4xasNAEEX7PcUHt5ZMZBuDQUVQl1tMrMFsot3Z7IwEDj5RWh9BFwuKFDBu3PzXvP_5K7xCvNFARwgCaxC04w0cYHn8UVBnfSZdow9oGSdqCQN_g9FyEq8QXcyPPppoibc_rsEdK756UsbgM4VpQSVAx5tTiWcYhyT1ocInX-rG-aiG5CnKnC6RGee4_FOocapfNpXDoh3RbFHgimY3Yz9ji-LOKYES1wdMjafOHoVTPpmXCMI7Za13U6mjy_8pRzlTPDPI_QI&nome=guia-02-as-notas-3)

Cada dó vibra **o dobro** do dó de baixo. Como você viu no capítulo 1, esse dobro dá a mesma nota, mais aguda. A distância entre uma nota e o dobro dela se chama **oitava**. São doze meios tons, e oito teclas brancas, contando as duas pontas (dó, ré, mi, fá, sol, lá, si, dó): daí o nome.

Juntas, as oitavas se fundem tanto que quase viram um som só, mais cheio. Por isso um homem e uma mulher cantando "a mesma melodia" cantam, quase sempre, em oitavas diferentes, e ninguém acha que estão em notas diferentes.

Lembra dos harmônicos do capítulo 1? O segundo harmônico de uma nota é a oitava dela. Uma nota já traz a oitava de cima "escondida" dentro do som, e é por isso que as duas combinam tanto.

## O sustenido e o bemol

A tecla preta entre o dó e o ré tem dois nomes. Ouça:

```ferret
# O sustenido e o bemol: C#4 e Db4 são a mesma tecla, e soam igual. Depois, o mi sustenido, que é o fá
song tempo=80 key=C
inst piano piano
pattern dois step=1/4
  piano : C4 C#4 D4 - | D4 Db4 C4 - | E4 E#4 F4 - | F4 Fb4 E4 -
section a bars=4
  play dois
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=RU4xisNAEOv3FQK3zl0CUxwBV3bc3hvGycQs8e5sPOsicJ8JqfIOf-ywfXCNhISQVOAbNlmW6C8KgaKToMMRdUEQNB3B5peCEcQCI8t54BICUw7w_cTDBxpJ6q2EIvj_thL3STC_objOT2cae2QJSauvPW7yqGrno2Ukz1E3dIlzljHiot5gWVJ1-CSHv8wRNa3HGsIOPwstB-tNnQingtBuqiW0HS3mzpmcs9cIRsejVWvhwI91xfE4cuwF7H4B&nome=guia-02-as-notas-4)

- O **sustenido** (♯, escrito `#`) sobe a nota meio tom. **Dó sustenido** (`C#`) é a tecla logo acima do dó.
- O **bemol** (♭, escrito `b`) desce a nota meio tom. **Ré bemol** (`Db`) é a tecla logo abaixo do ré.

São a mesma tecla, e soam igual. Os dois primeiros compassos do exemplo sobem pelo `C#` e descem pelo `Db`: a nota do meio é a mesma.

<!-- figura: teclado notas="C#4:C# D#4:D# F#4:F# G#4:G# A#4:A# | Db4:Db Eb4:Eb Gb4:Gb Ab4:Ab Bb4:Bb" de=C4 ate=B4 titulos="Com sustenido: a branca da esquerda, meio tom acima|Com bemol: a branca da direita, meio tom abaixo" cores="maior|menor" tecla=30 -->
![As cinco teclas pretas com os nomes de sustenido e de bemol](img/02-sustenido-bemol.svg)

Qual nome usar? Depende do tom da música. Em sol maior, a tecla preta perto do fá se chama fá sustenido (`F#`); em fá maior, a perto do si se chama si bemol (`Bb`). A regra é que cada uma das sete letras apareça uma vez na escala. O [capítulo 4](04-as-escalas-e-o-tom.md) mostra por quê.

O sinal também vale nas teclas brancas. Como não há tecla preta entre o mi e o fá, o **mi sustenido** (`E#`) é o próprio fá, e o **fá bemol** (`Fb`) é o próprio mi. É o que tocam os dois últimos compassos do exemplo. Esses nomes são raros, mas aparecem em alguns tons.

Quando uma nota volta ao natural, sem sustenido nem bemol, a partitura usa o **bequadro** (♮). Ele aparece no [capítulo 11](11-ler-e-escrever-musica.md).

## O nome com o número

O piano tem oito dós. Para dizer qual deles, junta-se ao nome um número: a **oitava** em que a nota está.

<!-- figura: teclado notas="C2:C2 C3:C3 C4:C4 A4:A4 C5:C5 C6:C6" de=C2 ate=B6 tecla=22 titulo="Os dós do teclado com o número da oitava. O C4 é o dó do meio; o A4, o lá de 440 Hz" -->
![O teclado com os dós de C2 a C6, o C4 no meio e o A4](img/02-oitavas.svg)

- **O C4 é o dó do meio do piano**, o dó central. Fica mais ou menos no meio do teclado, na frente da fechadura.
- **O A4 é o lá da afinação**, o de 440 Hz do capítulo 1.
- O número **muda no dó**: de dó a si, todas as notas têm o mesmo número. O si logo abaixo do C4 é o B3; a nota logo acima do B4 é o C5.

Ouça a troca do número:

```ferret
# O número muda no dó: A3, B3, C4, D4. O lá e o si são da oitava 3; o dó e o ré, da 4
song tempo=84 key=C
inst piano piano
pattern troca step=1/4
  piano : A3 B3 C4 D4 | E4 - - - | D4 C4 B3 A3 | A3 - - -
section a bars=4
  play troca
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=LY7NSgMxFIX3eYoP3I6KJAtRZtFOu-4zXDuhDHZyhyQWCvMy4sq1O7d5MUkqBw4cvvtz7jgQyu_sozJ_jEJQxvLzwsZ2bG3H4Dp27oED5_KJR0kTqXwpo6BTlotgX2lbDcfy3VXmTNJwIvt50f7Z8e6v_WCmkDLLJEFvbhbJ2cdAjnoUUvZL__ToDP9DtQhby-DYOVb2jvumtebBVbaxrNUaMMkf86QB4U1i6tups1xvD4zEKOHkEfMH&nome=guia-02-as-notas-5)

Esse é um costume que confunde no começo: o lá e o si **acima** do C4 são A4 e B4, e os de **baixo** são A3 e B3. A oitava vai de dó a si, e não de lá a sol.

O piano inteiro vai do **A0** (o lá mais grave, de 27,5 Hz) até o **C8** (o dó mais agudo, de uns 4.186 Hz). Ouça os dois cantos, e um dó de cada oitava no meio:

```ferret
# O piano inteiro: do lá mais grave (A0) ao dó mais agudo (C8), passando por um dó de cada oitava
song tempo=100 key=C
inst piano piano
pattern teclado step=1/4
  piano : A0 - C1 - | C2 - C3 - | C4 - C5 - | C6 - C7 - | C8 - - - | . . . .
section a bars=6
  play teclado
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=Nc1RasMwEATQf51ioD8J1K3dpkkI-CP4AD3D1FqMqK0VkhII5DI5Q46QixVbKQvLYxl2XvCN4OgVzmdxUQ-wivFxw0SXMESeBatjvQYV9nEvZw4nq1h1-_UrAlOit4qgEadpCVlBT0uoyzzTJPUDskxB26au8SuXtjPOp_ysXrYJzFmiR5Z-pFWkLKFt3jcGz9gBxxoVugYVrug-Zn8Wb2Z_FW9n74r3qJa54q2MSdJnpx7ED2Nqt_P3kZf_VsMY6QcBzR8&nome=guia-02-as-notas-6)

No Ferret, as notas se escrevem assim mesmo, com a letra, o sinal e o número: `C4`, `F#3`, `Bb5`. Os exemplos deste livro usam esse jeito, e o [capítulo 17](17-nota-por-nota.md) mostra outro, pelos graus da escala.

Um cuidado: nem todo programa conta igual. Alguns chamam o dó do meio de C3. Este livro, o Ferret e a maioria dos livros de música usam C4.

## O número MIDI

Os programas de música e os teclados eletrônicos não usam nomes: eles dão a cada nota um **número**, o número **MIDI**. A conta é simples:

- o **dó do meio (C4) é o 60**;
- cada meio tom acima soma 1; cada meio tom abaixo, tira 1;
- cada oitava acima soma 12.

<!-- figura: teclado notas="C4:60 C#4:61 D4:62 D#4:63 E4:64 F4:65 F#4:66 G4:67 G#4:68 A4:69 A#4:70 B4:71 C5:72" de=C4 ate=C5 titulo="O número MIDI de cada tecla: o C4 é o 60, e cada meio tom soma 1" -->
![O teclado de C4 a C5 com o número MIDI de cada tecla, de 60 a 72](img/02-midi.svg)

| a nota | o número MIDI | a frequência |
|---|---|---|
| A0, a tecla mais grave do piano | 21 | 27,5 Hz |
| C3 | 48 | 130,8 Hz |
| C4, o dó do meio | 60 | 261,6 Hz |
| A4, o lá da afinação | 69 | 440 Hz |
| C5 | 72 | 523,3 Hz |
| C8, a tecla mais aguda do piano | 108 | 4.186 Hz |

Com o número, as contas ficam fáceis. Quantos meios tons do C4 ao A4? 69 − 60 = 9. Qual nota está uma oitava abaixo do 64 (o E4)? 64 − 12 = 52, o E3.

O número também dá a frequência. Cada meio tom multiplica a frequência pelo mesmo tanto, perto de 1,06; doze meios tons, então, multiplicam por 2, a oitava. A partir do lá de 440 Hz (o 69):

```text
frequência = 440 × 2 elevado a ((número − 69) ÷ 12)
```

É essa conta que o Ferret faz para cada nota, antes de calcular o som. Quando o Ferret grava um arquivo MIDI (o [capítulo 24](24-para-fora.md)), cada nota vai por esse número.

## Dó, ré, mi e C, D, E

As sete notas brancas têm dois jeitos de se chamar:

| dó | ré | mi | fá | sol | lá | si |
|---|---|---|---|---|---|---|
| C | D | E | F | G | A | B |

- **Dó, ré, mi** é o jeito do Brasil, de Portugal, da França, da Itália e da Espanha. É o que se canta na aula de música.
- **C, D, E** é o jeito dos países de língua inglesa e alemã, e o da **cifra**: os nomes dos acordes em cima da letra de uma música (`C`, `Am`, `G7`). É também o jeito do Ferret.

As letras começam no lá: A é o lá, B é o si, C é o dó. Para decorar, basta lembrar que **C é dó** e seguir a ordem, voltando ao A depois do G.

Ouça uma melodia conhecida, escrita com as letras:

```ferret
# Brilha, brilha, estrelinha: C C G G A A G, F F E E D D C. Dó dó sol sol lá lá sol, fá fá mi mi ré ré dó
song tempo=100 key=C
inst caixinha bell
inst piano piano vol=-6
pattern estrela step=1/4
  caixinha : C5 C5 G5 G5 | A5 A5 G5 - | F5 F5 E5 E5 | D5 D5 C5 -
  piano    : C3 - E3 -   | F3 - E3 -   | D3 - C3 -   | G3 - C3 -
section a bars=4
  play estrela
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=VY5BasMwEEX3OsWHbu02oVUXAS9c2dY5xomaiCqSkURpwJfJsmsfQRcrUm1K4f3R_AHN_Ae8eW0uVGFcXxWiV0bbCx0gICAh0aKFrDBgQI8eHTqIR3RpwSktCM4UmXQvCs5UeE_3oqvO-PRddEoLC86eEdV1cs1-t8OHujWCaRsijqS_8mGMypjf0aTJurV-OtPUr2yiGJW3a1BCiGpq9k8vDH8LDhA8IwszWp6RHDVmDDzTF2Z0PCM4aob1EJAXPKNGnwvyn3-uy43YnNwcC-oYtbMgjORDkyNNhm5bVEbekz0rEPsB&nome=guia-02-as-notas-7)

<!-- figura: teclado notas="C4:dó D4:ré E4:mi F4:fá G4:sol A4:lá B4:si" de=C4 ate=B4 titulo="Os dois nomes das teclas brancas: dó é C, ré é D, mi é E, fá é F, sol é G, lá é A, si é B" -->
![As sete teclas brancas com os nomes dó, ré, mi, fá, sol, lá, si](img/02-do-re-mi.svg)

Com sustenido e bemol, é igual nos dois jeitos: dó sustenido é `C#`, si bemol é `Bb`.

Um aviso: na Alemanha, o si se chama **H**, e o B é o si bemol. Você vai encontrar isso só em partituras antigas e em livros alemães. Neste livro, B é sempre o si.

## Em resumo

- A música usa **doze notas**, e depois elas se repetem, mais agudas ou mais graves.
- A distância entre duas notas vizinhas é o **meio tom**; dois meios tons são um **tom**.
- No teclado, as **sete brancas** são C D E F G A B; as **cinco pretas** vêm em grupos de duas e de três. O dó fica à esquerda do grupo de duas.
- Entre **mi e fá** e entre **si e dó**, não há tecla preta: ali o passo já é de meio tom.
- A **oitava** é a mesma nota com o dobro da frequência, doze meios tons acima.
- O **sustenido** (`#`) sobe meio tom; o **bemol** (`b`) desce. `C#` e `Db` são a mesma tecla.
- O **número** depois do nome diz a oitava, e muda no dó: o **C4** é o dó do meio; o **A4**, o lá de 440 Hz.
- O **número MIDI** conta os meios tons: o C4 é o **60**, o A4 é o **69**, e cada oitava soma 12.
- **Dó, ré, mi** e **C, D, E** são as mesmas notas. O Ferret e as cifras usam as letras.

## Para experimentar

1. No exemplo das teclas brancas e pretas, mude a ordem das notas do pattern `pretas`, usando só as cinco teclas pretas. Continua soando bem?
2. No exemplo da oitava, troque `C3`, `C4` e `C5` por `G2`, `G3` e `G4`. Ainda é a mesma nota em três alturas.
3. Em "Brilha, brilha, estrelinha", troque cada `5` por `4` na linha da `caixinha`: a melodia desce uma oitava inteira.
4. Faça a conta: qual é o número MIDI do G4? E do C2? (Respostas: 67 e 36.)

**No Ferret:** o [capítulo 17](17-nota-por-nota.md) (*Nota por nota*) mostra todos os jeitos de escrever uma nota: pelo nome (`C#4`), pelo grau da escala (`1`, `3`, `5`) e subindo ou descendo de oitava (`5'`, `5,`).

**Próximo:** [3. Os intervalos](03-os-intervalos.md).
