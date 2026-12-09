# Os ouvidos (etapa 2)

A etapa 2 do [plano de viabilidade](viabilidade.md): ferramentas que viram o som em texto e imagem, para o Claude conferir uma música sem ouvir, e para você apontar um problema pelo número do compasso.

## O que entra

| Comando | O que responde |
|---|---|
| `--contact` | **A folha de conferência**, um PNG: seções, compassos e acordes; as notas de cada instrumento (piano roll); a bateria; o espectrograma; a curva de volume; a legenda com o volume e a faixa de frequência de cada instrumento; e os avisos. É a folha do protótipo, sem dependência. |
| `--info` | Em texto: duração, seções (compassos, acordes, volume), o loop, e para cada instrumento quantas notas, da mais grave à mais aguda, o volume sozinho e onde ele soa (em Hz). |
| `--at 9` ou `--at 0:42` | Um compasso, ou um instante: a seção, o acorde, as linhas do arquivo que tocam ali (com as notas) e quem soa mais forte. É assim que "o compasso 9 está estranho" vira uma linha do código. |
| `--diff antes.ferret` | O que mudou de uma versão para outra: as notas (por compasso e por instrumento, com a linha), o volume de cada instrumento, e os compassos em que o som ficou mais forte ou mais fraco. |

**Dois avisos novos no `--check`** (e na página, que mostra os mesmos avisos):

- **Instrumentos que brigam:** num trecho, outros instrumentos cobrem a faixa de frequência em que um instrumento soa, e ele some. O aviso diz os compassos, a faixa e o que fazer (mudar a oitava, baixar o outro). É a faixa "confusa" do vídeo, pega antes de alguém ouvir.
- **Nota fora do tom e do acorde, num tempo forte:** uma nota longa, no começo do compasso (ou no meio, em 4/4), que não é do tom nem do acorde daquele compasso. Quase sempre é erro de digitação (`7#` no lugar de `7`). Nota de passagem curta, ou fora do tempo forte, não conta.

## Como

- **O desenho sem dependência.** A folha é desenhada pixel por pixel em JavaScript puro (`js/raster.js`), com uma fonte de pixels própria (letras de 5×7, com acentos, desenhadas em dobro). A linha de comando grava o PNG com o `zlib` do próprio Node. Os mesmos arquivos de `js/` servem à página quando ela ganhar a folha (etapa 3).
- **Mesmo arquivo, mesma folha.** O teste confere o md5 dos pixels (e não do PNG, que depende da versão do `zlib`).
- **As medidas da briga:** para cada compasso, a energia de cada instrumento em faixas de uma oitava (de 63 Hz a 8 kHz), medida no canal dele antes da sala. Um instrumento com nota (não a bateria) briga quando, na faixa em que ele é mais forte, os outros somados passam dele por muitos dB, por dois compassos ou mais. Os números do corte saem de medir a floresta (que você aprovou, e não pode dar aviso) e um caso feito para brigar.
- **O `--at` e o `--diff` contam linhas:** cada nota já guarda a linha que a escreveu; as notas de um pattern passam a guardar também a linha do `play` que o tocou.

## Fora desta etapa

- O `--listen` (o que de fato soa: acordes e andamento tirados do som) e o `--compare` com uma música de referência: são grandes, e ficam para quando as ferramentas desta etapa mostrarem que fazem falta.
- A folha na página, o piano roll ao lado do código, mudo e solo: etapa 3.

## O que falta decidir

Nada que impeça começar. Os números do aviso de briga serão escolhidos medindo, e o "como ficou" vai contar quais ficaram.

## Como ficou

Tudo o que estava em "O que entra" entrou, na versão 0.2.0.

- **A folha sem dependência.** `js/font.js` tem a fonte de pixels (letras de 5×7 desenhadas à mão, com os acentos montados), `js/raster.js` o quadro de pixels (retângulos, linhas, texto), `js/sheet.js` o desenho, e `cli/png.js` grava o PNG com o `zlib` do Node. A folha da floresta sai em 0,5 s, igual à do protótipo, e com duas coisas novas: um traço vermelho embaixo dos compassos com aviso e os avisos por extenso no pé. A legenda ganhou a faixa em que cada instrumento soa.
- **`--info`, `--at` e `--diff`** em `js/report.js`. O `--at` mostra o texto de cada linha que toca no compasso (e, num pattern, a linha do `play`), as notas e o volume de cada instrumento ali. O `--diff` compara cada instrumento **sem o ganho final**: como a música é levada à meta, subir a névoa 6 dB fazia todos os outros "caírem" 1,7 dB; agora ele diz "nevoa: +6,0 dB nele", que é o que mudou no código.
- **Os dois avisos novos.** A nota fora do tom e do acorde fica no leitor (não precisa do som). A briga fica no `--check`: a análise mede cada instrumento em quadros de 4096 amostras (com 2048, o pico do baixo caía em 23 Hz por falta de resolução no grave), e custa 0,1 a 0,2 s na floresta.

**Os números do aviso de briga.** Medindo os 9 casos, o pior foi a harpa da floresta, 13 dB abaixo dos outros num compasso (ela é o acompanhamento, baixinha de propósito), e o caso `opcoes`, 15 dB num compasso. O corte ficou em **mais de 15 dB, por dois compassos seguidos**. O caso feito para brigar (um sino a −14 sob um pad a +4 na mesma oitava) dá 17 a 21 dB nos quatro compassos. O trecho segue mesmo quando a oitava mais forte do instrumento muda de um compasso para o outro, e o aviso diz a faixa inteira ("entre 350 e 1.400 Hz").

**O que mais mudou:**

- **A sensível no tom menor leva sustenido:** em ré menor, o dó sustenido agora se chama C#, e não Db (no `--at`, nos avisos e nos `.notas.txt` dos testes). O som não muda.
- **Os testes ficaram mais rígidos,** e isso já achou um problema: o caso `bateria` fazia o limitador apertar 3,6 dB por causa da palma, e ninguém via, porque os testes só conferiam os avisos da escrita. Agora os exemplos e os casos não podem dar nem os avisos do som; a palma desceu 6 dB. Os testes conferem também o md5 dos pixels de cada folha e rodam 10 comandos reais da linha de comando (`test/comandos.txt`). O `npm test` foi de 14 para 25 s.
- **A referência** ganhou a seção "Conferir sem ouvir", com a folha da floresta (`npm run docs` gera de novo), e o `npm test` confere que toda opção da ajuda da linha de comando está nela. O `CLAUDE.md` diz como conferir uma música antes de pedir para ouvir.
- **A página** mostra os avisos novos (os mesmos do `--check`), sem mudar mais nada.

**O que ficou aberto:**

- O aviso de briga olha só a energia por oitava. Ele não sabe qual instrumento é a melodia, então um acompanhamento baixo de propósito pode, um dia, dar aviso. Se acontecer, a saída é marcar o papel do instrumento (uma opção como `role=lead`), que fica para quando fizer falta.
- A nota fora do tom e do acorde não tem como ser calada quando é de propósito. Com as regras estreitas (longa, tempo forte, fora dos dois), não apareceu em nenhum caso; se aparecer, o mesmo caminho.
