<p align="center"><img src="docs/logo.svg" width="140" alt="Logo do Ferret: um furão de frente, com a máscara escura nos olhos, num selo escuro, e uma onda de som laranja"></p>

# Ferret
Composing Procedural Music with code for Claude

**[Abrir a página →](https://brlebtag.github.io/Ferret/)** Roda direto no navegador, sem instalar nada: escreva, aperte Ctrl+Enter e ouça.

**[O guia, passo a passo →](docs/guia/README.md)** A música do zero, depois tudo o que o Ferret faz e as receitas de cada estilo, com um link para tocar cada exemplo na página.

O Ferret é uma linguagem para escrever música em texto: o tom, os acordes, o ritmo e a melodia, uma linha de cada vez. Ele calcula o som na hora, sem amostras, e grava um WAV pronto para o jogo, com a parte que repete num arquivo à parte, sem emenda nem estalo. É irmão do [Weasel](https://github.com/brlebtag/Weasel), que faz o mesmo para desenho.

```ferret
# Floresta, em quatro compassos
song tempo=84 key=Dm seed=7 room=2.4

inst caixinha bell  decay=2.2 reverb=0.4
inst harpa    pluck decay=1.8 reverb=0.3
inst baixo    bass  vol=-4
inst nevoa    pad   reverb=0.5 vol=-8
inst bumbo    kick  vol=-6

chords verso : i VI III VII

pattern batida
  bumbo : x . . . . . . . x . x . . . . .

pattern tema step=1/8 oct=5
  caixinha : 5 - 4 3 1 - - . | 6 - 5 4 3 - - . | 7 - 6 5 3 - - . | 8 - 7 4 2 - - .

section a bars=4 chords=verso
  nevoa : chord hold
  harpa : arp updown 1/8 oct=3 vel=0.3..0.45
  baixo : root 1/4
  play batida tema

arrange a loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=VVHLasNADLzrKwZ6rbd52Ikx7K0U_AO9y7ZoTGxru7txE-jHF8db0iJ0GUaDZuYJb4N6CZGfISM-Lxy9otXRcQgaKOj0gSijU1vmOMvNvo4IIp09wquOdmdyon4KES331346MRoZBqCTlm92Z3bwMotv7MbkK_HE3jEAuOHSnhNxa8oHcb8SG-6vuhAbDgGYdbBZ0phk1lWDO-BxWaysMglcxuYucO7bcxI4ELUn9V3ALD4oKvR4r1HXNd7rmshxjOInNBz7jglJpMIV5t9c06Z5XEYZGSGKs9uXEtpGWxAe8VQokCHHHltkyGDwjQMyFHfsFzkiwwHFH6REhiNy7FaEKEgbe53AaNgHm2P1Ze--CCmjaoVx0qEjpPArsHe4uE6_Jvx-uccsw5K-MRuTLz-vBVRL0xHbl5yWzviWsrkbJWLvefoQMAZVZ5l-AA&nome=guia-readme-1)

- **Graus em vez de notas:** `5 - 4 3` é a melodia na escala do tom; trocar `key=Dm` por `key=Em` muda tudo junto ([guia, cap. 17](docs/guia/17-nota-por-nota.md)).
- **Acordes que se escrevem sozinhos:** `chord hold` segura a harmonia com as vozes ligadas, `arp up 1/8` faz o arpejo e `root 1/4` a linha de baixo ([guia, cap. 18](docs/guia/18-os-geradores.md)).
- **Sempre o mesmo som:** o mesmo arquivo dá o mesmo WAV, byte a byte, na página e na linha de comando.
- **Pronto para o jogo:** o volume final é medido (−16 LUFS por padrão), os picos ficam abaixo de −1 dBFS e o `loop=` gera o `_loop.wav`, que emenda em si mesmo sem estalo. Com o ffmpeg, sai também em OGG e MP3 ([guia, cap. 21](docs/guia/21-a-forma-e-o-jogo.md)).
- **Músicas longas:** gravar uma música gasta uns 75 MB de memória por minuto de som, e conferir uma música longa também, então uma hora cabe em uns 5 GB. Acima de 30 minutos, o Ferret avisa (quase sempre é um `bars=` com zeros a mais), e o WAV guarda até 6 h 12 min ([referência](docs/guia/referencia.md#quanto-cabe)).
- **Música que muda com o jogo:** `-o musica.tres` grava a música para o Godot 4, um trecho por seção, em fila, que o jogo troca no compasso; `layer` faz camadas que o jogo liga e desliga aos poucos. O `--godot-check --ouvir` toca no Godot e compara com o que o Ferret calculou ([guia, cap. 21](docs/guia/21-a-forma-e-o-jogo.md)).
- **Efeitos de jogo:** `sfx moeda square pitch=B5>E6 time=0.14 variations=4` faz a moeda, o pulo, a explosão (ondas simples, a altura e o filtro indo de um valor a outro), com versões que o jogo sorteia; `stinger achou : sino 1 3 5 8` é um toque curto da música, que o jogo toca por cima dela. O [exemplo dos efeitos](exemplos/efeitos.ferret) é um arquivo só de efeitos ([referência](docs/guia/referencia.md#sfx-os-efeitos)).
- **Outros estilos:** `swing=0.6` dá o balanço do lo-fi e do jazz; `x3` é o rufo, `x?` a batida que toca às vezes (sorteada de novo a cada volta), `euclid 3 8` espalha as batidas por igual e `loose=8ms` deixa o tempo um pouco solto, como de gente. O [exemplo do lo-fi](exemplos/lofi.ferret) usa tudo isso ([guia, cap. 26](docs/guia/26-receitas-eletronicas.md)).
- **O som que muda aos poucos:** uma opção do timbre escrita numa seção vale só ali, e `cut=900>5000` vai de um valor ao outro ao longo dela: o filtro que abre, o tapete que cresce (`vol=-10>-4`). A folha de conferência mostra cada curva. O [exemplo do house](exemplos/house.ferret) tem a subida inteira ([guia, cap. 19](docs/guia/19-as-secoes.md)).
- **O som que balança:** `cut=300~2400@1/8` faz o filtro ir e voltar a cada colcheia, no compasso da música (também o `res=`, o `vol=`, o `pan=` e o `echo.mix=`), com o jeito no `lfo=` (`tri`, `square`, `random`…); numa seção, `@1/8>1/32` acelera as voltas. `chop=x.xx.xx.x.xx.xx.` recorta o volume nesse ritmo, e `x?` sorteia. Os nomes prontos da eletrônica: `supersaw` (o trance), `wobble` (o dubstep), `reese` (o drum and bass), `acid` (o 303) e `sub` (o 808 do trap). O [exemplo do trance](exemplos/trance.ferret) usa tudo isso ([guia, cap. 19](docs/guia/19-as-secoes.md)).
- **Os timbres de cada estilo:** além dos timbres de jogo, as máquinas `synth` (`wave=saw`, `square`, `triangle`, `sine`, `noise`, `glide=`, `vibrato=`) e `fm`, os nomes prontos feitos com elas (`lead`, `keys`, `organ`, `strings` e o `chip` do videogame antigo) e a bateria nova: `tom`, `cymbal`, `shaker`, `perc` e o `riser`, que sobe antes da batida voltar ([guia, cap. 15](docs/guia/15-o-catalogo-de-timbres.md)).
- **A mesa de efeitos:** `echo=1/8.` é o eco no tempo da música, `duck=bumbo` abaixa o baixo a cada bumbo (o bombear da música de pista), `chorus=` ondula, `crush=` e `drive=` sujam; no `song`, `tape=` e `vinyl=` dão o som gasto da fita e do disco ([guia, cap. 14](docs/guia/14-os-instrumentos-no-ferret.md)).
- **A harmonia e a forma:** os modos (`mode=dorian`, `lydian`…), os acordes do jazz (`V13`, `VI7b9`, `iiø`), o acorde num ritmo (`chord x . . x . . x .`), o dedilhado (`strum`), o baixo que anda (`walk`), o pattern que segue o acorde (`follow=chord`), o tema mais alto (`play tema up=2`) e o tom e o andamento de cada seção (`tempo=96>70` freia). O [exemplo da bossa](exemplos/bossa.ferret) tem o violão e o baixo sem uma nota escrita à mão ([guia, cap. 27](docs/guia/27-receitas-do-brasil-e-das-americas.md)).
- **A orquestra:** as cordas com arco (`violin`, `viola`, `cello`, `contrabass`, e o naipe no plural: `violins`, com `players=` músicos), com o corpo de madeira, os sopros (`flute`, `oboe`, `clarinet`, `bassoon`, `piccolo`, e os metais `horn`, `trumpet`, `trombone`, `tuba`, com o naipe `horns`…), que respiram, e a percussão (`timpani`, com o rufo, `harp`, `celesta`, `glockenspiel`, `chimes`, e na bateria `bassdrum`, `cymbals`, `triangle`); a força muda o som. `midi=oboe` troca o instrumento de uma trilha do MIDI (e o `--check` confere a faixa dele), `dyn=pp>f` é a força do músico, que cresce ao longo da seção, e `art=` o jeito de tocar (`legato`, `staccato`, `marcato`, `pizz`, `tremolo`, `mute`). `group cordas : violinos violas celos baixos` reparte o acorde entre os instrumentos, cada um na sua faixa, com as regras da orquestração, e `play tema with=flauta up=7` dobra a melodia na flauta, uma oitava acima. A partitura (`-o musica.musicxml`) leva tudo para o MuseScore Studio, que toca com os Muse Sounds; com `--musescore-check`, ele toca e o Ferret mede o som dele ao lado do seu. O [exemplo da orquestra](exemplos/orquestra.ferret) é a abertura de um castelo ([guia, cap. 20](docs/guia/20-a-orquestra.md)).
- **Os Muse Sounds:** o `midi=` escreve na partitura também o piano (`midi=piano`), as guitarras (`guitar`, `nylon`, `ebass`…), o sax e o coro com o naipe (`midi=sax voice=tenor`, `midi=choir voice=alto`), a marimba e a percussão de cada pauta (`conga`, `bongo`, `cowbell`…); `group bateria : bumbo caixa chimbal` junta a bateria numa pauta, que o MuseScore toca com o Drum Kit. O som do Ferret não muda. O `--musescore-check` diz quais partes tocaram com os Muse Sounds e, nas outras, o conserto. O [exemplo do jazz](exemplos/jazz.ferret) toca assim ([guia, cap. 24](docs/guia/24-para-fora.md)). Com `sound=musescore` no `inst`, o som daquela parte vem do MuseScore, e o Ferret mistura com o resto (o volume, o lugar, a sala, o loop, o jogo); o som fica guardado em `musica.musescore/`, e sem o MuseScore a parte toca com o timbre. O [exemplo do coral](exemplos/coral.ferret) tem o coro e o piano ([guia, cap. 24](docs/guia/24-para-fora.md)). Os Muse Sounds pedem o MuseScore Studio 4 instalado, com as coleções no Muse Hub ([como instalar](docs/guia/24-para-fora.md#instalar-o-musescore-e-os-muse-sounds)).
- **Os tambores do mundo e os ritmos com nome:** vinte tambores, sinos e vozes, cada um com dois toques (o `X` aberto, o `x` abafado): o `surdo`, a `zabumba`, a `alfaia`, o `tamborim`, o `pandeiro`, a `cuica`, o `agogo`, a `conga`, o `bongo`, o `cajon`, o `djembe`, a `tabla`, a `darbuka`, o `bodhran` e o `taiko`. `surdo : rhythm samba` escreve a parte do instrumento no ritmo (o samba, o partido-alto, o baião, as claves do son e da rumba, o tresillo, a bossa, o one drop, o dembow e a bulería); o `--at` mostra a parte em `x` e `.`. O [exemplo do samba](exemplos/samba.ferret) toca assim ([guia, cap. 18](docs/guia/18-os-geradores.md)).
- **O compasso e o andamento livres:** cada seção pode ter o seu compasso (`meter=7/8`), com os grupos (`beats=2+2+3`): o acorde, o arpejo e o `euclid` acentuam o começo de cada um. `rubato=0.2` faz o andamento respirar em cada frase de quatro compassos (cada frase dura o mesmo), e `fermata=2` segura o último tempo da seção, com todos juntos. O MIDI, a partitura e a música do jogo levam o compasso de cada seção. O [exemplo dos Bálcãs](exemplos/balcas.ferret) tem a introdução livre, a dança em 7/8 e o fim que segura ([guia, cap. 19](docs/guia/19-as-secoes.md)).
- **A guitarra e as cordas do mundo:** `guitar drive=8` é a guitarra pesada (o amplificador: `0` limpo, `3` suja, `8` o metal), e `chord power x x x x` toca o acorde de quinta do acorde de cada compasso; `art=mute` é o abafado com a palma. As outras cordas têm o corpo de cada uma: `nylon`, `steel`, `cavaco`, `banjo`, `mandolin`, `sitar` (`buzz=`, a ponte que zumbe), `koto`, `shamisen` (`tone=`, a batida da palheta na pele), `oud` e `kalimba` ([guia, cap. 15](docs/guia/15-o-catalogo-de-timbres.md)).
- **O piano e os teclados:** `piano pedal=1` é o piano com o pedal (a corda dura, duas ou três cordas por nota, o martelo que acende os agudos na nota forte); `harpsichord`, `clavinet`, `marimba`, `vibraphone` (`motor=`), `xylophone`, `gamelan` e `gong` ([guia, cap. 15](docs/guia/15-o-catalogo-de-timbres.md)).
- **As notas entre as notas:** `mode=rast` (e `bayati`, `saba`, `hijaz`, `nahawand`, `kurd`), os ragas (`bhairav`, `yaman`, `kafi`) e `tuning=pelog`, `slendro` ou `just`; no MIDI, o pitch bend; na partitura, o quarto de tom escrito ([guia, cap. 4](docs/guia/04-as-escalas-e-o-tom.md)).
- **A voz sem letra:** `vox vowel=a players=10` é o coro do "aah" da trilha épica e do trance; `vowel=a>o` numa seção faz o coro abrir e fechar a boca ([guia, cap. 15](docs/guia/15-o-catalogo-de-timbres.md)).
- **Os sopros populares:** `sax voice=tenor`, `accordion musette=16` (a sanfona do forró), `bandoneon`, `harmonica`, `bagpipe` (com o bordão em outro inst), `panflute` e `shakuhachi` ([guia, cap. 27](docs/guia/27-receitas-do-brasil-e-das-americas.md)).
- **O Japão:** além do `koto`, do `shamisen`, do `shakuhachi` (com o sopro que estoura, `muraiki=0.8`) e do `taiko`, as flautas `shinobue` e `nohkan`, o `hichiriki` e o `sho` da música da corte, a `biwa` e o `kokyu`; na percussão, o `shime`, o `tsuzumi` (a nota que sobe), o `kane`, o `hyoshigi`, o `kakegoe` (o grito) e o `rin`, a tigela do templo ([guia, cap. 15](docs/guia/15-o-catalogo-de-timbres.md)).
- **A nota que se curva:** `3b>3` sai da terça menor e chega na maior durante a nota (o bend do blues), `5>6>5` sobe e volta, e `bend=0.12` diz em quantos segundos ela chega. Curva no `synth`, no `fm`, no `pluck`, no `pad`, no `bass`, nas cordas e nos sopros; no MIDI, vai no pitch bend, e na partitura, no glissando, que o MuseScore toca. O [exemplo do blues](exemplos/blues.ferret) tem os doze compassos e a guitarra que curva ([guia, cap. 17](docs/guia/17-nota-por-nota.md)).
- **Para outro programa:** `--stems` grava um arquivo por instrumento (somados, dão a música: o Ferret confere), para mixar ou para o DJ; `-o musica.mid` (ou Arquivo › Baixar MIDI, na página) leva as notas, com o andamento e o tom, a um programa com instrumentos de verdade ([referência](docs/guia/referencia.md#para-fora-os-canais-e-o-midi)); `-o musica.musicxml` (ou Arquivo › Baixar a partitura) grava a partitura, cada instrumento na sua pauta, com a força e os jeitos de tocar ([referência](docs/guia/referencia.md#a-partitura-musicxml)).
- **Avisos que ajudam:** compasso com passos de menos, nota fora da faixa do instrumento, nota fora do tom e do acorde num tempo forte, um instrumento que mal se ouve, instrumentos que brigam na mesma faixa (e a melodia, `role=lead`, que perde a frente), o limitador apertando demais. Todos com linha e coluna e o que fazer ([referência](docs/guia/referencia.md#os-avisos)).
- **Conferir sem ouvir:** a folha de conferência (`--contact`) mostra a música inteira numa imagem (com `--bars 9..12`, só um trecho, de perto; na página, com zoom); `--at 9` diz que linhas tocam no compasso 9; `--diff` diz o que mudou de uma versão para outra. Assim o Claude confere uma música antes de você ouvir, e você aponta um problema pelo número do compasso ([guia, cap. 22](docs/guia/22-conferir-sem-ouvir.md)).

**Aprendendo a linguagem?** Comece pelo [guia](docs/guia/README.md), um livro em três partes. A [Parte 1](docs/guia/01-o-som.md) ensina a música do zero: o som, as notas, as escalas, os acordes, o ritmo, a melodia, o arranjo e a mistura. A [Parte 2](docs/guia/12-comecar.md) explica tudo o que o Ferret faz, do primeiro arquivo à música do jogo e à página. A [Parte 3](docs/guia/26-receitas-eletronicas.md) tem receitas de estilo, do lo-fi ao gamelão. Cada exemplo tem um link **▶ Tocar na página**. Para consultar, a [referência](docs/guia/referencia.md) tem cada comando, com todas as opções e os padrões, e também [os avisos](docs/guia/referencia.md#os-avisos), [a página](docs/guia/referencia.md#na-página) e [a linha de comando](docs/guia/referencia.md#a-linha-de-comando).

![A folha de conferência da floresta: seções, acordes, notas, bateria, espectrograma e volume](docs/folha.png)

## Como usar

**Na página:** abra [brlebtag.github.io/Ferret](https://brlebtag.github.io/Ferret/), ou o `index.html` direto do disco. Escolha um exemplo (no menu Arquivo › Exemplos), mude o código e aperte **Tocar** (Ctrl+Enter). As suas músicas ficam guardadas no navegador, numa lista no alto, ao lado dos exemplos que você abriu; os ícones dela criam, renomeiam, excluem e baixam todas num `.zip`. Os avisos aparecem ao lado; clicar num deles leva à linha. **Baixar WAV** grava a música; **Baixar o loop** grava só a parte que repete. O [capítulo "Começar" do guia](docs/guia/12-comecar.md) começa por aqui.

Embaixo há duas abas. O **Estúdio** mostra as seções, os acordes e uma faixa por instrumento: arrastar uma seção muda a ordem, clicar num acorde troca ele, e à direita as **Propriedades** e o **Mixer** mudam o timbre, o volume e as opções com o mouse. Uma linha de pattern abre o editor de notas (o piano roll, ou a grade da bateria), e um gerador (`arp`, `chord`) pode virar um pattern escrito nota por nota, para mexer uma a uma. Cada gesto é uma troca pequena no código, com o Ctrl+Z. A **Folha** é a folha de conferência, a mesma do `--contact`. Clicar num compasso toca dali; arrastar por vários repete o trecho; clicar numa nota leva à linha (e à coluna) que a escreveu, e o cursor numa linha acende as notas dela na folha. Enquanto a música toca, os números das linhas que estão soando acendem no editor. **M** cala um instrumento e **S** deixa só ele: os outros continuam no mesmo volume, como na música de verdade, e o WAV baixado sai sempre inteiro. O que não mudou no código não é calculado de novo, então uma mudança pequena toca em menos de um segundo. A [referência](docs/guia/referencia.md#o-estúdio) explica cada gesto do estúdio.

A página tem menus (Arquivo, Editar, Tocar, Exibir, Ajuda), a ajuda num painel por cima da página (<kbd>F1</kbd>: a linguagem em um minuto; <kbd>Shift</kbd>+<kbd>F1</kbd>: os atalhos do teclado, com uma busca), três vistas (**Código**, **Dividido** e **Estúdio**, sem o código) com divisórias que se arrastam, os temas Escuro, Claro e Do sistema, e uma barra embaixo com o cursor, o volume e os avisos ([referência](docs/guia/referencia.md#as-vistas-os-menus-e-o-tema)).

**Junto com o Claude:** `npm run web -- --dir musicas/` abre a página com os `.ferret` da pasta. O que você muda na página vai para o disco, e o que o Claude grava lá aparece na página na hora, tocando do mesmo compasso. O Claude escreve e confere pelo código; você ouve e corrige pela página.

Os dois conversam no próprio arquivo. Você aponta um trecho com `note 9..12 "a harpa some"` (o botão **+ Nota** da página escreve para você), e o Claude lê com `--notes`, corrige e marca `done="o que mudou"`. Quando a decisão é de ouvido, ele pergunta com `ask`, e você responde com **sim** ou **não** na página. Para escolher entre versões de um trecho, ele escreve `pattern tema:b` e `choose tema a b`, e você troca na página tocando. `lock` trava o que você já aprovou. Depois que você mexe, `--diff HEAD` mostra ao Claude o que mudou, em notas e em som. A skill `ferret` (em `.claude/skills/`) ensina tudo isso ao Claude. O [capítulo 23 do guia](docs/guia/23-a-conversa-no-arquivo.md) mostra uma conversa inteira, e a [referência](docs/guia/referencia.md#a-conversa-note-ask-choose-e-lock) tem cada comando dela.

**Na linha de comando** (Node 18 ou mais novo, sem nada para instalar; o MuseScore Studio é opcional, só para o `sound=musescore` e o `--musescore-check`):

```text
node cli/ferret.js exemplos/floresta.ferret            grava floresta.wav e floresta_loop.wav
node cli/ferret.js exemplos/floresta.ferret -o floresta.ogg   o mesmo em OGG (ou .mp3), pelo ffmpeg
node cli/ferret.js exemplos/floresta.ferret -o godot/floresta.tres --godot-check   a música do jogo, conferida no Godot 4
node cli/ferret.js exemplos/floresta.ferret --check    só confere e mostra os avisos
node cli/ferret.js exemplos/floresta.ferret --contact  a folha de conferência, floresta.png
node cli/ferret.js exemplos/floresta.ferret --at 9     as linhas que tocam no compasso 9
node cli/ferret.js musica.ferret --notes                as notas, os pedidos e as escolhas, com o que toca ali
node cli/ferret.js musica.ferret --diff HEAD            o que mudou desde a última versão gravada no git
node cli/ferret.js exemplos/floresta.ferret --info --json   os números, para um programa ler
npm run web                                            a página em http://localhost:5318
npm run web -- --dir musicas/                          a página com os .ferret da pasta, lidos e gravados no disco
```

Todos os comandos e as opções estão na [referência](docs/guia/referencia.md#a-linha-de-comando); `node cli/ferret.js --help` mostra o resumo.

## Os instrumentos

Vinte timbres, todos calculados a partir de contas (osciladores, filtros, uma corda simulada):

| tipo | o som |
|---|---|
| `pluck` | corda beliscada: harpa, violão, pizzicato |
| `bell` | caixinha de música |
| `pad` | um tapete de som longo, de várias vozes |
| `bass` | baixo de sintetizador |
| `synth` `fm` | as duas máquinas que se ajustam muito: o sintetizador (uma ou duas ondas, `wave=saw`, `square`, `triangle`, `sine`, `noise`; o filtro, o `glide=`, o `vibrato=`) e a síntese FM (uma onda mexe na outra) |
| `lead` `keys` `organ` `strings` `chip` | os nomes prontos feitos com elas: a melodia de sintetizador, o piano elétrico, o órgão, as cordas e a onda quadrada do videogame |
| `supersaw` `wobble` `reese` `acid` `sub` | os nomes prontos da eletrônica: as sete serras do trance, o baixo que balança do dubstep, o grave desafinado do drum and bass, o baixo ácido (o 303) e o grave longo do trap (o 808) |
| `kick` `snare` `clap` `hat` | bumbo, caixa, palmas e chimbal |
| `tom` `cymbal` `shaker` `perc` `riser` | tom, prato, chocalho, percussão de mão (conga, bloco, cowbell) e o ruído que sobe |
| `surdo` `zabumba` `alfaia` `tamborim` `pandeiro` `cuica` `agogo` | a percussão do Brasil, com dois toques: o `X` aberto (o grave) e o `x` abafado (o agudo) |
| `conga` `bongo` `cajon` `djembe` `tabla` `darbuka` `bodhran` `taiko` `shime` `tsuzumi` `kane` `hyoshigi` `kakegoe` | a percussão do mundo, com os mesmos dois toques |
| `violin` `viola` `cello` `contrabass` | as cordas da orquestra, com arco; no plural (`violins` `violas` `cellos` `basses`), o naipe |
| `piccolo` `flute` `oboe` `clarinet` `bassoon` | as madeiras da orquestra: o flautim, a flauta, o oboé, o clarinete e o fagote |
| `horn` `trumpet` `trombone` `tuba` | os metais da orquestra; no plural (`horns` `trumpets` `trombones`), o naipe |
| `timpani` `harp` `celesta` `glockenspiel` `chimes` | a percussão da orquestra com nota e a harpa: o tímpano (com o rufo), a harpa, a celesta, o glockenspiel e os sinos |
| `bassdrum` `cymbals` `triangle` | o bumbo, os pratos a dois e o triângulo da orquestra (na bateria) |
| `guitar` `nylon` `steel` `cavaco` `banjo` `mandolin` `sitar` `koto` `shamisen` `oud` `kalimba` | as cordas beliscadas: a guitarra elétrica com o amplificador (`drive=`), o violão de náilon e o de aço, o cavaquinho, o banjo, o bandolim, o sitar (com a ponte que zumbe), o koto, o shamisen, o oud e a kalimba |
| `vox` | a voz sem letra: o coro que canta uma vogal (`vowel=a`; numa seção, `vowel=a>o`), com `players=` cantores |
| `sax` `accordion` `bandoneon` `harmonica` `bagpipe` `panflute` `shakuhachi` | os sopros populares: o sax (o naipe no `voice=`), a sanfona (`musette=`), o bandoneón, a gaita de boca, a gaita de foles, a flauta de pã e o shakuhachi (o sopro forte: `muraiki=`) |
| `shinobue` `nohkan` `hichiriki` `sho` `kokyu` `biwa` | os do Japão: a flauta do festival, a do teatro nô, a palheta e o órgão de boca da corte, o shamisen tocado com arco e o alaúde que zumbe |
| `piano` `harpsichord` `clavinet` `marimba` `vibraphone` `xylophone` `gamelan` `gong` `rin` | os teclados: o piano acústico (com o pedal: `pedal=`), o cravo, o clavinete, a marimba, o vibrafone (com o motor: `motor=`), o xilofone, o metalofone do gamelão, o gongo e o rin |

O exemplo [timbres](exemplos/timbres.ferret) toca cada um sozinho. O [capítulo 15 do guia](docs/guia/15-o-catalogo-de-timbres.md) mostra cada um, com o volume, o lado e a sala, e a [referência](docs/guia/referencia.md#inst-os-instrumentos) tem as opções de cada timbre.

## Estrutura do projeto

| arquivo | o que faz |
|---|---|
| `js/theory.js` | tons, escalas, graus e acordes; empilha as notas de um acorde perto do anterior |
| `js/lang.js` | o leitor: texto `.ferret` → notas no tempo, com os erros e avisos; e a conversa (`note`, `ask`, `choose`, `lock`) |
| `js/synth.js` | os timbres, nota por nota |
| `js/fx.js` | a sala (reverb), a medida de volume (LUFS), o limitador e o WAV |
| `js/render.js` | da partitura ao som: mistura, sala, volume final, o loop sem emenda e os canais do `--stems` |
| `js/check.js` | os avisos que dependem do som |
| `js/analyze.js` | os ouvidos: o espectrograma, onde cada instrumento soa, quem cobre quem |
| `js/font.js`, `js/raster.js`, `js/sheet.js` | a folha de conferência: uma fonte de pixels, um quadro de pixels e o desenho |
| `js/report.js` | os relatórios: `--info`, `--at`, `--diff` e `--notes`, em texto e em JSON (`--json`) |
| `js/job.js` | o trabalho da página, em partes (o som, o loop, a folha), com a memória das notas e o mudo e solo |
| `js/job.js`, `js/worker.js`, `js/app.js` | a página: calcula numa thread separada (ou na própria página, aberta do disco) e toca |
| `js/pasta.js` | o modo pasta da página: lê e grava os `.ferret` no disco, e ouve o que outro programa muda |
| `js/menu.js`, `js/theme.js` | os menus (copiados do Weasel) e o tema da página |
| `js/musicas.js`, `js/zip.js` | as músicas guardadas no navegador (a lista, os nomes, o guardado de antes) e o `.zip` de todas (copiado do Weasel) |
| `js/atalhos.js` | os atalhos da página: a lista e o painel Ajuda › Atalhos do teclado (o `npm test` confere que toda tecla dos menus está nela) |
| `js/studio.js` | o estúdio da página: o arranjo, os acordes, as faixas, as Propriedades e o Mixer |
| `js/efeitos.js` | os efeitos: o som de cada `sfx` (todas as versões) e de cada `stinger`, e o sorteio do Godot (`AudioStreamRandomizer`) |
| `js/jogo.js` | a música do jogo: os trechos, as camadas, a fila e o texto do `.tres` e dos `.import` do Godot |
| `js/midi.js` | o MIDI: as notas de cada instrumento numa trilha, com o andamento, o compasso e o tom (`-o musica.mid` e Arquivo › Baixar MIDI) |
| `js/partitura.js` | a partitura (MusicXML): cada instrumento na sua pauta, com a clave, a escrita dos que transpõem, a força e os jeitos de tocar (`-o musica.musicxml` e Arquivo › Baixar a partitura) |
| `js/edit.js` | as trocas pequenas de texto que o estúdio faz (um acorde, uma opção, o arrange, o fixar em pattern) |
| `js/examples.js` | os exemplos da página, gerado de `exemplos/` por `npm run exemplos` |
| `cli/ferret.js` | a linha de comando; `cli/runtime.js` carrega os mesmos arquivos de `js/` no Node |
| `cli/godot.js` | o que precisa de programas de fora: o OGG e o MP3 (ffmpeg) e a conferência no Godot (`--godot-check`) |
| `js/musescore.js` | as partes que vêm do MuseScore (`sound=musescore`): a partitura de cada uma, que marca o som guardado, e a leitura do WAV dele (na página e na linha de comando) |
| `cli/musescore.js` | o MuseScore Studio toca a partitura, e o Ferret mede o som dele (`--musescore-check`); e toca cada parte com `sound=musescore`, guardando o som em `musica.musescore/` |
| `cli/web.js` | o servidor local da página, e o modo pasta (`--dir`), que também entrega o som do MuseScore; `cli/png.js` grava a folha em PNG |
| `test/regress.js`, `test/web.js`, `test/musicas.js` | os testes: `npm test` (o `web.js` confere o modo pasta do servidor, e o `musicas.js` a lista de músicas da página, sem o navegador) |
| `docs/guia/` | o guia (28 capítulos em três partes: a música do zero, o Ferret, as receitas de estilo) e a referência da linguagem; as imagens ficam em `docs/guia/img/` |
| `tools/figuras.js` | as imagens do guia (o teclado, o piano roll) e o link **▶ Tocar na página** de cada exemplo, que leva o código no endereço: `npm run docs` |
| `.claude/skills/ferret/` | a skill do Claude: compor, conferir sem ouvir e conversar com você pelo arquivo |
| `docs/logo.weasel` | o logo, desenhado no [Weasel](https://github.com/brlebtag/Weasel) (`logo.svg`, `logo.png` e `icone.png` saem dele) |
| `docs/planos/` | os planos: o que já foi feito e o que vem |

Os arquivos de `js/` são os mesmos na página e no Node, então o som sai igual. A página não tem dependências nem compilação.

## Testes

```text
npm test
```

Confere a versão, os exemplos da página e o guia, e compara a música de cada exemplo e de cada caso de `test/casos/` com `test/ref/`: as notas, uma por linha, o md5 do WAV, que precisa bater byte a byte, e o md5 dos pixels da folha de conferência. Os exemplos e os casos não podem dar aviso, nem os do som. Os casos de `test/casos/erros/` dizem na linha `# espera:` o erro ou o aviso que devem dar, e `test/comandos.txt` roda a linha de comando de verdade (`--info`, `--at`, `--diff`). O `test/edit.js` confere as trocas de texto do estúdio, sem página. O `test/jogo.js` confere a música do jogo sem o Godot: os trechos somados dão a música, a fila não corta cauda nenhuma, e o texto do `.tres` (com os toques e o sorteio dos efeitos) e o som de cada trecho batem com `test/ref/jogo/`; com o ffmpeg, a gravação sai igual duas vezes. Os efeitos de cada exemplo e caso têm o md5 deles no `.json` da referência. O `test/saidas.js` confere os arquivos para fora: os canais do `--stems` somados dão a música, e o MIDI, lido de volta, tem cada nota no instante e na altura em que o Ferret toca (os md5 ficam em `test/ref/saidas/`). O `test/web.js` liga o servidor numa pasta temporária e confere o modo pasta: ler, gravar, recusar o que não pode e avisar as mudanças. O `test/musicas.js` confere a lista de músicas da página sem o navegador: o guardado de antes, os nomes novos e o `.zip`, lido de volta. Uma mudança de propósito: `npm run test:update`.

## Os planos

O caminho do Ferret está em [docs/planos](docs/planos/README.md). Cada plano conta a ideia, as decisões e, no fim de cada etapa, como ficou. A [viabilidade](docs/planos/viabilidade.md) conta o começo (a ideia, o protótipo e as primeiras etapas), e o [estúdio](docs/planos/estudio.md) conta o resto, até a música do jogo e o guia.

## Licença

[MIT](LICENSE).
