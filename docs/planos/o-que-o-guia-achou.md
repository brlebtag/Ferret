# O que o guia novo achou: os limites do Ferret e as imagens que faltaram

Escrever os 28 capítulos do guia novo (0.37.0 a 0.42.0) foi a maior conferência que o Ferret já teve. Cada exemplo tocou sem aviso, e cada frase sobre o Ferret foi conferida no código e na linha de comando. Os erros da referência foram consertados na 0.41.0. O que sobrou está aqui: o que o Ferret não faz e os músicos esperam, os avisos que não avisam, e as imagens que o guia pediu e a ferramenta não desenha.

Nada disso muda o som de uma música que existe. Cada item espera o seu "pode fazer".

## 1. O que a linguagem não faz e os músicos esperam

1. **O `bVII` num tom menor.** O `b` conta a partir da escala do próprio tom. Em lá menor, `chords c : i bVII bVI V bII` dá `Am F# E E A#`; o músico espera `Am G F E Bb`, porque o grau emprestado se conta pela escala maior do mesmo dó. O capítulo 16 ensina a escrever `VII` no tom menor.
   - **Recomendação:** contar o `b` e o `#` sempre a partir da escala maior, como na teoria. Isso muda o som de quem escreveu `bVII` num tom menor; por isso, só com um aviso antes ("o bVII em lá menor agora é G"), e uma versão que diga isso no commit.
2. **Dois acordes num compasso e o baixo trocado (`C/E`).** Cada palavra do `chords` é um compasso, e o `parseChord` não aceita a barra. Hoje, o capítulo 16 ensina dois caminhos: a seção com `meter=2/4`, ou o baixo escrito num pattern.
   - **Recomendação:** `C/E` (o baixo do gerador `root` e do `walk` toca o mi) e um jeito de pôr dois acordes num compasso (`C.G`, ou `[C G]`).
3. **O ponto e a tercina no passo.** O `step=`, o `arp up 1/8t` e o `chord 1/4.` não aceitam o `1/4.` nem o `1/8t`, e o `echo=` e o balanço `@` aceitam. O capítulo 6 ensina os nomes, e os exemplos escrevem pela conta (`3/8`, `1/12`).
   - **Recomendação:** aceitar os dois em toda duração, para a escrita ser a mesma em todo lugar.
4. **As escalas sem modo.** Não há `mode=pentatonic` nem `mode=blues`. O `4#` do blues não tem como dizer que é de propósito: num tempo forte, ele dá o aviso de nota fora do tom.
5. **O `follow=chord` não antecipa.** O baixo da salsa e o do jazz tocam a nota do próximo acorde antes de ele chegar, e o `follow=chord` sempre segue o acorde do compasso.
6. **Uma linha curta dentro de um pattern longo** toca só uma vez, e não se repete até o fim do pattern. Hoje, a referência não diz isso; é preciso decidir se é o certo.

## 2. Os avisos que não avisam

1. **Os instrumentos que brigam.** O aviso "some" pede 15 dB de diferença (`MASK_DB`). Uma flauta 20 dB abaixo das cordas, na mesma região, não deu aviso. E a sugestão "mude a oitava" nem sempre tira o aviso: num exemplo, só baixar o `vol=` resolveu.
2. **O grave que embola.** Um piano tocando `D2 F2 A2` junto com o baixo em `D2` não dá aviso nenhum. É a ponta solta do plano dos ouvidos.
3. **O limitador** aperta fácil: quatro instrumentos segurando acordes já dão o aviso "apertou 3,8 dB". Vale olhar se o volume de partida dos timbres de acorde está alto demais.
4. **O balanço que muda no loop.** Uma seção com `cut=…@1/16 lfo=square` emendando numa com `@1/8` não deu o aviso de salto na volta, e o `chop=` que muda dá.
5. **A opção com o nome parecido.** `brilho=` não sugere o `bright=`, embora a referência dê esse exemplo.

## 3. As imagens que faltaram

O `tools/figuras.js` desenha o teclado, a pauta, a grade, o círculo das quintas, o piano roll, a onda e o volume de uma nota. Os capítulos pediram mais:

1. **A folha de conferência recortada**, do bloco de cima, com as partes numeradas (os capítulos 10 e 22 descrevem a folha em texto).
2. **O espectrograma**: o arranjo, cada instrumento na sua região, e o filtro que abre.
3. **O roll com a nota que se curva** (o `3b>3`): hoje ele desenha a nota reta.
4. **A grade que segue o `meter=` e o `beats=` da seção**: o 7/8 em 2+2+3, o 6/8 em dois grupos de três. Hoje, a grade conta os tempos pelo compasso da música.
5. **O volume de uma nota com o tamanho dela** (`dura=`), para mostrar o fim da nota (o `release=`, o pedal do piano, o `staccato`); e a onda e o volume da **bateria** e de um **`sfx`**.
6. **Uma régua com as notas entre as teclas**: o quarto de tom do maqam, os passos do pelog e do slendro.
7. **A pauta com as figuras**: a haste, a bandeirinha, a pausa, a armadura e o compasso. Hoje ela só desenha a cabeça da nota.
8. **A curva de uma opção ao longo da música** (o `cut=400>4000`, o balanço, o `dyn=pp>f`, o `duck=`), como as faixas da folha.
9. **As partes da tela da página**, desenhadas com rótulos, para o capítulo 25.

## 4. Miudezas

- A partitura (MusicXML) não escreve a cifra em cima da pauta (`<harmony>`).
- Na folha, o rótulo da faixa `cut` fica por cima da linha.
- O `--musescore-check` diz que "a lista está na referência": uma mensagem do Ferret que aponta um documento. O `midi=upright` é o piano de armário, e é fácil confundir com o baixo acústico.
- O comentário do topo do `cli/web.js` fala numa thread separada para o som, e a regra do projeto é calcular na própria página.
- O `RE_DEG` aceita `BII` (o `b` maiúsculo).

## 5. O que falta decidir

1. Por onde começar? **Recomendo** o item 1.2 (o `C/E` e dois acordes num compasso) e o 1.3 (o ponto e a tercina no passo): são os que mais aparecem nas músicas de verdade, e não mudam nada do que existe.
2. O `bVII` do tom menor (1.1) muda o som de músicas que existem: vale a troca?
3. As imagens: **recomendo** a folha recortada e o roll com a curva primeiro, porque o guia já fala deles.
