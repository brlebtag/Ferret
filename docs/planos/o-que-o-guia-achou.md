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

## 6. As etapas

O usuário disse "pode fazer o plano" (11/12/2026). As etapas seguem a recomendação do §5. O `bVII` do tom menor muda o som de músicas que existem, e por isso fica para o fim, com uma pergunta antes.

1. **O ponto e a tercina em toda duração** (0.43.0): `step=1/8t`, `arp up 1/8t`, `chord 1/4.`.
2. **O baixo trocado e dois acordes num compasso** (0.44.0): `C/E`, `I/3`, e um jeito de escrever dois acordes num compasso.
3. **A escala e o baixo** (0.45.0): as escalas sem modo, o `follow=` que antecipa o acorde, a linha curta num pattern longo.
4. **Os avisos** (0.46.0): a briga, o grave que embola, o limitador, o balanço que salta na volta, a opção de nome parecido.
5. **As imagens** (0.47.0): as que o guia pediu, a começar pela folha recortada e pelo roll com a nota que se curva.
6. **As miudezas** (0.48.0): a cifra na partitura, o rótulo da folha, as mensagens.
7. **O `bVII` do tom menor**, só se o usuário disser que sim.

## 7. Etapa 1 (0.43.0): o ponto e a tercina em toda duração

- **Como ficou:** o `step=`, os geradores (`chord 1/4.`, `arp up 1/8t`, `root`, `walk`, `strum`, `euclid`) e o `swing.step=` aceitam a pontuada (`1/4.`, uma vez e meia) e a de tercina (`1/8t`, dois terços), como o `echo=` e o balanço já aceitavam. A conta multiplica antes de dividir, então `1/8t` dá exatamente o mesmo número que `1/12`, e a música sai igual byte a byte. A mensagem de erro de uma duração errada cita os dois.
- **O caso novo:** `test/casos/passo_pontuado.ferret` (o pattern em tercinas, o acorde a cada semínima pontuada, o arpejo em tercinas).
- **O guia:** a referência (o `step=` e o balanço), os capítulos 6 e 18 e a ajuda da página.
- Nada que existe muda: antes, o ponto e o `t` davam erro.

## 8. Etapa 2 (0.44.0): o baixo trocado e dois acordes num compasso

- **O baixo trocado:** `C/E`, ou em grau `I/3` (o grau do tom, de 1 a 7, com `b` ou `#`: `I/b7`). O `root` toca a nota de depois da barra; o `walk` começa nela e sobe pelas notas do acorde a partir dela (G/B: si, ré, sol); o grupo da orquestra põe ela no instrumento mais grave. O resto do acorde (o `chord`, o `arp`, o `strum`) fica como estava. A folha e o `--at` escrevem `G/B`, e o aviso da nota fora do acorde conta o baixo como do acorde.
- **Dois acordes num compasso:** `IV,V`, com a vírgula e sem espaço, divide o compasso em partes iguais (três acordes, três partes). Cada gerador troca de acorde no meio: o `chord` (o `hold` segura cada um na sua parte), o `root`, o `arp`, o `strum`, o ritmo escrito (`chord x . . x`), o grupo e o `walk` (que anda até o acorde seguinte em cada parte). O pattern com `follow=chord` também troca. A folha escreve `F,G`.
- **Por que a vírgula, e não `[C G]` ou `C.G`:** a palavra continua uma só (a lista conta um compasso por palavra, como sempre), e a vírgula não tem outro sentido nas listas.
- **Fixar em pattern:** o arpejo e os passos fixam as notas certas; o `chord hold` num compasso de dois acordes troca no meio, fora da grade dele, e a página pede para trocar por `chord 1/2` antes de fixar.
- **A mensagem** de um acorde errado cita os dois jeitos novos.
- **O caso novo:** `test/casos/baixo_trocado.ferret`; `test/edit.js` confere o fixar.
- **O guia:** a referência, o capítulo 16 (as duas seções reescritas, com um exemplo e uma imagem novos), as mensagens citadas nos capítulos 12 e 22, a ajuda da página e a skill.
- Nada que existe muda: antes, a barra e a vírgula davam erro.

## 9. Etapa 3 (0.45.0): as escalas, o baixo que antecipa e a linha curta

- **`mode=pentatonic` e `mode=blues`:** os dois seguem o `m` do tom, ao contrário dos outros modos: `key=Am mode=pentatonic` é a pentatônica menor (A C D E G), e `key=C` a maior. A pentatônica tem cinco graus (o 6 é o 1 de cima, como no slendro). O blues guarda os sete graus de sempre (no maior, com o 7 meio tom abaixo) e conta as notas de blue (a terça, a quinta e a sétima meio tom abaixo; o `4#` do menor) como do tom: o aviso da nota fora do tom não fala delas. Nos dois, os acordes em grau e o `follow=chord` contam na escala maior ou menor de sempre: o `iv` de lá menor continua o Dm.
- **`ahead=`** (no pattern ou na linha, com `follow=chord`): a nota que cai nesse tanto antes do compasso já conta do acorde seguinte; no último compasso da seção, do primeiro acorde da seção seguinte (ou da do loop). Sem `follow=chord`, ele avisa que não muda nada.
- **A linha curta:** ficou como era (ela toca uma vez e espera o pattern voltar; trocar mudaria o som de músicas que existem), e agora o Ferret avisa quando a linha dura a metade do pattern ou menos. Para calar: completar com `.`. Nos exemplos e casos, só um exemplo da referência caía no aviso, e era mesmo sem querer (o bumbo parava na metade): ele ganhou os dois compassos que faltavam.
- **O caso novo:** `test/casos/escalas_blues.ferret`. O caso de erro `e_modo` usava justamente `mode=blues` como modo que não existe: agora usa `mode=gospel`.
- **O guia:** a referência (o `mode=`, o `ahead=`, as linhas de tamanhos diferentes), o capítulo 13 (a tabela dos modos e um exemplo do blues), o capítulo 17 (o aviso e uma seção do `ahead=` com um exemplo), a ajuda da página e a skill.
- Nada que existe muda no som: os nomes novos davam erro, e o aviso não mexe nas notas.

## 10. Etapa 4 (0.46.0): os avisos

- **A briga (o "some"):** medi, em todos os exemplos, casos e exemplos do guia (311 músicas), quantos dariam o aviso com outro limite. Com os 15 dB de hoje, nenhum; com 12 dB, 32; com 10 dB, 64. Entre os de 12 dB estão o baixo do trance, o piano do jazz, o órgão do blues e as vozes: músicas que o usuário já ouviu e aprovou. **O limite ficou em 15 dB.** O que mudou foi o conserto: o aviso diz quanto baixar quem cobre e o `vol=` que fica (uns 3 dB além do que passa dos 15: "baixe o vol= de cordas uns 7 dB (vol=-3)"), e não só "baixe o vol=". Com a força (`dyn=`), continua pedindo a força.
- **O grave que embola** (aviso novo, da escrita): duas notas juntas lá embaixo, perto demais, pelos limites de sempre dos arranjadores: as segundas abaixo do mi 3, a terça menor abaixo do dó 3, a terça maior abaixo do si bemol 2. Conta o acorde de um instrumento (as notas que começam juntas) e dois instrumentos que se cruzam por uma semicolcheia ou mais; a nota curta (`pizz`, `staccato`, `mute`) não conta. Um aviso por par de instrumentos. Nos 311, só o exemplo do capítulo 10 que mostra o grave embolado de propósito dá o aviso, e ele ganhou a marca de aviso.
- **O limitador:** o aviso diz quanto baixar o `vol=` de quem pesa e o valor que fica ("uns 6 dB (vol=-6)"). O volume de partida dos timbres de acorde não mudou: mudaria o som de todas as músicas, e o caso dos quatro instrumentos segurando acordes não voltou a aparecer nos exemplos.
- **O balanço que troca de tempo no loop** (`@1/16` emendando em `@1/8`): **não ganhou aviso.** O valor não salta na emenda (o aviso de salto já existe para isso); o que muda é o ritmo do balanço, como em qualquer troca de seção. O `chop=` avisa porque o recorte muda de lugar no meio de uma batida.
- **A opção de nome parecido:** o aviso pergunta "Era bright=?". Vale a palavra em português (`brilho=`, `sala=`, `oitava=`, `volume=`, `ataque=`…; o `brilho=` vira o `bright=`, o `cut=` ou o `tone=`, o que o timbre tiver) e a letra trocada (`relase=`).
- **Os casos novos:** `test/casos/erros/a_embola.ferret`, `a_opcao_parecida.ferret` e `a_linha_curta.ferret` (o aviso da etapa 3, que ainda não tinha caso).
- **O guia:** a referência (a lista dos avisos), os capítulos 10 e 22 (os avisos citados com o texto novo), e a skill.
- Nenhum som muda.

## 11. Etapa 5 (0.47.0): as imagens

O `tools/figuras.js` ganhou dois tipos de figura e quatro mudanças nas que existiam. Cada uma foi conferida no navegador.

- **A folha de conferência recortada** (`<!-- figura: folha partes="notas,espectro" numeros=sim -->`): a folha do bloco de cima, só com as partes pedidas (o cabeçalho, as seções, as notas, a bateria, as curvas, o espectrograma, o volume, a legenda, os avisos), em PNG dentro do SVG. Com `numeros=sim`, cada parte ganha um número na margem. A folha desenha o texto em dobro, então a figura vai pela metade (a média de cada 2×2): a letra fica legível, e o arquivo, uns quatro vezes menor (a folha inteira do capítulo 10 tem 196 KB). Com ela vieram três imagens: a folha do capítulo 10 com as oito partes numeradas, na ordem da lista do texto (os itens 3.1 e 3.2 do plano); o filtro que abre no capítulo 9, com a faixa do `cut=` e o espectrograma (os itens 3.2 e 3.8); e a legenda com os dois avisos do sino, no capítulo 22.
- **O roll com a nota que se curva** (3.3): o caminho vira uma rampa no tempo do `bend=`, com a nota de saída clarinha embaixo. A imagem nova está no capítulo 17.
- **A grade com o compasso da seção** (3.4): com `meter=` ou `beats=`, ela conta pelos grupos (no 7/8 em 2+2+3, `1 2 1 2 1 2 3`) e escurece o começo de cada grupo. A imagem do 7/8 do capítulo 13 mudou; as outras grades ficaram iguais, byte a byte.
- **O volume com o tamanho da nota** (3.5): `dura=2` faz a nota acabar em 2 segundos, com um tracejado ali, e a saída aparece (o capítulo 9, onde o texto dizia que a saída "não aparece no desenho"). A bateria também vale (a figura das batidas, no capítulo 9). **O `sfx` ficou de fora:** ele não é um instrumento, e a figura toca uma nota de um `inst`.
- **A nota entre as teclas** (3.6): no teclado, uma nota com centésimos (`F4+50`) vai num losango acima, entre as duas teclas. A imagem é a do rast em ré, no capítulo 13. O pelog e o slendro não ganharam imagem: quase todas as notas deles caem entre as teclas, e o desenho ficaria só de losangos.
- **A pauta com as figuras** (3.7): com o valor em cada nota (`C4/4`, `D4/8`, `E4/2.`), a pausa (`r/4`), a barra (`|`), o compasso (`compasso=3/4`) e a armadura (`armadura=1#`), ela desenha a cabeça cheia ou vazia, a haste, a bandeirinha, o ponto e a pausa. Duas imagens novas no capítulo 11: as figuras, e o ponto e a pausa em sol maior.
- **As partes da tela** (3.9): `<!-- figura: pagina -->` desenha as cinco partes da página, como o capítulo 25 descreve (a barra do alto, o código, a coluna da direita, as abas do Estúdio e da Folha, a barra de baixo).
- O som não muda; mudaram só o guia (dez imagens novas, uma refeita) e o `tools/figuras.js`.

## 12. Etapa 6 (0.48.0): as miudezas

- **A cifra na partitura:** o MusicXML ganhou o `<harmony>`. O acorde de cada compasso vai pelo nome, em cima da primeira pauta que tem notas, quando muda; o `IV,V` escreve os dois, cada um na sua metade, e o `G/B` leva o baixo. O tipo vai com o texto do próprio nome (`m7`, `maj7`), como o MuseScore escreve. A parte que vai sozinha para o `--musescore-check` fica sem a cifra: ela não toca, e assim o som guardado das partes (`caso.musescore/`) continua valendo.
- **O rótulo do `cut` na folha** ganhou o fundo da faixa, como já tinha em cima da onda: ele não fica mais por cima da linha. As imagens do guia que mostram a folha foram refeitas.
- **O `--musescore-check`** não manda mais "para a referência": a mensagem diz os nomes do `midi=` e lembra que o `upright` é o piano de armário, e o baixo acústico é o `contrabass`.
- **O comentário do `cli/web.js`** não fala mais da thread: o som é calculado na própria página, com ou sem o servidor.
- **O `BII`** não vale mais como grau: o bemol do grau é o `b` minúsculo. Antes, o `BII` virava o `bII` sem aviso; agora dá o erro do acorde.
- O som não muda.

## 13. Etapa 7 (0.49.0): o `bVII` do tom menor

O usuário disse "pode fazer" (11/12/2026), depois de saber que nenhuma música do repositório muda.

- **O `b` e o `#` do grau contam da escala maior do mesmo tom**, como na teoria. Em lá menor, `i bVII bVI V bII` dá `Am G F E Bb` (antes, `Am F# E E A#`). No dó dórico, o `bVII` é o Bb e o `bIII`, o Eb (antes, o A e o D). O baixo trocado segue a mesma regra: em lá menor, `i/b7` tem o G embaixo.
- **O nome segue o sinal:** o grau com `b` leva o nome com bemol, e o com `#`, o com sustenido. O `bII` de lá menor é o Bb, e não o A#; o `bVII` de dó é o Bb.
- **Sem o `b` e o `#`, nada muda:** o grau é o da escala do tom (em lá menor, o `VII` é o G).
- **O som muda** só onde um tom que não é o maior usa `bIII`, `bVI`, `bVII` ou um grau com `#`. No repositório, nenhuma música faz isso: o único grau com bemol num tom menor é o `bII` de `test/casos/acordes.ferret` (em ré menor), que dá o mesmo acorde, com o mesmo nome (Eb). Músicas de fora (as dos jogos) com esses graus num tom menor mudam de som.
- O caso novo é `test/casos/emprestados_menor.ferret`. O capítulo 16 e a referência explicam a regra nova.
- **Achado, fora desta etapa:** numa linha `chords`, o `#` depois de um espaço começa um comentário. `chords c : I #iv° V` toca só o `I` e não avisa. Assim, o `#iv` da referência não se escreve. Fica para um plano.
