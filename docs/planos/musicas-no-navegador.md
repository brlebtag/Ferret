# Várias músicas no navegador

**Situação:** ideia de 10/12/2026. Você pediu: "No weasel eu posso ter vários projetos weasel tudo no browser. Eu posso abrir vários exemplos que já vem com o weasel. E tudo fica guardado no browser. Traga esse mesmo comportamento para o Ferret. Use icones como no weasel." O "pode fazer" veio em 10/12/2026, com as recomendações; saiu na 0.24.0. Veja "Como ficou", no fim.

A página do Ferret passa a guardar várias músicas, como o Weasel guarda vários desenhos: uma lista com as suas músicas e os exemplos que você abriu, os ícones do Weasel para criar, renomear, excluir e baixar todas, e tudo guardado neste navegador.

## 1. O que acontece hoje

- **A página guarda uma música só:** o código fica em `ferret.code`, e o nome em `ferret.example`. Abrir um exemplo, o Arquivo › Novo ou o Arquivo › Abrir troca o código, depois de uma pergunta ("o que você escreveu aqui some"; o Ctrl+Z traz de volta). Para ter duas músicas, é preciso baixar o `.ferret` de uma e abrir de novo depois.
- **O nome da música** aparece no cabeçalho (`floresta.ferret`), só para ler.
- **O modo pasta** (`npm run web -- --dir pasta`) já tem uma lista: os `.ferret` da pasta, no mesmo lugar do nome. Ali, o Arquivo › Novo cria um arquivo na pasta.
- **Arrastar** um `.ferret` para a janela não faz nada.

## 2. Como o Weasel faz

- **A barra de arquivos**, em cima do código: uma lista com os desenhos guardados neste navegador e quatro ícones de traço (16 px): **novo** (a folha com um +), **renomear** (o lápis), **excluir** (a lixeira) e **baixar todos num .zip** (a caixa com a seta, que aparece só com dois arquivos ou mais).
- **Tudo num lugar só do navegador:** `weasel.files` (o nome e o texto de cada desenho) e `weasel.current` (o que está aberto). Cada mudança grava logo.
- **Os exemplos** (Arquivo › Exemplos) abrem como um arquivo novo, com o nome do exemplo, ao lado dos seus. Se você já abriu aquele exemplo e mexeu nele, o Weasel pergunta se troca pelo original; se você diz que não, abre o seu.
- **Excluir** pergunta antes ("o arquivo baixado, se houver, continua no seu computador"), e o último arquivo não sai. **Renomear** não deixa repetir um nome.
- **Abrir…** e **arrastar arquivos para a janela** acrescentam os arquivos à lista.
- **No modo pasta,** a lista é a da pasta. Renomear e excluir pedem para fazer na própria pasta, e os exemplos não abrem lá (eles iriam parar na pasta).

## 3. O que muda no Ferret

### 3.1 As músicas guardadas

- **`ferret.files`** guarda o nome e o texto de cada música, e **`ferret.current`** a que está aberta, como no Weasel. Cada mudança grava, como hoje (300 ms depois da última tecla).
- **Nada do que já está guardado se perde:** na primeira vez, a música de `ferret.code` vira a primeira da lista, com o nome de `ferret.example` (`floresta.ferret`, ou `musica.ferret`).
- **O espaço:** o navegador dá uns 5 MB para a página; uma música tem de 1 a 5 KB, então cabem centenas. Se encher, a página diz em português que não guardou, e o que fazer (baixar todas e excluir as velhas).

### 3.2 A barra das músicas, com os ícones do Weasel

- **No cabeçalho, no lugar do nome:** a lista das músicas e os quatro ícones do Weasel, com o mesmo desenho e a mesma dica ao passar o mouse: "Nova música", "Renomear esta música", "Excluir esta música do navegador" e "Baixar todas num .zip". No cabeçalho, ela aparece nas três vistas (no Estúdio, o código some, e a barra em cima do código sumiria junto).
- **A lista mostra o nome com o `.ferret`**, em ordem alfabética, e escolher uma abre ela. A troca é na hora: a música que sai fica guardada como está.
- **O que é de cada música** fica com ela: o código. O que é da página (a vista, o tema, o tamanho das divisórias, a aba do estúdio) vale para todas, como hoje. O mudo e o solo continuam só na página, e zeram na troca. A memória das notas já calculadas também zera, e a música nova calcula do começo na primeira vez.
- **No modo pasta,** a lista continua sendo a da pasta (ela já existe), e os ícones de renomear, excluir e baixar todas dizem para fazer na própria pasta, como no Weasel.

### 3.3 Os exemplos

- **Arquivo › Exemplos abre o exemplo ao lado das suas músicas,** com o nome dele (`floresta.ferret`). As suas músicas não somem mais, então a pergunta "o que você escreveu aqui some" sai.
- **O exemplo que você já abriu e mudou:** a página pergunta se troca pelo original. Se não, abre o seu, como no Weasel.
- **A marca no menu** (o exemplo escolhido) passa a mostrar se a música aberta é aquele exemplo.

### 3.4 Novo, Abrir, Salvar e arrastar

- **Arquivo › Novo** cria `musica.ferret` (ou `musica2.ferret`, se já existe) com o modelo de hoje, ao lado das outras.
- **Arquivo › Abrir…** acrescenta os `.ferret` escolhidos do computador à lista (vários de uma vez), e abre o primeiro. Um nome que já existe pergunta se troca.
- **Arrastar `.ferret` para a janela** faz o mesmo. Soltar outro arquivo dá uma dica ("solte músicas .ferret"), e a página nunca troca a si mesma pelo arquivo solto.
- **Arquivo › Salvar** (Ctrl+S) continua baixando o `.ferret` aberto. **Arquivo › Baixar todas** (o mesmo do ícone) baixa um `ferret_musicas.zip` com todas.
- **O `.zip`:** o Weasel tem um `zip.js` pequeno (52 linhas, sem compressão e sem dependência). Ele vem para o Ferret como `js/zip.js`, copiado; o Weasel não muda.

## 4. O que muda no guia

- A ajuda da página ("A linguagem em um minuto" e o texto do menu Arquivo), os atalhos (se algum mudar) e a seção "Na página" da referência.
- O capítulo 1 do guia, onde ele diz que a página guarda a música.
- O README, na parte da página.

## 5. Como conferir

- **O som não muda:** as referências de `test/ref/` ficam iguais, byte a byte.
- **Na página** (no navegador do Claude e no seu):
  - abrir dois exemplos e uma música nova, mudar as três, recarregar a página: as três estão lá, cada uma com o que foi escrito;
  - renomear, excluir (a última não sai) e baixar todas (o `.zip` abre, com as três);
  - a música guardada antes da mudança aparece como a primeira da lista;
  - o modo pasta continua igual.
- **Um teste para a parte que não precisa do navegador:** a troca do guardado de hoje para a lista, e os nomes novos (`musica2.ferret`), num `test/musicas.js` que roda no `npm test`.

## 6. O que fica de fora

- **Pastas dentro da lista:** a lista é uma só, como no Weasel.
- **Levar as músicas para outro navegador ou computador:** o caminho é o `.zip` (baixar) e o Abrir… (que aceita vários arquivos).
- **O `include` entre músicas:** o Ferret não tem, e este plano não cria.

## 7. O que falta decidir

1. **Onde fica a barra:** no cabeçalho, no lugar do nome (recomendo: aparece nas três vistas), ou em cima do código, como no Weasel (some na vista Estúdio)?
2. **Os exemplos abrem ao lado das suas músicas,** com o nome deles, e a pergunta "o que você escreveu some" sai? Recomendo que sim, como no Weasel.
3. **O `zip.js` copiado do Weasel** para o "Baixar todas"? Recomendo que sim: é pequeno, e o Weasel não muda.
4. **Excluir com a pergunta, e a última música não sai,** como no Weasel? Recomendo que sim.
5. **É uma etapa só,** na próxima versão livre? Recomendo que sim.

## 8. Como ficou (0.24.0)

As cinco decisões ficaram como as recomendações: a barra no cabeçalho, os exemplos ao lado das suas músicas, o `zip.js` copiado do Weasel, excluir com a pergunta (a última não sai) e uma etapa só.

- **`js/musicas.js`** guarda a lista: `ferret.files` e `ferret.current`, os nomes (`musica2.ferret`), a ordem alfabética e a troca do guardado de antes (`ferret.code` vira a primeira música, com o nome de `ferret.example`). As chaves velhas ficam no navegador, sem uso, como cópia.
- **`js/zip.js`** é o do Weasel, copiado (o Weasel não mudou). O `.zip` não comprime: as músicas são texto pequeno.
- **No cabeçalho:** a lista e os quatro ícones do Weasel (o mesmo desenho, 16 por 16). O ícone do `.zip` aparece com duas músicas ou mais. O menu Arquivo ganhou Baixar todas, Renomear e Excluir.
- **Os exemplos** abrem ao lado das suas músicas. O que você já abriu e mudou pergunta antes; Cancelar abre o seu.
- **Abrir… e arrastar** aceitam vários `.ferret` (ou `.txt`) de uma vez; o resto fica de fora, com uma dica. O fim de linha do Windows vira o de sempre.
- **O espaço:** se o navegador não guardar (mais de uns 5 MB), a barra de baixo diz e manda baixar todas e excluir as velhas.
- **No modo pasta,** a lista é a da pasta, como antes. O Novo cria o arquivo na pasta; renomear e excluir dizem para fazer na própria pasta (também para o leitor de tela). Nada vai para o guardado do navegador.
- **O som não mudou:** as referências de `test/ref/` ficaram iguais.
- **O teste:** `test/musicas.js` (no `npm test`) confere sem o navegador a troca do guardado de antes, os nomes novos, os nomes que não valem e o `.zip`, lido de volta.
- **No navegador do Claude,** numa página nova: dois exemplos e uma música nova, cada um mudado, recarregar (tudo lá); abrir de novo o exemplo mudado (a pergunta, e o seu fica); renomear para um nome que existe (recusa) e para um novo; excluir até a última (que não sai); o `.zip` (as duas músicas, iguais ao guardado); arrastar três arquivos (o novo entra, o que já existe pergunta, a imagem fica de fora); a troca do guardado de antes; e o modo pasta.

