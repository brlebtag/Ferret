# Ferret: dá para fazer uma linguagem de música por código?

Uma análise para decidir se vale começar. Nada aqui foi feito ainda: é a proposta, os riscos e o que falta decidir.

## Resposta curta

**Dá, e vale a pena.** Metade do trabalho difícil já está resolvida no Weasel: o jeito de trabalhar (planos, versões, testes), o editor sem dependências, a linha de comando, a exportação para o Godot e o costume de dar ao Claude ferramentas para conferir o próprio trabalho.

O difícil não é tocar a música. **O difícil é o Claude não ouvir.** O vídeo diz isso com todas as letras, e é aí que o Ferret pode ser melhor do que a ferramenta do vídeo. Pela minha análise, o centro do projeto não é a linguagem: são os "ouvidos", ou seja, comandos que transformam som em coisas que o Claude consegue ler (texto e imagem).

## O que o vídeo mostra sobre a música

O vídeo usa um "framework de música procedural" que o autor está fazendo (chamado no fim de *music asset forge*). Os pontos que importam, com o tempo do vídeo:

- **[02:54]** A música e os efeitos sonoros saem de código, sem IA de geração de música.
- **[11:16]** A música ficou pronta **antes de tudo** e quase sem retrabalho. O autor aprovou as faixas ouvindo só um pedaço.
- **[11:58]** Uma faixa saiu pior: ficou "meio confusa".
- **[12:05]** A música inteira é **um arquivo JSON**: texto puro. O agente mexe no volume e no timbre e sintetiza o som, mas não ouve. Quem ouve e julga é o autor.
- **[12:28]** Os efeitos (morte, comemoração) saíram em MP3 e WAV, e foram aprovados.
- **[32:20]** A trilha do próprio vídeo também foi feita com a ferramenta.

E três coisas do resto do vídeo que valem para o som:

- **[14:17]** O agente deu o estudo de arte "como concluído" sem estar. **[17:05]** As capturas de tela dele pareciam boas, e o jogo não estava. *Lição: o agente precisa de uma conferência que não dependa da opinião dele.*
- **[19:00]** Pediram a interface pela ferramenta de assets, e o agente fez tudo à mão no Godot, que saiu serrilhado. *Lição: o caminho certo precisa ser o mais fácil; se exportar para o Godot dá trabalho, o agente improvisa.*
- **[21:00]** O trabalho todo de uma vez gastou as cotas de duas contas. *Lição: crescer por etapas, como o Weasel cresceu.*

### O que eu tiro disso

1. **Música por código funciona melhor que arte por código para a IA.** Faz sentido: nota, compasso, escala e acorde são regras fechadas e muito documentadas. O modelo erra pouco no que é símbolo. Ele erra no que é percepção: timbre, mixagem e "está confuso".
2. **"Confusa" é o defeito de quem escreve sem ouvir:** notas demais, instrumentos brigando na mesma faixa de frequência, a melodia sumindo no meio. **Isso dá para medir.** Uma ferramenta pode dizer "compassos 9 a 12: três instrumentos entre 200 e 600 Hz, a melodia some".
3. **JSON é um formato ruim para escrever música.** É comprido, o erro não diz linha e coluna, e uma mudança pequena vira um diff enorme. Uma linguagem curta, de uma ordem por linha como o Weasel, resolve isso.
4. **O vídeo não mostra o formato.** O Weasel foi reconstruído a partir dos quadros de um vídeo; aqui não há código na tela para copiar. A linguagem seria desenho nosso, o que é bom: dá para pensar nela desde o começo para o Claude.

## Por que uma linguagem nova

Já existem muitas linguagens de música. Nenhuma junta o que o Ferret precisa:

| O que existe | No que é boa | Por que não basta |
|---|---|---|
| Strudel, TidalCycles | A melhor escrita de ritmo que existe (a "mini-notação") | Feita para tocar ao vivo, em loop. Não pensa em seções, transições e jogo. O Strudel é AGPL. |
| Sonic Pi, SuperCollider, ChucK, Csound | Muito poderosas | Precisam de um servidor de áudio instalado. Gravar em arquivo, sempre igual, não é o foco. |
| ABC, LilyPond, MusicXML | Partitura | Não dizem nada sobre timbre e mixagem. |
| MML (a dos jogos antigos) | Curta, boa para chiptune | Limitada a um som só. |
| sfxr, jsfxr, ZzFX | Efeitos sonoros com poucos números | Só efeitos; bom modelo para essa parte. |
| O JSON do vídeo | Funciona | Comprido, sem erros com linha, difícil de revisar. |

O espaço do Ferret: **texto curto + som sempre igual (determinístico) + exportação pronta para o Godot + ferramentas para o Claude "ouvir".**

Vale pegar emprestado o que os modelos já conhecem bem: a grade de ritmo da mini-notação, nomes de acordes (`Dm7`) e graus romanos (`i VI III VII`). O Claude erra menos numa escrita que ele já viu muitas vezes.

## Como seria a linguagem (rascunho)

No mesmo jeito do Weasel: uma ordem por linha, opções `nome=valor`, `#` para comentário, palavras-chave em inglês e nomes em português.

```
# Floresta — tema do primeiro bioma, em loop
song tempo=84 key=Dm meter=4/4 seed=7 target=-16lufs

# os timbres: tudo sintetizado, nada de amostra
inst caixinha pluck bright=0.7 decay=1.4 reverb=0.35 pan=-0.2
inst baixo    saw   cut=500 release=0.15 mono
inst nevoa    pad   voices=5 detune=14 attack=1.8 release=2.5 cut=1600 reverb=0.6
inst bumbo    kick  tune=48
inst palma    clap  reverb=0.2
inst chiado   hat   decay=0.04

# a harmonia em graus da escala, um acorde por compasso
chords verso : i VI III VII
chords ponte : iv i V V

# ritmo em grade: x toca, . espera; 16 passos = 1 compasso
pattern batida
  bumbo  : x . . . . . . . x . x . . . . .
  palma  : . . . . x . . . . . . . x . . .
  chiado : . . x . . . x . . . x . . . x .  vel=0.3..0.6

# melodia em graus (1 = ré); - segura, . pausa, | fecha o compasso
pattern tema step=1/8 oct=5
  caixinha : 5 - 4 3 2 - - . | 3 4 5 7 5 - - -

section intro bars=4 chords=verso
  nevoa    : chord hold
  caixinha : arp up 1/8 oct=4 vel=0.4

section a bars=8 chords=verso
  nevoa : chord hold
  baixo : root 1/4
  play batida tema

section b bars=4 chords=ponte
  nevoa : chord hold
  baixo : root 1/8
  play batida

arrange intro a a b a loop=a
```

Algumas escolhas de propósito:

- **Melodia em graus da escala, não em notas.** `5 4 3` em ré menor é lá, sol, fá. Mudar o tom é trocar uma palavra, e é difícil tocar uma nota errada sem querer.
- **O `|` é conferido.** Se um compasso do tema tiver 9 colcheias num 4/4, o `--check` avisa. É o erro mais comum de quem escreve música sem ouvir.
- **`seed=`** faz as variações (força das notas, pequenos atrasos "humanos") saírem sempre iguais, como o `rand(x)` do Weasel.

### Música de jogo

A parte que nenhuma das linguagens acima tem, e onde o Ferret encaixa no seu fluxo do Godot:

```
# a música muda com o jogo: camadas que entram e saem no compasso certo
layer calma  : nevoa caixinha
layer perigo : batida baixo fade=1bar

# um toque curto por cima, quando acha um item
stinger achou : caixinha 1 3 5 8 step=1/16

# efeitos: um som curto, com variações para não repetir
sfx morte  noise+saw pitch=600>80 time=0.6 cut=2000>200
sfx coleta square pitch=880>1320 time=0.12 variations=5
```

O Godot 4.3 em diante já tem as peças para isso: `AudioStreamSynchronized` (camadas que tocam juntas), `AudioStreamInteractive` (trocar de trecho no próximo compasso, com transição) e `AudioStreamRandomizer` (um efeito com variações). O Ferret exportaria os trechos em OGG, com o andamento e os compassos no `.import`, e o `.tres` montado, do mesmo jeito que o Weasel entrega a cena pronta.

### Weasel e Ferret, lado a lado

| Weasel | Ferret |
|---|---|
| `canvas` | `song` (andamento, tom, compasso, sorteio) |
| `palette` | `inst` (os timbres) |
| `layer` | uma faixa (`caixinha : …`) |
| `component` | `pattern` |
| `anim` e `key` | `section` e `arrange` |
| `variant` | `layer` de intensidade |
| cena do Godot (`.tscn`) | música interativa do Godot (`.tres`) |
| `--check`, `--info`, `--at`, `--diff`, `--contact` | os mesmos, para som (abaixo) |

### A linha de comando

```
ferret floresta.ferret -o floresta.wav            # a música inteira
ferret floresta.ferret --check                    # erros e avisos
ferret floresta.ferret --contact -o folha.png     # a folha de conferência
ferret floresta.ferret -o godot/floresta.tres     # trechos em OGG + música interativa do Godot
```

## O centro do projeto: dar ouvidos ao Claude

O Claude não ouve, mas **lê texto e vê imagem**. Então o Ferret transforma o som nas duas coisas. São os mesmos comandos que já ajudam no Weasel, agora para música:

| Comando | O que ele responde |
|---|---|
| `--check` | Erros e avisos: compasso que não fecha, nota fora do alcance do instrumento, nota fora da escala num tempo forte, estouro (clipping), volume final longe da meta, estalo na emenda do loop, notas demais ao mesmo tempo, instrumentos brigando na mesma faixa de frequência. |
| `--contact` | **A folha de conferência:** uma imagem com as notas de cada faixa (piano roll), o espectrograma, a curva de volume, e as seções e os acordes escritos por cima. Olhando, o Claude vê onde a música está cheia, vazia, aguda ou embolada. |
| `--info` | Duração, compassos, seções, o volume de cada faixa, a faixa de frequência que cada instrumento ocupa. |
| `--at 0:42` ou `--at bar=9` | Que linhas do arquivo tocam nesse ponto. É assim que "o compasso 9 está estranho" vira uma linha do código. |
| `--diff antes.ferret` | O que mudou: notas, volume, espectro. |
| `--listen` (novo) | Analisa o som pronto e escreve o que de fato soa: os acordes, o andamento, o brilho, a densidade de cada compasso. E compara com o que o código pediu. Pega o pad desafinado que deixa o acorde ambíguo. |
| `--compare ref.ogg` (novo) | Põe lado a lado o espectro e o volume de uma música de referência (do jogo que inspira). |

Exemplos de avisos, no jeito do Weasel (arquivo, linha, coluna e o que fazer):

```
floresta.ferret:22:14 aviso: o compasso 2 do tema tem 9 colcheias, e o 4/4 pede 8. Tire uma nota ou junte duas.
floresta.ferret:30:3 aviso: compassos 9 a 12: nevoa, baixo e caixinha tocam juntos entre 200 e 600 Hz, e a melodia some. Suba a caixinha uma oitava (oct=6) ou corte o grave da névoa (low=300).
floresta.ferret:41:1 aviso: o loop estala na emenda: a névoa ainda soa quando a música volta ao começo. Use um release= menor ou tail=wrap.
floresta.ferret: aviso: volume final −11 LUFS, a meta é −16. O limitador está apertando 4 dB: baixe o vol= da batida.
```

O segundo aviso é exatamente a faixa "confusa" do vídeo, pega antes de alguém ouvir.

**O que nenhum comando resolve:** gosto. Se a música combina com a cena, se emociona, se é a música certa. Você continua ouvindo. O ganho é outro: você só ouve **depois** que os erros técnicos sumiram, e responde pelo número do compasso ("9 a 12 confuso"), que o `--at` transforma em linha. Por isso o editor mostra os compassos, toca a partir de um compasso, repete um trecho e tem mudo e solo por faixa.

### Timbres aprovados uma vez

Uma ideia que sai direto do vídeo: o modelo acerta nota e erra timbre. Então o Ferret deve vir com uma **biblioteca de timbres prontos** que **você aprovou de ouvido**. O Claude compõe com eles e quase nunca desenha um timbre do zero. É o mesmo papel do `finish` e dos estilos no Weasel: a parte que depende do olho (aqui, do ouvido) fica numa receita testada.

## O que dá para aproveitar do Weasel

- **O jeito de trabalhar:** planos, uma versão por etapa, o "pode fazer", testes de regressão, guia que acompanha cada mudança, mensagens em português com linha e coluna.
- **Código que já existe:** ler e escrever WAV (`js/audio.js`), o `.zip` (`js/zip.js`), o jeito da linha de comando (`--watch`, `-e`, entrada padrão), o servidor local com `--dir` (`cli/web.js`), o ffmpeg do vídeo (para OGG e MP3) e o `--godot-check` (para conferir o `.tres` no próprio Godot).
- **As regras:** mesmo arquivo, mesmo som, byte a byte; editor que abre direto do `index.html`, sem dependências.
- **Uma ponte com o filme do Weasel:** hoje o `audio` do filme toca um `.wav`. Ele poderia aceitar um `.ferret` e gravar a trilha junto com o vídeo.

## Riscos

1. **A qualidade do timbre é o maior risco.** Som 100% sintetizado fica bonito em estilos definidos: caixinha de música, pizzicato (corda dedilhada sintetizada), sopros por FM, pads, chiptune, ambiente, lo-fi. Fica ruim tentando imitar orquestra. Recomendo assumir uma estética desde o início. Para o "dark cute" do vídeo, essa lista serve bem. Amostras (WAV do usuário) ficam para depois. E o reverb faz metade do trabalho: vale investir num bom.
2. **Som sempre igual.** O som precisa ser calculado em JavaScript puro, não com os nós do Web Audio, que variam de navegador para navegador. O Node e o Chrome usam o mesmo motor (V8) e dão o mesmo resultado. O Firefox pode diferir no último dígito de um seno: uma tabela de seno própria resolve.
3. **Velocidade.** Três minutos em estéreo a 48 kHz são uns 17 milhões de amostras. JavaScript faz isso em segundos, mesmo com dezenas de vozes. No editor, cada seção é calculada numa thread separada e guardada; só o que mudou é calculado de novo.
4. **Formatos.** WAV sai em qualquer lugar (o código já existe). OGG e MP3 precisam do ffmpeg, então ficam na linha de comando, como o vídeo do Weasel. No navegador, WAV.
5. **Escopo.** O vídeo tentou tudo de uma vez e gastou as cotas. O Ferret deve crescer como o Weasel: por etapas, cada uma com seu "pode fazer".

## Caminho sugerido

0. **Protótipo com medidas** (fora do repositório). Um sintetizador com quatro timbres (dedilhado, pad, baixo, bateria), um reverb, a grade de ritmo e os acordes em graus. Sai um WAV de 30 segundos e o piano roll em PNG. Medidas: o tempo de cálculo, e você ouve e diz se o som serve. **É o portão:** se o timbre não agradar, nada mais importa.
1. **O núcleo da linguagem:** `song`, `inst`, `chords`, `pattern`, `section`, `arrange`; erros com linha e coluna; WAV; um `--check` básico; testes de regressão.
2. **Os ouvidos:** a folha de conferência, o volume em LUFS, os instrumentos que brigam, a emenda do loop, `--at`, `--diff`, `--info`.
3. **O editor web:** código e piano roll lado a lado, tocar a partir de um compasso, repetir um trecho, mudo e solo.
4. **Jogo:** trechos em OGG, a música interativa e os efeitos com variações no Godot, `--godot-check`.
5. **A skill `ferret` para o Claude, o guia** e a ponte com o filme do Weasel.

Em 09/12/2026, o [plano do estúdio](estudio.md) mudou o que vem depois da etapa 3: 4 é a mesa (o mesmo arquivo ao vivo, as vistas e os temas), 5 a conversa com o Claude (notas, pedidos de escuta, versões e travas, com a skill), 6 o estúdio, 7 o jogo (a antiga 4) e 8 o guia e a ponte.

Para ter uma ideia do tamanho: o Weasel foi da primeira versão à 1.126 em umas seis semanas (26/10 a 09/12, 230 commits). As etapas 0 a 2 parecem do tamanho das primeiras semanas dele. O resto cresce com o uso, como o Weasel cresceu.

## O que falta decidir

- **Só síntese no começo?** Recomendo que sim, com uma estética escolhida. Amostras depois.
- **Linguagem separada ou parte do Weasel?** Recomendo separada (o Weasel já tem 46 mil linhas e outro assunto), com o mesmo jeito e a ponte pelo `audio` do filme.
- **Melodia em graus ou em nomes de nota?** Recomendo graus por padrão (`5 4 3`) e nomes quando precisar (`A4 G4 F4`).
- **Música interativa do Godot já na primeira versão, ou depois?** Recomendo depois (etapa 4), mas pensando nela desde o começo: seções que fecham no compasso e loops sem estalo.
- **Tocar a partitura dentro do jogo, em tempo real?** Recomendo que não: o Godot recebe o som pronto. Calcular som em GDScript é lento, e o som pronto é o que foi conferido.

## Etapa 0: o protótipo (como ficou)

Está em `.claude/prototipos/etapa0/`. São umas 1.350 linhas de JavaScript, sem dependências para o som (a folha usa o `@napi-rs/canvas` já instalado no Weasel). Para rodar, dentro da pasta:

```
node ferret.js floresta.ferret
```

O comando gera em `saida/` o `floresta.wav` (a música com a cauda), o `floresta_loop.wav` (só a parte que repete, sem emenda), o `floresta.png` (a folha de conferência) e o `floresta.medidas.txt`.

**O que entrou:** um subconjunto do rascunho da linguagem (`song`, `inst`, `chords`, `pattern`, `section`, `arrange` com `loop=`), com acordes em graus ou com nome, melodia em graus (`7#,` = dó sustenido uma oitava abaixo, como no ABC) e o `|` conferido. Os timbres:

- `pluck`: corda de Karplus-Strong, afinada com um filtro passa-tudo;
- `bell`: caixinha de música, com parciais de dente de metal;
- `pad`: serras desafinadas, abertas no estéreo;
- `bass`: serra com uma oitava abaixo e filtro;
- `kick`, `snare`, `clap`, `hat`: bateria.

Depois das notas vêm um reverb de 8 linhas (FDN), o volume levado à meta em LUFS e um limitador com antecipação.

**As medidas:**

| Medida | Resultado |
|---|---|
| Tempo de cálculo | 33,5 s de áudio em ~2,3 s (15× mais rápido que tocar). Desses, ~0,7 s é a medição do volume de cada instrumento. O loop leva mais ~1,5 s e a folha ~1 s. |
| Mesmo arquivo, mesmo som | Sim: duas gerações deram o mesmo WAV byte a byte (mesmo md5). Testado só no Node (V8); o Firefox não foi testado. |
| Volume final | −16,0 LUFS (meta −16), pico −1,0 dBFS. O limitador quase não age (0,2 dB). |
| Loop | Sem estalo: salto de 0,013 na emenda, contra 0,098 dos saltos normais em volta. |
| Erros | No jeito do Weasel: `floresta.ferret:3:17 erro: "Q7" não é um acorde. Use graus (…) ou nomes (…)`. Avisos de compasso que não fecha e de instrumento que não toca. |

**Os "ouvidos" já pagaram a conta.** Sem ouvir nada, a folha e as medidas acharam três problemas na primeira versão, e os três foram corrigidos só lendo números e olhando a imagem:

1. **A mistura estava errada.** O bumbo (−17 LUFS) e o baixo (−19) ficavam 6 a 8 dB acima da melodia (−25), e o chimbal estava a −49, ou seja, inaudível. No espectrograma, o grave era um bloco amarelo. Primeiro os volumes padrão de cada timbre foram igualados (cada um sozinho perto de −16 a −17 LUFS). Depois os `vol=` da floresta foram ajustados, com a melodia por cima: caixinha −21, harpa −22, bumbo −22, baixo −23, névoa −24, palma −29, chimbal −31.
2. **O baixo pulava uma oitava** (ré 2 → si bemol 2), porque a fundamental era posta entre dó e si. O piano roll mostrou isso. Agora o `root` fica entre sol# 1 e sol 2.
3. **A medição de volume levava até 10 s.** Depois de cada batida, os filtros decaíam até números "subnormais", que o processador calcula até 100× mais devagar. Os restos minúsculos agora são zerados, e caiu para 0,7 s.

**O que ainda não se sabe, e é o portão:** se o som serve. Para ouvir:

- `timbres.wav` toca cada timbre sozinho, 5 segundos cada:
  - 0:00 caixinha
  - 0:05 harpa
  - 0:10 pizz
  - 0:15 névoa
  - 0:20 baixo
  - 0:25 bateria
- `floresta.wav` é a música.
- `floresta_loop.wav`, posto para repetir, serve para ouvir a emenda.

Para cada timbre, a resposta que ajuda é: serve, não serve, ou quase (e o que falta: "mais grave", "muito eletrônico", "a cauda é longa demais").

**O veredito:** "servem". Os oito timbres ficaram como estão, e a etapa 1 começou deles.

## Etapa 1: o núcleo (como ficou)

O protótipo virou o projeto, no molde do Weasel. O som não mudou na passagem: a floresta, o loop e os timbres saíram com o mesmo md5 do protótipo.

**O que entrou:**

- **O núcleo em `js/`** (`theory`, `lang`, `synth`, `fx`, `render`, `check`), umas 1.200 linhas, os mesmos arquivos no Node e no navegador.
- **A linha de comando** (`cli/ferret.js`): grava o WAV e o `_loop.wav`; `--check` mostra os avisos sem gravar; `-e`, entrada padrão, `-o`, `--no-loop`, `-q`. Sem dependências.
- **Os avisos novos:** nota fora da faixa boa do timbre, um instrumento que mal se ouve (com o `vol=` sugerido), o limitador apertando mais de 3 dB (com o compasso e o instrumento que pesa mais ali), um `-` que não segura nada, um pattern mais comprido que a seção, e tudo o que foi escrito e não toca. Os avisos que vêm antes de um erro também aparecem.
- **A página** (`index.html`, no GitHub Pages): o código, Tocar e Parar, Repetir o loop, os avisos clicáveis (levam à linha), onde a música está (compasso, seção e acorde), Baixar WAV e Baixar o loop. O código fica guardado no navegador. O som é calculado numa thread separada; aberta direto do disco, calcula na própria página.
- **Os testes** (`npm test`): os 2 exemplos e 7 casos comparados por notas e pelo md5 do WAV e do loop, 20 casos de erro e aviso (`# espera:`), a versão, os exemplos da página e o guia (cada exemplo do guia sem aviso, nem os do som; a referência falando de toda opção que o leitor aceita; os links).
- **A [referência](../guia/referencia.md)**, o README e o `CLAUDE.md`.

**As medidas:**

| Medida | Resultado |
|---|---|
| Mesmo arquivo, mesmo som | Sim, entre o Node e a página (Chrome): o mesmo SHA-256 na floresta e no loop. O Firefox ainda não foi testado. |
| Tempo, linha de comando | A floresta (33,5 s de áudio) em 2,5 s; com `--check`, 3 s. |
| Tempo, página | 4 a 10 s para a mesma floresta, variando de uma vez para outra. É lento: veja abaixo. |
| `npm test` | 14 s. |

**O que mudou em relação ao plano:**

- **A página veio antes.** O editor era a etapa 3, mas o GitHub Pages pedia uma página. Ela é simples de propósito: sem piano roll, sem mudo e solo, sem tocar a partir de um compasso. O resto da etapa 3 continua lá.
- **A folha de conferência ficou para a etapa 2.** O `--contact` do protótipo usa o `@napi-rs/canvas`, e a linha de comando do Ferret não tem dependências. Na etapa 2 ela volta, de outro jeito (um SVG, ou o canvas como dependência opcional).
- **O `mono` do baixo saiu.** O protótipo aceitava a opção, mas ela não fazia nada.

**O que ficou aberto:**

- **A página é 2 a 3 vezes mais lenta que o Node**, e varia muito. Duas causas prováveis: o loop é calculado de novo do começo da parte que repete (quase o dobro do trabalho), e cada instrumento ganha dois canais do tamanho da música inteira (na floresta, uns 300 MB pedidos à memória a cada cálculo). Na etapa 3, calcular por seção e guardar o que não mudou resolve as duas.
- **O Firefox:** conferir se dá o mesmo md5.
