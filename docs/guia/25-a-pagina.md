# 25. A página

> **Parte 2 · O Ferret, tudo o que ele faz.** Este é o último capítulo da Parte 2. Ele usa a folha de conferência do [capítulo 22](22-conferir-sem-ouvir.md), a conversa do [capítulo 23](23-a-conversa-no-arquivo.md) e as saídas do [capítulo 24](24-para-fora.md). Depois dele vêm as receitas de estilo da Parte 3.

A página é o mesmo Ferret da linha de comando: o mesmo código dá o mesmo som, byte a byte. O que ela tem a mais é para **ouvir, apontar e mexer com o mouse**. Cada gesto vira uma mudança pequena no código, e o código continua sendo a fonte da verdade.

Este capítulo passeia pela página inteira: as partes da tela, os menus, as vistas, o estúdio, as Propriedades, o Mixer, o editor de notas, a conversa, os atalhos, as suas músicas e o modo pasta. Abra cada exemplo pelo link **▶ Tocar na página** e siga com o mouse.

## Onde a página abre

São três jeitos, com a mesma página:

- **A página publicada,** no GitHub Pages: nada para instalar.
- **O `index.html` aberto direto do disco,** com dois cliques no arquivo da pasta do projeto.
- **O servidor local,** com o [Node](https://nodejs.org) 18 ou mais novo: `npm run web` abre em `http://localhost:5318`. O `--port 8080` troca a porta.

Pelo servidor e na página publicada, a conta do som roda numa linha de trabalho separada (uma *thread*), e a página não trava enquanto calcula. Aberta direto do disco, o navegador não deixa, e ela calcula na própria página: o som é o mesmo, só a tela fica parada um instante.

O servidor tem ainda o **modo pasta** (`--dir`), para trabalhar junto com o Claude: ele está [no fim do capítulo](#o-modo-pasta).

## As partes da tela

De cima para baixo, e da esquerda para a direita:

<!-- figura: pagina -->
![As cinco partes da página: a barra do alto, o código à esquerda, a coluna da direita, as abas do Estúdio e da Folha embaixo, e a barra de baixo](img/25-pagina.svg)

- **A barra do alto:** o nome e a versão do Ferret; os **menus** (Arquivo, Editar, Tocar, Exibir, Ajuda); no modo pasta, o nome da pasta; e, à direita, os botões das **três vistas** (Código, Dividido, Estúdio).
- **O código,** à esquerda, com os números de linha. Em cima dele, a **barra das músicas**: a lista, com quatro ícones ao lado, como no Weasel e no Wombat.
- **A coluna da direita:** o **▶ Tocar**, o **■ Parar** e a caixa **Repetir o loop**; o compasso que está tocando; uma linha que diz o que a página fez; **Baixar WAV** e **Baixar o loop**; a lista dos avisos; o quadro **Propriedades**; o **Mixer**; e **A conversa**.
- **Embaixo,** duas abas: o **Estúdio** e a **Folha**.
- **A barra de baixo:** na vista Estúdio, que esconde o código, o nome da música aberta; se o código está gravado, onde está o cursor (linha e coluna), o volume da música e um botão com os avisos (clicar leva ao primeiro).

## Os menus

Cada item tem um desenho pequeno à esquerda, o mesmo dos menus do Weasel e do Wombat (o triângulo do Tocar, o quadrado do Parar, a seta que volta do loop). Na escolha marcada (a vista, o tema), o desenho fica laranja.

| menu | o que tem |
|---|---|
| **Arquivo** | Novo; Abrir… (Ctrl+O); Salvar (baixa o .ferret) (Ctrl+S); Baixar todas (.zip); Renomear esta música…; Excluir esta música…; **Exemplos**, com os exemplos do Ferret; Baixar WAV; Baixar o loop; Baixar MIDI (só as notas); Baixar a partitura (MusicXML) |
| **Editar** | Desfazer (Ctrl+Z); Refazer (Ctrl+Y); Ir para a linha… (Ctrl+G) |
| **Tocar** | Tocar (Ctrl+Enter); Parar (Esc); Do começo; Repetir o loop |
| **Exibir** | as vistas Código, Dividido e Estúdio; o **Tema**: Escuro (o padrão), Claro ou Do sistema |
| **Ajuda** | A linguagem em um minuto (F1); Atalhos do teclado (Shift+F1); o guia, passo a passo; a referência; o Ferret no GitHub |

O MIDI e a partitura são os mesmos arquivos do `-o musica.mid` e do `-o musica.musicxml` do [capítulo 24](24-para-fora.md). No modo pasta, o Arquivo muda um pouco: Novo…, Abrir da pasta, Gravar agora e a lista dos arquivos da pasta.

Os menus andam pelo teclado: as setas passam de um item para o outro, o Enter escolhe e o Esc fecha.

## As três vistas e o tema

Os três botões no alto à direita (e o menu Exibir) trocam a vista:

- **Código:** só o código, sem a folha. Para escrever com espaço.
- **Dividido:** o código e, embaixo, o estúdio ou a folha. É a vista de trabalhar.
- **Estúdio:** o estúdio e a folha na tela inteira, sem o código. Na folha, clicar numa nota toca do compasso dela. Um erro aparece na barra de baixo, e clicar nele abre o Dividido na linha do erro.

**As divisórias** entre as partes se arrastam: a do código e da coluna da direita (no Código e no Dividido), a do estúdio e da coluna da direita (no Estúdio) e a da altura do estúdio e da folha (no Dividido). Dois cliques numa divisória voltam ao tamanho padrão. Numa tela estreita, como a do celular, as partes ficam uma embaixo da outra, sem divisórias.

**O tema** é Escuro, Claro ou Do sistema (o mesmo do computador). A folha e as cores dos instrumentos não mudam com o tema.

A vista, a aba de baixo, o tema e o tamanho das partes ficam guardados neste navegador. Nada disso vai para o código.

## Tocar

- **Ctrl+Enter** (ou o ▶ Tocar) calcula o som e toca. **Esc** para.
- **O som chega primeiro.** A música toca assim que fica pronta; o loop, os avisos do som e a folha vêm logo depois. O que não mudou no código (as notas de cada instrumento) não é calculado de novo.
- **Repetir o loop** toca só a parte que repete (do `loop=` do `arrange` até o fim), em volta, como no jogo. É o jeito de ouvir a emenda. Sem `loop=`, toca a música inteira.
- **De um compasso:** clicar num compasso (na folha ou na régua do estúdio) toca dali em diante. Arrastar por vários compassos repete o trecho, em volta, até parar. O Ctrl+Enter toca de novo do mesmo ponto; o botão **do começo** (e o Tocar › Do começo) volta ao normal.
- **Baixar WAV** e **Baixar o loop** baixam o som que acabou de tocar. O loop vem com a cauda somada no começo: no jogo, ele emenda sem estalo.

## A folha

A aba **Folha** mostra a folha de conferência, a mesma do `--contact` do [capítulo 22](22-conferir-sem-ouvir.md). Na página, ela é viva:

- **Clicar numa nota** põe o cursor na linha e na coluna que a escreveu. Passar o mouse mostra o instrumento, a nota e a linha (e, num pattern, a linha do `play`).
- **O cursor acende as notas.** Com o cursor numa linha do código, as notas que ela escreve (ou que o `play` dela toca) ganham um contorno branco, e a nota debaixo do cursor fica cheia de branco. Numa linha `section`, os compassos dela ficam marcados. A barra de baixo diz a linha, o instrumento e os compassos.
- **Os números de linha** do código também conversam com a folha: as linhas com aviso ficam marcadas, e, enquanto a música toca, acendem as linhas que estão soando naquele instante.
- **O zoom:** os botões **−** e **+**, à direita das abas (ou Ctrl+roda do mouse em cima da folha), alargam cada compasso, de 100% a 800%. O texto fica do mesmo tamanho; a folha rola para o lado, e enquanto a música toca ela anda junto, com o compasso que toca à vista. Numa música de mais de 42 compassos, o 100% já abre com 40 pontos por compasso, com rolagem. A folha é desenhada de novo, sem calcular o som.
- **Mudo e solo**, em cima da folha: o **M** cala um instrumento, o **S** deixa só ele. Os outros continuam no mesmo volume (o ganho final é o da música inteira). É só para ouvir: o WAV baixado sai sempre inteiro, e nada muda no código.

## O estúdio

A aba **Estúdio** mostra a música alinhada pelos compassos. Abra este exemplo e olhe o estúdio de cima para baixo:

```ferret
# Para passear pelo estúdio: três seções, uma lista de acordes, dois geradores, uma melodia, a bateria e dois efeitos
song tempo=100 key=Am
inst harpa  pluck vol=-4
inst baixo  bass
inst sino   bell vol=-4
inst bumbo  kick
inst caixa  snare vol=-6
chords c : i VI III VII
pattern tema step=1/8 oct=5
  sino : 5 - 4 3 1 - - . | 6 - 5 4 3 - - .
pattern batida
  bumbo : x . . . . . . . x . x . . . . .
  caixa : . . . . x . . . . . . . x . . .
section intro bars=2 chords=c
  harpa : arp up 1/8
section a bars=4 chords=c
  harpa : arp up 1/8
  baixo : root 1/4
  play tema
section b bars=4 chords=c
  harpa : chord hold
  baixo : root 1/4
  play tema batida
arrange intro a b loop=a
sfx moeda square pitch=B5>E6 time=0.14 variations=3
stinger achou : sino 1 3 5 8 step=1/16
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=hVHBitswFLzrKwZ6XSdxE4dgUKGFHnzrae_P8ttYxPZT9eQlC_2fQu-99JofK46dQHro8tBlNBrNm_mAbxQJgVSZIgJ3AtZ0-dN4KZHi5ZdC-fLz8pv1CWNP6LwmQsMgJ7GZ0Ea84siRGok3Vs-dNJ6eQKgpcfQEnon8wj6JGpXhiMR9EJtvNjjxm_3cGz9oQksxEBC60Z3wKp3NdvNFTf4sQE2qM6B-EAA1d90jcexrAU7enWbAkT8ToANFnpl741qJjcKhhMdzhaqq8FxVJlBKHIfJHEETB5uvDxCXbGEwf1miQIYdtsiRIcMKP7BHhuKKXZG7TE3JN2SwmCpxxuphzstZxmBxWz4w_n0xMZVd8jLADykKaopqP2JeyzqDJcgSFAPGgHx9uD-hmb57h44l8xJRJCFf78xUDL1d07mr1f9Ru0JopWveUbslRTHScORlK0KNTiRYMvpyRi_cEPT7OBUZfHKt_VJ8-rpH8j3bzSrf4ZWip8mW2q3R5IcjR5BrZUQ515djiwKHW7n53vwF&nome=guia-25-a-pagina-1)

<!-- figura: roll titulo="O que o estúdio desenha: uma faixa por instrumento, alinhada pelos compassos" largura=900 -->
![A harpa sozinha na introdução; depois o sino por cima, o baixo embaixo e, na seção b, a harpa segurando o acorde](img/25-estudio.svg)

As linhas do estúdio são estas:

- **compassos,** a régua: os números dos compassos. Clicar toca dali; arrastar repete o trecho.
- **arranjo:** um bloco por seção, na ordem do `arrange` (`intro`, `a`, `b`).
  - Arrastar um bloco muda a ordem no `arrange`.
  - O **⟲** marca onde o loop começa (o `loop=`). Clicar no ⟲ de outro bloco faz o loop começar ali; clicar no ⟲ do bloco do loop tira o `loop=`.
  - O **×** tira o bloco do `arrange`.
  - O **+** no fim põe uma seção que já existe, ou uma seção nova (`section section1 bars=4`, escrita no fim do arquivo).
  - Clicar num bloco mostra a seção nas Propriedades.
- **acordes:** um por compasso, como estão escritos (`i`, `VI`, `III`, `VII`). Clicar abre os acordes do tom e os emprestados mais usados; escolher um troca aquele acorde na linha `chords`. Aqui a lista `c` toca nas três seções: o quadro diz em que compassos a troca vale.
- **Uma faixa por instrumento,** com a cor da folha, o **M** e o **S**. As notas de um pattern (o sino, a bateria) são cheias; as de um gerador (a harpa, o baixo) só têm o contorno. Clicar numa nota mostra a linha que a escreveu; clicar no nome mostra o instrumento.
- **efeitos:** o `sfx` e o `stinger`, numa linha embaixo das faixas. O nome leva à linha no código, e o ▶ toca. Na `moeda`, que tem três versões, cada ▶ toca a versão seguinte, e os números tocam cada uma. Num arquivo só de efeitos, o estúdio mostra só essa linha.

Enquanto a música toca, uma linha anda pelo estúdio.

## As Propriedades

À direita, o quadro **Propriedades** mostra o que está escolhido. Escolha clicando no estúdio, ou ponha o cursor numa linha do código: a linha do `song` mostra a música, a de um `inst` mostra o instrumento, e assim por diante. No alto do quadro, o link **a música** volta para a música.

**A música** (quando nada está escolhido): o andamento, o tom, o modo, o compasso e os grupos dele (`beats=`), o rubato, a sala, o volume final (`target=`), o sorteio (`seed=`) com o botão **outro**, que sorteia de novo, o balanço (`swing=`), o tempo solto (`loose=`), a fita (`tape=`) e o vinil (`vinyl=`).

**Um instrumento** (clique no nome dele, numa faixa): o timbre, numa lista com todos os do [catálogo](15-o-catalogo-de-timbres.md), e cada opção dele num controle deslizante (o volume, o lado, a sala, a queda, o brilho…). Mais abaixo, em grupos: **O balanço e o recorte** (o `chop=`), **Para a orquestra e o MuseScore** (o `dyn=`, o `art=`, o `midi=` e o `sound=`) e **A mesa de efeitos** (o eco, o `duck=`, o chorus, o `crush=`, o `drive=`). O **▶ nota de teste** toca uma nota só dele.

**Uma seção** (clique no bloco dela, no arranjo): o **▶ tocar a seção**, que repete os compassos dela; os compassos (`bars=`), a lista de acordes, e o tom, o modo, o andamento, o compasso, os grupos, o rubato e a fermata **só dela**; e as linhas dela. Na grade do pattern, os passos de um compasso são os do compasso da seção que toca ele.

**Uma linha de gerador** (clique numa nota da harpa): o tipo, numa lista (`chord hold`, `chord x . . x . . x .`, `strum 1/4`, `arp up 1/8`, `root 1/4`, `walk 1/4`…), a oitava, a força, o `gate=`, o balanço e o tempo solto da linha. Depois, **O timbre de harpa só nesta seção**: o **mudar nesta seção** escolhe uma opção do timbre que vale só ali (como no [capítulo 19](19-as-secoes.md)). E o botão **fixar em pattern** (mais abaixo). Numa linha de grupo, só os tipos do `chord`, sem a oitava.

**Uma linha de `play`:** os patterns dela, o **tocar com** (`with=`: outro instrumento, ou um grupo) e os **graus acima** (`up=`).

**Uma linha de pattern:** o passo, **os graus** (no tom, ou no acorde: o `follow=chord`), a oitava, a força e o `gate=` do pattern (ou os da própria linha, quando ela escreve os seus).

## O Mixer

Embaixo das Propriedades, o quadro **Mixer** tem uma fileira por instrumento, com três controles: o **volume** (`vol=`), o **pan** (`pan=`, o lado) e a **sala** (`reverb=`, quanto do instrumento vai para a sala). No fim, a **sala da música** (o `room=` do `song`). O nome de cada instrumento leva às Propriedades dele.

Quando a música tem [camadas do jogo](21-a-forma-e-o-jogo.md) (`layer`), o Mixer ganha a linha **camadas do jogo**, com um botão por camada:

```ferret
# As camadas no Mixer: a batida é uma camada que começa calada. Um clique no Mixer solta ela
song tempo=110 key=Em
inst tapete pad vol=-4
inst baixo  bass
inst bumbo  kick
inst caixa  snare vol=-6
chords c : i VI III VII
pattern batida
  bumbo : x . . . x . . . x . . . x . . .
  caixa : . . . . x . . . . . . . x . . .
layer perigo : bumbo caixa off
section a bars=4 chords=c
  tapete : chord hold
  baixo  : root 1/8
  play batida
arrange a loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=dZA9asQwEIV7neJB6mxiWEIwuEiRwkXKbD-WZ73CkkaR5GCfKOQce7HglU0gEKYQ82ne_Lw7vCRoctRTghe8mZljDUJH2fSE6zcmR1sFPiaGFsfXrxVZ6umAdwdtzfqzy5HEZgJbUkn8gMwuSFNVjxh5aV6dMj5lZAqcGYF6fIpt7o8Fd2RmATpKaQOT6wQYjR4L0GRmApKnyEX6pPRFYp-gUcPg1KJtW5zaVgXKmaPfrlHYutWYcbjFP6_CNqbe-G_Fn1xZWjgicDTD2rgMKGI5n1VinY34m6MxNUeUVRutsFtQF4aL2H5dsThQI4pkVA_PCgiWlv0IipH8wCBYkdCQ-gE&nome=guia-25-a-pagina-2)

Um clique no botão **perigo** cala ou solta, de uma vez, todos os instrumentos da camada (o bumbo e a caixa): você ouve a música como o jogo vai tocar, com e sem ela. O botão de uma camada com `off` (que no jogo começa calada) fica marcado de outro jeito. Como o M e o S, é só para ouvir: o WAV sai inteiro.

## O editor de notas

Com uma linha de pattern escolhida (clicando numa nota dela no estúdio, ou com o cursor nela no código), o **editor de notas** aparece embaixo das faixas.

```ferret
# Para o editor de notas: uma melodia em graus e uma batida. Clique numa nota do sino ou do bumbo no estúdio
song tempo=96 key=C
inst sino  bell
inst piano piano vol=-6
inst bumbo kick
inst caixa snare vol=-6
inst chimbal hat vol=-10
chords c : I vi IV V
pattern tema step=1/8 oct=5
  sino : 1 - 3 - 5 - 3 - | 6 - 5 - 3 - - . | 4 - 3 - 2 - 1 - | 2 - - - - - - .
pattern batida
  bumbo   : x . . . . . . . x . x . . . . .
  caixa   : . . . . x . . . . . . . x . . .
  chimbal : x . x . x . x . x . x . x . x .
section a bars=4 chords=c
  piano : chord hold
  play tema batida
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=dVHBasMwDL37Kx7snGzd2rIFcuqpt516V2zRmDpWZjulhX7Zrvuxkdp03WAI2XqPJ1mSH_BOgSBgY5MEGIaXRLHBNBAGdmIsgQfsA00RfKU7StZQjY2zHxPDz9ycBSOI1gtkmsNuGjqBF3BMX5_Giori90g8jNK-rXHgc7tR1seUs9CxcxmPlryU8yiurdaZzyUPVh8y1mRPhOgp8C-d7u3QkUNPKfOLJ6V7CSZCo8EWR4vtDjs1Ukoc_NwUISYe28XjK0SndqWQ22qwQIUXVFiV-4L1HapQ44JlQc-orvrLNfqx-vZU3p5CGQZocEL9y07FiymUQWftveZvTtGW4ZtbnX9cRdbJisf8pSG2S-QdtVqhLL_JFHpxZiYdnfOuyhQUAvk9g9Q3&nome=guia-25-a-pagina-3)

### O piano roll

Clique numa nota do sino. O editor mostra o **piano roll** da linha: uma coluna por passo (aqui, uma colcheia) e uma fileira por nota, com as notas do tom mais claras.

<!-- figura: roll insts=sino titulo="A linha do sino, como o editor mostra: uma coluna por passo, uma fileira por nota" largura=620 -->
![A melodia do sino no piano roll: sobe do dó ao sol, desce, e termina no ré](img/25-editor.svg)

- **Clicar numa casa vazia** põe uma nota, e toca ela. No meio de uma nota, a de antes acaba ali.
- **Arrastar a nota** para cima ou para baixo muda a nota. A nota que se curva (`3b>3`) leva a curva junto.
- **Arrastar a ponta direita** muda a duração (os `-` do código).
- **O botão direito** apaga. Com a nota escolhida, o **Delete** também apaga, e as **setas** ↑ e ↓ sobem ou descem meio tom (com **Shift**, uma oitava).
- **As notas novas** são escritas em graus (`5`, `7#`, `1'`), como o resto da linha; numa linha escrita com nomes (`A4`), com nome.

### A grade da bateria

Clique numa batida do bumbo. A linha é de bateria, então o editor mostra **a grade**: uma fileira por linha de bateria do pattern.

<!-- figura: grade compassos=1 passo=1/16 insts=chimbal,caixa,bumbo titulo="A grade da batida: uma fileira por peça, uma casa por passo" -->
![A grade da batida: o chimbal a cada colcheia, a caixa no 2 e no 4, o bumbo no 1 e perto do 3](img/25-grade.svg)

Clicar numa casa troca `.` → `x` → `X` → `.`: o silêncio, a batida e a batida forte.

### Os botões do editor

- **+ compasso** põe um compasso de pausas no fim da linha, para escrever mais.
- **Um pattern que toca em vários lugares** muda em todos, e o editor avisa. O botão **só aqui…** faz uma cópia dele no fim do arquivo (`batida2`) e troca o `play` do lugar escolhido para tocar a cópia. No exemplo do estúdio, o `tema` toca nas seções `a` e `b`: o só aqui separa um do outro.
- **Fixar em pattern**, nas Propriedades de uma linha de gerador: as notas que ele toca na seção viram um pattern escrito nota por nota (`pattern1`, no fim do arquivo), e a linha vira `play pattern1`. Um acorde vira uma linha por voz, e o `gate=` do gerador vai junto: o som fica igual, amostra por amostra. Depois, as notas mudam uma a uma no editor. Só a força sorteada (`vel=0.3..0.45`) não fica igual: o pattern sorteia de novo, e igual em toda volta da seção. O `strum` não vira pattern, porque o pattern não tem o dedilhado. Numa linha de grupo, o fixar dá uma linha do pattern para cada instrumento.

## Como o código muda

Cada gesto do estúdio, das Propriedades, do Mixer e do editor escreve no código. As regras:

- **Só o pedaço que mudou é trocado:** os comentários, os espaços e as outras linhas ficam como estão.
- **Tudo entra no Ctrl+Z,** também com o foco fora do código.
- **Voltar ao valor padrão tira a opção da linha:** o volume em 0 tira o `vol=`. Dois cliques num controle deslizante voltam ao padrão.
- **Linhas novas vão para o fim do arquivo,** para não mudar a força sorteada das outras (ela usa o número da linha).
- **Numa linha com `lock`,** os controles dela ficam apagados (o [capítulo 23](23-a-conversa-no-arquivo.md)).
- **O som é calculado de novo** meio segundo depois do gesto (num controle deslizante, quando você solta). Se estava tocando, continua do mesmo ponto.
- **Com um erro no código,** o estúdio mostra a última versão boa e espera o conserto.

## A conversa

Na coluna da direita, a lista **A conversa** mostra as notas, os pedidos e as escolhas do código (o `note`, o `ask` e o `choose` do [capítulo 23](23-a-conversa-no-arquivo.md)), e muda enquanto você escreve.

```ferret
# A conversa na página: duas versões do tema, uma nota sua e um pedido do Claude, na coluna da direita
song tempo=96 key=Am
inst harpa pluck
inst sino  bell
inst baixo bass
chords roda : i VI III VII
pattern tema step=1/8 oct=5
  sino : 5 - 4 3 1 - - . | 6 - 5 4 3 - - .
pattern tema:b step=1/8 oct=5
  sino : 5 - 6 5 3 - - . | 4 - 3 2 1 - - .
choose tema a b use=a
section a bars=4 chords=roda
  harpa : arp up 1/8
  baixo : root 1/4
  play tema
arrange a loop=a
note 3..4 "a harpa some debaixo do sino"
ask 1..4 "o tema b canta mais que o a?"
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=fZFNatxAEEb3fYrHZGvNoMwPtkAEk5Uu4H1J3YzFSF2d_gkx-DI5RE7giwVJ40U2Wdaj6vF93V94ZlD_08UkeCF8_L6OXhpskcSCP_64hFWym-WBMgtes5CK4CgzwdnR6rLxfZJi3cOiGXQqXrCCHaMbs5ik_ro4grZPF27urX2ezehT5lViEMJUhtsG0ugVejdN29zL-EvpJSUzvGq0iahWaBh56ei6jpeuM0FydtGvOUnZhbY-PKJDbs-GzdlwpuLEkZqKij3vXKg4r2wl_2ia_r-iC-fPM945UXHk66d6iarJbXGEnpJcKya5IY_qFyIxtSe2Ru3SyHB_iwaJgRKoD4-Ge_-GqJqpDycDYZK3VW0kRvFXhzCphlaM1-w47vcndnL3JZ0d1m0eq2uHnZF0o173ts-lZxCfhVnGxI_iUOTbzvwF&nome=guia-25-a-pagina-4)

- **+ Nota** aponta um trecho para o Claude. Ela usa os compassos escolhidos na folha (arrastando por eles), ou o compasso que está tocando, e pede o recado. A linha `note` nova vai para o fim do arquivo.
- **Cada nota e cada pedido** têm o ▶, que repete aqueles compassos, e o número da linha, que leva a ela no código.
- **A nota** tem **apagar** e, quando o Claude resolveu, **reabrir** (tira o `done`).
- **O pedido do Claude** tem **sim** e **não…**. O "não…" pede um recado (pode ficar vazio). A resposta vai para o `answer=`.
- **As versões** têm um botão para cada uma (aqui, `a` e `b`). Trocar escreve o `use=` e calcula de novo; se estava tocando, continua do mesmo ponto. É o jeito de comparar de ouvido.
- **Na folha,** cada nota e cada pedido ganham uma faixa em cima dos compassos: amarela a nota aberta, azul o pedido, cinza o que já foi resolvido ou respondido.

Cada gesto é uma mudança pequena no código e entra no Ctrl+Z. Numa linha com `lock`, os botões ficam apagados.

## A ajuda e os atalhos

**F1** abre, num painel à direita por cima da página, **a linguagem em um minuto**: um exemplo curto e o resumo de cada parte (a página, os timbres, os outros estilos, a mesa de efeitos, a harmonia e a forma, o som que muda, o que vai para fora, a orquestra e o trabalho junto com o Claude).

**Shift+F1** (ou **Ctrl+?**) abre, no mesmo lugar, **os atalhos do teclado**, com os gestos do mouse e uma busca em cima. A busca não liga para maiúsculas nem acentos: "nota" acha tudo o que mexe numa nota, e "duracao" acha "duração".

Abrir um painel fecha o outro, e o Esc fecha. O painel não trava a página: a música continua tocando, e dá para escrever no código com ele aberto.

A lista inteira dos atalhos (no Mac, ⌘ no lugar do Ctrl):

| tecla ou gesto | o que faz | onde vale |
|---|---|---|
| **Tocar e arquivo** | | |
| Ctrl+Enter | calcula o som e toca (do compasso escolhido na folha, ou do começo) | em qualquer lugar |
| Esc | fecha a ajuda e a folha de atalhos; com elas fechadas, para o som | em qualquer lugar |
| Ctrl+S | salva: baixa o .ferret aberto (no modo pasta, grava no disco na hora) | em qualquer lugar |
| Ctrl+O | abre .ferret do computador, ao lado das suas músicas (no modo pasta, os arquivos da pasta) | em qualquer lugar |
| F1 | abre e fecha a ajuda: a linguagem em um minuto | em qualquer lugar |
| Shift+F1, Ctrl+? | abre e fecha a folha de atalhos | em qualquer lugar |
| **No código** | | |
| Tab | recua dois espaços (as linhas de um pattern e de uma section ficam recuadas) | no código |
| Ctrl+Z | desfaz (também o que o estúdio mudou no código) | em qualquer lugar |
| Ctrl+Y, Ctrl+Shift+Z | refaz | em qualquer lugar |
| Ctrl+G | vai para uma linha | em qualquer lugar |
| clique num aviso | leva à linha e à coluna do aviso | na lista dos avisos |
| **Na folha** | | |
| clique num compasso | toca dali | na folha |
| arrastar por vários compassos | repete o trecho, em volta | na folha |
| clique numa nota | leva à linha que escreveu a nota | na folha |
| **No estúdio** | | |
| arrastar uma seção | muda a ordem do arrange | no estúdio |
| clique num acorde | troca o acorde | no estúdio |
| clique num instrumento ou numa nota | mostra as Propriedades dele, à direita | no estúdio |
| M, S | M cala o instrumento, S deixa só ele (só para ouvir: o WAV sai inteiro) | no estúdio e no Mixer |
| dois cliques num botão deslizante | volta ao padrão | nas Propriedades e no Mixer |
| **No editor de notas** | | |
| clique numa casa vazia | põe uma nota | no editor de notas |
| arrastar uma nota | muda a altura (a nota que se curva, 3b>3, leva a curva junto) | no editor de notas |
| arrastar a ponta direita | muda a duração | no editor de notas |
| botão direito, Delete | apaga a nota | no editor de notas |
| ↑, ↓ | sobe ou desce meio tom a nota escolhida | no editor de notas |
| Shift+↑, Shift+↓ | sobe ou desce uma oitava | no editor de notas |
| **Na página** | | |
| arrastar uma divisória | muda o tamanho das partes (o código, a folha, a coluna da direita) | em qualquer lugar |
| dois cliques numa divisória | volta ao tamanho padrão | em qualquer lugar |
| ←, →, ↑, ↓, Enter, Esc | andam pelos menus, escolhem e fecham | num menu aberto |

## As suas músicas

Sem o modo pasta (na página publicada, ou com o `index.html` aberto do disco), as músicas ficam guardadas **neste navegador**, como os desenhos do Weasel. A barra de baixo diz "guardado neste navegador".

- **A lista em cima do código** tem todas, em ordem alfabética. Escolher uma abre ela; a que sai fica guardada como está. O mudo e o solo zeram na troca.
- **Os quatro ícones ao lado da lista:** a folha com um **+** cria `musica.ferret` (ou `musica2.ferret`); o **lápis** renomeia a aberta; a **lixeira** exclui ela deste navegador (depois de perguntar; a última não sai); a **caixa** baixa todas num `ferret_musicas.zip` (com duas ou mais). O menu Arquivo tem os mesmos.
- **Arquivo › Exemplos** abre o exemplo ao lado das suas, com o nome dele (`floresta.ferret`). Se você já abriu aquele exemplo e mudou, a página pergunta se troca pelo original; se não, abre o seu.
- **Arquivo › Abrir** (Ctrl+O) põe na lista os `.ferret` do computador, vários de uma vez, e **arrastar** `.ferret` para a janela faz o mesmo. Um nome que já existe pergunta se troca.
- **Arquivo › Salvar** (Ctrl+S) baixa o `.ferret` aberto. Guarde as músicas importantes também fora do navegador: limpar os dados do navegador apaga a lista.
- **O espaço:** o navegador dá uns 5 MB para a página, e uma música tem de 1 a 5 KB. Se encher, a barra de baixo diz que não guardou: baixe todas e exclua as velhas.

### O link do guia

Cada exemplo deste guia tem um link **▶ Tocar na página**. O link leva o código dentro do próprio endereço (`#codigo=…&nome=…`), comprimido. A página abre o exemplo como uma música nova, ao lado das suas, com o nome do guia (`guia-02-acordes-1.ferret`), e o endereço volta ao normal.

- Abrir o mesmo link de novo só mostra o exemplo.
- Se você mudou o exemplo, o do link entra ao lado, com `(2)` no nome, e o seu fica.
- No modo pasta, a página só avisa: ali, as músicas são os arquivos da pasta.

## O modo pasta

O modo pasta é para trabalhar **junto com o Claude** (ou com qualquer programa que escreva os arquivos): a página abre os `.ferret` de uma pasta do computador, e não os guardados no navegador.

```text
npm run web -- --dir musicas/                          a página abre os .ferret da pasta musicas/ (e das subpastas)
npm run web -- --port 8080                             outra porta (o padrão é a 5318)
npm run web -- --dir musicas/ --musescore caminho      onde está o MuseScore, para as partes com sound=musescore
```

- **O que você muda vai para o disco** meio segundo depois que você para de digitar. A barra de baixo diz "gravado". O Ctrl+S (Arquivo › Gravar agora) grava na hora.
- **O que outro programa grava aparece na hora.** Quando o Claude muda o arquivo aberto, a página lê de novo e calcula. Se estava tocando, troca para a versão nova sem parar, no mesmo compasso, e um Ctrl+Z traz o texto de antes.
- **Os dois ao mesmo tempo:** se você mexeu e a sua mudança ainda não estava no disco, a página pergunta qual versão fica.
- **Os arquivos:** a lista fica no alto (e no menu Arquivo, em "Na pasta …"). O **Novo…** cria um `.ferret` na pasta. Renomear e excluir se fazem na própria pasta, e a lista acompanha sozinha.
- **Um link para um arquivo:** o endereço leva o nome do arquivo (`http://localhost:5318/#temas/chefe.ferret`), então dá para abrir um arquivo direto por um link.
- **As partes com `sound=musescore`** (o [capítulo 24](24-para-fora.md)): a página pede o som ao servidor, que usa o guardado ao lado da música ou chama o MuseScore (o `--musescore caminho`, ou a variável `FERRET_MUSESCORE`). Enquanto ele toca, a parte toca com o timbre do `inst`, e a barra de baixo diz. Fora do modo pasta, a parte toca com o timbre.

O servidor só atende o próprio computador.

## Quanto a página aguenta

A página guarda as notas de cada instrumento (a memória das notas), para tocar uma mudança na hora: uns 300 MB por minuto de música, com 7 instrumentos. Uma trilha de jogo, de 1 a 5 minutos, cabe com folga.

Quando essa memória passaria de 1 GB, a página calcula sem ela, e a barra de baixo diz "música longa". Cada mudança calcula tudo de novo, mais devagar: numa música de 10 minutos, uns 35 s até tocar de novo, umas três vezes mais que com a memória. Em troca, a aba fica em uns 1,3 GB, e não em 2,9 GB. O [capítulo 24](24-para-fora.md#quanto-cabe) tem o resto das contas.

## Em resumo

| para | na página |
|---|---|
| tocar, parar | Ctrl+Enter, Esc; Repetir o loop para ouvir a emenda |
| tocar de um ponto | clicar num compasso; arrastar repete o trecho |
| achar a linha de uma nota | clicar nela, na folha ou no estúdio |
| mudar a ordem, o loop, os acordes | o arranjo e os acordes, no estúdio |
| mudar uma opção | as Propriedades (a música, o instrumento, a seção, a linha) |
| o volume, o lado, a sala | o Mixer; as camadas do jogo, no fim dele |
| mexer nota por nota | o editor de notas; o fixar em pattern, para um gerador |
| conversar com o Claude | A conversa: + Nota, sim e não…, as versões |
| ouvir um instrumento sozinho | M e S |
| a ajuda | F1; os atalhos, Shift+F1 |
| baixar | Arquivo: WAV, o loop, MIDI, a partitura, o .ferret, todas num .zip |
| trabalhar junto com o Claude | `npm run web -- --dir pasta` |

## Para experimentar

1. Abra o exemplo do estúdio. Arraste o bloco `b` para antes do `a` e olhe a linha `arrange` mudar no código. Depois, Ctrl+Z.
2. No mesmo exemplo, clique no acorde `i` do compasso 3 (o primeiro da seção `a`) e escolha outro. Veja em que compassos a troca vale.
3. Clique numa nota da harpa (um gerador) e aperte **fixar em pattern**. A linha vira `play pattern1`, e as notas aparecem no editor: mude uma.
4. No exemplo do editor, clique numa nota do sino e use as setas para subir e descer. Depois, na grade da batida, ponha um `X` no último passo do bumbo.
5. No exemplo das camadas, ligue e desligue a camada **perigo** no Mixer, com a música tocando.
6. No exemplo da conversa, troque a versão do tema para `b` e responda o pedido do Claude com **sim**. Olhe as duas linhas mudarem no fim do código.
7. Aperte Shift+F1 e procure "loop" na busca dos atalhos.

**Próximo:** a Parte 3, as receitas de estilo: [26. Receitas eletrônicas](26-receitas-eletronicas.md).
