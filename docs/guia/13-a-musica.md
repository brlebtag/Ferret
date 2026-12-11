# 13. A música (`song`)

> **Parte 2 · O Ferret, tudo o que ele faz.** Este capítulo usa o que [4. As escalas e o tom](04-as-escalas-e-o-tom.md) e [6. O ritmo](06-o-ritmo.md) ensinam (o tom, o modo, o compasso, o balanço). Ele vem depois de [12. Começar](12-comecar.md) e antes do capítulo 14 (*Os instrumentos*).

A linha `song` é a primeira do arquivo. Ela diz o que vale para a **música inteira**: o andamento, o tom, o compasso, o balanço, a sala e o volume final.

```text
song tempo=84 key=Dm meter=4/4 seed=7 target=-16lufs room=2.4
```

Toda opção do `song` tem um valor de partida. Sem a linha, a música fica em 100 batidas por minuto, em dó maior, no 4/4. Escreva só o que você quer mudar.

Algumas opções do `song` também valem numa seção (o tom, o modo, o andamento, o compasso, os grupos e o rubato): a seção muda só o trecho dela, e o resto da música fica com o do `song`. O [capítulo 19](19-as-secoes.md) mostra como.

## O andamento: `tempo=`

O `tempo=` é a velocidade da música, em **batidas por minuto** (o BPM). Cada batida é uma semínima. O padrão é `100`, e vale de 20 a 400.

```ferret
# O andamento: 70 batidas por minuto, devagar. Troque por 140 e toque de novo
song tempo=70 key=C
inst piano piano
inst bumbo kick
chords roda : I vi IV V
pattern batida
  bumbo : x . . . x . . . x . . . x . . .
section a bars=4 chords=roda
  piano : chord 1/4
  play batida
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=dY7BioNQDEX37ysuzLY4FgRBcDWrrmYzdB99wXk4JjYvyvTvS9UuSyAhJ4RzP_ANkkgTi2uDukRHniJlzGqYkiyuJ0ReaSAr8GN6W3i7nasSDN_2yBBdNWSVAc7TrG1dYuR7-xWSZMecSHTvO-iWqVOMqR9D_6sWM0wjocEFa8LlimuYyZ1NjkABx0-DfxRbvZkhc-9JBYSOLLcVdkP7NAQcWZqd4vxZPdkf3V8iMiMZGBQe&nome=guia-13-a-musica-1)

Cada compasso de 4/4 tem quatro batidas. A 70, um compasso dura 3,4 segundos; a 140, a metade. O andamento muda só a velocidade: as notas e o tom continuam os mesmos.

Alguns andamentos de partida:

| andamento | onde se ouve |
|---|---|
| 60 a 80 | a balada, o lo-fi, a cena calma |
| 90 a 110 | o pop, a caminhada, a exploração |
| 120 a 130 | a música de pista (o house), a ação |
| 140 a 175 | o dubstep (140), o drum and bass (170 a 175), a perseguição |

## O tom: `key=`

O `key=` é o **tom**: a nota que é a casa da música, e se ela é maior ou menor. O padrão é `C`, dó maior.

- A letra é a nota: `C` (dó), `D` (ré), `E` (mi), `F` (fá), `G` (sol), `A` (lá), `B` (si).
- O `#` e o `b` logo depois sobem ou descem meio tom: `F#` (fá sustenido), `Bb` (si bemol).
- Um `m` no fim faz o tom **menor**: `Dm` (ré menor), `F#m`, `Bbm`.

Os graus contam a partir do tom. Nos acordes, `I` é o acorde da casa; nos patterns, o `1` é a nota da casa. Mudar o `key=` muda a música inteira de altura, sem mudar mais nada:

```ferret
# O tom: ré menor. Troque key=Dm por key=Em, e a música inteira sobe um tom
song tempo=96 key=Dm
inst harpa pluck
inst baixo bass
inst sino  bell vol=-4
chords roda : i VI III VII
pattern tema step=1/8 oct=5
  sino : 5 - 4 3 1 - - . | 3 - 4 5 6 - - . | 5 - 4 3 2 - - . | 1 - - - - - - .
section a bars=4 chords=roda
  harpa : arp up 1/8 oct=3
  baixo : root 1/4
  play tema
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=PY8xbsJAEEX7PcWT0sYggkGJJXdJ4SpNRD82K1hh72x211GQcqFcIS0Xi8CAppl5-vrz_wPvZB0q4umXwXqNMz6ifo6Wgz3WrwNB42V9Gx6xCMPpL7lOcD5bF4WkrWUczi4mqd-R7RC0fllfDYzzKbOXGITQj91hAq24b6WVlKY7Oa_Q2r7nS_u6KE2317hNRN0KFY5NQ9M0bJrGBMnZRn9-JaRsQ72YP6NdrleGyapiRUHJkgUFBTN-WF7IivWd3DRPdzKpbzMzyXbZqUdoJaa6ZIpVn2MZrr0qJAbGwC3G0nBtWBFVM4t5aSD0cryENhKj-J1FzD8&nome=guia-13-a-musica-2)

O tom diz quais notas a música usa (a **escala**). No ré maior, o fá e o dó são sustenidos; no ré menor, o fá e o dó voltam, e o si vira bemol:

<!-- figura: teclado notas="D4:1 E4:2 F#4:3 G4:4 A4:5 B4:6 C#5:7 | D4:1 E4:2 F4:3 G4:4 A4:5 Bb4:6 C5:7" titulos="key=D, ré maior|key=Dm, ré menor" cores="maior|menor" de=C4 ate=D5 titulo="O tom diz a escala: as sete notas, contadas a partir da casa" -->
![As escalas de ré maior e de ré menor no teclado](img/13-tom.svg)

O Ferret avisa quando uma nota escrita está fora do tom, para você ver se foi de propósito.

## O modo: `mode=`

O **modo** é a escala que os graus usam, a partir da nota do `key=`. Sem o `mode=`, o modo é o do tom: o maior (`major`), ou o menor (`minor`) com o `m`.

```ferret
# O modo dórico: a escala de ré menor com o 6 maior (o si natural). O acorde IV fica maior
song tempo=100 key=D mode=dorian
inst flauta flute
inst tapete pad vol=-8
chords roda : i IV
pattern escala step=1/8 oct=5
  flauta : 1 2 3 4 5 6 7 8 | 8 7 6 5 4 3 2 1
section a bars=4 chords=roda
  tapete : chord hold
  play escala
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=NY49agMxFAZ7nWIgTVIk8fp3WVCXxpU79y-SbAvv6i2SHDDkQqlzBF8smI3b4eObeWLHoF7xt98cnXYIoTjpBR_Itx-GkDTjdEBZM0jUzLNSIknqJUv_8sYOcZp9YLvnEJ1MM1M0HalhGNU2sxnncLUfd1uwXnOUZGIqlUMvlyoc-ksNE6kyhhoYxfOlvX1tjTtp9oWsXuiIbPdmlFpDTo_aUsNom_cWddWuDI_bjoY5C5asWLOh5ZuWDWtWLFkwpzEluBo1IXxKLnbJpLN3neGR002Yk_bewNjL9V9uJGdJx4CYPw&nome=guia-13-a-musica-3)

A flauta sobe e desce a escala: D E F G A **B** C D. É a escala de ré menor, com o si natural no lugar do si bemol. Esse si é a cor do dórico, e é ele que faz o `IV` ser um acorde maior (G). Com o modo, o `m` do `key=` não conta: escreva `key=D mode=dorian`, e não `key=Dm`.

<!-- figura: teclado notas="D4:1 E4:2 F4:3 G4:4 A4:5 Bb4:6 C5:7 | D4:1 E4:2 F4:3 G4:4 A4:5 B4:6 C5:7" titulos="key=Dm|key=D mode=dorian" cores="menor|roxo" de=C4 ate=D5 titulo="O dórico é o menor com o 6 meio tom acima" -->
![A escala de ré menor e a de ré dórico: só o sexto grau muda](img/13-dorico.svg)

Os modos que o Ferret conhece:

| modo | a escala | a cor |
|---|---|---|
| `major` | a maior | (o padrão, sem `m`) |
| `minor` | a menor | (o padrão, com `m`) |
| `dorian` | a menor com o 6 maior | o menor que não é triste: o jazz, o folk, o lo-fi |
| `phrygian` | a menor com o 2 meio tom abaixo | o flamenco, o metal |
| `lydian` | a maior com o 4 meio tom acima | o sonho, o mágico, a trilha de filme |
| `mixolydian` | a maior com o 7 meio tom abaixo | o rock, o blues, o forró |
| `locrian` | a menor com o 2 e o 5 abaixo | instável, quase não tem casa |
| `harmonic` | a menor com o 7 meio tom acima | a menor harmônica: o V maior, que puxa forte para a casa |
| `melodic` | a menor com o 6 e o 7 acima | a menor melódica: o jazz |
| `pentatonic` | as cinco notas sem meio tom (maior, ou menor com o `m`) | o rock, o folk, a música do Oriente: nada soa errado |
| `blues` | a maior ou a menor, e as notas de blue contam como do tom | o blues, o rock antigo |

A **pentatônica** e o **blues** seguem o `m` do tom, ao contrário dos outros: `key=Am mode=pentatonic` é a pentatônica menor (A C D E G), e `key=C mode=pentatonic` a maior (C D E G A). A pentatônica tem cinco notas, então o `6` já é o `1` de cima, como no [slendro](#a-afinação-tuning). Os acordes em grau continuam contando na escala de sempre: em `key=Am mode=pentatonic`, o `iv` é o Dm.

O **blues** guarda os sete graus da escala de sempre (no maior, com o 7 meio tom abaixo), e acrescenta as **notas de blue**: a terça, a quinta e a sétima meio tom abaixo (`3b`, `5b`, `7b`; no menor, o `4#`). Elas não dão o aviso de nota fora do tom: são de propósito.

```ferret
# O blues em lá menor: o 4# (o ré sustenido) cai num tempo forte, e o mode=blues diz que é de propósito
song tempo=84 key=Am mode=blues swing=0.66
inst guitarra guitar drive=2 vol=-4
inst baixo bass
chords doze : i - - - | iv - i - | v iv i v
pattern frase step=1/8 oct=4
  guitarra : 1' - 7 5 4# - 4 3 | 1 - - - . . . .
pattern linha step=1/4 oct=2 follow=chord
  baixo : 1 3 5 6
section a bars=12 chords=doze
  play frase linha
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=TZBLbsMwDET3OsUAWbQF6rROnDQwoEVP0DPIFuMIkUVXkp0myGW6zLpH8MUKf_rBbDgA-TjkAm8obEsBVMP2n6jJsc_ByBa4Z_j-htCGSM5ofkCpDFxbI1LdMPbsIz2CwKhZk5xA2lzw3hL6GzSh8dz0X8FEFoFdNU3KXYYjneVr_X8wnIyr5PNyuxXGhYiqNVF5r-YC2puO5AodW5lkU0-hzAejUCGI8sBeB2i-EHIYJKOuMB2S0V7RDcagE42KkbzD3qtACJEamT7twGWUmcDf5hzpHRK8YDP8I0GGNa5IZ_Zy0i_NGndQP7RspK2wZ2v5JMd0AnPgHCnW2GArApXRsINCoXyQ6QrTHXK4QwCNVec55ogXQy5XEZT4Bg&nome=guia-13-a-musica-4)

Há também os **maqams** da música árabe e os **ragas** da Índia, com as **notas entre as notas** (o quarto de tom): `rast`, `bayati`, `saba`, `hijaz`, `nahawand`, `kurd`, `bhairav`, `yaman` e `kafi`. Escreva como os outros: `key=D mode=rast`. A [referência](referencia.md#as-notas-entre-as-notas) tem as notas de cada um, e o [capítulo 28](28-receitas-do-mundo.md) tem a receita do maqam.

<!-- figura: teclado notas="D4:1 E4:2 F4+50:3 G4:4 A4:5 B4:6 C5+50:7 D5:8" de=C4 ate=E5 cores=roxo titulo="O rast em ré: o 3 e o 7 caem entre duas teclas (os losangos)" -->
![O teclado com a escala do rast em ré: o fá meio sustenido e o dó meio sustenido ficam em losangos, entre as teclas](img/13-rast.svg)

## O compasso: `meter=` e `beats=`

O `meter=` é a **fórmula de compasso**: quantos tempos cabem num compasso, e de que tamanho. O padrão é `4/4`. O número de baixo é a figura do tempo (1, 2, 4, 8 ou 16): `4` é a semínima, `8` a colcheia.

### A valsa: `meter=3/4`

```ferret
# A valsa: três batidas por compasso. O baixo no um, o piano no dois e no três
song tempo=150 key=F meter=3/4
inst piano piano
inst baixo bass
chords roda : I V7 V7 I
section a bars=8 chords=roda
  baixo : root x . .
  piano : chord . x x
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=LY1NSsRAEIX3fYoP3Ep00EEJ9GI2A7Ny576SNGOj6QpVrcQreQ0vNuQHiser4nuv7jjxI18uLdX-_5xOah7EmdTodZzEXRve6CTPSlG-x3uUKUtZ10Gzkxa35oNruVLTOGk8HB_5TL_xzJhqsvj08Bxy8bqHV90OW3kn7qH_UBsc00FoufD-sswleOpr1oLQiXl8ZQPjAgb2hhZTrcw0NIH9T7uhNMzMQcykXBMSbg&nome=guia-13-a-musica-5)

<!-- figura: roll compassos=4 titulo="A valsa: um-dois-três, o baixo no um e o piano no dois e no três" largura=620 -->
![A valsa no piano roll: em cada compasso, uma nota grave e dois acordes](img/13-valsa.svg)

Os geradores e os patterns contam no compasso da música: o ritmo escrito `x . .` tem três letras, uma por tempo do 3/4. Outros compassos comuns: `6/8` (a música de dois tempos, cada um dividido em três), `5/4`, `2/4`.

### Os grupos: `beats=`

Num compasso **ímpar**, como o 7/8, os tempos não são todos iguais. Eles se juntam em grupos de dois e de três, e o começo de cada grupo é um tempo forte. O `beats=` diz os grupos, somados com `+`:

```ferret
# O 7/8 em 2+2+3: um-dois, um-dois, um-dois-três
song tempo=200 key=Dm meter=7/8 beats=2+2+3
inst darbuka darbuka
inst sanfona accordion vol=-4
inst baixo   bass
chords roda : i i iv V
pattern tambor step=1/8
  darbuka : X . X . X . x
section a bars=8 chords=roda
  sanfona : chord . x . x . x x
  baixo   : root x . x . x . .
  play tambor
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=ZU7BSsNQELzvVwx4rE1rFAyBd_PuTbzuS541tO9t2N2W9Jf8DX9MYjQIsgy7zLAzc4NnPO4apIx6U2_uW5zztpfBbv8dW9fPDyOTcoCnPEqo93sc0zU8ZeTkScPsFBO7hW8zGoo5etZ4PvLvXkjj8iaFwV0n2g9ScJFT2D4sauRhEgCRzah7F-0NKj2jxTDPBS80snvSAuccRWGexnC3awhrYItXVCsmstT5nMSIrBYaLM5hdiasldqFn19WTIS1VAsV8T9ihYqA8cTXnzLEqlwOCUxf&nome=guia-13-a-musica-6)

<!-- figura: grade compassos=1 passo=1/8 titulo="O 7/8 em 2+2+3: o baixo e o tambor marcam o começo de cada grupo" -->
![A grade de um compasso de 7/8: o baixo e o tambor nos passos 1, 3 e 5](img/13-sete-oitavos.svg)

O baixo e o tambor marcam o começo dos grupos (o 1, o 3 e o 5), e a sanfona responde entre eles. No começo de cada grupo, o acorde e o arpejo tocam um pouco mais forte, e o `euclid` acentua. Os grupos precisam somar o número de cima do compasso: `2+2+3` no 7/8, `3+3+2` no 8/8.

O 7/8 da dança dos Bálcãs está no [capítulo 28](28-receitas-do-mundo.md).

## O andamento que respira: `rubato=`

Um músico tocando sozinho não toca como uma máquina: ele segura um pouco no começo da frase, corre no meio, e segura de novo no fim. O `rubato=` faz isso, na música inteira. Vai de `0` (o padrão, o tempo firme) a `0.5`; `0.1` já é de leve.

```ferret
# O rubato: o andamento respira, como um pianista sozinho
song tempo=72 key=G rubato=0.2
inst piano  piano
inst cordas strings vol=-10
chords roda : I vi IV V
pattern tema step=1/4 oct=5
  piano : 3 2 1 2 | 3 3 3 - | 2 2 2 - | 3 5 5 -
section a bars=4 chords=roda
  cordas : chord hold
  play tema
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=NY7BasNADETv-xUDvdZt7MQUDHsOOfWWu7Je7KX2apGUQEI-PthOmYPgwczTB34h1wsZd2BQ7mmO2RgStSShTwSeGdcZJVFOagTlR8ojO-U8wOJc2P80-It3f3wv-d1X41JWW0uM7WwksPSkUJOUB8WNJ1_VOxdGll4h3BM6nHBLOJ1xdoXMouTFQ1CLxdffB3Aw37r3Ljrs0aBGgyf2ayo80aypVtaiReU0BkucQbiQqD9gk_pF6vD_WbdhjDz1i2Ki-2p3JEJ5iCD3Ag&nome=guia-13-a-musica-7)

O rubato conta em frases de quatro compassos. **Cada frase dura o mesmo que sem ele:** o que a música ganha no meio, ela devolve nas pontas. Por isso o loop e as seções seguintes não saem do lugar. A curva de cada frase sai do sorteio do `seed=`.

## O balanço: `swing=`, `swing.step=` e `loose=`

### `swing=`

No jazz, no lo-fi e no samba, as notas curtas não são todas do mesmo tamanho: a primeira de cada par fica mais longa, e a segunda chega **atrasada**. É o **balanço** (o swing). O `swing=` diz o quanto: de `0.5` (o padrão, reto) a `0.75`.

```ferret
# O balanço: as semicolcheias do chimbal no swing=0.62, e um pouco de tempo solto
song tempo=88 key=F swing=0.62 loose=6ms
inst bumbo   kick
inst caixa   snare vol=-4
inst chimbal hat   vol=-8
inst piano   keys  vol=-4
chords roda : Imaj7 vi7 ii7 V7
pattern batida
  bumbo   : x . . . . . . x x . . . . . . .
  caixa   : . . . . x . . . . . . . x . . .
  chimbal : x x x x x x x x x x x x x x x x  vel=0.4..0.7
section a bars=4 chords=roda
  piano : chord hold
  play batida
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=fU_LasMwELzrKwZ6bUUoIQ4GXQs99db7Wl5sNZLWaJU0-aJ-SH-sJHZCyKHMaeexzDzhAx1Fyr8_0oIUyil4iX7kQIpe4MeQOorIAv0OeXAru3l9BmOfMMneC3pG5TQJVGIVo5KHmXDbLXZ8cm93SUQRZbdJakLWim6fOgGwC343M57CkQBopsI4SHQv60VZqoxUgVnZzsoUKF--8ElxzfhRSq8o0hNavCf6anAIDUJo8NmYiWrlktFRDT0Z3Kq0OMLe4fhwW4NbyfbOZR9SN-9Su718-g84cHQru7Z2ZRuj7GuQDEJHRd0a8yB3HmSwbG5nFqPE_kxGOl0XUSmUBwaZPw&nome=guia-13-a-musica-8)

Com `swing=0.62`, cada par de semicolcheias vira 62% e 38% do tempo dele. O chimbal deixa de soar como uma máquina de costura e passa a **balançar**. O `0.66` é o balanço de tercina, o mais redondo; acima de `0.7`, o balanço fica manco.

### `swing.step=`

O `swing.step=` diz **quais** notas balançam. O padrão é `1/16`: as semicolcheias balançam, e as colcheias ficam no lugar (o lo-fi, o funk, o samba). Com `1/8`, as colcheias balançam: é o jazz.

```ferret
# O jazz: o balanço nas colcheias (swing.step=1/8), no prato e no piano
song tempo=132 key=Bb swing=0.66 swing.step=1/8
inst prato cymbal decay=0.6 vol=-12
inst piano keys vol=-4
inst baixo bass
chords roda : ii7 V7 Imaj7 vi7
pattern conducao step=1/8
  prato : x . x x x . x x
section a bars=4 chords=roda
  piano : chord . . . x . . x .
  baixo : walk 1/4
  play conducao
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=VY5BTsMwEEX3PsWX2IAEKSlRgyJ5w44VO_YTx2rdOp7IY9qkF-IgXAw5CZXQSDOjr_l_3h0-cKTrtQGjJU_h55sRSGDYm4N1JLiXiwv7QpIddLl5fXhEYAyREsPOq6PASjjskWw_sC5ftjjZSb-1mK36udjt8D9FuSBpTTFT35JHZw1N-RZn9vqp3K43OT7nyaJXi9ySGzOyiDIHjp0gckdo4FyNzxrvPR1rnF2tBkrJxgDDofsyxLgxYAVoMKLAONc8lViTHAcQWoqiKyw_dP6RbTNTs6go5hr_usIK1-BC_oRyU2WLp-mGoChGCnsLUr8&nome=guia-13-a-musica-9)

O prato toca a condução do jazz: no `x x` de cada tempo, a segunda colcheia chega atrasada (o "ding, di-ding"). Só balançam os passos de `1/8` ou menores: o `walk 1/4` do baixo e um `chord hold` ficam no lugar.

### `loose=`

O `loose=` solta o tempo, como de gente tocando: cada nota adianta ou atrasa um pouco, sorteado, até o tanto escrito. Escreva em milissegundos (`loose=6ms`) ou em segundos (`loose=0.006`), até 50 ms. No exemplo do chimbal, `loose=6ms` tira a precisão de máquina sem que ninguém perceba um erro. Uma nota nunca passa para o compasso de antes: o loop continua cortando no lugar.

O balanço também vale num pattern, numa linha ou num gerador só, no lugar do da música (o [capítulo 17](17-nota-por-nota.md) mostra).

## O sorteio: `seed=`

Algumas coisas no Ferret são **sorteadas**: a força de cada nota numa faixa (`vel=0.3..0.9`), o `loose=`, a curva do `rubato=`, a nota que toca às vezes (`x?`), os estalos do vinil. O `seed=` é o número desse sorteio. O padrão é `1`.

```ferret
# O sorteio: a força de cada nota sai do seed=. Troque seed=7 por seed=8
song tempo=96 key=C seed=7
inst harpa pluck
chords roda : I vi IV V
section a bars=4 chords=roda
  harpa : arp updown 1/16 vel=0.2..0.9
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=Lcw7DsIwEITh3qcYid48hAJEckWVigalX-IFLMBr1k4QJ-IgXAyhpJtf-jQzHJBFCwepQTiLfj8Ez-jIE6IUQqYAL8jM3lkcVZ49j7VBEh3n1mSJFxR-JHG7Cjd-u_2kTIi54EqaCOnedzfTXUV9hoon1GgwBDQtWpO5K0EiCCfS7NYYoftDg-miBmlCn7y8IpbzZYWB725hV9Yu7M6QKsULg8wP&nome=guia-13-a-musica-10)

<!-- figura: roll titulo="seed=7: cada nota com uma força sorteada (as mais claras são as mais fracas)" largura=620 -->
![O arpejo com a força sorteada: as notas têm tons diferentes de cor](img/13-seed.svg)

O sorteio é sempre o mesmo para o mesmo número: o mesmo arquivo toca sempre igual, byte a byte, no navegador e na linha de comando. Outro número dá outras forças, outros estalos, outro rubato: uma "outra tomada" da mesma música. Se você gostou de como uma música soa, o `seed=` guarda aquilo para sempre.

## O volume final: `target=`

Você não acerta o volume da música à mão: o Ferret mede o som inteiro e leva ao `target=`, em **LUFS** (a medida de volume que o ouvido sente, a mesma das plataformas de música). O padrão é `-16`, bom para jogo. O `-14` é o das plataformas de música.

```text
song tempo=96 key=Dm target=-14lufs      # também vale target=-14
```

Depois de medir, o Ferret segura os picos abaixo de −1 dBFS, para o som nunca rachar. O `vol=` de cada instrumento é só o equilíbrio entre eles; o `target=` é o volume do todo.

Num jogo, deixe todas as músicas no mesmo `target=`: ao trocar de fase, a música nova chega no mesmo volume da antiga.

## A sala: `room=`

O som de verdade sempre toca numa sala: ele bate nas paredes e volta, cada vez mais fraco, até sumir. Esse eco que se espalha é a **sala** (o reverb). O `room=` é o **tamanho** da sala: quantos segundos o eco leva para sumir, de `0.1` a `12`. O padrão é `2.2`.

```ferret
# Uma sala grande: o eco leva 6 segundos para sumir. Troque por room=0.5 e ouça a sala fechar
song tempo=70 key=Am room=6
inst sino  bell decay=3 reverb=0.5
inst harpa pluck
chords roda : i VI III VII
pattern gotas step=1/8 oct=5
  sino : 5 . . . . . 3 . | 1 . . . . . . . | 4 . . . . . 6 . | 5 . . . . . . .
section a bars=4 chords=roda
  harpa : arp up 1/8 oct=3
  play gotas
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=VY5BTsNADEX3c4ovsQ-t0gQUaRYsZw_dOxOTRE3Gg2dSKRL34SBcDLUpqMgrP31_vwe8zYREE6FXCh03ELAXTHwm1EjcL6GThEhKSMs8aoFXlY-FEUWhIrPdFRUYsnx_EW5l7-wHUpMk9Mg8R7FPO5x4tS_zdlObMaSMNAYBWp4mdOxptSWUz6ztpXSLDKSREKfFn4wfRLsElY7QYMTRwTmHo3MmUs6sAb1kSkiZo90_PkN8tpXB9qhBheJvShT4xP6OFFdyuNvqK6n-Z0xin0cJILSkyR6wedmLl8HNuAFpxBLxq1EaIE60boqGVCn0DDI_&nome=guia-13-a-musica-11)

| `room=` | a sala |
|---|---|
| `0.3` a `1` | um quarto, um estúdio: perto e seco |
| `2` a `3` | uma sala de concerto (o padrão) |
| `5` a `8` | uma catedral, uma caverna |
| `10` a `12` | um espaço sem fim, o som do ambiente |

A sala é **uma só** para a música inteira. Quanto de cada instrumento vai para ela é o `reverb=` do `inst` (o [capítulo 14](14-os-instrumentos-no-ferret.md)): o sino do exemplo vai mais para a sala (`reverb=0.5`) e parece mais longe.

A música ganha, no fim, uma **cauda** de `2.5 + room` segundos, para o eco sumir inteiro: com `room=6`, são 8,5 segundos depois da última nota. No `_loop.wav`, essa cauda volta para o começo, e a emenda continua sem estalo.

## O som gasto: `tape=` e `vinyl=`

Duas opções imitam o som de um disco velho. As duas vão de `0` (o padrão, nada) a `1`:

- **`tape=`**, a fita: a altura oscila de leve (uma volta lenta por compasso e um tremido rápido) e o agudo cai. `0.3` já se ouve.
- **`vinyl=`**, o disco de vinil: o chiado de fundo e os estalos. Os estalos são sorteados pelo `seed=`: o mesmo arquivo, os mesmos estalos.

```ferret
# A fita e o disco: o piano oscila de leve (tape=0.4), e o chiado e os estalos ficam no fundo (vinyl=0.5)
song tempo=78 key=Eb tape=0.4 vinyl=0.5 swing=0.58
inst piano keys
inst baixo bass vol=-3
inst bumbo kick
inst caixa snare vol=-6
chords roda : Imaj7 vi7 ii7 V7
pattern batida
  bumbo : x . . . . . . . x . x . . . . .
  caixa : . . . . x . . . . . . . x . . .
section a bars=4 chords=roda
  piano : chord hold
  baixo : root 1/4
  play batida
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=XY_BasMwDIbvfoofdmlh6zrWLSWQww477AV2V2y3VeNYwXKz5O1HmnTQIQyS-Cx9esAHDpwJHgLHaqWEoGOKAlHLgeA8gu89Vpk6X203u_XjlbYnJidTqvCaKYjiwJZaRMHhEp1g1XMcQ7XdvK2NSjwi-7aTqtij8WP1WeM2En8g9Ifjccr2hqPmxaXxo851TTwIalJFL6F6el3al7YWNGybubbEA0EjJT9z78aeJDlFEkco8dXSuUDPBZgLfBemo5x9iqgpsyODZWSJAZu7GJa3hMGyrLwj_v-YSPU2s0QQakpa7TArVZOSwXJqOXdxkuAmi-u9JZJIxsvzbuICjTdNSoni0YPMLw&nome=guia-13-a-musica-12)

É o som do lo-fi: a receita inteira está no [capítulo 26](26-receitas-eletronicas.md). No `--stems`, o chiado do vinil sai num arquivo à parte (o `_vinil`).

## A afinação: `tuning=`

A afinação é **onde** cada nota fica. O padrão, `equal`, divide a oitava em doze meios tons iguais: é a afinação do piano, e de quase toda música de hoje. O `tuning=` troca a afinação da música inteira:

- **`just`**, a afinação **justa**: cada nota fica no intervalo "puro" a partir do tom. A terça maior fica uns 14 centésimos abaixo, e a quinta, 2 acima. Os acordes param de bater: soam mais parados, mais limpos. É a afinação de um coro sem piano.
- **`pelog`** e **`slendro`**, as afinações do **gamelão** de Java e de Bali. Os graus caem nas notas delas, no lugar da escala. O `pelog` tem sete notas na oitava (os graus de 1 a 7, como sempre); o `slendro`, cinco notas quase iguais, e o 6 já é o 1 da oitava de cima.

```ferret
# O gamelão: com tuning=pelog, os graus caem nas notas do pelog
song tempo=80 key=C tuning=pelog
inst metal gamelan
inst gongo gong vol=-6
pattern tema step=1/8 oct=4
  metal : 1 2 3 5 6 5 3 2 | 1 . 3 . 5 6 7 8
  gongo : 1 - - - - - - - | . . . . . . . .  oct=2
section a bars=4
  play tema
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=XY5BagJBFET3fYqCbHXizEQdhF55gJzhZ_JpBrv_b7q_guBtcpRcLNi6MRTUoihe1Rs-EShx_P3RA2ZNsLMsEnzmqGEFrQiFzhUzcYJQhahRxbeiNVxVCTBOWf20wYmv_viCcItUQ2Kj-BgieURBJWhzXDT69c5lMuMidxqhGmffv0_Q2fyHwxNxQI8BI7bYYYsRA27o0WFE17I9Jocn-95dv-iG7p8afnCVZ1tUQPiiUttejnRtVxyVQhIY5P4A&nome=guia-13-a-musica-13)

O `--at` mostra onde cada nota caiu, com os centésimos (o centésimo de meio tom): no compasso 1, o metal toca `C4 C#4+20c D#4-30c G4-30c G#4-15c…`. Nenhuma delas cai numa tecla do piano. Com o `pelog` e o `slendro`, o `mode=` fica de fora (o Ferret avisa).

O `tuning=` vale a música inteira: escreva no `song`. O gamelão inteiro está no [capítulo 28](28-receitas-do-mundo.md).

## Em resumo

| opção | padrão | o que faz |
|---|---|---|
| `tempo=` | `100` | as batidas por minuto, de 20 a 400 |
| `key=` | `C` | o tom: `D`, `Dm`, `F#m`, `Bb` |
| `mode=` | o do tom | o modo: `dorian`, `lydian`, `mixolydian`, `phrygian`, `locrian`, `harmonic`, `melodic`, `major`, `minor`, e os maqams e ragas |
| `meter=` | `4/4` | o compasso: `3/4`, `6/8`, `7/8` |
| `beats=` | nenhum | os grupos do compasso: `2+2+3` |
| `rubato=` | `0` | o andamento que respira, de 0 a 0.5 |
| `swing=` | `0.5` | o balanço, de 0.5 (reto) a 0.75 |
| `swing.step=` | `1/16` | quais notas balançam: `1/16` ou `1/8` |
| `loose=` | `0` | o tempo solto: `loose=6ms`, até 50 ms |
| `seed=` | `1` | o número do sorteio |
| `target=` | `-16` | o volume final, em LUFS |
| `room=` | `2.2` | o tamanho da sala, em segundos, de 0.1 a 12 |
| `tape=` | `0` | a fita gasta, de 0 a 1 |
| `vinyl=` | `0` | o chiado e os estalos do disco, de 0 a 1 |
| `tuning=` | `equal` | a afinação: `equal`, `just`, `pelog`, `slendro` |

## Para experimentar

1. No exemplo do tom, troque `key=Dm` por `key=D` e os acordes por `I vi IV V`. A mesma melodia, no maior.
2. No exemplo do dórico, troque `mode=dorian` por `mode=phrygian`, e depois por `mode=harmonic`. Ouça qual nota da escala muda em cada um.
3. No exemplo do chimbal, troque `swing=0.62` por `swing=0.5`, e depois por `swing=0.7`. Do reto ao manco.
4. No exemplo da sala, ponha `room=0.5`, e depois `room=12`. Grave os dois pela linha de comando e compare o tamanho da cauda que o Ferret escreve.
5. Ponha `vinyl=0.3` numa música sua, e troque o `seed=`: os estalos mudam de lugar.

**Próximo:** [14. Os instrumentos (`inst`)](14-os-instrumentos-no-ferret.md).
