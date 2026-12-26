# Os instrumentos do Japão

Com o koto, o shakuhachi, o taiko e o shamisen, o Ferret já faz uma cena japonesa. Faltam os instrumentos que dão o tom de cada lugar: o acorde parado do sho, na corte; o tsuzumi e o grito do músico, no teatro nô; a flauta e o sininho, no festival. Hoje cada um sai de um parecido (o sho da sanfona, a biwa do sitar), e o parecido se nota num solo.

Ideia de 26/12/2026, com o "pode fazer" já dado para as duas etapas.

## 1. Como é hoje

| instrumento | o que é | o parecido de hoje | o que falta nele |
|---|---|---|---|
| shinobue | a flauta de bambu dos festivais | `flute` | o ar do bambu |
| nohkan | a flauta do teatro nô | `piccolo` | o começo que sobe até a nota, e muito ar |
| hichiriki | a palheta dupla da corte | `oboe` | o som largo, e a nota que entra por baixo |
| sho | o órgão de boca, 17 tubos | `accordion musette=0` | a entrada lenta, e o som claro e parado |
| biwa | o alaúde dos contadores de histórias | `sitar` | a palheta que bate na madeira |
| kokyu | o shamisen tocado com arco | `violin` | o corpo de pele, anasalado |
| shime | o tambor pequeno e esticado | `taiko tune=230` | o toque seco |
| tsuzumi | o tambor de ombro do nô | nenhum | a nota que **sobe** depois do toque |
| kane | o sininho de mão do festival | `agogo` | o metal chato, sem a nota do sino |
| hyoshigi | os dois blocos de madeira do kabuki | `perc` | o estalo que canta |
| rin | a tigela que soa no templo | `bell decay=5` | a cauda longa, que ondula |
| kakegoe | o grito dos músicos ("iyo!", "ho!") | nenhum | a voz curta |

## 2. O que muda no Ferret

Doze timbres novos, prontos para usar pelo nome:

```text
inst flauta  shinobue
inst corte   sho                    # acordes parados
inst conto   biwa tone=0.7          # mais batida na madeira
inst ombro   tsuzumi                # X é o "pon", que sobe; x é o "ta", seco
inst grito   kakegoe tune=200       # X é o "iyo", x é o "ho"
inst templo  rin decay=12
```

- **Os sopros** (`shinobue`, `nohkan`, `hichiriki`, `sho`) e **o arco** (`kokyu`) têm as opções dos da orquestra: `dyn=`, `vibrato=`, `attack=`, `release=`, `bright=`, `players=`. O nohkan e o hichiriki entram por baixo da nota e sobem até ela; a nota ligada (`art=legato`) já entra no lugar.
- **A biwa** é uma corda beliscada, com `buzz=` (o zumbido, em todas as cordas) e `tone=` (a palheta na madeira), como no shamisen.
- **O rin** é um teclado de barra, como o `gong`: toca notas, com `decay=` e `bright=`.
- **A percussão** (`shime`, `tsuzumi`, `kane`, `hyoshigi`) e **o grito** (`kakegoe`) têm os dois toques, `X` e `x`, com `tune=`, `decay=` e `tone=`.
- **No MIDI**, o instrumento do General MIDI mais perto. O grito não tem nota lá, e fica de fora, como o `riser`.
- **Na partitura**, o instrumento de verdade, quando o MusicXML tem o nome dele.

**Nada muda para o que existe:** os timbres são novos, e as músicas de hoje continuam iguais, byte a byte.

## 3. As etapas

1. **Os sopros e as cordas (0.57.0):** `shinobue`, `nohkan`, `hichiriki`, `sho`, `biwa`, `kokyu`.
2. **A percussão, o rin e o grito (0.58.0):** `shime`, `tsuzumi`, `kane`, `hyoshigi`, `rin`, `kakegoe`. No fim, a receita do Japão ganha dois exemplos: o festival e o teatro.

Cada etapa leva os testes (um caso novo e a faixa inteira medida), o estúdio da página, o MIDI, a partitura e o guia.

## 4. O que muda no jogo

Nada nos arquivos. As trilhas ganham mais instrumentos.

## 5. Recomendações

1. **Aproveitar as contas que já existem** (a flauta, a palheta, o arco, a pele, a barra). O que cada instrumento tem de diferente entra como uma peça pequena, que só ele usa.
2. **Os nomes japoneses,** como no `koto` e no `taiko`. `shime` e `kane`, sem o resto (`shime-daiko`, `atarigane`), porque são os mais curtos.
3. **Um tsuzumi só,** o de ombro. O maior, de quadril, sai com `tune=` mais alto e o toque `x`.
4. **Deixar de fora** o sopro forte do shakuhachi (o muraiki): mudar o som dele mudaria músicas que já existem, e uma opção nova merece o seu próprio plano ([O muraiki do shakuhachi](o-muraiki.md)).

## 6. O que falta decidir

Só o ouvido: se cada um lembra o instrumento de verdade. O Claude não ouve, e escolhe os números pelas medidas (a nota, o volume, o tempo de sumir, o espectro) e pelo que se sabe de cada instrumento.

## 7. Como ficou

### Etapa 1: os sopros e as cordas (0.57.0)

- **O `shinobue` e o `nohkan`** são a flauta de sempre, com mais ar, mais do segundo harmônico e um começo mais soprado. O nohkan entra 1,4 semitom abaixo e chega à nota em uns 0,1 s.
- **O `hichiriki`** é a palheta do oboé com as ressonâncias mais graves e largas (850, 1750 e 3000 Hz), e entra 1,6 semitom abaixo, mais devagar que o nohkan.
- **O `sho`** é a palheta livre da sanfona, uma só por nota, com a oitava e a quinta de cima, e 0,35 s para entrar.
- **A `biwa`** usa a mesma conta do shamisen, com a palheta na madeira (185 Hz, uns 0,08 s) e o zumbido em todas as notas.
- **O `kokyu`** é a conta do violino com outro corpo: cinco ressonâncias de 430 a 3600 Hz, no lugar das da madeira.
- **As medidas:** cada um afinado na faixa inteira (até 18 centésimos), com a nota clara e no mesmo volume, a menos de 2 dB. O caso novo é o `japao_sopros.ferret`.
- **Falta ouvir.** O Claude escolheu os números pelas medidas.

### Etapa 2: a percussão, o rin e o grito (0.58.0)

- **O `shime`, o `kane` e o `hyoshigi`** são a pele, um prato e um bloco de madeira na conta da percussão do mundo, com o toque forte (`X`) e o leve (`x`).
- **O `tsuzumi`** começa 20% abaixo da nota e sobe em uns 0,1 s. Medido: 206 Hz no toque, 232 Hz um sexto de segundo depois.
- **O `rin`** é a barra de bronze do gamelão, com a cauda de 8 s. Na primeira conta, as duas barras iguais se anulavam, e a nota sumia e voltava; com a segunda mais fraca, ela só ondula.
- **O `kakegoe`** usa a garganta e as vogais do `vox`: o "iyo" vai do i ao o enquanto a altura sobe e volta; o "ho" começa com um sopro. Não tem nota no MIDI nem na partitura, e a mensagem agora diz o nome certo do timbre que ficou de fora (antes, era sempre "o riser").
- **O guia:** os timbres nas tabelas do capítulo 15, e a receita do Japão com dois exemplos novos: o festival, com o shamisen, e o teatro nô.
- **Os testes:** o caso `japao_percussao.ferret`, e o rin na faixa inteira.
- **Falta ouvir,** e o grito é o mais incerto dos doze: uma voz calculada é o que o ouvido menos perdoa.
