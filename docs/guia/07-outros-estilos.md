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
