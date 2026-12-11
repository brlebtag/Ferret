# 27. Receitas: o Brasil e as Américas

> **Parte 3 · As receitas de estilo.** Este capítulo vem depois de [26. Receitas: a eletrônica](26-receitas-eletronicas.md), que explica como ler uma receita. As ideias daqui estão nas Partes 1 e 2: o balanço e a síncope no [capítulo 6](06-o-ritmo.md), os acordes com tensão no [capítulo 16](16-os-acordes-no-ferret.md), os tambores e os ritmos com nome no [capítulo 18](18-os-geradores.md#a-bateria-que-se-escreve-sozinha).

A música das Américas nasceu do encontro da Europa, da África e dos povos daqui. Da Europa vieram os acordes e os instrumentos de corda; da África, os tambores e um jeito de tocar em que a batida forte não é a única que importa. É por isso que quase todo estilo deste capítulo tem **síncope**: a nota que cai fora do tempo e empurra a música para a frente.

São nove receitas: o samba, a bossa, o forró, a salsa, o reggae, o jazz, o blues, o rock e o funk. Cada uma é uma música inteira, seguida do que faz o estilo soar daquele jeito.

## O samba

No samba, cada instrumento da bateria tem a sua parte, e nenhum toca tudo. O surdo marca o segundo tempo, o tamborim faz o teleco-teco, o pandeiro anda em semicolcheias, o agogô conversa com duas bocas. Por cima, o cavaquinho bate o acorde e o violão anda no grave.

```ferret
# Samba: a bateria inteira pelo rhythm samba, o cavaquinho no ritmo e o violão que anda
song tempo=98 key=D seed=11 room=1.0
inst surdo     surdo    vol=-6
inst segunda   surdo    tune=70 vol=-9
inst tamborim  tamborim pan=0.3 vol=-13
inst pandeiro  pandeiro pan=-0.25 vol=-14
inst agogo     agogo    pan=0.5 vol=-14
inst cuica     cuica    pan=-0.45 vol=-13
inst ganza     shaker   pan=0.15 vol=-16
inst cavaco    cavaco   pan=0.2 vol=-7
inst violao    nylon    pan=-0.15 vol=-4
chords roda : I VI7 ii7 V7
pattern bateria
  surdo    : rhythm samba
  segunda  : rhythm samba segunda
  tamborim : rhythm samba
  pandeiro : rhythm samba
  agogo    : rhythm samba
  ganza    : rhythm samba
pattern cuica
  cuica : rhythm samba
section a bars=8 chords=roda
  cavaco : chord x . x x . x . x x . x x . x . x oct=4 gate=0.45 vel=0.4..0.6
  violao : walk 1/4 oct=3
  play bateria
section b bars=8 chords=roda
  cavaco : chord x . x x . x . x x . x x . x . x oct=4 gate=0.45 vel=0.4..0.6
  violao : walk 1/4 oct=3
  play bateria cuica
arrange a b loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=zZJNcpwwEIX3OsWrytYm4MHGpkq7bLxOlfc9oALVgBpLYuLJdXKUXCwlBJq_C4QF9dD71Gq95ht-0rinGoQ9eWU1QRuvtCVMamDY_uT7ES5AD2A0dKTPWZueYRhW-5GhwDhqHv7-YXzOCmRaEo5NB6_GieXbKw7qJH_AKdXKooBlHmWR5UIb5-Fm2zLCk9SRB_n4stqqm01Ll7afjZJVHrG3iHka92z1iLOayMg820Ws2EVuItMqbRlnFbjHPHt6XskyktRxF_tKKla84ZpZN7RwSa0Vy-frszsyvyPpejoomyoWG7jeOaTcLCcmFcGnyFURC6HTgpnTwObi5K1gKZqebetguSXUeMfHewWtK3xUYiLvlTXb4MVFwvXV4IOzTeHa2dbFRex3e1PQd04K9s5JUd04W89L1GKL_AZyqvGazfJPWydfEUOQIQSRMq3jMr6Q4Wt9n9X5mxsvS3TklYwjVUMQWZZnLwLbEGr8ouGA4nu5bNiFew90SuFuPe3_n57WEMlaMp0KaWFgniSJfw&nome=guia-27-receitas-do-brasil-e-das-americas-1)

<!-- figura: grade compassos=1 passo=1/16 insts=surdo,segunda,tamborim,pandeiro,agogo,cavaco titulo="O samba: cada um com a sua parte" -->
![A grade do samba: o surdo de primeira e o de segunda se respondendo, o teleco-teco do tamborim, o pandeiro em todas as semicolcheias e o cavaquinho no mesmo desenho do tamborim](img/27-grade-samba.svg)

- **O andamento e o compasso:** o samba é em 2/4, contado em dois. Aqui, um compasso de 4/4 vale dois de 2/4, e o andamento fica perto de 100 ([capítulo 6](06-o-ritmo.md)).
- **A bateria:** o `rhythm samba` escreve a parte de cada instrumento pelo timbre: o `surdo` toca a do surdo de primeira, o `tamborim`, o teleco-teco. O `rhythm samba segunda` é o surdo de segunda, que responde ao de primeira: um abafa no 1 e abre no 2, o outro faz o contrário ([capítulo 18](18-os-geradores.md#a-bateria-que-se-escreve-sozinha)).
- **Os dois toques:** em cada tambor, o `X` é o toque aberto (o grave, o centro da pele) e o `x`, o outro. Para ver a parte de cada um em `x` e `.` e mudar à mão, use o `--at 1` ([capítulo 22](22-conferir-sem-ouvir.md)).
- **O baixo:** não há baixo elétrico. O violão (`nylon`) anda no grave com o `walk`, como o violão de sete cordas, e chega em cada acorde por meio tom.
- **Os acordes:** o `VI7` maior com sétima no lugar do `vi` puxa para o `ii7`, e o `V7` puxa de volta para o `I`: cada acorde empurra o próximo ([capítulo 5](05-os-acordes.md#a-quarta-nota-a-sétima)).
- **Os timbres:** o cavaquinho (`cavaco`) bate o acorde no mesmo desenho do tamborim, curto (`gate=0.45`). A cuíca só entra na seção `b`.
- **A mistura:** cada tambor num lugar (`pan=`), como uma roda de gente em volta da mesa ([capítulo 14](14-os-instrumentos-no-ferret.md)).

## A bossa

A bossa nova é o samba tocado baixinho, no violão, com os acordes do jazz. O violão faz tudo ao mesmo tempo: o polegar marca o baixo, e os outros dedos tocam o acorde num ritmo que nunca cai onde se espera.

```ferret
# Bossa: o violão no ritmo da clave da bossa, o baixo na fundamental e na quinta, e os acordes com tensão
song tempo=136 key=C seed=6 room=1.4
inst violao nylon vol=-4
inst vibra  vibraphone vol=-8
inst baixo  bass cut=300 env=0.6 drive=1 sub=0.7 release=0.15 vol=-4
inst bumbo  kick tune=55 decay=0.25 vol=-10
inst aro    snare tune=420 decay=0.03 tone=0.9 vol=-12
inst ganza  shaker decay=0.06 tone=0.7 vol=-12
chords bossa : ii7 V13 Imaj7 VI7b9 | IVmaj7 iv6 iii7 VI7b9
pattern batida
  bumbo : rhythm bossa
  aro   : rhythm bossa
  ganza : rhythm bossa
pattern baixo step=1/8 oct=2 gate=0.9 follow=chord
  baixo : 1 - - 5 5 - - .
pattern tema step=1/8 oct=5
  vibra : . 6 - 5 4 - 3 - | 2 - - . . 4 3 2 | 3 - - - 7, - 1 - | . 6 - 7 5 - 3 - | 6 - - 5 3 - - . | 6b - - 5 4 - - . | 5 - - 3 2 - 1 - | 3 - - - - - . .
section intro bars=4 chords=bossa
  violao : chord x . . x . . x . . . x . . x . . vel=0.35..0.55
  play batida
section a bars=8 chords=bossa
  violao : chord x . . x . . x . . . x . . x . . vel=0.35..0.55
  play baixo batida tema
arrange intro a loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=tVNLkpswFNxziq7K1iZgDHhcpU2y8gW8f8AbWzHoOZJMxinfZo4yF0shYU8ms05RhVCr-_X7iC_4Js7RFoJRS__2KjACq_0g6AhtTyNPH83EWkDQkH4RGMLzxXQ0sPHUgyfg50UbTwswxIFasR07tDLAs3Fvr5I4MQd4Hs6i8qLCia_qOxxzpypYkUHl6TrRxvmQCgnMtReDUXq1fBw0lhCX81EMx9NNPI25oSHn0F68KrIMbEaVpRU6q0dWOdylUVlaw3LP5FhlaV5-sGguQyPASbcn-IthVZbouKWrytLVTM2zyCUrAOAMWY7k9Sp7sLMCXsxk8TTLVlF2IPObAHekE9t3enWn1w96exTbudh9bKF1jX1eYDfQjxr7Xd084YbdPmz1WEEHxoQnZ_KerUFDXneUYC5sC3u8-uMQYyaYa_gExxz_gd9jTo12ns8q_7qBtF6tcCAfa32WvpdfKuQ--QbyFjmWWKJEGdb0EczzQB9jlck8YmyRogqqNZYosMQNq6hHijUKrHAL-PTUCyyDzW2W1cEsyqrZvpjlN1TNDK0fUMytCB4x0D327Jk4br0WA228nf4G69QacUzq3rv5-m4jjpeQ7N_vj7uRe5WlRZmmWVpOtZ97ut7ndvej6LX5T17TiKJjmEdC1pI58FwmoRc5K0r-AA&nome=guia-27-receitas-do-brasil-e-das-americas-2)

<!-- figura: grade compassos=1 passo=1/16 insts=bumbo,aro,ganza,violao,baixo titulo="A bossa: o violão no desenho do aro, o baixo adiantado" -->
![A grade da bossa: o bumbo na semínima pontuada, o aro e o violão na clave da bossa, o baixo na fundamental e na quinta](img/27-grade-bossa.svg)

- **O andamento:** de 120 a 140, contado em dois, e reto: a bossa não balança como o jazz.
- **A bateria:** o `rhythm bossa` escreve as três partes: o bumbo na semínima pontuada e na colcheia, o aro da caixa na clave da bossa e o chimbal (aqui o ganzá) nas colcheias ([capítulo 18](18-os-geradores.md#a-bateria-que-se-escreve-sozinha)).
- **O violão:** toca o acorde de cada compasso no mesmo ritmo do aro: `chord x . . x . . x . . . x . . x . .`. Na grade, as duas linhas batem juntas ([capítulo 18](18-os-geradores.md#no-ritmo-escrito-chord-x---x---x-)).
- **O baixo:** a fundamental e a quinta de cada acorde, com a quinta adiantada, antes do tempo 3. O `follow=chord` faz o `1` e o `5` seguirem o acorde de cada compasso: a linha é escrita uma vez só ([capítulo 17](17-nota-por-nota.md)).
- **Os acordes:** todos com sétima, e alguns com mais: o `V13` e o `VI7b9` são acordes com **tensão**, notas acima da sétima. O `iv6`, o menor emprestado do tom menor, é a cor triste no meio do caminho ([capítulo 16](16-os-acordes-no-ferret.md)).
- **Os timbres:** o violão de náilon (`nylon`), macio, e o vibrafone (`vibraphone`) no tema, com o motor que faz o som ondular ([capítulo 15](15-o-catalogo-de-timbres.md)).
- **A mistura:** tudo baixo e perto; a bateria quase não aparece (`vol=-10` a `-12`).

## O forró

O forró é a música do Nordeste para dançar a dois. O trio é sempre o mesmo: a sanfona, a zabumba e o triângulo. O ritmo é o **baião**.

```ferret
# Forró: a sanfona canta o tema e faz o acorde, a zabumba e o triângulo tocam o baião, e o baixo marca a fundamental
song tempo=112 key=G mode=mixolydian seed=3 room=0.6
chords roda : I I IV V
chords volta : IV I V I
inst sanfona   accordion musette=16 pan=0.1
inst acordes   accordion musette=16 vol=-8 pan=-0.2
inst zabumba   zabumba vol=-6
inst triangulo triangle pan=0.35 vol=-8
inst baixo     bass vol=-5
pattern tema1 step=1/8 oct=4
  sanfona : 5 - 5 6 7 - 6 5 | 4 - - - 3 - 2 - | 1 - 1 2 3 - 4 3 | 2 - - - - - . . vel=0.6..0.85
pattern tema2 step=1/8 oct=4
  sanfona : 4 - 4 5 6 - 5 4 | 3 - 3 4 5 - - - | 2 - 2 3 4 - 3 2 | 1 - - - - - . . vel=0.6..0.85
pattern bate
  zabumba   : rhythm baiao
  triangulo : rhythm baiao
  baixo     : 1 . . 5, . . 1 . 1 . . 5, . . 1 . oct=2
section a bars=4 chords=roda
  play bate tema1
  acordes : chord 1/8 oct=3 vel=0.4..0.55
section b bars=4 chords=volta
  play bate tema2
  acordes : chord 1/8 oct=3 vel=0.4..0.55
arrange a b a b loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=lVJbbtswEPznKQbor6VazxoC-NvAF_D_SqJtoRJXIGkjDnya9Ag9gi9WkJTdpEFbVAQhYna5szPcT_jKxtx-NCBY0nvWhI60IzCcmggKe3oBgzo2vVqB8ELtaWp9hOHMcHvVh9PIcNzRBEZLw-07r0K4peGZMZHpCIT9Sfc0Ke1oFJb1wRPMLLMsxzd1kU-YuFdyGp55vPQDaVilelnAME9yndaiO7LpLQz3hAZbv3bY3eEzjy7gO2yxw1YM2rqHKIA6L2FgjelklXNKZjVm0nKdZjE3arR_yj3zKJNNuJKs0zzeubuBxymk1THqzECLPeE0qoWxqJZyMS8a5b-WrI2hSszknDI6PEQG69Qss88bcOdkKfCQ1qBCggo1viBBjQpXlEjCKpAgR4IrMiTIkAekRIFrwO8rRYqzGr3NabpON-_J87-Rl6Ggp_dNlLgGiiJgsXikygPmI_nSzr_JW3JK4I3JDczx4o6Td4xY4I3DH0K_TG2QBZJqFX7Zst8BXlgurOqcf3ZCS8bKEnG4pJ85AcwjXUJT8U0EHjPTxEzcPSoWRaVXVFWPwu1vhcPUfqic_0dlMob0QfmWwx6ZZ0niJw&nome=guia-27-receitas-do-brasil-e-das-americas-3)

<!-- figura: grade compassos=1 passo=1/16 insts=zabumba,triangulo,baixo titulo="O baião: a zabumba e o triângulo" -->
![A grade do baião: a maceta da zabumba na colcheia pontuada, o bacalhau no contratempo, o triângulo em todas as semicolcheias, forte no contratempo](img/27-grade-baiao.svg)

- **O andamento e o compasso:** em dois, de 100 a 130.
- **A bateria:** o `rhythm baiao` toca a parte de cada um. Na zabumba, a maceta (o `X`, o grave) cai na colcheia pontuada, e o bacalhau (o `x`, a vareta na pele de baixo) responde no contratempo. O triângulo toca todas as semicolcheias, forte no contratempo ([capítulo 18](18-os-geradores.md#a-bateria-que-se-escreve-sozinha)).
- **O baixo:** no mesmo desenho da maceta, a fundamental e a quinta de baixo (`5,`).
- **O modo:** o `mode=mixolydian` abaixa o sétimo grau (o fá natural, em sol): é o som do Nordeste ([capítulo 4](04-as-escalas-e-o-tom.md)).
- **Os acordes:** só o I, o IV e o V, os três acordes de casa ([capítulo 5](05-os-acordes.md#tensão-e-repouso)).
- **Os timbres:** a sanfona (`accordion`) tem três palhetas por nota, duas um pouco desafinadas, e o som ondula. O `musette=16` diz o quanto, em centésimos: `0` é uma palheta só, `30` é a sanfona francesa ([capítulo 15](15-o-catalogo-de-timbres.md)). A mesma sanfona faz o tema e, mais baixa, os acordes em colcheias.
- **A mistura:** pouca sala (`room=0.6`): o forró é tocado num salão cheio, perto de quem dança.

## A salsa

A salsa nasceu dos ritmos de Cuba, tocados em Nova York. Tudo gira em volta da **clave**: duas batidas de madeira que dividem a volta em duas metades, uma com três batidas e outra com duas. Ninguém pode tocar contra a clave.

```ferret
# Salsa: a clave do son, a conga e o bongô, o baixo adiantado (o tumbao) e o piano que repete (o montuno)
song tempo=100 key=Am seed=7 room=0.9
inst clave  perc tune=2400 decay=0.05 tone=0 pan=0.2 vol=-10
inst sino   perc tune=800 decay=0.12 tone=1 pan=-0.3 vol=-14
inst conga  conga pan=0.35 vol=-8
inst bongo  bongo pan=-0.35 vol=-12
inst piano  piano vol=-5
inst baixo  bass cut=500 env=0.5 vol=-3
inst trompete trumpet vol=-6
chords montuno : i iv V7 i
pattern clave
  clave : rhythm son 2-3
  sino  : X . x . X . x . X . x . X . x .
  conga : x . x . x . X X x . x . x . X X
  bongo : X x x x X x x x X x x x X x x x
pattern tumbao oct=2 follow=chord
  baixo : . . . 5 - - 1 - . . . 5 - - 1 -
pattern montuno oct=4 follow=chord
  piano : 1 . 3 5 . 1' . 5 . 3 . 5 1' . 5 .
pattern metais step=1/8 oct=4
  trompete : . . 5 - 4 3 - . | 2 - - . . . . . | . . 4 - 3 2 - . | 5, - - . 1 - - .
section a bars=4 chords=montuno
  play clave tumbao montuno
section b bars=4 chords=montuno
  play clave tumbao montuno metais
arrange a b loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=lVJLjtswDN3rFA_ooh0gVuVfJzWgRc9QoJitYquJUVt0JTlNgDlWb9CLFfo4MwgwiwEBUxT5nshHf8B3NTnVQaGf1FljIDgyuxCTOSpoEA5kjv_-7sJJjReCGkZlvBoInwh-nQ-KHmLhMipD-L1qWL1or0N-JuNXQw_MkTnC63khWQqBX_oqv81wWg_yEZZoloJ_ZaNxPreCRdsefjVaVo0QGHSvrlJw0cKT0VJgUUYKXuFMkyxKkcBuNITX4P0rbFklbBmxheB1Bjf55Th0dom-blPJPlUEMQjZbSS5pKxSTdIhu5hpMzjqh4NyDv3qZSsEtDlLwTNDneq8pTkK6O0aDin5hfUnsoPbNEWHEeMZPx4xskV5r61J2jFkDTvY09Wf5rBUVEXNkPXp8ASOC_hbnm0qdPH2css-3cdsU6OLuWBv-FuT6acB9V5W-EnTRH9knC1wRY068GgtChQoUdzHN65NjEDW3JOlFXQowVGjBUf5MbKEMPgtfKHTXo0OzutFlp_3iZbhZSXdrY8GdezrGVXsit_sOX4bFKhjLty0u1xUJs-c7v1IBgoHZZ1skLYr80Ch-0ld8yKzYltuwx7ej80TMmWtMkcdnsdEtEjF_gM&nome=guia-27-receitas-do-brasil-e-das-americas-4)

<!-- figura: grade compassos=1 passo=1/16 insts=clave,conga,baixo titulo="A salsa: a clave 2-3, a conga e o tumbao do baixo" -->
![A grade da salsa: a clave com duas batidas e depois três, a conga com os dois toques abertos no fim de cada metade, o baixo antes do tempo](img/27-grade-salsa.svg)

- **O andamento:** rápido, contado em dois. Aqui, um compasso de 4/4 a 100 é uma volta inteira da clave, que na partitura da salsa ocupa dois compassos.
- **A clave:** o `rhythm son 2-3` é a clave do son, começando pela metade de duas batidas. O `3-2` começa pela de três. Toda a música se acerta por ela ([capítulo 18](18-os-geradores.md#a-bateria-que-se-escreve-sozinha)).
- **A percussão:** a conga faz o tumbao dela, com os dois toques abertos (`X X`) no fim de cada metade; o bongô anda em semicolcheias, forte no tempo; o sino (o `perc` com `tone=1`, o metal) marca o pulso ([capítulo 15](15-o-catalogo-de-timbres.md)).
- **O baixo:** o **tumbao** quase nunca toca no tempo forte: a quinta e a fundamental do acorde caem sempre antes do tempo, e na grade o baixo e o 1 nunca caem juntos. No tumbao de verdade, a última nota de cada volta já é a do acorde seguinte; aqui, com o `follow=chord`, ela segue o acorde do compasso ([capítulo 6](06-o-ritmo.md), [capítulo 17](17-nota-por-nota.md)).
- **O piano:** o **montuno**, um desenho curto que repete e segue o acorde (`follow=chord`) ([capítulo 17](17-nota-por-nota.md)).
- **Os acordes:** o `i iv V7 i` do tom menor, com o `V7` maior que puxa de volta para casa ([capítulo 5](05-os-acordes.md#o-tom-menor)).
- **Os timbres:** na seção `b`, o trompete (`trumpet`) responde com uma frase curta, como o naipe de metais.

## O reggae

O reggae é a Jamaica: lento, pesado no grave e cheio de espaço. A guitarra toca só no contratempo, e o bumbo cai só no terceiro tempo: é o **one drop**, a batida em que o 1 fica vazio.

```ferret
# Reggae: o one drop (o bumbo e o aro só no 3), a guitarra no contratempo e o baixo grave que canta
song tempo=76 key=Am seed=4 room=1.2
inst bumbo    kick tune=50 decay=0.35 vol=-4
inst aro      snare tune=380 decay=0.06 tone=0.8 vol=-8
inst chimbal  hat decay=0.04 vol=-12
inst guitarra guitar decay=0.4 vol=-8
inst orgao    organ vol=-5
inst baixo    bass cut=400 env=0.6 sub=0.9 vol=-2
chords raiz : i iv i v
pattern batida
  bumbo   : rhythm onedrop
  aro     : rhythm onedrop
  chimbal : rhythm onedrop
pattern grave step=1/8 oct=2 follow=chord
  baixo : 1 - . 1 3 - 5 . | 5 - . 3 1 - . .
section a bars=8 chords=raiz
  guitarra : chord . . x . . . x . . . x . . . x . oct=4 gate=0.4
  orgao    : chord . . . x . . . x . . . x . . . x oct=5 gate=0.3
  play batida grave
arrange a loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=fVFBjpwwELz7FSXlkpUyLAwwyyL5kC_kBw04YA24WduQnVV-lSfkY5ExM5Moq_XBttzV5arqT_im-p5UDQYbhc7yjM-MZpkahgKDLMP9_gXDyB--gNAv2pO1FF5aNt6SV9McwQ3pV0ZvaVV4WRRaMp6EY9NjA8mnE87qIr9OcEp1soBlnmSWHIU2zu_fAjjr9gy_GCXLFJ1q6SLTJC-x8igPRQQHZdtyhqyK6Ly6w9MTPBsl06SKfVXsawc9NTQCA_k7uIiYbFdycxkvN1zxDxXbnjYR4WJiqdytbFEAaMg5tIuXRZpCmVWmyQluaWSaPMeOo2gHtp2DJf2GGhp6hcYqZvJeWYOGvO5I4JZPDTtc_DCFmYWRCdzSeKd0Nfxf6cofB-a8mmX2WIFbL4_4zuPIP-QmLXy9-amR4YAEGXIcUCLBT5TbS75XEuFU6zUbEBqyTlaI7mRwJ3BPto6F0IPXbX__DHIK9OTDKAuBe-p_M3zEERjKK0MugHmky55qNC-CItMrEEbmWZL4Aw&nome=guia-27-receitas-do-brasil-e-das-americas-5)

<!-- figura: grade compassos=1 passo=1/16 insts=bumbo,aro,chimbal,guitarra,baixo titulo="O reggae: o 1 vazio, o bumbo no 3 e a guitarra no contratempo" -->
![A grade do reggae: o bumbo e o aro juntos só no 3, o chimbal nas colcheias, a guitarra no contratempo de cada tempo](img/27-grade-reggae.svg)

- **O andamento:** devagar, de 60 a 90.
- **A bateria:** o `rhythm onedrop` põe o bumbo e o aro da caixa juntos, só no 3, e o chimbal nas colcheias. O 1, que em quase toda música é a batida mais forte, fica vazio ([capítulo 18](18-os-geradores.md#a-bateria-que-se-escreve-sozinha)).
- **A guitarra:** toca só no contratempo de cada tempo, curto (`gate=0.4`): é o **skank**. O órgão toca uma semicolcheia depois, uma oitava acima (`oct=5`), e os dois juntos fazem o som "borbulhar" ([capítulo 6](06-o-ritmo.md)).
- **O baixo:** o instrumento principal. Grave e redondo (`sub=0.9`, `cut=400`), canta uma frase de dois compassos que segue o acorde (`follow=chord`) e deixa buracos.
- **Os acordes:** poucos e em menor: `i iv i v`. O `v` menor não puxa para casa, e a música fica rodando sem pressa ([capítulo 5](05-os-acordes.md#o-tom-menor)).
- **Os timbres:** a guitarra (`guitar`) limpa, sem distorção, com a nota curta (`decay=0.4`).
- **A mistura:** o grave na frente, os agudos longe. No reggae de estúdio (o dub), o eco é o rei: experimente `echo=1/8. echo.mix=0.4` no aro ([capítulo 14](14-os-instrumentos-no-ferret.md)).

## O jazz

O jazz balança. As colcheias não são iguais: a primeira de cada par é mais longa que a segunda. O contrabaixo anda uma nota por tempo, a bateria marca no prato de condução, o piano pica os acordes fora do tempo e o sax canta o tema.

```ferret
# Jazz: o swing, o contrabaixo que anda, o piano no contratempo, o prato de condução e o sax tenor com o tema
song tempo=150 key=Bb seed=7 room=1.3 swing=0.64 swing.step=1/8 target=-16
inst baixo    contrabass art=pizz vol=-1
inst piano    piano vol=-9
inst sax      sax voice=tenor reverb=0.3 vol=-4
inst conducao cymbal decay=0.9 tone=0.75 pan=0.35 vol=-15
inst chimbal  hat decay=0.05 pan=0.35 vol=-15
inst bumbo    kick decay=0.3 vol=-5
chords standard : ii7 V7 Imaj7 VI7 | ii7 V7 Imaj7 -
pattern prato step=1/8
  conducao : x - x x x - x x  vel=0.45..0.65
  chimbal  : . . x . . . x .
  bumbo    : x . . . . . . .  vel=0.5
pattern tema step=1/8 oct=3
  sax : . 5 6 7 8 - 6 - | 4 - 2 3 4 5 6 4 | 3 - - - . 2 3 5 | 7 - - 6 5 - 3 - | 2 3 4 5 6 - 8 - | 7 - 5 4 3 - 2 - | 1 - - - . . . . | . . . . . . . .
section a bars=16 chords=standard
  baixo : walk 1/4 oct=2
  piano : chord . . . x . . x . oct=4 gate=0.55 vel=0.35..0.55
  play prato tema
arrange a loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=dVNBjpwwELzzipJyDV4YMOwi-ZLb5gF7b8CaIQM2MZ5ZZsRvcshD9mORbWCSSEtL2HRXt6qrmy_4Tvd7BY3pvVPHr9BotLKGaupmjZ8XCVItOf_YkdJQG8DKYdTeb8hqtNL528vH749fGtIVpBlWKm3Q6AEaVg4UTVod4VNFyhOc5U18qzFJ2YoSRutBpCwLXETCijxc2WTlKNKnZ1gyR2lFnBZRpyaLQBPYWU8TyFgxdvc7rroXcRqAgT2wXnzoJYQcUf-4y1V3jRSBt5FXaWqRsCzg84D3fTak0dyGmnq0sqGbSNgLrFZSJKzkGEm5PL5y4GvmqfMZOJHd05LP0PVlqD3lc9ecd_jKhUfNSZt2wmTdgEyLCl1X4q3E60A_Sry9llj-dcXRSNZKo9aZbapGePRUYUaM2Vs4cZW9SFjOGUtYwR14a6MCA8Ps3_6M8GBd7YHN1kp8p-FWYmcB3ViRRWEMrjJHgRLPiFEgxoIcMQ7IkPtIjgUZYm_M-zkWlP67AEfso8tfGbGvFTAcuY8fvCfd6wRb_iPOokk2ttMKhJrMJNICQX6xye8697tY4Z36M9Kn3Dd0iLaVq0LKQ6z17VA5jmTd6nC-ipR5ubmTe-zptk7M_0NkDKmjBKHXehQU_QE&nome=guia-27-receitas-do-brasil-e-das-americas-6)

<!-- figura: roll compassos=4 insts=baixo,piano titulo="O jazz: o contrabaixo anda uma nota por tempo, e o piano pica fora do tempo" -->
![O piano roll do jazz: o contrabaixo sobe pelas notas de cada acorde e chega no próximo por meio tom; o piano toca o acorde duas vezes por compasso, fora do tempo](img/27-roll-jazz.svg)

- **O andamento e o balanço:** de 100 a 250. O `swing=0.64` com `swing.step=1/8` atrasa a segunda colcheia de cada par: é o balanço de tercina, o som do jazz ([capítulo 6](06-o-ritmo.md), [capítulo 13](13-a-musica.md)).
- **A bateria:** o prato de condução no "ding, ding-da-ding" (`x - x x`), o chimbal no 2 e no 4, e o bumbo quase calado.
- **O baixo:** o `walk` anda pelas notas do acorde, uma por tempo, e a última chega meio tom ao lado do acorde seguinte. No piano roll, a linha azul sobe e desce sem parar ([capítulo 18](18-os-geradores.md#o-baixo-que-anda-walk)).
- **O piano:** o acorde em dois lugares fora do tempo (`chord . . . x . . x .`), curto. Ele não marca o tempo: comenta.
- **Os acordes:** o `ii7 V7 Imaj7` é a frase do jazz, e o `VI7` leva de volta ao `ii7` ([capítulo 5](05-os-acordes.md#a-quarta-nota-a-sétima)).
- **Os timbres:** o contrabaixo da orquestra, beliscado (`contrabass art=pizz`), o `piano` e o sax tenor (`sax voice=tenor`) ([capítulo 15](15-o-catalogo-de-timbres.md), [capítulo 20](20-a-orquestra.md)).
- **Para fora:** com `midi=`, a partitura leva o instrumento de verdade, e o MuseScore toca com os Muse Sounds. O `exemplos/jazz.ferret` faz isso, com a bateria inteira numa pauta só (o `group bateria`) ([capítulo 24](24-para-fora.md)).

## O blues

O blues tem uma forma fixa: **doze compassos**, em três linhas de quatro. A guitarra não toca a terça certinha: ela sai da terça menor e estica a corda até a maior. É a **nota azul**.

```ferret
# Blues: os doze compassos, o shuffle e a guitarra que curva a nota
song tempo=88 key=A seed=12 room=1 swing=0.66 swing.step=1/8 target=-16
inst guitarra guitar drive=3 reverb=0.3
inst baixo    bass cut=500 vol=-8
inst orgao    organ vol=-10
inst bumbo    kick decay=0.3 vol=-6
inst caixa    snare vol=-10
inst chimbal  hat decay=0.05 vol=-15
chords linha1 : I7 I7 I7 I7
chords linha2 : IV7 IV7 I7 I7
chords linha3 : V7 IV7 I7 V7
pattern shuffle step=1/8
  bumbo   : x . . . x . . .
  caixa   : . . x . . . x .
  chimbal : x x x x x x x x  vel=0.4..0.6
pattern frase1 step=1/8 oct=4 bend=0.12
  guitarra : . . 3b>3 - 1 - . . | 4>5 - - - 3 1 . . | . . 3b>3 - 1 - 7b, - | 1 - - - . . . .
pattern frase2 step=1/8 oct=4 bend=0.12
  guitarra : . . 6 - 4>5 - 3b - | 4 - - - . . . . | . . 3b>3 - 1 - 5 - | 5>6>5 - - - - - . .
pattern frase3 step=1/8 oct=4 bend=0.12
  guitarra : . . 5 - 7b>8 - - - | 6 - 4 - 3b>3 - 1 - | 1 - 3b>3 - 5 - 3 1 | 5, - - - . . . .
section i bars=4 chords=linha1
  baixo : walk 1/4 oct=2
  orgao : chord . . x . . . x . oct=4 gate=0.5 vel=0.3..0.45
  play shuffle frase1
section iv bars=4 chords=linha2
  baixo : walk 1/4 oct=2
  orgao : chord . . x . . . x . oct=4 gate=0.5 vel=0.3..0.45
  play shuffle frase2
section v bars=4 chords=linha3
  baixo : walk 1/4 oct=2
  orgao : chord . . x . . . x . oct=4 gate=0.5 vel=0.3..0.45
  play shuffle frase3
arrange i iv v loop=i
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=vZPPbqMwEMbvPMUn7TVQ_idCcqTd275A7wM4xArB1DY0WeXhV8Zeskl76aUyCOP5ZuY39vgHfvUT1xWkRiv_cDTyPJLWUm8goY_T4dBzcBC6SRhSivA2cTSTmgmEQRoKtBw6GH4eJdvtcOJX9hOa85YlKZSUZ5ZAv4uhY3FUlm4aacNHlrzsYEh13LAwKQMxaHNP4yZolZg5y6D4zFXN4ihzuprERQJATVqjmQwr4hiz7Fm4cwqpOloUdjI4UxJ77-lcL7aTaE5oeUNXG9qJPElD4kJWowdS_NG_OYpzTT1wJLO6x4UXFUFzlKrV6MVwpAQVfm_X58GWWtvr1r0frBkq3I2v22AkY7ga1nP5t4sB1ooqXBAtw38DrJVU_6_br7X5Sqzf48DMexZHeRTFUbmmPijSPFkzQzaG5aj50LI4StIA9xN06bJ6nyFEgnD5vSHfFwiXkSHxa0_Cbb1BiNsyD72jLeUBIv0CRInQ583qJXL-GPkjQrHIin250nr5I0T2BYhiqWy_87FujmphWtO6mv1C4ffohmLztBOaN0bIAQI1Kc1yuL5hruNsPyz3o8I79SckL_mCZ6Hctaicw3ND-CI6MpzFUeFbILMtkBcBMPZ0XbvPtcIdZf6MJf1GlnRl-RQl-0aULLAHP3Qcwm7MjF7KkYngLw&nome=guia-27-receitas-do-brasil-e-das-americas-7)

- **O andamento e o balanço:** o **shuffle**, as colcheias em tercina (`swing=0.66 swing.step=1/8`): longa-curta, longa-curta ([capítulo 6](06-o-ritmo.md)).
- **A forma:** três linhas de quatro compassos, cada uma com o seu `chords=`: quatro de I, dois de IV e dois de I, e o V, o IV, o I e o V de novo, que leva de volta ao começo ([capítulo 8](08-o-arranjo-e-a-forma.md)).
- **Os acordes:** todos maiores com a sétima menor (`I7`, `IV7`, `V7`). Fora do blues, o `7` só aparece no V; aqui, ele está em todos, e é essa a cor do estilo ([capítulo 5](05-os-acordes.md#a-quarta-nota-a-sétima)).
- **A melodia:** a **nota que se curva**. O `3b>3` sai da terça menor e chega na maior durante a nota; o `4>5` estica um tom; o `5>6>5` sobe e volta. O `bend=0.12` diz que a curva leva 0,12 segundo, o bend rápido da guitarra. As notas da melodia são as da escala de blues: o `3b` e o `7b` ([capítulo 4](04-as-escalas-e-o-tom.md), [capítulo 17](17-nota-por-nota.md)).
- **O baixo:** o `walk`, que anda pelo acorde e chega no próximo por meio tom.
- **Os timbres:** a guitarra com o amplificador sujando de leve (`guitar drive=3`) e o órgão (`organ`) batendo no contratempo ([capítulo 15](15-o-catalogo-de-timbres.md)).

## O rock

O rock é a guitarra com o amplificador no talo. O acorde do rock é o de quinta, sem a terça, porque a terça distorcida vira ruído. A bateria é simples e forte: o bumbo no 1 e no 3, a caixa no 2 e no 4.

```ferret
# Rock: duas guitarras pesadas em acordes de quinta (abafadas no verso, abertas no refrão), o baixo, a bateria e o solo
song tempo=132 key=E mode=minor seed=7 room=0.8
chords verso : i i VI VII
chords refrao : VI VII i i
inst base    guitar drive=8 pan=-0.45 vol=-1
inst dobra   guitar drive=8 pan=0.45 vol=-1
inst solo    guitar drive=4 reverb=0.3 echo=1/8. echo.mix=0.15
inst baixo   bass cut=700 vol=-2
inst bumbo   kick
inst caixa   snare vol=-1
inst chimbal hat vol=-6
inst prato   cymbal vol=-9
pattern batida
  bumbo   : x . . . . . x . x . x . . . . .
  caixa   : . . . . X . . . . . . . X . . .
  chimbal : x . x . x . x . x . x . x . x .
pattern entrada
  prato   : X . . . . . . . . . . . . . . .
pattern frase step=1/8
  solo : 5 . 7 8 7 - 5 . | 3 5 3 . 1 - - . | 5 . 7 8 7 - 8 . | 10 - 8 7 5b>5 - - .
section verso bars=4 chords=verso
  play batida entrada
  base  : chord power x x x x x x x x art=mute
  dobra : chord power x x x x x x x x art=mute
  baixo : root 1/8
section refrao bars=4 chords=refrao
  play batida entrada frase
  base  : chord power x - - - x - x -
  dobra : chord power x - - - x - x -
  baixo : root 1/8
arrange verso refrao loop=verso
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jVTBjpswEL3zFU_qpZUWCpuwSZHcWw-59rDqdQyTxEqwqW1SIvVv-in9scqYoGySlarRSObN8_jNeMwHfDf1oULTk8OuV56sJYeOHTXkwC2oNrZhh4bxs1faEz6SpO0Y1gYnts48gSRbHxHLW_v3j_n0BANJaghRSPJsFYFh4MzRJM7oHTy3nRHF4hkHPotvaE3DolXaWDjmRqxgjWlFnq2Tem9s4-JxqKCg8LrB62ZziYRjKYQiHBiJ0s5DkmMAU3VorDqxWKMjLdI8W5Y4maNIi0hujLT0mHzHDXXcJV7C8omtFHm2ANd7I4rP62xcZa0aRJ4V5UWXGsJ-Sc6h7r1Y5XnM_zwR-lYGwkHVh4jUpIagzmmy_EZLvVetpCP25CP-EvHOkg856vMYHkNfko68Z6vDraiGEsxHVRiQzTZc-WQJZhHVjP642nP1HbiTrOpNrgc-S2LtLY2aLtKru_w3Nu_d2nDVznMXmp4g3lCFEhlWWGOFdFz_xgIlFshQIEU6Itec9YgU-bhcoZRfy8hLHNdeGT2NoSTrxBJxAMWIBd1HOk-dvaomTmEVyejML7YYboysF23vOcE0h_9Nj7NUhefiEWq_CJ1exVulEXwsNTbxXcHpaEP0d3Xesu7khb-M3vHUx0nk0Zhu6uI_&nome=guia-27-receitas-do-brasil-e-das-americas-8)

<!-- figura: grade compassos=1 passo=1/16 insts=bumbo,caixa,chimbal,prato titulo="O rock: o bumbo no 1 e no 3, a caixa forte no 2 e no 4" -->
![A grade do rock: o bumbo no 1, antes e depois do 3, a caixa forte no 2 e no 4, o chimbal nas colcheias e o prato no 1](img/27-grade-rock.svg)

- **O andamento:** de 110 a 160, reto.
- **A bateria:** o bumbo no 1 e em volta do 3, a caixa forte (`X`) no 2 e no 4, o chimbal nas colcheias, e o prato de ataque no começo de cada compasso.
- **O baixo:** a fundamental em colcheias (`root 1/8`), colado nas guitarras.
- **Os acordes:** o `chord power` toca a fundamental, a quinta e a oitava do acorde de cada compasso ([capítulo 18](18-os-geradores.md#o-rock-chord-power)). O `i VI VII` em mi menor é o caminho clássico do rock pesado ([capítulo 5](05-os-acordes.md#o-tom-menor)).
- **Os timbres:** a guitarra (`guitar`) com o amplificador: `drive=8` é pesado; o solo tem menos (`drive=4`), para as notas se ouvirem. O `art=mute` é o abafado com a palma da mão: no verso, a guitarra pica; no refrão, ela abre e segura (`x - - -`) ([capítulo 15](15-o-catalogo-de-timbres.md)).
- **A mistura:** duas guitarras tocando o mesmo, uma de cada lado (`pan=-0.45` e `pan=0.45`), soam como dois guitarristas. O solo tem o eco do rock (`echo=1/8.`) e uma nota que se curva no fim (`5b>5`) ([capítulo 10](10-a-mistura.md)).

## O funk

O funk é o ritmo antes de tudo. Cada instrumento toca pouco, curto e no lugar exato, e as notas curtas se encaixam umas nas outras. O acorde quase não muda: o que importa é o **1**, o primeiro tempo, onde todos caem juntos.

```ferret
# Funk: tudo curto e encaixado. O bumbo e o baixo no 1, o clavinete picado em semicolcheias e o dórico
song tempo=104 key=E mode=dorian seed=5 room=0.7 swing=0.55
inst bumbo   kick tune=52 decay=0.25 vol=-3
inst caixa   snare tone=0.4 vol=-4
inst fantasma snare tone=0.4 vol=-16
inst chimbal hat decay=0.03 vol=-10
inst clav    clavinet art=mute vol=-6
inst baixo   bass cut=700 env=2 drive=2 vol=-3
inst metais  trumpets vol=-8
chords vamp : i7 i7 IV7 i7
pattern batida
  bumbo    : X . . x . . x . . . X . . . . x
  caixa    : . . . . X . . . . . . . X . . .
  fantasma : . . x . . . . x . x . . . x . .
  chimbal  : x x x x x x x x x x x x x x x x  vel=0.3..0.6
pattern linha oct=2 gate=0.5 follow=chord
  baixo : 1 . . 1' . . 7 . . 1 . 5 1' . 3 .
pattern golpe step=1/8 oct=4
  metais : . . . . . . . . | . . . . . . . . | . . . . 3 . 4 . | 1 . . . . . . .
section a bars=8 chords=vamp
  clav : chord . x . x x . x . . x . x x . x . oct=4 gate=0.5 vel=0.4..0.7
  play batida linha golpe
arrange a loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=hZLBjpswEIbvfopf6qGX1oUkbFZIPrZST71VvQ5mmlgBD7INm5X6Vn2EvlgFZsmmqlqBsOfnZzzzDW_wafSXGmlsBXYMScBgb8ldqRWNL2jGvplFQUPuKvCC8h0EtqPJeU6MwVlqBdwjcu-sdPbMjuLyTfvrZ3BWVBR_QuJ-EFMWB1z42XxELy2bVoIjj8jcmgpBpDeFPiI-OX8yha4q5XxMaxnAxdkL0ujZVDu0bOnZFHpXYZLOvN9n71I9gOgpMJJ4NoU-ZMshW76TTxR7-qunfFjznF3fUIczpe2oYr96itXT0QRgwwEKyfRj4mxbM2V0QEMxwo7JHIsC7CezQxvcxGZ310DPiVwEUhj7gVPMLx-VPUtoIybqB9Rwx_n-_HVe1EApcfBoKLmWFDZgqPENGhrXV0-9aouisBFDvck3w12scGNX32XMu-ur_Wx-YYga1_9cmLgzhd5rXeiHraHO-TNBbDI7nCjNY6rwXbpOnszCY-51wVujXI4u3y7LMQfQqLK0h96ynqQbGDHxYMoPj0v6g8IL-PqP3jV-_EPZQ-OwKOW9R0W2yYkHoaEQzSPyAM08QJX_GdRZ3PBd70Z1i5cSbwQyq8PM6qiAoaPndfYrsaVDRSGQPzEInchgSP0G&nome=guia-27-receitas-do-brasil-e-das-americas-9)

<!-- figura: grade compassos=1 passo=1/16 insts=bumbo,caixa,fantasma,clav,baixo titulo="O funk: o 1 forte, as notas fantasmas e o clavinete encaixado" -->
![A grade do funk: o bumbo forte no 1, a caixa no 2 e no 4 com as notas fantasmas no meio, o clavinete e o baixo preenchendo os buracos](img/27-grade-funk.svg)

- **O andamento e o balanço:** de 90 a 115, com um balanço leve nas semicolcheias (`swing=0.55`) ([capítulo 6](06-o-ritmo.md)).
- **A bateria:** o bumbo forte (`X`) no 1, a caixa no 2 e no 4 e, entre elas, as **notas fantasmas**: a mesma caixa, bem mais baixa (`vol=-16`), que quase não se ouve, mas se sente.
- **O baixo:** curto (`gate=0.5`), pulando de oitava (`1` e `1'`) e caindo junto com o bumbo no 1.
- **O clavinete:** o `clavinet` com o abafado (`art=mute`) é o teclado do funk. Ele pica o acorde nos buracos que a caixa e o bumbo deixam ([capítulo 15](15-o-catalogo-de-timbres.md)).
- **Os acordes:** quase parados, um acorde só com sétima por muitos compassos (`i7`), e o `IV7` maior de vez em quando. É o modo **dórico**: menor, mas com o sexto grau maior, que dá o `IV` maior ([capítulo 4](04-as-escalas-e-o-tom.md)).
- **Os metais:** os trompetes (`trumpets`, o naipe) entram só no fim, com um golpe curto que cai no 1 da volta seguinte ([capítulo 20](20-a-orquestra.md)).

## Em resumo

| estilo | andamento | a batida | o baixo | a cor |
|---|---|---|---|---|
| samba | 90 a 110, em dois | `rhythm samba`: cada um com a sua parte | o violão no `walk` | o `VI7` e o `V7`; o cavaquinho |
| bossa | 120 a 140, em dois | `rhythm bossa` | a fundamental e a quinta adiantada | os acordes com tensão; o violão na clave |
| forró | 100 a 130, em dois | `rhythm baiao` | no desenho da zabumba | o mixolídio; a sanfona |
| salsa | rápida, em dois | a clave do son | o tumbao, antes do tempo | o montuno do piano |
| reggae | 60 a 90 | `rhythm onedrop`: o 1 vazio | grave, na frente | a guitarra no contratempo |
| jazz | 100 a 250, com swing | o prato de condução | o `walk` | o `ii7 V7 Imaj7`; o sax |
| blues | 70 a 120, shuffle | o shuffle | o `walk` | os doze compassos; a nota azul (`3b>3`) |
| rock | 110 a 160 | o bumbo no 1 e no 3, a caixa no 2 e no 4 | `root 1/8` | o `chord power` com `drive=8` |
| funk | 90 a 115 | o 1 forte, as notas fantasmas | curto, pulando de oitava | o dórico; o clavinete |

## Para experimentar

1. No samba, troque o `rhythm samba` do tamborim e do pandeiro por `rhythm partido`. É o partido-alto.
2. Na bossa, troque o `rhythm bossa` do aro por `rhythm bossa 2-3`: a clave começa pela outra metade. Mude o ritmo do violão para acompanhar.
3. Na salsa, troque o `son 2-3` por `rumba 2-3`. Uma batida só muda de lugar, e a música inteira fica mais tensa.
4. No reggae, troque o `rhythm onedrop` do bumbo por `x . . . x . . . x . . . x . . .`. É o "steppers", o reggae que marcha.
5. No blues, troque o `swing=0.66` por `swing=0.5`. O shuffle vira um rock and roll reto.
6. No rock, tire o `art=mute` do verso e ouça a guitarra abrir.

**Próximo:** [28. Receitas: o mundo e a orquestra](28-receitas-do-mundo.md).
