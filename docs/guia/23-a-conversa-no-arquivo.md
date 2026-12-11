# 23. A conversa no arquivo

> **Parte 2 · O Ferret, tudo o que ele faz.** Este capítulo usa os comandos de conferir do [capítulo 22](22-conferir-sem-ouvir.md) (o `--at`, o `--diff`) e o `pattern` do [capítulo 17](17-nota-por-nota.md). Ele vem antes do capítulo 24 (*Para fora*), que leva a música para outros programas.

O Ferret foi feito para **duas pessoas no mesmo arquivo**: você, que ouve, e o Claude, que não ouve, mas lê o código, mede o som e olha a folha. Um aponta, o outro escreve; um pergunta, o outro responde.

Essa conversa não fica num chat que se perde. Ela fica **no próprio `.ferret`**, em linhas que o Ferret entende: o `note`, o `ask`, o `choose` e o `lock`. Nenhuma delas muda o som, menos o `choose`, que escolhe a versão que toca.

## Uma conversa inteira

```ferret
# A conversa num arquivo: duas versões do tema, uma trava, notas e pedidos
song tempo=96 key=Am seed=3

inst harpa pluck lock
inst sino bell
inst baixo bass

chords roda : i VI III VII

pattern tema step=1/8 oct=5 lock
  sino : 5 - 4 3 1 - - . | 6 - 5 4 3 - - .
pattern tema:b step=1/8 oct=5
  sino : 5 - 6 5 3 - - . | 4 - 3 2 1 - - .
choose tema a b use=b

section a bars=4 chords=roda
  harpa : arp up 1/8
  baixo : root 1/4
  play tema

arrange a loop=a

note 3..4 "a harpa some" done="subi a harpa e desci o sino"
ask 1..4 "o tema b canta mais que o a?" answer="sim"
note 2 "o baixo está alto"
ask 4 "o fim pede um sino mais longo?"
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=XZJLbuMwEET3PEVBs41sKP4gEUAEWeoC2bekHoewxGbYpCcBcpkcYk6Qiw0k2ovMkkXWY3WRv_CMQfyFoxJ8nkHxLbuLtBgzKRb9-y8rRkHime6QZ0KKdKE7eEmkYAQe3ShqVPxpORXEPh5x5g_7PEOZR7szxnlNeKUYCGHKwxmTDOeiqvOCnqepLHty74KeVI0ZXiWOiigjoYXDS4eu6_DSdcYESomjX3NBEwfbbB8gQ7KHAkchtzigxh47NKhRY4NPHFHjsGqr8oPV9v_RfoKOONxs-MQeNXa4v6GXwKJcMhF6ZGXbG6M8JCd-kSiq3aMMZpfBDK69tKAYkAOa7YPBtYcWUSSh2e4NECb6WNnGUIzkTwzCJBIsGeMlMXabzR4VXYkqM1cYxbOtNPcOtw3GyDo4yDpZZUjPaFZreWf0GMgnwkxO8ZYZAnqqQF7_cLSVurkqF94vlhKVNX1_gaZ0Ba60325ePggjz6XFlTiJP8lTZf4B&nome=guia-23-a-conversa-no-arquivo-1)


<!-- figura: roll largura=620 titulo="O que toca: a versão b do tema (use=b), a harpa e o baixo" -->
![A conversa no piano roll: o sino toca a versão b em cima, a harpa arpeja no meio e o baixo embaixo](img/23-conversa.svg)

O piano roll mostra só o que toca: a versão b do tema no sino, por cima, a harpa e o baixo. As notas, os pedidos e a versão a não aparecem, porque não tocam.

As quatro últimas linhas são a conversa. Há duas notas suas (uma já resolvida pelo Claude) e dois pedidos do Claude (um já respondido por você). No meio do arquivo, o tema tem duas versões, e a harpa e a primeira versão do tema estão travadas. As seções a seguir explicam cada linha.

## A nota: `note`

```text
note 2 "o baixo está alto"
note 9..12 "a harpa some aqui"
```

A **nota** é você apontando um trecho. Primeiro os compassos: um só (`note 2`) ou um trecho (`9..12`), contados como na folha de conferência. Depois o recado, entre aspas. Escreva o que você ouviu, com as suas palavras: "está alto", "some", "o fim está apressado". Quem lê descobre o porquê.

Na página, o botão **+ Nota** escreve a linha por você: ele usa os compassos que você escolheu na folha (arrastando por eles), ou o compasso que está tocando, e pede o recado.

## A resposta: `done=`

Quando o Claude resolve uma nota, ele escreve o que fez, na mesma linha:

```text
note 3..4 "a harpa some" done="subi a harpa e desci o sino"
```

O `done` sozinho (sem o texto) também vale. Depois, é a sua vez:

- **Ouça.** Se ficou bom, **apague a linha**. Quem apaga a nota é sempre você, depois de ouvir.
- Se não ficou bom, **tire o `done`**. A nota volta a ser do Claude, aberta. Na página, o botão **reabrir** faz isso.

Assim, uma nota nunca some sem que alguém tenha ouvido.

## O pedido: `ask` e `answer=`

O **pedido** é o contrário: o Claude perguntando a você.

```text
ask 1..4 "o tema b canta mais que o a?"
```

A resposta fica na própria linha, no `answer=`:

```text
ask 1..4 "o tema b canta mais que o a?" answer="sim"
ask 4 "o fim pede um sino mais longo?" answer="não, some no 3"
```

O Claude pergunta **só o que nenhuma medida responde**. Se o baixo cobre o sino, o `--check` diz; se o tema b é mais bonito que o a, só você diz. Na página, o pedido tem os botões **sim** e **não…**; o "não…" pede um recado (que pode ficar vazio), e a resposta vai para o `answer=`.

## As versões: `pattern nome:b` e `choose`

Às vezes não dá para decidir sem ouvir as duas. O Ferret guarda **versões** de um pattern lado a lado, com dois pontos e uma letra:

```text
pattern tema step=1/8 oct=5        a versão a (ou escreva pattern tema:a)
pattern tema:b step=1/8 oct=5      a versão b
choose tema a b use=b              as versões que existem, e a que toca
```

- O `pattern tema:b` é a versão b do `pattern tema`. O `pattern tema`, sem letra, é a versão a.
- O `choose` lista as versões, e o **`use=`** escolhe a que toca. Sem `use=`, toca a primeira da lista.
- `play tema` toca a versão escolhida. `play tema:b` toca sempre a b, com ou sem `choose`.

Para comparar duas versões em seguida, toque cada uma numa seção:

```ferret
# As duas versões do tema, uma em cada seção: a a desce, a b sobe e desce
song tempo=96 key=Am seed=3
inst sino bell
inst baixo bass
chords roda : i VI III VII
pattern tema:a step=1/8 oct=5
  sino : 5 - 4 3 1 - - . | 6 - 5 4 3 - - .
pattern tema:b step=1/8 oct=5
  sino : 5 - 6 5 3 - - . | 4 - 3 2 1 - - .
section a bars=4 chords=roda
  baixo : root 1/4
  play tema:a
section b bars=4 chords=roda
  baixo : root 1/4
  play tema:b
arrange a b
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=nZAxTsNAEEX7PcWTaGNQiB2BJRcpfYH0s_YoWMRea2eDiJTbUHACTpCLIccJEg0F5Xzpvfkzd2yM9iDGm0Y7f6nRBpL2suDQC9rTSCuYnj_PH6FEEFq1RhcIHgte0TlxFobdxI6hel7zqsdq02OqbbVy3WAJ64aA1_1-Hr107wEvZq55CbE1YmiFko5tTV3XbOvajZKSxuFSqhQs6VgtH54ITaoKxywtKcjIWbEkI-OeE2syikt2SX6L_J-iNcUN40ROxorHm9qZNqkLw_QAiVblzO2rqb3jelZJDCGxfMgdjHs5Xg_4of0_aO8kRhl2Ou123w&nome=guia-23-a-conversa-no-arquivo-2)


<!-- figura: roll largura=900 insts=sino titulo="tema:a nos compassos 1 a 4, tema:b nos compassos 5 a 8" -->
![As duas versões do tema no piano roll: a primeira desce do mi, a segunda sobe até o fá e desce até o lá](img/23-versoes.svg)

Aqui as duas versões têm letra (`tema:a` e `tema:b`), e as seções chamam cada uma pelo nome. No piano roll, a versão a desce logo, e a b sobe primeiro e termina embaixo, no lá.

Na página, o `choose` vira **um botão para cada versão** na lista **A conversa**. Trocar escreve o `use=` no código e calcula de novo; se a música estava tocando, ela continua do mesmo ponto. É o jeito mais rápido de comparar de ouvido.

**Uma versão que não está em nenhum `choose` não toca,** e dá aviso:

<!-- aviso: não tem a versão c -->
```ferret
# Três versões do tema, e o choose só lista duas: a c não toca
song tempo=96 key=Am seed=3
inst sino bell
inst baixo bass
chords roda : i VI III VII
pattern tema step=1/8 oct=5
  sino : 5 - 4 3 1 - - . | 6 - 5 4 3 - - .
pattern tema:b step=1/8 oct=5
  sino : 5 - 6 5 3 - - . | 4 - 3 2 1 - - .
pattern tema:c step=1/8 oct=5
  sino : 1 - 3 5 8 - - . | 7 - 5 3 2 - - .
choose tema a b use=b
section a bars=4 chords=roda
  baixo : root 1/4
  play tema
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=fdAxasNAEAXQfk_xIW0Uo1hybMEWKdUH96PVYIvIO2JnHWLwbdKlDTmBLha0sgMuknI__Mfsv8NLGD8Vbxx0_GZFK4h8oHswBG4vogwdv9B3GgntkbQCwcGPH4IojoyK302dQexmhVc-2ecDlLm1S9N5jdDOCxru-_nZUPcuaEjVuL2EVhGkJVTosK1R1zW2dW0GipGDT8dAIw82X6whLtrSYCYrlMhQYIkcGTI84IwVMpQpS8kNUzX_QiuU1xrOKJBhiccrfQu5P6E81Uqsf6GndNFEzdBl0_QvQoOjsm2Msoud-CmhoLbAPI2dpjG4bFYhiETki8IAQ0-npBgKgfyOQeYH&nome=guia-23-a-conversa-no-arquivo-3)


```text
aviso: o pattern tema:c não toca: a escolha da linha 12 não tem a versão c
```

Ponha a c no `choose` (`choose tema a b c use=c`) para ouvi-la. Um `choose` que nenhuma seção toca (sem nenhum `play tema`) também dá aviso: "a escolha tema não toca".

Sem `use=`, toca a primeira versão da lista. A ordem do `choose` decide:

```ferret
# choose tema b a, sem use=: toca a b, a primeira da lista
song tempo=96 key=Am seed=3
inst sino bell
inst baixo bass
chords roda : i VI III VII
pattern tema step=1/8 oct=5
  sino : 5 - 4 3 1 - - . | 6 - 5 4 3 - - .
pattern tema:b step=1/8 oct=5
  sino : 5 - 6 5 3 - - . | 4 - 3 2 1 - - .
choose tema b a
section a bars=4 chords=roda
  baixo : root 1/4
  play tema
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=fZAxasNAEEX7PcWDtFaMY8kkgi1S6gLuR9JgL5G0YmcDMfjwQVJcJEXK-fAf8_4T3TVGU7KOQovsMB35NPU1OXaC0O4Q5hRGDUnohSFYFmdxuiy1Ofq3Ex968-8jptr7owuTZSxMkVaHYTtbCV-RVsxcd42pN1LshZrAuaFpGs5N42bJWdO0_WNZZ3_YvxK77CvHhqypKCg5cqCg4Jk7JwqqNVuTX5i6_Rd0onrUuFNScOTlgXZ_5nGmXQ5xWmaRZL5kc_GLi-NHsibFmDnsSwfzILe17yQlmS6KuG8&nome=guia-23-a-conversa-no-arquivo-4)


Quando você decidir, apague a versão que perdeu e o `choose`. O arquivo volta a ter um tema só.

## A trava: `lock`

O que você aprovou, você trava. O `lock` é uma palavra solta **no fim de qualquer linha**:

```text
inst harpa pluck lock
pattern tema step=1/8 oct=5 lock
section a bars=4 chords=roda lock
```

Na linha de um `pattern` ou de uma `section`, ele trava também as linhas recuadas dela:

```ferret
# A introdução aprovada e travada; a seção a ainda está aberta para mudar
song tempo=96 key=Am seed=3
inst pad   pad vol=-5
inst harpa pluck
inst baixo bass
chords roda : i VI III VII
section intro bars=2 chords=roda lock
  pad : chord hold
section a bars=4 chords=roda
  pad   : chord hold
  harpa : arp up 1/8
  baixo : root 1/4
arrange intro a loop=a
note 3..6 "a harpa podia correr mais"
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=VY_BTsMwEETv_opROVNUWioI8qHH_EDvk9hqrSZea-1U8DmIAx_SH0OtA4LLarUzo31zhx1CLCpuunxdPgVMKmc6wqMor9sriOxnFQzxKuZy-QA7r4VIVGKcHNVkiQcUPyaxL1uc_LvdjcjeO7s2IeaCRAfc5lkGe_9Ur0dqItIw9ad66BjeBB1zNv1R1GWoOKJBwL5F27bYt63Jvi9BYi2AjprtI6rf3vyD9CdT3zVVwFEG9xtkDW3-hmY__icwMzagJkwJq4dng5mzgYoUrB42hqqMBz8jXQkkWZooxWO9XG6x4E9bcYHoRdUrRoa8MN8&nome=guia-23-a-conversa-no-arquivo-5)


Aqui a `intro` está travada, com a linha do pad junto. A nota pede uma mudança no `a`, que está aberto: o Claude pode trocar o `arp up 1/8` por `arp up 1/16` sem perguntar. Se a nota apontasse a intro, ele perguntaria antes.

O som não muda com o `lock`. Mas:

- **o Claude não muda uma linha travada sem perguntar;**
- **na página,** os botões que escreveriam nessa linha ficam apagados, e o número dela ganha uma marca;
- **o `--diff`** avisa primeiro quando algo travado mudou ou sumiu (mais abaixo).

Trave aos poucos, conforme a música fica pronta. Uma música com tudo travado é uma música aprovada.

## Um cuidado: as notas vão para o fim

A força sorteada (`vel=0.4..0.7`) usa o número da linha no sorteio. Uma linha nova **no meio** do arquivo muda o número das linhas de baixo, e a força das notas delas muda um pouco.

Por isso, as notas e os pedidos vão sempre **para o fim do arquivo**, depois do `arrange`. O **+ Nota** da página faz assim. Apagar uma nota do fim também não mexe em nada acima dela.

## A conversa inteira: `--notes`

O `--notes` lê o arquivo e mostra a conversa em dois grupos: **para o Claude** (as notas abertas e os pedidos respondidos) e **esperando você** (as notas resolvidas e os pedidos sem resposta). Para o primeiro exemplo deste capítulo:

```text
$ ferret conversa.ferret --notes
conversa.ferret: 2 para o Claude, 2 esperando você, 1 escolha

para o Claude:
  pedido da linha 24, compassos 1 a 4: "o tema b canta mais que o a?"
    resposta: "sim"
    volume ali: -15,9 LUFS; cada um sozinho: baixo -20, sino -20, harpa -20
    as linhas que tocam ali:
      linha 13: sino : 5 - 6 5 3 - - . | 4 - 3 2 1 - - .   (pattern tema:b, tocado pela linha 19; compassos 1 a 4, 16 notas)
      linha 17: harpa : arp up 1/8   (compassos 1 a 4, 32 notas)
      linha 18: baixo : root 1/4   (compassos 1 a 4, 16 notas)
  nota da linha 25, compasso 2: "o baixo está alto"
    volume ali: -15,8 LUFS; cada um sozinho: baixo -19, harpa -20, sino -21
    as linhas que tocam ali:
      …

esperando você:
  nota da linha 23, compassos 3 a 4: "a harpa some"
    resolvida: "subi a harpa e desci o sino". Ouça: se ficou bom, apague a linha; se não, tire o done para reabrir.
  pedido da linha 26, compasso 4: "o fim pede um sino mais longo?"
    sem resposta ainda: ouça e responda com answer="sim" ou answer="não, …"

as escolhas:
  linha 14: tema, as versões a e b; toca a b
```

Cada nota e cada pedido vêm com o que o `--at` diria daqueles compassos: o volume de cada instrumento e as linhas que tocam ali. Na nota "o baixo está alto", o Claude já vê que, no compasso 2, o baixo sozinho está em −19, o mais alto dos três. Ele começa por aí.

## O que o outro mudou: `--diff HEAD`

Você mexeu na música pela página, e o Claude quer saber o quê. O **`--diff HEAD`** compara o arquivo com a última versão gravada no git (o commit), sem precisar de cópia: "o que mudou desde a última vez que gravamos". Também vale `--diff HEAD~1` (a penúltima) ou um commit (`--diff 9ab3530`).

O que estava travado vem **primeiro**. Se alguém mudou a primeira versão do tema, que tem `lock`:

```text
$ ferret conversa.ferret --diff HEAD
conversa.ferret comparado com conversa.ferret no git (HEAD)
atenção: mudou o que estava travado (lock):
  linhas 10 a 11 (pattern tema step=1/8 oct=5 lock): mudou (agora na linha 10)

as notas: as mesmas

o som: igual, amostra por amostra
```

Veja o detalhe: o tema travado mudou, mas o som não. É que o `choose` toca a versão b, e a mudança foi na a. O `--diff` diz as duas coisas, e quem lê decide se a trava foi mexida de propósito.

## Na página: a lista **A conversa**

Na coluna da direita da página, a lista **A conversa** mostra as notas, os pedidos e as escolhas do código, e muda enquanto você escreve:

- **+ Nota** aponta um trecho: os compassos escolhidos na folha (arrastando), ou o que está tocando. A linha nova vai para o fim do arquivo.
- **Cada nota e cada pedido** têm o ▶, que repete aqueles compassos, e o número da linha, que leva a ela no código.
- **A nota** tem **apagar** e, quando o Claude resolveu, **reabrir** (tira o `done`).
- **O pedido do Claude** tem **sim** e **não…**; a resposta vai para o `answer=`.
- **As versões** têm um botão para cada uma.
- **Na folha,** cada nota e cada pedido ganham uma faixa em cima dos compassos: amarela a nota aberta, azul o pedido, cinza o que já foi resolvido ou respondido.

Cada gesto é uma mudança pequena no código, e entra no Ctrl+Z. Numa linha com `lock`, os botões ficam apagados.

## Trabalhar junto com o Claude

### O modo pasta

Para vocês dois mexerem no mesmo arquivo ao mesmo tempo, abra a página **no modo pasta**, da pasta do Ferret:

```text
npm run web -- --dir musicas/
```

A página abre em `http://localhost:5318/` com os `.ferret` da pasta `musicas/` (e das subpastas). Agora o código da página **é o arquivo do disco**, e não uma cópia guardada no navegador:

- **O que você muda vai para o disco** meio segundo depois que você para de digitar. A barra de baixo diz "gravado". O Ctrl+S grava na hora.
- **O que o Claude grava aparece na hora.** Quando o arquivo aberto muda no disco, a página lê de novo e calcula. Se estava tocando, troca para a versão nova **sem parar, no mesmo compasso**. Um Ctrl+Z traz o texto de antes.
- **Os dois ao mesmo tempo:** se você mexeu e a sua mudança ainda não estava no disco, a página pergunta qual versão fica.
- **Os arquivos:** a lista fica no alto (e no menu Arquivo). Arquivo › Novo cria um `.ferret` na pasta.
- **Um link direto:** o endereço leva o nome do arquivo, como `http://localhost:5318/#temas/chefe.ferret`. O Claude pode mandar o link do arquivo que ele acabou de mudar.

Duas opções a mais:

```text
npm run web -- --port 8080                          outra porta (o padrão é a 5318)
npm run web -- --dir musicas/ --musescore caminho   onde está o MuseScore, para as partes com sound=musescore
```

Sem `--dir` (no GitHub Pages, ou com o `index.html` aberto direto), as músicas ficam guardadas no navegador. O [capítulo 25](25-a-pagina.md) mostra esse jeito e a página inteira.

### Uma volta da conversa

Uma volta típica, do começo ao fim:

1. **Você ouve** na página e aponta: **+ Nota** nos compassos 9 a 12, "a harpa some aqui".
2. **O Claude lê** com `--notes`: a nota, o volume de cada instrumento ali e as linhas que tocam. Se você mexeu no código, ele roda `--diff HEAD` para ver o quê.
3. **Ele confere** com `--at 9` e com a folha, acha a causa (a harpa na mesma altura do pad, por exemplo), e muda **só o que precisa**, sem tocar nas linhas com `lock`.
4. **Ele confere a mudança:** `--check` sem aviso novo, e `--diff` mostrando que só aquilo mudou.
5. **Ele marca** a nota: `done="subi a harpa uma oitava"`. Se ficou em dúvida entre dois jeitos, ele oferece as duas versões (`pattern harpa:b` e `choose`) e pergunta com `ask`.
6. **Você ouve de novo** (a página já está tocando a versão nova) e **apaga a nota**, ou tira o `done`.

Antes de mudar um arquivo que você pode ter mexido, o Claude lê de novo do disco: a página grava meio segundo depois de cada mudança sua.

### A skill `ferret`

O Claude aprende esse ciclo pela **skill `ferret`**, que fica em `.claude/skills/ferret/` no repositório do Ferret. Ela tem a linguagem numa página, os comandos de conferir e a conversa inteira: começar pelo `--notes`, resolver e marcar `done`, perguntar com `ask` só o que nenhuma medida responde, oferecer versões com `pattern nome:b` e `choose`, e não mudar uma linha com `lock` sem perguntar. Num projeto de jogo que usa o Ferret, a mesma skill vale: é ela que o Claude segue para fazer a trilha.

## Em resumo

| linha ou comando | quem escreve | o que faz |
|---|---|---|
| `note 9..12 "a harpa some"` | você | aponta um trecho para o Claude |
| `done="subi a harpa"` | o Claude | diz o que fez; você ouve e apaga a nota, ou tira o `done` |
| `ask 1..4 "o b canta mais?"` | o Claude | pergunta o que nenhuma medida responde |
| `answer="sim"` | você | responde ao pedido |
| `pattern tema:b` | os dois | a versão b do `pattern tema` |
| `choose tema a b use=b` | os dois | as versões, e a que toca (sem `use=`, a primeira) |
| `lock` | você | trava o que está aprovado |
| `--notes` | o Claude | a conversa: para o Claude, esperando você, as escolhas |
| `--diff HEAD` | o Claude | o que mudou desde o commit, com o que estava travado primeiro |
| `npm run web -- --dir pasta` | você | a página e o Claude no mesmo arquivo |

## Para experimentar

1. No primeiro exemplo, troque o `use=b` por `use=a` e ouça a outra versão. Depois apague o `use=`: toca a primeira da lista.
2. Ponha `note 1 "o sino entra cedo demais"` no fim do arquivo e rode `--notes`. A nota aparece em "para o Claude". Escreva `done` no fim dela e rode de novo: ela passa para "esperando você".
3. Escreva uma terceira versão do tema (`pattern tema:c`), sem pôr no `choose`, e leia o aviso. Depois ponha no `choose` com `use=c`.
4. Abra a página no modo pasta com uma pasta sua, mude um arquivo num editor de texto e veja a página trocar a música sem parar de tocar.

**Próximo:** [24. Para fora](24-para-fora.md).
