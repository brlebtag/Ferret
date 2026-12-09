# 4. Os timbres e a mistura

O Ferret não usa gravações: cada som é calculado na hora, a partir de contas. Isso tem uma vantagem: cada timbre tem botões, e você muda o som mexendo neles.

## Os oito timbres

| tipo | o som | bom para |
|---|---|---|
| `pluck` | corda beliscada | harpa, violão, arpejos |
| `bell` | sino pequeno, caixinha de música | melodia, brilho |
| `pad` | um som longo e macio | o tapete dos acordes |
| `bass` | baixo de sintetizador | o grave |
| `kick` | bumbo | a batida |
| `snare` | caixa | a batida |
| `clap` | palmas | a batida |
| `hat` | chimbal | o ritmo miúdo |

Cada um tem opções, escritas na linha do `inst`. Algumas que mudam muito o som:

- `decay=` (no `pluck` e no `bell`): quantos segundos a nota leva para sumir. `decay=0.5` é seco; `decay=4`, longo.
- `bright=` (no `pluck` e no `bell`): de 0 (abafado) a 1 (brilhante).
- `cut=` (no `pad` e no `bass`): o filtro, em Hz. Menos é mais escuro: `cut=600` é um tapete fosco; `cut=3000`, um tapete aberto.
- `attack=` (no `pad`): quantos segundos a nota leva para entrar. `attack=2` faz o tapete surgir devagar.

A [referência](referencia.md#inst-os-instrumentos) tem todas as opções, com os padrões.

## O volume, o lado e a sala

Três opções valem para todos os instrumentos:

- `vol=` é o volume, em dB: `vol=-6` é a metade da força, e `vol=6`, o dobro.
- `pan=` é o lado: `-1` toca só na esquerda, `1` só na direita e `0` no meio.
- `reverb=` é quanto do instrumento vai para a **sala** (o eco): 0 é seco, 1 é longe.

A sala é da música inteira: `song room=3` é uma sala grande, cujo eco leva 3 segundos para sumir.

```ferret
# Uma caverna: o tapete escuro, o sino longe e a harpa de lado
song tempo=70 key=Dm room=4
inst tapete pad cut=700 attack=1.5 vol=-3
inst sino   bell decay=3 bright=0.3 reverb=0.6
inst harpa  pluck decay=1.2 pan=-0.4
inst baixo  bass cut=300
chords gruta : i VI iv V
pattern gotas step=1/8 oct=5
  sino : 5 . . . . . 3 . | 1 . . . . . . . | 4 . . . . . 6 . | 5 . . . . . . .
section a bars=4 chords=gruta
  tapete : chord hold
  harpa  : arp up 1/8 oct=4
  baixo  : root 1/2
  play gotas
arrange a
```

## O volume final

Você não precisa acertar o volume da música: o Ferret mede e leva ao `target=` do `song` (−16 LUFS, a medida de volume que os jogos usam), e segura os picos abaixo de −1 dBFS. O `vol=` de cada instrumento é só o equilíbrio entre eles.

## Na página

- O quadro **Mixer** tem o volume, o lado e a sala de cada instrumento, em controles deslizantes. Mexer neles escreve o `vol=`, o `pan=` e o `reverb=` no código.
- Clicar no nome de um instrumento (no estúdio) mostra as **Propriedades** dele: o timbre e cada opção, e o **▶ nota de teste**, que toca uma nota só dele.
- O **M** cala um instrumento, e o **S** deixa só ele. É só para ouvir: o WAV sai sempre com todos.

## Quando um instrumento some

Um instrumento pode ficar coberto por outro na mesma altura. O Ferret confere isso e avisa, com os compassos e o que fazer: "nos compassos 3 a 4, o instrumento sino some: … harpa fica 9 dB acima dele. Mude a oitava de um deles (oct=) ou baixe o vol= de harpa". Na linha de comando, o `--check` mostra esses avisos:

```text
node cli/ferret.js caverna.ferret --check
```

**Próximo:** [5. A música do jogo](05-musica-do-jogo.md).
