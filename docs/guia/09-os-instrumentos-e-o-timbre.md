# 9. Os instrumentos e o timbre

> **Parte 1 · A música, do zero.** Este capítulo volta ao timbre do [capítulo 1](01-o-som.md) e vem depois de [8. O arranjo e a forma](08-o-arranjo-e-a-forma.md), que decide quem toca o quê. Aqui, a pergunta é outra: **com que som** cada um toca.

Um dó no piano e o mesmo dó na flauta têm a mesma altura. Mesmo assim, ninguém confunde os dois. O que muda é o **timbre**: a cor do som, o "jeito" de cada instrumento.

Este capítulo mostra as famílias de instrumentos, e as três coisas que fazem um timbre ser o que é: **a forma da onda** (os harmônicos), **o envelope** (como a nota começa e acaba) e **o filtro** (quanto agudo passa).

## A mesma melodia, quatro cores

Ouça um tema curto, tocado quatro vezes, sempre igual: no piano, na flauta, no violino e no violão.

```ferret
# A mesma melodia, quatro cores: o tema igual no piano, na flauta, no violino e no violão
song tempo=96 key=C
inst piano   piano
inst flauta  flute
inst violino violin
inst violao  nylon
chords c : I V
pattern tema step=1/8 oct=4
  piano : 5 - 3 - 4 5 6 - | 5 - - - 3 - - .
section a bars=2 chords=c
  play tema
section b bars=2 chords=c
  play tema with=flauta
section c bars=2 chords=c
  play tema with=violino
section d bars=2 chords=c
  play tema with=violao
arrange a b c d
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jY9NTsQwDIX3OcWT2LYgYGYElbJArLgAe0_q6USkdklSUCVuw1G4GOqkU3bAyvInvx9f4AE9p57Qc9DWU4XXkXJUOI2cGigy9wTfjRQgisGTaAUhHAKNmaoZvnkNXhR8Xr4-1SSVbhYPau93eOHJPhovKRcLoMyCihdwCGPmgs6eZf4wUkCmoGLcUWOb4NDgCc9moJw5SumbMg_2-uoO6rLdmCUMDbaocYsaG2yxQ42PE6kXWuPSJHbZq4Cwp5jsDUqOdbNLoOkUsF7tf7vCu89HW55bFe5vxfL7Kmn_JyE1FCNJx3N5OLTmGw&nome=guia-09-os-instrumentos-e-o-timbre-1)

As notas são as mesmas, a força é a mesma, o andamento é o mesmo. Ainda assim, cada vez soa diferente:

- o **piano** bate a nota e deixa ela cair;
- a **flauta** sopra: a nota fica enquanto o ar dura, e soa redonda, quase pura;
- o **violino** puxa a nota com o arco: ela cresce um pouco no começo e fica cheia;
- o **violão** belisca a corda: um estalo curto, e a nota cai mais depressa que a do piano.

É disso que este capítulo fala.

## As famílias

Os instrumentos se agrupam em **famílias**, pelo jeito de fazer o som. Ouça uma volta por cinco delas, dois compassos cada, com os mesmos acordes:

```ferret
# As famílias: as cordas, os sopros, os teclados, a voz e o sintetizador, dois compassos cada
song tempo=84 key=D
inst violinos violins
inst celos    cellos
inst flauta   flute
inst trompas  horns vol=-4
inst clarinete  clarinet vol=-4
inst piano    piano
inst orgao    organ vol=-8
inst coro     vox
inst tapete   pad vol=-4
inst melodia  lead vol=-4
chords c : I IV
pattern tema step=1/4 oct=5
  flauta : 3 2 1 - | 4 3 2 -
section cordas bars=2 chords=c
  violinos : chord hold oct=4
  celos    : root 1/2 oct=2
section sopros bars=2 chords=c
  trompas : chord hold oct=3
  clarinete : root 1/2 oct=3
  play tema
section teclados bars=2 chords=c
  piano : chord 1/4
  orgao : chord hold oct=4
section voz bars=2 chords=c
  coro : chord hold
section sintetizador bars=2 chords=c
  tapete : chord hold
  play tema with=melodia
arrange cordas sopros teclados voz sintetizador
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=bVLLTsMwELz7K0biSlW1BAlFygGJCz_AfbHd1sL1Wl5THuKX-Ap-DNlO2hR6m-xmZzw7e4V7wYb2P9_ekfQggeZkSK7BAuGYuMFstSdTPggH_oQFQ1zINrtPMpyuYdiV4X0kERZoMqSEwxbZ7iMPdx1e7MfwoFyQjINj7wLLCKRVtfUsAArwPBY3nl4zAdj412xbLaeqA-w4BcGB_bDoRg5PyQWbLY7wrB8dBS4aFbQapy3VWgGh_X430nGqHRz4fdSmWNkRyZwx761n4wjw9tTRO05GoNHjEY9PKlLONoWyFIJkG4fVsgPrPNwqTF573GCNFRb4QlfxQonV2XEY48EzJRnWaPSDVjittG9V7NibytwpnFbbIzFnrJbr2lsfiVvYF4inZf_jvVGYrfsPcWlGTx_V6VFkOqMLMi2YSWS1LK9uwVwwNPGVU_xPVUObT51Mzk72ktWW7dnozAbeXN4NY86KUqKwtVMi4_6ODsvT5nLqFw&nome=guia-09-os-instrumentos-e-o-timbre-2)

| família | como faz o som | exemplos |
|---|---|---|
| **as cordas** | uma corda vibra. Com o **arco**, ela soa enquanto o arco anda; **beliscada**, ela soa uma vez e cai | com arco: o violino, a viola, o violoncelo, o contrabaixo. Beliscadas: o violão, a guitarra, a harpa, o cavaquinho |
| **os sopros** | o ar vibra dentro de um tubo. As **madeiras** usam a borda do tubo ou uma palheta; os **metais**, os lábios no bocal | madeiras: a flauta, o clarinete, o oboé, o fagote, o saxofone. Metais: o trompete, a trompa, o trombone, a tuba |
| **a percussão** | algo é batido: uma pele, uma barra, um metal | com altura: a marimba, o tímpano, os sinos. Sem altura: o bumbo, a caixa, o chimbal, o pandeiro |
| **os teclados** | um teclado aciona outra coisa: um martelo na corda, uma pena, um tubo de ar | o piano, o cravo, o órgão, o acordeão |
| **a voz** | as cordas vocais vibram, e a boca molda o som | o solista, o coro |
| **o sintetizador** | o som é feito por contas, por um circuito ou por um programa | o pad, o lead, o baixo de sintetizador, o chiptune |

Repare que as famílias não dizem só "como é o instrumento". Elas dizem **como a nota se comporta**: o que é soprado ou tocado com arco pode segurar a nota o quanto quiser; o que é beliscado ou batido toca uma vez e cai. Isso vai voltar, mais abaixo, no envelope.

O teclado é uma família estranha: o piano é, por dentro, uma corda batida (quase percussão), e o órgão é, por dentro, um sopro. O que eles têm em comum é só o jeito de tocar.

## A percussão: com altura e sem altura

A percussão tem dois grupos. Uns tocam notas, e podem fazer melodia. Outros só fazem ritmo: um barulho curto, sem uma altura que dê para cantar.

```ferret
# A percussão: a marimba e o tímpano tocam notas; o bumbo, a caixa e o ganzá só fazem ritmo
song tempo=100 key=G
inst marimba marimba
inst timpano timpani vol=-4
inst bumbo   kick
inst caixa   snare vol=-4
inst ganza   shaker vol=-8
chords c : I IV V I
pattern ritmo
  bumbo : x . . . . . . . x . . . . . . .
  caixa : . . . . x . . . . . . . x . . .
  ganza : x x x x x x x x x x x x x x x x
pattern tema step=1/8 oct=5
  marimba : 1 3 5 3 1 3 5 8 | 6 4 1 4 6 4 1 4 | 5 7 2 7 5 7 2 5 | 8 5 3 1 8 - - .
section a bars=4 chords=c
  timpano : root 1/2 oct=3
  play ritmo tema
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=fZFNTsMwEIX3PsUnsaWl6Q9EQVmwQr0A-6kxJWptR7aLWtTLINasOEIvhpqYSCCBZvE088bznp4vuKM1Qe9iPL37CsFKaOxKMHjS6cO24jzJa7E4nyTe4lnt7MpfImhp9v3qWtzr6Y14-uRJXo0lNMl6Fb1bk4xtfV1MJmzMob5XjYtp0MnYD1OT9TpsePHbejTvuU4U2DR60096dYhOgvmxe3bTMc-yMaGnSqWffXiMaCqWLB94YKlaSckEl-2SVSr2jH_Ur16R1au_Nr57RXZzvvlvDV6SsUJMpq2LqxKvU71QDIFVFMxYMMtYcuSaOQXzAY8suGHKTcYFR8r8pmTEiLGKRqfGO4SVhFjP6eOptWL4h4rgfaK4mnY2ZgrarRz6tDqfSkIQtzaI-gI&nome=guia-09-os-instrumentos-e-o-timbre-3)

<!-- figura: envelope timbres="kick|snare|hat" titulos="o bumbo|a caixa|o chimbal" segundos=1 titulo="O volume de uma batida: o bumbo, a caixa e o chimbal somem em menos de meio segundo" -->
![O volume do bumbo, da caixa e do chimbal, no primeiro segundo: o chimbal some primeiro, e os três antes de meio segundo](img/09-batidas.svg)

A marimba toca a melodia; o tímpano toca a fundamental de cada acorde, como um baixo de pele. O bumbo, a caixa e o ganzá não têm nota: mude os acordes, e eles continuam iguais.

## A forma da onda e os harmônicos

Por que a flauta e o violino soam diferentes na mesma nota? O [capítulo 1](01-o-som.md) deu a resposta: uma nota não é uma vibração só. Ela é a nota mais uma pilha de vibrações mais agudas, duas, três, quatro vezes mais rápidas. São os **harmônicos**. Cada instrumento tem a sua mistura deles, e essa mistura é o timbre.

O jeito mais simples de ouvir isso é com as quatro ondas básicas do sintetizador. Ouça uma de cada vez:

```ferret
# As quatro ondas: a pura (seno), a triangular, a quadrada e a serra, com a mesma melodia
song tempo=96 key=Am
inst seno     synth wave=sine
inst triangulo synth wave=triangle
inst quadrada synth wave=square vol=-6
inst serra    synth wave=saw vol=-6
chords c : i VII
pattern tema step=1/8 oct=4
  seno : 1 - 3 - 5 - 3 - | 7, - 2 - 5 - - .
section a bars=2 chords=c
  play tema
section b bars=2 chords=c
  play tema with=triangulo
section c bars=2 chords=c
  play tema with=quadrada
section d bars=2 chords=c
  play tema with=serra
arrange a b c d
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=hVHLasMwELzrKwZ6aSFuSfoO6JBjfqD3iSQSUVtyduWEQD--OI5N6KHRQWJ3Z3aG0R1Win3HIhk5eeoSRNsJca8h5YcZiCKRadvVlL7ad_RCTwQQGkQ4g8sNiCZo09919pFGc9qihKbN9vMN3-FkV42JSQv6xeiPnlLZ4chDsBpTGKajWr4eD836ApksXC_Yd5SAQ65t9TbqiPCvDo8jxu2yeIXDEhFf67VpWUqQ1JsmtITWzp8-kF2xLwaD6yXmqPCMCq-X9wfvM1RYXFoVHo0GV2JOIDYUtQsMStYZoK15OgtMqM1_KBxj2dkpkonkbpPGkCaOv805J2YowrTtv3cDB29-AQ&nome=guia-09-os-instrumentos-e-o-timbre-4)

<!-- figura: onda timbres="synth wave=sine|synth wave=triangle|synth wave=square|synth wave=saw" titulos="o seno: só a nota|a triangular: os ímpares, fracos|a quadrada: os ímpares, fortes|a serra: todos" nota=A3 titulo="As quatro ondas: a forma de cada uma e os harmônicos que ela tem" -->
![As quatro ondas: o seno, a triangular, a quadrada e a serra, com os harmônicos de cada uma](img/09-ondas.svg)

Do mais macio ao mais cheio:

- **O seno** (a onda pura) só tem a nota, sem harmônico nenhum. Soa limpo, liso, quase um assobio.
- **A triangular** tem os harmônicos ímpares (o 3, o 5, o 7…), bem fracos. Soa macia, um pouco mais viva que o seno.
- **A quadrada** tem os mesmos ímpares, bem mais fortes. Soa oca e áspera: é o bip do videogame antigo.
- **A serra** tem **todos** os harmônicos, caindo aos poucos. Soa cheia e brilhante: é a base da maioria dos sons de sintetizador.

Os instrumentos de verdade também têm uma forma de onda. Veja quatro, um de cada canto da orquestra, todos no mesmo lá:

<!-- figura: onda timbres="flute|clarinet|violin|trumpet" titulos="a flauta|o clarinete|o violino|o trompete" nota=A4 titulo="Quatro instrumentos no mesmo lá: cada um com a sua mistura de harmônicos" -->
![A forma da onda e os harmônicos da flauta, do clarinete, do violino e do trompete](img/09-instrumentos.svg)

- **A flauta** é quase um seno: a nota forte, e os harmônicos bem fracos. Por isso soa redonda e doce.
- **O clarinete** tem só os harmônicos ímpares, como a quadrada. É o som oco do tubo reto dele.
- **O violino** tem todos, como a serra: o arco puxa a corda e solta, puxa e solta, e a corda vibra quase em serra.
- **O trompete** tem os primeiros harmônicos todos fortes, e os de cima caem depressa. É o som brilhante e firme dos metais.

Por isso o ouvido junta a flauta com o seno, e o violino com a serra. Não é por acaso que um sintetizador com a serra é o que chega mais perto das cordas.

## O envelope: o ataque e a queda

Agora a segunda coisa do timbre. Ouça os mesmos acordes em quatro instrumentos: o violão, o piano, o órgão e o tapete (o pad).

```ferret
# O ataque e a queda: os mesmos acordes no violão, no piano, no órgão e no tapete
song tempo=72 key=F
inst violao nylon vol=-6
inst piano  piano vol=-6
inst orgao  organ vol=-10
inst tapete pad vol=-6
chords c : I vi
section a bars=2 chords=c
  violao : chord hold
section b bars=2 chords=c
  piano : chord hold
section c bars=2 chords=c
  orgao : chord hold
section d bars=2 chords=c
  tapete : chord hold
arrange a b c d
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=bZFBisMwDEX3PsWH2bYw08UMBLwd6KpnUGyRmkms1HIDPU-PMEfIxUridOiAV5L8n6Rv9IYTKNPlymAQLlf21EAUA-sgCnKSPCuiYArSz3fZLfkYKJZs_k3dfBfwUmQaObNRiR0yD6PYrwN--Ga_TYia1xEkiLdeIibp7f6zCOs8bOFVkNSRYA1bx8d7UcoujOSfDe4sySscGhwxBaPscpAIQktJ7QEFsM7g6aQpbzhL7__4tsIXZ1XcVfBiu4r7Cr795R9PKVHslqO0cPDmAQ&nome=guia-09-os-instrumentos-e-o-timbre-5)

Cada um segura o acorde o compasso inteiro. Mesmo assim:

- o **violão** estala e some antes do fim do compasso;
- o **piano** bate forte e vai caindo devagar;
- o **órgão** começa de uma vez e fica igual até soltar;
- o **tapete** entra devagar, crescendo, e fica.

O desenho do volume de uma nota, do começo ao fim, se chama **envelope**. Veja o de quatro timbres, numa nota só de quatro segundos:

<!-- figura: envelope timbres="pluck|piano|organ|pad" titulos="a corda beliscada (pluck)|o piano|o órgão|o tapete (pad)" nota=C4 segundos=4 titulo="O envelope: o volume de uma nota segurada, ao longo do tempo" -->
![O envelope de quatro timbres: a corda cai depressa, o piano cai devagar, o órgão fica reto, o tapete sobe devagar](img/09-envelope-timbres.svg)

As duas partes que mais se ouvem são o começo e o fim:

- **O ataque** é o começo: quanto tempo a nota leva para chegar ao volume mais forte. A corda beliscada, o piano e o órgão chegam na hora; o tapete leva quase um segundo.
- **A queda** é o que acontece depois. A corda e o piano caem sozinhos, mesmo com a tecla segurada: a corda vai perdendo a força. O órgão não cai: o ar continua soprando. O tapete também fica.

O ataque é o que o ouvido usa primeiro para reconhecer um instrumento. Um piano sem o golpe do começo já não parece piano. Um ataque rápido soa firme e rítmico, bom para a batida e para o baixo. Um ataque lento soa macio e distante, bom para o fundo.

## As quatro partes: o ADSR

Os sintetizadores dividem o envelope em quatro partes, e cada uma tem um botão. Juntas, elas têm um nome curto, com as iniciais em inglês: **o ADSR**.

| parte | em inglês | o que é |
|---|---|---|
| **a entrada** | attack (o ataque) | o tempo para a nota subir do nada até o mais forte |
| **a queda** | decay | o tempo para ela cair, depois do ataque, até o nível em que fica |
| **o nível** | sustain (a sustentação) | o volume em que a nota fica enquanto é segurada (de 0, nada, a 1, tudo) |
| **a saída** | release (a soltura) | o tempo para ela sumir depois que a nota acaba |

Com esses quatro botões, o mesmo sintetizador imita famílias diferentes. Ouça três jeitos, com a mesma serra:

```ferret
# O ADSR: a mesma serra, com três envelopes. A corda beliscada, o sopro e o tapete
song tempo=80 key=C
inst corda  synth decay=0.6 sustain=0 vol=-4
inst sopro  synth attack=0.05 decay=0.5 sustain=0.6 release=0.2 vol=-8
inst tapete synth attack=1.2 sustain=1 release=1.5 voices=3 vol=-10
chords c : I IV
pattern tema step=1/4 oct=4
  corda : 1 3 5 - | 4 - 3 .
section a bars=2 chords=c
  play tema
section b bars=2 chords=c
  play tema with=sopro
section c bars=2 chords=c
  play tema with=tapete
arrange a b c
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=hZExasNAEEX7PcWHtPZGsiVjDFuYpHEVSCD9eDVYwtKu2Jk4CHKiXCMXC7aEQpqk_-_x_8wdnrB_fHnegdCxdAThlGgBHzto-voUcLhwG3sWiz18TBXhyG0jnipaIEJinyIYEUo9KxuJ4QTlro9um-HMg3swTRCdYMgQtEbFngaX2Q3kTZSa4DJcYuuWxRgetVOYVMmfXWazcgbLH9BukLhlEnaZXY2a7agZO_3W5HY1s_lM5rbEJTaexa1HRZ4ZX8dUCTx2OODwanpS5RSu8wii3Lv8vkD06gqDaeAOOdYoscQHCiyxhjXCXpsYQDhSErfCKHbeAH1Lw004p45_pfDeaO1u55kB_z8wPYdSonDiaxF48w0&nome=guia-09-os-instrumentos-e-o-timbre-6)

<!-- figura: envelope timbres="synth decay=0.6 sustain=0|synth attack=0.05 decay=0.5 sustain=0.6|synth attack=1.2 sustain=1" titulos="sustain=0: cai até sumir, como a corda|sustain=0.6: cai um pouco e fica, como o sopro|attack=1.2: entra devagar, como o tapete" nota=C4 segundos=4 titulo="O ADSR: o mesmo sintetizador com três envelopes" -->
![Três envelopes da mesma serra: um cai até sumir, outro cai um pouco e fica, outro entra devagar](img/09-adsr.svg)

- **Sem sustentação** (`sustain=0`), a nota cai até sumir no tempo da queda, mesmo segurada: é o envelope da corda beliscada e do piano.
- **Com sustentação**, a nota cai um pouco e fica, enquanto é segurada: é o envelope do sopro, do arco e do órgão.
- **Com a entrada longa**, a nota cresce devagar: é o envelope do tapete e das cordas tocadas bem de leve.

A saída (o release) aparece quando a nota acaba antes do fim do desenho. Aqui, cada nota soa 2 segundos, e o tracejado marca onde ela acaba:

<!-- figura: envelope timbres="synth decay=0.6 sustain=0|synth attack=0.05 decay=0.5 sustain=0.6 release=0.2|synth attack=1.2 sustain=1 release=1.5" titulos="a corda: já sumiu antes do fim|o sopro: solta em 0,2 s|o tapete: leva 1,5 s para ir embora" dura=2 segundos=4 titulo="A saída: a nota acaba em 2 s, e cada envelope some do seu jeito" -->
![Os três envelopes com a nota de 2 segundos: a corda já sumiu, o sopro cai de uma vez, o tapete desce devagar até perto dos 4 segundos](img/09-saida.svg)

No tema, ela se ouve na pausa do fim: a corda já sumiu, o sopro solta rápido, e o tapete leva um segundo e meio para ir embora, emendando no próximo.

## O filtro: o que corta o agudo

Agora a terceira coisa. Ouça um tapete de serra que começa abafado e abre aos poucos, ao longo de quatro compassos:

```ferret
# O filtro que abre: o mesmo acorde de serra, do abafado ao brilhante, em quatro compassos
song tempo=90 key=Am
inst tapete synth voices=3 attack=0.3 sustain=1 release=0.8 vol=-8
inst baixo  bass
chords c : i VI III VII
section a bars=4 chords=c
  tapete : chord hold oct=3 cut=250>8000
  baixo  : root 1/4
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=NY7BasMwEETv-oqBXtNUqVNwDQr06FNvua_lTSxiaR3tOjR_X0LIaeAxvJk3_OKUZquC68qgoXIHQWbNAopSR8bIUK6VNhgFNNCJHikYaponKsYbcMZ1pYclSl5IVdSplDOM8yLh2-PC9_CTXSpqMFrYGHovNuEmKbKGBmRG8RL8toGuapRK2KHyzKQc_LbFTebw3j4VA6U_AQZSdXGSOioiOiQce_R9j2PfO-VoSQoIA1UNezyLITq8LnRPhknmERItNIirhc8vf2i99w6voQ5VxLD72DuqlcqZQe4f&nome=guia-09-os-instrumentos-e-o-timbre-7)

As notas não mudam. O que muda é o **brilho**: no começo, o som fica escuro, como atrás de uma parede; no fim, aberto e cheio.

<!-- figura: folha partes="curvas,espectro" largura=860 titulo="O filtro abrindo: a faixa do cut= sobe, e o espectrograma ganha o agudo" -->
![A faixa do cut subindo de 250 a 8000 Hz, e embaixo o espectrograma: no começo só o grave tem cor, no fim a cor chega até o alto](img/09-filtro-abre.svg)

Na folha de conferência, a faixa do `cut` sobe de 250 a 8000 ao longo dos quatro compassos, e o espectrograma (o som, do grave embaixo ao agudo em cima, o forte em amarelo) mostra o mesmo: no começo, só o grave tem cor; no fim, ela chega até o alto.

Isso é o **filtro**. Ele deixa passar o grave e corta o agudo, a partir de uma altura, o **corte** (no Ferret, o `cut=`, em Hz). Abaixo do corte, os harmônicos passam; acima dele, vão ficando cada vez mais fracos.

<!-- figura: onda timbres="synth wave=saw|synth wave=saw cut=1500|synth wave=saw cut=500" titulos="a serra, sem filtro|o corte em 1500 Hz|o corte em 500 Hz" nota=A3 titulo="O filtro: a mesma serra, com o corte cada vez mais baixo. Os harmônicos de cima caem" -->
![A mesma serra com o filtro: sem corte, com o corte em 1500 Hz e em 500 Hz; os harmônicos de cima vão caindo](img/09-filtro.svg)

Repare nos harmônicos: a nota (o 1) fica igual nos três. Os de cima caem cada vez mais quando o corte desce. E a forma da onda perde as quinas: a serra fica arredondada, mais perto do seno. Menos harmônicos é som mais escuro e mais macio.

O filtro está em quase todo instrumento de verdade, sem ninguém chamar de filtro:

- a **surdina** do trompete e do violino corta o agudo, e o som fica abafado e distante;
- a **nota fraca** de quase todo instrumento tem menos harmônicos que a forte: tocar de leve é, também, filtrar;
- uma **parede** entre você e a música corta o agudo: é o som da festa do vizinho.

### O filtro que canta e o filtro que se mexe

O filtro tem mais dois botões que mudam muito o som:

- **A ressonância** (no Ferret, o `res=`): reforça os harmônicos bem na altura do corte. O filtro "canta", com um som de vogal, meio molhado.
- **O filtro que abre no ataque** (no Ferret, o `env=`): no começo de cada nota, o corte sobe e depois desce. A nota começa brilhante e escurece logo, como uma corda beliscada. É o som do baixo de sintetizador.

Ouça um baixo assim: cada nota começa com um "uau" curto, e o filtro canta junto.

```ferret
# O filtro que abre no ataque: cada nota do baixo começa brilhante e escurece; a ressonância faz o filtro cantar
song tempo=120 key=Am
inst baixo acid vol=-4
inst bumbo kick
chords c : i i VI VII
pattern linha step=1/16 oct=2
  baixo : 1 . 1 8 . 1 . 5 1 . 8 . 1 . 3b 1
pattern batida
  bumbo : x . . . x . . . x . . . x . . .
section a bars=4 chords=c
  play linha batida
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=dY7BTsNADETv-xUjcaaQUhAK2gPHnrj17nXcZpVkne46qOVzuPAh_TFESLkhS2ONJc-bG7xhH3vLiuMkoJAFSUFGx0lqMDWEpEZoFIHiScE6yOWLEHLsW0omEEjhKQvLCwhZStF0-UwcCXv6gF4BTMkou6LpAJNhVF-t79HJ2b8OLqZiC4E4NnjX3t9ulvM0BEUXuXPcam4KGDUiInZb7LZbN5KZ5IQ-ppZQTEZf3VVPUDa_dlhya1RYocLzrCs8znp1DwHVX1Agiw39fM7oGies5vlnuyJsURMIgXLxG_wW9eyAsafzUm3JpZwpHQTkvgE&nome=guia-09-os-instrumentos-e-o-timbre-8)

Juntos, o envelope e o filtro fazem a maior parte do que se chama de "um som de sintetizador": a onda dá o material, o filtro esculpe o brilho, e o envelope diz como a nota nasce e morre.

## O timbre e o arranjo

O capítulo 8 dividiu o arranjo em regiões: o grave, o meio, o agudo. O timbre ajuda a escolher quem fica em cada uma:

- **No grave**, um timbre com ataque firme e pouco agudo: o baixo com o filtro fechado, o contrabaixo, a tuba, o bumbo. Agudo demais no grave cansa; grave sem ataque embola.
- **No meio**, um timbre macio, que não brigue com a melodia: o tapete, o piano, o violão, as cordas de leve.
- **Na melodia**, um timbre que se destaque: com ataque claro (o sino, o piano) ou com muitos harmônicos (o violino, o trompete, a serra). Dois timbres muito parecidos na mesma região se misturam e viram um só.

E o mais importante: **o contraste**. Um tapete de seno com uma melodia de serra se separam sozinhos. Dois instrumentos de serra na mesma altura brigam.

## Em resumo

- O **timbre** é a cor do som: o que faz um dó no piano ser diferente de um dó na flauta.
- As **famílias**: as cordas (com arco e beliscadas), os sopros (as madeiras e os metais), a percussão (com e sem altura), os teclados, a voz e o sintetizador.
- O timbre depende de três coisas: a **forma da onda**, o **envelope** e o **filtro**.
- A **forma da onda** é a mistura de **harmônicos**. O seno não tem nenhum; a serra tem todos; a quadrada e o clarinete têm só os ímpares.
- O **envelope** é o volume da nota ao longo do tempo. O **ataque** é o começo, a **queda** é o que vem depois. No sintetizador, são quatro botões: a entrada, a queda, o nível e a saída (o **ADSR**).
- O que é beliscado ou batido cai sozinho; o que é soprado ou tocado com arco segura.
- O **filtro** corta o agudo a partir do **corte**: o som fica mais escuro. A **ressonância** faz o filtro cantar; o filtro que **abre no ataque** faz a nota começar brilhante.

## Para experimentar

1. No exemplo de [A mesma melodia, quatro cores](#a-mesma-melodia-quatro-cores), troque o `flute` por `clarinet`, e o `nylon` por `harp`. Compare com a figura dos quatro instrumentos.
2. No exemplo do ADSR, mude o `sustain=0.6` do sopro para `sustain=0.2`, e o `attack=1.2` do tapete para `attack=0.01`. O tapete passa a soar como um órgão.
3. No exemplo do filtro que abre, troque `cut=250>8000` por `cut=8000>250`. Agora o filtro fecha: a música parece ir embora, para trás de uma parede.
4. No exemplo do baixo, escreva `inst baixo acid res=0.3 vol=-4`. O filtro canta bem menos. Depois tente `env=0`: o "uau" do começo some.

**No Ferret:** o capítulo 14 (*Os instrumentos no Ferret*) mostra o `inst` e as opções que valem para todos; o capítulo 15 (*O catálogo de timbres*) mostra cada timbre, um por um, com as opções dele: o `attack=`, o `decay=`, o `cut=` e o resto.

**Próximo:** [10. A mistura](10-a-mistura.md).
