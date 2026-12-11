# 8. A orquestra

O Ferret faz sempre música procedural: nada de gravações de instrumentos. Para a orquestra, ele tem dois caminhos:

- **Por fora:** o Ferret compõe, e a partitura (ou o MIDI) leva a música a um programa de orquestra, como o MuseScore Studio, com cada instrumento no lugar e cada crescendo escrito.
- **Por dentro:** os timbres de cada família calculados no próprio Ferret: as cordas com arco, os sopros, a percussão e a harpa.

Este capítulo mostra o que já está pronto: as cordas, os sopros, a percussão e a harpa, o instrumento de verdade de cada trilha, a força do músico, os jeitos de tocar e a orquestração por regra (o acorde repartido entre os instrumentos e a melodia dobrada).

## As cordas

```ferret
# Um coral de cordas que cresce, com a flauta por cima
song tempo=72 key=Dm seed=2 room=3
inst violinos violins
inst celos    cellos
inst flauta   flute   art=legato
chords c : i VI III VII
pattern canto step=1/8 oct=5
  flauta : 5 - 4 - 3 - 2 - | 3 - - - 1 - . . | 2 - 3 - 4 - 6 - | 5 - - - - - . .
section a bars=4 chords=c
  celos    : root hold oct=3 dyn=pp>f
  violinos : chord hold oct=4 dyn=pp>mf
  play canto
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=RZDJagMxEETv-oqCXDMOniUJA8opl_mA-N7RtO0hklqR2gGDPz7MYkxfiuL1Uv2ErwAnmTxGnsVIBb8XhstcHD_DSQDh6OmihCQZbgpkisQTlEMS-1bjh6_2M6Awj7ZGFgm2MVMsir9J_BSlbKKsrmMvBcAsvGzmtgI4-osyAMpqPZ9Ixbiz5LHAoceEw4BhGHAYBpNIlXOEo6iCopzs_uUd4tR2BveRPTpUaFGhQYUaFW6LmmuPCjvscFv8ZuNeF6bbmGplTGGnk0QQvikX22I9yzqDR6R-zq84ix-XOxqM12hT-jgaPN7Rr70PrL1jYeaSp-saylDOFE8MMv8&nome=guia-08-orquestra-1)

- **`inst violinos violins`** é o naipe de violinos: seis músicos, cada um com o seu vibrato, um fio de desafinação, um começo uns milissegundos depois e o seu lugar no estéreo. O plural é o naipe (`violins`, `violas`, `cellos`, `basses`); o singular, o solista (`violin`, `viola`, `cello`, `contrabass`).
- **O nome traz o instrumento inteiro:** o som (a corda com arco e o corpo de madeira do tamanho dele), o lugar no palco (os violinos à esquerda, os celos à direita), a faixa e o instrumento do MIDI.
- **A faixa do instrumento de verdade:** o `--check` confere cada nota. Os celos não descem abaixo do dó 2; se a linha de baixo descer, ele avisa: "os celos não descem abaixo de C2. Suba com oct= maior."
- **`players=`** muda quantos tocam: `inst celos cellos players=2` são dois celos. Menos músicos, menos conta.
- **`root hold`** segura a fundamental o compasso inteiro, como o `chord hold`.
- **A flauta** (`flute`) é um sopro da orquestra, e respira: as duas colcheias de pausa no fim de cada frase são o respiro dela (a seguir).

## Os sopros

```ferret
# Uma fanfarra: os metais crescem, e as madeiras respondem
song tempo=84 key=Bb seed=4 room=3
inst trompas   horns
inst trompetes trumpets
inst trombones trombones
inst tuba      tuba
inst flauta    flute
inst clarinete clarinet
group metais : trompetes trompas trombones tuba
chords c : I IV V I
pattern resposta step=1/8 oct=5
  flauta : 1 2 3 5 - - . . | 6 5 3 2 1 - . .
section a bars=4 chords=c
  metais : chord hold dyn=p>ff gate=0.9
section b bars=4 chords=c
  metais    : chord 1/4 art=staccato dyn=mf
  clarinete : arp up 1/8 oct=4 dyn=p
  play resposta
arrange a b
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=dZK9bsIwFIV3P8WRuhYoECoayR268QBlv3FuQtT4R743A1IfvkoCNB3q6eizdH4sP-HTExoKDeVMJaLAs1IncJnFsX8GgwSeau4yCTJLiqFmbySGFso-RXss8MVX-1FBmGtbIMfo7d50QRSao08kAC4xB1lAVhZoHka14FUME7-p28VQEaYzqpk1PQ060aYflGfoespdYOWHMm2OQ7rvKv9kz9UWqaO5u8RcCxxKnHA644yTSaTKOcz7RQminOx2c0R0ag8G9zYltthhjwNWWGGNNb7xigP22GE7EyPstIsBhIqy2AJzonUGvzUnhkvsa9TXYNN706AlZfuyfns4VP87AA-T7aYAZbWi5BxpnAx9Y7B4rRKUE4aE-6ZijjVA6un6GG7GjxJaHsubHw&nome=guia-08-orquestra-2)

- **As madeiras:** `piccolo` (o flautim), `flute` (a flauta), `oboe` (o oboé), `clarinet` (o clarinete) e `bassoon` (o fagote). **Os metais:** `horn` (a trompa), `trumpet` (o trompete), `trombone` e `tuba`. Como nas cordas, o plural é o naipe: `horns` são quatro trompas, `trumpets` e `trombones`, três.
- **A força muda o som:** o metal `p` é quase redondo, e o `ff` rasga (a seção `a` cresce assim); a flauta `pp` tem mais ar, e a `ff` abre.
- **Cada um tem o seu jeito de soar:** o trompete brilha, a trompa é escura e redonda (e fica mais longe, com mais sala), o clarinete é oco, o oboé e o fagote são fanhosos, a flauta é quase pura, com o sopro em volta.
- **O músico respira.** Um solista que toca sem parar mais do que o fôlego dele (a tuba, uns 8 s; a flauta, 10) ganha um aviso no `--check`. O `gate=0.9` da seção `a` solta cada acorde um pouco antes do seguinte: é o respiro dos metais (sem ele, a tuba seguraria 11 segundos). Uma pausa escrita também serve, ou mais gente no naipe (`players=2`), que respira em revezamento.
- **Os jeitos de tocar:** o `staccato`, o `marcato` e o `legato`, como nas cordas; o `tremolo` vira o frulato (a língua que rola); o `mute`, nos metais, é a surdina: sem o grave, fanhosa.

## A percussão e a harpa

```ferret
# A entrada do rei: o tímpano rufa e cresce, os pratos batem, e a harpa e a celesta brilham
song tempo=72 key=Dm seed=6 room=3.2
inst timpano  timpani
inst trompas  horns
inst harpa    harp
inst celesta  celesta
inst bumbo    bassdrum
inst pratos   cymbals
chords c : i VI III VII
pattern golpe step=1/4
  bumbo  : X . . . | . . . . | . . . . | . . . .
  pratos : X . . . | . . . . | . . . . | . . . .
section rufo bars=2 chords=c
  timpano : root hold oct=3 art=tremolo dyn=pp>ff
section entrada bars=4 chords=c
  trompas : chord hold oct=3 dyn=f
  timpano : root 1/4 oct=3 dyn=f
  harpa   : strum 1/2 oct=3
  celesta : arp up 1/8 oct=5
  play golpe
arrange rufo entrada
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jVHLitwwELzrKwpyXXaY2dlNMCgQyMU_sOTalnvGJpZadMuHgfxSviI_ttiyh83jEHRQUWpVdVd_wBdwKko9oRcojw0E5dfPmCkJdL4QGEHZAj9ADFmpiKGjwvEBDMJAmmlFgSe2Quh0nAaKziRdUThm8R9P-M43_zXCmHv_AhWJ_unx5MZkBWWsfhsYN1YlZjJgEE1WueoGrKBSu-0OKtvNsZOlsCOzXudY6a1_INxiR5O5MIj2hoAGI15btG2L17Z1mUphTbjKlBlWOPvj4eywCzf4hsf1_NjufyKH3fJ_PxiHMkpashd0pOZPqE364HCPqlkiLBhk6iGh-CeQFl-Uo0yC_pZ8zp8vl7vcvuVV8fyb4hZzU8n3kovM5W_T4-H8R8G-lgZWdI44Hk61wt3XggakGXPG8fBpfXxewpnoVjN2pErpynXwrV33Bg&nome=guia-08-orquestra-3)

- **Com nota:** `timpani` (o tímpano), `harp` (a harpa), `celesta`, `glockenspiel` e `chimes` (os sinos de orquestra, o sino tubular). Tocam em qualquer linha, como o `pluck` e o `bell`, e soam até sumir.
- **Na bateria:** `bassdrum` (o bumbo da orquestra, grande e longe), `cymbals` (os pratos a dois) e `triangle` (o triângulo). Tocam só no `pattern`, com `x` e `X`, como o `kick`.
- **O rufo do tímpano** é o `art=tremolo`: os toques rápidos, nunca certinhos. Com `dyn=pp>ff`, cada toque sai mais forte que o anterior, e o rufo cresce (a seção `rufo`). Com `art=staccato`, o músico abafa a pele no fim da nota.
- **A força no tímpano muda o som:** a baqueta forte acorda os agudos da pele. O `bright=` é a baqueta: de feltro macio (0) a dura (1).
- **O glissando da harpa** é o `strum`, o acorde dedilhado, ou um `arp` bem rápido (`arp updown 1/16`).

## O instrumento de verdade: `midi=`

Os nomes da orquestra já trazem o instrumento do MIDI. O **`midi=`** troca o instrumento de uma trilha no MIDI sem mudar o som do Ferret: `inst solo flute midi=oboe` toca a flauta, e no MIDI é o oboé; `inst caixinha bell midi=celesta` toca o sino de sempre, e no MIDI é a celesta. O `--check` passa a conferir a faixa do instrumento do `midi=`.

Os nomes são os da orquestra, em inglês, como as outras palavras do Ferret: as cordas (`violin`, `viola`, `cello`, `contrabass`), a harpa (`harp`), as madeiras (`piccolo`, `flute`, `oboe`, `clarinet`, `bassoon`), os metais (`horn`, `trumpet`, `trombone`, `tuba`) e a percussão (`timpani`, `celesta`, `glockenspiel`, `chimes`; e, num instrumento de bateria, `bassdrum`, `cymbals` e `triangle`). A [referência](referencia.md#a-orquestra-a-força-os-jeitos-de-tocar-e-o-midi) tem a faixa de cada um. Fora da orquestra, o `midi=` também escreve os instrumentos dos Muse Sounds: o piano, a guitarra, o sax, o coro, a percussão (o [capítulo 9](09-os-estilos-do-mundo.md#os-muse-sounds-o-jazz-no-musescore) toca um jazz com eles).

## A força do músico: `dyn=`

No primeiro exemplo, os celos crescem do pianíssimo ao forte (`dyn=pp>f`) e os violinos do pianíssimo ao meio-forte. A nota segurada cresce por dentro, como um músico que aperta o arco.

- **Os nomes são os da partitura:** `ppp`, `pp`, `p`, `mp`, `mf`, `f`, `ff`, `fff`. Um número de 0 a 1 também vale (`dyn=0.4`).
- **No `inst`, vale a música inteira; numa linha da seção, só ali.** Com `>`, ela anda ao longo da seção, como o `cut=400>4000` do capítulo 7.
- **O `vol=` é o botão da mistura; o `dyn=` é o músico.** Nas cordas, nos sopros e no tímpano, a força muda o som: o `pp` é escuro, com o chiado do arco que mal encosta; o `ff` brilha. O volume sobe junto, uns 4 dB por degrau. Nos outros timbres, a força muda só o volume (o `mf` é o volume de sempre).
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

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jZHBSsQwEIbveYofvArLukW0EMEn8OZ9mszujradkImLu08vbcpWPYi3n58vMx-TG7wY3liKGiKjaKDcIkmgqLfouBercaA8BTBK5kGiOtPxgMJDUv94j3c---cBxhz9zsloBSfRXka1JdjakgFLqGVH8qlT2ZEZmwtHzdEQ0EIgJ7xCnHEooiMIHWXzDSrkg8O6qq0ttpsHaCi-AeXirVAIVBTxPPohOawWLSgnfKRfL5JcLg6rV4usWrDdNDN0d4XqyP3VrvufXfNt13zaRW7_063iR-3jzO9mfvoA7SufnvZ_ataZlDONB55O574A&nome=guia-08-orquestra-4)

- **`staccato`** toca metade da nota: curta e solta.
- **`marcato`** acentua: a força da nota sobe um terço, e ela solta um pouco antes.
- **`legato`** liga: cada nota vai até a próxima da mesma linha começar. As pausas escritas ficam. A flauta do primeiro exemplo canta assim.
- **`pizz`** é a corda beliscada pelo dedo, no corpo do instrumento; **`tremolo`**, o arco indo e voltando depressa, cada músico no seu ritmo (as violas da seção `b`); **`mute`**, a surdina: o som mais escuro e mais baixo. Nas cordas, os três mudam o som; nos sopros, o `tremolo` é o frulato e o `mute` é a surdina dos metais (o `pizz` não existe neles); nos outros timbres, valem só no MIDI (as violas saem como violas tocando pizzicato).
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

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=lZHLasMwEEX3-ooL3dYpeUNAhUI3_oHsx9YkEZU9QiO3Dfjjix-tybK7yxGcuTN6wpuiluRIkThSytxAQAPiZzAIDQdxnhBJleBE8ekl-FYUkRKBcAnUZTIq7RWZmyj2eMAH3-17A2V2do8k0tjN6mB8q3kRTEEXSgrMYYI1BxnYEILMsCL_PdKKVHmGUwsAl9BlNuaapIu_u50eZ5LO4slkTH2T5BQ1TvA4lyjLEueyNJFy5tQOaxE0c7Trl53BYjthjwIH7NFjiwIFVuixxgZb7NCPrwVWxijX2UsLQkVJ7Q7TSFsbLCVHhpsEB3dvbYyvzcUAMdB9rPBnqf5heVTgy-ebnY_VRXs0lBK11-GrK_MD&nome=guia-08-orquestra-5)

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
ferret castelo.ferret -o castelo.musicxml
```

Abra o `castelo.musicxml` no MuseScore Studio (Arquivo › Abrir): é a partitura da música. Cada instrumento vem na sua pauta, com a clave e a nota que o músico lê (a trompa escrita uma quinta acima), as marcas de força (`p`, `f` e o sinal do crescendo do `dyn=pp>f`), os pontos do staccato, as palavras "pizz." e "arco", e o nome de cada seção em cima. O MuseScore toca com os Muse Sounds, as gravações de orquestra dele (de graça, pelo MuseHub), e imprime. Na página, é **Arquivo › Baixar a partitura**.

Para ouvir o MuseScore tocar sem abrir o programa, e comparar com o Ferret:

```text
ferret castelo.ferret -o castelo.musicxml --musescore-check
```

O MuseScore grava `castelo_musescore.wav`, e o Ferret mede os dois sons: o volume, e cada seção em relação à música inteira. Uma seção que muda 2 dB ou mais aponta onde ouvir. No castelo, a abertura fica uns 6 dB mais fraca no MuseScore: o crescendo chega lá, mas o `pp` dele é mais baixo que o do Ferret. Ele diz também se cada parte tocou com os Muse Sounds e, se não, o conserto: o contrabaixo sozinho, por exemplo, só existe no naipe (`midi=basses`).

- **A partitura vai na grade:** o balanço (`swing=`) sai reto, com "Swing" em cima, e o dedilhado vira o sinal do arpejo. O `tempo=96>72` vira "rit.", e o MuseScore freia junto.
- **O MIDI continua:** `-o castelo.mid` leva as notas no instante em que o Ferret toca (com o balanço e o tempo solto) e a força que muda no CC1, para os programas com bibliotecas de orquestra. O MuseScore lê do MIDI só a força de cada nota; da partitura, ele toca também as marcas e o crescendo.
- **O que fica no Ferret:** o timbre, a sala e os efeitos. No Ferret, a orquestra soa pela conta dele; no MuseScore, soam as gravações dele.

## Conferir sem ouvir

- **`ferret castelo.ferret --check`** confere a faixa de cada instrumento de verdade, o fôlego de cada sopro solista e o jeito de tocar que o instrumento não tem (o `tremolo` na celesta).
- **A folha** (`--contact`) ganha a curva da força de cada instrumento que muda de força, com os nomes (`celos pp>f`): dá para ver o crescendo antes de ouvir.
- **`ferret castelo.ferret --at 3`** diz a força de cada um naquele compasso: "celos dyn=pp>f, neste compasso de mp a mf". Numa linha de grupo, ele mostra a nota de cada instrumento, um embaixo do outro.
- **Os instrumentos que brigam:** quando um instrumento some debaixo de outro na mesma altura, o `--check` avisa com a força de cada um: "o instrumento flauta (pp) some: … trompas (ff) fica 20 dB acima dele … baixe a força (dyn=) de trompas".

O exemplo inteiro, uma abertura de castelo com as cordas, as trompas, a flauta e a celesta da orquestra, está na página: **Arquivo › Exemplos › orquestra** (`exemplos/orquestra.ferret`).

**Próximo:** a referência tem cada nome e a faixa de cada instrumento, em [A orquestra](referencia.md#a-orquestra-a-força-os-jeitos-de-tocar-e-o-midi), e o que vai no [MIDI](referencia.md#para-fora-os-canais-e-o-midi). Depois, [os estilos do mundo](09-os-estilos-do-mundo.md): a música eletrônica que balança no tempo.
