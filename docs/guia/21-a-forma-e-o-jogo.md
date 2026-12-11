# 21. A forma (`arrange`) e o jogo

> **Parte 2 · O Ferret, tudo o que ele faz.** Este capítulo usa a forma do [capítulo 8](08-o-arranjo-e-a-forma.md) (a introdução, o verso, o refrão) e as seções do [capítulo 19](19-as-secoes.md). Ele vem antes do capítulo 22 (*Conferir sem ouvir*), que mostra como achar um problema sem ouvir.

Uma música de jogo não acaba. Ela toca enquanto o jogador está na fase: uma introdução, e depois uma parte que **repete** sem emenda, quantas vezes for preciso. Por cima dela, o jogo põe sons curtos: a moeda, o pulo, o toque de quando o jogador acha um item.

Este capítulo mostra tudo isso no Ferret: o `arrange`, que põe as seções em ordem e diz onde o loop começa; o `layer`, as camadas que o jogo liga e desliga; a música pronta para o Godot; o `sfx` e o `stinger`, os efeitos e os toques; e, no fim, a trilha de um filme do Weasel.

## A ordem: `arrange`

As seções são os pedaços da música. O `arrange` diz **em que ordem** elas tocam, numa linha só, no fim do arquivo:

```text
arrange intro a b a
```

Uma seção pode voltar quantas vezes você quiser. Ela não precisa ser escrita de novo: o nome basta.

```ferret
# arrange intro a b a: a introdução, o tema, a ponte e o tema de novo
song tempo=96 key=Em
inst tapete pad vol=-5
inst baixo  bass
inst harpa  pluck
chords verso : i VI III VII
chords ponte : iv i V V
section intro bars=2 chords=verso
  tapete : chord hold
section a bars=4 chords=verso
  tapete : chord hold
  baixo  : root 1/4
  harpa  : arp up 1/8
section b bars=4 chords=ponte
  baixo  : root 1/8
  harpa  : arp updown 1/8
arrange intro a b a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jZExbsMwDEV3neIDXVMEKdIiFeCxgy7gnbKIWIgjCpLsNufJ0IPkYkWsOEOboSPf5__4BJ9AKVHYM3woSUCwIA2qoxsv35ezrCAofKQVCFFCYfCNwDGCTKKyhP2VRGne33DgU_NxVD7kgkKRCyOSwyRD8_xasSX_JYClnCvoKUUC4jB2B9X1klzGxCkLNDxaA2MMWmMWrRbR8NNVRqsyd8VLuB1iKeXmBXW5mYMUljK6cvQyuLuPqmf7Hw-W_hpJpGCz3iosJ2hQihgjNuvdPd3-Sp_rP8jZ_c1x8hlm5cGr1A8&nome=guia-21-a-forma-e-o-jogo-1)


<!-- figura: roll largura=900 titulo="arrange intro a b a: 2 + 4 + 4 + 4 compassos" -->
![Os quatorze compassos do arrange: a intro só com o tapete, o a, o b e o a de novo, igual ao primeiro](img/21-arrange.svg)

No piano roll, a música tem 14 compassos: os 2 da intro (só o tapete), os 4 do `a`, os 4 do `b` (outros acordes, o baixo em colcheias) e os 4 do `a` outra vez. Os acordes em cima mostram a volta: Em C G D, depois Am Em B B, depois Em C G D de novo.

**Um detalhe:** os geradores sorteiam de novo a cada volta. Se uma linha usa uma força sorteada (`vel=0.3..0.6`), o segundo `a` tem forças um pouco diferentes do primeiro, como um músico que nunca toca duas vezes igual. Os patterns tocam sempre igual.

Na página, a linha **arranjo** do estúdio tem um bloco por seção, na ordem do `arrange`. Arrastar um bloco muda a ordem; o × tira o bloco; o **+** no fim põe uma seção. Cada gesto vira texto na linha do `arrange` (o [capítulo 25](25-a-pagina.md) mostra o estúdio inteiro).

## O loop: `loop=`

Um jogo precisa de uma música que repete. O `loop=` diz **onde começa a parte que repete**:

```ferret
# Uma fase: a introdução toca uma vez, e o a e o b repetem para sempre
song tempo=96 key=Em
inst tapete pad vol=-5
inst baixo  bass
inst harpa  pluck
inst sino   bell
chords verso : i VI III VII
chords ponte : iv i V V
pattern tema step=1/8 oct=5
  sino : 5 - - 3 1 - - . | 3 - - 5 6 - - . | 5 - 3 - 2 - 1 - | 2 - - - - - - .
section intro bars=2 chords=verso
  tapete : chord hold
section a bars=4 chords=verso
  tapete : chord hold
  baixo  : root 1/4
  harpa  : arp up 1/8
section b bars=4 chords=ponte
  baixo  : root 1/8
  harpa  : arp updown 1/8
  play tema
arrange intro a b loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jVBBTsMwELz7FSNxJa3SNlWJ5COHPIDeN8nSRiRey3YCRf0NBx7Sj6E4TZGAA7Jkr2Z2RuO5w1NHeCbPOQiNCU7q_vJ5-RAEqQh9Rxj4_R4MAcW7hGPLgTtYcgTPnXWsvJgDAndW9MMWL3zSj51qjA8ING7DUo1BWp1kE1xS8yZASd5PwJGcJcC2ffUyIb4xAqDktlXVUVztMbDzghwN9gWKosC-KGbOigk8csNIY68shcDOjLEIPrDV6XIHqYLOFCb3HBkSJFgjje8CZ6zjlGF7Q7K4kWCFJO6d4_R9FspzFRoxU4MoyXm9wpRLx8wKcxH5hOMobX3T0aTZ_EeDubscTiQgXW4U5vpykLPoLdLl7uZe_nCPTf3hs_vtU8uruTK2pVPsUpFzZA58_S2hRCtiNakv&nome=guia-21-a-forma-e-o-jogo-2)


<!-- figura: roll largura=900 titulo="arrange intro a b loop=a: o fim do b (B) chama o começo do a (Em)" -->
![A fase no piano roll: a intro, o a com o arpejo, o b com o tema do sino em cima, que termina no acorde B](img/21-loop.svg)

A música toca a intro uma vez, depois o `a` e o `b`, e volta para o `a`, para sempre. Se o `a` aparece mais de uma vez no `arrange`, o loop volta para a **primeira** vez que ele aparece.

Com `loop=`, o Ferret grava **dois arquivos**. Se este exemplo se chama `fase.ferret`:

```text
$ ferret fase.ferret
fase.wav: 29,7 s (25,0 s de música + 4,7 s de cauda), -16,0 LUFS, pico -1,3 dBFS — calculado em 5,5 s
fase_loop.wav: 20,0 s (do compasso 3 ao fim), sem estalo na emenda
```

- **`fase.wav`** é a música inteira, do começo, com a cauda no fim;
- **`fase_loop.wav`** é só a parte que repete: do compasso 3 (o começo do `a`) até o fim do `b`.

No jogo, toque o `fase.wav` uma vez e emende o `fase_loop.wav` em loop, sem parar. Na página, a caixa **Repetir o loop** toca assim, para você ouvir a emenda. No estúdio, o ⟲ na linha **arranjo** marca onde o loop começa.

Se você não quer o `_loop.wav` (uma música que toca uma vez só, como a dos créditos), escreva o `arrange` sem `loop=`, ou grave com `--no-loop`.

### A cauda: por que o loop emenda sem estalo

Toda nota tem um rastro: a sala (o reverb) continua soando depois que a nota para, e as notas longas soltam devagar. Esse rastro é a **cauda**. No `fase.wav`, ela vem depois da música: são os 4,7 s a mais (2,5 s mais o `room=` do `song`, que é 2,2 se você não disser nada).

Num loop, a cauda não pode ir para o fim: na segunda volta, ela soaria **por cima do começo**. É o que o `_loop.wav` faz: ele corta a cauda do fim e a **soma de volta no começo do arquivo**. O começo do `_loop.wav` já tem o eco do fim, como na segunda volta de verdade. Por isso, posto em loop num jogo, ele não tem emenda nem estalo.

A linha `sem estalo na emenda` é o Ferret conferindo isso. Se aparecer um aviso de estalo, o [capítulo 22](22-conferir-sem-ouvir.md) diz o que fazer.

Duas coisas ajudam a emenda a soar bem, além de não estalar:

- **O último acorde chama o primeiro.** Aqui, o `b` termina em B (o V de mi menor), que pede para voltar ao Em do `a`. O `walk` do [capítulo 18](18-os-geradores.md) faz isso sozinho: no fim da música com loop, ele chega no acorde de onde o loop volta.
- **O timbre do fim é o do começo.** Se uma seção muda o timbre (`cut=400>4000`, no capítulo 19), a última seção precisa terminar no valor do começo do loop. Se não, a volta dá um salto, e o Ferret avisa.

## As camadas: `layer`

Num jogo, a música muda com o que acontece. O inimigo aparece, e a batida entra; ele vai embora, e ela sai. Para isso, a música precisa de **camadas**: grupos de instrumentos que o jogo liga e desliga aos poucos, sem mudar de música.

```text
layer perigo : bumbo palma off
```

Essa linha junta o bumbo e a palma numa camada chamada `perigo`. O `off` faz ela **começar calada** no jogo.

```ferret
# Uma camada que começa calada: a batida do perigo entra quando o jogo pedir
song tempo=96 key=Em
inst tapete pad vol=-5
inst baixo  bass
inst harpa  pluck
inst bumbo  kick
inst palma  clap vol=-6
chords verso : i VI III VII
pattern batida step=1/8
  bumbo : x . . . x . . . | x . . . x . x .
  palma : . . x . . . x . | . . x . . . x .
layer perigo : bumbo palma off
section intro bars=2 chords=verso
  tapete : chord hold
section a bars=4 chords=verso
  tapete : chord hold
  baixo  : root 1/4
  harpa  : arp up 1/8
  play batida
arrange intro a loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jZDBTgMhFEX3fMVNXNtGUxslYeliPsDu3wx0igUeAtNME__HD_HHTMtgUleGBcnh3vcu9w5vnjCQJ034mAwG9ub764IcaZIg9FSsJmhGNMmODBNKuogpaAbjncfLk7ZJZA4jivGR1csWR3NWr17YkAsKRVMMImmc2Kn7p4p7sjMDPeVcwYFSJCC6aTguksn3DBxtA5GcJ2BwFOusrRgOnHTGyaTMkLDYdei6DruuE5FKMSm0b-RionpYPwsskyVmrK6n3Z83ZMZKYFkqb3TzVfuHCEdnk1pVcllS7bzfi2yGYjnAhpIYPaWsHlHzq2t-gVaWrBwHdvrXR9Wz-Y8HrV-JxFzwsN4ItIolKEVMEbWM6Oi8dCQoJQqjWTISHHNUJH4A&nome=guia-21-a-forma-e-o-jogo-3)


- **Cada instrumento fica numa camada só.** O que não está em nenhuma vai para a camada `base`. Aqui, a `base` tem o tapete, o baixo e a harpa.
- **Um grupo vale os instrumentos dele:** `layer metais : trompas` põe na camada todos os instrumentos do grupo `trompas` (o `group` do [capítulo 20](20-a-orquestra.md)).
- **A camada só vale no jogo** (o `.tres`, logo abaixo). O WAV, o OGG e o MP3 saem com tudo, como sempre: no `fase.wav`, a batida toca.

Na página, o Mixer mostra as camadas: um clique cala ou solta todos os instrumentos de uma camada, para ouvir a música como no jogo, com o perigo e sem ele.

## A música no Godot

O `_loop.wav` serve para qualquer jogo. Para o **Godot 4**, há um jeito pronto, que faz mais: troca de trecho no compasso e liga as camadas.

```text
$ ferret fase.ferret -o godot/fase.tres
godot/fase.tres: a música do jogo, 3 trechos, a 96 batidas por minuto — calculado em 12,0 s
  a fila: intro → a → b → a (2) → b (2) → a, o loop
  as cópias (a (2), b (2)) têm o mesmo som: com elas, o Godot não corta a cauda de um trecho quando a fila volta para ele
  camadas: base (tapete, baixo, harpa, sino); perigo (bumbo, palma), começa calada
  6 OGGs com o .import ao lado (fase_intro_base.ogg…), e o ferret_musica.gd, para usar no jogo
```

(Essa saída é a de uma fase com o tema, a batida e a camada `perigo` juntos.) O `.tres` é um `AudioStreamInteractive` do Godot: uma música feita de trechos. Veja o que o Ferret grava:

- **Um trecho para cada vez que uma seção aparece no `arrange`,** com o nome dela (`intro`, `a`, `b`). Uma seção que volta no `arrange` vira `a_2`. Cada trecho é um OGG (`fase_a.ogg`) com as notas dele e a cauda inteira, e o `.import` ao lado diz ao Godot o andamento e os compassos (o da seção, quando ela tem `tempo=`).
- **Em fila, na ordem do `arrange`.** Cada trecho passa para o seguinte no fim dos compassos dele, e a cauda do que acabou continua soando por cima do novo: a fila soa igual ao WAV. O último volta para o trecho do `loop=`; sem `loop=`, a música para no fim.
- **As cópias do loop.** O Godot corta a cauda de um trecho quando a fila volta para ele antes de ela acabar. Por isso, a fila repete as seções do loop com cópias do mesmo som: `a (2)`, `b (2)`. As cópias não ocupam arquivo a mais.
- **Com `layer`,** cada trecho vira um grupo de OGGs que tocam juntos (um `AudioStreamSynchronized`), um por camada: `fase_a_base.ogg`, `fase_a_perigo.ogg`.

### No jogo: `trecho()`, `camada()` e `toque()`

Ao lado do `.tres` vai o **`ferret_musica.gd`**, um script pronto. Ponha ele num `AudioStreamPlayer` com o `.tres` no `stream`. No jogo, três funções mandam na música:

```text
$Musica.trecho("b")                  # vai para o trecho b no próximo compasso (parado, começa nele)
$Musica.camada("perigo", true, 1.0)  # liga a camada perigo aos poucos, em 1 segundo (false desliga)
$Musica.toque("achou")               # toca o stinger achou por cima da música
```

- **`trecho()`** troca de trecho no **próximo compasso**: o novo entra do começo, e o velho some em uma batida. Pedir o trecho que já vem a seguir na fila troca no compasso, e o velho para ali. O nome é o da seção.
- **`camada()`** liga ou desliga uma camada, aos poucos, no tempo que você der (em segundos).
- **`toque()`** toca um `stinger` (mais abaixo) por cima da música.

### O ffmpeg, o OGG e o MP3

Os trechos saem em OGG, e o OGG sai pelo [ffmpeg](https://ffmpeg.org). Instale e deixe no PATH, ou diga onde ele está com `--ffmpeg caminho` (ou com a variável `FERRET_FFMPEG`). Com o mesmo ffmpeg, a mesma música dá os mesmos arquivos, byte a byte.

O mesmo ffmpeg grava a música inteira em OGG ou MP3: `-o fase.ogg`, `-o fase.mp3` (e o `_loop` junto). Para o loop, prefira o OGG ou o WAV: alguns tocadores deixam um silêncio curto no começo do MP3. O [capítulo 24](24-para-fora.md) fala dos outros formatos.

### Conferir no próprio Godot: `--godot-check` e `--ouvir`

O Ferret pode abrir a música no Godot 4 e perguntar como ele a entendeu:

```text
ferret godot/fase.tres --godot-check
ferret fase.ferret -o godot/fase.tres --godot-check --ouvir
```

O `--godot-check` abre o `.tres` no Godot (sem janela, num projeto à parte) e diz os trechos, o andamento, os compassos, as camadas e a fila. O segundo comando exporta e confere de uma vez.

Com **`--ouvir`**, o Godot toca a fila até voltar ao loop, no tempo de verdade, e o Ferret compara o que saiu com os trechos que gravou: em que momento cada trecho entrou, e a diferença no som. A saída é assim (a da floresta, na referência):

```text
godot/floresta.tres no Godot 4.7.2-stable (official): 5 trechos, na fila intro → a → b → a (2) → b (2) → a (o loop)
  intro        2 compassos (8 batidas a 84 por minuto), 5,7 s
  …
ouvindo a fila no Godot (53,4 s, no tempo de verdade)...
  intro → a: entrou 13,4 ms antes do compasso
  …
  o som: igual ao que o ferret gravou (a diferença fica 136 dB abaixo do som)
```

O Godot começa cada trecho um pouquinho antes do compasso (de 2 a 13 ms, medido no 4.7.2). É dele, e o `--ouvir` mostra quanto.

O Ferret acha o Godot pelo `--godot caminho` (o programa ou a pasta dele), ou pela variável `FERRET_GODOT` (a `WEASEL_GODOT`, a do Weasel, também vale). Sem nenhum dos dois, ele diz isso e para.

## Os efeitos: `sfx`

Um **efeito** é um som curto de jogo: a moeda, o pulo, o dano, a explosão. Ele não é uma nota da música. É um som à parte, que vira **um arquivo só dele**.

```ferret
# Três efeitos, sem música: a moeda sobe, o pulo sobe rápido, o dano desce com o filtro fechando
song key=C seed=2
sfx moeda square pitch=B5>E6 time=0.14 variations=4
sfx pulo  square pitch=180>620 time=0.22 duty=0.25
sfx dano  saw pitch=420>110 time=0.28 cut=3200>400 res=0.3
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=VY5BTsMwEEX3OcWX2FaV46ZVheQsqHoDLjDYE2pRZ4LHAXocthyBbS6GalEhdvNH7838Ozzm5UvBA8ciuoJyQlq-NXq6ByEJB4LKE68gmOaz1IC8fE4xyHUZaBQEVs_wkiAY4rlkwcD-RGOQRmV8xgtf3AHKHJxtdPi4XX6dKTOmWPzJPWz74w4lJnZm3XZ4oxypRBnVddWp__877d70O2tulrUIc7lcp21Vajsovf_ynTV92_7xe_i5uI01pu-MQWZ1Zr1pfgA&nome=guia-21-a-forma-e-o-jogo-4)


A linha tem o nome (`moeda`), a **onda** (`square`) e as opções. A onda é o jeito do som:

| onda | soa como |
|---|---|
| `square` | o bip dos jogos antigos; com `duty=` mais fino, fica mais anasalado |
| `saw` | o serrote: cheio e áspero |
| `sine` | o assobio limpo |
| `triangle` | entre os dois: macio, com um pouco de brilho |
| `noise` | o chiado: explosão, passo, vento |

Duas ondas somadas vão juntas com `+`: `noise+saw` é um chiado com um tom dentro.

As opções:

| opção | o que faz | padrão |
|---|---|---|
| `pitch=` | a altura, em Hz (`880`) ou uma nota (`A5`); `pitch=880>1320` vai de uma à outra (sobe ou desce). No `noise`, muda a cor do chiado: mais alto, mais fino | `440` |
| `time=` | a duração, em segundos (`0.12`) ou em milissegundos (`120ms`) | `0.3` |
| `attack=` | quanto tempo o som leva para entrar; depois ele desce até o silêncio no fim do `time=` | `0.005` |
| `cut=` | o filtro, que tira os agudos acima dele, em Hz ou nota; `cut=3000>200` vai fechando | sem filtro |
| `res=` | o filtro mais "falante", perto do corte (de 0 a 0.95) | `0` |
| `duty=` | só no `square`: a largura da onda (0.5 é a cheia; 0.12, a fina) | `0.5` |
| `vol=` | o volume, em dB: 0 deixa o pico em −3 dBFS; `vol=-6` é mais baixo | `0` |
| `variations=` | quantas versões, de 1 a 16 | `1` |
| `vary=` | o quanto cada versão muda a altura e o filtro (a duração muda metade disso): 0.1 é um décimo | `0.1` |

No exemplo: a moeda **sobe** de si 5 a mi 6 em 0,14 s, o pulo sobe de 180 a 620 Hz com a onda fina (`duty=0.25`), e o dano **desce** com o serrote, enquanto o filtro fecha de 3200 a 400 Hz.

### As versões: `variations=` e `vary=`

O jogador ouve a moeda centenas de vezes. Se ela é sempre igual, o ouvido cansa. Com `variations=4`, o Ferret faz **quatro versões**, cada uma um pouco diferente, e o jogo sorteia uma a cada vez.

- A versão 1 é a escrita; as outras mudam a altura e o filtro em até um décimo (`vary=0.1`), e a duração em metade disso.
- As versões saem do `seed=` do `song`: o mesmo arquivo dá sempre os mesmos sons.
- Todas têm o mesmo ganho: uma versão mais fraca continua mais fraca, como na vida.

O chiado (`noise`) faz os sons sem altura. O `pitch=` muda a cor dele, e o `cut=` que fecha faz a explosão abafar:

```ferret
# O chiado: a explosão que abafa, o passo curto e o laser com um tom dentro do chiado
song key=C seed=3
sfx explosao noise pitch=220>30 time=1.1 cut=5000>120 res=0.2 variations=3 vary=0.15
sfx passo    noise pitch=700 time=70ms cut=1800 attack=0.002 variations=4
sfx laser    noise+saw pitch=1800>160 time=0.16 cut=6000 vol=-4
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=Vc9BTsNAEATAu1_REkfAmrUTByGtLzyANwzrCVnF6zGedUjew1P4GIpjDjn2oUvdD3hHOETu9BUMOY-92u-P4msW8Afv-QmKkc0UYZ6yQqDo2WRC0IQ5IWtCJ0OeFJ2uVmE6fOIoF_8GE-l8Xdj-vPKsGDSaYIw5HHxVUVsTckziXekQ5uy3RNS6ijCJeSornHiKnKMO5utruHgq3XZBb-OAO3RHq7ijZAvpXojAOXM4eiqJ7szNIt1u_UuPxt-rdu22rllJKl2zkA0R4aS9f94Ufw&nome=guia-21-a-forma-e-o-jogo-5)


- A **explosão** dura mais de um segundo, e o filtro fecha de 5000 a 120 Hz: o estrondo vira um ronco. As três versões variam um pouco mais (`vary=0.15`).
- O **passo** é um toque de 70 milissegundos, que entra quase na hora (`attack=0.002`).
- O **laser** soma o chiado com o serrote: um tom que desce, sujo.

## Os toques: `stinger`

Um **toque** (o stinger) é um pedaço curto **da música**: o arpejo de quando o jogador acha um item, a fanfarra da vitória. Diferente do `sfx`, ele usa os instrumentos e o tom da música, sai no mesmo volume dela e com a mesma sala. No jogo, ele toca **por cima** da música, e combina com ela.

Os passos são os de um `pattern` (o [capítulo 17](17-nota-por-nota.md)): graus do tom, `-` segura, `.` é silêncio. Numa linha só, com o instrumento depois dos dois pontos:

```ferret
# Uma música curta e o toque achou: o sino toca o arpejo do tom, 1 3 5 8, por cima de tudo
song tempo=96 key=Em
inst tapete pad vol=-5
inst baixo  bass
inst sino   bell decay=1.4
chords verso : i VI III VII
section a bars=4 chords=verso
  tapete : chord hold
  baixo  : root 1/4
arrange a loop=a
stinger achou : sino 1 3 5 8 step=1/16
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=NZDBTsMwEETv_oqRuBaqiLSCSD5y8AfQ-8ZeJYbEa7xORX-NKz-GWtPr00hvZh7wvhLW3x-NnuC3UgkMQZWvjUF-lm2AQGO6Mk8QUMn8IQhXsO7Q4RkHvOyQpcDHlRAYdQtiVNKEymsW-3rEJ1_s22pi0opKmSsjU8BZFvt4aHik-C3ASKoN3LTAyMuCwJ4utnvqjZ-lBMWZiwoGRJwcnHM4OWeUfY2SQBipqO3RwvYWNribh8YxyxIM7uIBRaSi2_eGSqE0MQiLSLZktMY0cWmXYGjV_rdDK2fb7buj-QM&nome=guia-21-a-forma-e-o-jogo-6)


<!-- figura: teclado notas="E4:1 G4:3 B4:5 E5:8" de=E4 ate=E5 meios=sim titulo="O toque achou em mi menor: os graus 1, 3, 5 e 8" -->
![O toque achou no teclado: mi, sol, si e o mi de cima](img/21-toque.svg)

Os graus contam a partir do tom da música: em mi menor, o `1 3 5 8` é mi, sol, si e o mi de cima, o acorde do tom subindo. Mude o `key=` do `song`, e o toque muda junto.

O toque aceita as opções do `pattern`: `step=`, `oct=`, `vel=` e `gate=`. Ele não precisa encher o compasso: acaba quando a cauda some. Gravado como `fase.ferret`, este exemplo grava `fase_achou.wav`, de uns 3,3 s (a maior parte é a cauda do sino).

Para mais de um instrumento, escreva em bloco, como um `pattern`:

```ferret
# O toque em bloco: o sino sobe e a harpa responde, no mesmo tom da música
song tempo=96 key=Em
inst tapete pad vol=-5
inst sino   bell decay=1.4
inst harpa  pluck
chords verso : i VI III VII
section a bars=4 chords=verso
  tapete : chord hold
arrange a loop=a
stinger vitoria step=1/16
  sino  : 1 3 5 8 - - - -
  harpa : 8 . . . 5 . 8 .
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=NY_BasMwEETv-oqBXhsX0zikBh178Km33Nf2YotIWlWrGPJrvfbHSqyUuSyzA2_mBV8o8n1jcMDoZZIeAnVRoDIyGISVciJk1iRx5ldEQWANgiIBMyH8_qibyKjEBYVDEvtxwpXv9jMYF7WgUOLCSDRjE28PXbV3DDCy95h5orttm2N9VSaSv01XM62SZ8XGWQU9HC4DhmHAZRiM8lScRBBGymqPqGG7hw3-0X31sYqfDeVMcXlM8yLJktHi4sIZmyuSHUELJ9u-tSeDZ8keLd7R4YxDlcGzY48zml0dmsdt_gA&nome=guia-21-a-forma-e-o-jogo-7)


Aqui o sino e a harpa só tocam no toque: não tocam em nenhuma seção, e o Ferret não reclama disso, porque o `stinger` os usa.

## Um arquivo só de efeitos

Um arquivo **sem `section` nem `arrange`** também vale: só os efeitos e os toques, como os dois primeiros exemplos de `sfx`. É bom para juntar os sons de uma fase num lugar. O [exemplo dos efeitos](../../exemplos/efeitos.ferret) é assim: a moeda, o pulo, o dano, a queda, o laser, a explosão, o passo e o toque achou.

- A linha de comando grava só os efeitos, e o `--check` confere. As conferências da música (`--contact`, `--info`, `--at`…) dizem que o arquivo não tem música.
- Na página, o estúdio mostra só a linha **efeitos**: o ▶ toca cada um. Num efeito com versões, cada ▶ toca a versão seguinte, e os números tocam cada uma.
- Os nomes dos efeitos não podem repetir os de uma seção: os arquivos teriam o mesmo nome.

## Os arquivos que saem

Cada efeito vai ao lado da música, com o nome dela na frente. Para um `jogo.ferret` com a moeda (4 versões) e o toque achou:

| comando | grava |
|---|---|
| `ferret jogo.ferret` | `jogo.wav`, `jogo_loop.wav`, `jogo_moeda_1.wav` … `jogo_moeda_4.wav` e `jogo_achou.wav` |
| `ferret jogo.ferret -o sons.ogg` | o mesmo, todos em OGG (`sons.ogg`, `sons_moeda_1.ogg`…); com `.mp3`, em MP3 |
| `ferret jogo.ferret -o godot/jogo.tres` | os trechos em OGG, o `ferret_musica.gd`, cada efeito em OGG com o `.import`, e o `jogo_moeda.tres` |

Um efeito com uma versão só vira um arquivo sem número (`jogo_moeda.wav`).

**No Godot,** o efeito com versões ganha também um `jogo_moeda.tres`, um `AudioStreamRandomizer`, que sorteia uma versão a cada vez, sem repetir a última. Use ele no `stream` de um `AudioStreamPlayer`. Os toques ficam guardados na música, e o `ferret_musica.gd` toca: `$Musica.toque("achou")`.

## Com o Weasel: a trilha de um filme

O [Weasel](https://github.com/brlebtag/Weasel) é o irmão do Ferret, que desenha por código. O filme dele toca a música do Ferret pela linha `audio`. Hoje são dois passos: grave o WAV e ponha no filme.

```text
ferret trilha.ferret -o ../filme/som/trilha.wav
```

E, no `.weasel` do filme:

```text
audio trilha "som/trilha.wav" vol=0.8
```

Para cortar os planos do filme na virada de uma seção, você precisa saber **em que segundo** cada seção começa. O `--json` diz isso ao gravar (o `-q` deixa só o JSON):

```text
$ ferret fase.ferret -o som/fase.wav --json -q
{
  "file": "fase.ferret",
  "warnings": [],
  "wav": {
    "path": "som/fase.wav",
    "songSec": 25,
    "tailSec": 4.7,
    "tempo": 96,
    "meter": "4/4",
    "barSec": 2.5,
    "sections": [
      { "name": "intro", "bar": 1, "bars": 2, "sec": 0 },
      { "name": "a", "bar": 3, "bars": 4, "sec": 5 },
      { "name": "b", "bar": 7, "bars": 4, "sec": 15 }
    ]
  },
  "loop": { "path": "som/fase_loop.wav", "sec": 20, "fromBar": 3, "seamOk": true },
  "efeitos": [ … ]
}
```

(Encurtado: a saída de verdade tem cada número numa linha, e mais alguns, como o volume.)

- `wav.songSec` é a música, e `wav.tailSec` é a cauda da sala no fim;
- `wav.tempo`, `wav.meter` e `wav.barSec` (quanto dura um compasso, em segundos);
- `wav.sections`: cada seção do `arrange`, com o primeiro compasso (`bar`) e o segundo em que começa (`sec`), e o andamento dela (`tempo`), quando ela tem `tempo=`;
- `loop`, quando o `arrange` tem `loop=`, e `efeitos`, os arquivos de cada efeito.

Aqui, o `b` começa no segundo 15: é ali que o plano do filme pode cortar.

O passo seguinte é o `audio` do Weasel aceitar o `.ferret` direto, chamando o Ferret sozinho. É um plano do Weasel, que ainda espera para ser feito.

## Em resumo

| linha ou comando | o que faz |
|---|---|
| `arrange intro a b a` | a ordem das seções; uma seção pode voltar |
| `arrange intro a b loop=a` | o loop volta para a primeira vez do `a`; grava `musica.wav` e `musica_loop.wav` |
| `--no-loop` | não grava o `_loop.wav` |
| `layer perigo : bumbo palma off` | uma camada que o jogo liga e desliga; `off` começa calada |
| `-o godot/musica.tres` | a música do Godot 4: um trecho por seção, em fila, com as camadas |
| `trecho("b")`, `camada("perigo", true, 1.0)`, `toque("achou")` | o jogo manda na música, pelo `ferret_musica.gd` |
| `--godot-check`, `--ouvir`, `--godot caminho` | o Godot abre a música, toca e o Ferret compara |
| `--ffmpeg caminho`, `-o musica.ogg` | o OGG e o MP3 |
| `sfx moeda square pitch=B5>E6 time=0.14` | um efeito: a onda, a altura, a duração, o filtro e as versões |
| `stinger achou : sino 1 3 5 8 step=1/16` | um toque da música, que o jogo toca por cima |
| `--json` | onde cada seção começa, em segundos (para o filme) |

## Para experimentar

1. No exemplo da fase, troque `arrange intro a b loop=a` por `arrange intro a b a b loop=a`. A música fica mais longa, mas o `_loop.wav` começa no mesmo lugar: a primeira vez do `a`.
2. Na página, ligue a caixa **Repetir o loop** e ouça a emenda no fim do `b`. Depois troque o `chords ponte : iv i V V` por `chords ponte : iv i iv iv`, e ouça como a volta perde a força sem o V.
3. No exemplo da camada, abra o Mixer na página e cale a camada `perigo`. É a música como o jogo começa.
4. Mude a moeda para `sfx moeda sine pitch=B5>E6 time=0.14`, e depois para `triangle`. Compare as ondas.
5. Faça um efeito seu: um tiro (`noise`, curto, com o `cut=` fechando rápido) ou um power-up (`square`, que sobe uma oitava inteira em meio segundo).

**Próximo:** [22. Conferir sem ouvir](22-conferir-sem-ouvir.md).
