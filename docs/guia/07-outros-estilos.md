# 7. Outros estilos

O Ferret nasceu para a música de jogo, mas o mesmo texto faz outros estilos: o lo-fi, a música de pista, o chiptune, a música ambiente, a bossa. Este capítulo mostra o que cada um pede, com um exemplo para copiar na página e tocar.

## O balanço: um lo-fi

Numa batida reta, as semicolcheias caem a distâncias iguais. No lo-fi, no hip-hop e no jazz, a segunda de cada par chega um pouco atrasada: é o **balanço** (o swing). No Ferret, ele é uma opção do `song`:

```ferret
# Lo-fi: o balanço, as notas que tocam às vezes e o tempo solto
song tempo=80 key=F seed=11 swing=0.6 loose=6ms
inst piano   pluck decay=3.5 bright=0.15 vol=-8
inst bumbo   kick  tune=52 decay=0.35 vol=-3
inst caixa   snare tone=0.55 vol=-8
inst chimbal hat   decay=0.03 tone=0.2 vol=-10
chords lofi : IVmaj7 iii7 ii9 Imaj7
pattern batida
  bumbo   : x . . . . . x . . . x . . . . . | x . . x? . . x . . . . . . . x? .
  caixa   : . . . . x . . . . . . x?0.3 x . . . | . . . . x . . . . . . . x . x3 .
  chimbal : x x? x x x x? x x x x? x x x x? x x | x x? x x x x? x x x x? x x x x? x x  vel=0.25..0.55
section a bars=4 chords=lofi
  piano : chord hold
  play batida
arrange a loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jZLRSsMwFIbv8xQ_eOtCt1qdhbA7YeC196dtXOPSnNpks5M9jHc-yF5MQruCDkUCJzl_vhxOfs4VHnn2bHIwCrLkTp98DfJwHMjjdacRuKQGpw-PvX7XHhqMoJuW4dkGFp7dZhDUMsFWH9QDvNaVms_h34zbqETewjJ7rW4bL4zzAa0hxwBauyu3qHRJB5XKDEVnNnVQiZxn2LNVs-XAF7umiPzWlFsg7JxW2WJ8l8h0hNMBLsn0BMA76mL_TqtEZt8LlrVpCrKoKQBToSQ944uBnieirLmrPCw_G-RYPzX0cgdjTAz3WMdUtBSC7hwKCqYiganfHD3ktPofe1zHMetXF1dnWWD6Un5R64wlMp204y_UkPfpUHJ0ILbYr2L463D8F4W9ttG8TMrouPC6DIYdCAV1Xt1gMFNFMwXGKcgHFTXbKoqWDmcjqevIbTQozk-rSHwB&nome=guia-07-outros-estilos-1)

- **`swing=0.6`**: cada par de semicolcheias divide o tempo em 60% e 40%, em vez de metade e metade. Com 0.5 é reto; com 0.66, o balanço de tercina. As colcheias ficam no lugar (para elas balançarem, como no jazz: `swing.step=1/8`).
- **`x?`** toca metade das vezes, e **`x?0.3`** três vezes em dez. A cada volta, o Ferret sorteia de novo, então a batida nunca repete igual. O sorteio sai do `seed=`: o mesmo arquivo dá sempre o mesmo som.
- **`x3`** são três batidas dentro de um passo, o rufo.
- **`loose=6ms`** adianta ou atrasa cada nota um pouco, como de gente tocando.

O balanço também vale só num pattern (`pattern batida swing=0.58`) ou numa linha, e o estúdio tem os dois controles nas Propriedades: o **balanço** e o **tempo solto**.

## Ritmos que se espalham sozinhos

`euclid 3 8` espalha três batidas o mais por igual que dá em oito passos: `x . . x . . x .`, o ritmo que a música cubana chama de tresillo. Muitos ritmos conhecidos saem assim:

```ferret
# Três ritmos euclidianos juntos
song tempo=104 key=Am
inst bumbo kick
inst aro   snare tune=420 decay=0.04 tone=0.9 vol=-8
inst ganza hat   decay=0.06 tone=0.9 vol=-12
pattern roda
  bumbo : euclid 3 8
  aro   : euclid 5 16 2
  ganza : euclid 7 16
section a bars=2
  play roda
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=XY5LboNAEET3c4qSso41YEwcS7PIHXyBBlpkAnSjmSYSOVKukYtZFsiWsqzSq88LrunvNyNFmzSDl3aMXSTRjK9FTLPLKj2Mp1lD4SsMvIaPyUXJhmaZGsUQ22HTlBRAFkoMW4RDVXp03NIa_MFXMBUO_vCObx3D63kL9SQ_hE8y4MnW_9iidDOZcRIk7chh377sj3HE2WE_8DBPKGqUDvvGw39DUbvMrUUVEBpKOdyxeaR166eUSHoGuRs&nome=guia-07-outros-estilos-2)

O terceiro número gira o ritmo: `euclid 5 16 2` começa dois passos depois. O euclid é a linha inteira de uma bateria; ele não aceita graus.

## O som que muda aos poucos: a subida da pista

Na música de pista, antes de a batida voltar, vem uma **subida**: o bumbo some, o filtro abre aos poucos e uma caixa cresce até explodir. No Ferret, uma opção do timbre escrita numa seção vale só ali, e com `a>b` ela vai de `a` até `b` ao longo da seção:

```ferret
# A subida: o filtro que abre e a caixa que cresce
song tempo=124 key=Am target=-14
inst bumbo  kick  tune=50 decay=0.3
inst caixa  snare tone=0.3 vol=-8
inst baixo  bass  cut=500 env=3 res=0.3 drive=2 vol=-3
inst tapete pad   voices=4 cut=900 attack=0.3 vol=-8
chords pista : i7 - VImaj7 VII
pattern batida
  bumbo : x . . . x . . . x . . . x . . .
pattern rufo
  caixa : x . x . x . x . x . x . x . x . | x x x x x x x x x x x x x x x x
section a bars=4 chords=pista
  tapete : chord hold
  baixo  : root 1/8
  play batida
section subida bars=4 chords=pista
  tapete : chord hold cut=900>5000 vol=-10>-4
  baixo  : root 1/8 cut=500>2500 res=0.3>0.6
  caixa  : vol=-24>-8
  play rufo
arrange a subida a loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jVJBjtswDLzrFQP07FTJOt2tARnYYz6wd1rmZtU4oivRQQL08UUsO-ihXRSCIIDiDDlDfsEr8tSFnhoI3sOgSfBzYlCXGAyCp3ClOeQTZ88mSzxC-TyK2-5qnPjmXs9QSkdWV21rE2JWdNO5E-AU_AnQKbLbW_Ts6ebs5qnkFGrkSImhEvn-hYsMrnpZWChcBegoZ8BP6vbWguPFPSFxntP7FC7sdgW2ECuNrIyRegAXCZ6zq2f8d2tBquRPf9byH5L6jDFkJTQIz6jwdjjTj2e8HQ5mJFVOER1p6MlgEdfgis18_vE-gGl6F4NFb4F9dn_h-vkxmb0GiSB0lGZtswI3KzBYDWhKHB8y9Pe2i5sNkohi-_XFAONAt1XYyloW4v-pV2fbvbW2eLq1bVX_reQ6xXZ3H-UyxNZuvj38QVModnVbPTqcHaSUKB7vS7l0SBhERkfmNw&nome=guia-07-outros-estilos-3)

- **`cut=900>5000`** abre o filtro do tapete do começo ao fim da subida. Ele anda dentro da nota: o acorde segurado vai ficando brilhante enquanto soa.
- **`vol=-10>-4`** faz o tapete crescer. O número é o volume mesmo, e não uma soma: fora da subida, volta o `vol=-8` do `inst`.
- **`caixa : vol=-24>-8`** é uma linha que só muda o timbre, sem gerador: as batidas vêm do `play rufo`. Ela vale também na bateria.

Na folha de conferência, cada opção que muda ganha uma faixa com a curva, e o `--at 7` diz de quanto a quanto ela vai no compasso 7. O exemplo **House**, na página, tem a subida inteira.

## Os timbres de cada estilo: um chiptune

Cada estilo tem os seus timbres: o piano elétrico (`keys`) no lo-fi, a serra (`lead`) e as cordas (`strings`) na música de pista, o órgão (`organ`) e a percussão de mão (`perc`) na bossa. O chiptune, a música dos videogames antigos, usa um só: a onda quadrada do `chip`. Ela faz tudo, até a bateria:

```ferret
# Chiptune: só a onda do videogame, até na bateria
song tempo=150 key=G seed=8
inst melodia chip duty=0.25 vibrato=0.15 glide=0.05 vol=-4
inst arpejo  chip duty=0.12 vol=-14
inst baixo   chip wave=triangle vol=-2
inst ruido   chip wave=noise decay=0.15 sustain=0 vol=-6
chords c : I V vi IV
pattern tema step=1/8 oct=5
  melodia : 1 - 3 5 8 - 7 5 | 7 - 5 2 5 - - . | 6 - 5 3 6 - 8 6 | 5 - 4 3 1 - - .
pattern caixa step=1/8 oct=6
  ruido : . . 1 . . . 1 . | . . 1 . . . 1 1 | . . 1 . . . 1 . | . . 1 . 1 1 1 1
section a bars=4 chords=c
  arpejo : arp up 1/16 oct=5
  baixo  : root 1/8 oct=2 gate=0.6
  play tema caixa
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=ZVFBbtswELzzFQP0GimibCqGAJ56CPKB3NfiQmYrkwJJKTHgD-WcJ_hjgUTbaFIQ4BLDGezOzi_8PtgxTY5bxMsnCN4ZgvGYrWHf05EfQOnyAUfYU-JgSUTveiQ-jl5LVeEvn_QzIrPRO2FdTDjy4I0ldAc7wkzppKuyVpjtPlDyuiqlQj9Yw7oqK4XZD7rYZimFkf94fJPKOlPklbMn--5x5bzRzDoFS64fOPPqTAuTNd9pztvIMNzRKQ8Rp5jIOl1lYSO6gw8mokOLF7xitnh5FSOlxMEtlgkx8ajl4w6-S1oJ3M22kCiwgcIOBZ6gcMYTCijUUChQoMQZzYps1rpDg_P6t8VmVRco7906su8_2jUCV1ctSpSQ653r-Qci_0P-5ch8ROQuWe-whBui3iIvQHcCtyja5YFphHyUzd31NYMWwfuE24A1ekpLqsuk40CnvLPViqAQyPUMEl8&nome=guia-07-outros-estilos-4)

- **`duty=0.25` e `duty=0.12`** afinam a onda quadrada: a melodia e o arpejo ficam com cores diferentes, sem trocar de timbre.
- **`wave=triangle`** é o baixo dos videogames: a onda triangular é macia, e não briga com a melodia.
- **`wave=noise`** faz o ruído, e a nota muda a cor dele: na `oct=6`, ele chia como uma caixa.
- **`glide=0.05`** faz a melodia escorregar de uma nota para a outra, e **`vibrato=0.15`** faz ela balançar nas notas longas.

O `chip` é um nome pronto: é o `synth` com as opções já escolhidas. A [referência](referencia.md#inst-os-instrumentos) diz o que cada nome pronto escolhe, e todas as opções das duas máquinas, o `synth` e o `fm`. O exemplo **Chiptune**, na página, tem a música inteira, e o **Timbres** toca cada timbre sozinho.

## A mesa de efeitos: a pista que bombeia e o lo-fi gasto

Cada instrumento tem uma mesa de efeitos, escrita na linha do `inst`. Na música de pista, dois fazem o estilo: o **duck**, que abaixa o baixo e o tapete a cada bumbo (o som "bombeia"), e o **eco no tempo** da música:

```ferret
# A pista que bombeia: o baixo e as cordas abaixam a cada bumbo, e a melodia ecoa na colcheia pontuada
song tempo=124 key=Am seed=3 room=1.2
inst bumbo  kick tune=50 decay=0.3
inst baixo  bass cut=500 env=3 duck=bumbo vol=-3
inst cordas strings duck=bumbo duck.amount=0.8 vol=-8
inst lead   lead echo=1/8. echo.mix=0.35 vol=-6
chords pista : i7 VImaj7 III VII
pattern batida
  bumbo : x . . . x . . . x . . . x . . . | x . . . x . . . x . . . x . . .
pattern tema step=1/8 oct=5
  lead : 5 . . 3 . . 1 . | . . . . . . . . | 6 . . 5 . . 3 . | . . . . . . . .
section a bars=4 chords=pista
  cordas : chord hold
  baixo  : root 1/8
  play batida tema
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=hZHBauwwDEX3_ooL3falSadph4AXs8wPdK_YYsad2Epjp8xAP_4RO--1tJQisIQ4EvfKNzhgcjERXhfGIH5gRx0EA7mLgEERRmZLEbS2yINgyBKGxQ9yuxLwPIp1BDZCCAQjozmxI0wS0kKWVJRwRGI_iW7uH3Dmqz54RGard5hFvG6qe-VCTGUvcHbmjLQE1m0Ny4auuq52G5K1YaAYYZak27oGhze9g13MWZcNbzLqP9vA5iCm2YVj_EytZUVelpB0Xe3L1L5MjUwWKInNSXRzt69yVXl3WeW0hX9U5iSzjdslO7gnPPeeXp7Q9z2e-15NlBLPAQMlZ0lhs9nhgirHT_n9N-L_6sSeEBNPq06ISbpVm_oObYZ3-W3y2upLvOMx5w_yG6Mim-QkgDDQHPUDim-dfSv8u3NX-jjJaFer5bu69aMTmru9AqaRrtsxsnBF80zhyCD1Fw&nome=guia-07-outros-estilos-5)

- **`duck=bumbo`** abaixa o instrumento quando o bumbo toca, e ele volta aos poucos até a batida seguinte. `duck.amount=0.8` abaixa mais (o padrão é `0.6`).
- **`echo=1/8.`** repete cada nota uma colcheia pontuada depois: o eco cai entre as notas, e não em cima delas. `echo.mix=` diz quanto vai para o eco, e `echo.feedback=`, quantas vezes ele volta.

No lo-fi, o som é gasto de propósito, como uma fita velha:

```ferret
# Lo-fi gasto: a fita, o disco, o piano elétrico com menos bits e o chorus
song tempo=78 key=F seed=5 swing=0.6 tape=0.35 vinyl=0.4
inst piano  keys crush=10 chorus=0.4 vol=-4
inst baixo  bass cut=260 env=0.8 sub=0.8 vol=-4
inst bumbo  kick tune=52 decay=0.35 vol=-3
inst caixa  snare decay=0.12 tone=0.55 vol=-8
inst chiado hat decay=0.03 tone=0.2 vol=-10
chords lofi : IVmaj7 iii7 ii9 Imaj7
pattern batida
  bumbo  : x . . . . . . x . . x . . . . .
  caixa  : . . . . x . . . . . . . x . . .
  chiado : x . x . x . x . x . x . x . x x  vel=0.4..0.7
section a bars=4 chords=lofi
  piano : chord 1/4 oct=4 vel=0.4..0.6
  baixo : root 1/2 oct=2
  play batida
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=dZFNbuMwDIX3OsUDZtu6svNbA9oWKDDr2dOykrC1xUCSU-dIPUcvNpDtFJkCA0LUDz5S74G_8FseD4wjxSQ1CAdO9ABBy9FKPpyZvMB1X58psBVY6dE7LxENpwgHgT1JGKKK4o9Irj-L2e3x7q7mBdG51mwQP9gfjS62SHR2RherDS7sr53RxVqxj2n5J5dF2DDEkyn10jlDuEhnHhe2IR4FaChG2CGZaqvh_MXoYo84NNP-Dz_0Te7N9h1p8M5sKrTO0nVRktHVjFrikYDoKbhvpqyQxGfdm4XeL_SJqRWcKH2zenVjqxkttco22ohODowar396etuBmXN6xmu-qjOl5IJHQ4lbUriJrjGiuIvxLk-hcBNd_4B-Fk3orHju-v81Ahc3TacodLFT0dnE4kFoKESzxmzJZEsKy_Dq-RXl0xpik1nf99hmS9PcagSRhPKpmqgq13d0vTmnEMgfHUj9BQ&nome=guia-07-outros-estilos-6)

- **`tape=0.35`** e **`vinyl=0.4`**, no `song`, valem para a música inteira: a fita faz a altura oscilar de leve e tira o agudo; o vinil põe o chiado e os estalos do disco.
- **`crush=10`** tira bits do piano (menos é mais sujo: `4` já é um videogame), e **`chorus=0.4`** faz ele ondular e abrir para os lados. O `drive=` (a saturação) também vale em qualquer instrumento.

Na folha de conferência, o duck ganha uma faixa: o volume do instrumento descendo a cada bumbo. O exemplo **Ambiente**, na página, usa o eco e o chorus numa música calma.

## A harmonia e a forma: a bossa e o jazz

Na bossa, o violão toca o acorde num ritmo que não é reto, e o baixo toca a fundamental e a quinta de cada acorde, com a quinta um pouco adiantada. Em vez de escrever nota por nota, acorde por acorde, o gerador ganha o ritmo e o pattern segue o acorde:

```ferret
# Bossa: o violão no ritmo, o baixo que segue o acorde e os acordes do jazz
song tempo=136 key=C seed=6 room=1.4
inst violao pluck decay=1.2 bright=0.35 vol=-4
inst baixo  bass cut=300 env=0.6 sub=0.7 vol=-4
inst ganza  shaker decay=0.06 vol=-12
chords bossa : ii7 V13 Imaj7 VI7b9
pattern baixo step=1/8 oct=2 follow=chord
  baixo : 1 - - 5 5 - - .
pattern ganza
  ganza : x x x x x x x x x x x x x x x x  vel=0.15..0.35
section a bars=4 chords=bossa
  violao : chord x . . x . . x . . . x . x . . . vel=0.35..0.55
  play baixo ganza
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=hZBBboNADEX3c4ovddtMIQTSIs2mXeUC2RtwySSA6cxAk1ynR-nFqgCp1FVlybasr-9nP-BVvKccgtFK8_0l6ATOhlYeISjIngUfA8NzPTAEVIqrGAzxS-9RCY50vSovXY3AbS8mTjKc-GLe4Jkrk8GJtCbWG2U7H6ZdJOiboTyh4pIuJtZrFM7Wh2AinaQYpTGrRT5joCDvUQ7BJFEE7kYT6Qx-KEykt3_0NXVXAvyBTuwW_0hH2SyK16o8iKs8itvtyGHtFvs4wa6l4xb73bZ4UT2FwK5bdvvAvYmfniFlMGu8S9PIp5lsFBZNjhgrrJAinar-9Zh4FBauHOd_AiM3JtJxqvXtF8pzGax0IBTkvNlg5jcTv8L9nfk8xxka-k-e672f3ZPJPU0V0Dd0WY6YUck56moGqR8&nome=guia-07-outros-estilos-7)

- **`chord x . . x . . x . . . x . x . . .`** toca o acorde de cada compasso no ritmo escrito: `x` toca, `-` segura, `.` espera. Dezesseis passos num compasso de 4/4 são semicolcheias. O ritmo vale também no `strum` e no `root`.
- **`follow=chord`** faz os graus do pattern contarem a partir do acorde: o `1` é a fundamental e o `5` é a quinta, em qualquer acorde. A linha de baixo é escrita uma vez só.
- **`V13`** e **`VI7b9`** são os acordes com tensão do jazz. Também valem `11`, `7#9` e `m7b5` (o meio diminuto, `ø`).

No jazz, o baixo anda: uma nota por tempo, e a última chega no acorde seguinte. O violão dedilha. E uma música pode mudar de tom e de andamento no meio:

```ferret
# Jazz em ré dórico: o baixo que anda, o violão dedilhado, o tema que sobe e o fim que freia
song tempo=120 key=D mode=dorian
inst baixo  bass
inst violao pluck vol=-4
inst flauta lead vol=-6
chords jazz : ii7 V13 Imaj7 VI7b9
pattern tema step=1/8 oct=5
  flauta : 1 2 3 5 - 3 2 1 | 5 - - - . . . .
section a bars=4 chords=jazz
  baixo  : walk 1/4
  violao : strum 1/4
  play tema
section b bars=4 chords=jazz key=E
  baixo  : walk 1/4
  violao : strum x . x x . x . x
  play tema up=2
section fim bars=4 chords=jazz tempo=120>80
  baixo  : walk 1/4
  violao : strum 1/2
  play tema
arrange a b fim
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jZFNbsIwEIX3PsWTui0_CVBoJHfVLugB2E9iAwYnk9oOBdTbdNV1j8DFKieAWolFZcmynkfvmzdzh1c6HqFLuNMX1OnbmYIzMHIye8Zbo0GVonswdobt6ZOhtDJ2TYqjGHRJbZXnXEODsTRlKyydNiQ8V6tYVLNM0iG2-iCfUbLSUrEzVAlT-XCGISfvOyGyiFHbpthix1b2xt3H0lITCFaT6vQHUazZKY9NzJHBmCkWyQjzkjZTLObT_FHUFIJ2VdesD7qWyWAGLoKcCFwsMyRIMcIEPYyQIsFH-46n3x3hdREMVyDk5Lwco2PLyBa4xMjwTnaLZDAWuCTJ4INryrNYWzq03Vwd8xuO7bRe_ue7Rx_7893H_jcDTS3TKyiu5wbquqKn2fC_SdI_Scg5qlY6ziZCxA8&nome=guia-07-outros-estilos-8)

- **`mode=dorian`** troca a escala: o ré dórico é o ré menor com o 6 maior (o si natural). Os outros modos são `phrygian`, `lydian`, `mixolydian`, `locrian`, e as menores `harmonic` e `melodic`.
- **`walk 1/4`** é o baixo que anda: sobe pelas notas do acorde e chega meio tom ao lado da fundamental do acorde seguinte. **`strum 1/4`** dedilha o acorde, uma nota logo atrás da outra, e de cima para baixo no contratempo.
- **`play tema up=2`** toca o tema dois graus acima, sem copiar o pattern (`up=-2`, abaixo).
- **`key=E`** numa seção muda o tom só nela; **`tempo=120>80`** faz o fim frear. Na folha, os compassos lentos ficam mais largos.

O exemplo **Bossa**, na página, tem a batida inteira e o tema na caixinha.

## Para fora: os canais e o MIDI

Uma música de pista pode ir para o DJ; um tema de piano, para um programa com um piano de verdade. O Ferret não vira esses programas: ele entrega o que eles leem.

```text
ferret bossa.ferret --stems          bossa.wav e, em bossa_stems/, violao.wav, baixo.wav, bumbo.wav…
ferret bossa.ferret -o bossa.mid     as notas em MIDI
```

- **`--stems`** grava um arquivo por instrumento, do tamanho da música, cada um com a sala dele e o volume final. Somados, dão a música, e o Ferret confere isso a cada vez. No outro programa, é só pôr todos começando juntos.
- **`-o bossa.mid`** grava as notas: uma trilha por instrumento, com o andamento (também o de cada seção), o tom e o nome das seções. A bateria vai no canal 10, como todo programa espera. O timbre, a sala e os efeitos ficam no Ferret: lá, escolha o instrumento de cada trilha (ou escolha aqui, com o `midi=` do [capítulo 8](08-orquestra.md)). Na página, é **Arquivo › Baixar MIDI**.

**Próximo:** [a orquestra](08-orquestra.md): o instrumento de verdade de cada trilha, a força do músico e os jeitos de tocar. E a referência tem cada opção do [balanço e do ritmo](referencia.md#o-balanço-e-o-ritmo), do [timbre numa seção](referencia.md#o-timbre-numa-seção), do [tom e do andamento de uma seção](referencia.md#o-tom-e-o-andamento-de-uma-seção) e dos [instrumentos](referencia.md#inst-os-instrumentos), com a mesa de efeitos, e o que vai [para fora](referencia.md#para-fora-os-canais-e-o-midi).

A música eletrônica que balança no tempo (o trance, o dubstep, o drum and bass, o acid e o trap) está no [capítulo 9, Os estilos do mundo](09-os-estilos-do-mundo.md).
