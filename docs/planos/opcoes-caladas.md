# O que a linha de comando ignora calada

**Situação:** ideia de 09/12/2026, achada ao conferir a cópia da skill em `~/.claude/skills/ferret`. Feito na 0.5.1, no mesmo dia (veja "Como ficou", no fim).

A linha de comando aceita algumas combinações que não fazem o que parecem, e não diz nada. Para o Claude, isso é pior que um erro. Ele lê "deu certo" e segue achando que o arquivo está onde pediu. Foi assim que a primeira versão da cópia da skill ensinou `--contact -o olhar.png`: o comando rodou sem erro, e a folha não saiu com esse nome.

## O que acontece hoje

Medido na 0.5.0, com `test/casos/compasso.ferret`:

| o comando | o que parece | o que faz |
|---|---|---|
| `ferret m.ferret --contact -o olhar.png` | a folha em `olhar.png` | grava `m.png`. O `-o` é ignorado calado, e o mesmo vale com `--check`, `--info`, `--at`, `--diff` e `--notes` |
| `ferret a.ferret b.ferret --check` | confere os dois | confere só o `b.ferret`; o `a.ferret` some calado |
| `ferret m.ferret -o olhar.png` | a folha | grava um **WAV** com o nome `olhar.png` (e o loop em `olhar.png_loop.wav`) |
| `ferret m.ferret -o trilha` | `trilha.wav` | grava `trilha`, sem extensão, e o loop em `trilha_loop.wav` |
| `ferret m.ferret --contact folha` | `folha.png` | lê `folha` como a música: "não consegui ler folha: o arquivo não existe". O erro aponta o lugar errado |
| `ferret m.ferret --at 2 --at 3` | os dois compassos | só o 3 |

## O que muda no Ferret

Só a linha de comando (`cli/ferret.js`). A página e o som não mudam. As escolhas que fiz sozinho estão marcadas com *, para você confirmar.

**1. O `-o` numa conferência ganha um aviso*,** e o comando continua (a saída é 0):

```text
ferret: o -o vale só para o WAV, e a conferência não grava WAV. Para a folha, use --contact olhar.png
```

É aviso, e não erro, porque a conferência saiu certa; só o nome não é o que se pediu. Com `--json`, o aviso vai para a saída de erro*, para o JSON continuar inteiro.

**2. Dois arquivos dão erro** (saída 2):

```text
ferret: um arquivo por vez: recebi a.ferret e b.ferret. Para conferir os dois, rode um comando para cada
```

Aqui é erro, porque o pedido não foi feito: um dos arquivos nem foi lido.

**3. Um `-o` que não termina em `.wav` dá erro** (saída 2), com o nome certo na mensagem*:

```text
ferret: -o olhar.png: o -o grava o WAV, então o nome termina em .wav (olhar.wav). Para a folha, use --contact olhar.png
ferret: -o trilha: o nome do WAV termina em .wav: use -o trilha.wav
```

Hoje ninguém usa um `-o` sem `.wav`: nem os testes, nem as ferramentas, nem o guia.

**4. O erro do `--contact folha` diz o que houve*.** O nome que vem depois do `--contact` só vale com `.png`; sem ele, a palavra vira a música. Quando esse arquivo não existe e veio logo depois do `--contact`, o erro ganha uma linha:

```text
ferret: não consegui ler folha: o arquivo não existe
  (o nome da folha termina em .png: --contact folha.png)
```

**5. Uma opção repetida ganha um aviso*:** "o --at aparece duas vezes; vale o último (--at 3)". Vale para o `--at`, o `--diff`, o `-o` e o `--contact` com nome. Aceitar vários `--at` de uma vez (`--at 9 --at 12`) seria útil, mas é outra ideia: fica para quando fizer falta.

## O que muda no guia

- **A referência**, na seção "A linha de comando": uma frase sobre o `-o`, que vale só para o WAV e termina em `.wav`, e sobre o nome da folha, que vem logo depois do `--contact`.
- **A ajuda da linha de comando**: o mesmo, numa linha.
- **A skill do projeto e a cópia** já ensinam `--contact olhar.png`. A cópia perde a frase "junto com o `--contact`, ele é ignorado", que passa a ser um aviso do próprio Ferret.

## Como conferir

- Uma linha em `test/comandos.txt` para cada caso da tabela, com a saída e o código de saída.
- Os comandos que funcionam hoje dão a mesma saída: as referências de `test/ref/comandos/` não mudam.
- O som não muda: os casos e os exemplos batem.

## O que falta decidir

- **O `-o` numa conferência: aviso ou erro?** Recomendo aviso: a conferência saiu certa.
- **O `-o` sem `.wav`: erro, ou pôr o `.wav` sozinho?** Recomendo erro. Um `-o trilha` que vira `trilha.wav` é gentil, mas um `-o olhar.png` que vira `olhar.png.wav` não é; com uma regra só (termina em `.wav`), não há caso para lembrar.
- **A versão:** é pequeno e não muda o som. Recomendo a 0.5.1, antes da etapa 6.

## Como ficou (0.5.1, 09/12/2026)

Entrou tudo das partes 1 a 5, com as escolhas marcadas com * do jeito que estavam: o `-o` numa conferência dá aviso, e um `-o` sem `.wav` dá erro. Só o `cli/ferret.js` mudou; a página e o som, não.

**Mais três casos, achados ao fazer:**
- **Um `-o` sem nome** (no fim do comando, ou seguido de outra opção, como `-o --check`) gravava o WAV no nome de sempre, calado. Agora dá erro: "-o precisa do nome do WAV, como em -o trilha.wav".
- **Um `-o` que é só a pasta** (`-o sons/`) dá erro, com o nome certo: "-o sons/m.wav".
- **O `-e` junto com um arquivo** conta como dois: "recebi o -e e m.ferret".

**Uma mudança em relação ao plano:** `ferret m.ferret --contact folha` agora é um erro do `--contact`: "o nome da folha termina em .png: use --contact folha.png". Com a regra de um arquivo por vez, a palavra solta virou um segundo arquivo, e o erro fala dela. A linha a mais no "arquivo não existe" ficou para quando não há outra música (`ferret --contact folha`). Uma palavra terminada em `.ferret` depois do `--contact` continua sendo a música: `ferret --contact m.ferret` funciona como antes.

**Como foi conferido:**
- Cada caso da tabela, e os três a mais, rodados de uma pasta à parte. Nos casos de erro, nenhum arquivo foi gravado.
- Nove linhas novas em `test/comandos.txt`, com a saída e o código de saída de cada caso. A do `-o` numa conferência usa o `--at`, porque a linha do `--check` traz o tempo do cálculo, que muda a cada vez.
- O `npm test` passa, com 69 conferências. As saídas que já existiam não mudaram, e o som também não.
