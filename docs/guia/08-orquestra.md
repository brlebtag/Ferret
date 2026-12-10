# 8. A orquestra

O Ferret faz sempre música procedural: nada de gravações de instrumentos. Para a orquestra, ele tem dois caminhos:

- **Por fora:** o Ferret compõe, e o MIDI leva a música a um programa de orquestra, como o MuseScore Studio, com cada instrumento no lugar e cada crescendo escrito.
- **Por dentro:** os timbres de cada família calculados no próprio Ferret (as cordas com arco, os metais, as madeiras). Eles chegam nas próximas versões.

Este capítulo mostra o que já está pronto: o instrumento de verdade de cada trilha, a força do músico, os jeitos de tocar e a orquestração por regra (o acorde repartido entre os instrumentos e a melodia dobrada). Tudo vale nos dois caminhos.

## O instrumento de verdade: `midi=`

```ferret
# Um coral de cordas que cresce, com a flauta por cima
song tempo=72 key=Dm seed=2 room=3
inst violinos strings midi=violins attack=0.3 release=0.9 pan=-0.3
inst celos    pad     midi=cellos attack=0.5 release=1.2 cut=1100 pan=0.3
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

- **`midi=violins`** diz que, no MIDI, essa trilha é o naipe de violinos. O som do Ferret não muda: os violinos continuam tocando com o timbre `strings`. O plural é o naipe (`violins`, `cellos`, `horns`); o singular, o solista (`violin`, `cello`, `horn`).
- **A faixa do instrumento de verdade:** com `midi=`, o `--check` confere cada nota na faixa do instrumento. Os celos não descem abaixo do dó 2; se a linha de baixo descer, ele avisa: "os celos não descem abaixo de C2. Suba com oct= maior."
- **`root hold`** segura a fundamental o compasso inteiro, como o `chord hold`.

Os nomes são os da orquestra, em inglês, como as outras palavras do Ferret: as cordas (`violin`, `viola`, `cello`, `contrabass`), a harpa (`harp`), as madeiras (`piccolo`, `flute`, `oboe`, `clarinet`, `bassoon`), os metais (`horn`, `trumpet`, `trombone`, `tuba`) e a percussão (`timpani`, `celesta`, `glockenspiel`, `chimes`; e, num instrumento de bateria, `bassdrum`, `cymbals` e `triangle`). A [referência](referencia.md#a-orquestra-a-força-os-jeitos-de-tocar-e-o-midi) tem a faixa de cada um.

## A força do músico: `dyn=`

No exemplo de cima, os celos crescem do pianíssimo ao forte (`dyn=pp>f`) e os violinos do pianíssimo ao meio-forte. A nota segurada cresce por dentro, como um músico que aperta o arco.

- **Os nomes são os da partitura:** `ppp`, `pp`, `p`, `mp`, `mf`, `f`, `ff`, `fff`. Um número de 0 a 1 também vale (`dyn=0.4`).
- **No `inst`, vale a música inteira; numa linha da seção, só ali.** Com `>`, ela anda ao longo da seção, como o `cut=400>4000` do capítulo 7.
- **O `vol=` é o botão da mistura; o `dyn=` é o músico.** Nos timbres de hoje, a força muda o volume (cada degrau, uns 4 dB; o `mf` é o volume de sempre). Os timbres da orquestra vão mudar o som também: o forte do trompete brilha mais que o piano.
- **O `vel=` continua sendo o acento de cada nota.** A nota soa com os dois juntos.

## Os jeitos de tocar: `art=`

```ferret
# Os jeitos de tocar: picado, beliscado e marcado
song tempo=96 key=Am seed=3
inst violinos strings midi=violins
inst violas   pluck   midi=violas decay=0.8 vol=-3
inst baixos   bass    midi=basses cut=320 vol=-6
chords c : i iv V i
section a bars=4 chords=c
  violinos : chord 1/8 oct=4 art=staccato dyn=mp
  violas   : arp up 1/8 oct=4 art=pizz
  baixos   : root 1/4 dyn=mf
section b bars=4 chords=c
  violinos : chord 1/4 oct=4 art=marcato dyn=f
  violas   : arp up 1/8 oct=4 art=pizz dyn=f
  baixos   : root 1/4 dyn=f
arrange a b
```

- **`staccato`** toca metade da nota: curta e solta.
- **`marcato`** acentua: a força da nota sobe um terço, e ela solta um pouco antes.
- **`legato`** liga: cada nota vai até a próxima da mesma linha começar. As pausas escritas ficam. A flauta do primeiro exemplo canta assim.
- **`pizz`** (as cordas beliscadas), **`tremolo`** (o arco que treme) e **`mute`** (a surdina) ainda não mudam o som dos timbres de hoje: valem no MIDI. Aqui, as violas já soam beliscadas porque o timbre é o `pluck`; no MIDI, elas saem como violas tocando pizzicato.

O jeito vale o instrumento inteiro (no `inst`) ou a seção inteira (numa linha dela).

## O grupo: o acorde repartido

Numa orquestra, o acorde não vai inteiro para um instrumento: cada um toca uma nota dele, na sua faixa. O `group` faz isso por regra:

```ferret
# As cordas repartem o acorde, e a melodia passa dos violinos para a flauta
song tempo=76 key=Dm seed=5 room=2.6
inst violinos strings midi=violins pan=-0.3
inst violas   strings midi=violas
inst celos    pad     midi=cellos attack=0.4 release=1 pan=0.3
inst baixos   bass    midi=basses vol=-4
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

- **`group cordas : violinos violas celos baixos`** junta os instrumentos. Numa seção, **`cordas : chord hold`** dá a cada um a sua nota do acorde. A ordem no grupo não importa: o Ferret põe do grave para o agudo pela faixa de cada um (a do `midi=`).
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

Abra o `castelo.mid` no MuseScore Studio (Arquivo › Abrir). Cada trilha vira uma pauta com o instrumento do `midi=`, e a força de cada nota vem do `dyn=`: `pp` sai fraco, `ff` sai forte, como o MuseScore toca o p e o f de uma partitura. Na página, é **Arquivo › Baixar MIDI**.

- **O MuseScore lê só a força de cada nota.** A nota longa que cresce (`root hold dyn=pp>f`) chega lá no tamanho do começo dela. O MIDI leva o crescendo também no CC1, que os programas com bibliotecas de orquestra leem.
- **O MuseScore grava o som pela linha de comando:** `MuseScore4 -o castelo.mp3 castelo.mid`.
- **O que fica no Ferret:** o timbre, a sala e os efeitos. O MIDI leva as notas, a força, os jeitos de tocar e o instrumento de cada trilha.

## Conferir sem ouvir

- **`ferret castelo.ferret --check`** confere a faixa de cada instrumento de verdade.
- **A folha** (`--contact`) ganha a curva da força de cada instrumento que muda de força, com os nomes (`celos pp>f`): dá para ver o crescendo antes de ouvir.
- **`ferret castelo.ferret --at 3`** diz a força de cada um naquele compasso: "celos dyn=pp>f, neste compasso de mp a mf". Numa linha de grupo, ele mostra a nota de cada instrumento, um embaixo do outro.
- **Os instrumentos que brigam:** quando um instrumento some debaixo de outro na mesma altura, o `--check` avisa com a força de cada um: "o instrumento flauta (pp) some: … trompas (ff) fica 20 dB acima dele … baixe a força (dyn=) de trompas".

O exemplo inteiro, uma abertura de castelo com cordas, trompas, flauta e celesta, está na página: **Arquivo › Exemplos › orquestra** (`exemplos/orquestra.ferret`).

**Próximo:** a referência tem cada nome e a faixa de cada instrumento, em [A orquestra](referencia.md#a-orquestra-a-força-os-jeitos-de-tocar-e-o-midi), e o que vai no [MIDI](referencia.md#para-fora-os-canais-e-o-midi).
