# Ferret

Linguagem de música por código: uma página web (HTML, CSS e JavaScript puro, sem dependências nem compilação) e uma linha de comando (Node 18+, sem dependências). As duas usam os mesmos arquivos de `js/`, então o som sai igual, byte a byte. O uso principal é a trilha de jogo: um WAV com volume medido e o `_loop.wav` que emenda em si mesmo. O [README](README.md) descreve tudo, e a seção "Estrutura do projeto" diz o que cada arquivo faz. É irmão do Weasel (desenho por código), e segue as mesmas regras.

## Como o trabalho anda

- **Toda ideia nova vira um plano** em [`docs/planos/`](docs/planos/README.md): o que muda no Ferret, as recomendações e o que falta decidir. O plano ganha uma linha em "Ainda abertos" no README da pasta.
- **Nada começa sem o "pode fazer" do usuário.** A proposta é explicada de novo antes, e cada etapa de um plano espera o seu próprio "pode fazer".
- **Primeiro um protótipo, com medidas**, quando a ideia é incerta (em `.claude/prototipos/`, que o git ignora). O resultado volta para o plano. Som se confere de ouvido: o usuário ouve e decide; as medidas (LUFS, pico, espectro, a emenda do loop) só apontam onde ouvir.
- **Cada etapa é uma versão:** `package.json` e os `?v=` do `index.html` mudam juntos: `npm run versao 0.x.y` troca os dois, e o `npm test` confere que eles batem. O commit é `Ferret 0.x.y: o que mudou`, com o detalhe no corpo; um plano novo é `Planos: nome do plano`. No fim de cada etapa, o plano ganha a seção "Como ficou".
- **O guia acompanha cada mudança:** a referência (`docs/guia/referencia.md`), o capítulo do guia que fala do assunto (a Parte 2, `docs/guia/12-…` a `25-…`, cobre a referência inteira, e o `npm test` confere; a Parte 1 ensina a teoria, e a Parte 3 tem as receitas), a ajuda da linha de comando, a ajuda da página ("A linguagem em um minuto", no `index.html`, e os atalhos, em `js/atalhos.js`) e o README. O `npm test` confere que a referência fala de toda opção do leitor e da linha de comando.
- **O Claude sugere o que o ajudaria.** Uma conferência feita no ouvido que uma medida faria, uma ferramenta improvisada por fora, um limite contornado: ele conta ao usuário o que aconteceu e onde, e a sugestão vira um plano.

## Conferir uma música sem ouvir

O Claude não ouve; o Ferret vira o som em texto e imagem. Antes de pedir para o usuário ouvir:

1. `ferret musica.ferret --check`: nenhum aviso, ou cada aviso entendido.
2. `ferret musica.ferret --contact` e **ler o PNG**: as notas onde deviam estar, o grave sem bloco amarelo no espectrograma, o volume sem buracos, a melodia por cima.
3. Quando o usuário aponta um compasso ("o 9 está confuso"): `--at 9` dá as linhas; depois da mudança, `--diff antes.ferret` mostra o que de fato mudou.

O que nenhum comando resolve é gosto: se a música combina com a cena. Isso é o usuário quem diz.

## Trabalhar junto com o usuário

O usuário ouve e corrige pela página; o Claude escreve e confere pelo código. Os dois no mesmo arquivo:

- `npm run web -- --dir pasta` abre a página com os `.ferret` da pasta. O que o Claude grava aparece na página na hora (tocando do mesmo compasso); o que o usuário muda lá vai para o disco.
- Antes de mudar um arquivo que o usuário pode ter mexido, leia de novo do disco: a página grava meio segundo depois de cada mudança dele.
- Um link direto para um arquivo: `http://localhost:5318/#caminho/da/musica.ferret`.
- **A conversa fica no arquivo.** Comece pelo `ferret musica.ferret --notes`: as notas do usuário (`note`) e as respostas dele (`ask … answer=`). Resolva e marque `done="o que mudou"`; quem apaga a nota é o usuário, depois de ouvir. Pergunte com `ask` só o que nenhuma medida responde. Ofereça versões com `pattern nome:b` e `choose`. Não mude uma linha com `lock` sem perguntar. Depois que o usuário mexeu, `--diff HEAD` diz o que ele fez, em notas e em som. A skill `ferret` (`.claude/skills/ferret/`) tem o ciclo inteiro.

## Regras do código

- **O código `.ferret` é a fonte da verdade.** O que a página faz vira texto no código.
- **Tudo é determinístico:** o mesmo arquivo dá o mesmo WAV, byte a byte. Todo sorteio sai do `seed=` (mulberry32 com uma semente feita do nome e da posição da nota); nada de `Math.random` nem de hora.
- **O som é calculado em JavaScript puro, amostra por amostra.** O Web Audio só toca o resultado; ele não calcula nada, porque cada navegador calcula diferente.
- **Filtros com realimentação zeram os restos minúsculos** (abaixo de 1e-30): os números subnormais deixam a conta até 100× mais lenta.
- **Para o que existe, nada muda.** Uma opção nova só age quando é escrita; as músicas de hoje continuam soando igual. Se o som muda de propósito, o commit diz o que mudou e por quê.
- **A página não ganha dependências** e precisa abrir direto do `index.html` (sem thread separada: calcula na própria página) e do GitHub Pages.
- **Mensagens de erro e avisos** em português simples, com arquivo, linha e coluna, e dizendo o que fazer.

## Testes

- `npm test`: confere a versão, os exemplos da página (`js/examples.js` em dia com `exemplos/`) e o guia, e compara cada exemplo e cada caso de `test/casos/` com `test/ref/`: as notas (`.notas.txt`) e o md5 do WAV e do loop (`.json`). O `test/web.js` confere o modo pasta do servidor, e o `test/saidas.js`, o `--stems` e o MIDI. Rode antes de todo commit.
- Os casos de `test/casos/erros/` dizem o que esperam numa linha `# espera: …`; os outros, e os exemplos, não podem dar aviso, nem os do som.
- Um exemplo do guia (bloco ` ```ferret `) não pode dar aviso, nem os do `--check`; o que mostra um aviso de propósito leva `<!-- aviso: um pedaço do aviso -->` antes do bloco. Um pedaço que não é a música inteira vai em ` ```text `.
- Uma mudança de propósito no som: `npm run test:update` regrava as referências; ouça antes, e diga no commit o que mudou e por quê. Quando falha, o WAV novo fica em `test/out/` para ouvir.
- Uma função nova ganha um caso em `test/casos/`. `node test/regress.js nome` roda só os casos com esse nome.
- Um caso com `sound=musescore` guarda o som da parte em `caso.musescore/`, feito pelo próprio Ferret, e não pelo MuseScore: o teste não chama o MuseScore, e o git não leva o som dos Muse Sounds. Quando a partitura da parte muda, o teste avisa "não há o som desta versão da parte": `node test/som-de-fora.js` refaz.
- Um exemplo novo em `exemplos/` pede `npm run exemplos`, para a página ganhar ele também.
- `test/comandos.txt` roda a linha de comando de verdade; um comando novo (ou uma saída nova) ganha uma linha lá.
- `npm run docs` gera de novo a folha do guia (`docs/folha.png`) e roda o `tools/figuras.js`, que escreve o link **▶ Tocar na página** depois de cada bloco ` ```ferret ` (o código vai comprimido no endereço) e as imagens do guia (`docs/guia/img/`): um comentário `<!-- figura: roll … -->` ou `<!-- figura: teclado … -->` logo antes da imagem diz o que desenhar. Rode depois de mudar um exemplo do guia; o `npm test` avisa quando um link ou uma imagem está fora de dia.

## Escrita

Português do Brasil, simples, para quem está começando: frases curtas, a palavra comum em vez do termo técnico (a "sala" em vez de reverb, a "força" da nota em vez de velocity), e um exemplo. É assim no guia, no README, nos planos, nas mensagens do Ferret e nos commits. Os nomes da linguagem (`song`, `chord`, `arp`) ficam em inglês, como no Weasel.
