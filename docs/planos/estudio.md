# O estúdio: você na interface, o Claude no código

**Situação:** estudo de 09/12/2026, esperando as decisões da seção 7.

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

- **Código:** só o código, com a folha de conferência embaixo (a página de hoje).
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

## 6. Etapas sugeridas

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

## 7. O que falta decidir

1. **A ordem das etapas.** Recomendo a da seção 6: a mesa, a conversa, o estúdio, o jogo, o guia.
2. **O nome da vista sem código.** Recomendo **Estúdio**. A outra opção é **Design**, como no Weasel.
3. **Onde ficam as notas e os pedidos.** Recomendo no próprio `.ferret`: um arquivo só, que vai junto no git. A outra opção é um arquivo ao lado (`musica.notas`), que deixa o código mais limpo.
4. **A nota de um gerador na tela.** Recomendo **fixar em pattern** quando você quiser mexer nota por nota. A outra opção é deixar só as opções do gerador.
5. **Um pattern que toca em vários lugares.** Recomendo mudar em todos, com o aviso e o botão **só aqui**.
6. **Os temas.** Recomendo Claro, Escuro e Do sistema, como no Weasel, com a folha de conferência igual nos dois.
7. **Os nomes automáticos.** Recomendo em inglês (`pattern1`, `section1`), como no Weasel.
8. **O servidor MCP.** Recomendo deixar para depois.
