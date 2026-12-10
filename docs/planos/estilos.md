# Mais estilos de música, sempre em código

**Situação:** ideia de 10/12/2026. Nada foi feito. O plano espera o "pode fazer", e cada etapa espera o seu.

**O pedido.** O Ferret nasceu para a música de jogo, mas você quer usá-lo em outros estilos: lo-fi, música de pista, chiptune, música ambiente, trilha de vídeo. Sem virar um editor de áudio como o Audacity. O Ferret continua sendo uma linguagem: a música é um texto, e o poder novo vem de palavras novas nesse texto.

**A regra deste plano:** tudo o que entra é escrito no `.ferret`. A página continua mexendo no texto, como o estúdio já faz. Nada de gravar som, cortar e colar a onda ou desenhar o volume com o mouse. E, como sempre, uma palavra nova só age quando é escrita: as músicas de hoje continuam soando igual.

## 1. O que o Ferret tem hoje

| tem | não tem |
|---|---|
| oito timbres: `pluck`, `bell`, `pad`, `bass`, `kick`, `snare`, `clap`, `hat` | um timbre para a melodia principal (a serra, a onda quadrada), piano elétrico, órgão, cordas; tom, prato, percussão de mão |
| acordes em graus, com `7`, `maj7`, `6`, `9`, `add9`, `sus2`, `sus4` | `11`, `13`, a sétima com a nona bemol (`7b9`), o meio-diminuto (`m7b5`) |
| o tom maior e o menor | os modos (dórico, frígio, lídio, mixolídio), a menor harmônica, a pentatônica, a escala de blues |
| um tom e um andamento para a música inteira | outro tom ou outro andamento numa seção (a troca de tom do último refrão), o andamento que vai freando |
| o `step=` que divide o compasso: `step=1/12` já faz tercinas, numa linha inteira (conferido) | o balanço (swing), a batida repetida dentro de um passo (o rufo), a nota que toca só às vezes |
| a força sorteada (`vel=0.3..0.6`) | o tempo um pouco solto, como de gente tocando |
| as opções de cada timbre, fixas na música toda | o som que muda aos poucos: o filtro que abre na subida, o volume que cresce |
| uma sala (o eco longo), com quanto cada instrumento manda para ela | o eco no tempo da música, o bumbo que empurra o resto, a sujeira (saturação, menos bits) |
| o WAV, o OGG, o MP3 e a música do jogo | cada instrumento num arquivo (para mixar ou para o DJ), o MIDI (para levar a outro programa) |

## 2. O que cada estilo pede

Esta tabela foi feita no papel, não no ouvido. Conferir ela é a primeira coisa da etapa 0 (seção 5).

| estilo | já dá | falta |
|---|---|---|
| ambiente, estudo, meditação | o `pad`, o `bell`, a sala longa, o loop | o eco no tempo, o tapete que abre aos poucos, o lídio e a pentatônica |
| lo-fi | a bateria, os acordes com sétima e nona | o balanço, o piano elétrico, o som gasto (menos agudo, o chiado do disco, a fita que oscila) |
| música de pista (house, techno) | o bumbo, as palmas, o chimbal, o baixo com filtro | o bumbo que empurra o resto, o filtro que abre na subida, a melodia de serra, o chimbal aberto e o prato, o ruído que sobe antes da batida voltar |
| chiptune (o som do videogame antigo) | o `sfx` já tem a onda quadrada e o ruído | um `inst` com essas ondas, o arpejo muito rápido, o vibrato |
| pop, rock, trilha | acordes, baixo, bateria | órgão, cordas e metais de sintetizador, a troca de tom numa seção, o crescendo |
| jazz e bossa | acordes com sétima e nona | o balanço, o `11` e o `13`, o baixo que anda nota a nota, o violão que dedilha o acorde |
| valsa, folk, música de outros lugares | o 3/4, o 6/8, o 7/8 | os modos, a menor harmônica, a percussão de mão |

## 3. O que muda no Ferret

São seis frentes. Cada uma pode virar uma etapa, e a ordem fica com você (seção 7). Os nomes são propostas.

### 3.1 O balanço e o ritmo

```text
song tempo=88 swing=0.6                     # o balanço: o segundo passo de cada par chega atrasado
pattern batida step=1/16 swing=0.55         # ou só num pattern, ou só numa linha
  chimbal : x x x3 x  x x x x?  x x x x  x x x? x   # x3: três batidas no passo (o rufo); x?: toca metade das vezes
  bumbo   : euclid 3 8                      # três batidas espalhadas por igual em oito passos
  caixa   : . . . . x . . . . . . . x . . .  loose=8ms   # o tempo um pouco solto, como de gente
```

- `swing=` vai de 0.5 (reto) a 0.75; 0.66 é o balanço de tercina. Vale no `song`, no pattern e na linha, como o `gate=`.
- `x3` (e `X3`) divide o passo em batidas iguais. De começo, só na bateria.
- `x?` toca metade das vezes; `x?0.3`, três vezes em dez. O sorteio sai do `seed=`, como tudo: o mesmo arquivo dá o mesmo som. Hoje um pattern toca igual em toda volta do arrange; com `?`, cada volta sorteia de novo.
- `euclid 3 8` espalha as batidas o mais por igual que dá. Muitos ritmos conhecidos saem assim (3 em 8 é o tresillo cubano).
- `loose=` adianta ou atrasa cada nota um pouco, sorteado, até o valor escrito.

### 3.2 O som que muda aos poucos

Hoje cada opção do timbre vale para a música inteira. Duas mudanças:

```text
inst baixo bass cut=400
section subida bars=8 chords=c
  baixo : root 1/8 cut=400>4000             # o filtro abre ao longo da seção
  nevoa : chord hold vol=-20>-6             # o tapete cresce
section volta bars=8 chords=c
  baixo : root 1/8 cut=1200                 # escrita numa seção, a opção vale só ali
```

- Uma opção do timbre (`cut=`, `res=`, `vol=`, `pan=`, `reverb=`, `bright=`, `drive=`…) escrita numa linha da seção vale só naquela seção.
- Com `a>b`, ela vai de `a` até `b` ao longo da seção, como o `pitch=B5>E6` do `sfx`.
- Na folha de conferência, a faixa do instrumento mostra a curva.

### 3.3 Mais timbres

Duas máquinas novas, que se ajustam muito, e nomes prontos feitos com elas:

- **`synth`:** uma ou mais ondas (`wave=saw`, `square`, `triangle`, `sine`, `noise`), várias vozes um pouco desafinadas (`voices=`, `detune=`, como no `pad`), o filtro que abre no ataque (o mesmo do `bass`), `glide=` (a nota escorrega até a próxima) e `vibrato=`. Faz a melodia de serra, a onda quadrada do chiptune (com `duty=`, como no `sfx`), as cordas e os metais de sintetizador.
- **`fm`:** uma onda que mexe na outra (a síntese FM). Faz o piano elétrico, sinos de metal, o órgão e um baixo mais redondo.
- **Os nomes prontos**, para começar sem mexer em nada: `lead`, `keys` (piano elétrico), `organ`, `strings`, `chip`. Cada um é um `synth` ou um `fm` com as opções já escolhidas. Quem quiser, muda as opções.
- **A bateria:** `tom` (com `tune=`), `cymbal` (o prato: curto ou longo pelo `decay=`), `shaker`, `perc` (conga, bloco, cowbell, pelo `tune=` e o `tone=`) e `riser` (o ruído que sobe, do tamanho da nota).

Cada timbre novo ganha a sua faixa no aviso de nota fora da faixa, e as opções dele aparecem nas Propriedades do estúdio.

### 3.4 A mesa de efeitos

Opções do `inst`, como o `reverb=` de hoje:

```text
inst lead  synth wave=saw echo=1/8. echo.mix=0.3   # o eco no tempo da música (aqui, a cada colcheia pontuada)
inst baixo bass  duck=bumbo                         # abaixa quando o bumbo toca: o bombear da música de pista
inst keys  fm    crush=8 drive=1.4                  # menos bits e saturação: o som gasto do lo-fi
inst nevoa pad   chorus=0.4                         # o tapete mais largo, ondulando
```

E o som gasto da música inteira, no `song`: `tape=0.3` (a fita que oscila de leve e perde o agudo) e `vinyl=0.2` (o chiado do disco).

A folha mostra o `duck=` (o volume do baixo descendo a cada bumbo), e o `--check` avisa quando o eco embola os instrumentos.

### 3.5 A harmonia e a forma

```text
song key=D mode=dorian                      # os modos: dorian, phrygian, lydian, mixolydian, locrian, e as menores harmonic e melodic
chords jazz : ii7 V13 Imaj7 VI7b9
section a bars=4 chords=jazz
  baixo  : walk 1/4                         # o baixo que anda: uma nota por tempo, chegando no acorde seguinte
  violao : strum 1/4                        # o acorde dedilhado, uma nota logo atrás da outra
  play tema up=2                            # o tema dois graus acima
section final bars=8 chords=jazz key=E tempo=96   # outro tom e outro andamento só nesta seção
section fim bars=4 chords=jazz tempo=96>70        # o andamento freando até o fim
```

- Os modos têm sete notas, então os graus continuam como hoje: o 3 do dórico é menor, o 4 do lídio fica meio tom acima. A pentatônica e a de blues têm menos notas. Elas entram depois, só para a melodia (`scale=pentatonic` no pattern), se fizerem falta.
- Os acordes ganham `11`, `13`, `7b9`, `7#9` e `m7b5`.
- Os geradores novos: `walk` (o baixo que anda) e `strum` (o acorde dedilhado).
- `play tema up=2` toca o tema mais alto (ou mais baixo, com `up=-2`), sem copiar o pattern.
- O andamento que muda mexe na música do jogo: a fila troca no compasso, e o compasso muda de tamanho (seção 7).

### 3.6 Para fora do Ferret

- **`--stems`:** um WAV por instrumento, todos do mesmo tamanho. Somados, dão a música (a sala vai junto, em cada um). Serve para mixar em outro programa e para o DJ.
- **`-o musica.mid`:** a música em MIDI: as notas de cada instrumento numa trilha, com o andamento e o tom. Serve para levar a música a um programa com instrumentos de verdade (piano, orquestra), sem o Ferret virar esse programa.

## 4. O que fica de fora

- **Gravar som, cortar e colar a onda, desenhar o volume com o mouse:** é o trabalho de um editor de áudio.
- **Tocar ao vivo, ou com um teclado MIDI ligado no computador:** o Ferret calcula a música antes e grava.
- **Voz e amostras de som (samples):** por enquanto, ficam de fora (seção 7).

## 5. Como fazer: pelo exemplo

**Etapa 0, o protótipo.** Escrever, com o Ferret de hoje, um exemplo curto de cada estilo da seção 2 (um lo-fi, um house, um chiptune, um ambiente e uma bossa) em `.claude/prototipos/estilos/`, cada um com a folha de conferência. Você ouve e diz o que mais falta em cada um. A tabela da seção 2 vira uma lista ouvida, e a ordem das etapas sai dela.

Depois, cada etapa:

- é uma versão (0.9.0, 0.10.0…) e espera o seu "pode fazer";
- pega um exemplo da etapa 0 e faz ele soar como o estilo; no fim, ele vai para `exemplos/` e para a página;
- ganha casos em `test/casos/`, e os avisos novos ganham casos em `test/casos/erros/`;
- leva o estúdio junto: as opções novas nas Propriedades e no Mixer;
- e leva o guia junto: a referência, a ajuda da linha de comando e da página, o README e um capítulo novo, "7. Outros estilos", com um exemplo por estilo.

A ordem que eu recomendo, se a etapa 0 não disser outra coisa:

1. **O balanço e o ritmo** (3.1): é pequeno, custa pouco para a página e muda muito o lo-fi, o jazz e a música de pista.
2. **O som que muda aos poucos** (3.2): é o que mais falta na música de pista e na trilha.
3. **Mais timbres** (3.3): é o maior trabalho, e abre o chiptune, o pop e o lo-fi.
4. **A mesa de efeitos** (3.4).
5. **A harmonia e a forma** (3.5).
6. **Para fora do Ferret** (3.6): é pequeno, e pode vir antes se o DJ tiver pressa.

## 6. Riscos

- **A página mais lenta.** Vozes a mais (sete serras desafinadas), o filtro que muda a cada amostra e um eco por instrumento custam conta. A página guarda as notas já calculadas de cada instrumento, e isso continua. Cada etapa mede quanto tempo um compasso leva, antes e depois.
- **A linguagem crescer demais.** Quem começa deve continuar escrevendo cinco linhas e ouvindo. Por isso, cada palavra nova tem um padrão que soa bem, e o guia só fala dela depois dos seis capítulos de hoje.
- **A música do jogo.** O tom e o andamento por seção mexem na fila do Godot e no loop. Cada palavra nova precisa funcionar na música do jogo, ou dar um aviso claro no `-o musica.tres`.
- **O sorteio.** A nota que toca às vezes e o tempo solto saem do `seed=`, com o nome e a posição da nota, como hoje. O mesmo arquivo continua dando o mesmo WAV, byte a byte.

## 7. O que falta decidir

1. **Começar pela etapa 0?** Recomendo que sim: os exemplos ouvidos dizem a ordem melhor que a tabela da seção 2.
2. **Quais estilos entram na etapa 0?** Recomendo lo-fi, house, chiptune, ambiente e bossa: juntos, eles passam pelas seis frentes.
3. **Os timbres: máquinas que se ajustam (`synth`, `fm`) e nomes prontos, ou só nomes prontos?** Recomendo os dois: o nome pronto para começar, as opções para quem quer mexer.
4. **O som que muda aos poucos: só de uma ponta à outra da seção (`a>b`), ou com pontos no meio?** Recomendo começar com `a>b` na seção, que já faz a subida e o crescendo. Pontos no meio, só se fizerem falta.
5. **As amostras de som (samples) continuam de fora?** Recomendo que sim, por enquanto: sem elas, o `.ferret` é tudo o que a música precisa, e ela sai igual em qualquer lugar.
6. **O andamento que freia (`tempo=96>70`) na música do jogo.** Recomendo aceitar o andamento por seção no jogo, e o andamento que muda aos poucos só fora dele, com um aviso no `-o musica.tres`.
7. **O `--stems`: um arquivo por instrumento ou por camada?** Recomendo por instrumento. As camadas já saem separadas na música do jogo.
8. **O MIDI entra?** Recomendo que sim, numa etapa pequena: é a porta para os instrumentos de verdade, sem o Ferret virar editor.

**As decisões (10/12/2026):** você pediu todas as etapas de uma vez ("pode fazer todas as etapas, comitar e enviar"). Valem as recomendações da lista acima, e a ordem da seção 5.

## 8. Como ficou

### Etapa 0: os cinco estilos com o Ferret de hoje

Os cinco exemplos estão em `.claude/prototipos/estilos/` (`lofi`, `house`, `chiptune`, `ambiente`, `bossa`), cada um com a folha de conferência. Todos passam no `--check` sem aviso, menos um entendido: no ambiente, a harpa fica 17 dB abaixo do sino nos compassos 7 e 8, e ela é mesmo o fundo. O cálculo leva de 1,8 s (chiptune, 22 s de música) a 4,9 s (house, 46 s): é a medida de antes, para o risco da página mais lenta.

A tabela da seção 2 se confirmou. Cada exemplo diz, no comentário do alto, o que foi contornado:

- **O balanço:** no lo-fi, o chimbal em `step=1/12` (tercinas) dá o balanço, mas cada compasso vira doze passos (`x . x x . x x . x x . x`), e o tema, escrito em colcheias, fica reto.
- **O acorde num ritmo:** na bossa, a batida do violão foi escrita à mão: três linhas (uma por voz do acorde), oito compassos, dezesseis passos cada, com o nome de cada nota. O `chord 1/8` só repete por igual. O baixo também foi escrito acorde por acorde, porque um pattern não segue o acorde. **Isso é o que mais pesa, e não estava no plano:** a frente 3.5 ganha o gerador com ritmo (`chord x . . x . . x . …`) e os passos que seguem o acorde.
- **O crescendo:** na house, a subida é um rufo que só cresce pelo `X`, e a folha mostra o volume caindo uns 8 LUFS nela, em vez de subir.
- **O eco no tempo:** no ambiente, ele é uma segunda caixinha que toca o mesmo tema uma colcheia depois, escrito de novo à mão.
- **A onda do videogame:** no chiptune, a melodia é um pad de uma voz sem filtro, uma serra crua. A onda quadrada só existe no `sfx`.

### 0.9.0: o balanço e o ritmo

- **`swing=`** no `song`, no `pattern`, numa linha ou num gerador (de 0.5 a 0.75). No `song`, ele vale na grade de `swing.step=` (`1/16`, o padrão): as semicolcheias balançam e as colcheias ficam no lugar, então todas as linhas da música balançam juntas, sem uma tropeçar na outra. Num pattern, numa linha ou num gerador, ele vale nos passos dele. Só balançam os passos de `1/8` ou menores.
- **`x3`** (de 1 a 16 batidas no passo), **`x?`** e **`x?0.3`** (também nas notas: `5?`), sorteados de novo em cada volta, pelo instrumento e pelo lugar na música. As batidas de um `x3?` vão juntas.
- **`euclid 3 8`** (e o giro, `euclid 3 8 2`) é a linha inteira de uma bateria; o ciclo repete até fechar compassos inteiros (até quatro).
- **`loose=`** (até 50 ms) sorteia, nota a nota, um pouco antes ou depois. Uma nota nunca passa para o compasso de antes, então o loop e os trechos do jogo continuam cortando no compasso.
- **O tempo escrito fica guardado** (`tq`): o `fixar em pattern` usa a grade, e leva o `swing=` e o `loose=` do gerador para o pattern novo, então ele continua soando igual.
- **No estúdio:** os controles **balanço** e **tempo solto** nas Propriedades da música, de um pattern e de um gerador; a grade da bateria mostra o `3` do `x3` e o `?` do `x?` (e o clique guarda o resto: `x3` vira `X3`), e a linha do `euclid` aparece para ver, com as batidas que ele espalha. Consertei também dois testes do campo do pattern (a oitava e a força), que tinham perdido as barras e recusavam tudo.
- **O exemplo do lo-fi** (`exemplos/lofi.ferret`) está na página, e o guia ganhou o capítulo 7, "Outros estilos", com o balanço e o euclid.
- **Nada mudou no que existe:** as referências de todos os exemplos e casos continuam iguais, byte a byte. O caso `balanco` confere as notas novas, e quatro casos de erro conferem as mensagens.

O som do balanço espera o seu ouvido: o lo-fi, na página.

### 0.10.0: o som que muda aos poucos

- **Uma opção do timbre numa linha da seção vale só ali:** no fim da linha do gerador (`tapete : chord hold cut=900>5000`) ou numa linha só do timbre, sem gerador (`caixa : vol=-22>-8`), que vale também na bateria. Vale toda opção do timbre daquele instrumento, e mais `vol=`, `pan=` e `reverb=`. O número escrito é o valor, e não uma soma: fora da seção, volta o do `inst`.
- **`a>b` vai de um ao outro ao longo da seção** (ficou só `a>b`, como a recomendação 4: pontos no meio, só se fizerem falta). A frequência (`cut=`, `tune=`) anda por igual em notas, como o ouvido sente; o resto, em linha reta. O `voices=` anda de voz em voz.
- **Cada opção anda do seu jeito:** o `vol=`, o `pan=` e o `reverb=` giram como um botão na mistura, a cada 16 amostras, e a troca na virada de uma seção leva 10 ms, sem estalo. O `cut=` e o `res=` andam dentro da nota, então um acorde segurado abre aos poucos (o pad e o baixo ganharam o filtro que anda). As outras valem nota a nota, pelo começo da nota.
- **A memória das notas** (a página não recalcula o que não mudou) leva as opções da seção na conta, e os trechos do jogo (`-o .tres`) somam a música de novo, amostra por amostra: a conta da mistura segue as amostras da música inteira, e a cauda de um trecho segue o timbre da música depois dele. O teste do jogo ganhou o caso `subida`, com seções repetidas (e o teste aprendeu a achar o trecho `subida_2`).
- **Na música com loop, um aviso** quando quem soa no fim e no começo do loop volta para outro timbre de uma vez, e essa troca não acontece dentro da música (aí ela já se ouve). Quando a mesma seção começa e termina o loop, o aviso diz que a subida recomeça a cada volta.
- **Para conferir sem ouvir:** a folha de conferência ganhou uma faixa por opção que muda, com a curva ao longo da música (na cor do instrumento onde a seção escreve, cinza onde vale o do `inst`); o `--at 14` diz de quanto a quanto ela vai naquele compasso; o `--diff` diz o que mudou no timbre das seções. Os JSON de antes continuam iguais (o campo `tone` só aparece quando tem curva).
- **No estúdio:** a linha só do timbre ganhou o seu painel nas Propriedades, e a linha do gerador ganhou o mesmo bloco: um campo para cada opção escrita (um número, ou dois com `>`) e "mudar nesta seção", que escreve mais uma com o valor do `inst`. O "fixar em pattern" leva a curva para uma linha só do timbre, e o som fica igual.
- **Um conserto na página:** a fonte do código juntava `>-` numa seta (`vol=-10>-4` parecia "−10 até 4"). As ligaduras da fonte ficaram desligadas no código.
- **O exemplo do house** (`exemplos/house.ferret`) tem a intro que abre, a subida com o filtro, o tapete e a caixa crescendo, e o riff na volta da batida; o capítulo 7 do guia ganhou "O som que muda aos poucos". O que existe continua igual, byte a byte.

O som da subida espera o seu ouvido: o house, na página.

### 0.11.0: mais timbres

- **As duas máquinas, como a recomendação 3:** o `synth` (uma onda ou duas juntas, `wave=saw+square`; várias vozes com `voices=`, `detune=` e `width=`; o `duty=` da quadrada; o envelope `attack`, `decay`, `sustain`, `release`; o filtro do `bass` com `cut=`, `res=` e `env=`; `glide=` e `vibrato=`) e o `fm` (`ratio=` e `index=`: a nota forte fica mais brilhante, e o brilho cai junto com o volume).
- **Os nomes prontos:** `lead`, `strings` e `chip` são o `synth` com as opções escolhidas; `keys` e `organ`, o `fm`. Cada opção escrita muda só ela (`inst baixo chip wave=triangle`). O `wave=noise` faz o ruído afinado, que a nota colore: a caixa do chiptune.
- **A bateria nova:** `tom`, `cymbal`, `shaker`, `perc` (de 0, a pele da conga, a 1, o metal do cowbell, sem afundar no meio) e `riser`, que sobe do tamanho da nota: `x - - -` segura a batida, como numa nota.
- **O `glide=` olha a nota de antes do mesmo instrumento** (num acorde, a mais perto). Ele não conta como salto no aviso do loop. O `wave=` numa seção vale a seção inteira (`wave=saw>square` é erro), e o aviso do loop sabe o que cada nome pronto já escolhe: `wave=square` num `chip` não é troca.
- **Os volumes começam parecidos:** cada timbre novo, sozinho, com `vol=0`, soa perto de −18 LUFS, medido com a mesma frase (os de acorde com o acorde segurado). Dois consertos de som que só os timbres novos têm: a quadrada estreita (`duty=0.25`) e a FM com `ratio=1` tinham um nível parado, que o envelope virava um baque grave; os dois saíram.
- **Cada timbre novo tem a sua faixa** no aviso de nota fora da faixa, e as Propriedades do estúdio mostram as opções de cada um, com o padrão do nome pronto. O `wave=` é uma escolha, também na linha da seção.
- **O exemplo do chiptune** (`exemplos/chiptune.ferret`) só usa o `chip`, até no baixo e no ruído da caixa; o capítulo 7 ganhou "Os timbres de cada estilo", o 4 ganhou a tabela nova, e a referência tem cada opção. **O exemplo dos timbres mudou de propósito:** ganhou os timbres novos no fim (de 12 para 28 compassos), e por isso o volume medido da música inteira e o começo dele mudaram um pouco. O resto continua igual, byte a byte.

O som dos timbres novos espera o seu ouvido: o chiptune e o timbres, na página.

### 0.12.0: a mesa de efeitos

- **Na linha do `inst`, em qualquer timbre:** `echo=1/8.` (o eco no tempo da música: uma duração, pontuada ou de tercina, com `echo.mix=` e `echo.feedback=`; cada volta sai mais escura e sem o grave), `duck=bumbo` (com `duck.amount=`: abaixa quando o outro toca e volta até a batida seguinte), `chorus=`, `crush=` (bits) e `drive=`. No `song`, `tape=` (a altura que oscila e o agudo que cai) e `vinyl=` (o chiado e os estalos, sorteados pelo `seed=`).
- **Onde cada um age:** o `crush=` e o `drive=` nota a nota, medidos pelo volume do timbre (o mesmo `drive=2` soa igual com qualquer `vol=`); o eco e o chorus no canal do instrumento, antes do `vol=`; o duck no volume; a fita e o vinil na música inteira, depois da sala. Numa seção valem o `echo.mix=` (um botão, como o `vol=`: o eco que cresce), o `drive=` e o `crush=`; o resto vale o instrumento inteiro, e o Ferret avisa.
- **No jogo e no loop:** todos os efeitos seguem o relógio da música. O chorus e a fita ondulam um número inteiro de vezes por compasso, então o loop emenda; o duck conta as batidas de antes do trecho (num trecho do jogo) e as do fim do loop (no `_loop.wav`, como na segunda volta); o ruído do vinil é sorteado por amostra e só entra até o fim da música. Os trechos do jogo somados dão a música: o teste do jogo ganhou o caso `mesa`. A cauda cresce quando o eco leva mais tempo para sumir que a sala.
- **Para conferir sem ouvir:** a folha ganhou uma faixa para cada instrumento com `duck=` (o volume descendo a cada batida), e o `--check` avisa quando o eco embola (cada nota volta por cima de umas seis notas diferentes ou mais), e quando falta o `echo=` ou o `duck=` de uma opção escrita.
- **No estúdio:** as Propriedades de cada instrumento ganharam "A mesa de efeitos" (o `echo.mix=` e o `echo.feedback=` só aparecem com o eco; o `duck.amount=`, com o duck), e as da música, a fita e o vinil. Mudar a mesa não calcula as notas de novo.
- **O custo:** medido em 20 segundos de som, o chorus, o eco, a fita e o vinil levam de 40 a 90 ms cada (a sala leva 520 ms). O `drive=` nota a nota é o mais caro, e só quando é escrito. Uma música sem a mesa calcula como antes.
- **O exemplo do ambiente** (`exemplos/ambiente.ferret`), tirado da etapa 0: o eco no tempo no lugar da segunda caixinha escrita à mão, os tapetes com chorus e a fita. O capítulo 7 ganhou "A mesa de efeitos", com a pista que bombeia e o lo-fi gasto. O que existe continua igual, byte a byte.

O som da mesa espera o seu ouvido: o ambiente, na página, e os dois exemplos do capítulo 7.

### 0.13.0: a harmonia e a forma

- **Os modos:** `song key=D mode=dorian` (e `phrygian`, `lydian`, `mixolydian`, `locrian`, as menores `harmonic` e `melodic`, e `major` e `minor`). São sete notas, então os graus continuam valendo; os nomes das notas escolhem o `#` ou o `b` pelo tom maior que tem as mesmas notas (o ré dórico escreve F#, como o dó maior). A pentatônica e a de blues ficaram para depois, como o plano dizia.
- **Os acordes do jazz:** `11` (sem a terça no maior), `13`, `7b9`, `7#9` e `7b5` (o `m7b5`, que também se escreve `ø`), em graus e com nome. Os acordes de antes continuam iguais.
- **Os geradores novos:** `walk 1/4` (o baixo sobe pelas notas do acorde e chega meio tom ao lado da fundamental seguinte; no fim da seção, a do primeiro acorde da seção seguinte do `arrange`) e `strum 1/4` (o acorde com as notas uma logo atrás da outra, 12 ms, e de cima para baixo no contratempo).
- **O gerador com ritmo**, o que mais pesou na etapa 0: `chord x . . x . . x . . . x . x . . .` toca o acorde de cada compasso no ritmo escrito (`X` forte, `-` segura), e vale também no `strum` e no `root`. Os passos de um compasso dão o tamanho do passo; com `|`, vários compassos, que se repetem.
- **Os passos que seguem o acorde:** `pattern baixo follow=chord` faz o `1` ser a fundamental do acorde de cada compasso, e o `3`, o `5` e o `7`, as notas dele. A linha de baixo da bossa, que era escrita acorde por acorde, virou `baixo : 1 - - 5 5 - - .`.
- **`play tema up=2`** sobe o tema dois graus na escala do tom (as notas com nome sobem junto; a bateria fica).
- **O tom e o andamento de uma seção:** `section b key=E mode=lydian tempo=100`, e `tempo=96>72`, que anda em linha reta de um ao outro. As notas são escritas no tempo da música e depois vão para o relógio; quem conta os compassos (a folha, o `--at`, o `--info`, o estúdio, a página) usa a tabela dos começos dos compassos. Sem `tempo=` nas seções, as contas são exatamente as de antes. O balanço e o tempo solto contam no andamento de cada compasso; o eco no tempo e o chorus seguem o do `song`.
- **Na música do jogo**, como a recomendação 6: cada trecho leva o andamento da sua seção no `.import`, e o trecho com `tempo=a>b` leva o andamento que dá o tamanho certo dele, e o `-o musica.tres` avisa que a troca no meio dele não cai no compasso. O teste do jogo ganhou o caso `forma` (os trechos somados dão a música, também com o andamento que freia).
- **No estúdio:** a música ganhou o modo; a seção, o tom, o modo e o andamento só dela; o `play`, os graus acima; o pattern, "os graus: no tom ou no acorde"; e a lista dos geradores, o `walk`, o `strum` e os ritmos. O `fixar em pattern` entende o ritmo (o `-` vira `-`) e o `walk`; o `strum` não vira pattern, e o Ferret diz por quê.
- **O exemplo da bossa** (`exemplos/bossa.ferret`), tirado da etapa 0: o violão e o baixo sem uma nota escrita à mão, o ganzá no `shaker` e o `V13` e o `VI7b9`. O capítulo 7 ganhou "A harmonia e a forma", com a bossa e um jazz em ré dórico que muda de tom e freia no fim. O que existe continua igual, byte a byte.

O som espera o seu ouvido: a bossa, na página, e os dois exemplos do capítulo 7.

### 0.14.0: para fora

- **`--stems`**, como a recomendação 7: um arquivo por instrumento que toca, no formato do `-o` (`.wav`, `.ogg`, `.mp3`), na pasta `musica_stems/`, todos do tamanho da música. Cada instrumento passa sozinho pela sala, pela fita e pelo tratamento final da música, com o mesmo ganho e a mesma curva do limitador (o limitador agora guarda a curva dele, sem mudar o som). Somados, dão a música: o Ferret soma, compara e diz "somados, dão a música" (nos exemplos, a diferença fica perto de −135 dB). O chiado do vinil é um canal só dele, o `_vinil`. Custa umas três vezes o tempo da música, porque cada instrumento passa pela sala sozinho; os canais saem um de cada vez, para não guardar todos juntos.
- **`-o musica.mid`**, como a recomendação 8: uma trilha por instrumento, com o nome dele, e a trilha do andamento, com o compasso, a armadura (também a de cada seção com `key=`) e o nome de cada seção (a do loop leva "(loop)"). O andamento de cada seção vai junto; o `tempo=a>b` muda a cada semicolcheia, com o mesmo relógio do Ferret. Cada nota cai no instante em que o Ferret toca, com o balanço e o tempo solto. A bateria vai no canal 10, numa nota do General MIDI para cada peça (o `riser` não tem, e fica de fora, com um aviso na saída); os outros instrumentos ganham o instrumento do General MIDI mais perto, e o `vol=` e o `pan=` viram o volume e o pan da trilha. O MIDI não calcula o som: sai na hora.
- **Na página:** Arquivo › Baixar MIDI, o mesmo arquivo da linha de comando. O `--stems` ficou só na linha de comando: baixar vários arquivos de uma vez, no navegador, pede uma permissão a cada um.
- **Os testes:** o `test/saidas.js` soma os canais da mesa (com a fita, o vinil, o duck e o eco) e confere a música; e lê de volta o MIDI de cada exemplo e do caso da forma, conferindo cada nota (o instante, até 3 ms, e a altura), os canais, o compasso, as armaduras e as seções. Os md5 ficam em `test/ref/saidas/saidas.json`. A linha de comando ganhou os comandos `midi-…`, `stems-json` e as recusas (`--stems` com `.tres`, com `.mid` e numa conferência).
- O que existe continua igual, byte a byte.

O plano está feito. O som de cada etapa espera o seu ouvido; o MIDI e os canais, um programa de fora (abrir o `.mid` num programa de música e pôr os canais lado a lado).
