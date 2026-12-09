# O estúdio: você na interface, o Claude no código

**Situação:** estudo de 09/12/2026. As 8 decisões foram tomadas no mesmo dia: você aceitou todas as recomendações (seção 7). A etapa 4, a mesa, saiu na 0.4.0 (seção 8, com o "Como ficou" no fim). A etapa 5, a conversa, espera o "pode fazer".

**O pedido.** O Ferret deve funcionar como o Weasel. O Claude trabalha no código; uma pessoa ouve e corrige pela interface, e também pode mexer no código quando quiser. Do Weasel, você quer três coisas:

1. uma interface rica, como a do Illustrator;
2. trocar entre código, interface e as duas divididas;
3. temas na interface.

Por trás disso há uma ideia maior: um programa feito para pessoas e IA trabalharem juntas. E o Ferret como um **harness** do Claude. Harness é o conjunto de ferramentas, regras e conferências em volta do Claude. É ele que deixa o Claude trabalhar sozinho com segurança e devolver a decisão a você na hora certa.

## A ideia em uma frase

O arquivo `.ferret` é a mesa onde os dois trabalham:

- o Claude escreve pelo código e confere pela linha de comando;
- você ouve, aponta e corrige pela interface;
- cada gesto vira uma mudança pequena no código, e cada um vê na hora o que o outro fez.

## A regra que não muda

É a mesma do Weasel:

- **O arquivo continua sendo o código.** Cada gesto na interface vira uma mudança pequena no texto e um Ctrl+Z. Nada fica guardado fora do texto. Você abre o arquivo depois e lê, versiona no git e edita como sempre.
- **Mesmo arquivo, mesmo som.** O que a interface escreve, a linha de comando toca igual, byte a byte.
- **Para o que existe, nada muda.** Os comandos novos (seção 4) só valem onde forem escritos.

## 1. Programas parecidos: o que tirar de cada um

Nenhum programa faz o que o Ferret quer fazer: a IA escrever, a pessoa corrigir, os dois no mesmo arquivo de texto. Mas cada pedaço já existe em algum lugar.

**Código e música juntos**

| Programa | O que é | O que o Ferret tira dele |
|---|---|---|
| **Strudel** (e o TidalCycles, de onde veio) | música por código no navegador | enquanto toca, acende no código **a nota** que está soando, não só a linha |
| **LilyPond com o Frescobaldi** | a partitura escrita em texto; o editor mostra a partitura ao lado | é o mais parecido com o Ferret: clicar na partitura leva ao código, e **pôr o cursor no código acende a nota na partitura**. O Ferret já faz a primeira metade; falta a volta |
| **Sonic Pi** | código e som ao vivo, feito para ensinar | mensagens e guia para quem está começando (o Ferret já segue isso) |

**A interface rica: o "Illustrator" da música é o DAW** (o programa de gravar e montar música)

| Programa | O que é | O que o Ferret tira dele |
|---|---|---|
| **FL Studio** | patterns montados numa playlist, e uma grade de bateria | é o mesmo jeito do Ferret (`pattern`, `section`, `arrange`). Dele vêm a **grade da bateria** e a montagem das seções arrastando blocos |
| **Ableton Live** | duas vistas: a linha do tempo e uma grade de trechos que se disparam em qualquer ordem; o trecho escolhido abre embaixo, com o piano roll | o **editor embaixo** (o pattern escolhido abre no piano roll); a grade de trechos é o modelo para a música do jogo (etapa 7) |
| **Reaper** | DAW em que tudo é configurável e programável | os **temas** e as ações com atalho |
| **Renoise e os trackers** (Furnace, FamiTracker) | a música como uma tabela que rola para baixo, tudo pelo teclado | editar só com o teclado, que é parecido com escrever o código |

**Música por graus e acordes (o jeito do Ferret)**

| Programa | O que é | O que o Ferret tira dele |
|---|---|---|
| **Hookpad** (do Hooktheory) | melodia em graus e acordes em números romanos, com sugestão do próximo acorde | a **trilha de acordes**: clicar num compasso mostra os acordes comuns naquele tom (`i`, `iv`, `V`, `VI`…), e escolher um reescreve o `chords` |

**Feitos para quem faz jogo**

| Programa | O que é | O que o Ferret tira dele |
|---|---|---|
| **Bosca Ceoil** (a versão nova foi refeita em Godot) | um compositor simples, feito para quem faz jogo | a simplicidade: poucos instrumentos prontos, tudo à vista |
| **BeepBox** | música chiptune no navegador; a música inteira cabe no endereço da página | **compartilhar por link**: o código no endereço abre a música para quem recebe |
| **FMOD Studio e Wwise** | música que muda com o jogo: camadas, troca de trecho no compasso, toques curtos por cima | o vocabulário e a tela da música do jogo (etapa 7) |
| **sfxr e ChipTone** | efeitos com botões prontos (moeda, pulo, explosão) e um botão que sorteia uma variação | o `sfx`: começar de um tipo pronto e sortear variações pelo `seed=` |

**O que nenhum deles tem, e o Ferret quer ter:**

- os DAWs gravam o projeto num arquivo que a IA não lê nem escreve bem;
- os de código não têm uma interface rica;
- os geradores de música por IA (Suno, Udio) entregam um áudio pronto, que não se corrige por compasso.

## 2. A interface

### 2.1 Três vistas

Um seletor no canto de cima, como no Weasel: **Código · Dividido · Estúdio**.

- **Código:** só o código, com os botões de tocar e os avisos; a folha fecha, como o desenho fecha no Weasel.
- **Dividido:** o código de um lado e o estúdio do outro. Escolher algo no estúdio marca a linha no código, sem tirar o foco; pôr o cursor no código acende as notas daquela linha no estúdio.
- **Estúdio:** só a interface. O código existe, escondido. Um erro no código aparece na barra de baixo, com um botão para abrir a vista Código naquela linha.

### 2.2 A tela no modo Estúdio

```
┌ Arquivo  Editar  Tocar  Exibir  Ajuda      [Código|Dividido|Estúdio]   ▶ ■ ⟲   84 bpm · Dm · 4/4 ┐
├────────────────────────────────────────────────────────────────────┬─────────────────────┤
│ seções   │ intro │ a                  │ b                │ a ⟲loop  │ Propriedades        │
│ acordes  │ i  VI │ i   VI   III  VII  │ iv  i   V    V   │ …        │  (do que está       │
├──────────┼───────┴────────────────────┴──────────────────┴──────────┤   escolhido)        │
│ caixinha M S │   ▬ ▬▬  ▬   ▬▬ ▬                                    │                     │
│ harpa    M S │ ┄┄┄┄┄┄┄┄ (arp: um gerador, não notas soltas)       │ Instrumento         │
│ baixo    M S │ ▁▁ ▁▁ ▁▁ ▁▁                                         │  timbre e botões    │
│ bateria  M S │ x . . . x . x .                                     ├─────────────────────┤
├──────────────┴──────────────────────────────────────────────────────┤ Mixer               │
│ embaixo: o piano roll do pattern escolhido, ou a grade da bateria   │ Notas e pedidos     │
├─────────────────────────────────────────────────────────────────────┴─────────────────────┤
│ floresta.ferret › section a › tema › nota 5 (compasso 3)      −16,0 LUFS     sem avisos   │
└───────────────────────────────────────────────────────────────────────────────────────────┘
```

- **Em cima, o arranjo:**
  - as seções são blocos; arrastar muda a ordem no `arrange`, e uma marca diz onde o loop começa;
  - os acordes ficam um por compasso; clicar num deles mostra os acordes comuns no tom, como no Hookpad.
- **No meio, as faixas:** uma por instrumento, com mudo e solo. As notas de um `pattern` aparecem como notas. As de um gerador (`arp`, `chord hold`, `root`) aparecem como um bloco listrado, porque não são notas soltas no código.
- **Embaixo, o editor do que está escolhido:**
  - o **piano roll** do pattern: desenhar, arrastar, apagar e mudar a força de cada nota;
  - a **grade da bateria**, com os passos `x . X`;
  - num gerador, as opções dele (`arp up` ou `down`, a duração, a oitava, a faixa de força).
- **À direita:**
  - **Propriedades:** o que está escolhido, em campos que reescrevem o código;
  - **Instrumento:** o timbre e as opções dele em botões, com uma nota de teste ao mexer;
  - **Mixer:** o volume, o pan e a sala de cada instrumento, e a sala da música;
  - **Notas e pedidos:** a conversa com o Claude (seção 3).
- **A folha de conferência** continua, numa aba: é o que o Claude vê.
- **Embaixo de tudo, a barra de status:** onde você está no arquivo, o volume e os avisos.

### 2.3 Como o código fica quando a mudança vem da tela

- **Cada gesto troca só o pedaço que mudou.** Comentários, espaços e a ordem das outras linhas ficam como estão. Cada gesto é um Ctrl+Z.
- **Numa linha de pattern,** arrastar uma nota troca o grau naquela coluna. Alongar uma nota troca `.` por `-`. Os `|` dos compassos continuam no lugar.
- **O valor padrão apaga a opção,** como no Weasel: o volume de volta a 0 tira o `vol=`.
- **Nomes automáticos em inglês,** como no Weasel: `pattern1`, `section1`.
- **O que a tela não mexe direto** (as "regiões travadas" do Weasel):
  - **a nota de um gerador** não se arrasta. Dá para mudar as opções do gerador, ou **fixar em pattern**: o gerador vira um `pattern` escrito nota por nota, e aí cada nota se mexe;
  - **um pattern que toca em vários lugares** muda em todos. A tela avisa ("este pattern toca em 3 lugares") e oferece **só aqui**, que faz uma cópia (`tema` vira `tema2` naquele lugar).

### 2.4 Temas

Os mesmos do Weasel: **Claro, Escuro e Do sistema**, no menu Exibir › Tema, guardados no navegador.

- O `index.html` põe o tema antes de pintar, para a tela não piscar.
- O que é desenhado em canvas (o arranjo, as faixas, o piano roll) tem uma tabela de cores para cada tema.
- **A folha de conferência fica igual nos dois temas.** Ela é o que o Claude vê, e os testes conferem os pixels dela. As cores dos instrumentos também não mudam com o tema.

## 3. O Ferret como harness do Claude

**O que já existe:**

- os sentidos: `--check`, `--contact`, `--info`, `--at` e `--diff`;
- o som sempre igual, byte a byte;
- os testes;
- os planos e o "pode fazer".

O que falta é o **canal entre vocês dois**: você dizer ao Claude o que ouviu, e o Claude perguntar o que só o ouvido responde.

### 3.1 O mesmo arquivo, ao vivo

Como o `--dir` do Weasel: `npm run web -- --dir musicas/`.

- A página lê e grava os `.ferret` da pasta no disco.
- Quando o Claude muda um arquivo, a página recarrega e continua tocando de onde estava.
- Quando você muda pela página, o arquivo muda no disco, e o Claude vê a mudança.
- Se os dois mexeram ao mesmo tempo, a página avisa antes de recarregar, e o Ctrl+Z traz o seu texto de volta.

### 3.2 O que você mudou, em música

`ferret musica.ferret --diff HEAD` compara com a última versão gravada no git. A saída é a mesma do `--diff` de hoje: as notas por compasso e por linha, e o volume de cada instrumento.

O Claude grava as versões dele no git; as suas mudanças ficam por gravar. Assim, depois que você corrige pela interface, o Claude lê **em música** o que você fez, e não só em texto.

### 3.3 Você aponta: as notas na folha

Arrastar por alguns compassos e escrever um recado ("9 a 12: a harpa some") vira uma linha no arquivo:

```text
note 9..12 "a harpa some"
```

- **A nota não muda o som.** Ela aparece como um alfinete na folha e no arranjo.
- **`ferret musica.ferret --notes`** lista as notas que estão abertas. Cada uma vem com as linhas que tocam naqueles compassos, como no `--at`. É por ali que o Claude começa.
- **Quando o Claude resolve,** ele marca `done` e diz o que mudou. Você ouve e apaga a nota, ou reabre.

### 3.4 O Claude pergunta: os pedidos de escuta

É o caminho de volta. O Claude não ouve; quando uma decisão é de gosto, ele pergunta:

```text
ask 9..12 "a melodia aparece por cima da névoa?"
```

- Na página, o pedido vira um cartão. O ▶ toca só aqueles compassos, em volta, e os botões **sim** e **não** aceitam um recado.
- A resposta é escrita no arquivo (`ask 9..12 "…" answer="não, some no 11"`), e o Claude lê com `--notes`.
- **A regra da skill:** o Claude só pergunta o que nenhuma medida responde. Antes de perguntar, o `--check` e a folha já têm de estar limpos.

### 3.5 Escolher entre versões

O Claude escreve duas ou três versões de um trecho, e você escolhe de ouvido:

```text
pattern tema step=1/8 oct=5
  caixinha : 5 - 4 3 1 - - . | 6 - 5 4 3 - - .
pattern tema:b step=1/8 oct=5
  caixinha : 5 - 6 5 3 - - . | 4 - 3 2 1 - - .
choose tema a b
```

- Na página, botões **A** e **B** trocam a versão na hora. A memória das notas já faz a troca ser rápida, porque só aquele instrumento é calculado de novo.
- A escolha vira texto (`choose tema a b use=b`). A linha de comando toca a escolhida.
- O Claude explora, você decide; depois, as versões que perderam podem ser apagadas.

### 3.6 O que está aprovado: travas

`lock` numa linha, como no Weasel:

```text
pattern tema step=1/8 oct=5 lock
```

- **Na página,** a linha travada não se mexe pela interface.
- **No `--diff`,** uma mudança numa linha travada aparece em vermelho.
- **Na skill,** a regra é que o Claude não muda o que está travado sem perguntar.

Assim, o que você já aprovou de ouvido não some numa mudança do Claude.

### 3.7 Saída para máquina

`--json` no `--check`, no `--info`, no `--at`, no `--diff` e no `--notes`. O Claude (e qualquer script) lê os números sem adivinhar o texto. O texto em português continua sendo a saída normal, para você.

### 3.8 A skill `ferret`

Ela sai da antiga etapa 5 e vem para cá, porque é o manual do harness. Ela ensina:

- compor com os timbres aprovados;
- conferir antes de pedir escuta (`--check`, depois a folha);
- usar `note`, `ask`, `choose` e `lock`;
- ler `--diff HEAD` depois que você mexeu.

É a skill `weasel`, para a música.

### 3.9 Depois, talvez: um servidor MCP

O MCP é um jeito de dar ferramentas ao Claude sem a linha de comando. Um servidor MCP do Ferret serviria ao Claude no app ou na web. Por enquanto, a linha de comando e a skill bastam para o Claude Code; o MCP fica para quando fizer falta.

## 4. O que muda na linguagem

Nada que mude o som de um arquivo que já existe:

| Comando | Para quê | O som |
|---|---|---|
| `note 9..12 "…"` | você aponta um trecho para o Claude | não muda |
| `ask 9..12 "…"` (e `answer=`) | o Claude pede uma escuta | não muda |
| `pattern nome:b` e `choose nome a b use=b` | versões de um trecho, para escolher | toca a escolhida |
| `lock` em qualquer linha | o que está aprovado | não muda |

## 5. O que dá para trazer do Weasel

- **O `--dir` do servidor:** ler, gravar, observar a pasta e avisar a página (o `cli/web.js` dele já faz tudo isso).
- **Os temas:** o `js/ui-theme.js`, com o tema posto antes de pintar e uma tabela de cores para o canvas.
- **As três vistas, os menus e o jeito de cada gesto virar uma troca pequena no texto,** com o Ctrl+Z.
- **O `lock`,** com a mesma regra: só o editor lê.

## 6. As etapas

As antigas etapas 4 (o jogo) e 5 (a skill, o guia e a ponte) mudam de lugar:

| Etapa | O quê |
|---|---|
| **4. A mesa** | o `--dir` (ler, gravar e recarregar), as três vistas, os temas, os menus e os atalhos |
| **5. A conversa** | `note`, `ask`, `choose` e `lock`; `--notes`, `--diff HEAD` e `--json`; a skill `ferret` |
| **6. O estúdio** | o arranjo, os acordes, as faixas, o piano roll, a grade da bateria, o instrumento e o mixer, cada gesto virando código. É grande, e se divide em partes, como no Weasel |
| **7. O jogo** | a antiga etapa 4: trechos em OGG, a música do Godot e os efeitos, agora com a tela do estúdio |
| **8. O guia e a ponte** | o passo a passo para quem está começando, e o `audio` do filme do Weasel aceitando um `.ferret` |

**Por que a conversa vem antes do estúdio:** ela é pequena e já fecha o ciclo entre vocês dois. Você ouve na página, aponta, e o Claude corrige pelo código; mesmo sem o estúdio, a cooperação funciona. O estúdio é a parte grande, e chega depois, com o ciclo já testado.

**Antes do estúdio, um protótipo:** o piano roll reescrevendo uma linha de pattern. É a parte arriscada: manter os `|`, os espaços e os comentários a cada gesto.

## 7. Decisões (09/12/2026)

Você aceitou as oito recomendações:

1. **A ordem das etapas:** a da seção 6. Primeiro a mesa, depois a conversa, o estúdio, o jogo e, por último, o guia.
2. **O nome da vista sem código:** **Estúdio**.
3. **As notas e os pedidos** ficam no próprio `.ferret`: um arquivo só, que vai junto no git.
4. **A nota de um gerador** se mexe na tela depois de **fixar em pattern**.
5. **Um pattern que toca em vários lugares** muda em todos, com o aviso e o botão **só aqui**.
6. **Os temas:** Claro, Escuro e Do sistema, com a folha de conferência igual nos dois.
7. **Os nomes automáticos** em inglês: `pattern1`, `section1`.
8. **O servidor MCP** fica para depois.

## 8. A etapa 4 em detalhe: a mesa (09/12/2026)

O que entra. As escolhas pequenas que fiz sozinho estão marcadas com *, para você confirmar.

### 8.1 O mesmo arquivo, ao vivo (`--dir`)

`npm run web -- --dir musicas/` abre a página com os `.ferret` dessa pasta e das subpastas.

- **A lista de arquivos** fica no menu Arquivo e num seletor no alto, no lugar do seletor de exemplos. No modo pasta, os exemplos não abrem*: eles seriam gravados na pasta, como no Weasel.
- **Gravar:** meio segundo depois que você para de digitar*, o arquivo vai para o disco. A barra de baixo diz "gravado", ou "não gravei (o servidor parou?)".
- **Recarregar:** quando outro programa (o Claude) grava o arquivo aberto, a página lê de novo e calcula.
  - Se estava tocando, continua do mesmo ponto*. A memória das notas deixa isso rápido, porque só o que mudou é calculado de novo.
  - Se você também mexeu e a sua mudança ainda não foi gravada, a página pergunta qual versão fica, como no Weasel.
  - O texto recarregado entra no Ctrl+Z: um Ctrl+Z traz de volta o que estava antes.
- **Gravar, só do próprio computador:** o celular na rede ouve e vê, mas não grava, como no Weasel.
- **Sem `--dir`** (no GitHub Pages, ou abrindo o `index.html` direto), tudo fica como hoje, com o código guardado no navegador. O menu Arquivo ganha **Abrir** (um `.ferret` do computador) e **Salvar** (baixa o `.ferret`)*.

### 8.2 As três vistas

O seletor **Código · Dividido · Estúdio** fica no alto, à direita, e também no menu Exibir. A vista fica guardada neste navegador.

- **Código:** o código, os botões de tocar e os avisos, sem a folha.
- **Dividido:** a página de hoje, com uma coisa nova: **pôr o cursor numa linha acende as notas dela na folha.** É a metade que faltava do Frescobaldi; hoje, só o clique na nota leva ao código.
- **Estúdio:** sem o código. Até a etapa 6, o estúdio é a folha na tela inteira, com o mudo, o solo e os botões de tocar*. Um erro aparece na barra de baixo; clicar nele abre o Dividido na linha.

### 8.3 Os temas

Claro, Escuro e Do sistema, no menu Exibir › Tema, guardados no navegador.

- **O Escuro é o padrão***, porque é o jeito da página hoje. (No Weasel, o padrão é o Claro.)
- **A folha e as cores dos instrumentos não mudam com o tema** (decisão 6). No Claro, a folha continua escura, como uma tela dentro da página*.
- O tema entra antes de a página pintar, para a tela não piscar.

### 8.4 Menus, barra de baixo e atalhos

- **Os menus** são Arquivo, Editar, Tocar, Exibir e Ajuda, só com o que já funciona:
  - **Arquivo:** Novo, Abrir, Salvar, os exemplos (fora do modo pasta), Baixar WAV e Baixar loop;
  - **Editar:** Desfazer, Refazer e Ir para a linha;
  - **Tocar:** Tocar, Parar, Do começo e Só a parte que repete;
  - **Exibir:** as três vistas e o tema;
  - **Ajuda:** a linguagem em um minuto, a referência e os atalhos.
- **Os botões de cima de hoje** (exemplos, Referência e GitHub) vão para os menus*. Tocar e Parar continuam à vista.
- **A barra de baixo** mostra:
  - o arquivo e se ele está gravado;
  - o compasso em que o cursor está*;
  - o volume (LUFS);
  - os avisos.
- **Atalhos novos:**
  - Ctrl+S grava na hora (fora do modo pasta, baixa o arquivo);
  - Ctrl+O abre;
  - Ctrl+G vai para a linha*.

  Trocar de vista fica sem atalho por enquanto*, porque o Ctrl+1, 2 e 3 são do navegador (trocam de aba).

### 8.5 O que fica para depois

- vários arquivos abertos em abas;
- um atalho para trocar de vista;
- qualquer gesto na tela que escreva no código (é a etapa 6).

### 8.6 Como conferir

- **Sem protótipo:** o Weasel já faz tudo isso, e o código vem de lá, adaptado (`cli/web.js` e `js/ui-theme.js`).
- **Um teste do servidor** liga o `web.js` numa pasta temporária e confere:
  - ler a lista;
  - gravar um `.ferret`;
  - recusar outro tipo de arquivo e um caminho fora da pasta;
  - o aviso de mudança.
- **No navegador:**
  - o Claude muda o arquivo no disco, e a página recarrega tocando;
  - você muda pela página, e o disco muda;
  - os dois mudando ao mesmo tempo dão a pergunta;
  - as três vistas e os temas, também numa tela estreita.
- **O som não muda:** todas as referências continuam iguais.
- **O guia acompanha:** a referência ("Na página"), a ajuda da página e o README contam o modo pasta, as vistas, os temas e os atalhos.
- Sai na versão **0.4.0**.

### 8.7 Como ficou (0.4.0, 09/12/2026)

Entrou tudo das seções 8.1 a 8.4, com as seis escolhas marcadas com * do jeito que estavam.

**Os arquivos novos:**
- `js/pasta.js`: o modo pasta na página;
- `js/menu.js`: os menus, copiados do Weasel quase sem mudança;
- `js/theme.js`: o tema.

O `cli/web.js` ganhou o `--dir` e passou a exportar `start()`, para o teste ligar o servidor.

**Mais escolhas pequenas, feitas na hora (para você confirmar):**
- **No Estúdio, clicar numa nota toca do compasso dela.** Ali não há código para onde ir. Um erro ou um aviso clicado abre o Dividido na linha.
- **No Estúdio, numa tela estreita,** a folha vem antes dos botões e da ajuda.
- **Ao recarregar tocando,** a versão nova entra no ponto em que fica pronta; a velha continua tocando enquanto isso. Se o tempo mudou, ela entra no mesmo compasso. Na primeira tentativa, ela voltava para o ponto em que a mudança chegou, um pulo para trás do tamanho do cálculo (uns 2,7 s).
- **No modo pasta,** abrir um arquivo já calcula e mostra a folha, sem tocar. Fora dele, continua como antes: só com Ctrl+Enter.
- **O endereço leva o arquivo:** `http://localhost:5318/#temas/chefe.ferret` abre aquele arquivo. Assim, o Claude pode mandar um link direto.
- **Novo, fora da pasta,** põe uma música pequena: harpa e baixo em I V vi IV, sem nenhum aviso.
- **Um arquivo apagado da pasta enquanto está aberto:** a barra de baixo avisa, e o Ctrl+S grava ele de novo.
- **O Ctrl+Z:** trocar de exemplo, Abrir e Novo entram nele. Trocar de arquivo na pasta não entra, para um Ctrl+Z não levar o texto de um arquivo para outro.

**Problemas achados no caminho:**
- **O servidor entregava o `/.git/config`.** A conferência das pastas escondidas só olhava as de dentro, e não a primeira. O problema vinha da 0.1.0. Só o próprio computador alcançava, porque o servidor só atende nele; está corrigido, e o teste novo confere.
- **Um defeito do Chrome:** escolher o texto todo e trocar fazia o Ctrl+Y perder a primeira linha. A troca agora muda só o pedaço diferente, e o Ctrl+Z e o Ctrl+Y voltam certo.

**Como foi conferido:**
- **`test/web.js`, no `npm test`:** liga o servidor numa pasta temporária e confere:
  - a lista sem as pastas escondidas e sem o `node_modules`;
  - ler e gravar;
  - recusar outro tipo de arquivo, um caminho fora da pasta e uma pasta escondida;
  - o aviso de mudança e o de arquivo apagado.
- **No navegador:**
  - a edição na página chega ao disco em menos de um segundo;
  - a mudança no disco recarrega e continua tocando, também com o tempo trocado de 84 para 100;
  - o Ctrl+Z traz a versão de antes do recarregar;
  - as duas respostas da pergunta (fica a da pasta, ou fica a sua) gravam o que dizem;
  - Novo cria o arquivo na pasta;
  - o seletor troca de arquivo;
  - um arquivo criado ou apagado por fora aparece ou some da lista;
  - as três vistas e os dois temas funcionam, também numa tela de celular;
  - o console fica sem erro.
- **O som não mudou:** os 42 casos batem, e o `npm test` leva os mesmos 33 s.
- **A velocidade da página é a da 0.3.0:** o som em 1,5 s e a folha em 3,5 s, a frio. Numa aba de fundo, o navegador deixa a página até 8 vezes mais lenta. Isso é do navegador, e não do Ferret.

**O que mudou em relação ao plano:** o plano dizia que o celular na rede ouve e vê, mas não grava. O servidor do Ferret só atende o próprio computador, desde a 0.1.0, então o celular nem abre a página. A conferência de gravação continua lá, para o caso de isso mudar.

**O que não foi conferido:**
- **A página aberta direto do disco:** o navegador de teste abre um arquivo só como imagem parada, sem rodar nada. Ali, a página segue o mesmo caminho do GitHub Pages: sem pasta.
- **O Firefox**, como na etapa 3.

