# 14. Os instrumentos (`inst`)

> **Parte 2 · O Ferret, tudo o que ele faz.** Este capítulo usa o que [9. Os instrumentos e o timbre](09-os-instrumentos-e-o-timbre.md) e [10. A mistura](10-a-mistura.md) ensinam (o timbre, o volume, o lado, a sala). Ele vem depois de [13. A música](13-a-musica.md) e antes do capítulo 15 (*O catálogo de timbres*), que mostra cada timbre, um por um.

Cada instrumento da música é uma linha `inst`. Ela diz o nome dele, o timbre e as opções. Este capítulo mostra as opções que valem para **todos** os instrumentos: o volume, o lado, a sala, o eco, o abaixar quando o bumbo bate, o som sujo, o balanço e o recorte, a força do músico e o instrumento de verdade no MIDI. As opções de cada timbre (o `decay=` do `pluck`, o `wave=` do `synth`) ficam para o [capítulo 15](15-o-catalogo-de-timbres.md).

## Como um instrumento é escrito

```text
inst nome tipo opção=valor …
```

```text
inst harpa  pluck decay=1.8 reverb=0.3
inst baixo  bass  vol=-4
inst nevoa  pad   reverb=0.5 vol=-8
```

- **O nome** é seu: `harpa`, `baixo`, `nevoa`, `violao2`. É por ele que as seções e os patterns chamam o instrumento (`harpa : arp up 1/8`). Dois instrumentos não podem ter o mesmo nome.
- **O tipo** é o timbre, um da lista do [capítulo 15](15-o-catalogo-de-timbres.md): `pluck`, `bass`, `pad`, `piano`, `violins`, `kick`… Tudo é calculado na hora, sem gravações.
- **As opções** vêm depois, em qualquer ordem, todas com `nome=valor`. Todas têm padrão: sem nenhuma, o instrumento já toca.

Um tipo que não existe é erro, e o Ferret diz a lista dos que existem:

```text
musica.ferret:3:12 erro: tipo de instrumento "harpa" não existe. Use: pluck, bell, pad, bass, synth, …
```

Dois instrumentos podem ter o mesmo timbre com opções diferentes: `inst sino1 bell decay=1` e `inst sino2 bell decay=4` são dois sinos, um curto e um longo.

Uma opção do `inst` vale a música inteira. Numa seção, ela pode mudar só ali, e até andar de um valor a outro (`vol=-22>-8`): o [capítulo 19](19-as-secoes.md) mostra como.

## O volume, o lado e a sala

Três opções que você vai escrever em quase toda música:

| opção | padrão | o que faz |
|---|---|---|
| `vol=` | `0` | o volume, em dB: `-6` é a metade da força, `+6` o dobro |
| `pan=` | `0` | o lado: de `-1` (todo à esquerda) a `1` (todo à direita); `0` é o meio |
| `reverb=` | `0.2` | quanto do instrumento vai para a sala (o eco do lugar), de 0 a 1 |

```ferret
# Uma caverna: o tapete baixo e escuro, o sino longe na sala, a harpa à esquerda
song tempo=70 key=Dm room=4
inst tapete pad cut=700 attack=1.5 vol=-6
inst sino   bell decay=3 bright=0.3 reverb=0.6
inst harpa  pluck decay=1.2 pan=-0.4
inst baixo  bass cut=300
chords gruta : i VI iv V
pattern gotas step=1/8 oct=5
  sino : 5 . . . . . 3 . | 1 . . . . . . . | 4 . . . . . 6 . | 5 . . . . . . .
section a bars=4 chords=gruta
  tapete : chord hold
  harpa  : arp up 1/8 oct=4
  baixo  : root 1/2
  play gotas
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=VZFBboMwFET3PsVI3SaOCZBWSN510wM0-4_5AhSwXdugRuphepderAqEKpVXHo00b-Y_4X0kGJo5WKrgkMhzYtTUfzowOJopuB0cYm8dBmdbhiVEGmgHQkfBE36-wfFj4tCQiM62SDx6p58VLnzVryOCc6MuRG9j2hI8NTBT0s9KgVIic9GZLDG7Qe9Pq3OJBGoeBjRs6Kpz1KFvu6SVzBF45lBrJe_2lQV-mMzl7s_kEZ6s3it5T1-LoaYYl_hcKWE6F5qINkyJUKHH-Q39jLPwlBIHi9YlioiJvc4OL3Am6VJg5atQQv69HBJfyB4UuSjFw--0KOV_j4hsUu8sCDWFqAusVHqhEthmq1YdnRsaga1zBQoek8eGVwhsVavb-gnZ4Shu49B1rSMoBLpdk8Qv&nome=guia-14-os-instrumentos-no-ferret-1)

### `vol=`: o equilíbrio

O `vol=` não é o volume da música: o volume final o Ferret acerta sozinho, pelo `target=` do `song` ([capítulo 13](13-a-musica.md#o-volume-final-target)). O `vol=` é o **equilíbrio** entre os instrumentos: quem fica na frente e quem fica atrás. O tapete do exemplo está em `vol=-6`: ele preenche, mas não tampa a harpa.

O dB conta como o ouvido sente: −6 dB é a metade da força, mas o ouvido ouve um pouco mais baixo, e não a metade. Mexa de 2 em 2 ou de 3 em 3 dB. Um instrumento de acompanhamento costuma ficar entre −4 e −10.

### `pan=`: o lado

O `pan=` põe o instrumento num lugar entre os dois fones. A harpa do exemplo está um pouco à esquerda (`pan=-0.4`). Dois instrumentos parecidos, um de cada lado, deixam espaço um para o outro:

```ferret
# Os dois violões: o de aço à esquerda, o de náilon à direita, e o baixo no meio
song tempo=96 key=G
inst aco    steel pan=-0.6
inst nailon nylon pan=0.6
inst baixo  bass
chords roda : I V vi IV
section a bars=4 chords=roda
  aco    : strum x . x x . x x .
  nailon : arp up 1/8 oct=4
  baixo  : root 1/4
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=RY0xTsNAEEX7PcWTaENCpCgCS65RKrr0Y3sUViQ7ZmcTObeBihNwAl8MGSvQ_OK_r__ueHE6i84l2nH8Vq8wOkXGL2P8QP39rLmTxVyn8TMeLU2ki1ljkQWK0UgcjGScNFpwSweKnnqrn7a86bV-DjF5QVoD8KJ6pJdU3z8stzNK8nucrlNO6I_M3zTiHtpXy52TrRMqduy5RHb74NqWaAmhkez1hnlYT8PAzVvhJZ9PDCwZ_jNws1dI7jn3rFePWFvqTeDmr8hmhfVqEyRnSQdFwg8&nome=guia-14-os-instrumentos-no-ferret-2)

O grave fica sempre no meio: o baixo e o bumbo em `pan=0`. O ouvido não sabe de onde vem um som muito grave, e o grave dividido entre os dois lados enche a música.

### `reverb=`: perto e longe

A sala é **uma só** para a música inteira, e o tamanho dela é o `room=` do `song`. O `reverb=` diz **quanto** de cada instrumento vai para ela: `0` é seco, colado no ouvido; `1` é longe, quase só a sala. O sino do exemplo da caverna, com `reverb=0.6`, parece estar lá no fundo.

Use a sala para fazer **planos**: a melodia mais seca, na frente (`reverb=0.15`); o tapete e o sino mais molhados, atrás (`reverb=0.5`). O bumbo e o baixo, quase secos, para o grave não embolar.

Os timbres da orquestra (`violins`, `horns`, `timpani`…) já vêm com o lado e a sala de cada um no palco: os violinos à esquerda, os violoncelos à direita. Escrever o `pan=` ou o `reverb=` troca o lugar deles.

## A mesa de efeitos

A mesa de efeitos muda o som do instrumento depois das notas. Sem escrever, nada muda.

### O eco: `echo=`, `echo.mix=` e `echo.feedback=`

O **eco** repete o som do instrumento, mais fraco, no tempo da música. É diferente da sala: a sala espalha o som; o eco o repete, nota por nota.

| opção | padrão | o que faz |
|---|---|---|
| `echo=` | sem eco | de quanto em quanto tempo o eco volta, como no `step=`: `1/8`, `1/4`, `1/8.` (a colcheia pontuada, o eco clássico), `1/8t` (de tercina). De 1/64 a 1/1 |
| `echo.mix=` | `0.3` | quanto do som vai para o eco, de 0 a 1 |
| `echo.feedback=` | `0.35` | quanto cada volta volta de novo, de 0 a 0.9: `0.2` volta duas ou três vezes; `0.7`, muitas |

```ferret
# O eco no tempo: a melodia deixa espaço, e o eco da colcheia pontuada preenche
song tempo=100 key=Em
inst melodia lead echo=1/8. echo.mix=0.4 echo.feedback=0.5 vol=-4
inst tapete  pad vol=-10
inst baixo   bass
chords roda : i VI III VII
pattern tema step=1/8 oct=5
  melodia : 5 . . . 3 . . . | 2 . . . . . . . | 1 . . . 2 . 3 . | 5 . . . . . . .
section a bars=4 chords=roda
  tapete : chord hold
  baixo  : root 1/2
  play tema
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=PY8xbsMwDEV3neIDXVvHdhOgMKAxg6du2WmJjYXYoiCpRQLkPj1IL1bEcgwO_PqkPh5f8Ak2Ai_IPAfpQJh5EusIlt2VwCnQ36-8giHLqiUYmczIjhDE52-yhBCZvRlZJfHnEqWbusaFb_o4K-dT3nInJgs2o-hm91EtqprdVdfVvjy-mO1A5qLr6oAfmfTbviRkCpwZCGSL39RlMJC7CoCBUlJmlGgTolhCB4dTj77vcep7FShnjv4BSEiZwwMBYrI-KGyAHQ6olnpf-x3tqqrNaVbVrnv37ddaKrHJTjwIA8Wk9yhk-kGm8LymKzZGmazC85QOUSSj2bUKCBPdFmZFMZI_M0j9Aw&nome=guia-14-os-instrumentos-no-ferret-3)

<!-- figura: envelope timbres="pluck decay=0.3|pluck decay=0.3 echo=1/4 echo.mix=0.5 echo.feedback=0.5" titulos="sem eco|echo=1/4 echo.feedback=0.5" nota=C4 segundos=4 titulo="O eco: uma nota curta volta a cada batida, cada vez mais fraca (a 60 batidas por minuto)" -->
![Uma nota curta sem eco some logo; com o eco, ela volta a cada segundo, cada vez mais fraca](img/14-eco.svg)

O eco precisa de **espaço**: uma melodia com pausas deixa o eco ser ouvido. Cada volta sai mais escura e sem o grave, como num eco de fita. O eco segue o andamento do `song`, e vai para a sala junto com o resto.

### O abaixar: `duck=` e `duck.amount=`

Na música de pista, o tapete e o baixo **abaixam** cada vez que o bumbo bate, e voltam aos poucos até a batida seguinte. O som parece respirar no ritmo: é o **bombear** (o sidechain).

| opção | padrão | o que faz |
|---|---|---|
| `duck=` | — | o nome de outro instrumento: este abaixa quando ele toca |
| `duck.amount=` | `0.6` | o quanto abaixa, de 0 a 1 (`0.6` é uns 8 dB) |

```ferret
# O bombear: o tapete e o baixo abaixam a cada batida do bumbo
song tempo=124 key=Am
inst bumbo  kick
inst tapete supersaw vol=-8 duck=bumbo duck.amount=0.8
inst baixo  bass duck=bumbo
inst chimbal hat vol=-10
chords roda : i VI III VII
pattern batida
  bumbo   : x . . . x . . . x . . . x . . .
  chimbal : . . x . . . x . . . x . . . x .
section a bars=4 chords=roda
  tapete : chord hold
  baixo  : root 1/8
  play batida
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=fZC9bsMwDIR3PcUBnevGRQZDgIaOnrJlp34QC7ZEQ5Lb5O0LRXbRpQWHI6jD6SNfcIHmoB0lCUah1RUHB4Ymf2dQFQogGLIETcVbgmXoLWgWmeMNxYWVVf9-xuwe6iMIH3NpBmD2Zm6DPTtvq0uZvvDJi3odYDczq2aubUeBt1jUqRv2nCcHNOX8y9vezOSDpgUTlRbXn4SZONmMxJYg4XEdMY4jruMoVirFpbhvIXAwQuKO7ll_qMDPX_I_X1WRnSmeI-q5UlZnNCRVkQSOO8g2xsSLrShtTYnEXNC_DQJYF3ocsJQSxZsDiW8&nome=guia-14-os-instrumentos-no-ferret-4)

O `duck=` também abre espaço sem chamar atenção: um `duck.amount=0.3` no baixo deixa o bumbo passar, e ninguém ouve o baixo abaixar. Na folha de conferência, cada instrumento com `duck=` ganha uma faixa com o volume dele descendo a cada batida.

### O som que ondula: `chorus=`

O `chorus=`, de 0 a 1, faz duas cópias do som que atrasam e adiantam de leve, uma de cada lado. O som ondula e abre no estéreo. É bom no `pad`, nas `strings`, no piano elétrico (`keys`):

```ferret
# O chorus: o piano elétrico ondula e abre para os lados
song tempo=80 key=D
inst piano keys chorus=0.7
inst baixo bass vol=-3
chords roda : Imaj7 iii7 vi7 IVmaj7
section a bars=4 chords=roda
  piano : chord x . . x . . x .
  baixo : root 1/2
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=RU07CsJAEO33FA-sjfEDkcB2Nqns7CfJomPiTpjZiB7Jc3gxCQnYPHj_Fc5obqKjlRAMTFEQ-u8nKTcCie3YEwKo1oCBlCCGnloxZxKvSOExiD_m6MLbnxxHS8tIF962LPs8K2arJn4JajLDU3q_3rsp0RpUWkKJ6kH3Asxc4MkFqsvEnYUmsUQQalLzB8wlP5Uclr9yVvFChuyPDstpCRVJ2G52jlQpXgPI_QA&nome=guia-14-os-instrumentos-no-ferret-5)

### O som sujo: `drive=` e `crush=`

| opção | padrão | o que faz |
|---|---|---|
| `drive=` | `0` | a saturação, de 0 a 10: `2` esquenta, `6` é sujo |
| `crush=` | sem crush | menos bits, de 2 a 16: `8` já é gasto, `4` é bem sujo |

O **`drive=`** aperta a onda, como um amplificador no talo: aparecem harmônicos novos, e o som fica mais quente, depois mais sujo. O **`crush=`** tira a precisão do som, como num videogame antigo: o som ganha degraus e um chiado.

<!-- figura: onda timbres="synth wave=sine|synth wave=sine drive=6|synth wave=sine crush=4" titulos="a onda pura|drive=6|crush=4" nota=A3 titulo="A mesma onda pura, saturada (drive) e com menos bits (crush)" -->
![A onda pura tem um harmônico só; com o drive e com o crush, a forma muda e aparecem harmônicos novos](img/14-sujo.svg)

```ferret
# O sujo: a guitarra com drive=6 e a melodia do videogame com crush=6
song tempo=140 key=Em
inst guitarra guitar drive=6
inst melodia  chip crush=6 vol=-6
inst bumbo    kick
inst caixa    snare vol=-4
chords roda : i VI VII i
pattern batida
  bumbo : x . . . . . x . x . . . . . . .
  caixa : . . . . x . . . . . . . x . . .
pattern tema step=1/8 oct=5
  melodia : 1 - 3 5 8 - 7 5 | 6 - 5 3 4 - 2 - | 3 - 5 7 8 - 7 6 | 5 - - - 1 - - .
section a bars=4 chords=roda
  guitarra : chord power 1/8
  play batida tema
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=XZDLbsIwEEX3_oojdR1oSkJRJC-7YNUd-0liBRcSR7ahIPHxFXlAW41sWTNn7vjOC5-E05crEJqTjeK9ULmW2tuz0WsMQmuOrrZC7Tjb2rhGWjNAlT-FvV6r4LqGaNre6TR75WCu-qNVtgvxKTo-Zt2xOAtT7W0_q3F2R51MRHlqSwdwsNVhTFViL3JPhU68GelMVXvn64B3tVBg2W3ZbbdY1UuMxneUEm0tikmy4MLiEZfp_ArFNKn4Qy3-dd3JeUQ0rRCi6XW63OCqqHPFw2RBSsKKnA0J7-TcWJOQsyIj4Y2EG6sh8z4xa27kJEOkw71QwVTRug6hFB90xmhd360rngsvxgK9-zaedLlR0B_lOm1i-K26k11jEPUD&nome=guia-14-os-instrumentos-no-ferret-6)

Os dois agem nota a nota e medem pelo volume do timbre: o mesmo `drive=2` soa igual com qualquer `vol=`. O `bass` e a `guitar` têm o drive deles, que é uma opção do timbre (o padrão do `bass` é `1.6`; veja o [capítulo 15](15-o-catalogo-de-timbres.md)).

## O balanço e o recorte

Na música eletrônica, o som se mexe no tempo da música: o volume pulsa, o som passeia de um lado para o outro, o filtro abre e fecha a cada colcheia.

### O balanço: `a~b@tempo`

Escreva **dois valores e um tempo** no lugar de um número: `vol=-14~0@1/4`. A opção vai de um valor ao outro e volta, uma volta a cada tempo (aqui, a cada semínima). O relógio é o da música: as voltas caem junto com o compasso.

O balanço vale em cinco opções:

- **`vol=`**: o volume que pulsa (o tremolo): `vol=-14~0@1/8`.
- **`pan=`**: o som que passeia de um lado ao outro: `pan=-0.8~0.8@1/1`.
- **`echo.mix=`**: o eco que vem e vai.
- **`cut=`** e **`res=`**: o filtro que abre e fecha, nos timbres que têm filtro (o `pad`, o `bass`, o `synth` e os nomes prontos dele). Um acorde segurado abre e fecha por dentro. É o `wobble` do dubstep, e o [capítulo 15](15-o-catalogo-de-timbres.md) mostra o filtro de cada timbre.

### O jeito do balanço: `lfo=`

O `lfo=` diz **como** o valor vai e volta:

| `lfo=` | o jeito |
|---|---|
| `sine` | redondo, sem pressa (o padrão) |
| `tri` | sobe e desce em linha reta |
| `square` | pula de um valor ao outro: metade da volta em cada |
| `saw` | sobe devagar e pula de volta |
| `down` | desce devagar e pula de volta |
| `random` | um valor sorteado a cada volta, pelo `seed=` |

```ferret
# O balanço: o tapete pulsa a cada colcheia, e o sino passeia de um lado ao outro
song tempo=110 key=C
inst tapete pad vol=-14~-2@1/8 lfo=square
inst sino   bell pan=-0.8~0.8@1/1 lfo=tri vol=-4
inst baixo  synth wave=saw cut=300~2400@1/4 res=0.5 vol=-4
chords roda : vi IV I V
section a bars=4 chords=roda
  tapete : chord hold
  sino   : arp updown 1/8 oct=5
  baixo  : root 1/8 oct=2
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=PY-xbgIxEER7f8VIaQPY5JDQSZaQUlGlo9-zN5wV473YPggNv5MPyY9FcDranTezMy_4QEeR0t-vtBBUGrgyhjEWAsGRJziJrudAr2AISkiCgUrhQPCM8YRIXkACGWsWVSQdUfk0iDVG44uv9l2FVOoznDzOEu3CNLfFemdWW8RPseV7pMwT-XgCdBwjBkp2oZfbm15ud2ZlHnDNYcpoJkNH4UeAck21x4XObAtd4MZq37S-rRutd2bVIHOxermZra6X7AuyeEKLc8D-gD0OqrCrQRIIHeViG0ygvYMK8452OqOX6BXmzi0oDxgHL5eE-zZx1W4U5ootskh9KmtFOVM6Mkj9Aw&nome=guia-14-os-instrumentos-no-ferret-7)

<!-- figura: envelope timbres="pad|pad vol=-14~0@1/4 lfo=square" titulos="pad|pad vol=-14~0@1/4 lfo=square" nota=C4 segundos=4 titulo="O balanço no volume: a mesma nota longa, parada e pulsando (a 60 batidas por minuto, uma volta por segundo)" -->
![A nota do pad entra e fica; com o balanço, o volume pula entre baixo e alto a cada meio segundo](img/14-balanco.svg)

O `lfo=` vale para todos os balanços do instrumento. No exemplo, o tapete pula entre −14 e −2 dB (`square`): soa picado. O sino vai e volta de um lado ao outro em linha reta (`tri`), uma volta por compasso. O baixo abre e fecha o filtro a cada batida, redondo (o `sine`, o padrão).

### O recorte: `chop=`

O `chop=` abre e fecha o volume num **ritmo escrito**, com as letras do pattern: `x` abre, `.` fecha, e `x?` abre metade das vezes (sorteado a cada passo, pelo `seed=`). O compasso se divide pelo número de letras: 16 letras no 4/4 são as semicolcheias.

```ferret
# O recorte: o tapete do trance abre e fecha nas semicolcheias
song tempo=138 key=Am
inst tapete supersaw vol=-6 chop=x.xx.xx.x.xx.xx.
inst bumbo  kick
inst baixo  bass
chords roda : i VI III VII
pattern batida
  bumbo : x . . . x . . . x . . . x . . .
section a bars=4 chords=roda
  tapete : chord hold
  baixo  : root . . x . . . x . oct=2
  play batida
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=dY-9asRADIT7fYqB1DnIDyEYtkjp6rrrtWvlvJy9WiRd4nv7cLFdhSDBwIC-GT3gCOUs6txB4NTYGYPAlWpmUFIG45PzSKhkMJ5LlimPXMiCST3DeW4Sn17eceFb_JhDqeY7yq6N1egbXzLFxzfkUVpcDsu6m64X6TonAS4lXzaDyiJAIrOQR9HBoDIQOhScevR9j1Pfh0burBWJvAwUsIE6LDj8zj8ajLMXqSAkUouvWEPiPSRg_6BbbYwyDXf4WqqDivgfrGSPzwFoE932QqRK9cyg8AM&nome=guia-14-os-instrumentos-no-ferret-8)

<!-- figura: envelope timbres="pad attack=0.05|pad attack=0.05 chop=x.xx.xx.x.xx.xx." titulos="pad|pad chop=x.xx.xx.x.xx.xx." nota=C4 segundos=4 titulo="O recorte: a mesma nota longa, picada no ritmo das letras (a 60 batidas por minuto, um compasso)" -->
![A nota longa do pad, inteira; com o chop, o volume abre e fecha em 16 passos](img/14-chop.svg)

O acorde fica segurado (`chord hold`), e o `chop=` faz o ritmo. A borda de cada passo leva 5 ms, sem estalo. O recorte age antes da sala e do eco: a cauda deles continua soando nos buracos.

Os balanços e o recorte também mudam numa seção: no refrão, o balanço dobra; na subida, ele acelera (`@1/8>1/32`). O [capítulo 19](19-as-secoes.md) mostra como.

## A força e o jeito de tocar: `dyn=` e `art=`

Duas opções vêm da orquestra, mas valem em todo instrumento:

- **`dyn=`**, a **força do músico** (a dinâmica): `ppp`, `pp`, `p`, `mp`, `mf` (o padrão), `f`, `ff`, `fff`, ou um número de 0 a 1. Nas cordas, nos sopros e no tímpano da orquestra, ela muda o som: o `pp` é escuro, o `ff` é brilhante. Nos outros timbres, muda o volume: cada degrau, uns 4 dB.
- **`art=`**, o **jeito de tocar** (a articulação): `legato` (ligado), `staccato` (curto), `marcato` (acentuado), `tremolo`, `pizz` (a corda beliscada) e `mute` (a surdina). O `staccato`, o `marcato` e o `legato` mudam o tamanho das notas em todo timbre; o `tremolo`, o `pizz` e o `mute` mudam o som da orquestra.

```ferret
# A força e o jeito: os violinos beliscados (pizz), os violoncelos piano e a flauta forte
song tempo=96 key=G
inst violinos violins art=pizz
inst celos    cellos dyn=p
inst flauta   flute dyn=f
chords roda : I vi IV V
pattern tema step=1/4 oct=5
  flauta : 5 - 3 - | 1 - - - | 4 - 6 - | 5 - - -
section a bars=4 chords=roda
  violinos : chord 1/4
  celos    : root hold
  play tema
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=RY9BasMwEEX3OsWHblqoCaZ2oAYtuiq5QPYTe5yoVTRCmgQccp8epBcrthrMbD7z4M38J3xglPT7Q2AIvtipdJCMqxPvgmQc2Lvc0yAZz9Hdbi-vDyyhZy8Z0VEQMAijp4vSLFQ2WcIRyuco9n2Lb57sp3Eh66ouIYOS2lldcJECc5jTMAUbC_r3A6O_KC9kNP1J0pCRZCB02OHqsNtjbyKpcgrzC4SsHG29aSC92tbgoerQosIbKtxRo1rmjgYVtktqy85k7tVJAOFAKdsG5aqdrxqslboCUG8ag7VKhySiOIkfDBA9TctbhlKicGSQ-QM&nome=guia-14-os-instrumentos-no-ferret-9)

O `vol=` é o botão da mesa; o `dyn=` é o músico tocando mais forte ou mais fraco. No `inst`, os dois valem a música inteira. Numa seção, o `dyn=pp>f` cresce do pianíssimo ao forte. O [capítulo 20](20-a-orquestra.md) mostra a orquestra inteira, com a força que anda e os naipes.

## O instrumento de verdade: `midi=` e `voice=`

O Ferret também grava as notas em **MIDI** e em **partitura** (o MusicXML), para outro programa tocar ou imprimir ([capítulo 24](24-para-fora.md)). O `midi=` diz qual é o **instrumento de verdade** daquela parte:

```text
inst trompas organ    midi=horns               # no Ferret, o órgão; no MIDI e na partitura, as trompas
inst piano   keys     midi=piano               # no Ferret, o piano elétrico; na partitura, o piano de cauda
inst sax     clarinet midi=sax voice=tenor     # o sax tenor
inst conga   perc     midi=conga               # a conga, na pauta dela
inst cordas  pad      midi=49                  # o número do General MIDI, de 1 a 128
```

- **O som do Ferret não muda.** O `inst` continua tocando o timbre escrito, na página e no WAV. O `midi=` muda o que vai para fora: o instrumento do MIDI e o da partitura.
- **O `--check` passa a conferir a faixa do instrumento de verdade:** uma nota grave demais para uma trompa dá aviso, mesmo que o órgão toque ela.
- **Os nomes:** os da orquestra (`violin`, `cellos`, `flute`, `horns`…), os dos Muse Sounds (`piano`, `guitar`, `sax`, `choir`, `marimba`, `conga`…), ou o número do General MIDI. Um timbre da orquestra (`inst violinos violins`) já é o instrumento de verdade, sem `midi=`. A [referência](referencia.md#os-instrumentos-dos-muse-sounds) tem a lista inteira.
- **O `voice=`** é o naipe: no `midi=sax`, `soprano`, `alto` (o de partida), `tenor` ou `baritone`; no `midi=choir`, `soprano`, `alto`, `tenor`, `bass`, `women` ou `men` (o coro pede o naipe).

## O som do MuseScore: `sound=musescore`

O Ferret calcula cada som com contas, e algumas coisas as contas ainda não fazem bem: o piano de verdade, o coro, o sax. Para elas, o `sound=musescore` pede o som da parte ao **MuseScore Studio**, que toca com os **Muse Sounds** (as gravações de instrumentos de verdade, de graça pelo Muse Hub). O Ferret mistura essa parte com as outras. O MuseScore é opcional: sem ele, a parte toca com o timbre do Ferret. O [capítulo 24](24-para-fora.md#instalar-o-musescore-e-os-muse-sounds) diz como instalar.

```text
inst coro  pad  midi=choir voice=women sound=musescore
inst piano keys midi=piano vol=-5 sound=musescore
```

- **O instrumento é o do `midi=`** (e do `voice=`): o coro de vozes femininas, o piano de cauda.
- **O som fica guardado** ao lado da música, na pasta `musica.musescore/`. O MuseScore só toca de novo a parte cujas notas mudaram: mudar o `vol=`, o `pan=` ou a sala não chama o MuseScore.
- **O volume já vem acertado:** o Ferret mede a parte tocada pelo timbre do `inst` e põe o som do MuseScore no mesmo volume. O `vol=` vale por cima, como em qualquer instrumento.
- **Na mistura, a parte é um instrumento como os outros:** valem o `vol=`, o `pan=`, o `reverb=`, o eco, o chorus, o `duck=`, o `chop=`. Não valem as opções do timbre (`attack=`, `cut=`, `decay=`…), nem o `loose=`: o MuseScore toca na grade.
- **Sem o MuseScore** (e sem o som guardado), a parte toca com o timbre do `inst`, e o Ferret avisa, com o conserto. Com o som guardado, o MuseScore nem precisa estar no computador.
- **Vale o instrumento inteiro,** e não numa seção, nem numa peça do grupo de bateria.

O exemplo `exemplos/coral.ferret` tem o coro e o piano. O [capítulo 24](24-para-fora.md) mostra como apontar onde o MuseScore está (`--musescore caminho`) e como conferir o som dele.

## A faixa de cada timbre

Cada timbre tem uma **faixa** em que soa bem: o `bass` de C1 a C4, o `bell` de G3 a C8, o violino de G3 a E7. Uma nota fora dela dá aviso, com o conserto:

<!-- aviso: fora da faixa boa dele -->
```ferret
# Um aviso de propósito: o baixo tocando o arpejo lá em cima
song tempo=96 key=C
inst baixo bass
chords roda : I V
section a bars=2 chords=roda
  baixo : arp up 1/8 oct=4
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=Lc3BCQIxFEXRfap4YAGiiOhAVq4sQPd_kjBGTV7Ij6LlWIMlTGMyOPt7uAucEuQZlfABpbKMX42NHYhe4otodJI9QUgt4Urcxw9CgotJjDIPaCEV2v0Wt_C2BxOzttn2omrchdUrKr2gwxFno8G1yAxBL1XtGv_ETonBbLvph0fBarkDXbMbI7VKHgLE_AA&nome=guia-14-os-instrumentos-no-ferret-10)

```text
exemplo.ferret:6:1 aviso: o instrumento baixo (bass) toca E4 no compasso 1, fora da faixa boa dele (C1 a C4). Desça com oct= menor.
```

O [capítulo 15](15-o-catalogo-de-timbres.md) diz a faixa de cada timbre.

## Em resumo

| opção | padrão | o que faz |
|---|---|---|
| `vol=` | `0` | o volume em dB, o equilíbrio entre os instrumentos |
| `pan=` | `0` | o lado, de `-1` a `1` |
| `reverb=` | `0.2` | quanto vai para a sala, de 0 a 1 |
| `echo=` | sem eco | o eco no tempo: `1/8.`, `1/4` |
| `echo.mix=` | `0.3` | quanto vai para o eco |
| `echo.feedback=` | `0.35` | quantas vezes o eco volta, de 0 a 0.9 |
| `duck=` | — | abaixa quando outro instrumento toca |
| `duck.amount=` | `0.6` | o quanto abaixa, de 0 a 1 |
| `chorus=` | `0` | o som que ondula e abre, de 0 a 1 |
| `drive=` | `0` | a saturação, de 0 a 10 |
| `crush=` | sem crush | menos bits, de 2 a 16 |
| `vol=a~b@1/8` | — | o balanço (também no `pan=`, no `echo.mix=`, no `cut=` e no `res=`) |
| `lfo=` | `sine` | o jeito do balanço: `tri`, `square`, `saw`, `down`, `random` |
| `chop=` | — | o recorte, no ritmo das letras |
| `dyn=` | `mf` | a força do músico |
| `art=` | — | o jeito de tocar |
| `midi=` | o do timbre | o instrumento de verdade, no MIDI e na partitura |
| `voice=` | — | o naipe do sax e do coro |
| `sound=` | — | `sound=musescore`: o som da parte vem do MuseScore |

## Para experimentar

1. Na caverna, troque o `pan=-0.4` da harpa por `pan=1`, e depois por `pan=-1`. Ouça de fone.
2. No exemplo do eco, troque `echo=1/8.` por `echo=1/4`, e o `echo.feedback=0.5` por `0.8`. O eco volta muitas vezes e enche a música.
3. No bombear, tire o `duck=bumbo` do tapete. O tapete para de respirar.
4. No recorte, escreva o seu ritmo no `chop=`, com 8 letras (`chop=x.x.xx.x`), e depois com `x?` em alguns passos.
5. Numa música sua, ponha `crush=8` em todos os instrumentos. É o mesmo arranjo, num videogame antigo.

**Próximo:** [15. O catálogo de timbres](15-o-catalogo-de-timbres.md).
