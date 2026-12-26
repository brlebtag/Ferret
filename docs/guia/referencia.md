# Referência da linguagem

Tudo o que o Ferret entende, com os valores padrão. Um arquivo `.ferret` é texto: uma ordem por linha, e as linhas recuadas (com espaço no começo) pertencem ao `pattern` ou à `section` de cima.

O mesmo arquivo dá sempre o mesmo som, byte a byte, no navegador e na linha de comando. O que varia (a força de cada nota numa faixa `vel=0.3..0.6`, a fase de cada oscilador) sai de um sorteio fixo, que só muda com o `seed=`.

- [Uma música inteira](#uma-música-inteira)
- [Comentários e números](#comentários-e-números)
- [song: a música](#song-a-música)
- [inst: os instrumentos](#inst-os-instrumentos)
- [chords: os acordes](#chords-os-acordes)
- [pattern: o que está escrito nota por nota](#pattern-o-que-está-escrito-nota-por-nota)
- [section: um trecho da música](#section-um-trecho-da-música)
- [group: o acorde repartido](#group-o-acorde-repartido)
- [arrange: a ordem e o loop](#arrange-a-ordem-e-o-loop)
- [layer: as camadas do jogo](#layer-as-camadas-do-jogo)
- [sfx: os efeitos](#sfx-os-efeitos)
- [stinger: os toques](#stinger-os-toques)
- [A música do jogo (Godot)](#a-música-do-jogo-godot)
- [Com o Weasel: a trilha de um filme](#com-o-weasel-a-trilha-de-um-filme)
- [A conversa: note, ask, choose e lock](#a-conversa-note-ask-choose-e-lock)
- [Os avisos](#os-avisos)
- [Conferir sem ouvir](#conferir-sem-ouvir)
- [Para fora: os canais e o MIDI](#para-fora-os-canais-e-o-midi)
- [A partitura (MusicXML)](#a-partitura-musicxml)
- [Na página](#na-página)
- [Quanto cabe](#quanto-cabe)
- [A linha de comando](#a-linha-de-comando)

## Uma música inteira

```ferret
# Uma música pequena: quatro compassos em ré menor, em loop
song tempo=90 key=Dm seed=3

inst sino  bell  reverb=0.4
inst harpa pluck
inst baixo bass
inst bumbo kick

chords roda : i VI III VII

pattern batida
  bumbo : x . . . . . . . x . x . . . . .

pattern tema step=1/8 oct=5
  sino : 5 - 4 3 2 - - . | 3 4 5 - 3 - - . | 6 - 5 4 3 - 2 - | 1 - - - - - - .

section a bars=4 chords=roda
  harpa : arp up 1/8 oct=3
  baixo : root 1/4
  play batida tema

arrange a loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=VVFBasNADLzrFQO91m5SO6U17K0XP6C5y7ZITLyrze66JJAP9Qu95mMlttNSBh00kmBm9IAPy7DX79i3DC_HURxXOI6cgqJV6zlGjRCLcP2CFafh8dYNqp6iuh2SWK_mbYWDnM27RRTpTEHUu5gQe6dAI8MABPmU0JhVXs6zPQfP8MPYHmai4f6kaDjGpR9tozj07YGo3WvoIoJ2jAo9tjXqusa2rok8pyTBoeHUd0xYDiuckP_DaakFf5dJLCMm8Wb99Aptk9kQZvEVNshQosAzMmTIcUGBcmKLX-YFGTbTVjbtXbCeZnfkRFHa1KsDo-EQTYnZkrlZIixpVODgMXrcdRQ3O1MuFYJqwvqpJMAPfF78TuKJOAR2OwFPrzFMPw&nome=guia-referencia-1)

Os seis comandos, nesta ordem: `song` (tempo, tom), `inst` (cada instrumento), `chords` (as harmonias), `pattern` (ritmos e melodias escritos nota por nota), `section` (um trecho: quantos compassos, que acordes, quem toca) e `arrange` (a ordem dos trechos). Só o `arrange` é obrigatório; o resto tem padrão.

## Comentários e números

- `#` começa um comentário quando vem no começo da linha ou depois de um espaço. Grudado num número, é sustenido: `7#` é o sétimo grau meio tom acima. Grudado num grau de acorde, também: `#iv°`, `#IV` e `#ii7` são acordes, e não comentários.
- Durações são frações da semibreve: `1/4` é uma semínima, `1/8` uma colcheia, `1/16` uma semicolcheia. Um compasso de 4/4 tem 16 passos de `1/16`.
- Os números aceitam fração e decimal: `step=1/8`, `vel=0.6`, `vol=-4`.
- Um texto vai entre aspas: `"a harpa some"`. Dentro das aspas, o `#` não começa comentário. Aspas dentro do texto não valem (use `'`), e aspas que abrem e não fecham dão erro.

## song: a música

```text
song tempo=84 key=Dm meter=4/4 seed=7 target=-16lufs room=2.4
```

| opção | padrão | o que faz |
|---|---|---|
| `tempo=` | `100` | batidas por minuto (semínimas), de 20 a 400 |
| `key=` | `C` | o tom: `D` (ré maior), `Dm` (ré menor), `F#m`, `Bb`… Os graus e os acordes em romano contam a partir dele |
| `mode=` | (o do tom) | o modo: a escala que os graus usam, a partir da nota do `key=`. `dorian` (menor com o 6 maior), `phrygian` (menor com o 2 meio tom abaixo), `lydian` (maior com o 4 meio tom acima), `mixolydian` (maior com o 7 meio tom abaixo), `locrian`, e as menores `harmonic` (com o 7 meio tom acima) e `melodic` (com o 6 e o 7 acima). Também `major` e `minor`. Com o modo, o `m` do `key=` não conta: `key=D mode=dorian`. Os maqams e os ragas, com as notas entre as notas: `rast`, `bayati`, `saba`, `hijaz`, `nahawand`, `kurd`, `bhairav`, `yaman`, `kafi` (veja [as notas entre as notas](#as-notas-entre-as-notas)). A `pentatonic` (cinco notas: o 6 já é o 1 de cima) e o `blues` (os sete graus de sempre, e as notas de blue, a terça, a quinta e a sétima meio tom abaixo, contam como do tom) seguem o `m` do tom: `key=Am mode=pentatonic` é a pentatônica menor. Nos dois, os acordes em grau contam na escala maior ou menor de sempre |
| `tuning=` | `equal` | a afinação: `equal` (os doze meios-tons iguais, a de sempre), `just` (a justa: cada nota no intervalo justo a partir do tom, os acordes não batem), `pelog` e `slendro` (as notas do gamelão, no lugar da escala) |
| `meter=` | `4/4` | a fórmula de compasso: `3/4`, `6/8`, `5/4`… (a de baixo: 1, 2, 4, 8 ou 16). Uma seção pode ter o dela (veja [O compasso, o rubato e a fermata](#o-compasso-o-rubato-e-a-fermata)) |
| `beats=` | (nenhum) | os grupos do compasso, somados com `+`: `beats=2+2+3` no 7/8, `3+3+2` no 8/8. O começo de cada grupo é o tempo forte: o acorde, o arpejo e o `euclid` acentuam ali |
| `rubato=` | `0` | o andamento que respira na música inteira, de 0 a 0.5: corre um pouco no meio de cada frase de quatro compassos e segura no começo e no fim. Cada frase dura o mesmo que sem ele. `0.1` é de leve |
| `seed=` | `1` | o número do sorteio. Outro número, outras forças de nota e fases; o mesmo número, o mesmo som |
| `target=` | `-16` | o volume final, em LUFS (`-16lufs` também vale). −16 é bom para jogo; −14 é o das plataformas de música |
| `room=` | `2.2` | o tamanho da sala: quantos segundos o eco leva para sumir, de 0.1 a 12. A música ganha uma cauda de `2.5 + room` segundos no fim |
| `swing=` | `0.5` | o balanço da música inteira: o segundo passo de cada par chega atrasado. De 0.5 (reto) a 0.75; 0.66 é o balanço de tercina. Veja [o balanço e o ritmo](#o-balanço-e-o-ritmo) |
| `swing.step=` | `1/16` | a grade do balanço: com `1/16`, as semicolcheias balançam e as colcheias ficam no lugar; com `1/8`, as colcheias balançam (o jazz) |
| `loose=` | `0` | o tempo um pouco solto, como de gente tocando: cada nota adianta ou atrasa, sorteado, até esse tanto (`loose=8ms`, ou em segundos, `0.008`; até 50ms) |
| `tape=` | `0` | o som gasto da fita, de 0 a 1: a altura oscila de leve (uma volta lenta por compasso e um tremido rápido) e o agudo cai. `0.3` já se ouve |
| `vinyl=` | `0` | o som do disco de vinil, de 0 a 1: o chiado de fundo e os estalos, sorteados pelo `seed=` (o mesmo arquivo, os mesmos estalos) |

## inst: os instrumentos

```text
inst nome tipo opção=valor …
```

O nome é seu (`harpa`, `bumbo`, `nevoa`); o tipo é um dos timbres abaixo. Tudo é sintetizado na hora, sem amostras de som.

**Para todos:**

| opção | padrão | o que faz |
|---|---|---|
| `vol=` | `0` | volume em dB: `-6` é a metade da força, `+6` o dobro |
| `pan=` | `0` | de `-1` (todo à esquerda) a `1` (todo à direita). Na orquestra, cada naipe já vem no lugar dele no palco (os violinos à esquerda, os celos à direita) |
| `reverb=` | `0.2` | quanto do instrumento vai para a sala (o eco), de 0 a 1. Na orquestra, cada naipe já vem com a sala do lugar dele |

**Para a orquestra** (também para todos; sem escrever, nada muda; veja [A orquestra](#a-orquestra-a-força-os-jeitos-de-tocar-e-o-midi)):

| opção | padrão | o que faz |
|---|---|---|
| `dyn=` | `mf` | a força do músico: `ppp`, `pp`, `p`, `mp`, `mf`, `f`, `ff`, `fff`, ou um número de 0 a 1. Nas [cordas da orquestra](#as-cordas-da-orquestra), muda o som: o forte é mais alto e mais brilhante. Nos outros timbres, muda o volume: cada degrau, uns 4 dB, e o `mf` é o volume de sempre. No MIDI, vai na força de cada nota |
| `art=` | — | o jeito de tocar: `legato`, `staccato`, `marcato`, `tremolo`, `pizz` ou `mute`. O `tremolo`, o `pizz` e o `mute` soam nas [cordas da orquestra](#as-cordas-da-orquestra); nos outros timbres, valem no MIDI |
| `midi=` | o do timbre | o instrumento de verdade, no MIDI e na partitura: um nome da orquestra (`violin`, `cellos`, `flute`, `horns`…), um dos [Muse Sounds](#os-instrumentos-dos-muse-sounds) (`piano`, `guitar`, `sax`, `choir`, `marimba`, `conga`…) ou o número do General MIDI, de 1 a 128. O som do Ferret não muda; o `--check` passa a conferir a faixa do instrumento de verdade |
| `sound=` | — | de onde vem o som: `sound=musescore` pede o som da parte ao MuseScore Studio, com os Muse Sounds e o instrumento do `midi=`, e o Ferret mistura com o resto ([a parte do MuseScore](#a-parte-do-musescore-soundmusescore)). Sem o MuseScore, toca o timbre, com um aviso. Vale o instrumento inteiro (não numa seção), e não numa peça do grupo de bateria |
| `role=` | — | o papel do instrumento: `role=lead` diz que ele é a melodia. O som não muda; o aviso de briga confere a melodia mais de perto (9 dB, já num compasso), e a folha desenha as notas dela com um contorno claro. Numa seção, `flauta : role=lead` diz quem é a melodia só ali ([os avisos](#os-avisos)) |
| `voice=` | — | o naipe do `midi=sax` (`soprano`, `alto`, `tenor`, `baritone`; sem ele, o alto) e do `midi=choir` (`soprano`, `alto`, `tenor`, `bass`, `women`, `men`; o coro pede o naipe): o instrumento da partitura, a faixa do `--check` e o programa do MIDI ([os Muse Sounds](#os-instrumentos-dos-muse-sounds)) |

**A mesa de efeitos** (também para todos; sem escrever, nada muda):

| opção | padrão | o que faz |
|---|---|---|
| `echo=` | sem eco | o eco no tempo da música: uma duração, como no `step=`. `echo=1/8.` (a colcheia pontuada, o eco clássico), `echo=1/4`, `echo=1/8t` (de tercina). De 1/64 a 1/1 |
| `echo.mix=` | `0.3` | quanto do som vai para o eco, de 0 a 1 |
| `echo.feedback=` | `0.35` | quanto cada volta do eco volta de novo, de 0 a 0.9: `0.2` volta duas ou três vezes; `0.7`, muitas. Cada volta sai mais escura e sem o grave |
| `duck=` | — | o nome de outro instrumento: este abaixa quando ele toca, e volta aos poucos até a batida seguinte. `inst baixo bass duck=bumbo` é o bombear da música de pista |
| `duck.amount=` | `0.6` | o quanto abaixa, de 0 a 1 (`0.6` é uns 8 dB) |
| `chorus=` | `0` | de 0 a 1: duas cópias que atrasam e adiantam de leve, uma de cada lado. O som ondula e abre (bom no `pad`, nas `strings`, no `keys`) |
| `crush=` | sem crush | menos bits, de 2 a 16: `8` já é gasto, `4` é bem sujo. É o som do videogame antigo e do lo-fi |
| `drive=` | `0` | a saturação, de 0 a 10: `2` esquenta, `6` é sujo. (O `bass` e a `guitar` têm o drive deles: o do `bass` tem padrão `1.6`) |

O `crush=` e o `drive=` agem nota a nota e medem pelo volume do timbre: o mesmo `drive=2` soa igual com qualquer `vol=`. O eco, o duck e o chorus agem no instrumento depois das notas, antes do `vol=` e do `pan=`; o eco vai para a sala junto com o resto. Na folha de conferência, cada instrumento com `duck=` ganha uma faixa com o volume dele descendo a cada batida. Mudar a mesa, na página, não calcula as notas de novo.

**O balanço e o recorte** (também para todos; sem escrever, nada muda; veja [o som que balança](#o-som-que-balança-o-balanço-e-o-recorte)):

| opção | padrão | o que faz |
|---|---|---|
| `cut=300~2400@1/8` | — | o balanço: a opção vai de um valor ao outro e volta, uma volta a cada tempo (aqui, a colcheia), no compasso da música. Vale no `cut=`, no `res=`, no `vol=`, no `pan=` e no `echo.mix=` |
| `lfo=` | `sine` | o jeito do balanço: `sine` (redondo), `tri` (em linha reta), `square` (pula de um valor ao outro), `saw` (sobe e pula de volta), `down` (desce e pula de volta) e `random` (um valor sorteado a cada volta, pelo `seed=`) |
| `chop=` | — | o recorte: o volume abre e fecha no ritmo das letras, um passo por letra, e o compasso se divide pelo número de letras. `x` abre, `.` fecha e `x?` abre metade das vezes (sorteado a cada passo, pelo `seed=`). `chop=x.xx.xx.x.xx.xx.` são 16 passos, as semicolcheias do 4/4 |

**Os timbres com nota** (tocam graus, nomes de nota e acordes):

| tipo | o som | opções (padrão) |
|---|---|---|
| `pluck` | corda beliscada: harpa, violão, pizzicato | `decay=2` (segundos até sumir, no lá 220; as notas agudas somem antes), `bright=0.5` (0 abafado, 1 brilhante) |
| `bell` | caixinha de música, sino pequeno | `decay=2` (segundos, no lá 440), `bright=0.5` |
| `pad` | um tapete de som longo, várias vozes desafinadas de leve | `voices=5`, `detune=12` (centésimos de semitom entre as vozes), `attack=0.6` e `release=1.2` (segundos para entrar e para sair), `cut=1800` (Hz: o filtro; menos é mais escuro), `res=0.1` (0 a 1: o filtro canta), `width=0.8` (0 no meio, 1 aberto) |
| `bass` | baixo de sintetizador: serra, uma oitava abaixo e o filtro que fecha depois do ataque | `cut=420` (Hz), `res=0.2`, `env=2.5` (quanto o filtro abre no ataque), `attack=0.004`, `release=0.12`, `sub=0.5` (a oitava de baixo, 0 a 1), `drive=1.6` (saturação: mais é mais sujo) |

**As duas máquinas**, que se ajustam muito, e **os nomes prontos** feitos com elas. O nome pronto é a máquina com as opções já escolhidas: comece por ele, e mude só o que quiser (`inst baixo chip wave=triangle`).

| tipo | o som | opções (padrão) |
|---|---|---|
| `synth` | o sintetizador: uma ou duas ondas, uma ou mais vozes, o filtro | `wave=saw`, `voices=1`, `detune=10`, `width=0.5`, `duty=0.5`, `attack=0.005`, `decay=0.4`, `sustain=0.7`, `release=0.15`, `cut=12000`, `res=0.1`, `env=0`, `glide=0`, `vibrato=0` |
| `lead` | a melodia de sintetizador: duas serras, o filtro que abre no ataque, um pouco de vibrato e de glide | é um `synth` com `voices=2 detune=7 cut=2800 res=0.25 env=2 decay=0.6 sustain=0.75 release=0.12 glide=0.04 vibrato=0.12` |
| `strings` | as cordas de sintetizador: cinco serras abertas no estéreo, que entram devagar | é um `synth` com `voices=5 detune=12 width=0.9 attack=0.35 decay=1 sustain=1 release=0.7 cut=3200 res=0.05 vibrato=0.08` |
| `chip` | o videogame antigo: a onda quadrada crua, sem filtro | é um `synth` com `wave=square voices=1 attack=0.002 decay=0.15 sustain=0.75 release=0.03 cut=20000 res=0` |
| `supersaw` | sete serras abertas no estéreo: o tapete e a melodia do trance | é um `synth` com `voices=7 detune=22 width=0.9 attack=0.01 decay=0.5 sustain=0.85 release=0.25 cut=9000 res=0.05` |
| `wobble` | o baixo do dubstep: o filtro vai e volta a cada colcheia | é um `synth` com `wave=saw+square voices=2 detune=9 width=0.2 decay=0.3 sustain=1 release=0.08 cut=250 res=0.45 glide=0.03` e o balanço `cut=250~2400@1/8`. Escrever o `cut=` troca o balanço dele |
| `reese` | duas serras graves desafinadas, que batem entre si: o baixo do drum and bass | é um `synth` com `voices=2 detune=16 width=0.25 attack=0.008 sustain=1 release=0.12 cut=1100 res=0.15 glide=0.02` |
| `acid` | o baixo ácido (o 303): a serra, o filtro que canta e o glide. A nota forte abre mais o filtro: é o acento | é um `synth` com `detune=0 width=0 attack=0.002 decay=0.22 sustain=0.35 release=0.05 cut=380 res=0.82 env=5 glide=0.06` |
| `sub` | o grave longo e afinado do trap (o 808): a onda pura, que escorrega de uma nota para a outra | é um `synth` com `wave=sine detune=0 width=0 attack=0.004 decay=2 sustain=0.85 cut=20000 res=0 glide=0.07` |
| `fm` | a síntese FM: uma onda mexe na outra. A nota começa brilhante e escurece enquanto cai | `ratio=1`, `index=2`, `attack=0.003`, `decay=1.5`, `sustain=0`, `release=0.3`, `vibrato=0` |
| `keys` | o piano elétrico | é um `fm` com `ratio=1 index=1.6 decay=2.2 sustain=0 release=0.35` |
| `organ` | o órgão: a nota fica enquanto segura | é um `fm` com `ratio=2 index=0.9 attack=0.008 decay=0.2 sustain=1 release=0.06 vibrato=0.08` |

As opções das máquinas:

- `wave=` a onda: `saw` (a serra, cheia), `square` (a quadrada do videogame), `triangle` (macia, boa para o baixo do chip), `sine` (pura) e `noise` (o ruído: a nota muda a cor dele, mais aguda é mais chiada). Duas juntas com `+`: `wave=saw+square`.
- `duty=` a largura da onda quadrada: `0.5` é a cheia; `0.25` e `0.12` soam mais finas, como nos videogames antigos.
- `voices=`, `detune=` e `width=`, como no `pad`: várias vozes um pouco desafinadas, abertas no estéreo.
- `attack=`, `decay=`, `sustain=` e `release=`: a nota entra em `attack`, cai até o `sustain` (de 0 a 1) em `decay` e sai em `release` depois de soltar. O `decay=` é o tempo de cair 60 dB: com `sustain=0`, a nota some nele, como a corda.
- `cut=`, `res=` e `env=`: o filtro, como no `bass`. O `env=` abre o filtro no ataque, e ele fecha no tempo do `decay`.
- `glide=` (segundos): a nota escorrega da nota de antes do mesmo instrumento. `glide=0.06` é um escorregão curto.
- `vibrato=` (semitons): a nota balança 5,5 vezes por segundo, entrando aos poucos. `0.15` é discreto; `0.5`, largo.
- `ratio=` (no `fm`): a onda que mexe, em vezes a nota. `1` e `2` soam afinados; `3.5` e `1.41`, como sino de metal.
- `index=` (no `fm`): quanto uma onda mexe na outra. Mais é mais brilhante; a nota forte fica mais brilhante que a fraca.

**As cordas da orquestra** (o arco, o corpo de madeira e o naipe; a força muda o som): `violin`, `viola`, `cello` e `contrabass`, o solista, e `violins`, `violas`, `cellos` e `basses`, o naipe. Opções: `players=` (quantos músicos), `vibrato=`, `attack=`, `release=` e `bright=`. Veja [as cordas da orquestra](#as-cordas-da-orquestra).

**Os sopros da orquestra** (o sopro, a palheta, o lábio no bocal; a força muda o som): as madeiras `piccolo`, `flute`, `oboe`, `clarinet` e `bassoon`, e os metais `horn`, `trumpet`, `trombone` e `tuba`, o solista, e `horns`, `trumpets` e `trombones`, o naipe. As mesmas opções das cordas. Veja [os sopros da orquestra](#os-sopros-da-orquestra).

**A percussão da orquestra e a harpa:** `timpani` (o tímpano), `harp` (a harpa), `celesta`, `glockenspiel` e `chimes` (os sinos), que tocam notas, com `decay=` e `bright=`; e, na bateria, `bassdrum` (o bumbo da orquestra), `cymbals` (os pratos a dois) e `triangle` (o triângulo). Veja [a percussão da orquestra e a harpa](#a-percussão-da-orquestra-e-a-harpa).

**As cordas beliscadas e a guitarra:** `guitar` (a guitarra elétrica, com o amplificador: `drive=`), `nylon` e `steel` (o violão de náilon e o de aço), `cavaco`, `banjo`, `mandolin` (o bandolim), `sitar` (com a ponte que zumbe: `buzz=`), `koto`, `shamisen` (com a batida da palheta na pele: `tone=`), `oud` e `kalimba`, com `decay=` e `bright=`. O fim da nota escrita abafa a corda, e `art=mute` é o abafado com a palma. Veja [as cordas beliscadas e a guitarra](#as-cordas-beliscadas-e-a-guitarra).

**Os teclados:** `piano` (o piano acústico, com o pedal: `pedal=`), `harpsichord` (o cravo), `clavinet` (o clavinete), `marimba`, `vibraphone` (o vibrafone, com o motor: `motor=`), `xylophone` (o xilofone), `gamelan` (o metalofone do gamelão) `gong` (o gongo) e `rin` (a tigela do templo), com `decay=` e `bright=`. Veja [os teclados](#os-teclados).

**Os sopros populares:** `sax` (o naipe no `voice=`: `soprano`, `alto`, o de partida, `tenor`, `baritone`), `accordion` (a sanfona, com `musette=`), `bandoneon` (o bandoneón), `harmonica` (a gaita de boca), `bagpipe` (a gaita de foles), `panflute` (a flauta de pã) e `shakuhachi` (o sopro forte: `muraiki=`), com as opções dos sopros da orquestra (`players=`, `vibrato=`, `attack=`, `release=`, `bright=`). Veja [os sopros populares](#os-sopros-populares).

**Os do Japão:** `shinobue`, `nohkan`, `hichiriki`, `sho` e `kokyu`, com as opções dos sopros e das cordas da orquestra; e `biwa`, com as do shamisen. Veja [os instrumentos do Japão](#os-instrumentos-do-japão).

**A voz sem letra:** `vox`, o coro que canta uma vogal (`vowel=`), com `players=` (quantos cantores, 8 de partida), `vibrato=`, `attack=`, `release=` e `bright=`. Veja [a voz sem letra](#a-voz-sem-letra-vox).

**A bateria** (toca só em `pattern`, com `x` e `X`):

| tipo | o som | opções (padrão) |
|---|---|---|
| `kick` | bumbo | `tune=48` (Hz no fim da batida), `decay=0.4` |
| `snare` | caixa | `tune=185` (Hz do corpo), `decay=0.17`, `tone=0.4` (0 mais corpo, 1 mais chiado) |
| `clap` | palmas | `decay=0.14`, `tone=0.5` |
| `hat` | chimbal | `decay=0.045` (curto é fechado, longo é aberto), `tone=0.5` |
| `tom` | tom: o bumbo mais agudo, que desce um pouco | `tune=110` (Hz), `decay=0.45`, `tone=0.3` (o quanto da baqueta se ouve) |
| `cymbal` | prato | `decay=1.4` (segundos até sumir: `0.3` é curto, `2` é o prato de ataque), `tone=0.5` |
| `shaker` | chocalho, ganzá | `decay=0.08`, `tone=0.5` |
| `perc` | percussão de mão | `tune=400` (Hz), `decay=0.15`, `tone=0.3` (0 é a pele: conga, bloco de madeira; 1 é o metal: o cowbell) |
| `riser` | o ruído que sobe antes da batida voltar, do tamanho da nota: `x - - - - - - -` sobe por meio compasso | `tone=0.6` (até onde o filtro sobe) |
| `bassdrum` `cymbals` `triangle` | o bumbo, os pratos a dois e o triângulo da orquestra | veja [a percussão da orquestra](#a-percussão-da-orquestra-e-a-harpa) |
| `surdo` `zabumba` `alfaia` `tamborim` `pandeiro` `cuica` `agogo` `conga` `bongo` `cajon` `djembe` `tabla` `darbuka` `bodhran` `taiko` `shime` `tsuzumi` `kane` `hyoshigi` `kakegoe` | a percussão do Brasil e do mundo, com dois toques: o `X` (o aberto, o grave) e o `x` (o abafado, o agudo) | `tune=`, `decay=`, `tone=`; veja [a percussão do mundo](#a-percussão-do-brasil-e-do-mundo) |

Cada timbre tem uma faixa em que soa bem; uma nota fora dela dá aviso (veja [os avisos](#os-avisos)):

| tipo | faixa |
|---|---|
| `bass` | C1 a C4 |
| `pad`, `pluck` | C2 a C7 |
| `bell` | G3 a C8 |
| `synth`, `fm` | C1 a C8 |
| `lead` | C3 a C7 |
| `keys`, `organ`, `strings` | C2 a C7 |
| `chip` | C2 a C8 |
| `supersaw` | C2 a C7 |
| `wobble`, `reese` | C1 a C4 |
| `acid` | E1 a C5 |
| `sub` | A0 a G3 |
| as cordas da orquestra | a do instrumento de verdade: `violin` G3 a E7, `viola` C3 a E6, `cello` C2 a A5, `contrabass` E1 a G4 (o naipe, a mesma) |
| os sopros e a percussão da orquestra, a harpa | a do instrumento de verdade (veja [os sopros](#os-sopros-da-orquestra) e [a percussão](#a-percussão-da-orquestra-e-a-harpa)) |
| as cordas beliscadas e a guitarra | a do instrumento de verdade: `guitar` E2 a D6, `nylon` e `steel` E2 a B5, `cavaco` D4 a A6, `banjo` C3 a E6, `mandolin` G3 a G6, `sitar` C3 a C6, `koto` G3 a F6, `shamisen` C3 a C6, `oud` E2 a F5, `kalimba` C4 a E6 |
| `vox` | C2 a C6 (o baixo do coro até o agudo da soprano) |
| os sopros populares | a do instrumento de verdade: `sax` a do naipe (o alto C#3 a G#5; o soprano G#3 a D#6, o tenor G#2 a D#5, o barítono C2 a G#4), `accordion` F2 a A6, `bandoneon` C2 a G6, `harmonica` C4 a C7, `bagpipe` A2 a A5 (o bordão embaixo, o tema de G4 para cima), `panflute` C4 a C7, `shakuhachi` D4 a E6 |
| os do Japão | a do instrumento de verdade: `shinobue` A4 a D7, `nohkan` C5 a D7, `hichiriki` G4 a A5, `sho` A4 a F#6, `kokyu` A3 a E6, `biwa` E2 a E5 |
| os teclados | a do instrumento de verdade: `piano` A0 a C8, `harpsichord` e `clavinet` F1 a F6, `marimba` A2 a C7, `vibraphone` F3 a F6, `xylophone` F4 a C8, `gamelan` G3 a E6, `gong` C2 a C5, `rin` C4 a C7 |

## chords: os acordes

```text
chords nome : acorde acorde acorde …
```

Uma lista de acordes, **um por compasso**. A seção que usa a lista (`chords=nome`) anda nela compasso a compasso e volta ao começo quando acaba: quatro acordes numa seção de 8 compassos tocam duas vezes.

**Em graus** (contam a partir do tom do `song`): maiúscula é maior, minúscula é menor.

| escrita | o que é | em ré menor |
|---|---|---|
| `i` `iv` `v` | menor | Dm, Gm, Am |
| `III` `VI` `VII` `V` | maior | F, Bb, C, A |
| `ii°` ou `iio` | diminuto | E° |
| `iiø` ou `ii7b5` | meio diminuto (o m7b5) | Eø |
| `III+` | aumentado | F+ |
| `bVII` `bVI` `bII` `#iv` | meio tom abaixo ou acima do grau **da escala maior** do mesmo tom: os emprestados. Em ré menor, o `bVII` é o C, como no ré maior | C, Bb, Eb, G#m |

**Com nome:** `Dm`, `F#m`, `Bb`, `C°`, `Eaug`, `G+`, `Bø`.

**Extensões**, grudadas nos dois jeitos: `7` (sétima; no diminuto, a diminuta), `maj7`, `6`, `9` (sétima e nona), `add9`, `sus2`, `sus4`. Ex.: `V7`, `VImaj7`, `iv7`, `VIIsus4`, `Fmaj7`, `A9`.

As do jazz: `11` (sétima, nona e décima primeira; no acorde maior, sem a terça, que briga com ela), `13` (sétima, nona e décima terceira), `7b9` e `7#9` (a sétima com a nona meio tom abaixo ou acima: o acorde que pede para resolver), e `7b5` (a sétima com a quinta diminuta; no menor, `m7b5` é o meio diminuto, o mesmo que `ø`). Ex.: `V13`, `ii11`, `VI7b9`, `V7#9`, `Bm7b5`, `iiø`.

**O baixo trocado:** `C/E` é o dó maior com o mi no baixo; em grau, `I/3` (o grau 3 do tom, de 1 a 7, com `b` ou `#`: `I/b7`). O `root` e o `walk` tocam essa nota, e o grupo põe ela no instrumento mais grave. A folha escreve `C/E`.

**Dois acordes num compasso:** `IV,V`, com a vírgula e sem espaço, divide o compasso em partes iguais (três acordes, três partes). Os geradores e o `follow=chord` trocam de acorde no meio; a folha escreve `F,G`.

`-` repete o acorde de antes (com a vírgula, o compasso inteiro), e `|` só organiza a leitura:

```text
chords ponte : iv - i - | V7 - - - | VI VII i i
```

## pattern: o que está escrito nota por nota

```text
pattern nome step=1/16 oct=4 vel=0.8
  instrumento : passo passo passo … opções
```

Um pattern é um bloco de ritmos e melodias, um instrumento por linha recuada. Ele só toca quando uma seção o chama com `play`, e **se repete até encher a seção**; um pattern de 1 compasso numa seção de 4 toca 4 vezes.

| opção | padrão | o que faz |
|---|---|---|
| `step=` | `1/16` | quanto dura cada passo. Precisa dividir o compasso. Toda duração do Ferret aceita a pontuada (`1/4.`, uma vez e meia) e a de tercina (`1/8t`, dois terços: o mesmo que `1/12`): no `step=`, nos geradores (`arp up 1/8t`, `chord 1/4.`), no `echo=` e no balanço |
| `oct=` | `4` | a oitava do grau 1. Em `key=Dm`, `oct=4` faz o 1 ser o ré 4 |
| `vel=` | `0.8` | a força das notas, de 0 a 1, ou uma faixa sorteada nota a nota: `vel=0.3..0.6` |
| `gate=` | `1` | quanto do que está escrito a nota soa: com `1`, ela vai até a próxima; com `0.5`, solta na metade. É o mesmo `gate=` dos geradores (o `arp` usa `0.85`) |
| `swing=` `swing.step=` `loose=` | os do `song` | o balanço e o tempo solto só deste pattern (ou só desta linha). Escrito aqui, o `swing=` balança os pares de passos deste pattern: num `step=1/8`, as colcheias |
| `bend=` | um quarto da nota | em quantos segundos a [nota que se curva](#a-nota-que-se-curva) (`3b>3`) chega na outra, de `0.01` a `4`. Ex.: `bend=0.15` |
| `follow=chord` | (no tom) | os graus seguem o acorde de cada compasso: o `1` é a fundamental dele, o `3` e o `5` são a terça e a quinta dele (a terça menor no `Am`, a quinta diminuta no `Bm7b5`), o `7` é a sétima dele; o `2`, o `4` e o `6`, os da escala do tom a partir da fundamental. O `1` fica perto do mi da oitava, como no `root` (com `oct=2`, entre o sol# 1 e o sol 2). Uma linha de baixo escrita uma vez (`baixo : 1 - - 5 5 - - .`) serve para todos os acordes. A seção precisa de `chords=` |
| `ahead=` | (no compasso) | com `follow=chord`: a nota que cai nesse tanto antes do compasso já conta do acorde seguinte (`ahead=1/8`: a última colcheia; no último compasso da seção, o primeiro acorde da seção seguinte). O baixo que antecipa, da salsa e do jazz. Uma duração menor que o compasso |

As opções valem para o pattern inteiro ou só para uma linha (no fim dela); a da linha vence.

**Os passos:**

| passo | o que faz |
|---|---|
| `1` a `7` | o grau da escala do tom. `8` é o 1 uma oitava acima, `9` o 2 acima, e assim por diante |
| `7#` `3b` | o grau meio tom acima ou abaixo (o `#` e o `b` vêm depois do número) |
| `5'` `5''` | uma ou duas oitavas acima |
| `5,` `7#,` | uma oitava abaixo (o `,` pode vir depois do `#`) |
| `A4` `C#5` `Bb3` | a nota pelo nome, sem depender do tom |
| `3b>3` `5>6>5` | a [nota que se curva](#a-nota-que-se-curva): sai da primeira e chega na outra durante a nota (o bend da guitarra); `5>6>5` sobe e volta. Vale com graus e com nomes (`Eb4>E4`) |
| `-` | segura a nota de antes por mais um passo |
| `.` | pausa |
| `x` `X` | na bateria: toca, e toca forte (força 1). A bateria não aceita graus |
| `x3` `X2` | na bateria: três (ou duas) batidas iguais dentro do passo, o rufo. De 1 a 16 |
| `x?` `5?` | toca metade das vezes; `x?0.3`, três vezes em dez. O sorteio muda a cada volta do pattern e sai do `seed=`: o mesmo arquivo dá sempre o mesmo som. Vale também nas notas (`5?`) e no rufo (`x3?`, as três juntas) |
| <code>&#124;</code> | a barra de compasso: não toca nada, mas o Ferret confere se cada compasso tem os passos certos |

```ferret
# Uma frase em sol maior: graus, uma nota com nome e um sustenido
song tempo=110 key=G
inst flauta bell
inst bumbo kick
pattern frase step=1/8 oct=5
  flauta : 1 2 3 - 5 - 3 . | 4# 5 6 5 3 - 1 . | D6 - 7 6 5 - - - | 1 - - - - - - .
  bumbo  : x . . . x . . . x . . . x . . . | x . . . x . . . x . x . X . . . | x . . . x . . . x . . . x . . . | x . . . x . . . x . x . X . . .  step=1/16
section a bars=4
  play frase
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=lZDLSsRAEEX3_RUHZmui7UyiBLIT_ALBbSX2hDDp7tAPcCAfLyaZnQpyKao49aLqwJsVzkGiwViin7Ay-tAwBMnxjmwF55PQe4vz1mDIlphjMm788Cp6N5CMnX2r9QMXc21f1ehi4jxJTkJnpmkDXbad5zL2FzVLSia4fXNMZm71_TO-T22luLU2aB45UlBRcKRk4XSgoqZasV7RS03B0wqLVQt6jzaVin05DZ-Uq37zy4-Zb3v_s-J_M24361pF06fRO4ROQmxPCuZJrttvlIQgbjCI-gI&nome=guia-referencia-2)

Os patterns podem ter comprimentos diferentes em cada linha: o pattern dura o da linha mais longa, arredondado para compassos inteiros. A linha mais curta toca uma vez só, no começo, e espera o pattern voltar; quando ela dura a metade do pattern ou menos, o Ferret avisa (se for de propósito, complete a linha com `.` até o fim).

### A nota que se curva

```ferret
# O bend do blues: a terça menor sobe até a maior (3b>3), o 4 sobe um tom (4>5), o 5 sobe e volta (5>6>5)
song tempo=88 key=A swing=0.66 swing.step=1/8
inst guitarra pluck decay=2.4
pattern lick step=1/8 oct=4 bend=0.12
  guitarra : . . 3b>3 - 1 - . . | 4>5 - - - 3 1 . . | . . 3b>3 - 1 - 5 - | 5>6>5 - - - - - . .
section a bars=4
  play lick
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=XU9RaoQwEP3PKR70x4WaXdcoshChJ-gZRh1E1ESS2CLsfUrPsRcrxi2FMj8zb96bee8F72jYdOgsmmllfwMhsHt8EWY21sHbhkHh8Q3CTIN1SPKmzk-vsFDHdp0R7IxE1UWEiwNmfNgpEJKiLuviJLw1PQLPi9VVhZE3_Qb_OZheX2RZHq30gRednSsxGB_Qr0Mg5wjLtLYjOm5p01epxEIhsDOYhnbErwa2DVrFPPois6vA34EbJCR250iRIY3jHaoukMbKkT2xf8SdcEfM8KSmh1x4bsNgDQgNOa-VAJaJtmhK7F9NzyDxAw&nome=guia-referencia-3)

- **`3b>3`:** a nota sai do `3b` e chega no `3` durante a própria nota. É o mesmo `>` das opções (`cut=400>4000` vai de um valor ao outro na seção); aqui, vai de uma nota à outra na nota. Dos dois lados vem um grau (com `#`, `b`, `'` e `,`) ou um nome (`Eb4>E4`). O `-` depois dela segura a nota de chegada.
- **`5>6>5`, o caminho:** com mais de um `>`, a nota se divide em partes iguais, uma por trecho: sobe na primeira metade e volta na segunda. Até duas oitavas longe da primeira nota.
- **`bend=`, o tempo da curva:** em quantos segundos a nota chega na outra (`bend=0.12`, o bend rápido da guitarra; `bend=0.5`, o deslize lento). Sem ele, num quarto da nota (num quarto de cada trecho, no `5>6>5`). Vale no pattern inteiro, numa linha dele ou no `stinger`.
- **No tom e no acorde:** cada nota do caminho segue o tom da seção (`key=`), o `up=` e o `follow=chord`, como a nota de partida. O aviso da nota fora do tom olha onde a curva chega: o `3b>3` sai de fora do tom e chega no `3`.
- **Quem curva:** o `synth` e os nomes prontos dele (o `lead`, o `acid`, o `sub`…), o `fm` (o `keys`, o `organ`), o `pluck` (a corda esticada), o `pad`, o `bass`, as [cordas da orquestra](#as-cordas-da-orquestra) (também no `art=pizz`) e os [sopros](#os-sopros-da-orquestra). O `bell`, a `harp`, o `timpani`, a `celesta`, o `glockenspiel` e os `chimes` não curvam: tocam a primeira nota, e o `--check` avisa.
- **O `glide=` continua:** ele escorrega da nota de antes até a nova (o slide); o `>` curva a própria nota. A nota que vem depois de uma curva escorrega de onde a curva chegou.
- **No MIDI**, a curva vai no pitch bend do canal, a cada 10 ms, e volta ao meio quando a nota solta. O pitch bend vale o canal inteiro: as notas do mesmo instrumento que tocam junto com a curva curvam também. Uma curva de mais de dois semitons abre o alcance do bend no começo da trilha (o RPN 0).
- **Na partitura**, a curva vira uma nota por ponto do caminho, ligadas pelo glissando, que o MuseScore toca: cada nota vai até onde a curva chega na seguinte (no `bend=`, ou num quarto da nota), na grade de semicolcheia. O MuseScore escorrega no fim da nota de onde o glissando sai, e chega na hora certa.
- **Na folha** (`--contact`), a nota que se curva é desenhada na altura de cada momento; o `--at` escreve o caminho (`C5>C#5`).

### O balanço e o ritmo

```ferret
# Um lo-fi de dois compassos: o balanço, o rufo, as notas que tocam às vezes e o euclid
song tempo=86 key=F swing=0.6 loose=6ms
inst bumbo   kick
inst caixa   snare vol=-4
inst chimbal hat   vol=-8
pattern batida
  bumbo   : euclid 3 8
  caixa   : . . . . x . . . . . . x?0.3 x . x3 .
  chimbal : x x x? x x x x? x x x x? x x x x? x  vel=0.4..0.7
section a bars=2
  play batida
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=dU5BbsIwELz7FSP1ClZUUIoiWdz6gz5gkyzBwvaGrENDX9NbH8LHKkjKrZrDzs5oZ-cFHxFB1gePltGKVzQSe1IVrSCoKVC6_cgKgmE8yAqkSJJJcR4ZWRqKuH0rLvzFCoaAxyb41qikDpljL25X4sRX9w799KlzhS0RRJRdGdX4pBn1GGsBcPLNaVYa8hMB0EQD4yLBrbeLc_SxpoAjZWB2dqannHlIqCn7lgyeidXSBxvsDJ6xFeyC6cke276wm4c2bWDvB8u3CtMd-3n8R3Dh4Aq7tbawb0a5yV4SCDUN6l4N0Ae6_pWkYaDUMcj8Ag&nome=guia-referencia-4)

- **`swing=`** atrasa o segundo passo de cada par: com 0.6, um par de semicolcheias vira 60% e 40% do tempo dele. No `song`, ele vale na grade do `swing.step=` (`1/16`); num pattern, numa linha ou num gerador, nos passos dele (num `arp up 1/8`, as colcheias). Só balançam os passos de `1/8` ou menores: o `chord hold` fica no lugar. Um par que não cabe inteiro no fim do compasso (no 7/8) fica reto.
- **`euclid 3 8`** é a linha inteira de uma bateria: três batidas espalhadas o mais por igual que dá em oito passos (`x . . x . . x .`, o tresillo). Um terceiro número gira o ritmo: `euclid 3 8 2` começa dois passos depois. O ciclo repete até fechar compassos inteiros.
- **`rhythm samba`** também é a linha inteira de uma bateria: a parte deste instrumento num ritmo com nome (o samba, o baião, a clave do son, a bossa, o reggae…). Veja [os ritmos com nome](#os-ritmos-com-nome).
- **`loose=`** sorteia, para cada nota, um pouco antes ou depois. Uma nota nunca passa para o compasso de antes: o loop e os trechos do jogo cortam no compasso.
- **O tempo escrito continua o mesmo:** a folha mostra as notas onde elas soam, mas o estúdio e o `fixar em pattern` usam a grade em que elas foram escritas.

## section: um trecho da música

```text
section nome bars=4 chords=nome
  instrumento : gerador
  play pattern pattern …
```

| opção | padrão | o que faz |
|---|---|---|
| `bars=` | `4` | quantos compassos o trecho tem |
| `chords=` | (nenhum) | a lista de acordes do trecho. Os geradores precisam dela |
| `key=` `mode=` | os do `song` | outro tom (ou modo) só nesta seção: os graus dos patterns e os acordes escritos em graus mudam de nota; os escritos com nome (`Dm`, `A4`) ficam. Veja [O tom e o andamento de uma seção](#o-tom-e-o-andamento-de-uma-seção) |
| `tempo=` | o do `song` | outro andamento só nesta seção (`tempo=96`), ou um que muda ao longo dela (`tempo=96>70`: freia; `tempo=90>120`: acelera) |
| `meter=` `beats=` | os do `song` | outro compasso só nesta seção (`meter=7/8`), e os grupos dele (`beats=2+2+3`). Veja [O compasso, o rubato e a fermata](#o-compasso-o-rubato-e-a-fermata) |
| `rubato=` | o do `song` | o andamento que respira só nesta seção, de 0 a 0.5 (`rubato=0` desliga o do `song` aqui) |
| `fermata=` | (nenhuma) | o último tempo da seção segura mais estes tempos, com todos os instrumentos juntos, de 0.5 a 8: `fermata=2` faz ele durar três |

Dentro da seção, cada linha recuada é um **gerador** (o Ferret escreve as notas a partir dos acordes), um **`play`** (toca patterns escritos à mão) ou uma linha que só muda o timbre naquela seção (`baixo : cut=400>4000`, em [O timbre numa seção](#o-timbre-numa-seção)). No lugar do instrumento, um grupo (`cordas : chord hold`) reparte o acorde entre os instrumentos dele (em [group](#group-o-acorde-repartido)).

**Os geradores:**

| gerador | o que toca | padrão |
|---|---|---|
| `chord hold` (ou só `chord`) | o acorde inteiro, segurado o compasso todo | `oct=3` |
| `chord 1/4` | o acorde repetido a cada semínima (ou `1/8`, `1/2`…) | `oct=3`, `gate=0.8` |
| `arp up 1/8` | o arpejo: as notas do acorde uma de cada vez, subindo, a cada colcheia | `oct=4`, `gate=0.85` |
| `arp down 1/16` | descendo | |
| `arp updown 1/8` | sobe e desce, sem repetir as pontas | |
| `root 1/4` | a fundamental do acorde, no grave: a linha de baixo | `oct=2`, `gate=0.85` |
| `root hold` | a fundamental segurada o compasso todo, como o `chord hold` | `oct=2` |
| `walk 1/4` | o baixo que anda: uma nota por tempo, subindo pelas notas do acorde (a fundamental, a terça, a quinta, a sétima), e a última meio tom ao lado da fundamental do acorde seguinte, para chegar nela | `oct=2`, `gate=0.85` |
| `strum 1/4` | o acorde dedilhado: as notas uma logo atrás da outra (12 ms, nunca mais que um quarto do passo), de baixo para cima; no contratempo, de cima para baixo e um pouco mais fraco, como a mão que volta | `oct=3`, `gate=0.85` |
| `chord power 1/8` | o acorde de quinta (o power chord do rock): a fundamental, a quinta e a oitava do acorde de cada compasso, sempre nessa ordem, com a fundamental do mi 2 ao ré# 3. Vale também no `strum` e no ritmo escrito (`chord power x x x x`) | `oct=2` |
| `chord x . . x . . x .` | o acorde **no ritmo escrito**: `x` toca, `X` toca forte, `-` segura, `.` espera. Os passos de um compasso dão o tamanho do passo (oito num 4/4: colcheias); com <code>&#124;</code>, vários compassos, que se repetem. Vale também no `strum` e no `root` (`root x . . x . . x .`) | `gate=0.85` |

As opções dos geradores, no fim da linha:

| opção | o que faz |
|---|---|
| `oct=` | a oitava. No `chord` e no `strum`, a nota de baixo fica entre o sol dessa oitava e o fá# de cima; no `arp`, o arpejo começa na fundamental dessa oitava; no `root` e no `walk`, o baixo começa entre o sol# de baixo e o sol dessa oitava |
| `vel=` | a força: `vel=0.5` ou `vel=0.35..0.5` |
| `gate=` | quanto de cada passo a nota soa: `1` liga uma na outra, `0.5` é curto (o `release=` do timbre vem depois) |
| `swing=` `swing.step=` `loose=` | o balanço e o tempo solto só deste gerador (no passo dele); sem eles, valem os do `song` |
| `cut=400>4000`, `vol=-20>-6`… | as opções do timbre, só nesta seção (veja [O timbre numa seção](#o-timbre-numa-seção)) |
| `dyn=pp>f`, `art=staccato` | a força e o jeito de tocar, só nesta seção (veja [A orquestra](#a-orquestra-a-força-os-jeitos-de-tocar-e-o-midi)) |

O `chord` escolhe, a cada compasso, a inversão que anda menos em relação ao acorde de antes (condução de vozes), então a harmonia soa ligada. O `root` fica numa faixa fixa de uma oitava, para o baixo não pular de oitava entre ré e si bemol. No último compasso da seção, o `walk` chega no primeiro acorde da seção seguinte do `arrange` (no fim da música, no da seção do loop).

**`play`** toca um ou mais patterns ao mesmo tempo; `vel=` multiplica a força de todas as notas deles, e `up=` sobe todas elas alguns graus na escala do tom (`up=2`: o tema uma terça acima; `up=-2`, abaixo), sem copiar o pattern. As notas com nome (`A4`) sobem junto, pela escala; a bateria fica. **`with=flauta`** toca as notas do pattern na flauta, no lugar do instrumento escrito nele, sem copiar o pattern (a bateria fica de fora); com vírgula, em vários (`with=flauta,oboe`), e um grupo vale todos os instrumentos dele. Com outra linha `play` do mesmo pattern, a melodia sai dobrada:

```text
  play batida tema vel=0.7
  play tema up=2
  play tema with=flauta up=7     # o tema na flauta, uma oitava acima
```

### O tom e o andamento de uma seção

```text
song tempo=120 key=D mode=dorian
section b bars=4 chords=jazz key=E tempo=100     # outro tom e outro andamento só aqui
section fim bars=4 chords=jazz tempo=96>72       # o andamento freando até o fim
```

- **O tom da seção** muda os graus (dos patterns e dos acordes em romano) e a escala do `up=` e do `follow=chord`. O aviso de nota fora do tom olha o tom de cada compasso.
- **O andamento da seção** muda o tamanho dos compassos dela: a folha, o `--at`, o `--info` e o estúdio contam os compassos pela tabela dos começos. O `tempo=96>72` anda em linha reta, tempo a tempo, de um ao outro. O balanço e o tempo solto contam no andamento de cada compasso. O eco no tempo (`echo=1/8.`) e o chorus seguem o andamento do `song`.
- **Na música do jogo**, cada trecho ganha o andamento da seção dele no `.import` (a troca no compasso funciona). No `tempo=96>72`, o Godot conta os compassos com um andamento só: a fila emenda no fim do trecho, mas `trecho()` e `camada()` no meio dele não caem no compasso, e o `-o musica.tres` avisa.

### O compasso, o rubato e a fermata

```ferret
# uma introdução livre, uma dança em 7/8 e um fim que segura
song tempo=120 key=Dm
inst sanfona organ
inst baixo   bass
inst darbuka darbuka
chords roda : i iv V i

pattern tambor step=1/8
  darbuka : X . x . X x x

section intro bars=4 chords=roda rubato=0.25
  sanfona : chord hold
  baixo   : root hold

section danca bars=4 chords=roda meter=7/8 beats=2+2+3
  sanfona : chord . x . x . x x oct=4
  baixo   : root x . x . x . .
  play tambor

section fim bars=1 chords=roda fermata=2
  sanfona : chord hold
  baixo   : root hold

arrange intro danca fim
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=lZFBbsIwEEX3PsWXuqQKkFIVRfKuZ6jYThInWGBPOrZROE8XHISLVWCatiqbLixLX6M_7_95QHIE66Nwm86n8wdjbw9iHq96S_58IhiHl_kaBsmhsw7vySCYPgmpwL5HNG5gvSwX2JmjfnXK-hARyHfsCSw9-SzVZEcGUFMIWWlJ6rSjr181W5Y2QLglVLCwB7zBKjVQjEY8IrmaBSGaQS_na4XJocIGBUYU2GDEqFQwTbTsczjUJEGvkP311V9STZH1oiifFSbcKs9gy_tWYUKuIMwxq5N1S76he9bORCP6UlptKAZdzsrZ050lGTi_EdxEvfq7c_wxVihg2NPxVsQ3yuUuV5DlL5DOiKNIuvxnQhIh35tbeTlnZ536BA&nome=guia-referencia-5)

- **O compasso da seção** (`meter=7/8`) vale só nela: as outras ficam no do `song`. O pattern tocado nela conta os passos no compasso dela (sete colcheias no 7/8), e o aviso diz quando um pattern não fecha ("7 por compasso no 7/8"). O `chord 1/8`, o `arp` e o ritmo escrito (`chord . x . x . x x`) também contam no compasso dela.
- **Os grupos** (`beats=2+2+3`) dizem onde caem os tempos fortes: um-dois, um-dois, um-dois-três. No começo de cada grupo, o acorde e o arpejo tocam um pouco mais forte, e o `euclid` toca forte (`X`). Os grupos precisam somar o número de cima do compasso. Sem `meter=` na seção, o `beats=` dela vale no compasso do `song`.
- **O rubato** (`rubato=0.25`) faz o andamento respirar, como um músico tocando sozinho: em cada frase de quatro compassos, ele segura no começo, corre no meio e segura de novo no fim. A curva de cada frase é sorteada pelo `seed=`. Cada frase dura o mesmo que sem rubato, então o loop, as camadas e as seções seguintes não andam. O `rubato=` do `song` vale em toda seção que não tem o dela.
- **A fermata** (`fermata=2`) segura o último tempo da seção: o andamento cai ali, então todos os instrumentos seguram juntos, e a seção seguinte começa depois. O tempo é a figura de baixo do compasso (a semínima no 4/4), a semínima pontuada no 6/8, ou o último grupo do `beats=`. Junto com o `tempo=96>72`, a fermata vem depois do rit.
- **A folha** mostra o compasso da seção na faixa dela quando ele muda (`danca 7/8 (2+2+3)`), e também o rubato e a fermata. O `--at` diz o compasso do trecho (`em 7/8 (2+2+3)`) e conta o tempo nele; o `--info` mostra cada seção com o dela.
- **Na música do jogo**, o `.import` de cada trecho conta as batidas do compasso dele (sete no 7/8). A fermata conta como o andamento que muda (o `-o musica.tres` avisa); no rubato, cada frase de quatro compassos acaba no lugar certo, e só no meio dela a troca cai um pouco antes ou depois do compasso.

### O timbre numa seção

Uma opção do timbre escrita numa linha da seção vale **só naquela seção**. Com dois números, `a>b`, ela vai de um ao outro ao longo da seção: o filtro que abre na subida, o tapete que cresce.

```text
section subida bars=4 chords=c
  tapete : chord hold cut=900>5000 vol=-10>-4   # no fim da linha do gerador
  baixo  : cut=500>2500 res=0.3>0.6             # ou numa linha só do timbre
  caixa  : vol=-22>-8                           # também na bateria
  play rufo linha
```

- **Vale qualquer opção do timbre** daquele instrumento (as de `inst`, como `cut=`, `decay=`, `drive=`), e mais `vol=`, `pan=` e `reverb=`. Da mesa de efeitos, valem o `echo.mix=` (o eco que cresce: `echo.mix=0.1>0.5`), o `drive=` e o `crush=`; o `echo=`, o `duck=` e o `chorus=` valem o instrumento inteiro, na linha do `inst`. A linha sem gerador (`baixo : cut=600`) só muda o timbre; o que toca vem dos outros geradores e dos `play` da seção.
- **O número escrito é o valor, e não uma soma:** `vol=-22>-8` vai de −22 dB a −8 dB, seja qual for o `vol=` do `inst`. Fora da seção, volta o do `inst`.
- **Como cada opção anda:** o `vol=`, o `pan=`, o `reverb=` e o `echo.mix=` giram como um botão, a cada instante (e a troca na virada de uma seção leva 10 ms, sem estalo). O `cut=` e o `res=` andam **dentro da nota**: um acorde segurado abre aos poucos. As outras (`decay=`, `bright=`, `drive=`…) valem nota a nota: cada nota pega o valor do momento em que começa.
- **A frequência anda por igual, em notas:** `cut=400>4000` passa por 1265 Hz no meio da seção (a mesma distância de 400 a 1265 e de 1265 a 4000, como o ouvido sente), e não por 2200. As outras opções andam em linha reta.
- **O balanço numa seção** (`cut=300~2400@1/16`) vale só ali, e o tempo dele pode andar: `cut=300~2400@1/8>1/32` acelera ao longo da seção. O `lfo=` e o `chop=` também mudam numa seção. Veja [o som que balança](#o-som-que-balança-o-balanço-e-o-recorte).
- **A melodia de uma seção:** `oboe : role=lead` numa linha da seção diz que, ali, a melodia é o oboé (e não a do `inst`). Nas seções sem `role=`, vale o `role=lead` dos `inst`.
- **Cada vez que a seção toca, a curva começa de novo.** Uma opção escrita duas vezes para o mesmo instrumento na mesma seção é erro.
- **Na música com loop**, o Ferret avisa quando quem soa no fim e no começo do loop volta, de uma vez, para outro timbre: a volta daria um salto que a música inteira não tem.
- **Para conferir:** a folha de conferência ganha uma faixa para cada opção que muda (com o valor ao longo da música); o `--at 14` diz de quanto a quanto ela vai naquele compasso; o `--diff` diz o que mudou no timbre das seções.

### O som que balança: o balanço e o recorte

Na música eletrônica, o som se mexe no tempo da música: o filtro do baixo vai e volta a cada colcheia (o wobble do dubstep), e o tapete abre e fecha no ritmo (o tapete picado do trance). No Ferret, são o **balanço** (`~`) e o **recorte** (`chop=`):

```text
inst baixo  synth wave=saw cut=300~2400@1/8 res=0.5   # o filtro vai e volta a cada colcheia
inst tapete supersaw chop=x.xx.xx.x.xx.xx.             # o volume abre e fecha nesse ritmo

section drop bars=8 chords=pista
  baixo : root 1/4 cut=300~2400@1/16 lfo=square        # no drop, o balanço dobra e pula
section subida bars=4 chords=pista
  baixo : root 1/4 cut=300~2400@1/8>1/32               # na subida, o balanço acelera
```

- **`a~b@tempo`:** a opção vai de `a` até `b` e volta, uma volta a cada `tempo` (uma duração, como no `step=`: `1/8`, `1/4.`, `1/8t`, `2/1`, de 1/64 a 16/1). O relógio é o da música: as voltas contam desde o começo dela e caem junto com o compasso, também numa seção com o andamento que muda (`tempo=140>110`: o balanço freia junto).
- **Onde vale:** no `cut=` e no `res=` (o filtro anda dentro da nota: um acorde segurado abre e fecha) e no `vol=`, no `pan=` e no `echo.mix=` (na mistura, como um botão girando). No `cut=`, a frequência anda por igual em notas, como no `cut=400>4000`.
- **No `inst`,** o balanço vale na música inteira, menos nas seções que escrevem a mesma opção. **Numa seção,** vale só ali, e o tempo pode andar: `@1/8>1/32` acelera ao longo dela, e `@1/16>1/2` freia.
- **`lfo=`, o jeito:** `sine` (o padrão: redondo, começa em `a`), `tri` (sobe e desce em linha reta), `square` (metade da volta em `a`, metade em `b`), `saw` (sobe de `a` até `b` e pula de volta), `down` (desce de `b` até `a` e pula de volta) e `random` (um valor sorteado a cada volta, pelo `seed=`). Ele vale para todos os balanços do instrumento: o do `inst`, na música inteira; o de uma seção, só ali. Os pulos levam uns 4 ms, sem estalo.
- **`chop=`, o recorte:** cada letra é um passo, e o compasso se divide pelo número de letras: `x` abre, `.` fecha e `x?` abre metade das vezes (um sorteio a cada passo, pelo `seed=`: o glitch). 16 letras no 4/4 são as semicolcheias; `chop=x` deixa o compasso inteiro aberto (numa seção, para de recortar). A borda leva 5 ms, sem estalo, e o recorte age antes da sala e do eco: a cauda deles continua.
- **O `wobble` já balança:** `inst baixo wobble` é o `cut=250~2400@1/8`. Escrever o `cut=` (no `inst` ou numa seção) troca o balanço dele.
- **Na música com loop,** o Ferret avisa quando o balanço não fecha a volta: o loop acaba no meio de uma volta, e a emenda daria um salto. Um tempo de volta que cabe nos compassos do loop (`@1/8`, `@1/4`, `@1/1`) sempre fecha.
- **Na música do jogo,** cada trecho sai com o balanço e o recorte no lugar: em fila, os trechos emendam como na música inteira.
- **No MIDI e na partitura,** só as notas saem: o balanço e o recorte ficam no som do Ferret.
- **Para conferir:** na folha, a faixa da opção desenha a onda, e cada instrumento com `chop=` ganha uma faixa com o volume abrindo e fechando; o `--at` diz quantas voltas o balanço dá no compasso; o `--diff` diz quando o balanço mudou.

### A orquestra: a força, os jeitos de tocar e o MIDI

```text
inst celos    cellos                           # o naipe de violoncelos: o som, a faixa e o MIDI
inst trompas  organ   midi=horns art=legato    # o instrumento da trilha no MIDI; o legato, no instrumento inteiro
section abertura bars=8 chords=a
  celos    : root hold dyn=pp>f                # do pianíssimo ao forte, ao longo da seção
  violinos : chord 1/8 art=staccato dyn=mf     # só nesta seção
  violas   : art=pizz                          # numa linha só do timbre: vale a seção inteira
```

- **`dyn=`, a força do músico**, de `ppp` a `fff` (`ppp` 0.125, `pp` 0.25, `p` 0.375, `mp` 0.5, `mf` 0.625, `f` 0.75, `ff` 0.875, `fff` 1), ou um número de 0 a 1. No `inst`, vale a música inteira; numa linha da seção, só ali, e `dyn=pp>f` anda ao longo dela: a nota segurada cresce por dentro. O `vol=` é o botão da mistura; o `dyn=` é o músico tocando mais forte.
- **Nas [cordas](#as-cordas-da-orquestra), nos [sopros](#os-sopros-da-orquestra) e no [tímpano](#a-percussão-da-orquestra-e-a-harpa), a força muda o som:** o `pp` é escuro (com o chiado do arco, ou o ar da flauta); o `ff`, brilhante (o metal rasga, a baqueta acorda os agudos da pele). O volume sobe junto, uns 4 dB por degrau. **Nos outros timbres, ela muda o volume:** cada degrau, uns 4 dB (do `pp` ao `ff`, 20 dB), e o `mf` é o volume de sempre. Ela anda como o `vol=`, a cada instante.
- **O `vel=` continua sendo a força de cada nota**, o acento: a nota soa com os dois juntos.
- **`art=`, o jeito de tocar:** `staccato` toca metade da nota; `marcato` acentua (a força da nota sobe um terço, até 1) e solta um pouco (três quartos da nota); `legato` liga: cada nota vai até a próxima da mesma linha começar (tira o respiro do `gate=`; uma pausa escrita fica, a não ser que seja menos da metade do tempo até a próxima nota: aí ela também é ligada). Num pattern, o `gate=` já é 1, e o `legato` quase não muda nada: ele aparece com um `gate=` menor ou nos geradores. O `tremolo`, o `pizz` e o `mute` mudam o som das [cordas da orquestra](#as-cordas-da-orquestra); nos [sopros](#os-sopros-da-orquestra), o `tremolo` é o frulato e o `mute`, a surdina dos metais; no [tímpano](#a-percussão-da-orquestra-e-a-harpa), o `tremolo` é o rufo, e o `staccato` abafa a pele (e a barra da celesta, do glockenspiel e dos sinos); nos outros timbres, valem só no MIDI. O jeito vale o instrumento inteiro (no `inst`) ou a seção inteira (numa linha dela), sem `>`.
- **`midi=`, o instrumento da trilha no MIDI:** o som do Ferret não muda. Os nomes da orquestra também são timbres (`inst violinos violins`, `inst trompas horns`, `inst timpano timpani`): aí o som, a faixa e o MIDI vêm juntos, sem o `midi=`. Os nomes, com a faixa do instrumento de verdade (a nota que soa) e o número do General MIDI:

| família | nomes | faixa | no MIDI |
|---|---|---|---|
| cordas | `violin`, `viola`, `cello`, `contrabass` | G3 a E7, C3 a E6, C2 a A5, E1 a G4 | 41, 42, 43, 44 |
| o naipe (uma trilha) | `violins`, `violas`, `cellos`, `basses` | as mesmas | 49 (que o MuseScore abre como "Violins (section)"), 42, 43, 44 |
| harpa | `harp` | C1 a G7 | 47 |
| madeiras | `piccolo`, `flute`, `oboe`, `clarinet`, `bassoon` | D5 a C8, C4 a C7, Bb3 a G6, D3 a Bb6, Bb1 a Eb5 | 73, 74, 69, 72, 71 |
| metais | `horn` (`horns`), `trumpet` (`trumpets`), `trombone` (`trombones`), `tuba` | B1 a F5, E3 a C6, E2 a D5, D1 a F4 | 61, 57, 58, 59 |
| percussão com nota | `timpani`, `celesta`, `glockenspiel`, `chimes` | D2 a C4, C4 a C8, G5 a C8, C4 a F5 | 48, 9, 10, 15 |
| na bateria | `bassdrum`, `cymbals`, `triangle` | | as notas 35, 49 e 81, no canal 10 |

  Os números da tabela contam do 1, como as listas do General MIDI; `midi=41` é o violino. Os da bateria só valem num instrumento de bateria (`inst bumbo kick midi=bassdrum`), e os outros só num instrumento de nota.
- **Para conferir:** com `midi=` (ou com um timbre da orquestra), o `--check` avisa da nota fora da faixa do instrumento de verdade ("os celos não descem abaixo de C2"). A folha ganha a curva da força de cada instrumento que escreve `dyn=` numa seção, com os nomes (`celos pp>f`), e o `--at` diz a força de cada compasso.

### As cordas da orquestra

```ferret
song tempo=72 key=Dm
inst violinos violins                 # o naipe: 6 músicos
inst celos    cellos  players=2       # só dois celos
inst solo     violin  art=legato      # um violino só, com as notas ligadas
chords c : i VI III VII
section a bars=4 chords=c
  violinos : chord hold oct=4 dyn=pp>f    # cresce e abre o brilho dentro da nota
  celos    : root 1/4 oct=3 art=pizz      # a corda beliscada
  solo     : arp up 1/8 oct=5
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=XZBNagMxDIX3PsWDbgshbfrDgLvqZi6QvcZWJ6Yey1hOIblWd93mYiV2k0C1EpI-6T2ppBmVlyz25QGffLDviwlJK76CxJBE_xLF_7iDIFHIPOAZy-lHgxPtrOMoDXAcW5YjHbiofbiyevqGl6B9tmMqUVq7nwSoVBt5pioXbL9chJ033MPJAlIkqaSIYSZPatxOilc4DAjYjhjHEdtxNMquBkkgTFTUbtAHrTO42R16FTuJHuKq3cAfks357aNLcIXVMRg0FYZgKiHuBJ5TLQJPTYzB7QkDikjFerVp-x6brRyOx4spgpPiCRPHoI78mb7-YgCVjH3GevXa-CdDpVCaGWR-AQ&nome=guia-referencia-6)

A corda tocada com arco, pelo que o ouvido ouve: a serra (a corda que escorrega do arco uma vez por volta), o chiado do arco e o corpo de madeira, que ressoa onde o corpo do violino ressoa (o ar da caixa, a madeira, o cavalete), na escala do tamanho de cada um.

| tipo | o instrumento | faixa (a nota que soa) | no palco | no MIDI |
|---|---|---|---|---|
| `violin` (`violins`) | o violino (o naipe, 6 músicos) | G3 a E7 | `pan=-0.4` | 41 (49) |
| `viola` (`violas`) | a viola (o naipe, 4) | C3 a E6 | `pan=0.1` | 42 |
| `cello` (`cellos`) | o violoncelo (o naipe, 4) | C2 a A5 | `pan=0.35` | 43 |
| `contrabass` (`basses`) | o contrabaixo (o naipe, 3) | E1 a G4 | `pan=0.5` | 44 |

Todos com `reverb=0.35`. O `pan=` e o `reverb=` são o lugar de cada um no palco; escrever muda.

| opção | padrão | o que faz |
|---|---|---|
| `players=` | 1 no solista; 6, 4, 4 e 3 no naipe | quantos músicos tocam, de 1 a 16. Cada um tem o seu vibrato, um fio de desafinação, um começo uns milissegundos depois e o seu lugar no estéreo, tudo sorteado pelo `seed=`. Numa seção, `players=2>6` põe mais gente a cada nota nova |
| `vibrato=` | `0.13` | o quanto a nota balança, em semitons. Entra devagar (na nota ligada, já está lá), cada músico no seu ritmo |
| `attack=` | `0.09` | segundos para o arco pegar |
| `release=` | `0.3` | segundos para a corda parar depois de soltar |
| `bright=` | `0.5` | o brilho, de 0 (escuro) a 1 (brilhante). A força também abre o brilho |

- **A força (`dyn=`) é do músico:** o `pp` é escuro, com mais chiado do arco (o arco mal encosta); o `ff` é brilhante. O volume sobe junto, uns 4 dB por degrau, como nos outros timbres. Com `dyn=pp>f` numa seção, a nota segurada cresce e abre por dentro.
- **Os jeitos de tocar (`art=`) mudam o som:** `legato`, a nota ligada não tem arco novo (entra rápido, com o vibrato já andando); `staccato`, o arco curto; `marcato`, o arco que morde no começo; `tremolo`, o arco indo e voltando de 12 a 16 vezes por segundo, nunca certinho, cada músico no seu; `pizz`, a corda beliscada pelo dedo, no corpo do instrumento (no naipe, até quatro dedos), no volume do arco; `mute`, a surdina: o corpo mais escuro e um pouco mais baixo.
- **Cada nota sai no mesmo volume** em toda a faixa: o corpo de madeira ressoa mais em umas notas que em outras, e o Ferret mede cada altura uma vez e acerta.
- **A conta:** cada nota de um solista custa uns 7 ms de conta por segundo de som; a de um naipe de 6, uns 11 ms. Um `players=` menor deixa mais rápido.
- **O MIDI** leva o instrumento de verdade, e o `--check` confere a faixa dele ("os celos não descem abaixo de C2"), sem precisar do `midi=`.
- O `strings` continua como está: as cordas de sintetizador, que entram devagar.

### Os sopros da orquestra

```ferret
song tempo=76 key=Bb
inst trompas  horns                    # o naipe: 4 trompas
inst metais   trumpets art=mute        # os trompetes com a surdina
inst flauta   flute    art=legato      # uma flauta, com as notas ligadas
inst fagote   bassoon
chords c : I vi IV V
pattern canto step=1/8 oct=5
  flauta : 5 - 6 5 3 - . . | 4 - 5 4 2 - . .   # a pausa no fim é o respiro
section a bars=4 chords=c
  trompas : chord hold oct=3 dyn=p>f       # cresce e o metal abre
  metais  : chord 1/4 oct=4 art=staccato dyn=mf
  fagote  : root 1/2 oct=2
  play canto
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=bZBBTsMwEEX3PsWX2FKqlhRQpLBg1wuwnzqT1CL2WJ4JUiUuxDm4GErSVCzwcvT_0_dTST2MY5bm-QkffGneTi4kNViRmEmBs5Sk-OfdQZAoZK5RrfGlG9koTB0rY8xsCirWxNH4T1eXDhsrvEQQdCxtSLQwuoFGIwDdcO1NjIF7MlkZY6Rr7n5BKJIYKYbQU7uu6aiXmXAiVZHk_FlKq_CoccRnwPEd7y6TGZcET8kEapyb3fYF4q05OKxzahywwRMOeMQGD3jAFypscECF_fUyLSNkGpWQBF2I-PmGoLDmUMQpewuSQDhR0abCsqfxDjfr9XLEWYZ23vCI9pKa_NrdBPrC6hkMmX0PoFNhh5v8FbHbVjOhmgWqkfeTwgkXu-lnVz01iohht93P8b0D8kCXRYijUij1DHK_&nome=guia-referencia-7)

Os sopros, pelo que o ouvido ouve. **Os metais:** uma onda que mexe na outra, da mesma altura; a força faz ela mexer mais, e o forte rasga. O agudo entra uns milissegundos depois do grave (o lábio acertando a vibração), a nota sobe de leve até o lugar, e cada um tem a sua campana: o trompete brilhante, a trompa escura e redonda. **A flauta e o flautim:** quase uma onda pura, o sopro em volta da nota, o ar (mais no piano) e um "t" curto no começo. **O clarinete:** só os harmônicos ímpares, o som oco do tubo reto. **O oboé e o fagote:** a palheta dupla, com ressonâncias fixas, que não andam com a nota: o som fanhoso.

| tipo | o instrumento | faixa (a nota que soa) | no palco | vibrato | no MIDI |
|---|---|---|---|---|---|
| `piccolo` | o flautim | D5 a C8 | `pan=-0.2` | `0.1` | 73 |
| `flute` | a flauta | C4 a C7 | `pan=-0.15` | `0.12` | 74 |
| `oboe` | o oboé | Bb3 a G6 | `pan=0.1` | `0.1` | 69 |
| `clarinet` | o clarinete | D3 a Bb6 | `pan=-0.1` | `0` | 72 |
| `bassoon` | o fagote | Bb1 a Eb5 | `pan=0.15` | `0.08` | 71 |
| `horn` (`horns`) | a trompa (o naipe, 4) | B1 a F5 | `pan=-0.45` | `0` | 61 |
| `trumpet` (`trumpets`) | o trompete (o naipe, 3) | E3 a C6 | `pan=0.25` | `0` | 57 (60 com `mute`) |
| `trombone` (`trombones`) | o trombone (o naipe, 3) | E2 a D5 | `pan=0.4` | `0` | 58 |
| `tuba` | a tuba | D1 a F4 | `pan=0.5` | `0` | 59 |

As madeiras com `reverb=0.4`, a trompa com `0.5` (ela soa virada para trás) e os outros metais com `0.45`. As opções são as das [cordas](#as-cordas-da-orquestra): `players=` (quantos músicos, de 1 a 16), `vibrato=`, `attack=` (o metal entra em 0.035 a 0.07 s; a madeira, em 0.04 a 0.06), `release=` e `bright=`.

- **A força (`dyn=`) é do músico:** o metal `pp` é quase redondo, e o `ff` rasga; a madeira `pp` é escura (na flauta, com mais ar), e a `ff` abre. O volume sobe junto, uns 4 dB por degrau.
- **Os jeitos de tocar (`art=`):** `legato`, a nota ligada sem ataque novo (a língua não bate; o vibrato já está lá); `staccato`, curta; `marcato`, o ataque forte; `tremolo`, o frulato (a língua que rola, o som tremendo 18 a 24 vezes por segundo); `mute`, nos metais, a surdina: sem o grave, fanhoso, e um pouco mais baixo. O `pizz` (e o `mute` nas madeiras) não existe: o Ferret avisa, e o som não muda.
- **O fôlego:** o `--check` avisa quando um solista toca sem respirar mais do que o fôlego dele (a tuba, uns 8 s; a flauta, 10; o oboé, 15), contando as notas emendadas: uma pausa de 100 ms já é um respiro. O aviso sugere uma pausa, o `gate=0.9` (na linha de gerador) ou mais gente no naipe: o naipe respira em revezamento, e não tem aviso.
- **Cada nota sai no mesmo volume** em toda a faixa, como nas cordas: o Ferret mede cada altura uma vez e acerta (a surdina, medida à parte).
- **A conta:** cada nota de um solista custa de 3 a 10 ms de conta por segundo de som (o clarinete é o mais leve; o oboé, o mais pesado); a de um naipe de 4 trompas, uns 12 ms.
- **O MIDI** leva o instrumento de verdade (o trompete com `mute` vira o trompete com surdina), e o `--check` confere a faixa dele, sem o `midi=`.

### A percussão da orquestra e a harpa

```ferret
song tempo=72 key=Dm
inst timpano timpani
inst harpa   harp
inst celesta celesta
inst bumbo   bassdrum
inst pratos  cymbals
chords c : i VI III VII
pattern fim step=1/4
  bumbo  : . . . . | . . . . | . . . . | X . . .
  pratos : . . . . | . . . . | . . . . | X . . .
section a bars=4 chords=c
  timpano : root hold oct=3 art=tremolo dyn=pp>ff   # o rufo que cresce
  harpa   : strum 1/2 oct=3                         # o glissando é um strum
  celesta : arp up 1/8 oct=5
  play fim
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jZAxbsMwDEV3neID3RskTdHCgDp18QWCrrQsJ0YtUSWpwUAv1HP0YkViJ1MLlBw-8QE-Sl85H2ExFfZPO7zH2b8mN2Y12JgKZV51XMwTSSHgoosT4hTV6KqL2dXUMYCOVHupK7EIGSsQ5tTRpC6cWHpFQIMRhxZt2-LQtq6QWZSMYUxQi8VvN3uHK7TB_dqfv05vy-RwvfffBY3BRs4gdCTq91je54PDLYwGwmw48dSDg_kHkJg3iYknRj9nX8rLMAC4A0PqwPioEUGihuhwy6-BmtSE7Wa3cv6qM-c4jaqUe8b3F2padh1u2TcgKagF283zBfd4_v1E8zlCRyKUjxHkfgA&nome=guia-referencia-8)

**Com nota** (tocam em qualquer linha):

| tipo | o instrumento | faixa (a nota que soa) | no palco | opções (padrão) | no MIDI |
|---|---|---|---|---|---|
| `timpani` | o tímpano: a pele afinada, os modos dela puxados para perto da série harmônica pelo ar da caldeira | D2 a C4 | `pan=0.2` | `decay=2.8` (segundos, num lá 2; no grave, mais), `bright=0.5` (a baqueta: 0 é de feltro macio, 1 é dura) | 48 |
| `harp` | a harpa: a corda beliscada pelo dedo, que soa muito no grave | C1 a G7 | `pan=-0.55` | `decay=3.2`, `bright=0.3` (o dedo) | 47 |
| `celesta` | a celesta: barras de metal com martelo de feltro e caixa, quase uma onda pura | C4 a C8 | `pan=0.35` | `decay=1.4`, `bright=0.5` | 9 |
| `glockenspiel` | o glockenspiel: barras de aço e baqueta dura, brilhante | G5 a C8 | `pan=0.3` | `decay=2.6`, `bright=0.5` | 10 |
| `chimes` | os sinos (o sino tubular): o tubo de metal batido em cima, com o som de sino de igreja | C4 a F5 | `pan=0.25` | `decay=5`, `bright=0.5` | 15 |

**Na bateria** (só em `pattern`, com `x` e `X`):

| tipo | o instrumento | opções (padrão) | no MIDI (canal 10) |
|---|---|---|---|
| `bassdrum` | o bumbo da orquestra: a pele grande e frouxa, a baqueta de feltro | `tune=50` (Hz), `decay=1.6` | 35 |
| `cymbals` | os pratos a dois, abertos e longos | `decay=2.8`, `tone=0.65` | 49 |
| `triangle` | o triângulo: a barra de aço dobrada, aguda e longa | `decay=3.5`, `tone=0.5` (o brilho) | 81 |

O `reverb=` de partida é `0.4` na harpa, `0.45` na celesta e no glockenspiel e `0.5` nos outros.

- **No tímpano, a força (`dyn=`) é do músico:** o `pp` é a baqueta que mal encosta, escura; o `ff` acorda os agudos da pele. O `art=tremolo` é o rufo: 12 a 16 toques por segundo, as duas mãos, nunca certinho, cada toque na força daquele instante (com `dyn=pp>ff`, o rufo cresce). O `art=staccato` abafa a pele no fim da nota (o músico põe a mão).
- **A harpa, a celesta, o glockenspiel e os sinos** soam até sumir, como o `pluck` e o `bell`: a nota escrita é o toque. O `art=staccato` abafa a barra no fim da nota (na harpa, não muda). A força muda o volume, como nos timbres de sempre.
- **O glissando da harpa** é um `strum` (o acorde dedilhado) ou um `arp` rápido (`arp updown 1/16`).
- **Cada nota sai no mesmo volume** em toda a faixa: o Ferret mede cada altura uma vez (na harpa, cada nota, porque o dedo sorteado muda o som).
- **O `strings`, o `pluck` e o `bell` continuam como estão.** O `midi=celesta` num `bell` também continua valendo: o som é o do `bell`, e o MIDI, o da celesta.

### Os instrumentos dos Muse Sounds

```text
inst piano    keys      midi=piano                # no Ferret, o keys; na partitura, o piano dos Muse Keys
inst sax      clarinet  midi=sax voice=tenor      # o sax tenor dos Muse Woodwinds
inst sopranos pad       midi=choir voice=soprano  # um naipe do coro (o coro inteiro é um grupo)
inst conga    perc      midi=conga                # a conga dos Muse Percussion, na pauta dela
inst prato    cymbal    midi=ride                 # o prato de condução, uma peça da bateria
group bateria : bumbo caixa chimbal prato         # a bateria numa pauta só: o Drum Kit dos Muse Sounds
```

Os Muse Sounds são as gravações que o MuseScore Studio toca, de graça pelo Muse Hub. **Para tocar com eles,** instale o MuseScore Studio 4 (https://musescore.org) e, no Muse Hub, as coleções: Muse Strings (as cordas), Muse Woodwinds (as madeiras e o sax), Muse Brass (os metais), Muse Keys (o piano e os teclados), Muse Guitars Vol 1 (as guitarras e o baixo elétrico), Muse Harp, Muse Choir e Muse Percussion (a bateria e a percussão). O Ferret procura o programa em `C:\Program Files\MuseScore 4\bin\MuseScore4.exe` (Windows), `/Applications/MuseScore 4.app` (Mac) ou `mscore` e `musescore` em `/usr/bin` e `/usr/local/bin` (Linux); noutro lugar, `--musescore caminho` ou `FERRET_MUSESCORE`. Sem o MuseScore, tudo funciona, menos o `--musescore-check` e o `sound=musescore` (a parte toca com o timbre). Com estes nomes no `midi=`, a [partitura](#a-partitura-musicxml) leva o instrumento de verdade, com o nome que o MuseScore reconhece, e ele toca com o som gravado; o MIDI leva o programa do General MIDI, e o `--check` confere a faixa. **O som do Ferret não muda:** o `inst` continua tocando o timbre escrito na página e no WAV (o `keys`, o `clarinet`). Para ouvir o som gravado, o [`--musescore-check`](#a-partitura-musicxml) grava o som do MuseScore ao lado.

| família | nomes | faixa | no MIDI |
|---|---|---|---|
| teclados | `piano` (o de cauda), `upright` (o de armário), `harpsichord` (o cravo), `wurly` (o piano elétrico), `hammond` (o órgão) | A0 a C8, A0 a C8, F1 a F6, A1 a C7, C2 a C7 | 1, 1, 7, 5, 17 |
| guitarras | `guitar` (a elétrica), `nylon` (o violão de náilon), `steel` (o violão de aço), `ebass` (o baixo elétrico) | E2 a D6, E2 a B5, E2 a B5, E1 a G4 | 28, 25, 26, 34 |
| sax | `sax` com `voice=soprano`, `alto` (o de sempre), `tenor` ou `baritone` | Ab3 a Eb6, C#3 a Ab5, Ab2 a Eb5, C2 a Ab4 | 65, 66, 67, 68 |
| coro | `choir` com `voice=soprano`, `alto`, `tenor`, `bass`, `women` ou `men` | C4 a A5, F3 a F5, C3 a A4, E2 a E4, F3 a A5, E2 a A4 | 53 |
| teclados de percussão | `marimba`, `vibraphone`, `xylophone` | A2 a C7, F3 a F6, F4 a C8 | 13, 12, 14 |
| sopros | `englishhorn` (o corne inglês), `bassclarinet` (o clarone) | E3 a A5, C#2 a Eb5 | 70, 72 |
| percussão (numa pauta cada) | `conga`, `bongo`, `timbales`, `cuica`, `claves`, `guiro`, `maracas`, `cabasa`, `tambourine`, `castanets`, `cowbell`, `woodblock`, `taiko`, `tamtam` | | as notas 63, 60, 65, 79, 75, 73, 70, 69, 54, 85, 56, 76, 87 e 52, no canal 10 |
| peças da bateria | `ride` (o prato de condução), `rim` (o aro da caixa) | | as notas 51 e 37, no canal 10 |

- **O naipe (`voice=`):** o sax sem `voice=` é o alto. O coro pede o naipe, e o coro inteiro é um [grupo](#group-o-acorde-repartido), com um `inst` para cada naipe (`group coro : sopranos contraltos tenores baixos`): o acorde se reparte pelas faixas. O `voice=` vale o instrumento inteiro, como o `midi=`.
- **A percussão e a bateria** valem num instrumento de bateria (`inst conga perc midi=conga`). Cada peça da percussão ganha uma pauta na partitura. As peças da bateria (o `kick`, o `snare`, o `clap`, o `hat`, o `tom`, o `cymbal`, o `shaker`, o `perc`, e o `ride` e o `rim`) vão juntas numa pauta com o [grupo de bateria](#group-o-acorde-repartido): `group bateria : bumbo caixa chimbal`. O grupo de bateria não toca numa seção (cada peça continua com a linha dela, ou num `pattern`) e não muda o som do Ferret.
- **O que o MuseScore toca sozinho e o que não toca:** medido no MuseScore 4.7.8 com todas as coleções, cada nome desta tabela e da orquestra toca com os Muse Sounds, menos dois, que só existem no naipe ou dentro da bateria: o contrabaixo sozinho (`contrabass`; o naipe, `basses`, toca) e o chimbal sozinho (o `hat` fora de um grupo de bateria; o `ride` também). O `--musescore-check` diz, parte por parte, quem tocou com o som básico, e o conserto.

### A percussão do Brasil e do mundo

```text
inst surdo    surdo                 # o grave do samba
inst segunda  surdo tune=70         # o surdo de segunda, mais agudo
inst pandeiro pandeiro pan=-0.3     # a pele e as platinelas
pattern bateria
  surdo    : x . . . X . . . x . . . X . . .   # X é o toque aberto, x o abafado
  pandeiro : X x x x X x x x X x x x X x x x   # X é o polegar na pele, x as platinelas
```

Vinte tambores, sinos e vozes de todo lugar, cada um com **dois toques**: o `X` é o aberto, o grave, o do centro da pele, e o `x` é o outro (o abafado, o agudo, o da borda). O `X` também é mais forte, como em toda a bateria. Eles tocam só em `pattern`, como a bateria, e cada um soa no mesmo volume que o `tom`, sozinho com a mesma frase.

| tipo | o instrumento | o `X` | o `x` | opções (padrão) |
|---|---|---|---|---|
| `surdo` | o grave do samba | aberto | abafado | `tune=58`, `decay=1.1` |
| `zabumba` | o bumbo do forró | a maceta | o bacalhau (a vareta na pele de baixo) | `tune=78`, `decay=0.5` |
| `alfaia` | o tambor do maracatu | a mão forte | a mão fraca | `tune=88`, `decay=0.6` |
| `tamborim` | o tamborzinho do samba | aberto | abafado (o dedo atrás da pele) | `tune=620`, `decay=0.16` |
| `pandeiro` | a pele com platinelas | o polegar na pele | as platinelas | `tune=170`, `decay=0.22` |
| `cuica` | o tambor que geme | o grave | o agudo | `tune=260`. A nota dura o que está escrito: `x - -` segura |
| `agogo` | os dois sinos | a boca grave | a boca aguda | `tune=640`, `decay=0.6` |
| `conga` | o tambor alto de Cuba | aberto | abafado | `tune=205`, `decay=0.5` |
| `bongo` | os dois tamborzinhos de Cuba | a hembra (o grave) | o macho (o agudo) | `tune=300`, `decay=0.3` |
| `cajon` | a caixa de madeira do flamenco | o grave, no centro | a batida na borda, com a esteira | `tune=88`, `decay=0.28` |
| `djembe` | o tambor da África do Oeste | o grave, no centro | o tom, na borda | `tune=72`, `decay=0.28` |
| `tabla` | os tambores da Índia | o bayan (o grave, que sobe) | o dayan (a nota) | `tune=95`, `decay=0.7` |
| `darbuka` | o tambor do mundo árabe | o dum (o grave) | o tek (a borda) | `tune=110`, `decay=0.45` |
| `bodhran` | o tambor da Irlanda | aberto | abafado | `tune=82`, `decay=0.5` |
| `taiko` | o tambor grande do Japão | o don (o centro) | o ka (o aro) | `tune=68`, `decay=1.3` |
| `shime` | o tambor pequeno e esticado do Japão | a batida seca | a baqueta que só encosta | `tune=265`, `decay=0.2` |
| `tsuzumi` | o tambor de ombro do teatro nô | o pon, que começa abaixo e sobe | o ta, seco | `tune=235`, `decay=0.42` |
| `kane` | o pratinho de bronze do festival (o atarigane) | o centro, que soa | a borda, abafada na mão | `tune=1180`, `decay=0.9` |
| `hyoshigi` | os blocos de madeira do kabuki | o estalo | o toque leve | `tune=1450`, `decay=0.17` |
| `kakegoe` | o grito dos músicos do nô e do festival | o "iyo", que sobe e volta | o "ho", curto, com um sopro | `tune=220`, `decay=0.75` |

- **O grito (`kakegoe`)** é uma voz, e não um tambor: o `tune=` é a altura dela (de 110 a 200 Hz, voz de homem; de 250 a 400, de mulher), o `decay=`, quanto dura, em segundos, e o `tone=`, a garganta (`0`, solta; `1`, apertada). Ele não tem nota no MIDI nem na partitura, como o `riser`: fica de fora, e o Ferret diz.
- **`tune=`** é a nota da pele do `X`, em Hz; o `x` vai junto. **`decay=`** é o tempo que a pele soa, e **`tone=`** (`0.5`) o brilho do toque: `0` é a mão macia, `1` a baqueta dura. Cada toque é medido uma vez (o começo dele) e vai para o volume dele: o `tune=` não muda o volume, e o `decay=` muda só a cauda.
- **No MIDI**, o `X` e o `x` são duas notas onde o General MIDI tem as duas: a conga aberta e a abafada (63 e 62), o bongô grave e o agudo (61 e 60), a cuíca aberta e a abafada (79 e 78), o agogô grave e o agudo (68 e 67), o surdo aberto e o abafado (87 e 86, do General MIDI 2), a zabumba (35 e 37), o cajón (36 e 40), a tabla (45 e 48), a darbuka (47 e 50). Os outros são uma nota só: o tamborim 76, o pandeiro 54, a alfaia 43, o djembê 64, o bodhrán 41 e o taiko 87. Os do Japão vão no mais perto: o shime no bongô (60 e 61), o tsuzumi na conga (63 e 62), o kane no triângulo (81 e 80) e o hyoshigi nas claves (75).
- **Na [partitura](#a-partitura-musicxml)**, cada um ganha uma pauta, com o nome que o MuseScore reconhece. Medido no MuseScore 4.7.8, sem os cinco últimos do Japão: 11 dos 15 tocam com os Muse Sounds; o agogô, o cajón, o djembê e a tabla tocam com o som básico dele (os Muse Sounds não têm esses quatro), e o `--musescore-check` diz isso. A partitura escreve os dois toques na mesma linha.
- **O mesmo nome no `midi=`:** num instrumento de bateria, `midi=surdo` (ou `pandeiro`, `cajon`…) escreve o surdo no MIDI e na partitura, com o som do timbre escrito.

### Os ritmos com nome

```text
pattern bateria
  surdo    : rhythm samba           # a parte do surdo no samba (pelo timbre)
  segunda  : rhythm samba segunda   # a parte com o nome dela
  tamborim : rhythm samba           # o teleco-teco
  clave    : rhythm son 2-3         # a clave do son, com o lado 2-3
```

**`rhythm nome`** escreve a linha inteira de um instrumento de bateria: a parte dele naquele estilo, em semicolcheias, repetida até fechar compassos inteiros. Cada instrumento ganha a sua parte, pelo timbre (o `surdo` toca a do surdo, o `snare`, a da caixa) ou pelo nome da parte, escrito depois do ritmo. O `X` e o `x` são os dois toques da [percussão do mundo](#a-percussão-do-brasil-e-do-mundo); nos outros timbres, o `X` é forte. Algumas batidas são `x?`, que cada volta sorteia de novo, pelo `seed=`.

| ritmo | o estilo | as partes (e o timbre que toca cada uma sem dizer o nome) | compasso |
|---|---|---|---|
| `samba` | o samba | `surdo` (`surdo`, `kick`, `bassdrum`), `segunda`, `terceira`, `tamborim`, `agogo`, `pandeiro`, `snare` (a caixa), `shaker` (o ganzá), `cuica` | 2/4 ou 4/4 |
| `partido` | o partido-alto | `surdo`, `pandeiro`, `tamborim`, `clap` (as palmas) | 2/4 ou 4/4 |
| `baiao` | o baião | `zabumba` (`zabumba`, `kick`, `bassdrum`, `surdo`), `triangle` | 2/4 ou 4/4 |
| `son` | a clave do son | uma parte só, para qualquer timbre; `3-2` (o de sempre) ou `2-3` | 4/4, 2/4 ou 2/2 |
| `rumba` | a clave da rumba | uma parte só, para qualquer timbre; `3-2` ou `2-3` | 4/4, 2/4 ou 2/2 |
| `tresillo` | o 3 + 3 + 2 | uma parte só, para qualquer timbre | 4/4, 2/4 ou 2/2 |
| `bossa` | a bossa nova | `kick` (`kick`, `bassdrum`, `surdo`), `snare` (o aro, na clave da bossa; `perc` também), `hat` (`hat`, `shaker`); `3-2` ou `2-3` | 4/4, 2/4 ou 2/2 |
| `onedrop` | o one drop (o reggae) | `kick`, `snare`, `hat` | 4/4 |
| `dembow` | o dembow (o reggaeton) | `kick`, `snare` (`snare`, `clap`), `hat` | 4/4 |
| `bulerias` | a bulería (o flamenco) | `clap` (as palmas nos 12 tempos), `cajon` | 12/8, 6/8 ou 3/4 |

- **O lado da clave** (`3-2`, `2-3`) troca as duas metades da volta; vale no `son`, na `rumba` e na `bossa`.
- **O `--at`** mostra, em cada linha de `rhythm`, a parte inteira em `x` e `.`: copie num pattern para mudar à mão. No estúdio, a grade da bateria mostra a parte; ela muda no código.
- **De onde vêm:** as claves e os sinos do samba e do partido-alto são os da enciclopédia (a página "Clave (rhythm)" da Wikipédia em inglês); os outros são as levadas conhecidas de cada estilo. O xote, o maracatu, a cáscara e o afrobeat ficaram de fora: não achei uma transcrição em que eu confie.
- **Erros:** o `rhythm` é para a bateria e a percussão; ele escreve em semicolcheias (sem o `step=`); um timbre sem parte no ritmo pede o nome dela; o compasso fora do estilo dá aviso (a volta atravessa o compasso).

### As cordas beliscadas e a guitarra

```text
inst base  guitar drive=8 pan=-0.4      # a guitarra pesada
inst solo  guitar drive=3                # a que suja de leve, para o solo
inst violao nylon                        # o violão de náilon
inst sitar sitar buzz=0.7                # a ponte que zumbe mais
section verso bars=4 chords=c
  base : chord power x x x x x x x x art=mute   # o acorde de quinta, abafado com a palma
```

A corda é a do `pluck` (o dedo, onde a corda é tocada, o tempo de queda), com o corpo de cada instrumento: as ressonâncias da madeira, na escala do tamanho dele (o corpo do violino, maior ou menor); o banjo tem uma pele no lugar da madeira. O fim da nota escrita abafa a corda: `x - - -` soa a semínima inteira, `x . . .` só o passo. Cada nota é medida e vai para o mesmo volume, em toda a faixa.

| tipo | o instrumento | o que tem de seu | `decay=` | `bright=` |
|---|---|---|---|---|
| `guitar` | a guitarra elétrica | o captador perto da ponte e o amplificador (`drive=`) | `3.5` | `0.62` |
| `nylon` | o violão de náilon | o dedo macio, o corpo grande | `3` | `0.36` |
| `steel` | o violão de aço (o folk) | a palheta, mais brilhante | `3.5` | `0.6` |
| `cavaco` | o cavaquinho | o corpo pequeno, a nota curta | `1.6` | `0.66` |
| `banjo` | o banjo | a pele: a nota estala e some logo | `0.9` | `0.78` |
| `mandolin` | o bandolim | as cordas em par, um pouco desafinadas | `1.4` | `0.66` |
| `sitar` | o sitar | a ponte que zumbe (`buzz=0.5`) | `4` | `0.75` |
| `koto` | o koto, a harpa deitada do Japão | a unha de marfim, o corpo comprido | `2.4` | `0.7` |
| `shamisen` | o shamisen, as três cordas do Japão | a pele, a batida da palheta nela (`tone=0.5`) e o zumbido no grave (`buzz=0.35`) | `0.9` | `0.8` |
| `oud` | o oud, o alaúde árabe | as cordas em par, o corpo escuro, sem trastes | `1.7` | `0.42` |
| `kalimba` | a kalimba | uma lingueta de metal, como a celesta (não curva a nota) | `1.8` | `0.5` |

- **`decay=`** é o tempo que a corda soa, em segundos (no grave, mais); **`bright=`** é o dedo ou a palheta: `0` é macio e escuro, `1` é a palheta dura.
- **O amplificador da guitarra (`drive=`):** `0` é limpo, `3` já suja (o blues, o rock de garagem), `8` é o metal. O canal inteiro passa por ele, e o acorde distorce junto, como no amplificador de verdade; a caixa do alto-falante corta o grave e o agudo. O volume fica parecido com qualquer `drive=` (a menos de 1 dB do limpo). Numa seção, `guitarra : drive=8` vale dali em diante. Na guitarra, o `drive=` é o dela, e não o da [mesa de efeitos](#inst-os-instrumentos).
- **A ponte do sitar (`buzz=`):** de `0` (sem ponte, a corda lisa) a `1` (zumbe muito). A corda encosta na ponte curva no alto de cada volta, e o zumbido muda de cor enquanto a nota cai.
- **O shamisen:** o `tone=` é a batida da palheta grande na pele, de `0` (só a corda) a `1` (estala muito); ela cresce mais depressa que a força da nota. O `buzz=` é o zumbido da corda grave (o sawari), de `0` a `1`: inteiro até o fá 3, e nenhum do dó 5 para cima. A nota ligada (`art=legato`) é da mão esquerda: mais macia, sem a batida. Para misturar as duas numa frase, use dois `inst`: um deles com `art=legato`.
- **`art=mute`** é o abafado com a palma da mão: a corda para logo, e escura. Vale em todas, menos na kalimba. Na partitura, o abafado não sai (o MuseScore não toca); no MIDI, só as notas.
- **`chord power`** é o acorde de quinta ([os geradores](#section-um-trecho-da-música)). Com a guitarra pesada, ele soa cheio sem embolar: a terça, distorcida, bate com a fundamental.
- **A nota que se curva** (`3b>3`) vale em todas, menos na kalimba: a guitarra e o koto puxam a corda, o oud, o sitar e o shamisen deslizam.
- **No MIDI e na partitura**, cada uma é o instrumento de verdade: a guitarra, o violão, o banjo, o sitar, o koto, o shamisen e a kalimba do General MIDI. Os Muse Sounds têm a guitarra e os violões; os outros tocam com o som básico do MuseScore.

### Os teclados

```text
inst esquerda piano pedal=1        # o pedal inteiro: a corda soa até sumir
inst direita  piano pedal=0.5      # o meio pedal
inst clav     clavinet             # o teclado do funk (art=mute: o abafado)
inst vibra    vibraphone motor=6   # o motor mais rápido; motor=0 desliga
inst gamelao  gamelan              # o bronze, as duas barras que batem
```

| tipo | o instrumento | o que tem de seu | `decay=` |
|---|---|---|---|
| `piano` | o piano acústico | a corda dura (os parciais um pouco acima da série), duas ou três cordas por nota, o martelo e o pedal (`pedal=`) | `12` (no dó 4) |
| `harpsichord` | o cravo | a pena belisca duas cordas; brilhante | `3` |
| `clavinet` | o clavinete, o teclado do funk | a corda batida perto do captador: curto e anasalado | `1.5` |
| `marimba` | a marimba | a barra de madeira (afinada em 1, 4 e 10) e a baqueta macia | `1.1` |
| `vibraphone` | o vibrafone | a barra de alumínio, longa, com o motor (`motor=4.5`) | `4.5` |
| `xylophone` | o xilofone | a barra afinada em 1 e 3, a baqueta dura, curto | `0.7` |
| `gamelan` | o metalofone do gamelão (o gangsa, o saron) | o bronze; duas barras por nota, 5 Hz uma da outra, que batem (o ombak) | `3.5` |
| `gong` | o gongo | o grave longo, que bate devagar | `7` |
| `rin` | o rin, a tigela do templo japonês | o bronze claro, a cauda longa, que ondula devagar | `8` |

- **O piano:** a nota forte acende os agudos (o martelo duro), e o `bright=` muda o martelo. O fim da nota abafa a corda (o abafador), menos nas teclas de cima, que não têm abafador. **`pedal=`** vai de `0` (sem pedal) a `1` (a corda soa até sumir); `0.5` é o meio pedal. Numa seção, `piano : pedal=0` tira o pedal ali. O `decay=` é o tempo que a corda soa, sem o abafador, no dó 4; no grave, mais. A nota de 1 s custa uns 14 ms de conta; com o pedal, uns 34 (a corda soa mais).
- **`motor=`** (no vibrafone) é o motor, em voltas por segundo: os discos abrem e fecham os tubos, e o volume ondula. `0` desliga; o de partida é `4.5`.
- **O cravo e o clavinete** são cordas beliscadas: o fim da nota abafa a corda, e `art=mute` abafa logo (o clavinete do funk). As barras (a marimba, o vibrafone, o xilofone, o gamelão, o gongo) soam até sumir, como a celesta; `art=staccato` abafa a barra no fim da nota.
- **A nota que se curva** (`3b>3`) não vale nos teclados: o Ferret avisa e toca a primeira.
- **No MIDI e na partitura,** cada um é o instrumento de verdade: o piano, o cravo, a marimba, o vibrafone e o xilofone dos Muse Sounds; o clavinete, o gamelão (na pauta do vibrafone), o gongo (na pauta dos sinos) e o rin, com o som básico do MuseScore. O pelog e o slendro, as escalas do gamelão, ficam para a etapa das notas entre as notas.

### Os sopros populares

```text
inst alto    sax                    # o sax alto
inst tenor   sax voice=tenor        # o tenor (soprano, alto, tenor, baritone)
inst sanfona accordion musette=16   # três palhetas por nota; 0: uma só
inst bordao  bagpipe                # a gaita de foles: o bordão é outro inst, na nota segurada
inst vento   shakuhachi muraiki=0.8 # o sopro que estoura; 0: o sopro calmo
```

| tipo | o instrumento | o que tem de seu |
|---|---|---|
| `sax` | o saxofone | a palheta no tubo cônico: todos os harmônicos, o ar em volta; o `voice=` muda o naipe e o som (o barítono mais escuro) |
| `accordion` | a sanfona (o acordeão) | três palhetas por nota, duas desafinadas (`musette=14`, em centésimos): o som que ondula do forró e da valsa musette |
| `bandoneon` | o bandoneón do tango | duas palhetas, uma oitava acima mais fraca; mais escuro que a sanfona |
| `harmonica` | a gaita de boca | uma palheta, brilhante, com o vibrato da mão; a nota se curva (`3b>3`), como no blues |
| `bagpipe` | a gaita de foles | o tubo anasalado e forte, sem respirar |
| `panflute` | a flauta de pã | a flauta com o ar que bate na borda do tubo |
| `shakuhachi` | a flauta de bambu do Japão | a flauta com muito ar; o `muraiki=` é o sopro forte |

- **O naipe do sax** (`voice=`) muda a faixa, o nome no MIDI e na partitura (o sax tenor, com a transposição dele) e o som: as ressonâncias do tubo descem do soprano ao barítono. Sem o `voice=`, é o alto.
- **A sanfona, o bandoneón e a gaita de foles não respiram** (o fole e o saco de ar seguram o som): não têm o aviso do fôlego, e a nota não se curva (o Ferret avisa e toca a primeira). A gaita de boca, a flauta de pã, o shakuhachi e o sax respiram, como os sopros da orquestra.
- **O sopro forte do shakuhachi** (`muraiki=`, de `0`, o de partida, a `1`): o ar estoura no começo da nota e passa dela, a nota treme antes de firmar, a oitava de cima aparece por um instante, e fica um chiado. A nota fraca quase não estoura; a ligada (`art=legato`) só chia. O volume do meio da nota não muda. No MIDI e na partitura, sai a mesma nota. Para misturar com o sopro calmo, use dois `inst`.
- **O bordão da gaita de foles** é outro `inst bagpipe` na nota segurada, uma ou duas oitavas abaixo (`bordao : 1 - - - - - - - oct=3`).
- **No MIDI e na partitura,** cada um é o instrumento de verdade. O MuseScore não tem a sanfona, o bandoneón, a gaita e os sopros do mundo nos Muse Sounds: eles tocam com o som básico dele.

### Os instrumentos do Japão

O `koto` e o `shamisen` estão nas cordas beliscadas, o `shakuhachi`, nos sopros populares, o `rin`, nos teclados, e o `taiko`, o `shime`, o `tsuzumi`, o `kane`, o `hyoshigi` e o `kakegoe`, na [percussão do mundo](#a-percussão-do-brasil-e-do-mundo). Estes são os outros:

| tipo | o instrumento | o que tem de seu |
|---|---|---|
| `shinobue` | a flauta de bambu dos festivais | a flauta com mais ar e mais brilho |
| `nohkan` | a flauta do teatro nô | a nota entra mais de um semitom abaixo e sobe até o lugar; o começo sopra forte |
| `hichiriki` | a palheta dupla da corte | larga e anasalada; a nota também entra por baixo, mais devagar |
| `sho` | o órgão de boca, de 17 tubos | entra devagar (`attack=0.35`), claro e parado, para acordes (`chord hold`) |
| `kokyu` | o shamisen tocado com arco | a conta do violino num corpo de pele, anasalado |
| `biwa` | o alaúde dos contadores de histórias | a corda grave que zumbe (`buzz=0.6`) e a palheta na madeira (`tone=0.5`) |

- **Os sopros e o kokyu** têm as opções da orquestra: `players=`, `vibrato=`, `attack=`, `release=`, `bright=` e a força (`dyn=`). O `sho` não respira (ele soa soprando e puxando o ar), e a nota dele não se curva.
- **A nota ligada** (`art=legato`): no `nohkan` e no `hichiriki`, já entra no lugar; na `biwa`, é a da mão esquerda, sem a batida. O `kokyu` tem o `art=pizz`, o `tremolo` e o `mute` das cordas.
- **A biwa** tem `decay=1.8`, `bright=0.72`, `tone=` e `buzz=`, como o shamisen; o zumbido vale em todas as notas.
- **No MIDI**, cada um é o mais perto do General MIDI: o flautim (o `shinobue` e o `nohkan`), a shanai (o `hichiriki`), o harmônio (o `sho`), a rabeca (o `kokyu`) e o shamisen (a `biwa`). **Na partitura**, é o instrumento de verdade, com o som básico do MuseScore; o `sho` vai como o sheng, o órgão de boca da China.

### A voz sem letra (vox)

```text
inst coro  vox                      # 8 cantores, na vogal a
inst baixo vox vowel=o players=6     # 6 cantores, na vogal o
inst solo  vox players=1 vibrato=0.35   # uma voz só
```

```text
section sobe bars=8
  coro : chord 1/1 vowel=a>o gate=1   # a vogal anda de a até o ao longo da seção
```

- **`vowel=`** é a vogal: `a`, `e`, `i`, `o` ou `u` (ou um número de 0 a 4; `1.5` fica entre o e e o i). Numa seção, **`vowel=a>o`** anda de uma à outra ao longo dela: o coro abre e fecha a boca.
- **`players=`** (8 de partida, de 1 a 16) é quantos cantores: cada um com a sua altura (uns centésimos acima ou abaixo), o seu vibrato e um começo até 40 ms depois. `players=1` é a voz sozinha.
- **`vibrato=`** (0.2 de partida) é o quanto a voz balança, em semitons; **`attack=`** (0.18 s) e **`release=`** (0.35 s), o começo e o fim da nota; **`bright=`**, o brilho.
- **A voz** é a garganta (um pulso com todos os harmônicos) por cinco ressonâncias da boca, as de cada vogal (os formantes). A nota grave usa as do baixo; a aguda, as da soprano; o meio, as duas juntas. A nota se curva (`3b>3`).
- **O vox não canta palavras.** Para a letra, ou para o coro de verdade, use os Muse Sounds: `midi=choir voice=soprano sound=musescore` (veja [a parte do MuseScore](#a-parte-do-musescore-soundmusescore)).
- **No MIDI,** o vox é o coro do General MIDI (Choir Aahs, o 53); na partitura, o coro numa parte de duas pautas.

### As notas entre as notas

```text
song tempo=96 key=D mode=rast          # o rast: a terça e a sétima no meio, entre o bemol e o natural
section b bars=8 mode=bayati           # numa seção, outro maqam
song tempo=70 key=C tuning=pelog       # os graus caem nas notas do gamelão
song tempo=80 key=G tuning=just        # a afinação justa
```

| modo | as notas (em meios-tons a partir do tom; o .5 é o quarto de tom) | de onde |
|---|---|---|
| `rast` | 0 2 3.5 5 7 9 10.5 | o maqam mais comum da música árabe |
| `bayati` | 0 1.5 3 5 7 8 10 | o maqam do lamento |
| `saba` | 0 1.5 3 4 7 8 10 | o maqam triste, com a quarta abaixada |
| `hijaz` | 0 1 4 5 7 8 10 | o "som do deserto": a segunda abaixada e a terça maior |
| `nahawand` | 0 2 3 5 7 8 11 | parecido com a menor harmônica |
| `kurd` | 0 1 3 5 7 8 10 | parecido com o frígio |
| `bhairav` | 0 1 4 5 7 8 11 | o raga da manhã |
| `yaman` | 0 2 4 6 7 9 11 | o raga da noite (o lídio) |
| `kafi` | 0 2 3 5 7 9 10 | o raga do dórico |

- **Os graus do pattern** caem nessas notas sem escrita nova: no `D rast`, o 3 é o fá meio sustenido. O `--at` e o `--notes` escrevem o quarto de tom com **½b** (meio bemol: `E½b4`) ou **½#** (meio sustenido: `F½#4`), e a nota que não cai no quarto, com os centésimos (`E4+40c`).
- **O aviso da nota fora do tom** segue o modo: no rast, o mi meio bemol é do tom.
- **Os acordes** não têm notas entre as notas: a fundamental que cai entre duas vai para a nota inteira mais perto, e o acorde guarda os intervalos dele. O acompanhamento natural do maqam é o bordão (`root hold`).
- **`tuning=`** vale a música inteira (escreva no `song`). `pelog` tem sete notas na oitava (os graus de 1 a 7, como sempre); `slendro`, cinco quase iguais: o 6 já é o 1 da oitava de cima. Com eles, o `mode=` fica de fora (o Ferret avisa). `just` deixa a escala e muda a afinação: a terça uns 14 centésimos abaixo, a quinta 2 acima.
- **No MIDI,** a nota entre as notas é a nota inteira mais perto com o pitch bend, a nota toda; o bend vale o canal inteiro, então num acorde com notas entre as notas a última que começa manda. **Na partitura,** o quarto de tom leva o meio bemol ou o meio sustenido (o `alter` de 0.5), que o MuseScore toca; os centésimos do gamelão e da afinação justa não se escrevem: fica a nota mais perto.
- **Uma nota avulsa entre as notas** (sem o modo) ainda não se escreve.

## group: o acorde repartido

```text
group cordas : violinos violas celos baixos
section a bars=8 chords=tema
  cordas : chord hold dyn=p>mf      # cada um pega uma nota do acorde, na sua faixa
  cordas : chord x . . x . . x .    # no ritmo, como o chord
```

O `group` junta dois instrumentos ou mais, com nota. Numa seção, a linha do grupo reparte o acorde entre eles, com as regras dos livros de orquestração:

- **cada um na sua faixa:** a do instrumento de verdade (`midi=`, um nome ou o número do General MIDI), ou, sem ela, a faixa boa do timbre. A ordem no grupo não importa: o mais grave é quem tem a faixa mais grave (na mesma faixa, quem vem antes no grupo fica em cima);
- **o mais grave pega a fundamental;** os outros, a terça, a sétima e as notas de cor do acorde (a nona), e depois a quinta e a fundamental. Quando há mais instrumentos que notas, dobram a fundamental e a quinta, e a terça não dobra; quando faltam, sai a quinta;
- **as vozes não se cruzam,** ficam a uma oitava ou menos uma da outra (o baixo, a duas), e abaixo do dó 3 as notas não ficam mais perto que uma quinta (o grave embola);
- **cada voz anda o menos possível** desde o acorde de antes, também de uma seção para a outra, e volta aos poucos para o meio da sua faixa.

O grupo toca o `chord` (`chord hold`, `chord 1/4`, `chord x . . x`), com o `vel=`, o `gate=` e o balanço de sempre. O `oct=` fica de fora: cada um já está na sua faixa. As opções do timbre escritas na linha do grupo (`dyn=p>mf`, `art=`, `vol=`, `cut=`) valem para cada instrumento dele, e uma linha só do timbre (`cordas : dyn=f>p`) também. Um grupo vale no `with=` do `play` e numa camada (`layer`).

O nome do grupo não pode ser o de um instrumento. O `--check` avisa quando o acorde não cabe nas faixas do grupo (dois instrumentos na mesma nota, ou vozes que se cruzam) e quando o grupo não toca.

**O grupo de bateria** (o primeiro do grupo é bateria) junta as peças numa pauta só da [partitura](#a-partitura-musicxml), o "Drumset", que o MuseScore toca com o Drum Kit dos Muse Sounds:

```text
inst bumbo   kick
inst caixa   snare
inst chimbal hat  decay=0.05
group bateria : bumbo caixa chimbal
```

Ele não toca numa seção (cada peça continua com a linha dela, ou num `pattern`), não muda o som do Ferret, e o `--check` não avisa que ele "não toca". Só entram as peças da bateria: um instrumento com nota, a percussão com pauta própria (`midi=conga`, `bassdrum`, `cymbals`, `triangle`) e o `riser` dão erro, com o conserto. No MIDI, cada peça continua na trilha dela.

## arrange: a ordem e o loop

```text
arrange intro a b a loop=a
```

A ordem dos trechos; um trecho pode voltar quantas vezes quiser. Os geradores sorteiam de novo a cada volta (a força das notas com `vel=0.3..0.6` muda um pouco); os patterns tocam sempre igual.

`loop=a` diz onde começa a parte que repete: a música toca a intro uma vez e depois volta sempre para a **primeira** vez que o `a` aparece, até o fim. Com `loop=`, o Ferret grava dois arquivos:

- `musica.wav`: a música inteira, do começo, com a cauda do eco no fim;
- `musica_loop.wav`: só a parte que repete, com a cauda (o eco e as notas soltando no fim) somada de volta no começo, que é o que se ouviria na segunda volta. Posto em loop num jogo, não tem emenda nem estalo.

No jogo, toque o `musica.wav` uma vez e emende o `musica_loop.wav` em loop. Na página, a caixa **Repetir o loop** toca assim. Para o Godot 4 há um jeito pronto, que troca de trecho no compasso: veja [A música do jogo](#a-música-do-jogo-godot).

## layer: as camadas do jogo

`layer perigo : bumbo palma off` junta instrumentos numa camada que o jogo liga e desliga aos poucos (a batida que entra quando o inimigo aparece). Ela só vale na música do jogo (`-o musica.tres`, logo abaixo): o WAV, o OGG e o MP3 saem com tudo, como sempre.

- Cada instrumento fica numa camada só. O que não está em nenhuma vai para a camada `base`. Um grupo vale os instrumentos dele (`layer metais : trompas`).
- `off` faz a camada começar calada no jogo.
- Na página, o Mixer mostra as camadas: um clique cala ou solta todos os instrumentos de uma camada, para ouvir como no jogo.

```ferret
# Uma camada que começa calada: a batida entra quando o jogo pedir
song tempo=100 key=Am meter=6/8 room=1
inst sino  bell decay=1
inst baixo bass cut=300
inst bumbo kick
inst palma clap vol=-6

chords c : i VI

pattern batida step=1/8
  bumbo : x . . . . . | x . . x . .
  palma : . . . x . . | . . . x . .

layer perigo : bumbo palma off

section intro bars=1 chords=c
  sino : arp up 1/8 oct=5

section a bars=2 chords=c
  sino  : arp updown 1/8 oct=5
  baixo : root 1/4
  play batida

arrange intro a loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=ZVBLTsMwFNy_U4zEGtLwqapIXrDkALB_cdxgavsZ24FG4j4chIuhELcgIUuWZvxmPG8u8OgZmj0PjNfJQIs3X58L5XjgDoyeix0YJpS0jHAYBIIXGQXRDDZRljCiGB9FtZsNDmZW9x7eFJPUttkhiXjVkg25INsgQG-cw2A0zye-Z3sU9Jwz9FTUzWZT-cn3goPVhxVHdktexxFv4tTllkg_SxoyNDpYPD0QRS7FpHAKnouJqm12hOrW4Yir8_mo6Ocm1B-6-nqsM38QkePZJEST7Li4ra6rTvZ7omx0sRJgQ0nLUimrFmtMpQlrCR04RUwRbbOD6KLufoW8iq7_ic6qQd7DHyVqgd1SdkHb3C6bOJ5rCUScEofR1EwMJxIV0zc&nome=guia-referencia-9)

## sfx: os efeitos

`sfx moeda square pitch=B5>E6 time=0.14` é um efeito curto de jogo: a moeda, o pulo, o dano, a explosão. Ele não é uma nota da música: é um som à parte, que vira um arquivo só dele (`musica_moeda.wav`, ao lado da música).

Depois do nome vem a **onda**, o jeito do som:

| onda | soa como |
|---|---|
| `square` | o bip dos jogos antigos; com `duty=` mais fino, fica mais anasalado |
| `saw` | o serrote: cheio e áspero |
| `sine` | o assobio limpo |
| `triangle` | entre os dois: macio, com um pouco de brilho |
| `noise` | o chiado: explosão, passo, vento |

Duas ondas somadas vão juntas com `+`: `noise+saw`.

| opção | o que faz | padrão |
|---|---|---|
| `pitch=` | a altura, em Hz (`880`) ou uma nota (`A5`); `pitch=880>1320` vai de uma à outra (sobe ou desce). No `noise`, ela muda a cor do chiado: mais alto, mais fino | `440` |
| `time=` | a duração, em segundos (`0.12`) ou em milissegundos (`120ms`) | `0.3` |
| `attack=` | quanto tempo o som leva para entrar; depois ele desce até o silêncio no fim do `time=` | `0.005` |
| `cut=` | o filtro, que tira os agudos acima dele, em Hz ou nota; `cut=3000>200` vai fechando (a explosão que abafa) | sem filtro |
| `res=` | o filtro mais "falante", perto do corte (de 0 a 0.95) | `0` |
| `duty=` | só no `square`: a largura da onda (0.5 é a cheia; 0.12, a fina) | `0.5` |
| `vol=` | o volume, em dB: 0 deixa o pico em −3 dBFS; `vol=-6` é mais baixo | `0` |
| `variations=` | quantas versões (de 1 a 16): cada uma vira um arquivo, e o jogo sorteia uma a cada vez, para o ouvido não cansar | `1` |
| `vary=` | o quanto cada versão muda a altura e o filtro (a duração muda metade disso): 0.1 é um décimo | `0.1` |

A versão 1 é a escrita; as outras saem do `seed=` da música, então o mesmo arquivo dá os mesmos sons. Todas as versões têm o mesmo ganho: uma mais fraca continua mais fraca.

```ferret
# Três efeitos, sem música: a moeda com quatro versões
song key=C seed=3
sfx moeda square pitch=B5>E6 time=0.14 variations=4
sfx dano saw pitch=420>110 time=0.28 cut=3200>400 res=0.3
sfx explosao noise pitch=220>30 time=1.1 cut=5000>120
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=Nc1BTsMwEEbhfU7xS2xRNHZShJDsBYgbcIFRMgULnGk9TilXYt9Nt7lYpTbdv0_vAR9l-TfIVlJVe4RJRl7OlgZ-ASOrjIxBM_Yz16I4SLHlJNaYTp_4lr_wBhMZQ9fY9rj2tp-5CHapDl_hdRPfn1BTlkCt63HgkrgmnSz0VzPypDD-XfveU3SO7sI_Y5hr6DxR7IlQxAK1t5scdz9qrJg02f3nPcVu5a51V70houg8NRc&nome=guia-referencia-10)

## stinger: os toques

`stinger achou : sino 1 3 5 8 step=1/16` é um toque curto da música: o arpejo de quando o jogador acha um item. Ele usa os instrumentos e o tom da música, e sai no mesmo volume dela, com a mesma sala; no jogo, toca por cima da música.

Os passos são os de um `pattern` (graus do tom, `-` segura, `.` é silêncio), numa linha só, com `step=`, `oct=`, `vel=` e `gate=`. Para mais de um instrumento, escreva em bloco, como o `pattern`:

```text
stinger achou step=1/16
  sino  : 1 3 5 8 - - - -
  harpa : 8 . . . 5 . 8 .
```

O toque não precisa encher o compasso: ele acaba quando a cauda some.

**Um arquivo só de efeitos** (sem `section` nem `arrange`) também vale: a linha de comando grava só os efeitos, e a página mostra cada um no estúdio. O [exemplo dos efeitos](../../exemplos/efeitos.ferret) é assim. Os nomes dos efeitos não podem repetir os de uma seção (os arquivos teriam o mesmo nome).

**Os arquivos:** cada efeito vai ao lado da música, com o nome dela na frente: `ferret jogo.ferret` grava `jogo.wav`, `jogo_moeda_1.wav` … `jogo_moeda_4.wav` (um por versão; com uma só, `jogo_moeda.wav`) e `jogo_achou.wav`. Com `-o sons.ogg` ou `-o sons.mp3`, todos saem no mesmo formato.

**No Godot** (`-o godot/jogo.tres`): cada efeito vira um OGG com o `.import` ao lado. O efeito com versões ganha também um `jogo_moeda.tres` (um `AudioStreamRandomizer`), que sorteia uma versão a cada vez, sem repetir a última: use ele no `stream` do `AudioStreamPlayer`. Os toques ficam guardados na música, e o `ferret_musica.gd` toca: `$Musica.toque("achou")`.

## A música do jogo (Godot)

`ferret musica.ferret -o godot/musica.tres` grava a música pronta para o Godot 4 (um `AudioStreamInteractive`):

- **Um trecho para cada vez que uma seção aparece no arrange.** O trecho tem o nome da seção (`intro`, `a`, `b`); uma seção que volta no arrange vira `a_2`. Cada trecho é um OGG (`musica_a.ogg`) com as notas dele e a cauda inteira, e o `.import` ao lado diz ao Godot o andamento e os compassos (o da seção, quando ela tem `tempo=`).
- **Em fila, na ordem do arrange.** Cada trecho passa para o seguinte no fim dos compassos dele, e a cauda do que acabou continua soando por cima do novo: a fila soa igual ao WAV. O último volta para o trecho do `loop=`; sem `loop=`, a música para no fim.
- **As cópias do loop.** O Godot corta a cauda de um trecho quando a fila volta para ele antes de ela acabar (num loop de duas seções, `a → b → a`). Por isso, a fila pode repetir as seções do loop com cópias do mesmo som: `intro → a → b → a (2) → b (2) → a`. As cópias não ocupam arquivo a mais.
- **Quando o jogo pede outro trecho,** a troca é no próximo compasso: o trecho novo entra do começo, e o velho some em uma batida. Pedir o trecho que já vem a seguir na fila troca no compasso, e o velho para ali.
- **Com `layer`,** cada trecho vira um grupo de OGGs que tocam juntos (`AudioStreamSynchronized`), um por camada: `musica_a_base.ogg`, `musica_a_perigo.ogg`.
- **O `ferret_musica.gd`,** gravado ao lado, é o jeito fácil no jogo. Ponha o script num `AudioStreamPlayer` com o `.tres` no `stream`:

```text
$Musica.trecho("b")                  # vai para o trecho b no próximo compasso (parado, começa nele)
$Musica.camada("perigo", true, 1.0)  # liga a camada perigo aos poucos, em 1 segundo (false desliga)
$Musica.toque("achou")               # toca o stinger achou por cima da música
```

O OGG sai pelo [ffmpeg](https://ffmpeg.org): instale e deixe no PATH, ou diga onde ele está com `--ffmpeg caminho` (ou a variável `FERRET_FFMPEG`). Com o mesmo ffmpeg, a mesma música dá os mesmos arquivos, byte a byte. O mesmo ffmpeg grava a música inteira em OGG ou MP3: `-o musica.ogg`, `-o musica.mp3` (e o `_loop` junto). Para o loop num jogo, prefira o OGG ou o WAV: alguns tocadores deixam um silêncio curto no começo do MP3.

**Conferir no Godot:** `ferret godot/musica.tres --godot-check` abre a música no Godot 4 (sem janela, num projeto à parte) e diz como ele a entendeu: os trechos, o andamento, os compassos, as camadas e a fila. Com `--ouvir`, o Godot toca a fila até voltar ao loop, e o Ferret compara o que saiu com os trechos que gravou: em que momento cada trecho entrou, e a diferença no som. O Godot vem de `--godot caminho` (o programa ou a pasta dele), ou da variável `FERRET_GODOT` (a `WEASEL_GODOT` também vale). Exportar e conferir vão juntos num comando: `ferret musica.ferret -o godot/musica.tres --godot-check`.

```text
godot/floresta.tres no Godot 4.7.2-stable (official): 5 trechos, na fila intro → a → b → a (2) → b (2) → a (o loop)
  intro        2 compassos (8 batidas a 84 por minuto), 5,7 s
  …
ouvindo a fila no Godot (53,4 s, no tempo de verdade)...
  intro → a: entrou 13,4 ms antes do compasso
  …
  o som: igual ao que o ferret gravou (a diferença fica 136 dB abaixo do som)
```

O Godot começa cada trecho um pouquinho antes do compasso (de 2 a 13 ms, medido no 4.7.2); é dele, e o `--ouvir` mostra quanto.

## Com o Weasel: a trilha de um filme

O filme do [Weasel](https://github.com/brlebtag/Weasel) (o irmão do Ferret, que desenha por código) toca a música do Ferret pelo `audio`. Hoje, em dois passos: grave o WAV e ponha no filme.

```text
node cli/ferret.js trilha.ferret -o ../filme/som/trilha.wav
```

```text
audio trilha "som/trilha.wav" vol=0.8
```

Para cortar os planos na virada de uma seção, o `--json` de quem grava diz onde cada coisa fica, em segundos:

```text
node cli/ferret.js trilha.ferret -o som/trilha.wav --json -q
```

- `wav.songSec` é a música, e `wav.tailSec` é a cauda da sala no fim;
- `wav.tempo`, `wav.meter` e `wav.barSec` (quanto dura um compasso);
- `wav.sections`: cada seção do arrange, com o primeiro compasso (`bar`) e o segundo em que começa (`sec`), e o andamento dela (`tempo`), quando ela tem `tempo=`;
- `loop`, quando o arrange tem `loop=`, e `efeitos`, os arquivos de cada efeito.

O passo seguinte é o `audio` do Weasel aceitar o `.ferret` direto, chamando o Ferret e guardando o WAV. É um plano do Weasel (`docs/planos/trilha-do-ferret.md`, lá), que espera o "pode fazer".

## A conversa: note, ask, choose e lock

São as linhas que você e o Claude usam para conversar sobre a música, no próprio arquivo. Nenhuma delas muda o som, menos o `choose`, que escolhe a versão que toca.

```ferret
# A conversa num arquivo: duas versões do tema, uma trava, uma nota e um pedido
song tempo=96 key=Am seed=3

inst harpa pluck lock
inst sino bell
inst baixo bass

chords roda : i VI III VII

pattern tema step=1/8 oct=5 lock
  sino : 5 - 4 3 1 - - . | 6 - 5 4 3 - - .
pattern tema:b step=1/8 oct=5
  sino : 5 - 6 5 3 - - . | 4 - 3 2 1 - - .
choose tema a b use=b

section a bars=4 chords=roda
  harpa : arp up 1/8
  baixo : root 1/4
  play tema

arrange a loop=a

note 3..4 "a harpa some" done="subi a harpa e desci o sino"
ask 1..4 "o tema b canta mais que o a?" answer="sim"
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=XZFBbuMwDEX3OsWHux0ncOMErQGh6NIX6J62iFaILaqilE6BXmtOMBcrbCeLdkd9ig__k3d4xijhwkkJocyg9F78RTq4QopF__-PFU6QeaY_KDMhJ7pcyyCZwCgzIjvvxKiE1-VrFPt4wpk_7fMMZXb2YIwPmvFGKRLiVMYzJhnPm6o-CAaepu05kP8rGEjVmPFNklMkcYQOHi89-r7HS98bEylnTmE1B80cbbN_gIzZHjc4NnKHI2q0OKBBjRo7fOGEGsdVW5UfrG74RfsJOuF4G8MXWtQ44P6GXgyL8uaJMKAo28EY5TF7CYtESW2LLZhdghlc99KBUkSJaPYPBtc9dEgiGc2-NUCc6HNlG0MpUXhlECaRaMmYIJlx2O1aVHQlqsxcwUlgW2kZPG4NhmMdPWRNVhnSM5p1dDs2BowUMmEmr3gvDAE9VaCgH5xspX6uzDc&nome=guia-referencia-11)

**`note 3..4 "a harpa some"`: você aponta um trecho.** Os compassos são um só (`note 9 "…"`) ou um trecho (`9..12`), contados como na folha. O recado vai entre aspas.

- Quando o Claude resolve, ele escreve o que fez: `done="subi a harpa e desci o sino"` (ou só `done`).
- Você ouve. Se ficou bom, apague a linha; se não, tire o `done`, e a nota volta para o Claude.

**`ask 1..4 "o tema b canta mais que o a?"`: o Claude pergunta.** Ele pergunta só o que nenhuma medida responde. A resposta fica na própria linha: `answer="sim"` ou `answer="não, some no 3"`.

**`pattern tema:b` e `choose tema a b use=b`: versões de um trecho.** O `pattern tema:b` é a versão b do `pattern tema`, que é a versão a. O nome vale como foi escrito: um `pattern tema` toca com `play tema` (e não com `play tema:a`), e um `pattern tema:a` toca com `play tema:a`, ou pelo `choose`. O `choose` lista as versões, e o `use=` escolhe a que toca; sem ele, toca a primeira da lista.

- `play tema` toca a versão escolhida, e `play tema:b` toca sempre a b.
- Uma versão que não está em nenhum `choose` não toca, e dá aviso.

**`lock`: o que está aprovado.** Uma palavra solta no fim de qualquer linha. Na linha de um `pattern` ou de uma `section`, trava também as linhas recuadas dela. O som não muda. Mas:

- na página, os botões que escreveriam nessa linha ficam apagados, e o número dela ganha uma marca;
- o `--diff` avisa primeiro quando algo travado mudou ou sumiu;
- o Claude não muda uma linha travada sem perguntar.

**Um cuidado:** a força sorteada (`vel=0.4..0.7`) usa o número da linha. Uma linha nova no meio do arquivo muda a força das notas de baixo dela. Por isso, as notas e os pedidos vão para o fim do arquivo (o **+ Nota** da página faz assim).

## Os avisos

O Ferret para no primeiro **erro** (uma coisa que ele não entende) e mostra os **avisos** (coisas que ele entende, mas que provavelmente não são o que você quis). Todos dizem o arquivo, a linha e a coluna, e o que fazer:

```text
floresta.ferret:15:21 erro: "Q7" não é um acorde. Use graus (i, VI, V7, ii°, bVII) ou nomes (Dm, Bb, C7, Fmaj7), com o baixo depois da barra (C/E) e dois num compasso com a vírgula (IV,V)
```

**Avisos da escrita** (aparecem sempre):

- um compasso do pattern com passos demais ou de menos (com `|`), ou um pattern que não fecha o compasso (o da seção que toca ele: "7 por compasso no 7/8");
- um `-` no começo de uma linha, que não segura nada;
- uma opção que não existe ali (`brilho=` no lugar de `bright=`; numa linha da seção, uma opção que não é do gerador nem do timbre daquele instrumento). Quando há uma de nome parecido, o aviso pergunta por ela: uma letra trocada (`relase=`: "Era release=?") ou a palavra em português (`brilho=`, `sala=`, `oitava=`: "Era bright=?", "Era reverb=?", "Era oct=?");
- uma linha que dura a metade do pattern ou menos: ela toca uma vez só e espera o pattern voltar (para calar, complete a linha com `.`);
- um instrumento, pattern, lista de acordes, seção ou grupo que foi escrito e não toca;
- um acorde que não cabe nas faixas de um grupo (dois instrumentos na mesma nota, ou vozes que se cruzam), e um `oct=` numa linha de grupo;
- uma versão (`pattern tema:c`) que não está em nenhum `choose`, ou um `choose` que nenhuma seção toca;
- uma nota ou um pedido além do fim da música (o arrange pode ter encolhido);
- um pattern mais comprido que a seção (o fim dele não toca);
- uma nota fora da faixa boa do timbre (um baixo no ré 5, um sino no dó 3);
- um sopro da orquestra, solista, que toca sem respirar mais do que o fôlego dele (a tuba, uns 8 s), e um jeito de tocar que o instrumento não tem (o `pizz` na flauta, o `tremolo` na celesta);
- na música com loop, um instrumento que soa no fim e no começo do loop com outro timbre (`cut=`, `vol=`… escritos numa seção): a volta dá um salto;
- na música com loop, um balanço que não fecha a volta (`vol=-6~0@3/8` num loop de dois compassos): no fim da música e no começo do loop, ele está em lugares diferentes;
- um balanço com os dois valores iguais (`cut=400~400@1/8`), um `lfo=` num instrumento que não balança nada e um `chop=` cujas letras não caem nas batidas (`chop=x.x.x`: 5 letras no 4/4);
- o eco que embola: cada nota volta tantas vezes que passa por cima de umas seis notas diferentes ou mais (o aviso sugere um `echo.feedback=` menor, um `echo.mix=` menor ou um eco mais curto);
- um `duck=` de um instrumento que não toca nenhuma nota, um `echo.mix=` sem `echo=` e um `duck.amount=` sem `duck=`;
- o grave que embola: duas notas a menos de uma quarta, tocando juntas lá embaixo (a terça menor abaixo do dó 3, a terça maior abaixo do si bemol 2, as segundas abaixo do mi 3). Conta o acorde de um instrumento e duas linhas que se cruzam; a nota curta (`pizz`, `staccato`, `mute`) não conta;
- uma nota fora do tom e do acorde, longa (uma semínima ou mais), num tempo forte (o começo do compasso, ou o meio dele em 4/4). Quase sempre é um `#` ou um `b` que escapou. Nota de passagem curta, ou fora do tempo forte, não conta;
- uma música com mais de 30 minutos: quase sempre é um `bars=` com zeros a mais ([Quanto cabe](#quanto-cabe)).

**Avisos do som** (só com `--check` e `--contact`, ou na página, porque precisam calcular o som):

- um instrumento que mal se ouve: sozinho, ele fica mais de 25 LU abaixo da música (o aviso sugere um `vol=`);
- instrumentos que brigam: na faixa de frequência em que um instrumento soa mais, os outros somados ficam mais de 15 dB acima dele, por dois compassos seguidos ou mais. Ele some. A melodia (`role=lead`) conta com menos: os outros 9 dB acima, já num compasso só, e o aviso diz "a melodia perde a frente". O aviso diz os compassos, a faixa e quem cobre, com a força de cada um quando ela é escrita (a flauta `pp` debaixo das trompas `ff`); a saída é mudar a oitava de um deles ou baixar o outro. O aviso diz quanto baixar e o `vol=` que fica (uns 3 dB além do que passa dos 15), ou pede o `dyn=` quando quem cobre usa a força;
- o limitador apertando mais de 3 dB: alguma batida passa muito do resto, e o aviso diz em que compasso, qual instrumento pesa mais ali, e quanto baixar o `vol=` dele;
- um estalo na emenda do loop.

## Conferir sem ouvir

Seis comandos viram o som em texto e imagem. Servem para achar um problema antes de ouvir, e para ir de "o compasso 9 está estranho" à linha do código. Nenhum deles grava o WAV, e podem ir juntos (`--check --contact`).

**`--contact`: a folha de conferência**, um PNG com a música inteira:

![A folha de conferência da floresta](../folha.png)

De cima para baixo: as seções; os compassos com o acorde de cada um (um traço vermelho embaixo dos compassos que têm aviso); as notas de cada instrumento, na cor dele (piano roll; quanto mais forte a nota, mais viva a cor); a bateria (a altura do traço é a força); uma faixa para cada opção do timbre que muda numa seção (`cut=400>4000`) ou que balança (`cut=300~2400@1/8`, com a onda desenhada), com o valor ao longo da música, forte onde a seção escreve e cinza onde vale o do `inst`; uma faixa para cada instrumento com `duck=`, com o volume dele (de 0 a −24 dB) descendo a cada batida; uma faixa para cada instrumento com `chop=`, com o volume abrindo (em cima) e fechando (embaixo); o espectrograma (o grave embaixo, o agudo em cima, o forte em amarelo); a curva de volume com a meta tracejada; a legenda com o volume de cada instrumento sozinho e a faixa em que ele soa; e os avisos por extenso. O tracejado verde marca o começo do loop, e o branco, o fim da música (depois é a cauda).

**`--bars 9..12`: só uns compassos.** Junto com o `--contact`, a folha desenha só os compassos 9 a 12, na largura inteira (`--bars 9`: um só). O cabeçalho diz "só os compassos 9 a 12". É o zoom do trecho: o `--at` dá o texto, e o `--bars`, a imagem. Sem o `--contact`, é erro.

**`--info`: a música em números.** Duração, volume, o loop; cada seção com os compassos, os acordes e o volume; cada instrumento com a linha, quantas notas, da mais grave à mais aguda, o volume sozinho e onde ele soa (em Hz). Na linha de comando, ele diz também quanto a conta gastou: `a conta: 12,6 s, pico de memória 390 MB` (no `--json`, em `calc`). A página não diz, porque o navegador não conta a memória de verdade.

**`--at`: um compasso ou um instante.** `--at 9` (ou `--at bar=9`) mostra o compasso 9: a seção, o acorde, o volume ali e de cada instrumento, e **as linhas do arquivo que tocam nele**, com as notas. Quando uma seção muda o timbre ali (`cut=400>4000`), ele diz de quanto a quanto a opção vai naquele compasso; quando ela balança (`cut=300~2400@1/8`), quantas voltas dá ali; o balanço escrito no `inst` vem numa lista à parte, "o balanço escrito no inst". `--at 0:42` (ou `--at 42s`) faz o mesmo para o compasso desse instante e diz o que soa naquele momento.

```text
compasso 9 de 10 · seção b · acorde A · de 0:22,9 a 0:25,7
volume ali: -16,0 LUFS; cada um sozinho: harpa -20, bumbo -23, baixo -24, nevoa -24, caixinha -24, palma -29, chiado -31

as linhas que tocam aqui:
  linha 30: harpa : 8 - 7 6 4 - - - | 5 - 6 5 3 - - - | …   (pattern resposta, tocado pela linha 46)
    4 notas: A4 G4 E4 C#4
  linha 44: caixinha : arp up 1/16 oct=5 vel=0.2..0.35
    16 notas: A5 C#6 E6 A6 A5 C#6 E6 A6 …
```

**`--diff antes.ferret`: o que mudou** de uma versão para a outra. As notas (a mais, a menos, trocadas, com outra duração), por compasso e instrumento, com a linha; o timbre que as seções mudam (`compasso 13, baixo cut=: 500>2500 → 500>3000`); o volume final, o de cada instrumento (sem contar o ganho final, que sobe e desce todo mundo junto) e os compassos que mudaram de volume. Quando nada mudou no som, ele diz "igual, amostra por amostra".

- **`--diff HEAD`** compara com a última versão gravada no git, sem precisar de uma cópia. Também vale `--diff HEAD~1` ou um commit (`--diff 9ab3530`).
- **O que estava travado vem primeiro.** Um bloco com `lock` que mudou ou saiu aparece no alto, com as linhas: "atenção: mudou o que estava travado (lock)".

**`--notes`: a conversa.** As notas e os pedidos do arquivo, em dois grupos: **para o Claude** (as notas abertas e os pedidos respondidos) e **esperando você** (as notas resolvidas e os pedidos sem resposta). Cada nota e cada pedido vêm com o volume de cada instrumento naqueles compassos e as linhas que tocam ali. Depois, as escolhas, com a versão que toca.

```text
conversa.ferret: 2 para o Claude, 2 esperando você, 1 escolha

para o Claude:
  nota da linha 25, compasso 6: "o baixo está alto"
    volume ali: -15,7 LUFS; cada um sozinho: baixo -18, sino -21, harpa -23
    as linhas que tocam ali:
      linha 14: sino : 5 - 6 5 3 - - . | 4 - 3 2 1 - - .   (pattern tema:b, tocado pela linha 20; compasso 6, 4 notas)
      linha 18: harpa : arp up 1/8 vel=0.4..0.7   (compasso 6, 8 notas)
      linha 19: baixo : root 1/4   (compasso 6, 4 notas)
```

**`--json`: os números para um programa.** Junto com `--check`, `--info`, `--at`, `--diff` ou `--notes`, a resposta sai num objeto JSON só, com os números com ponto (e até duas casas): `warnings` (os avisos, com `file`, `line`, `col` e `text`), e `check`, `info`, `at`, `diff` ou `notes`, um para cada comando pedido. Um erro no código também sai em JSON, em `error`, com a linha e a coluna. Sem conferência, ele diz o que gravou, em `wav` e `loop`.

## Para fora: os canais e o MIDI

Para levar a música a outro programa, sem o Ferret virar esse programa:

```text
ferret musica.ferret --stems            grava musica.wav e, na pasta musica_stems/, um arquivo por instrumento
ferret musica.ferret -o mix.ogg --stems   o mesmo em OGG: mix.ogg e mix_stems/baixo.ogg…
ferret musica.ferret -o musica.mid      as notas em MIDI (não calcula o som)
```

**Os canais (`--stems`)** servem para mixar em outro programa, ou para o DJ:

- Um arquivo por instrumento que toca (`baixo.wav`, `bumbo.wav`…), no formato do `-o`, todos do tamanho da música (com a cauda). Um instrumento sem nota nenhuma fica de fora.
- Cada um sai com o que é dele: o volume (`vol=`), o `pan=`, a mesa de efeitos, o `duck=`, a sala, a fita (`tape=`) e o volume final da música, com o mesmo limitador. **Somados, dão a música**: o Ferret soma e confere, e diz "somados, dão a música".
- O chiado e os estalos do vinil (`song vinyl=`) são um canal só deles, o `_vinil`.
- Os canais são da música inteira; o loop, os efeitos (`sfx`) e os toques (`stinger`) saem como sempre, ao lado.
- Calcular os canais leva mais ou menos três vezes o tempo da música, porque cada instrumento passa pela sala sozinho.
- **A parte do MuseScore** (`sound=musescore`) também ganha o canal dela, com um aviso: sozinha, ela é quase o som do instrumento, e a licença dos Muse Sounds deixa usar a música feita com eles, e não distribuir o som avulso. Use o canal para mixar, e confirme com a Muse Group antes de pôr num jogo vendido.

**O MIDI (`-o musica.mid`)** leva as notas para um programa com instrumentos de verdade (piano, orquestra):

- Uma trilha por instrumento, com o nome dele, e uma trilha com o andamento, o compasso, o tom (a armadura) e o nome de cada seção (a do loop leva "(loop)").
- **O andamento de cada seção** vai junto: `tempo=100` muda no compasso da seção, e `tempo=96>70` muda a cada semicolcheia, no mesmo relógio do Ferret. O rubato e a fermata também vão no andamento, a cada semicolcheia. O compasso de cada seção (`meter=7/8`) muda no compasso dela, e o tom de cada seção (`key=E`) também. A armadura vai também em cada trilha de notas: o MuseScore lê a de cada trilha e, sem ela, adivinha o tom.
- Cada nota no instante em que o Ferret toca, com o balanço (`swing=`), o tempo solto (`loose=`) e a força (`vel=`). O `x?` já vem sorteado.
- **A orquestra:** com `midi=`, a trilha leva o instrumento escrito. Com `dyn=` (no `inst` ou numa seção), a força de cada nota é a do `dyn=` no começo dela, vezes o `vel=` (o `0.8` é o normal): `pp` dá 32, `mf` 79 e `ff` 111, como o MuseScore toca o p e o f da partitura. A força que muda vai também no CC1, a cada semicolcheia: é o controle de força das bibliotecas de orquestra. O legato encosta cada nota ligada 20 ms na seguinte, que é como as bibliotecas reconhecem a nota ligada. Nas cordas, o `pizz` e o `tremolo` trocam o instrumento da trilha (Pizzicato Strings e Tremolo Strings) e voltam na primeira nota sem eles; no trompete, o `mute` troca para o trompete com surdina.
- A bateria vai no canal 10, cada peça numa nota do General MIDI: `kick` 36, `snare` 38, `clap` 39, `hat` 42 (46 com `decay=` longo), `cymbal` 49, `shaker` 70, `tom` de 41 a 50 (pelo `tune=`), `perc` 56 (o cowbell, `tone=` alto) ou 63 e 64 (a conga). O `riser` não tem nota, e fica de fora.
- Os outros instrumentos ganham um canal cada e o instrumento do General MIDI mais perto: `pluck` o violão de náilon, `bell` a caixinha de música, `pad` o pad quente, `bass` o baixo de sintetizador, `keys` o piano elétrico, `organ` o órgão, `strings` as cordas, `chip` a onda quadrada, `supersaw` a serra, e `wobble`, `reese`, `acid` e `sub` o baixo de sintetizador. Os instrumentos da orquestra levam o deles (`violin` o 41, `violins` o 49, `cello` o 43, `horns` o 61, `flute` o 74, `timpani` o 48), e o `bassdrum`, o `cymbals` e o `triangle` vão na bateria, nas notas 35, 49 e 81. O `vol=` e o `pan=` do `inst` viram o volume e o pan da trilha.
- **Só as notas:** o timbre, a sala, a mesa de efeitos, o `cut=900>5000`, o balanço (`cut=300~2400@1/8`), o `chop=` e o `glide=` ficam no Ferret. No outro programa, escolha o instrumento de cada trilha (as com `midi=` já vão com o delas).
- Na página: **Arquivo › Baixar MIDI**, o mesmo arquivo.
- **No MuseScore** (Arquivo › Abrir, ou `MuseScore4 -o musica.pdf musica.mid` na linha de comando): as trilhas, os nomes, o andamento e o tom vêm certos. O nome das seções não aparece na partitura, porque o MuseScore não lê as marcas do MIDI. O dedilhado (`strum`) vira notas muito curtas, separadas por pausas pequenas: é o instante exato de cada corda. O MuseScore escolhe o instrumento de cada pauta pelo número da trilha (com `midi=cellos`, o violoncelo) e lê só a força de cada nota: o CC1 fica de fora, então a nota segurada não cresce lá. `MuseScore4 -o musica.mp3 musica.mid` grava o som dele. Para o MuseScore, a [partitura](#a-partitura-musicxml) leva mais: as marcas de força (que ele toca), os jeitos de tocar e o nome das seções.

## A partitura (MusicXML)

```text
ferret musica.ferret -o musica.musicxml                     a partitura (não calcula o som)
ferret musica.ferret -o musica.musicxml --musescore-check   e o MuseScore Studio toca, e o Ferret mede
```

**A partitura (`-o musica.musicxml`)** leva a música escrita para um programa de partitura, como o MuseScore Studio. Ele toca a partitura com os sons dele (os Muse Sounds, as gravações de orquestra) e imprime:

- **Cada instrumento na sua pauta,** na ordem da orquestra: as madeiras em cima, os metais, a percussão, a harpa e a celesta, os outros instrumentos, e as cordas embaixo, com a chave de cada família. A pauta leva o nome do `inst` e o instrumento de verdade (o da orquestra, ou o do `midi=`), que o MuseScore usa para escolher o som.
- **A clave** vem do instrumento (o violino em sol, a viola em dó, o celo e a tuba em fá) ou, nos outros, de onde as notas caem. A harpa, a celesta, o piano, o `keys`, o `organ` e o `pad` ganham duas pautas (a nota a partir do dó central vai na de cima). Cada peça da bateria ganha uma linha só, a não ser num [grupo de bateria](#group-o-acorde-repartido): aí as peças vão juntas numa pauta de cinco linhas, o "Drumset", cada uma na sua altura e com a sua cabeça (o `x` dos pratos), com o nome do General MIDI ("Ride Cymbal 1", "Closed Hi-Hat"), que o MuseScore reconhece.
- **Os instrumentos dos Muse Sounds** (`midi=piano`, `sax`, `choir`, `conga`…, [a lista](#os-instrumentos-dos-muse-sounds)) vão com o nome e a identidade que o MuseScore reconhece ("Tenor Saxophone", `wind.reed.saxophone.tenor`). O nome decide: com outro nome, ele cai no som básico.
- **A nota que o músico lê:** o clarinete e o trompete saem escritos um tom acima do som, a trompa uma quinta acima, o flautim e a celesta uma oitava abaixo, o glockenspiel duas, e o contrabaixo uma oitava acima, como nas partituras de verdade. Nos dos Muse Sounds, o sax soprano um tom acima, o alto uma sexta, o tenor uma nona, o barítono uma oitava e uma sexta; a guitarra, o violão, o baixo elétrico e o tenor do coro, uma oitava acima; o corne inglês uma quinta, o clarone uma nona, e o xilofone uma oitava abaixo. A armadura de cada um acompanha (a trompa em Fá, numa música em Si bemol, leva um bemol só).
- **O compasso, o tom e o andamento** de cada seção, e o nome da seção em cima, como letra de ensaio (a do loop leva "(loop)"). O `tempo=96>72` vira "rit." (ou "accel."), e cada tempo leva um andamento escondido, que o MuseScore toca: a partitura dura o mesmo que o Ferret. O compasso muda na barra da seção, com os grupos em cima (`2+2+3` sobre o `8`). O rubato ganha a palavra "rubato" e o andamento escondido em cada tempo. A fermata vai na barra do fim da seção, em todas as pautas, e o andamento escondido segura o último tempo (na nota, o MuseScore dobraria a nota além disso; na barra, ele só mostra).
- **As figuras:** cada nota no tempo escrito, com a ligadura quando passa da barra; o `step=1/12` vira tercinas. Notas do mesmo instrumento que começam juntas e acabam em tempos diferentes vão em vozes separadas (até quatro por pauta). Na bateria, cada toque vai até o seguinte, sem passar do tempo dele (uma colcheia, e não uma semicolcheia com pausas).
- **A cifra:** o acorde de cada compasso, pelo nome (`Am7`, `G/B`), em cima da primeira pauta que tem notas, quando ele muda; o `IV,V` escreve os dois, cada um na sua metade. Os graus viram nomes: no tom de C, o `vi7` é `Am7`. A parte que vai sozinha para o `--musescore-check` não leva a cifra (ela não toca).
- **A força** (`dyn=`): as marcas de `ppp` a `fff` onde a força muda, e o sinal de crescendo (ou diminuendo) do `dyn=pp>f`, que o MuseScore toca. Quem não tem `dyn=` não ganha marca.
- **Os jeitos de tocar** (`art=`): o ponto do `staccato`, o acento do `marcato`, a ligadura do `legato`, os três riscos do `tremolo` (também o rufo do tímpano), as palavras "pizz." e "arco", "con sord." e "senza sord." (a surdina). O `strum` vira o sinal do arpejo (a linha ondulada antes do acorde).
- **O balanço** (`swing=`) sai reto, com "Swing" em cima, que o MuseScore toca balançado: no `swing=0.64`, a nota do contratempo cai em 64% do tempo, como no Ferret. (O "Swing" vai escrito do jeito que o MuseScore lê, medido no 4.7.8; outro programa de partitura pode ler de outro jeito.) O tempo solto (`loose=`) e o dedilhado saem na grade. O `x?` já vem sorteado.
- **O que fica no Ferret:** o timbre, a sala e os efeitos. O `riser` não tem nota, e fica de fora.
- Na página: **Arquivo › Baixar a partitura**, o mesmo arquivo.

**O MuseScore toca, e o Ferret mede (`--musescore-check`).** Com o `-o musica.musicxml`, o MuseScore Studio 4 grava o som da partitura em `musica_musescore.wav` (sem abrir janela), e o Ferret mede esse som ao lado do dele:

```text
o MuseScore Studio tocou a partitura (castelo_musescore.wav, 47,2 s), com os Muse Sounds nas 7 partes
  o volume: -18,3 LUFS, pico -5,5 dBFS; o do Ferret: -16,1 LUFS, pico -1,0 dBFS (…)
  cada seção, em relação à música inteira (dB):
                      Ferret  MuseScore
    abertura (1 a 4)    -9,2      -14,9
    tema (5 a 8)        -3,2       -3,2
    ponte (9 a 12)      +3,4       +2,4
    fim (13 a 14)      -10,2      -13,2
  a seção que mais muda: abertura, 5,7 dB mais fraca no MuseScore
```

- **Cada seção, em relação à música inteira,** diz se a forma chegou lá: o crescendo, a seção forte e a fraca. Uma diferença de 2 dB ou mais aponta onde ouvir. Aqui, a abertura cresce do `pp`, e o `pp` do MuseScore é mais baixo que o do Ferret.
- **Os Muse Sounds, parte por parte:** na mesma vez, o MuseScore toca também cada parte sozinha, no primeiro compasso (ele escolhe o som pelo instrumento, não pelas notas; é coisa de meio segundo por parte), e o Ferret lê no registro dele quem tocou com os Muse Sounds. Cada parte que tocou com o som básico ganha uma linha, com o conserto; as partes com o mesmo conserto vão juntas:

  ```text
  o MuseScore Studio tocou a partitura (house_musescore.wav, 49,5 s), com os Muse Sounds em 3 das 8 partes; as outras tocaram com o som básico dele
    chimbal (Hi-hat) e aberto (Hi-hat), com o som básico: os Muse Sounds não têm o chimbal sozinho, só dentro da bateria: junte as peças num grupo (group bateria : bumbo palma caixa chimbal aberto), que vira a pauta do Drum Kit
    baixo, tapete e lead, com o som básico: o timbre não tem um instrumento de verdade: escreva um com midi= (piano, guitar, sax, choir, violin, cello, flute, trumpet, os da orquestra; o upright é o piano de armário, e o baixo acústico é contrabass)
  ```

  Um instrumento que devia tocar e não tocou pede a coleção dele no Muse Hub ("confira no Muse Hub se a coleção Muse Woodwinds está instalada"). Os Muse Sounds são de graça. No `--json`, o `musescore.parts` traz cada parte, com o `muse` (verdadeiro ou falso) e o conserto.
- **Onde está o MuseScore:** `--musescore caminho` (o programa ou a pasta dele), a variável `FERRET_MUSESCORE` ou o lugar de sempre (no Windows, `C:\Program Files\MuseScore 4\bin\MuseScore4.exe`).
- O MuseScore leva uns segundos para abrir e gravar; o castelo, de 47 s, leva uns 10 s.

### A parte do MuseScore (`sound=musescore`)

```text
inst coro  pad  midi=choir voice=women sound=musescore
inst piano keys midi=piano vol=-5 sound=musescore
```

Com `sound=musescore`, o som daquela parte vem do MuseScore Studio, com os Muse Sounds, e o Ferret mistura com o resto. É o caminho para o que o Ferret não tem conta: o piano de verdade, o coro, o sax. O exemplo `exemplos/coral.ferret` tem o coro e o piano.

- **O MuseScore toca a parte sozinha:** a partitura dela, como no `-o musica.musicxml` (o instrumento do `midi=`, a força do `dyn=`, o jeito de tocar do `art=`, o swing, o andamento e o compasso de cada seção, a curva da nota como glissando), sem a sala dele. Todas as partes de uma música vão numa vez só; o piano e o coro do exemplo levam uns 8 s.
- **O som fica guardado** ao lado da música, na pasta `musica.musescore/`: um `.wav` (48 kHz, 16 bits) e um `.json` por parte. O `.json` tem a marca da partitura da parte: o MuseScore só toca de novo a parte cujas notas mudaram. Mudar o `vol=`, o `pan=`, a sala ou outra parte não pede o MuseScore. Para tocar de novo, apague a pasta.
- **O volume já vem acertado:** o Ferret mede a parte tocada pelo timbre do `inst` (com o `dyn=`) e põe o som do MuseScore no mesmo volume. O `vol=` vale por cima, como em qualquer instrumento: a música fica equilibrada com e sem o MuseScore. O `--info --json` diz quanto o Ferret acertou (`musescore.gainDb`).
- **Na mistura, a parte é um instrumento:** valem o `vol=`, o `pan=` e o `reverb=` (também escritos numa seção), o eco, o chorus, o `duck=` (dela e dos outros), o `chop=`, a sala, o volume final, o loop, a música do jogo (`.tres`) e os canais (`--stems`, com o aviso da licença). Não valem as opções do timbre (`attack=`, `cut=`, `decay=`…) nem o tempo solto (`loose=`): o MuseScore toca na grade.
- **Sem o MuseScore** (ou sem o som guardado), a parte toca com o timbre do `inst`, e o Ferret avisa, com o conserto. Com o som guardado, o MuseScore não precisa estar no computador.
- **Na página:** no modo pasta (`npm run web -- --dir pasta`), a página pede o som ao servidor, que usa o guardado ou chama o MuseScore (`npm run web -- --dir pasta --musescore caminho`, ou a variável `FERRET_MUSESCORE`); enquanto ele toca, a parte toca com o timbre, e a linha de baixo diz. Fora do modo pasta (no GitHub), a parte toca com o timbre.
- **Na folha e no `--info`,** o tipo dela é "MuseScore".
- **O que ainda não vale:** a bateria numa pauta (o grupo de bateria) e o `sound=` numa seção dão erro e aviso.
- **A licença:** a dos Muse Sounds deixa usar a música feita com eles; a pasta `musica.musescore/` guarda o som de cada instrumento sozinho, e fica no seu computador (o `.gitignore` do Ferret não leva). Antes de pôr num jogo vendido, confirme com a Muse Group.

## Na página

A página é o mesmo Ferret: o mesmo código dá o mesmo som, byte a byte. O que ela tem a mais é para ouvir, apontar e mexer com o mouse. Embaixo há duas abas: o **Estúdio** (mais abaixo) e a **Folha**.

- **A folha de conferência, na aba Folha**, a mesma do `--contact`. Os botões **−** e **+** à direita das abas (ou Ctrl+roda do mouse em cima da folha) mudam o zoom, de 100% a 800%: cada compasso mais largo, com o texto do mesmo tamanho, e a folha rola para o lado, seguindo a música enquanto toca. Numa música de mais de 42 compassos, o 100% já dá 40 pontos a cada compasso, com rolagem. Clicar num compasso toca dali em diante; arrastar por vários repete o trecho em volta, até parar. O Ctrl+Enter toca de novo do mesmo ponto (o botão **do começo** volta ao normal).
- **Clicar numa nota** põe o cursor na linha e na coluna que a escreveu. Passar o mouse mostra o instrumento, a nota e a linha (e, num pattern, a linha do `play`).
- **Os números de linha.** As linhas com aviso ficam marcadas; enquanto a música toca, acendem as linhas que estão soando naquele instante.
- **Mudo e solo**, em cima da folha: **M** cala um instrumento, **S** deixa só ele. Os outros continuam no mesmo volume (o ganho final é o da música inteira). É só para ouvir: o WAV baixado sai sempre inteiro, e nada muda no código.
- **O som chega primeiro.** A música toca assim que fica pronta; o loop, os avisos do som e a folha vêm logo depois. O que não mudou no código (as notas de cada instrumento) não é calculado de novo.
- **O link do guia abre o exemplo.** Cada exemplo do guia tem um link **▶ Tocar na página**, que leva o código dentro do próprio endereço (`#codigo=…&nome=…`). A página abre o exemplo como uma música nova, ao lado das suas, com o nome do guia (`guia-02-acordes-1.ferret`), e o endereço volta ao normal. Abrir o mesmo link de novo só mostra o exemplo; se você mudou ele, o do link entra ao lado, com `(2)` no nome, e o seu fica. No modo pasta, a página só avisa: ali, as músicas são os arquivos da pasta.
- **O cursor acende as notas.** Com o cursor numa linha, as notas que ela escreve (ou que o `play` dela toca) ganham um contorno branco na folha, e a nota debaixo do cursor fica cheia de branco. Numa linha `section`, os compassos dela ficam marcados. A barra de baixo diz a linha, o instrumento e os compassos.

### O estúdio

A aba **Estúdio** mostra a música alinhada pelos compassos, e cada gesto vira uma mudança pequena no código:

- **A régua:** os números dos compassos. Clicar toca dali; arrastar repete o trecho.
- **O arranjo:** um bloco por seção, na ordem do `arrange`. Arrastar um bloco muda a ordem; o ⟲ marca onde o loop começa (`loop=`); o × tira o bloco do arrange; o **+** no fim põe uma seção que já existe, ou uma seção nova (`section section1 bars=4`, no fim do arquivo). Clicar num bloco mostra a seção nas Propriedades.
- **Os acordes:** um por compasso, como estão escritos. Clicar abre os acordes do tom e os emprestados mais usados; escolher troca aquele acorde na linha `chords`. Quando a lista toca em mais de um lugar, o quadro diz em que compassos a troca vale.
- **Uma faixa por instrumento,** com a cor da folha, o **M** e o **S**. As notas de um pattern são cheias; as de um gerador (`chord`, `arp`, `root`), só o contorno. Clicar numa nota mostra a linha que a escreveu; clicar no nome mostra o instrumento.
- **Enquanto toca,** uma linha anda pelo estúdio.
- **Os efeitos** (`sfx` e `stinger`), numa linha embaixo das faixas: o nome leva à linha no código, e o ▶ toca. Num efeito com versões, cada ▶ toca a versão seguinte, e os números tocam cada uma. Num arquivo só de efeitos, o estúdio mostra só essa linha.

À direita, o quadro **Propriedades** mostra o que está escolhido:

- **a música** (quando nada está escolhido): o andamento, o tom, o modo, o compasso e os grupos dele, o rubato, o balanço (`swing=`), o tempo solto (`loose=`), a fita (`tape=`), o vinil (`vinyl=`), a sala, o volume final e o `seed=`, com o botão **outro**, que sorteia de novo;
- **um instrumento:** o timbre e cada opção dele, num controle deslizante, e o **▶ nota de teste**, que toca uma nota só dele;
- **uma seção:** os compassos, a lista de acordes, o tom, o modo, o andamento, o compasso, os grupos, o rubato e a fermata só dela, e as linhas dela. Na grade do pattern, os passos de um compasso são os do compasso da seção que toca ele;
- **uma linha de gerador:** o tipo (`chord hold`, `chord x . . x . . x .`, `strum 1/4`, `arp up 1/8`, `root 1/4`, `walk 1/4`…), a oitava, a força, o `gate=` e o botão **fixar em pattern** (mais abaixo; o `strum` não vira pattern, porque o pattern não tem o dedilhado). Numa linha de grupo, só os tipos do `chord`, sem a oitava; o fixar dá uma linha do pattern para cada instrumento;
- **uma linha de `play`:** os patterns dela, **tocar com** (`with=`: outro instrumento, ou um grupo) e os **graus acima** (`up=`);
- **uma linha de pattern:** o passo, **os graus** (no tom ou no acorde, o `follow=chord`), a oitava, a força e o `gate=` do pattern (ou os da própria linha, quando ela escreve os seus).

E o quadro **Mixer**: o volume, o pan e a sala de cada instrumento, e a sala da música.

**O editor de notas.** Com uma linha de pattern escolhida (clicando numa nota dela, ou com o cursor nela), o editor aparece embaixo das faixas:

- **O piano roll**, para os timbres com nota: uma coluna por passo e uma fileira por nota, com as do tom mais claras.
  - Clicar numa casa vazia põe uma nota (e toca ela). No meio de uma nota, a de antes acaba ali.
  - Arrastar a nota para cima ou para baixo muda a nota; arrastar a ponta direita muda a duração (os `-`).
  - O botão direito apaga. Com a nota escolhida, o Delete apaga e as setas sobem ou descem meio tom (com Shift, uma oitava).
  - As notas novas são escritas em graus (`5`, `7#`, `1'`); numa linha escrita com nomes (`A4`), com nome.
- **A grade da bateria**, quando a linha é de bateria: uma fileira por linha de bateria do pattern. Clicar numa casa troca `.` → `x` → `X` → `.`.
- **+ compasso** põe um compasso de pausas no fim da linha.
- **Um pattern que toca em vários lugares** muda em todos, e o editor avisa. O **só aqui…** faz uma cópia dele no fim do arquivo (`batida2`) e troca o `play` do lugar escolhido para tocar a cópia.
- **Fixar em pattern**, numa linha de gerador: as notas que ele toca na seção viram um pattern escrito nota por nota (`pattern1`, no fim do arquivo), e a linha vira `play pattern1`. Um acorde vira uma linha por voz, e o `gate=` do gerador vai junto, então o som fica igual, amostra por amostra. Só a força sorteada (`vel=0.3..0.45`) não fica igual: o pattern sorteia de novo, e igual em toda volta da seção.

**Como o código muda:**
- Só o pedaço que mudou é trocado: os comentários, os espaços e as outras linhas ficam como estão. Tudo entra no Ctrl+Z, também com o foco fora do código.
- Voltar ao valor padrão tira a opção da linha (o volume em 0 tira o `vol=`). Dois cliques no valor de um controle voltam ao padrão.
- Linhas novas vão para o fim do arquivo, para não mudar a força sorteada das outras.
- Numa linha com `lock`, os controles dela ficam apagados.
- O som é calculado de novo meio segundo depois do gesto (num controle deslizante, quando você solta). Se estava tocando, continua do mesmo ponto.
- Com um erro no código, o estúdio mostra a última versão boa e espera o conserto.

O cursor numa linha do código escolhe o que ela escreve (o instrumento, a seção, a linha), e as Propriedades mostram.

### As vistas, os menus e o tema

- **Três vistas**, no alto à direita (e no menu Exibir):
  - **Código:** só o código, sem a folha;
  - **Dividido:** o código e a folha;
  - **Estúdio:** o estúdio e a folha na tela inteira, sem o código. Na folha, clicar numa nota toca do compasso dela. Um erro aparece na barra de baixo, e clicar nele abre o Dividido na linha.
- **As divisórias** entre as partes se arrastam: a do código e da coluna da direita (no Código e no Dividido), a do estúdio e da coluna da direita (no Estúdio) e a da altura do estúdio e da folha (no Dividido). Dois cliques numa divisória voltam ao tamanho padrão. Numa tela estreita, como a do celular, as partes ficam uma embaixo da outra, sem divisórias.
- **Os menus:** Arquivo (Novo, Abrir, Salvar, Baixar todas (.zip), Renomear, Excluir, os exemplos, Baixar WAV, Baixar o loop, [Baixar MIDI](#para-fora-os-canais-e-o-midi) e [Baixar a partitura](#a-partitura-musicxml)), Editar (Desfazer, Refazer, Ir para a linha), Tocar (Tocar, Parar, Do começo e a caixa Repetir o loop), Exibir (as vistas e o tema) e Ajuda (a linguagem em um minuto, os atalhos do teclado, o guia e a referência).
- **O tema:** Escuro (o padrão), Claro ou Do sistema. A folha e as cores dos instrumentos não mudam com o tema.
- **A barra de baixo:** se o código está gravado, onde está o cursor, o volume da música e os avisos (clicar leva ao primeiro).
- **A ajuda:** F1 abre, num painel à direita por cima da página, **a linguagem em um minuto**: um exemplo curto e o resumo de cada parte (os timbres, os estilos, a mesa de efeitos, a harmonia, o som que muda, o MIDI, a orquestra, a conversa com o Claude). Shift+F1 (ou Ctrl+?) abre, no mesmo lugar, **os atalhos do teclado**, com os gestos do mouse e uma busca em cima ("nota" acha tudo o que mexe numa nota). Abrir um fecha o outro, e Esc fecha. O painel não trava a página: a música continua tocando, e dá para escrever no código com ele aberto.
- **Atalhos:** Ctrl+Enter toca, Esc fecha o painel aberto (sem painel, para o som), Ctrl+S salva, Ctrl+O abre, Ctrl+G vai para uma linha, Tab recua dois espaços, F1 abre a ajuda, Shift+F1 os atalhos. A lista inteira fica em Ajuda › Atalhos do teclado.

A vista, a aba de baixo, o tema e o tamanho das partes ficam guardados neste navegador; nada disso vai para o código.

### A conversa

Na coluna da direita, a lista **A conversa** mostra as notas, os pedidos e as escolhas do código, e muda enquanto você escreve.

- **+ Nota** aponta um trecho para o Claude. Ela usa os compassos escolhidos na folha (arrastando por eles), ou o compasso que está tocando, e pede o recado. A linha `note` nova vai para o fim do arquivo.
- **Cada nota e cada pedido** têm o ▶, que repete aqueles compassos, e o número da linha, que leva a ela no código.
- **A nota** tem **apagar** e, quando o Claude resolveu, **reabrir** (tira o `done`).
- **O pedido do Claude** tem **sim** e **não…**. O "não…" pede um recado (pode ficar vazio). A resposta vai para o `answer=`.
- **As versões** têm um botão para cada uma. Trocar escreve o `use=` e calcula de novo; se estava tocando, continua do mesmo ponto.
- **Na folha,** cada nota e cada pedido ganham uma faixa em cima dos compassos: amarela a nota aberta, azul o pedido, cinza o que já foi resolvido ou respondido.

Cada gesto é uma mudança pequena no código e entra no Ctrl+Z. Numa linha com `lock`, os botões ficam apagados.

### Junto com o Claude: o modo pasta

```text
npm run web -- --dir musicas/      a página abre os .ferret da pasta musicas/ (e das subpastas)
npm run web -- --port 8080         outra porta (o padrão é a 5318)
npm run web -- --dir musicas/ --musescore caminho   onde está o MuseScore, para as partes com sound=musescore
```

Com `--dir`, o código da página é um arquivo da pasta, e não o guardado no navegador:

- **O que você muda vai para o disco** meio segundo depois que você para de digitar. A barra de baixo diz "gravado". O Ctrl+S grava na hora.
- **O que outro programa grava aparece na hora.** Quando o Claude muda o arquivo aberto, a página lê de novo e calcula. Se estava tocando, troca para a versão nova sem parar, no mesmo compasso, e um Ctrl+Z traz o texto de antes.
- **Os dois ao mesmo tempo:** se você mexeu e a sua mudança ainda não estava no disco, a página pergunta qual versão fica.
- **Os arquivos:** a lista fica no alto (e no menu Arquivo). Arquivo › Novo cria um `.ferret` na pasta. O endereço leva o nome do arquivo (`http://localhost:5318/#temas/chefe.ferret`), então dá para abrir um arquivo direto por um link.

Sem `--dir` (no GitHub Pages, ou com o `index.html` aberto direto do disco), as músicas ficam guardadas no navegador, como os desenhos do Weasel:

- **A lista em cima do código** tem todas, em ordem alfabética. Escolher uma abre ela; a que sai fica guardada como está. O mudo e o solo zeram na troca.
- **Os quatro ícones ao lado:** a folha com um + cria `musica.ferret` (ou `musica2.ferret`), o lápis renomeia a aberta, a lixeira exclui ela deste navegador (depois de perguntar; a última não sai) e a caixa baixa todas num `ferret_musicas.zip` (com duas ou mais). O menu Arquivo tem os mesmos.
- **Arquivo › Exemplos** abre o exemplo ao lado das suas, com o nome dele (`floresta.ferret`). Se você já abriu aquele exemplo e mudou, a página pergunta se troca pelo original; se não, abre o seu.
- **Arquivo › Abrir** (Ctrl+O) põe na lista os `.ferret` do computador, vários de uma vez, e **arrastar** `.ferret` para a janela faz o mesmo. Um nome que já existe pergunta se troca.
- **Arquivo › Salvar** (Ctrl+S) baixa o `.ferret` aberto.
- **O espaço:** o navegador dá uns 5 MB para a página, e uma música tem de 1 a 5 KB. Se encher, a barra de baixo diz que não guardou: baixe todas e exclua as velhas.

No modo pasta, a lista é a dos arquivos da pasta. Ali, o Novo cria um arquivo na pasta; renomear e excluir se fazem na própria pasta, e a lista acompanha sozinha.

## Quanto cabe

Uma trilha de jogo tem de 1 a 5 minutos, e cabe com folga. O que muda com o tamanho é a memória:

- **Gravar o som** (`-o`) gasta uns 75 MB por minuto de som, quase sem depender de quantos instrumentos a música tem. Uma hora de música cabe em uns 5 GB.
- **Conferir** (`--check`, `--contact`, `--info`) mede o som de cada instrumento sozinho. Numa música curta, ele guarda o som de todos: uns 230 MB por minuto. Quando eles passariam de 512 MB (uns 3 minutos e 20 segundos com 7 instrumentos, ou um minuto e meio com 15), a conta passa duas vezes: a primeira mistura a música, e a segunda calcula cada instrumento de novo, mede e joga fora. Fica em uns 75 MB por minuto, como gravar, e os números saem os mesmos.
- **A página** guarda as notas de cada instrumento (a memória das notas), para tocar a mudança na hora: uns 300 MB por minuto, com 7 instrumentos. Quando essa memória passaria de 1 GB, a página calcula sem ela, e a barra de baixo diz "música longa". Cada mudança calcula tudo de novo, mais devagar: na floresta de 10 minutos, uns 35 s até tocar de novo, umas três vezes mais que com a memória. Em troca, a aba fica em uns 1,3 GB, e não em 2,9 GB.

O `--info` diz quanto a conta gastou (`a conta: 12,6 s, pico de memória 390 MB`).

**Acima de 30 minutos, o Ferret avisa.** Nenhuma trilha chega perto disso, e um `bars=` com zeros a mais passa fácil. O aviso vem na linha do `arrange`, com a seção que tem mais compassos:

```text
musica.ferret:12:1 aviso: a música tem 1 h 23 min (1.804 compassos). Confira o bars= da seção a e o arrange
```

**Acima de 6 h 12 min, é erro**, antes de calcular qualquer nota: o tamanho do WAV é um número de 32 bits, e não guarda mais que isso.

**Quando a memória acaba no meio da conta,** o Ferret diz o tamanho da música e o que fazer:

```text
ferret: a música não coube na memória: são 2 h de som com 12 instrumentos, e a conta precisou de mais do que a máquina tem. Confira o bars= e o arrange, ou grave a música em trechos
```

## A linha de comando

```text
ferret musica.ferret                 grava musica.wav (e musica_loop.wav, se o arrange tem loop=; e os efeitos)
ferret musica.ferret -o trilha.wav   grava trilha.wav (e trilha_loop.wav)
ferret musica.ferret -o trilha.ogg   o mesmo em OGG (ou .mp3), pelo ffmpeg
ferret musica.ferret --stems         também um arquivo por instrumento, em musica_stems/
ferret musica.ferret -o trilha.mid   as notas em MIDI, para outro programa
ferret musica.ferret -o trilha.musicxml   a partitura, para o MuseScore Studio (com --musescore-check, ele toca e o Ferret mede)
ferret musica.ferret -o godot/trilha.tres   a música do jogo, para o Godot 4
ferret godot/trilha.tres --godot-check   o Godot abre a música; com --ouvir, toca e compara
ferret musica.ferret --check         só confere: lê, calcula o som e mostra os avisos (não grava nada)
ferret musica.ferret --contact       a folha de conferência, musica.png (e os avisos)
ferret musica.ferret --contact x.png --bars 9..16   a folha só dos compassos 9 a 16
ferret musica.ferret --info          a música em números
ferret musica.ferret --at 9          o compasso 9: as linhas que tocam ali
ferret musica.ferret --diff antes.ferret   o que mudou
ferret musica.ferret --diff HEAD     o que mudou desde a última versão gravada no git
ferret musica.ferret --notes         a conversa: as notas, os pedidos e as escolhas
ferret musica.ferret --info --json   o mesmo, num objeto JSON
ferret -e "song tempo=90;inst s bell;…"   o código direto, com ; no lugar de cada quebra de linha
ferret - < musica.ferret             lê da entrada padrão
```

| opção | o que faz |
|---|---|
| `-o arquivo.wav` | onde gravar o som (padrão: o nome do `.ferret`, em WAV, na pasta atual). O fim do nome diz o formato: `.wav`, `.ogg` e `.mp3` (pelo ffmpeg), `.tres`, [a música do jogo](#a-música-do-jogo-godot), `.mid`, [as notas em MIDI](#para-fora-os-canais-e-o-midi), ou `.musicxml`, [a partitura](#a-partitura-musicxml) |
| `--stems` | também [um arquivo por instrumento](#para-fora-os-canais-e-o-midi), no formato do `-o`, na pasta `musica_stems/`; somados, dão a música |
| `--ffmpeg caminho` | onde está o ffmpeg (ou a variável `FERRET_FFMPEG`; sem eles, o ffmpeg do PATH) |
| `--godot-check` | o Godot 4 abre o `.tres` (o do `-o`, ou o arquivo dado) e diz os trechos, a fila e as camadas |
| `--ouvir` | com o `--godot-check`: o Godot toca a fila, e o Ferret compara com os trechos e mede cada troca |
| `--godot caminho` | onde está o Godot 4 (ou a variável `FERRET_GODOT`; a `WEASEL_GODOT` também vale) |
| `--musescore-check` | com o `-o musica.musicxml`: o MuseScore Studio toca a partitura e grava `musica_musescore.wav`; o Ferret mede o volume dele e o de cada seção, ao lado do som do Ferret, e diz quais partes tocaram com os Muse Sounds e quais com o som básico, com o conserto ([a partitura](#a-partitura-musicxml)) |
| `--musescore caminho` | onde está o MuseScore Studio 4 (ou a variável `FERRET_MUSESCORE`; sem elas, o do lugar de sempre), para o `--musescore-check` e para as partes com `sound=musescore`, cujo som fica em `musica.musescore/` |
| `--check` | conferir sem gravar: os avisos da escrita e os do som |
| `--contact` | a folha de conferência em PNG; `--contact folha.png` escolhe o nome (logo depois, terminando em `.png`) |
| `--bars 9..12` | com o `--contact`: a folha só desses compassos, na largura inteira (`--bars 9`, um só) |
| `--info` | seções, volume e cada instrumento |
| `--at 9`, `--at 0:42` | um compasso ou um instante: as linhas que tocam ali |
| `--diff antes.ferret` | o que mudou nas notas e no som; `--diff HEAD` compara com a versão do git |
| `--notes` | a conversa: as notas (`note`), os pedidos (`ask`) e as escolhas (`choose`) |
| `--json` | a conferência num objeto JSON só, com os avisos dentro; ao gravar, os arquivos, o tempo de cada seção e os efeitos ([para o filme](#com-o-weasel-a-trilha-de-um-filme)) |
| `--no-loop` | não grava o `_loop.wav` (nem o `_loop.ogg`, o `_loop.mp3`) |
| `-q` | quieto: só erros e avisos |
| `--version` | a versão |
| `-h`, `--help` | a ajuda |

O WAV sai em 48 kHz, 16 bits, estéreo (o OGG e o MP3 saem dele, em qualidade alta: `-q:a 6` e `-q:a 2` no ffmpeg), no volume do `target=` e com os picos abaixo de −1 dBFS. A saída é 0 quando deu certo, 1 com erro no código e 2 com erro no comando.

O Ferret não ignora nada calado:

- **Um arquivo por vez.** Dois arquivos no mesmo comando dão erro.
- **Um arquivo só de efeitos** grava os efeitos (e o `--check` confere); as conferências da música (`--contact`, `--info`, `--at`, `--diff`, `--notes`) dão erro, dizendo que ele não tem música.
- **O `-o` vale só para gravar o som.** Numa conferência, que não grava som, ele fica de fora, com um aviso (o `--stems` também). Um `-o` que não termina em `.wav`, `.ogg`, `.mp3`, `.tres`, `.mid` ou `.musicxml` dá erro, com o nome certo na mensagem (`-o olhar.png` lembra que a folha é `--contact olhar.png`).
- **O `--stems` vai com o som** (`.wav`, `.ogg`, `.mp3`): com o `.tres` (as camadas já saem separadas), com o `.mid` (que já tem uma trilha por instrumento) ou com o `.musicxml` (uma pauta por instrumento), ele dá erro.
- **O `--ouvir` vai com o `--godot-check`,** e o `--godot-check` confere só o `.tres`: sozinhos ou fora do lugar, eles dão erro, com o comando certo. O `--musescore-check` vai com o `-o musica.musicxml`, e não junto das conferências. O `--ffmpeg`, o `--godot` e o `--musescore` que não servem ao comando ficam de fora, com um aviso.
- **Uma opção repetida** (`--at 2 --at 3`) vale a última, com um aviso.
