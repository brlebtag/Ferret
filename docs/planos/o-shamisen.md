# O shamisen

O Ferret tem o koto, o shakuhachi e o taiko, mas não tem o shamisen, o instrumento de três cordas que mais se ouve no teatro kabuki e nas músicas de festa do Japão. Hoje dá para imitar com o banjo (`inst shamisen banjo decay=0.5 bright=0.85`), porque os dois têm uma pele esticada no lugar do tampo de madeira. Numa trilha cheia, deve passar; num solo, falta o que faz o shamisen ser shamisen.

A ideia é um timbre novo, `shamisen`. Ideia de 26/12/2026.

## 1. Como é hoje

As cordas beliscadas saem todas da mesma conta (`PLUCKED` e `plucked()`, no `js/synth.js`): uma corda, um corpo e algumas peças a mais. O shamisen aproveita quase tudo:

| o que o shamisen tem | no Ferret de hoje |
|---|---|
| a corda curta, com ataque duro | tem: a corda do banjo (`decay=`, `bright=`) |
| o corpo de pele | tem: a pele do banjo (`body: 1.5`) |
| o braço sem trastes, com o deslize | tem: a nota que se curva (`3>2`, `bend=`) |
| a corda abafada | tem: `art=mute` |
| o **sawari**, o zumbido da corda grave | só no sitar (`buzz=`), e igual em todas as notas |
| a **batida do bachi**: a palheta grande acerta a corda e a pele juntas | **não tem** |
| a nota da mão esquerda, sem a palheta (**hajiki**, puxar; **uchi**, bater com o dedo) | **não tem**: toda nota é palhetada |

A amostra com o banjo está em `.claude/prototipos/japao/instrumentos.ferret` (os compassos 7 e 8). Ela passa no `--check`, mas ainda espera o ouvido do usuário.

## 2. O que muda no Ferret

```text
inst shami shamisen                      # pronto para usar
inst shami shamisen tone=0.8 buzz=0.4    # mais batida na pele, mais zumbido
```

Este exemplo ainda não roda: é a escrita proposta.

- **A batida do bachi (`tone=`):** junto com cada nota, um toque curto de tambor, com a altura da pele, que é sempre a mesma e não segue a nota. Ela cresce mais depressa que a força da nota: a nota fraca quase não tem, a forte estala. `tone=0` tira a batida, `1` é o máximo. O nome já existe: no `tom`, o `tone=` é o quanto da baqueta se ouve.
- **O sawari (`buzz=`):** a mesma conta da ponte do sitar, mais fraca, e só no grave: inteira na corda de baixo, sumindo conforme a nota sobe. O Ferret não sabe em que corda a nota é tocada, então a altura decide.
- **A mão esquerda (`art=legato`):** na nota ligada, o bachi não bate. Ela sai mais macia e sem a pele, como a nota ligada das cordas e dos sopros, que também perde o ataque. Só a primeira nota da ligadura é palhetada. **O limite:** hoje o `art=` vale para a linha ou a seção inteira, e não para uma nota só, e o shamisen mistura as duas mãos na mesma frase (§6).
- **O resto é como nas outras cordas beliscadas:** `decay=`, `bright=`, `art=mute` e a nota que se curva.
- **A faixa:** perto de C3 a C6, umas três oitavas. A conferir na etapa 0: o shamisen tem três tamanhos de braço, e cada um é afinado na voz de quem canta.
- **No MIDI**, o Shamisen do General MIDI (o programa 107). **Na partitura**, o som `pluck.shamisen`, na clave de sol. O MuseScore não tem o shamisen nos Muse Sounds: toca com o som básico dele, como o koto.

**Nada muda para o que existe:** o timbre é novo, e as músicas de hoje continuam iguais, byte a byte.

## 3. As etapas

### Etapa 0: o protótipo, para ouvir

Em `.claude/prototipos/shamisen/`, sem mexer no Ferret. A mesma frase em quatro versões, no mesmo volume:

1. o banjo de hoje (`decay=0.5 bright=0.85`);
2. o banjo com um taiko agudo e baixinho nas notas fortes, o truque que dá para fazer sem mudar nada;
3. a corda nova, com a batida do bachi;
4. a 3, com o sawari no grave e as notas da mão esquerda.

São duas frases: uma lenta, com espaço entre as notas, e uma rápida e forte, no jeito de Tsugaru (o estilo do norte, quase percussão).

**As medidas:** o tempo que a nota leva para sumir, quanto do som do ataque é a batida e quanto é a corda, e o zumbido no grave contra o agudo. Elas só dizem onde ouvir. Quem decide é o ouvido, e uma gravação que o usuário goste ajuda a comparar.

**Se a versão 2 já bastar,** o plano para aqui: vira uma receita no guia, sem timbre novo.

### Etapa 1: o timbre no Ferret

- **O som:** o `shamisen` no `js/synth.js`, com os números escolhidos na etapa 0, no volume dos vizinhos.
- **A linguagem:** o nome, as opções, a faixa e as mensagens de erro no `js/lang.js`. A do `buzz=` hoje fala só do sitar.
- **A página:** os controles e as dicas no estúdio (`js/studio.js`), e o nome na ajuda.
- **O MIDI e a partitura.**
- **Os testes:** um caso novo, com a frase, o `tone=`, o `buzz=`, o `art=legato`, o `art=mute` e a curva. O `beliscadas.ferret` fica como está.
- **O guia:** o capítulo 15 (o timbre, com um exemplo), a referência, o README e a skill. Na receita do Japão (capítulo 28), um segundo exemplo com o shamisen; o que já está lá não muda.

## 4. O que muda no jogo

Nada nos arquivos. As trilhas ganham mais um instrumento.

## 5. Recomendações

1. **Começar pela etapa 0.** A batida do bachi é a parte incerta, e é ela que decide se vale ter um timbre novo.
2. **`tone=` e `buzz=`, e não nomes novos** (`bachi=`, `sawari=`): os dois já querem dizer quase isso em outros timbres.
3. **`art=legato` para a mão esquerda:** quem já usa nos sopros entende, e não cria um jeito de tocar que só vale num instrumento.
4. **Um shamisen só,** do tamanho médio. O braço grosso de Tsugaru sai com `tone=` mais alto e `oct=` mais baixo.
5. **Deixar para outro plano** o ataque de ar do shakuhachi, a biwa, o sho e as flautas de festival.

## 6. O que falta decidir

1. A etapa 0 pode começar?
2. Para que o shamisen vai servir: o fundo de uma trilha, ou também um solo? Para o fundo, a versão 2 pode bastar.
3. O estilo que manda no som de partida: o suave, do teatro e do canto, ou o forte, de Tsugaru? A recomendação é o suave, com o forte pelo `tone=`.
4. Como marcar a nota da mão esquerda no meio de uma frase palhetada? Sem escrita nova, a frase se divide em linhas do pattern, com o `art=legato` só numa delas, se a etapa 0 mostrar que isso funciona. Uma marca na própria nota seria mais cômoda, mas mexe na linguagem de todos os instrumentos: a recomendação é não fazer agora.

## 7. Como ficou

O "pode fazer" valeu para as duas etapas (26/12/2026), e as decisões seguiram as recomendações do §5: o som de partida é o suave, e o forte sai pelo `tone=`.

### Etapas 0 e 1: o protótipo e o timbre (0.56.0)

- **O protótipo** foi feito com o próprio timbre, já no `js/synth.js`, e não à parte: assim as versões saíram do Ferret de verdade. Estão em `.claude/prototipos/shamisen/`: o banjo, o banjo com o taiko, o shamisen só com a batida, o completo e um quinto, mais forte, no jeito de Tsugaru. **Elas ainda esperam o ouvido do usuário.**
- **A batida do bachi (`tone=`):** a pele em 310 Hz, com os modos de uma pele quadrada, por uns 0,1 s, e um estalo de 5 ms. Com `tone=0.5`, ela aumenta o ataque em 0,3 dB na nota fraca, 1,1 na média e 1,8 na forte; com `tone=1`, chega a 5 dB. A primeira conta ficou fraca demais (0,4 dB na nota média), e a segunda, forte demais: o limitador apertava 4,6 dB.
- **O sawari (`buzz=`):** 1,8 dB a mais no agudo no dó 3, 0,7 no fá# 4 e nada no ré 5.
- **A mão esquerda (`art=legato`):** sem a batida, com o dedo mais escuro e 3 dB mais baixa. O `art=` não existe na linha do pattern, ao contrário do que o §6 dizia: para misturar as duas mãos numa frase, são dois `inst`.
- **Os testes:** a faixa inteira afinada, clara e no mesmo volume, também com `art=mute`; e o caso `shamisen.ferret`.
- **O guia:** o timbre e um exemplo novo no capítulo 15, a referência, o README e a skill. A receita do Japão ganha o shamisen junto com os outros instrumentos, no plano seguinte.
