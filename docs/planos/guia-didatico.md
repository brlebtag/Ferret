# O guia didático: a música do zero, e depois o Ferret inteiro

**Situação:** ideia de 11/12/2026, de um pedido do usuário: "o guia montado para o Ferret está bem simples. Eu queria que você explicasse de forma didática os fundamentos da música/teoria musical e depois entrasse no conteúdo do Ferret, explicando detalhadamente todas as funcionalidades dele, com exemplos e imagens (se fizer sentido). Construa o texto voltado para humanos lerem."

## 1. O que falta no guia de hoje

O guia de hoje (`docs/guia/01-…` a `09-…`) tem umas 1.660 linhas em nove capítulos. Ele ensina fazendo, mas tem três falhas:

- **Ele não ensina música.** Ele diz "os graus", "o acorde menor", "o compasso 7/8" e "o modo dórico", mas não explica o que são. Quem não sabe música copia o exemplo sem entender por que soa bem.
- **Ele não fala de tudo.** Muitas opções só aparecem na referência (`referencia.md`, 1.511 linhas), que é uma lista para consultar, e não um texto para ler. Exemplos: o `strum`, o `walk`, os modos de cada seção, o `loose=`, as camadas, o `--stems`, a página inteira (o estúdio, o Mixer, o editor de notas).
- **Ele não tem imagens.** A única imagem é a folha de conferência, no capítulo 6. Para quem começa, o teclado, a pauta, a grade do compasso e a forma da onda explicam numa olhada o que um parágrafo explica devagar.

O capítulo 9 virou um catálogo de estilos com 729 linhas. É bom de consultar, mas é cansativo de ler na ordem.

## 2. O guia novo, em três partes

O guia continua sendo texto em `docs/guia/`, lido no GitHub, e continua sendo conferido pelo `npm test`. A referência fica como está: ela é a lista completa, para consultar. O guia vira o livro, para ler na ordem.

### Parte 1: a música, do zero

A Parte 1 ensina a teoria que o Ferret usa, para quem nunca estudou música. Cada ideia vem com uma música curta do Ferret para ouvir: ouvir a terça maior e a terça menor ensina mais que defini-las. Mesmo assim, a Parte 1 fala de música, e não do Ferret. O código é só o jeito de tocar o exemplo.

| Capítulo | O que ensina | Imagens |
| --- | --- | --- |
| 1. O som | A vibração; a altura (a frequência, em Hz); a força; a duração; o timbre (os harmônicos, a forma da onda) | A forma da onda e o espectro de quatro timbres |
| 2. As notas | As doze notas; o teclado; a oitava; o sustenido e o bemol; o nome com o número (C4, o dó do meio); o número MIDI | O teclado com os nomes e os números |
| 3. Os intervalos | O semitom e o tom; a terça, a quinta e a oitava; o que soa estável e o que pede para resolver | O teclado com os intervalos marcados |
| 4. As escalas e o tom | A escala maior e a menor; os graus (1 a 7); o tom da música; os modos (dórico, mixolídio…); a pentatônica e o blues; as escalas do mundo e a nota entre as notas (o maqam, o pelog) | As escalas no teclado; o círculo das quintas |
| 5. Os acordes | A tríade; a cifra (C, Am, G7); o acorde de cada grau (I, ii, iii…); a tensão e o repouso (a função); as progressões que se repetem em muita música (I–V–vi–IV, ii–V–I); a sétima e as tensões do jazz; a inversão e a condução das vozes | O acorde no teclado; uma progressão em grade |
| 6. O ritmo | O pulso e o andamento (BPM); o compasso (4/4, 3/4, 6/8, 7/8); as figuras (semínima, colcheia…); a grade de 16; a síncope; o swing; o acento | A grade do compasso; as figuras lado a lado |
| 7. A melodia | O contorno; a frase; a pergunta e a resposta; o motivo que repete e varia; a nota do acorde e a nota de passagem | A melodia no piano roll, com as notas do acorde marcadas |
| 8. O arranjo e a forma | Quem faz o quê (o baixo, a harmonia, a melodia, a percussão); a região de cada um (grave, meio, agudo); a forma (introdução, A, B, refrão, ponte); a música que repete sem cansar (o loop do jogo) | O espectro de um arranjo, com a região de cada instrumento |
| 9. Os instrumentos e o timbre | As famílias (cordas, sopros, percussão, teclados, voz, sintetizador); o envelope (o ataque e a queda); o filtro | O envelope desenhado; o filtro que abre, no espectrograma |
| 10. A mistura | O volume e o lado; a sala e o eco; o volume medido (LUFS) e o pico; por que um instrumento some debaixo de outro | A folha de conferência, explicada parte por parte |
| 11. Ler e escrever música | A pauta, a clave e a nota na pauta (só o básico); a cifra; a partitura do Ferret (MusicXML) e o MIDI | A pauta com as notas do teclado |

### Parte 2: o Ferret, tudo o que ele faz

A Parte 2 explica cada função do Ferret, uma por uma, com um exemplo que toca e o que esperar ouvir. Ela segue a ordem em que uma música é escrita, e não a ordem da referência.

| Capítulo | O que explica |
| --- | --- |
| 12. Começar | A página publicada e a página local (o modo pasta); a linha de comando; o primeiro arquivo; gravar o WAV e o loop |
| 13. A música (`song`) | O andamento, o tom, o modo, o compasso, o `swing=`, o `target=`, a sala, o `seed=`, o `tuning=` |
| 14. Os instrumentos (`inst`) | Como um instrumento é escrito; o volume, o lado, a sala, o eco, o `duck=`; o `midi=` e o `sound=musescore` |
| 15. O catálogo de timbres | Cada timbre, um por um, agrupado por família: o que ele é, as opções dele, a faixa, um exemplo curto e uma imagem do espectro. Do `pluck` ao `vox`, passando pela orquestra, pelas guitarras, pelos teclados, pelos sopros populares e pelos tambores |
| 16. Os acordes (`chords`) | Os graus, as cifras, o acorde por compasso, o `chord power`, as tensões |
| 17. Nota por nota (`pattern`) | As notas, as pausas, as durações, a força, o `x?` e o `x3`, a nota que se curva (`3b>3`), as variações (`pattern nome:b`) |
| 18. Os geradores | O `chord`, o `arp`, o `root`, o `walk`, o `strum`, o `euclid`, o `rhythm` com nome |
| 19. As seções (`section`) | O que cada seção muda; o valor que anda (`cut=400>4000`); o balanço (`cut=300~2400@1/8`, `lfo=`); o `chop=`; o `meter=`, o `rubato=`, a `fermata=`; o tom e o modo de cada seção |
| 20. A orquestra | O `dyn=`, o `art=`, o `group`, o `with=`, o naipe com `players=` |
| 21. A forma (`arrange`) e o jogo | O `arrange` e o loop; o `layer`; o Godot (`.tres`, `trecho()`, `camada()`, `--godot-check`); o `sfx` e o `stinger`; o filme do Weasel |
| 22. Conferir sem ouvir | Os avisos, um por um, com o conserto; a folha de conferência; o `--check`, o `--at`, o `--diff`, o `--info` |
| 23. A conversa no arquivo | O `note`, o `ask`, o `choose`, o `lock`; o `--notes`; trabalhar junto com o Claude |
| 24. Para fora | O `--stems`, o MIDI, a partitura, o MuseScore e o `--musescore-check`; o OGG e o MP3 |
| 25. A página | Os menus, as três vistas, o estúdio, as Propriedades, o Mixer, o editor de notas, as camadas, os atalhos, as várias músicas |

### Parte 3: as receitas de estilo

Os capítulos 7 a 9 de hoje viram receitas curtas, uma por estilo: o lo-fi, o house, o trance, o dubstep, o drum and bass, o acid, o trap, o chiptune, o ambiente, a bossa, o jazz, o samba, o forró, o blues, o rock, a dança dos Bálcãs, o coral, a orquestra, o maqam e o gamelão. Cada receita é uma música inteira e explica, em poucas linhas, o que faz aquele estilo soar daquele jeito. Cada receita aponta para os capítulos das Partes 1 e 2 onde cada ideia é explicada.

## 3. As imagens

A imagem sai do código, como o som: um arquivo gera a imagem, e o `npm test` confere que ela está em dia. Nenhuma imagem é feita à mão.

- **As que o Ferret desenha:** a forma da onda, o espectro, o espectrograma, o piano roll de um trecho e a folha de conferência recortada. Elas mostram o som de verdade de um exemplo. Uma ferramenta nova (`tools/figuras.js`) chama as contas que o Ferret já tem e grava os PNG em `docs/guia/img/`.
- **Os desenhos de teoria:** o teclado, a pauta, a grade do compasso, o círculo das quintas e o envelope. A mesma ferramenta escreve SVG direto, sem dependência. O SVG aparece no GitHub e fica nítido em qualquer tamanho.
- **Fotos da página (capturas de tela):** só no capítulo 25, e poucas, porque envelhecem a cada mudança na página.

São umas 50 imagens. O `npm run docs` refaz todas; o teste confere que cada imagem citada existe e que refazer não muda nada.

## 4. Ouvir o exemplo

No GitHub, o texto não toca som. Hoje, para ouvir, é preciso copiar o exemplo na página. Para um guia que ensina pelo ouvido, isso cansa.

**Recomendação:** cada exemplo ganha um link "Tocar na página". O link leva o código do exemplo, comprimido, na própria URL (`https://brlebtag.github.io/Ferret/#codigo=…`). A página abre o exemplo como uma música nova, sem apagar as do usuário. A ferramenta gera o link, e o `npm test` confere que cada link abre exatamente o código do bloco. A página ganha umas 30 linhas, e nenhuma dependência: o navegador já sabe descomprimir (`DecompressionStream`), e o Node também.

As outras saídas são piores. Gravar o WAV de cada exemplo no git são uns 200 MB. Um "guia dentro da página" é outro projeto.

## 5. O que muda no Ferret

- `docs/guia/`: o guia reescrito, uns 25 capítulos em três partes. O guia velho é absorvido: o que ele tem de bom (os exemplos, a ordem de fazer) entra no novo.
- `docs/guia/img/`: as imagens.
- `tools/figuras.js`: a ferramenta das imagens e dos links. O `npm run docs` passa a chamar ela.
- A página abre o `#codigo=`.
- `tools/guia.js` ganha três conferências:
  - cada imagem citada existe e está em dia;
  - cada link "Tocar" bate com o seu bloco;
  - cada opção que a referência cita aparece também na Parte 2, para o guia não deixar nada de fora.
- O README, o `docs/guia/README.md` e a skill `ferret` apontam para os capítulos novos.
- O som não muda. Nenhuma música existente muda.

## 6. As etapas

Cada etapa é uma versão e espera o seu próprio "pode fazer".

0. **O protótipo** (em `.claude/prototipos/guia/`). Dois capítulos inteiros, um da Parte 1 ("Os acordes") e um da Parte 2 ("Os geradores"), com as imagens e o link Tocar feitos à mão. Você lê e diz o tom, o tamanho dos capítulos e se as imagens ajudam. Isso decide o resto.
1. **As imagens e o link Tocar** (0.36.0): o `tools/figuras.js`, o `#codigo=` da página e as conferências novas do `tools/guia.js`.
2. **A Parte 1, capítulos 1 a 6** (0.37.0): o som, as notas, os intervalos, as escalas, os acordes e o ritmo.
3. **A Parte 1, capítulos 7 a 11** (0.38.0): a melodia, o arranjo, os instrumentos, a mistura e a leitura.
4. **A Parte 2, capítulos 12 a 15** (0.39.0): começar, a música, os instrumentos e o catálogo de timbres.
5. **A Parte 2, capítulos 16 a 20** (0.40.0): os acordes, o pattern, os geradores, as seções e a orquestra.
6. **A Parte 2, capítulos 21 a 25** (0.41.0): o jogo, conferir, a conversa, para fora e a página.
7. **A Parte 3 e a troca** (0.42.0): as receitas de estilo; o guia velho sai; o README e a skill apontam para o novo.

O guia velho continua no lugar até a etapa 7, para nenhum link quebrar no meio do caminho.

## 7. Recomendações

1. **Três partes: a teoria, o Ferret e os estilos.** Quem já sabe música pula a Parte 1; quem só quer um estilo vai direto à Parte 3.
2. **Ouvir antes de definir.** Cada ideia da Parte 1 começa por um exemplo que toca e termina no nome dela.
3. **Imagens geradas pelo código,** conferidas pelo `npm test`.
4. **O link Tocar na URL,** sem áudio no git.
5. **A Parte 2 cobre a referência inteira,** conferido pelo teste.
6. **Começar pelo protótipo de dois capítulos,** porque o tom e o tamanho são gosto: só você decide.

## 8. O que falta decidir

1. **O protótipo primeiro?** Recomendo que sim.
2. **O link Tocar com o código na URL?** Recomendo que sim. A alternativa é copiar e colar, como hoje.
3. **O nome dos termos.** O guia de hoje evita os termos técnicos ("a sala", e não "reverb"). A Parte 1 ensina teoria, e quem estuda vai encontrar os nomes certos em outros lugares. Recomendo a palavra simples primeiro e o termo técnico logo depois, entre parênteses, uma vez: "a sala (o reverb)".
4. **A partitura na Parte 1.** Ler pauta não é preciso para usar o Ferret. Recomendo um capítulo curto (o 11), no fim da Parte 1, e não espalhado pelos outros.
5. **O tamanho.** Pelo plano, são umas 8 a 10 mil linhas, cinco vezes o guia de hoje. Se for muito, a Parte 1 pode ficar com 6 capítulos (juntando os intervalos às escalas, a melodia ao arranjo e a mistura aos instrumentos, e deixando a leitura de fora).

## 9. A etapa 0: o protótipo (11/12/2026)

Os dois capítulos estão em `.claude/prototipos/guia/`, que o git ignora:

- `05-os-acordes.md` (Parte 1): as três notas empilhadas, o maior e o menor, a cifra, os acordes do tom, a tensão e o repouso, as progressões, o tom menor, a sétima, a inversão e a condução das vozes. São umas 300 linhas, com 7 exemplos e 6 imagens.
- `18-os-geradores.md` (Parte 2): o `chord` (segurado, repetido e no ritmo escrito), o `arp`, o `strum`, o `root` e o `walk`, o `chord power`, a oitava de cada um, as opções, o `euclid` e o `rhythm`, e o `--at` para conferir. São umas 400 linhas, com 12 exemplos e 11 imagens.

Cada capítulo começa pelo lugar dele no livro e termina num resumo e em exercícios ("Para experimentar"). Na Parte 1, cada ideia começa pelo exemplo e só depois ganha o nome.

**As imagens** saem de `figuras.js` (SVG, sem dependência). Os teclados são desenhados; os piano rolls usam as notas que o próprio Ferret calcula, com os compassos e o nome do acorde de cada um.

**O link Tocar** aponta para a página local (`npm run web -- --dir .claude/prototipos/guia`, a configuração `ferret-guia` na porta 5325), que já abre um arquivo pelo `#caminho`. O `#codigo=` da etapa 1 faz o mesmo na página publicada, sem servidor.

**O que as imagens acharam:** o piano roll mostrou dois erros nos exemplos, antes de qualquer escuta:

- no exemplo dos geradores juntos, o tapete e o violão tocavam na mesma altura, o contrário do que o texto dizia. O tapete saiu, e ficaram três instrumentos, um em cada altura;
- o `chord power` em mi maior fazia o VII diminuto virar um acorde de quinta estranho. O exemplo passou para mi menor (`i VI VII i`, o do rock).

Isso conta a favor das imagens: elas conferem o texto, e não só enfeitam.

**O que o `--check` não pega:** a harpa e o violão na mesma oitava não dão aviso nenhum. O texto dizia que davam; foi corrigido. O aviso de briga não vê dois instrumentos que se misturam sem um sumir (é a ponta solta do plano dos ouvidos).

**O que falta você dizer:**

1. O tom e o tamanho dos capítulos: estão bons, longos demais ou curtos demais?
2. As imagens ajudam? Faltou alguma (a pauta, a grade do compasso)?
3. A Parte 1 com termos técnicos entre parênteses ("a fundamental", "a tônica"): ficou claro?
4. Os exercícios no fim: ficam?

## 10. A etapa 1: as imagens e o link Tocar (0.36.0, 11/12/2026)

O usuário leu o protótipo e disse "pode seguir", sem mudar o tom, o tamanho nem as imagens.

### Como ficou

- **O link Tocar:** cada bloco ` ```ferret ` do guia, da referência e do README ganhou, logo abaixo, um link **▶ Tocar na página**. Ele vai para a página publicada com o código comprimido no próprio endereço (`#codigo=…&nome=guia-02-acordes-1`). São 49 links; o maior tem 956 caracteres.
- **Na página** (`js/musicas.js`, `js/app.js`): o link abre o exemplo como uma música nova, ao lado das suas, e o endereço volta ao normal (recarregar não abre de novo). O mesmo link outra vez só mostra o exemplo. Se você mudou o exemplo, o do link entra como `guia-02-acordes-1 (2)`, e o seu fica. Um link quebrado dá uma mensagem em português. No modo pasta, a página só avisa. Funciona ao abrir a página e também com ela aberta (o `hashchange`).
- **As imagens** (`tools/figuras.js`): um comentário logo antes da imagem diz o que desenhar.
  - `<!-- figura: roll … -->` é o piano roll do bloco de cima, com as notas que o Ferret calcula, os compassos e os acordes.
  - `<!-- figura: teclado … -->` é um ou vários teclados, com as notas marcadas, os títulos, as cores e os meios tons.

  O capítulo 2 ganhou as duas primeiras: os sete acordes de dó maior e o piano roll da floresta.
- **`npm run docs`** refaz a folha, os links e as imagens. Um link só muda quando o código do bloco muda.
- **O teste** (`tools/guia.js`): cada bloco tem o link com o código dele, e cada imagem está em dia. Quando não está, a mensagem diz "rode npm run docs". O `test/musicas.js` confere o link sem o navegador: o endereço, o texto com acentos, o link quebrado e o nome na lista.
- **Conferido no navegador** (a página local sem pasta): a página aberta pelo link, o link com a página já aberta, o mesmo link duas vezes, o exemplo mudado e o link quebrado.

### O que mudou do plano

- **A conferência de que a Parte 2 cobre a referência** fica para a etapa 6, quando a Parte 2 existir. Hoje ela só diria que tudo falta.
- **O nome da cópia** ganhou `(2)`, e não o `2` grudado do `uniqueName`. O nome do guia termina num número, e `guia-02-acordes-12` parecia o exemplo 12. O teste achou ainda um erro antes do commit: o exemplo novo já entrava como `(2)`.

### O que falta conferir

O link na página publicada só funciona depois do envio, quando o GitHub Pages publicar a 0.36.0.

## 11. As etapas 2 a 7: os capítulos (11/12/2026)

O usuário disse "pode fazer todas as etapas". Os capítulos foram escritos em paralelo, por ajudantes que seguiram os dois capítulos do protótipo como modelo. Cada um conferiu o seu capítulo sozinho: os exemplos sem aviso, as figuras e os links. Cada etapa saiu numa versão, na ordem do plano. Um link para um capítulo de uma etapa seguinte fica como texto até esse capítulo entrar.

### Os desenhos novos

O `tools/figuras.js` ganhou cinco tipos de imagem:

- `onda`: a forma da onda e os harmônicos de cada timbre, com o som de verdade de uma nota;
- `envelope`: o volume de uma nota ao longo do tempo;
- `grade`: a grade dos passos do bloco de cima, um instrumento por linha;
- `circulo`: o círculo das quintas;
- `pauta`: a pauta, nas claves de sol e de fá, com notas soltas ou empilhadas.

### Etapa 2 (0.37.0): a Parte 1, capítulos 1 a 6

- **Como ficou:** seis capítulos, 2.000 linhas, 54 exemplos e 29 imagens:
  - "1. O som": a vibração, a altura em Hz, a força, a duração e o timbre;
  - "2. As notas": as doze notas, a oitava, o C4, o número MIDI, dó ré mi e C D E;
  - "3. Os intervalos": o meio tom e o tom, os doze intervalos, o que soa parado e o que pede para andar;
  - "4. As escalas e o tom": a maior e a menor, os modos, a pentatônica e o blues, o círculo das quintas, o maqam, o raga e o gamelão;
  - "5. Os acordes": o do protótipo, com as imagens geradas;
  - "6. O ritmo": o pulso, o compasso, as figuras, a grade de 16, a síncope, o swing e o acento.

  O `docs/guia/README.md` ganhou a lista "O guia novo (em construção)". O guia velho continua onde está até a etapa 7.
- **O que mudou do plano:** o capítulo 6 ensina os nomes da escrita musical (`1/4.`, a semínima pontuada, e `1/8t`, a tercina), mas os exemplos escrevem pela conta. O passo do Ferret não aceita o ponto nem o `t` (só o `echo=` e o balanço `@` aceitam). O capítulo 18 do protótipo dizia que aceitava, e foi consertado.

### Etapa 3 (0.38.0): a Parte 1, capítulos 7 a 11

- **Como ficou:** cinco capítulos, 1.720 linhas, 38 exemplos e 21 imagens:
  - "7. A melodia": o contorno, a frase, a pergunta e a resposta, o motivo, a nota de passagem e a extensão;
  - "8. O arranjo e a forma": a região de cada instrumento, quem faz o quê, a forma e o loop;
  - "9. Os instrumentos e o timbre": as famílias, a onda, o envelope (o ADSR) e o filtro;
  - "10. A mistura": o volume, o lado, a sala, o eco, o LUFS, a briga entre instrumentos, o grave que embola e a folha de conferência;
  - "11. Ler e escrever música": a pauta, as claves, a armadura, as figuras, a cifra, a partitura e o MIDI.
- **Os desenhos:** o título longo da pauta não é mais cortado, e a legenda do envelope quebra a linha.
- **O que ficou de fora:** a pauta só desenha a cabeça da nota (sem haste, pausa, armadura nem compasso). As figuras de duração ficam no piano roll e numa tabela, e o texto avisa isso.

### Etapa 4 (0.39.0): a Parte 2, capítulos 12 a 15

- **Como ficou:** quatro capítulos, 2.080 linhas, 45 exemplos e 26 imagens:
  - "12. Começar": a página, a linha de comando, o primeiro arquivo linha por linha, o WAV e o loop;
  - "13. A música (`song`)": cada opção do `song`, do `tempo=` ao `tuning=`;
  - "14. Os instrumentos (`inst`)": o que vale para todos os timbres: o volume, o lado, a sala, o eco, o `duck=`, o balanço, o `chop=`, o `dyn=`, o `art=`, o `midi=` e o `sound=musescore`;
  - "15. O catálogo de timbres": os 94 timbres em dez famílias, cada um com o que é, a faixa, as opções e um exemplo; as ondas e o volume de cada família, medidos no som de verdade.
- **O que os capítulos acharam na referência** (consertado na etapa 6): o balanço `a~b@` dizia aceitar a duração "como no `step=`" (`1/4.`, `1/8t`), mas o `step=` não aceita. A orquestra já vem com o lado e a sala de cada naipe, e a referência não diz isso.

### Etapa 5 (0.40.0): a Parte 2, capítulos 16 a 20

- **Como ficou:** cinco capítulos, 2.300 linhas, 58 exemplos e 28 imagens:
  - "16. Os acordes (`chords`)": os graus, as cifras, as tensões, os emprestados, o `-` e o acorde por compasso;
  - "17. Nota por nota (`pattern`)": cada passo, a força, o sorteio, a nota que se curva, o `play`, as versões e o `follow=chord`;
  - "18. Os geradores": o do protótipo, mais a tabela dos dez ritmos com nome;
  - "19. As seções (`section`)": o tom, o andamento e o compasso de cada seção, o timbre que muda, o valor que anda, o balanço e o recorte;
  - "20. A orquestra": o `dyn=`, o `art=`, o `players=`, o `group` e o `with=`.
- **O que os capítulos acharam:**
  - o `bVII` num tom menor conta a partir da escala menor: em lá menor, dá F# (os músicos esperam G). O capítulo 16 ensina a escrever `VII` no tom menor;
  - não há dois acordes num compasso nem o baixo trocado (`C/E`). O capítulo 16 mostra os dois caminhos de hoje (o `meter=2/4` e o baixo num pattern);
  - a referência erra sobre o `legato`: ele liga também a pausa menor que metade do tempo até a próxima nota. Consertado na etapa 6.

### Etapa 6 (0.41.0): a Parte 2, capítulos 21 a 25, e a cobertura

- **Como ficou:** cinco capítulos, 2.250 linhas, 31 exemplos e 15 imagens:
  - "21. A forma (`arrange`) e o jogo": o `arrange` e o loop, o `layer`, o Godot, o `sfx`, o `stinger` e o filme do Weasel;
  - "22. Conferir sem ouvir": cada aviso com o conserto, a folha parte por parte e os comandos de conferir;
  - "23. A conversa no arquivo": o `note`, o `ask`, o `choose`, o `lock`, o `--notes` e o trabalho junto com o Claude;
  - "24. Para fora": os canais, o MIDI, a partitura, o MuseScore, o OGG, o MP3 e o resto da linha de comando;
  - "25. A página": as partes da tela, os menus, o estúdio, as Propriedades, o Mixer, o editor de notas, os atalhos e as músicas no navegador.
- **A cobertura:** o `tools/guia.js` confere que a Parte 2 (os capítulos com "Parte 2" no cabeçalho) fala de tudo o que a referência fala: cada comando, timbre e opção, a primeira coluna de cada tabela da referência e cada opção da linha de comando. A primeira conferência achou os ritmos com nome (o `partido`, o `baiao`…), que só a referência listava; o capítulo 18 ganhou a tabela deles.
- **A referência consertada** (o que os capítulos acharam):
  - o `legato` liga também a pausa menor que metade do tempo até a próxima nota, e quase não muda um pattern (o `gate=` já é 1);
  - o balanço `@` aceita a pontuada e a tercina, e o `step=` não;
  - o `gainDb` do MuseScore está no `--info --json`, e não no `--info`;
  - o `pattern tema` toca com `play tema`, e não com `play tema:a`;
  - a orquestra já vem com o lado e a sala de cada naipe; a `guitar` tem o `drive=` dela;
  - os menus da página: Baixar todas, Renomear, Excluir, Baixar a partitura, Do começo e Repetir o loop; as Propriedades da música: o balanço, o tempo solto, a fita e o vinil.
- **O que ficou de fora:** a saída do `--diff HEAD` no capítulo 23 foi montada a partir de duas saídas de verdade (o exemplo fica numa pasta que o git ignora). O `--godot-check` e o `--ouvir` citam a saída da referência, porque o Godot não estava nesta máquina.

### Etapa 7 (0.42.0): a Parte 3 e a troca

- **Como ficou:** três capítulos de receitas, 1.300 linhas, 28 músicas inteiras e 19 imagens:
  - "26. A eletrônica": o lo-fi, o house, o trance, o dubstep, o drum and bass, o acid, o trap, o chiptune e o ambiente;
  - "27. O Brasil e as Américas": o samba, a bossa, o forró, a salsa, o reggae, o jazz, o blues, o rock e o funk;
  - "28. O mundo e a orquestra": a dança dos Bálcãs, o flamenco, a música celta, o maqam, o raga, o gamelão, o Japão, o coro, a orquestra e o piano.
- **As receitas novas,** que o guia velho não tinha e você nunca ouviu: a salsa, o reggae, o funk, o flamenco, a música celta, o raga, o gamelão e o Japão. Elas passam em todas as conferências, mas o balanço e o gosto pedem o seu ouvido.
- **A troca:** os nove capítulos velhos saíram. O que eles tinham entrou nos novos: os exemplos, a ordem de fazer e os estilos. O `docs/guia/README.md` lista as três partes; o README, a skill `ferret` e o `CLAUDE.md` apontam para os capítulos novos.
- **O guia inteiro:** 28 capítulos, 11.700 linhas, 254 exemplos com o link Tocar e 137 imagens geradas. É mais que o plano previa (8 a 10 mil linhas).
- **O que os capítulos acharam** e ficou para depois virou o plano [O que o guia novo achou](o-que-o-guia-achou.md): o que a linguagem não faz e os músicos esperam (o `C/E`, dois acordes num compasso, o ponto e a tercina no passo, o `bVII` do tom menor), os avisos que não avisam e as imagens que faltaram.
- **O que falta:** ouvir. Nenhum exemplo foi ouvido por quem escreveu; todos passaram no `--check` e nos avisos do som.
