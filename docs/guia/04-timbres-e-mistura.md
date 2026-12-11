# 4. Os timbres e a mistura

O Ferret não usa gravações: cada som é calculado na hora, a partir de contas. Isso tem uma vantagem: cada timbre tem botões, e você muda o som mexendo neles.

## Os timbres

| tipo | o som | bom para |
|---|---|---|
| `pluck` | corda beliscada | harpa, violão, arpejos |
| `bell` | sino pequeno, caixinha de música | melodia, brilho |
| `pad` | um som longo e macio | o tapete dos acordes |
| `bass` | baixo de sintetizador | o grave |
| `lead` | melodia de sintetizador | a melodia da música de pista, do pop |
| `keys` | piano elétrico | os acordes do lo-fi, do jazz |
| `organ` | órgão | os acordes segurados |
| `strings` | cordas de sintetizador | o tapete que cresce, a trilha |
| `chip` | a onda quadrada do videogame antigo | o chiptune: melodia, arpejo, até o baixo |
| `kick` | bumbo | a batida |
| `snare` | caixa | a batida |
| `clap` | palmas | a batida |
| `hat` | chimbal | o ritmo miúdo |
| `tom` | tom | a virada |
| `cymbal` | prato | o começo de uma parte, o fim da virada |
| `shaker` | chocalho | o ritmo miúdo, mais macio que o chimbal |
| `perc` | percussão de mão (conga, bloco, cowbell) | o ritmo da bossa, do latino |
| `riser` | o ruído que sobe | antes da batida voltar |
| `violin` `viola` `cello` `contrabass` | as cordas da orquestra, com arco; no plural (`violins`…), o naipe | a trilha de orquestra ([capítulo 8](08-orquestra.md)) |
| `piccolo` `flute` `oboe` `clarinet` `bassoon` | as madeiras da orquestra: o flautim, a flauta, o oboé, o clarinete e o fagote | a melodia da orquestra, a resposta |
| `horn` `trumpet` `trombone` `tuba` | os metais da orquestra; no plural (`horns`…), o naipe | a fanfarra, o tema heroico |
| `timpani` `harp` `celesta` `glockenspiel` `chimes` | o tímpano, a harpa, a celesta, o glockenspiel e os sinos da orquestra | o rufo, o glissando, o brilho de conto de fadas |
| `bassdrum` `cymbals` `triangle` | o bumbo, os pratos a dois e o triângulo da orquestra (na bateria) | o golpe da entrada |

O `lead`, o `keys`, o `organ`, o `strings` e o `chip` são **nomes prontos**: cada um é uma das duas máquinas que se ajustam muito, o `synth` (uma ou duas ondas, várias vozes, o filtro) e o `fm` (uma onda que mexe na outra), com as opções já escolhidas. Comece pelo nome pronto e mude só o que quiser:

```ferret
# O chip com outra onda: o baixo de onda triangular e a melodia com vibrato
song tempo=150 key=G
inst baixo   chip wave=triangle vol=-2
inst melodia chip duty=0.25 vibrato=0.2 vol=-6
chords c : I V vi IV
pattern tema step=1/8 oct=5
  melodia : 1 - 3 5 8 - 7 5 | 7 - 5 2 5 - - . | 6 - 5 3 6 - 8 6 | 5 - 4 3 1 - - .
section a bars=4 chords=c
  baixo : root 1/8 oct=2 gate=0.6
  play tema
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=PY_BbsJADETv-xVP6jkpBDagSHuuOPXG3SSrsGqIo82SFomPr0iAk2V75nn8wTf1OQzUekGvKQraN1KhnCT8KY2fB6QYpG-vnUQ8wsV32gSZbVM4RUlqRu1bkr8M6tZ2xY-_uS8T-jE9USyXfmXybsF1nkk7lxWL7A19yJprurlVXtgX_9Es8tLUZ43NSE3FgSNT4HA0g6TkY_-IIIzJD279uUfr5KzhDa9Yk7HBsidjh-XOjgxLgSUjI-dOOU82c91Tcp93WzazOyM3o69T0B7hJHF0W5ZMrjY8_62IqolXiIJWknervDQwdHKbgxqJUfrWI-Yf&nome=guia-04-timbres-e-mistura-1)

Cada um tem opções, escritas na linha do `inst`. Algumas que mudam muito o som:

- `decay=` (no `pluck` e no `bell`): quantos segundos a nota leva para sumir. `decay=0.5` é seco; `decay=4`, longo.
- `bright=` (no `pluck` e no `bell`): de 0 (abafado) a 1 (brilhante).
- `cut=` (no `pad` e no `bass`): o filtro, em Hz. Menos é mais escuro: `cut=600` é um tapete fosco; `cut=3000`, um tapete aberto.
- `attack=` (no `pad`, no `synth` e no `fm`): quantos segundos a nota leva para entrar. `attack=2` faz o tapete surgir devagar.
- `wave=` (no `synth` e nos nomes prontos dele): a onda. `saw` é cheia, `square` é a do videogame, `triangle` é macia, `sine` é pura e `noise` é o ruído.
- `glide=` e `vibrato=` (no `synth`): a nota escorrega da anterior, e balança.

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

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=VZHBboMwEETv_oqRem2oCZBUSL710g9o7ouxAAW8lr2gRurHV4FQpfLJo5HnzfgFXxPB0uKipxoMoeDEwSU7R34FIw2eMbLvHBwIPcVAaB1Galkl9h3ETYHNWePqbuZjQmSeTKkGn2R_LlALO4s5aw0SIXs1eVZh4dEcis255gCNG0e0ztLNFGji0PVidFYgusXFxujstNk3DoRxtteHP8-OCOTNQWeP9IaGbwYaSmmNL7RWtufYJnRxFkKNAZdPDAsuKpCIix4dCyUkccHkb-9gK6ZS2PhqVMj-ToEMP8iflGxVyqfbaVWq_x6VnJWBPQgNxWRKbFRmpVLYZ6s3HT2PrcLeuQbFgDlgxysV9qr1fX1B_nZU93HottVRFCPdv5DULw&nome=guia-04-timbres-e-mistura-2)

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
