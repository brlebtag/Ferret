# 22. Conferir sem ouvir

> **Parte 2 · O Ferret, tudo o que ele faz.** Este capítulo usa a mistura do [capítulo 10](10-a-mistura.md) (o volume, a faixa de cada instrumento, quem cobre quem) e o loop do [capítulo 21](21-a-forma-e-o-jogo.md). Ele vem antes do capítulo 23 (*A conversa no arquivo*), que leva a conferência para a conversa com o Claude.

Ouvir é o jeito certo de julgar uma música. Mas ouvir não diz **onde** está o problema. "O compasso 9 está estranho" pode ser uma nota errada, um instrumento que sumiu ou um eco que embolou. E quem escreve a música junto com você, o Claude, não ouve nada.

Por isso o Ferret vira o som em **texto e imagem**. Ele mede a música e diz o que parece errado, com a linha do código e o conserto. Este capítulo mostra os avisos, um por um, a folha de conferência e os comandos que levam de "está estranho" até a linha certa.

Nos comandos, `ferret` é a linha de comando do [capítulo 12](12-comecar.md) (o mesmo que `node cli/ferret.js`, na pasta do Ferret).

## O erro e o aviso

O Ferret fala de dois jeitos:

- **O erro** é uma coisa que ele não entende. Ele para no primeiro, e não toca nada.
- **O aviso** é uma coisa que ele entende, mas que provavelmente não é o que você quis. Ele toca, e mostra o aviso.

Os dois dizem o arquivo, a linha e a coluna, e o que fazer:

```text
floresta.ferret:15:21 erro: "Q7" não é um acorde. Use graus (i, VI, V7, ii°, bVII) ou nomes (Dm, Bb, C7, Fmaj7), com o baixo depois da barra (C/E) e dois num compasso com a vírgula (IV,V)
```

Leia assim: no arquivo `floresta.ferret`, na linha 15, coluna 21. Na página, a linha com aviso fica marcada no código, e um clique na barra de baixo leva ao primeiro.

Há dois tipos de aviso. Os **da escrita** aparecem sempre, até na página enquanto você digita. Os **do som** precisam calcular a música e medir: aparecem com o `--check` e o `--contact`, e na página depois que a música fica pronta.

## Os avisos da escrita, um por um

### Um compasso com passos demais

```text
o compasso 1 de tema/piano tem 9 passos de 1/8, e o 4/4 pede 8. Tire ou junte notas.
```

<!-- aviso: tem 9 passos de 1/8, e o 4/4 pede 8 -->
```ferret
# Um compasso com um passo a mais: 9 colcheias onde cabem 8
song tempo=96 key=C
inst piano piano
chords c : I V
pattern tema step=1/8
  piano : 1 2 3 4 5 4 3 2 1 | 2 - 5 - 7, - - .
section a bars=2 chords=c
  play tema
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=LY2xTgMxEER7f8WTaDnQXRJITnJFlQ-AfuNYiUXstbxOEYmPR8fRjGaK9-aJz0zQXMVMl8I9sw4hS7KZA0Fv4RqTGFrOkSCnmNk703Khx1zVH974jg__4VKxTk1SdE0XrtrORmDmyJer0ntsZcEE67H68XXv-EdmRiY2bNmxZcPEyA8TAzsG3p8ZGHhxFkNPWhBO0sxPrCc-LKKbPP7sTlqTcomI-wU&nome=guia-22-conferir-sem-ouvir-1)


O <code>&#124;</code> separa os compassos, e o Ferret conta os passos de cada um. Aqui o primeiro tem nove colcheias; no 4/4, cabem oito.

Esse exemplo dá **dois** avisos. O segundo é "o pattern tema tem 3 compassos e a seção a só 2": o passo a mais empurrou tudo, e o tema passou do fim. Quando vierem vários avisos, conserte o primeiro e confira de novo: muitas vezes os outros somem junto.

Sem o <code>&#124;</code>, o Ferret só sabe que o pattern inteiro não fecha o compasso: "tema/piano tem 3 passos de 1/4: não fecha o compasso (4 por compasso)". Numa seção com outro compasso (o 7/8 do capítulo 19), ele diz o dela: "7 por compasso no 7/8".

### Um `-` no começo

<!-- aviso: não segura nada -->
```ferret
# Um - no começo da linha: não há nota antes para segurar
song tempo=96 key=C
inst piano piano
chords c : I V
pattern tema step=1/4
  piano : - 3 5 - | 8 - - -
section a bars=2 chords=c
  play tema
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=LcxNCsIwEMXxfU7xwHUQP9FCVq48gO7HdGiD7UxI4qLgZcSFB-nFpFYevN3vv8Clh4UovPY8fhQ1oQvSUgUZ34p2fEG0EEgKZ0RKhMzNI1EyWaVB4T6qO-5x58GdTJBcEAOJzm98q6nO8KhwxtVEKoWTTIyQC0e3Wm4N_qSCxQY7WDxxgJ1mMvsSVEC4Ucpujbno_KQ6Gn4pQymRNAwyXw&nome=guia-22-conferir-sem-ouvir-2)


O `-` segura a nota de antes por mais um passo. No começo da linha, não há nota antes. O aviso diz: "Use . para esperar". Troque por `.`, a pausa.

### Uma opção que não existe

<!-- aviso: a opção brilho= não existe aqui -->
```ferret
# brilho= no lugar de uma opção que existe: o Ferret ignora e diz quais valem
song tempo=96 key=C
inst baixo bass brilho=0.5
chords c : I vi IV V
section a bars=4 chords=c
  baixo : root 1/4
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=Nc09CsJAEIbhfk_xgb0_EAUDWwlCLpB-kgxxMNkxMxtRr2PhQbyYhdq_PO8Cjclw0oikGOaeDB1jHgl6eb_eT8U0M_gmnrmE4shmnCF9UiMwOnlgmkkcVxp4DK6pR-bxonG_w5nv8RAkeUZDclM05P4_rpfb0J7UOkeLEhWugqpGHZzbLJpAaMg8FvhWsQ34MSVMNWOzKgKZUeoZFD4&nome=guia-22-conferir-sem-ouvir-3)


```text
a opção brilho= não existe aqui; ela é ignorada. Era cut=? Use: vol, pan, reverb, dyn, art, midi, voice, lfo, chop, sound, cut, res, env, attack, release, sub, drive, echo, …
```

O aviso sugere a opção de nome parecido: uma letra trocada (`relase=` é o `release=`) ou a palavra em português (`brilho=`: no baixo, o brilho é o `cut=`, o filtro; num `synth`, seria o `bright=`). Depois, traz a lista das opções que valem **ali**, para aquele timbre. Numa linha de seção, vale o mesmo: uma opção que não é do gerador nem do timbre daquele instrumento dá aviso. É o jeito mais comum de um erro de digitação passar calado em outras linguagens; no Ferret, ele não passa.

### O que foi escrito e não toca

<!-- aviso: a seção ponte não está no arrange -->
```ferret
# Uma seção escrita e esquecida: a ponte não está no arrange
song tempo=96 key=C
inst piano piano
chords c : I vi IV V
section a bars=4 chords=c
  piano : chord 1/4
section ponte bars=4 chords=c
  piano : arp up 1/8
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=dY4xCsJAEEX7PcUHDxACQTSQyioHMP24GeIimVl3NoLHEQsPkotZbLCz-cXnPXg7nGeC8fpZ3wo2n0ImMNjuC_swUgtCVMkMKUReXxAFpUQysTOVCZnnqN1xjxs_u5MLYhkxkGhZ56-aRoNHix6PgH7A4Ix9DiogXChZ16BQnXfY5LZcqKvmR5eW_waliCWirg5uSwS5Lw&nome=guia-22-conferir-sem-ouvir-4)


Tudo o que tem nome e não toca dá aviso: um instrumento que nenhuma seção usa ("o instrumento sino não toca em nenhuma seção"), um pattern que nenhuma seção chama, uma lista de acordes que nenhuma seção usa, uma seção fora do `arrange`, um grupo sem linha. O conserto é usar ou apagar.

### Um pattern mais comprido que a seção

<!-- aviso: o fim dele não toca -->
```ferret
# Um tema de quatro compassos numa seção de dois: a resposta nunca toca
song tempo=96 key=C
inst piano piano
chords c : I V
pattern tema step=1/4
  piano : 3 - 2 1 | 2 - - - | 3 - 4 5 | 1 - - -
section a bars=2 chords=c
  play tema
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=LY5BasNADEX3c4oPXZtiNynEMKuucoB0r4xFYlpLk5G8CPg2WeQgvliwHQRaPP5_0gdOA5wHQse4jeRFkXTIZKYGGQeC8fycH7oEOu2tBaGwZTUnyCiJ4JoomMplMWWNh2_88T3-hF7MkXsS3XZIVy2dIaHFEb8hkzsX2R4w5xzrz13Au9LiCxUa1JjQoFpnWtkOe0yoNxaMk_cqIJypWGywXYlpMf3TfdUHKoXkwqDwAg&nome=guia-22-conferir-sem-ouvir-5)


O pattern se repete até encher a seção, mas não passa dela. Aqui o tema tem quatro compassos, e a seção, dois: os dois últimos nunca tocam. Mude o `bars=` da seção para 4, ou divida o tema em dois patterns.

### Uma nota fora da faixa do instrumento

<!-- aviso: fora da faixa boa dele -->
```ferret
# O baixo na oitava 5: alto demais para um baixo
song tempo=96 key=C
inst baixo bass
chords c : I vi IV V
section a bars=4 chords=c
  baixo : root 1/4 oct=5
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=LcyxCsJAEEXRfr7igR8gQiIY2MoqlV36l80SF81O2BmD_r1F0p97T3hgZP4qCqHZuRFtB75dMaWF2bCyEp9lZ2JaZnhaVg23K17pF-6Si_lxGWkm8al1MkR06LFl9AMGsRQ9awExslposKsQBUfboao6LucGGj20wlpZ5gTKHw&nome=guia-22-conferir-sem-ouvir-6)


```text
o instrumento baixo (bass) toca C5 no compasso 1, fora da faixa boa dele (C1 a C4). Desça com oct= menor.
```

Cada timbre tem uma **faixa boa**, onde ele soa como deve. Um baixo no dó 5 vira um apito; um sino no dó 3, um ronco. Os instrumentos da orquestra dizem o limite de verdade: "as trompas não sobem acima de F5".

### Uma nota fora do tom, num tempo forte

<!-- aviso: num tempo forte, e ela não é do tom -->
```ferret
# Um # que escapou: o 1# é C#, que não é do tom de dó nem do acorde de lá menor
song tempo=96 key=C
inst piano piano
chords c : I vi IV V
pattern tema step=1/4
  piano : 3 - 2 1 | 1# - - - | 6 5 4 3 | 2 - - -
section a bars=4 chords=c
  play tema
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=LY5BasNADEX3c4oH3jaUJG6gBq-yygGavToWqWk8cmcmhYAvU7rqukfwxcrYRfBBT_z_VfEyUPFxUzR5Ge3WYGwr5h-O1cNyCPO3lb0zsg10Sjf_EnQoRLzFQpTr_MWgwaJLFi5kHUZrnw-86709uj6kzNhLsFWdf7PYJTwNJz57TmfObpScNYZiFlLWsd0-1o5_Y8OeDTu2TOXFzTITB56o2TOxW5lL6nNvAeFVYmpr1rLWl6ir3Jd8JzFKuCji_gA&nome=guia-22-conferir-sem-ouvir-7)


<!-- figura: roll titulo="O C# do compasso 2: fora do tom e do acorde, no começo do compasso" largura=620 -->
![O tema no piano roll: o dó sustenido do compasso 2 fica numa tecla preta, longo, no tempo forte](img/22-fora-do-tom.svg)

```text
o instrumento piano toca C#4 no compasso 2, num tempo forte, e ela não é do tom (C) nem do acorde (Am). Se foi sem querer, confira o grau: o # e o b sobem e descem meio tom.
```

O aviso é cuidadoso: só conta a nota **longa** (uma semínima ou mais), **num tempo forte** (o começo do compasso, ou o meio dele no 4/4), que não é **nem do tom nem do acorde**. Uma nota de passagem curta, fora do tempo forte, é música, e não conta. Quase sempre o aviso pega um `#` ou um `b` que escapou. Se a nota é de propósito (uma tensão, um acorde emprestado), deixe: o aviso só pergunta.

### O timbre que salta na volta do loop

<!-- aviso: salta na volta -->
```ferret
# O baixo abafado no a e aberto no b: na volta do loop, ele salta de 3000 para 400
song tempo=96 key=C
inst baixo bass
chords c : I vi IV V
section a bars=4 chords=c
  baixo : root 1/4 cut=400
section b bars=4 chords=c
  baixo : root 1/4 cut=3000
arrange a b loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jY_BCsIwEETv-YoBr4IRi2AhJ0-evPU-SddarNmSxKJ_L639AI87zOPNbnCFZ_9W0PPGVhEVhIBeUlkuXyMSkw6FaBWD6riFDILMJRIcrLUYmYjKWpM1dijyHNWdjnjIx51NH3NZPZ45m3DX1GYE1Lhg6nFp0JgsofQaQXim7Cr8Wi4YrGyNpFqw31UIr-IW2wr5f6F5rGFKjJ3MquUhR_MF&nome=guia-22-conferir-sem-ouvir-8)


```text
com o loop, baixo salta na volta: no fim da música e no começo do loop, o timbre é outro (cut 3000 → 400). Se não é de propósito, termine a última seção no valor do começo do loop (cut=400), ou escreva o mesmo valor nas seções do loop
```

No fim do `b`, o filtro do baixo está aberto (3000); no começo do `a`, fechado (400). Na volta, ele muda de uma vez. O conserto do aviso é escrito: `cut=3000>400` no `b` fecha o filtro aos poucos e chega no `a` no mesmo valor.

### Os outros avisos da escrita

Estes são mais raros. Cada um diz o conserto na própria mensagem:

| o que aconteceu | o aviso começa assim | o conserto |
|---|---|---|
| um acorde que não cabe nas faixas de um grupo | "no compasso 3, o acorde … não cabe nas faixas do grupo" | um instrumento mais agudo ou mais grave no grupo |
| um `oct=` numa linha de grupo | "o grupo cordas reparte o acorde pela faixa de cada instrumento: o oct= fica de fora" | troque o `midi=` de um deles |
| uma versão fora do `choose`, ou um `choose` sem `play` | "o pattern tema:c não toca", "a escolha p não toca" | o [capítulo 23](23-a-conversa-no-arquivo.md) |
| uma nota ou um pedido além do fim da música | "a nota fala do compasso 5, e a música tem 2" | mude os compassos ou apague a linha |
| um sopro solista que não respira | "o instrumento tuba (tuba) toca 16 s sem respirar … e a tuba segura uns 8 s" | `gate=0.9`, uma pausa, ou `players=2` |
| um jeito de tocar que o instrumento não tem | "o pizz é das cordas: flauta (flute) não belisca" | tire o `art=` |
| o balanço que não fecha a volta do loop | "o balanço do vol= de baixo não fecha a volta" | um tempo de volta que caiba no loop (`@1/4`) |
| um balanço com os dois valores iguais | "cut=400~400@1/8: os dois valores são iguais" | dois valores diferentes (`cut=400~1600@1/8`) |
| um `lfo=` que não balança nada | "lfo=tri: bumbo não balança nada" | escreva o balanço numa opção, ou apague |
| um `chop=` que não cai nas batidas | "chop=x.x.x: são 5 passos num compasso de 4/4" | 4, 8 ou 16 letras no 4/4 |
| o eco que embola | "o eco de harpa embola: cada nota volta 5 vezes" | `echo.feedback=` menor, `echo.mix=` menor, ou um eco mais curto |
| um `duck=` de quem não toca | "duck=bumbo: bumbo não toca nenhuma nota" | ponha o bumbo para tocar, ou tire o `duck=` |
| `echo.mix=` sem `echo=`, `duck.amount=` sem `duck=` | "echo.mix= sem echo=", "duck.amount= sem duck=" | escreva o `echo=` ou o `duck=` |
| uma música com mais de 30 minutos | "a música tem 2 h 14 min (2.004 compassos). Confira o bars=" | quase sempre um `bars=` com zeros a mais |

Acima de 6 h 12 min, é erro, antes de calcular qualquer nota: o WAV não guarda mais que isso.

## Os avisos do som

Estes precisam do som pronto: o Ferret calcula a música, mede cada instrumento **sozinho** e compara com a música inteira.

### O instrumento que mal se ouve, e o que some

<!-- aviso: some: entre -->
```ferret
# O sino baixo demais e na mesma altura do piano: ele mal se ouve, e o piano cobre
song tempo=96 key=C
inst piano piano
inst sino  bell vol=-26
chords c : I vi IV V
section a bars=4 chords=c
  piano : chord 1/4 oct=4
  sino  : arp up 1/8 oct=4
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=LY2xasMwFEV3fcWBri0hxYTWoKlTpmzZn-VHKirrGUk27d8XYi13uOdy7gs3aszGJPHXmHWRWFGysGhdBEltK8JsrFGyjWhSFklUxbZdX1E6I9hU1FXLD5ouq_nPCz_6579czLX10TOP4nnMpCmxW_Jv7xcXvq3MlcDIlT1yvXN3VUOLlhEmKdUPHCsfHF06HhXn04CF5gdHt49IWdlWzqePjqQUyQ9F3D8&nome=guia-22-conferir-sem-ouvir-9)


<!-- figura: roll titulo="O sino (rosa) dentro do piano (azul): mesma altura, e muito mais fraco" largura=620 -->
![O piano e o sino no piano roll: as notas do sino caem no meio dos acordes do piano](img/22-some.svg)

```text
o instrumento sino mal se ouve: -43 LUFS sozinho, 27 abaixo da música. Suba o vol= dele (ex.: vol=-17, uns 18 abaixo da música) ou tire o instrumento.
nos compassos 2 a 4, o instrumento sino some: entre 350 e 710 Hz, onde ele soa mais, piano fica 26 dB acima dele. Mude a oitava de um deles (oct=) ou baixe o vol= de piano uns 14 dB (vol=-14).
```

Na folha de conferência, os dois aparecem na legenda (o sino com o volume dele sozinho, bem abaixo do piano) e, embaixo, por extenso:

<!-- figura: folha partes="legenda,avisos" largura=860 -->
![A legenda e os avisos da folha do sino: o piano em -16 LUFS, o sino em -43, e os dois avisos em vermelho](img/22-folha-avisos.svg)

São dois avisos diferentes:

- **Mal se ouve:** sozinho, o instrumento fica mais de 25 LU abaixo da música inteira. Ele está lá, mas ninguém percebe. O aviso já sugere um `vol=`.
- **Some (os instrumentos que brigam):** na faixa de frequência em que ele soa mais, os outros somados ficam mais de 15 dB acima dele, por dois compassos seguidos ou mais. O aviso diz os compassos, a faixa e quem cobre. **A melodia conta com menos:** com `role=lead` no `inst`, os outros 9 dB acima, num compasso só, já dão o aviso "a melodia, sino, perde a frente". Ela ainda se ouve, mas deixou de ir na frente. Quando a força é escrita (`dyn=`), ele diz a de cada um: a flauta `pp` debaixo das trompas `ff`.

Os dois consertos do capítulo 10 servem: **mudar de altura** (`oct=5` no sino, e ele sai de dentro do piano) ou **mudar o volume** (`vol=-12` no sino, ou o piano mais baixo). Com `oct=5` e `vol=-12`, os dois avisos somem.

### O limitador apertando

<!-- aviso: o limitador apertou -->
```ferret
# Uma batida forte sozinha no compasso 3: ela passa muito do resto
song tempo=96 key=C
inst pad   pad vol=-12
inst bumbo kick
pattern batida step=1/4
  bumbo : . . . . | . . . . | X . . . | . . . .
chords c : I vi IV V
section a bars=4 chords=c
  pad : chord hold
  play batida
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=XY_BagMxDETv_oqBntuSNBS64FNP-YCEXLW2mjW7toylBFL68WGzWyhFIEaPgRk94ZAJPVmKhC9pxlD5TmUgFEGQXElV8NaBJ8J8EPIlmSAKGquJUylnGOcq_uMdI9_8p0tFDZUi8NhXmfzzZrvg_pJ7wZjC6CqZcSu_-Wpc_eZ157CaOrys8_NHnf4zFwZpURHQYY9rwv6Io1MOlqRgfq-p32Fx-eCWUt0CMMgUZzTRbS3iqDUqZwa5Ow&nome=guia-22-conferir-sem-ouvir-10)


```text
o limitador apertou 5,4 dB no compasso 3 (5,0 s), e quem mais pesa ali é o instrumento bumbo. Baixe o vol= dele uns 6 dB (vol=-6) para as batidas não ficarem achatadas.
```

O Ferret leva toda música ao mesmo volume (o `target=` do `song`, −16 LUFS) e não deixa o pico passar de −1 dBFS. Quem segura o pico é o **limitador**. Se ele aperta pouco, ninguém ouve. Se aperta mais de 3 dB, a batida fica achatada, sem a pancada. O aviso diz o compasso e quem pesa ali.

### O estalo na emenda do loop

```text
o loop pode estalar na emenda: salto de … contra … dos saltos em volta. Um som do fim não termina a tempo (use release= menor) ou o começo ataca forte demais.
```

O Ferret compara o salto do som na emenda do `_loop.wav` com os saltos em volta. Se o da emenda é muito maior, pode estalar. É raro, porque a cauda já volta para o começo (o capítulo 21 explica); quando aparece, é um som longo no fim, ou um ataque forte logo na primeira nota.

## A folha de conferência: `--contact`

```text
ferret floresta.ferret --contact
```

O `--contact` grava `floresta.png`, a **folha de conferência**: a música inteira numa imagem só. Com `--contact olhar.png`, você escolhe o nome. Ele mostra também os avisos, como o `--check`.

![A folha de conferência da floresta: as seções, as notas, a bateria, o espectrograma, o volume e a legenda](../folha.png)

De cima para baixo:

1. **O cabeçalho:** o nome, o andamento, o tom, o compasso, quantos compassos, a duração e a cauda; na segunda linha, o volume e a meta, o pico, o limitador, o `seed=` e o loop.
2. **As seções** (`intro`, `a`, `b`), cada uma numa cor, e **os compassos**, com o acorde de cada um. Um traço vermelho embaixo dos números marca os compassos que têm aviso.
3. **As notas** (o piano roll): cada instrumento na cor dele, do grave ao agudo. Quanto mais forte a nota, mais viva a cor. O tracejado verde marca **o começo do loop**, e o branco, **o fim da música**; depois dele é a cauda.
4. **A bateria:** uma linha por peça, um traço por batida. A altura do traço é a força.
5. **As faixas do timbre que muda**, quando há: uma faixa para cada opção que muda numa seção (`cut=400>4000`) ou que balança (`cut=300~2400@1/8`, com a onda desenhada), com o valor ao longo da música; forte onde a seção escreve, cinza onde vale o do `inst`. Um instrumento com `duck=` ganha uma faixa com o volume dele descendo a cada batida (de 0 a −24 dB); um com `chop=`, uma faixa com o volume abrindo (em cima) e fechando (embaixo).
6. **O espectrograma:** onde está a energia do som. O grave embaixo, o agudo em cima; o forte em amarelo. As batidas aparecem como riscos verticais.
7. **A curva de volume** (em LUFS), com a meta tracejada. Um buraco é um trecho que esvazia; um pico, um trecho que estoura.
8. **A legenda:** cada instrumento com o timbre, o volume dele sozinho e a faixa em que ele soa (`baixo (bass) -23 LUFS 35-200 Hz`).
9. **Os avisos**, por extenso, em vermelho, quando há.

### O que procurar na folha

- **As notas onde deviam estar:** a melodia por cima, o baixo embaixo, cada um na sua faixa, sem se encostar (o capítulo 18 mostra isso com três geradores).
- **O grave sem um bloco amarelo** no espectrograma. O amarelo embaixo, riscado pelas batidas, é o baixo e o bumbo; um bloco amarelo cheio no grave quer dizer grave demais, embolado.
- **O volume sem buracos:** a curva perto da meta. Uma intro mais calma fica abaixo dela (na floresta, a intro só tem a caixinha e o pad), mas não deve sumir.
- **A legenda:** um instrumento muitos LUFS abaixo dos outros some. Na folha de um sino com `vol=-26`, a legenda mostra `sino (bell) -44 LUFS`, contra -19 do baixo, e os dois avisos aparecem embaixo, em vermelho.

### Só uns compassos: `--bars`

Numa música longa, cada compasso fica estreito, e o acorde some do rótulo. Para olhar um trecho de perto, `--bars` desenha só aqueles compassos, na largura inteira:

```text
ferret floresta.ferret --contact trecho.png --bars 9..12
```

É a mesma folha, cortada nos compassos 9 a 12: as notas, a bateria, o espectrograma e o volume só ali (o cabeçalho diz "só os compassos 9 a 12"). Um compasso só também vale: `--bars 9`. O `--at 9` dá o trecho em texto, e o `--bars`, em imagem.

Na página, a aba **Folha** mostra a mesma imagem, e ela muda a cada mudança no código. Clicar num compasso toca dali em diante. Os botões **−** e **+** (ou Ctrl+roda do mouse em cima da folha) mudam o zoom, e a folha mais larga rola para o lado, seguindo a música enquanto ela toca.

## Os comandos de conferir

Seis comandos viram o som em texto e imagem. **Nenhum grava o WAV**, e eles podem ir juntos: `ferret musica.ferret --check --contact`.

### `--check`: os avisos

```text
$ ferret fase.ferret --check
fase.ferret: nenhum aviso. 25,0 s, -16,0 LUFS, pico -1,3 dBFS; 1 efeito (4 versões) e 1 toque (conferido em 2,4 s)
```

Lê, calcula o som, mostra os avisos da escrita e os do som, e diz a duração, o volume e o pico. É o primeiro comando a rodar depois de mudar qualquer coisa. "nenhum aviso" é o que você quer; cada aviso que sobrar, entenda.

### `--info`: a música em números

```text
$ ferret fase.ferret --info
fase.ferret: 96 bpm, Em, 4/4, seed 1, 10 compassos
duração: 25,0 s de música + 4,7 s de cauda
volume: -16,0 LUFS (meta -16), pico -1,3 dBFS, o limitador apertou 0,0 dB
loop: do compasso 3 (seção a) ao fim, 20,0 s, sem estalo na emenda
a conta: 1,9 s, pico de memória 189 MB

seções, na ordem do arrange
  compassos   seção   acordes     volume
  1 a 2       intro   Em C        -24,7 LUFS
  3 a 6       a       Em C G D    -15,3 LUFS
  7 a 10      b       Am Em B B   -15,3 LUFS

instrumentos
  nome     tipo    linha   notas        do grave ao agudo   sozinho    onde soa
  tapete   pad     3       18           A3 a G4             -25 LUFS   250 a 1.000 Hz (mais forte perto de 390)
  baixo    bass    4       48           A1 a G2             -20 LUFS   35 a 200 Hz (mais forte perto de 70)
  harpa    pluck   5       64           C4 a B5             -20 LUFS   490 a 2.100 Hz (mais forte perto de 620)
  …
```

A duração, o volume, o loop; cada seção com os compassos, os acordes e o volume; cada instrumento com a linha, quantas notas, da mais grave à mais aguda, o volume sozinho e **onde ele soa**, em Hz. Dois instrumentos com o "onde soa" em cima um do outro são candidatos a brigar.

A linha **a conta** diz quanto tempo e quanta memória o cálculo gastou. Uma trilha de jogo (de 1 a 5 minutos) cabe com folga. Conferir gasta mais memória que gravar, porque mede cada instrumento sozinho; numa música longa, o Ferret passa a conta duas vezes para caber (a referência tem os números, em "Quanto cabe"). A página não diz a memória, porque o navegador não conta a memória de verdade.

### `--at`: um compasso, ou um instante

```text
$ ferret fase.ferret --at 8
compasso 8 de 10 · seção b · acorde Em · de 0:17,5 a 0:20,0
volume ali: -14,9 LUFS; cada um sozinho: baixo -19, harpa -21, bumbo -21, sino -23, palma -27

as linhas que tocam aqui:
  linha 12: sino : 5 - - 3 1 - - . | 3 - - 5 6 - - . | 5 - 3 - 2 - 1 - | 2 - - - - - - .   (pattern tema, tocado pela linha 27)
    3 notas: G5 B5 C6
  linha 25: baixo  : root 1/8
    8 notas: E2 E2 E2 E2 E2 E2 E2 E2
  linha 26: harpa  : arp updown 1/8
    8 notas: E4 G4 B4 E5 B4 G4 E4 G4
  …
```

É o comando de quando você aponta um compasso. `--at 8` (ou `--at bar=8`) mostra a seção, o acorde, o volume ali e o de cada instrumento, e **as linhas do arquivo que tocam nele**, com as notas. Uma nota de pattern diz também quem tocou o pattern ("tocado pela linha 27").

- Quando uma seção muda o timbre ali (`cut=400>4000`), ele diz de quanto a quanto a opção vai naquele compasso; quando ela balança (`cut=300~2400@1/8`), quantas voltas dá. O balanço escrito no `inst` vem numa lista à parte, "o balanço escrito no inst".
- **Um instante:** `--at 0:12` (ou `--at 12s`) mostra o compasso desse instante e, em cima, **o que soa naquele momento**: `em 0:12,0 (tempo 4 do compasso) soam: tapete B3+D4+G4, palma x, baixo G2, harpa D5`.

### `--diff`: o que mudou

Antes de mudar, guarde uma cópia (`antes.ferret`). Depois, compare:

```text
$ ferret depois.ferret --diff antes.ferret
depois.ferret comparado com antes.ferret

as notas: 64 trocadas
  compasso 1, sino (linha 12): 8 trocadas (A4 → A5, C5 → C6, E5 → E6, A5 → A6, …)
  …

o som: volume -16,0 → -16,0 LUFS, pico -4,9 → -4,6 dBFS, limitador 0,0 → 0,0 dB, 19,2 → 19,2 s
o ganho final mudou -0,1 dB (a música é levada à meta: quando um instrumento sobe, os outros descem junto)
os instrumentos, sem contar o ganho final:
  sino: +13,6 dB nele (sozinho, -43,9 → -30,4 LUFS); onde soa: perto de 410 → 830 Hz
nenhum compasso mudou de volume em 1 LU ou mais
```

Aqui o sino subiu uma oitava e ganhou volume. O `--diff` diz:

- **as notas:** a mais, a menos, trocadas, com outra duração, por compasso e instrumento, com a linha;
- **o timbre** que as seções mudam (`compasso 13, baixo cut=: 500>2500 → 500>3000`);
- **o som:** o volume final, o de cada instrumento (sem contar o ganho final, que sobe e desce todo mundo junto), onde cada um soa, e os compassos que mudaram de volume.

Quando nada mudou, ele diz `as notas: as mesmas` e `o som: igual, amostra por amostra`. É a prova de que uma arrumação no código (um comentário, uma linha mudada de lugar) não mexeu no som.

**`--diff HEAD`** compara com a última versão gravada no git, sem precisar de cópia. Também vale `--diff HEAD~1` ou um commit (`--diff 9ab3530`). E o que estava travado com `lock` e mudou vem primeiro, num bloco de atenção. O [capítulo 23](23-a-conversa-no-arquivo.md) mostra os dois.

### `--notes`: a conversa

O `--notes` mostra as notas, os pedidos e as escolhas do arquivo, com o que toca em cada trecho. Ele é o assunto do [capítulo 23](23-a-conversa-no-arquivo.md).

### `--json`: os números para um programa

Junto com `--check`, `--info`, `--at`, `--diff` ou `--notes`, o `--json` dá a resposta num objeto JSON só:

```text
$ ferret tema.ferret --check --json
{
  "file": "tema.ferret",
  "warnings": [
    { "file": "tema.ferret", "line": 4, "col": 11, "text": "o - no começo de tema/piano não segura nada (não tem nota antes). Use . para esperar." }
  ],
  "check": { "songSec": 5, "tailSec": 4.7, "lufs": -16, "peak": -4.91, "limiterDb": 0, "loop": null }
}
```

(Encurtado: a saída de verdade tem cada número numa linha.) Os números saem com ponto e até duas casas. Os avisos vêm em `warnings`, e cada comando pedido ganha o seu: `check`, `info` (com a conta em `calc`), `at`, `diff`, `notes`. Um erro no código também sai em JSON, em `error`, com a linha e a coluna. Ao gravar, ele diz o que gravou (o capítulo 21 usa isso para o filme).

## O resto da linha de comando

| comando | o que faz |
|---|---|
| `-q` | quieto: só os erros e os avisos |
| `-e "song tempo=90;inst s bell;…"` | o código direto, com `;` no lugar de cada quebra de linha |
| `ferret - < musica.ferret` | lê o código da entrada padrão |
| `--version` | a versão (`0.36.0`) |
| `-h`, `--help` | a ajuda, com todos os comandos |

O Ferret não ignora nada calado:

- **Um arquivo por vez.** Dois no mesmo comando dão erro.
- **O `-o` vale só para gravar.** Numa conferência, ele fica de fora, com um aviso: "o -o x.wav ficou de fora: ele vale só para gravar o som, e a conferência não grava som". O `--stems` também.
- **Uma opção repetida** (`--at 2 --at 3`) vale a última, com um aviso.
- **Um arquivo só de efeitos** aceita o `--check`; as conferências da música dão erro, dizendo que ele não tem música.
- **A saída** do programa é 0 quando deu certo, 1 com erro no código e 2 com erro no comando. Um script sabe se a música passou.

## Do "está estranho" à linha do código

Juntos, os comandos fazem um caminho:

1. **`--check`:** nenhum aviso, ou cada aviso entendido.
2. **`--contact`, e olhe a folha:** as notas no lugar, o grave sem bloco amarelo, o volume sem buracos, a melodia por cima.
3. **Quem ouviu aponta um compasso** ("o 8 está confuso"): **`--at 8`** dá as linhas que tocam ali.
4. **Mude uma coisa só**, e confira com **`--diff antes.ferret`** que só ela mudou.
5. **Ouça.** O que nenhum comando resolve é gosto: se a música combina com a cena. Isso é quem ouve quem diz.

## Em resumo

| comando | o que diz |
|---|---|
| `--check` | os avisos da escrita e os do som; a duração, o volume e o pico |
| `--contact` (`--contact x.png`) | a folha: as seções, as notas, a bateria, o timbre que muda, o espectrograma, o volume, a legenda e os avisos; com `--bars 9..12`, só aqueles compassos |
| `--info` | as seções, cada instrumento com as notas, o volume sozinho e onde soa; a conta |
| `--at 9`, `--at bar=9`, `--at 0:42`, `--at 42s` | as linhas que tocam num compasso, e o que soa num instante |
| `--diff antes.ferret`, `--diff HEAD` | o que mudou, nas notas e no som |
| `--notes` | a conversa (capítulo 23) |
| `--json` | tudo isso num objeto JSON |
| `-q`, `-e`, `-`, `--version`, `-h` | quieto, o código direto, a entrada padrão, a versão, a ajuda |

## Para experimentar

1. No exemplo do sino que some, troque `oct=4` por `oct=5` na linha do sino, e depois `vol=-26` por `vol=-12`. Rode o `--check` a cada mudança e veja os avisos sumirem um por um.
2. No exemplo do baixo que salta na volta, troque o `cut=3000` do `b` por `cut=3000>400`. O aviso some, e o filtro fecha aos poucos até a volta.
3. Pegue uma música sua, guarde uma cópia, mude um `vel=` e rode o `--diff`. Depois, mude só um comentário e rode de novo: "igual, amostra por amostra".
4. Rode `--at 0:05` numa música sua e confira, de ouvido, se o que ele diz que soa naquele instante é o que você ouve.

**Próximo:** [23. A conversa no arquivo](23-a-conversa-no-arquivo.md).
