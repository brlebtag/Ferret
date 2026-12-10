# 8. A orquestra

O Ferret faz sempre música procedural: nada de gravações de instrumentos. Para a orquestra, ele tem dois caminhos:

- **Por fora:** o Ferret compõe, e o MIDI leva a música a um programa de orquestra, como o MuseScore Studio, com cada instrumento no lugar e cada crescendo escrito.
- **Por dentro:** os timbres de cada família calculados no próprio Ferret. As cordas com arco já estão aqui; os sopros e a percussão chegam nas próximas versões.

Este capítulo mostra o que já está pronto: as cordas, o instrumento de verdade de cada trilha, a força do músico, os jeitos de tocar e a orquestração por regra (o acorde repartido entre os instrumentos e a melodia dobrada).

## As cordas

```ferret
# Um coral de cordas que cresce, com a flauta por cima
song tempo=72 key=Dm seed=2 room=3
inst violinos violins
inst celos    cellos
inst flauta   lead    midi=flute art=legato attack=0.05 vol=-4
chords c : i VI III VII
pattern canto step=1/8 oct=5
  flauta : 5 - 4 - 3 - 2 - | 3 - - - 1 - - - | 2 - 3 - 4 - 6 - | 5 - - - - - - -
section a bars=4 chords=c
  celos    : root hold oct=3 dyn=pp>f
  violinos : chord hold oct=4 dyn=pp>mf
  play canto
arrange a
```

- **`inst violinos violins`** é o naipe de violinos: seis músicos, cada um com o seu vibrato, um fio de desafinação, um começo uns milissegundos depois e o seu lugar no estéreo. O plural é o naipe (`violins`, `violas`, `cellos`, `basses`); o singular, o solista (`violin`, `viola`, `cello`, `contrabass`).
- **O nome traz o instrumento inteiro:** o som (a corda com arco e o corpo de madeira do tamanho dele), o lugar no palco (os violinos à esquerda, os celos à direita), a faixa e o instrumento do MIDI.
- **A faixa do instrumento de verdade:** o `--check` confere cada nota. Os celos não descem abaixo do dó 2; se a linha de baixo descer, ele avisa: "os celos não descem abaixo de C2. Suba com oct= maior."
- **`players=`** muda quantos tocam: `inst celos cellos players=2` são dois celos. Menos músicos, menos conta.
- **`root hold`** segura a fundamental o compasso inteiro, como o `chord hold`.

## O instrumento de verdade: `midi=`

A flauta do exemplo ainda não tem um timbre da orquestra: ela toca com o `lead`. O **`midi=flute`** diz que, no MIDI, essa trilha é a flauta, e o `--check` passa a conferir a faixa da flauta. O som do Ferret não muda.

Os nomes são os da orquestra, em inglês, como as outras palavras do Ferret: as cordas (`violin`, `viola`, `cello`, `contrabass`), a harpa (`harp`), as madeiras (`piccolo`, `flute`, `oboe`, `clarinet`, `bassoon`), os metais (`horn`, `trumpet`, `trombone`, `tuba`) e a percussão (`timpani`, `celesta`, `glockenspiel`, `chimes`; e, num instrumento de bateria, `bassdrum`, `cymbals` e `triangle`). A [referência](referencia.md#a-orquestra-a-força-os-jeitos-de-tocar-e-o-midi) tem a faixa de cada um.

## A força do músico: `dyn=`

No primeiro exemplo, os celos crescem do pianíssimo ao forte (`dyn=pp>f`) e os violinos do pianíssimo ao meio-forte. A nota segurada cresce por dentro, como um músico que aperta o arco.

- **Os nomes são os da partitura:** `ppp`, `pp`, `p`, `mp`, `mf`, `f`, `ff`, `fff`. Um número de 0 a 1 também vale (`dyn=0.4`).
- **No `inst`, vale a música inteira; numa linha da seção, só ali.** Com `>`, ela anda ao longo da seção, como o `cut=400>4000` do capítulo 7.
- **O `vol=` é o botão da mistura; o `dyn=` é o músico.** Nas cordas, a força muda o som: o `pp` é escuro, com o chiado do arco que mal encosta; o `ff` brilha. O volume sobe junto, uns 4 dB por degrau. Nos outros timbres, a força muda só o volume (o `mf` é o volume de sempre).
- **O `vel=` continua sendo o acento de cada nota.** A nota soa com os dois juntos.

## Os jeitos de tocar: `art=`

```ferret
# Os jeitos de tocar: picado, beliscado, marcado e tremido
song tempo=96 key=Am seed=3
inst violinos violins
inst violas   violas
inst baixos   basses
chords c : i iv V i
section a bars=4 chords=c
  violinos : chord 1/8 oct=4 art=staccato dyn=mp
  violas   : arp up 1/8 oct=4 art=pizz
  baixos   : root 1/4 oct=2 art=pizz dyn=mf
section b bars=4 chords=c
  violinos : chord 1/4 oct=4 art=marcato dyn=f
  violas   : chord hold oct=3 art=tremolo dyn=p>f
  baixos   : root 1/4 oct=2 dyn=f
arrange a b
```

- **`staccato`** toca metade da nota: curta e solta.
- **`marcato`** acentua: a força da nota sobe um terço, e ela solta um pouco antes.
- **`legato`** liga: cada nota vai até a próxima da mesma linha começar. As pausas escritas ficam. A flauta do primeiro exemplo canta assim.
- **`pizz`** é a corda beliscada pelo dedo, no corpo do instrumento; **`tremolo`**, o arco indo e voltando depressa, cada músico no seu ritmo (as violas da seção `b`); **`mute`**, a surdina: o som mais escuro e mais baixo. Nas cordas, os três mudam o som; nos outros timbres, valem só no MIDI (as violas saem como violas tocando pizzicato).
- **Nas cordas, o `legato` não tem arco novo:** a nota ligada entra rápida, com o vibrato já andando.

O jeito vale o instrumento inteiro (no `inst`) ou a seção inteira (numa linha dela).

## O grupo: o acorde repartido

Numa orquestra, o acorde não vai inteiro para um instrumento: cada um toca uma nota dele, na sua faixa. O `group` faz isso por regra:

```ferret
# As cordas repartem o acorde, e a melodia passa dos violinos para a flauta
song tempo=76 key=Dm seed=5 room=2.6
inst violinos violins
inst violas   violas
inst celos    cellos
inst baixos   basses
inst flauta   lead    midi=flute art=legato vol=-10

group cordas : violinos violas celos baixos

chords c : i VI III VII
pattern tema step=1/4
  violinos : 5 - 6 5 | 3 - - . | 1 2 3 4 | 5 - - .

section a bars=4 chords=c
  cordas : chord hold dyn=pp>mf
  play tema
section b bars=4 chords=c
  cordas : chord hold dyn=mf
  play tema with=flauta up=7
arrange a b
```

- **`group cordas : violinos violas celos baixos`** junta os instrumentos. Numa seção, **`cordas : chord hold`** dá a cada um a sua nota do acorde. A ordem no grupo não importa: o Ferret põe do grave para o agudo pela faixa de cada um (a do instrumento de verdade).
- **As regras são as dos livros de orquestração:** o mais grave pega a fundamental; os outros pegam a terça, a sétima (quando o acorde tem) e a quinta; quando há mais instrumentos que notas, dobram a fundamental e a quinta, e a terça não dobra; quando faltam, sai a quinta. Embaixo, as notas ficam abertas (o grave embola); em cima, mais juntas. E cada voz anda o menos possível de um acorde para o outro, também de uma seção para a outra.
- **Os geradores de um grupo são os do `chord`:** `chord hold`, `chord 1/4`, `chord x . . x`. O `oct=` fica de fora, porque cada um já está na sua faixa. As opções do timbre (`dyn=pp>mf`, `art=`, `vol=`) valem para todos, e uma linha só do timbre também (`cordas : dyn=f>p`).
- **O grupo vale numa camada do jogo:** `layer cordas_juntas : cordas` põe os quatro na mesma camada.

## A melodia dobrada: `with=`

Na seção `b` de cima, **`play tema with=flauta up=7`** toca o tema na flauta, sete graus acima (uma oitava), sem copiar o pattern. O `with=` troca o instrumento escrito no pattern (a bateria fica de fora). Para dobrar a melodia, toque o pattern duas vezes:

```text
  play tema                     # nos violinos, como está escrito
  play tema with=flauta up=7    # a mesma melodia, uma oitava acima, na flauta
```

Com uma vírgula, vai para vários instrumentos (`with=flauta,oboe`), e um grupo também vale (`with=metais`: todos em uníssono).

## Para o MuseScore

```text
ferret castelo.ferret -o castelo.mid
```

Abra o `castelo.mid` no MuseScore Studio (Arquivo › Abrir). Cada trilha vira uma pauta com o instrumento de verdade (o das cordas, ou o do `midi=`), e a força de cada nota vem do `dyn=`: `pp` sai fraco, `ff` sai forte, como o MuseScore toca o p e o f de uma partitura. Na página, é **Arquivo › Baixar MIDI**.

- **O MuseScore lê só a força de cada nota.** A nota longa que cresce (`root hold dyn=pp>f`) chega lá no tamanho do começo dela. O MIDI leva o crescendo também no CC1, que os programas com bibliotecas de orquestra leem.
- **O MuseScore grava o som pela linha de comando:** `MuseScore4 -o castelo.mp3 castelo.mid`.
- **O que fica no Ferret:** o timbre, a sala e os efeitos. O MIDI leva as notas, a força, os jeitos de tocar e o instrumento de cada trilha. No Ferret, as cordas já soam como cordas; no MuseScore, soam as gravações dele.

## Conferir sem ouvir

- **`ferret castelo.ferret --check`** confere a faixa de cada instrumento de verdade.
- **A folha** (`--contact`) ganha a curva da força de cada instrumento que muda de força, com os nomes (`celos pp>f`): dá para ver o crescendo antes de ouvir.
- **`ferret castelo.ferret --at 3`** diz a força de cada um naquele compasso: "celos dyn=pp>f, neste compasso de mp a mf". Numa linha de grupo, ele mostra a nota de cada instrumento, um embaixo do outro.
- **Os instrumentos que brigam:** quando um instrumento some debaixo de outro na mesma altura, o `--check` avisa com a força de cada um: "o instrumento flauta (pp) some: … trompas (ff) fica 20 dB acima dele … baixe a força (dyn=) de trompas".

O exemplo inteiro, uma abertura de castelo com as cordas da orquestra, as trompas, a flauta e a celesta, está na página: **Arquivo › Exemplos › orquestra** (`exemplos/orquestra.ferret`).

**Próximo:** a referência tem cada nome e a faixa de cada instrumento, em [A orquestra](referencia.md#a-orquestra-a-força-os-jeitos-de-tocar-e-o-midi), e o que vai no [MIDI](referencia.md#para-fora-os-canais-e-o-midi).
