# O sustenido no começo do grau: o `#iv` que vira comentário

Numa linha `chords`, o `#` depois de um espaço começa um comentário. Então `#iv`, o quarto grau meio tom acima, nunca chega a ser um acorde:

```text
chords c : I #iv° V
```

O Ferret lê só `chords c : I`. A música toca o C nos três compassos, e nenhum aviso aparece. A referência mostra o `#iv` na tabela dos graus (`| bVII bVI bII #iv | … | G#m |`), e o capítulo 16 também, na lista do resumo. Quem copia de lá não consegue escrever.

O plano do que o guia achou encontrou isso (0.49.0, §13). O som de uma música que existe não muda com nenhuma das saídas abaixo.

## 1. Onde o `#` é comentário hoje

A regra está numa função só, a `stripComment` do `js/lang.js`: o `#` é comentário no começo da linha ou depois de um espaço, e fora das aspas. Grudado num número, ele é sustenido (`7#`). A linguagem inteira passa por ela: a leitura da música, o `js/edit.js` (que muda as linhas pela página), o `js/report.js` e o lugar do `lock`. A página não colore o código, então não há uma segunda regra para acertar.

Onde o `#` vem antes de uma nota ou de um grau:

| onde | exemplo | hoje |
|---|---|---|
| o grau do acorde | `#iv°`, `#IV` | vira comentário (o resto da linha some) |
| o baixo trocado | `I/#4` | funciona: o `#` vem grudado na barra |
| o nome da nota | `F#`, `C#m` | funciona: o `#` vem depois da letra |
| a nota da melodia | `4#` | funciona: o `#` vem depois do número |

Só o grau do acorde tem o problema.

## 2. A medida

Nas 483 músicas do repositório (os exemplos, os casos de teste e os blocos ` ```ferret ` do guia), todo comentário é `# texto`, com um espaço depois do `#`. Nenhum começa com o `#` grudado numa palavra. O único `#` grudado num texto está entre aspas (`note 1 "o sino #1 some"`), e as aspas já protegem.

## 3. Os caminhos

1. **Só o grau:** numa linha `chords`, um `#` grudado num grau romano (`#iv`, `#IV°`, `#ii7`) é sustenido, e não comentário. O resto continua igual: `# texto`, e até `#texto`, seguem sendo comentários.
2. **O comentário pede o espaço:** em qualquer linha, o `#` só começa um comentário quando vem seguido de um espaço ou no fim da linha. A regra fica mais simples de explicar, mas um `#todo` escrito por alguém vira uma palavra, e a linha dá erro. Não é calado, mas muda o que existe.
3. **Outra escrita:** o sustenido do grau vai depois (`iv#`), como na melodia (`4#`). Só que os músicos escrevem `#iv`, e o `iv#` não é escrita de ninguém.
4. **Só um aviso:** a regra fica, e uma linha `chords` com um comentário que começa num grau (`#iv`) ganha o aviso "o #iv virou comentário; …". Assim, a escrita de sempre continua sem funcionar.

## 4. O que muda no Ferret

Com o caminho 1:

- `js/lang.js`, na `stripComment`: o `#` grudado num grau romano (com o que pode vir depois dele: `°`, `o`, `+`, `ø`, as extensões e a barra) não começa comentário. A forma de saber é a mesma expressão dos graus (`RE_DEG`, do `js/theory.js`), aplicada à palavra que começa no `#`. Assim, o `js/edit.js` e o `lock` seguem a regra nova sem mudar nada.
- **A escolha de onde vale:** a `stripComment` não sabe se a linha é `chords`. Pode valer em toda linha, porque só um grau romano escapa (no `pattern`, `#iv` não é passo de nada, e daria erro, que hoje some calado), ou a função ganha o tipo da linha.
- **O teste:** um caso em `test/casos/` com `#iv°` e `#IV` numa linha `chords`, com um comentário no fim da mesma linha (`chords c : I #iv° V   # a subida`). E um caso em `test/casos/erros/` com um `#iv` num lugar que não aceita, se ele passar a dar erro.
- **O guia:** o capítulo 16 ganha um exemplo com o `#iv°` (a passagem do IV ao V, o acorde diminuto que sobe: `IV #iv° V`), e a referência diz, na regra do comentário (§ "o `#` começa um comentário…"), que o grau com sustenido é a exceção.

## 5. O que muda no jogo

Nada. Nenhuma música que existe tem um `#iv` (ele nunca tocou), então nenhum som muda.

## 6. Recomendações

1. **O caminho 1, em toda linha.** Só um grau romano escapa do comentário, e a medida diz que nenhum comentário de hoje começa assim. É a menor mudança que deixa a escrita dos músicos valer.
2. **Uma etapa só**, com o exemplo do `IV #iv° V` no capítulo 16, para o ouvido conferir.
3. A página não muda: a lista dos acordes do Estúdio (`js/edit.js`, os emprestados do tom maior: `bVII`, `iv`, `V7`, `bVI`) não oferece o `#iv°` hoje. Pode oferecer depois, se o ouvido gostar do exemplo.

## 7. O que falta decidir

1. O caminho 1 (só o grau escapa) ou o 2 (o comentário pede o espaço)?
2. A exceção vale em toda linha, ou só na linha `chords`?

## 8. Como ficou (0.51.0)

O usuário disse "pode fazer tudo" (11/12/2026): o caminho 1, valendo em toda linha, como recomendado.

- **`js/lang.js`, na `stripComment`:** um `#` depois de um espaço não começa comentário quando a palavra dele é um grau de acorde com sustenido: `#iv`, `#IV°`, `#ii7`, com o baixo (`#iv°/5`) ou com a vírgula (`#iv7,V`). No começo da linha, o `#` é sempre comentário. O `# texto` e o `#lembrete` continuam sendo comentários, também no fim de uma linha `chords`.
- **O caso novo** `test/casos/sustenido_no_grau.ferret` toca `C F F#° G | F# D#m7 F#°/G F#m7,G`, com um comentário de cada jeito no fim das linhas.
- **O capítulo 16** ganhou o exemplo do `I IV #iv° V` (o baixo sobe fá, fá sustenido, sol) e a explicação da exceção; **a referência** diz a exceção na regra do comentário.
- O som de nenhuma música que existe muda: nenhuma tinha um `#iv`. O exemplo novo espera o ouvido.
