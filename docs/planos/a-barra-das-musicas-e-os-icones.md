# A barra das músicas e os ícones dos menus, como no Weasel e no Wombat

A página do Ferret, do Weasel e do Wombat são irmãs: a mesma barra de cima, os mesmos menus, as mesmas três vistas. Mas duas coisas ainda são diferentes no Ferret:

1. **A lista das músicas e os ícones dela** (nova, renomear, excluir, baixar todas) ficam na barra de cima, no meio dos menus. No Weasel e no Wombat, eles ficam numa segunda linha, a **barra dos arquivos**, no alto da coluna do código.
2. **Os menus não têm ícones.** O Weasel ganhou os ícones nos menus na 1.147.0, e o Wombat já tinha: cada item com um desenho pequeno à esquerda, o mesmo dos botões da tela.

Nenhuma das duas muda o som, a linguagem ou a linha de comando. É só a página.

## 1. Como é hoje

### Nos três

| | Ferret 0.51.0 | Weasel 1.147.0 | Wombat 0.49.0 |
|---|---|---|---|
| a barra de cima | o nome, os menus, **a lista das músicas e os 4 ícones**, as vistas | o nome, os menus, as vistas, o botão **Exportar** | o nome, os menus, a pasta (no modo pasta), as vistas, o botão **Download** |
| a barra dos arquivos | não tem | no alto da coluna do código: a lista e os ícones (novo, renomear, excluir, baixar todos; a galeria e os sons, quando há) | no alto da coluna do código: a lista e os ícones (novo, renomear, excluir, baixar todos) |
| a vista sem código | o Estúdio: a lista continua em cima | o Design: a coluna do código some, e o nome do arquivo aparece na barra de baixo | o Diagram: a coluna do código some |
| os ícones dos menus | nenhum | 102 (`js/icones.js`, com nomes em português: `novo`, `abrir`, `salvar`…) | uns 35 (`js/studio/menu.js`, com nomes em inglês) |

A 1.147.0 do Weasel (os ícones nos menus) está no git, mas o site publicado ainda mostra a 1.146.0, sem eles.

### No código do Ferret

- **A lista:** `<div class="file">` dentro do `<header class="top">` do `index.html`: o `<select id="fileSel">` e os botões `fileAdd`, `fileRen`, `fileDel`, `fileZip`, cada um com o SVG escrito ali mesmo. No modo pasta, a lista mostra os arquivos da pasta (`js/app.js`, perto da linha 307).
- **Os menus:** `js/menu.js` foi copiado do `js/ui-menu.js` do Weasel antes dos ícones, e não tem o campo `icon`. O `js/app.js` monta 5 menus com 29 itens: Arquivo (11), Editar (3), Tocar (4), Exibir (3 vistas e 3 temas), Ajuda (5).

## 2. O que muda no Ferret

### Etapa 1: a barra das músicas

- **A barra nova:** `<div class="filebar">` no alto da coluna do código, com a lista e os 4 ícones, do jeito do Weasel e do Wombat (o mesmo CSS: `.filebar`, a lista à esquerda, os ícones ao lado). A barra de cima fica com o nome, os menus e as vistas.
- **A coluna do código** hoje tem a numeração e o texto lado a lado (`section.code` com o `#gutter` e o `#code`); a barra entra em cima dos dois, numa coluna.
- **No modo pasta:** a lista mostra os arquivos da pasta, como hoje. O nome da pasta vai para a barra de cima, como o `folderTag` do Wombat (um ícone de pasta e o nome).
- **Na vista Estúdio**, sem a coluna do código: como no Design do Weasel, o nome da música aparece na barra de baixo, ao lado do "guardado neste navegador". Trocar de música continua pelo Arquivo (os Exemplos e, no modo pasta, os arquivos) e pelo Ctrl+O.
- **O botão da direita:** o Weasel tem o **Exportar** e o Wombat o **Download**, em destaque, na barra de cima. O Ferret pode ganhar o **Baixar** (o WAV, o loop, o MIDI e a partitura, que hoje só estão no Arquivo e na coluna da direita). Fica para decidir (§5).
- **O guia:** o capítulo 25 (a página) descreve as partes da tela, e a imagem `25-pagina.svg` (o `<!-- figura: pagina -->`) mostra a barra do alto com a lista: as duas mudam. A ajuda da página ("A linguagem em um minuto") e o README, se falarem do lugar da lista.

### Etapa 2: os ícones nos menus

- **O menu:** o `js/menu.js` copia de novo o `js/ui-menu.js` do Weasel 1.147.0, com o campo `icon` (o nome de um ícone, à esquerda do texto; sem ele, um espaço do mesmo tamanho, para o texto ficar alinhado).
- **Os ícones:** um `js/icones.js`, copiado do Weasel, só com os que o Ferret usa, e os mesmos nomes em português. Os botões da barra das músicas passam a usar os mesmos desenhos (hoje o SVG está repetido no `index.html`).
- **Cada item com o seu ícone:**

| menu | item | ícone |
|---|---|---|
| Arquivo | Novo, Abrir…, Salvar | `novo`, `abrir`, `salvar` (do Weasel) |
| | Baixar todas (.zip), Renomear, Excluir | `zip`, `renomear`, `excluir` (do Weasel) |
| | Exemplos | `exemplos` (do Weasel) |
| | os arquivos da pasta | `pasta` (do Weasel) |
| | Baixar WAV, Baixar o loop | `exportar` (do Weasel) e um novo, `loop` (a seta que volta) |
| | Baixar MIDI, Baixar a partitura | dois novos: `midi` (o teclado), `partitura` (a pauta com uma nota) |
| Editar | Desfazer, Refazer | `desfazer`, `refazer` (do Weasel) |
| | Ir para a linha… | um novo, `irPara`, como o `goto` do Wombat |
| Tocar | Tocar, Parar, Do começo | três novos: `tocar` (o triângulo), `parar` (o quadrado), `doComeco` (a barra e o triângulo) |
| | Repetir o loop | `loop` |
| Exibir | Código, Dividido, Estúdio | `vistaCodigo`, `vistaDividida` (do Weasel) e um novo, `vistaEstudio` (as faixas) |
| | Escuro, Claro, Do sistema | `lua`, `sol`, `sistema` (do Weasel) |
| Ajuda | A linguagem em um minuto, Atalhos | `ajuda`, `atalhos` (do Weasel) |
| | O guia, A referência, O Ferret no GitHub | `guia`, `guia`, `link` (do Weasel) |

  São 8 ícones novos e uns 20 copiados. Os novos seguem a regra do Weasel: 16×16, só linhas, na cor do texto.
- **O guia:** nada a explicar além de uma frase no capítulo 25 (os menus, com o desenho de cada item, como os botões da tela).

## 3. O que muda no jogo

Nada.

## 4. Recomendações

1. **Duas etapas, a 1 primeiro.** A barra das músicas mexe no desenho da tela (a coluna do código, a vista Estúdio, o modo pasta) e merece ser conferida sozinha; os ícones são só os menus.
2. **Copiar do Weasel, e não do Wombat:** os nomes dos ícones em português combinam com o Ferret, e o `js/menu.js` já foi copiado do Weasel uma vez.
3. **Conferir no navegador**, nas três vistas, nos dois temas e no modo pasta, com uma captura de cada, antes de cada versão. O tamanho da coluna do código (a divisória arrastável) e o "guardado neste navegador" da barra de baixo não podem mudar de lugar.
4. **Não pôr o botão Baixar agora:** a coluna da direita já tem o **Baixar WAV** e o **Baixar o loop**, e o Arquivo tem o resto. Fica para quando fizer falta.

## 5. O que falta decidir

1. A barra de cima ganha o botão **Baixar** em destaque, como o Exportar do Weasel e o Download do Wombat?
2. Na vista Estúdio, basta o nome da música na barra de baixo, ou a barra das músicas fica visível em cima do Estúdio?

## 6. Como ficou

As decisões do §5, pelas recomendações: sem o botão **Baixar** na barra de cima (1), e, na vista Estúdio, o nome da música na barra de baixo (2).

### Etapa 1: a barra das músicas (0.54.0)

- **A barra:** `<div class="filebar">` no alto da coluna do código, com a lista e os ícones, e o código numa `codeBody` embaixo dela. A barra de cima ficou com o nome, os menus e as vistas.
- **O modo pasta:** a barra de cima ganhou a etiqueta da pasta (o ícone de pasta e o nome, como o `folderTag` do Wombat).
- **A vista Estúdio:** o nome da música aberta aparece na barra de baixo, antes do "guardado neste navegador" (nas outras vistas, ele fica escondido: a lista já está à vista).
- **Conferido no navegador:** a vista Dividido nos dois temas, a Estúdio e o modo pasta.
- **O guia:** o capítulo 25 (as partes da tela, a figura `25-pagina.svg`, a lista das músicas), o 12, a referência e a ajuda da página.

### Etapa 2: os ícones nos menus (0.55.0)

- **O menu:** o `js/menu.js` ganhou o campo `icon`, do jeito do `js/ui-menu.js` do Weasel: o desenho à esquerda do texto e, sem ícone, um espaço do mesmo tamanho. O CSS do menu é o do Weasel: o ✓ e o ● foram para a direita, e o ícone do item marcado fica na cor de destaque.
- **Os ícones:** `js/icones.js`, com 19 copiados do Weasel (os mesmos nomes) e 9 novos: `baixar` (a seta para baixo, a do `download` do Wombat, em vez do `exportar`, que aponta para cima), `loop`, `midi`, `partitura`, `irPara`, `tocar`, `parar`, `doComeco` e `vistaEstudio`. Cada item dos menus tem o seu, como na tabela do §2; os arquivos da pasta levam o `pasta`.
- **Os botões da barra das músicas** continuam com o SVG no `index.html`: são os mesmos desenhos do Weasel, então não precisaram mudar.
- **Conferido no navegador:** o Arquivo, o Tocar e o Exibir (com o item marcado).
- **O guia:** uma frase no capítulo 25.
