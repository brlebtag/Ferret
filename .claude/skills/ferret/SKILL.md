---
name: ferret
description: Compor, conferir e exportar música no Ferret, a linguagem de música por código deste repositório (arquivos .ferret), e conversar com o usuário pelo próprio arquivo (note, ask, choose, lock, --notes, --diff HEAD). Use sempre que for criar ou mudar um .ferret, fazer a trilha de um jogo (o WAV e o loop sem emenda), conferir como uma música soa sem ouvir, ou responder ao que o usuário apontou na música. Não é para mudar o código do próprio Ferret (js/, cli/): para isso, siga o CLAUDE.md.
---

# Compor no Ferret

O Ferret é uma linguagem de música. Cada linha de um `.ferret` é uma ordem: o tom, um instrumento, os acordes, as notas de um trecho, a ordem dos trechos. A linha de comando transforma o arquivo num WAV medido (e num `_loop.wav` que emenda em si mesmo) e, para conferir, em texto e imagem.

**Você não ouve. O usuário ouve.** O seu trabalho é escrever, conferir pelas medidas e só então pedir para ele ouvir. O que ele ouviu volta pelo próprio arquivo.

## O ciclo: escrever, conferir, pedir escuta

Da raiz do repositório:

```bash
node cli/ferret.js musica.ferret --check          # os avisos da escrita e do som (nada é gravado)
node cli/ferret.js musica.ferret --contact        # a folha de conferência, musica.png: LEIA a imagem
node cli/ferret.js musica.ferret --info           # duração, volume, cada seção e cada instrumento, e a memória da conta
node cli/ferret.js musica.ferret --at 9           # o compasso 9: as linhas que tocam ali e quem soa mais
node cli/ferret.js musica.ferret --contact trecho.png --bars 9..12   # a folha só desses compassos: o zoom do trecho (LEIA o PNG)
node cli/ferret.js musica.ferret --diff antes.ferret   # o que mudou, em notas e em som
node cli/ferret.js musica.ferret --diff HEAD      # o que mudou desde o último commit (o que o usuário fez)
node cli/ferret.js musica.ferret --notes          # a conversa: o que o usuário apontou e respondeu
node cli/ferret.js musica.ferret --info --json    # os mesmos números, em JSON
node cli/ferret.js musica.ferret                  # grava musica.wav (e musica_loop.wav, com loop=)
node cli/ferret.js musica.ferret -o musica.ogg     # o mesmo em OGG (ou .mp3), pelo ffmpeg
node cli/ferret.js musica.ferret -o godot/musica.tres --godot-check --ouvir   # a música do jogo (Godot 4), tocada e comparada
node cli/ferret.js musica.ferret -o musica.musicxml --musescore-check   # a partitura; o MuseScore toca e o Ferret mede
node cli/ferret.js sons.ferret                    # os efeitos (sfx, stinger): sons_moeda_1.wav…, sons_achou.wav
```

1. **`--check` sem aviso**, ou cada aviso entendido. Os avisos dizem a linha e o conserto.
2. **`--contact` e leia o PNG** com a ferramenta Read: as notas onde deviam estar, o grave sem bloco amarelo no espectrograma, o volume sem buracos, a melodia por cima.
3. **Mudou um detalhe? Confira que só ele mudou:** copie o arquivo antes (fora da pasta da música) e rode `--diff antes.ferret`. "as notas: as mesmas" e "o som: igual, amostra por amostra" querem dizer que nada mudou.
4. **Só então peça para o usuário ouvir**, com o link da página (abaixo) e o que ouvir: "os compassos 9 a 12, a harpa entrando".

O que nenhuma medida responde é gosto: se a música combina com a cena. Isso é o usuário quem diz.

## A linguagem numa página

```ferret
# Floresta: quatro compassos em lá menor, em loop
song tempo=96 key=Am seed=3 target=-16 room=2.4

inst harpa pluck decay=1.8 reverb=0.3
inst sino bell decay=1.8 vol=-2
inst baixo bass
inst bumbo kick

chords roda : i VI III VII

pattern batida
  bumbo : x . . . . . . . x . x . . . . .
pattern tema step=1/8 oct=5
  sino : 5 - 4 3 1 - - . | 6 - 5 4 3 - - .

section a bars=4 chords=roda
  harpa : arp up 1/8
  baixo : root 1/4
  play batida tema

arrange a loop=a
```

- **Graus** (`5`, `7#`, `3'` uma oitava acima, `7,` abaixo) ou nomes (`A4`); `-` segura, `.` espera, `|` separa os compassos. **A nota que se curva:** `3b>3` sai do `3b` e chega no `3` durante a nota (o bend do blues), `5>6>5` sobe e volta, `Eb4>E4` com nomes; `bend=0.12` (no pattern ou na linha) diz em quantos segundos chega (sem ele, num quarto da nota). Curva no `synth` e nos nomes prontos dele, no `fm`, no `pluck`, no `pad`, no `bass`, nas cordas e nos sopros; o `bell`, a `harp` e a percussão da orquestra tocam só a primeira (o `--check` avisa). O aviso da nota fora do tom olha onde a curva chega. O `--at` escreve `C5>C#5`; a folha desenha a curva; o MIDI vai no pitch bend (o canal inteiro curva junto) e a partitura, no glissando.
- **Geradores** na `section`: `chord hold`, `chord 1/4`, `arp up 1/8` (`down`, `updown`), `root 1/4`, `walk 1/4` (o baixo que anda até o acorde seguinte), `strum 1/4` (dedilhado). Com um ritmo: `chord x . . x . . x .` (`-` segura; também `strum` e `root`). Toda duração aceita a pontuada e a tercina: `chord 1/4.`, `arp up 1/8t`, `step=1/8t`.
- **Os acordes da lista:** `C/E` ou `I/3` trocam o baixo (o `root` e o `walk` tocam o mi); `IV,V` põe dois acordes num compasso, meio compasso cada.
- **A harmonia e a forma:** `song key=D mode=dorian` (`phrygian`, `lydian`, `mixolydian`, `locrian`, `harmonic`, `melodic`; os maqams `rast`, `bayati`, `saba`, `hijaz`, `nahawand`, `kurd`, com o quarto de tom, e os ragas `bhairav`, `yaman`, `kafi`); `song tuning=pelog` (ou `slendro`, as notas do gamelão; `just`, a afinação justa). O quarto de tom aparece como `E½b4` / `F½#4` no `--at`; o acorde fica na nota inteira, e o maqam pede o bordão (`root hold`); os acordes `11`, `13`, `7b9`, `7#9`, `m7b5` (`ø`); `pattern … follow=chord` (os graus contam do acorde do compasso: uma linha de baixo serve para todos; `ahead=1/8` troca de acorde uma colcheia antes, o baixo da salsa e do jazz); `mode=pentatonic` e `mode=blues` seguem o `m` do tom (o `4#` do blues não dá aviso); `play tema up=2` (o tema dois graus acima, sem copiar); `section b key=E tempo=96` (ou `tempo=96>70`, que freia; no `-o .tres`, o Ferret avisa que a troca no meio desse trecho não cai no compasso). Com andamento nas seções, conte os compassos pelo `--at` e pela folha, não pela conta de segundos. **O compasso de uma seção:** `section danca meter=7/8 beats=2+2+3` (o pattern dela conta sete colcheias; os grupos acentuam o acorde, o arpejo e o `euclid`); `rubato=0.2` (no `song` ou na seção) faz o andamento respirar, e cada frase de quatro compassos dura o mesmo; `fermata=2` segura o último tempo da seção. O `--at` diz `em 7/8 (2+2+3)`, e a folha põe o compasso na faixa da seção.
- **O ritmo:** `swing=0.6` no `song` (ou num pattern, numa linha) dá o balanço; `x3` é o rufo, `x?` toca às vezes (`x?0.3`), `euclid 3 8` é uma linha de bateria inteira, `rhythm samba` também (a parte do instrumento no ritmo: `samba`, `partido`, `baiao`, `son 2-3`, `rumba`, `tresillo`, `bossa`, `onedrop`, `dembow`, `bulerias`; `rhythm samba segunda` escolhe a parte; o `--at` mostra a parte em `x` e `.`) e `loose=8ms` solta o tempo. A folha mostra as notas onde elas soam.
- **O timbre numa seção:** `baixo : root 1/8 cut=500>2500` (ou uma linha só do timbre, `caixa : vol=-24>-8`) vale só naquela seção, e `a>b` vai de um ao outro ao longo dela. O número é o valor, não uma soma. A folha ganha uma faixa por curva, e o `--at N` diz de quanto a quanto ela vai no compasso. Com loop, o Ferret avisa se a volta salta de timbre.
- **`#` é comentário** só no começo ou depois de um espaço (`7#` é sustenido).
- A referência completa: `docs/guia/referencia.md`.

## Os timbres e o que soa bem

| tipo | uso | a faixa boa |
|---|---|---|
| `pluck` | harpa, violão, pizzicato: arpejos e melodias | C2 a C7 |
| `bell` | caixinha de música: melodia por cima | G3 a C8 |
| `pad` | o tapete longo: `chord hold` | C2 a C7 |
| `bass` | o baixo: `root 1/4` ou um pattern | C1 a C4 |
| `synth` `fm` | as máquinas: `wave=` (saw, square, triangle, sine, noise), `glide=`, `vibrato=`; o `fm` com `ratio=` e `index=` | C1 a C8 |
| `lead` | a melodia de sintetizador | C3 a C7 |
| `keys` `organ` `strings` | piano elétrico, órgão, cordas: os acordes | C2 a C7 |
| `chip` | a onda quadrada do videogame (o baixo: `wave=triangle`) | C2 a C8 |
| `supersaw` | as sete serras do trance: o tapete (com `chop=`) e a melodia | C2 a C7 |
| `wobble` `reese` | o baixo do dubstep (já balança: `cut=250~2400@1/8`) e o grave desafinado do drum and bass | C1 a C4 |
| `acid` | o 303: a força é o acento (`vel=0.4..1`: a nota forte abre o filtro) | E1 a C5 |
| `sub` | o grave longo do trap (o 808), que escorrega de uma nota à outra | A0 a G3 |
| `kick` `snare` `clap` `hat` | a bateria, só em pattern (`x`, `X` forte) | — |
| `tom` `cymbal` `shaker` `perc` `riser` | tom, prato, chocalho, conga e cowbell (`perc tone=`), o ruído que sobe (`x - - -` segura) | — |
| `surdo` `zabumba` `alfaia` `tamborim` `pandeiro` `cuica` `agogo` `conga` `bongo` `cajon` `djembe` `tabla` `darbuka` `bodhran` `taiko` `shime` `tsuzumi` `kane` `hyoshigi` `kakegoe` | a percussão do Brasil e do mundo (os cinco últimos, do Japão: o tambor pequeno, o de ombro, que sobe depois do toque, o sininho de mão, os blocos de madeira e o grito, `X` "iyo", `x` "ho"; `tune=` é a altura da voz): o `X` é o toque aberto (o grave, o centro), o `x` o abafado (o agudo, a borda); a cuíca soa o tamanho da nota (`x - -`) | `tune=`, `decay=`, `tone=` |
| `violin` `viola` `cello` `contrabass` | as cordas da orquestra, com arco; no plural (`violins` `violas` `cellos` `basses`), o naipe de 6, 4, 4 e 3 (`players=`) | a do instrumento: G3 a E7, C3 a E6, C2 a A5, E1 a G4 |
| `piccolo` `flute` `oboe` `clarinet` `bassoon` | as madeiras da orquestra (solistas; `players=` faz o naipe) | D5 a C8, C4 a C7, Bb3 a G6, D3 a Bb6, Bb1 a Eb5 |
| `horn` `trumpet` `trombone` `tuba` | os metais da orquestra; no plural (`horns` `trumpets` `trombones`), o naipe de 4, 3 e 3 | B1 a F5, E3 a C6, E2 a D5, D1 a F4 |
| `timpani` `harp` `celesta` `glockenspiel` `chimes` | a percussão da orquestra com nota e a harpa (`decay=`, `bright=`) | D2 a C4, C1 a G7, C4 a C8, G5 a C8, C4 a F5 |
| `bassdrum` `cymbals` `triangle` | o bumbo, os pratos a dois e o triângulo da orquestra: bateria, só no pattern | |
| `guitar` | a guitarra elétrica: `drive=` é o amplificador (0 limpo, 3 suja, 8 o metal; o acorde distorce junto); `chord power x x x x` é o acorde de quinta; `art=mute`, o abafado | E2 a D6 |
| `nylon` `steel` `cavaco` `banjo` `mandolin` `sitar` `koto` `shamisen` `oud` `kalimba` | as cordas beliscadas, com o corpo de cada uma (`decay=`, `bright=`; o sitar com `buzz=`, a ponte que zumbe; o shamisen com `tone=`, a batida da palheta na pele, `buzz=`, o zumbido do grave, e `art=legato`, a nota da mão esquerda, sem a batida). O fim da nota escrita abafa a corda: `1 - - -` soa mais que `1 . . .` | E2 a B5, E2 a B5, D4 a A6, C3 a E6, G3 a G6, C3 a C6, G3 a F6, C3 a C6, E2 a F5, C4 a E6 |
| `vox` | a voz sem letra (o "aah"): `vowel=` a, e, i, o, u (ou 0 a 4; numa seção, `vowel=a>o` anda), `players=8`, `vibrato=0.2`, `attack=0.18`, `release=0.35`. Não canta palavras: a letra é `midi=choir sound=musescore` | C2 a C6 |
| `sax` `accordion` `bandoneon` `harmonica` `bagpipe` `panflute` `shakuhachi` | os sopros populares, com as opções dos sopros da orquestra: o sax (`voice=soprano/alto/tenor/baritone`), a sanfona (`musette=14`, em centésimos), o bandoneón, a gaita de boca (curva a nota), a gaita de foles (o bordão é outro inst, na nota segurada), a flauta de pã e o shakuhachi (`muraiki=0.8`, de 0 a 1: o sopro forte, que estoura; a nota fraca e a ligada não estouram; para misturar com o calmo, dois inst). A sanfona, o bandoneón e a gaita de foles não respiram nem curvam a nota | sax: a do naipe; F2 a A6, C2 a G6, C4 a C7, A2 a A5, C4 a C7, D4 a E6 |
| `shinobue` `nohkan` `hichiriki` `sho` `kokyu` `biwa` | os do Japão: a flauta do festival, a do teatro nô e a palheta da corte (as duas entram por baixo da nota; com `art=legato`, já no lugar), o órgão de boca (`chord hold` em `sus2`/`sus4`; não respira nem curva a nota), o shamisen com arco (`art=pizz` vale) e o alaúde (`tone=`, a palheta na madeira; `buzz=`, o zumbido) | A4 a D7, C5 a D7, G4 a A5, A4 a F#6, A3 a E6, E2 a E5 |
| `piano` | o piano acústico: `pedal=1` (a corda soa até sumir; `0.5`, o meio pedal), `decay=12`; a força acende os agudos. Não curva a nota | A0 a C8 |
| `harpsichord` `clavinet` `marimba` `vibraphone` `xylophone` `gamelan` `gong` `rin` | o cravo, o clavinete (o funk; `art=mute`), a marimba, o vibrafone (`motor=4.5`; `0` desliga), o xilofone, o metalofone do gamelão (duas barras que batem), o gongo e o rin (a tigela do templo) | F1 a F6, F1 a F6, A2 a C7, F3 a F6, F4 a C8, G3 a E6, C2 a C5, C4 a C7 |

- **Para fora:** `--stems` grava, além do WAV, um arquivo por instrumento em `musica_stems/` (o `_vinil` é o chiado do disco); a linha "somados, dão a música" é a conferência. `-o musica.mid` grava só as notas (não calcula o som): confira na saída as trilhas, os canais e o que ficou de fora (o `riser`). Não vão com o `.tres`. `-o musica.musicxml` grava a partitura (para o MuseScore Studio): a saída diz as pautas, a escrita de quem transpõe e quem ganhou as marcas de força; com `--musescore-check`, o MuseScore grava `musica_musescore.wav` e o Ferret compara cada seção (2 dB ou mais: peça para o usuário ouvir ali) e diz quantas partes tocaram com os Muse Sounds.
- **A orquestra:** cada instrumento dela é um timbre (`inst violinos violins`, `inst solo cello`, `inst trompas horns`, `inst flauta flute`, `inst timpano timpani`, `inst bumbo bassdrum`): o som, o lugar no palco (`pan=` e `reverb=` padrão), a faixa do `--check` e o MIDI vêm com o nome. Para outro instrumento no MIDI, `midi=oboe` dá à trilha do MIDI o instrumento de verdade (o som do Ferret não muda) e faz o `--check` usar a faixa dele ("os celos não descem abaixo de C2"). `dyn=pp>f` (de `ppp` a `fff`, no `inst` ou numa linha da seção) é a força do músico: nas cordas, nos sopros e no tímpano, muda o brilho e o volume (o metal `ff` rasga); nos outros timbres, uns 4 dB por degrau, com o `mf` no volume de sempre; no MIDI, vai na força de cada nota e no CC1. `art=` é o jeito de tocar: `staccato` (metade), `marcato` (mais forte e curto), `legato` (liga até a próxima nota da linha; nas cordas, sem arco novo); nas cordas, `pizz`, `tremolo` e `mute` mudam o som; nos sopros, `tremolo` é o frulato e `mute` a surdina dos metais; no tímpano, `tremolo` é o rufo (com `dyn=pp>ff`, ele cresce) e `staccato` abafa a pele; nos outros, só o MIDI. Um naipe de 6 custa uns 11 ms de conta por segundo de nota: numa música longa, `players=` menor. **O sopro solista respira:** o `--check` avisa de quem toca sem pausa além do fôlego (a tuba, uns 8 s; a flauta, 10); numa linha de gerador, `gate=0.9` dá o respiro (o `legato` engole pausas curtas). A tuba fica uns 3 dB abaixo dos outros solistas, para casar com os naipes de metais no grupo. `root hold` segura a fundamental. Do MIDI, o MuseScore lê só a força de cada nota (a nota longa que cresce chega lá no tamanho do começo); da partitura (`.musicxml`), ele toca as marcas e o crescendo.
- **Os Muse Sounds (para o MuseScore):** `midi=` aceita também `piano`, `upright`, `harpsichord`, `wurly`, `hammond`, `guitar`, `nylon`, `steel`, `ebass`, `sax` e `choir` (com `voice=`: o sax `soprano`/`alto`/`tenor`/`baritone`, sem ele o alto; o coro `soprano`/`alto`/`tenor`/`bass`/`women`/`men`, obrigatório, e o coro inteiro é um `group` de naipes), `marimba`, `vibraphone`, `xylophone`, `englishhorn`, `bassclarinet`; num instrumento de bateria, a percussão (`conga`, `bongo`, `timbales`, `cuica`, `claves`, `guiro`, `maracas`, `cabasa`, `tambourine`, `castanets`, `cowbell`, `woodblock`, `taiko`, `tamtam`, cada uma na sua pauta) e as peças `ride` e `rim`. O som do Ferret não muda: o `inst` continua com o timbre escrito. `group bateria : bumbo caixa chimbal` (o primeiro do grupo é bateria) junta as peças numa pauta "Drumset"; ele não toca numa seção. Depois de `-o musica.musicxml --musescore-check`, leia as linhas "com o som básico": cada uma diz o conserto (o `hat` e o `ride` sozinhos e o `contrabass` sozinho não têm Muse Sounds: use o grupo de bateria e o `midi=basses`; um timbre sem `midi=` não tem instrumento de verdade). O MuseScore 4 precisa estar instalado; sem ele, o comando diz onde achar.
- **O som do MuseScore na mistura:** `sound=musescore` no `inst` (com o `midi=` do instrumento de verdade) faz o MuseScore tocar aquela parte com os Muse Sounds, e o Ferret mistura com o resto: o `vol=`, o `pan=`, a sala, o eco, o `duck=`, o loop, o `.tres` e o `--stems` valem; as opções do timbre e o `loose=` não. O som fica em `musica.musescore/`, ao lado da música; o MuseScore só toca de novo a parte cujas notas mudaram (o `vol=` não pede). O volume já vem no do timbre: acerte com o `vol=`, como sempre. Sem o MuseScore e sem o som guardado, a parte toca com o timbre e o Ferret avisa ("tocou com o som da conta"): leia o aviso antes de pedir para o usuário ouvir. No modo pasta, a página pede o som ao servidor (`--musescore caminho` no `web.js`, se o MuseScore não estiver no lugar de sempre). Sem o MuseScore instalado (o aviso "não achei o MuseScore Studio: procurei em …"), não escreva `sound=musescore`: diga ao usuário que ele é opcional e que o capítulo 24 do guia ensina a instalar. O canal de uma parte dessas, no `--stems`, sai com o aviso da licença: não ponha o som avulso no jogo sem o usuário confirmar com a Muse Group. Exemplo: `exemplos/coral.ferret`.
- **A orquestração por regra:** `group cordas : violinos violas celos baixos`, e na seção `cordas : chord hold dyn=p>mf`: cada um pega uma nota do acorde na faixa do instrumento de verdade (o tipo da orquestra ou o `midi=`) (o grave na fundamental, a terça sem dobrar, a voz que anda menos). Não escreva à mão a voz de cada instrumento: use o grupo, e confira com `--at N` (a nota de cada um). `play tema with=flauta up=7` toca o tema na flauta sem copiar o pattern; com outro `play tema`, a melodia sai dobrada. O aviso de instrumentos que brigam diz a força de cada um (`flauta (pp)` debaixo de `trompas (ff)`): acerte com o `dyn=` antes do `vol=`.
- **O som que balança** (qualquer `inst`, ou numa linha da seção): `cut=300~2400@1/8` vai e volta a cada colcheia, no compasso da música; vale no `cut=`, `res=`, `vol=`, `pan=` e `echo.mix=`. O jeito é o `lfo=` (`sine` `tri` `square` `saw` `down` `random`), um por instrumento (o da seção vale ali para todos os balanços dele). Numa seção, `@1/8>1/32` acelera. `chop=x.xx.xx.x.xx.xx.` recorta o volume (`x?` sorteia; `chop=x` abre tudo). Com loop, use um tempo de volta que caiba nos compassos do loop, senão o `--check` avisa que o balanço não fecha a volta. Confira na folha (a onda na faixa da opção; a faixa do `chop`) e com `--at N` (quantas voltas no compasso). No MIDI e na partitura, só as notas.
- **A mesa de efeitos** (qualquer `inst`): `echo=1/8.` (`echo.mix=`, `echo.feedback=`; o `--check` avisa quando o eco embola), `duck=bumbo` (a folha mostra a faixa do duck), `chorus=`, `crush=`, `drive=`. No `song`: `tape=` e `vinyl=`. Numa seção, só `echo.mix=`, `drive=` e `crush=`.
- **O volume final é medido:** a música é levada ao `target=` (−16 LUFS, a meta de jogo). O `vol=` de cada instrumento é o equilíbrio entre eles.
- **Dois instrumentos na mesma faixa brigam:** o `--check` diz os compassos e quem cobre quem. Mude a oitava (`oct=`) de um deles ou baixe o outro: o aviso diz quantos dB e o `vol=` que fica. **Marque a melodia com `role=lead`** no `inst` (ou `flauta : role=lead` numa seção): ela conta com 9 dB e um compasso, e a folha desenha as notas dela com um contorno claro. O grave que embola (duas notas a uma terça ou menos, lá embaixo) também dá aviso: suba os acordes e deixe o grave para o baixo.
- **A força sorteada** (`vel=0.4..0.7`) sai do `seed=` e do número da linha: o mesmo arquivo dá sempre o mesmo som.

## A conversa com o usuário

O usuário ouve na página e escreve no mesmo arquivo. A conversa fica no código, em quatro linhas que não mudam o som (menos o `choose`):

```text
note 9..12 "a harpa some"                      o usuário aponta um trecho
note 9..12 "a harpa some" done="subi a harpa"  você resolveu
ask 9..12 "o tema aparece por cima?"           você pergunta
ask 9..12 "…" answer="não, some no 11"         ele respondeu
pattern tema:b … / choose tema a b use=b       versões, para ele escolher
pattern tema step=1/8 lock                     o que ele já aprovou
```

**Comece pelo `--notes`.** Ele separa o que é **para você** (as notas abertas e os pedidos respondidos) do que **espera o usuário**, e diz, para cada trecho, o volume de cada instrumento e as linhas que tocam ali.

**Para resolver uma nota:**
1. Leia o que toca ali (`--notes` já mostra; `--at 9` dá as notas; `--contact trecho.png --bars 9..12` dá a imagem do trecho).
2. Mude o código, confira (`--check`, a folha) e veja com `--diff antes.ferret` que mudou o que devia.
3. Marque a nota: `done="subi a harpa 3 dB e tirei o pad do 11"`, curto, dizendo o que mudou. **Não apague a nota:** quem apaga é o usuário, depois de ouvir. Se ele tirar o `done`, ela voltou para você.

**Para perguntar (`ask`):** só o que nenhuma medida responde, e depois de o `--check` e a folha estarem limpos. Uma pergunta por linha, que se responda com sim ou não, sobre poucos compassos. A página toca aquele trecho e tem os botões **sim** e **não**. A resposta chega no `answer=`.

**Para oferecer versões:** escreva o `pattern tema:b` (e `:c`) ao lado do `pattern tema` e um `choose tema a b`. O usuário troca na página, tocando, e a escolha fica no `use=`. As versões que perderam só saem quando ele disser.

**O `lock` é do usuário.** Não mude uma linha travada (nem as linhas recuadas de um `pattern` ou `section` travado) sem perguntar antes. O `--diff` avisa no alto ("atenção: mudou o que estava travado") quando algo travado mudou.

**Depois que o usuário mexeu:** grave as suas versões no git (o commit é quando o usuário pedir); assim, `--diff HEAD` mostra só o que ele fez, em notas e em som.

**Linhas novas da conversa vão no fim do arquivo.** A força sorteada usa o número da linha: uma linha no meio muda a força das notas de baixo. Pelo mesmo motivo, ao apagar uma linha no meio, deixe uma linha vazia no lugar, ou confira com `--diff` (ele diz "só a força mudou").

## Trabalhar ao vivo com o usuário

- `npm run web -- --dir pasta` abre a página com os `.ferret` da pasta. O que você grava aparece lá na hora, tocando do mesmo compasso; o que ele muda vai para o disco.
- **Leia de novo do disco antes de mudar** um arquivo que ele pode ter mexido: a página grava meio segundo depois de cada mudança dele.
- Um link direto: `http://localhost:5318/#caminho/da/musica.ferret`.

## Números para um programa: `--json`

Com `--json`, o `--check`, o `--info`, o `--at`, o `--diff` e o `--notes` saem num objeto JSON só: `warnings` (com `file`, `line`, `col`, `text`) e um campo por comando. Um erro no código vem em `error`. Use quando precisar comparar números (o volume de cada instrumento antes e depois, os compassos de uma nota), em vez de ler o texto.

## Armadilhas

- **`#` grudado é sustenido;** o comentário precisa de um espaço antes.
- **Texto vai entre aspas,** e aspas dentro do texto não valem: use `'`.
- **O `-o` grava o som** e termina em `.wav`, `.ogg`, `.mp3` ou `.tres` (a música do jogo). O nome da folha vem logo depois do `--contact` (`--contact olhar.png`). Um `-o` numa conferência fica de fora, com um aviso: leia a saída de erro.
- **Uma nota fora da faixa do timbre** dá aviso. Mude o `oct=` da linha (ou do pattern).
- **Um pattern mais longo que a seção** perde o fim. O aviso diz quantos compassos cada um tem.
- **O loop volta para a primeira vez** que a seção do `loop=` aparece. A emenda é conferida no `--check`.
- **Nada de mudar `js/` ou `cli/` daqui:** isso é trabalho do próprio Ferret, com plano e "pode fazer" (veja o `CLAUDE.md`).

## Onde procurar

| O quê | Onde |
|---|---|
| todo comando, com as opções e os padrões | `docs/guia/referencia.md` |
| a conversa (`note`, `ask`, `choose`, `lock`) | `docs/guia/referencia.md`, "A conversa" |
| os avisos e o que fazer | `docs/guia/referencia.md`, "Os avisos" |
| músicas inteiras | `exemplos/floresta.ferret`, `exemplos/lofi.ferret`, `exemplos/house.ferret`, `exemplos/chiptune.ferret`, `exemplos/ambiente.ferret`, `exemplos/trance.ferret`, `exemplos/jazz.ferret`, `exemplos/samba.ferret`, `exemplos/balcas.ferret`, `exemplos/blues.ferret`, `exemplos/coral.ferret` e `exemplos/timbres.ferret` |
| outros estilos (lo-fi, pista, chiptune…) | `docs/guia/26-receitas-eletronicas.md` (e os capítulos 14, 15 e 19) |
| a eletrônica: o balanço (`cut=300~2400@1/8`, `lfo=`), o recorte (`chop=`), o trance, o dubstep, o drum and bass, o acid e o trap; os Muse Sounds (`midi=piano`, `voice=`, o grupo de bateria) e o jazz; o som do MuseScore na mistura (`sound=musescore`) e o coral; os tambores do mundo (`surdo`, `pandeiro`, `conga`…, com o `X` aberto e o `x` abafado) e os ritmos com nome (`rhythm samba`); o compasso de cada seção (`meter=7/8 beats=2+2+3`), o `rubato=` e a `fermata=`; a nota que se curva (`3b>3`, `bend=`) e o blues | `docs/guia/27-…` e `28-…` (as receitas), `15-o-catalogo-de-timbres.md` e `19-as-secoes.md` |
| a orquestra: as cordas (`violins`, `players=`), os sopros (`horns`, `flute`, o fôlego), a percussão e a harpa (`timpani`, o rufo), `midi=`, `dyn=`, `art=`, a partitura e o MIDI para o MuseScore | `docs/guia/20-a-orquestra.md` (e o 24, para fora) |
| o que vem pela frente | `docs/planos/` |
