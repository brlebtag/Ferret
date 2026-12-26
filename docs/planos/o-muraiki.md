# O muraiki do shakuhachi

O **muraiki** é o sopro forte do shakuhachi: o músico solta o ar de uma vez, o bambu chia, e a nota aparece no meio do vento. É o som que muita gente associa ao Japão no cinema e nos jogos: o ataque antes da luta, o grito da montanha. O shakuhachi do Ferret é o do sopro calmo, e hoje não há como fazer o outro.

Ideia de 26/12/2026. Ficou de fora do plano [Os instrumentos do Japão](os-instrumentos-do-japao.md), porque mudar o som do `shakuhachi` mudaria músicas que já existem.

## 1. Como é hoje

O `shakuhachi` é a conta da flauta (`fluteCore`, no `js/synth.js`) com 3,5 vezes mais ar. Esse número é fixo. Medi o quanto há de ar em relação à nota, no lá 4 e no mi 5 (mais perto de zero é mais ar; o começo são os primeiros 0,1 s):

| como | no começo | no meio da nota |
|---|---|---|
| `flute` | −5,5 e −5,2 dB | −19,5 e −17,2 dB |
| `shakuhachi` | −3,1 e −2,3 dB | −9,6 e −6,3 dB |
| `shakuhachi`, com `art=marcato` | −3,5 e −2,6 dB | −9,6 e −6,3 dB |
| `shakuhachi`, com `art=tremolo` (a língua que rola) | −2,7 e −2,2 dB | −8,2 e −5,4 dB |
| `shakuhachi`, com `dyn=fff` | −3,3 e −2,4 dB | −10,0 e −6,7 dB |

Nada do que se escreve hoje solta mais ar. O `dyn=fff` deixa a nota 12 dB mais alta, mas com o ar na mesma proporção: é uma nota calma, só que alta. No muraiki, o ar deve passar da nota, pelo menos no começo.

## 2. O que muda no Ferret

Uma opção nova, só do `shakuhachi`:

```text
inst flauta shakuhachi                  # o sopro calmo, o de hoje
inst vento  shakuhachi muraiki=0.8      # o sopro forte
```

Este exemplo ainda não roda: é a escrita proposta.

O `muraiki=` vai de `0` (o de partida, o som de hoje) a `1` (quase só vento). Ele junta quatro coisas:

- **O estouro do ar:** no começo da nota, um sopro que passa da nota e cai em uns 0,2 a 0,4 s, até um chiado que fica.
- **A cor do ar:** o ar de hoje fica em volta da nota. O do muraiki é mais largo, passa pelo tubo e se ouve também no agudo.
- **A nota que demora a firmar:** ela começa um pouco fora do lugar, treme e só depois assenta.
- **O sopro que passa do ponto:** por um instante, a oitava de cima aparece, como quando se sopra uma garrafa com força demais.

Mais algumas regras:

- **A força manda:** a nota fraca quase não tem o estouro, e a forte tem inteiro, como a batida da palheta no shamisen.
- **A nota ligada (`art=legato`)** não tem o estouro: o ar já está passando. O chiado continua.
- **O volume:** a nota com muraiki vai para um volume parecido com o da calma. O pico do estouro não pode fazer o limitador apertar.
- **No MIDI e na partitura**, nada muda: sai a mesma nota.

**Para o que existe, nada muda:** sem `muraiki=`, ou com `muraiki=0`, o som é igual ao de hoje, byte a byte.

## 3. As etapas

### Etapa 0: o protótipo, para ouvir

Em `.claude/prototipos/muraiki/`, sem mexer no Ferret. A mesma frase curta, no mesmo volume, em quatro versões:

1. o shakuhachi de hoje;
2. o truque que já dá para fazer: um `synth wave=noise` curto e baixinho junto com a nota;
3. o estouro do ar e a cor nova, com a nota firme;
4. a 3, com a nota que demora a firmar e a oitava que aparece.

Cada versão nova sai com `muraiki=0.4`, `0.7` e `1`, para achar o ponto. No fim, uma frase mistura o sopro calmo e o forte.

**As medidas:** o ar contra a nota, no começo e no meio (a tabela do §1), o tempo do estouro, a afinação depois que a nota firma e o quanto o limitador aperta. Quem decide é o ouvido.

**Se a versão 2 já bastar,** o plano para aqui e vira uma receita no guia.

### Etapa 1: a opção no Ferret

- **O som:** o `muraiki=` no `js/synth.js`, com os números escolhidos na etapa 0.
- **A linguagem:** a opção e a mensagem de erro no `js/lang.js`. Em outro sopro, ela dá o erro de sempre, de opção que não existe naquele timbre.
- **A página:** o controle e a dica no estúdio, e o nome na ajuda.
- **Os testes:** um caso novo, com a opção no `inst`, a nota fraca e a forte e o `art=legato`; um caso de erro; e a faixa inteira medida também com o muraiki. O `sopros_populares.ferret` e o exemplo `maqam` não podem mudar: são eles que provam que o som de hoje continua igual.
- **O guia:** o capítulo 15, com um exemplo, a referência, o README e a skill. Na receita do Japão (capítulo 28), uma linha que conta do `muraiki=`.

## 4. O que muda no jogo

Nada nos arquivos. A trilha ganha um ataque de flauta para a hora da luta ou do susto.

## 5. Recomendações

1. **Começar pela etapa 0.** O vento calculado pode soar como chiado de rádio, e nenhuma medida diz isso.
2. **O nome `muraiki=`, só no `shakuhachi`,** como o `musette=` é só da sanfona. Um nome geral (`air=`) prometeria o mesmo em todos os sopros, e cada um pede a sua conta.
3. **Uma opção de `0` a `1`, e não um jeito de tocar (`art=muraiki`).** O `art=` é ligado ou desligado, e o muraiki tem muitos graus. Com a opção à parte, dá para usar também o `art=legato` e o `art=tremolo`.
4. **Dois `inst` para misturar os dois sopros numa frase,** como a mão esquerda do shamisen. Uma marca na própria nota mexeria na linguagem de todos os instrumentos.
5. **Deixar de fora** o nohkan e o shinobue. Se o resultado agradar, a mesma conta pode servir para eles depois.

## 6. O que falta decidir

1. A etapa 0 pode começar?
2. O quanto de vento é o certo: a nota ainda clara no meio do sopro, ou quase só o ar? A recomendação é a nota clara com `0.5` e quase só ar com `1`.
3. A oitava que aparece por um instante entra? Ela dá o susto, mas pode soar como nota errada. A versão 4 da etapa 0 responde.
4. Uma gravação de que você goste ajudaria a comparar. Você tem alguma?

## 7. Como ficou a etapa 0 (26/12/2026)

O protótipo está pronto para ouvir, em `.claude/prototipos/muraiki/`. Ele roda numa cópia do Ferret; o de verdade não mudou. São nove arquivos, todos em −20 LUFS:

- `1-hoje`: o shakuhachi de hoje;
- `2-truque`: o de hoje com um `synth wave=noise` curto junto;
- `3-estouro-0.4`, `-0.7` e `-1`: o estouro do ar e a cor nova, com a nota firme;
- `4-completo-0.4`, `-0.7` e `-1`: a 3, com a nota que demora a firmar e a oitava que aparece;
- `5-mistura`: o sopro calmo e o forte (`0.8`) na mesma frase, com dois `inst`.

O ar contra a nota, no lá 4 e no mi 5, com a força 0,8 (acima de zero, o ar passa da nota):

| versão | no começo | no meio da nota |
|---|---|---|
| hoje | −3,0 e −1,9 dB | −9,7 e −7,7 dB |
| 3, com `0.4` | −0,4 e 1,8 dB | −8,7 e −7,3 dB |
| 3, com `0.7` | 4,2 e 7,6 dB | −5,9 e −4,8 dB |
| 3, com `1` | 8,8 e 13,1 dB | −1,7 e −0,9 dB |
| 4, com `0.4` | −0,2 e 0,9 dB | −9,0 e −7,1 dB |
| 4, com `0.7` | 3,9 e 6,0 dB | −6,2 e −4,5 dB |
| 4, com `1` | 8,1 e 10,1 dB | −2,5 e −0,5 dB |

- **A afinação:** depois que a nota firma, todas ficam no lugar.
- **O volume:** o meio da nota fica igual ao do som de hoje. Com `1`, o começo sai até 4 dB mais forte. O limitador não apertou em nenhuma, e nenhuma deu aviso.
- **O som de hoje não muda:** na cópia com a opção, o `sopros_populares` e o `maqam` saem iguais às referências dos testes, byte a byte.

**A escolha do usuário (26/12/2026): a versão 4, completa**, com a nota que demora a firmar e a oitava que aparece. A etapa 1 usa a conta dela. A escala dos números fica como no protótipo, de `0` a `1`.

## 8. Como ficou a etapa 1 (0.59.0, 26/12/2026)

- **O som** é o da versão 4: as quatro frases do protótipo com ela saem iguais no Ferret, byte a byte (`muraikiCore`, no `js/synth.js`).
- **Dois ajustes que o protótipo não tinha:** com `art=tremolo`, o vento treme junto com a nota; e, na nota muito curta, o ar sai junto com ela, sem degrau.
- **A força** é a da nota (`vel=`). O `dyn=` muda o volume, e não o tamanho do estouro.
- **A faixa inteira, com `muraiki=1`:** depois que a nota firma, a altura fica a no máximo 9 centésimos do lugar, e o volume muda menos de 0,3 dB de uma nota para outra. O `test/faixa.js` ganhou essa medida. Ali a altura sai do pico do espectro, porque o vento engana a conta de sempre.
- **No estúdio,** o controle e a dica. A dica do `musette=` da sanfona, que não aparecia, voltou.
- **O guia:** a seção "O sopro forte do shakuhachi", no capítulo 15, a referência, o README, a skill e uma linha na receita do Japão.
- **Os testes:** o caso `muraiki` (a nota forte, a fraca, a curvada, a curta, a ligada e a que rola a língua) e o erro do `muraiki=2`.

**Fica aberto:** ouvir o `art=tremolo` e o `art=staccato` com o muraiki, que não estavam no protótipo.
