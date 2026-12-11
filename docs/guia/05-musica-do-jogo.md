# 5. A música do jogo

No jogo, a música não acaba: ela repete enquanto o jogador está na fase. Este capítulo faz uma música com começo e loop, camadas que entram com o perigo e os efeitos da fase.

## Seções e loop

Uma música de fase costuma ter uma **introdução**, que toca uma vez, e uma parte que **repete**. No `arrange`, o `loop=` diz onde a repetição começa:

```ferret
# Uma fase: a introdução toca uma vez, e o a e o b repetem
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

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jVBBTsMwELz7FSNxJa3SNlWJ5COHPIDeN4lpIxyvZTuBov6GAw_px1DspkjAAVmyVzM7o_Hc4aknPJNXJQidCY7b4fJ5-WAEbghDTxjV-z0UGBTvGk5ZFVQvPJsDguoty4ctXtRJPvaiMz4g0LQBSy1G1jIrElxT98ZATd4n4EjOEmD10LwkxHeGAdRKa9Ec2bUeo3KeUaLDvkJVVdhX1cxZNkFN3DjR2AtLIShnplgEH5SV-XIHboIsBJJ7iQIZMqyRx3eBM9ZxKrC9IUXcyLBCFvfOcfo-C-FVEzo2qTXU5LxcIeWSMbPAXESZcBxZtzcdJc3mPxrM3ZVwzAH5ciMw11eCnMVgkS93N_f6h3ts6g-f3W-fll_NlbGaTrFLQc6ROajrbwk1NLOVJL4A&nome=guia-05-musica-do-jogo-1)

Com `loop=a`, o Ferret grava dois arquivos:

- `fase.wav`: a música inteira, do começo;
- `fase_loop.wav`: do `a` até o fim, com o eco do fim somado de volta no começo. Posto em loop, ele emenda em si mesmo, sem estalo.

No jogo, toque o `fase.wav` uma vez e emende o `fase_loop.wav` em loop. Na página, a caixa **Repetir o loop** toca assim, para você ouvir a emenda.

Arraste os blocos da linha **arranjo** no estúdio para mudar a ordem; o ⟲ marca onde o loop começa.

## No Godot

Para o Godot 4, há um jeito pronto, que troca de trecho no compasso:

```text
node cli/ferret.js fase.ferret -o godot/fase.tres
```

O Ferret grava um OGG por trecho, em fila, e o `ferret_musica.gd`. No jogo, com o script num `AudioStreamPlayer`:

```text
$Musica.trecho("b")   # vai para o trecho b no próximo compasso
```

O OGG precisa do [ffmpeg](https://ffmpeg.org) instalado. A [referência](referencia.md#a-música-do-jogo-godot) explica a fila, e como conferir no próprio Godot com o `--godot-check`.

## Camadas que entram com o perigo

Uma `layer` junta instrumentos que o jogo liga e desliga aos poucos: a batida que entra quando o inimigo aparece. Com `off`, ela começa calada.

```text
layer perigo : bumbo caixa off
```

No jogo: `$Musica.camada("perigo", true, 1.0)` liga a camada em 1 segundo. Na página, o Mixer tem um botão por camada, para ouvir com ela e sem ela.

## Os efeitos da fase

Os sons curtos (a moeda, o pulo, a explosão) também se escrevem no `.ferret`, com `sfx`:

```ferret
# Os efeitos da fase, sem música
song key=C seed=2
sfx moeda square pitch=B5>E6 time=0.14 variations=4
sfx pulo  square pitch=180>620 time=0.22 duty=0.25
sfx dano  saw pitch=420>110 time=0.28 cut=3200>400
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=VcsxDsIwDEDRvaewxIqQE1LUJRlAzJzBalyIoE2pE6BXY-ViqBUIsf3hvwUcBLjhkKKAJ2hIeAnCLbSvp4SaCondEc482h0Is7e6kOYBbWRPINdMA0MfUn2y29LtN5BCyxZXysCNhkApxE6smU2fLxH-jarQbTR-ldbgcxqnKmfiqZsI3T-_0eiU-v0V1DnZtUZ0BrF4Aw&nome=guia-05-musica-do-jogo-2)

- A palavra depois do nome é a **onda**: `square` é o bip dos jogos antigos, `saw` é áspero, `sine` é limpo, `triangle` é macio e `noise` é o chiado.
- `pitch=B5>E6` vai de uma nota a outra: a moeda sobe.
- `time=` é a duração, em segundos.
- `variations=4` faz quatro versões, um pouco diferentes. O jogo sorteia uma a cada vez, e o ouvido não cansa de ouvir a mesma moeda.

Um **toque** curto da música, que o jogo toca por cima dela (o item achado), é um `stinger`, escrito como uma linha de pattern:

```text
stinger achou : sino 1 3 5 8 step=1/16
```

Cada efeito vira um arquivo ao lado da música (`fase_moeda_1.wav` …). Na página, eles ficam na linha **efeitos** do estúdio: o ▶ toca cada um.

**Próximo:** [6. Conferir e conversar com o Claude](06-conferir-e-conversar.md).
