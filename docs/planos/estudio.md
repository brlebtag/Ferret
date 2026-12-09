# O estúdio: você na interface, o Claude no código

**Situação:** estudo de 09/12/2026. As 8 decisões foram tomadas no mesmo dia: você aceitou todas as recomendações (seção 7). A etapa 4, a mesa, saiu na 0.4.0 (seção 8, com o "Como ficou" no fim). A etapa 5, a conversa, saiu na 0.5.0 (seção 9, com o "Como ficou" no fim).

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


## 9. A etapa 5 em detalhe: a conversa (09/12/2026)

O que entra. As escolhas pequenas que fiz sozinho estão marcadas com *, para você confirmar.

### 9.1 As linhas novas

Nenhuma delas muda o som, menos o `choose`, que escolhe a versão que toca.

- **O texto vai entre aspas:** `"a harpa some"`. Dentro das aspas, o `#` não começa comentário. Aspas dentro do texto não valem; use `'`*. Aspas abertas e não fechadas dão erro.
- **`note 9..12 "a harpa some"`:** você aponta um trecho (ou um compasso só: `note 9 "…"`).
  - Quando o Claude resolve, escreve o que fez: `note 9..12 "a harpa some" done="subi a harpa 3 dB"`.
  - Você ouve e apaga a linha, ou tira o `done=` para reabrir.
  - Uma nota além do fim da música dá aviso, e não erro*: o arrange pode ter encolhido.
- **`ask 9..12 "a melodia aparece por cima?"`:** o Claude pergunta. A resposta fica na linha: `answer="sim"` ou `answer="não, some no 11"`.
- **As versões:** `pattern tema:b` é a versão b do `pattern tema`, e `choose tema a b use=b` escolhe qual toca.
  - O `pattern tema` é a versão a*.
  - Sem `use=`, toca a primeira da lista*.
  - `play tema` toca a escolhida; `play tema:b` toca sempre a b*.
  - Uma versão fora de qualquer `choose` dá o aviso de sempre: não toca.
  - Por enquanto, só o `pattern` tem versões*; o `section` e o `chords` ficam para quando fizer falta.
- **`lock`:** uma palavra solta, no fim de qualquer linha. Na linha de um `pattern` ou de uma `section`, trava também as linhas recuadas dela*.

**Um cuidado que apareceu no desenho:** o sorteio da força (`vel=0.5..0.9`) usa o número da linha. Uma linha nova no meio do arquivo muda a força das notas de baixo. Por isso, a página põe as notas novas **no fim do arquivo***. Ao apagar uma nota que tem música depois dela, a página deixa a linha vazia no lugar*, para nada andar.

### 9.2 Na linha de comando

- **`--notes`:** o que está aberto, em três grupos:
  - **para o Claude:** as notas abertas e os pedidos já respondidos;
  - **esperando você:** as notas resolvidas e os pedidos sem resposta;
  - **as escolhas:** cada `choose`, com as versões e a que toca.

  Cada nota e cada pedido vêm com o volume de cada instrumento naqueles compassos e as linhas que tocam ali, como no `--at`.
- **`--diff HEAD`:** compara com a última versão gravada no git (também `HEAD~1` ou um commit). A saída é a do `--diff` de hoje.
- **O `--diff` avisa do que estava travado:** um bloco com `lock` que mudou ou sumiu aparece primeiro, com as linhas.
- **`--json`:** junto com o `--check`, o `--info`, o `--at`, o `--diff` e o `--notes`. Sai um objeto JSON só, com os números sem arredondar para o português (ponto, e não vírgula). Os avisos vão dentro dele, e não no texto de erro. O erro do código também vira JSON, com a linha e a coluna*.

### 9.3 Na página

- **A conversa:** uma lista nova na coluna da direita, acima de "A linguagem em um minuto"*. Ela mostra as notas, os pedidos e as escolhas do arquivo e muda enquanto você escreve, sem precisar tocar.
  - **+ Nota:** usa os compassos escolhidos na folha (arrastando), ou o compasso que está tocando, e pede o recado*. A linha nova vai para o fim do arquivo.
  - **Cada nota e cada pedido** têm o ▶, que repete aqueles compassos, e "ir à linha".
  - **A nota** tem "apagar" e, quando resolvida, "reabrir".
  - **O pedido** tem **sim** e **não…**. O "sim" grava na hora; o "não…" pede o recado*.
  - **A escolha** tem um botão por versão. Trocar calcula de novo e, se estava tocando, continua do mesmo ponto.
- **Na folha,** cada nota e cada pedido ganham uma faixa colorida em cima dos compassos*: amarela a nota aberta, azul o pedido, cinza o que já foi resolvido ou respondido.
- **O `lock`:** o número da linha travada ganha uma marca, e os botões que escreveriam nela ficam apagados*.
- Cada gesto vira uma mudança pequena no código e entra no Ctrl+Z. No modo pasta, vai para o disco, e o Claude vê.

### 9.4 A skill `ferret`

Ela fica em `.claude/skills/ferret/SKILL.md`, no git, e ensina:
- o ciclo: escrever, `--check`, ler a folha e só então pedir para ouvir;
- os timbres e as opções que soam bem;
- a conversa: começar pelo `--notes`, resolver com `done=`, perguntar com `ask` só o que nenhuma medida responde, oferecer versões com `choose`, não mexer no que tem `lock` sem perguntar, e ler o `--diff HEAD` depois que você mexeu;
- o `--json`, para os números.

**Para você decidir:** uma cópia curta em `~/.claude/skills/ferret`, como a do Weasel, deixa o Claude usar o Ferret de outro projeto (a trilha de um jogo). Ela muda a configuração do Claude no seu computador, então fica para o seu "pode".

### 9.5 Como conferir

- **Casos novos em `test/casos/`:**
  - um arquivo com `note`, `ask`, `choose` e `lock`, sem aviso;
  - os erros (aspas abertas, nota sem recado, versão que não existe, `use=` fora da lista);
  - os avisos (versão sem `choose`, nota além do fim).
- **O som não muda:** o mesmo arquivo, com as linhas da conversa trocadas por linhas vazias, dá o mesmo som amostra por amostra (um `--diff` em `test/comandos.txt`).
- **A linha de comando:** o `--notes`, o `--json` de cada comando e o aviso do `lock` no `--diff` entram em `test/comandos.txt`. O `--diff HEAD` ganha um teste com um repositório git temporário.
- **No navegador:** a conversa aparece enquanto se escreve; + Nota, ▶, sim e não, a troca de versão tocando, as faixas na folha, o `lock`, e o Ctrl+Z de cada gesto. No modo pasta, cada gesto chega ao disco.
- **As referências do som não mudam.**
- **O guia acompanha:** a referência, a ajuda da linha de comando, a ajuda da página, o README e o `CLAUDE.md`.
- Sai na versão **0.5.0**.

### 9.6 Como ficou (0.5.0, 09/12/2026)

Entrou tudo das seções 9.1 a 9.4, com as escolhas marcadas com * do jeito que estavam. A cópia da skill em `~/.claude/skills/ferret` veio depois, com o seu "pode" (veja "A cópia da skill", no fim).

**Onde ficou cada coisa:**
- `js/lang.js`: as aspas, o `note`, o `ask`, o `choose`, o `lock` e as versões do pattern. Ganhou também o `talk()`, que lê só a conversa de um texto (a página usa enquanto você escreve), e o `setOption()`, que troca uma opção numa linha sem mexer no resto (nem no comentário, nem no `lock`).
- `js/report.js`: o `--notes` e o `--json`. Cada relatório agora sai primeiro em números e depois vira texto; o texto do `--info`, do `--at` e do `--diff` ficou igual, letra por letra.
- `cli/ferret.js`: o `--notes`, o `--json` e o `--diff HEAD` (o git é chamado só ali).
- `js/app.js`: a lista "A conversa", as faixas na folha e a marca do `lock`.
- `.claude/skills/ferret/SKILL.md`: a skill.

**Mais escolhas pequenas, feitas na hora (para você confirmar):**
- **Na folha, o que está aberto fica por cima:** onde uma nota aberta e um pedido respondido se cruzam, a faixa é amarela. Na primeira tentativa, o cinza cobria a nota.
- **O ▶ de uma nota além do fim** não faz nada; uma nota que passa do fim toca até o último compasso.
- **O "não…" vazio** grava `answer="não"`; com recado, `answer="não, o recado"`.
- **+ Nota sem compasso escolhido e sem tocar** pergunta os compassos antes do recado.
- **Aspas dentro do recado** viram `'`, em vez de dar erro.
- **O `--diff HEAD`** só aceita `HEAD`, `HEAD~1`, `HEAD^` ou um commit em hexadecimal; um arquivo com esse nome ganha a preferência. Um arquivo que ainda não está em nenhum commit dá erro em português ("ele ainda não foi gravado num commit?").
- **O `--json`** arredonda os números em duas casas, e um número que não existe (o volume de um silêncio) vira `null`.
- **Não entrou um erro para dois patterns com o mesmo nome.** Faria sentido, mas mudaria músicas que hoje funcionam (a segunda vence, em silêncio).

**Como foi conferido:**
- **O `npm test` passa:** 60 conferências, 18 delas novas.
  - `test/casos/conversa.ferret`, com tudo da conversa e sem aviso;
  - sete casos de erro e aviso em `test/casos/erros/` (aspas abertas, nota sem recado, versão que não existe, `use=` fora da lista, `lock` como nome, versão sem `choose`, nota além do fim);
  - nove linhas novas em `test/comandos.txt`: o `--notes` (em texto e em JSON), o `--json` do `--info`, do `--at`, do `--diff`, do `--check` e de um erro, e o aviso do `lock` no `--diff`;
  - o `--diff HEAD` num repositório git temporário, que também confere o erro do arquivo fora do git.
- **O som não mudou:** as referências de antes batem, e o mesmo arquivo com as linhas da conversa trocadas por linhas vazias dá "o som: igual, amostra por amostra".
- **No navegador, no modo pasta:**
  - a lista aparece e muda enquanto se escreve, no Estúdio e no Dividido, nos dois temas;
  - **sim**, **não…** com recado, **reabrir**, **apagar** e **+ Nota** (com os compassos escolhidos na folha) chegam ao disco em menos de um segundo, e o Ctrl+Z desfaz;
  - trocar de versão tocando grava o `use=`, calcula de novo e continua do mesmo ponto;
  - uma mudança do Claude no disco (resolver e travar uma nota) aparece na lista, com os botões apagados e a marca no número da linha;
  - as faixas na folha têm as cores certas, compasso por compasso;
  - o console fica sem erro.
- **Fora do modo pasta** (o GitHub Pages), o + Nota e o Ctrl+Z também funcionam.

**Um custo que apareceu:** o `npm test` foi de 33 s para 55 s, porque cada comando novo calcula a música inteira. Três mudanças trouxeram para uns 42 s:
- o `--json` do `--info` e do `--at` passou da floresta (3 s cada) para um caso pequeno, que confere o mesmo formato;
- o teste do `--diff HEAD` compara com a saída já guardada de outro comando, em vez de calcular as duas músicas de novo;
- os comandos rodam quatro de cada vez, e o próximo começa quando um acaba (antes, cada grupo de quatro esperava o mais lento).

**E um conserto no caminho:** o `--diff` lia a versão de antes só depois de calcular o som da nova. Um arquivo fora do git, ou um nome errado, esperava o cálculo inteiro para dar o erro; agora o erro vem na hora.

**O que não foi conferido:** o Firefox e a página aberta direto do disco, como na etapa 4.

**A cópia da skill (09/12/2026).** Com o seu "pode", a skill ganhou uma cópia curta em `~/.claude/skills/ferret`, como a do Weasel. Ela deixa o Claude usar o Ferret de outro projeto, como a trilha de um jogo. A cópia não repete a skill do projeto: manda ler a skill completa e troca os caminhos. Ela também traz:
- o ciclo com os caminhos completos;
- o que vale no jogo: o `-o` na pasta dos sons, o `tema.wav` uma vez e o `tema_loop.wav` em loop, e o volume já medido;
- o "não mude o Ferret daqui, mas conte o que achou": as sugestões viram um plano novo nesta pasta, sem commit.

Cada comando dela foi rodado de uma pasta de jogo de mentira, com git: o `--check`, a folha, o `--diff HEAD`, o WAV com `-o` numa pasta nova, e a página com `--dir`.

**Um achado:** o `--contact -o olhar.png` ignora o `-o` sem avisar, e a folha sai com o nome do `.ferret`. O certo é `--contact olhar.png`. A cópia já ensina assim, mas o Ferret podia avisar. Isso virou o plano [O que a linha de comando ignora calada](opcoes-caladas.md), junto com outros quatro casos parecidos.

## 10. A etapa 6 em detalhe: o estúdio (09/12/2026)

Você deu o "pode fazer" para as etapas 6, 7 e 8 de uma vez, com commit e envio. Esta seção diz o que entra na 6. As escolhas que fiz sozinho estão marcadas com *, para você confirmar.

A etapa é grande, então sai em duas partes, cada uma com a sua versão:
- **0.6.0, o arranjo e a mesa:** a aba Estúdio, com as seções, os acordes e as faixas; e, à direita, as propriedades, o instrumento e o mixer;
- **0.6.1, o editor de notas:** o piano roll, a grade da bateria, o **fixar em pattern** e o **só aqui**.

### 10.1 Onde fica

- **A área de baixo ganha duas abas:** **Estúdio** e **Folha**. A Folha é a de hoje, sem mudança nenhuma. A aba escolhida fica guardada no navegador; na primeira vez, abre o Estúdio*.
- **Na vista Estúdio,** essa área ocupa a tela, como a folha ocupa hoje. No Dividido, ela fica embaixo do código.
- **O que se desenha usa as cores do tema.** As cores dos instrumentos são as da folha, nos dois temas.

### 10.2 A aba Estúdio (0.6.0)

De cima para baixo, alinhado pelos compassos:

- **A régua:** os números dos compassos. Clicar toca dali, e arrastar repete um trecho, como na folha.
- **O arranjo:** um bloco por seção, na ordem do `arrange`, da largura dos compassos dela.
  - Arrastar um bloco muda a ordem.
  - O ⟲ do bloco marca onde o loop começa (`loop=`).
  - O × tira o bloco do arrange.
  - O **+** no fim põe uma seção que já existe, ou uma **seção nova** (`section section1 bars=4`, no fim do arquivo).
  - Clicar num bloco escolhe a seção: as propriedades dela aparecem à direita.
- **Os acordes:** um por compasso, como estão escritos (`VI`, `Dm`). Clicar abre os acordes comuns no tom: os sete do tom e os emprestados mais usados (o `V` e o `V7` no tom menor; o `bVII` e o `iv` no maior)*. Escolher um troca aquele acorde na linha `chords`. Quando a lista toca em mais de uma seção, o quadro avisa que a troca vale em todas.
- **As faixas:** uma por instrumento, com a cor dele, o **M** e o **S**. As notas de um pattern aparecem cheias; as de um gerador (`arp`, `chord`, `root`), listradas, porque não são notas soltas no código. Clicar numa nota escolhe a linha que a escreveu; clicar no nome escolhe o instrumento.
- **Enquanto toca,** uma linha anda pelo estúdio, como na folha.

### 10.3 À direita (0.6.0)

Um quadro novo, **Propriedades**, acima de "A conversa". Ele mostra o que está escolhido:

- **Nada escolhido: a música.** O andamento, o tom, o compasso, a sala, o volume final e o `seed=`, com um botão que sorteia outro.
- **Um instrumento:** o timbre e cada opção dele, num controle deslizante com a faixa que soa bem, e o ▶ **nota de teste**, que toca uma nota só daquele instrumento.
- **Uma seção:** quantos compassos e qual lista de acordes.
- **Uma linha de gerador:** o tipo (`chord hold`, `chord 1/4`, `arp up 1/8`, `root 1/4`), a oitava, a força e o `gate=`.
- **Uma linha de pattern:** o `step=`, a oitava e a força (as notas, na 0.6.1).

E um quadro **Mixer**: o volume, o pan e a sala de cada instrumento, um embaixo do outro, e a sala da música.

### 10.4 Como o código muda

A regra é a do plano (seção 2.3), e a da conversa:
- **Cada gesto troca só o pedaço que mudou**, com o Ctrl+Z. Comentários, espaços e as outras linhas ficam como estão.
- **O valor padrão apaga a opção:** o volume de volta a 0 tira o `vol=`.
- **Linhas novas vão para o fim do arquivo,** para não mudar o número das outras (a força sorteada usa o número da linha).
- **Numa linha com `lock`,** os controles ficam apagados.
- **O som é calculado de novo** meio segundo depois do gesto*. Nos controles deslizantes, só ao soltar. Se estava tocando, continua do mesmo ponto.

### 10.5 O editor de notas (0.6.1)

Escolher uma linha de pattern (clicando numa nota dela, ou com o cursor nela no Dividido*) abre o editor, embaixo das faixas:

- **O piano roll**, para os timbres com nota. Uma coluna por passo, com os `|` dos compassos, e uma fileira por nota, com as do tom mais claras.
  - Clicar numa casa vazia põe uma nota.
  - Arrastar uma nota para cima ou para baixo muda a nota; arrastar a ponta direita muda a duração (os `-`).
  - O botão direito, ou o Delete, apaga a nota.
  - As notas novas são escritas em graus, com `#`, `'` e `,`. Numa linha escrita com nomes (`A4`), elas vêm com nome*.
  - **+ compasso** põe um compasso de pausas no fim da linha.
- **A grade da bateria**, para um pattern de bateria: uma fileira por linha do pattern. Clicar numa casa troca `.` → `x` → `X` → `.`.
- **Um pattern que toca em vários lugares** muda em todos. O editor avisa ("este pattern toca em 3 lugares"), e o **só aqui** faz uma cópia (`tema2`, no fim do arquivo) para a seção escolhida.
- **Fixar em pattern**, numa linha de gerador: as notas que ele toca na seção viram um pattern escrito nota por nota (`pattern1`, no fim do arquivo), e a linha do gerador vira `play pattern1`, no mesmo lugar. Um acorde vira uma linha por voz.

**Uma opção nova, para o "fixar" soar igual:** `gate=` no pattern. Hoje cada nota de um pattern soa o passo inteiro, e a de um gerador soa `gate=` do passo (o `arp` solta em 0.85). Com `gate=0.85` no pattern, as notas fixadas soam iguais às do gerador. Sem `gate=`, nada muda.

**O que o "fixar" não guarda:** a força sorteada. O gerador sorteia de novo a cada volta da seção; o pattern sorteia uma vez, com outro número de linha. Com uma força fixa (`vel=0.6`, ou nenhuma), o som fica igual, amostra por amostra.

### 10.6 Fora desta etapa

- **A força de cada nota no piano roll.** Hoje a força é da linha inteira (`vel=0.4..0.7`), ou o `X` da bateria; uma força por nota pede uma escrita nova. Fica para quando fizer falta.
- **Desenhar várias notas de uma vez, copiar e colar.**
- **Arrastar seções na linha do tempo da música do jogo** (é a etapa 7).

### 10.7 Como conferir

- **As trocas de texto num módulo só** (`js/edit.js`), sem página, com um teste novo (`test/edit.js`) no `npm test`. É o protótipo que o plano pedia (seção 6): o piano roll reescrevendo uma linha de pattern, com os `|`, os espaços e os comentários no lugar.
- **O "fixar" soa igual:** um caso com força fixa dá "o som: igual, amostra por amostra" no `--diff` (em `test/comandos.txt`).
- **O `gate=` no pattern** ganha um caso em `test/casos/`, e as referências de hoje não mudam.
- **No navegador:** cada gesto chega ao código (e ao disco, no modo pasta), o Ctrl+Z desfaz, o `lock` apaga os controles, e os dois temas funcionam.

### 10.8 Como ficou (0.6.0)

- **A área de baixo tem as abas Estúdio e Folha.** A Folha é a de antes. O Estúdio tem a régua, o arranjo, os acordes e uma faixa por instrumento, com o M e o S, e a linha que anda enquanto toca. A aba fica guardada; na primeira vez, abre o Estúdio.
- **À direita, Propriedades e Mixer,** acima de "A conversa", como no plano. O cursor no código também escolhe (a linha do instrumento mostra o instrumento, e assim por diante).
- **As trocas de texto ficaram num módulo sem página,** `js/edit.js`, com 57 conferências em `test/edit.js` (no `npm test`). Ele já tem o que a 0.6.1 usa: os passos de uma linha, pôr e apagar nota, a duração, os graus, o **fixar em pattern** e o **só aqui**.
- **O `gate=` no pattern** entrou (caso `test/casos/gate.ferret`), e as referências de antes não mudaram. O fixar de três geradores da `test/casos/diff/fixar_antes.ferret` dá "o som: igual, amostra por amostra" (`test/comandos.txt`, linha `fixar-igual`).
- **Conferido no navegador** (modo pasta): a troca de acorde chega ao disco; arrastar uma seção reescreve o `arrange`; o Ctrl+Z desfaz também com o foco fora do código (e o som acompanha); o valor padrão tira a opção (`decay=2` no pluck sumiu da linha); o `lock` apaga os controles e os botões do arranjo; a seção nova vai para o fim; os dois temas.
- **O que achei no caminho:**
  - No tema claro, as notas dos geradores ficam bem claras, porque as cores são as da folha (feitas para o fundo escuro). Se incomodar, as cores do estúdio podem escurecer no tema claro.
  - A seção nova fica vazia: ela toca 4 compassos de silêncio até ganhar uma linha. O `--check` não avisa de seção vazia; talvez devesse.

### 10.9 Como ficou (0.6.1)

- **O editor de notas** aparece embaixo das faixas quando uma linha de pattern está escolhida (pela nota, pelo cursor no código ou pelos botões das linhas do pattern, no alto do editor).
  - **O piano roll:** pôr (e ouvir) a nota, arrastar para mudar a nota, arrastar a ponta para mudar a duração, botão direito para apagar. A mais do plano: com a nota escolhida, o Delete apaga e as setas sobem e descem meio tom (Shift: uma oitava).
  - **A grade da bateria:** todas as linhas de bateria do pattern, uma fileira cada; o clique troca `.` → `x` → `X`.
  - **+ compasso** nas linhas mostradas.
- **Só aqui…** abre a lista dos lugares onde o pattern toca; a cópia (`batida2`) vai para o fim e só o `play` escolhido muda.
- **Fixar em pattern** fica nas propriedades da linha de gerador, com a explicação do que fica igual (tudo, menos a força sorteada) e já escolhe a linha nova, com o editor aberto.
- **As propriedades de uma linha de pattern** agora mostram a opção da própria linha quando ela escreve a sua (`vel=`, `gate=` no fim da linha), e mudam ali.
- **Conferido no navegador:** pôr, mover, alongar e apagar uma nota reescrevem só os passos certos; o Ctrl+Z desfaz os quatro; a grade da bateria troca o passo; o só aqui e o fixar dão o texto esperado.

### 10.10 As divisórias que você ajusta (09/12/2026; saiu na 0.8.1)

Você perguntou por que não dá para ajustar a divisão entre o texto e o visual, como no Weasel. Hoje a página só tem a divisória horizontal (a altura do Estúdio e da Folha, no Dividido). A largura do código e da coluna da direita é fixa (1,35 para 1), e na vista Estúdio a coluna da direita tem de 300 a 380 px.

A proposta:
- **uma divisória vertical** entre o código e a coluna da direita (Código e Dividido), que se arrasta;
- **outra** entre o estúdio e a coluna da direita, na vista Estúdio;
- **os tamanhos ficam guardados** no navegador, como a altura de hoje; dois cliques numa divisória voltam ao padrão;
- no celular (tela estreita), nada muda: as partes continuam uma embaixo da outra.

**Como ficou (0.8.1),** com o seu "pode fazer":
- As duas divisórias verticais entram na grade da página, como no Weasel: uma coluna de 6 px entre as partes, com a largura numa variável do CSS (`--codeW` e `--sideW`). Sem nada guardado, os tamanhos são os de antes (1,35 para 1, e de 300 a 380 px).
- A largura do código fica guardada em % da página, e a da coluna da direita do Estúdio, em px*. A coluna da direita nunca fica com menos de 320 px, e o estúdio com menos de 360 px, nem quando a janela encolhe depois.
- Dois cliques voltam ao padrão nas três divisórias, também na de altura, que já existia.
- No estúdio, a régua e as faixas se desenham de novo enquanto você arrasta.
- Conferido na página: as três vistas, os dois cliques e a tela de celular (375 px), onde as divisórias somem e nada passa da largura da tela.

## 11. A etapa 7 em detalhe: o jogo (09/12/2026)

A antiga etapa 4: a música que muda com o jogo, pronta para o Godot. As escolhas que fiz sozinho estão marcadas com *, para você confirmar. Sai em duas partes:
- **0.7.0, a música do jogo:** os trechos, as camadas, o OGG e o MP3, e a conferência no Godot;
- **0.7.1, os efeitos:** `sfx` com variações e o `stinger`. São sons novos, então dependem do seu ouvido.

### 11.1 O que medi antes (Godot 4.7.2, ffmpeg 9)

- **O ffmpeg grava o mesmo OGG e o mesmo MP3, byte a byte,** com as opções `bitexact`. O Godot aceita um `.import` curto, só com o andamento e os compassos, e completa o resto.
- **O WAV no Godot não tem andamento** (`bpm`): a troca no compasso só funciona com OGG ou MP3.
- **O Godot deixa a cauda do trecho anterior soar por cima do seguinte** (sem loop, a troca no fim não corta). Então cada trecho leva as notas dele com a cauda inteira, e os trechos em fila somam a música de antes.
- **O Godot começa o trecho seguinte um pouco antes do fim do compasso:** medi 640 amostras (13 ms) num trecho e 129 (3 ms) no outro, sempre iguais para o mesmo arquivo, com OGG e com MP3. É do Godot, não do arquivo. O `--godot-check --ouvir` mede isso em cada troca.
- **Sem janela** (`--headless`), o Godot toca no tempo de verdade, e um efeito de captura grava o que sai. Assim o Ferret compara o que o Godot tocou com o que ele calculou.

### 11.2 A música do jogo (0.7.0)

- **`-o godot/floresta.tres`** grava a música interativa do Godot (`AudioStreamInteractive`):
  - **um trecho para cada vez que uma seção aparece no arrange***: `intro`, `a`, `b`; uma seção repetida vira `a_2`. O nome do trecho é o da seção, então o jogo troca com `trecho("b")`;
  - cada trecho é um OGG (`floresta_a.ogg`) com o `.import` do andamento e dos compassos;
  - **em fila, na ordem do arrange:** cada trecho passa para o seguinte, e o último volta para o do `loop=`. Sem `loop=`, a música para no fim;
  - **quando o jogo pede outro trecho:** a troca é no próximo compasso. O trecho novo entra inteiro, e o velho some em um tempo*.
- **`layer`, as camadas:** `layer perigo : bumbo palma off`. Cada trecho vira um grupo de OGGs que tocam juntos (`AudioStreamSynchronized`), um por camada. O jogo liga e desliga cada camada aos poucos. O instrumento que não está em nenhuma camada vai para a camada `base`*. O `off` faz a camada começar calada. O `layer` não muda o som do WAV.
- **`ferret_musica.gd`,** gravado junto com o `.tres`, é o jeito fácil no jogo: num `AudioStreamPlayer`, `trecho("b")` e `camada("perigo", true, 1.0)`.
- **`-o musica.ogg` e `-o musica.mp3`:** a música inteira (e o `_loop`) em OGG ou MP3, pelo ffmpeg. Você pediu o MP3. O ffmpeg grava o MP3 com a informação do começo e do fim, e o Godot e o próprio ffmpeg tiram o silêncio que o MP3 põe. Mesmo assim, outros tocadores podem não tirar. Para o loop no jogo, o OGG é o mais seguro*.
- **O ffmpeg e o Godot:** `--ffmpeg caminho` (ou `FERRET_FFMPEG`; sem eles, o `ffmpeg` do sistema) e `--godot caminho` (ou `FERRET_GODOT`; o `WEASEL_GODOT` também vale*).
- **`--godot-check`:** o Godot abre o `.tres` e diz os trechos, o andamento, os compassos e a fila. Com **`--ouvir`**, o Godot toca a fila até voltar ao loop, e o Ferret compara com o que calculou: em quanto tempo cada trecho entrou e quanto o som difere.
- **Na página:** o estúdio mostra as camadas, e um clique numa camada cala ou solta todos os instrumentos dela, para ouvir como no jogo. O OGG, o MP3 e o `.tres` ficam na linha de comando, porque precisam do ffmpeg.

### 11.3 Os efeitos (0.7.1)

Fica para a segunda parte, com a sua escuta: `sfx coleta square pitch=880>1320 time=0.12 variations=5` (um som curto, com variações, num `AudioStreamRandomizer`) e o `stinger` (um toque curto por cima da música).

### 11.4 Como conferir

- **Sem o ffmpeg e sem o Godot** (no `npm test`): o texto do `.tres` e dos `.import`, e o md5 do som de cada trecho, contra uma referência; e a soma dos trechos, cada um no seu lugar, dá a música.
- **Com o ffmpeg:** os arquivos saem iguais em duas rodadas.
- **Com o Godot:** o `--godot-check --ouvir` na floresta, e a troca de camada no meio, no "Como ficou".

### 11.5 Como ficou (0.7.0)

- **`layer`** na linguagem, com erro claro: o instrumento que não existe, o que já está em outra camada, a camada repetida. A camada `base` junta o resto*.
- **`-o musica.tres`** grava a música do jogo: um OGG por trecho (ou por camada), os `.import`, o `.tres` e o `ferret_musica.gd`. O som de cada trecho começa no relógio da música inteira, então **os trechos somados dão a música**, amostra por amostra (diferença abaixo de 0,00001; o `test/jogo.js` confere).
- **O que o Godot fez de diferente do que eu esperava**, medido no 4.7.2 com o `--ouvir`:
  - na passagem automática, ele usa a regra de troca da tabela: com o "sumir em uma batida", a cauda do trecho que acabou era cortada. Cada par da fila ganhou uma regra própria, sem sumir, e aí a cauda toca até o fim;
  - quando a fila volta a um trecho cuja cauda ainda soa (o loop `a → b → a`), o Godot recomeça o tocador dele e corta a cauda. Ele também não passa de um trecho para ele mesmo. Por isso **a fila repete as seções do loop com cópias** (`a (2)`, `b (2)`), quantas forem precisas para cada cauda caber. As cópias usam o mesmo arquivo;
  - o Godot começa cada trecho de 2 a 13 ms antes do compasso (a conta do Godot, sempre igual para o mesmo arquivo). Não dá para corrigir daqui; o `--ouvir` mostra quanto.
- **Com isso, o Godot toca exatamente o que o Ferret gravou:** na floresta (5 trechos na fila) e no caso das camadas (loop de uma seção, `a → a (2) → a (3)`), a diferença ficou 136 dB abaixo do som, que é o limite da conta.
- **O `ferret_musica.gd`** foi conferido no Godot: `trecho("a")` com a música parada começa nela; tocando, troca no compasso; `camada("perigo", true, 0.5)` sobe a camada aos poucos (em volume, não em dB); um nome errado dá um erro que lista os nomes certos.
- **`-o musica.ogg` e `-o musica.mp3`** (com o `_loop`), pelo ffmpeg, na qualidade `-q:a 6` (OGG) e `-q:a 2` (MP3)*. Duas gravações dão os mesmos bytes.
- **`--godot-check`** num projeto temporário (o do jogo não é tocado), com `--ouvir` para tocar e comparar. O Godot vem de `--godot`, `FERRET_GODOT` ou `WEASEL_GODOT`*.
- **Na página,** o Mixer ganhou a linha "camadas do jogo": um clique cala ou solta a camada inteira (só para ouvir).
- **Testes:** `test/jogo.js` (a soma, a fila, o texto do `.tres` e dos `.import`, o md5 de cada trecho, e as duas gravações com o ffmpeg), os casos `camadas.ferret` e `erros/e_layer.ferret`, e cinco comandos novos em `test/comandos.txt` (sem ffmpeg, sem Godot, `--ouvir` sozinho, `--godot-check` fora do lugar).
- **Para ouvir:** nada mudou no som das músicas de antes. Vale ouvir no Godot a floresta trocando de trecho pelo `trecho()` (o velho some em uma batida), e o `camada()` subindo.

## 12. A etapa 7, segunda parte: os efeitos (0.7.1)

Os sons curtos do jogo, escritos no mesmo `.ferret`. As escolhas que fiz sozinho estão marcadas com *.

- **`sfx coleta square pitch=880>1320 time=0.12 variations=5`:** um efeito, como no sfxr.
  - **As ondas:** `square`, `saw`, `sine`, `triangle` e `noise`, que se somam com `+` (`noise+saw`).
  - **As opções:**
    - `pitch=` diz a altura em Hz ou numa nota (`A5`); com `>`, ela vai de um valor ao outro;
    - `time=` é a duração, e `attack=` a entrada;
    - `cut=` é o filtro, que também aceita `>`, e `res=` a ressonância dele;
    - `duty=` é a largura do `square`, e `vol=` o volume.
  - **As variações:** com `variations=5`, saem cinco versões, e `vary=0.1` diz o quanto cada uma muda (10% na altura, no filtro e metade disso na duração)*. A primeira é a escrita, sem sorteio*. O sorteio sai do `seed=`, como tudo.
  - **O volume:** o pico da versão mais alta fica em −3 dBFS*, e o `vol=` muda a partir daí.
- **`stinger achou : caixinha 1 3 5 8 step=1/16`:** um toque curto, no tom e no andamento da música, com os instrumentos dela.
  - Ele se escreve como uma linha de pattern. Com vários instrumentos, vira um bloco, como o `pattern`.
  - Ele sai no volume da música (o mesmo ganho)*, com a sala dela.
- **Só efeitos:** um arquivo pode ter só `sfx` e `stinger`, sem `arrange`.
  - A linha de comando grava só os efeitos.
  - A página mostra os efeitos no estúdio, e não tem música para tocar.
  - As conferências da música (`--contact`, `--at`, `--diff`, `--notes`) dizem que o arquivo só tem efeitos.
- **Os arquivos:**
  - `ferret sons.ferret` grava `sons_coleta_1.wav` … `sons_coleta_5.wav` (sem variações, só `sons_coleta.wav`) e `sons_achou.wav`, ao lado da música. Com `-o sons.ogg` ou `.mp3`, no mesmo formato.
  - Com `-o godot/sons.tres`, cada efeito com variações vira um `AudioStreamRandomizer` (`sons_coleta.tres`), que sorteia uma versão a cada vez, sem repetir a última. O efeito de uma versão só e o toque ficam num OGG.
  - O `.tres` da música guarda os toques, e o `ferret_musica.gd` ganha `toque("achou")`: o toque soa por cima da música.
- **Na página:** o estúdio ganha a linha "efeitos". Cada efeito é um bloco com ▶ e um botão para cada versão, e um clique no nome leva à linha.
- **Conferir:**
  - o md5 do som de cada efeito entra na referência do caso (`test/ref/*.json`), só nos casos com efeitos;
  - o `.tres` do randomizador fica junto dos testes do jogo.
- **Para ouvir:** é som novo, então depende do seu ouvido. Os exemplos são uma moeda, um pulo, uma queda, uma explosão e o toque de achar um item.

### 12.1 Como ficou (0.7.1)

- **O leitor** (`js/lang.js`) aceita `sfx` e `stinger`.
  - O stinger usa as mesmas notas do pattern, mas não precisa encher o compasso (sem os avisos de compasso).
  - Um arquivo só de efeitos não precisa de `arrange`.
  - Um efeito não pode ter o nome de uma seção, de outro efeito nem `loop`, porque os arquivos teriam o mesmo nome.
- **O som:** `F.synth.sfxSound` faz as ondas e o filtro, e o `js/efeitos.js` faz as versões, o volume e o toque.
  - O `square` e o `saw` usam o PolyBLEP, como os outros timbres, para não chiar.
  - O ruído troca de valor 16 vezes por volta da altura.
- **A linha de comando** grava os efeitos ao lado da música, no formato do `-o`.
  - Com `.tres`: um OGG por versão e o `AudioStreamRandomizer`. Na música, os toques entram em `metadata/toques`, e o `ferret_musica.gd` ganhou o `toque()`.
  - Conferido no Godot 4.7.2: o randomizador tem as 5 versões, o `toque("achou")` soa por cima, e um nome errado diz os toques que existem. O `--godot-check` lista os toques.
- **Na página:** a linha "efeitos" fica embaixo das faixas do estúdio.
  - O ▶ de um efeito com versões toca a versão seguinte a cada clique*. Não usei sorteio, porque o Ferret não tem `Math.random`; no jogo, quem sorteia é o Godot.
  - Num arquivo só de efeitos, a página diz "Só efeitos" e o estúdio mostra só essa linha.
- **O exemplo** `exemplos/efeitos.ferret` traz sete efeitos e um toque em bloco. O caso `test/casos/toque.ferret` junta música, toque e efeitos.
  - O md5 de cada efeito entra no `.json` da referência, e o texto do sorteio e dos toques entra no `test/ref/jogo/toque.tres`.
  - Há três casos de erro novos.
- **Para ouvir:** abra o exemplo dos efeitos na página e toque cada um no estúdio. Confira se a moeda, o pulo, o dano, a queda, o laser, a explosão e o passo soam como o nome, e se o toque `achou` cabe por cima da música.

## 13. A etapa 8: o guia e a ponte (0.8.0)

### 13.1 Como ficou

- **O guia passo a passo,** em `docs/guia/`: seis capítulos e um índice (`README.md`), da primeira música à música do jogo.
  - 1, a primeira música; 2, os acordes e os geradores; 3, a melodia e a bateria; 4, os timbres e a mistura; 5, a música do jogo (o loop, o Godot, as camadas e os efeitos); 6, conferir e conversar com o Claude.
  - Os 14 exemplos do guia tocam sem aviso nenhum, nem os do som: o `npm test` confere (o `tools/guia.js` já lia todos os `.md` da pasta).
  - A página ganhou "O guia, passo a passo" no menu Ajuda, e a ajuda da linha de comando aponta para ele.
- **A ponte com o Weasel,** do lado do Ferret: o `--json` de quem grava diz o tempo da música.
  - `wav.tempo`, `wav.meter`, `wav.bars`, `wav.barSec` e `wav.sections` (o nome, o primeiro compasso e o segundo em que cada seção começa).
  - A referência ganhou "Com o Weasel: a trilha de um filme": o caminho de hoje (gravar o WAV e pôr no `audio`) e o que o JSON dá.
- **Do lado do Weasel,** só um plano novo: `Weasel/docs/planos/trilha-do-ferret.md`. O `audio` aceitaria um `.ferret`, chamando o Ferret e guardando o WAV num cache pelo md5 do texto, e os planos poderiam ser cortados no compasso. Nada mudou no código, no guia nem nos testes do Weasel. O plano não entrou na lista do README de lá: isso fica para quando o trabalho começar, com o seu "pode fazer" no Weasel.
