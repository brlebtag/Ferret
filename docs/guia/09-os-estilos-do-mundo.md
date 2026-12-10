# 9. Os estilos do mundo

O [capítulo 7](07-outros-estilos.md) fez o lo-fi, a pista, o chiptune e a bossa com o que o Ferret sempre teve. Este capítulo vai mais longe, e cresce a cada versão: cada estilo novo traz o que ele pede de diferente. Começa pela música eletrônica, em que o som se mexe no tempo da música.

## O som que balança: o trance

No trance, o tapete não fica parado: ele abre e fecha no ritmo, picado em semicolcheias. E o filtro do arpejo vai e volta devagar, abrindo e escurecendo a cada compasso:

```ferret
# Trance: o tapete picado e o arpejo com o filtro que balança
song tempo=138 key=Am seed=8 room=2 target=-14
inst bumbo   kick  tune=48 decay=0.35
inst chimbal hat   decay=0.2 tone=0.6 vol=-11
inst tapete  supersaw chop=x.xx.xx.x.xx.xx. duck=bumbo vol=-6
inst arpejo  synth wave=saw+square voices=2 decay=0.18 sustain=0 cut=900~4200@1/1 lfo=tri echo=1/8. vol=-5
chords pista : i VI III VII
pattern batida
  bumbo   : x . . . x . . . x . . . x . . .
  chimbal : . . x . . . x . . . x . . . x .
section a bars=4 chords=pista
  tapete : chord hold oct=4
  arpejo : arp up 1/16 oct=6
  play batida
arrange a loop=a
```

- **`supersaw`** são sete serras abertas no estéreo, um pouco desafinadas entre si: o som largo do trance. É um nome pronto, como o `lead`: um `synth` com as opções já escolhidas.
- **`chop=x.xx.xx.x.xx.xx.`, o recorte:** o volume abre no `x` e fecha no `.`, um passo por letra. O compasso se divide pelo número de letras: 16 letras no 4/4 são as semicolcheias. O tapete segura o acorde (`chord hold`), e o recorte faz o ritmo.
- **`cut=900~4200@1/1`, o balanço:** o filtro vai de 900 a 4200 Hz e volta, uma volta a cada compasso (`@1/1`). O `~` é a onda; o `@` é o tempo de uma volta, uma duração como no `step=`.
- **`lfo=tri`** é o jeito da onda: em linha reta, sobe e desce. O padrão é o `sine`, redondo.

O exemplo **trance** (Arquivo › Exemplos) tem a música inteira, com a quebra em que o balanço acelera.

## O balanço, opção por opção

O balanço vale em cinco opções. No `cut=` e no `res=`, ele anda dentro da nota: um acorde segurado abre e fecha. No `vol=`, no `pan=` e no `echo.mix=`, ele gira como um botão na mistura:

```text
inst baixo  synth cut=300~2400@1/8 res=0.5     # o filtro vai e volta a cada colcheia
inst tapete pad vol=-14~-6@2/1                  # o volume cresce e some a cada dois compassos
inst sino   bell pan=-0.6~0.6@1/1 lfo=tri       # o sino passeia de um lado para o outro
inst eco    pluck echo=1/8. echo.mix=0.1~0.5@1/2
```

- **Os jeitos (`lfo=`):** `sine` (redondo, o padrão), `tri` (em linha reta), `square` (pula de um valor ao outro: metade da volta em cada), `saw` (sobe e pula de volta), `down` (desce e pula de volta) e `random` (um valor sorteado a cada volta, pelo `seed=`). Os pulos levam uns 4 ms, sem estalo.
- **O relógio é o da música:** as voltas caem junto com o compasso. Numa seção que freia (`tempo=140>110`), o balanço freia junto.
- **No `inst`, ele vale na música inteira**, menos nas seções que escrevem a mesma opção. **Numa seção, vale só ali**, e o tempo dele pode andar:

```text
section subida bars=4 chords=pista
  baixo : root 1/4 cut=300~2400@1/8>1/32   # as voltas aceleram até a batida voltar
section drop bars=8 chords=pista
  baixo : root 1/4 cut=300~2400@1/16 lfo=square
```

## O dubstep: o baixo que balança

O `wobble` é o baixo do dubstep: ele já vem com o filtro indo e voltando a cada colcheia (`cut=250~2400@1/8`). Na segunda seção, o balanço dobra e pula:

```ferret
# Dubstep: a batida pela metade e o wobble, que dobra o balanço no segundo compasso de cada par
song tempo=140 key=Fm seed=4 target=-14
inst bumbo  kick tune=45 decay=0.5
inst caixa  snare tone=0.5 reverb=0.3 vol=-3
inst chimbal hat decay=0.03 vol=-4
inst baixo  wobble res=0.55 drive=2 vol=-3
chords c : i i VI VII
pattern meia
  bumbo   : x . . . . . . . . . x . . . . .
  caixa   : . . . . . . . . x . . . . . . .
  chimbal : x . x . x . x . x . x . x . x .  vel=0.3..0.5
pattern linha oct=2 step=1/8
  baixo : 1 - - 1 - 1 - - | 1 - 1 - 1 1 3 -
section a bars=2 chords=c
  play meia linha
section b bars=2 chords=c
  play meia linha
  baixo : cut=250~2400@1/16 lfo=square
arrange a b loop=a
```

- **A batida pela metade:** a 140, a caixa cai só no terceiro tempo. O som parece ter a metade do andamento, e o baixo corre por cima.
- **Escrever o `cut=` troca o balanço do `wobble`:** na seção b, a linha `baixo : cut=250~2400@1/16 lfo=square` vale só ali.

## O drum and bass: o reese

O `reese` são duas serras graves desafinadas, que batem entre si: o grave se mexe sozinho. Um balanço lento no filtro abre e fecha ele a cada dois compassos:

```ferret
# Drum and bass: a batida quebrada a 174 e o reese, o grave que bate em si mesmo
song tempo=174 key=Em seed=6 target=-14
inst bumbo  kick tune=50 decay=0.3
inst caixa  snare tone=0.45 vol=-3
inst chimbal hat decay=0.03 vol=-7
inst baixo  reese cut=700~1600@2/1 vol=-4
inst tapete pad cut=1400 reverb=0.5 vol=-12
chords c : i VI
pattern quebrada
  bumbo   : x . . . . . . . . . x . . . . . | x . . . . . . . . . x x . . . .
  caixa   : . . . . x . . . . . . . x . . . | . . . . x . . . . . . . x . . x?
  chimbal : x x x x x x x x x x x x x x x x | x x x x x x x x x x x x x x x x  vel=0.25..0.5
section a bars=4 chords=c
  baixo  : root 1/2 oct=2
  tapete : chord hold oct=4
  play quebrada
arrange a loop=a
```

## O acid: o 303

O `acid` é o baixo ácido: a serra, o filtro que canta e a nota que escorrega da anterior (o glide). A força de cada nota é o acento: com `vel=0.4..1`, as notas fortes abrem mais o filtro. Um balanço lento por cima abre a linha aos poucos:

```ferret
# Acid: o 303 com o acento na força (as notas fortes abrem mais o filtro) e o filtro que abre aos poucos
song tempo=126 key=Am seed=2 target=-14
inst bumbo   kick tune=50 decay=0.3
inst chimbal hat decay=0.18 tone=0.6 vol=-11
inst acido   acid drive=1.5 vol=-4
chords c : i
pattern batida
  bumbo   : x . . . x . . . x . . . x . . .
  chimbal : . . x . . . x . . . x . . . x .
pattern linha step=1/16 oct=2 vel=0.4..1
  acido : 1 1' . 1 3 1 . 1' 1 . 5 1 . 1' 7, 1
section a bars=4 chords=c
  play batida linha
  acido : cut=250~1400@2/1
arrange a loop=a
```

## O trap: o 808

O `sub` é o grave longo e afinado do trap (o 808): a onda pura, que escorrega de uma nota para a outra. O chimbal faz os rufos com `x3` e `x6`, e o tapete cresce e some com o balanço no `vol=`:

```ferret
# Trap: o grave longo do 808 que escorrega de uma nota à outra, o chimbal com rufos e o vol que balança no tapete
song tempo=140 key=Cm seed=9 target=-14
inst bumbo   kick tune=42 decay=0.5
inst palma   clap reverb=0.35 vol=-4
inst chimbal hat decay=0.03 vol=-10
inst grave   sub vol=-2
inst tapete  pad cut=1800 reverb=0.6 vol=-14~-6@2/1
chords c : i i VI V
pattern batida
  bumbo   : x . . . . . . x . . x . . . . . | x . . . . . . . . . x . . x . .
  palma   : . . . . . . . . x . . . . . . . | . . . . . . . . x . . . . . . .
  chimbal : x . x . x . x x3 x . x . x x x . | x . x . x . x . x x3 x . x . x6 .  vel=0.3..0.6
pattern grave step=1/8 oct=2
  grave : 1 - - - - - 1 - | - - 5, - - - 1 - | 1 - - - 6, - - - | 5, - - - - - 7, -
section a bars=4 chords=c
  tapete : chord hold oct=4
  play batida grave
arrange a loop=a
```

## O recorte que sorteia: o glitch

Com `x?`, o passo abre metade das vezes, sorteado a cada passo pelo `seed=`: o recorte nunca repete igual, e o mesmo arquivo dá sempre o mesmo som. Numa seção, o recorte muda só ali, e `chop=x` deixa o compasso inteiro aberto:

```text
inst tapete supersaw chop=x.xx.xx.x.xx.xx.
section quebra bars=4 chords=pista
  tapete : chord hold chop=x            # na quebra, o tapete para de picar
section glitch bars=4 chords=pista
  tapete : chord hold chop=x?x?x?x?x?x?x?x?
```

O recorte age antes da sala e do eco: o som fecha, e a cauda deles continua.

## Na música com loop e no jogo

- **O balanço precisa fechar a volta.** Se o loop acaba no meio de uma volta, a emenda daria um salto, e o Ferret avisa: "o balanço do cut= de baixo não fecha a volta". Um tempo de volta que cabe nos compassos do loop (`@1/8`, `@1/4`, `@1/1`) sempre fecha.
- **Na música do jogo** (o `.tres` do Godot), cada trecho sai com o balanço e o recorte no lugar, e os trechos emendam em fila como na música inteira.
- **No MIDI e na partitura,** só as notas saem: o balanço e o recorte ficam no som do Ferret.

## Para conferir

- **A folha** desenha a onda de cada balanço na faixa da opção (com o tempo e o jeito escritos ao lado), e cada instrumento com `chop=` ganha uma faixa com o volume abrindo e fechando.
- **O `--at 9`** diz quantas voltas cada balanço dá no compasso 9: "baixo cut=250~2400@1/8, neste compasso 8 voltas".
- **O `--diff`** diz quando um balanço mudou: "baixo cut=: 200~3000@1/16 square → 200~3000@1/8 square".
- **No estúdio**, o instrumento ganha o quadro "O balanço e o recorte" (o `lfo=` e o `chop=`); a opção que balança vira um campo de texto, onde se escreve o balanço inteiro.
