# 20. A orquestra

> **Parte 2 · O Ferret, tudo o que ele faz.** Este capítulo usa os timbres da orquestra do [capítulo 15](15-o-catalogo-de-timbres.md) (as cordas, os sopros, a percussão e a harpa), os geradores do [capítulo 18](18-os-geradores.md) e as seções do [capítulo 19](19-as-secoes.md). Ele vem antes do capítulo 21 (*A forma e o jogo*).

Uma orquestra não é só um monte de instrumentos tocando juntos. Cada músico toca mais forte ou mais fraco, liga as notas ou pica, belisca a corda ou treme o arco. O acorde não vai inteiro para um instrumento: cada um toca uma nota dele, na sua faixa. E a melodia passa de um para o outro, ou é dobrada por dois.

Este capítulo mostra como o Ferret faz cada uma dessas coisas:

- **a força do músico** (`dyn=`), que cresce e diminui;
- **os jeitos de tocar** (`art=`): ligado, picado, acentuado, tremido, beliscado, com surdina;
- **o naipe** (`players=`): quantos músicos tocam a mesma linha;
- **o acorde repartido** (`group`) e **a melodia dobrada** (`with=`);
- **o que o Ferret confere:** a faixa de cada instrumento, o fôlego dos sopros e quem some debaixo de quem.

O Ferret faz a orquestra **por dentro**: o som de cada instrumento é calculado por ele, sem gravações. E também **por fora**: a partitura e o MIDI levam a música para um programa de orquestra, como o MuseScore Studio. O caminho por fora está no [capítulo 24](24-para-fora.md).

## Os instrumentos e o naipe

```ferret
# Um coral de cordas que cresce, com a flauta por cima
song tempo=72 key=Dm seed=2 room=3
inst violinos violins
inst celos    cellos
inst flauta   flute
chords c : i VI III VII
pattern canto step=1/8 oct=5
  flauta : 5 - 4 - 3 - 2 - | 3 - - - 1 - . . | 2 - 3 - 4 - 6 - | 5 - - - - - . .
section a bars=4 chords=c
  celos    : root hold oct=3 dyn=pp>f
  violinos : chord hold oct=4 dyn=pp>mf
  play canto
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=RZDJasQwEETv-oqCXOMJ4yUJBuWUiz8gc-_I7RkTSa1IcsAwHx-8DKYvRfF6qX7Cl4ORSBY9L6KnhN-JYSInw88w4kAYLE2ZECTCjI5UEn9FZhdEv5X44Vl_OiTmXpeIIk5XavQp428UO3pJu0iba9hKArAIK7u5rwAGO2VW5iaxTzBoMeLSoes6XLpOBcqZo4chnwUpc9Dnl3eIybpReExp0aBAjQIVCpQocF_VUmcUOOGE--pXO_e6Ms3OFBujEps8igfhm2LSNbaztFE4UrRL5Iyb2H69o0I_ex3Cx6BwfKDdeg-sfmBu4YKleQulKEbyVwapfw&nome=guia-20-a-orquestra-1)

O nome do timbre traz o instrumento inteiro: o som, o lugar no palco (os violinos à esquerda, os celos à direita), a faixa do instrumento de verdade e o instrumento do MIDI. O [capítulo 15](15-o-catalogo-de-timbres.md) apresenta cada um.

| família | o solista | o naipe |
|---|---|---|
| cordas | `violin`, `viola`, `cello`, `contrabass` | `violins` (6 músicos), `violas` (4), `cellos` (4), `basses` (3) |
| madeiras | `piccolo`, `flute`, `oboe`, `clarinet`, `bassoon` | |
| metais | `horn`, `trumpet`, `trombone`, `tuba` | `horns` (4), `trumpets` (3), `trombones` (3) |
| percussão com nota | `timpani`, `harp`, `celesta`, `glockenspiel`, `chimes` | |
| na bateria | `bassdrum`, `cymbals`, `triangle` | |

O singular é um músico só; o plural é o **naipe**, o grupo de músicos que toca a mesma linha. No naipe, cada músico tem o seu vibrato, um fio de desafinação, um começo uns milissegundos depois e o seu lugar no estéreo, tudo sorteado pelo `seed=`. É isso que faz seis violinos soarem como seis, e não como um mais alto.

### Quantos tocam: `players=`

O `players=` muda quantos músicos tocam, de 1 a 16: `inst celos cellos players=2` são dois celos. Ele vale em todas as cordas e em todos os sopros da orquestra (e no `vox`, o coro, com 8 cantores de partida).

Numa seção, `players=2>10` põe mais gente ao longo dela: cada nota nova sai com o número daquele instante.

```ferret
# O naipe que cresce: no começo, dois violinos; ao longo da seção b, entram até dez
song tempo=72 key=G seed=3 room=3
inst violinos violins players=2
inst celos    cellos
chords c : I vi IV V
section a bars=4 chords=c
  violinos : chord hold oct=4 dyn=p
  celos    : root hold oct=2 dyn=p
section b bars=4 chords=c
  violinos : chord 1/2 oct=4 dyn=p players=2>10
  celos    : root 1/2 oct=2 dyn=p
arrange a b
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jY8xasNAEEX7PcWHtIbEsiGgsGmNq3TuV7uDvGQ1o-xsDMp1UpicQxcLQlaUIkW6Yebx3_w7vIBd7Alv7wSfST3VYIGXjsarbBAkKi5RUmTRJzhBEm4FwUFpvI6fgmYD4pJdB1fGLwT6MCrcolDXi32s8EqDPUCJgt0hi3R2ZyJr-cm9DYo-uYGy2mq-e0qiAKYhiRp_lhwUHjWOuEQcTzgZJV-iMBwal9XuMVPWG6yCet7iLClAfLF7hIFtb7BK6um3siLVDVkEzX8E2_vqd_7a6Hn78IdswReXy9lxS1MZ8w0&nome=guia-20-a-orquestra-2)

Na seção a, são dois violinos: o som é fino, quase de câmara. Na seção b, a cada acorde novo entra mais gente, e o som engrossa, mesmo com a força parada no `p`.

Cada músico custa conta: uma nota de um naipe de 6 violinos custa uns 11 ms de conta por segundo de som; a de um solista, uns 7. Um `players=` menor deixa a música mais rápida de calcular.

## A força do músico: `dyn=`

Na partitura, a força tem nomes em italiano, abreviados. O Ferret usa os mesmos:

| `dyn=` | o nome | quanto vale |
|---|---|---|
| `ppp` | pianississimo | 0.125 |
| `pp` | pianissimo | 0.25 |
| `p` | piano (fraco) | 0.375 |
| `mp` | mezzo-piano | 0.5 |
| `mf` | mezzo-forte (o de sempre) | 0.625 |
| `f` | forte | 0.75 |
| `ff` | fortissimo | 0.875 |
| `fff` | fortississimo | 1 |

Um número de 0 a 1 também vale (`dyn=0.4`).

- **No `inst`, vale a música inteira; numa linha da seção, só ali.** Com `>`, ela anda ao longo da seção, como o `cut=400>4000` do [capítulo 19](19-as-secoes.md#o-timbre-numa-seção): no primeiro exemplo, os celos crescem do `pp` ao `f`, e a nota segurada cresce por dentro, como o músico que aperta o arco.
- **Nas cordas, nos sopros e no tímpano, a força muda o som.** O `pp` é escuro, com o chiado do arco que mal encosta (ou o ar da flauta, ou a baqueta que mal toca a pele); o `ff` é brilhante: o metal rasga, a baqueta acorda os agudos da pele. O volume sobe junto, uns 4 dB por degrau.
- **Nos outros timbres, a força muda o volume:** cada degrau, uns 4 dB (do `pp` ao `ff`, 20 dB), e o `mf` é o volume de sempre.

```ferret
# A força nos timbres de sempre: o dyn= muda o volume do piano, do pp ao ff, e o X continua sendo o acento
song tempo=90 key=C
inst piano piano
chords c : I vi IV V
section a bars=4 chords=c
  piano : chord X x x x X x x x dyn=pp>ff
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=NY4xakMxEER7neJBWhcp0uSDAiGVL2DcrqX9jkj-rpD0jX2iHCQXC_FPGJgZht1hHnhl9vb9JZh3RllOTTtZ6brUphNOvllkWbPgXPxzXZTs1CLmu7uriDPPOxTnSHIbxVahq2XHkaQ2PHS3M0OX6vH5kQ-9xbdQrI-tauOQ3r3lTmJiz6WwP3AIXdMobggnaT0-sV3FFPh7nraII9c7_vV3e60v8xykNbGzIuEH&nome=guia-20-a-orquestra-3)

### A força, o volume e o acento

São três coisas diferentes, e as três valem juntas:

- **o `vol=`** é o botão da mesa de mistura: quanto aquele instrumento soa na música;
- **o `dyn=`** é o músico tocando mais forte ou mais fraco: muda o som (na orquestra) e o volume, e anda ao longo da seção;
- **o `vel=`** (ou o `X` do ritmo) é a força de cada nota, o acento.

No piano de cima, o `X` acentua a primeira colcheia de cada metade do compasso do começo ao fim, enquanto o `dyn=pp>ff` faz tudo crescer.

## Os jeitos de tocar: `art=`

O jeito de tocar (a **articulação**) muda como cada nota começa e acaba:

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

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jZHBSsQwEIbveYofvArLukW0EMEn8OZ9mszujradkImLu08vbcpWPYi3n58vMx-TG7wY3liKGiKjaKDcIkmgqLfouBercaA8BTBK5kGiOtPxgMJDUv94j3c---cBxhz9zsloBSfRXka1JdjakgFLqGVH8qlT2ZEZmwtHzdEQ0EIgJ7xCnHEooiMIHWXzDSrkg8O6qq0ttpsHaCi-AeXirVAIVBTxPPohOawWLSgnfKRfL5JcLg6rV4usWrDdNDN0d4XqyP3VrvufXfNt13zaRW7_063iR-3jzO9mfvoA7SufnvZ_ataZlDONB55O574A&nome=guia-20-a-orquestra-4)

<!-- figura: roll insts=violinos largura=900 altura=5 titulo="Os violinos: staccato na seção a (a metade da nota), marcato na b (três quartos, mais forte)" -->
![Os violinos em staccato, com notas curtas, e em marcato, com notas mais longas e mais escuras](img/20-staccato-marcato.svg)

| `art=` | o jeito | o que muda |
|---|---|---|
| `staccato` | picado | a nota soa a metade do tamanho |
| `marcato` | acentuado | a força da nota sobe um terço (até 1), e ela soa três quartos do tamanho |
| `legato` | ligado | cada nota vai até a próxima começar (a seguir) |
| `tremolo` | tremido | nas cordas, o arco indo e voltando depressa; nos sopros, o frulato; no tímpano, o rufo |
| `pizz` | beliscado | nas cordas, a corda beliscada pelo dedo (o pizzicato) |
| `mute` | com surdina | nas cordas e nos metais, a surdina: o som mais escuro e mais baixo |

No piano roll, as notas do staccato ocupam metade de cada colcheia; as do marcato, três quartos de cada semínima, e mais escuras (mais fortes).

- **O jeito vale o instrumento inteiro** (no `inst`: `inst flauta flute art=legato`) **ou a seção inteira** (numa linha dela). Ele não anda: não tem `>`.
- **O `staccato`, o `marcato` e o `legato` valem em todo timbre:** eles mudam o tamanho das notas.
- **O `tremolo`, o `pizz` e o `mute` mudam o som** das cordas, dos sopros e do tímpano. O `pizz` não existe nos sopros, e o `mute` não existe nas madeiras: o Ferret avisa, e o som não muda. Nos outros timbres (o piano, o pad), eles valem só no MIDI. O `art=mute` também é o abafado com a palma da mão nas guitarras ([capítulo 15](15-o-catalogo-de-timbres.md)).
- **No tímpano, o `staccato`** abafa a pele no fim da nota (o músico põe a mão); na celesta, no glockenspiel e nos sinos, abafa a barra.

### Cada família, o seu jeito

- **Nas cordas:** o `legato` não tem arco novo (a nota ligada entra rápido, com o vibrato já andando); o `staccato` é o arco curto; o `marcato`, o arco que morde no começo; o `tremolo`, o arco indo e voltando de 12 a 16 vezes por segundo, nunca certinho, cada músico no seu; o `pizz`, a corda beliscada no corpo do instrumento; o `mute`, a surdina, com o corpo mais escuro.
- **Nos sopros:** o `legato` é a nota sem ataque novo (a língua não bate); o `tremolo` é o frulato, a língua que rola, de 18 a 24 vezes por segundo; o `mute`, nos metais, é a surdina: sem o grave, fanhoso, e um pouco mais baixo.
- **No tímpano:** o `tremolo` é o rufo, de 12 a 16 toques por segundo, as duas mãos, cada toque na força daquele instante.

```ferret
# O rufo do tímpano: o tremolo cresce do pp ao ff, e os pratos batem na chegada
song tempo=72 key=Dm seed=6 room=3
inst timpano timpani
inst trompas horns
inst pratos  cymbals
chords c : i VI III VII
pattern golpe step=1/4
  pratos : X . . . | . . . . | . . . . | . . . .
section rufo bars=2 chords=c
  timpano : root hold oct=3 art=tremolo dyn=pp>ff
section chegada bars=4 chords=c
  trompas : chord hold oct=3 dyn=f gate=0.9
  timpano : root 1/4 oct=3 dyn=f art=staccato
  play golpe
arrange rufo chegada
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=bZE9agMxEIV7neJB2mDHPyRkQanSbJXOpB1rZ3_wSiOkSbGQK-UUuVhYa21iElSMmBHfm_d0hzekj1bQCPT7y0cKUkGgib2MApc4O56nMYIEbXsPhmTERCoZR1L2CATXc0cNmSyhg7KPYp-2OPFkXz0yc2MfkUS83ZkhZIUOZ62lDksziY-U0UsKubQWHbjJH2nMxvWSmgyHCgMONeq6xqGuTSRVTgGdjJGRlaPdrPcGF0CFd6zO53Op_95MZqeDhBLKkVK2WxRN6wyua1ezGUUvYwNxanegpPaSWjMFG-NL215xSzyFuL8hLp6r0vyNnDEtOlK2D6vnv-qb9f7m5bxCVnKOVGbnI00lD0MpUei4uLp81Q8&nome=guia-20-a-orquestra-5)

Com `dyn=pp>ff`, cada toque do rufo sai mais forte que o anterior, e ele cresce até a chegada. Na chegada, o tímpano toca curto (`art=staccato`): a mão abafa a pele.

### O legato

O `legato` liga cada nota à próxima da mesma linha: tira o respiro do `gate=`, e a nota vai até a seguinte começar. Um pattern já toca ligado (o `gate=` dele é `1`); o legato faz diferença onde a nota solta antes: nos geradores (o `chord 1/4` usa `gate=0.8`) e num pattern com `gate=` menor.

```ferret
# O legato: a mesma frase do clarinete, primeiro com o respiro de sempre, depois ligada
song tempo=84 key=F seed=1 room=2
inst clarinete clarinet
inst piano     piano vol=-6
chords c : I IV V I
pattern frase step=1/8 oct=4 gate=0.6
  clarinete : 1 2 3 4 5 - 3 - | 4 - 2 - 7 - . . | 1 2 3 4 5 - 6 - | 5 - - - 1 - . .
section a bars=4 chords=c
  piano : chord hold
  play frase
section b bars=4 chords=c
  piano : chord hold
  clarinete : art=legato
  play frase
arrange a b
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jZExa8MwEIV3_YoHXWO3dtw0GLQWPHXLfpGujqilE5IoBPLji6s2TbbeLU-Pd3cf6AFvWHimIiMInrMnvCfKDCswCyUXuPAGMTnPLgmMeAgS57i-LCOzj4k3sBzFZSxuJksqS5hR2EfR-wEffNavyMxWd0giXvfKhVz-LlxV9aOjIFirqk9ZdLNT5iTJZhiMmDAdcMCkIpXCKfxQ58JRd497iCl6wEyF9VO7U7g5NaJDjy0GPKPBFg0uGNCgR4MXNGjR4nKX2X1nVrV2VzMqsylOAghHSlkPqHjaqF_ssVo4yWJXc6Fz5bzOHv87e4tPqej6afdLKSUKM69A6gs&nome=guia-20-a-orquestra-6)

<!-- figura: roll insts=clarinete largura=900 titulo="A mesma frase: na seção a, com o respiro entre as notas; na b, ligada (art=legato)" -->
![A frase do clarinete, com espaços entre as notas na seção a e ligada na seção b](img/20-legato.svg)

O pattern tem `gate=0.6`: na seção a, cada nota soa 60% do que está escrito e solta antes da próxima, como uma língua que bate em cada nota. Na seção b, com `clarinete : art=legato` (uma linha só do timbre, que vale a seção inteira), uma nota encosta na outra. As pausas escritas que importam ficam: a pausa de uma semínima depois do mi (`7 - . .`) continua lá. A regra exata: o legato liga quando o silêncio é **menos da metade** do tempo de uma nota até a seguinte. Uma pausa curta, entre duas notas curtas, também é ligada.

## O fôlego dos sopros

Um flautista não toca um minuto sem respirar. O Ferret sabe disso: o `--check` avisa quando um **sopro solista** toca sem respirar mais do que o fôlego dele, contando as notas emendadas. Uma pausa de 100 ms já é um respiro.

<!-- aviso: toca 16 s sem respirar -->
```ferret
# O fôlego: a tuba segura os acordes sem respirar
song tempo=60 key=Bb
inst tuba tuba
chords c : I IV V I
section a bars=4 chords=c
  tuba : root hold oct=2
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=JcsxDsIwDEbh3af4JS6AEGKIlIUtE1t3NzVpRBtXdjpwL27AxRDq8qb3nfDA8_tZpGgAo-8jw6XsxlAHZ7VJHC4rTHyrxkauraDLumm8nfGSd7yPVJv3Q_9DeVabHBkBCWnAgEQuuVdtYIxsHq84ppgJhwww1Y5Zlwmae7wQm3ErAqYf&nome=guia-20-a-orquestra-7)

O aviso:

```text
aviso: o instrumento tuba (tuba) toca 16 s sem respirar, do compasso 1 ao 4, e a tuba segura uns 8 s.
Ponha gate=0.9 na linha (a nota solta um pouco antes da seguinte), ou mais gente no naipe (players=2):
o naipe respira em revezamento.
```

O fôlego de cada um é diferente: a tuba, uns 8 s; a flauta, 10; o oboé, 15. Há três consertos:

- **uma pausa escrita** no pattern (uma colcheia basta);
- **o `gate=0.9`** na linha do gerador: cada nota solta um pouco antes da seguinte. Ele vale também no `root hold` e no `chord hold`:

```ferret
# O fôlego: com gate=0.9, a tuba solta cada nota um pouco antes da seguinte, e respira
song tempo=60 key=Bb
inst tuba tuba
chords c : I IV V I
section a bars=4 chords=c
  tuba : root hold oct=2 gate=0.9
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=PY4xCsJAEEX7PcUH2yBBRDCwjV0qu_ST3XETTHbCzmzhvbyBFxMJ2Pzqvcc_4I7H571wkg5BViQy9u3x2oBgdSSoLEYIFAlZjFBXbFKDgLKxIhKUU52zcQNGYd3mQk4lJxivm_hLiye__G10c1bbo79xYZISFQEdevQDBvROOdgsGYSRivozdsgHh93sUEQMkywREsyf_o8dlUI5Mch9AQ&nome=guia-20-a-orquestra-8)

- **mais gente no naipe** (`players=2`): o naipe respira em revezamento, e não tem aviso.

As cordas, a sanfona, o bandoneón e a gaita de foles não respiram (o arco e o fole seguram o som): eles não têm esse aviso.

## O acorde repartido: `group`

Numa orquestra, o acorde não vai inteiro para um instrumento. Cada um toca **uma** nota dele, na sua faixa: o contrabaixo a fundamental, lá embaixo; o celo e a viola as notas do meio; o violino em cima. Repartir assim é a **orquestração**, e o `group` faz isso por regra.

```ferret
# O grupo: as cordas repartem o acorde, e a melodia passa dos violinos para a flauta
song tempo=76 key=Dm seed=5 room=2.6
inst violinos violins
inst violas   violas
inst celos    cellos
inst baixos   basses
inst flauta   flute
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

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=lZG7asQwEEV7fcWFtPGGfYNBqdK4Srf92J71isgeoZGTLPjjgx-J2TLd5QjO3Bk94R1N7IPkIEUlsSZF5EAxcQsBjYifwSC07KV2hECqhFoUn06860QRKBIIV099IqPSNUjcBrHnEz74bt9aKHNtj4gird1tTsZ1mlbBHHSlpMASZlixl5GNwcsCS3LfEy1JlRc4twBw9X1i00Tpw-9q-ePIcefJO4tMdZNYKyrkcLgUKIoCl6IwgVLi2I1LETRxsNuXg8Eqy3FEhhOOGLBHhgwbDNhihz0OGKbXDBujXCUnHQglRbUHzBNtZbBWnBhu4mvU986G8NpeDRA83acGf5byH5ZHBb5cutnlUn2wZ0MxUteM_1yaHw&nome=guia-20-a-orquestra-9)

<!-- figura: roll compassos=4 titulo="cordas : chord hold: cada instrumento do grupo pega uma nota do acorde, na sua faixa" -->
![O acorde repartido: os baixos embaixo, os celos, as violas e os violinos em cima, cada um com uma nota](img/20-grupo.svg)

**`group cordas : violinos violas celos baixos`** junta os quatro instrumentos com um nome. Numa seção, **`cordas : chord hold`** dá a cada um a sua nota do acorde. No piano roll, cada cor é um instrumento: os baixos no grave, depois os celos, as violas e os violinos, cada um na sua altura.

O `--at` mostra a nota de cada um, um embaixo do outro:

```text
$ ferret cordas.ferret --at 2
  linha 13: cordas : chord hold dyn=pp>mf
    baixos, 1 nota: Bb1
    celos, 1 nota: Bb3
    violas, 1 nota: F4
    violinos, 1 nota: D5
```

### As regras do grupo

As regras são as dos livros de orquestração:

- **Cada um na sua faixa:** a do instrumento de verdade (a do timbre da orquestra, ou a do `midi=`), ou, sem ela, a faixa boa do timbre. A ordem no grupo não importa: o mais grave é quem tem a faixa mais grave. Na mesma faixa, quem vem antes no grupo fica em cima.
- **O mais grave pega a fundamental.** Os outros pegam a terça, a sétima e as notas de cor do acorde (a nona), e depois a quinta e a fundamental. Quando há mais instrumentos que notas, dobram a fundamental e a quinta, e a terça não dobra; quando faltam instrumentos, sai a quinta.
- **As vozes não se cruzam** e ficam a uma oitava ou menos uma da outra (o baixo pode ficar a duas). Abaixo do dó 3, as notas não ficam mais perto que uma quinta: o grave embola.
- **Cada voz anda o menos possível** desde o acorde de antes, também de uma seção para a outra, e volta aos poucos para o meio da sua faixa. É a condução das vozes do [capítulo 5](05-os-acordes.md), feita instrumento por instrumento.

### O que o grupo toca

- **O grupo toca o `chord`:** `chord hold`, `chord 1/4`, `chord x . . x`, com o `vel=`, o `gate=` e o balanço de sempre. Os outros geradores (`arp`, `root`, `walk`, `strum`) e o `chord power` são de um instrumento só: o Ferret dá erro e pede a linha de um instrumento do grupo.
- **O `oct=` fica de fora:** cada um já está na sua faixa. Se você escrever, o Ferret avisa e ignora. Para mudar a faixa de um deles, troque o `midi=` dele.
- **As opções do timbre escritas na linha do grupo** (`dyn=pp>mf`, `art=`, `vol=`, `cut=`) valem para cada instrumento dele. Uma linha só do timbre também vale (`cordas : dyn=f>p`). Por isso, a mesma opção não pode ir na linha do grupo e na de um instrumento dele, na mesma seção: o Ferret dá erro.
- **O grupo vale no `with=`** do `play` (a seguir) e numa camada do jogo (`layer`, no [capítulo 21](21-a-forma-e-o-jogo.md)).
- **O nome do grupo** não pode ser o de um instrumento.
- **O `--check` avisa** quando o acorde não cabe nas faixas do grupo (dois instrumentos na mesma nota, ou vozes que se cruzam) e quando o grupo não toca.

### Os metais em grupo

O grupo vale para qualquer família. Os metais, com o `gate=0.9` para respirar:

```ferret
# Uma fanfarra: os metais crescem juntos, depois picam enquanto a flauta responde, e no fim tocam com a surdina
song tempo=84 key=Bb seed=4 room=3
inst trompas   horns
inst trompetes trumpets
inst trombones trombones
inst tuba      tuba
inst flauta    flute
group metais : trompetes trompas trombones tuba
chords c : I IV V I
pattern resposta step=1/8 oct=5
  flauta : 1 2 3 5 - - . . | 6 5 3 2 1 - . .
section a bars=4 chords=c
  metais : chord hold dyn=p>ff gate=0.9
section b bars=4 chords=c
  metais : chord 1/4 art=staccato dyn=mf
  play resposta
section c bars=4 chords=c
  metais : chord hold art=mute dyn=p gate=0.9
arrange a b c
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jZJBTwIxEIXv_RUv8QooAkZJ6sEbP0Dvs91ZWKWd2pkeSPzxZllAPGlPL2-ab95reoPXSOgodVQKrSGKyEa9IhTWwBHvNZnoBC1n6RW5DxTB6bNSMgGh21M1QmHNklqegJEEXR9hMlwNEkHQWto-kVNJWxjHLP5xiQ8--JcGytz6JYpI9AvXJzVYkZhJAeykJL0y2VhhpQ7qym8kHf2TOg1qQzieQY3eKS-Abl-N3bZIzefS6187xghX9AESdlJaRcAaG2ze8IaNy2TGJY2PoEZQ4-znt4-QYH7lcN66xhz3WGCFKaaYYYYvPGCFBe4xHx2nHKyXBEJDRf0S40YfHH5iHj3sZN-iPSSfn7sOWzL2d7OnC6H5mzC_XYKKeTUKgUyOtNg5IO_pcCl0QYZ_hhqYsRqP6X6iDb8sbXkoh-C-AQ&nome=guia-20-a-orquestra-10)

Na seção a, os metais crescem do `p` ao `ff`: o som vai de quase redondo a rasgado. Na b, picam (`art=staccato`) enquanto a flauta responde. Na c, tocam com a surdina (`art=mute`): fanhoso e mais longe.

### O grupo de bateria

Um grupo em que o primeiro instrumento é de bateria (`group bateria : bumbo caixa chimbal`) é outra coisa: ele não reparte nada e não muda o som. Ele junta as peças numa pauta só da partitura, a da bateria. Está no [capítulo 24](24-para-fora.md).

## A melodia dobrada: `with=`

O `with=` do `play` toca as notas do pattern **em outro instrumento**, no lugar do instrumento escrito nele, sem copiar o pattern. No exemplo do grupo, a seção b toca `play tema with=flauta up=7`: o tema dos violinos, na flauta, sete graus acima (uma oitava).

Para **dobrar** a melodia (dois instrumentos tocando a mesma coisa), toque o pattern duas vezes: uma como está, outra com o `with=`.

```ferret
# A melodia dobrada: o tema no oboé; depois no oboé e na flauta, uma oitava acima; no fim, nas cordas todas
song tempo=80 key=F seed=2 room=2.5
inst oboe     oboe
inst flauta   flute
inst violinos violins
inst violas   violas
inst celos    cellos
group cordas : violinos violas celos
chords c : I vi IV V
pattern tema step=1/4 oct=4
  oboe : 5 - 3 4 | 5 - 6 . | 4 - 3 2 | 1 - - .
section a bars=4 chords=c
  cordas : chord hold dyn=p
  play tema
section b bars=4 chords=c
  cordas : chord hold dyn=mp
  play tema
  play tema with=flauta up=7
section c bars=4 chords=c
  play tema with=cordas
arrange a b c
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=lZBBbsIwEEX3PsWXugVaaGirIC-6qcQF2E9sAxaOx7IdKiQu1HP0YpWTFErVTb36ehr__2fu8IrWONaWoLmJpKkGI5uW4Bnc8OfHCtoEtukCYOAJW0ddpgm6lsA205FAyra0KnNb207gKUFx1JSQWVMSif2ueAeWLw84mJN8QzJGywUicysXs6WwPuUSY1BeEQMa4gBsXZdHdrTsrOc0inSllIBRDFAZx4UV4TiJXeQufLerb51K7TIu1J6jTlCoscbRYr3BRgTK2UQ_3ChlE-T8vgKrLCsxFEaNJaZ4RIVzr54wwxlVzxY4Y44pppiJZFS27EFoKCZZYQiUSuBarWfYs9PQJy-DAIKjU59_cWj-4dDeWvzQeLd5L8dLd0E-X_zVH_6_vg1xgmIkvzNlJyjxBQ&nome=guia-20-a-orquestra-11)

<!-- figura: roll de=5 compassos=4 insts=oboe,flauta titulo="Seção b: o tema no oboé e, uma oitava acima, na flauta (play tema with=flauta up=7)" -->
![O tema no oboé e o mesmo tema, uma oitava acima, na flauta](img/20-with.svg)

- **Na seção a,** o oboé toca o tema, sobre as cordas.
- **Na seção b,** o oboé toca como está escrito, e a flauta toca o mesmo tema uma oitava acima: é o som de duas cores juntas, que as orquestras usam para a melodia aparecer.
- **Na seção c,** `with=cordas` toca o tema nos três instrumentos do grupo, **em uníssono** (a mesma nota), e o oboé fica quieto. O grupo, aqui, não reparte nada: todos tocam a melodia.

Com vírgula, o `with=` vale vários instrumentos: `with=flauta,oboe`. A bateria do pattern fica de fora (o `with=` só leva as notas). O `up=` e o `vel=` valem junto, como no [capítulo 19](19-as-secoes.md#o-play-os-patterns-numa-seção).

## O instrumento de verdade: `midi=`

Os timbres da orquestra já trazem o instrumento de verdade: a faixa, e o instrumento no MIDI e na partitura. O **`midi=`** faz o mesmo num timbre qualquer, sem mudar o som do Ferret: `inst trompas organ midi=horns` toca o órgão, e no MIDI é a trompa. O [capítulo 14](14-os-instrumentos-no-ferret.md) explica o `midi=` e a lista de nomes.

Com o instrumento de verdade, o `--check` confere a faixa de cada nota:

<!-- aviso: os celos não descem abaixo de C2 -->
```ferret
# A faixa: a linha de baixo desce abaixo do dó 2, e os celos não chegam lá
song tempo=80 key=A
inst celos cellos
chords c : I IV V I
section a bars=4 chords=c
  celos : root 1/2
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=LcuxDcIwEEbh3lP8Ei0SEFGgSC5SZoH0l_ORWDg-5HMRxkGMwAhZjIKUT_reAR3uFFdqQUgxz4QgGCmuiiDGAtpDEbYvmiMEamBJasjbR8GzTLQgbW9nmidUWZ7qb2c85OU7F7PVnbOkpOZ41hIMjBY9-gEDemfCNWoGYaRi_oo_8uywzy2KasXl1DgqhfIkIPcD&nome=guia-20-a-orquestra-12)

```text
aviso: o instrumento celos (cellos) toca A1 no compasso 1, e os celos não descem abaixo de C2. Suba com oct= maior.
```

O `root` desce até o sol# 1 com o `oct=2` de sempre. Com `oct=3`, o baixo sobe uma oitava e cabe nos celos.

## Quem some debaixo de quem

Quando um instrumento some debaixo de outro na mesma altura, o `--check` avisa. Com a força escrita, ele diz a força de cada um:

<!-- aviso: some -->
```ferret
# A flauta pp some debaixo das trompas ff
song tempo=80 key=F seed=1
inst trompas horns
inst flauta  flute
chords c : I IV V I
pattern canto step=1/4 oct=4
  flauta : 1 2 3 . | 4 3 2 . | 3 4 5 . | 1 - - .
section a bars=4 chords=c
  trompas : chord hold oct=3 dyn=ff gate=0.9
  flauta : dyn=pp
  play canto
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=TY7BasMwEETv-oqBnuPGsQutQYdcCv6B3DfSyja1JaHdQA35-FC7Db0NM8O8ecEZYaabEnKGpIXh-UrTd4IngZa0ZBKEYCTFAcpLTvb9iC9e7SeE2dvaTFH0WR1TibJbv8MI803ZuDEVL3Do0KO_4ILeZFLlEuEoaoIoZ1u_tkhObWvwN9ChxgkNKtzRosFpUw1avG2qxgEHVEbY6ZQiCFcqYlvsSOsMnve63cSYZr9xGvg12hAwkLI9Vh__uT9RzgbIM637S0OlUBwYZB4&nome=guia-20-a-orquestra-13)

```text
aviso: nos compassos 1 a 4, o instrumento flauta (pp) some: entre 180 e 710 Hz, onde ele soa mais,
trompas (ff) fica 17 dB acima dele. Mude a oitava de um deles (oct=) ou baixe a força (dyn=) de trompas.
```

É o erro mais comum de quem orquestra: a melodia no meio do acorde, mais fraca que ele. Os consertos são os do aviso: levar a flauta para cima (`oct=5` no pattern), ou deixar as trompas mais fracas e a flauta mais forte (`dyn=p` nas trompas, `dyn=mf` na flauta).

## Para conferir

- **`--check`** confere a faixa de cada instrumento de verdade, o fôlego de cada sopro solista, o jeito de tocar que o instrumento não tem (o `pizz` na flauta), o acorde que não cabe no grupo e quem some debaixo de quem.
- **A folha** (`--contact`) ganha a curva da força de cada instrumento que escreve `dyn=` numa seção, com os nomes (`celos pp>f`): dá para ver o crescendo antes de ouvir.
- **`--at 3`** diz a força de cada um naquele compasso, e, numa linha de grupo, a nota de cada instrumento:

```text
$ ferret coral.ferret --at 3
o timbre que a seção muda aqui:
  linha 10: celos dyn=pp>f, neste compasso de mp a mf
  linha 11: violinos dyn=pp>mf, neste compasso de 0,44 a 0,53
```

O [capítulo 22](22-conferir-sem-ouvir.md) explica a folha e os avisos.

## Uma abertura inteira

O `exemplos/orquestra.ferret` (na página, **Arquivo › Exemplos › orquestra**) junta tudo: a abertura de um castelo, em ré menor. Os celos crescem do `pp` ao `f` (`dyn=pp>f`), os violinos picam (`art=staccato`) e as violas beliscam (`art=pizz`) no tema, as trompas e a flauta tocam ligadas (`art=legato` no `inst`), a ponte é toda forte com os violinos em `marcato`, e o fim segura e some (`dyn=mf>ppp`).

Para levar a orquestra ao MuseScore, com as marcas de força, os pontos do staccato, as palavras "pizz." e "arco" e o crescendo escrito na partitura, veja o [capítulo 24](24-para-fora.md).

## Em resumo

| o quê | como | exemplo |
|---|---|---|
| o solista e o naipe | o singular e o plural do timbre | `violin`, `violins` |
| quantos tocam | `players=` (de 1 a 16), também andando numa seção | `players=2`, `players=2>10` |
| a força do músico | `dyn=`, de `ppp` a `fff`, no `inst` ou andando numa seção | `dyn=pp>f` |
| o jeito de tocar | `art=`, no `inst` ou numa seção inteira | `art=staccato`, `art=pizz`, `art=legato` |
| o acorde repartido | `group` e uma linha de `chord` | `cordas : chord hold` |
| a melodia em outro instrumento | `with=` no `play` | `play tema with=flauta up=7` |
| o instrumento de verdade | o timbre da orquestra, ou `midi=` | `inst trompas organ midi=horns` |
| o respiro dos sopros | uma pausa, `gate=0.9` ou o naipe | `tuba : root hold gate=0.9` |

## Para experimentar

1. No exemplo do grupo, tire os `baixos` do grupo (e o `inst` deles). Ouça quem pega a fundamental agora.
2. No exemplo dos jeitos de tocar, troque o `art=pizz` das violas por `art=tremolo`, e depois por `art=mute`.
3. No exemplo da fanfarra, ponha `players=1` nos trompetes (`inst trompetes trumpets players=1`). Rode o `--check`: o naipe que respirava em revezamento virou um músico só?
4. No exemplo da melodia dobrada, troque `with=flauta up=7` por `with=flauta up=2`: a flauta toca uma terça acima, em vez da oitava.
5. Escreva `dyn=ff>pp` nas cordas do exemplo do grupo: o diminuendo, o contrário do crescendo.

**Próximo:** [21. A forma e o jogo](21-a-forma-e-o-jogo.md).
