# 3. A melodia e a bateria

Os geradores escrevem as notas sozinhos. A melodia e a batida, você escreve nota por nota, num `pattern`.

## Um pattern

```text
pattern tema step=1/8 oct=5
  sino : 1 2 3 - 5 - 3 .
```

- `pattern tema` cria um bloco chamado `tema`. As linhas recuadas embaixo dele são os instrumentos, um por linha.
- `step=1/8` diz quanto dura cada **passo**: aqui, meia batida. Num compasso de 4/4 cabem 8 passos de `1/8`.
- `oct=5` diz a oitava do grau 1.
- Os passos:
  - `1` a `7` são os graus da escala do tom (em dó maior: dó, ré, mi, fá, sol, lá, si); `8` é o 1 uma oitava acima;
  - `-` segura a nota de antes por mais um passo;
  - `.` é silêncio.

O pattern só toca quando uma seção chama: `play tema`. Ele se repete até encher a seção.

## Uma melodia

```ferret
# Uma melodia de sino sobre dois acordes
song tempo=100 key=C
inst sino  bell
inst harpa pluck vol=-4
chords roda : I IV V I
pattern tema step=1/8 oct=5
  sino : 3 - 2 1 2 - 3 . | 4 - 3 2 1 - - . | 5 - 4 3 2 - 3 4 | 3 - 2 - 1 - - .
section a bars=4 chords=roda
  harpa : arp up 1/8 oct=3
  play tema
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=NY5BasMwEEX3OsWDrtXGsQPFoFVXPkCzH1siMZElISmFQA5fbCe7mTfzP--D30VYnI92FqyjzCFS4pgdNs4FmWK2rqgSw4XqlhRNczhwcw_zo-ZQ6p5gdN7v-1VyEpK_Tzf-oje6U9M1ZlvI0Qo9A8OZM4NKUqvLYa0VSnXJNF_fxKmak2Lv7WnRHGk4omn55Em3TSvT6I2c0HQbWy8dz1dKv39UcVOdY0AYJRfTsSuZVUnxcu6RnLgn3hqtguTlsRkqyVnCxSHqHw&nome=guia-03-melodia-e-bateria-1)

- O `|` é a **barra de compasso**. Ele não toca nada, mas o Ferret confere se cada compasso tem os passos certos, e avisa onde faltou ou sobrou.
- Uma boa melodia cai, nos tempos fortes, numa nota do acorde. Aqui, o compasso 2 tem o acorde IV (fá, lá, dó), e a melodia começa no 4 (fá). Quando a nota longa não é do tom nem do acorde, o Ferret avisa.
- `7#` é o grau sete meio tom acima, e `3b` o três meio tom abaixo. `5'` é o 5 uma oitava acima, e `5,` uma abaixo.

## A bateria

A bateria tem quatro timbres: `kick` (o bumbo), `snare` (a caixa), `clap` (as palmas) e `hat` (o chimbal). Ela não toca graus: `x` toca, `X` toca forte e `.` espera.

```ferret
# Uma batida simples: bumbo, caixa e chimbal
song tempo=110 key=C
inst bumbo   kick
inst caixa   snare
inst chimbal hat
inst baixo   bass
chords roda : I vi IV V
pattern batida
  bumbo   : x . . . . . . . x . x . . . . .
  caixa   : . . . . x . . . . . . . x . . .
  chimbal : x . x . x . x . x . x . x . X .
section a bars=4 chords=roda
  baixo : root 1/8
  play batida
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=bZDBasMwDIbveoofdh3dAjsMQ0499QFWdpUd04jEdrC8kr59yewFOorQReiTPukFX4FhucjAUAnL7NXA_gSbXuFYVoaHGyVYnklTvKD4sKS-694x-Vt_JIlaKgBgEjfVSmUBjZx9K9UxGLk0imXdKMuq5MaUB0VOA8PghKvgdMaZFi7F59gcCfsugxWHh1hbtiDsFuah5z_Tepue2ec8y28cSL0rkiK2x2XtP1Dd-819E_w9yyCnVNC9fRKwzHz7u4Bz5njxYLoD&nome=guia-03-melodia-e-bateria-2)

- Sem `step=`, cada passo é `1/16`: dezesseis por compasso.
- O bumbo no 1 e a caixa no 2 e no 4 (os passos 5 e 13) é a batida mais comum que existe. Mude um `x` de lugar e ouça.
- Um pattern de 1 compasso numa seção de 4 toca 4 vezes.

## Na página

Na aba **Estúdio**, clique numa nota de um pattern. O **editor de notas** abre embaixo:

- num instrumento com nota, o **piano roll**: clique para pôr uma nota, arraste para mudar, botão direito apaga;
- na bateria, a **grade**: cada clique troca `.` → `x` → `X`.

Cada gesto muda o texto do pattern, e o <kbd>Ctrl</kbd>+<kbd>Z</kbd> desfaz.

**Próximo:** [4. Os timbres e a mistura](04-timbres-e-mistura.md).
