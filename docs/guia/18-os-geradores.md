# 18. Os geradores

> **Parte 2 · O Ferret, tudo o que ele faz.** Este capítulo usa o que [5. Os acordes](05-os-acordes.md) ensina (a fundamental, a tríade, a inversão, a condução das vozes) e o `chords` do [capítulo 16](16-os-acordes-no-ferret.md). Ele vem antes do capítulo 19 (*As seções*), que mostra tudo o que uma seção muda.

Um **gerador** escreve as notas por você. Você diz **o jeito de tocar** (o acorde segurado, o arpejo, o violão dedilhado, o baixo andando), e o Ferret tira as notas dos acordes de cada compasso. Troque os acordes, e todos os instrumentos tocam os novos, sem você mexer em mais nada.

É o jeito mais rápido de fazer uma música inteira: uma lista de acordes e uma linha por instrumento.

## Onde o gerador fica

O gerador é uma linha recuada dentro de uma `section`, com o nome do instrumento, dois pontos e o gerador:

```text
section a bars=4 chords=c
  piano : chord hold
  baixo : root 1/4 oct=2
```

A linha tem três partes:

1. **o instrumento** (`piano`), que precisa existir num `inst`;
2. **o gerador e o passo** (`chord hold`, `root 1/4`): o que tocar e de quanto em quanto tempo;
3. **as opções**, no fim (`oct=2`): a oitava, a força, o tamanho da nota. Todas são opcionais.

A seção precisa de uma lista de acordes (`chords=c`). Sem ela, o gerador não sabe que notas tocar, e o Ferret dá um erro dizendo isso.

**O passo** é uma fração da nota inteira, como nas figuras do [capítulo 6](06-o-ritmo.md): `1/4` é a semínima (uma batida no 4/4), `1/8` a colcheia (meia batida), `1/16` a semicolcheia. O passo é sempre uma fração: a semínima pontuada se escreve pela conta (`3/8`), e a tercina de colcheia também (`1/12`, três no lugar de duas). O ponto e o `t` da escrita musical (`1/4.`, `1/8t`) não valem aqui.

Todos os exemplos deste capítulo usam a mesma progressão, `I vi IV V` em dó maior (C, Am, F, G), para você comparar um gerador com o outro.

## O acorde: `chord`

### Segurado: `chord hold`

O acorde inteiro, tocado no começo do compasso e segurado até o fim. É o tapete de uma música: o órgão, as cordas, o pad.

```ferret
# chord hold: o acorde inteiro, segurado o compasso todo
song tempo=96 key=C
inst piano piano
chords c : I vi IV V
section a bars=4 chords=c
  piano : chord hold
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=TY6xCsJAEAX7_YoHtpYiGLjKKj-Qfr1bkkNzL-yegn8vGAub6WaYA_JCL1j4KAMIzfRiqK1bdR4RNj9dC0FkrptGEJ2FEmwzuq0b0-WMu73TVWqLjq1q4075tgMZA0a8KsYJk4TlXtmguKlHOu0HkbLgJw9_U6Lu2maDygc&nome=guia-18-os-geradores-1)


<!-- figura: roll titulo="chord hold" largura=620 -->
![chord hold: um bloco de três notas por compasso](img/18-chord-hold.svg)

Olhe as notas no piano roll: C E G, depois C E A, depois C F A, depois B D G. O dó fica parado nos três primeiros acordes, e as outras notas andam um passo. O `chord` faz sozinho a **condução das vozes** do capítulo 5: a cada compasso, ele escolhe a inversão que anda menos em relação ao acorde de antes. Por isso a harmonia soa ligada, como um pianista tocando.

`chord` sem nada depois é o mesmo que `chord hold`.

### Repetido: `chord 1/4`

O acorde tocado de novo a cada passo. Com `1/4`, uma vez por batida: o piano que marca o tempo.

```ferret
# chord 1/4: o acorde repetido a cada batida
song tempo=96 key=C
inst piano piano
chords c : I vi IV V
section a bars=4 chords=c
  piano : chord 1/4
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=RY5BCgIxDEX3OcUHDyDCIFjoytVcYPYxDWMQm5IWwdvLOIKbt_vvvwPk7lFwOk4JDhaPoghtOqw4GMKFceNhhal7XTH02TxfznjoO1_Jah9oxtV30tfXIUiY8TLMCxbqKsO8YlNFz9P-2rMQfuP0DyGO4LoqmD4&nome=guia-18-os-geradores-2)


<!-- figura: roll titulo="chord 1/4" largura=620 -->
![chord 1/4: quatro blocos por compasso](img/18-chord-passo.svg)

Cada acorde soa 80% do passo e solta antes do próximo (o `gate=0.8`, mais abaixo). Esse respiro entre os acordes é o que faz o piano soar como batidas, e não como um som contínuo.

### No ritmo escrito: `chord x . . x . . x .`

Em vez de um passo, você escreve o ritmo, com as letras do `pattern`:

| letra | o que faz |
|---|---|
| `x` | toca o acorde |
| `X` | toca forte |
| `-` | segura o acorde de antes por mais um passo |
| `.` | espera (a pausa) |
| <code>&#124;</code> | separa os compassos |

```ferret
# chord x . . x . . x .: o acorde num ritmo escrito (o tresillo)
song tempo=96 key=C
inst piano piano
chords c : I vi IV V
section a bars=4 chords=c
  piano : chord x . . x . . x .
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=bY6xCsJAEAX7_YoHNtqkEsHAVVb5gfTrZYmLyW3YvYj-vWAEG5vphpkd8s18wBMNmh9bGDibD4KyznCts0Eiu1bD3lBdQqfJDhRWRlSZF0vnE-7yShfSEhWLcrGN9GkEMlp0eCi6Hj2F5KpWwLiyRzpuJ5Ey4Su3_-eI3bmMAqY3&nome=guia-18-os-geradores-3)


<!-- figura: roll titulo="chord x . . x . . x ." largura=620 -->
![chord x . . x . . x .: três acordes por compasso, em 3 + 3 + 2](img/18-ritmo.svg)

O número de letras decide o passo: oito letras num compasso de 4/4 são oito colcheias. Esse ritmo, 3 + 3 + 2, é o **tresillo**, a base de muita música latina e do pop de hoje. Com <code>&#124;</code>, o ritmo pode ter vários compassos (`chord x . x . | x x . .`), e eles se repetem até o fim da seção.

O ritmo escrito vale também no `strum` e no `root`.

## O arpejo: `arp`

O **arpejo** toca as notas do acorde uma de cada vez, em vez de todas juntas. É a harpa, o violão dedilhado, o sintetizador que corre.

```ferret
# arp up 1/8: as notas do acorde uma de cada vez, subindo, a cada colcheia
song tempo=96 key=C
inst harpa pluck
chords c : I vi IV V
section a bars=4 chords=c
  harpa : arp up 1/8
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=TY7BCsIwEAXv-YoHXgsiiGghJ0_9Ae_bzdKGttmQTQr69R7qweswA3MClYyWcTnfe5AhaSVDUBBrCYK2EYKAKRB2-XSwNsYUtAMdkHXlWSI50zShypbVP25Y5O2fLiarmKlkQl4bL45nLcHA6DFgjxheeDkTrlETCCMV81cclmeHX9z_bToqhdIkIPcF&nome=guia-18-os-geradores-4)


<!-- figura: roll titulo="arp up 1/8" largura=620 -->
![arp up 1/8: as notas sobem em escada](img/18-arp-up.svg)

São três direções:

- **`arp up`**: sobe. Fundamental, terça, quinta, a fundamental uma oitava acima, e assim por diante, até o compasso acabar.
- **`arp down`**: desce, do agudo para o grave.
- **`arp updown`**: sobe e desce, sem repetir as notas das pontas.

```ferret
# arp updown 1/16: sobe e desce, a cada semicolcheia
song tempo=96 key=C
inst harpa pluck
chords c : I vi IV V
section a bars=4 chords=c
  harpa : arp updown 1/16
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=Xc4xCoNAEEbhfk7xQ9pAEIIQYatUXsB-nB10UXeWHTXk9imSKv374F3AteAo0V4Zza1pO7iNCkVUF72CIRwZrlsSW2XWxOSWJ-y6FQuPFou-w5NS9h0z18Io6yELyWw1OgQdepwJ_YCBXGVPlsEYuXq441sFIfxw9z9EXCvnScH0AQ&nome=guia-18-os-geradores-5)


<!-- figura: roll titulo="arp updown 1/16" largura=620 -->
![arp updown 1/16: as notas sobem e descem, em ondas](img/18-arp-updown.svg)

O arpejo começa sempre na fundamental do acorde, na oitava do `oct=` (a 4, se você não disser nada). Ele não faz condução das vozes: cada compasso começa de novo na fundamental. É isso que dá ao arpejo o desenho de escada, que o ouvido reconhece a cada troca de acorde.

Com passos curtos (`1/16`), o arpejo vira um brilho que corre por cima da música. Com passos longos (`1/4`), vira uma melodia lenta.

## O violão: `strum`

O `strum` toca o acorde **dedilhado**: as notas saem uma logo atrás da outra, como os dedos passando pelas cordas. Na batida, a mão desce (do grave para o agudo); no contratempo, a mão sobe (do agudo para o grave) e toca um pouco mais fraco.

```ferret
# strum 1/4: o acorde dedilhado, de baixo para cima e, no contratempo, de cima para baixo
song tempo=96 key=C
inst violao nylon
chords c : I vi IV V
section a bars=4 chords=c
  violao : strum 1/4
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=Rc7BCsIwEATQe75iwGtBhCJYyMlTf6D3NVnaYLtbNrHYvxdTxPO8GeaEXOy14HJuOygoqEVG5JjmiaI2iIwHpbdiJSOEtBC4gSiCSjEqvKyHqlFF1busMqLG_nbFk3d_d0lywZZ0JoXss4oLk1rMCOjQY0voBwwucyhJBd8py77FoXxw-LW7_29HZiQjg9wH&nome=guia-18-os-geradores-6)


<!-- figura: roll titulo="strum 1/4" largura=620 -->
![strum 1/4: parece o chord 1/4, mas as notas saem uma depois da outra](img/18-strum.svg)

No piano roll, o `strum` parece o `chord 1/4`. A diferença é pequena demais para a imagem: as notas saem 12 milissegundos uma depois da outra. Mas o ouvido ouve na hora. Toque os dois exemplos em seguida: o `chord` soa como um piano, o `strum` soa como um violão.

O `strum` também aceita o ritmo escrito. A batida de violão do pop é `strum x . x x . x x .`, e você vai ouvi-la no exemplo de [Todos juntos](#todos-juntos).

## O baixo: `root` e `walk`

### A fundamental: `root`

O `root` toca só a **fundamental** de cada acorde, no grave. É a linha de baixo mais simples, e a mais usada.

```ferret
# root 1/4: só a fundamental, no grave, a cada batida
song tempo=96 key=C
inst baixo bass
chords c : I vi IV V
section a bars=4 chords=c
  baixo : root 1/4
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=PY5BCsIwFAX3OcUDtwURimAhK1e9QPevSaxB-7_kp0XP5RG8mIjifmaYDYpqxW7bdrDXE8Rpkcg5SeW1gSimwjU1IAIjMbLmSGcqE2qab-oPe1zSwx9dFqsYme-KkWYunLVEQ0CHHmtGP2BwlkLNKviUivkWX8oHh5_b_Y8cS6FMCXRv&nome=guia-18-os-geradores-7)


<!-- figura: roll titulo="root 1/4" largura=620 -->
![root 1/4: uma nota por batida, a fundamental de cada acorde](img/18-root.svg)

O baixo fica numa faixa fixa de uma oitava (do sol# 1 ao sol 2, com o `oct=2` de sempre). Ele não pula de oitava de um acorde para o outro: o C fica em C2, e o A, logo abaixo, em A1.

`root hold` segura a fundamental o compasso todo, como o `chord hold`. É o baixo de uma balada lenta, ou o grave de um tapete.

### O baixo que anda: `walk`

O `walk` é o **baixo que anda** do jazz: uma nota por batida, subindo pelas notas do acorde, e a última chegando meio tom ao lado da fundamental do acorde seguinte.

```ferret
# walk 1/4: o baixo que anda pelas notas do acorde e chega no próximo por meio tom
song tempo=96 key=C
inst baixo bass
chords c : I vi IV V
section a bars=4 chords=c
  baixo : walk 1/4
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=PY5BCsIwEEX3OcUHDyBCEQxk5aoX6H6aDG1ok4mZqPVcHsGLubC4f-_xDnjSuuB07CwEI8VNcLszKAdC4ZUUWRopgoC81MBg-JknQhaU-nlvMQmKVCSOgibJqOQJjVMRdzlj4Ze7mpi17fmRVI2fpQaFh0WPR0Q_YDDKvkXJIIxU1XX4Uc4b7K797xqqlfLEIPMF&nome=guia-18-os-geradores-8)


<!-- figura: roll titulo="walk 1/4" largura=620 -->
![walk 1/4: o baixo sobe pelo acorde e chega no próximo por meio tom](img/18-walk.svg)

No primeiro compasso, em C, ele toca C, E, G (a fundamental, a terça e a quinta) e depois Ab. O Ab fica meio tom acima do lá, a fundamental do Am que vem: ele "empurra" o ouvido para o próximo acorde. No compasso do Am, o caminho é A, C, E e F#, meio tom acima do F que vem depois.

No último compasso de uma seção, o `walk` chega no primeiro acorde da **seção seguinte** do `arrange`. No fim da música com loop, chega no acorde de onde o loop volta. A emenda fica perfeita.

## O rock: `chord power`

O `chord power` toca o **acorde de quinta**, o power chord da guitarra: a fundamental, a quinta e a oitava, sem a terça. Sem a terça, o acorde não é nem maior nem menor. É exatamente por isso que ele funciona com a distorção: a terça, distorcida, vira um ruído; a quinta continua limpa.

```ferret
# chord power 1/8: o acorde de quinta do rock, na guitarra com o amplificador
song tempo=120 key=Em
inst guitarra guitar drive=8
chords c : i VI VII i
section a bars=4 chords=c
  guitarra : chord power 1/8
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=XY69CsJAEIT7e4oBW0EjFiFwpUVeIP16t8Yl5jbuXRTfXmKKgN0wzM-3Q7irRUz6ZkN1qBsoKKhFRmQ8Z0mFEBWmYdgjEfpZCpkRgo5LdpwecpNAUc1lTT0Kj5P66nTEwB9_GZ2kXLbaKhBNXuxr97vPCGgg6Fp0bQtxmUMRTSBcybI_r5TZB4dtqflnd4udega5Lw&nome=guia-18-os-geradores-9)


<!-- figura: roll titulo="chord power 1/8" largura=620 -->
![chord power 1/8: três notas paralelas, em colcheias](img/18-power.svg)

As três notas andam sempre juntas, na mesma forma, como a mão do guitarrista que desliza pelo braço. A fundamental fica entre o mi 2 e o ré# 3, a região das cordas graves da guitarra.

`power` vale com o passo (`chord power 1/8`), com o ritmo escrito (`chord power x . x x . x . .`) e no `strum`.

## Quem mora onde: a oitava

Cada gerador tem uma **oitava de partida** diferente, para os instrumentos não tocarem todos na mesma altura:

| gerador | oitava de partida | onde fica |
|---|---|---|
| `root`, `walk`, `chord power` | `oct=2` | o grave: o baixo |
| `chord`, `strum` | `oct=3` | o meio: a harmonia |
| `arp` | `oct=4` | um pouco acima: o que corre |

No `chord` e no `strum`, a nota de baixo do acorde fica entre o sol da oitava escrita e o fá# de cima. No `arp`, o arpejo começa na fundamental da oitava escrita.

Dois instrumentos na mesma altura se cobrem, e o som embola. Quando um some, mude o `oct=` de um deles.

### Todos juntos

```ferret
# Os geradores juntos: cada um na sua altura. O violão marca no meio, a harpa corre por cima e o baixo anda embaixo
song tempo=96 key=C
inst violao nylon
inst harpa  pluck vol=-6
inst baixo  bass
chords c : I vi IV V
section a bars=8 chords=c
  violao : strum x . x x . x x .
  harpa  : arp updown 1/16 oct=5 vel=0.35..0.6
  baixo  : walk 1/4
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=RY4xagMxEEV7neJD2mRjk3hJFlSlcuXO_bdW2IolzTKS1vZ5cpRcLODFpBmY-Z_35gm7gqNXjqK-4LvlKmWA40i0hEyURjDWpuywwxwk_v4IEtURWZB8kGcQJ-pEOFH1mEThQiI8BAeGq4B5JHy6L6ZIPqL6NIn97HH2N_tlQi71Tqcg36Lk5bJgMcXmzpgl2pd-CRYsDizFuJPoWOAwYIs5YLvH3hTvapAM4kAt9gNLyzqDh2dAqdoSruhw_Z8GD-0A6oQ2jXLJWL-ue4irdoPZR7vq3jZdt-p6g8czAy6MZ6xf3w1VmY8eNH8&nome=guia-18-os-geradores-10)


<!-- figura: roll compassos=4 titulo="Três geradores juntos: cada um mora numa altura" -->
![Três geradores juntos: o baixo embaixo, o violão no meio, a harpa em cima](img/18-juntos.svg)

No piano roll, cada instrumento ocupa uma faixa: o baixo (verde) embaixo, o violão (azul) no meio e a harpa (rosa) em cima, sem se encostar. É o arranjo do capítulo 8, em três linhas de código.

A harpa subiu para a oitava 5 (`oct=5`) para sair de perto do violão, e ficou um pouco mais baixa (`vol=-6`) para não roubar a frente. Ela também toca cada nota com uma força diferente (`vel=0.35..0.6`): um arpejo rápido com todas as notas iguais soa como uma máquina.

## As opções

As opções vão no fim da linha do gerador e valem só para ela.

| opção | o que faz | exemplo |
|---|---|---|
| `oct=` | a oitava de partida (a tabela acima) | `oct=5` |
| `vel=` | a força das notas, de 0 a 1; com `..`, uma faixa sorteada nota a nota | `vel=0.5`, `vel=0.35..0.6` |
| `gate=` | quanto de cada passo a nota soa: `1` liga uma na outra, `0.5` solta na metade | `gate=0.3` |
| `swing=` `loose=` | o balanço e o tempo solto, só neste gerador | `swing=0.6`, `loose=8ms` |
| as do timbre | o filtro, o volume, o brilho, só nesta seção (capítulo 19) | `cut=400>4000`, `vol=-12` |
| `dyn=` `art=` | a força do músico e o jeito de tocar (capítulo 20) | `dyn=pp>f`, `art=staccato` |

O `gate=` tem um padrão diferente em cada gerador: `0.8` no `chord` com passo, `0.85` no `arp`, no `root`, no `walk`, no `strum` e no ritmo escrito. O `chord hold` e o `root hold` seguram o compasso todo.

Ouça o mesmo arpejo, mudando uma opção por vez:

```ferret
# As opções: o mesmo arpejo, primeiro como está, depois mais alto (oct=5), curto (gate=0.3) e com a força que varia
song tempo=96 key=C
inst harpa pluck
chords c : I vi IV V
section a bars=4 chords=c
  harpa : arp up 1/8
section b bars=4 chords=c
  harpa : arp up 1/8 oct=5
section c bars=4 chords=c
  harpa : arp up 1/8 oct=5 gate=0.3
section d bars=4 chords=c
  harpa : arp up 1/8 oct=5 gate=0.3 vel=0.3..0.9
arrange a b c d
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=nY9NTsMwEEb3PsUnsaFSFIr4EY3kBWLVC3Q_dYbUbZwxYycSx2HVE3CCXAyZn6yB1Wik96TvXeAxQeJ8nt85NRAETkFAGvkoFaL6wF4FToKAU57fKrQcxScE8gnUZ8GluGzvVhXcqOXtKLNd1zcrcBFBeBadz4SXkTGRejJJhg6ZQxS7uceJX-2T8UPKOJBGQuxHdzLuINomODTYYvLY7rAziV32MoCwJ032Fl-UdQbfclPmY4y4vnpY8P2vcHyWLJL7g4Sf6sVu_2Nj4r7cul7XG0OqNHRcYuHQmg8&nome=guia-18-os-geradores-11)


<!-- figura: roll largura=900 altura=4 titulo="O mesmo arp up 1/8, uma seção de cada: como está, oct=5, gate=0.3 e vel=0.3..0.9" -->
![O mesmo arpejo em quatro seções: na oitava 4, na 5, curto e com a força que varia](img/18-opcoes.svg)

- Na **seção b**, o arpejo sobe uma oitava inteira: o desenho é o mesmo, mais alto.
- Na **seção c**, as notas ficam curtas, quase pontos: o arpejo fica seco, picado.
- Na **seção d**, cada nota tem uma força diferente (no piano roll, as mais claras são as mais fracas). O sorteio sai do `seed=` do `song`: o mesmo arquivo toca sempre igual.

## A bateria que se escreve sozinha

A bateria não tem acorde, então não usa os geradores de cima. Mas dois jeitos de escrever uma linha inteira de bateria funcionam como eles. Os dois ficam dentro de um `pattern`, no lugar dos passos:

- **`euclid 3 8`** espalha três batidas em oito passos, o mais por igual que dá: `x . . x . . x .`, o tresillo de novo. É o **ritmo euclidiano**, e ele aparece em músicas do mundo inteiro: `euclid 5 8` é o cinquillo cubano, `euclid 5 16` é um chimbal de música eletrônica. Um terceiro número gira o ritmo: `euclid 3 8 2` começa dois passos depois.
- **`rhythm samba`** toca a parte daquele instrumento num **ritmo com nome**: o surdo toca a parte do surdo, o tamborim, o teleco-teco. São dez ritmos: o samba, o partido-alto, o baião, a clave do son, a clave da rumba, o tresillo, a bossa, o one drop do reggae, o dembow do reggaeton e a bulería do flamenco.

Os dez ritmos, e as partes de cada um (sem o nome da parte, o timbre escolhe: o `kick` toca a do surdo no samba):

| ritmo | o estilo | as partes | compasso |
|---|---|---|---|
| `samba` | o samba | `surdo`, `segunda`, `terceira`, `tamborim`, `agogo`, `pandeiro`, `snare` (a caixa), `shaker` (o ganzá), `cuica` | 2/4 ou 4/4 |
| `partido` | o partido-alto | `surdo`, `pandeiro`, `tamborim`, `clap` (as palmas) | 2/4 ou 4/4 |
| `baiao` | o baião | `zabumba`, `triangle` | 2/4 ou 4/4 |
| `son` | a clave do son | uma parte só; `3-2` (o de sempre) ou `2-3` | 4/4, 2/4 ou 2/2 |
| `rumba` | a clave da rumba | uma parte só; `3-2` ou `2-3` | 4/4, 2/4 ou 2/2 |
| `tresillo` | o 3 + 3 + 2 | uma parte só | 4/4, 2/4 ou 2/2 |
| `bossa` | a bossa nova | `kick`, `snare` (o aro), `hat`; `3-2` ou `2-3` | 4/4, 2/4 ou 2/2 |
| `onedrop` | o one drop (o reggae) | `kick`, `snare`, `hat` | 4/4 |
| `dembow` | o dembow (o reggaeton) | `kick`, `snare`, `hat` | 4/4 |
| `bulerias` | a bulería (o flamenco) | `clap` (as palmas nos 12 tempos), `cajon` | 12/8, 6/8 ou 3/4 |

O nome da parte vai depois do ritmo quando o timbre não diz qual é (`segunda : rhythm samba segunda`), e o lado da clave também (`clave : rhythm son 2-3`). A [referência](referencia.md#a-percussão-do-brasil-e-do-mundo) diz quem toca cada parte sem o nome, e o [capítulo 27](27-receitas-do-brasil-e-das-americas.md) tem as receitas.

```ferret
# A bateria que se escreve sozinha: o euclid espalha as batidas, e o rhythm toca a parte de cada um no samba
song tempo=96 key=C
inst bumbo   kick
inst chimbal hat vol=-6
inst surdo    surdo
inst tamborim tamborim vol=-4
inst violao  nylon vol=-3
chords c : I vi IV V
pattern espalhado step=1/16
  bumbo   : euclid 3 8
  chimbal : euclid 5 16
pattern samba
  surdo    : rhythm samba
  tamborim : rhythm samba
section a bars=4 chords=c
  play espalhado
section b bars=4 chords=c
  violao : strum 1/8
  play samba
arrange a b
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=bVDLasMwELzrKwZ6bQkmqUkNPpSe8gO5r-QlFrG0rlY2uF9fXNUOlN6WeezO7BPeYSlz8oTPiaEMVpd4Zqh8-dhTAwFPbvAdWEcaegLp6vEd6TMYgtQvuQ_I4giEkVJmdAxHHWEKiAKlYMmoxBsyh1Hatxp3XtoP46Nm2ClYAXD37l4Q1_tgaUBPGbMM7UtdcJ1StyrLULBMwUry4TH8OE6Fnb0MJEBcBomFORrXS-oUDg0umD0uV1zNSDlzilvNTqCZx7Y6VLXBnrHZvnHE2WAPusOvqOp9VemNR-xme9bG7Jn_MMoue4kgWEranlAit84A40DLI-Uutf9If9s30JymgOpw3vzlDKVE8cbrGfMN&nome=guia-18-os-geradores-12)


Na seção `a`, o `euclid 3 8` do bumbo usa o passo do pattern (`step=1/16`): oito semicolcheias são meio compasso, então o tresillo toca duas vezes por compasso. Na seção `b`, o violão entra com o `strum`, e o samba toca por cima.

O [capítulo 17](17-nota-por-nota.md) explica o `pattern` e o `play`, e a Parte 3 tem a receita do samba inteiro.

## Para conferir: o que o gerador tocou

O gerador escreve as notas por você, mas você pode ver quais foram. O `--at` mostra, compasso por compasso, cada linha que toca e as notas dela:

```text
$ ferret ger_10_juntos.ferret --at 2
compasso 2 de 8 · seção a · acorde Am · de 0:02,5 a 0:05,0
volume ali: -16,2 LUFS; cada um sozinho: violao -19, baixo -20, harpa -33

as linhas que tocam aqui:
  linha 8: violao : strum x . x x . x x .
    15 notas: C4 E4 A4 C4 E4 A4 A4 E4 C4 A4 E4 C4 C4 E4 A4
  linha 9: harpa  : arp updown 1/16 oct=5 vel=0.35..0.6
    16 notas: A5 C6 E6 A6 E6 C6 A5 C6 E6 A6 E6 C6 A5 C6 E6 A6
  linha 10: baixo  : walk 1/4
    4 notas: A1 C2 E2 F#2
```

Dá para ler tudo o que este capítulo explicou:

- o violão toca o Am cinco vezes; nas duas que caem no contratempo (a terceira e a quarta), a mão sobe, e as notas saem de cima para baixo (A4 E4 C4);
- a harpa sobe e desce de A5 a A6;
- o baixo anda A, C, E e chega no F# para cair no F do compasso seguinte.

Numa linha de `rhythm`, o `--at` mostra a parte inteira em `x` e `.`, pronta para copiar num pattern e mudar à mão:

```text
  linha 14: tamborim : rhythm samba
    a parte tamborim do rhythm samba, o teleco-teco: x . x . . x . x . x . . x . x .
```

Na página, o **Estúdio** mostra uma faixa por instrumento com as notas que o gerador escreveu, e um clique num acorde da linha **acordes** troca o acorde no código.

## Em resumo

| gerador | o que toca | oitava | serve para |
|---|---|---|---|
| `chord hold` | o acorde segurado | 3 | o tapete, as cordas, o órgão |
| `chord 1/4` | o acorde repetido | 3 | o piano que marca o tempo |
| `chord x . . x` | o acorde num ritmo | 3 | a levada de cada estilo |
| `chord power 1/8` | a fundamental, a quinta e a oitava | 2 | a guitarra do rock |
| `arp up 1/8` (`down`, `updown`) | as notas uma a uma | 4 | a harpa, o sintetizador que corre |
| `strum 1/4` | o acorde dedilhado | 3 | o violão |
| `root 1/4` (`hold`) | a fundamental | 2 | o baixo |
| `walk 1/4` | o baixo que anda até o próximo acorde | 2 | o jazz, a bossa |
| `euclid 3 8` (no pattern) | batidas espalhadas por igual | | a bateria |
| `rhythm samba` (no pattern) | a parte de cada instrumento num ritmo com nome | | a percussão |

## Para experimentar

1. No exemplo de [Todos juntos](#todos-juntos), troque `chords c : I vi IV V` por `chords c : ii7 V7 Imaj7 vi7`. Os três instrumentos tocam os acordes novos sem você mudar mais nada.
2. Troque o `walk 1/4` por `root 1/4`, e depois por `root hold`. Ouça como o baixo muda o caráter da música.
3. Escreva um ritmo seu para o violão, com `x`, `X` e `.`. Tente `strum X . x x . x X .`.
4. Ponha a harpa no `oct=3`, a mesma altura do violão. Ouça como os dois se misturam e a harpa perde o brilho. Depois volte para o `oct=5`.

**Próximo:** 19. As seções.
