# Músicas longas, com menos memória

**Situação:** ideia de 10/12/2026, de uma pergunta do usuário: "o Ferret não tem limite de tamanho da música?". O usuário deu o "pode fazer" em 10/12/2026, com as recomendações ("é preciso corrigir isso porque está consumindo uma memória absurda"). A etapa 1 (a mistura e o volume sem cópias, o aviso e o erro da música longa, a memória no `--info`) saiu na 0.21.0: gravar caiu de 252 para 77 MB por minuto, com o som igual, byte a byte. A etapa 2 (as conferências em duas passadas, nas músicas longas) saiu na 0.22.0: conferir 10 minutos caiu de 2,3 GB para 0,7 GB, com os mesmos números. A etapa 3 (a página) saiu na 0.23.0: a página com 5 minutos caiu de 2,9 GB para 1,5 GB, e a de 10 minutos, de 3,9 GB para 1,3 GB. O plano está feito. Veja "Como ficou", no fim.

A linguagem não tem limite de tamanho. Uma seção aceita qualquer número de compassos, e o `arrange` repete as seções quantas vezes você quiser. O limite é a memória do computador, e hoje o Ferret gasta bem mais do que precisa.

Na trilha de jogo isso quase não pesa, porque o loop faz a música durar o que o jogo quiser. Mas uma abertura de 10 minutos, uma música de fundo longa ou a orquestra, com 15 instrumentos, chegam perto do limite. Na página, chegam antes.

## 1. O que acontece hoje

Medi em 10/12/2026, pela linha de comando (Node 26, numa máquina de 32 GB). Usei a floresta, com os 7 instrumentos dela, esticada no `arrange` (`arrange intro a b a b a b …`). O "pico" é a maior memória que a conta usou.

| o caminho | quem usa | pico por minuto de música | 5 minutos | 10 minutos |
|---|---|---|---|---|
| gravar o som | `-o` | 250 MB | 1,3 GB | 2,5 GB |
| conferir | `--check`, `--contact`, `--info`, `--at`, `--diff` | 300 MB | 1,5 GB | — |
| a página | ouvir e mudar | 450 MB | 2,3 GB | 4,5 GB |

A linha da página foi feita no Node, com a mesma conta que a página faz: a memória das notas, os canais e o loop. O navegador ainda soma o som que toca. Quanto o navegador aceita numa aba, eu não medi.

A memória cresce em linha reta com o tamanho da música, e também com o número de instrumentos. Pela conta, uma hora de orquestra (15 instrumentos) pediria uns 27 GB só para gravar.

### Para onde a memória vai

1. **Cada instrumento tem um canal:** a música inteira dele, em estéreo, com 23 MB por minuto. A conta calcula as notas de todos os instrumentos e só depois mistura. Então, com 7 instrumentos, são 7 canais guardados ao mesmo tempo.
   - Sem a memória das notas, cada canal ainda fica na lista dos canais, mesmo quando ninguém pediu os canais. Isso está no `renderMix`, em `js/render.js`, nas linhas `d = s` e `stems[name] = d`.
2. **A medida do volume guarda cópias da música inteira.** O LUFS (`loudness`, em `js/fx.js`) filtra a música inteira em números de 64 bits e guarda a soma de cada amostra. São umas 4 cópias da música, só para dar um número. O limitador (`limit`) guarda outras 3,5.
3. **A conferência e a página guardam os canais até o fim.** As medidas de cada instrumento usam o canal dele: o volume, quem some no espectro, quem pesa no limitador. Essas medidas pedem o ganho final, e o ganho final só se sabe no fim da mistura.
   - A página guarda ainda as notas, que é a memória que deixa a mudança tocar na hora. E guarda uma cópia de cada canal já com o volume.

### Quando não cabe

Um `bars=200000` escrito por engano dá 159 horas de música. O Ferret não avisa nada antes. Ele tenta fazer a conta e para assim:

```text
RangeError: Array buffer allocation failed
    at new Float32Array (<anonymous>)
    at renderMix (…\js\render.js:130:47)
```

A mensagem está em inglês, mostra o caminho do código e não diz o que fazer.

Há também um limite do próprio WAV: o cabeçalho guarda o tamanho em 4 GB, e isso dá 6 h 12 min de som. Pelo código (`dv.setUint32`, em `js/fx.js`), uma música mais longa sairia com o tamanho errado no cabeçalho, sem nenhum aviso. Não testei, porque a memória acaba antes.

## 2. O protótipo

Fiz duas mudanças numa cópia do `js/render.js` e da medida do volume, fora do projeto:

- **A mistura, um instrumento por vez:** as notas de um instrumento são calculadas logo antes de ele entrar na mistura. Quando ninguém pediu os canais, o canal dele vai embora logo depois.
- **A medida do volume sem as cópias:** o filtro passa amostra por amostra, e a soma só fica guardada a cada 100 ms, que é onde a medida olha.

As duas fazem a mesma conta, na mesma ordem. Por isso o resultado sai igual, byte a byte. Conferi pelo md5, nos 25 arquivos com música de `exemplos/` e de `test/casos/`:

- a música, o loop, os canais e o ganho do limitador;
- as medidas: o LUFS, o volume a cada instante e o volume de cada instrumento;
- o caminho da página: a memória das notas, o mudo e o loop, calculados duas vezes (a segunda vem da memória).

Com 5 minutos da floresta:

| o caminho | hoje | o protótipo |
|---|---|---|
| gravar o som | 1,3 GB (256 MB por minuto) | 0,4 GB (78 MB por minuto) |
| conferir | 1,5 GB (298 MB por minuto) | 1,2 GB (241 MB por minuto) |
| a página | 2,3 GB (452 MB por minuto) | 2,0 GB (395 MB por minuto) |

Com 10 minutos, gravar o som caiu de 2,5 GB para 0,7 GB. O tempo da conta não mudou (12,8 s antes, 12,6 s depois).

No gravar, quase toda a economia vem da mistura: ela sozinha leva de 256 para 98 MB por minuto. A medida do volume tira mais 20.

Agora, gravar o som não cresce mais com o número de instrumentos, porque só existe um canal de cada vez. A conferência e a página quase não mudaram, porque ainda guardam os canais para as medidas. Isso fica para a etapa 2.

## 3. O que muda no Ferret

As escolhas que fiz sozinho estão marcadas com *, para você confirmar.

### 3.1 A mistura, um instrumento por vez

É o protótipo, no `renderMix`. O loop, os trechos do jogo (`.tres`) e o `--stems` passam pelo mesmo `renderMix`, então ganham junto. O som não muda: o `npm test` passa sem o `test:update`, e essa é a prova.

### 3.2 O volume final sem cópias

- **A medida do volume:** é a do protótipo.
- **O limitador:** ele olha só 1,5 ms para cada lado. Então basta uma janela de umas 150 amostras, no lugar de 4 listas do tamanho da música. A soma continua sendo a mesma, na mesma ordem. O limitador não entrou no protótipo.

### 3.3 As conferências sem guardar os canais

As medidas de cada instrumento pedem o ganho final, e ele só se sabe no fim. Há dois caminhos:

- **(a) Duas passadas.** A primeira mistura a música e acha o ganho. A segunda calcula cada instrumento de novo, mede e joga o canal fora.
  - Os números saem iguais, byte a byte.
  - Custa tempo, porque as notas são calculadas duas vezes. Pela conta, o `--check` de 5 minutos da floresta iria de 16 s para uns 28 s.
  - Na página, a segunda passada vem da memória das notas, então quase não custa.
- **(b) Medir sem o ganho e corrigir no fim.** É uma passada só, mas as medidas mudam nas últimas casas. O som não muda.

**Recomendo (a), e só nas músicas longas*.** Abaixo de um tamanho (por exemplo, quando os canais somam menos de 1 GB), tudo fica como hoje. Acima dele, a conta faz as duas passadas. O resultado é o mesmo nos dois caminhos, e um teste confere isso, forçando as duas passadas em todos os casos.

### 3.4 A página

A memória das notas é o que faz a página tocar a mudança na hora: você muda uma linha, e só aquele instrumento é calculado de novo. Ela custa 23 MB por minuto, por instrumento, e continua.

Com 3.1 a 3.3, a página deixa de guardar a cópia de cada canal com o volume e os canais da mistura. Antes de mudar a página, meço no navegador:

- abro a floresta de 5, 10 e 20 minutos;
- vejo onde a aba trava, e quanto ela gasta antes e depois.

### 3.5 Um aviso antes, e um erro em português

- **A música muito longa ganha um aviso** no `--check` e na página. Ele aparece acima de 30 minutos*:

  ```text
  musica.ferret:32:1 aviso: a música tem 159 horas (200.008 compassos). Confira o bars= da seção intro e o arrange.
  ```

  Nenhuma trilha de jogo chega perto disso, e um `bars=` errado passa disso fácil. Nenhum exemplo de hoje passa de 2 minutos.
- **Acima de 6 h 12 min, é erro, antes da conta:** "o WAV só guarda até 6 h 12 min de som". Esse limite é o mesmo em qualquer máquina, então dá para testar.
- **Quando a memória acaba,** o Ferret pega o `RangeError` e diz o que fazer, na linha de comando e na página:

  ```text
  ferret: a música não coube na memória: são 2 h de som com 12 instrumentos, e a conta precisou de mais do que a máquina tem. Confira o bars= e o arrange, ou grave a música em trechos.
  ```

- **O `--info` ganha a memória da conta:** "a conta: 12,6 s, pico de memória 0,4 GB", e o mesmo no `--info --json`. Para fazer este plano, escrevi à parte três programinhas de medida; com essa linha, eles não seriam precisos. Ela vale só na linha de comando, porque o navegador não diz a memória de verdade.

## 4. O que muda no guia

- **`docs/guia/referencia.md`:** uma parte "Quanto cabe", com o limite do WAV, o aviso da música longa e a linha da memória no `--info`.
- **A ajuda da linha de comando:** a linha do `--info`.
- **O README:** uma frase sobre músicas longas, perto do loop.

## 5. O que fica de fora

- **Calcular a música em pedaços** (de 30 em 30 segundos) e gravar o WAV aos poucos. Gastaria quase nada de memória, mas mexe na conta inteira: as notas que passam de um pedaço para o outro, a sala, o eco, e o volume, que é medido só no fim. Manter o som igual, byte a byte, ficaria difícil. Com 3.1 e 3.2, uma hora de música cabe em uns 5 GB, e isso basta.
- **Guardar os canais em 16 bits:** muda o som.
- **Uma thread separada na página:** a página calcula nela mesma (é a regra do Ferret), e uma thread não diminui a memória.

## 6. As etapas

Cada etapa é uma versão. O número sai quando a etapa começar, porque a orquestra já usa as próximas versões.

1. **A mistura e o volume (3.1, 3.2 e 3.5).** O som fica igual: o `npm test` passa sem o `test:update`. O `--info` mostra a memória antes e depois.
2. **As conferências (3.3).**
3. **A página (3.4).** Primeiro a medida no navegador, depois a mudança.

## 7. Como conferir

- **O som:** as referências de `test/ref/` (o md5 de cada WAV) não mudam.
- **O aviso e o erro:** uma linha em `test/comandos.txt` com um `bars=` enorme. O aviso sai sem fazer a conta, e o erro do WAV também.
- **As duas passadas:** um teste roda as conferências de todos os casos pelos dois caminhos e compara os avisos e as medidas.
- **A memória:** o `--info` de uma música longa, antes e depois. A medida não entra nos testes, porque muda de máquina para máquina.

## 8. O que falta decidir

1. **As conferências:** duas passadas só nas músicas longas (recomendo), duas passadas sempre, ou medir sem o ganho, com as medidas mudando nas últimas casas?
2. **O aviso da música longa:** acima de 30 minutos?
3. **A página com música longa:** acima de um tamanho, calcular sem a memória das notas? Assim, cada mudança calcula tudo de novo, mais devagar. A outra saída é só avisar. Decido com você depois da medida no navegador.
4. **A memória no `--info`,** só na linha de comando: pode ser?

**Decidido em 10/12/2026:** as recomendações. Duas passadas só nas músicas longas, o aviso acima de 30 minutos e a memória só na linha de comando. A página (3) se decide depois da medida: ficou a recomendação, calcular sem a memória das notas acima de 1 GB (veja a 0.23.0).

## 9. Como ficou

### 0.21.0: a mistura e o volume sem cópias

- **A mistura (3.1):** as notas de cada instrumento são calculadas logo antes de ele entrar na mistura. Sem a memória das notas (a linha de comando), só um canal existe de cada vez. O canal com volume só fica guardado quando alguém pede os canais.
- **O volume final (3.2):** a medida do volume passa o filtro do ouvido amostra por amostra e guarda a soma só a cada 100 ms. O limitador anda com janelas de umas 600 amostras, no lugar de 4 listas do tamanho da música. A conta é a mesma, na mesma ordem.
- **O som não mudou:** o `npm test` passou sem o `test:update`. Antes e depois, o md5 de tudo (a música, o loop, os canais, o limitador e as medidas) saiu igual nos 30 exemplos e casos, também pelo caminho da página (a memória das notas e o mudo).
- **A memória,** na floresta de 5 minutos (7 instrumentos):

  | | antes | agora |
  |---|---|---|
  | gravar | 1.294 MB (252 por minuto) | 394 MB (77 por minuto) |
  | conferir | 1.530 MB (298) | 1.239 MB (242) |
  | a página | 2.320 MB (452) | 2.018 MB (393) |

  A floresta de 10 minutos grava com 728 MB (72 por minuto). O tempo não mudou: 12,2 s para gravar os 5 minutos. Conferir e a página ainda guardam o som de cada instrumento: são as etapas 2 e 3.
- **A música longa (3.5):** acima de 30 minutos, um aviso na linha do `arrange`, com a duração, os compassos e a seção que tem mais compassos. Acima de 6 h 12 min, é erro, antes de calcular as notas: o `bars=200000` dá o erro em 0,08 s. A conta sai do `arrange` e leva o andamento de cada seção (`tempo=120>60`). A memória que acaba no meio da conta vira a mensagem do plano, na linha de comando e na página.
- **O `--info`** diz `a conta: 14,5 s, pico de memória 1,2 GB` (no JSON, `calc`). O teste dos comandos esconde esses dois números, que mudam de máquina para máquina.
- **Os testes:** os casos `e_musica_longa` (o erro) e `a_musica_longa` (o aviso). Com a linha nova `# só a escrita`, o teste não calcula o som de 1 h 23 min. E dois comandos, `musica-longa-demais` e `musica-longa`.
- **O guia:** a parte "Quanto cabe" na referência (e "A partitura", que faltava no índice dela), o aviso na lista dos avisos, o `--info`, a ajuda, o README e a skill.

### 0.22.0: as conferências em duas passadas, nas músicas longas

- **Quando:** os canais de todos os instrumentos passariam de 1 GB (uns 6 minutos e meio com 7 instrumentos, ou 3 minutos com 15). Abaixo disso, tudo fica como antes.
- **Como:** a primeira passada mistura a música sem guardar os canais e acha o ganho final. Os canais viram um objeto que calcula cada um de novo quando alguém pede, e guarda só o último. A segunda passada pede cada um uma vez e mede o volume dele e onde ele soa (a análise, agora feita um instrumento por vez). O limitador apertado (o aviso de quem pesa ali) pede de novo, e o `--at` e o `--notes` também, uma vez para todos os trechos.
- **A medida do volume com um ganho** não faz mais a cópia do canal: o ganho entra na conta amostra a amostra, arredondado como na cópia (`Math.fround`). O volume de cada um sai igual, até a última casa.
- **A memória,** no `--check` com o `--info` (os avisos, a análise e os números), na floresta esticada:

  | | uma passada | duas passadas |
  |---|---|---|
  | 5 minutos | 1.188 MB, 27 s | 410 MB, 41 s |
  | 10 minutos | 2.289 MB, 55 s | 739 MB, 53 s |

  Os 5 minutos ficam com uma passada (os canais dão 830 MB). Nos 10 minutos, as duas passadas nem custaram tempo: guardar 1,6 GB de canais também custa.
- **O teste:** cada exemplo e cada caso passa pelos dois caminhos, e a música, os avisos, o `--info`, o `--at` de um compasso do meio, o `--notes` e a análise de cada instrumento têm que sair iguais. Os exemplos vão pelo caminho da linha de comando (as notas tocadas de novo); os casos, pela memória das notas (só a mistura de novo), que leva menos tempo. Os testes dos casos foram de 103 s para 173 s.
- **O guia:** "Quanto cabe" diz quando a conferência passa duas vezes.

### 0.23.0: a página

- **Sem a cópia de cada canal:** a página não guarda mais o canal de cada instrumento com o volume e o pan. Quando a folha precisa dele, ela mistura cada um de novo, da memória das notas (sem tocar as notas de novo), e mede o volume e onde ele soa numa volta só.
- **A música longa, sem a memória das notas** (o item 3 do que faltava decidir): quando a memória das notas passaria de 1 GB, a página calcula sem ela. A barra de baixo diz "música longa: cada mudança calcula tudo de novo, para caber na memória".
- **O som não mudou:** o caminho inteiro da página (o som, o ouvido sem o primeiro instrumento, o loop, os avisos, o volume de cada um e a folha, duas vezes seguidas) deu o mesmo md5 que na 0.21.0, nos 30 exemplos e casos.
- **A memória,** medida com o mesmo trabalho da página (o `js/job.js`), fora do navegador. Duas vezes Ctrl+Enter, a segunda com uma linha a mais:

  | | 0.21.0 | 0.23.0 |
  |---|---|---|
  | 2,5 minutos | 1.478 MB | 722 MB |
  | 5 minutos | 2.949 MB | 1.545 MB |
  | 10 minutos | 3.944 MB (uma vez só) | 1.317 MB, sem a memória das notas |

  Nos 10 minutos, o preço é o tempo: sem a memória das notas, a primeira conta leva 106 s e cada mudança, 86 s. Com ela, seriam 67 s e 24 s, mas com 2.851 MB.
- **A medida no navegador:** o navegador não diz a memória de verdade de uma aba (o `performance.memory` não conta o som guardado), então a memória foi medida com o mesmo código, no Node. No navegador do Claude, conferi que a página toca, desenha a folha e cala um instrumento (a orquestra), que a música de 159 horas para no erro antes de calcular, e que a floresta de 10 minutos mostra a nota da música longa: o som em 30 s e a folha em mais 17 s; depois de uma mudança, o som em 34 s (com os testes rodando ao lado). No navegador, a conta é mais rápida que no Node.

### 0.24.1: as duas passadas a partir de 512 MB

Você achou 1 GB muito. As conferências passam duas vezes quando os canais passariam de 512 MB (uns 3 minutos e 20 segundos com 7 instrumentos, ou um minuto e meio com 15), e não mais de 1 GB. Os números saem os mesmos (o `--info` inteiro, menos a linha da conta, deu igual).

| `--info`, floresta esticada | 0.24.0 | 0.24.1 |
|---|---|---|
| 2,5 minutos | 602 MB, 6,8 s | 604 MB, 6,4 s (uma passada: fica abaixo de 512 MB) |
| 5 minutos | 1,2 GB, 14,0 s | 409 MB, 21,9 s |

A página ficou com o limite dela, de 1 GB (`CACHE_BYTES`), porque ali o preço é o tempo de cada mudança. Medido com o mesmo trabalho da página, na floresta de 5 minutos, duas vezes Ctrl+Enter: com 1 GB, 1.594 MB, e cada mudança leva 8 s; com 512 MB, seriam 757 MB, e cada mudança levaria 21 s.


**Decidido em 10/12/2026:** a página fica em 1 GB. Cada mudança rápida (8 s na floresta de 5 minutos) vale mais que a memória que sobraria.
