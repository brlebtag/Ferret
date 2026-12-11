# 24. Para fora

> **Parte 2 · O Ferret, tudo o que ele faz.** Este capítulo usa o que [11. Ler e escrever música](11-ler-e-escrever-musica.md) conta da pauta, da partitura e do MIDI, o `midi=` e o `sound=musescore` do [capítulo 14](14-os-instrumentos-no-ferret.md) e a força e os jeitos de tocar da [orquestra](20-a-orquestra.md). Ele vem antes do capítulo 25 (*A página*).

O Ferret grava, antes de tudo, um WAV: a música pronta, com o volume medido, e o loop que emenda em si mesmo. Mas às vezes a música precisa ir para outro lugar: para um programa de mixagem, para um editor de partitura, para um músico que vai tocar de verdade.

Este capítulo mostra cada saída do Ferret, uma por uma:

| o que você quer | o comando |
|---|---|
| o som num formato menor | `-o musica.ogg` ou `-o musica.mp3` |
| um arquivo por instrumento, para mixar | `--stems` |
| as notas, para outro programa de música | `-o musica.mid` |
| a partitura, para imprimir ou para o MuseScore tocar | `-o musica.musicxml` |
| ouvir a partitura tocada pelo MuseScore | `--musescore-check` |
| um instrumento tocado pelo MuseScore, dentro da música | `sound=musescore` |

No fim, há um resumo da linha de comando inteira e do tamanho que uma música pode ter.

## O som em outro formato: OGG e MP3

O nome do arquivo depois do `-o` decide o formato. Termine em `.ogg` ou em `.mp3`, e o som sai nesse formato:

```text
ferret musica.ferret                  grava musica.wav (e musica_loop.wav)
ferret musica.ferret -o trilha.ogg    grava trilha.ogg (e trilha_loop.ogg)
ferret musica.ferret -o trilha.mp3    grava trilha.mp3 (e trilha_loop.mp3)
```

O WAV sai em 48 kHz, 16 bits, estéreo, no volume do `target=` e com os picos abaixo de −1 dBFS. O OGG e o MP3 saem desse mesmo WAV, em qualidade alta. São arquivos bem menores, bons para pôr num jogo ou mandar para alguém.

Quem faz a troca de formato é o **ffmpeg**, um programa de graça que o Ferret chama. O Ferret procura o ffmpeg em três lugares, nesta ordem:

1. no `--ffmpeg caminho`, quando você escreve no comando;
2. na variável `FERRET_FFMPEG`;
3. no `PATH` do computador (o ffmpeg instalado normalmente).

Tudo o que sai junto com a música segue o mesmo formato: o loop (`trilha_loop.ogg`), os efeitos (`trilha_moeda.ogg`) e os toques (`trilha_achou.ogg`), do [capítulo 21](21-a-forma-e-o-jogo.md).

**Sem o loop:** o `--no-loop` não grava o `_loop.wav` (nem o `_loop.ogg`, o `_loop.mp3`). Serve quando você só quer a música uma vez, do começo ao fim.

## Um arquivo por instrumento: `--stems`

Os **canais** (em inglês, *stems*) são a música separada: um arquivo por instrumento. Servem para mixar em outro programa, para um DJ, ou para ouvir um instrumento sozinho com calma.

```ferret
# Os canais: um lo-fi pequeno, com o chiado do disco. Com --stems, cada instrumento sai num arquivo
song tempo=80 key=F vinyl=0.3
inst piano  keys vol=-2
inst baixo  bass
inst bumbo  kick
inst caixa  snare vol=-6 pan=0.2
chords c : Imaj7 vi7 ii7 V7
pattern batida
  bumbo : x . . . . . . . x . x . . . . .
  caixa : . . . . x . . . . . . . x . . .
section a bars=4 chords=c
  piano : chord x . . x . . x . swing=0.6
  baixo : root 1/4
  play batida
arrange a loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=XZDBTsMwEETv_oqRuDYhlKpFkXxCQuLEjfvGMe3S2Jt6nZD-PQoJQkW79mE8zzv2Hd4UjiKx1hgCOik-GL2_DD7KBk4CBO7E1ArmZnVS4lkCikKzD7qBo5bAUXMago9ZoMSIQwCly8CjGJV4RPahF_tU4eyv9gUjx2tnq_LRzCR6piiYzxSjdLbYLnpDPAnQkOoqDKGZjezOi-CIJwI0UvILukdP0Vbl1riTpFbhUOM10OcBIx_AfMD7wfSUs08RDWVuyWC9ucaE8qamda1lsI6sbxz_idmp3mWWCEJDSe0OSx7rDNYH14u0En-7fnE82qrcz7l-vqBGEsl4uN_NcEfX3-CUEsWjB6ET6S2Zbw&nome=guia-24-para-fora-1)

<!-- figura: roll titulo="Os quatro instrumentos que viram quatro canais" largura=620 -->
![O piano no meio, o baixo embaixo e a bateria: cada um vira um arquivo](img/24-canais.svg)

Grave com `--stems`. O Ferret diz o que fez:

```text
$ ferret lofi.ferret -o lofi.ogg --stems
lofi.ogg: 16,7 s (12,0 s de música + 4,7 s de cauda), -16,0 LUFS, pico -2,6 dBFS — calculado em 1,1 s
lofi_loop.ogg: 12,0 s (do compasso 1 ao fim), sem estalo na emenda
lofi_stems/: 4 canais, um por instrumento (piano, baixo, bumbo e caixa), e o chiado do disco (_vinil), do tamanho da música — calculado em 2,9 s
  somados, dão a música (a diferença fica abaixo de -100 dB)
```

Na pasta `lofi_stems/` ficam `piano.ogg`, `baixo.ogg`, `bumbo.ogg`, `caixa.ogg` e `_vinil.ogg`. Sem o `-o`, a pasta é `musica_stems/`, com um `.wav` por instrumento.

O que você precisa saber dos canais:

- **Cada um sai no formato do `-o`** (`.wav`, `.ogg` ou `.mp3`), e todos do tamanho da música, com a cauda. Um instrumento sem nenhuma nota fica de fora.
- **Cada um leva o que é dele:** o volume (`vol=`), o lado (`pan=`), a mesa de efeitos, o `duck=`, a sala, a fita (`tape=`) e o volume final da música, com o mesmo limitador.
- **Somados, dão a música.** O Ferret soma os canais e confere: "somados, dão a música". Você pode pôr todos num programa de mixagem, no volume zero, e ouvir exatamente o WAV.
- **O chiado e os estalos do vinil** (`song vinyl=`) são um canal só deles, o `_vinil`.
- **Os canais são da música inteira.** O loop, os efeitos (`sfx`) e os toques (`stinger`) saem como sempre, ao lado.
- **Leva mais tempo:** uns três vezes o tempo da música, porque cada instrumento passa pela sala sozinho.
- **A parte do MuseScore** (`sound=musescore`, mais abaixo) também ganha o canal dela, com um aviso sobre a licença.

O `--stems` vai só com o som. Com o MIDI, a partitura ou a música do jogo, ele dá erro, porque esses já separam os instrumentos:

```text
$ ferret lofi.ferret -o lofi.mid --stems
ferret: o --stems grava o som de cada instrumento; o MIDI já tem uma trilha por instrumento. Rode um comando para cada: -o musica.mid e --stems
```

## As notas em MIDI: `-o musica.mid`

O **MIDI** não é som: é a lista das notas. Que nota, quando começa, quanto dura, com que força. Um programa de música (um DAW, o MuseScore, um teclado) lê essa lista e toca com os instrumentos dele. É o jeito de levar a sua música para um piano de verdade, ou para uma orquestra gravada.

```ferret
# Para o MIDI: duas seções, a segunda em outro tom e freando, com a flauta de verdade no midi=
song tempo=100 key=C
inst flauta  lead midi=flute
inst cordas  strings vol=-4
inst baixo   bass
inst bumbo   kick
inst chimbal hat vol=-8
chords c : I vi IV V
pattern tema step=1/8 oct=5
  flauta : 5 - 3 - 4 3 2 - | 3 - 1 - 2 - - - | 5 - 6 - 5 4 3 - | 2 - - - - - - .
pattern batida
  bumbo   : x . . . x . . . x . . . x . . .
  chimbal : . . x . . . x . . . x . . . x .
section a bars=4 chords=c
  cordas : chord hold
  baixo  : root 1/4
  play tema batida
section b bars=4 chords=c key=D tempo=100>80
  cordas : chord hold
  baixo  : root 1/4
  play tema
arrange a b
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=nVFLasNADN3PKR50G-fTJCUY3E2zyaLQVfayR4mH2KMwMw4J9D49QU-Qi5XxxCkU2kXRQujpSXqSHvBGjiB43aw3OXRHHp6vH9dP9iMQPO87qwncQrrgBEFaMHaOyWoZoZIWhF1DXSBoxomdJs2wgtZoUygvdo_A7VGK2XSKA1-KF2WsD0MRGiadyLumC5ySlThNHvDBGbv3OElTZIuUK8mcBUBJ3t-Qri0jcjDV4VZfm7akBjWFVLtSVS1Oe1TIscHJYLPFVh0pBHY2KiT4wMdiNllBqlAsFQaJOZbIMEeGBeZ4RIb3Ppoh66OsRyLnCRmWPSsiQy7Z-D6spGA0Kdx15zhj3NsvXuG-Uf4XL3rluQpGLAglOV8skDYvqtgl3TVPGGppdNSRLprDiQTMJgsFHBu6pLPc5A5ty59t-6euv5_8vJr-b5Ii58juOSpXXw&nome=guia-24-para-fora-2)

<!-- figura: roll titulo="O que vai para o MIDI: as notas, e não o som" largura=900 -->
![A flauta em cima, as cordas no meio e o baixo embaixo; na seção b, tudo sobe um tom](img/24-midi.svg)

```text
$ ferret tema.ferret -o tema.mid
tema.mid: as notas em MIDI, 5 trilhas e 116 notas, a 100 batidas por minuto (e o andamento de cada seção), em 4/4, no tom de C
  as notas: flauta (canal 1, flute), cordas (canal 2) e baixo (canal 3)
  a bateria, no canal 10: bumbo e chimbal
  só as notas: o timbre, a sala e os efeitos ficam no Ferret. No outro programa, escolha o instrumento de cada trilha (as com midi= já vão com o dele)
```

O MIDI não calcula o som: ele sai na hora.

### O que vai no MIDI

- **Uma trilha por instrumento,** com o nome dele, e uma trilha com o andamento, o compasso, o tom (a armadura) e o nome de cada seção. A seção do loop leva "(loop)".
- **O andamento de cada seção:** o `tempo=100` muda no compasso da seção; o `tempo=100>80` do exemplo muda a cada semicolcheia, no mesmo relógio do Ferret. O rubato e a fermata também vão no andamento, a cada semicolcheia.
- **O compasso e o tom de cada seção:** o `meter=7/8` muda no compasso dela, e o `key=D` do exemplo também. A armadura vai em cada trilha de notas: o MuseScore lê a de cada trilha e, sem ela, adivinha o tom.
- **Cada nota no instante em que o Ferret toca,** com o balanço (`swing=`), o tempo solto (`loose=`) e a força (`vel=`). O `x?` (a nota que toca às vezes) já vem sorteado.
- **A nota que se curva** (`3b>3`, do [capítulo 17](17-nota-por-nota.md)) vai no *pitch bend* do canal, a cada 10 ms. O bend vale o canal inteiro: as notas do mesmo instrumento que tocam junto curvam também. As **notas entre as notas** (o quarto de tom do maqam) vão como a nota inteira mais perto, com o bend.

### A orquestra no MIDI

- **O `midi=`** escolhe o instrumento da trilha. No exemplo, a flauta sai como flauta (`canal 1, flute`).
- **A força do `dyn=`** (no `inst` ou numa seção) vira a força de cada nota: a do `dyn=` no começo dela, vezes o `vel=` (o `0.8` é o normal). O `pp` dá 32, o `mf` 79 e o `ff` 111, como o MuseScore toca o p e o f da partitura.
- **A força que muda** (`dyn=pp>f`) vai também no **CC1**, a cada semicolcheia: é o controle de força das bibliotecas de orquestra.
- **O legato** encosta cada nota ligada 20 ms na seguinte, que é como as bibliotecas reconhecem a nota ligada.
- **Nas cordas,** o `pizz` e o `tremolo` trocam o instrumento da trilha (Pizzicato Strings e Tremolo Strings) e voltam na primeira nota sem eles. No trompete, o `mute` troca para o trompete com surdina.

### Os instrumentos do General MIDI

O **General MIDI** é uma lista de 128 instrumentos que todo programa conhece pelo número. Sem `midi=`, o Ferret escolhe o mais perto do timbre:

| no Ferret | no General MIDI |
|---|---|
| `pluck` | o violão de náilon |
| `bell` | a caixinha de música |
| `pad` | o pad quente |
| `keys` | o piano elétrico |
| `organ` | o órgão |
| `strings` | as cordas |
| `chip` | a onda quadrada |
| `supersaw` | a serra |
| `bass`, `wobble`, `reese`, `acid`, `sub` | o baixo de sintetizador |
| `violin`, `violins`, `cello`, `horns`, `flute`, `timpani` | o 41, o 49, o 43, o 61, o 74, o 48 (os da orquestra levam o deles) |

O `vol=` e o `pan=` do `inst` viram o volume e o lado da trilha.

**A bateria** vai no canal 10, cada peça numa nota: `kick` 36, `snare` 38, `clap` 39, `hat` 42 (46 com `decay=` longo), `cymbal` 49, `shaker` 70, `tom` de 41 a 50 (pelo `tune=`), `perc` 56 (o cowbell, com `tone=` alto) ou 63 e 64 (a conga). O `bassdrum`, o `cymbals` e o `triangle` da orquestra vão nas notas 35, 49 e 81. O `riser` não tem nota, e fica de fora.

### O que fica no Ferret

O MIDI leva **só as notas**. O timbre, a sala, a mesa de efeitos, o filtro que anda (`cut=900>5000`), o balanço do timbre (`cut=300~2400@1/8`), o `chop=` e o `glide=` ficam no Ferret. No outro programa, escolha o instrumento de cada trilha (as com `midi=` já vão com o delas).

Na página, **Arquivo › Baixar MIDI (só as notas)** baixa o mesmo arquivo.

### O MIDI no MuseScore

O MuseScore Studio abre o MIDI (Arquivo › Abrir) e escreve a partitura. As trilhas, os nomes, o andamento e o tom vêm certos. Mas:

- **o nome das seções não aparece,** porque o MuseScore não lê as marcas do MIDI;
- **o dedilhado** (`strum`) vira notas muito curtas, separadas por pausas pequenas: é o instante exato de cada corda;
- **o MuseScore escolhe o instrumento de cada pauta** pelo número da trilha (com `midi=cellos`, o violoncelo);
- **ele lê só a força de cada nota:** o CC1 fica de fora, então a nota segurada não cresce lá.

Ele também funciona na linha de comando: `MuseScore4 -o musica.pdf musica.mid` imprime, e `MuseScore4 -o musica.mp3 musica.mid` grava o som dele.

Para o MuseScore, a partitura (a próxima seção) leva bem mais.

## A partitura: `-o musica.musicxml`

O **MusicXML** é a partitura em arquivo: as pautas, as claves, a cifra, as marcas de força, os nomes das seções. O MuseScore Studio (de graça) abre, imprime e toca com os sons dele, os **Muse Sounds**, que são gravações de instrumentos de verdade.

```ferret
# Para a partitura: as cordas crescem do pp ao f, o clarinete canta, a trompa entra no fim, que freia e segura
song tempo=88 key=F
inst violinos  violins
inst violas    violas
inst celos     cellos
inst clarinete clarinet
inst trompa    horn
group cordas : violinos violas celos
chords c : I vi IV V
chords fim : IV V I I
pattern tema step=1/8
  clarinete : 1 - 3 - 5 - - 4 | 3 - 2 - 1 - - - | 6 - 5 - 4 - 3 - | 2 - - - - - - .
section a bars=4 chords=c
  cordas : chord hold dyn=pp>f
  clarinete : art=legato
  play tema
section final bars=2 chords=fim tempo=88>66 fermata=2
  cordas    : chord hold dyn=f
  celos     : art=pizz
  trompa    : root hold oct=3 dyn=mf
arrange a final
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=ZZExb-MwDIV3_YoH3Br30DQXBAbUsUC2Ttl5Mu0IZ4sqpQRIkB9fWLbrogcNoh5Ffo_gL7yTEgiRNPt8UapBCU60GS_l5HhAI4gRJGg3ELie1AfODEch0waErDJEAoeshCBo_bDBx4XRKnsCI3F3UTJJQofMQxR7OOAf3-yb8SFlXL30PkjCHKVVpgRgjibVcS9FHKNeFnW1NUeTPnsDcBYNplO5xGXAegXPqNLbuLNok-BQ44irx_GE0yK2fhjlE0444mgi5cwaxqkIKXO0z78PBt_s1HhGhRdU-IMKFXZ4lNcWVcmM54H9nN_Nfx8lv54nk9hlLwGEv6TJ7jAZsm6kLfMUDWfpGzS3YGN8bX-YIc22546yGCD2dCvWv7q3PlA_EbYLYRx52drrfo-WdaBMdruSgf_hhfy1q4kc_f1u8G0pNVQkT0Xisn0ppUNrSJVCx6DJkvkE&nome=guia-24-para-fora-3)

<!-- figura: roll titulo="A orquestra pequena: o clarinete em cima, as cordas repartidas e a trompa no fim" largura=620 -->
![O clarinete canta por cima das cordas; nos dois últimos compassos, a trompa segura a fundamental](img/24-orquestra.svg)

```text
$ ferret orquestra.ferret -o orquestra.musicxml
orquestra.musicxml: a partitura, 5 partes e 32 notas, 6 compassos de 4/4, no tom de F, a 88 batidas por minuto (e o andamento de cada seção)
  as pautas: clarinete (Clarinet in B♭, a escrita um tom acima), trompa (Horn in F, a escrita uma quinta acima), violinos (Violins), violas (Violas) e celos (Violoncellos)
  a força (dyn=) vira as marcas (p, f) e os sinais de crescendo: trompa, violinos, violas e celos
  o timbre, a sala e os efeitos ficam no Ferret: o programa de partitura toca com os sons dele
```

Como o MIDI, a partitura sai na hora, sem calcular o som.

### As pautas

- **Cada instrumento na sua pauta,** na ordem da orquestra: as madeiras em cima, os metais, a percussão, a harpa e a celesta, os outros instrumentos, e as cordas embaixo, com a chave que junta cada família. Por isso o clarinete e a trompa vêm antes dos violinos na lista, mesmo escritos depois.
- **A pauta leva o nome do `inst`** (`clarinete`) e o instrumento de verdade (o da orquestra, ou o do `midi=`), que o MuseScore usa para escolher o som.
- **A clave** vem do instrumento (o violino em sol, a viola em dó, o celo e a tuba em fá) ou, nos outros, de onde as notas caem.
- **Duas pautas** para a harpa, a celesta, o piano, o `keys`, o `organ` e o `pad`: a nota a partir do dó central vai na de cima.
- **Os instrumentos dos Muse Sounds** (`midi=piano`, `sax`, `choir`, `conga`… a lista inteira está no [capítulo 14](14-os-instrumentos-no-ferret.md)) vão com o nome que o MuseScore reconhece ("Tenor Saxophone"). O nome decide: com outro nome, ele cai no som básico.

### A nota que o músico lê

Alguns instrumentos leem uma nota e soam outra. É o **instrumento transpositor**. O clarinete em si bemol, por exemplo, soa um tom abaixo do que está escrito. A partitura do Ferret escreve o que o músico lê, como nas partituras de verdade:

<!-- figura: pauta notas="F4 A4 C5 | G4 B4 D5" legendas="fá lá dó | sol si ré" titulo="O começo do tema: o que soa (à esquerda) e o que o clarinetista lê (um tom acima)" -->
![O começo do tema do clarinete: fá, lá, dó soam; sol, si, ré estão escritos](img/24-clarinete.svg)

- o clarinete e o trompete saem escritos um tom acima do som, a trompa uma quinta acima;
- o flautim e a celesta saem uma oitava abaixo, o glockenspiel duas, e o contrabaixo uma oitava acima;
- nos dos Muse Sounds, o sax soprano um tom acima, o alto uma sexta, o tenor uma nona, o barítono uma oitava e uma sexta; a guitarra, o violão, o baixo elétrico e o tenor do coro, uma oitava acima; o corne inglês uma quinta, o clarone uma nona, e o xilofone uma oitava abaixo.

A armadura de cada um acompanha: a música do exemplo está em fá (um bemol), e o clarinete lê em sol (um sustenido).

### O tempo, a força e o jeito de tocar

- **O compasso, o tom e o andamento** de cada seção. O nome da seção vai em cima, como letra de ensaio (a do loop leva "(loop)").
- **O andamento que muda** (`tempo=88>66`) vira "rit." (ou "accel.", quando sobe). Cada tempo leva um andamento escondido, que o MuseScore toca: a partitura dura o mesmo que o Ferret.
- **O compasso que muda** vai na barra da seção, com os grupos em cima (`2+2+3` sobre o `8`).
- **O rubato** ganha a palavra "rubato" e o andamento escondido em cada tempo.
- **A fermata** vai na barra do fim da seção, em todas as pautas, e o andamento escondido segura o último tempo.
- **As figuras:** cada nota no tempo escrito, com a ligadura quando passa da barra; o `step=1/12` vira tercinas. Notas do mesmo instrumento que começam juntas e acabam em tempos diferentes vão em vozes separadas (até quatro por pauta).
- **A força** (`dyn=`): as marcas de `ppp` a `fff` onde a força muda, e o sinal de crescendo (ou diminuendo) do `dyn=pp>f`, que o MuseScore toca. Quem não tem `dyn=` não ganha marca: no exemplo, o clarinete fica sem.
- **Os jeitos de tocar** (`art=`): o ponto do `staccato`, o acento do `marcato`, a ligadura do `legato`, os três riscos do `tremolo` (também o rufo do tímpano), as palavras "pizz." e "arco", "con sord." e "senza sord." (a surdina). O `strum` vira o sinal do arpejo, a linha ondulada antes do acorde.
- **A nota que se curva** (`3b>3`) vira uma nota por ponto do caminho, ligadas pelo glissando, que o MuseScore toca. O quarto de tom leva o meio bemol ou o meio sustenido.
- **O que fica no Ferret:** o timbre, a sala e os efeitos. O `riser` não tem nota, e fica de fora.

Na página, **Arquivo › Baixar a partitura (MusicXML)** baixa o mesmo arquivo.

### A bateria e o swing

Cada peça da bateria ganha, sozinha, uma linha só. Para a bateria ficar numa pauta de cinco linhas, como a de um baterista, junte as peças num **grupo de bateria** (o [group](20-a-orquestra.md) cujo primeiro instrumento é bateria):

```ferret
# A bateria numa pauta só: o grupo de bateria vira o "Drumset" da partitura. O swing vai escrito em cima
song tempo=120 key=F swing=0.64
inst piano   keys midi=piano vol=-3
inst baixo   bass midi=ebass
inst bumbo   kick
inst caixa   snare vol=-6
inst prato   cymbal vol=-10 midi=ride
group bateria : bumbo caixa prato
chords c : ii7 V7 Imaj7 vi7
pattern levada step=1/8
  prato : x x x x x x x x
  caixa : . . x . . . x .
  bumbo : x . . . x . . .
section a bars=4 chords=c
  piano : chord . x . . . x . . oct=4
  baixo : walk 1/4
  play levada
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=VZDBSsQwEIbveYofPdvd6rKVQA6CCJ68eZ-moY7bJCVJu93n8hF8MUlTFpeBJPzzzzeTuccLWkomMMFNljDSlAjx90fCow_T6NGZq2XmQPC4ew2TjSbdocsVIXGaAlX4QDyz6zETw0QdOHkYC82WRPSuRzJ29Kp-3ONkLuqt2NW-Oh4Eu5gwMjkP5GyE5Y5VUWY_qIen4mmJl-xpKW4ek59bcrLtCmB9KoomXghAdBRMAR23ZoFS9uqLbWkoqXpfkIE7I_rgp_H6d7nBC3AtFvrLhy5CQ4K5wWeDd0vfDWZuxEgpmeAwmJk6QkxmVPXuWWBrLLHchsDGlqhQYVnP9RbYesv_ag4RjU7sHQgthagOKCMpnfusu5NFuiWigtdJHTJ53afEmYYT6l2WxoEu29yCQiDXG5D4Aw&nome=guia-24-para-fora-4)

<!-- figura: grade compassos=1 passo=1/8 insts=prato,caixa,bumbo titulo="A levada: três peças que vão juntas numa pauta só" -->
![A grade da levada: o prato em todas as colcheias, a caixa no 2 e no 4, o bumbo no 1 e no 3](img/24-bateria.svg)

```text
$ ferret jazz.ferret -o jazz.musicxml
jazz.musicxml: a partitura, 3 partes e 96 notas, 4 compassos de 4/4, no tom de F, a 120 batidas por minuto
  as pautas: piano (Piano, em duas pautas) e baixo (Electric Bass, a escrita uma oitava acima)
  a bateria numa pauta (o Drumset, que o MuseScore toca com o Drum Kit dos Muse Sounds): bateria, com bumbo, caixa e prato
  as notas vão na grade: o balanço (swing=) e o tempo solto (loose=) saem retos, e a partitura diz "Swing" em cima
  o timbre, a sala e os efeitos ficam no Ferret: o programa de partitura toca com os sons dele
```

- **O grupo de bateria** junta as peças na pauta "Drumset", cada uma na sua altura e com a sua cabeça (o `x` dos pratos), com o nome do General MIDI ("Ride Cymbal 1", "Closed Hi-Hat"), que o MuseScore reconhece. Ele não muda o som do Ferret.
- **Na bateria,** cada toque vai até o seguinte, sem passar do tempo dele: uma colcheia, e não uma semicolcheia com pausas.
- **O balanço** (`swing=0.64`) sai reto, com "Swing" em cima, que o MuseScore toca balançado: a nota do contratempo cai em 64% do tempo, como no Ferret. (Isso foi medido no MuseScore 4.7.8; outro programa de partitura pode ler de outro jeito.)
- **O tempo solto** (`loose=`) e o dedilhado saem na grade.

## Instalar o MuseScore e os Muse Sounds

O Ferret não precisa de nada instalado. O WAV, o loop, a página, o jogo, o MIDI e a partitura saem sem o MuseScore. Só duas coisas precisam dele: o `--musescore-check` (a próxima seção) e o `sound=musescore` (a seção depois dela). Sem ele, a primeira diz onde procurou, e a segunda toca a parte com o timbre do Ferret e avisa.

Para ter os dois:

1. **Baixe e instale o MuseScore Studio 4**, de graça, em https://musescore.org. O instalador do Windows e o do Mac trazem junto o **Muse Hub**, o programa que instala os sons.
2. **Abra o Muse Hub** e instale as coleções dos **Muse Sounds** que as suas músicas usam. Também são de graça. Cada uma tem uma família:

| o instrumento (`midi=`) | a coleção |
|---|---|
| as cordas (`violin`, `violins`, `cello`…) | Muse Strings |
| as madeiras e o sax (`flute`, `clarinet`, `sax`…) | Muse Woodwinds |
| os metais (`trumpet`, `horns`, `tuba`…) | Muse Brass |
| o piano e os teclados (`piano`, `upright`, `harpsichord`, `marimba`…) | Muse Keys |
| as guitarras e o baixo elétrico (`guitar`, `nylon`, `ebass`…) | Muse Guitars Vol 1 |
| a harpa | Muse Harp |
| o coro (`choir`) | Muse Choir |
| a bateria e a percussão (`conga`, o grupo da bateria…) | Muse Percussion |

Alguns instrumentos não têm Muse Sounds e tocam com o som básico do MuseScore, mesmo com tudo instalado: o contrabaixo sozinho (use o naipe, `midi=basses`), o chimbal e o prato de condução fora de um grupo de bateria, e o agogô, o cajón, o djembê e a tabla. O `--musescore-check` diz o conserto de cada um.

**Onde o Ferret procura o MuseScore:** no Windows, em `C:\Program Files\MuseScore 4\bin\MuseScore4.exe`; no Mac, em `/Applications/MuseScore 4.app`; no Linux, o `mscore` ou o `musescore` em `/usr/bin` e `/usr/local/bin`. Instalou noutro lugar? Diga onde com `--musescore caminho` (o programa ou a pasta dele), ou com a variável `FERRET_MUSESCORE`. Na página, pelo modo pasta: `npm run web -- --dir musicas/ --musescore caminho`.

**Para conferir a instalação,** toque o exemplo do coral, que tem o coro e o piano:

```text
$ ferret exemplos/coral.ferret -o coral.musicxml --musescore-check
coral.musicxml: a partitura, 3 partes e 106 notas, 8 compassos de 4/4, no tom de D, a 76 batidas por minuto
…
o MuseScore Studio tocou a partitura (coral_musescore.wav, 28,3 s), com os Muse Sounds nas 3 partes
```

"Com os Muse Sounds nas 3 partes" quer dizer que deu certo. Uma parte que tocou com o som básico aparece com a coleção que falta ("confira no Muse Hub se a coleção Muse Choir está instalada").

**A licença:** a música que você faz com os Muse Sounds é sua. O som deles, sozinho, não pode ser distribuído. Por isso o git do Ferret não leva as pastas `musica.musescore/`, onde fica o som de cada parte, e o `--stems` avisa no canal de uma parte dessas.

## O MuseScore toca, e o Ferret mede: `--musescore-check`

Você não precisa abrir o MuseScore para ouvir a partitura. Com o `--musescore-check`, junto do `-o musica.musicxml`, o MuseScore Studio 4 toca a partitura sem abrir janela, grava `musica_musescore.wav`, e o Ferret mede esse som ao lado do dele:

```text
$ ferret orquestra.ferret -o orquestra.musicxml --musescore-check
orquestra.musicxml: a partitura, 5 partes e 32 notas, …
o MuseScore Studio tocou a partitura (orquestra_musescore.wav, 19,9 s), com os Muse Sounds nas 5 partes
  o volume: -23,0 LUFS, pico -11,1 dBFS; o do Ferret: -16,0 LUFS, pico -5,0 dBFS (no volume do Ferret, o som do MuseScore precisa de +7,0 dB)
  cada seção, em relação à música inteira (dB):
                   Ferret  MuseScore
    a (1 a 4)        -1,0       -3,0
    final (5 a 6)    +1,1       +2,1
  a seção que mais muda: a, 2,0 dB mais fraca no MuseScore
```

Leia assim:

- **O volume** das duas versões, lado a lado. O MuseScore grava mais baixo; o Ferret diz quanto faltaria para ficar igual.
- **Cada seção, em relação à música inteira,** diz se a forma chegou lá: o crescendo, a seção forte e a fraca. Aqui, a seção `a` cresce do `pp`, e o `pp` do MuseScore é mais baixo que o do Ferret. Uma diferença de 2 dB ou mais aponta onde ouvir.
- **Os Muse Sounds, parte por parte.** Na mesma vez, o MuseScore toca cada parte sozinha (no primeiro compasso, meio segundo por parte), e o Ferret lê no registro dele quem tocou com os Muse Sounds. Cada parte que tocou com o **som básico** ganha uma linha, com o conserto. Numa banda pequena com um `bass` sem `midi=`, a mensagem foi esta:

```text
o MuseScore Studio tocou a partitura (banda_musescore.wav, 13,0 s), com os Muse Sounds em 3 das 4 partes; a outra tocou com o som básico dele
  baixo, com o som básico: o timbre não tem um instrumento de verdade: escreva um com midi= (piano, guitar, sax, choir, violin, cello, flute, trumpet, os da orquestra; o upright é o piano de armário, e o baixo acústico é contrabass)
```

Um instrumento que devia tocar e não tocou pede a coleção dele no Muse Hub ("confira no Muse Hub se a coleção Muse Woodwinds está instalada"). Os Muse Sounds são de graça. O chimbal sozinho (`hat` fora de um grupo de bateria) e o contrabaixo sozinho (`contrabass`) não têm som nos Muse Sounds: o conserto diz para juntar o chimbal num grupo de bateria.

**Onde está o MuseScore:** no `--musescore caminho` (o programa ou a pasta dele), na variável `FERRET_MUSESCORE` ou no lugar de sempre (no Windows, `C:\Program Files\MuseScore 4\bin\MuseScore4.exe`). Ele leva uns segundos para abrir e gravar: a banda pequena, de 13 s, levou uns 16 s, do comando ao fim.

O `--musescore-check` vai só com o `-o musica.musicxml`. Sozinho, ele diz o comando certo:

```text
$ ferret orquestra.ferret --musescore-check
ferret: o --musescore-check confere a partitura: ferret orquestra.ferret -o orquestra.musicxml --musescore-check
```

No `--json`, o `musescore.parts` traz cada parte, com o `muse` (verdadeiro ou falso) e o conserto.

## A parte do MuseScore: `sound=musescore`

O `--musescore-check` toca a partitura inteira no MuseScore. O `sound=musescore` faz outra coisa: **um instrumento só** vem do MuseScore, e o Ferret mistura ele com o resto. É o caminho para o que o Ferret não tem conta: o piano de verdade, o coro, o sax.

```ferret
# A parte do MuseScore: o piano vem dos Muse Sounds; o baixo e a sala continuam do Ferret
song tempo=76 key=G
inst piano keys midi=piano sound=musescore
inst baixo bass vol=-3
chords c : I iii IV V
section a bars=4 chords=c
  piano : arp updown 1/8 oct=4
  baixo : root hold
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=LY6xagMxEER7fcVA6hBCTBIuqEjj4CKVwf2etNiL77RiV3Livw-Xu3KYx7x5wCcqWWNkxXd3PiY1HqCoQkVx4xlZ_b_CUXvJ_gHFSPKrYBCcJkLS0qR0Wljs2YxbcC1nNJ6rxrdXXPkev4IUb9vwle-OWbLENfuyHefu7MuDFV01I7njplN8fAnpopYdCQMOEBEcTjgF59RECwgjmccdViymgE03gKyi16w_Bc9P79DU4i5gUwww1YaLTjmQGZUzg8If&nome=guia-24-para-fora-5)

Na primeira vez, o Ferret chama o MuseScore:

```text
$ ferret piano.ferret
o MuseScore tocou piano com os Muse Sounds (5,1 s): o som ficou em piano.musescore
```

- **O MuseScore toca a parte sozinha:** a partitura dela, como no `-o musica.musicxml` (o instrumento do `midi=`, a força do `dyn=`, o jeito de tocar do `art=`, o swing, o andamento e o compasso de cada seção, a curva da nota como glissando), sem a sala dele. Todas as partes de uma música vão numa vez só.
- **O som fica guardado** ao lado da música, na pasta `musica.musescore/`: um `.wav` (48 kHz, 16 bits) e um `.json` por parte. O `.json` tem a marca da partitura da parte: o MuseScore só toca de novo a parte cujas notas mudaram. Mudar o `vol=`, o `pan=`, a sala ou outra parte não chama o MuseScore. Para tocar de novo, apague a pasta.
- **O volume já vem acertado:** o Ferret mede a parte tocada pelo timbre do `inst` (com o `dyn=`) e põe o som do MuseScore no mesmo volume. O `vol=` vale por cima, como em qualquer instrumento: a música fica equilibrada com e sem o MuseScore. No `--json` do `--info`, o `musescore.gainDb` diz quanto o Ferret acertou.
- **Na mistura, a parte é um instrumento:** valem o `vol=`, o `pan=` e o `reverb=` (também numa seção), o eco, o chorus, o `duck=` (dela e dos outros), o `chop=`, a sala, o volume final, o loop, a música do jogo (`.tres`) e os canais (`--stems`). Não valem as opções do timbre (`attack=`, `cut=`, `decay=`…) nem o tempo solto (`loose=`): o MuseScore toca na grade.
- **Sem o MuseScore** (e sem o som guardado), a parte toca com o timbre do `inst` (aqui, o `keys`), e o Ferret avisa, com o conserto. Com o som guardado, o MuseScore não precisa estar no computador.
- **No `--info` e na folha,** o tipo da parte é "MuseScore" (`MuseScore (keys sem ele)`).
- **O que ainda não vale:** a bateria numa pauta (o grupo de bateria) e o `sound=` numa seção dão erro e aviso.
- **Na página,** no modo pasta (o [capítulo 25](25-a-pagina.md)), a página pede o som ao servidor, que usa o guardado ou chama o MuseScore (`npm run web -- --dir pasta --musescore caminho`). Fora do modo pasta, a parte toca com o timbre.

**A licença.** A dos Muse Sounds deixa usar a música feita com eles, e não distribuir o som avulso. A pasta `musica.musescore/` guarda o som de cada instrumento sozinho: ela fica no seu computador. O canal da parte no `--stems` também vem com um aviso:

```text
  AVISO: piano vem dos Muse Sounds. O canal de uma parte sozinha é quase o som do instrumento, e a licença deles não deixa distribuir o som avulso: use o canal para mixar, e confirme com a Muse Group antes de pôr num jogo vendido
```

Antes de pôr num jogo vendido, confirme com a Muse Group. O exemplo `exemplos/coral.ferret` tem um coro e um piano com `sound=musescore`.

## Quanto cabe

Uma trilha de jogo tem de 1 a 5 minutos, e cabe com folga. O que cresce com o tamanho da música é a memória do computador:

| o que | a memória |
|---|---|
| **gravar o som** (`-o`) | uns 75 MB por minuto de som, quase sem depender de quantos instrumentos. Uma hora cabe em uns 5 GB |
| **conferir** (`--check`, `--contact`, `--info`) | numa música curta, uns 230 MB por minuto. Quando passaria de 512 MB, a conta passa duas vezes e fica em uns 75 MB por minuto, com os mesmos números |
| **a página** | uns 300 MB por minuto com 7 instrumentos. Acima de 1 GB, ela calcula sem guardar as notas, e a barra de baixo diz "música longa" |

O `--info` diz quanto a conta gastou: `a conta: 12,6 s, pico de memória 390 MB`.

**Acima de 30 minutos, o Ferret avisa.** Nenhuma trilha chega perto disso, mas um `bars=` com zeros a mais passa fácil. O aviso vem na linha do `arrange`, com a seção que tem mais compassos:

```text
musica.ferret:12:1 aviso: a música tem 1 h 23 min (1.804 compassos). Confira o bars= da seção a e o arrange
```

**Acima de 6 h 12 min, é erro,** antes de calcular qualquer nota: o tamanho do WAV é um número de 32 bits, e não guarda mais que isso.

**Quando a memória acaba no meio da conta,** o Ferret diz o tamanho da música e o que fazer: conferir o `bars=` e o `arrange`, ou gravar a música em trechos.

## A linha de comando, inteira

Cada comando do Ferret aparece num capítulo. Aqui estão todos juntos:

| opção | o que faz | onde |
|---|---|---|
| `-o arquivo` | onde gravar. O fim do nome diz o formato: `.wav`, `.ogg`, `.mp3`, `.tres`, `.mid` ou `.musicxml` | aqui e no [21](21-a-forma-e-o-jogo.md) |
| `--stems` | um arquivo por instrumento | [aqui](#um-arquivo-por-instrumento---stems) |
| `--ffmpeg caminho` | onde está o ffmpeg | [aqui](#o-som-em-outro-formato-ogg-e-mp3) |
| `--musescore-check` | o MuseScore toca a partitura, e o Ferret mede | [aqui](#o-musescore-toca-e-o-ferret-mede---musescore-check) |
| `--musescore caminho` | onde está o MuseScore Studio 4 | aqui |
| `--godot-check`, `--ouvir`, `--godot caminho` | o Godot abre a música do jogo, toca e compara | [21](21-a-forma-e-o-jogo.md) |
| `--check`, `--contact`, `--info`, `--at`, `--diff` | conferir sem ouvir | [22](22-conferir-sem-ouvir.md) |
| `--notes` | a conversa | [23](23-a-conversa-no-arquivo.md) |
| `--json` | a resposta num objeto JSON | logo abaixo |
| `--no-loop` | não grava o `_loop` | [aqui](#o-som-em-outro-formato-ogg-e-mp3) |
| `-q` | quieto: só erros e avisos | logo abaixo |
| `--version` | a versão | |
| `-h`, `--help` | a ajuda | |

**O código sem arquivo.** O `-e` toca o código escrito no próprio comando, com `;` no lugar de cada quebra de linha. O `-` lê da entrada padrão:

```text
ferret -e "song tempo=90;inst s bell;chords c : i;section a bars=1 chords=c;  s : arp up 1/8;arrange a" -o teste.wav
ferret - -o teste.wav < musica.ferret
```

**O `--json` ao gravar.** Junto das conferências, o `--json` junta as respostas num objeto só (o [capítulo 22](22-conferir-sem-ouvir.md) mostra). Ao gravar, ele diz o que gravou: o arquivo, a duração, o volume e o tempo em que cada seção começa (para o [filme do Weasel](21-a-forma-e-o-jogo.md)), e os efeitos:

```text
$ ferret fora.ferret -o fora.wav --no-loop --json
{
  "file": "fora.ferret",
  "warnings": [],
  "wav": {
    "path": "fora.wav",
    "songSec": 10,
    "tailSec": 4.7,
    "lufs": -16,
    "peak": -3.08,
    "tempo": 96,
    "meter": "4/4",
    "bars": 4,
    "barSec": 2.5,
    "sections": [
      {
        "name": "a",
        "bar": 1,
        "bars": 4,
        "sec": 0
      }
    ]
  }
}
```

**A saída do comando** é `0` quando deu certo, `1` com erro no código e `2` com erro no comando. Um script sabe, por ela, se pode seguir.

### O Ferret não ignora nada calado

Quando um comando não faz sentido, o Ferret diz, e diz o certo:

- **Um arquivo por vez.** Dois arquivos no mesmo comando dão erro: "um arquivo por vez: recebi a.ferret e b.ferret".
- **O `-o` vale só para gravar.** Numa conferência, ele fica de fora, com um aviso: "o -o x.wav ficou de fora: ele vale só para gravar o som, e a conferência não grava som". O `--stems` também.
- **Um `-o` com outro fim** dá erro, com o nome certo. O `-o olhar.png` lembra que a folha é `--contact olhar.png`.
- **O `--stems` vai com o som** (`.wav`, `.ogg`, `.mp3`), e não com o `.tres`, o `.mid` ou o `.musicxml`.
- **O `--ouvir` vai com o `--godot-check`,** e o `--musescore-check` vai com o `-o musica.musicxml`, e não junto das conferências.
- **O `--ffmpeg`, o `--godot` e o `--musescore`** que não servem ao comando ficam de fora, com um aviso: "o --ffmpeg ficou de fora: ele vale só para gravar .ogg, .mp3 ou .tres".
- **Uma opção repetida** vale a última, com um aviso: "o --at aparece mais de uma vez; vale o último (--at 3)".
- **Um arquivo só de efeitos** (sem `section` nem `arrange`) grava os efeitos, e o `--check` confere; as outras conferências dizem que ele não tem música.

## Em resumo

| o que | o comando | o que sai |
|---|---|---|
| o som menor | `-o trilha.ogg`, `-o trilha.mp3` | o OGG ou o MP3, pelo ffmpeg (`--ffmpeg`, `FERRET_FFMPEG`) |
| sem o loop | `--no-loop` | só a música, sem o `_loop` |
| os canais | `--stems` | `musica_stems/`, um arquivo por instrumento e o `_vinil`; somados, dão a música |
| as notas | `-o musica.mid` | uma trilha por instrumento, o andamento, o tom, a força (`dyn=`, CC1) e o `midi=` |
| a partitura | `-o musica.musicxml` | as pautas, as claves, a nota que o músico lê, a força, os jeitos de tocar, o "Swing" |
| a bateria numa pauta | `group bateria : bumbo caixa prato` | o "Drumset" da partitura |
| ouvir a partitura | `--musescore-check` (`--musescore caminho`, `FERRET_MUSESCORE`) | `musica_musescore.wav` e o volume de cada seção, ao lado do Ferret |
| uma parte do MuseScore | `inst piano keys midi=piano sound=musescore` | o som dela, guardado em `musica.musescore/` |
| o código direto | `-e "…"`, `-` | sem arquivo |
| quieto, versão, ajuda | `-q`, `--version`, `-h` | |

## Para experimentar

1. Grave o exemplo dos canais com `--stems` e abra os cinco arquivos num programa de áudio (o Audacity, de graça). Cale um por um e ouça o que cada instrumento faz.
2. No exemplo do MIDI, troque `midi=flute` por `midi=sax`, grave o `.mid` e abra no MuseScore. A trilha da melodia vira um saxofone.
3. Na partitura da orquestra, troque o `clarinet` por `flute` e grave de novo: a pauta da flauta sai escrita na altura do som, sem a transposição.
4. No exemplo da bateria, tire a linha `group bateria : bumbo caixa prato` e grave a partitura de novo. As três peças viram três linhas separadas.
5. Se você tem o MuseScore Studio, rode o `--musescore-check` na orquestra e compare o volume de cada seção. Depois troque o `dyn=pp>f` por `dyn=mp>f` e veja a seção `a` mudar.

**Próximo:** [25. A página](25-a-pagina.md).
