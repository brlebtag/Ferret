# O máximo de estilos, em código ou pelos Muse Sounds

**Situação:** ideia de 10/12/2026. Espera o "pode fazer". Nada foi feito ainda.

**O pedido.** Você perguntou se o Ferret faz EDM e trance, e depois quais estilos ele não faria. A resposta teve três grupos: o que pede a voz, o que pede um instrumento que o Ferret não tem (a guitarra com o amplificador, o piano, o pandeiro, a sanfona) e o que a linguagem não diz (o filtro que balança no tempo, o compasso que muda, a nota que se curva, as notas entre as notas). Então você pediu: "escreva um plano que abrange o máximo de estilos musicais mas que continue sendo feita via código ou usando o Muse Sounds".

**A regra deste plano:** cada som vem de um de dois lugares.

1. **A conta do Ferret,** amostra por amostra, como hoje: a música sai igual, byte a byte, na página, na linha de comando e no jogo.
2. **Os Muse Sounds,** tocados pelo MuseScore Studio a partir da partitura que o Ferret escreveu. É o caminho por fora da orquestra, pronto desde a 0.20.0 (`-o musica.musicxml --musescore-check`).

Nada de gravações baixadas ou guardadas pelo Ferret, nem de plugins de outros programas. A música continua nascendo no `.ferret`, das regras e do `seed=`; os Muse Sounds só tocam as notas que o Ferret gerou. Como sempre, uma palavra nova só age quando é escrita, e as músicas de hoje continuam soando igual.

## 1. O que o Ferret tem hoje

| estilo | onde já está |
|---|---|
| trilha de jogo, ambiente | `exemplos/floresta.ferret`, `exemplos/ambiente.ferret` |
| lo-fi | `exemplos/lofi.ferret`: o balanço, a fita (`tape=`), o chiado (`vinyl=`) |
| house | `exemplos/house.ferret`: o `duck=`, o filtro que abre numa seção, o `riser` |
| chiptune | `exemplos/chiptune.ferret`: o `chip`, o `crush=` |
| bossa instrumental | `exemplos/bossa.ferret`: o `walk`, o `strum`, o balanço |
| orquestra | `exemplos/orquestra.ferret`, na conta (0.17.0 a 0.19.0) e no MuseScore (0.20.0) |

O que falta, nos três grupos da resposta:

- **A voz:** o pop e o rock cantados, o rap, o coro, a ópera.
- **Os instrumentos:** a guitarra com o amplificador, o piano, o violão de verdade, o baixo com slap, o saxofone, a sanfona, a percussão do Brasil (surdo, pandeiro, tamborim, cuíca), as cordas e os sopros do mundo (sitar, koto, gaita de foles).
- **A linguagem:** o filtro e o volume que balançam no tempo (o LFO e o recorte do trance), o compasso que muda numa seção, o rubato e a fermata, a nota que se curva (o bend do blues), as notas entre as notas (o maqam, o raga, o gamelão) e os ritmos de cada lugar com nome.

## 2. Os dois lugares do som

### 2.1 Os Muse Sounds instalados aqui

Conferido em 10/12/2026, na pasta dos instrumentos do Muse Hub (`Muse Hub\Instruments`, dentro da pasta do usuário): nove coleções.

| coleção | instrumentos |
|---|---|
| Muse Keys | Piano, Upright Piano, Soft Piano, Dream Piano, Suitcase Piano, Wurly 200A, Hammond Organ, Harpsichord, Celesta |
| Muse Guitars Vol 1 | Acoustic Nylon, Acoustic Steel (palhetado e dedilhado), Electric Bass, as guitarras LP e SC (cada uma Clean, Heavy e Lead) |
| Muse Choir | Full Choir, Sopranos, Altos, Tenors, Basses, Women, Men |
| Muse Woodwinds | as madeiras da orquestra e mais Soprano, Alto, Tenor e Baritone Saxophone, English Horn, Bass Clarinet, Alto Flute |
| Muse Percussion | Drum Kit, Trap Kit, Big Kit, Congas, Bongos, Timbales, Cuica, Agogos, Claves, Guiro, Maracas, Cabasa, Tambourine, Castanets, Cowbell, Woodblocks, Taikos, Gong, Tam-Tam, Marimba, Vibraphone, Xylophone, Whistle e a percussão da orquestra |
| Muse Strings, Muse Brass, Muse Harp, Muse Handbells | a orquestra (que a 0.20.0 já usa) e os sinos de mão |

**Não têm:** sintetizador, sanfona e bandoneón, gaita de boca, pandeiro, surdo, tamborim, zabumba, sitar, koto, banjo, bandolim, cavaquinho, os sopros do mundo, o gamelão e a voz que canta uma letra (o coro ainda vai ser conferido: seção 6).

**Hoje,** só os nomes da orquestra levam à partitura o instrumento de verdade (o `instrument-sound` do MusicXML). Os outros vão com o número do General MIDI, e o MuseScore escolhe pelo número: no caso `forma`, 3 das 5 partes tocaram com os Muse Sounds, e as outras duas com o som básico dele.

### 2.2 Instrumento por instrumento

| instrumento | na conta hoje | nos Muse Sounds | proposta |
|---|---|---|---|
| sintetizadores (o supersaw, o wobble, o 303, o 808) | `synth`, `lead`, `pad`, `fm`, `chip`, sem o LFO | não | conta (3.1) |
| piano acústico, cravo | não (o `keys` é o piano elétrico) | sim | os dois: Muse primeiro, conta depois (3.7) |
| guitarra elétrica | não | sim (limpa, pesada, solo) | os dois |
| violão, baixo elétrico | o `pluck` e o `bass` | sim | os dois |
| cavaquinho, banjo, bandolim, sitar, koto, oud, kalimba | o `pluck` | não | conta |
| saxofone | não | sim (os quatro) | os dois |
| sanfona, bandoneón, gaita de boca, gaita de foles | não | não | conta |
| coro sem letra (o "aah") | não | sim | os dois |
| percussão latina (conga, bongô, timbal, cuíca, agogô, güiro) | o `perc` genérico | sim | os dois |
| percussão do Brasil (surdo, pandeiro, tamborim, zabumba, alfaia) | o `perc` e o `tom` | não | conta |
| percussão do mundo (tabla, darbuka, djembê, cajón, bodhrán) | o `perc` | não (só os taikos) | conta |
| marimba, vibrafone, xilofone | o `bell` | sim | os dois |
| gongos e metalofones do gamelão | o `bell` | só o gongo | conta |
| bateria de pop e de rock | sim (`kick`, `snare`, `hat`…) | sim (Drum Kit, Trap Kit, Big Kit) | os dois |

## 3. O que muda no Ferret

São oito frentes e uma seção sobre como conferir sem ouvir. Os nomes e a escrita são propostas.

### 3.1 O som que balança no tempo (conta)

Para o trance, o dubstep, o synthwave, o techno e o reggae (o órgão picado).

```text
inst baixo  synth wave=saw cut=300~2400@1/8 res=0.5   # o filtro vai e volta a cada colcheia: o wobble
inst tapete supersaw chop=x.xx.xx.x.xx.xx.            # o volume abre e fecha nesse ritmo: o tapete picado

section drop bars=16 chords=pista
  baixo : root 1/4 cut=300~2400@1/16                   # no drop, o balanço dobra
section subida bars=8 chords=pista
  baixo : root 1/4 cut=300~2400@1/8>1/32               # na subida, o balanço acelera
```

- **`a~b@tempo`, o LFO:** a opção vai e volta entre `a` e `b`, uma volta a cada `tempo`, sempre no compasso da música. Vale nas opções que já mudam aos poucos (`cut=`, `res=`, `vol=`, `pan=`, `width=`, `drive=`, `echo.mix=`). O tempo pode crescer ou diminuir numa seção, com `>`, como as outras opções.
- **`lfo=`, o jeito da onda:** `sine` (o padrão), `tri`, `square`, `saw`, `down`, e `random` (um valor novo a cada volta, sorteado pelo `seed=`).
- **`chop=`, o recorte:** `x` abre e `.` fecha, um passo por letra, e o compasso se divide pelo número de letras (16 letras: semicolcheias), como no `chord x . . x`. A borda é curta (uns 5 ms), sem estalo. Com `?` (`x?`), abre metade das vezes, sorteado: o glitch feito em código.
- **Nomes prontos sobre o `synth`:** `supersaw` (sete serras abertas: o trance), `wobble` (o baixo com o LFO no filtro), `reese` (duas serras graves desafinadas: o drum and bass), `acid` (o 303: a serra, o filtro que canta, o acento e o glide) e `sub` (o grave longo e afinado do trap, que escorrega de uma nota para a outra).
- **Na folha:** a faixa da opção desenha a onda; o `chop=` ganha uma faixa com o volume.
- **No MIDI e na partitura:** o LFO e o recorte ficam no Ferret (só as notas saem).

### 3.2 O compasso e o andamento livres (os dois)

Para o rock progressivo, a música dos Bálcãs, o piano romântico e o tango.

```text
section a bars=8 meter=7/8 beats=2+2+3      # 7/8 em 2+2+3: os tempos fortes da música dos Bálcãs
section b bars=4 meter=4/4 tempo=72 rubato=0.15
section fim bars=2 tempo=72>50 fermata=2   # o último tempo segura mais dois
```

- **`meter=` numa seção:** hoje ele só existe no `song`. Com `beats=`, os tempos fortes ficam onde o estilo pede: o `chord`, o `arp` e o `euclid` acentuam o começo de cada grupo.
- **`rubato=`:** o andamento respira dentro da frase, sorteado pelo `seed=`. Cada frase de quatro compassos dura o mesmo que sem o rubato, para o loop e as camadas do jogo não andarem.
- **`fermata=`:** o último tempo da seção segura mais tempos, com todos os instrumentos juntos.
- **No MIDI e na partitura:** a fórmula de compasso muda na barra; o rubato vai no mapa de andamento; a fermata vira o sinal dela, com o andamento escondido que a 0.20.0 já usa no rit. (o MuseScore toca junto).

### 3.3 A nota que se curva (os dois)

Para o blues, o rock, o country, o funk, a música árabe e a indiana.

```text
pattern solo step=1/8 oct=4
  guitarra : 3b>3 - 5 . 7b>8 - - . | 5>6>5 - - - - - . .   # a terça menor sobe até a maior (o bend do blues); o 5 sobe e volta
```

- **`>` dentro do passo:** a nota sai do primeiro grau e chega no outro durante a nota. É o mesmo `>` das opções (`cut=400>4000` vai de um valor ao outro na seção); aqui vai de uma nota à outra na nota. `bend=0.15` diz em quantos segundos ela chega (o padrão: um quarto da nota).
- **O `glide=` de hoje continua:** ele escorrega da nota de antes até a nova (o slide). O `>` curva a própria nota.
- **No MIDI:** o pitch bend. **Na partitura:** o sinal de bend (o da guitarra) ou o glissando. A etapa 0 confere o que o MuseScore toca.

### 3.4 Os ritmos com nome (os dois)

Para o samba, a salsa, o baião, o reggae, o reggaeton e o afrobeat.

```text
section a bars=8 chords=roda
  surdo    : rhythm samba        # cada instrumento ganha a parte dele no samba, pelo timbre
  tamborim : rhythm samba        # o teleco-teco
  pandeiro : rhythm samba
  clave    : rhythm son 3-2      # a clave cubana
```

- **`rhythm nome`** é um gerador, como o `euclid`: escreve o ritmo daquele estilo para aquele instrumento. O surdo, o tamborim e o pandeiro ganham partes diferentes do mesmo `rhythm samba`. Os nomes que eu proponho para começar: `samba`, `partido`, `baiao`, `xote`, `maracatu`, `son` e `rumba` (a clave, 3-2 ou 2-3), `tresillo`, `cascara`, `bossa`, `onedrop` (o reggae), `dembow` (o reggaeton), `afrobeat` e `bulerias` (o flamenco, em 12 tempos).
- **O sorteio do estilo:** com `x?` e o `seed=`, cada volta varia um pouco, como os músicos fazem, sem perder o desenho do ritmo.
- **O `--at`** diz o nome do ritmo e a parte de cada instrumento, em `x` e `.`. Assim, dá para copiar para um pattern e mudar à mão.

### 3.5 Os Muse Sounds para o resto (por fora)

O passo mais barato para muitos estilos, porque usa a partitura da 0.20.0. **O `midi=` ganha os nomes dos Muse Sounds**, e a partitura leva o instrumento de verdade para cada um:

```text
inst piano    keys  midi=piano                 # no Ferret, o piano elétrico; no MuseScore, o piano dos Muse Keys
inst guitarra pluck midi=guitar drive=3        # a guitarra elétrica; o drive= escolhe a limpa, a pesada ou a de solo
inst sax      lead  midi=sax voice=tenor
inst coro     pad   midi=choir voice=soprano vowel=o
group bateria : bumbo caixa chimbal aberto     # na partitura, uma pauta de bateria só: o Drum Kit dos Muse Sounds
```

- **Os nomes:** `piano` (e `upright`), `harpsichord`, `wurly`, `hammond`, `guitar`, `nylon`, `steel`, `ebass`, `sax` (com `voice=soprano`, `alto`, `tenor` ou `baritone`), `choir` (com `voice=` para cada naipe do coro), `marimba`, `vibraphone`, `xylophone`, `conga`, `bongo`, `timbales`, `cuica`, `agogo`, `claves`, `guiro`, `maracas`, `cabasa`, `tambourine`, `castanets`, `cowbell`, `woodblock`, `taiko`, `gong`, e os sopros que faltam na orquestra (`englishhorn`, `bassclarinet`, `altoflute`). Cada um com a faixa do instrumento de verdade, para o `--check`.
- **Como na orquestra, o som do Ferret não muda** com o `midi=`: o `keys` continua tocando na página e no WAV. O nome só vira timbre do Ferret na etapa da conta dele (3.7).
- **A bateria numa pauta só:** os Muse Sounds tocam a bateria de pop como um instrumento só, com cada peça numa linha da pauta. Hoje, a partitura dá uma pauta a cada peça. O `group` de instrumentos de bateria junta as peças numa pauta, e `kit=drum`, `trap` ou `big` escolhe a bateria.
- **Os jeitos de tocar da guitarra:** o `art=mute` vira o abafado com a palma (palm mute), o `>` da 3.3 vira o bend, e o `strum` vira o rasgueado.
- **O coro:** o `vowel=` (a, o, u, m) vira o texto que o Muse Choir lê, se ele ler (seção 6).
- **O `--musescore-check`** passa a dizer quais partes tocaram com os Muse Sounds e quais com o som básico, pelo nome, com o conserto: "o sax tocou com o som básico: falta o Muse Woodwinds".

### 3.6 A mistura dos dois

Hoje, o MuseScore toca a música inteira, e o `musica_musescore.wav` serve para comparar. A mistura faz o Ferret usar o som do MuseScore **só nas partes marcadas**, e calcular o resto:

```text
inst coro  pad   midi=choir sound=musescore     # o coro vem dos Muse Sounds; o resto, da conta
inst piano keys  midi=piano sound=musescore
```

- **Na gravação** (`-o musica.wav`, o `.ogg`, o `.tres`): o MuseScore toca cada parte marcada sozinha (a partitura só com ela), e o Ferret mistura o som dela com o resto, como um instrumento dele: o `vol=`, o `pan=`, a sala, o `duck=`, o volume final, o loop, os trechos do jogo e o `--stems`.
- **O som guardado:** cada parte vai para uma pasta ao lado da música (`musica.musescore/coro.wav`), com o md5 da partitura daquela parte e as versões do MuseScore e dos Muse Sounds. Se a parte não mudou, o Ferret usa o som guardado, sem chamar o MuseScore. Com os mesmos sons guardados, o mesmo `.ferret` dá o mesmo WAV, byte a byte; a pasta pode ir para o git do jogo, como os WAV.
- **Sem o MuseScore** (ou na página do GitHub Pages): a parte toca com o timbre escrito no `inst` (o `pad`, o `keys`), e o Ferret avisa: "o coro tocou com o som da conta: falta o MuseScore". É por isso que o `inst` continua com um timbre do Ferret.
- **Na página, no modo pasta** (`npm run web -- --dir`): o servidor chama o MuseScore quando a parte muda, e a página toca o som guardado. Enquanto ele calcula, a parte toca com o timbre da conta.
- **A etapa 0 confere** se o MuseScore dá o mesmo som duas vezes, se a parte sai sem a sala do MuseScore (a sala é a do Ferret) e quantos milissegundos cada instrumento dos Muse Sounds adianta ou atrasa a nota.

### 3.7 Os timbres calculados, família por família (conta)

Cada família é uma etapa, e cada uma confere a faixa inteira do instrumento, nota por nota, como na orquestra.

- **A guitarra com o amplificador** (`guitar`): o `pluck` com o captador, a distorção que comprime (o `drive=`) e a caixa do amplificador (um punhado de filtros). `art=mute` é o abafado; o `chord` ganha o `power` (o acorde de quinta). Abre o rock, o punk, o metal, o surf e o funk.
- **As cordas beliscadas** (`nylon`, `steel`, `cavaco`, `banjo`, `mandolin`, `sitar`, `koto`, `oud`, `kalimba`): o `pluck` com o corpo de cada um (os filtros do corpo do violino da 0.17.0); o sitar com a ponte que zumbe; a kalimba é uma barra de metal, como a celesta.
- **Os teclados** (`piano`, `harpsichord`, `clavinet`, `marimba`, `vibraphone`, `xylophone`): o piano com as três cordas por nota, o martelo e o harmônico um pouco fora do lugar (é o que faz o piano soar piano), e o pedal; o vibrafone com o motor (o LFO da 3.1 no volume). O piano é a conta mais difícil do plano: se não convencer, ele fica nos Muse Sounds.
- **Os sopros populares e a palheta livre** (`sax`, `accordion`, `bandoneon`, `harmonica`, `bagpipe`, `panflute`, `shakuhachi`): o sax sai do clarinete e do oboé da 0.18.0, com os harmônicos pares do tubo cônico. A sanfona é a conta mais fácil: duas ou três palhetas um pouco desafinadas (o musette do forró e do tango) e o fole que respira. A gaita de foles leva o bordão.
- **A percussão do Brasil e do mundo** (`surdo`, `pandeiro`, `tamborim`, `zabumba`, `alfaia`, `cuica`, `agogo`, `conga`, `bongo`, `cajon`, `djembe`, `tabla`, `darbuka`, `bodhran`, `taiko`): a pele afinada, como o tímpano da 0.19.0, mais o que cada um tem: as platinelas do pandeiro, o atrito da cuíca (a nota que sobe e desce), o centro que canta na tabla. A mão aberta e a abafada saem do `X` e do `x`, ou do `art=mute`.
- **O coro sem letra** (`vox`): a voz por formantes, as ressonâncias que fazem cada vogal (`vowel=a>o`: a vogal muda ao longo da seção), com o naipe e o vibrato do `players=`. É o "aah" do trance, do ambiente e da trilha épica. Não canta palavras.
- **O gamelão** (`gamelan`, `gong`): metalofones e gongos com os harmônicos fora da série, como o `bell`, afinados no pelog e no slendro (3.8).

### 3.8 As notas entre as notas (os dois, por último)

Para o maqam árabe e turco, o raga indiano e o gamelão.

```text
song tempo=90 key=D mode=hijaz
section a bars=8 mode=rast             # o rast tem a terça e a sétima entre o bemol e o natural
song tempo=70 key=C tuning=pelog       # os graus caem nas notas do gamelão
```

- **Os modos com quarto de tom:** `rast`, `bayati`, `saba`, `hijaz`, `nahawand`, `kurd`, e alguns ragas (`bhairav`, `yaman`, `kafi`). Os graus do pattern caem nas notas certas sem escrita nova. Uma nota avulsa entre as notas fica para depois, se fizer falta.
- **`tuning=`:** `pelog` e `slendro` (o gamelão, com cinco ou sete notas por oitava) e `just` (a afinação justa, para os acordes que não batem).
- **Os acordes e o `--check`** sabem que esses modos não têm a harmonia de sempre: o aviso de "nota fora do tom" segue o modo, e o bordão (`root hold`) é o acompanhamento natural.
- **No MIDI:** o pitch bend por nota. **Na partitura:** os acidentes de quarto de tom. A etapa 0 confere se o MuseScore toca.

### 3.9 Para conferir sem ouvir

- **A folha:** a onda do LFO e o volume do `chop=` em faixas; a fórmula de compasso na régua quando muda; a curva do bend no piano roll; o andamento do rubato na faixa do andamento.
- **O `--check`:** a nota fora da faixa de cada instrumento novo; o `rhythm` com um nome que não existe (com os nomes que existem); o `chop=` cujas letras não dividem o compasso; a parte marcada com `sound=musescore` que não tem um Muse Sound.
- **O `--at`:** os centésimos de cada nota fora das doze, o ritmo com nome em `x` e `.`.
- **Cada timbre novo:** o teste da faixa inteira mede a afinação, o volume e o brilho de cada nota. Uma conta com atrito ou com zumbido pode, em alguma nota, chiar ou desafinar; o teste acha onde.
- **Os Muse Sounds, medidos:** quais partes tocaram com eles, o volume de cada parte, quanto cada uma adianta ou atrasa em relação ao Ferret e se o som guardado está em dia com a partitura.

## 4. Os estilos, um por um

"Por onde" diz de onde vem o som que falta; "etapas" são as da seção 6.

| estilo | o que falta hoje | por onde | etapas |
|---|---|---|---|
| **Eletrônica** | | | |
| trance | o tapete picado, o filtro que balança, o supersaw | conta | 1 |
| dubstep, riddim | o baixo que balança (wobble) | conta | 1 |
| drum and bass, jungle | o baixo reese; a batida quebrada rápida já dá | conta | 1 |
| techno, acid house | o 303 | conta | 1 |
| synthwave, retrowave | o supersaw; o `arp` e a sala grande já existem | conta | 1 |
| hardstyle, eurodance | o supersaw; o bumbo distorcido já dá (`kick drive=`) | conta | 1 |
| trap, hip-hop instrumental | o 808 que escorrega; as rajadas do chimbal já existem (`x3`) | conta | 1 |
| IDM, glitch | o recorte sorteado (`chop=` com `?`) | conta | 1 |
| música de 16 bits | o nome pronto do chip FM (o `fm` já existe) | conta | 1 |
| **Rock e metal** | | | |
| rock, punk, grunge | a guitarra com o amplificador, o acorde de quinta, o abafado | os dois | 2, 7 |
| metal | a guitarra pesada; o compasso que muda | os dois | 2, 4, 7 |
| rock progressivo | o compasso que muda numa seção | os dois | 4 |
| post-rock, shoegaze | a guitarra; o eco e a sala já existem | os dois | 2, 7 |
| surf | a guitarra limpa com a sala de mola | conta | 7 |
| **Jazz, blues e soul** | | | |
| jazz (swing, bebop, cool) | o piano, o sax, a vassourinha na caixa; o contrabaixo pizzicato já existe | os dois | 2, 8, 9 |
| blues | a nota que se curva, a guitarra, a gaita de boca | os dois | 2, 5, 7, 9 |
| soul, R&B, gospel | o Hammond, o piano, o coro | os dois | 2, 8, 10 |
| funk | o baixo com slap, a guitarra abafada, o clavinete; os metais já existem | os dois | 2, 7, 8 |
| big band | o sax; os metais com surdina já existem | os dois | 2, 9 |
| **Brasil** | | | |
| samba, pagode | surdo, pandeiro, tamborim, cuíca, agogô, cavaquinho, o ritmo do samba | conta (a cuíca e o agogô também nos Muse) | 2, 3, 7 |
| choro | o cavaquinho, o violão, o pandeiro; a flauta já existe | os dois | 2, 3, 7 |
| forró, baião, xote | a sanfona, a zabumba, o ritmo; o triângulo já existe | conta | 3, 9 |
| frevo, maracatu | as alfaias, o ritmo; os metais já existem | os dois | 3 |
| MPB, bossa, sertanejo (sem a voz) | o violão, o piano | os dois | 2, 7, 8 |
| axé, funk carioca | os ritmos com nome, o 808 | conta | 1, 3 |
| **América Latina e Caribe** | | | |
| salsa, son, mambo | a clave, a conga, o timbal, o piano em montuno | os dois | 2, 3 |
| tango | o bandoneón, o piano, o rubato | os dois (o bandoneón, só a conta) | 2, 4, 9 |
| reggae, dub, ska | o ritmo one drop, o órgão picado; o eco do dub já existe | conta | 1, 3 |
| reggaeton, cumbia | o dembow, o güiro | os dois | 2, 3 |
| flamenco | o violão com rasgueado, as palmas, o cajón, o bulerías; o frígio já existe | os dois | 2, 3, 5, 7 |
| **O mundo** | | | |
| árabe, turca | os quartos de tom (maqam), o oud, a darbuka | conta | 3, 5, 7, 11 |
| indiana | o sitar que zumbe, a tabla, as notas que se curvam; o bordão já existe | conta | 3, 5, 7, 11 |
| gamelão | os metalofones e os gongos, o pelog e o slendro | conta | 8, 11 |
| japonesa | o koto, o shakuhachi, os taikos | os dois (os taikos, nos Muse) | 2, 3, 7, 9 |
| chinesa | o guzheng, o erhu (a corda com arco da 0.17.0, com a nota que escorrega) | conta | 5, 7 |
| celta | a gaita de foles, o bodhrán; o violino já existe | conta | 3, 9 |
| balcânica, klezmer | o 7/8 em 2+2+3, a sanfona; o clarinete já existe | os dois | 4, 9 |
| afrobeat, highlife | o ritmo, o djembê, a guitarra limpa; os metais já existem | os dois | 2, 3, 7 |
| andina | a flauta de pã, o charango | conta | 7, 9 |
| **Clássica e de cena** | | | |
| piano solo, romântica | o piano, o rubato, a fermata | os dois | 2, 4, 8 |
| barroca | o cravo | os dois | 2, 8 |
| coral, sacra | o coro | os dois | 2, 10 |
| minimalista | a marimba, o vibrafone | os dois | 2, 8 |
| trilha épica | o coro, os taikos; a orquestra já existe | os dois | 2, 3, 10 |

**A voz que canta a letra** (o pop, o rock e o sertanejo cantados, o rap, a ópera) não está na tabela: veja a seção 5.

## 5. O que fica de fora

- **A voz que canta a letra.** Nem a conta nem os Muse Sounds instalados cantam palavras. Os estilos cantados entram na versão instrumental: a base, e a melodia num instrumento. Se a etapa 0 mostrar que o Muse Choir canta sílabas, o coro com sílabas sobe para a etapa 2.
- **As gravações dentro do Ferret** (samples, loops baixados) e os estilos feitos delas: o hip-hop de sample, o vaporwave de verdade, o plunderphonics. A batida do hip-hop entra pela conta.
- **Outras bibliotecas e plugins:** o plano fica nos Muse Sounds, como você pediu. Uma coleção nova dos Muse Sounds (uma sanfona, por exemplo) entra pelo mesmo `midi=`, sem plano novo.
- **Tocar ao vivo, o live coding e editar a onda:** como nos planos de antes.

## 6. Como fazer

**Etapa 0, três protótipos**, em `.claude/prototipos/todos-os-estilos/`:

1. **Os Muse Sounds de perto:** uma frase curta para cada instrumento da seção 2.1, numa partitura escrita à mão com o `instrument-sound` de cada um (o MuseScore tem a lista das identidades nos arquivos dele), tocada pelo `--musescore-check`. Medir:
   - quais tocam com os Muse Sounds;
   - se o coro lê o texto da vogal ou da sílaba;
   - se a guitarra toca o bend, o abafado e o slide;
   - se os quartos de tom tocam;
   - se a mesma partitura dá o mesmo WAV duas vezes (o md5);
   - se uma parte sai sozinha e sem a sala do MuseScore, e quanto cada instrumento adianta a nota.

   E **ler a licença dos Muse Sounds**, para saber se o som deles pode ir numa trilha de jogo vendido.
2. **Um exemplo curto por família,** com o Ferret de hoje: trance, rock, samba, jazz, salsa, maqam, gamelão e coral, cada um com a folha. Os que têm instrumentos nos Muse Sounds também saem com o `midi=` para o MuseScore. Você ouve as duas versões e diz, instrumento por instrumento, de onde o som deve vir.
3. **As contas mais difíceis:** a guitarra com o amplificador, o piano, o coro por formantes e o sitar, medidos como na orquestra (a afinação na faixa, o brilho com a força, o tempo de conta por segundo de som).

Depois, cada etapa:

- é uma versão (a partir da próxima versão livre) e espera o seu "pode fazer";
- ganha um exemplo em `exemplos/` do estilo que ela abre (e a página ganha ele também), casos em `test/casos/` e os avisos em `test/casos/erros/`;
- funciona na música do jogo: o LFO, o recorte e o som do MuseScore entram nos trechos do `.tres`;
- leva o estúdio junto (as opções novas nas Propriedades) e o guia: a referência, as ajudas, o README, a skill e um capítulo novo, "9. Os estilos do mundo", que cresce a cada etapa.

A ordem que eu recomendo, se a etapa 0 não disser outra coisa:

1. **O som que balança** (3.1): é barato e abre toda a eletrônica.
2. **Os Muse Sounds para o resto** (3.5): é médio, usa a partitura que já existe e abre o rock, o jazz, o soul, o coral e a salsa no MuseScore.
3. **Os ritmos com nome e a percussão do Brasil e do mundo** (3.4 e a percussão da 3.7): abrem o samba, o forró, o reggae e o afrobeat.
4. **O compasso e o andamento livres** (3.2).
5. **A nota que se curva** (3.3).
6. **A mistura dos dois** (3.6): é o maior trabalho de fora. Ela faz o som dos Muse Sounds chegar no WAV e no jogo com o volume, a sala e o loop do Ferret.
7. **As cordas beliscadas e a guitarra com o amplificador** (3.7).
8. **Os teclados:** o piano, o cravo, o clavinete, a marimba, o vibrafone e os metalofones do gamelão (3.7).
9. **Os sopros populares e a palheta livre:** o sax, a sanfona, a gaita (3.7).
10. **O coro sem letra** (3.7).
11. **As notas entre as notas** (3.8): por último, porque é a que mais mexe na linguagem e a que o MuseScore talvez não toque.

## 7. Riscos

- **O som igual, byte a byte.** A conta do Ferret continua igual. O som do MuseScore é guardado e conferido pelo md5 (3.6), mas uma versão nova do MuseScore ou dos Muse Sounds pode mudar o som guardado quando ele é feito de novo. O Ferret guarda as versões e avisa quando mudaram.
- **A licença.** Os Muse Sounds são de graça, mas o uso numa trilha de jogo vendido depende da licença deles. A etapa 0 lê antes de qualquer etapa de fora.
- **A página do GitHub Pages não chama o MuseScore.** Lá, as partes marcadas tocam com o timbre da conta. A página diz isso na linha de baixo, para você não achar que é o som final.
- **O som de plástico** nas contas difíceis (o piano, a guitarra). O seu ouvido decide em cada família; a que não convencer fica nos Muse Sounds.
- **A linguagem crescer demais.** São onze etapas. Quem começa continua escrevendo como hoje: cada palavra nova só aparece no capítulo 9 do guia e na referência, e os nomes prontos (`supersaw`, `rhythm samba`) fazem o trabalho sem pedir as opções.
- **O tempo do `npm test`** já passa de seis minutos. Cada etapa entra com poucos casos, e os timbres novos medem a faixa num teste à parte, como na orquestra.
- **Os quartos de tom fora do Ferret:** o MIDI e o MuseScore podem não tocar direito. Aí eles ficam só na conta, e o MIDI avisa.

## 8. O que falta decidir

1. **Começar pela etapa 0?** Recomendo que sim: ela diz o que os Muse Sounds tocam, a licença e qual conta convence o ouvido.
2. **A ordem.** Recomendo a da seção 6: primeiro a eletrônica e os Muse Sounds, que abrem mais estilos com menos trabalho; depois a percussão, a linguagem e as contas difíceis.
3. **O mesmo nome nos dois lugares?** Recomendo que sim: `piano` é um nome só. Até a etapa da conta dele, ele vale só no `midi=`, e o som do Ferret vem do timbre escrito (como na orquestra, para nada mudar de som depois).
4. **A mistura (3.6) entra?** Recomendo que sim, na etapa 6, se a etapa 0 mostrar que o MuseScore dá o mesmo som duas vezes e que a licença deixa.
5. **A escrita do LFO e do recorte:** `cut=300~2400@1/8` e `chop=x.xx.xx.`? São propostas; o `~` lembra a onda.
6. **O bend com `>` dentro do passo** (`3b>3`)? Recomendo que sim, porque é o mesmo `>` de ir de um valor a outro.
7. **O coro com `voice=`** (`inst coro choir voice=soprano`)? Recomendo que sim, porque o nome `basses` já é o naipe de contrabaixos.
8. **A bateria de pop numa pauta pelo `group`,** ou por uma palavra nova (`kit`)? Recomendo o `group`: um grupo de peças de bateria não tem acorde para repartir.
9. **Os ritmos com nome como gerador** (`rhythm samba`) **ou só como exemplos no guia?** Recomendo o gerador, com a lista curta da 3.4, porque é a parte procedural: cada instrumento ganha a parte dele, e o sorteio varia cada volta.
10. **Os quartos de tom só pelos modos e pelo `tuning=`,** sem escrita de nota avulsa? Recomendo que sim, no começo.
11. **Os exemplos:** um por família (oito), e os outros estilos como trechos no capítulo 9? Recomendo que sim.
