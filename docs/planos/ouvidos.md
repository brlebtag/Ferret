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
