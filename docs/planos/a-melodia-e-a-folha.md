# A melodia que não pode sumir, e a folha que cresce: `role=lead` e o zoom

Dois pontos ficaram abertos em planos antigos e voltaram na conversa de 11/12/2026:

- **O aviso de briga não sabe qual instrumento é a melodia** ([ouvidos](ouvidos.md), §"o que ficou"). Ele trata todo instrumento do mesmo jeito: só avisa quando os outros passam 15 dB de alguém. A melodia precisa ficar na frente, e não só não sumir: 15 dB abaixo do resto, ela já perdeu a frente faz tempo. Mas baixar o número para todos encheria de avisos o tapete de fundo, que pode ficar atrás.
- **A folha de conferência não tem zoom** ([editor](editor.md), §"o que ficou"). Ela tem sempre 1.800 pontos de largura, seja a música de 8 compassos ou de 3 minutos.

São duas etapas independentes. Nenhuma muda o som; a primeira muda os avisos, só onde a opção nova é escrita.

## 1. O que o Ferret faz hoje

### O aviso de briga

O `F.analyze.masking` (`js/analyze.js`) olha cada compasso de cada instrumento: acha a oitava em que ele soa mais, soma os outros nessa oitava e, se a soma passar dele por mais de 15 dB (`MASK_DB`, no `js/check.js`) durante 2 compassos seguidos, avisa "o instrumento X some". Os 15 dB foram medidos na 0.46.0: com 15, as 311 músicas do repositório dão 0 avisos; com 12, dariam 32; com 10, 64. Não dá para baixar para todos sem encher de avisos o acompanhamento, que pode ficar atrás.

### A folha

O `js/sheet.js` desenha a música inteira em 1.800 pontos (`W = 1800`), e a página mostra a imagem esticada na largura da coluna (`#sheet { width: 100% }`). Quando o compasso fica estreito, o rótulo perde o acorde e aparece só de 2 em 2, de 4 em 4…

## 2. As medidas

### A melodia coberta, nos exemplos

Um protótipo adivinhou a melodia de cada exemplo (o instrumento mais agudo que toca uma nota por vez) e contou em quantos compassos os outros passam dela por 6, 9, 12 e 15 dB, na oitava em que ela soa mais. Depois, a mesma conta com os candidatos que o código dos exemplos sugere:

| exemplo | o instrumento | compassos | 6 dB | 9 dB | 12 dB | 15 dB |
|---|---|---|---|---|---|---|
| chiptune | ruido (o adivinhado) | 14 | 12 | 12 | 4 | 3 |
| chiptune | lead (a melodia, pelo nome) | 14 | 0 | 0 | 0 | 0 |
| ambiente | harpa | 12 | 4 | 4 | 4 | 2 |
| ambiente | sino | 12 | 0 | 0 | 0 | 0 |
| orquestra | celesta | 14 | 5 | 4 | 2 | 1 |
| orquestra | trompas | 14 | 3 | 2 | 2 | 1 |
| orquestra | flauta | 14 | 0 | 0 | 0 | 0 |
| trance | arpejo | 24 | 11 | 1 | 0 | 0 |
| trance | lead | 24 | 0 | 0 | 0 | 0 |
| lofi | melodia | 12 | 2 | 0 | 0 | 0 |
| house | lead | 24 | 1 | 0 | 0 | 0 |
| os outros 13 (o adivinhado) | | | 0 | 0 | 0 | 0 |

Três coisas saem daí:

- **Adivinhar não serve.** No chiptune, o "mais agudo" é o ruído da bateria, e a melodia (o `lead`) nunca some. Só quem compôs sabe qual é a melodia: ela precisa ser dita no código.
- **As melodias pelo nome (`lead`, `melodia`, `flauta`, `sino`) quase nunca somem**, nem com 6 dB. Os trechos cobertos são de instrumentos que talvez não sejam a melodia: a harpa do ambiente (4 compassos com 9 dB), a celesta e as trompas da orquestra (4 e 2). Se um deles for a melodia, o aviso com 9 dB acha esses trechos para o ouvido dizer se ela some mesmo.
- **O `role=lead` serve mais às músicas novas que aos exemplos:** é a conferência que o Claude não tem hoje quando escreve uma trilha e a melodia fica atrás de um tapete.

### A folha numa música longa

Com 1.800 pontos, o compasso tem 1.688 / (número de compassos) pontos de largura. O exemplo mais apertado, o `timbres` (28 compassos), tem 60 pontos por compasso. Uma trilha de jogo de 3 minutos a 120 bpm tem 90 compassos: 19 pontos por compasso. Ali, o rótulo do acorde some, os números aparecem de 4 em 4, e uma colcheia ocupa 2 pontos.

## 3. O que muda no Ferret

### Etapa 1: `role=lead`

- **A opção:** `inst sino bell role=lead` diz que o sino é a melodia. Vale também na seção (`sino : role=lead`), para a música em que a melodia passa de um instrumento a outro. Os outros valores ficam para depois (`role=pad`, o fundo que pode ficar atrás, se fizer falta).
- **O aviso:** para quem tem `role=lead`, o aviso de briga dispara com 9 dB, e não com 15, e já num compasso só (não em dois): "nos compassos 5 a 8, a melodia (sino) some: entre 700 e 1.400 Hz, o piano fica 11 dB acima dela. Mude a oitava de um deles ou baixe o vol= do piano uns 5 dB (vol=-9)". Os outros instrumentos seguem com os 15 dB de sempre.
- **Sem `role=lead`, nada muda:** nenhum aviso novo numa música que existe.
- **A folha:** a melodia ganha um contorno mais forte no piano roll e a palavra "melodia" na legenda, para achar de longe.
- **O `--check` sugere:** numa música sem `role=lead`, com um instrumento que parece a melodia, nada é sugerido (a medida mostrou que adivinhar erra). Mas a skill do Claude ganha a regra: ao escrever uma música, marque a melodia com `role=lead`.
- **O guia:** o capítulo 10 (a mistura, onde a melodia vai na frente), o 22 (os avisos) e a referência. Os exemplos com melodia ganham `role=lead`, no instrumento que você disser que é a melodia (a harpa ou o sino do ambiente? a celesta ou a flauta da orquestra?). Se for um dos que a medida achou coberto, o aviso novo aparece, e o conserto (ou a decisão de que está bom) passa pelo ouvido.

### Etapa 2: o zoom da folha

- **Na página:** os botões **−** e **+** (e Ctrl+roda do mouse em cima da folha) mudam a largura de cada compasso: o padrão cabe a música inteira, como hoje; mais zoom desenha a folha mais larga, com barra de rolagem. Enquanto toca, a folha rola para mostrar o compasso que está tocando. O zoom fica guardado na página (como o tamanho das divisórias), e não no código: é jeito de olhar, não música.
- **A largura mínima:** abaixo de uns 40 pontos por compasso (onde o acorde some do rótulo), o padrão passa a ser "40 por compasso", com rolagem, em vez de apertar. Isso só muda músicas com mais de 42 compassos.
- **Na linha de comando:** `--contact olhar.png --bars 9..16` desenha só aqueles compassos, na largura inteira. É o zoom do Claude: o `--at 9` dá o texto, e o `--bars` dá a imagem do trecho. A folha inteira continua igual.
- **O guia:** o capítulo 22 (a folha), o 25 (a página) e a referência; o atalho vai para o `js/atalhos.js`.

## 4. O que muda no jogo

Nada. O som não muda nas duas etapas.

## 5. Recomendações

1. **A etapa 1 primeiro.** Ela muda o que o Claude confere sem ouvir: a melodia é o que mais importa numa trilha, e hoje ela some antes de qualquer aviso.
2. **9 dB e um compasso para a melodia.** Nas melodias pelo nome, isso não dá aviso nenhum; nos candidatos cobertos (a harpa, a celesta), acha trechos de 2 a 4 compassos, que vão para o seu ouvido antes de fechar o número.
3. **Não adivinhar a melodia.** A medida mostrou o erro no chiptune, e nos outros a dúvida (a harpa ou o sino?) só quem compôs resolve; a opção escrita é a fonte da verdade.
4. **Na etapa 2, a folha da linha de comando não muda de largura** numa música de até 42 compassos: as referências dos testes continuam iguais. Só a página ganha o zoom, e a linha de comando ganha o `--bars`.

## 6. O que falta decidir

1. O nome da opção: `role=lead` (inglês, como os nomes da linguagem) ou outro?
2. A melodia que muda de instrumento: vale `role=lead` numa seção, ou só no `inst`?
3. Na etapa 2, a música longa (mais de 42 compassos) passa a ter a folha mais larga também no `--contact`, ou só na página?
4. Nos exemplos, qual instrumento é a melodia? O ambiente (a harpa ou o sino), a orquestra (a flauta ou a celesta) e os outros, para o `role=lead` ir no lugar certo.

## 7. Como ficou

### Etapa 1: `role=lead` (0.52.0)

As decisões do §6, pelas recomendações: o nome é `role=lead` (1), e ele vale no `inst` e numa seção (2).

- **A opção:** `inst sino bell role=lead`, ou `oboe : role=lead` numa linha da seção (a melodia daquela seção; nas seções sem `role=`, vale a do `inst`). Outro valor é erro: "o papel que o Ferret conhece é role=lead".
- **O aviso:** a melodia conta com 9 dB e um compasso. A frase muda: "no compasso 2, a melodia, harpa, perde a frente: entre 350 e 710 Hz, onde ela soa mais, cordas fica 9 dB acima dela…". O `vol=` sugerido conta a partir dos 9 dB.
- **A folha:** as notas da melodia ganham um contorno claro e vão por cima das outras; a legenda diz "(bell, a melodia)".
- **Os exemplos:** ganharam `role=lead` os seis em que a melodia tem nome: o `lead` do chiptune, do house e do trance, a `melodia` do lofi e o `solo` do rock e do vozes. Nenhum dá aviso. O som não mudou (o md5 dos WAV é o mesmo); só a folha mudou.
- **Ficou para você (a decisão 4):** o ambiente (a harpa ou o sino?) e a orquestra (a flauta ou a celesta?) continuam sem `role=lead`. Medido: com `role=lead` na harpa do ambiente, o sino cobre ela nos compassos 5 a 7 e no 12 (14 e 19 dB); com a celesta da orquestra, os violinos e as trompas cobrem ela nos compassos 1, 3 e 4 e no 10.
- **Os testes:** `test/casos/erros/a_melodia_perde.ferret` (o aviso) e `test/casos/melodia_por_secao.ferret` (a melodia que passa da flauta ao oboé).
- **O guia:** o capítulo 10 ganhou "A melodia na frente (role=lead)", com o exemplo da harpa; o 22, a regra dos 9 dB; a referência, a linha do `role=` e a melodia de uma seção; a skill e o README.

### Etapa 2: o zoom da folha (0.53.0)

A decisão 3, pela recomendação 4: a folha do `--contact` não muda de largura, nem na música longa. Ela fica para o `--bars`, e as referências dos testes ficaram iguais.

- **Na página:** os botões **−** e **+**, à direita das abas (só com a Folha à vista), e Ctrl+roda do mouse em cima da folha: 100%, 150%, 200%, 300%, 400%, 600% e 800%. Cada passo desenha a folha de novo, mais larga, sem calcular o som: a conta guarda a mistura (o `out.L` e o `out.R`) e a medida de cada um, e solta o canal de cada instrumento, como antes. O texto fica do mesmo tamanho. Com Ctrl+roda, o ponto debaixo do mouse fica parado. O zoom fica guardado no navegador.
- **A rolagem:** só a folha rola para o lado (um `.sheetScroll` em volta dela); as abas e os botões de mudo e solo ficam parados. Enquanto a música toca, a folha anda junto e deixa o compasso que toca à vista.
- **A música longa:** na página, o 100% dá pelo menos 40 pontos a cada compasso (mais de 42 compassos), com rolagem.
- **Na linha de comando:** `--contact trecho.png --bars 9..12` (ou `--bars 9`) desenha só aqueles compassos, na largura inteira: as notas, a bateria, as curvas, o espectrograma e o volume, cortados na janela. O cabeçalho diz "só os compassos 9 a 12". O `--bars` sem o `--contact`, ao contrário (`12..9`) ou depois do fim da música é erro, com o comando certo.
- **Os testes:** `uso-bars` e `uso-bars-ordem` em `test/comandos.txt`. A folha de sempre saiu igual, byte a byte (o md5 de cada exemplo).
- **O guia:** o capítulo 22 ganhou "Só uns compassos: `--bars`"; o 25 e a referência, o zoom; a ajuda da linha de comando, os atalhos (Ctrl+roda), a skill e o README.

### A melodia do ambiente e da orquestra (0.55.1)

Você escolheu: a harpa no ambiente e a flauta na orquestra (a decisão 4).

- **A orquestra:** a flauta ganhou `role=lead`, sem aviso nenhum. O som não mudou.
- **O ambiente: o som mudou.** Com `role=lead` na harpa, o sino cobria ela nos compassos 5 a 7 (14 dB) e no 12 (19 dB). A harpa subiu 7 dB (`vol=-5` para `vol=2`) e o sino desceu 4 (`vol=-6` para `vol=-10`), e os avisos sumiram.
- **O que não serviu:** abaixar só o sino não basta, porque a névoa também cobre a harpa. Mudar o `vol=` do sino só na seção `b` dá um salto na volta do loop. Subir a harpa uma oitava passa da faixa dela.
- **A harpa só toca na seção `b`:** na `a`, quem se ouve por cima da névoa continua sendo o sino, agora 4 dB mais baixo no `vol=`.
