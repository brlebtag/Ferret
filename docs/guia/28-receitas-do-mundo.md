# 28. Receitas: o mundo e a orquestra

> **Parte 3 · As receitas de estilo.** Este é o último capítulo do guia. Ele vem depois de [26. Receitas: a eletrônica](26-receitas-eletronicas.md), que explica como ler uma receita, e de [27. Receitas: o Brasil e as Américas](27-receitas-do-brasil-e-das-americas.md). As ideias daqui estão nas Partes 1 e 2: as escalas do mundo no [capítulo 4](04-as-escalas-e-o-tom.md), o compasso, o rubato e a fermata no [capítulo 19](19-as-secoes.md), a orquestra no [capítulo 20](20-a-orquestra.md).

Muita música do mundo não cabe nas regras da música pop. O compasso pode ter sete tempos, a escala pode ter notas entre as teclas do piano, a música pode não ter acordes, e o andamento pode respirar. O Ferret tem um jeito de escrever cada uma dessas coisas.

São dez receitas: a dança dos Bálcãs, o flamenco, a música celta, o maqam árabe, o raga indiano, o gamelão, a música do Japão, o coro, a orquestra e o piano.

## A dança dos Bálcãs

Nos Bálcãs, a dança é em **7/8**: sete colcheias por compasso, contadas em grupos desiguais, um-dois, um-dois, um-dois-três. A música começa solta, sem andamento fixo, e acaba segurando a última nota.

```ferret
# Dança dos Bálcãs: uma introdução livre, uma dança em 7/8 contada 2+2+3 e um fim que segura
song tempo=120 key=Dm seed=9 room=1.6
inst clarinete clarinet art=legato
inst sanfona   organ  pan=-0.25 vol=-5
inst baixo     bass   cut=500 vol=-4
inst darbuka   darbuka pan=0.2 vol=-6
inst pandeiro  pandeiro pan=0.35 vol=-14
chords livre : i iv V i
chords roda  : i i iv V | i VII III V
chords final : V i
pattern canto step=1/8 oct=4
  clarinete : 5 - - 6 5 4 3 - | 4 - 6 - 1' - - 7 | 7# - 2' - 1' 7 6 5 | 5 - - - - - - .
pattern tema step=1/8 oct=4
  clarinete : 1' . 7# 1' 2' 1' 7# | 6 . 5 6 7# 6 5 | 4 . 5 6 5 4 3 | 2 3 4 5 6 7# . | 1' . 7# 1' 2' 1' 7# | 6 . 5 4 3 2 1 | 3 . 4 5 6 5 3 | 7# - 1' 7# 6 7# .
pattern tambor step=1/8
  darbuka  : X . x . X x x
  pandeiro : euclid 3 7
section intro bars=4 chords=livre rubato=0.25
  sanfona : chord hold oct=3 vel=0.35
  baixo   : root hold
  play canto
section danca bars=8 chords=roda meter=7/8 beats=2+2+3
  sanfona : chord . x . x . x x oct=3 vel=0.55 gate=0.6
  baixo   : root x . x . x . . gate=0.6
  play tema tambor
section fim bars=2 chords=final tempo=120>90 fermata=2
  sanfona   : chord hold oct=3 vel=0.4
  clarinete : root hold oct=4 vel=0.5
  baixo     : root hold
arrange intro danca fim
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=fVPLbqMwFN3zFUfqIosOlGeSInkWo27yA1G3F3BSq2BnbBOlEj8z6qIfkh8bYQeSzqMgJPty7j3H9x7f4Ynk-YPQKIMf519tfX43JfqOIKTVqunPH-d3hVYcNf_m4o1P4B1WD2vUSlpqCOl9ep-Bo--wEx1-9hyG73tNgVFyD8u7g2JJGuOVv7GnDobzhj1CK9WxJFoGQhqLuiUtJLd8XoG0ZS3fk1UeYkjulCQASu9JAgeSLIyjtMBRtSwsPKwicVIYn4qMAVD3lhVx7EG5BzWkq_51rDWtxmJxlHrURdSBZMOFVriuPCy7UCZ5UL8o3RjfJZQQEEdsIaa4Vg3Bx_2fAQLbzQabzQbbCbUTklqULvFA1nItUZO0CsbyA0se1lC1ZXmAm0aVKBAixBIFcmQIMSB3-xDJwv1aYcDqDiHShQ-uHHq4ZE5vNJNa3tHXnMkC0VgzWYxFx5J3GLBEhALLceMJ8kvASxuQIkM-QSIMX9YZU1IkGJAhuqQVrow7jAf7Slfl1FVKz9qD62RR4hkRTojwjBNOwc04S_C-bkWDDKvA8NoKJb39UZE2LIefEPPz1X1FVo0-KQLMhiw9CC-qbVzPMhx562wSYPZjOTreOtCooKU3P-KZtiFZk6ddT7TOPh23XLPxylWcrGHuwv2D35_Rf6dPQooCe7KcxdHyb0Wnm8ToFuc0Okf45s5Kx2vudKaTTm_g-ap_f4yx47ojSyy9UYr_9-pPn83N8i6cDnIj_3NLSWuSe34Znu_lTnTBbw&nome=guia-28-receitas-do-mundo-1)


- **O compasso:** o `meter=7/8` vale só na dança; a introdução e o fim ficam no 4/4 do `song`. O `beats=2+2+3` diz onde caem os tempos fortes: no começo de cada grupo, o acorde toca um pouco mais forte, e o `euclid` toca forte ([capítulo 6](06-o-ritmo.md), [capítulo 19](19-as-secoes.md)).
- **A bateria:** a darbuka com o grave (`X`, o dum) no começo do primeiro e do terceiro grupo. O pandeiro espalha três batidas nas sete colcheias (`euclid 3 7`): o euclid fecha o compasso ímpar sozinho ([capítulo 18](18-os-geradores.md#a-bateria-que-se-escreve-sozinha)).
- **O baixo e a sanfona:** o baixo no começo dos grupos (`root x . x . x . .`), a sanfona logo depois (`chord . x . x . x x`): um empurra, o outro responde.
- **Os acordes:** ré menor com o `V` maior. A melodia usa o `7#`, o dó sustenido, a nota que puxa para o ré: é a escala menor harmônica, com o salto largo entre o 6 e o 7# que soa "oriental" ([capítulo 4](04-as-escalas-e-o-tom.md)).
- **O andamento que respira:** o `rubato=0.25` faz a introdução segurar no começo, correr no meio e segurar no fim de cada frase de quatro compassos. O `tempo=120>90` freia o fim, e o `fermata=2` segura o último tempo por mais dois ([capítulo 19](19-as-secoes.md)).
- **Os timbres:** o clarinete ligado (`art=legato`), o órgão no lugar da sanfona, e a darbuka, o tambor do mundo árabe e dos Bálcãs ([capítulo 15](15-o-catalogo-de-timbres.md)).

## O flamenco

O flamenco é a música do sul da Espanha. A **bulería** conta doze tempos, com os fortes no 12, no 3, no 6, no 8 e no 10. As palmas marcam a conta, o cajón dá o grave, e o violão vai e volta numa descida de quatro acordes: a **cadência andaluza**.

```ferret
# Flamenco: a bulería em 12 tempos (as palmas e o cajón), a cadência andaluza e o violão no frígio
song tempo=200 key=E mode=phrygian meter=12/8 seed=4 room=0.9
inst palmas clap reverb=0.3 vol=-8
inst cajon  cajon vol=-4
inst violao nylon vol=-2
inst canto  nylon bright=0.6 pan=0.2 vol=-4
chords andaluza : iv III II I
pattern compas
  palmas : rhythm bulerias
  cajon  : rhythm bulerias
pattern falseta step=1/8 oct=4
  canto : 1 2 3 2 1 2 3 4 5 4 3 2 | 1 . 7, . 6, . 7, . 1 2 1 7, | 6, 7, 1 7, 6, 5, 6, 7, 6, 5, 4, 3, | 2 . 1 - - - 1 . 2 . 3 .
section a bars=4 chords=andaluza
  violao : strum X . . X . . X . X . X . oct=3
  play compas
section b bars=4 chords=andaluza
  violao : strum X . . X . . X . X . X . oct=3 vel=0.6
  play compas falseta
arrange a b loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=rVLLjpwwELzzFSXlkkgsy2tnJkg-JtL8Qa494AU2thvZHiSi_ZvcIu0pn8CPRQasJMo1wmC3q7tcXeYdPivS0rTcgHC7K2nXN4LUKEp4qSd2eE8OEylNDhKMll7Wn-ZDCkJL3frDtCOBTEfq_o22jHlktX5nGMazXd_6kRPHpt_5RJnn-CoX8QmaOymmwS79SAZaemlFUT5e4KTsRA3LrEWefUxG43yU0CqaYOUs7U3kWYWZlXi47CktvbDBMW1AvQNBETHMoiJQxgrjGQdws2M_eJFnJ0xkRJ6VkaQd2Hbud5cNxhnX6xVhJBN5L61By3oilyBKbWCHxQ9693XcoEPiv1AkeSblpCc4LydRPF7ArRf1VhmkNihQokJ5zDWeUG_xKwpkOKfIcErjqtgSzylew-Y53YNTiqf02NjXdYoqJJVbzcP2BLoQV8gSJ1s_sgn_CFknauyOiOhIguhxA-ftXeMLMmR_fOMb2qmCR4qW6Fhkv_0fdsxShVv8-5TobELWkull6AWKeRKU_AI&nome=guia-28-receitas-do-mundo-2)

<!-- figura: grade compassos=1 passo=1/8 insts=palmas,cajon,violao titulo="A bulería: a conta começa no 12 (a 1ª colcheia); os fortes são o 12, o 3, o 6, o 8 e o 10" -->
![A grade da bulería: doze colcheias; as palmas em todas, fortes nas que contam 12, 3, 6, 8 e 10; o cajón e o violão nos tempos fortes](img/28-grade-buleria.svg)

- **O compasso:** o `meter=12/8` com o `tempo=200`: doze colcheias rápidas por compasso. A conta da bulería começa no 12: a primeira colcheia da grade é o 12, a quarta é o 3 ([capítulo 6](06-o-ritmo.md)).
- **A bateria:** o `rhythm bulerias` escreve as palmas, com os acentos, e o cajón, com o grave (`X`) nos tempos fortes ([capítulo 18](18-os-geradores.md#a-bateria-que-se-escreve-sozinha)).
- **O violão:** o `strum` toca o acorde rasgado nos tempos fortes, no ritmo escrito ([capítulo 18](18-os-geradores.md#o-violão-strum)).
- **O modo:** o **frígio** (`mode=phrygian`) é o menor com o segundo grau meio tom abaixo: o fá natural em mi. É ele que dá o som espanhol ([capítulo 4](04-as-escalas-e-o-tom.md)).
- **Os acordes:** a cadência andaluza, `iv III II I`: lá menor, sol, fá e mi maior. Ela desce passo a passo e termina num acorde maior, que soa como uma pergunta e volta ao começo ([capítulo 16](16-os-acordes-no-ferret.md)).
- **A melodia:** a **falseta**, a frase do violão solo, corre nas colcheias pela escala frígia ([capítulo 7](07-a-melodia.md)).

## A música celta

A música da Irlanda e da Escócia é de dança: o **jig**, em 6/8, conta dois tempos de três colcheias. A gaita de foles toca a melodia por cima de um **bordão**, uma nota grave que nunca para, e o bodhrán, o tambor de mão, marca o balanço.

```ferret
# Celta: o jig em 6/8, a gaita de foles com o bordão que não para e o bodhrán
song tempo=160 key=A mode=mixolydian meter=6/8 seed=2 room=1.8
inst gaita   bagpipe vol=-3
inst bordao  bagpipe vol=-12
inst bodhran bodhran vol=-6
inst violao  steel pan=-0.3 vol=-8
chords jig : I I VII I | I IV V I
pattern tema step=1/8 oct=4
  gaita : 1 - 3 5 - 3 | 4 - 3 2 - 7, | 1 - 3 5 - 8 | 7 - 5 4 3 2 | 1 - 3 5 - 3 | 4 - 6 8 - 6 | 5 - 3 2 - 7, | 1 - - 1 - .
pattern bordao step=1/8 oct=3
  bordao : 1 - - - - - | - - - - - - | - - - - - - | - - - - - -
pattern tambor step=1/8
  bodhran : X . x X . x | X . x X x x
section a bars=8 chords=jig
  violao : strum X . x X . x oct=3 vel=0.5
  play tema bordao tambor
arrange a loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=fVHLbtswELzzKwboNZItPxRBAA9FTv4BI9e1tZWZilyWYgwb0M8U_ZT8WCFKduOiKAQMlxzucHb0BS_cRaoheDMt2KJcVE8gtGQioWF8k457HMVCcJDQfPwS_HhnuLHwFAicmOYUPn461YtrEdl60UW5xHe-6q-w0rC25iLdtTHkYDly0OWiQs_c6BWCiNVFXinj-ji_DRyo9cYzztLpbD1xowWSv7hidSObUyB3XxNZTtzZSDc29pG5gyens2W-nq5U6niS0PQpgxo77LDfjTiM9R577JSnGDm4cTYaRbwuFhXkGPVGYbZco0CGNbYJB2zSukKG5ycMn8gKA56RYYtNujD8o7FElXCYTx9ksoT53dUcy4OvtcLtvJ6bpm_4VP9392dosgcJd_kkPEVc4xU5LjMO990FF9XzMRpxIBwo9LrClLJ-M63C7YfU6GN4tw8yyT3O3OllvlWA7-g6BT_PM_lRFAK5lkHoRLwm9Rs&nome=guia-28-receitas-do-mundo-3)

<!-- figura: grade compassos=1 passo=1/8 insts=bodhran,violao titulo="O jig em 6/8: dois tempos de três colcheias" -->
![A grade do jig: seis colcheias; o bodhrán e o violão fortes no 1 e no 4](img/28-grade-jig.svg)

- **O compasso e o andamento:** o `meter=6/8` tem seis colcheias, contadas em dois grupos de três: UM-dois-três, DOIS-dois-três. O `tempo=` conta semínimas: 160 dá uns 107 tempos de três colcheias por minuto, o andamento do jig ([capítulo 6](06-o-ritmo.md)).
- **A bateria:** o bodhrán com o toque aberto (`X`) no começo de cada grupo e o abafado (`x`) no fim.
- **O bordão:** outra gaita de foles, mais baixa, segurando o lá a música inteira. A gaita não respira: o saco de ar segura o som, e o Ferret não avisa do fôlego ([capítulo 15](15-o-catalogo-de-timbres.md)).
- **O modo:** o **mixolídio** (`mode=mixolydian`), maior com o sétimo grau abaixado: o sol natural em lá. É a escala da gaita de foles ([capítulo 4](04-as-escalas-e-o-tom.md)).
- **Os acordes:** o violão de aço (`steel`) dedilha o `I`, o `VII` e o `IV`, sempre embaixo do bordão. Muita música celta nem tem acordes: o bordão basta.

## O maqam

Na música árabe, uma nota pode cair no meio do caminho entre o bemol e o natural: é o **quarto de tom**. Cada **maqam** (o modo árabe) diz onde ficam essas notas. O rast tem a terça e a sétima no meio.

```ferret
# Maqam: o rast, com a terça e a sétima no meio; a segunda parte passa para o bayati. O bordão, a darbuka e o riq
song tempo=96 key=D mode=rast seed=9 room=1.4
chords bordao : I I I I
inst ud      oud pan=-0.2
inst ney     shakuhachi pan=0.2 vol=-2
inst bordao  cello vol=-8
inst darbuka darbuka vol=-5 pan=0.1
inst riq     pandeiro vol=-12 pan=-0.3
pattern maqsum step=1/16
  darbuka : X . x . . . x . X . . . x . . .
  riq     : x . x x x . x x x . x x x . x x
pattern tema1 step=1/8 oct=4
  ney : 5 - 6 5 4 3 2 3 | 4 - - 3 2 - 1 - | 3 4 5 6 7 6 5 4 | 5 - - - - - . .
  ud  : 1 . 1 3 2 . 1 . | 2 . 2 4 3 . 2 . | 3 . 3 5 4 . 3 . | 5 . 4 . 3 . 2 . oct=3
pattern tema2 step=1/8 oct=4
  ney : 4 - 3 - 2 - 3 4 | 5 - 4 3 2 - - - | 2 3 4 3 2 - 1 2 | 1 - - - - - . .
  ud  : 4 . 3 . 2 . 3 . | 5 . 4 . 2 . 1 . | 2 . 4 . 2 . 1 . | 1 . 5, . 1 - - . oct=3
section rast bars=4 chords=bordao
  play maqsum tema1
  bordao : root hold oct=2
section bayati bars=4 chords=bordao mode=bayati
  play maqsum tema2
  bordao : root hold oct=2
arrange rast bayati loop=rast
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=fZPPjpswEMbvPMUn9Rrc5V-6S-VbLz1Uve51AlaCAgyxTbWReJseqj5HXqxiDHQjpWUkPPaMv_kZPB_wjS7UlWBYcn6HijsQvLG3XwQDgrv99k1H6BmdafjzvGSOY18TBrLeYCDnxCcwDnQl3yh8x4FtffvJOxBqsofxPMsxbHOJHPdHeNMNrF_2OJur_oKOa6NnBDhjav0Cy9zpROVRdWJbO9EjRomvwaKmdx5jDXl4rDFQr-MnlYZIb64ScSc6jyeqTo0kPKkUP7jV8ZK2yKIybcsh8hwiK_U6SqxYRJKQY5uLFBmor01jF4EkXVmyaCDvje3R0cWNHZw3g04-JvsIm3CJVyi8QYnN4-s7X0FF2AqVsvYm9nDcCnrTUbLWewZXXucR5LOUKBBjjwI5MqTIMCFHjFhmMRLEmJAhR4E9Pi2Zk-xaLWDNn79EAoVE9irxJ_FSUVfiT-JloqPEn9XUNptzZsLsDj_9F34uqLHAZhtavuDHgp9KZD1QikmO9Qj_PcQ92v2B7lfmd7GTaRAM_M5UvuFeugkHsk7nCDdYh6sWAUNL1_VCyG-K8Pd6W2aPE7e1CKabYOish5KheULCA_n0f_JkLfVHs_JKjZZ5kF6M_gA&nome=guia-28-receitas-do-mundo-4)

<!-- figura: roll compassos=1 insts=ney titulo="O rast no piano roll: a terça (o fá meio sustenido) cai entre duas linhas" -->
![O piano roll do primeiro compasso do ney: as notas que caem entre as teclas do piano ficam entre duas linhas](img/28-roll-rast.svg)

- **O modo:** o `mode=rast` no `song` e o `mode=bayati` na segunda seção. Os graus do pattern caem nas notas certas sem escrita nova: no ré rast, o 3 é o fá meio sustenido, e no piano roll ele fica entre duas linhas. O `--at` escreve essas notas com `½#` e `½b` ([capítulo 4](04-as-escalas-e-o-tom.md), [capítulo 13](13-a-musica.md)).
- **Os acordes:** não há. O maqam é melodia, e o acompanhamento é o **bordão**: o violoncelo segura a nota de casa (`root hold`) ([capítulo 18](18-os-geradores.md#a-fundamental-root)).
- **A bateria:** a darbuka toca o **maqsum**, o ritmo mais comum da música árabe: dum (o `X`, o grave), tek, tek, dum, tek. O riq (aqui, o pandeiro) enche por cima.
- **Os timbres:** o oud (`oud`), o alaúde árabe, sem trastes; o ney, a flauta de bambu, é aqui o `shakuhachi`, a flauta com muito ar ([capítulo 15](15-o-catalogo-de-timbres.md)).
- **Os outros maqams:** `saba` (o triste), `hijaz` (o "som do deserto"), `nahawand` e `kurd`. Troque o `mode=` e ouça a mesma melodia mudar de cor.

## O raga

Na música da Índia, o **raga** é uma escala com regras: as notas que sobem, as que descem e as que mais importam. A música começa solta, sem tambor (o alap), só a melodia sobre um bordão, e depois entra a tabla, num ciclo de tempos (o tala).

```ferret
# Raga: o yaman, a escala da noite. Primeiro o alap, solto, sem tabla; depois o gat, com a tabla no ciclo de 16 tempos
song tempo=76 key=D mode=yaman seed=5 room=2
inst sitar   sitar buzz=0.6 pan=0.15
inst tanpura sitar buzz=0.8 decay=5 bright=0.3 pan=-0.2 vol=-12
inst tabla   tabla vol=-6
pattern bordao step=1/4 oct=3
  tanpura : 5 8 8 1
pattern alap step=1/8 oct=4 bend=0.3
  sitar : 3 - - - 4>5 - - - | 3 - 2 - 1 - - - | 7, - 2 - 3 - 4>3 - | 2 - - - 1 - - .
pattern gat step=1/8 oct=4 bend=0.15
  sitar : 3 4 5 - 6 5 4 3 | 2 - 3 - 1 - - - | 3 4 6 7 8 - 7 6 | 5 - - - 4>3 - - . | 7, 2 3 - 4 3 2 1 | 2 - 7, - 1 - - . | 5 6 7 8 9 8 7 6 | 5 - - 4>3 - - - .
pattern teental step=1/4
  tabla : X X X X | X X X X | x x x x | x X X X
section alap bars=4 rubato=0.3
  play bordao alap
section gat bars=8
  play bordao gat teental
arrange alap gat loop=gat
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=dVHNzpwwDLzzFCP1CnT5XbpVeuoDVD31aiCiqBCjxFt1P-3DVwkBfVup8iGWPZ6Z2B_wnSa6gfGglUwKgnYDLYSRYHgWneObnVc9WwaDFtpSOF6EUzi9Qqhf6DNGvfHswJhIUgy8gvYWDGOYh4UxahQtRK8bu8SxmfZcXVv80g_1FSuPWgUXcFqPqoFlXlWZzMYJ3Cxkgfj297c3dclbbGTUJS-aHSRktrulV1CHUQ_0UA16O08_RV3yKsxll7zEb15UVpTHvLeM-IZWm2wkoq1Bz3YkhhO9qeJjDR5EVQlO0RsadOhQnBN-Wwe-C_gavTajd5AcX7mhQhai_tLE7BlqJTIUZ-WaxlIVoFUolrG9w_JTeSL5j3DRvCjX8JotGtSoImH1ousxLa7okOGKFk80p9_deb67K3dnqFCiiFTBdHGimsj0Cd0L18H0_guitRFazn0nx1lu-BHj-S77E8NnoZY4PcjM8Qo9Wadq2HtPwnH_20KP46oedE747YWB7h-Ub0RfCVlLZtI7vW8szJuaSJK_&nome=guia-28-receitas-do-mundo-5)

- **O modo:** o `mode=yaman` é o raga da noite: a escala maior com a quarta meio tom acima (o sol sustenido em ré). No pattern, o `4` já é o sol sustenido: o modo sobe a nota sozinho. Outros ragas: o `bhairav` (o da manhã) e o `kafi` ([capítulo 4](04-as-escalas-e-o-tom.md)).
- **O bordão:** a tanpura toca sempre as mesmas quatro notas, o 5, o 1 de cima duas vezes e o 1. Aqui é outro `sitar`, mais baixo e com a ponte zumbindo mais (`buzz=0.8`) ([capítulo 15](15-o-catalogo-de-timbres.md)).
- **O alap:** a introdução sem tabla, só a melodia e o bordão, com o `rubato=0.3` soltando o andamento ([capítulo 19](19-as-secoes.md)). A melodia desliza de uma nota à outra: o `4>5` com `bend=0.3` é a curva lenta da corda puxada ([capítulo 17](17-nota-por-nota.md)).
- **A tabla:** o **teental**, o ciclo de 16 tempos, aqui quatro compassos de quatro. Na tabla, o `X` é o bayan, o tambor grave, e o `x`, o dayan, o agudo. No terceiro grupo de quatro tempos, o grave para: é o **khali**, o "vazio", que avisa que o ciclo vai recomeçar.
- **Os acordes:** não há, como no maqam. A seção não tem `chords=`: só o bordão e a melodia.
- **A mistura:** muita sala (`room=2`), e a tanpura bem atrás.

## O gamelão

O gamelão é a orquestra de bronze de Bali e de Java. As notas não são as do piano: o **pelog** tem sete notas por oitava, em distâncias desiguais. A música anda em camadas: uma melodia lenta no meio, a mesma melodia mais rápida e enfeitada em cima, e o gongo, que fecha cada volta.

```ferret
# Gamelão: o pelog, a melodia lenta, a mesma enfeitada em cima e o gongo que fecha cada volta
song tempo=80 key=D tuning=pelog seed=3 room=2.5
inst saron  gamelan vol=-4
inst gangsa gamelan bright=0.7 pan=0.2 vol=-10
inst gongo  gong vol=-6
pattern balungan step=1/4 oct=4
  saron : 3 5 6 5 | 3 2 1 2 | 3 5 6 7 | 6 5 3 2
pattern kotekan step=1/8 oct=5
  gangsa : 3 5 3 5 6 5 6 5 | 3 2 3 2 1 2 1 2 | 3 5 3 5 6 7 6 7 | 6 5 6 5 3 2 3 2
pattern gong step=1/4 oct=3
  gongo : . . . . | . . . . | . . . . | . . . 2
section a bars=4
  play balungan gong
section b bars=8
  play balungan kotekan gong
arrange a b loop=b
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=fZBRasMwEET_dYqB_rapY8dpCOiv0HOsnY1iIu-6llII5DY9Si9WLNsxoVD0IbEzvJnVEz6oZf_zrXsoOvbqnkFo2euhIXiWSOMgtASWIzeRDgRuUTfDBAqn4hSfF8aR6xOhHgxf6iOZoOIQue3U7jKc-WrfES_SiLMpC4H5YAv0qq3NV6VpJEQE6lUANzQjGVD2ZTNKjsQFuktV37hTtNnqDR2JzVb56F5nkz1VS9cobE1HMXIvqMhfxJEgRO7s-nUDraPdGEzxexQosUWJGwrkWCNPr2H2hltSCuR33lkjnxfcLuFKg7nyyJuZC3dmL_w5Y8mZsh7y0k4P3QuDaeE9VtO5_fPKTeA6NiogVNSHtHzn6br8zYC7u6rRtfvjmldPbup7EscDE161s5X5BQ&nome=guia-28-receitas-do-mundo-6)

<!-- figura: roll compassos=1 de=5 insts=saron,gangsa titulo="O gamelão: a melodia lenta embaixo e a mesma, enfeitada, em cima" -->
![O piano roll do gamelão: o saron toca uma nota por tempo, e o gangsa toca as mesmas notas duas vezes mais rápido, uma oitava acima, indo e voltando](img/28-roll-gamelao.svg)

- **A afinação:** o `tuning=pelog` vale a música inteira. Os graus de 1 a 7 caem nas notas do gamelão, e não nas do piano. O `tuning=slendro` tem cinco notas quase iguais: nele, o 6 já é o 1 da oitava de cima ([capítulo 13](13-a-musica.md)).
- **As camadas:** o saron toca a melodia principal (o **balungan**), uma nota por tempo. O gangsa toca as mesmas notas duas vezes mais rápido, uma oitava acima, indo e voltando à nota vizinha: é o enfeite (o **kotekan**) ([capítulo 8](08-o-arranjo-e-a-forma.md)).
- **O gongo:** toca uma vez por volta, no último tempo, e fecha o ciclo. Na música do gamelão, a volta termina no gongo, e não começa nele.
- **Os acordes:** não há. As camadas da mesma melodia fazem a harmonia.
- **Os timbres:** o `gamelan` tem duas barras por nota, um pouco desafinadas entre si, e o som ondula (o ombak). O `gong` é o grave longo, que bate devagar ([capítulo 15](15-o-catalogo-de-timbres.md)).

## O Japão

A música tradicional do Japão usa escalas de cinco notas com meios tons, bem diferentes da pentatônica do blues. Uma delas, a **hirajoshi**, sai da escala menor: são só os graus 1, 2, 3, 5 e 6.

```ferret
# Japão: a escala de cinco notas (os graus 1 2 3 5 6 da menor), o koto, o shakuhachi e o taiko
song tempo=66 key=Am seed=8 room=2.4
inst koto       koto
inst shakuhachi shakuhachi vol=-2
inst taiko      taiko vol=-6
pattern cordas step=1/8 oct=4
  koto : 1 2 3 5 6 5 3 2 | 1 - 5, - 1 - . . | 2 3 5 6 8 6 5 3 | 2 - 1 - 5, - . .
pattern sopro step=1/8 oct=4 bend=0.4
  shakuhachi : 5 - - - 6>5 - 3 - | 2 - - - - - . . | 3 - 5 - 6 - 8 - | 6 - - 5 - - . .
pattern tambor step=1/8
  taiko : X . . . . . . . | X . . x X . . . | X . . . . . . . | X . x x X . . .
section a bars=4
  play cordas tambor
section b bars=4
  play cordas sopro tambor
arrange a b loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=dZDRaoQwEEXf_YoLfWlhtV13FRFS6Gu_oK-jhl1RM5Jkyy74N_2U_lhJoq6UNvOQy8zJvWQe8E7j9xeXIEhTU09oJOpW1QzFlgwe2eCk6WKwR4oDMuRoCINUrJ92YHRs2d3mTN3lTPW5hQTDUttxZFidYOUwsshzdPIm3gYYKRtRQDMPIk2OUauM9TYIx8nQ3Hhu5Cf3Ik4D4WPCsyD9MI9GslZqhZp1QwbGylHsnwtwbcUxChkoN3_KcECKCXvEyHaIvUiQYFqRYsZcJ76DCZI1zvCo-VcaKqka8ZK42M0vSmSIfeWvTh0Qz85LhXTXd_McMQrP5H6aLcwabmmoWK_p0bKSEh_e617T3Lmuk-kf5npnIiNr27ICoSJt_BrHnm7LjkP8SlV_U2FDM0takzpJ54ieeRQU_QA&nome=guia-28-receitas-do-mundo-7)

- **A escala:** a hirajoshi, com os graus `1 2 3 5 6` de lá menor: lá, si, dó, mi e fá. Os dois meios tons (si-dó e mi-fá) dão a cor ([capítulo 4](04-as-escalas-e-o-tom.md)).
- **Os timbres:** o koto (`koto`), a harpa deitada, tocado com a unha; o shakuhachi (`shakuhachi`), a flauta de bambu, com muito ar (para o sopro que estoura, `muraiki=0.7`); e o taiko (`taiko`), o tambor grande: o `X` é o centro da pele, o `x` é o aro ([capítulo 15](15-o-catalogo-de-timbres.md)).
- **A melodia:** lenta, com espaço. O `6>5` com `bend=0.4` faz a flauta deslizar devagar para baixo, como o sopro que muda ([capítulo 17](17-nota-por-nota.md)).
- **Os acordes:** não há. O koto toca a escala em arpejo, e as notas se misturam na sala.

O **festival** (o matsuri) é o contrário: rápido, na rua. A flauta canta por cima, o shamisen corre, o tambor pequeno e o sininho não param, e alguém grita.

```ferret
# Festival japonês: a flauta de bambu, o shamisen, o taiko, o tambor pequeno, o sininho e o grito
song tempo=132 key=Am seed=21 room=1 swing=0.56 target=-18
inst flauta   shinobue vol=1 role=lead
inst shamisen shamisen vol=-5
inst taiko    taiko vol=-4
inst shime    shime vol=-10
inst sininho  kane vol=-16
inst grito    kakegoe vol=-5
pattern canto step=1/8 oct=5
  flauta : 1 - 2 3 5 - 3 2 | 3 - 2 1 2 - . . | 5 - 6>5 3 5 - 3 2 | 1 - 2 3 1 - . .
pattern corda step=1/8 oct=3
  shamisen : 1 1 5 1 3 . 2 . | 1 1 5 1 2 . 1 . | 5 5 3 5 6 . 5 . | 3 3 2 1 1 . . .
pattern rua step=1/16
  taiko   : X . . . . . x . X . X . . . x .
  shime   : X . x x X . x x X . x x X x x x
  sininho : X . x x X . x x X . x x X . x x
pattern grita step=1/8
  grito : . . . . . . . . | . . . . . . X . | . . . . . . . . | . . . . . x . x
section entrada bars=2
  play rua
section festa bars=8
  play rua canto corda grita
arrange entrada festa loop=festa
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=fVLbjpswEH33Vxypr4WuoURRJK_Ul35DXifJLHEBm9pml5X2i_Y3-mOVbSDZtqqQYGbOmTlz4RO-sw_6mXr8oNGaX-_-AMJTT1MgXBgnGk7TZ1j4Kw3as4l2IN3ZbAwn6zDyz4lNinhttLlaMCxap4MV3poWgYfRKllX6PhVfRvgmS-qknDWDkrCv2jTqoey2SGQazmoQu6FNj6svQD-qo09TYxn26uY2bPqmS6ZtvZ3MyKtaDKaOgawGAn6uibqgZHrD7l4IR8WbJkGHZkV2mUoDRfTOuq4tbzKjRQCO4MzmWDhA49KftnDnoNqBNZpDpAoUKFGgwI1KryhThGJCgVKlHhL2O6x-cBa82Rm3fSsu9BHvVrgto2oKNFAokaJKtVfI9GTi2JW26FEkyJ10pUJv9dz06YmdwLbhg84ZmZ6ZpTJP958gW3lmTtj_sc3vufIXU7wP276bp3Fy9w2IbCc6nDXVrks-N47_hX5kxOHmYXnc9DWgE1wdCGcyHlVCWDs6TWuZWM8sQ8Lvr_Dl18jHyw1K8g5Mi1vNXNmb-2okil-Aw&nome=guia-28-receitas-do-mundo-8)

- **Os timbres:** o shinobue (`shinobue`), a flauta dos festivais; o `shamisen`; o shime (`shime`) e o kane (`kane`), que marcam as semicolcheias bem baixinho; e o `kakegoe`, o grito: o `X` é o "iyo", e o `x`, o "ho".
- **O balanço:** `swing=0.56` atrasa um pouco a segunda nota de cada par ([capítulo 17](17-nota-por-nota.md)).

O **teatro nô** é quase silêncio: um grito, um tambor, e a flauta que sopra de repente. Serve para um fantasma, um templo, a hora antes da luta.

```ferret
# Teatro nô: o grito, o tambor de ombro, a flauta que sobe até a nota, os blocos de madeira e a tigela do templo
song tempo=54 key=Dm mode=phrygian seed=33 room=2.8 target=-22
inst flauta nohkan vol=-3
inst tambor tsuzumi
inst grito  kakegoe tune=165 vol=-5
inst blocos hyoshigi vol=-8
inst templo rin vol=2
pattern cena step=1/8
  grito  : X . . . . . x . | . . X . . . . . | . . . . x . . . | X . . . . . . .
  tambor : . . . X . . . x | . . . . . X . . | . . . . . X . . | . . . X . . . .
  blocos : . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . x x X .
pattern vento step=1/8 oct=5
  flauta : . . . . . . . . | . . . . . . . . | 5 - 6>5 - - . . . | 2 - - 1 - - . .
pattern sino step=1/4 oct=4
  templo : 1 - - - | . . . . | . . . . | . . . .
section cena bars=4
  play cena vento sino
arrange cena cena
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jVHLittAELzrKwpytRQsW4sxTE75hBx8bVkdebA0rcy0FnvxD-09f7A_FqSRhNYEEgaGnuqpqn58wQ8m9QL38fsIQe2tygYCpbYUj4ohbellA8LPhnol_OoZQUoG6cc7CE6UNpCAspGzhIHSUsXWExgEtTU3hEqg3HaNJEFcPcZiij2ufDffW7RSseku_l5bcgjMldnt4EVak2cHKPma1aR5nlgXdC7FyeVKDq_SmHQXM1PdGvq3vrURG5sCrnTlWhjaOzbblyLyivhnKv5yl3CxtY25w6Q5Fg5vo1WedKTK3uHMjhCUO7P9ekgwGx1xQracGzI8xmiNPj7lI7LOZ8gSzN0cJ-i0UB6rj6cnwWfktBKc2jx-dnqi_xu54TbILoN4ZaeyTAJyVlMkmNf0f24FUrx8G-50wfLxtZ2xxS9Yt9jtR7v9MK24p-NESFc2f4mSwGe1Mm2xJB9Gka6he4SmpqyThLwnV3PEhyv5Aw&nome=guia-28-receitas-do-mundo-9)

- **Os timbres:** o tsuzumi (`tsuzumi`), em que o `X` sobe depois do toque; o nohkan (`nohkan`), que entra por baixo da nota; o hyoshigi (`hyoshigi`), os blocos que avisam que a cena muda; e o rin (`rin`), a tigela do templo.
- **O espaço:** a maior parte é pausa. O silêncio entre o grito e o tambor é a música.

## O coro

O "aah" da trilha épica é um coro que canta uma vogal, sem palavras. A vogal é a forma da boca: cada uma deixa passar umas notas e segura outras. Numa seção, a vogal pode andar: o coro abre e fecha a boca.

```ferret
# Coro: o coro sem letra da trilha épica. A vogal anda (vowel=o>a), dez cantores, um solista e o tímpano
song tempo=70 key=Dm seed=12 room=2.4
chords a : i VI III VII
chords b : iv i VI V
inst altas  vox players=10 vowel=a pan=0.25
inst baixos vox players=8 vowel=o vol=-3 pan=-0.25
inst solo   vox players=1 vowel=a vibrato=0.35 vol=-2
inst cordas pad attack=1.2 vol=-12
inst tambor timpani vol=-6
pattern tema step=1/4 oct=4
  solo : 5 - - 6 | 5 - 3 - | 4 - - 3 | 2 - - - vel=0.6..0.8
pattern rufo step=1/8
  tambor : 1 . . . . . 1 1 | 1 . . . . . . . oct=2
section a bars=4 chords=a
  altas  : chord 1/1 oct=3 gate=1 vowel=o>a vel=0.5..0.7
  baixos : root 1/1 oct=3 gate=1
  cordas : chord 1/1 oct=5 gate=1
section b bars=4 chords=b
  play tema rufo
  altas  : chord 1/2 oct=3 gate=1 vowel=a>e vel=0.6..0.8
  baixos : root 1/2 oct=3 gate=1 vowel=o>a
  cordas : chord 1/1 oct=5 gate=1
section fim bars=2 chords=a fermata=2
  altas  : chord 1/1 oct=3 gate=1 vowel=a>u
  baixos : root 1/1 oct=3 gate=1 vowel=o>u
  tambor : root 1/1 oct=3
arrange a b fim
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=lZJNbtswFIT3PMUA3bRApEj0TwwBNFCkG13A-yeJdohIegJJK0nhC3XRU-RihURLrZ0UaaEN8Tjz8HFGn3DPljMwSrYMpxvU2ltCRfDW1A-E1x-dKSnGV_R8oBrUVoTPPT_pWvGWvtyg0t9RUuvZaneDYwPHtXGeoMHwrz-bjloWjtsDvG46VncJHvWL-tbAaV2pVMIyN0rGS1E-sK0cCBkMdjnyPMcuz6d5Mcz7cLUTpnUeVHtyQM_P6Gp60dapNEHgI3TUqiSWq6AtyDyzu9BuzlJGz7WKFqMj-m1xXDOu1s_be1NY8qySeLEKfhlcJduKHDqqQN5T-ajSWAZFepZ4agq28GaIx4S7tejIe23bISiC87pT6e0SXHq1FAgwGVaIEGGN03haIMIJy3G2wAlyPEXoda2SeB3HSbyZ99rjnqe9G4GJIkOKeP5SpDhdTIZvgJDC6dIbbkEoyDq1RGhGkcBURRZmSG_T0bTAgbyeY-MtndlWA9udwNRLNvwH_o1PYMrzevNqUkxUxRVVITDWFvIcHv8epnwPk7b6MsK3mPIvz_sP4L1pArKcg8Re24Y8KfnPkdL2-GGKM97xz9ovpYKspfagh3YHNPEL&nome=guia-28-receitas-do-mundo-10)

- **Os timbres:** o `vox` é o coro sem letra. O `players=10` são dez cantores, cada um um fio desafinado e com o seu vibrato: o coro soa largo. O solista é `players=1` ([capítulo 15](15-o-catalogo-de-timbres.md)).
- **A vogal:** o `vowel=o>a` começa de boca fechada (o "ooh") e abre (o "aah"); no fim, `vowel=a>u` fecha de novo ([capítulo 19](19-as-secoes.md)).
- **Os acordes:** em ré menor, grandes e lentos, um por compasso: `i VI III VII` é o caminho da trilha épica ([capítulo 5](05-os-acordes.md#as-progressões)). O `gate=1` liga um acorde no outro: sem ele, o coro respiraria em cada troca.
- **O arranjo:** as vozes de cima (`altas`) e as de baixo (`baixos`) separadas, como num coro de verdade; as cordas (`pad`) bem atrás, uma oitava acima, só para dar brilho ([capítulo 8](08-o-arranjo-e-a-forma.md)).
- **O fim:** o `fermata=2` segura o último acorde, e o tímpano fecha.
- **Com letra:** o `vox` não canta palavras. Para o coro de verdade, use os Muse Sounds do MuseScore: `midi=choir voice=women sound=musescore`. O `exemplos/coral.ferret` faz isso ([capítulo 24](24-para-fora.md)).

## A orquestra

A orquestra são quatro famílias: as cordas, as madeiras, os metais e a percussão. Cada uma tem a sua faixa, e a força do músico muda o som: o `pp` é escuro, o `ff` brilha. Esta é a abertura de um castelo, em ré menor.

```ferret
# Orquestra: a abertura de um castelo. As cordas crescem, o tema pica, a ponte é forte e o fim some
song tempo=76 key=Dm seed=4 target=-16 room=3.2
inst violinos violins
inst violas   violas
inst celos    cellos
inst baixos   basses
inst trompas  horns   art=legato
inst flauta   flute   art=legato
inst celesta  celesta dyn=p vol=-5
chords escuro : i VI III VII
chords luz    : iv i V V
pattern tema step=1/8 oct=5
  flauta : 1 - - 2 3 - 5 - | 6 - 5 - 4 - 3 . | 2 - - 3 4 - 6 - | 5 - - - - - - -
section abertura bars=4 chords=escuro
  celos    : root hold oct=3 dyn=pp>f
  violinos : chord hold oct=4 dyn=pp>mf
  celesta  : arp up 1/8 oct=6 vel=0.3..0.45
section tema bars=4 chords=escuro
  celos    : root 1/2 oct=3 dyn=mf
  baixos   : root 1/2 dyn=mf
  violinos : chord 1/8 oct=4 art=staccato dyn=mp
  violas   : arp up 1/8 oct=4 art=pizz dyn=mp
  trompas  : chord hold dyn=p
  play tema
section ponte bars=4 chords=luz
  celos    : root 1/4 oct=3 dyn=f
  baixos   : root 1/4 dyn=f
  violinos : chord 1/4 oct=4 art=marcato dyn=f
  trompas  : chord 1/2 dyn=f
  celesta  : arp updown 1/8 oct=6 vel=0.35..0.5 dyn=mf
section fim bars=2 chords=escuro
  celos    : root hold oct=3 dyn=mf>ppp
  violinos : chord hold oct=4 dyn=mf>ppp
arrange abertura tema ponte fim
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=lVRBjptAELzzipJyXdi1DU6ENCtFysWn3HxvD40XZaAnM4MTW_uhvCMfixgMeLU-bMSlVV0DVdXNfMJ397NnHxyVINCBXegdoWL0LTT5wEYyfPXQ4iry0I695vYBgsAtwTaaHkCw0gXG3z-oxQUGQ1A3Lby0nHjpjgPbivq8xQ8-q28tPHOlcgRyRw4qXW3hRFq1ydZJ0_mAUyOm6cRfC7-g5IFrMYKajQzYUBi5ggdqfkf0QN7zFQxOWjucfxHXDU1yQRk-UpCRUBvqAwGoTR_4DkGzYT8wpqI6d8riJEalRaJfxFUe7HXvBCUa7HfY7XbY73ZT0_SXQWuJ5jT0sU8shcCuGwP1ga1aPX6B6KCKBJOkEiukSLHGBikKpHjF9lrlSLFBhlesI2cTkW3kFBGZn8SzDo10y6gP5LzKMapTo_QES6jlMJiAFzFV1LQZLdvnOsEypXJ8wULLJ1pbJ0taKEHOoreYLG5xYqOesk2WPWV5MeuLYXxQ2-pxfSMtfnAe_w1lbr5TPYnJ47x9IK0pyHjAJljW7p388YRtLpeFPW_Zm1BiHAlgDZ2ju9nq-O-89Wr6y12j-Y3R-z7zuXfHZn4juiU3u6zvyZ4yuzvASn5174dYDFMspqQng8NNEO2t_3fN2vrZWvuBRbsSyTnqjrxs93hJxYDrpk3-AQ&nome=guia-28-receitas-do-mundo-11)

<!-- figura: roll compassos=4 de=5 insts=baixos,celos,violas,violinos,trompas,flauta titulo="O tema: cada família na sua altura" -->
![O piano roll do tema: os contrabaixos e os celos embaixo, as trompas e as violas no meio, os violinos picados e a flauta em cima](img/28-roll-orquestra.svg)

- **Os timbres:** os naipes de cordas (`violins`, `violas`, `cellos`, `basses`: o plural é o naipe, com vários músicos), as trompas (`horns`), a flauta (`flute`) e a celesta. Cada nome traz o instrumento inteiro: o som, o lugar no palco e a faixa, que o `--check` confere ([capítulo 20](20-a-orquestra.md)).
- **A força:** o `dyn=pp>f` faz os celos crescerem do pianíssimo ao forte na abertura; o `dyn=mf>ppp` faz o fim sumir. Nas cordas e nos sopros, a força muda o som, e não só o volume ([capítulo 20](20-a-orquestra.md)).
- **Os jeitos de tocar:** o `staccato` pica os violinos no tema, o `pizz` belisca as violas, o `marcato` acentua a ponte, e o `legato` liga a flauta e as trompas ([capítulo 20](20-a-orquestra.md)).
- **O arranjo:** cada família numa altura, sem se cobrir: os contrabaixos e os celos no grave, as violas e as trompas no meio, os violinos e a flauta em cima, e a celesta brilhando acima de todos ([capítulo 8](08-o-arranjo-e-a-forma.md)).
- **Os acordes:** ré menor, com o `V` maior na ponte (`chords luz`), que pede a volta para casa.
- **A mistura:** uma sala grande (`room=3.2`), a de uma sala de concerto, e o volume final mais baixo (`target=-16`) ([capítulo 10](10-a-mistura.md)).
- **Por regra:** o `group` reparte o acorde entre as cordas, cada uma com a sua nota, e o `with=` dobra a melodia em outro instrumento. A partitura (`-o castelo.musicxml`) leva tudo para o MuseScore ([capítulo 20](20-a-orquestra.md), [capítulo 24](24-para-fora.md)).

## O piano

O piano solo da música romântica: a mão esquerda arpeja os acordes com o pedal, a direita canta o tema, e o andamento respira, como um pianista tocando sozinho.

```ferret
# Piano: a mão esquerda no arpejo com o pedal, a direita canta o tema, e o andamento respira
song tempo=76 key=Eb seed=5 rubato=0.15 room=1.6
chords a : I vi IV V
chords b : ii V I vi
chords fim : IV V I I
inst esquerda piano pedal=1 vol=-4 pan=-0.15
inst direita  piano pedal=0.5 pan=0.15
pattern tema1 step=1/8 oct=5
  direita : 5 - - 3 2 - 1 - | 6, - - 1 3 - - - | 4 - - 3 2 - 1 2 | 7, - - - 5, - - - vel=0.5..0.75
pattern tema2 step=1/8 oct=5
  direita : 4 - 3 - 2 - 6, - | 5, - - 7, 2 - 5 - | 3 - - 2 3 4 5 6 | 8 - - - 6 - - - vel=0.55..0.85
pattern final step=1/8 oct=5
  direita : 6 - 5 - 4 - 3 - | 2 - - - 7, - - - | 1 - - - - - - - | - - - - - - - - vel=0.4..0.6
section a bars=4 chords=a
  esquerda : arp up 1/8 oct=3 vel=0.35..0.5
  play tema1
section b bars=4 chords=b
  esquerda : arp up 1/8 oct=3 vel=0.4..0.55
  play tema2
section fim bars=4 chords=fim fermata=4
  esquerda : arp up 1/8 oct=3 vel=0.3..0.45
  play final
arrange a b a fim
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jZI9buMwFIR7nWKAbUWt9WtDAMsU7lK5f5LoLLMWySVpAwF0mz3KXmxB6sdQiiBQIWI4mG8eyR94laR0C8L476-GcH_uwg4EpUHWiHeNXo_QMGKgWwrCIK2QntCT8gQNL0ZKIaBBaqBRKK9hhTPSUuK0egsGo_mxwW_xwV86OCEGXsPeO_KaH7K8htV65HnWJP0vbQcHQoszHhLnCy6r2KGFlLjEnVW8yjF4L1E-J1I5_5zBhNHm5jzHQ984q2BIcRaos3kdZ2c-ZHX0RZsh74VVcdAczgvD858n6N7zOsEW0KIGA0OJAgw5GCY0aZRylPEfpGpnKjDhmC6b9bp4iFghyw7Zcc8vvuJXMZjF6Eie1shjGsU6anOXAiUq1Ggw4bRwmz0_Fjg9C1ylottXBZqFsRaZInUpsB5AvqzYprBP34yvAr1JnOi91AqEjqzjFeaL55TgedFteKu4G6y9yiWkjDOEluZGH_MVbpHdp8juW5GxV72LLLbI8Bz3oUG5CjuSJ159r3MAVBsgnnpC1pJ6E-EYQAGT_Ac&nome=guia-28-receitas-do-mundo-12)

- **O timbre:** o `piano` é a corda dura batida pelo martelo: a nota forte acende os agudos ([capítulo 15](15-o-catalogo-de-timbres.md)).
- **O pedal:** o `pedal=1` na mão esquerda deixa as notas do arpejo soarem juntas, como o pianista que segura o pedal. A direita tem o meio pedal (`pedal=0.5`): a nota segura um pouco, sem embolar o tema.
- **A força:** cada nota com uma força sorteada (`vel=0.5..0.75`), e o tema da segunda parte mais forte: a música tem um caminho, do calmo ao mais intenso e de volta ([capítulo 7](07-a-melodia.md)).
- **O andamento que respira:** o `rubato=0.15` no `song` faz cada frase de quatro compassos segurar no começo e no fim e correr no meio. A `fermata=4` segura o último tempo ([capítulo 19](19-as-secoes.md)).
- **A forma:** `a b a fim`, a forma de canção: o tema, o contraste, o tema de novo e o fim ([capítulo 8](08-o-arranjo-e-a-forma.md)).
- **Os acordes:** o `I vi IV V` e o `ii V I vi`, as progressões de sempre, em mi bemol ([capítulo 5](05-os-acordes.md#as-progressões)).

## Em resumo

| estilo | o compasso | a escala | os acordes | o som |
|---|---|---|---|---|
| Bálcãs | `meter=7/8 beats=2+2+3` | a menor harmônica (o `7#`) | `i iv V` | o clarinete, a darbuka, o `rubato=` e a `fermata=` |
| flamenco | `meter=12/8`, a bulería | `mode=phrygian` | `iv III II I`, a cadência andaluza | o `rhythm bulerias`, o violão no `strum` |
| celta | `meter=6/8`, o jig | `mode=mixolydian` | poucos, ou só o bordão | a gaita de foles, o bodhrán |
| maqam | 4/4 | `mode=rast`, `bayati`… | nenhum: o bordão | o oud, a darbuka no maqsum |
| raga | o tala (o teental, 16 tempos) | `mode=yaman`, `bhairav`, `kafi` | nenhum: a tanpura | o sitar, a tabla, o alap com `rubato=` |
| gamelão | 4/4, o ciclo fecha no gongo | `tuning=pelog` ou `slendro` | nenhum: as camadas | o `gamelan`, o `gong` |
| Japão | 4/4, lento | a hirajoshi (`1 2 3 5 6` da menor) | nenhum | o koto, o shakuhachi, o taiko; no festival, o shinobue, o shamisen e o shime; no teatro, o nohkan e o tsuzumi |
| coro | 4/4, lento | menor | `i VI III VII` | o `vox` com `vowel=o>a` |
| orquestra | 4/4 | menor | `i VI III VII`, `iv i V` | os naipes, `dyn=`, `art=` |
| piano | 4/4, com `rubato=` | maior | `I vi IV V`, `ii V I vi` | o `piano` com `pedal=` |

## Para experimentar

1. Na dança dos Bálcãs, troque o `beats=2+2+3` por `beats=3+2+2`. O mesmo 7/8 fica com outro balanço.
2. No maqam, troque o `mode=rast` por `mode=hijaz`, e depois por `mode=saba`.
3. No gamelão, troque o `tuning=pelog` por `tuning=slendro`. A mesma melodia muda de cor; os graus maiores que 5 passam para a oitava de cima.
4. No raga, troque o `mode=yaman` por `mode=bhairav`, o raga da manhã.
5. No coro, troque o `vowel=o>a` por `vowel=u>i`.
6. Na orquestra, troque o `art=staccato` dos violinos por `art=tremolo`.

**Fim do guia.** Daqui em diante, a [referência](referencia.md) tem tudo o que o Ferret entende, e o [capítulo 23](23-a-conversa-no-arquivo.md) mostra como fazer uma música junto com o Claude.
