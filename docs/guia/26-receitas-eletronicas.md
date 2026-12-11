# 26. Receitas: a eletrônica

> **Parte 3 · As receitas de estilo.** Este capítulo abre a Parte 3. Cada receita usa o que as Partes 1 e 2 ensinam e aponta para o capítulo de cada ideia: o ritmo e o balanço no [capítulo 6](06-o-ritmo.md), os timbres no [capítulo 15](15-o-catalogo-de-timbres.md), o som que muda numa seção no [capítulo 19](19-as-secoes.md). Depois vêm o [capítulo 27](27-receitas-do-brasil-e-das-americas.md), com o Brasil e as Américas, e o [capítulo 28](28-receitas-do-mundo.md), com o mundo e a orquestra.

Na música eletrônica, quase tudo é máquina: a bateria, o baixo, o tapete. O que separa um estilo do outro é pouco. O andamento, onde cai o bumbo e a caixa, o timbre do baixo e o jeito como o som se mexe no tempo. Este capítulo tem nove receitas: o lo-fi, o house, o trance, o dubstep, o drum and bass, o acid, o trap, o chiptune e a música ambiente.

## Como ler uma receita

Cada receita é uma música inteira. Toque, ouça, e depois mude uma coisa de cada vez.

Depois da música vem a receita, sempre na mesma ordem:

- **o andamento e o balanço:** quantas batidas por minuto, e se o tempo é reto ou balança;
- **a bateria:** onde cai o bumbo, a caixa e o chimbal;
- **o baixo:** o timbre e o desenho dele;
- **os acordes:** a progressão típica do estilo;
- **os timbres:** os instrumentos que dão a cor;
- **a mistura:** a sala, os efeitos e o que o som faz no tempo.

Na música de pista, a bateria é o centro. Por isso, quase toda receita tem a **grade** da batida: um compasso, dividido em dezesseis passos (as semicolcheias), uma linha por instrumento. Os números em cima são os quatro tempos. O quadrado cheio é uma batida; o mais claro é mais fraco. O [capítulo 6](06-o-ritmo.md) explica a grade.

## O lo-fi

O lo-fi é a música calma para estudar: devagar, com balanço, os acordes do jazz e um som gasto de propósito, como uma fita velha.

```ferret
# Lo-fi: o balanço, a batida que nunca repete igual, o piano elétrico gasto e a fita velha
song tempo=78 key=F seed=11 swing=0.6 loose=6ms tape=0.3 vinyl=0.35
inst piano   keys crush=10 chorus=0.4 vol=-6
inst melodia bell decay=1.2 bright=0.2 reverb=0.3 vol=-10
inst baixo   bass cut=260 env=0.8 sub=0.8 vol=-4
inst bumbo   kick tune=52 decay=0.35 vol=-3
inst caixa   snare decay=0.12 tone=0.55 vol=-8
inst chimbal hat decay=0.03 tone=0.2 vol=-10
chords lofi : IVmaj7 iii7 ii9 Imaj7
pattern batida
  bumbo   : x . . . . . x . . . x . . . . . | x . . x? . . x . . . . . . . x? .
  caixa   : . . . . x . . . . . . x?0.3 x . . . | . . . . x . . . . . . . x . x3 .
  chimbal : x x? x x x x? x x x x? x x x x? x x | x x? x x x x? x x x x? x x x x? x x  vel=0.25..0.55
pattern tema step=1/8 oct=5
  melodia : 3 - - 2 1 - . . | 5, - 6, 5, 3, - . . | 4 - 3 2 1 - . . | 3 - - - - - . .
section a bars=4 chords=lofi
  piano : chord hold
  play batida
section b bars=8 chords=lofi
  piano : chord hold
  baixo : root 1/2
  play batida tema
arrange a b loop=b
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=jVNLbtswEN3rFA_o1lL0sR1XAJFdgQBddz-UJxYbilRJypWB3KfoOXKxgqYsIE1RBAT4Gb43__mErzZ_Ui0sJGkyr7_sBgRJQR0JPyaGmUxHcDxyYKjTRHoDi1GRsWD9-js41VmcyAcLBuFJBcKZdU-Zt-aEwMNoxf0Bz3wRX-CZj6Kq4H8qcxJlsYe21rPYDx6BRhZl0eCszEXH2y5TxofFGqIKj85NvhdVia63bvKiLLY4Wy3yfQIPrO1RESRrjSN3dBFVUUM6deqDKIsajs_sZLIUiVWZmJLUHM1I8h7dFES9L8HmLMriAD_J63llbBfCNMirX6p7RpgMi129mIzOJ2yTsB2pmQB4Q45XUFUjWBOj3i3wwwLv1SBJo6ewgsvmBq5Xx2MSjh7aPim0ePw20Pd7KKXi9hmP8ZmNFAI7s1Q1w-p3ixnFuua_zrheltf88O7rJs6wxta-03WDxVzPq85_o9J7bpLKJf7o4vwQt_9dXj6Eim0Zk7cripjvNS-BB4IPPIrq7gDbBbHLsPZRiwY5ctSokC8B7DbIsd_Es9ms0i1yNG9wiZlWgSLz3AVlzXXCnBdbpPKJWL4MS5-3SYre6mMUarrcSnfjy8Q_fISfurqFszaguqvfqrwGn5FzZE5xfGWcx1HI7A8&nome=guia-26-receitas-eletronicas-1)

<!-- figura: grade compassos=1 passo=1/16 insts=bumbo,caixa,chimbal titulo="O lo-fi: o primeiro compasso da batida" -->
![A grade do lo-fi: o bumbo no 1 e fora do tempo, a caixa no 2 e no 4, o chimbal em quase todas as semicolcheias](img/26-grade-lofi.svg)

- **O andamento e o balanço:** devagar, de 70 a 90 batidas por minuto. O `swing=0.6` atrasa a segunda semicolcheia de cada par, e o `loose=6ms` solta cada nota um pouco, como de gente tocando ([capítulo 6](06-o-ritmo.md), [capítulo 13](13-a-musica.md)).
- **A bateria:** o bumbo no 1 e fora dos tempos, a caixa no 2 e no 4, o chimbal em semicolcheias, cada uma com uma força. O `x?` toca metade das vezes, o `x?0.3`, três em dez, e o `x3` é o rufo: a batida nunca repete igual, e o mesmo arquivo toca sempre do mesmo jeito ([capítulo 17](17-nota-por-nota.md)).
- **O baixo:** só a fundamental, de duas em duas batidas (`root 1/2`), redondo e escuro (`cut=260`, `sub=0.8`).
- **Os acordes:** todos com a sétima ou a nona: `IVmaj7 iii7 ii9 Imaj7` desce passo a passo até a casa. É a cor macia do jazz ([capítulo 5](05-os-acordes.md#a-quarta-nota-a-sétima), [capítulo 16](16-os-acordes-no-ferret.md)).
- **Os timbres:** o piano elétrico (`keys`) segura os acordes, e a caixinha (`bell`) canta a melodia, baixinho.
- **A mistura:** o som gasto. No `song`, a fita (`tape=0.3`) faz a altura oscilar de leve e tira o agudo, e o vinil (`vinyl=0.35`) põe o chiado e os estalos. No piano, o `crush=10` tira bits e o `chorus=0.4` faz ele ondular ([capítulo 14](14-os-instrumentos-no-ferret.md)).

A seção `a` não tem baixo nem melodia: é a introdução. O loop volta para a `b` (`loop=b`), e a introdução toca uma vez só ([capítulo 21](21-a-forma-e-o-jogo.md)).

## O house

O house é a música de pista mais simples, e a base de quase todas as outras: o bumbo em todos os tempos (o "quatro no chão"), as palmas no 2 e no 4 e o chimbal aberto no contratempo. Antes de a batida voltar, vem a **subida**: o filtro abre, o tapete cresce e a caixa rufa. Depois dela, a batida volta, com a melodia.

```ferret
# House: o quatro no chão, o baixo no contratempo e a subida, com o filtro que abre e a caixa que cresce
song tempo=124 key=Am seed=5 room=1.2 target=-14
inst bumbo   kick  tune=50 decay=0.3
inst palma   clap  reverb=0.25 vol=-4
inst caixa   snare tone=0.3 vol=-6
inst chimbal hat   decay=0.03 vol=-8
inst aberto  hat   decay=0.18 tone=0.6 vol=-9
inst baixo   bass  cut=500 env=3 res=0.3 drive=2 duck=bumbo vol=-3
inst tapete  pad   voices=4 detune=10 cut=900 attack=0.3 release=0.8 duck=bumbo vol=-8
inst lead    pad   voices=3 detune=10 attack=0.01 release=0.2 cut=3500 width=0.5 vol=-7
chords pista : i7 - VImaj7 VII
pattern batida
  bumbo   : x . . . x . . . x . . . x . . .
  palma   : . . . . x . . . . . . . x . . .
  chimbal : x x . x x x . x x x . x x x . x?  vel=0.3..0.6
  aberto  : . . x . . . x . . . x . . . x .
pattern linha oct=2 gate=0.7 follow=chord
  baixo : . . 1 . . . 1 . . . 1 . . . 1 .
pattern rufo
  caixa : x . . . x . . . x . . . x . . . | x . x . x . x . x . x . x . x . | x x x x x x x x x x x x x x x x | x2 x2 x2 x2 x2 x2 x2 x2 X2 X2 X2 X2 X3 X3 X3 X3
pattern riff step=1/8 oct=4
  lead : 5 - 5 7 8 - 7 5 | 3 - - - . . . . | 3 - 3 5 6 - 5 3 | 2 - - - 7, - . .
section a bars=4 chords=pista
  tapete : chord hold
  play batida linha
section subida bars=4 chords=pista
  tapete : chord hold cut=900>5000 vol=-10>-4
  baixo  : cut=500>2500 res=0.3>0.6
  caixa  : vol=-22>-8
  play rufo linha
section b bars=8 chords=pista
  tapete : chord hold
  play batida linha riff
arrange a subida b loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=nZTRbpswFIbveYpf2m1hhoQmRXKm3a0vMO32ACeJF8DUNmkq5W32KHuxCZvQrm22abKRJfPzcf5zjv0BX_RguYDGw0DOaHQa1f7nD30DjZLUKezozhly3PYaDIIdSlXTDSrdQmOrmvHLh4FBpWGvqEidyG9Vhm3FkdXdDp4g02yJAz_Jzy0scy1zGK1bmSYZHJkdOxmny0h11qEc2lIDOKjqALihY5kL1FzRkxTJIoh6aloCUDXUA4aPbEopkizHUTcynlAhIsB2ZBhOdzwSguR2kuxVW1KDPTlg_ouYROsgopKN03glStcX5G1Q300GfAqBkqwFqsHJXAhwd5QLGLY-hNqoI8sM9VAdZHDsEZM9Rz07BnqqARy1qtjKJWr26UiFp94JAXKOqoNHGm6Y7BjO-g128tGw5_2OXbzAzjiRvuBl_neL0cWjqt1eimTK8yqq9trUFr2yjlBArRDj631L31f4en8f9eQcmw4lOVVThLm6BU5I_LiyRpiLXExvnjXJG-2ljiP35N9cWT8BR27GjCWJSG4jzNUt_hTOuM5uGtXtCbpyMsOO3JijFba6afSj9AkZjfouCMx0YryzzkwzbPXow7fsX7OD8-Tq-nOePF8fZ5yy9-e3l3Mxz-dg1XYL67iX6ce1T8QyQmivAjli5FhhjRgr5DhjgdiPZA5-3Fkgx63XLnBGNmlWN0EYWa6c0h0IJZmx-0OrSd9qES5npAj72OtmTHvf0NPUbaFMMydcYP8Ou5yxTS6ECO2eik28nGs7qsPh3mTj2ZjO9iZ01XT3FOHLLNvE60t4Y6lfBVeGuNb_adIXJCJjqNs9X9Yo0WjdS4p-AQ&nome=guia-26-receitas-eletronicas-2)

<!-- figura: grade compassos=1 passo=1/16 insts=bumbo,palma,chimbal,aberto,baixo titulo="O house: o quatro no chão e o contratempo" -->
![A grade do house: o bumbo nos quatro tempos, a palma no 2 e no 4, o chimbal aberto e o baixo no contratempo](img/26-grade-house.svg)

- **O andamento:** de 120 a 128, reto, sem balanço.
- **A bateria:** o bumbo nos quatro tempos, a palma no 2 e no 4, o chimbal fechado quase o tempo todo e o aberto no contratempo (o "e" de cada tempo). Na grade, o aberto e o bumbo nunca caem juntos: um empurra, o outro puxa ([capítulo 6](06-o-ritmo.md)).
- **O baixo:** também no contratempo, junto com o chimbal aberto. O `follow=chord` faz o `1` ser a fundamental de cada acorde: a linha é escrita uma vez só ([capítulo 17](17-nota-por-nota.md)).
- **Os acordes:** poucos, e em menor: `i7 - VImaj7 VII`. O `-` repete o acorde de antes ([capítulo 16](16-os-acordes-no-ferret.md)).
- **Os timbres:** o baixo de sintetizador (`bass`) com o filtro que abre no ataque (`env=3`) e um tapete (`pad`) escuro. A melodia da seção `b` também é um `pad`, mas que entra na hora (`attack=0.01`) e sai logo (`release=0.2`): o mesmo timbre vira um teclado.
- **A mistura:** o `duck=bumbo` abaixa o baixo e o tapete a cada bumbo, e eles voltam aos poucos: o som "bombeia" ([capítulo 14](14-os-instrumentos-no-ferret.md)). O `target=-14` deixa a música no volume das plataformas de música ([capítulo 10](10-a-mistura.md)).
- **A subida:** uma opção escrita numa seção vale só nela, e `a>b` anda de um valor ao outro ao longo da seção. O `cut=900>5000` abre o filtro do tapete, o `vol=-10>-4` faz ele crescer, e a linha `caixa : vol=-22>-8` faz a caixa vir do nada, enquanto o `rufo` aperta as batidas de compasso em compasso ([capítulo 19](19-as-secoes.md)).

## O trance

O trance é mais rápido que o house, e mais largo. O tapete não fica parado: ele é **picado** em semicolcheias. O arpejo corre por cima, com o filtro que vai e volta a cada compasso. No meio, a **quebra**: a batida para, e o filtro balança cada vez mais rápido até ela voltar.

```ferret
# Trance: o tapete picado das sete serras, o arpejo com o filtro que balança e a quebra que acelera
song tempo=138 key=Am seed=8 room=2.2 target=-14
inst bumbo   kick  tune=48 decay=0.35
inst palma   clap  reverb=0.3 vol=-6
inst chimbal hat   decay=0.03 tone=0.6 vol=-10
inst aberto  hat   decay=0.2 tone=0.6 vol=-11
inst baixo   bass  cut=700 env=2 res=0.3 drive=2 duck=bumbo vol=-4
inst tapete  supersaw chop=x.xx.xx.x.xx.xx. duck=bumbo vol=-6
inst arpejo  synth wave=saw+square voices=2 detune=8 decay=0.18 sustain=0 cut=900~4200@1/1 lfo=tri env=1 echo=1/8. echo.mix=0.25 vol=-5
inst lead    lead  voices=3 detune=14 reverb=0.4 vol=-8
inst subida  riser tone=0.7 vol=-12
chords pista : i VI III VII
pattern batida
  bumbo   : x . . . x . . . x . . . x . . .
  palma   : . . . . x . . . . . . . x . . .
  chimbal : x x . x x x . x x x . x x x . x  vel=0.35..0.6
  aberto  : . . x . . . x . . . x . . . x .
pattern contratempo oct=2 gate=0.55 follow=chord
  baixo : . . 1 . . . 1 . . . 1 . . . 1 .
pattern sobe step=1/1
  subida : x - - -
pattern tema step=1/8 oct=5
  lead : 1 - 7, 1 3 - 2 1 | 6, - - - 5, - 6, 7, | 1 - 7, 1 3 - 5 - | 4 - 3 - 2 - - .
section a bars=4 chords=pista
  tapete : chord hold oct=4
  arpejo : arp up 1/16 oct=6
  play batida contratempo
section quebra bars=4 chords=pista
  tapete : chord hold oct=4 chop=x cut=500~6000@1/2>1/16
  play sobe
section b bars=8 chords=pista
  tapete : chord hold oct=4
  arpejo : arp up 1/16 oct=6
  play batida contratempo tema
arrange a quebra b loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=tVRNb9swDL37VzxgxyWu5Xw0C6BhO-Y-9E7LbKLVtlxJTlKg6N_ZD9kfGyQrbteuA3YYHICK-cRHPpL-gG-WOsVbGHjq2TN6rag2qMnBhf-OrSU3gwHZnr8bKNPC4FY33hrcD4yKGup-_iAwKLyobDQgxQ1bypzp9vDc9kaKxQZ3_CC_tnDMtdzAGtPKMi_hye7Zy7lYZrpzHtXQVgbAnVZ3gB86lssNalb0IIt8sRpRPTUtAVAN9YDlI9squHE0jZyvR5A66LaiBgfywBSiWMCbjmWRr0e0KEY4VWy9wSt4-RotUp6kzyHPipwD1ODldVGAu6MsYdnFZGqrjyxL1IO6k2NhMUYqNSkPN_RsHZ2gDqaX5_w8_pJ9cztVl9oC99D5A050ZOno9NHdD2QZR6MVu8DNUcNnCcUGbnCedCeLmPenonhalkXxRVwJNLdGeqtjIQKsDkaKq00eT3mrz0GR1ZhHakXDVANINvEuLrxi-dyd5XhvM95zQ6VrAqx2bC8iXyeRy0wdjK0deu08YQuNmx12ux1udrusJ-_ZdqjI65oyTEOzxRl5fN6xGabR2SbPMyZ_g71MUIh7jp73LI7cxPnM8yJfZ5imafu3dIKdqlGm85biwsAoL0vsyQdRVivcmqYxJxlFCfXG4RtDixTqD3YK7UzFcJ57Ka5Ehov2oax5eCag55YuwE3MYpWl1m4hMMf1DAILzFFC4BHr2RgAq3BYz4L_8XfgCnM8Yol5uhbQeeZYeW06ECqyTi4x9lvGfme47MZ2fI-DaeqYzjJIO07-Nhww9BBXYh2dQfe-oYc0GC8VnQjTh-ofWdNqxn1ZFcXTuoj7Un4O3BfWoPLEU40Um_9dWGxZRtZSt3_xIa7QGNNLyn4B&nome=guia-26-receitas-eletronicas-3)

- **O andamento:** de 130 a 140, reto.
- **A bateria:** a mesma do house. O trance muda o que vai por cima.
- **O baixo:** no contratempo, como no house, e mais curto (`gate=0.55`).
- **Os acordes:** em menor, e grandes: `i VI III VII`, quatro acordes maiores e menores que sobem e descem sem pressa ([capítulo 5](05-os-acordes.md#as-progressões)).
- **Os timbres:** o `supersaw` são sete serras abertas no estéreo, um pouco desafinadas: o som largo do trance. O arpejo é um `synth` com duas ondas (`wave=saw+square`) e notas curtas (`sustain=0`) ([capítulo 15](15-o-catalogo-de-timbres.md)).
- **O recorte:** o `chop=x.xx.xx.x.xx.xx.` abre o volume do tapete no `x` e fecha no `.`, uma letra por semicolcheia. O tapete segura o acorde (`chord hold`), e o recorte faz o ritmo ([capítulo 19](19-as-secoes.md)).
- **O balanço:** o `cut=900~4200@1/1` leva o filtro do arpejo de 900 a 4200 Hz e de volta, uma volta por compasso; o `lfo=tri` faz a volta em linha reta. O eco na colcheia pontuada (`echo=1/8.`) cai entre as notas e enche o espaço.
- **A quebra:** o `chop=x` deixa o tapete inteiro aberto, e o `cut=500~6000@1/2>1/16` faz o balanço acelerar, de uma volta a cada meio compasso até uma por semicolcheia. O `riser` é o ruído que sobe junto, do tamanho da nota: com `step=1/1`, o `x - - -` dura os quatro compassos da quebra. Na seção `b`, a batida volta, e a melodia (`lead`) entra.

## O dubstep

O dubstep tem duas velocidades ao mesmo tempo. A música anda a 140, mas a caixa cai só no terceiro tempo: a batida parece ter a metade do andamento. Por cima, o **wobble**, o baixo com o filtro que vai e volta.

```ferret
# Dubstep: a batida pela metade e o wobble, que dobra o balanço na segunda seção
song tempo=140 key=Fm seed=4 target=-14
inst bumbo   kick tune=45 decay=0.5
inst caixa   snare tone=0.5 reverb=0.3 vol=-3
inst chimbal hat decay=0.03 vol=-4
inst baixo   wobble res=0.55 drive=2 vol=-3
inst tapete  pad cut=1200 reverb=0.5 vol=-14
chords c : i i VI VII
pattern meia
  bumbo   : x . . . . . . . . . x . . . . .
  caixa   : . . . . . . . . x . . . . . . .
  chimbal : x . x . x . x . x . x . x . x .  vel=0.3..0.5
pattern linha oct=2 step=1/8
  baixo : 1 - - 1 - 1 - - | 1 - 1 - 1 1 3 -
section a bars=4 chords=c
  tapete : chord hold oct=4
  play meia linha
section b bars=4 chords=c
  tapete : chord hold oct=4
  play meia linha
  baixo : cut=250~2400@1/16 lfo=square
arrange a b loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=pVJBitwwELzrFQW5rr2Wxw7BIMghLMwH9t6yO2MxsuSV5MkMhHwmh33IfCzYnvEmBPayCElNq6iuLvUnfJt0TDw2IGhKpiOMbAkDJ-oYDI8fXmvLD3iZGJ3XgeChyZK7vno4QuTD5Lr5vr5ef3sRvTsg8TB6JasCR76opwGRuVMVEoUDJ5XJShgXE_Q0aA_gaNoj0uRYVTU6bumiirxeMS2ZMwGIjgIjecfzGwKfOGhV5DucvFXZ7obuzaDJoqe0ERU3yL0omfNcdO0MgeNMWKML5sSq_Icu0ciJgZE6tFNSsiyKt9L1ipWVaHsfuogWDQwMnvd43u_FSClxcBjYkMDWbYMz8v_WXzmBrevmPdwde-t55X1v48R2tizPZ3vv8qxxPcG3SZWYp0HJxy-z3MWnBhIZsuVco59bLCGxQyYit8l4twxRiKrCaodqBe4ONmsOvbfdUqoSwGjpspizSth49Ad53rTPf1bWxa-yKoqv8lF-hv3uVXyZKLCgEMgdeJYN6_2oSPwB&nome=guia-26-receitas-eletronicas-4)

<!-- figura: grade compassos=1 passo=1/16 insts=bumbo,caixa,chimbal titulo="O dubstep: a caixa só no terceiro tempo" -->
![A grade do dubstep: o bumbo no 1 e um pouco depois do 3, a caixa só no 3](img/26-grade-dubstep.svg)

- **O andamento:** 140, mas sentido como 70: a caixa no 3, em vez de no 2 e no 4, faz o compasso inteiro parecer um tempo só. É a **batida pela metade** ([capítulo 6](06-o-ritmo.md)).
- **A bateria:** pouca coisa, e com espaço: o bumbo no 1, a caixa no 3, o chimbal nas colcheias.
- **O baixo:** o `wobble` já vem com o filtro indo e voltando a cada colcheia (`cut=250~2400@1/8`). Na seção `b`, a linha `baixo : cut=250~2400@1/16 lfo=square` troca o balanço só ali: duas vezes mais rápido, e aos pulos ([capítulo 19](19-as-secoes.md)).
- **Os acordes:** em menor, quase parados: `i i VI VII`. O baixo é quem fala.
- **Os timbres:** o `wobble` faz tudo. O tapete fica longe e baixo, só para encher (`vol=-14`).
- **A mistura:** o `drive=2` suja o baixo e o `res=0.55` faz o filtro cantar.

## O drum and bass

O drum and bass é rápido: perto de 174. A bateria é **quebrada**: o bumbo e a caixa não caem nos tempos certinhos, e o chimbal corre por cima. Embaixo, o **reese**, um grave que se mexe sozinho.

```ferret
# Drum and bass: a batida quebrada a 174 e o reese, o grave que bate em si mesmo
song tempo=174 key=Em seed=6 target=-14
inst bumbo   kick tune=50 decay=0.3
inst caixa   snare tone=0.45 vol=-3
inst chimbal hat decay=0.03 vol=-7
inst baixo   reese cut=700~1600@2/1 vol=-4
inst tapete  pad cut=1400 reverb=0.5 vol=-12
chords c : i VI
pattern quebrada
  bumbo   : x . . . . . . . . . x . . . . . | x . . . . . . . . . x x . . . .
  caixa   : . . . . x . . . . . . . x . . . | . . . . x . . . . . . . x . . x?
  chimbal : x x x x x x x x x x x x x x x x | x x x x x x x x x x x x x x x x  vel=0.25..0.5
section a bars=8 chords=c
  baixo  : root 1/2 oct=2
  tapete : chord hold oct=4
  play quebrada
arrange a loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=hZJNboMwEIX3PsWTum2IISSpkKx20S56ge4HM0qsgE1tgxIp6tkrIKGR-qdZefzNvJln3-HZdw3IVigphAKEkqKpCO8dl54qAiHd5mA4eObA93DYeep5IAaYwQ2CQcOhcSI4u0PkpnVqKDvwSb00CMyV2iCS33FUizQXxoaIsmtKB-Bg9AGxs6zWEhVrOimZrCZGkzkSgGDJM6KzrGSSr9G7Wi2uzN40JdXYU5zL5WpCthcpMsdBatwBuotqK-VHupHyKVumE3qZKlLLkYGWqhFMcynhuWdfKplclNNM6L3zVYBGAYO3V9FSjOzt7JzAvGCBI5JvcZs7_0LMWYHZiuLHDrfn8z_E8XFod3GtGGX-ivO_BHqulUyydZLIZC0C62icHX-TD-oBk1dKD55ML1HAOxeRLjM4HVUmcDW-mGjsXV2Nd7kA2ppOX86S92R3DELtXKtIfAI&nome=guia-26-receitas-eletronicas-5)

<!-- figura: grade compassos=1 passo=1/16 insts=bumbo,caixa,chimbal titulo="O drum and bass: o bumbo no 1 e fora do 3, a caixa no 2 e no 4" -->
![A grade do drum and bass: o bumbo no 1 e duas semicolcheias depois do 3, a caixa no 2 e no 4, o chimbal em todas](img/26-grade-dnb.svg)

- **O andamento:** de 160 a 180. A caixa ainda cai no 2 e no 4, mas o bumbo pula o 3 e cai logo depois: é isso que "quebra" a batida.
- **A bateria:** o chimbal em todas as semicolcheias, cada uma com uma força (`vel=0.25..0.5`). No segundo compasso, o bumbo dobra e a caixa ganha uma batida que às vezes toca (`x?`) ([capítulo 17](17-nota-por-nota.md)).
- **O baixo:** o `reese` são duas serras graves, desafinadas uma da outra, que batem entre si: o grave ondula sozinho. O `cut=700~1600@2/1` abre e fecha o filtro devagar, uma volta a cada dois compassos ([capítulo 15](15-o-catalogo-de-timbres.md), [capítulo 19](19-as-secoes.md)).
- **Os acordes:** só dois, `i VI`, um por compasso. O baixo segura cada um por meio compasso (`root 1/2`).
- **Os timbres:** o tapete fica no fundo, com mais sala (`reverb=0.5`): o contraste entre a bateria rápida e o tapete lento é o som do estilo.

## O acid

O acid nasceu de uma máquina de baixo, a TB-303: uma serra, um filtro que canta e notas que escorregam uma na outra. O estilo é quase só isso, em cima de uma batida de house.

```ferret
# Acid: o 303 com o acento na força (as notas fortes abrem mais o filtro) e o filtro que abre aos poucos
song tempo=126 key=Am seed=2 target=-14
inst bumbo   kick tune=50 decay=0.3
inst palma   clap reverb=0.25 vol=-6
inst chimbal hat decay=0.18 tone=0.6 vol=-11
inst acido   acid drive=1.5 vol=-4
chords c : i
pattern batida
  bumbo   : x . . . x . . . x . . . x . . .
  palma   : . . . . x . . . . . . . x . . .
  chimbal : . . x . . . x . . . x . . . x .
pattern linha step=1/16 oct=2 vel=0.4..1
  acido : 1 1' . 1 3 1 . 1' 1 . 5 1 . 1' 7, 1
section a bars=8 chords=c
  play batida linha
  acido : cut=250~1400@2/1
arrange a loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=fZBNbtswEIX3PMUDukgKNAwp_yQQQKA5yoia2IQpjkpSRr3pdXKQXqyQ5agBghZcPP58fPNmvuDFh76FYGM28DJAQJ5TFSTCq-Tfb4R7KkhSqcwXlQuoyzxgoFAgeA2xZvkKXvf4MfGVAUnBKJOXooqkAyoPozjb7HHii3sZUJh716BSPnB1D3arQioV3TR0AuAU_Al1Sux2Bj17ujijNwszUhwIgI80IvOZc-eMbnY4S3QP-wXyxzB0FHGkuv63z6iS2Bm9X1hrF5h86Oeqs6LP4czO6pvfVvmj5L7Ao0VQI9XKOaGjGnpSWBO3-Al9Xf9QhTV5e3v5y-hP7HsD7f88Z10jxZCOhFJ5dPbR7iG-ugZnjs7ordZW4dZoCwt7Bw2LDeysd1fZvR-evsGqwr4GSSB0lIt7xjIH5-dGIl1uI1jKfvD2U3XNzvyyW2O-N49WUc6UDgxCFBkdqT8&nome=guia-26-receitas-eletronicas-6)

<!-- figura: roll compassos=2 titulo="A linha do acid: a mesma nota pulando de oitava, e cada uma com uma força" -->
![O piano roll da linha do acid: o lá 2 e o lá 3 se alternando, com o dó, o mi e o sol entre eles](img/26-roll-acid.svg)

- **O andamento:** de 120 a 130, o mesmo do house.
- **A bateria:** a do house, com o chimbal aberto e longo (`decay=0.18`) só no contratempo.
- **O baixo:** o `acid` é o 303 pronto: a serra, o filtro com muita ressonância (`res=0.82`) e o glide. A linha usa poucas notas e pula de oitava (`1` e `1'`). O segredo é a força: com `vel=0.4..1`, cada nota sai com uma força sorteada, e a nota forte abre mais o filtro. É o **acento** da máquina ([capítulo 15](15-o-catalogo-de-timbres.md), [capítulo 17](17-nota-por-nota.md)).
- **Os acordes:** um só, `i`, a música inteira. A linha de baixo é a harmonia.
- **A mistura:** a linha `acido : cut=250~1400@2/1` faz o filtro abrir e fechar devagar, uma volta a cada dois compassos: a linha vai de abafada a ácida e volta ([capítulo 19](19-as-secoes.md)).

## O trap

O trap vem do hip-hop do sul dos Estados Unidos. Três coisas fazem o estilo: o **808**, um grave longo e afinado que escorrega de uma nota para a outra; o chimbal com **rufos** rápidos; e a palma só no terceiro tempo, como no dubstep.

```ferret
# Trap: o grave longo do 808 que escorrega, o chimbal com rufos e o tapete que cresce e some
song tempo=140 key=Cm seed=9 target=-14
inst bumbo   kick tune=42 decay=0.5
inst palma   clap reverb=0.35 vol=-4
inst chimbal hat decay=0.03 vol=-10
inst grave   sub vol=-2
inst tapete  pad cut=1800 reverb=0.6 vol=-14~-6@2/1
inst sino    bell decay=1.5 bright=0.4 reverb=0.4 vol=-12
chords c : i i VI V
pattern batida
  bumbo   : x . . . . . . x . . x . . . . . | x . . . . . . . . . x . . x . .
  palma   : . . . . . . . . x . . . . . . . | . . . . . . . . x . . . . . . .
  chimbal : x . x . x . x x3 x . x . x x x . | x . x . x . x . x x3 x . x . x6 .  vel=0.3..0.6
pattern grave step=1/8 oct=2
  grave : 1 - - - - - 1 - | - - 5, - - - 1 - | 1 - - - 6, - - - | 5, - - - - - 7, -
pattern tema step=1/8 oct=5
  sino : 5 . 3 . 5 . 6 . | 5 - - - . . . . | 3 . 2 . 3 . 5 . | 1 - - - . . . .
section a bars=4 chords=c
  tapete : chord hold oct=4
  play batida grave
section b bars=4 chords=c
  tapete : chord hold oct=4
  play batida grave tema
arrange a b loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=pVLBjpswEL37K57Ua8ICAZoiWarUU-_V3gczJSgGU9tEWSnqt1dgAtlUVQ-rkbEZP7-ZeTOf8MPSUMKgsXRhaNM3BrXBMT7i18hgp4y13NAOBurUdhVpKNPBjj-NA8PA08CeZ7Sy7BSD4UzHwpm-geduMDLJYpz5TX7r4Jhr-QWebMNe7pNMtL3zqMauMgDOrTrDjz3LLEXNit5kHOUBM5DuCIDSNMDyhW0l4-iQ42K03C9E9yRP5Nf38SFAkjhgQrGAG6twkQb_UgoGqqFGL5NjHG-BioUk-70vvqYvSXjj2n7KGxVrvQRMohyVbZuTl3GUbQTZQpAKdTK2dlAo0aLF63e8ioG8Z9ujIt_WJLBKUuKK6MGuD99gtyfEXziBVbzyH7hHtv8gBFaVQ27buh4ef-b99gR5hhWIgAvrqZVRFEfFqkRok_M8yOTlCKO8TAUWd4kE-9Wm820-5bt3rjuouLtvG2Kyzzvs14CeO3ofLxcIHS6RI8IB0bwXc135wrEJN92nD7gt_l06x8q3pgehIutkhjAKUgncx68MPpyMrucksql9mt6W0QgCrEzVR5nmsgVZS33DU2LQxgySxB8&nome=guia-26-receitas-eletronicas-7)

<!-- figura: grade compassos=1 passo=1/16 insts=bumbo,palma,chimbal titulo="O trap: a palma no 3 e o chimbal com rufos" -->
![A grade do trap: o bumbo espalhado, a palma só no 3, o chimbal nas colcheias com um rufo](img/26-grade-trap.svg)

- **O andamento:** de 130 a 150, sentido pela metade, como o dubstep: a palma cai só no 3.
- **A bateria:** o bumbo espalhado, fora dos tempos. O chimbal anda nas colcheias e, de vez em quando, rufa: `x3` são três batidas dentro de uma semicolcheia, `x6` são seis ([capítulo 17](17-nota-por-nota.md)).
- **O baixo:** o `sub` é o 808: a onda pura, longa (`decay=2`), que escorrega de uma nota para a outra (`glide=0.07`). A linha segura as notas por vários passos (`1 - - - - -`), e o grave enche o espaço entre os bumbos ([capítulo 15](15-o-catalogo-de-timbres.md)).
- **Os acordes:** em menor e escuros: `i i VI V`. O `V` maior dá a tensão de volta para casa ([capítulo 5](05-os-acordes.md#o-tom-menor)).
- **Os timbres:** a caixinha (`bell`) toca uma melodia curta e repetida, no agudo, longe do grave.
- **A mistura:** o tapete cresce e some a cada dois compassos: o `vol=-14~-6@2/1` é o balanço no volume ([capítulo 19](19-as-secoes.md)).

## O chiptune

O chiptune é a música dos videogames antigos. Os aparelhos tinham poucos canais de som, e cada um fazia uma onda simples. No Ferret, é o `chip`: a onda quadrada crua, que faz tudo, até a bateria.

```ferret
# Chiptune: só a onda do videogame, até na bateria, com o arpejo rápido e o baixo de onda triangular
song tempo=150 key=G seed=8 room=0.6
inst lead    chip duty=0.5 vibrato=0.15 reverb=0.1 vol=-5
inst arpejo  chip duty=0.25 decay=0.08 sustain=0.3 reverb=0.1 vol=-13
inst baixo   chip wave=triangle release=0.02 vol=-2
inst bumbo   kick tune=60 decay=0.15 vol=-4
inst ruido   chip wave=noise decay=0.15 sustain=0 release=0.02 vol=-6
chords heroi : I V vi IV
chords ponte : vi IV I V
pattern batida step=1/8
  bumbo : x . . x x . . . | x . . x x . x .
pattern caixa step=1/8 oct=6
  ruido : . . 1 . . . 1 . | . . 1 . . . 1 1
pattern tema step=1/8 oct=5
  lead : 1 - 3 5 8 - 7 5 | 7 - 5 2 5 - - . | 6 - 5 3 6 - 8 6 | 5 - 4 3 1 - - .
pattern tema2 step=1/8 oct=5
  lead : 3 - 1 3 6 - 5 3 | 4 - 3 4 6 - 8 - | 8 - 7 5 3 - 5 - | 7 - - - 5 - - .
section a bars=8 chords=heroi
  arpejo : arp up 1/32 oct=4 vel=0.5..0.7
  baixo  : root 1/8 oct=2 gate=0.6
  play batida caixa tema
section b bars=4 chords=ponte
  arpejo : arp up 1/32 oct=4 vel=0.5..0.7
  baixo  : root 1/8 oct=2 gate=0.6
  lead   : glide=0.06
  play batida caixa tema2
arrange a b loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=rZNNjtswDIX3PsUDuh17_JsEBrTqopgLzJ6xCUeNLRmy7CZALtNl1z1CLlZIctKk7ey6skyRHx9F8hM-H-RoZ8U1putPELRqCa3GIlvWHQ38ArLXH1CEPVk2kl7Q6AEaZEb-qmGu30fZajA09iRPGi0HijWSVDf3ZKJJqw6Wh1GLrEpx5LP4gom5FTsYrQeRJptIqsmiZ2oBoDnIEe1szyJNKixyb8hqkSZZBcMLm707Y9G9iKsQuep5iswrtNyQO6Y7TPNkSSqRJsVfkKwIlFDCSvlGC4tQRs8w3DNN7Fh5CMrXmHnYu5ijbI5wjyk26T1vVgXfMvia2T3WI19pOfGj-13mPzJuouagTTvhwEZL1HjDOxaJt_fbxaiVZdTB6K6jkaxlo1z_ZEuYLI8ie91FWIXXOCFBgtP6TXB5spyQ3BkNydNvBHRjxSbCWlXtg7IVknnQsyW7gywPf3CqCKH7NTLEKFBhhxhbVLhgixgVclSIEXvwxlsK_91hg4u_K1H46PhBs0uVf5irQIxs5TjeBaXPXq7kGJe7jsL7xKueeP1zuSZurNQKbkvMJHYI3RC-TRFuw1m7A-YR2WuReyUlFu7djCdJmmxdT8IA1m4vLG6Cc3Rk2a8JMPZ0vnUzNMSVeNewDxrKmwY_Ef9bw7qnNbpetn5CP1aWR2QMqY7d86DXehQU_QI&nome=guia-26-receitas-eletronicas-8)

- **O andamento:** rápido, de 130 a 170. Reto.
- **A bateria:** o `chip` com `wave=noise` é o ruído, e a nota muda a cor dele: na oitava 6, ele chia como uma caixa. O bumbo (`kick`) é curto (`decay=0.15`).
- **O baixo:** a onda triangular (`wave=triangle`), macia, em colcheias curtas (`gate=0.6`): ela não briga com a melodia.
- **Os acordes:** os do pop, maiores e diretos: `I V vi IV`. Na ponte, os mesmos quatro em outra ordem, começando no menor (`vi IV I V`) ([capítulo 5](05-os-acordes.md#as-progressões)).
- **Os timbres:** um só, o `chip`, com cores diferentes. O `duty=` afina a onda quadrada: `0.5` é a cheia, `0.25` é mais fina. O arpejo corre em fusas (`arp up 1/32`), tão rápido que vira um acorde que treme: era o jeito de tocar um acorde com um canal só ([capítulo 15](15-o-catalogo-de-timbres.md), [capítulo 18](18-os-geradores.md#o-arpejo-arp)).
- **A mistura:** quase sem sala (`room=0.6`, `reverb=0.1`): os aparelhos não tinham eco. O `vibrato=0.15` faz a melodia balançar nas notas longas, e na ponte o `glide=0.06` faz ela escorregar de uma nota para a outra.

## A música ambiente

A música ambiente quase não tem ritmo. São tapetes longos, que entram devagar, numa sala enorme, e poucas notas que ecoam. É a música da floresta calma, do menu de um jogo, do espaço.

```ferret
# Ambiente: os tapetes que entram devagar, a sala enorme, o eco no tempo da música e a fita gasta
song tempo=60 key=D seed=4 room=8 target=-18 tape=0.25
inst nevoa  pad   voices=6 detune=14 attack=3 release=4 cut=900 width=1 chorus=0.5 reverb=0.6 vol=-3
inst brilho pad   voices=4 detune=18 attack=4 release=4 cut=1200 width=1 chorus=0.3 reverb=0.7 vol=-15
inst harpa  pluck decay=3 bright=0.3 reverb=0.7 pan=-0.3 echo=1/4. echo.mix=0.25 vol=-5
inst sino   bell  decay=3 bright=0.35 reverb=0.6 pan=0.15 echo=1/8. echo.mix=0.4 echo.feedback=0.45 vol=-6
chords calma : Imaj7 II
pattern tema step=1/8 oct=5
  sino : 5 - - - - - 3 - | 4# - - - 2 - - - | 3 - - - - - 7, - | 6 - - 4# - - . .
section a bars=4 chords=calma
  nevoa : chord hold
  play tema
section b bars=8 chords=calma
  nevoa  : chord hold
  brilho : chord hold oct=4 cut=1200>3500
  harpa  : arp up 1/4 oct=5 vel=0.3..0.5
  play tema
arrange a b loop=a
```

[▶ Tocar na página](https://brlebtag.github.io/Ferret/#codigo=bVPNjpswEL7zFJ-018RrAiRpJFeq1EseYzCzQAM2tQ1tpH2yXvtilYFkm1XkA8zg-X5mhhd868uWTeATrEeggQN7_BwZbIKjHhVPVJPbgOCpI7CxrucNLFhbGIvA_WBREfq_f3yrCQzCWxsINflAibemXi6pvcSFr-o7PHOlcjhre3VEIFdzUNv0OAtQUuyKpDU-wPBkCRioAjDZVrNXe1QcRsMqzUEhkL6oDI47Js8qhx6D-iIlfrVVaFQK3Vg3eiVFAccTu1JJscdkO7XNFpLStV1jH0nyO8nxRpJ_Ikl3z1iyD5bDwpKuXhpyQ_TSjfqCijVdVRa56yZ8rhvIqG3MsW6sSl9zMb-Jvv09N2cBXnF9ayyAkrsOT3AfbEdgKdLiBnx8AM6X4I25KqNjKfKVap9Eg5WHpq4nnHDu6ccB53MyUAjsTBwwwQceIiqsDqpIsGg7ocD2fjJs8Y78ZQ136_N9_nA7h82c2s_BeldAJJ51aK0BoSQXp7TIUrOsBOu-nJY0GttVSew4XWd99_JyKT8-L_9cv-7H_9nZ4McafM0KKRPcRnwCuQHjgPQ1X1qBibs4DCGkKB4kkXNk6vjLlOisHRQl_wA&nome=guia-26-receitas-eletronicas-9)

- **O andamento:** lento, de 50 a 70, e quase não se sente: nada marca o tempo.
- **A bateria:** nenhuma.
- **O baixo:** nenhum. A nota mais grave do tapete faz o papel dele.
- **Os acordes:** dois, que se alternam sem chegar a lugar nenhum: `Imaj7 II`. O `II` maior traz o sol sustenido (o `4#` da melodia), a nota do modo lídio, que soa como um sonho ([capítulo 4](04-as-escalas-e-o-tom.md)).
- **Os timbres:** dois tapetes (`pad`) com muitas vozes e uma entrada lenta (`attack=3`, três segundos para chegar). Por cima, a harpa (`pluck`) e o sino (`bell`), com notas que soam até sumir ([capítulo 9](09-os-instrumentos-e-o-timbre.md)).
- **A mistura:** a sala é o instrumento principal: `room=8`, oito segundos de cauda. O sino ecoa na colcheia pontuada (`echo=1/8.`) e volta muitas vezes (`echo.feedback=0.45`); a harpa ecoa na semínima pontuada. O `chorus=` faz os tapetes ondularem, e o `width=1` abre eles de um lado ao outro. O `target=-18` deixa a música mais baixa que as outras, de propósito ([capítulo 10](10-a-mistura.md), [capítulo 14](14-os-instrumentos-no-ferret.md)).
- **O que se mexe:** na seção `b`, o filtro do tapete de cima abre devagar (`cut=1200>3500`), e a música vai clareando sem ninguém perceber quando.

## Em resumo

| estilo | andamento | a batida | o baixo | o som do estilo |
|---|---|---|---|---|
| lo-fi | 70 a 90, com balanço | a caixa no 2 e no 4, batidas que tocam às vezes | `bass` escuro, `root 1/2` | `keys`, `tape=`, `vinyl=`, `crush=` |
| house | 120 a 128 | o bumbo nos quatro tempos, o chimbal aberto no contratempo | `bass` no contratempo | `duck=bumbo`, a subida com `cut=a>b` |
| trance | 130 a 140 | a do house | `bass` no contratempo | `supersaw` com `chop=`, o arpejo com `cut=a~b@1/1` |
| dubstep | 140 (sentido 70) | a caixa só no 3 | `wobble` | o balanço do filtro, que muda numa seção |
| drum and bass | 160 a 180 | quebrada: o bumbo pula o 3 | `reese` | o chimbal em semicolcheias, o tapete longe |
| acid | 120 a 130 | a do house | `acid` com `vel=0.4..1` | o acento e o filtro que abre devagar |
| trap | 130 a 150 (sentido pela metade) | a palma no 3, o chimbal com `x3` e `x6` | `sub`, o 808 | o `vol=` que balança |
| chiptune | 130 a 170 | o ruído do `chip` | `chip wave=triangle` | o `duty=`, o `arp 1/32` |
| ambiente | 50 a 70 | nenhuma | nenhum | `pad` com `attack=3`, `room=8`, `echo=` |

## Para experimentar

1. No lo-fi, troque o `swing=0.6` por `swing=0.5` e ouça a batida endurecer. Depois tente `swing=0.66`.
2. No house, tire o `duck=bumbo` do baixo e do tapete. Ouça como o som para de bombear.
3. No trance, troque o recorte do tapete por outro ritmo seu: `chop=x..x..x.x..x..x.`.
4. No dubstep, troque o `lfo=square` da seção `b` por `lfo=saw`, e depois por `lfo=random`.
5. No acid, troque o `vel=0.4..1` por `vel=0.8`. Todas as notas ficam com a mesma força, e a linha perde o acento.
6. Pegue a batida do drum and bass e ponha a 87, a metade. Ela vira um hip-hop.

**Próximo:** [27. Receitas: o Brasil e as Américas](27-receitas-do-brasil-e-das-americas.md).
