# O máximo de estilos, em código ou pelos Muse Sounds

**Situação:** feito: as onze etapas saíram, da 0.25.0 à 0.35.0; o som de cada uma espera o seu ouvido. A etapa 0 foi feita em 10/12/2026 (seção 9): ela não muda a ordem, e muda alguns detalhes da etapa 2. A etapa 1, o som que balança, saiu na 0.25.0 (seção 10): o balanço `cut=300~2400@1/8`, o `lfo=`, o `chop=` e os nomes prontos da eletrônica; o som espera o seu ouvido. A etapa 2, os Muse Sounds, saiu na 0.26.0 (seção 11): o `midi=` com os nomes dos Muse Sounds e o `voice=`, a bateria numa pauta (o grupo de bateria) e o `--musescore-check` parte por parte. A etapa 3, os ritmos com nome e a percussão do Brasil e do mundo, saiu na 0.27.0 (seção 12): quinze tambores com dois toques (o `X` aberto, o `x` abafado) e o `rhythm samba`, com dez ritmos; o som e as levadas esperam o seu ouvido. A etapa 4, o compasso e o andamento livres, saiu na 0.28.0 (seção 13): o `meter=` e o `beats=` numa seção, com os acentos nos grupos, o `rubato=` e a `fermata=`, no MIDI, na partitura e no jogo; o rubato, os acentos e a fermata esperam o seu ouvido. A etapa 5, a nota que se curva, saiu na 0.29.0 (seção 14): o `3b>3` e o `5>6>5` dentro do passo e o `bend=`, no pitch bend do MIDI e no glissando da partitura; a curva espera o seu ouvido. A etapa 6, a mistura dos dois, saiu na 0.30.0 (seção 15): o `sound=musescore` no `inst` põe o som do MuseScore numa parte, guardado em `musica.musescore/` e misturado pelo Ferret, também na página do modo pasta; a mistura espera o seu ouvido. A etapa 7, as cordas beliscadas e a guitarra com o amplificador, saiu na 0.31.0 (seção 16): dez timbres (`guitar`, `nylon`, `steel`, `cavaco`, `banjo`, `mandolin`, `sitar`, `koto`, `oud`, `kalimba`), o amplificador (`drive=`), o abafado (`art=mute`), o `chord power` e a ponte do sitar (`buzz=`); o som espera o seu ouvido. A etapa 8, os teclados, saiu na 0.32.0 (seção 17): o `piano` (a corda dura, o martelo, o `pedal=`), o cravo, o clavinete, a marimba, o vibrafone (`motor=`), o xilofone, o metalofone do gamelão e o gongo; o piano espera o seu ouvido. A etapa 9, os sopros populares, saiu na 0.33.0 (seção 18): o `sax` (com o `voice=`), a sanfona (`musette=`), o bandoneón, a gaita de boca, a gaita de foles, a flauta de pã e o shakuhachi; a sanfona espera o seu ouvido. A etapa 10, o coro sem letra, saiu na 0.34.0 (seção 19): o `vox`, com a vogal (`vowel=a>o`) e os cantores (`players=`); o coro espera o seu ouvido. A etapa 11, as notas entre as notas, saiu na 0.35.0 (seção 20): os maqams e os ragas no `mode=`, o `tuning=` (just, pelog, slendro), o pitch bend no MIDI e o quarto de tom na partitura.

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
- **Os jeitos de tocar da guitarra:** o `>` da 3.3 vira o glissando, que o MuseScore toca (o bend e o abafado da partitura, ele não toca: seção 9.1), e o `strum` vira o rasgueado.
- **O coro:** o Muse Choir não lê o texto da partitura (etapa 0, seção 9.1): ele canta sempre a mesma vogal. O `vowel=` fica para o coro da conta (3.7).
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

- **A voz que canta a letra.** Nem a conta nem os Muse Sounds instalados cantam palavras. Os estilos cantados entram na versão instrumental: a base, e a melodia num instrumento. A etapa 0 mostrou que o Muse Choir não canta sílabas escritas na partitura (seção 9.1).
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

## 9. A etapa 0 (10/12/2026)

Os três protótipos estão em `.claude/prototipos/todos-os-estilos/`. O que ouvir está no fim desta seção.

### 9.1 Os Muse Sounds de perto

O `muse.js` escreve uma partitura curta para cada instrumento (um compasso de pausa, quatro semínimas, uma semibreve e outra pausa, a 120), com o `instrument-sound` tirado da lista do próprio MuseScore, toca no MuseScore 4.7.8 e mede.

- **Quais tocam:** 40 dos 61. Os 21 que foram para o som básico são, quase todos, os que não estão instalados (a sanfona, o bandoneón, o banjo, o bandolim, o cavaquinho, o sitar, o koto, a gaita de boca, a gaita de foles, a flauta de pã, o shakuhachi, a kalimba, a steel drum, o cajón, o djembê, a tabla, o clavinete). Três estão instalados e não tocaram: o piano de cauda (`keyboard.piano.grand`; o `keyboard.piano` toca), a flauta contralto e o agogô. A etapa 2 acha o par certo de nome e identidade para eles.
- **O nome decide.** O MuseScore escolhe o instrumento pelo nome escrito na partitura (`instrument-name`) antes da identidade do som. A mesma parte de chimbal, com a mesma identidade (`drum.group.set`), toca com os Muse Sounds quando se chama "Drumset" e com o som básico quando se chama "Hi-hat", como o Ferret escreve hoje. Nos exemplos, trocar só a identidade deu 6 de 7 partes no rock, 4 de 5 no jazz e 3 de 4 no coral; trocar também o nome deu todas. **Então o `midi=` da etapa 2 escreve os dois:** o nome do instrumento dos Muse Sounds e a identidade dele.
- **O mesmo som duas vezes:** sim. O piano, a guitarra, o coro e as congas deram o mesmo md5 na segunda vez; o jazz inteiro também, e cada parte tocada três vezes deu três vezes o mesmo arquivo.
- **Quanto adianta:** dos 40, 35 ficam entre 25 ms antes e 10 ms depois do tempo (a metade, a 5 ms ou menos); cinco adiantam mais: o corne inglês, a marimba e as castanholas 30 ms, a celesta 40 ms e o tam-tam 120 ms (ele cresce antes da pancada). Na mistura (3.6), 25 ms passam; o tam-tam pede um acerto.
- **A sala:** quase todos tocam de 1 a 2 s depois do fim da nota, até as claves, que são um estalo seco. O MuseScore põe a sala dele no som. Na mistura (3.6), a parte que vem do MuseScore já traz uma sala: o Ferret põe menos da dele nessa parte, ou a etapa 6 acha como desligar a do MuseScore.
- **A afinação:** a maioria fica a 12 centésimos ou menos; o piano de armário fica a 35 (de propósito: é um piano de bar), o vibrafone a 15, o xilofone a 18.
- **O coro não lê o texto:** com a letra "a", com "o", com sílabas ou sem letra nenhuma, o WAV sai igual, byte a byte. O `vowel=` sai da 3.5, e o coro com sílabas não sobe para a etapa 2 (seção 5). A vogal fica para o coro da conta (3.7, etapa 10).
- **A guitarra:** o bend da partitura e o abafado com a palma saem iguais à nota lisa, byte a byte: o MuseScore não toca os dois, escritos assim. O slide toca: a altura vai do mi ao lá em uns 0,3 s. Então, na partitura, o `>` da 3.3 vira o glissando (que toca), e o `art=mute` fica só na conta até a etapa 2 achar outro jeito de escrever o abafado.
- **Os quartos de tom tocam:** com o `<alter>0.5</alter>`, o sax sobe 60 centésimos e o violino 38, contra os 50 pedidos. Dá para a etapa 11 ir ao MuseScore também.
- **O tempo:** de 2 a 4 s por partitura curta, quase tudo carregando os instrumentos; um exemplo inteiro, de 3 a 8 s.
- **A partitura de uma parte só, recortada à mão** da partitura inteira, fez o MuseScore cair (o sax do jazz) ou travar. A mistura (3.6) toca cada parte sozinha: a partitura de cada parte tem que sair do próprio Ferret, inteira (o andamento, o compasso), e não recortada. O protótipo da etapa 6 confere isso antes.

**A licença.** A página oficial do contrato dos Muse Sounds não abre mais (musehub.com/eula dá erro). Pelas cópias publicadas ([no fórum do MuseScore](https://musescore.org/en/node/344132) e [num pacote do Linux](https://github.com/neferin12/muse-sounds-manager-aur/blob/main/LICENSE)), o som pode ser usado nas suas próprias gravações e composições, misturado com outros sons numa música, e não pode ser distribuído como som avulso, amostra ou biblioteca. Uma trilha de jogo feita de uma composição parece caber. Uma parte isolada (o WAV só do coro, o `--stems` de uma parte que veio do MuseScore) é a zona cinzenta: ela é quase o som do instrumento sozinho. **Antes de vender um jogo com esse som, confirme com a Muse Group;** isto não é conselho jurídico. Na etapa 6, o `--stems` de uma parte do MuseScore avisa disso.

### 9.2 Um exemplo por família

Em `familias/`: `trance`, `rock`, `samba`, `jazz`, `salsa`, `maqam`, `gamelao` e `coral`, cada um com a folha (`.png`). Todos saem sem aviso. O que o Ferret de hoje já faz e o que falta, de cada um, está no começo do arquivo. O que as folhas mostram:

- **trance:** o tapete picado está escrito à mão em cada seção (`chord x . x x . x x .`), e a subida do filtro só anda numa direção. É o que a etapa 1 resolve.
- **rock:** o grave fica cheio de 50 a 200 Hz (o bumbo, o baixo e as duas serras no mesmo lugar). A guitarra de verdade (a etapa 7) tem a caixa do amplificador, que corta esse grave.
- **samba e salsa:** cabem com o `tom` e o `perc`, mas cada peça é um `perc` afinado à mão; o pandeiro é um chocalho. A etapa 3 dá o timbre e o ritmo.
- **maqam:** o hijaz cabe no menor harmônico (ele é o quinto modo); o rast e o bayati, com os quartos de tom, não cabem. O bordão do celo segura o ré o tempo todo, e o grave fica amarelo na folha: é o estilo, mas ouça se ele pesa.
- **gamelão:** o kotekan (o polos e o sangsih entrelaçados) sai bem com dois `bell`; o gongo com `fm ratio=1.41` apertou o limitador até eu baixar o volume dele.
- **coral:** quatro synth com vibrato no lugar das vozes.

Os quatro com instrumentos nos Muse Sounds (`rock`, `jazz`, `salsa`, `coral`) saem também pelo MuseScore: `familias/x_musescore.wav`. O `versoes.js` faz o que a etapa 2 faria: troca, parte por parte, o nome e a identidade do instrumento pelos dos Muse Sounds.

### 9.3 As contas mais difíceis

O `contas.js` calcula quatro timbres fora do Ferret e mede como na orquestra: a afinação nota a nota pela faixa, o brilho (o centro do espectro) com a nota fraca e a forte, e o tempo de conta.

| timbre | afinação | brilho, fraca → forte | conta por segundo de som | o que falta |
|---|---|---|---|---|
| guitarra (a corda, o captador, a distorção, a caixa) | 0 centésimos, de mi 2 a dó 6 | 1.336 → 1.417 Hz; a pesada chega a 2.225 Hz | 1,5 ms | a força quase não muda o brilho: a palheta precisa pesar mais |
| piano (os parciais esticados, três cordas por nota, o martelo) | até 3 centésimos, de dó 1 a lá 7 | 874 → 1.235 Hz | 4,4 ms | o pedal e a ressonância das outras cordas |
| coro (8 vozes, a serra com vibrato, 5 formantes por vogal) | até 7 centésimos | igual: a força ainda é só o volume | 15 ms | a voz forte mais brilhante; numa nota a medida pulou uma oitava (o primeiro formante do "a" fica perto do segundo harmônico), a conferir na etapa 10 |
| sitar (a ponte que zumbe e as cordas simpáticas) | 0 centésimos | 1.755 → 1.814 Hz | 3 a 5 ms | **a ponte ainda não zumbe:** com ela, o som fica até um pouco mais escuro que sem ela. A conta precisa de outro jeito (a ponte que encurta a corda quando ela encosta) |

As vogais se separam como devem: no começo da nota, o centro do espectro vai de 652 Hz no "u" a 1.418 Hz no "i". Todas as contas são baratas: a mais cara, o coro de 8 vozes, gasta 15 ms por segundo de som.

### 9.4 O que ouvir

1. **Os exemplos:** `npm run web -- --dir .claude/prototipos/todos-os-estilos/familias` abre a página com os oito. Para cada família, diga o que soa bem e o que não serve.
2. **As versões do MuseScore:** `familias/rock_musescore.wav`, `jazz_musescore.wav`, `salsa_musescore.wav` e `coral_musescore.wav`, contra os mesmos exemplos na página. Diga, instrumento por instrumento, de onde o som deve vir.
3. **As contas:** em `contas/`, a guitarra (`guitarra_limpa`, `guitarra_pesada`, `guitarra_abafada`, `guitarra_solo`), o `piano`, o coro (`coro_soprano_a` a `_u`, `coro_baixo_a`, `coro_hino`) e o sitar (`sitar`, `sitar_sem_jawari`). Qual convence, e qual fica nos Muse Sounds.
4. **Os Muse Sounds um por um:** `muse/*.wav`, se quiser conferir algum.

### 9.5 O que a etapa 0 muda no plano

- **A ordem da seção 6 continua.** Nada do que a etapa 0 achou pede outra.
- **A etapa 2** escreve na partitura o nome e a identidade do instrumento dos Muse Sounds (o nome decide); a bateria numa pauta vira o "Drumset"; o `vowel=` e o abafado saem dela; o `--musescore-check` diz, parte por parte, quem tocou com os Muse Sounds (o protótipo contou pelo registro do MuseScore, que não diz o nome da parte).
- **A etapa 5** escreve o bend como glissando na partitura.
- **A etapa 6** começa conferindo a partitura de uma parte só feita pelo Ferret, a sala do MuseScore e o aviso da licença no `--stems`.
- **A etapa 11** pode ir ao MuseScore: os quartos de tom tocam.
- **A etapa 7** traz uma conta nova para a ponte do sitar; a guitarra e o piano das etapas 7 e 8 esperam o seu ouvido.

## 10. A etapa 1: o som que balança (0.25.0, 10/12/2026)

### Como ficou

- **O balanço, `a~b@tempo`,** no `inst` e numa linha da seção: a opção vai de `a` até `b` e volta, uma volta a cada `tempo` (de 1/64 a 16/1, com o `.` e o `t` do `step=`). Vale no `cut=` e no `res=` (dentro da nota: um acorde segurado abre e fecha) e no `vol=`, no `pan=` e no `echo.mix=` (na mistura). Numa seção, o tempo anda (`@1/8>1/32`): a fase acelera aos poucos, sem pular. O do `inst` vale em toda seção que não escreve a mesma opção.
- **O relógio é o tempo escrito:** as voltas contam desde o começo da música e caem no compasso. Numa seção com `tempo=140>110`, o balanço e o recorte voltam do relógio ao tempo escrito pelo mapa do andamento (o caminho de volta, `tempoInv`), e freiam junto: duas voltas em dois compassos, mesmo com 2,25 semibreves de relógio.
- **`lfo=`, o jeito:** `sine`, `tri`, `square`, `saw`, `down` e `random` (um valor por volta, do `seed=`, do instrumento e da opção). Os pulos levam uns 4 ms. É um jeito por instrumento: o do `inst` vale na música inteira, e o de uma seção vale ali para todos os balanços do instrumento. Mediu-se o sorteio: em 2000 voltas, a média é 0,503, e uma volta não puxa a outra.
- **`chop=`, o recorte,** no `inst` e na seção: `x`, `.` e `x?` (sorteado por compasso e passo), até 64 passos, a borda de 5 ms, antes da sala e do eco. Depois do fim, o último recorte continua (a cauda segue o ritmo). Medido no tapete do esboço: o passo aberto fica em −27 dB, o fechado em −120.
- **Os nomes prontos:** `supersaw`, `wobble` (com o balanço `cut=250~2400@1/8`, que some quando o `cut=` é escrito), `reese`, `acid` (o acento: a nota forte abre mais o filtro) e `sub`. O volume de cada um, sozinho, foi medido e acertado em −18 LUFS, como os outros nomes prontos. As faixas do `--check` vão de A0 (o `sub`) a C7 (o `supersaw`).
- **Os avisos:** o balanço que não fecha a volta do loop (pela fase, no fim e no começo do loop); o salto na emenda quando um lado balança e o outro não (se o valor dos dois lados é o mesmo, não avisa: o balanço só muda de jeito); os dois valores iguais; o `lfo=` sem nada balançando; o `chop=` cujas letras não caem nas batidas. Cada erro diz o conserto, com um exemplo; sete casos novos conferem as mensagens, e um caso de aviso confere os quatro avisos.
- **Para conferir:** na folha, a faixa da opção desenha a onda, um ponto por pixel, com o nome por cima num fundo; o `chop=` ganha uma faixa com o volume. O `--at` diz quantas voltas o balanço dá no compasso (o do `inst` numa lista à parte, e o do `wobble` com o nome dele), e o `--diff` compara o balanço escrito (o tempo e o jeito também).
- **No estúdio:** o quadro "O balanço e o recorte" (o `lfo=` e o `chop=`) no instrumento; a opção que balança vira um campo de texto; o `lfo=` e o `chop=` mudam também numa seção; o campo da seção aceita o `~`.
- **No jogo:** cada trecho do `.tres` sai com o balanço e o recorte no relógio da música; o caso `eletronica` entrou no `test/jogo.js`, e os trechos somam a música.
- **Na memória das notas da página:** a chave leva o balanço. Um teste novo muda só o jeito e o tempo de dois balanços e confere que só aqueles dois instrumentos são calculados de novo, e que o som sai igual ao calculado do zero.
- **No MIDI e na partitura,** só as notas: o `supersaw` vai como a serra (82) e os outros quatro como o baixo de sintetizador (39).
- **O exemplo `trance`** (`exemplos/trance.ferret`) é o da etapa 0 reescrito: o tapete picado pelo `chop=` (antes, escrito à mão em cada seção), o arpejo com o filtro que balança a cada compasso e a quebra em que o balanço acelera (`cut=500~6000@1/2>1/16`). O guia ganhou o capítulo 9, "Os estilos do mundo", com o trance, o dubstep, o drum and bass, o acid e o trap.
- **Ficou de fora da 3.1:** o balanço no `width=` e no `drive=`. Os dois valem nota a nota, dentro da conta de cada voz; balançar pede mexer nela. Entram se fizerem falta.

### O que ouvir

- **O exemplo `trance`,** e os cinco exemplos do capítulo 9 (copie na página): se o `supersaw` é largo demais, se o recorte de 5 ms estala, se a quebra acelera bem.
- **Os cinco nomes prontos:** o `wobble` (o balanço redondo a cada colcheia é o certo?), o `reese` (bate o bastante?), o `acid` (o acento e o glide soam como o 303?) e o `sub` (o escorregão de 70 ms).

## 11. A etapa 2: os Muse Sounds para o resto (0.26.0, 10/12/2026)

### Como ficou

- **Os nomes do `midi=`:** os teclados (`piano`, `upright`, `harpsichord`, `wurly`, `hammond`), as guitarras (`guitar`, `nylon`, `steel`, `ebass`), o `sax` e o `choir`, os teclados de percussão (`marimba`, `vibraphone`, `xylophone`), os sopros que faltavam (`englishhorn`, `bassclarinet`) e a percussão (`conga`, `bongo`, `timbales`, `cuica`, `claves`, `guiro`, `maracas`, `cabasa`, `tambourine`, `castanets`, `cowbell`, `woodblock`, `taiko`, `tamtam`). Cada um vai na partitura com o nome e a identidade do MuseScore, no MIDI com o programa do General MIDI, e no `--check` com a faixa do instrumento de verdade. O som do Ferret não muda.
- **O naipe, `voice=`:** o sax `soprano`, `alto` (o de sempre), `tenor` ou `baritone`, cada um escrito na partitura como o músico lê (o tenor uma nona acima); o coro `soprano`, `alto`, `tenor`, `bass`, `women` ou `men`. O coro pede o naipe: sozinho, o MuseScore escolhe um, e o coro inteiro é um grupo, com um `inst` para cada naipe. O `voice=` com número dá erro com a dica do `voices=`, e fora do sax e do coro, com a lista.
- **A bateria numa pauta, o grupo de bateria:** `group bateria : bumbo caixa chimbal` (o primeiro do grupo é bateria) junta as peças numa pauta "Drumset", cada peça na sua altura e com a sua cabeça, que o MuseScore toca com o Drum Kit. Ele não toca numa seção, não muda o som, e não entram o instrumento com nota, a percussão com pauta própria e o `riser` (cada caso dá um erro com o conserto). Duas peças novas do `midi=`, para a bateria: `ride` (o prato de condução, que faltava ao jazz) e `rim` (o aro da caixa).
- **O `--musescore-check`, parte por parte:** o registro do MuseScore não diz o nome da parte, e numera as faixas numa ordem que não segue a das partes (medido: a mesma parte 11, no som básico, foi a faixa 6 numa partitura e a 5 noutra, com mais duas partes no som básico). Então, na mesma rodada (a lista de trabalhos, `-j`), o MuseScore toca também cada parte sozinha, no primeiro compasso: meio segundo por parte, e o registro de cada uma diz o som dela. Cada parte que caiu no som básico ganha uma linha com o conserto, e as do mesmo conserto vão juntas; no `--json`, o `musescore.parts`.
- **Medido no MuseScore 4.7.8, com as nove coleções instaladas** (`medir.js`, em `etapa2/`): cada nome da partitura toca com os Muse Sounds, menos três: o contrabaixo sozinho (`contrabass`; os Muse Strings só têm o naipe), o chimbal sozinho (`hat`) e o `ride` sozinho (os dois só existem dentro da bateria). O conserto de cada um está no `--musescore-check`: o `midi=basses` e o grupo de bateria. O house, por exemplo, toca com os Muse Sounds em 3 das 8 partes: os dois chimbais pedem o grupo, e os três sintetizadores não têm instrumento de verdade.
- **O nome decide também na bateria:** com os nomes do Ferret nas peças (`conducao`, `chimbal`), a pauta com o prato de condução na frente caiu no som básico; com os nomes do General MIDI ("Ride Cymbal 1", "Closed Hi-Hat"), toca em qualquer ordem. As peças levam os nomes do General MIDI.
- **Ficou de fora:** a flauta contralto, a flauta baixo e o agogô (instalados, mas o MuseScore não acha o som deles pelo nome; fica para quando o nome certo aparecer); o `kit=` (o "Drum Kit", o "Trap Kit" e o "Big Kit" deram o mesmo WAV, então o nome não escolhe a bateria); o gongo (o nome cai nas tigelas; o `tamtam` toca); o `drive=` que escolheria a guitarra limpa ou pesada (não achei como a partitura escolhe); o `strum` como rasgueado e o `>` como glissando ficam com a etapa da nota que se curva. O MusicXML dos exemplos de antes não mudou, nem o som de nenhuma música.
- **No estúdio:** o campo `voice=` aparece quando o `midi=` é o sax ou o coro; trocar o `midi=` tira o naipe que não vale mais, e o coro já começa num naipe.
- **O exemplo `jazz`** (`exemplos/jazz.ferret`) é o da etapa 0 com os nomes novos: o piano, o sax tenor e a bateria numa pauta, que o MuseScore toca com os Muse Sounds nas 4 partes. O capítulo 9 do guia ganhou "Os Muse Sounds: o jazz no MuseScore", e a referência, a lista dos nomes com a faixa de cada um.

### O que ouvir

- **O jazz no MuseScore:** `ferret exemplos/jazz.ferret -o jazz.musicxml --musescore-check` grava `jazz_musescore.wav`. O piano, o sax tenor e a bateria de jazz soam como devem? O swing chegou? O `--musescore-check` mediu o som do MuseScore uns 7 dB abaixo do Ferret.
- **O caso `test/casos/muse.ferret`,** pelo mesmo comando: a guitarra, o baixo elétrico, a marimba, o coro em quatro naipes, as congas e o cowbell, cada um com o som gravado.
- **No Ferret, nada muda de som:** o `keys` e o `clarinet` do jazz continuam os de sempre. O piano e o sax da conta são as etapas 7 e 8.

## 12. A etapa 3: os ritmos com nome e a percussão do Brasil e do mundo (0.27.0, 10/12/2026)

### Como ficou

- **Quinze tambores e sinos novos,** todos na bateria (tocam em `pattern`): `surdo`, `zabumba`, `alfaia`, `tamborim`, `pandeiro`, `cuica`, `agogo`, `conga`, `bongo`, `cajon`, `djembe`, `tabla`, `darbuka`, `bodhran` e `taiko`. Cada um tem **dois toques**: o `X` é o aberto (o grave, o centro da pele) e o `x` o outro (o abafado, o agudo, a borda). Na bateria de antes, o `X` só era mais forte; aqui ele também muda o som.
- **A conta:** a pele são os modos de uma membrana (as alturas que uma pele redonda tem), com a nota que cai um pouco depois do golpe; a tabla tem os modos afinados de uma pele carregada (a nota que ela tem). O pandeiro soma as platinelas (seis parciais de metal e um chiado), o agogô é um sino de dois modos, o cajón e o taiko na borda são madeira, e a cuíca é uma serra que sobe e desce de altura, do tamanho da nota (`x - -` segura). `tune=`, `decay=` e `tone=` valem em todos (na cuíca, só o `tune=`).
- **O volume medido:** cada tambor sozinho, com a mesma frase (`X . x .` em semicolcheias, a 100 bpm), soa a menos de 0,15 dB do `tom`. Cada toque é medido uma vez (os primeiros 100 ms, numa força só) e vai para o volume dele, então o `x` fica de 2 a 6 dB abaixo do `X` em todos, e o `tune=` não muda o volume. Sozinhos, só o bongô (0,6 dB), o cajón (1,0 dB) e o djembê (0,4 dB) fazem o limitador apertar.
- **O `rhythm`:** `surdo : rhythm samba` escreve a linha inteira com a parte daquele instrumento no ritmo, como o `euclid`. A parte sai pelo timbre (o `surdo` toca a do surdo, o `snare` a da caixa) ou pelo nome escrito depois (`rhythm samba segunda`). Os ritmos: `samba` (nove partes), `partido`, `baiao`, `son` e `rumba` (as claves, com o lado `3-2` ou `2-3`), `tresillo`, `bossa` (o bumbo, a clave da bossa no aro e o chimbal, também com o lado), `onedrop`, `dembow` e `bulerias` (12 tempos, em 12/8, com as palmas e o cajón). Algumas batidas são `x?`, que cada volta sorteia de novo pelo `seed=`.
- **Os erros e o aviso:** o ritmo que não existe, a parte que não existe, o timbre sem parte (pede o nome dela), o lado da clave num ritmo sem clave, o `rhythm` numa linha de notas, o `step=` que não é a semicolcheia, a linha só com `rhythm`. O compasso fora do estilo (o samba em 3/4) dá aviso: a volta do ritmo atravessa o compasso.
- **O `--at`** mostra, em cada linha de `rhythm`, a parte inteira em `x` e `.`, para copiar num pattern e mudar à mão. **No estúdio,** a grade da bateria mostra a parte, com as casas travadas (ela muda no código); a nota de teste dos tambores toca os dois toques (`X . x .`), e as Propriedades têm o `tune=`, o `decay=` e o `tone=` de cada um.
- **No MIDI**, o `X` e o `x` são duas notas onde o General MIDI tem as duas (a conga 63 e 62, o bongô 61 e 60, a cuíca 79 e 78, o agogô 68 e 67, o surdo 87 e 86 do General MIDI 2, a zabumba, o cajón, a tabla, a darbuka); os outros são uma nota só. O `midi=surdo` (ou `pandeiro`, `cajon`…) vale num instrumento de bateria.
- **Na partitura,** cada tambor ganha uma pauta com o nome que o MuseScore reconhece. Medido no MuseScore 4.7.8 (`todas.musicxml`, em `etapa3/`): 11 dos 15 tocam com os Muse Sounds; o agogô, o cajón, o djembê e a tabla caem no som básico (os Muse Sounds não têm esses quatro), e o `--musescore-check` diz isso na parte deles.
- **O exemplo `samba`** (`exemplos/samba.ferret`): a bateria inteira pelo `rhythm samba` (o surdo de primeira e de segunda, o tamborim, o pandeiro, o agogô, o ganzá e, na volta, a cuíca), o cavaquinho e o violão que anda. O capítulo 9 do guia ganhou "O samba: os tambores e os ritmos com nome" e "Os outros ritmos com nome"; a referência, a tabela dos quinze tambores e a dos ritmos com as partes.
- **Os casos:** `test/casos/percussao_mundo.ferret` (os quinze, os dois toques e as opções), `ritmos.ferret` (todos os ritmos, menos a bulería, com o lado `2-3`), `bulerias.ferret` (em 12/8), e onze erros e avisos em `test/casos/erros/`. As músicas de antes soam igual, byte a byte, e o MIDI e a partitura delas também.

### De onde vêm os ritmos

As claves do son e da rumba, o tresillo, o sino e o tamborim do samba e o partido-alto são os da enciclopédia (as páginas "Clave (rhythm)", "Bell pattern", "Partido alto" e "Tresillo" da Wikipédia em inglês). O resto são as levadas conhecidas de cada estilo, escritas por mim: **a zabumba do baião, o cajón da bulería, a cuíca e o pandeiro do samba** são os que mais pedem o seu ouvido.

### Ficou de fora

- **O xote, o maracatu, a cáscara e o afrobeat:** não achei uma transcrição em que eu confie. Entram quando houver uma (ou quando você ditar a levada).
- **O `art=mute` nos tambores:** o abafado é o `x`. Um terceiro toque (o tapa da conga, o slap do djembê) fica para quando um ritmo pedir.
- **Os dois toques na partitura:** o MIDI tem as duas notas, mas a partitura escreve o `X` e o `x` na mesma linha da pauta.
- **O triângulo do baião** usa o `triangle` da orquestra, com o acento no `X`; o triângulo aberto e fechado da mão esquerda não existe ainda.

### O que ouvir

- **Cada tambor:** `test/casos/percussao_mundo.ferret` toca os quinze, dois compassos cada grupo. O `X` e o `x` de cada um são diferentes o bastante? O surdo é grave e redondo, o tamborim seco, o pandeiro tem as platinelas, a cuíca geme?
- **Cada ritmo:** `test/casos/ritmos.ferret` (dois compassos de cada: samba, partido, baião, as claves, a bossa, o one drop, o dembow) e `test/casos/bulerias.ferret`. Os que eu escrevi (a zabumba, o cajón, a cuíca, o pandeiro) soam como o estilo?
- **O samba:** `exemplos/samba.ferret`, na página (Arquivo › Exemplos). A bateria balança como samba, ou soa como uma máquina?

## 13. A etapa 4: o compasso e o andamento livres (0.28.0, 10/12/2026)

### Como ficou

- **O compasso de uma seção:** `section danca meter=7/8 beats=2+2+3`. O `meter=` vale só na seção; as outras ficam no do `song`. O `beats=` (também no `song`) diz os grupos, e precisa somar o número de cima do compasso. O pattern tocado na seção conta os passos no compasso dela, e o aviso diz qual é ("7 por compasso no 7/8"); o `chop=` é conferido em cada compasso que a música usa.
- **Os acentos:** no começo de cada grupo, o `chord` (também com o ritmo escrito) e o `arp` tocam 0.2 mais forte, e o `euclid` toca `X`. Sem `beats=`, nada muda.
- **O rubato:** `rubato=0.2`, no `song` ou na seção (`rubato=0` desliga o do `song` ali). Cada frase de quatro compassos ganha uma curva de andamento sorteada pelo `seed=`: a soma de três ondas, que segura no começo, corre no meio e segura no fim, em oito pedaços por compasso. Depois, a frase inteira é acertada para durar o mesmo que sem rubato: medido no `test/casos/rubato.ferret`, a seção com `rubato=0.3 tempo=96>72` dura 11,507 s, com ou sem o rubato.
- **A fermata:** `fermata=2` faz o último tempo da seção durar três. O tempo é a figura de baixo do compasso, a semínima pontuada no 6/8 ou o último grupo do `beats=`. O andamento cai ali, então todos seguram juntos; com o `tempo=96>72`, ela vem depois do rit.
- **A tabela de andamento:** o rubato e a fermata são mais pedaços dela, com o andamento em linha reta, como o `tempo=96>72`. Uma seção com `meter=`, `rubato=` ou `fermata=` liga a tabela (com ela, cada compasso sabe onde começa); sem eles, nada muda.
- **A folha** mostra na faixa da seção o compasso quando ele muda (`danca 7/8 (2+2+3)`), o rubato e a fermata. O `--at` diz `em 7/8 (2+2+3)` e conta o tempo no compasso do trecho; o `--info` mostra cada seção com o dela; o JSON do WAV leva o `meter`, o `rubato` e a `fermata` (com o fim da seção).
- **No MIDI,** a fórmula de compasso muda na barra de cada seção; o rubato e a fermata vão no andamento, a cada semicolcheia.
- **Na partitura,** o compasso muda na barra, com os grupos em cima (`2+2+3` sobre o `8`); o rubato ganha a palavra e o andamento escondido em cada tempo. **A fermata vai na barra do fim da seção.** Medido no MuseScore 4.7.8: na nota, ele dobra o tempo dela (a semínima de 0,5 s passou a durar 1 s), além do andamento escondido; na barra, ele mostra o sinal e não muda o tempo. No `--musescore-check` do exemplo, as seções ficaram a menos de 2 dB do Ferret.
- **Uma correção na partitura:** a nota que solta pouco antes da próxima era esticada até ela (para esconder o `gate=`), e isso também valia para a nota segurada até a barra, quando o compasso seguinte começa com uma pausa curta. Agora a nota que acaba bem na barra fica, e a pausa aparece. Das partituras de antes, só a da bossa muda: no compasso 12, o tema escreve `. 6 - 7…`, e o dó do compasso 11 não é mais ligado por cima da pausa. O som não muda.
- **Na música do jogo,** o `.import` de cada trecho conta as batidas do compasso dele (o 7/8 a 240 colcheias por minuto, sete por compasso). A fermata conta como o andamento que muda (o `-o .tres` avisa), e o rubato ganha uma linha: a troca cai certa no fim de cada frase.
- **No estúdio,** a seção ganhou o compasso (a lista ganhou o 5/8 e o 9/8), os grupos, o rubato e a fermata; a música, os grupos e o rubato. A grade do pattern conta os passos no compasso da seção que toca ele.
- **O exemplo `balcas`** (`exemplos/balcas.ferret`): a introdução livre (`rubato=0.25`), a dança em 7/8 contada 2+2+3, com o clarinete, a sanfona, a darbuka e o pandeiro, e o fim que freia e segura (`fermata=2`). O capítulo 9 do guia ganhou "A dança dos Bálcãs"; a referência, "O compasso, o rubato e a fermata".
- **Os casos:** `test/casos/compasso_secao.ferret` (o 4/4, o 7/8 em 2+2+3, o 3/4 e o 5/4 em 3+2, com o loop no 7/8), `rubato.ferret` (o rubato do `song`, o de uma seção com rit. e fermata, e a fermata no 6/8), seis erros e dois avisos em `test/casos/erros/`, e duas linhas em `test/comandos.txt`. O `test/saidas.js` lê o compasso de cada compasso da partitura. As músicas de antes soam igual, byte a byte, e o MIDI delas também.

### Ficou de fora

- **O agrupamento das colcheias na partitura:** a partitura não escreve as barras que juntam as colcheias, e o MuseScore junta o 7/8 do jeito dele, sem seguir o 2+2+3. Escrever o agrupamento fica para quando incomodar na leitura.
- **O compasso que muda no meio de uma seção:** cada seção tem um compasso. Para trocar, divida em duas seções.
- **A fermata numa nota só** (a melodia segura e o resto continua): a fermata é da seção inteira.
- **O tamanho da frase do rubato** é fixo, quatro compassos.

### O que ouvir

- **O exemplo:** `exemplos/balcas.ferret`, na página (Arquivo › Exemplos › Dança dos Bálcãs). A introdução respira como um músico ou parece arrastada? O `rubato=0.25` é muito? A dança balança no um-dois, um-dois, um-dois-três?
- **Os acentos:** no começo de cada grupo, o acorde e o arpejo tocam 0.2 mais forte. Dá para ouvir os grupos? É demais?
- **A fermata:** no fim, depois do rit., o último tempo dura três. Soa natural, ou o fim fica comprido?
- **Os casos:** `test/casos/rubato.ferret` (o rubato leve na música, o forte numa seção) e `test/casos/compasso_secao.ferret` (o 7/8, o 3/4 e o 5/4 em seguida).

## 14. A etapa 5: a nota que se curva (0.29.0, 10/12/2026)

### Como ficou

- **O `>` dentro do passo:** `3b>3` sai da terça menor e chega na maior, e `5>6>5` sobe e volta. O nome da nota também vale (`Eb4>E4`). A nota se divide em partes iguais, uma para cada ida: em cada parte, ela vai para a nota seguinte logo no começo e fica nela. A ida é macia, começa e termina devagar. A curva vai até duas oitavas (24 semitons) da primeira nota.
- **O `bend=`:** em quantos segundos a nota chega na outra, de 0.01 a 4, numa linha do pattern ou no pattern inteiro. Sem ele, ela chega num quarto da nota. Um `bend=` sem nenhum `>` não muda nada, e o Ferret avisa.
- **Os timbres que curvam:** todos os que têm altura: o pluck, o pad, o bass, os sintetizadores (do `synth` ao `sub`), o fm, o keys, o organ, as cordas com arco e o pizz, os metais, as flautas e as palhetas. O bell, o tímpano, a harpa, a celesta, o glockenspiel e os sinos não curvam: tocam só a primeira nota, e o Ferret avisa (também no `with=` para um deles).
- **O pluck,** a corda calculada, muda o comprimento da corda a cada 16 amostras. Medido nos protótipos (`.claude/prototipos/todos-os-estilos/etapa5/`): todos os timbres seguem a curva 67→69→67, e a corda que se curva não estala. O maior salto no agudo foi de 2,4 dB, contra 2,8 dB numa nota sem curva.
- **Com o resto da linguagem:** o tom de outra seção, o `up=` e o `follow=chord` levam todos os pontos da curva juntos. O `glide=` da nota seguinte sai de onde a curva chegou. O aviso da nota fora do tom olha a nota onde a curva chega, então a `3b` do blues não avisa.
- **Para conferir sem ouvir:** a folha desenha a curva. O `--at` escreve `D#4>E4`, e o `--diff` conta a curva que mudou como nota trocada (`E4 → D#4>E4`). No `--info`, a nota mais alta e a mais baixa contam a curva inteira.
- **No MIDI,** a curva vai no pitch bend, a cada 10 ms, e volta ao meio quando a nota solta. Acima de 2 semitons, o alcance do bend é aberto no começo da trilha (o RPN 0). A linha de comando diz quantas notas se curvam em cada trilha, e que o bend vale o canal inteiro.
- **Na partitura,** a nota que se curva vira uma nota para cada ponto, ligadas pelo glissando (a linha entre as notas). Medido no MuseScore 4.7.8: ele toca o glissando no fim da nota de onde ele sai, e chega na hora certa. No caso medido, o `3b>3` escorregou de 0,9 a 1,5 s, e o `5>6>5` de 4,9 a 5,2 s e de 6,9 a 7,0 s. Por isso a primeira nota dura até onde a curva chega, arredondada na semicolcheia.
- **No estúdio,** a grade do pattern desenha a curva por cima da nota. As setas e o arraste levam a curva junto (↑ faz `3b>3` virar `3>4`). As propriedades do pattern ganharam a "curva (s)", que é o `bend=`.
- **O exemplo `blues`** (`exemplos/blues.ferret`): os doze compassos em lá, o shuffle, o baixo que anda, o órgão no contratempo e a guitarra que curva a nota, com `bend=0.12` nas três frases. O capítulo 9 do guia ganhou "O blues: a nota que se curva"; a referência, "A nota que se curva".
- **Os casos:** `test/casos/bend.ferret` traz o pluck, o lead com `bend=` e `glide=`, o keys, o bass, o pad, o violino, a flauta e as cordas com `follow=chord`. Uma seção em outro tom tem `up=1` e as cordas em pizz. São quatro erros e quatro avisos em `test/casos/erros/`, e quatro linhas em `test/comandos.txt` (o `--at`, o `--diff`, o MIDI e a partitura). O `test/saidas.js` confere o pitch bend do MIDI e as notas de chegada do glissando na partitura. As músicas de antes soam igual, byte a byte, e o MIDI e a partitura delas também.

### Ficou de fora

- **O sinal de bend da guitarra** na partitura (a seta com "1/2" ou "full"): o glissando toca no MuseScore e se lê em qualquer instrumento. O sinal fica para quando a partitura da guitarra pedir.
- **Uma curva por nota no MIDI:** o pitch bend vale o canal inteiro, então, num acorde do mesmo instrumento, as outras notas curvam junto. Separar as notas (uma por canal, o MPE) fica para quando aparecer.
- **O jeito da curva:** a ida é sempre macia, e cada ida tem a mesma parte da nota. Uma curva sob medida (sobe rápido e volta devagar) fica de fora.
- **O vibrato que entra quando a curva chega** (o da guitarra do blues): o `vibrato=` de hoje entra aos poucos depois de 0,15 s, com ou sem curva.

### O que ouvir

- **O exemplo:** `exemplos/blues.ferret`, na página (Arquivo › Exemplos › Blues). A guitarra curva como uma guitarra de blues? O `bend=0.12` é rápido demais, ou devagar?
- **A corda:** a nota que se curva no pluck soa como corda puxada, ou como um sintetizador? Tem algum estalo ou zumbido na curva?
- **A volta:** o `5>6>5` sobe e volta. Soa natural, ou pede uma ida mais rápida que a volta?
- **Os outros timbres:** em `test/casos/bend.ferret`, a voz do lead, o grave, o pad, o violino, a flauta e as cordas em pizz.
- **No MuseScore:** `-o blues.musicxml --musescore-check`. O glissando da guitarra no fim da nota soa bem, ou é melhor curvar logo no começo?

## 15. A etapa 6: a mistura dos dois (0.30.0, 10/12/2026)

### Como ficou

- **O `sound=musescore`** no `inst` pede o som daquela parte ao MuseScore Studio, com os Muse Sounds e o instrumento do `midi=`. O Ferret mistura esse som com o resto, como um instrumento dele: o `vol=`, o `pan=` e o `reverb=` (também escritos numa seção), o eco, o chorus, o `duck=` (dela e dos outros), o `chop=`, a sala, o volume final, o loop, a música do jogo (`.tres`) e o `--stems`. As opções do timbre (`attack=`, `cut=`…) e o `loose=` não valem: o MuseScore toca na grade. Outro valor (`sound=sampler`) dá erro; o `sound=` numa seção dá aviso (vale o instrumento inteiro); a peça de um grupo de bateria com `sound=musescore` dá erro, com o conserto.
- **A parte sozinha:** a partitura de cada parte é a do `-o musica.musicxml`, só com ela, e com o `vol=` e o `pan=` no meio (quem acerta os dois é a mistura; mudar o `vol=` não pede o MuseScore). O MuseScore toca todas as partes numa vez só: primeiro a partitura vira `.mscz`, depois o Ferret troca a mesa dele por uma sem a sala (o envio da sala em −100 dB) e o MuseScore grava. O piano e o coro do protótipo levaram de 5 a 11 s; o coral do exemplo, três partes, 7,5 s.
- **O som guardado** fica em `musica.musescore/`: um `parte.wav` (48 kHz, 16 bits, o pico em −1 dBFS, sem o silêncio do fim) e um `parte.json`, com o md5 da partitura da parte, o md5 do som, a versão do MuseScore, se tocou com os Muse Sounds e o ganho do pico. Se a partitura da parte não mudou, o Ferret usa o guardado, mesmo sem o MuseScore no computador. Com os mesmos sons guardados, o mesmo `.ferret` dá o mesmo WAV, byte a byte (conferido duas vezes no protótipo). O som guardado de outra versão do MuseScore continua valendo, com um aviso que diz o que apagar.
- **O volume acertado:** o Ferret mede a parte tocada pelo timbre (com a força do `dyn=`, sem o `vol=` e o `pan=`) e põe o som do MuseScore no mesmo volume integrado; o `dyn=` não é aplicado de novo, porque já está no som do MuseScore. No protótipo, o piano subiu 8,5 dB e o coro 14,7 dB. Por isso a música fica equilibrada com e sem o MuseScore. O `--info` diz o ganho (`--json`: `musescore.gainDb`), e a folha e o `--info` dão o tipo "MuseScore".
- **O tempo das notas:** medido no protótipo, o MuseScore toca cada nota no instante da partitura, e nenhuma correção foi preciso. O tam-tam parece adiantar, mas é o próprio instrumento, que cresce antes da batida: a nota começa na hora certa.
- **O swing na partitura estava errado,** e foi consertado: o MuseScore lê o "Swing" do MusicXML como o lugar do contratempo (o `second` sobre o `first`), e não como a proporção das duas notas, como o padrão diz. Medido no MuseScore 4.7.8, com o xilofone e o MIDI que ele mesmo grava: com o `swing=0.64`, a partitura de antes (`64` e `36`) punha o contratempo em 56% do tempo; a de agora (`100` e `64`) põe em 64%, como o Ferret. As partituras das músicas com swing mudaram nessa linha (o jazz, o blues, o lo-fi e o caso `muse`); o som delas não muda. Outro programa de partitura pode ler o "Swing" do jeito do padrão.
- **Sem o MuseScore** (e sem o som guardado), a parte toca com o timbre, e o Ferret avisa, na linha e na coluna do `sound=`, com o conserto: onde achar o MuseScore, ou que o som desta versão da parte não está na pasta. O `--diff` usa o som guardado na versão de antes, sem chamar o MuseScore.
- **Na página,** no modo pasta, a conta pede ao servidor o som das partes que não tem (`/__dir/musescore`, com a partitura de cada uma): o servidor usa o guardado ou chama o MuseScore (`npm run web -- --dir pasta --musescore caminho`, ou o `FERRET_MUSESCORE`), e a página traz o WAV e calcula de novo, sozinha, tocando do mesmo ponto. Enquanto isso, a parte toca com o timbre, e a linha de baixo diz: "piano: o MuseScore está tocando (alguns segundos); por enquanto, toca com o som da conta". Medido: 10 s para o MuseScore tocar o piano depois de uma nota mudar, e o som da página e o da linha de comando deram o mesmo volume e o mesmo pico. Fora do modo pasta (no GitHub), a linha de baixo diz que as partes tocam com o som da conta. A página guarda o som das oito partituras mais novas.
- **No estúdio,** as propriedades do instrumento ganharam o "sound" (a conta do Ferret, ou `musescore`), menos nas peças de um grupo de bateria.
- **O `--stems`:** o canal de uma parte do MuseScore sai com um aviso: sozinho, ele é quase o som do instrumento, e a licença dos Muse Sounds deixa a música feita com eles, e não o som avulso (seção 9.1). A pasta `musica.musescore/` não vai para o git do Ferret (o `.gitignore`); num jogo, quem decide é você, depois de confirmar com a Muse Group.
- **O exemplo `coral`** (`exemplos/coral.ferret`): as vozes femininas cantam o tema, as masculinas seguram os acordes, e o piano anda no arpejo, as três com `sound=musescore`. Na página do GitHub e nos testes, ele toca com o timbre (o pad e o keys). O capítulo 9 do guia ganhou "O som do MuseScore na mistura: o coral"; a referência, "A parte do MuseScore".
- **Os testes não chamam o MuseScore:** o caso `test/casos/mistura.ferret` (o piano com `sound=musescore`, o swing, o loop, o `vol=` e o `pan=`) tem o som do piano em `mistura.musescore/`, feito pelo próprio Ferret (`test/som-de-fora.js`), e não pelo MuseScore: o git não leva o som dos Muse Sounds. Quando a partitura da parte muda, o teste avisa, e o script refaz. São quatro casos em `test/casos/erros/` (o valor errado, a bateria numa pauta, o `sound=` numa seção, o som que falta), o `test/saidas.js` confere que os canais com a parte do MuseScore somados dão a música, o `test/web.js` confere o caminho novo do servidor, e o `test/comandos.txt` ganhou o `--stems` com o aviso e o `--info` sem o MuseScore. As músicas de antes soam igual, byte a byte; a partitura das músicas com swing mudou numa linha.

### Ficou de fora

- **A bateria numa pauta pelo MuseScore** (o grupo de bateria com `sound=musescore`): o som de cada peça viria misturado numa pauta só, e o Ferret mistura peça por peça. Fica para quando pedir.
- **O tempo solto e o sorteio do tempo** (`loose=`) na parte do MuseScore: a partitura sai na grade, e o MuseScore toca na grade.
- **O servidor espera o MuseScore:** enquanto o MuseScore toca (alguns segundos), o servidor do modo pasta não atende o resto (a página grava o que você mudou logo depois). Chamar o MuseScore sem parar o servidor fica para quando incomodar.
- **A versão dos Muse Sounds** no `.json`: o MuseScore não diz a versão de cada coleção pela linha de comando. O `.json` guarda a versão do MuseScore e se tocou com os Muse Sounds.
- **O coro com letra:** o MuseScore não lê o texto (seção 9.1); o coro canta "ah".

### O que ouvir

- **O exemplo:** `exemplos/coral.ferret`, na página do modo pasta (`npm run web -- --dir exemplos`, e abra o coral). A primeira vez, o MuseScore toca as três partes (uns 8 s); depois, a página toca o som dele. O coro e o piano do MuseScore combinam com a sala do Ferret? O volume de cada um ficou certo (o piano subiu de `vol=-11` para `vol=-5`, que eu acertei pela folha)?
- **Com e sem o MuseScore:** na página do GitHub (Arquivo › Exemplos › Coral), as mesmas partes tocam com o pad e o keys. O equilíbrio entre as partes ficou parecido nas duas?
- **O grave:** na folha do coral, o espectrograma tem um chiado largo, embaixo de 100 Hz, a música inteira. É o fôlego do coro gravado, ou um ronco que pede um corte?
- **O loop:** `coral_loop.wav` emenda sem estalo (medido), mas o coro do MuseScore termina a frase e começa de novo. A respiração da emenda soa natural?
- **O swing no MuseScore:** `-o jazz.musicxml --musescore-check`. Agora o contratempo da partitura cai onde o Ferret toca; o jazz do MuseScore balança como o do Ferret?

## 16. A etapa 7: as cordas beliscadas e a guitarra com o amplificador (0.31.0, 11/12/2026)

### Como ficou

- **Dez timbres novos:** `guitar` (a guitarra elétrica), `nylon` e `steel` (o violão de náilon e o de aço), `cavaco`, `banjo`, `mandolin` (o bandolim), `sitar`, `koto`, `oud` e `kalimba`. A corda é a do `pluck` (Karplus-Strong), com o dedo de cada um (`bright=`), onde a corda é tocada e o tempo de queda (`decay=`), e o corpo: as ressonâncias do corpo do violino da 0.17.0, na escala do tamanho de cada instrumento (o banjo, uma pele mais aguda). O bandolim e o oud têm as cordas em par, um pouco desafinadas. A kalimba é uma lingueta de metal, como a celesta.
- **O dedo abafa a corda no fim da nota escrita:** diferente do `pluck`, que soa até o fim do `decay=`, as cordas novas param quando a nota acaba (em uns 60 ms na guitarra, 250 ms no violão). `x - - -` soa mais que `x . . .`, como no instrumento de verdade. **`art=mute`** é o abafado com a palma: a corda para logo e fica escura.
- **O amplificador da guitarra (`drive=`):** o canal inteiro passa por ele, depois das notas, e o acorde distorce junto (as notas se misturam na distorção, como no amplificador de verdade). A conta é a do protótipo da etapa 0: o médio-agudo distorce mais, a curva achata um lado mais que o outro, e a caixa do alto-falante corta o grave (90 Hz) e o agudo (5 kHz), com um pico em 1,9 kHz. O volume fica a menos de 1 dB do limpo, de `drive=0` a `drive=10` (medido com a mesma frase). Na guitarra, o `drive=` não é o da mesa de efeitos: ele é o amplificador. Numa seção, vale dali em diante.
- **O `chord power`** (também no `strum` e no ritmo escrito): a fundamental, a quinta e a oitava do acorde de cada compasso, sempre nessa ordem, com a fundamental do mi 2 ao ré# 3 (`oct=2`, o de partida). No grupo, dá erro: ele vale na linha de um instrumento.
- **A ponte do sitar (`buzz=`, de 0 a 1, 0.5 de partida):** as duas contas que encurtam a corda dentro da volta (a do protótipo e uma com a leitura de Lagrange) deixaram o som igual ou mais escuro, como a etapa 0 tinha medido. A conta que ficou age na saída da corda: o pedaço que passa do ponto de contato (que sobe ao longo da nota) vira um zumbido agudo. Medido pelo centro do espectro, a nota com `buzz=1` fica de 35% a 60% mais brilhante que sem a ponte, e continua mais brilhante enquanto cai (no ré 3: 1.476 → 2.031 Hz no começo, 527 → 749 Hz aos 2,2 s).
- **A faixa inteira, nota por nota** (`test/faixa.js`, com o abafado também): todas afinadas a menos de 11 centésimos, claras, e no mesmo volume das vizinhas (cada nota é medida e vai para o volume dela, como a harpa). O volume de cada uma sozinha é o do `pluck`, com a frase do `timbres.ferret`.
- **No MIDI e na partitura,** cada uma é o instrumento de verdade (o `midi=` com o mesmo nome): a guitarra, os violões, o banjo, o sitar, o koto e a kalimba do General MIDI; o cavaquinho, o bandolim e o oud com o violão. Os Muse Sounds têm a guitarra e os violões; os outros tocam com o som básico do MuseScore. O `--check` usa a faixa de cada um.
- **O exemplo `rock`** (`exemplos/rock.ferret`): duas guitarras pesadas em acordes de quinta (abafadas no verso, abertas no refrão), o baixo, a bateria e um solo com menos distorção, o eco e uma nota que se curva. O capítulo 9 do guia ganhou "O rock: a guitarra com o amplificador" e "As cordas do mundo"; a referência, "As cordas beliscadas e a guitarra" e o `chord power`; o estúdio, as opções de cada uma.
- **Os testes:** o caso `beliscadas` (todas, o abafado, o `strum power`, o `drive=` numa seção, a ponte e a curva), três casos de erro (o `buzz=` fora da faixa, o `power` num grupo, o `buzz=` fora do sitar) e a faixa. As músicas de antes soam igual, byte a byte.

### Ficou de fora

- **As cordas simpáticas do sitar** (as que ressoam sozinhas): o protótipo tinha, e elas embolavam o som. Ficam para quando o seu ouvido pedir.
- **O slide e o vibrato da guitarra:** a nota que se curva (`3b>3`) já faz o bend; o vibrato de mão fica para depois.
- **A sala de mola do surf** (o reverb de mola): a sala do Ferret é uma só, para a música inteira. O eco curto (`echo=1/16`) chega perto.
- **O abafado na partitura:** o MuseScore não toca o abafado escrito (seção 9.1), e a partitura não escreve.

### O que ouvir

- **A guitarra:** `exemplos/rock.ferret`, na página. As duas guitarras pesadas soam como guitarra, ou como um sintetizador sujo? O abafado do verso "galopa" como no rock? Tente `drive=3` (o crunch) e `drive=0` (a limpa) na base.
- **O solo:** a distorção mais baixa (`drive=4`) e o bend do fim combinam com a base?
- **As cordas do mundo:** o caso `test/casos/beliscadas.ferret` toca todas, uma frase cada. Qual convence (o violão, o cavaquinho, o banjo, o bandolim, o koto, o oud, a kalimba), e qual soa de plástico?
- **O sitar:** a ponte zumbe? Compare `buzz=0`, `0.5` e `1` na mesma frase.

## 17. A etapa 8: os teclados (0.32.0, 11/12/2026)

### Como ficou

- **O piano (`piano`):** a conta do protótipo da etapa 0, agora no Ferret. A corda dura estica os parciais (o parcial k em k·f·√(1 + B·k²)); duas cordas por nota no grave e três do meio para cima, um fio desafinadas (o batimento e a cauda que cai em dois tempos); o martelo forte acende os agudos (a força da nota e o `bright=`). O brilho, medido no dó 4: 798 Hz com a força 0.25, 933 com 0.6 e 1.049 com 1. O abafador para a corda no fim da nota, menos nas teclas de cima (do fá 6 para cima, sem abafador). **`pedal=`** vai de 0 a 1 (o meio pedal no meio), e numa seção muda ali. O `decay=` (12 s) é o tempo de queda no dó 4.
- **A afinação do piano:** de 2 a 7 centésimos acima, na faixa inteira (os parciais esticados puxam a medida; o piano de verdade é afinado assim, um pouco esticado). A conta: uns 14 ms por nota de 1 s, 34 com o pedal (o parcial fraco demais fica de fora).
- **O cravo e o clavinete** são cordas beliscadas, na conta da etapa 7: o cravo com a pena que belisca duas cordas (brilhante, com o corpo), o clavinete com a corda batida perto do captador (curto e anasalado; `art=mute` é o abafado do funk).
- **As barras** são a conta da celesta: a `marimba` (a madeira afinada em 1, 4 e 10, a baqueta macia), o `xylophone` (em 1 e 3, curto e duro), o `vibraphone` (o alumínio, longo, e o motor: **`motor=`**, em voltas por segundo, 4.5 de partida, 0 desliga), o `gamelan` (o bronze; duas barras por nota, 5 Hz uma da outra, uma abaixo e a outra acima da nota, que batem: o ombak) e o `gong` (o grave longo, que bate devagar).
- **A faixa inteira, nota por nota:** todos afinados (o gamelão e o gongo medidos pelo pico do espectro, como o glockenspiel: o YIN se confundia com o parcial 2,74 e com o batimento), claros e no mesmo volume. O volume de cada um sozinho é o do `pluck`.
- **No MIDI e na partitura,** o piano, o cravo, a marimba, o vibrafone e o xilofone são os dos Muse Sounds; o clavinete, o gamelão (na pauta do vibrafone) e o gongo (na pauta dos sinos), com o som básico do MuseScore. A nota que se curva não vale nos teclados (aviso); o aviso agora cita as cordas beliscadas entre as que curvam.
- **O exemplo `piano`** (`exemplos/piano.ferret`): a mão esquerda no arpejo com o pedal, a direita com o meio pedal e o tema, o `rubato=` e a `fermata=`. O capítulo 9 ganhou "O piano: a corda dura e o pedal" e "Os outros teclados"; a referência, "Os teclados".
- **Os testes:** o caso `teclados` (todos, o pedal e o meio pedal numa seção, o motor ligado e desligado, o clavinete abafado), o erro do `pedal=` fora da faixa, o aviso da curva no piano, e a faixa. As músicas de antes soam igual, byte a byte.

### Ficou de fora

- **A ressonância das outras cordas** com o pedal (as cordas soltas que vibram junto) e o som das teclas e do pedal: o protótipo não tinha, e a conta fica mais cara.
- **O pelog e o slendro** do gamelão: ficam para a etapa 11.
- **O vibrafone com o pedal** (o vibrafone também tem um abafador): as barras soam até sumir; `art=staccato` abafa.

### O que ouvir

- **O piano:** `exemplos/piano.ferret`. Ele convence como piano, ou soa de plástico (o plano diz que, se não convencer, o piano fica nos Muse Sounds: `midi=piano sound=musescore`)? O pedal da mão esquerda embola?
- **O caso `test/casos/teclados.ferret`:** o cravo, o clavinete (o abafado do funk no compasso 3), a marimba, o vibrafone (com o motor e sem ele), o xilofone, o gamelão (as duas barras que batem) e o gongo. Qual convence?

## 18. A etapa 9: os sopros populares e a palheta livre (0.33.0, 11/12/2026)

### Como ficou

- **O `sax`:** a conta do oboé e do fagote (a serra pelas ressonâncias fixas do tubo), com as ressonâncias do sax (650, 1.500 e 2.900 Hz no alto) e o ar em volta, mais forte no piano. O `voice=` (que já valia com `midi=sax`) agora vale no próprio tipo: o soprano sobe as ressonâncias 1,3 vez, o tenor desce para 0,78 e o barítono para 0,6; a faixa, o MIDI e a partitura seguem o naipe.
- **A palheta livre** é uma conta nova: o pulso estreito (a lâmina aberta uma fração do ciclo), sem vibrato, pelo filtro que abre com a força. A `accordion` tem três palhetas, uma no lugar e duas desafinadas (**`musette=`**, em centésimos, 14 de partida, de 0 a 50); o `bandoneon`, duas, a de cima uma oitava acima e mais fraca (a de baixo, uma oitava abaixo, confundia a altura: a medida dava a nota de baixo); a `harmonica`, uma só, mais brilhante, com o vibrato da mão.
- **A `bagpipe`** é a conta da palheta dupla, com as ressonâncias anasaladas. O bordão é outro `inst bagpipe` na nota segurada; a faixa desce a A2, para caber o bordão.
- **A `panflute` e o `shakuhachi`** são a conta da flauta com mais ar (2,2 e 3,5 vezes).
- **A sanfona, o bandoneón e a gaita de foles não respiram** (sem o aviso do fôlego) nem curvam a nota (aviso). A gaita de boca curva.
- **A faixa inteira, nota por nota:** todos afinados (a sanfona até 14 centésimos, que é o musette), claros e no volume das vizinhas. O volume de cada um sozinho é o do `pluck`. A conta: de 19 a 40 ms por nota de 1 s (a sanfona, com três palhetas, é a mais cara).
- **O exemplo `forro`** (`exemplos/forro.ferret`): a sanfona no tema e no acorde, a zabumba e o triângulo pelo `rhythm baiao`, o baixo e o modo mixolídio. O capítulo 9 ganhou "O forró: a sanfona e o baião" e "Os outros sopros"; a referência, "Os sopros populares".
- **Os testes:** o caso `sopros_populares` (os três naipes do sax, a sanfona com e sem musette, o bandoneón, a gaita que curva, a gaita de foles com o bordão, a flauta de pã e o shakuhachi), os erros do `musette=` e do naipe do sax. O erro do naipe dizia "o naipe do coro" no sax sem `midi=`: agora diz "do sax". As músicas de antes soam igual, byte a byte.

### Ficou de fora

- **O fole que respira** (a sanfona que muda de força quando o fole vira) e o botão do baixo da sanfona (os acordes prontos da mão esquerda): o baixo vai em outro inst.
- **O bordão escrito na própria gaita de foles** (`drone=`): por enquanto, outro inst.
- **O sax com o growl e o subtone:** a `art=` não muda o sax ainda.

### O que ouvir

- **A sanfona:** `exemplos/forro.ferret`. Ela soa como sanfona? O musette (16) ondula de mais ou de menos?
- **O caso `test/casos/sopros_populares.ferret`:** o sax (alto, tenor, barítono), o bandoneón, a gaita de boca, a gaita de foles com o bordão, a flauta de pã e o shakuhachi. Qual convence, e qual fica melhor nos Muse Sounds (`midi=sax sound=musescore`)?

## 19. A etapa 10: o coro sem letra (0.34.0, 11/12/2026)

### Como ficou

- **O `vox`:** a voz por formantes, a conta do protótipo da etapa 0 (`contas.js`). A garganta é um pulso com todos os harmônicos por igual (a diferença da serra): a tabela das vogais já diz a altura de cada ressonância, e a serra do protótipo, que cai 6 dB por oitava, apagava o segundo formante (no "i", menos de 1% da energia acima de 1.600 Hz). As cinco ressonâncias de cada vogal vêm das tabelas do soprano e do baixo; a nota do meio (de C3 a G4) mistura as duas.
- **`vowel=`:** a, e, i, o, u, ou um número de 0 a 4 (o estúdio da página usa o número). Numa seção, **`vowel=a>o`** anda dentro de cada nota, como o `cut=` (a vogal entrou na lista das opções que andam: `RAMP_KEYS`). A folha mostra a linha da vogal, em número (0 é a, 4 é u).
- **`players=`** (8 de partida, de 1 a 16): cada cantor com a sua altura (espalhados por igual em 14 centésimos, mais um fio sorteado: sorteado de todo, o coro inteiro desafinava até 28 centésimos em algumas notas), o seu vibrato e um começo até 40 ms depois. `vibrato=` (0.2 semitom), `attack=`, `release=` e `bright=`.
- **A faixa inteira, nota por nota** (C2 a C6): afinada (de −12 a +16 centésimos, o vibrato e o naipe), clara e no volume das vizinhas. O volume é o do `pluck`. A conta: de 25 a 60 ms por nota de 1 s com 8 cantores.
- **No MIDI,** o coro do General MIDI (Choir Aahs); na partitura, o coro numa parte de duas pautas.
- **O exemplo `vozes`** (`exemplos/vozes.ferret`): o coro que abre e fecha a boca, o solista, o tímpano e a fermata. O capítulo 9 ganhou "O coro sem letra"; a referência, "A voz sem letra".
- **Os testes:** o caso `vox` (cada vogal, a vogal que anda, o número entre duas, o solista que curva a nota), os erros da vogal na linha do inst e na seção. As músicas de antes soam igual, byte a byte.

### Ficou de fora

- **As palavras:** o `vox` não canta letra. A letra fica nos Muse Sounds (`midi=choir sound=musescore`), como o plano diz.
- **A folha com a vogal em letra** (hoje ela mostra 0 a 4).
- **O naipe no `voice=`** (soprano, baixo): a altura já escolhe as ressonâncias.

### O que ouvir

- **O coro:** `exemplos/vozes.ferret`. Ele soa como coro, ou como um órgão? O "ooh" que abre em "aah" (compassos 1 a 4) se ouve?
- **O caso `test/casos/vox.ferret`:** as vogais uma a uma e o solista. Qual vogal convence menos?

## 20. A etapa 11: as notas entre as notas (0.35.0, 11/12/2026)

### Como ficou

- **Os maqams e os ragas são modos** (`mode=`), com o .5 para o quarto de tom: `rast` (0 2 3.5 5 7 9 10.5), `bayati`, `saba`, `hijaz`, `nahawand`, `kurd`, `bhairav`, `yaman` e `kafi`. Os graus do pattern caem nas notas certas sem escrita nova, também numa seção (`section b mode=bayati`). A nota vira um número com fração (63.5), que a conta do som já aceitava (a nota que se curva usava o mesmo caminho).
- **`tuning=`** no song: `equal` (a de sempre), `just` (cada nota ganha o desvio do intervalo justo a partir do tom do compasso: a terça −13,7 centésimos, a quinta +2), `pelog` (sete notas: 0 120 270 540 670 785 950 centésimos) e `slendro` (cinco notas iguais, de 240 em 240: o 6 é o 1 da oitava de cima; a conta do grau passou a usar o tamanho da escala, e não 7). Com o pelog ou o slendro, o `mode=` fica de fora, com aviso.
- **Os nomes:** o quarto de tom é `E½b4` (meio bemol) ou `F½#4` (meio sustenido) no `--at`, no `--notes` e nos avisos; a outra fração, em centésimos (`E4+40c`).
- **O `--check`** segue o modo: o aviso da nota fora do tom compara as notas com fração arredondadas no milionésimo (o 3.5 somado ao tom batia com 1e-15 de diferença).
- **Os acordes não têm notas entre as notas:** a fundamental que cai entre duas vai para a nota inteira mais perto. Era isso ou travar: a condução de vozes (`voiceChord`) não termina com a fundamental fracionada (o pelog travou o caso `afinacao_pelog` até a correção). O maqam pede o bordão, como o plano dizia.
- **No MIDI,** a nota inteira mais perto e o pitch bend a nota toda (no mesmo caminho da nota que se curva; o bend vale o canal inteiro). **Na partitura,** o `alter` de ±0.5 com o sinal escrito (`quarter-flat`, `quarter-sharp`), que a etapa 0 conferiu que o MuseScore toca; os centésimos do gamelão e da afinação justa não se escrevem.
- **O exemplo `maqam`** (`exemplos/maqam.ferret`): o oud, o ney (o shakuhachi), o bordão, a darbuka no maqsum e o riq, no rast e no bayati. O capítulo 9 ganhou "O maqam: as notas entre as notas"; a referência, "As notas entre as notas" e o `tuning=`.
- **Os testes:** o caso `microtons` (os nove modos, um por seção, e a nota que se curva até o quarto de tom), um caso por afinação (`afinacao_just`, `afinacao_pelog`, `afinacao_slendro`), o erro do `tuning=` e o aviso do `tuning=` com o `mode=`. As músicas de antes soam igual, byte a byte.

### Ficou de fora

- **A nota avulsa entre as notas** (sem o modo, como `3½b`): o plano deixou para quando fizer falta.
- **O MIDI com uma nota entre as notas por canal** (o MPE): num acorde com notas entre as notas, o bend de uma vale o canal inteiro.
- **O tuning= numa seção** e as afinações do gamelão escritas na partitura.

### O que ouvir

- **O maqam:** `exemplos/maqam.ferret`. O quarto de tom do rast (o fá meio sustenido, em ré) soa como o maqam, ou como desafinado? A troca para o bayati se ouve?
- **As afinações:** `test/casos/afinacao_pelog.ferret` e `afinacao_slendro.ferret` com o gamelão, e `afinacao_just.ferret` (o acorde que não bate).
