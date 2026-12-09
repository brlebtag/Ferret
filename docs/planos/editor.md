# O editor (etapa 3)

A etapa 3 do [plano de viabilidade](viabilidade.md). Você ouve, aponta um compasso, e a página leva direto àquele trecho, no som e no código. Hoje a página só toca a música inteira, do começo ao fim, e a folha de conferência só existe na linha de comando.

## O que entra

- **A folha de conferência na página.** É a mesma folha do `--contact`, com os mesmos pixels: o que você vê é o que o Claude vê. Ela fica embaixo do código, na largura da página. Enquanto a música toca, uma linha anda por ela.
- **Tocar a partir de um compasso.** Clicar num compasso da folha toca dali em diante. Arrastar por vários compassos repete esse trecho, em volta, até parar. O Ctrl+Enter toca de novo do mesmo ponto, ou repete o mesmo trecho, para ouvir a mudança logo depois de fazê-la.
- **A nota leva à linha.** Passar o mouse numa nota mostra o instrumento, a nota e a linha. Clicar nela põe o cursor na linha (e na coluna) que a escreveu, como os avisos já fazem.
- **Números de linha no editor.** Quando o Claude fala em "linha 30", ela fica fácil de achar. As linhas com aviso ganham uma marca, e, enquanto a música toca, acendem os números das linhas que estão soando naquele instante.
- **Mudo e solo para cada instrumento**, numa fileira com a cor de cada um, embaixo da folha.
  - Quando um instrumento cala, os outros não sobem de volume: o ganho final é o da música inteira, então eles soam como na música de verdade.
  - Só muda o que você ouve na página. O WAV baixado é sempre a música inteira, e nada é escrito no código.
  - O som de cada instrumento fica guardado, então calar um refaz só a mistura, a sala e o volume final, sem calcular as notas de novo.
- **A página mais rápida.**
  - **Cada instrumento guarda as notas já calculadas.** Mudar a melodia recalcula só a melodia; mudar `vol=`, `pan=` ou `reverb=` não recalcula nota nenhuma.
  - **O som chega primeiro.** A música toca assim que fica pronta; a folha, os avisos do som e o loop vêm logo depois, em segundo plano. (Na explicação, o loop ficava só para quando fosse pedido. Calculado logo depois, ele não atrasa o primeiro som, e o aviso de estalo na emenda continua aparecendo sozinho.)

## Como

- **O mesmo som, byte a byte.** O som de uma nota depende só dela (a altura, a força, a duração, o timbre) e da sua semente, que sai do `seed=`, do nome do instrumento e da posição. Então o canal de um instrumento que não mudou pode ser guardado e usado de novo: a conta é a mesma, na mesma ordem. Mudar uma linha de comentário não conta como mudança, porque a linha de cada nota não entra na conta do som. Um teste confere: calcular a versão nova aproveitando o que foi guardado da versão antiga dá o mesmo md5 que calcular do zero.
- **A folha é desenhada na thread que calcula**, a mesma `js/sheet.js` da linha de comando, e chega à página como pixels. A página guarda onde ficou cada coisa (os compassos, as faixas das notas) para saber o que foi clicado.
- **Mudo e solo** pedem à thread uma mistura nova com o mesmo ganho final, do mesmo jeito que o loop já é feito hoje. O Web Audio continua só tocando o resultado.
- **Os pedaços chegam em ordem:** primeiro o som e os avisos da escrita, depois a folha e os avisos do som, por fim o loop. Se o código muda no meio, o que sobrou da versão velha é descartado.

## Antes: um protótipo com medidas

A floresta leva 2,0 s na linha de comando: 0,53 s nas notas, 0,41 s na sala, 0,12 s no volume final e 0,88 s no loop. Na página leva de 3 a 10 s, e a página ainda calcula a análise do som para os avisos. Antes de mexer, o protótipo mede cada parte na página e no Node, para saber onde está a diferença. A suspeita da etapa 1 é a memória: uns 300 MB pedidos a cada cálculo (dois canais do tamanho da música para cada instrumento, e de novo para o loop). O resultado diz se guardar as notas basta, ou se também vale gastar menos memória.

## Fora desta etapa

- **Arrastar notas na folha.** O código é a fonte da verdade, e uma nota que vem de um `arp` ou de um `chord hold` não tem como virar texto. A folha serve para ver e apontar; a mudança continua sendo no código.
- **Zoom na folha.** Numa música de 3 minutos, 1.800 pixels ficam apertados. Fica para quando fizer falta.
- **O Godot e o OGG** (etapa 4), o `--listen` e o `--compare`.

## O que ficou decidido

- **A folha da página é a mesma do `--contact`**, e não um desenho próprio: um desenho só, e os dois olham para a mesma coisa.
- **Mudo e solo valem só na página.** Servem para ouvir, como o botão de volume, e não mudam a música.
