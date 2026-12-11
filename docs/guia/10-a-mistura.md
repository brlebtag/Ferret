# 10. A mistura

> **Parte 1 · A música, do zero.** Este capítulo vem depois de [8. O arranjo e a forma](08-o-arranjo-e-a-forma.md) e de [9. Os instrumentos e o timbre](09-os-instrumentos-e-o-timbre.md). Lá, cada instrumento ganhou um papel e uma região (o grave, o meio, o agudo). Aqui, eles tocam juntos, e o trabalho é fazer cada um ser ouvido.

Uma música pronta não é só a soma das notas. Os mesmos instrumentos, tocando as mesmas notas, podem soar limpos ou embolados, perto ou longe, com a melodia na frente ou escondida. O trabalho de acertar isso se chama **mistura** (a mixagem): quanto cada instrumento soa, de que lado ele vem, em que sala ele toca, e quem abre espaço para quem.

Este capítulo explica as ferramentas da mistura, uma por uma, e termina na folha de conferência, a imagem que mostra a mistura inteira de uma vez.

## O volume de cada um

Ouça a mesma música duas vezes. Nas duas, o sino toca o tema, o piano faz os acordes e o baixo marca a fundamental. Só muda o volume do sino.

```ferret
# O volume de cada um: a mesma música duas vezes. Na primeira, o sino fica escondido; na segunda, ele vem para a frente
song tempo=90 key=C
inst sino  bell decay=1.5
inst piano piano vol=-4
inst baixo bass vol=-6
chords c : I vi IV V
pattern tema step=1/8 oct=5
  sino : 3 - 5 - 6 5 3 - | 1 - 2 3 2 - - . | 4 - 6 - 8 6 4 - | 5 - 4 3 2 - - .
section atras bars=4 chords=c
  sino  : vol=-16
  piano : chord 1/4
  baixo : root 1/2
  play tema
section frente bars=4 chords=c
  piano : chord 1/4
  baixo : root 1/2
  play tema
arrange atras frente
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=lZExT8MwEIV3_4onsTYtaZMIgjwxdYGt-8W-FovYjmwnoqi_jJU_hhoHWFhYrNPd833v2Td4xuT70TI0Q5EmjLYFwXK0BPv5EY0i6JEiJn7nuMYTYQjGsgm0gkc0zuN4FXFU3mmj_QMcIfJpdJpW4J4xscVAgUA4BnaJRfTuhMR28PL-Fq98lo_CuJjyPnTc99Cs6CzLdZ0ngyHnl3PyvSyq3O_IvHl0FGNuN0K9-KAjFFrsMRnsDziIgVLi4K5QQkw8yHJzB6-SrAUytsUOBWoUaFDP9QUlCmyxwxYFCqxxQTXPC9yhmevLfKP61YjIKhnvQClQREchygrZlFTfMLTZbtkILKnaLEK5qQSWXC2C9wnlZnuV9XSeA_wg8nP-wfj3RgqB3IkX08s3fQE&nome=guia-10-a-mistura-1)

Na primeira metade, o tema está lá, mas é preciso procurar por ele: o piano chama mais a atenção. Na segunda, o tema vem para a frente, e o piano vira o fundo. Nenhuma nota mudou.

O volume se mede em **decibéis** (dB). É uma escala que conta como o ouvido sente, e não como a régua mede:

- **−6 dB** é mais ou menos a metade da força do som; **+6 dB**, o dobro.
- **−1 dB** quase não se nota. **−3 dB** já se ouve. **−10 dB** soa como "a metade do volume" para o ouvido.
- **0 dB** é o volume de partida do instrumento. Por isso o volume quase sempre é escrito em números negativos: abaixar é mais comum que subir.

No exemplo, o sino desce 16 dB na primeira seção (`vol=-16`, escrito só ali) e volta ao de partida na segunda. O piano e o baixo ficam o tempo todo um pouco abaixo (`vol=-4` e `vol=-6`).

A regra de quase toda mistura é simples: **a melodia na frente, o resto atrás.** A melodia é o que a pessoa vai cantarolar depois. Os acordes e o baixo seguram a música, mas não precisam ser ouvidos com atenção.

## O lado (o pan)

Ouvimos com duas orelhas. Um som que vem da esquerda chega um pouco mais forte na orelha esquerda, e o cérebro sabe de onde ele veio. Num fone ou num par de caixas de som, a música também tem esquerda e direita. Escolher o lado de cada instrumento se chama **pan** (de *panorama*).

```ferret
# O lado: o chocalho à esquerda, o chimbal à direita, e a harpa que atravessa de um lado ao outro
song tempo=100 key=G
inst chocalho shaker pan=-0.7 vol=-6
inst chimbal  hat pan=0.7 vol=-8
inst harpa    pluck
inst baixo    bass vol=-4
chords c : I IV vi V
pattern miudo
  chocalho : x x x x x x x x x x x x x x x x  vel=0.3..0.6
  chimbal  : . . x . . . x . . . x . . . x .
section a bars=4 chords=c
  harpa : arp updown 1/8 oct=4 pan=-1>1
  baixo : root 1/4
  play miudo
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=hZBNasMwEIX3OsWDbhPFpiYNBnVbsuou-7EkYhHbo-jHdW7Tu_RiJbbbbApFMILHNzPvzRPe0ZHhGgzdsqauZXx9wsZrtsHQZtZd31B3l40L1iXawILQUvCEa7agFGi0MRKMRe7niSAG5xRYRB7OSLb3rMqiwMXe1JtwQ0yPjbGliw3wNKhtIV8wcqe2-x9oWY-W0kz8AocFWHwA8F3Wl0VryE181xqKcaEroVsOJkKjxhHHE0aHk_CUkg0DepcNCzw81Zj-eRhtpwr5LGUh93Pr6rSGhMQ01z9_Ea1OjgcQGgpRVVi8KS2w5qlBwSN7wx8Dyt0BrJOqlhOVr6XAmrFGYE4od5W4X4BuaxIKgYazBYlv&nome=guia-10-a-mistura-2)

Ouça de fone. O chocalho vem da esquerda (`pan=-0.7`), o chimbal da direita (`pan=0.7`). A harpa começa toda à esquerda e atravessa até a direita ao longo dos quatro compassos (`pan=-1>1`). O baixo fica no meio.

O pan vai de **−1** (todo à esquerda) a **1** (todo à direita); **0** é o meio. Algumas regras que quase toda música segue:

- **O grave fica no meio.** O bumbo e o baixo carregam a força da música. No meio, eles saem pelas duas caixas e não puxam a música para um lado.
- **A melodia também fica no meio,** ou perto dele. É o que a pessoa presta atenção.
- **Os instrumentos que fazem papéis parecidos vão para lados opostos.** Dois chocalhos, duas guitarras, o chimbal e o chocalho: um de cada lado, e os dois se ouvem melhor.
- **Nada de extremos sem motivo.** Um instrumento todo num lado só some para quem ouve com um fone de um ouvido só. `0.3` a `0.7` já abre bastante.

O pan não deixa nada mais forte ou mais fraco: ele só separa. Dois instrumentos na mesma altura, um de cada lado, brigam menos que os dois no meio.

## A sala (o reverb)

Toda música é tocada em algum lugar. Num quarto pequeno, o som some logo. Numa igreja, ele bate nas paredes e continua soando por segundos depois que a nota acabou. Esse som que fica é a **sala** (o reverb). Ouça a mesma frase três vezes: seca, perto e longe.

```ferret
# A sala: a mesma frase três vezes. Seca, perto e longe
song tempo=84 key=Am room=4
inst harpa pluck decay=1.2
chords c : i VI
pattern frase step=1/8 oct=4
  harpa : 1 . 3 . 5 . 8 . | 7 . 5 . 3 . . .
section seca bars=2 chords=c
  harpa : reverb=0
  play frase
section perto bars=2 chords=c
  play frase
section longe bars=2 chords=c
  harpa : reverb=0.8
  play frase
arrange seca perto longe
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jZDPSgNBDIfv8xQ_8Cqj2664LMyhx54F7-k0tkt3_pCMhRWfqK_RFyvtLKLowWNCvt-X5A4rKI3UgxBYA-FNSBlFzifFkT9YLV7Y0z0yS0lgjCnu2GiKOxQOObmuxYEntwqQlIJrzRC1YE-SCXl89wds2dPkGrswfp9kq_DoMeB1bTKVwhJnqxbOrnnokHxxrcEc0qOBxRIWT7DoYPGJ57m6di2sUfZlSBHKnrAhUbdAlTn_LUj4yLJxjwbII03V-wXXE3_Tf4zevvAPke1-8iRCV_K2Z_XVh14A&nome=guia-10-a-mistura-3)

Na primeira vez, cada nota acaba onde a harpa acaba. Na segunda, cada nota deixa um rastro curto. Na terceira, o rastro cresce, e a harpa parece estar do outro lado de um salão.

A sala tem dois controles diferentes:

- **O tamanho da sala** é da música inteira: quantos segundos o eco leva para sumir. No exemplo, `room=4` é uma sala grande. O padrão é `2.2`.
- **Quanto de cada instrumento vai para a sala** é de cada um: `reverb=0` é seco, `reverb=0.8` é longe. O padrão é `0.2`, um pouco de sala.

Isso é como a música de verdade: todos os músicos tocam na mesma sala, mas o violino perto do microfone soa seco, e o coro no fundo soa longe. Com a sala, a mistura ganha **profundidade**: não só esquerda e direita, mas também perto e longe.

Cuidado com a sala no grave. Um baixo com muita sala vira uma nuvem, e as notas emendam umas nas outras. Por isso o Ferret tira o grave do que vai para a sala (abaixo de uns 160 Hz): o bumbo e o baixo continuam secos e firmes, mesmo com `reverb=` alto.

## O eco (o delay)

A sala é um rastro que se espalha. O **eco** (o delay) é outra coisa: a nota volta inteira, mais fraca, depois de um tempo certo, como um grito na montanha.

```ferret
# O eco: cada nota da harpa volta uma colcheia pontuada depois, mais fraca e mais escura
song tempo=96 key=Em
inst harpa pluck decay=0.8 echo=1/8. echo.mix=0.35 echo.feedback=0.4
inst tapete pad cut=900 vol=-6
chords c : i VI III VII
pattern gotas step=1/8 oct=5
  harpa : 1 . . . 5 . . . | 3 . . . . . . . | 4 . . . 3 . . . | 2 . . . . . . .
section a bars=4 chords=c
  tapete : chord hold
  play gotas
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=VY69bsMwDIR3PcUBXVvVaX7QGNDYwVO37AzFxEJsUZDkogH68EViN0DBgXeHA_k94RPC2oLJE6JWgif0lBPhS4dKmEYC68C9BELSWKdb00vSUJ4xUig4ZWKCzEYKT5lM0XhGlTGp2-9wkav7GE2IpS7H0zDxBV6Yrq6x7xDu1a1e3-1d2TF8u8aut7M7ifgj8cU1djMfqZSkChJ58FTdvmluuO5lZ7jX7AsYLQIOHbquw6HrTKJaJUectVJBqZJu76Bc3dZgoWqxgr3Pdtk_WC_KPpLNotaP5O1_xxThGjSCcKRc3AYzlWODP_R2ztDr4A2QBrrObIZypngWkPkF&nome=guia-10-a-mistura-4)

A harpa toca poucas notas, com espaço entre elas. O eco enche esse espaço: cada nota volta uma colcheia pontuada depois (`echo=1/8.`), e de novo, e de novo, cada vez mais fraca e mais escura.

O eco da música tem três controles:

- **O tempo** entre as voltas, medido no tempo da música (`echo=1/8.`, `echo=1/4`). Assim o eco cai junto com o ritmo, e não fora dele. A colcheia pontuada é o eco clássico: a volta cai entre as notas, e o ritmo fica mais rico.
- **O quanto do som vai para o eco** (`echo.mix=`, de 0 a 1; o padrão é `0.3`).
- **Quantas vezes ele volta** (`echo.feedback=`, de 0 a 0.9): com `0.2`, duas ou três voltas; com `0.7`, muitas.

O eco funciona bem em melodias com espaço, como a harpa do exemplo. Numa melodia rápida, cheia de notas, as voltas caem em cima das notas seguintes, e tudo embola. O Ferret avisa quando o eco de cada nota passa por cima de umas seis notas diferentes ou mais.

## O volume medido (LUFS) e o pico

Até aqui, o volume foi de cada instrumento: quem soa mais que quem. Falta o volume **da música inteira**: quanto ela soa quando alguém aperta o play.

Um número só não basta. Uma música pode ter um som muito forte e curto (a batida do bumbo) e soar baixinha no resto. Outra pode nunca passar de um certo ponto e soar alta o tempo todo. Por isso a mistura usa duas medidas:

- **O pico** é o ponto mais forte do som, mesmo que dure um instante. Ele se mede em **dBFS**: 0 dBFS é o máximo que o arquivo guarda. Passar disso corta o som, que sai rasgado. O pico fica sempre abaixo de 0, com uma folga: −1 dBFS é o costume.
- **O volume medido** é a média de quanto a música soa ao ouvido, ao longo dela toda. Ele se mede em **LUFS**, uma conta feita para imitar o ouvido: ela pesa mais os sons médios e agudos, que o ouvido sente mais, e ignora os silêncios.

O que se ouve como "volume" é o LUFS, e não o pico. Duas músicas com o mesmo LUFS soam igualmente altas, mesmo que uma tenha picos bem maiores. É por isso que os serviços de música e os jogos combinam um LUFS: −14 nas plataformas de música, por volta de −16 nos jogos. Assim, uma música não soa mais alta que a outra quando a lista troca.

No Ferret, você não precisa acertar isso à mão. Ele mede a música inteira e leva ao volume pedido (`target=`, −16 LUFS de partida), e segura os picos abaixo de −1 dBFS. O `vol=` de cada instrumento é só o equilíbrio entre eles. O `--info` mostra as medidas:

```text
volume: -16,0 LUFS (meta -16), pico -1,9 dBFS, o limitador apertou 0,0 dB

seções, na ordem do arrange
  compassos   seção   acordes    volume
  1 a 4       intro   Am F C G   -19,8 LUFS
  5 a 8       a       Am F C G   -14,0 LUFS
```

A música inteira chegou nos −16 LUFS pedidos, e o pico ficou em −1,9 dBFS. Cada seção tem o seu volume: a introdução, só com o tapete e o baixo, soa quase 6 dB mais baixa que a parte com a batida. É assim que deve ser: a música tem volume que sobe e desce, e o número da música inteira é a média.

O `--info` também mede **cada instrumento sozinho**, em LUFS. É a medida mais útil da mistura: ela diz quem está na frente sem precisar ouvir.

## Por que um instrumento some

Às vezes um instrumento está lá, tocando as notas certas, e mesmo assim ninguém ouve. Quase sempre é porque outro instrumento está **na mesma região**, mais forte.

<!-- aviso: o instrumento harpa some -->
```ferret
# A briga: a melodia da harpa e o tapete das cordas na mesma altura. As cordas, fortes, cobrem a harpa
song tempo=90 key=C
inst harpa   pluck vol=-14
inst cordas  strings vol=4
inst baixo   bass vol=-4
chords c : I vi IV V
pattern tema step=1/8 oct=4
  harpa : 3 - 5 - 6 5 3 - | 1 - 2 3 2 - - . | 4 - 6 - 8 6 4 - | 5 - 4 3 2 - - .
section a bars=4 chords=c
  cordas : chord hold oct=4
  baixo  : root 1/2
  play tema
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=RZBNb8IwDIbv-RWPtCuBFQraKvWAduIPcHfTrFS0SZUENCR-_NQPtpMtP7bf137jSBXaRgqE3na-boVauEgYBIsnyWCTpZaI8WEMbuyMvSBdugVZc3yhFd8-JBtXGF8F27MsUtG7hmT7wZef71zto_xSrYtp0YGhu5krd9-VOstntKgRU2hdEye4oEraHw9UEue6zpW5-FBHDAUn7i2nM2c1SEo2uFFaiMkOZbb5wJtU5opFvGCHZo_mwH7Kn2RotuzYotGseZJPXPPBYcqf00T-36OiNan1DqGSEMuc2VFpFK9birnGxXf1n4vlmILgfSLbbNX4DnlMppWEIK6xiPoF&nome=guia-10-a-mistura-5)

<!-- figura: roll titulo="A briga: a harpa (o tema) e as cordas (o tapete) na mesma região, do dó 4 ao lá 5" -->
![A harpa e as cordas na mesma região do piano roll](img/10-roll-briga.svg)

A harpa toca o tema do dó 4 ao dó 5. As cordas seguram os acordes logo acima, do si 4 ao lá 5, bem mais fortes. As duas soam na mesma faixa de frequência, e a mais forte cobre a mais fraca. Esse efeito se chama **mascaramento**: o ouvido não consegue separar dois sons parecidos na mesma altura, e só percebe o mais forte.

O Ferret mede isso e avisa:

```text
nos compassos 1 a 4, o instrumento harpa some: entre 350 e 1.400 Hz, onde ele soa mais,
cordas fica 19 dB acima dele. Mude a oitava de um deles (oct=) ou baixe o vol= de cordas uns 7 dB (vol=-3).
```

O aviso já diz as duas saídas, e elas são as mesmas de qualquer mistura:

1. **Separar as regiões.** Um instrumento sobe ou desce uma oitava, e cada um fica com a sua faixa.
2. **Equilibrar o volume.** Quem cobre abaixa, quem some sobe.

A primeira é quase sempre a melhor. Volume só resolve até certo ponto: duas coisas na mesma região continuam se misturando, mesmo equilibradas. Ouça as duas saídas juntas:

```ferret
# A briga resolvida: as cordas descem uma oitava e ficam mais baixas, e a harpa sobe de volume
song tempo=90 key=C
inst harpa   pluck vol=-4
inst cordas  strings vol=-2
inst baixo   bass vol=-4
chords c : I vi IV V
pattern tema step=1/8 oct=4
  harpa : 3 - 5 - 6 5 3 - | 1 - 2 3 2 - - . | 4 - 6 - 8 6 4 - | 5 - 4 3 2 - - .
section a bars=4 chords=c
  cordas : chord hold oct=3
  baixo  : root 1/2
  play tema
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=RZDBboMwEETv_oon9VqahpCoReJQ9ZQfyH0xLrECGHkd1Ej5-ApI1NtoZ0Yzsy98UUffCtFp6CbfSIkoNsRGlMapdT3XXgg-ySQ4fryVnl68Uov_FX3FIZwljoKG2tE4ptBde2c0DC3J9WOoPt-5uFv1bfyg6aGGsbvay6yusmJlHsloin5odeXylZvzAlCL6tNkzyE2iqXkyOQ5njiZUVJycZijBU1urLabD4JNVWF4hJfsyNiTcWC_4DtbMnJ25GRkvHGnWPiMDw4Lvi-O4l9j1Nnkw4BQS9SqYG1UWcNzTLneOIeuWVrsDM8xJTGExHaTm_kdcltKG4lRhtYh5g8&nome=guia-10-a-mistura-6)

<!-- figura: roll titulo="Resolvida: as cordas descem para o si 3 ao lá 4, e a harpa fica com o agudo" -->
![As cordas embaixo e a harpa em cima, cada uma na sua faixa](img/10-roll-resolvida.svg)

Agora as cordas ficam embaixo da melodia, como um tapete, e a harpa canta por cima. Repare que elas ainda se tocam um pouco (a harpa desce até o dó 4, e as cordas sobem até o lá 4). Não precisa separar tudo: basta que cada um tenha a sua região principal.

### A melodia na frente (role=lead)

O aviso de briga espera o instrumento sumir: os outros 15 dB acima dele, por dois compassos. Para a melodia, isso é tarde. Ela precisa **ir na frente**, e não só se ouvir. Escreva `role=lead` no `inst` da melodia, e o Ferret confere ela mais de perto: os outros 9 dB acima, já num compasso só, dão o aviso.

<!-- aviso: a melodia, harpa, perde a frente -->
```ferret
# A harpa é a melodia (role=lead). As cordas, já embaixo dela, ainda tocam alto demais no compasso 2
song tempo=90 key=C
inst harpa   pluck vol=-4 role=lead
inst cordas  strings vol=4
inst baixo   bass vol=-4
chords c : I vi IV V
pattern tema step=1/8 oct=4
  harpa : 3 - 5 - 6 5 3 - | 1 - 2 3 2 - - . | 4 - 6 - 8 6 4 - | 5 - 4 3 2 - - .
section a bars=4 chords=c
  cordas : chord hold oct=3
  baixo  : root 1/2
  play tema
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=RZAxbsJAEEX7PcWT0iQShgAGEUsuUCouQD-sV7DB9li7GxQkLpMy5-BiETYk3dfMH_3354k1BwmdcP1BaFytlReeg9aurJ1UL2PWEauhkjji4_qNa3biv5TK1TJCfFsJSa00SJ1u40Z8pFWsNp3EqMxM1HZPck2n5dsrR3cu341vY7pnQ1d_2iMnrcss5y988AzhEFPw7T72rnxYDSSwkxjv18YeNFQRS8GGk2ezZWs6ScmF9sYgxOS6cjpZoTaVueFOUTAnY0HGkkWvL0zJmDFnRkbGmAt5v89Ysez1pb_I_z0mOpu8tgg7CbHMGYhKa3h0KYYZB62rnmJueJQpCKqJ6WRmbn-Rcw9tJARp9w4xvw&nome=guia-10-a-mistura-7)

```text
no compasso 2, a melodia, harpa, perde a frente: entre 350 e 710 Hz, onde ela soa mais,
cordas fica 9 dB acima dela. Mude a oitava de um deles (oct=) ou baixe o vol= de cordas uns 3 dB (vol=1).
```

Sem o `role=lead`, a mesma música não dá aviso nenhum: a harpa não some. Com ele, o Ferret diz que ela já não vai na frente. Com `vol=-2` nas cordas, como no exemplo anterior, o aviso some.

O `role=lead` não muda o som. Ele muda o que o Ferret confere e a folha de conferência, que desenha as notas da melodia com um contorno claro. Quando a melodia passa de um instrumento para outro, escreva na seção: `oboe : role=lead` diz que, ali, a melodia é o oboé.

### O grave que embola

A briga mais comum de todas acontece lá embaixo. O grave tem pouco espaço: as notas graves vibram devagar, e duas notas graves perto uma da outra soam como um ronco, e não como um acorde. Ouça o piano tocar os acordes no grave, junto com o baixo, e depois subir.

<!-- aviso: embolam o grave -->
```ferret
# O grave que embola: o piano toca os acordes lá embaixo, junto com o baixo. Na segunda metade, ele sobe duas oitavas
song tempo=90 key=Dm
inst piano piano vol=-2
inst baixo bass vol=-2
inst sino  bell vol=-6
chords c : i VI III VII
pattern tema step=1/4 oct=5
  sino : 5 - 3 - | 1 - - - | 3 - 2 - | 1 - - -
section embola bars=4 chords=c
  piano : chord 1/4 oct=1
  baixo : root 1/4
  play tema
section limpo bars=4 chords=c
  piano : chord 1/4 oct=3
  baixo : root 1/4
  play tema
arrange embola limpo
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jZG7TsQwEEV7f8WVaDfAvpCI5I4mDXTbT5xRMDie4HFWrLQ_w7fwYyiPRVCBLFny8ejcGfsKT2gTHRlvA4O7WgKVEPSeoiCLI4iCnKSGFeHzY6wh_y4rvAwxC5x0EEzoGo8E5XaIDaHjTA2vwIGhUjOagRTiMx1JjUpskbnrxd7f4pVP9qEzPmpeguf9KMEWm5lPCahJ9RdWHwWoOYQZ3xn3LKlROJTwOFSoqgqHqjI95cwpjqkEzdzb9c0O4rLdG8yeEnsU2KLAGWsU0zpP581PZpRd9hKX50JNSe0Oc7B1Bkv75YxwyVkbLGOUSCJ5vBiLA52mrr69wXe9_Fu7_UtLKVFsL787280X&nome=guia-10-a-mistura-8)

<!-- figura: roll compassos=8 titulo="O piano no grave, em cima do baixo (compassos 1 a 4), e depois duas oitavas acima (5 a 8)" -->
![O piano em cima do baixo nos quatro primeiros compassos, e duas oitavas acima nos outros quatro](img/10-roll-grave.svg)

Nos quatro primeiros compassos, o acorde do piano fica entre o dó 2 e o si bemol 2, e em três deles toca a mesma nota do baixo (no piano roll, o baixo some debaixo do piano). O acorde e o baixo viram uma massa só. Nos quatro últimos, o piano sobe, o baixo fica sozinho embaixo, e cada um volta a ser ouvido.

A regra que quase todo arranjo segue: **abaixo do dó 3, só um instrumento de cada vez toca notas** (o baixo), e o bumbo bate junto com ele. Os acordes ficam do dó 3 para cima.

O Ferret avisa quando duas notas perto demais tocam juntas lá embaixo:

```text
no compasso 1, o instrumento piano toca D2 e F2 juntos: 3 meios-tons de distância, lá embaixo, embolam o grave. Suba piano uma oitava (oct=) e deixe uma nota só lá embaixo
```

O limite muda com a distância: a terça menor (3 meios-tons) embola abaixo do dó 3, a terça maior abaixo do si bemol 2, e as segundas (1 e 2 meios-tons) já abaixo do mi 3. A quinta e a oitava, não: elas são o power chord e o baixo dobrado. A nota curta (o `pizz`, o `staccato`) não fica soando, e não conta. Na folha de conferência, o grave que embola aparece no espectrograma: um bloco amarelo grosso na faixa de baixo (de 50 a 200 Hz), que some quando o piano sobe.

## A compressão e o duck (o bumbo que abre espaço)

Há mais um jeito de dois instrumentos dividirem o mesmo lugar: **um de cada vez**. Ouça:

```ferret
# O duck: o tapete e o baixo abaixam a cada batida do bumbo e voltam aos poucos. É o bombear da música de pista
song tempo=124 key=Am
inst bumbo  kick
inst chimbal hat vol=-10
inst tapete supersaw cut=3000 vol=-8 duck=bumbo duck.amount=0.7
inst baixo  bass vol=-4 duck=bumbo
chords c : i VI III VII
pattern batida
  bumbo   : x . . . x . . . x . . . x . . .
  chimbal : . . x . . . x . . . x . . . x .
section a bars=4 chords=c
  tapete : chord hold oct=4
  baixo  : root 1/8
  play batida
arrange a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=fVAxbsMwDNz1igM613VaAw0MaMjoqVt2WhJiwZZpSHSbPKFf6pqPFYqcoksLDkeQPPKOD3iDXc3YgiG0OHFwYPTkzwzKQAEEQ5bQk3hLsIx-DT3D4Z0nyX1OWHg1nCpcPzOdQ-8owhLC9St5Q7AOi09CKvF8griwsN49NxjdRR-C8nOSbS1Gb8ZSMIMPPU0YSPIt_birS2OTmtbFxUQfMKvol7quy9T-ZkmXdTmtKPA6i66r1-3SzR96SqlQml8UZQaONsGghcexQ9d1OHadWkjExXl7hMJdMFqcUd3iD1T48dL-N5dRJWfE84z88Zh0g6JHG4W78bbUMPBkwUZ0k9UUUy0is2D3tFfAMtHlrpdipPnkQOob&nome=guia-10-a-mistura-9)

O tapete segura o acorde o compasso inteiro, mas não soa parado: a cada batida do bumbo, ele abaixa de uma vez e volta a crescer até a batida seguinte. O baixo faz o mesmo. O som parece respirar no tempo da música. É o som da música de pista (o house, o trance).

Para entender de onde isso vem, primeiro a ideia da **compressão**. Um compressor é um controle de volume automático: quando o som passa de um certo ponto, ele abaixa; quando o som volta, ele solta. Na música gravada, ele serve para segurar um cantor que às vezes grita e às vezes sussurra, para que as duas coisas soem perto do mesmo volume.

O **duck** (de *to duck*, abaixar a cabeça) é um compressor que escuta **outro instrumento**. O tapete não abaixa porque ele mesmo ficou forte: ele abaixa porque o bumbo tocou. Na linguagem do estúdio, isso se chama compressão com cadeia lateral (o *sidechain*). Ele serve para duas coisas:

- **Abrir espaço.** O bumbo e o baixo soam na mesma região grave. Com o duck, o baixo sai do caminho no instante do bumbo, e a batida soa limpa e forte.
- **Dar movimento.** Um tapete parado ganha um pulso, no tempo da música.

No Ferret, o duck é uma opção do instrumento: `duck=bumbo` diz quem ele escuta, e `duck.amount=` diz o quanto ele abaixa, de 0 a 1 (o padrão, `0.6`, é uns 8 dB). Ele abaixa em 4 milésimos de segundo e volta aos poucos.

E o compressor da música inteira? O Ferret tem um só, no fim de tudo: o **limitador**, que segura os picos abaixo de −1 dBFS. Ele é um compressor muito rápido, que só age quando um pico passa do teto. Quando ele precisa apertar mais de 3 dB, as batidas ficam achatadas, e o Ferret avisa, dizendo o compasso e quem mais pesa ali. A saída é baixar o `vol=` desse instrumento, e não aceitar o achatamento.

## A folha de conferência, parte por parte

Ouvir é a única conferência que decide. Mas antes de ouvir, uma imagem mostra muita coisa da mistura de uma vez: quem toca onde, quem está forte, onde o grave embola. Essa imagem é a **folha de conferência**, que o Ferret grava com o `--contact`.

Para ler a folha, use esta música. Ela junta quase tudo o que o capítulo mostrou: o volume, o lado, a sala, o eco, um filtro que abre e o duck.

```ferret
# Uma mistura inteira: a introdução abre o filtro do tapete, depois a batida entra e o tapete abaixa a cada bumbo.
# O sino fica no meio e na frente, o chimbal à direita, a harpa à esquerda com eco, e a música volta para a parte a
song tempo=120 key=Am room=2.5 target=-16
inst bumbo   kick
inst chimbal hat vol=-12 pan=0.5
inst baixo   bass vol=-4 duck=bumbo
inst tapete  pad cut=2000 vol=-10 duck=bumbo duck.amount=0.7
inst harpa   pluck vol=-10 pan=-0.5 echo=1/8. echo.mix=0.3
inst sino    bell vol=-4 reverb=0.35
chords c : i VI III VII
pattern batida
  bumbo   : x . . . x . . . x . . . x . . .
  chimbal : . . x . . . x . . . x . . . x .
pattern tema step=1/8 oct=5
  sino : 5 - - 3 1 - - . | 3 - 2 - 1 - - . | 3 - - 5 6 - 5 3 | 5 - - - . . . .
section intro bars=4 chords=c
  tapete : chord hold oct=3 cut=300>2000
  baixo  : root hold
section a bars=4 chords=c
  tapete : chord hold oct=3
  harpa  : arp up 1/8 oct=4
  baixo  : root 1/8
  play batida tema
arrange intro a loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=lVPLitwwELzrKwr2OvZ6Ht4sBgVynFNO2Xtb7p0RYz0iycss7McEcsg_5Do_FmR5hpCwgWBQN011dfXDd_hiCEbHNAWCtol1oA6zG9wwXX5cvjtQHxgOz3pMwWFwSOQ58QoDe6cjCD0lPRDYpkDI2IIA9aTPBIKigdBPpne1uMNnRG0zoSJYB8PagWEJz4FtJnZQR216GnH5hkEH1olWIBwpeMoxjl8nDgNBOQNWbgUGwVx-xsz54sZE8BRyaU8hKxHR2QMSG-_ketPgxK_yk0FwzshN3SJROHCS1fpBaBtTEQvgpNWpRK6SjpRyBVmtN_BkZVO3Swrpc07pKcaC2GGY1EnOXAWzDAaeBqgpyU3TNAtb8xt4dmsybrJJNvWHklzaB_w4qdMtK2uomroFq6OT6_vHevZqo8-yqbcldR541sbjeNUW-IVDnzGtUEcXhgiFDhpPe-z3ezzt98JTShzssmGB21w6nFHP3ztW4Dax7l-4bG9lEhtCTOxzH3AqyVagiO_QokKFLdazrfGGLSpsUP0RqdDiYX63eFuyqqVYLSKrpJ0tJ46eQpQ7lPalErhuqCsxHN04zEK28762TfMx7yxPoqy7yzeUZtyNm_6HV-C62A4UPCaPa_O7v8qs7x9FPgB6vf50eWSCQiB74KUpwuiclyR-AQ&nome=guia-10-a-mistura-10)

```text
node cli/ferret.js mistura.ferret --contact
```

O comando grava `mistura.png`. A folha tem o tempo da esquerda para a direita, como uma partitura, e as partes empilhadas de cima para baixo:

<!-- figura: folha numeros=sim largura=860 arquivo=mistura.ferret -->
![A folha de conferência da mistura, com as oito partes numeradas na margem: o cabeçalho, as seções, as notas, a bateria, as faixas do timbre, o espectrograma, o volume e a legenda](img/10-folha.svg)


1. **O cabeçalho**, a primeira linha: o nome do arquivo, o andamento (120 bpm), o tom (Am), o compasso (4/4), quantos compassos e quanto dura, com a cauda (16 s e mais 5 s de cauda, o tempo que a sala e o eco levam para sumir). Na segunda linha, as medidas da mistura: o volume (−16,0 LUFS, com a meta ao lado), o pico (−1,9 dBFS), quanto o limitador apertou (0,0 dB: nada), o `seed=` e o loop ("loop 8,0 s, sem estalo").
2. **As seções e os compassos.** Uma faixa colorida com o nome de cada seção (`intro`, `a`), e embaixo dela o número de cada compasso com o acorde dele (`1 Am`, `2 F`…). Um compasso com aviso ganha um traço vermelho embaixo.
3. **As notas** (o piano roll): cada instrumento na sua cor, do grave embaixo ao agudo em cima, com os nomes das oitavas à esquerda (C2, C3…). Aqui se vê a região de cada um: o baixo, em lilás, no dó 2; o tapete, em verde, do si 3 ao lá 4; a harpa, em vermelho, correndo de lá para cima; o sino, em amarelo, lá em cima, perto do dó 6. Ninguém pisa em ninguém. Quanto mais forte a nota, mais viva a cor. A palavra `loop` e um tracejado verde marcam onde a parte que repete começa; o tracejado branco, onde a música acaba (depois é a cauda).
4. **A bateria.** Uma linha por peça (`bumbo`, `chimbal`), com um traço em cada batida. A altura do traço é a força. Na folha, o bumbo cai nos quatro tempos, e o chimbal entre eles: o contratempo, visto de longe.
5. **As faixas do timbre e do duck.** Uma faixa para cada opção que muda ao longo da música. A do `cut` mostra o filtro do tapete subindo durante a introdução (`300>2000`), forte onde a seção escreve e cinza onde vale o do `inst`. As duas do `duck` mostram o volume do baixo e do tapete: uma linha reta na introdução, sem bumbo, e um serrote na parte `a`, que cai a cada batida e volta devagar.
6. **O espectrograma**: o som de verdade, depois da mistura. O grave embaixo (50 Hz), o agudo em cima (10 mil Hz), e a cor diz a força: o escuro é fraco, o amarelo é forte. Na introdução, a cor forte fica embaixo, e cada acorde novo desenha um risco claro que sobe até o agudo e se apaga. Na parte `a`, cada batida do bumbo desenha uma coluna amarela fina no grave, e o chimbal pinta pontos no alto. Depois do fim, a cauda da sala vai escurecendo para a direita. É aqui que se vê o **grave que embola**: um bloco amarelo grosso e sem buracos na faixa de baixo.
7. **A curva de volume** (LUFS): o volume da música ao longo do tempo, com a meta (−16) num tracejado vermelho. Na introdução, a curva fica abaixo da meta; quando a batida entra, ela sobe e passa um pouco da meta, com dentes pequenos. Um buraco fundo no meio da curva é um silêncio que talvez não devesse estar lá.
8. **A legenda**: cada instrumento com a cor, o timbre, o volume sozinho e a faixa em que ele soa (`baixo (bass) -21 LUFS 35-200 Hz`, `sino (bell) -22 LUFS 890-1.300 Hz`). É a mistura em números: quem está mais forte, e quem divide a faixa com quem.
9. **Os avisos**, por extenso, embaixo de tudo, quando há algum. Esta música não tem nenhum.

Com a folha, o caminho é sempre o mesmo: o aviso (ou o ouvido) aponta um compasso, a folha mostra o que toca ali e em que região, e a mudança é de oitava, de volume, de lado ou de sala. Na página, a aba **Folha** mostra a mesma imagem, e um clique num compasso toca dali.

## Em resumo

- **O volume** se mede em dB: −6 é mais ou menos a metade da força. A melodia vai na frente, o resto atrás.
- **O pan** põe cada instrumento num lado, de −1 a 1. O grave e a melodia ficam no meio; os parecidos, em lados opostos.
- **A sala** (o reverb) dá a distância: o tamanho é da música (`room=`), o quanto vai para ela é de cada instrumento (`reverb=`). O grave fica seco.
- **O eco** (o delay) devolve a nota inteira, no tempo da música. Fica bem em melodias com espaço.
- **O pico** (em dBFS) é o ponto mais forte; **o LUFS** é o volume que o ouvido sente. O Ferret leva a música ao LUFS pedido e segura o pico em −1 dBFS.
- **Um instrumento some** quando outro, mais forte, toca na mesma região. Separe as oitavas primeiro; equilibre o volume depois.
- **O grave embola** com duas coisas abaixo do dó 3. Lá embaixo, só o baixo (e o bumbo).
- **O duck** abaixa um instrumento quando outro toca: o bumbo abre espaço, e o tapete respira.
- **A folha de conferência** mostra tudo de uma vez: as notas, a bateria, o timbre, o som, o volume e os avisos.

## Para experimentar

1. No exemplo do volume, troque o `vol=-16` do sino por `vol=-8`. Ele ainda está atrás do piano? E com `vol=-4`?
2. No exemplo do lado, ponha o chocalho e o chimbal os dois no meio (`pan=0`). Ouça de fone como eles se juntam.
3. No exemplo do eco, troque `echo=1/8.` por `echo=1/4`, e depois `echo.feedback=0.4` por `0.7`.
4. No exemplo da briga, resolva só com o volume (sem mexer no `oct=`): suba a harpa e baixe as cordas até o aviso sumir. Depois compare de ouvido com a versão resolvida pela oitava.
5. No exemplo do duck, mude o `duck.amount=0.7` do tapete para `0.3`, e depois para `1`.
6. Grave a folha de conferência da música do grave que embola e procure o bloco amarelo nos quatro primeiros compassos.

**No Ferret:** o capítulo 14 (*Os instrumentos no Ferret*) mostra o `vol=`, o `pan=`, a sala, o eco e o `duck=` um por um, e o capítulo 22 (*Conferir sem ouvir*) mostra cada aviso, com o conserto, e todos os comandos de conferir.

**Próximo:** [11. Ler e escrever música](11-ler-e-escrever-musica.md).
