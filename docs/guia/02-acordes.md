# 2. Os acordes e quem toca

Uma música de jogo costuma ter três camadas: um **tapete** que segura a harmonia, um **baixo** no grave e algo que **anda** por cima. Neste capítulo, as três saem dos acordes, sem escrever nota nenhuma.

## Os graus

Os acordes se escrevem em graus, em algarismos romanos, contados a partir do tom do `song`:

| em dó maior (`key=C`) | I | ii | iii | IV | V | vi | vii° |
|---|---|---|---|---|---|---|---|
| o acorde | dó | ré menor | mi menor | fá | sol | lá menor | si diminuto |

Maiúscula é **maior** (soa aberto), minúscula é **menor** (soa fechado). Mudando o `key=`, a mesma lista muda de tom e continua soando bem.

<!-- figura: teclado notas="C4 E4 G4 | D4 F4 A4 | E4 G4 B4 | F4 A4 C5 | G4 B4 D5 | A4 C5 E5 | B4 D5 F5" de=C4 ate=B5 titulos="I · C | ii · Dm | iii · Em | IV · F | V · G | vi · Am | vii° · B°" cores="maior|menor|menor|maior|maior|menor|dim" colunas=4 titulo="Os sete acordes de dó maior: cada um pula uma tecla branca entre as notas" -->
![Os sete acordes de dó maior, cada um num teclado: os maiores em azul, os menores em rosa, o diminuto em marrom](img/acordes-do-tom.svg)

Algumas listas que funcionam em quase toda música:

- `I V vi IV`: a mais usada do pop, alegre;
- `i VI III VII`: menor, de aventura;
- `i iv i V`: menor, de suspense;
- `I IV I V`: simples, de cantiga.

## Os geradores

Dentro de uma `section`, cada instrumento ganha um **gerador**, que escreve as notas a partir do acorde de cada compasso:

| gerador | o que toca |
|---|---|
| `chord hold` | o acorde inteiro, segurado o compasso todo |
| `chord 1/4` | o acorde repetido a cada semínima |
| `arp up 1/8` | as notas do acorde uma de cada vez, subindo (`down` desce, `updown` sobe e desce) |
| `root 1/4` | só a nota de baixo do acorde, no grave: a linha do baixo |

A fração diz o passo: `1/4` é uma batida, `1/8` meia batida, `1/16` um quarto de batida.

## Três instrumentos

```ferret
# Uma floresta à noite: o tapete, o baixo e a harpa
song tempo=80 key=Am
inst tapete pad vol=-4
inst baixo  bass
inst harpa  pluck
chords noite : i VI III VII
section a bars=4 chords=noite
  tapete : chord hold
  baixo  : root 1/4
  harpa  : arp updown 1/8 oct=5
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=NY1NasMwFAb3OsVAty1pwIUg0KJLHaDZP9tqLGLrCUnpz216l16sENXb4ftmHnjbhPdVS6hN-P0haWzBojTJoYVHlFHilxIQFilZTNV0oYUtqzs9cw3f7nUzMdX2_yHLzIeu7mnouAsYpdYO7h7I6226mmnRMtcexhI5e7z3nL03NUwtakIYpVQ30MfuPjbsQds5i66zYe9ZimrjeBgMe9IiJXPLs34mjocTOjX3YqQUSZeAmD8&nome=guia-02-acordes-1)

- `pad` é um som longo e macio, de várias vozes: bom para segurar o acorde. `vol=-4` deixa ele um pouco mais baixo que os outros.
- `bass` é o baixo de sintetizador; `root 1/4` toca a nota de baixo a cada batida.
- `oct=5` sobe a harpa uma oitava, para ela ficar por cima e não brigar com o tapete.

## Onde cada um mora

<!-- figura: roll titulo="A floresta no piano roll: o baixo embaixo, o tapete no meio, a harpa em cima" -->
![O piano roll da floresta: o baixo, o tapete e a harpa, cada um numa altura](img/floresta-roll.svg)

Dois instrumentos na mesma altura se cobrem, e a música fica embolada. Por isso, cada gerador tem uma oitava padrão diferente: o `root` fica no grave (`oct=2`), o `chord` no meio (`oct=3`) e o `arp` um pouco acima (`oct=4`). Quando um some, mude o `oct=` de um deles.

Na página, a aba **Estúdio** mostra uma faixa por instrumento. Clique num acorde da linha **acordes** para trocar: a página mostra os acordes do tom e escreve a troca no código.

**Próximo:** [3. A melodia e a bateria](03-melodia-e-bateria.md).
