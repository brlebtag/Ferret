# 9. Os estilos do mundo

O [capítulo 7](07-outros-estilos.md) fez o lo-fi, a pista, o chiptune e a bossa com o que o Ferret sempre teve. Este capítulo vai mais longe, e cresce a cada versão: cada estilo novo traz o que ele pede de diferente. Começa pela música eletrônica, em que o som se mexe no tempo da música, depois vai ao MuseScore, com os instrumentos gravados dos Muse Sounds (o jazz) e o som dele na mistura (o coral), e chega aos tambores do Brasil e do mundo, com os ritmos que têm nome: o samba, o baião, a clave cubana, a bossa, o reggae.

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

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=fZBNbtswEIX3PMUDuiwiS45iqAIGaJfaF9mPqInFWOIwJOWfTa_Tg_RiRSzbuxYk8AacN5iP7wt-RvZWWigyB8mC4CwPCoGCY5B3hdUZijc35aj4WAQ9T-z__GaT1O-RZQ5K1XODg1zox4wkMlCDqDrTFpnjXjI9VbVxPmX0y9wrgIOzByAvXqhuMIjlC5XF88vqsqObe54wcgYe3S2yeqGy2OGoEz1V1eq-oSMtQWLiE-yogc7Feb03xbDYA637r-O7dfr2TaSLzyNOfBRKfPqaPhaOgqM6K4m2D4iqQVpSZuephF0yfSvLX_W2LL9XmwrTm1KODmJHpWrTFOuqF2NHjUNCcCkzWji8dui6Dq9dZwLnLNGj5-wGNniE1OKM4nr-oQaPqNr_-T7VJLHZqQej55ioxspEVyaDe4zt-o5RpwFqM9UG95DazwJLQLWpdtfmzgBh4ssdnmNkvxcwJtVAbP4C&nome=guia-09-os-estilos-do-mundo-1)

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

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jVLRitswEHzXVwz0tfbZjlOKQdCHUsgP3PtK3ktEZK1PknMJHP2dfsj92OE4zhUKRxESy2qYnRnpC35OJmUeOxAMZdcTRvaEgTP1DIbgRYzx_BXPE6MXEwkCQ57C2x9BECTeT6EXWBlGSknQMyzNRBRVkrBH5mEUXbcVjnzRvwYk5l63yBT3nHVRt8qFlGGmwQhwdPaIPAXW7RY9W7roqtwuEEvuTEAKFBlZAs9XiHziaHRVbnASr4vNDXxwgyGPA-U7T3WDrCPJnQU3j4icZr4t-uhOrJuVzR4k9gkWHRwcHnd43O3USDlzDBjYkcKqHh3OKP9Zf_UUVhvoPsOt2JuLhfezjRP7OYSynPNa5XkXDgSxWTeYn1rXD99nuVfnHWoUKK7nUr3e6xo1NihUYpudhOsPiUk3WOLQVgGjp8s1gGXMHWv-A_uhwU5ZN9vqd9NW1Y_6of4G_yQ6PU8UWVGMFPY8j4cXGTWpdw&nome=guia-09-os-estilos-do-mundo-2)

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

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=hZLPasMwDIfvfoof7LpmTpq2EDDbYTvsBXZXHNGaJlZmO6WFsmcfadqusH_oZPmzZH32HZ7D0IF8g5pirECoKbmG8D5wHaghEPJVCYYgMEe-h2AdaMcjMcIM7hAdOo6dqCh-jcRdL2Y8tuWDeekQmRuzRKKw5mRmeamcjwn10NUCbJ3dIg2ezUKjYUsHo7P5hFhyewKip8BI4tnorFxgJ62ZXZCN62pqsaF0Pa3nE7I6NyK3F0wDwA7JrLT-yJdaPxUP-USer5So58ToqTlxeak1Au841EZn5755oexGQhNhUcHh7VX1lBIHf7WmcBkOFfbIvsVt7vgLcc0qXDyg-rHC7fr4D7F_HMudnVWnNn_F8V8CO26NzopFlulsoSLb5MSfflKIpsTkytjRyfQOFYJIQv5QQGwyhcLFezXR2EjbnPZKBfQtHb7MUgjk1wxCK9IbUp8&nome=guia-09-os-estilos-do-mundo-3)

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

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=fY9BTuswEIb3PsUvsQAkGuI0LSiSJTjKxBlaq4kn2JOKbrgOB-FiT2l4EZv35MXnsT_N_HODVx-6BoJtuYWXAQLyHFUQCW-Svr8Id5QRRSnPD8oZ1CYeMFDIELyFXpPcg9c73ie-OiDJGGXykk2WeIDyMIqz1R4nvrjXAZm5cxWU0oHVbWxtQsyKdhpaAXAK_gSdIrtdiY49XVxZbBfHH8PQUo8j6fpln6ES2ZXFHmfp3cbaRSYfurnhTHQpnNnZYrc4tfFHSV2GR4NgRlLlFNGSho4M1jANPlBczz9osIZq_ufNXMf0IR4JWXl09tHuIV5dhTP3rizqorAGP-EbWNhbFLDYws68vWL3t3h6gDWZvQaJILSUsqux7Oa8AcaeLj9rLWN_9faTumpXftq6LF-qR2soJYoHBqEXGR2ZPw&nome=guia-09-os-estilos-do-mundo-4)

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

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=hZHBrpswEEX3_oordRt4kJA0RbJUqavuq7cfzJSgGIbaJkqkqN_SXT_k_VhFnJA0T1U1AuzxmfHlzgd8czSUEDSODgwrfSOoBdtsix8jg70R57gh1IyxI_QSCG-_IGNwtIDA7NquIgsjHdz4XTwYgoPYS31Flvq331MdAg0cWHnpGwTuBtF5kWHPJ_2lg2eu9ScEcg0HneSFansfUI1dJQD2rdkjjD3rYomaDZ10lq4jM5DtCICxNMDxgV2ls3S1nkTo5NroJnNHYa7PVhHJs8hEDwA_VvFgGfNRODBQDTMGnW-z7H7R5tqk-JlsPi9fcmV24moPgxItWrx-xasaKAR2PSoKbU0K84-VOCJ9iOPDO8b5iXjHKcwWlP_gHrv9h1CYvYra7s9x9bi5fM9PyDO2QQoc2E4DSdMs3cxORLN94EHnL1uICXqpcE2XyJHMMa3Pl9V68VfqBm1u6fOdmOLjAonybEIrPQgVOa8LxPloo3CbbBlz2ImtL0qKyVNLp-u8oipFzlHfMAhWZNCk_gA&nome=guia-09-os-estilos-do-mundo-5)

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

## Os Muse Sounds: o jazz no MuseScore

O piano, o sax e a bateria de jazz ainda não têm uma conta no Ferret: aqui, o piano é o `keys` e o sax é o clarinete com vibrato. Mas o MuseScore Studio tem os dois gravados, nos Muse Sounds (de graça, pelo Muse Hub). O `midi=` escreve na [partitura](08-orquestra.md#para-o-musescore) o instrumento de verdade, e o MuseScore toca com o som gravado:

```ferret
# Jazz: o swing, o contrabaixo que anda, o piano no contratempo, a bateria e o sax tenor com o tema
song tempo=150 key=Bb seed=7 room=1.3 swing=0.64 swing.step=1/8 target=-16

inst baixo    contrabass art=pizz midi=basses vol=-1
inst piano    keys     midi=piano decay=1.6 vol=-9
inst sax      clarinet midi=sax voice=tenor vibrato=0.18 reverb=0.3 vol=-4
inst conducao cymbal   midi=ride decay=0.9 tone=0.75 pan=0.35 vol=-15
inst chimbal  hat      decay=0.05 pan=0.35 vol=-15
inst bumbo    kick     decay=0.3 vol=-5

group bateria : conducao chimbal bumbo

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

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=dVPBbqMwEL37K5601-JCg6FF8mVv3Q_ofQAr9RZs1nbSJMrHr2xD0q60WMIwM-_Nmxn7B37R5dLBwn9qs3-AxWBNcNSTPln8OSiQGSnaF03GwmwBQc2LfQChp6CcJqhIQicEZazDYGdYBDUT89bskcJlJUp8qLP82cMrNcoWztpZVnyX88uSN3X-5D6oRVaPzwjk9irIomoY08YHZG3ATar3IBfkoi8XzHrUMpqUx9FOsqgyKMsHYn4f9xyZzaMa6Cwr3mTIS4bEatIzTOS0USFDovlo9aBkLvWoe0fBypJXz3DqqFwvS77LVHWmGqwZDwNZDOe5p2nL7vSo1uQlf0GwRsmStwILmcgh1hLEyvKuM_qdQla2Ycv_QfrD3Oey9fDxDbIKFIztnT0stzl2X8Su-RIJY8O7daOHD_FIuBEdtG7x1uJ1pt8t3l5bXL-bCsYWCkE5gyX2CNtQGe5ZOpxQ4JRW3nFUkyx5LTgveSNi8FZ5Bw6OU3qnneFeY3dzbGtlEncd8UjeZMAOQe4Y0qgjtUCDFs8o0KDAFTUKPGGHOnlqXLFDkRZPdoEr2vTfQKBI3usXRJG4coxAnfxPyVLdePK6_qOcM-bVELQ16Y45L6sGeQJym0CsPd2FDp80faB6rFNFTwzree8y5N6u9R2jauwpxPMmxNqmXWq4iA1fJjqvM0uXmJFzZPYKhMnaRRL7Cw&nome=guia-09-os-estilos-do-mundo-6)

- **`midi=piano` e `midi=sax voice=tenor`:** na partitura, o piano dos Muse Keys e o sax tenor dos Muse Woodwinds, escrito uma nona acima, como o músico lê. O `voice=` é o naipe: o sax `soprano`, `alto` (o de sempre), `tenor` ou `baritone`, e o coro (`midi=choir`), que pede o naipe. No Ferret, o som não muda.
- **`group bateria : conducao chimbal bumbo`:** o grupo de bateria junta as peças numa pauta só, o "Drumset", que o MuseScore toca com o Drum Kit. Ele não toca numa seção: cada peça continua no `pattern`. O `midi=ride` faz do prato o de condução (o de sempre é o de ataque).
- **`midi=basses`:** os Muse Sounds não têm o contrabaixo sozinho, só o naipe; com o `contrabass` sem o `midi=`, o MuseScore tocaria o baixo com o som básico dele.
- **Os outros nomes:** os teclados (`upright`, `harpsichord`, `wurly`, `hammond`), as guitarras (`guitar`, `nylon`, `steel`, `ebass`), a marimba, o vibrafone e o xilofone, o corne inglês e o clarone, e a percussão de cada pauta (`conga`, `bongo`, `timbales`, `cuica`, `claves`, `guiro`, `maracas`, `tambourine`, `cowbell`…). A [referência](referencia.md#os-instrumentos-dos-muse-sounds) tem a lista, com a faixa de cada um, que o `--check` confere.

Para ouvir o MuseScore tocar e saber se cada parte usou os Muse Sounds:

```text
ferret jazz.ferret -o jazz.musicxml --musescore-check
```

```text
o MuseScore Studio tocou a partitura (jazz_musescore.wav, 28,6 s), com os Muse Sounds nas 4 partes
```

Quando uma parte toca com o som básico, o Ferret diz qual e o conserto: o timbre sem instrumento de verdade pede um `midi=`; o chimbal sozinho pede o grupo de bateria; o instrumento que devia tocar e não tocou pede a coleção dele no Muse Hub.

## O som do MuseScore na mistura: o coral

Até aqui, o MuseScore tocava a partitura à parte, e o som do Ferret continuava o dele. Com `sound=musescore` no `inst`, o som daquela parte vem do MuseScore, com os Muse Sounds, e o Ferret mistura com o resto, como um instrumento dele:

```ferret
# Coral: as vozes femininas cantam o tema, as masculinas seguram os acordes, e o piano anda no arpejo
song tempo=76 key=D seed=5 room=1.5 target=-16

inst mulheres pad  midi=choir voice=women attack=0.3 release=1.2 pan=-0.2 vol=-5 sound=musescore
inst homens   pad  midi=choir voice=men attack=0.4 release=1.2 pan=0.2 vol=-9 sound=musescore
inst piano    keys midi=piano decay=2.2 vol=-5 sound=musescore

chords hino : I V vi IV | I IV V I

pattern tema step=1/4 oct=4
  mulheres : 3 - 2 1 | 2 - 5 - | 6 - 5 3 | 4 - - - | 3 - 4 5 | 6 - 5 4 | 5 - 2 - | 1 - - -

section a bars=8 chords=hino
  homens : chord hold oct=2
  piano  : arp up 1/8 oct=3 vel=0.3..0.45
  play tema

arrange a loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=dVJBbtswELzzFQP0GimWLLmJAJ7Siz_g-5baWkwkrsClXLjQ4wtKSIqiDXhYYmcwOzvkF7xIpLEDKW7yixU_ePLBB1I4CokmCBJP9JAZE6lbxg1Uvi4xowpyEnvWBzAEs6cgoNATco0zv4pRCdesMov9esIb3-03KHNvW0SRyVZli0TxyskW1ckYHzRhWsaBIytm6oHJ9966QXzETbxj-1MmDqCUyL3ZQ3lE5JFJ2VZljZmCLQ5ljZuMtmihsoTeTouyOom8DxiyggKfDPhLvvlH_kP9-f_qexBAXld39b3Vs6O7rT83Z9wgsVcMPgg6nHHBzeN8wYpzLhecjZkpJY5hexto4tlWjw3EJdsY_MmuwxEFalRYUaNAiwIrTtvtiBUNiu2sG69B-4E2WDd2vaHVzjNG2SUvAYTvFNU-YTdrs1mD90y7vY1Bxn4zVRu8J9LlX4FlRvX4tGFH3HjMT1iWh7JpM3Ok-7aZMRQjhSuDMIrMlsxv&nome=guia-09-os-estilos-do-mundo-7)

```text
ferret coral.ferret -o coral.wav
```

```text
o MuseScore tocou mulheres, homens e piano com os Muse Sounds (7,5 s): o som ficou em coral.musescore
coral.wav: 29,3 s (25,3 s de música + 4,0 s de cauda), -16,0 LUFS, pico -2,7 dBFS
```

- **O MuseScore toca cada parte sozinha,** pela partitura dela: o coro com o naipe do `voice=`, o piano dos Muse Keys. Ele toca sem a sala dele; a sala é a do Ferret, a mesma dos outros instrumentos.
- **O som fica guardado** na pasta `coral.musescore/`, ao lado da música. Da próxima vez, o Ferret usa o guardado, e o MuseScore só toca de novo a parte cujas notas mudaram. Mudar o `vol=`, o `pan=` ou a sala não pede o MuseScore.
- **O volume vem acertado:** o Ferret põe o som do MuseScore no volume do timbre (o `pad`, o `keys`), e o `vol=` vale por cima. Por isso a música fica equilibrada com ou sem o MuseScore: sem ele (e na página do GitHub), cada parte toca com o timbre, e o Ferret avisa.
- **Na página,** o som do MuseScore chega no modo pasta (`npm run web -- --dir pasta`): enquanto o MuseScore toca, a parte toca com o timbre, e a linha de baixo diz; quando ele termina, a página calcula de novo, sozinha.
- **O loop, a música do jogo e os canais** valem como sempre. No `--stems`, o canal de uma parte do MuseScore ganha um aviso: sozinho, ele é quase o som do instrumento, e a licença dos Muse Sounds deixa usar a música feita com eles, e não distribuir o som avulso. Antes de pôr num jogo vendido, confirme com a Muse Group.

A [referência](referencia.md#a-parte-do-musescore-soundmusescore) tem o resto: o que vale na parte (o eco, o `duck=`, o `chop=`) e o que não vale (as opções do timbre, o `loose=`, a bateria numa pauta).

## O samba: os tambores e os ritmos com nome

No samba, cada instrumento da bateria tem a sua parte: o surdo marca o 2, o tamborim faz o teleco-teco, o pandeiro anda em semicolcheias. O Ferret tem esses tambores (o `surdo`, o `tamborim`, o `pandeiro`, o `agogo`, a `cuica`), e o `rhythm samba` escreve a parte de cada um:

```ferret
# Samba: a bateria inteira pelo rhythm samba (o surdo, o tamborim, o pandeiro, o agogô, a cuíca) e o violão que anda
# Cada instrumento toca a parte dele no samba: o rhythm escolhe pelo timbre (surdo, tamborim…) ou pelo nome da
# parte (rhythm samba segunda). Um compasso de 4/4 aqui são dois de 2/4. O --at mostra a parte de cada um em x e .,
# para copiar num pattern e mudar à mão.
song tempo=98 key=D seed=11 room=1.0

inst surdo     surdo    vol=-6
inst segunda   surdo    tune=70 vol=-9
inst tamborim  tamborim pan=0.3 vol=-13
inst pandeiro  pandeiro pan=-0.25 vol=-14
inst agogo     agogo    pan=0.5 vol=-14
inst cuica     cuica    pan=-0.45 vol=-13
inst ganza     shaker   pan=0.15 vol=-16
inst cavaco    pluck    decay=0.5 bright=0.8 pan=0.2 vol=-7
inst violao    pluck    decay=1.4 bright=0.4 pan=-0.15 vol=-4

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
  play bateria
  play cuica

arrange a b loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=zVRLbtswEN3rFA_IJgFixU6UODGgVbvJqoui2Y-pgUxY5CgklcZd9SgFAnTXXW_gm_QkBU1J_qQHqBbCI-cN5808UWf4TGZJCxCWFNhpgraBtSO03AjcahNWBj6ScC7wnavkEoJAZilOm4hbshVrt9unWurt70sQVLf9pegCDMGLlmb7JnjuGGQrys7wgapYywfXGbZBEEQRCC25wKi4YVhJhRcYhbBX0qw4iQvaLB3jvBc1SPrz_ecFpEscK4axK5gOPj_qyHPd2YoucnwxUGJa8l5QMYqrAvTcafgouxLt4-71VZHjEyYTCjDigzsUDBU76gzY4BWM_DIVJShpNTnYzqClENhZMExXkcP2B8z2TfLMi60R2LRSPtxjzZvyIzxzVc5mcCKmnOXTLIvzSh4gPiN6kaac3PXh1NNhOHSWy_k00R4SbZgW9qglW07zm0Sb3STeYC72KPIm0_z6tmcWiRmtT7pGlE484alOK9rxRtSfWNwe167JfktMv6I1u_HE2UDse1b0QipVbDq1jqBiRZtd8aXT9SqU0_y-z75OyfOUG79N-lfuLC_2ucWgcShdZJlaias8nFSEBR7x9DiH1nM8zbNsMLq_VdmBG4ujWxUjg2PHkWE_O7DoXe5oyrvIaMK7yDjWk8goeudLNvhzyvKsgha7-2U4X94jzaGMc4hJyYtF2sYrcrz27z3ar0WFskBNgcv0AXATQZ5P87sMgzsLfKVmjdlVsUu4iZ03tBnHO4pa_kei-mWaZkbOka05jg2NSFtS9hc&nome=guia-09-os-estilos-do-mundo-8)

- **`rhythm samba`** escolhe a parte pelo timbre: o `surdo` toca a do surdo de primeira, o `tamborim`, o teleco-teco. Para outra parte, escreva o nome dela: `rhythm samba segunda` é o surdo de segunda, que responde ao de primeira.
- **Os dois toques:** em cada tambor novo, o `X` é o toque aberto (o grave, o centro da pele) e o `x` o outro (o abafado, o agudo). No surdo, o `x` do 1 é abafado e o `X` do 2 é aberto; no pandeiro, o `X` é o polegar na pele e o `x` são as platinelas.
- **Para mudar à mão:** `ferret samba.ferret --at 1` mostra a parte de cada instrumento em `x` e `.`. Copie a linha num pattern e mude o que quiser.

## Os outros ritmos com nome

Um ritmo para cada estilo, cada um com as partes dele:

```text
pattern baiao
  zabumba   : rhythm baiao        # a maceta e o bacalhau
  triangulo : rhythm baiao        # o triângulo nas semicolcheias
pattern salsa
  clave     : rhythm son 2-3      # a clave do son, o lado 2-3
  conga     : x . X X x . X . x . X X x . X X
pattern bossa
  bumbo     : rhythm bossa
  aro       : rhythm bossa        # a clave da bossa, no aro da caixa
pattern reggae
  bumbo     : rhythm onedrop      # o bumbo e o aro só no 3
  aro       : rhythm onedrop
```

O `rhythm` tem o samba, o partido-alto (`partido`), o baião (`baiao`), as claves do son e da rumba (com o lado `3-2` ou `2-3`), o `tresillo`, a `bossa`, o reggae (`onedrop`), o reggaeton (`dembow`) e a bulería do flamenco (`bulerias`, em 12/8, com as palmas e o `cajon`). Os tambores são quinze: os do Brasil (o `surdo`, a `zabumba`, a `alfaia`, o `tamborim`, o `pandeiro`, a `cuica`, o `agogo`) e os do mundo (a `conga` e o `bongo` de Cuba, o `cajon`, o `djembe`, a `tabla`, a `darbuka`, o `bodhran` e o `taiko`). A lista inteira, com as partes de cada ritmo, está na [referência](referencia.md#os-ritmos-com-nome).

Na partitura, cada tambor ganha a sua pauta, e o MuseScore toca 11 dos 15 com os Muse Sounds (o agogô, o cajón, o djembê e a tabla, com o som básico dele).

## A dança dos Bálcãs: o compasso ímpar, o rubato e a fermata

Muita música do mundo não cabe no 4/4. Nos Bálcãs, a dança é em 7/8, contada em grupos: um-dois, um-dois, um-dois-três. E a música começa solta, sem andamento fixo, e acaba segurando a última nota. O `meter=` e o `beats=` numa seção mudam o compasso só nela; o `rubato=` faz o andamento respirar; a `fermata=` segura o último tempo:

```ferret
# Uma introdução livre, uma dança em 7/8 contada 2+2+3 e um fim que segura
song tempo=120 key=Dm seed=9
inst clarinete clarinet art=legato
inst sanfona   organ vol=-5
inst baixo     bass cut=500 vol=-4
inst darbuka   darbuka vol=-6

chords livre : i iv V i
chords roda  : i i iv V
chords final : V i

pattern canto step=1/8 oct=4
  clarinete : 5 - - 6 5 4 3 - | 4 - 6 - 1' - - 7 | 7# - 2' - 1' 7 6 5 | 5 - - - - - - .

pattern tema step=1/8 oct=4
  clarinete : 1' . 7# 1' 2' 1' 7# | 6 . 5 6 7# 6 5 | 4 . 5 6 5 4 3 | 2 3 4 5 6 7# .
  darbuka   : X . x . X x x

section intro bars=4 chords=livre rubato=0.25
  sanfona : chord hold oct=3 vel=0.35
  baixo   : root hold
  play canto

section danca bars=4 chords=roda meter=7/8 beats=2+2+3
  sanfona : chord . x . x . x x oct=3 vel=0.55 gate=0.6
  baixo   : root x . x . x . . gate=0.6
  play tema

section fim bars=2 chords=final tempo=120>90 fermata=2
  sanfona : chord hold oct=3 vel=0.4
  baixo   : root hold

arrange intro danca fim
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jVNLbtswEN3zFA_IwotUiixLdiKAXfUKLbIdSWOHiES6JGUogG_TRQ7iixUiLdtNP6gIAeTMm5nHN8M7fO0JSntr2uH0fvph0KmD5U8YekJL-vRO4B6bh0c0RntqCfl9fr8CY-ixVT2-DwzHu8GScEbv4LnfG7nMM7zym_zSwzG38kko7TyajqzS7PmyA1kvO96RNxHiSG-NJgDG7kjjYDqZlNFXkxoNpq8m59AMXpZZFiFFhLRk6-F1Cp93wbsWonkxtnXxfqigoA74BjXbrWkJ0R48s32rNHWoAlTsyXu2Gg1pb-A87-Xy4RGm8bIQuLlehRIJEqxRosAKCY4owjnBchFcGxyxuUOCfBGNm4A-niPnlV6reu7p30WXC6RT0uViyjrlvMMRa6QosZ4OsUJxNkRuR-RYoZghqcCNihWekWJEimeMGIVw3HhldBwa1GSdLBC1klFbO9TkjczSvBS49LOKILyYrg3cVzhwJ7N0NaHmzlawxvgAEsC-o7eo9bVuS7qhD3VD73r2bOU0qTWTdzLM6R8IxNvEf_yFSVliR55llq5_pzTeBKa3uEByas2V4_QuAsN8Zhin6PI2Pj9l2LLtyZPM_0ek4i8aCbKW9I7P7YjibFUvfgI&nome=guia-09-os-estilos-do-mundo-9)

- **`meter=7/8`** vale só na dança: a introdução e o fim ficam no 4/4 do `song`. O pattern da dança tem sete colcheias por compasso, e o ritmo escrito do acorde (`. x . x . x x`) também.
- **`beats=2+2+3`** diz onde caem os tempos fortes. No começo de cada grupo, o acorde toca um pouco mais forte, e o `euclid` toca forte. Os grupos somam sete, o número de cima do compasso. Outras contas comuns: `beats=3+2+2` (o 7/8 começando pelo grupo longo), `beats=2+2+2+3` (o 9/8 dos Bálcãs), `beats=3+3+2` (o 8/8 que soa como o tresillo).
- **`rubato=0.25`** faz a introdução respirar: em cada frase de quatro compassos, o andamento segura no começo, corre no meio e segura no fim, numa curva sorteada pelo `seed=`. A frase dura o mesmo que sem rubato, então a dança começa no mesmo lugar. `0.1` é de leve; `0.3`, muito.
- **`fermata=2`** segura o último tempo do fim: ele dura três. O andamento cai ali, então todos os instrumentos seguram juntos. Com o `tempo=120>90`, a música freia e depois segura.

Na folha, a faixa das seções mostra `danca 7/8 (2+2+3)`, `intro rubato` e `fim fermata`, e os compassos da dança ficam mais curtos. Na partitura, o 7/8 vai escrito com os grupos em cima, o rubato com a palavra e a fermata no fim, e o MuseScore toca no mesmo relógio do Ferret. O `exemplos/balcas.ferret` é a música inteira, com a darbuka e o pandeiro.

Os compassos ímpares têm um cuidado: o pattern de 4/4 (dezesseis semicolcheias) não cabe no 7/8, e o Ferret avisa ("7 por compasso no 7/8"). Escreva um pattern para cada compasso, ou use o `euclid`, que fecha o compasso sozinho (`euclid 3 7`).

## O blues: a nota que se curva

No blues, a guitarra não toca a terça menor nem a maior: ela sai de uma e estica a corda até a outra. É o bend. No Ferret, a nota que se curva é escrita com `>` dentro do passo: `3b>3` sai do `3b` e chega no `3` durante a própria nota.

```ferret
# Os doze compassos: a linha do I, a do IV e a do V, com o shuffle e a guitarra que curva a nota
song tempo=88 key=A seed=12 swing=0.66 swing.step=1/8
inst guitarra pluck decay=2.4 bright=0.65
inst baixo    bass cut=500 vol=-8
inst bumbo    kick decay=0.3 vol=-6
inst caixa    snare vol=-10

chords linha1 : I7 I7 I7 I7
chords linha2 : IV7 IV7 I7 I7
chords linha3 : V7 IV7 I7 V7

pattern shuffle step=1/8
  bumbo : x . . . x . . .
  caixa : . . x . . . x .

pattern frase1 step=1/8 oct=4 bend=0.12
  guitarra : . . 3b>3 - 1 - . . | 4>5 - - - 3 1 . . | . . 3b>3 - 1 - 7b, - | 1 - - - . . . .

pattern frase2 step=1/8 oct=4 bend=0.12
  guitarra : . . 6 - 4>5 - 3b - | 4 - - - . . . . | . . 3b>3 - 1 - 5 - | 5>6>5 - - - - - . .

pattern frase3 step=1/8 oct=4 bend=0.12
  guitarra : . . 5 - 7b>8 - - - | 6 - 4 - 3b>3 - 1 - | 1 - 3b>3 - 5 - 3 1 | 5, - - - . . . .

section i bars=4 chords=linha1
  baixo : walk 1/4 oct=2
  play shuffle frase1

section iv bars=4 chords=linha2
  baixo : walk 1/4 oct=2
  play shuffle frase2

section v bars=4 chords=linha3
  baixo : walk 1/4 oct=2
  play shuffle frase3

arrange i iv v loop=i
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=lZJPj6sgFMX3fIqTvG11_N_GhCZvOavZdQ9KLakFn2CnnfTDvwjEzrSzadSA9x5-HC73Dz4MWv0l0OjTwIzRpgZDL9WBodV4X8GPOwg_261mKTTMYdrve-Hi3SQtG0eGf5NAM41nBgalLSNGqw5WnAZNNxscxZX-hRGipWkG8ylVR5O4qvw0NlYMNH3bEKmMvUOHfmqOaEXDrjSLC_BRdgc7Lyy9kjN50QDAmTFoJkvLJMFZ9zQKLD6duFMc5YJK4txrKq9pmLywWWMUG4VPpQkhzUGPrfE1SVHjfb28P3LZnNut_feUzVHjntytCRmYtWJUSyGX0yPYrXFB7J4wEgST9ffoPN5p-5EZkS4w6MbSAlyoliZxmhHc6-opOd_miJAicr83FNsSkXtypCH2IFzzFSLc3DwKC-MnF9kLLipEYeOcO3TxE_3soXSyclstdoP8wUX-govSnW27CbCbt-VMLfv6U4dAGap0Q7l6rIURjZVaQYKz0dACvh2ob6T5ll3b1vhk_RHpW-H8za6Gnl2XtvAX-g13_o2XvcbL7rxfcflruJyQuYqqE5CzwTN6rQcqyX8&nome=guia-09-os-estilos-do-mundo-10)

- **`3b>3`** é o bend de meio tom, da terça menor até a maior: a nota azul do blues. **`4>5`** sobe um tom, como a guitarra que estica a corda do 4 até o 5. **`5>6>5`** sobe e volta: a nota se divide ao meio, sobe na primeira metade e desce na segunda.
- **`bend=0.12`** diz em quantos segundos a nota chega na outra: 0,12 s é o bend rápido da guitarra. Sem ele, a nota leva um quarto da duração dela para chegar, um deslize mais lento. O `-` depois da nota segura a nota de chegada.
- **O aviso da nota fora do tom** olha onde a curva chega: o `3b` é de fora do tom de lá maior, mas o `3b>3` chega no `3`, e o Ferret não reclama.
- **Os doze compassos** são três linhas de quatro, cada uma com o seu `chords=`: o I, o IV e o V, com a sétima (`I7`), que dá o som do blues. O `walk` faz o baixo andar pelas notas de cada acorde.

A curva vale no `pluck`, no `synth` e nos nomes prontos dele (o `lead` de um solo, o `sub` do 808 que desce), no `fm`, no `pad`, no `bass`, nas cordas e nos sopros da orquestra. O mesmo `>` serve para a música árabe e a indiana, em que a voz e o violino deslizam de uma nota para a outra (`5>4` com `bend=0.4`, devagar). Na folha, a nota é desenhada subindo; no MIDI, vai no pitch bend; na partitura, vira o glissando, que o MuseScore toca. O `exemplos/blues.ferret` é a música inteira, com o órgão e o chimbal.

O `glide=` do `synth` é outra coisa: ele escorrega da nota de antes até a nova (o slide). O `>` curva a própria nota. Os dois andam juntos: a nota que vem depois de uma curva escorrega de onde a curva chegou.

## O rock: a guitarra com o amplificador

A guitarra do rock é uma corda, um captador e um amplificador que distorce. No Ferret, ela é o `guitar`, e o amplificador é o `drive=`: `0` é limpo, `3` já suja, `8` é pesado. O acorde do rock é o de quinta: a fundamental, a quinta e a oitava, sem a terça. É o `chord power`.

```ferret
# Rock: duas guitarras pesadas em acordes de quinta (abafadas no verso, abertas no refrão), o baixo, a bateria e
# um solo com a distorção mais baixa. O amplificador é o drive=: 0 é limpo, 3 suja, 8 é pesado. O chord power toca
# a fundamental, a quinta e a oitava do acorde de cada compasso; o art=mute é o abafado com a palma da mão.
song tempo=132 key=E mode=minor seed=7 room=0.8

chords verso : i i VI VII
chords refrao : VI VII i i

inst base   guitar drive=8 pan=-0.45 vol=-1
inst dobra  guitar drive=8 pan=0.45 vol=-1
inst solo   guitar drive=4 reverb=0.3 echo=1/8. echo.mix=0.15
inst baixo  bass cut=700 vol=-2
inst bumbo  kick
inst caixa  snare vol=-1
inst chimbal hat vol=-6
inst prato  cymbal vol=-9

pattern batida
  bumbo   : x . . . . . x . x . x . . . . .
  caixa   : . . . . X . . . . . . . X . . .
  chimbal : x . x . x . x . x . x . x . x .
pattern entrada
  prato   : X . . . . . . . . . . . . . . .
pattern frase step=1/8
  solo : 5 . 7 8 7 - 5 . | 3 5 3 . 1 - - . | 5 . 7 8 7 - 8 . | 10 - 8 7 5b>5 - - .

section verso bars=4 chords=verso
  play batida
  play entrada
  base  : chord power x x x x x x x x art=mute
  dobra : chord power x x x x x x x x art=mute
  baixo : root 1/8
section refrao bars=4 chords=refrao
  play batida
  play entrada
  play frase
  base  : chord power x - - - x - x -
  dobra : chord power x - - - x - x -
  baixo : root 1/8

arrange verso refrao loop=verso
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jZTBbtswDIbveoof6GUDEs9pmiXz4N126GnADsWutKU0WizTk-QsBfY2PQx7jrzYIMlOk7TFBkKA9JOSP1Gkr_CV620B2ZPDfa89WUsOnXIkyUEZUM1WKgep8KPXrSe8oYrW0d0ydso6noAqZX1SrFrbwyO_nYBRkd4HLyryymqCElfoDRw3jJoNCFI7z_bw-_DIMKRd3EMZvoBM1-i1rkmyxeEPGNLqnSoL5GHZaNPxBHO4_jtNsApa5Oawud6wlej4p7LwXJO4AmHdt5KMaj01AWq4jwKBtacdQfJw33DdmiQFyI6c449gkPWl6b1KMCkL4zU6agxBEszhkTPhuL2HV6bjcja_xlY9lJ9hWKrS6JYtnFKyXMIymzLPVkJEXpfSiQIaGne3uLu9HT0hrRRcSQ4RQujWeVTkFDC83pCjFTpqy2me3Syw46aczlKs5MrSi7HPQuMbXYTewKqdslWZZ3OoesPl7N0qi7PM6H2ZZ7PFCKX3jMDmUPe-XOZ5Ov168PemYmCr620S6vDsgGvJqjOOeqNNRQ025JP-PumdJc9A_RC90fNBiI68V7YNBaclCYwfQoE9sqPtT8ZgAiMDiqP67WTPyTrEDljF2VkvjCOSar2lyDSgo3h2_oUd965teGTnVRcyLpBep8ACGZZYYYlpnP_CHAvMkWGGKaZROY1ZRWWWx-kSi-rTIsUJ4VTtNbdDCVZkXXmT2siVUQvgDT08pTaunm6V6rA4a739hY0tJDCU4n-Hp4IqQst4hByMvENjnAMn8V_EcRlT-yr-NNo-jVepL6OewYrwX23v1ZDdgblh7obc_gU&nome=guia-09-os-estilos-do-mundo-11)

- **`chord power x x x x x x x x`** toca o acorde de quinta de cada compasso, no ritmo escrito. Ele sai do acorde da seção (`i`, `VI`, `VII`): mude o `chords=`, e a guitarra muda junto. A fundamental fica entre o mi 2 e o ré# 3, onde a guitarra toca o acorde de quinta; `oct=3` sobe uma oitava.
- **`art=mute`** é o abafado: a palma encosta nas cordas perto da ponte, e a nota para logo, escura. No verso, o abafado; no refrão, o acorde aberto, que segura (`x - - -`).
- **As duas guitarras** tocam o mesmo, uma de cada lado (`pan=-0.45` e `pan=0.45`): cada nota sai do seu sorteio, e as duas soam como dois guitarristas.
- **O solo** tem menos distorção (`drive=4`), o eco do rock (`echo=1/8.`) e uma nota que se curva no fim (`5b>5`).
- **Na folha**, a guitarra fica do médio para cima (de uns 600 a 2.800 Hz): a caixa do amplificador corta o grave, e o baixo e o bumbo ficam com ele.

## As cordas do mundo

As outras cordas beliscadas têm o corpo de cada instrumento. Elas tocam como qualquer timbre: num pattern, num arpejo, no `strum`.

```text
inst violao   nylon               # o violão de náilon: a bossa, o choro, a música clássica
inst folk     steel               # o violão de aço: o folk, o sertanejo
inst cavaco   cavaco              # o samba e o choro
inst banjo    banjo               # o bluegrass, o country
inst bandolim mandolin            # o choro, a música italiana
inst sitar    sitar buzz=0.6      # a Índia: a ponte que zumbe
inst koto     koto                # o Japão
inst oud      oud                 # o mundo árabe e a Turquia
inst kalimba  kalimba             # a África, e a trilha de jogo calma
```

O fim da nota escrita abafa a corda: `1 - - -` soa a semínima inteira, e `1 . . .` só o passo. O `decay=` diz quanto tempo ela soa sem abafar, e o `bright=`, o dedo (`0`, macio) ou a palheta (`1`). O sitar e o oud combinam com a nota que se curva (`5>4` com `bend=0.3`). A [referência](referencia.md#as-cordas-beliscadas-e-a-guitarra) tem o que cada uma tem de seu.

## O piano: a corda dura e o pedal

O piano é uma corda batida por um martelo. A corda dele é grossa e dura: os harmônicos ficam um pouco acima do lugar, e é isso que faz o piano soar piano. Cada nota tem duas ou três cordas, um fio desafinadas, e o som cai em dois tempos. No Ferret, ele é o `piano`, e o pedal é o `pedal=`.

```ferret
# Piano: a mão esquerda no arpejo com o pedal, a direita canta o tema, e o andamento respira (rubato=). O piano é
# a corda dura (os parciais um pouco acima da série), duas ou três cordas por nota e o martelo: a nota forte é
# mais brilhante. O pedal= deixa a corda soar depois do fim da nota: 1 é o pedal inteiro, 0.5 o meio pedal.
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

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jZOxbtswEIZ3PsUPZGkASY1sSQ4EcOzgqZ2ynyQ6YWvxWJIKGsBv0yl9Db9YQUpy4AxBoEHEz8P__Xcn3eCHJsMtCOP5L0P535NyA8EwyFn1k9HzCIZVAx0zEAbtlA6EnkwgMIIaKYMCg8xAozKB4ZS32hG-uKmjwPK2wHfYCML5VdyA0HOEDFMsYg9LrtekPaYRlqeeQb0eCQPBn1-dVrcZhok8eEJw539-NvCw7GA4UAowkgvqmJpJ2oFdUDNxjOad08cnMkGlOLEhiUHpP3QJ5JkcBmVZewyMgx4xzGYtSpxf10FAm6C04wx3RR3JSi83hfBsHuNULMtdg1_qRX7r4JUaZI1lHndFWcMxj7IsGiH6J3aDB6HFHs8a-wc8rGKHFlrjId2sYszVpjLssRdCGx_eVjcPeu6vxDMfZV7BkpF55M7F6xavimMvsS6VCUshKGfSgkv4oKwsv96D-yBrgYtDixo5cmyxQY4SOU5osiSV2KZ3lKqrog1O2GXLZb0enlXKUBR3xa6-4m8-4lfJOE_WiXxaLXdZEuukzVk22KJCjQYn3C_c5pqfAty_BThoQ8ePAjQLYw1yStQlwDqAcjnlFyV_98z4KtIbIbzqg2YDQkfOywrz7iUJvK26jT8pJos12HZx2aYmYkx7pJd5hxfL7p1l9ynLFKy-stxcLOMXeW0alYNyIwWS1ecyR0B1AaSxC0HOkXlUcQ6gyBH_AQ&nome=guia-09-os-estilos-do-mundo-12)

- **`pedal=1`** na mão esquerda deixa as notas do arpejo soarem juntas, como o pianista que segura o pedal. Sem ele, o fim de cada nota abafa a corda. A mão direita tem o meio pedal (`pedal=0.5`): a nota segura um pouco depois do fim, sem embolar o tema.
- **A força** (`vel=0.5..0.75`) muda o volume e o brilho: o martelo forte acende os agudos. O tema da segunda parte é mais forte e mais brilhante.
- **O `rubato=`** faz o andamento respirar em cada frase de quatro compassos, e a **`fermata=4`** segura o último tempo da música.

## Os outros teclados: o funk, o minimalismo e o gamelão

```text
inst clav   clavinet               # o funk: o clavinete picado (art=mute, o abafado)
inst cravo  harpsichord            # o barroco
inst mar    marimba                # o minimalismo: a marimba no arpejo rápido (arp up 1/16)
inst vibra  vibraphone motor=4.5   # o jazz e o lounge: o vibrafone com o motor
inst xil    xylophone              # o desenho animado
inst gam    gamelan                # Bali e Java: o bronze que bate
inst gong   gong                   # o gongo do fim da frase
```

O clavinete e o cravo são cordas: o fim da nota abafa a corda. As barras (a marimba, o vibrafone, o xilofone, o gamelão e o gongo) soam até sumir, como a celesta. No gamelão, cada nota são duas barras, uma um pouco acima da outra, e o som ondula (o ombak); as escalas dele, o pelog e o slendro, ainda não estão no Ferret. A [referência](referencia.md#os-teclados) tem o que cada um tem de seu.

## O forró: a sanfona e o baião

A sanfona é uma caixa de palhetas: o fole empurra o ar, e cada lâmina vibra num buraco. Cada nota tem três palhetas, uma no lugar e duas um pouco desafinadas, e o som ondula: é o musette, o som do forró e da valsa de Paris. No Ferret, ela é o `accordion`, e o `musette=` diz o quanto as palhetas desafinam.

```ferret
# Forró: a sanfona canta o tema e faz o acorde, a zabumba e o triângulo tocam o baião (rhythm baiao), e o baixo anda
# na fundamental. A sanfona tem três palhetas para cada nota, uma no lugar e duas um pouco desafinadas: o musette=
# diz quanto (em centésimos); 0 é uma palheta só, e o som ondula mais quanto maior. O modo mixolídio (o 7 abaixado)
# é o som do Nordeste.
song tempo=112 key=G mode=mixolydian seed=3 room=0.6

chords roda : I I IV V
chords volta : IV I V I

inst sanfona  accordion musette=16 pan=0.1
inst acordes  accordion musette=16 vol=-8 pan=-0.2
inst zabumba  zabumba vol=-6
inst triangulo triangle pan=0.35 vol=-8
inst baixo    bass vol=-5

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

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=lVPLbtswELzzKwbwJQEs1ZItJ3ChQy8tcmlvua9E2hYqclWSCuLAX9OeUqCnfIJ-rCBlq0mDFCgIQavd5cw-RjN8ZGuHpw0IjsyWDaEm4wkMrzRBYUsPYFDNVqo5CA9U9boKEYa3zfDd7PqW4bkmDUZFzfCDcWH3B7_X4ZP4ch6zK2ruGWQkiRkMYdsbSVoZT22KDxO_VxreDj8dOmr3ylMwbKhLEgx7mqPXwULb78hCQfbk0Gt03NcMqRxtG0OS3AYM3TvlvSrFDLJ5wLeejGdcKI1aGT88ukazu3yPBYbHCHxihRuexroda7CRfUvQ1LgzhKaGbYov0CwZurnndvglG8YF4woUuiXJl2IWgEcUyfgc5ui8SoVjswvNdlxmWY6v6lB-CliqjFgH2ZCBU0qWS1hmXS7StRD1nq10sCwJG9yEc4vbs_uOWx_9t7jBLW6EaIzz02hBddhjw2YaS7ZGR6ZcpNmYOi7avZF6x22ZXMcbySLNxytnRUxGzFqPQW8bOikkWq068S2LE9qYN4oDQEXOjZFCiI68V9ZELWZwXnVl9u4aXPtyJTD1tUGBBAXWuEKCNQocsUISzxIJciQ4IkOCDHn0rLDEMfrPJ0WKO9WGKafpIr0uXpDn_yJfRcBAH4pY4RgpltE3go9UefSFSH4q523yib0ir8Sf2QIbPP-3BJ6N-FVomio2yCJLMY-v7PS8cITOciGcqn3YO6Ei68oVRnGVQXMC6Fo6xKrGrQhMmtmMmThPaXnqaRV6KooJuPoLOKr2FXL-H8iCrCWzU6Hm-LTMXUniNw&nome=guia-09-os-estilos-do-mundo-13)

- **`musette=16`** dá a sanfona do forró; `musette=0` é uma palheta só, mais limpa, e `musette=30` ondula muito, como a sanfona francesa.
- **A zabumba e o triângulo** tocam o baião pelo `rhythm baiao`: a maceta e o bacalhau na zabumba, o triângulo forte no contratempo.
- **O `mode=mixolydian`** abaixa o sétimo grau: é o som do Nordeste.

## Os outros sopros: o sax, o tango e a gaita de foles

```text
inst sax     sax voice=tenor        # o jazz: o tenor (soprano, alto, tenor, baritone)
inst bando   bandoneon              # o tango: duas palhetas, mais escuro que a sanfona
inst gaita   harmonica              # o blues: a gaita que curva a nota (3b>3)
inst foles   bagpipe                # a Escócia: o tema
inst bordao  bagpipe vol=-6         # e o bordão, a nota segurada embaixo
inst pa      panflute               # os Andes
inst shaku   shakuhachi             # o Japão: a flauta de bambu, com muito ar
```

A sanfona, o bandoneón e a gaita de foles não respiram: o fole e o saco de ar seguram o som, e o Ferret não avisa do fôlego. Os outros respiram, como os sopros da orquestra. A [referência](referencia.md#os-sopros-populares) tem o que cada um tem de seu.

## O coro sem letra (vox)

O "aah" da trilha épica, do trance e do ambiente é um coro que canta uma vogal. A voz é a garganta passando pela boca: cada vogal é uma forma da boca, que deixa passar umas notas e segura outras. No Ferret, o coro é o `vox`, a vogal é o `vowel=`, e numa seção `vowel=a>o` anda de uma à outra.

```ferret
# Vozes: o coro sem letra da trilha épica. O vox canta uma vogal (vowel=a, e, i, o ou u); numa seção, vowel=a>o vai
# de uma à outra ao longo dela, e o coro abre e fecha a boca. O players= é quantos cantores: cada um com a sua altura,
# o seu vibrato e um começo um pouco depois. O coro não canta palavras; para a letra, use os Muse Sounds
# (midi=choir voice=soprano sound=musescore).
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

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=lZI9bttAEIX7PcUD1NiARIuUZBsyVlUaFUGKAOqHy5W0MMlh9oexAx0mgAsj59DFgiVFJf4JkoAFF8M3s9-8xxE2_E27JRiKLcPpCqX2llAQvDXlnnD80RhFCT6h5Qcoqj0hVISWd1TiouWvupQ0hh7DjMHggHB5hzpqnD4-H594jJNqxWjJiBEK3c04fgeHeB0xSq53jEKXcdYARLnV0NhqtScQcu5JmpIetXUSxx_4Eqj27DoytnEZRUVEhOIKBBcIVPpgaSxGiDsGtCa35Bn6JNPHZ47HhoOKDA0bF-_pGOrjE5_2bqik1pK7Q0ORujdrjOA02OFjfH_mUBdOjHBRmcJItWdj0bJRWjpuLNUMFyWyCk47xVZfJsJxvYPXVcPyZop7_Sg_VHBaFzLNYJkrmSVzIdSebeFAWMJgs8Z6vcZmvR7qeay3_aeNEKZ2Pq5ODl12g2vpdMgDDdVymmSLXpuTeWD3Qnt7kjJaLuVk1nVMfrU4Lhmvxp-nn2yW02S26PuzvkuxLcihoQLkPal7mSZZr0hPEk9VzhbeVA3Vpv92LURD3mtbR68IzutGpldzsPJyLtDTLLHABBNc49CdZpjggHlXm-GArDtN0OpSTpPrJJkmt-e5Nmx5mHsrMGAskSI5PylSHF5U4hMhMiGcVt5wHf9Wsk7O0YcjSWAIY9nXkF6lXdcMO_L6bByv6AS3iHA3AkMyy_gv-Dd9AoOjrycvBsVAlb-iygW64HpD4_bvYWbvYdJKv_TwLWb2h_X-A3hrqh45OxuJrbYVeZLZP1tKq_BXF8944ffcX0qFIGup3ukYb2QTPwE&nome=guia-09-os-estilos-do-mundo-14)

- **`vowel=o>a`** na primeira seção: o coro começa de boca fechada (o "ooh") e abre (o "aah"). No fim, `vowel=a>u` fecha de novo.
- **`players=10`** são dez cantores, cada um um fio desafinado e com o seu vibrato: o coro soa largo. O solista é `players=1`.
- **`gate=1`** segura a nota até a próxima: sem ele, o coro respira em cada acorde.
- **O coro não canta palavras.** Para uma letra, use os Muse Sounds (`midi=choir voice=soprano sound=musescore`).

## O maqam: as notas entre as notas

Na música árabe, uma nota pode cair no meio do caminho entre o bemol e o natural: é o quarto de tom. Cada maqam (o modo árabe) diz onde: o rast tem a terça e a sétima no meio. No Ferret, o maqam é um `mode=`, e os graus do pattern caem nas notas certas sem escrita nova.

```ferret
# Maqam: a música árabe, com as notas entre as notas. O mode=rast tem a terça e a sétima no meio do caminho entre o
# bemol e o natural (o quarto de tom); a segunda parte passa para o bayati (mode=bayati), com a segunda no meio. Os
# graus do pattern já caem nessas notas. O maqam não tem acordes: o acompanhamento é o bordão (root hold), e a
# darbuka toca o maqsum (dum, tek, tek, dum, tek), com o riq (o pandeiro) por cima. O ney, a flauta de bambu,
# é o shakuhachi, com muito ar.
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

arrange rast bayati rast bayati loop=rast
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=fZRLbtswEIb3PMUPeJMAlhrJjyYutOumiyLbbMcSG6sWOTJJFTHgywRdFL1Ct75YwdEjNpBWBMQZzejnN0NKM3ylA5kNCOb8x9cl4fzqaKvnKNmAPCwH8tA2OD25KR5huNKFIx8QtAEhaHf-RdAg-PPvUBuCZRhdMypGSaa2Ox50WM2w1YYbaDAshc5RgxvGoSMXGJVGYHP7KWrp585WhJZc0GjJe7EJjC0dKdS4EZLeuR2wp9cGhBSPXs3w7KjzEaelELSz-H5-RUnawGrvr6qLXYE9_-S-vJJdpf0GHE3Tkt2R0TYwzr8jCbsqpt445oAdN9XtPHZCzVCR23Z7QuAyMhs6-M7gpurMHEHvh9voDvwMVx9iP1qyla4d36Jlh7I2FOGsPs5B-NZQFyg2a0tm283VrKfxO9p3Oyp3da9mujowyKXKs32O9bRcPKyx18fi88U-eq2r4gGO2RRZulSq3LGrvFRHjA2-9EOp2vqAroJc3FWRs0ju0ryPWH2UyBuIJNylOX5wUyRD2qCLUjcN95H7PjI2bZwlthpEsj4ndiheY4v6pCwfWRZKjbs8NN0H3RbZh2ytMClv8IQUL0hlxPnpwk6RKkwrbeTZi4x352nBoA1l43r34DIUSwXpywYrJFhjhSUWyLHACUskSMRLkCHBCQssscIaH4fMk7w1jh4r9n-DDCkyeTcV-yRWLuqp2CexFqKTih3V0smLOZFwcYWf_wt_KaiJwC4mtOWAnwh-LpGxoBwnKes9_EuIa7Trgq6fxPtqLm4v2PMrr8tQs4Uc5y05XyzRH-KiP2wKaBs6jidC9knh7YRP368o5pPg8Kt5TxIXv5935PP_yStyjuyzHoFlkUu7YW7l41R_AQ&nome=guia-09-os-estilos-do-mundo-15)

- **`mode=rast`** no song e **`mode=bayati`** na segunda seção: o mesmo tema troca de cor. O `--at 5` escreve o mi meio bemol como `E½b4`.
- **O bordão** (`root hold`) é o acompanhamento do maqam: ele não tem acordes.
- **Os ragas** da Índia estão também: `bhairav`, `yaman` e `kafi` (com o sitar e a tabla, que o Ferret já tem).
- **O gamelão** tem as notas dele: `song tuning=pelog` (sete notas) ou `tuning=slendro` (cinco), com o `gamelan` e o `gong`. E `tuning=just` é a afinação justa, para o coro e os acordes longos que não batem.
