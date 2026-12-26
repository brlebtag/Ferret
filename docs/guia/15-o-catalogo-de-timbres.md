# 15. O catálogo de timbres

> **Parte 2 · O Ferret, tudo o que ele faz.** Este capítulo usa o que [9. Os instrumentos e o timbre](09-os-instrumentos-e-o-timbre.md) ensina (os harmônicos, o envelope, o filtro) e a linha `inst` do [capítulo 14](14-os-instrumentos-no-ferret.md). Ele vem antes do capítulo 16 (*Os acordes no Ferret*). Não precisa ler na ordem: procure a família que você quer e pule para ela.

O Ferret tem 94 timbres. Nenhum é uma gravação: cada um é uma conta, feita nota a nota, que imita o jeito como o instrumento de verdade faz o som (a corda, o tubo, a pele, a barra de metal). Este capítulo é o catálogo deles, família por família. Se você esquecer um nome, escreva um errado: `inst t xyz` dá um erro com a lista inteira.

Para cada timbre, você encontra o que ele é, as opções dele (as que só ele, ou só a família dele, entende), com o valor de partida, e a **faixa** em que ele soa bem: uma nota fora dela dá um aviso no `--check`. E um exemplo que toca: em muitos, vários timbres da família tocam a mesma frase, uma seção cada, para você comparar.

As opções que valem para **todos** os timbres (o `vol=`, o `pan=`, a sala do `reverb=`, a mesa de efeitos, o balanço) estão no [capítulo 14](14-os-instrumentos-no-ferret.md). A força do músico (`dyn=`) e os jeitos de tocar (`art=`) estão no [capítulo 20](20-a-orquestra.md). Aqui ficam só as do timbre.

## Os sintetizadores

O **sintetizador** faz o som do zero, com ondas simples: a serra, a quadrada, a senoide. Não imita um instrumento de verdade; é o som da música eletrônica, do videogame e da trilha moderna.

### Os quatro de sempre: `pluck`, `bell`, `pad` e `bass`

São os timbres mais simples do Ferret, e os que mais aparecem nos exemplos.

| timbre | o que é | faixa | opções (padrão) |
|---|---|---|---|
| `pluck` | a corda beliscada simples: harpa, violão, pizzicato | C2 a C7 | `decay=2`, `bright=0.5` |
| `bell` | a caixinha de música, o sino pequeno | G3 a C8 | `decay=2`, `bright=0.5` |
| `pad` | o tapete: várias vozes um pouco desafinadas, que entram e saem devagar | C2 a C7 | `voices=5`, `detune=12`, `attack=0.6`, `release=1.2`, `cut=1800`, `res=0.1`, `width=0.8` |
| `bass` | o baixo de sintetizador: a serra, uma oitava abaixo, e o filtro que fecha logo depois do ataque | C1 a C4 | `cut=420`, `res=0.2`, `env=2.5`, `attack=0.004`, `release=0.12`, `sub=0.5`, `drive=1.6` |

O que cada opção faz:

- **`decay=`** (no `pluck` e no `bell`): quantos segundos a nota leva para sumir. No `pluck`, medido no lá 220; no `bell`, no lá 440. As notas agudas somem antes, como numa corda de verdade.
- **`bright=`**: o brilho, de 0 (abafado) a 1 (brilhante).
- **`voices=`**, **`detune=`** e **`width=`** (no `pad`): quantas vozes tocam a mesma nota, o quanto elas se desafinam umas das outras (em centésimos de semitom) e o quanto se abrem no estéreo (de 0, todas no meio, a 1). Mais vozes e mais desafinação deixam o tapete mais largo e mais "ondulado".
- **`attack=`** e **`release=`**: os segundos para a nota entrar e para ela sair depois de soltar. O `pad` entra em 0,6 s: ele nunca bate, ele surge.
- **`cut=`** e **`res=`** (no `pad` e no `bass`): o **filtro**, do capítulo 9. O `cut=` é a frequência de corte, em Hz: menos é mais escuro. O `res=` (de 0 a 1) faz o filtro "cantar" em volta do corte.
- **`env=`** (no `bass`): o quanto o filtro abre no ataque e fecha logo depois. É o "uóm" do baixo de sintetizador.
- **`sub=`** (no `bass`): o volume da oitava de baixo, de 0 a 1. Mais `sub=` é mais peso no grave.
- **`drive=`** (no `bass`): a saturação, que esquenta e suja. O `bass` já vem com `1.6`.

Ouça a mesma frase no `pluck` e no `bell`, e depois com outras opções. Repare na seção `b`: uma linha só com as opções (`corda : decay=0.4 bright=0.9`) muda o timbre só ali.

```ferret
# pluck e bell: a mesma frase na corda e no sino, e depois a corda seca e brilhante e o sino longo
song tempo=100 key=C
inst corda pluck
inst sino  bell vol=-3
chords c : I IV
pattern p step=1/8 oct=4
  corda : 1 3 5 8 5 3 1 . | 4 6 8 6 4 . . .
pattern s step=1/8 oct=5
  sino : 1 3 5 8 5 3 1 . | 4 6 8 6 4 . . .
section a bars=2 chords=c
  play p
section b bars=2 chords=c
  corda : decay=0.4 bright=0.9
  play p
section c bars=2 chords=c
  play s
section d bars=2 chords=c
  sino : decay=5 bright=0.2
  play s
arrange a b c d
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jZDLasMwEEX3-ooD3baundghDWjVVX6ge1meOiaOJCS1EOjHF8d5UJpCmZ3m3MfogTB-2D1CK-O4wXCQdDC8R5MEZ7A-dgbBedLg_CNCJ8EPicsuiZ2ANg7jzrgsCDPL6F3vVfKuJ8sheF2VJXs56lc1uJTP-lOB-eGkOjXh04_6aanszscuYdmwZfumgslZoiOQsgRdPa_xNutacXbbULGkYU3DkoqCL2pWrFlRU0xzNUk_TRrF3OA_HklsHrzD0JqY9IK5qbYKwmiOhCvS3kEuZTux5qjLop7-r99lXRYvvx3sXyHpinR3kPMxc0ZzS1jc5CZG43qZzsDSqW8&nome=guia-15-o-catalogo-de-timbres-1)

Na seção `b`, cada nota da corda some antes da próxima: o som fica seco, picado. Na seção `d`, o sino escurece e as notas se misturam umas nas outras, porque cada uma soa cinco segundos.

O `pad` e o `bass` são a dupla do fundo: o tapete segurado e o grave que marca.

```ferret
# pad e bass: o tapete que surge e o baixo que faz "uóm". Na seção b, o filtro dos dois abre
song tempo=90 key=Am
inst tapete pad vol=-6
inst baixo  bass
chords c : i VI III VII
section a bars=4 chords=c
  tapete : chord hold
  baixo  : root 1/8 gate=0.5
section b bars=4 chords=c
  tapete : chord hold cut=4000 voices=8 detune=25 width=1
  baixo  : root 1/8 gate=0.5 cut=1200 env=4 res=0.5 sub=0.2
arrange a b
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jY89TsNAEEb7PcWn0EJYWw4KlragdEOZfn8mziqJJ-zsmp_rUHAAjpCLodgKJaJ9Gr33zQ1ONoDgrEgLRrYnyoSXQpCSegKB4Wx844lt7QcW5fx9XCzxbCF0_jp_MtwtGNt4yIkRWBA4CqxLpISHHpmOJzaPGnt6N09HFQfJ19IlP_LB3D3MeG5Ne5TfcQoCjxYRmw5d12HTdUrI58gDLJxNYhrMh8YrXLXtzLDjQ1C4Wlsk5ozqfo3eZjJ6ufqVuf_J4Es2jdYaI0dPYtYIlMtApl7hNYa8M9WfwUlQ1VqDhtE0SCQTluKMXtbKpmSHni7PqR8&nome=guia-15-o-catalogo-de-timbres-2)

Na seção `b`, o tapete fica mais claro (o `cut=4000`) e mais largo (oito vozes, mais desafinadas, abertas no estéreo). O baixo ganha um ataque mais aberto e mais cantado, e perde um pouco do grave (o `sub=0.2`).

### A máquina: `synth`

O `synth` é o sintetizador que se ajusta todo. Quase todos os outros sintetizadores do Ferret são ele, com as opções já escolhidas. A faixa dele é uma das maiores: de C1 a C8.

| opção | padrão | o que faz |
|---|---|---|
| `wave=` | `saw` | a onda: `saw` (a serra), `square` (a quadrada), `triangle` (a triangular), `sine` (a senoide) ou `noise` (o ruído). Duas juntas com `+`: `wave=saw+square` |
| `duty=` | `0.5` | a largura da onda quadrada: `0.5` é a cheia; `0.25` e `0.12` soam mais finas, como no videogame antigo |
| `voices=` `detune=` `width=` | `1`, `10`, `0.5` | várias vozes um pouco desafinadas, abertas no estéreo, como no `pad` |
| `attack=` `decay=` `sustain=` `release=` | `0.005`, `0.4`, `0.7`, `0.15` | o envelope (abaixo) |
| `cut=` `res=` `env=` | `12000`, `0.1`, `0` | o filtro, como no `bass` |
| `glide=` | `0` | segundos: a nota escorrega da nota de antes do mesmo instrumento. `glide=0.06` é um escorregão curto |
| `vibrato=` | `0` | semitons: a nota balança 5,5 vezes por segundo, entrando aos poucos. `0.15` é discreto; `0.5`, largo |

**A onda** é a escolha mais importante. Cada uma tem os seus harmônicos (o capítulo 9 explica o que eles são):

<!-- figura: onda timbres="synth wave=sine|synth wave=triangle|synth wave=square|synth wave=square duty=0.12|synth wave=saw" titulos="sine: a senoide|triangle: a triangular|square: a quadrada|square duty=0.12: a quadrada fina|saw: a serra" nota=A3 titulo="As ondas do synth: a forma e os harmônicos" -->
![As cinco ondas do synth: a senoide só tem o primeiro harmônico; a triangular e a quadrada, os ímpares; a quadrada fina e a serra, todos](img/15-ondas-synth.svg)

- a **senoide** tem um harmônico só: é o som mais puro, quase um assobio;
- a **triangular** e a **quadrada** têm só os harmônicos ímpares (1, 3, 5, 7…). Na triangular, eles caem rápido: o som é macio. Na quadrada, caem devagar: o som é oco e forte;
- a **quadrada fina** (`duty=0.12`) ganha os pares de volta, e fica fina e nasal;
- a **serra** tem todos, caindo aos poucos: é o som mais cheio, o ponto de partida de quase todo sintetizador.

O **ruído** (`wave=noise`) não tem harmônicos: é um chiado. A nota muda a cor dele: mais aguda é mais chiada.

**O envelope** é o desenho do volume de cada nota, em quatro partes: a nota entra em `attack=` segundos, cai até o `sustain=` (de 0 a 1, a altura em que ela fica) em `decay=` segundos, e sai em `release=` segundos depois de soltar. O `decay=` é o tempo de cair 60 dB: com `sustain=0`, a nota some nele, como uma corda.

<!-- figura: envelope timbres="synth|synth attack=1|synth decay=1.5 sustain=0|synth attack=0.3 decay=1 sustain=0.4" titulos="o de partida|attack=1|decay=1.5 sustain=0|attack=0.3 decay=1 sustain=0.4" nota=A3 segundos=4 titulo="O envelope do synth: uma nota segurada 4 segundos, com quatro jeitos de entrar e de cair" -->
![Quatro envelopes: o de partida, o que entra devagar, o que cai como corda e o que cai até a metade](img/15-envelope-synth.svg)

A nota da figura fica segurada os 4 segundos. A de partida entra de uma vez, cai um pouco (até o `sustain=0.7`) e fica. Com `attack=1`, ela leva quase um segundo para chegar. Com `sustain=0`, ela cai até sumir em um segundo e meio, como uma corda. Com `sustain=0.4`, ela cai até a metade e fica ali. O `release=` não aparece na figura: ele age depois de soltar, e a nota dela não solta.

```ferret
# O synth: a mesma frase com quatro ondas, e a última com o glide e o vibrato
song tempo=110 key=C
inst s synth vol=-6
chords c : I V
pattern p step=1/8 oct=4
  s : 1 . 3 . 5 - 3 . | 2 . 5 . 7 - - .
section seno bars=2 chords=c
  s : wave=sine
  play p
section quadrada bars=2 chords=c
  s : wave=square duty=0.25
  play p
section serra bars=2 chords=c
  s : wave=saw cut=2000 res=0.4 env=3 decay=0.3 sustain=0.3
  play p
section canto bars=2 chords=c
  s : wave=saw+square voices=3 detune=15 width=0.9 glide=0.08 vibrato=0.3 attack=0.05 release=0.3
  play p
arrange seno quadrada serra canto
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=hZE9T8MwEIb3_IpXYoQEp22gVPLExMTGfnWO1mpip75Lqkr8Mlb-GGpSKqFKMPlL9zyv727wCjkG3a5AaFlawnsiYbjYYt-TpogYapI7MAhfn436lsbXiE3jawYjYvDrRBoziWED5baLtiwNdny0z5kPopBJgyE2Nn_I3DamWuCwwgveso5UOQV0EOXOlvdLRKd2kQGCFUoUmKNAhXxcPzAbTwUekSNHkQk79TFAOESsKYmdYXJYd4YcaGArPnAGdA0d0V2q9j3ViWr6s3LfU2LUvR6tKWbVNUU4pb8RdIDr1c6MMUgs1hQLcBjsHDU7OnHnkF6UfDjtrxWOgsZ_FLfnpEP0jmVkax_YlhUOvtatNcXTNDprCrP8md0oJ1Vyu9N9hcQNk_DvIJQShQ1Pfb60bfr5GC77Bg&nome=guia-15-o-catalogo-de-timbres-3)

Na seção `serra`, o filtro abre no ataque e fecha em 0,3 s (o `env=3` com o `decay=0.3`): cada nota faz "uá". Na seção `canto`, as três vozes abrem no estéreo, cada nota escorrega da anterior e a nota longa balança.

### Os nomes prontos do `synth`

Um **nome pronto** é o `synth` com as opções já escolhidas para um estilo. Comece por ele, e mude só o que quiser: `inst baixo chip wave=triangle` é o `chip` com outra onda. Todos aceitam as opções do `synth`.

| timbre | o que é | faixa | o que muda do `synth` |
|---|---|---|---|
| `lead` | a melodia de sintetizador: duas serras, o filtro que abre no ataque, um pouco de vibrato e de glide | C3 a C7 | `voices=2 detune=7 cut=2800 res=0.25 env=2 decay=0.6 sustain=0.75 release=0.12 glide=0.04 vibrato=0.12` |
| `strings` | as cordas de sintetizador: cinco serras abertas, que entram devagar | C2 a C7 | `voices=5 detune=12 width=0.9 attack=0.35 decay=1 sustain=1 release=0.7 cut=3200 res=0.05 vibrato=0.08` |
| `supersaw` | sete serras abertas: o tapete e a melodia do trance | C2 a C7 | `voices=7 detune=22 width=0.9 attack=0.01 decay=0.5 sustain=0.85 release=0.25 cut=9000 res=0.05` |
| `chip` | o videogame antigo: a quadrada crua, sem filtro | C2 a C8 | `wave=square voices=1 attack=0.002 decay=0.15 sustain=0.75 release=0.03 cut=20000 res=0` |
| `wobble` | o baixo do dubstep: o filtro vai e volta a cada colcheia | C1 a C4 | `wave=saw+square voices=2 detune=9 width=0.2 decay=0.3 sustain=1 release=0.08 cut=250 res=0.45 glide=0.03` e o balanço `cut=250~2400@1/8` |
| `reese` | duas serras graves que batem entre si: o baixo do drum and bass | C1 a C4 | `voices=2 detune=16 width=0.25 attack=0.008 sustain=1 release=0.12 cut=1100 res=0.15 glide=0.02` |
| `acid` | o baixo ácido (o 303): o filtro que canta e o glide; a nota forte abre mais o filtro | E1 a C5 | `detune=0 width=0 attack=0.002 decay=0.22 sustain=0.35 release=0.05 cut=380 res=0.82 env=5 glide=0.06` |
| `sub` | o grave longo do trap (o 808): a senoide, que escorrega de uma nota para outra | A0 a G3 | `wave=sine detune=0 width=0 attack=0.004 decay=2 sustain=0.85 cut=20000 res=0 glide=0.07` |

O `strings` não é a orquestra: para os violinos de verdade, veja [as cordas da orquestra](#as-cordas-da-orquestra). No `wobble`, escrever o `cut=` troca o balanço dele (o [capítulo 14](14-os-instrumentos-no-ferret.md) explica o balanço).

<!-- figura: onda timbres="lead|strings|supersaw|chip|reese" titulos="lead|strings|supersaw|chip|reese" nota=A3 titulo="Os nomes prontos do synth" -->
![A forma e os harmônicos do lead, do strings, do supersaw, do chip e do reese](img/15-ondas-prontos.svg)

Na figura, o `chip` é a quadrada limpa, só com os ímpares. O `supersaw` e o `strings` são muitas serras um pouco desafinadas, somadas: a forma muda de uma volta para a outra. O `lead` e o `reese` são serras com o filtro: os harmônicos altos caem mais rápido que na serra pura, e no `reese` quase somem.

Os três de cima, que tocam a melodia e o tapete:

```ferret
# lead, supersaw e chip: o mesmo arpejo em três sintetizadores, sobre o mesmo tapete de strings
song tempo=128 key=Am
inst tapete strings vol=-8
inst m1 lead vol=-4
inst m2 supersaw vol=-6
inst m3 chip vol=-8
chords c : i VI
section a bars=2 chords=c
  tapete : chord hold
  m1 : arp updown 1/8 oct=4
section b bars=2 chords=c
  tapete : chord hold
  m2 : arp updown 1/8 oct=4
section c bars=2 chords=c
  tapete : chord hold
  m3 : arp updown 1/8 oct=4
arrange a b c
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jY89bsMwDIV3neIBXRMUdoLAMKChYy_QXZYIW60lCqLSoD1Sr9GLFf5LpqBZPz5-fHzCSMbtIOdEWcwFBDv41IIRSALD5ETvDAoo-fdHID4WKv7bOM4kOwh3ma7pYhIVgiNIyT72ooRjj0Ihsa7qBh_0pV-C8lHKFl6T-ORR75tlFKq518KOK6tvLWd-Wvlhrrzt24GzE1i08Hh7VUK2eI4w6EwWXWMJaKuwNWgXhoFHpzAdb6e_cU6OLxHVcwO2RR-vru5xV_2fyz7uOtxzmZxN7Gn6EVb9AQ&nome=guia-15-o-catalogo-de-timbres-4)

E os quatro baixos, um de cada estilo:

```ferret
# Os baixos prontos: o wobble do dubstep, o reese do drum and bass, o acid e o sub do trap
song tempo=140 key=Fm
inst w wobble vol=-4
inst r reese vol=-4
inst a acid vol=-4
inst s sub
pattern pw step=1/8 oct=2
  w : 1 - - - - - 1 . | 6b - - - 5 - - .
pattern pr step=1/8 oct=2
  r : 1 - - - - - - - | 6b - - - 5 - - -
pattern pa step=1/16 oct=2
  a : 1 1 8 1 3b 1 . . 1 8 1 5 . 1 8 4 | 1 1 8 1 3b 1 8 . 1 8 1 5 . 4 3b 1  vel=0.5
  a : . . . . . . 8 . . . . . . . . . | . . . . . . . . . . . . . . . .  vel=1
pattern ps step=1/8 oct=2
  s : 1 - - - - - 1 . | 4 - - - 5 - - .
section wob bars=2
  play pw
section ree bars=2
  play pr
section aci bars=2
  play pa
section su bars=2
  play ps
arrange wob ree aci su
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=bZHdaoNAEIXvfYoDvW1stjVBAt72ts8wq0uQmp1lZ40N5OHLqvEv4YA454zfDOMbfgSa6j8WOM82sJzA6FjrxqBiVK2WYNw7GN4YGTzfXkC2giaRmFBZVzBgSKtjQ_DkEmF7RjAXx4XK9vg1t-L7ktRWArrHgCs3xS4bTD8OWHo0oJeWxCGJoxCMt3Ad4nqF-sjBZSg-E6DDCQq7SQop7jjqsTz0z3RG-GeE3yCinhC7GUEPhDpODOoZCjkUvnS_RTqWh_Etw33dkq9assHE1TTFPj2MzHShfFUNur_w1uqBat5eng8gL2-YbU4opgw12_g3oclL_6lr6AbXTaE3Zhv6KaSy3oY0hdJuM0nIe7Jn04-M5AiQNvkH&nome=guia-15-o-catalogo-de-timbres-5)

No `acid`, a segunda linha toca uma nota só, com a força toda (`vel=1`), e a primeira toca fraco (`vel=0.5`): a nota forte abre mais o filtro, e esse é o acento do 303. No `sub`, o 1 e o 4 da segunda frase estão longe, e a nota escorrega de um para o outro (o `glide=0.07`).

### A outra máquina: `fm`

O `fm` faz o som de outro jeito: uma onda **mexe** na outra (a síntese FM). O resultado tem muitos harmônicos no ataque, e vai ficando mais puro enquanto a nota cai. É o som do piano elétrico, do sino de metal, do órgão dos anos 80.

| timbre | o que é | faixa | opções (padrão) |
|---|---|---|---|
| `fm` | a máquina | C1 a C8 | `ratio=1`, `index=2`, `attack=0.003`, `decay=1.5`, `sustain=0`, `release=0.3`, `vibrato=0` |
| `keys` | o piano elétrico | C2 a C7 | é um `fm` com `ratio=1 index=1.6 decay=2.2 sustain=0 release=0.35` |
| `organ` | o órgão: a nota fica enquanto segura | C2 a C7 | é um `fm` com `ratio=2 index=0.9 attack=0.008 decay=0.2 sustain=1 release=0.06 vibrato=0.08` |

- **`ratio=`**: a onda que mexe, em vezes a nota. `1` e `2` soam afinados; `3.5` e `1.41`, como um sino de metal.
- **`index=`**: quanto uma onda mexe na outra. Mais é mais brilhante. A nota forte fica mais brilhante que a fraca.
- **`attack=`**, **`decay=`**, **`sustain=`**, **`release=`** e **`vibrato=`**: como no `synth`.

<!-- figura: onda timbres="fm|fm index=6|fm ratio=3.5|keys|organ" titulos="fm: o de partida|fm index=6: mexe mais|fm ratio=3.5: o metal|keys: o piano elétrico|organ: o órgão" nota=A3 titulo="O fm: uma onda que mexe na outra" -->
![O fm com cinco ajustes: mais index dá mais harmônicos; o ratio=3.5 põe energia entre os harmônicos](img/15-ondas-fm.svg)

Com `index=6`, os harmônicos altos crescem. Com `ratio=3.5`, aparecem sons **entre** os harmônicos (a figura só mostra os múltiplos da nota, então eles somem dali, e a forma da onda fica torta): é isso que soa como metal.

```ferret
# fm: o piano elétrico, o órgão e o sino de metal (ratio=3.5)
song tempo=84 key=C
inst piano keys vol=-2
inst orgao organ vol=-6
inst sino  fm ratio=3.5 index=3 decay=3 vol=-6
chords c : Imaj7 vi7 ii7 V7
pattern sinos step=1/4 oct=5
  sino : 3 . 5 . | 1 . . . | 2 . 4 . | 5 . . .
section a bars=4 chords=c
  piano : chord x . . x . . x .
section b bars=4 chords=c
  orgao : chord hold
section c bars=4 chords=c
  piano : chord hold
  play sinos
arrange a b c
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=hU9LasMwEN3rFA-6aaF1SWzXxaBVV71A9xN54iixNUYSIYbcpquue4RcrFRKvCqUgWF4vM-8O2zHFoLJkhPwcPmK3hp5hODy7fvLp4AhCNYJOsbIkQbce4pWdFnUDyqI6xF5nES_VjjwrN-UdSFeHQ88Bxxl0E_rDIvvSdJ2GX_JeErAdsTiDes6PukSHRuadXmjm534LsCgxftI-wZH28DaBh-NmihG9i65BYTIk149VxATda2QQ1qUKFCjwBkrFGnOWKNAla46YyqwiVYcCBvyQVfIwdooXMu1GcIpKZa9KDd_KHP_m3InQ7fQzb9BiQ5MA825oiLvyfX8-ySM-gE&nome=guia-15-o-catalogo-de-timbres-6)

## Os teclados

Os teclados de verdade: a corda batida ou beliscada, a barra de madeira ou de metal. A nota que se curva (`3b>3`) não vale neles: o Ferret avisa e toca a primeira nota.

| timbre | o que é | faixa | `decay=` |
|---|---|---|---|
| `piano` | o piano acústico: a corda dura, duas ou três cordas por nota, o martelo e o pedal | A0 a C8 | `12` (no dó 4) |
| `harpsichord` | o cravo: a pena belisca duas cordas; brilhante | F1 a F6 | `3` |
| `clavinet` | o clavinete, o teclado do funk: curto e anasalado | F1 a F6 | `1.5` |
| `marimba` | a marimba: a barra de madeira e a baqueta macia | A2 a C7 | `1.1` |
| `vibraphone` | o vibrafone: a barra de alumínio, longa, com o motor | F3 a F6 | `4.5` |
| `xylophone` | o xilofone: a baqueta dura, curto | F4 a C8 | `0.7` |
| `gamelan` | o metalofone do gamelão: duas barras de bronze por nota, que batem entre si (o ombak) | G3 a E6 | `3.5` |
| `gong` | o gongo: o grave longo, que bate devagar | C2 a C5 | `7` |
| `rin` | o rin, a tigela que soa no templo: a cauda longa, que ondula | C4 a C7 | `8` |

Todos têm o **`decay=`** (o tempo que a nota soa, em segundos) e o **`bright=`** (o martelo ou a baqueta: 0 é macio, 1 é duro). Dois têm uma opção a mais:

- **`pedal=`** (no `piano`): o pedal de sustentação, de `0` (sem pedal: o fim da nota abafa a corda) a `1` (a corda soa até sumir). `0.5` é o meio pedal. As teclas de cima não têm abafador, e soam até o fim de qualquer jeito, como no piano de verdade.
- **`motor=`** (no `vibraphone`): o motor que abre e fecha os tubos, em voltas por segundo, de `0` (desligado) a `12`. O de partida é `4.5`: o volume ondula quatro vezes e meia por segundo.

No piano, a nota forte acende os agudos, como o martelo que bate mais forte.

<!-- figura: onda timbres="piano|harpsichord|clavinet|marimba|vibraphone|gamelan" titulos="piano|harpsichord: o cravo|clavinet: o clavinete|marimba|vibraphone: o vibrafone|gamelan: o gamelão" nota=A4 titulo="Os teclados: a corda e a barra" -->
![A forma e os harmônicos de seis teclados: o piano, o cravo e o clavinete cheios de harmônicos; a marimba e o vibrafone quase puros](img/15-ondas-teclados.svg)

A diferença entre a corda e a barra aparece na figura. O piano, o cravo e o clavinete são cordas: têm muitos harmônicos. A marimba e o vibrafone são barras: quase só a nota, e a forma da onda fica perto da senoide. As barras também têm sons fora da série harmônica (a marimba é afinada em 1, 4 e 10 vezes a nota), que a figura não mostra.

<!-- figura: envelope timbres="piano|marimba|vibraphone|gong" titulos="piano|marimba|vibraphone|gong" nota=C4 segundos=4 titulo="Quanto tempo cada teclado soa: o dó 4, segurado 4 segundos" -->
![O volume de quatro teclados: o piano cai devagar, a marimba some logo, o vibrafone ondula e o gongo cai e volta](img/15-envelope-teclados.svg)

Na figura, o piano cai devagar enquanto a tecla fica apertada. A marimba some em pouco mais de um segundo. O vibrafone cai devagar e ondula, por causa do motor. O gongo cai e volta, nas batidas lentas dele. O pedal não aparece aqui, porque a nota não solta; ouça a diferença no exemplo abaixo.

```ferret
# O piano sem pedal e com o pedal inteiro: o mesmo arpejo, e as notas que se misturam
song tempo=80 key=C
inst piano piano
chords c : I vi IV V
section seco bars=4 chords=c
  piano : arp up 1/8 pedal=0
section pedal bars=4 chords=c
  piano : arp up 1/8 pedal=1
arrange seco pedal
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=lY4xC8IwEIX3_IoHroItOJRCJqdObt3P9KhRk4u5VPDfi01xd3lwj_t43w5nJE9RoByQeKIHGE4CZLt8LOyz9BAE1iCgnPgmezBIEaWQ4rkwlBG8liVTMCpxRuGQxHYN7vy2J-Ojlm1qTeOukieFQ48BL49hxGiUXfESoewEF8pqj6iP1hlsfP91wJLQHrpqaZsfWa3_QFtDOVOcuY6upfkA&nome=guia-15-o-catalogo-de-timbres-7)

```ferret
# Os outros teclados, dois compassos cada: o cravo, o clavinete, a marimba, o vibrafone, o xilofone, o gamelão e o gongo
song tempo=100 key=C
inst cravo harpsichord
inst clav  clavinet vol=-6
inst mar   marimba
inst vib   vibraphone motor=6
inst xilo  xylophone
inst gam   gamelan
inst gongo gong
chords c : I V
section cravo bars=2 chords=c
  cravo : arp updown 1/16 oct=4
section clav bars=2 chords=c
  clav : chord x . x x . x . x oct=4
section mar bars=2 chords=c
  mar : arp up 1/8 oct=4
section vib bars=2 chords=c
  vib : chord hold oct=4
section xilo bars=2 chords=c
  xilo : arp up 1/16 oct=5
section gam bars=2 chords=c
  gam : arp up 1/8 oct=4
section gongo bars=2 chords=c
  gongo : root hold oct=3
arrange cravo clav mar vib xilo gam gongo
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=fZLNToQwFIX3PMVJ3I46-DMxJKxcuXLn_lIqNEIvaTvIPI-P4ouZS8uMDhMXNPQrp-fcE67w6sH74NgjaNVRzX6Dmo2H4n4g79lDUU0FGMrRyBt56Wg0Vge9AaEnZ_qKhI-mcvTOVstmMh0v7w31uvv-YmjZsG0482wbBN0PXObbLT70oXzOjPUh2qAlN3ijWnZ1wh2NOFpj5K683sWjnhywBIloNBUQAw0tW42eA7syCSQbMB06ng8jbKgHYlSyCUnUec3mJB4KBV7wlnmtgmGbwlbkfHmH-E2pMiRegNyA_VDzp0V-m-_AKpQPJ7XMdEEsuIgEE24wpVWevzfI6OsLhC7eyG-fzkRSzlokdDFtuavPRHNna9WMf3mlGR-POql1LRP6T8JY_AXZzAs45nAKeZ-Rc2QbnWqf-5MOZKQ5oNjF_-4H&nome=guia-15-o-catalogo-de-timbres-8)

O vibrafone ganhou `motor=6`: o volume ondula mais rápido que o de partida. O gamelão tem as afinações dele, o pelog e o slendro: o `tuning=` do [capítulo 13](13-a-musica.md#a-afinação-tuning) e a receita do [capítulo 28](28-receitas-do-mundo.md).

## As cordas da orquestra

A corda tocada com **arco**: a serra (a corda que escorrega do arco), o chiado do arco e o corpo de madeira, que ressoa onde o corpo do violino ressoa, na escala do tamanho de cada um. O singular é um músico só (o solista); o plural é o **naipe**, vários músicos juntos.

| timbre | o que é | faixa | o naipe |
|---|---|---|---|
| `violin` (`violins`) | o violino | G3 a E7 | 6 músicos |
| `viola` (`violas`) | a viola | C3 a E6 | 4 |
| `cello` (`cellos`) | o violoncelo | C2 a A5 | 4 |
| `contrabass` (`basses`) | o contrabaixo | E1 a G4 | 3 |

As opções, iguais nos oito:

- **`players=`**: quantos músicos tocam, de 1 a 16. Cada um tem o seu vibrato, um fio de desafinação, um começo uns milissegundos depois e o seu lugar no estéreo. É o que separa o solista do naipe: `inst violinos violin players=6` toca com seis músicos, como o `violins`.
- **`vibrato=`** (`0.13`): o quanto a nota balança, em semitons. O vibrato entra devagar, cada músico no seu ritmo.
- **`attack=`** (`0.09`): os segundos para o arco pegar a corda.
- **`release=`** (`0.3`): os segundos para a corda parar depois de soltar.
- **`bright=`** (`0.5`): o brilho, de 0 (escuro) a 1 (brilhante).

Cada um já vem no seu lugar no palco: o violino à esquerda (`pan=-0.4`), o contrabaixo à direita (`pan=0.5`), todos com mais sala (`reverb=0.35`). Nas cordas, a força (`dyn=`) muda o som: o `pp` é escuro e o `ff` é brilhante. E os jeitos de tocar (`art=pizz`, `art=tremolo`, `art=mute`) mudam também. Os dois estão no [capítulo 20](20-a-orquestra.md).

<!-- figura: onda timbres="violin|viola|cello|contrabass" titulos="violin: o violino|viola|cello: o violoncelo|contrabass: o contrabaixo" nota=G3 titulo="As cordas da orquestra, na mesma nota (o sol 3)" -->
![As quatro cordas na mesma nota: a serra do arco em todas, com o corpo de cada uma mudando os harmônicos](img/15-ondas-cordas.svg)

Todas são serras, porque o arco puxa a corda do mesmo jeito. O que muda é o corpo: cada tamanho de caixa reforça um grupo de harmônicos diferente. Na mesma nota, o contrabaixo, com a caixa grande, reforça outros harmônicos que o violino.

```ferret
# As cordas da orquestra: o violino sozinho, depois o naipe, e as quatro juntas
song tempo=72 key=Dm
inst solo   violin vibrato=0.25 bright=0.6
inst violinos violins
inst violas violas
inst celos  cellos attack=0.2 release=0.6
inst baixos basses players=2
chords c : i VI III VII
pattern tema step=1/4 oct=5
  solo : 1 - 2 3 | 5 - 4 3 | 2 - - 1 | 7 - - .
pattern tema2 step=1/4 oct=5
  violinos : 1 - 2 3 | 5 - 4 3 | 2 - - 1 | 7 - - .
section solo bars=4 chords=c
  play tema
section naipe bars=4 chords=c
  play tema2
  violas : chord hold oct=4
  celos  : root hold oct=3
  baixos : root 1/4 oct=2
arrange solo naipe
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jVFBasMwELzrFQO9xmmiOA0YdCj04g_kvpZFotbROlolNCWPL5adhFIoPe2wO8zO7D7hVWA5tiRoCRyPJycpUgXG2XPnA0P4y4c9z9C6nr2AEcj3bgYHEhxPlCLj_RQSiRIOOyR36NlsND7cxbwdlA-SINwxMIni7JtIic1irtdoot_tk1nMX0bqtFgmII8uyVTGlnUdC4YyVEqJ7Mcgieg6R-Iekg35TxY0JOIEfUcXF8VoZfccW4FFBY9tjbqusa1r1VNKLoYhCkGS683yuQTbZNYKY5YKSxTQWOGKNQqUGWkUKLDEFZuM5j-k9G-te9j_6omzyXMYTTQUxZQYYxirkLPlXXdi_tZfTD3ZoMFEJmDPXZstlgq3M1eIzOkxWinc7jqNbrm0ohgp7NxoMhtQ3w&nome=guia-15-o-catalogo-de-timbres-9)

O solista tem mais vibrato (`vibrato=0.25`) e brilha um pouco mais: ele precisa aparecer sozinho. Os celos entram e saem mais devagar (`attack=0.2 release=0.6`). Os baixos são só dois (`players=2`).

## Os sopros da orquestra

O sopro: o ar na borda da flauta, a palheta do oboé e do clarinete, o lábio que vibra no bocal do metal. As **madeiras** são as flautas e as palhetas; os **metais**, a trompa, o trompete, o trombone e a tuba.

| timbre | o que é | faixa | vibrato de partida |
|---|---|---|---|
| `piccolo` | o flautim: a flauta pequena, uma oitava acima | D5 a C8 | `0.1` |
| `flute` | a flauta: quase uma onda pura, com o ar em volta | C4 a C7 | `0.12` |
| `oboe` | o oboé: a palheta dupla, o som fanhoso | Bb3 a G6 | `0.1` |
| `clarinet` | o clarinete: só os harmônicos ímpares, o som oco | D3 a Bb6 | `0` |
| `bassoon` | o fagote: a palheta dupla, no grave | Bb1 a Eb5 | `0.08` |
| `horn` (`horns`) | a trompa: escura e redonda; o naipe tem 4 | B1 a F5 | `0` |
| `trumpet` (`trumpets`) | o trompete: brilhante; o naipe tem 3 | E3 a C6 | `0` |
| `trombone` (`trombones`) | o trombone; o naipe tem 3 | E2 a D5 | `0` |
| `tuba` | a tuba: o grave dos metais | D1 a F4 | `0` |

As opções são as mesmas das cordas: `players=`, `vibrato=`, `attack=` (o metal entra em 0,035 a 0,07 s; a madeira, em 0,04 a 0,06), `release=` e `bright=`. A força (`dyn=`) muda o som: o metal `pp` é quase redondo, e o `ff` rasga.

**O fôlego:** um sopro precisa respirar. O `--check` avisa quando um solista toca sem pausa mais tempo do que o fôlego dele (a tuba, uns 8 s; a flauta, 10; o oboé, 15). Deixe uma pausa no fim da frase. O naipe respira em revezamento, e não tem esse aviso.

<!-- figura: onda timbres="flute|oboe|clarinet|trumpet|horn" titulos="flute: a flauta|oboe: o oboé|clarinet: o clarinete|trumpet: o trompete|horn: a trompa" nota=A4 titulo="Os sopros da orquestra, na mesma nota (o lá 4)" -->
![A flauta quase pura, o oboé com os harmônicos do meio, o clarinete com os ímpares, o trompete cheio e a trompa mais escura](img/15-ondas-sopros.svg)

Na figura, a flauta é quase só a nota. O clarinete tem os ímpares mais fortes que os pares (o tubo reto, fechado numa ponta). O oboé reforça uma região fixa de harmônicos, as ressonâncias da palheta dupla, que não andam com a nota. O trompete tem muitos harmônicos; a trompa, menos: ela é mais escura.

```ferret
# Os sopros da orquestra, dois compassos cada: as cinco madeiras, os quatro metais e, no fim, os naipes de metal juntos
song tempo=96 key=F
inst flautim   piccolo vol=-4
inst flauta    flute
inst oboe      oboe
inst clarinete clarinet
inst fagote    bassoon
inst trompete  trumpet
inst trompa    horn
inst trombone  trombone
inst tuba      tuba
inst trompetes trumpets vol=-3
inst trompas   horns vol=-3
inst trombones trombones vol=-3
chords c : I V
section a bars=2 chords=c
  flautim : arp updown 1/8 oct=6
section b bars=2 chords=c
  flauta : arp updown 1/8 oct=5
section c bars=2 chords=c
  oboe : arp updown 1/8 oct=4
section d bars=2 chords=c
  clarinete : arp updown 1/8 oct=4
section e bars=2 chords=c
  fagote : arp updown 1/8 oct=3
section f bars=2 chords=c
  trompete : arp updown 1/8 oct=4
section g bars=2 chords=c
  trompa : arp updown 1/8 oct=3
section h bars=2 chords=c
  trombone : arp updown 1/8 oct=3
section i bars=2 chords=c
  tuba : arp updown 1/8 oct=2
section naipes bars=4 chords=c
  trompetes : chord 1/4 oct=3 gate=0.6
  trompas   : chord hold oct=3
  trombones : root 1/2 oct=3
arrange a b c d e f g h i naipes
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=hZNNb9swDIbv_hUvsGu6LGkWbAZ8HbBTb73Tkmxrs0VXlFvs3w-yXNXDFMQngi8ffoj0JzwJhGfPAk1g_7IYCZ4O0GwFiqeZRFigSFMNEijrFGMibawnOYAFLwsFz5hMICswBzhGZ6dVc2RnI9BmlUf8WlxgqYRdj2CmmZvvV_w2f5oflXUS0I20BDsBmK1SPDJeeWweLjuVAKAbl2CSk1s2WL9oJZ8ayVtngsnWloB6Dmt0G-dil9zB8zTHaAS_RGvnXssN7HehLbs1NFmbf2kpdRGtf9PKe1pJ0zzu08uW_n8tJpedtelqYK8FCjV-4rkSo4JlB0JLXpozkt6oCvk1a5Cfscya3xxOx29gFZprRttbKJXJr5lUBXLdR5G7ZE4XuI-d3YFNqd202CL5mMmuQObd36na32LpXtXhBrme0R3Wlth4akXunLntv1vhS2lcQZ3cOB0vqSh6Cqb58vmaJ4u3-R428Ki35rA7yhqeOeB0PG8ieU-uN_EeoaBh0KHHALv1VP0F&nome=guia-15-o-catalogo-de-timbres-10)

Cada sopro toca o mesmo arpejo, na oitava dele: do flautim, lá em cima, à tuba, lá embaixo. Cada solista toca só dois compassos, uns cinco segundos, e o arpejo solta um pouco cada nota: cabe no fôlego de todos. No fim, os três naipes de metal tocam juntos, como uma fanfarra.

## A percussão da orquestra e a harpa

Cinco tocam notas, em qualquer linha:

| timbre | o que é | faixa | opções (padrão) |
|---|---|---|---|
| `timpani` | o tímpano: a pele afinada | D2 a C4 | `decay=2.8`, `bright=0.5` (a baqueta: 0 é de feltro, 1 é dura) |
| `harp` | a harpa: a corda beliscada pelo dedo, que soa muito no grave | C1 a G7 | `decay=3.2`, `bright=0.3` |
| `celesta` | a celesta: barras de metal com martelo de feltro, quase uma onda pura | C4 a C8 | `decay=1.4`, `bright=0.5` |
| `glockenspiel` | o glockenspiel: barras de aço e baqueta dura, brilhante | G5 a C8 | `decay=2.6`, `bright=0.5` |
| `chimes` | os sinos tubulares: o som de sino de igreja | C4 a F5 | `decay=5`, `bright=0.5` |

E três tocam na bateria, só em `pattern`, com `x` e `X`:

| timbre | o que é | opções (padrão) |
|---|---|---|
| `bassdrum` | o bumbo da orquestra: a pele grande e frouxa | `tune=50` (Hz), `decay=1.6` |
| `cymbals` | os pratos a dois, abertos e longos | `decay=2.8`, `tone=0.65` |
| `triangle` | o triângulo: agudo e longo | `decay=3.5`, `tone=0.5` (o brilho) |

O `tune=`, o `decay=` e o `tone=` são os mesmos da [bateria](#a-bateria). No tímpano, a força (`dyn=`) muda o som, e o `art=tremolo` é o rufo (o [capítulo 20](20-a-orquestra.md)).

<!-- figura: onda timbres="harp|celesta|chimes|bell|pluck" titulos="harp: a harpa|celesta|chimes: os sinos|bell (para comparar)|pluck (para comparar)" nota=C5 titulo="A harpa, a celesta e os sinos, ao lado do bell e do pluck (o dó 5)" -->
![A harpa com muitos harmônicos, a celesta quase pura e os sinos com os harmônicos espalhados](img/15-ondas-percussao.svg)

A harpa e o `pluck` são cordas: muitos harmônicos. A celesta, como o `bell`, é quase só a nota. Os sinos têm mais harmônicos, e uma parte do som deles fica **entre** os múltiplos da nota (como em todo sino), onde a figura não mostra.

```ferret
# A percussão da orquestra: o tímpano, a harpa, a celesta, o glockenspiel e os sinos, e o golpe do fim
song tempo=72 key=Dm
inst timpano timpani
inst harpa   harp
inst celesta celesta
inst glock   glockenspiel vol=-4
inst sinos   chimes vol=-4
inst bumbo   bassdrum
inst pratos  cymbals vol=-4
inst tri     triangle vol=-8
chords c : i VI III VII
pattern t step=1/4 oct=2
  timpano : 1 . . 1 | 5 . 5 . | 1 . . . | 5 . 1 .
pattern sino step=1/2 oct=4
  sinos : 1 . | 5 . | 3 . | 1 .
pattern fim step=1/4
  bumbo  : . . . . | . . . . | . . . . | X . . .
  pratos : . . . . | . . . . | . . . . | X . . .
  tri    : x . x . | x . x . | x . x . | x . . .
section a bars=4 chords=c
  play t
  harpa : strum 1/2 oct=3
section b bars=4 chords=c
  celesta : arp up 1/8 oct=5
  glock   : arp down 1/4 oct=6
  play sino
section c bars=4 chords=c
  harpa : arp updown 1/16 oct=4
  play fim
arrange a b c
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jVNLauQwEN3rFA9m23Fwp_PB4EVgNr5AmK0sK24RS6WR5GQa-jZZzylysUE_Q0MHxiCqqNJ7r6pU_oFnWOnE6v3XJ2HiIPd7lT443oEQvv5qyw3twHHkzvLoCLlIH_gOhHkh8SaNt0oukCAPrwz5XfQx02IlJsKr0syTmRGkttQ_7vEmT_1PzZTxAUEliWJVDiYxINkcKarV5mDSBy7reKelvznkC6kcAOKotPQXqXHVIwEYufeTW0s11vEQEeKkR75cIoJTiF9wipt5kTn5xMSR3OQh0EHhZcAwDHgZBmZ5CNIZBPggbd_eHkAi9HuGrekOLRo0aHHGPZp0ziXWlFiLZqOK_VS2fWI7MJQuM9e5cNxVpg37qvRWCEPtvyta8fY171f2GOpo_h9Q5tXhD5p0zt96EeClCIoMOEbufH9AnmsvovbCTwgMZTE6-OBWjTqEuw08XgHX1enAncVq0d4-Jdg9w7ZCOTnRh0F9qIcqHOe7KYgrCrWqzF9I2oftgRJL_A24c9zMMvYIwf4B&nome=guia-15-o-catalogo-de-timbres-11)

O glissando da harpa é um `strum` (o acorde dedilhado) ou um `arp` rápido, como na seção `c`.

## Os violões e as cordas dedilhadas

A corda beliscada pelo dedo ou pela palheta, com o corpo de cada instrumento: as ressonâncias da madeira, na escala do tamanho dele. O banjo tem uma pele no lugar da madeira. O fim da nota escrita abafa a corda: `x - - -` soa a semínima inteira, `x . . .` só o passo.

| timbre | o que é | faixa | `decay=` | `bright=` |
|---|---|---|---|---|
| `nylon` | o violão de náilon: o dedo macio, o corpo grande | E2 a B5 | `3` | `0.36` |
| `steel` | o violão de aço (o folk): a palheta, mais brilhante | E2 a B5 | `3.5` | `0.6` |
| `guitar` | a guitarra elétrica: o captador perto da ponte e o amplificador | E2 a D6 | `3.5` | `0.62` |
| `cavaco` | o cavaquinho: o corpo pequeno, a nota curta | D4 a A6 | `1.6` | `0.66` |
| `banjo` | o banjo: a pele; a nota estala e some logo | C3 a E6 | `0.9` | `0.78` |
| `mandolin` | o bandolim: as cordas em par, um pouco desafinadas | G3 a G6 | `1.4` | `0.66` |
| `sitar` | o sitar: a ponte que zumbe | C3 a C6 | `4` | `0.75` |
| `koto` | o koto, a harpa deitada do Japão: a unha de marfim | G3 a F6 | `2.4` | `0.7` |
| `shamisen` | o shamisen, as três cordas do Japão: a pele e a palheta grande | C3 a C6 | `0.9` | `0.8` |
| `oud` | o oud, o alaúde árabe: as cordas em par, o corpo escuro | E2 a F5 | `1.7` | `0.42` |
| `kalimba` | a kalimba: uma lingueta de metal | C4 a E6 | `1.8` | `0.5` |

Todos têm o **`decay=`** (o tempo que a corda soa, em segundos; no grave, mais) e o **`bright=`** (o dedo ou a palheta: 0 é macio e escuro, 1 é a palheta dura). Três têm opções a mais:

- **`drive=`** (na `guitar`): o amplificador. `0` é limpo, `3` já suja (o blues, o rock de garagem), `8` é o metal. O acorde inteiro passa pelo amplificador e distorce junto, como no de verdade. O volume fica parecido com qualquer `drive=`. Na guitarra, o `drive=` é o dela, e não o da mesa de efeitos.
- **`buzz=`** (no `sitar`): a ponte, de `0` (sem ponte, a corda lisa) a `1` (zumbe muito). O de partida é `0.5`. A corda encosta na ponte curva a cada volta, e o zumbido muda de cor enquanto a nota cai. No `shamisen`, o zumbido é só das notas graves, e o de partida é `0.35`.
- **`tone=`** (no `shamisen`): a batida da palheta grande (o bachi) na pele, junto com a corda, de `0` (só a corda) a `1` (estala muito). O de partida é `0.5`. A nota forte bate bem mais que a fraca.

`art=mute` é o abafado com a palma da mão, em todos menos na kalimba. A nota que se curva (`3b>3`) também vale em todos menos na kalimba: a guitarra e o koto puxam a corda, o oud, o sitar e o shamisen deslizam.

<!-- figura: onda timbres="nylon|steel|guitar drive=8|banjo|sitar" titulos="nylon: o violão de náilon|steel: o violão de aço|guitar drive=8: a guitarra distorcida|banjo|sitar" nota=A3 titulo="As cordas dedilhadas, na mesma nota (o lá 3)" -->
![O violão de náilon mais macio, o de aço mais brilhante, a guitarra distorcida quase quadrada, o banjo e o sitar](img/15-ondas-dedilhadas.svg)

O náilon tem menos harmônicos altos que o aço: o dedo macio. Com `drive=8`, a guitarra ganha harmônicos novos, e eles ficam mais fortes que a própria nota: é isso a distorção. O sitar, com a ponte que zumbe, também tem os harmônicos altos quase tão fortes quanto a nota.

<!-- figura: envelope timbres="nylon|banjo|cavaco|sitar|kalimba" titulos="nylon|banjo|cavaco|sitar|kalimba" nota=D4 segundos=3 titulo="Quanto tempo cada corda soa (o ré 4)" -->
![O banjo some quase logo, o cavaco um pouco depois, o violão e a kalimba em uns dois segundos, e o sitar soa mais que todos](img/15-envelope-dedilhadas.svg)

Na mesma nota, o banjo some em menos de um segundo: a pele não segura o som. O cavaco some em um segundo e meio, o violão de náilon e a kalimba em uns dois, e o sitar é o que soa mais. O `decay=` muda isso em qualquer um deles.

```ferret
# Os violões e a guitarra: o náilon, o aço, a guitarra limpa e a distorcida no acorde de quinta
song tempo=100 key=Em
inst nylon  nylon
inst aco    steel
inst limpa  guitar
inst pesada guitar drive=8 vol=-2
chords c : i VI III VII
section a bars=2 chords=c
  nylon : strum x . x x . x x .
section b bars=2 chords=c
  aco : strum x . x x . x x .
section c bars=2 chords=c
  limpa : arp up 1/8 oct=3
section d bars=2 chords=c
  pesada : chord power 1/8
section e bars=2 chords=c
  pesada : chord power 1/8 art=mute
arrange a b c d e
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=ldGxTsMwEAbg3U_xS6wF2rJUkTwyZGLrfrVPwSLxubYT2sdh4gl4grwYCg6BIRJisaXf_nR3uhs8JQxO2vGDExiEpneZYqQKAj--uVb8BgIa32Xz6xmt6wJ9CetSlmicJXgBGYmWYRnn3vlMKolvkLkLonfbLV74qh875XzK8NdWPMpVEjICACkztyUpdea6JQqcyH63AhvdwPqAQVp9u1fmWaJNMKjgcKxR1zWOda0Sm-zEg3CimPQe5aM2am4AFVKOfYcL7nD5ORd5WpFTv385s-LKVBUoBvQBu_sDxGT9sCC7gua5q5IhyCvHiS6I_4FAMeuuz6ymdfpm2uQJBhasPgE&nome=guia-15-o-catalogo-de-timbres-12)

Na seção `e`, a mesma guitarra pesada toca abafada com a palma (`art=mute`): a nota para logo, o som do metal.

```ferret
# As cordas do mundo: o cavaco, o banjo, o bandolim, o sitar, o koto, o oud e a kalimba
song tempo=110 key=D
inst cavaco  cavaco
inst banjo   banjo
inst bandolim mandolin
inst sitar   sitar buzz=0.8
inst koto    koto
inst oud     oud
inst kalimba kalimba
chords c : I V
pattern s step=1/8 oct=4
  sitar : 1 - 2 3b>3 4 - 3 . | 5 - - 4 3 - - .
section cav bars=2 chords=c
  cavaco : strum 1/8 oct=4
section ban bars=2 chords=c
  banjo : arp updown 1/16 oct=4
section bnd bars=2 chords=c
  bandolim : chord 1/16 oct=4
section sit bars=2 chords=c
  play s
section kot bars=2 chords=c
  koto : arp up 1/8 oct=4
section oud bars=2 chords=c
  oud : arp updown 1/8 oct=3
section kal bars=2 chords=c
  kalimba : arp updown 1/8 oct=4
arrange cav ban bnd sit kot oud kal
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=bVFBasMwELzrFQO91k4cuyUYVCj00g_0vpZM6trWGkluSejjiyw7gVS6zDLa0cyuHvDqoNhqctCMcTaaazAUfZPiRzAaMl9boXnoxlC7zpMNRc9-ueRZowWhp6EbGxKOzQm-HSeWRbFH357lm-iM8-vLWDFyiwcQ8UotbhhjYSK9GAMrNvPlIvf5Md6FLAAWjExIFQ7Pem2J8a4x1Sdb7aBQ4x0fYiLvW2vg4Hw7yWJ3BCsvK7EZ1iiQ4YCyeSlRIUOJHL94QoYMFcoFc-Fa5Ts2YUY0ZJ08IDpJJbbJUcN5O4-4uWyyhkxCFpdUg-yEedL8Y1Dsiud7rdFpbdxmHdmU0nU-oZwGOsNdm3pONS2b35IlBgr_8F8V2LtxorC82dGQslt_MSmuBFlL5tSu248rCcOF7MGzp0H8AQ&nome=guia-15-o-catalogo-de-timbres-13)

O sitar desliza da terça menor para a maior (`3b>3`), e zumbe mais que o de partida (`buzz=0.8`). O bandolim repete o acorde em semicolcheias: é o jeito dele de segurar uma nota longa.

O shamisen tem dois jeitos de fazer a nota: a palheta, que bate na corda e na pele, e a mão esquerda, que puxa a corda ou bate nela com o dedo. A mão esquerda é o `art=legato`: a nota ligada sai mais macia, sem a batida. Como o `art=` vale a linha inteira do timbre, ela vai num segundo `inst`:

```ferret
# O shamisen: a palheta e a mão esquerda numa frase lenta, e o jeito forte, com mais batida na pele (tone=)
song tempo=84 key=Am mode=phrygian seed=5 room=1.2 target=-18
inst palheta shamisen
inst mao     shamisen art=legato
inst forte   shamisen tone=0.8 buzz=0.5 vol=-3
pattern lenta step=1/8 oct=3
  palheta : 1 - . 4 5 - . . | 6>5 - . . 1' - . . | 5 . . . 2>1 - - . | 1 . 1 . 1 - - .
  mao     : . . . . . . 6 5 | . . 4 2 . . 7, 6, | . 6 5 . . . . . | . . . . . . . .
pattern rapida step=1/16 oct=3
  forte : 1 . 1 1 5 . 1 . 1' . 1' 1' 5 . 1 . | 1 . 1 1 6 . 5 . 4 . 2 . 1 . 1 1
section a bars=4
  play lenta
section b bars=4 tempo=112
  play rapida
arrange a b
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=VVJRTgMhEP3fU7zEDzVp11J316YJJp7AM8y243Z1gRWmJm16G4_ixczCligEhrx5wHsDN3hFOJDpA9stCCMNBxYCg2B-vh04fB7Z7wn2aAhvngJjYCu0AMPhnXtxeHNeeIGdMzDUB7Qk_bSFMPLAuBNnWd8XwdkOwmZ0elPhg0_6xcC4Pevx4E9dTxaBea9reOeMVuUaQr5j0Uu1KXobJOu7ak6oIYepXVGQFz1wR-ISIQr8S4iKVuUG7fF81quyxpcb9PKxGEmEvU0eEYRHrR42cDvRjwXy_VsoLFGiQh1jiQua5-ta3WawjrHE-nnasIyYmihxRKRANrCd2ak3qHGJqwrrGJ8WaBYRa_LJ6Z7yf88-PI3TU8xGVJOdpJJsZyEqHqeS9jip2wxdMqlBGdFqcpRdqCLwTnpnQWjJB11NlRrolKqYs-2cnf-AUusrL6ksyHuy3fT32uIX&nome=guia-15-o-catalogo-de-timbres-14)

A primeira nota de cada par da mão esquerda ainda é da palheta; só a segunda, a ligada, sai do dedo.

## Os sopros populares

Os sopros que não são da orquestra: o sax do jazz, a sanfona do forró, o bandoneón do tango, a gaita do blues e as flautas do mundo.

| timbre | o que é | faixa |
|---|---|---|
| `sax` | o saxofone: a palheta no tubo cônico, todos os harmônicos, o ar em volta | a do naipe: o alto C#3 a G#5 |
| `accordion` | a sanfona: três palhetas por nota, duas desafinadas | F2 a A6 |
| `bandoneon` | o bandoneón do tango: duas palhetas, mais escuro que a sanfona | C2 a G6 |
| `harmonica` | a gaita de boca: uma palheta, brilhante, com o vibrato da mão | C4 a C7 |
| `bagpipe` | a gaita de foles: anasalada e forte | A2 a A5 |
| `panflute` | a flauta de pã: o ar que bate na borda do tubo | C4 a C7 |
| `shakuhachi` | a flauta de bambu do Japão, com muito ar; o sopro forte é o `muraiki=` | D4 a E6 |

As opções são as dos sopros da orquestra (`players=`, `vibrato=`, `attack=`, `release=`, `bright=`), e mais três:

- **`voice=`** (no `sax`): o naipe. `soprano` (G#3 a D#6), `alto` (o de partida), `tenor` (G#2 a D#5) ou `baritone` (C2 a G#4). Ele muda a faixa, o instrumento do MIDI e da partitura, e o som: as ressonâncias do tubo descem do soprano ao barítono.
- **`musette=`** (na `accordion`): o quanto as palhetas desafinam entre si, em centésimos, de `0` (uma palheta só) a `50`. O de partida é `14`. Mais é o som que ondula da valsa musette; `0` é a sanfona limpa.
- **`muraiki=`** (no `shakuhachi`): o sopro forte, em que o ar passa da nota, de `0` (o sopro calmo, o de partida) a `1`. Veja [o sopro forte do shakuhachi](#o-sopro-forte-do-shakuhachi).

A sanfona, o bandoneón e a gaita de foles **não respiram** (o fole e o saco de ar seguram o som): não têm o aviso do fôlego, e a nota não se curva. A gaita de boca, as flautas e o sax respiram, e a gaita de boca curva a nota, como no blues.

<!-- figura: onda timbres="sax|sax voice=baritone|accordion|harmonica|bagpipe|panflute" titulos="sax: o alto|sax voice=baritone: o barítono|accordion: a sanfona|harmonica: a gaita de boca|bagpipe: a gaita de foles|panflute: a flauta de pã" nota=A3 titulo="Os sopros populares (o lá 3)" -->
![O sax cheio de harmônicos, a sanfona e a gaita de foles anasaladas, a flauta de pã quase pura](img/15-ondas-populares.svg)

```ferret
# Os sopros populares, dois compassos cada: o sax alto, o tenor e o barítono, a sanfona, o bandoneón, a gaita de boca, a gaita de foles com o bordão, a flauta de pã e o shakuhachi
song tempo=96 key=G
inst alto     sax
inst tenor    sax voice=tenor
inst baritono sax voice=baritone
inst sanfona  accordion musette=25
inst bandoneon bandoneon
inst gaita    harmonica
inst foles    bagpipe vol=-3
inst bordao   bagpipe vol=-9
inst pa       panflute
inst shaku    shakuhachi
chords c : I V
pattern g step=1/8 oct=4
  gaita : 1 . 3b>3 5 6 5 3 . | 1 - - - - - . .
pattern f step=1/8 oct=4
  foles  : 5 - 6 5 3 - 2 . | 1 - - - - - . .
  bordao : 1 - - - - - - - | 1 - - - - - . .  oct=3
section sa bars=2 chords=c
  alto : arp updown 1/8 oct=4
section st bars=2 chords=c
  tenor : arp updown 1/8 oct=3
section sb bars=2 chords=c
  baritono : arp updown 1/8 oct=2
section a bars=2 chords=c
  sanfona : chord x . x x . x x . oct=4
section b bars=2 chords=c
  bandoneon : chord 1/4 oct=3 gate=0.5
section c bars=2 chords=c
  play g
section d bars=2 chords=c
  play f
section e bars=2 chords=c
  pa : arp updown 1/8 oct=5
section f bars=2 chords=c
  shaku : arp up 1/4 oct=4
arrange sa st sb a b c d e f
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=dVLLbtswELzrKwbo1VbqV9AIUK9FT731viIpWYjMJUgqdYD-Tc499RP8YwVJSbYbRgIEYXZndobcT_jh4NhYdjBsxoGscitI7h0Enww5xw6CJFVgODqDBs8rMLzSbKHAaMhe_njWvALBkW5Z0yriWrJWl786FDrqPUEqNCzoDmh5UHFa4LCVl7eo1A40pgZzeYuD3JGexyOJY1841h28Ohmunx7xrF7rb0WvnY_2EB5H54QkownBC_dC1RFK1YZsH7zfVCdIpYYpEEBCsJU9a5xGp7xX9fYwa8SgrK9_qZAiAjiSPbHuBSU8JQbQUGd6o_DCQ73eTWpsJfH_xadUNFEOgCHdDqOfTYaTiRmvRySObKWDQIXv-FkY8l5ZjQ7OK1NvHr6Aha_3BSabFTYosWu-7nDAIw7YocRvbLBe3hLlotO-15liVThgPSmssc2qYI5Z3ZXC-64ZccCucEr4cPyOwq25eosUsRYF0r1XIGswGsm_NK7OFqLPENN6ZJk3I5sMc1mdLHm7kHN2562qEogzSpxvvvfG89PnpZs1Ng_7ZBsdeVV_Lg-LgMgImIFe0S0t8qOWdmlRuRbKx7_ObnPx477OxMX5viBrSXcq3HFY6yYcHgQkFNriHw&nome=guia-15-o-catalogo-de-timbres-15)

Os três saxes tocam o mesmo arpejo, cada um uma oitava abaixo do outro. A sanfona ganhou `musette=25`: mais desafinada que a de partida, ela ondula mais. A gaita de boca curva a terça (`3b>3`). O bordão da gaita de foles é outro `inst bagpipe`, uma oitava abaixo, na nota segurada.

## Os instrumentos do Japão

O koto e o shamisen estão nas cordas dedilhadas, o shakuhachi, nos sopros populares, o rin, nos teclados, e a percussão (o taiko, o shime, o tsuzumi, o kane, o hyoshigi e o grito, o `kakegoe`), nos [tambores do mundo](#os-tambores-do-mundo). Estes completam a cena:

| timbre | o que é | onde se ouve | faixa |
|---|---|---|---|
| `shinobue` | a flauta de bambu, clara | o festival | A4 a D7 |
| `nohkan` | a flauta do teatro nô: muito ar, e a nota sobe até o lugar | o teatro, o mistério | C5 a D7 |
| `hichiriki` | a palheta larga e forte, que entra por baixo da nota | a música da corte | G4 a A5 |
| `sho` | o órgão de boca: entra devagar, claro e parado | os acordes da corte | A4 a F#6 |
| `kokyu` | o shamisen tocado com arco: anasalado | a melodia triste | A3 a E6 |
| `biwa` | o alaúde: a corda que zumbe, a palheta que bate na madeira | o contador de histórias | E2 a E5 |

- Os cinco primeiros têm as opções dos sopros e das cordas da orquestra (`players=`, `vibrato=`, `attack=`, `release=`, `bright=`, `dyn=`). No `nohkan` e no `hichiriki`, a nota ligada (`art=legato`) já entra no lugar, sem subir. O `sho` soa soprando e puxando o ar: não respira, e a nota não se curva. O `kokyu` também toca com o dedo: `art=pizz`.
- A `biwa` tem as opções do shamisen: `decay=1.8`, `bright=0.72`, `tone=0.5` (a batida da palheta na madeira) e `buzz=0.6` (o zumbido, em todas as notas). O `art=legato` é a mão esquerda, sem a batida.

```ferret
# O Japão, dois compassos cada: a flauta do festival, a do teatro nô, a corte (o sho parado e o hichiriki), a biwa e o kokyu
song tempo=72 key=Am seed=9 room=1.8 target=-18
inst festival shinobue
inst teatro   nohkan vol=-2
inst corte    hichiriki vol=-2
inst boca     sho vol=-4
inst conto    biwa
inst arco     kokyu
chords parado : Asus2 Asus4
pattern f step=1/8 oct=5
  festival : 1 2 3 5 6>5 - 3 . | 2 3 2 1 1 - - .
pattern t step=1/8 oct=5
  teatro : 3 - - 5>6 - - - . | 5 - 3 2>1 - - - .
pattern c step=1/4 oct=4
  corte : 1 3>2 1 . | 2 3 1 .
pattern b step=1/8 oct=3
  conto : 1 - . 5, 1 - 3 2 | 3>2 - - . 1 1 5, 1
pattern k step=1/8 oct=4
  arco : 1 - 2 3 5>6 - 5 - | 3 - 2 - 1 - - -
section festa bars=2
  play f
section noh bars=2
  play t
section palacio bars=2 chords=parado
  play c
  boca : chord hold oct=4 vel=0.6
section historia bars=2
  play b
section triste bars=2
  play k
arrange festa noh palacio historia triste
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=ZZJLjtswEET3OkUB2UwASxnJn3EE0MBss8kZWhRtEZLZAkk7MODb5Aq5wVwsIClpYmejT1d38VVLX_ATP2j8-M0rtKwdJJ9Hco4dJLVUg3Ac6OIJLeOonNdXGlaIr16Rtwzz8ScUJFuv8MJwHWMkSy1DgdFp2Wmre_01dDX6F8Vyz_3tkjk2J3h1Hlm8VejVTbyf4ZRqxXdY5rMoiz082ZPyIi_3mTbOLxhwnTbcXFQqTziA4a4ngysPIq-SluCAT5oHuWFJQY3sUdjMc8YHy8idSmRlrEwJZMe2dXPgGu_u4qp43WQjea-swRHOq1GU3_Zg6cU2w2eGGiUqrLHF7rBFjjUK3GOlQokSOXIUi5P_32mKXWMde7eHXbzn0Sc5Vodyri1OcnbaRKdNhmlJAWh9CIfPIOU_Y80jwDqOhR3VkbXAdhUfAv49-iSUECVIi1H_aBTOj5tNPnEjMUlIcI_ZgtWUI3NKes0mrpHQkHWiyoBxoBuOi2q4e9L8oo00kNQ86UifUaTPOHfLDOnXqJOOjoc24eKqBvFa7Ba_TjvPVj_DNEuDt9p59ST3GVlL5qSmJIF4Jlsc02T2Fw&nome=guia-15-o-catalogo-de-timbres-16)

O acorde do sho é `sus2` e `sus4`, sem a terça: nem alegre nem triste, parado no ar.

### O sopro forte do shakuhachi

O **muraiki** é o sopro que estoura: o músico solta o ar de uma vez, o bambu chia, e a nota aparece no meio do vento. Por um instante ela treme, fora do lugar, e a oitava de cima aparece. Serve para o susto, o começo da luta, o alto da montanha.

- O `muraiki=` vai de `0` (o sopro calmo) a `1`. Com `0.4`, é um sopro mais áspero; com `0.7`, o vento já passa da nota no começo; com `1`, o começo é quase só vento.
- **A força da nota manda:** a fraca (`vel=0.3`) quase não estoura. A nota ligada (`art=legato`) não estoura, porque o ar já está passando: só chia.
- **Para misturar os dois sopros** numa frase, use dois `inst`, um calmo e um forte.

```ferret
# O sopro calmo e o forte na mesma frase: o vento responde
song tempo=66 key=Am mode=phrygian seed=8 room=2.4 target=-20
inst calmo shakuhachi
inst vento shakuhachi muraiki=0.8
pattern frase step=1/8 oct=4 bend=0.3
  calmo : 5 - - - 6>5 - 3 - | 2 - - . . . . . | . . 1 - 2 - 3 - | 5 - - - - - . .
  vento : . . . . . . . . | . . . 1' - - - . | 5 - . . . . . . | . . . . . . 1' -
section a bars=4
  play frase
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=bY9NasMwEIX3OsWDLrqyazuuCQYVeoKeYWJPbOFIIySlYMjhSy03yaIMDMOb783PC74QxQfBQBcrYAjOEhLDESxHSzgHitxD8M0uCQJHL25kFcVNSGy96K7Dwqv-tLAysvZzWCdDDpF51EcEEaubskWiMHHSRVMp42Lad8aZlutMw2yymvc8VNhrILMYXZVH5SklDi5fhZjY6_rtCBmSbnFiN-qqPCjso3u8o9ii-_itDihwQ7Mp5T1uW65RbJ3M_Pl2UmE_q3_yPbtL1K93PNv_gx6oijwkIw6EE4WoWwX4C635M0UhkJsYpH4A&nome=guia-15-o-catalogo-de-timbres-17)

Use pouco: um ou dois estouros por frase chamam a atenção; em toda nota, vira chiado.

## A voz: `vox`

O `vox` é o **coro sem letra**: um grupo de cantores que canta uma vogal. A voz é a garganta (um pulso com todos os harmônicos) passando por cinco ressonâncias da boca, as de cada vogal (os **formantes**). A nota grave usa as ressonâncias da voz de baixo; a aguda, as da soprano. A faixa é de C2 a C6.

| opção | padrão | o que faz |
|---|---|---|
| `vowel=` | `a` | a vogal: `a`, `e`, `i`, `o` ou `u` (ou um número de 0 a 4; `1.5` fica entre o e e o i). Numa seção, `vowel=a>o` anda de uma à outra |
| `players=` | `8` | quantos cantores, de 1 a 16, cada um com a sua altura, o seu vibrato e um começo até 40 ms depois. `players=1` é a voz sozinha |
| `vibrato=` | `0.2` | o quanto a voz balança, em semitons |
| `attack=` `release=` | `0.18`, `0.35` | o começo e o fim da nota, em segundos |
| `bright=` | `0.5` | o brilho, de 0 (escuro) a 1 (brilhante) |

<!-- figura: onda timbres="vox players=1 vowel=a|vox players=1 vowel=e|vox players=1 vowel=i|vox players=1 vowel=o|vox players=1 vowel=u" titulos="vowel=a|vowel=e|vowel=i|vowel=o|vowel=u" nota=A3 titulo="As cinco vogais do vox: a mesma nota, outros harmônicos reforçados" -->
![As cinco vogais: o a reforça os harmônicos do meio, o i reforça o primeiro e os altos, o u quase só os primeiros](img/15-ondas-vogais.svg)

É a melhor figura para entender o timbre: a nota é a mesma, a garganta é a mesma, e só a boca muda. Cada vogal reforça outros harmônicos. É assim que o ouvido sabe se você disse "a" ou "u", em qualquer altura.

```ferret
# O vox: o coro que abre a boca (vowel=a>o, depois o>i) e a voz sozinha por cima
song tempo=70 key=Dm
inst coro vox vol=-3
inst solo vox players=1 vibrato=0.35 vowel=o
chords c : i VI III VII
pattern s step=1/4 oct=4
  solo : 5 - - 6 | 5 - 3 - | 2 - - 1 | 2 - - .
section a bars=4 chords=c
  coro : chord 1/1 vowel=a>o gate=1
section b bars=4 chords=c
  coro : chord 1/1 vowel=o>i gate=1
  play s
arrange a b
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jVCxTsMwFNz9FSexgETamqQgRXImFk9s3V9cK7VI_IxtQlv141FjkZntdHp39-4e8IGZzy0YhiPj69uC-mhB6NkQHmf-saOijp9xtIFdAnfuCfeDma9IfHX-RAgcYdxEIrEfkO0UWL3t8Gkv6n0Szqdc_Gc-Y-ZRVXUhE4-FDCNdbExKYnZ9pMxqt6n3KPEszInjMcGghcNBQ2uNg9YiUM42eiSkbIOS2wZssmoEinWLPSpUeMVtQTUq3PCycHJFG5GsyY79vTbFpBqUQGUEyuNtYSC3EusmGChbJVd1_381d-5PjaU8kqAYyQ_L9uIX&nome=guia-15-o-catalogo-de-timbres-18)

O `vox` não canta palavras. Para a letra, ou para o coro gravado, use os Muse Sounds (`midi=choir voice=soprano sound=musescore`, no [capítulo 14](14-os-instrumentos-no-ferret.md#o-som-do-musescore-soundmusescore)).

## A bateria

A bateria toca **só em `pattern`**, com `x` (a batida) e `X` (a batida forte). Ela não tem nota: o `tune=` é a afinação da pele, em Hz.

| timbre | o que é | opções (padrão) |
|---|---|---|
| `kick` | o bumbo | `tune=48`, `decay=0.4` |
| `snare` | a caixa | `tune=185`, `decay=0.17`, `tone=0.4` |
| `clap` | as palmas | `decay=0.14`, `tone=0.5` |
| `hat` | o chimbal | `decay=0.045`, `tone=0.5` |
| `tom` | o tom: um bumbo mais agudo, que desce um pouco | `tune=110`, `decay=0.45`, `tone=0.3` |
| `cymbal` | o prato | `decay=1.4`, `tone=0.5` |
| `shaker` | o chocalho, o ganzá | `decay=0.08`, `tone=0.5` |
| `perc` | a percussão de mão | `tune=400`, `decay=0.15`, `tone=0.3` |
| `riser` | o ruído que sobe antes da batida voltar | `tone=0.6` |

- **`tune=`**: a afinação. No bumbo, a nota no fim da batida (a pele cai até ela); na caixa, a do corpo.
- **`decay=`**: quanto tempo a batida soa. No chimbal, curto é fechado e longo é aberto: `hat decay=0.3` é o chimbal aberto. No prato, `0.3` é curto e `2` é o prato de ataque.
- **`tone=`**: o caráter, de 0 a 1. Na caixa, `0` é mais corpo e `1` é mais chiado da esteira. No tom, o quanto da baqueta se ouve. No `perc`, `0` é a pele (a conga, o bloco de madeira) e `1` é o metal (o cowbell). No `riser`, até onde o filtro sobe.

```ferret
# A bateria: a batida com a virada nos três tons; depois o perc (a conga, o bloco e o cowbell), o riser que sobe e o prato
song tempo=100 key=C
inst bumbo   kick
inst caixa   snare
inst palmas  clap vol=-6
inst chimbal hat vol=-8
inst aberto  hat decay=0.3 vol=-10
inst ganza   shaker vol=-12
inst tom1    tom tune=180
inst tom2    tom tune=130
inst tom3    tom tune=90
inst conga   perc tune=220 tone=0
inst bloco   perc tune=900 tone=0.15 decay=0.05 vol=-6
inst cowbell perc tune=560 tone=1 vol=-8
inst subida  riser tone=0.8 vol=-6
inst prato   cymbal decay=2 vol=-8
pattern batida step=1/16
  bumbo   : x . . . . . . . x . x . . . . . | x . . . . . . . x . . . . . . .
  caixa   : . . . . x . . . . . . . x . . . | . . . . x . . . . . . . . . . .
  palmas  : . . . . x . . . . . . . x . . . | . . . . x . . . . . . . . . . .
  chimbal : x . x . x . x . x . x . x . . . | x . x . x . x . . . . . . . . .
  aberto  : . . . . . . . . . . . . . . x . | . . . . . . . . . . . . . . . .
  ganza   : x x x x x x x x x x x x x x x x | x x x x x x x x . . . . . . . .
  tom1    : . . . . . . . . . . . . . . . . | . . . . . . . . X x x . . . . .
  tom2    : . . . . . . . . . . . . . . . . | . . . . . . . . . . . X x x . .
  tom3    : . . . . . . . . . . . . . . . . | . . . . . . . . . . . . . . X x
pattern latino step=1/16
  bumbo   : x . . . . . . . x . . . . . . .
  conga   : . . . x . . x . . . . x . . x .
  bloco   : x . . x . . x . . . x . x . . .
  cowbell : x . . . x . . . x . . . x . . .
pattern sobe step=1/16
  subida : . . . . . . . . x - - - - - - -
pattern fim step=1/16
  bumbo : x . . . . . . . . . . . . . . .
  prato : X . . . . . . . . . . . . . . .
section a bars=2
  play batida
section b bars=1
  play latino
section c bars=1
  play latino
  play sobe
section d bars=1
  play fim
arrange a b c d
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=rVVbjpswFP1nFUfqTyt1UiBKlHHFR9VNzO_F8SRWwKa2MyVVVtRtdGMV2DiQkBn1oStEuOf42PflvMMXlOSEkcRA3U-5JXBdg_AiDW0JSls48-unhdPKfsZWNFpaaDTCcLzv2GpHH6FRVpprCGhw_b0UVfWh8xpphcG3o4DVpejhxpDTidVqByfqRhdZmuIgTsXXRCrrUB7rUgM4SH7wHk6yJQBWkRHe1VBVkwV4RQ1edFU8rAN3L-uSKuzJef_G-6kUxmn0_q3gdCrSxdIzstRTdqR-9Nvs6SBMwHKPOV1nALo33FGJItukEcmnyPKCLCfIYwD6nAE-hz2S52mXYFEEhk_mmPGYDoxFtooRpKtp8D7zo2WrdViWTbJhj2VX6lCeoLuZaPVlAsBPfT79jvmg0pBzwqihZ6wTTZF9ytYJYv0YWiwm1oZnsPMsY2QJYu3ZPU78Pt9lXNSGtvk_akOvsRjZ3HOJtJ3JwUVt6FA2v9_oNOdXGV5taObubK_b-cZzqza0P3tr55mzPU01vVr-t2pXml5t-W9qUTO2dUVOKv0HbX3VGGHA2YTRXq1oe-4w6mzCam9Hptf1880m-Mw7BtLfuuMwwuSzmcZ6GFtUeJb1TB7YvbEYD1t_gzA8vcG0gjupVf8PZGyRd0srOoW7JcKlh7MB9jWKMJ-Hw1eXh0jdXlGfZZ2QMaR2ojsEOLbJbw&nome=guia-15-o-catalogo-de-timbres-19)

<!-- figura: grade compassos=2 passo=1/16 titulo="A batida: um passo por casa, os dois primeiros compassos" -->
![A grade da batida: o bumbo, a caixa e as palmas juntas, o chimbal nas colcheias e a virada descendo nos três tons](img/15-grade-bateria.svg)

Na virada, os três tons descem (`tune=180`, `130`, `90`), do agudo para o grave, como numa bateria de verdade. Depois, o `perc` vira três instrumentos só com o `tune=` e o `tone=`: a conga (a pele, `tone=0`), o bloco de madeira (agudo e curto) e o cowbell (o metal, `tone=1`). No quarto compasso, o `riser` sobe por meio compasso (ele dura o tamanho da nota escrita: `x - - - - - - -`, oito passos), e o prato marca a volta.

## Os tambores do mundo

Quinze tambores e sinos de todo lugar, cada um com **dois toques**: o `X` é o aberto, o grave, o do centro da pele, e o `x` é o outro (o abafado, o agudo, o da borda). O `X` também é mais forte, como em toda a bateria. Eles tocam só em `pattern`.

| timbre | de onde | o `X` | o `x` | `tune=` | `decay=` |
|---|---|---|---|---|---|
| `surdo` | o grave do samba | aberto | abafado | `58` | `1.1` |
| `zabumba` | o bumbo do forró | a maceta | o bacalhau (a vareta embaixo) | `78` | `0.5` |
| `alfaia` | o tambor do maracatu | a mão forte | a mão fraca | `88` | `0.6` |
| `tamborim` | o tamborzinho do samba | aberto | abafado | `620` | `0.16` |
| `pandeiro` | a pele com platinelas | o polegar na pele | as platinelas | `170` | `0.22` |
| `cuica` | o tambor que geme | o grave | o agudo | `260` | (a nota escrita) |
| `agogo` | os dois sinos | a boca grave | a boca aguda | `640` | `0.6` |
| `conga` | o tambor alto de Cuba | aberto | abafado | `205` | `0.5` |
| `bongo` | os dois tamborzinhos de Cuba | a hembra (o grave) | o macho (o agudo) | `300` | `0.3` |
| `cajon` | a caixa de madeira do flamenco | o grave, no centro | a borda | `88` | `0.28` |
| `djembe` | o tambor da África do Oeste | o grave, no centro | o tom, na borda | `72` | `0.28` |
| `tabla` | os tambores da Índia | o bayan (o grave, que sobe) | o dayan (a nota) | `95` | `0.7` |
| `darbuka` | o tambor do mundo árabe | o dum (o grave) | o tek (a borda) | `110` | `0.45` |
| `bodhran` | o tambor da Irlanda | aberto | abafado | `82` | `0.5` |
| `taiko` | o tambor grande do Japão | o don (o centro) | o ka (o aro) | `68` | `1.3` |
| `shime` | o tambor pequeno e esticado do Japão | a batida seca | a baqueta que só encosta | `265` | `0.2` |
| `tsuzumi` | o tambor de ombro do teatro nô | o pon: a nota **sobe** depois do toque | o ta, seco e agudo | `235` | `0.42` |
| `kane` | o pratinho de bronze do festival, na mão | o centro, que soa | a borda, abafada | `1180` | `0.9` |
| `hyoshigi` | os dois blocos de madeira do kabuki | o estalo | o toque leve | `1450` | `0.17` |
| `kakegoe` | o grito dos músicos | o "iyo", que sobe | o "ho", curto | `220` | `0.75` |

- **`tune=`** é a nota da pele do `X`, em Hz; o `x` vai junto. `inst segunda surdo tune=70` é o surdo de segunda, mais agudo.
- **`decay=`** é o tempo que a pele soa.
- **`tone=`** (`0.5`) é o brilho do toque: `0` é a mão macia, `1` a baqueta dura.
- **A cuíca** só tem o `tune=`: ela soa o tamanho da nota escrita, e `x - -` segura o gemido.

Para tocar um estilo inteiro sem escrever cada batida, o `rhythm` escreve a parte de cada tambor (o [capítulo 18](18-os-geradores.md#a-bateria-que-se-escreve-sozinha)).

```ferret
# Os tambores do Brasil, um compasso cada: o surdo com a segunda, a zabumba, a alfaia, o tamborim, o pandeiro, a cuíca e o agogô
song tempo=100 key=C
inst surdo    surdo
inst segunda  surdo tune=70
inst zabumba  zabumba
inst alfaia   alfaia vol=-4
inst tamborim tamborim
inst pandeiro pandeiro
inst cuica    cuica
inst agogo    agogo
pattern p1 step=1/8
  surdo   : x . . . X . . . | . . . . . . . .
  segunda : X . . . x . . . | . . . . . . . .
  zabumba : . . . . . . . . | X . . x X . x .
pattern p2 step=1/8
  alfaia   : X . x X . x X x | . . . . . . . .
  tamborim : . . . . . . . . . . . . . . . . | X . X . . X . X . X . . X . X . step=1/16
pattern p3 step=1/16
  pandeiro : X x x x X x x x X x x x X x x x | . . . . . . . . . . . . . . . .
  cuica    : . . . . . . . . . . . . . . . . | x - - - X . . . x - - - X . . .
pattern p4 step=1/8
  agogo : X . x . X x . x | X . x . X x . x
section s1 bars=2
  play p1
section s2 bars=2
  play p2
section s3 bars=2
  play p3
section s4 bars=2
  play p4
arrange s1 s2 s3 s4
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jZJNboMwEIX3PsWTuk1oIKitkNi0B-g22wFchBowwqYiVa7UXW-Qi1X-wU5I1FaW8PO8secbmzu8SihqCzFwiUrgeSDZ7FcYW5Si7UlKgZIqyiAgx6ESOgyC5PXYVbQC4ZOKsS2MpP0bNbSCcGc2rdY9dRVvBqEzyvH0VRI4BKgW9embSdHVULztRR5vNnjnh_yFNZ1Urh5ghYvZui4GNXY8f9xYz4FgFjZqmYBZfIh9vk6tN1N6YcMzsBc2XI5NqQ-ywp1ei9owGsF6UooPHfoYUvE-j--fGHwjGSZEZuzcfHSzHzrbtZj5rOmX7LnpbOnh6PZPZp4QBbrknM5fUOYS5-90s6C_s-uKtwl2vuPrlcOIHwLb9iyI8BSZAZoc2K35-BcPQ3jC_8BPWJsRnuFiHZDTi-s0f8R8l5HBiwzeIsIkL1UjOsgYBQ0yT3S_ezqgj4OXLL0keNultw1euvRSRsNAXc11PZno3TJlPw&nome=guia-15-o-catalogo-de-timbres-20)

O surdo e a segunda conversam: o `X` aberto de um cai onde o outro está abafado. A cuíca segura o gemido no `x - - -`.

```ferret
# Os tambores do mundo, um compasso cada: a conga, o bongô, o cajón, o djembê, a tabla, a darbuka, o bodhrán e o taiko
song tempo=96 key=C
inst conga   conga
inst bongo   bongo
inst cajon   cajon
inst djembe  djembe
inst tabla   tabla
inst darbuka darbuka
inst bodhran bodhran tone=0.7
inst taiko   taiko
pattern p1 step=1/8
  conga : x . x X . X x . | . . . . . . . .
  bongo : . . . . . . . . | x x X x x x X x
pattern p2 step=1/8
  cajon  : X . x . X X x . | . . . . . . . .
  djembe : . . . . . . . . | X . x x X . x x
pattern p3 step=1/8
  tabla   : X . x x . x X x | . . . . . . . .
  darbuka : . . . . . . . . | X . . x . x X .
pattern p4 step=1/8
  bodhran : X x x X x x X x x X x x | . . . . . . . . . . . . step=1/12
  taiko   : . . . . . . . . | X . . X . X X X
section s1 bars=2
  play p1
section s2 bars=2
  play p2
section s3 bars=2
  play p3
section s4 bars=2
  play p4
arrange s1 s2 s3 s4
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=dZFNboMwEIX3nOJJ3Ua0ENQfJFY9QLdsB7AIIXgQdiQi5TLddtvegItVxgYSksiS38hvxt94_IQvBU1Nxp1QKBjNURa8wbFBzk1LSjFyKigGIWdZ0gaMjGU5_Jkop_3wK01U7EWTDT8bEDRlBzJBQV12rF1JseuGbwkBhqaqZk-xLKFF03Ly8YpanJJPr5JKWw5g1R4ZIgNWXRbtWZoso_Zo7EHAqT0bmwGsujTb1qQTodh1JGfVLEXy4r9Nt1Q1j7eYzlvSWnQSbQClRZsEz--eaxcxevjokcJHOsZn-NfLc-9AvHZwRj_W9pMurPCKZR8fj5h-RD2GubHco9nyftKFtr2kTTOM53zfdXkX58b7iOcvE1p40SVv-oPYTeJ2v-HOy10ThB7mX3vcSepGl3pK5LpiCRUgo04lpr490AltsHjh2gsXb7v2tosXrb3Io64jWQrDU6GpVpH3Dw&nome=guia-15-o-catalogo-de-timbres-21)

O bodhrán toca em tercinas (`step=1/12`: doze passos por compasso, três por batida), o jeito da música irlandesa, com um pouco mais de baqueta (`tone=0.7`).

## Em resumo

| família | timbres | opções próprias |
|---|---|---|
| os quatro de sempre | `pluck`, `bell`, `pad`, `bass` | `decay=` `bright=`; `voices=` `detune=` `width=` `attack=` `release=` `cut=` `res=`; `env=` `sub=` `drive=` |
| a máquina `synth` e os nomes prontos | `synth`, `lead`, `strings`, `supersaw`, `chip`, `wobble`, `reese`, `acid`, `sub` | `wave=` `duty=` `voices=` `detune=` `width=` `attack=` `decay=` `sustain=` `release=` `cut=` `res=` `env=` `glide=` `vibrato=` |
| a máquina `fm` | `fm`, `keys`, `organ` | `ratio=` `index=` `attack=` `decay=` `sustain=` `release=` `vibrato=` |
| os teclados | `piano`, `harpsichord`, `clavinet`, `marimba`, `vibraphone`, `xylophone`, `gamelan`, `gong`, `rin` | `decay=` `bright=`; `pedal=` (piano), `motor=` (vibrafone) |
| as cordas da orquestra | `violin` `viola` `cello` `contrabass`, e o naipe `violins` `violas` `cellos` `basses` | `players=` `vibrato=` `attack=` `release=` `bright=` |
| os sopros da orquestra | `piccolo` `flute` `oboe` `clarinet` `bassoon`, `horn` `trumpet` `trombone` `tuba`, e `horns` `trumpets` `trombones` | os das cordas |
| a percussão da orquestra | `timpani` `harp` `celesta` `glockenspiel` `chimes`; na bateria, `bassdrum` `cymbals` `triangle` | `decay=` `bright=`; `tune=` `decay=` `tone=` |
| as cordas dedilhadas | `nylon` `steel` `guitar` `cavaco` `banjo` `mandolin` `sitar` `koto` `shamisen` `oud` `kalimba` | `decay=` `bright=`; `drive=` (guitarra), `buzz=` (sitar e shamisen), `tone=` (shamisen) |
| os sopros populares | `sax` `accordion` `bandoneon` `harmonica` `bagpipe` `panflute` `shakuhachi` | os das cordas; `voice=` (sax), `musette=` (sanfona), `muraiki=` (shakuhachi) |
| os do Japão | `shinobue` `nohkan` `hichiriki` `sho` `kokyu` `biwa` | os das cordas; na biwa, `decay=` `bright=` `tone=` `buzz=` |
| a voz | `vox` | `vowel=` `players=` `vibrato=` `attack=` `release=` `bright=` |
| a bateria | `kick` `snare` `clap` `hat` `tom` `cymbal` `shaker` `perc` `riser` | `tune=` `decay=` `tone=` |
| os tambores do mundo | `surdo` `zabumba` `alfaia` `tamborim` `pandeiro` `cuica` `agogo` `conga` `bongo` `cajon` `djembe` `tabla` `darbuka` `bodhran` `taiko` `shime` `tsuzumi` `kane` `hyoshigi` `kakegoe` | `tune=` `decay=` `tone=` (a cuíca, só o `tune=`) |

## Para experimentar

1. No exemplo do [`synth`](#a-máquina-synth), troque o `wave=sine` da primeira seção por `wave=noise`. A melodia vira um chiado, mas um chiado que sobe e desce.
2. No exemplo do piano, ponha `pedal=0.5` na segunda seção: o meio pedal, entre o seco e o borrado.
3. Troque o timbre de um instrumento de qualquer exemplo por outro da mesma família, sem mudar mais nada: `inst piano keys` por `inst piano organ`, `inst nylon nylon` por `inst nylon cavaco`. Se a nota sair da faixa do novo, o `--check` avisa; mude o `oct=`.
4. No exemplo do `vox`, troque o `vowel=a>o` por `vowel=u>a`, e o `players=1` do solo por `players=3`.
5. Monte um baixo seu a partir do `synth`: comece de `inst baixo synth wave=square cut=600 env=3 decay=0.2 sustain=0.4` e mude uma opção por vez.

**Próximo:** 16. Os acordes no Ferret.
