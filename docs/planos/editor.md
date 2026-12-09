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

## O que o protótipo mediu

O protótipo (`.claude/prototipos/editor/medir.js`) mede cada parte do trabalho da página na floresta, em milissegundos. Ele roda no Node, na página e na thread que calcula. Antes de cada medida, um laço fixo de senos mede a máquina naquele momento.

| | laço fixo | notas | sala | volume final | volume de cada um | loop | análise | folha | total |
|---|---|---|---|---|---|---|---|---|---|
| Node | 220 | 490 | 420 | 120 | 380 | 920 | 170 | 220 | 2.600 |
| página, 1ª vez | 890 | 2.000 | 1.040 | 310 | 1.160 | 3.310 | 600 | 690 | 8.940 |
| página, depois | 530 a 950 | 670 a 1.080 | 560 | 140 | 430 a 560 | 1.300 a 1.540 | 180 a 220 | 310 | 3.700 a 4.550 |
| thread da página | 440 a 520 | 640 a 680 | 530 a 600 | 150 | 450 a 500 | 1.290 a 1.420 | 170 a 200 | 220 | 3.500 a 3.780 |

**O que isso diz:**

- **A memória não é a culpada.** As pausas do coletor de lixo são de 1 ms cada. A suspeita da etapa 1 cai.
- **A diferença é a máquina dando menos tempo de processador à página.** O laço fixo de senos, que não pede memória nenhuma, leva 220 ms no Node e de 440 a 950 ms na página: de 2 a 4 vezes mais. O resto acompanha. No Node, quando a máquina estava ocupada, a floresta também foi de 2,6 a 6,6 s.
- **A primeira vez é a pior** (8,9 s): o navegador ainda está preparando o código.
- **Então o caminho é fazer menos, e mostrar antes.** O primeiro som só precisa das notas, da sala e do volume final: uns 1,4 s na thread, em vez de 3,6. Com as notas guardadas, uma mudança pequena fica em uns 0,75 s. O loop (1,3 s), o volume de cada instrumento, a análise e a folha (juntos, uns 0,9 s) vêm depois, sem atrasar o som.

## Fora desta etapa

- **Arrastar notas na folha.** O código é a fonte da verdade, e uma nota que vem de um `arp` ou de um `chord hold` não tem como virar texto. A folha serve para ver e apontar; a mudança continua sendo no código.
- **Zoom na folha.** Numa música de 3 minutos, 1.800 pixels ficam apertados. Fica para quando fizer falta.
- **O Godot e o OGG** (etapa 4), o `--listen` e o `--compare`.

## O que ficou decidido

- **A folha da página é a mesma do `--contact`**, e não um desenho próprio: um desenho só, e os dois olham para a mesma coisa.
- **Mudo e solo valem só na página.** Servem para ouvir, como o botão de volume, e não mudam a música.

## Como ficou

Tudo o que estava em "O que entra" entrou, na versão 0.3.0.

**A velocidade, na floresta, medida na página:**

| | antes (0.2.0) | agora (0.3.0) |
|---|---|---|
| a primeira vez, até o som | 8,9 s (até tudo) | 1,4 a 1,7 s |
| uma mudança pequena, até o som | 3,5 a 4,5 s (até tudo) | 0,85 a 0,9 s |
| até a folha (mudança pequena) | não tinha | 2,2 a 2,5 s |
| calar um instrumento | não tinha | 1 s |

- **A memória das notas** (`js/render.js`) guarda o canal de cada instrumento, sem o volume e o pan. A chave é o que muda o som de uma nota: o timbre e suas opções (menos `vol=`, `pan=` e `reverb=`), o andamento, o `seed=`, o tamanho da música e as notas (posição, duração, altura, força). A linha não entra, então mudar um comentário não recalcula nada. O loop guarda os dele à parte. O que o último cálculo não usou é esquecido, para a memória não crescer.
- **O som sai igual, byte a byte.** Um teste novo no `npm test` calcula a floresta de `test/casos/diff/`, a versão de antes, e depois a de depois aproveitando a memória. Ele confere que a música, o loop e o volume de cada instrumento saem iguais aos calculados do zero, e que só a caixinha (que trocou uma nota) é calculada de novo: dos 14 canais guardados, 12 são usados de novo.
- **O trabalho da página em partes** (`js/job.js`): o som e os avisos da escrita; depois o loop; depois o volume de cada um, os avisos do som e a folha. Um erro numa parte de trás vira mensagem, sem perder o som que já tocou. A mesma `js/job.js` roda na thread e, quando a página abre direto do disco, na própria página.
- **Com algum instrumento calado,** cada cálculo novo faz duas misturas: a inteira, que dá o ganho final, e a sem os calados. Por isso o som demora uns 1,5 s em vez de 0,9 s enquanto houver mudo ou solo.

**O que mais mudou:**

- **A folha devolve onde ficou cada coisa** (`layout`: as margens, as faixas das notas e da bateria). Os pixels não mudam: o md5 de cada folha nos testes continua o mesmo.
- **Clicar numa nota seleciona só a nota** no código (a palavra na coluna dela). Num aviso, continua selecionando da coluna ao fim da linha.
- **Na tela estreita,** a coluna da direita passava da largura da tela (a ajuda empurrava). Isso vinha da etapa 1 e foi corrigido.
- **O `npm test`** foi de 25 para 33 s, por causa do teste da memória das notas.

**O que ficou aberto:**

- **A folha ainda é larga para a tela.** Em 1.000 pixels de largura, a letra da folha fica pequena, mas dá para ler. O zoom continua fora, até fazer falta.
- **A página ainda é mais lenta que o Node** quando a máquina dá menos tempo a ela. Agora isso pesa menos, porque o som chega antes e quase nada é recalculado.
- **O Firefox** continua sem conferência do md5.
