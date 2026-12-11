# O guia do Ferret

O Ferret faz música por código: você escreve a música num arquivo de texto (`.ferret`), e ele toca e grava o som. O guia começa do zero, sem pedir que você saiba música, e termina na música de um jogo.

Leia na ordem. Cada exemplo tem um link **▶ Tocar na página**, que abre o exemplo na página publicada, ao lado das suas músicas: é só apertar Ctrl+Enter. Algumas ideias têm uma imagem: o teclado com as notas, ou o piano roll do exemplo, com as notas que o Ferret calcula.

1. [A primeira música](01-primeira-musica.md): abrir a página, cinco linhas que tocam, mudar e ouvir de novo, gravar o WAV.
2. [Os acordes e quem toca](02-acordes.md): os graus, os geradores (`chord`, `arp`, `root`) e três instrumentos juntos.
3. [A melodia e a bateria](03-melodia-e-bateria.md): o `pattern`, nota por nota, e a batida com `x`.
4. [Os timbres e a mistura](04-timbres-e-mistura.md): os oito timbres, o volume, o lado e a sala.
5. [A música do jogo](05-musica-do-jogo.md): a introdução e o loop, o Godot, as camadas e os efeitos.
6. [Conferir e conversar com o Claude](06-conferir-e-conversar.md): a folha, os comandos de conferir e a conversa no arquivo.
7. [Outros estilos](07-outros-estilos.md): o balanço do lo-fi, os ritmos que se espalham sozinhos (`euclid`), o som que muda aos poucos, os timbres e a mesa de efeitos de cada estilo, a bossa e o jazz, e os canais e o MIDI para levar a música a outro programa.
8. [A orquestra](08-orquestra.md): o instrumento de verdade de cada trilha (`midi=`), a força do músico (`dyn=pp>f`), os jeitos de tocar (`art=staccato`, `legato`, `pizz`) e a música levada ao MuseScore Studio.
9. [Os estilos do mundo](09-os-estilos-do-mundo.md): o som que balança no tempo da música (`cut=300~2400@1/8`, `lfo=`), o recorte (`chop=x.xx.`) e os nomes prontos da eletrônica: o trance, o dubstep, o drum and bass, o acid e o trap; os Muse Sounds no MuseScore (o jazz); os tambores do Brasil e do mundo e os ritmos com nome (`rhythm samba`); o compasso de cada seção (`meter=7/8 beats=2+2+3`), o andamento que respira (`rubato=`) e o tempo que segura (`fermata=`), na dança dos Bálcãs; a nota que se curva (`3b>3`, `bend=`), no blues; a guitarra com o amplificador (`guitar drive=8`, `chord power`), no rock, e as cordas do mundo (`nylon`, `cavaco`, `sitar`, `koto`, `oud`…); o piano com o pedal (`piano pedal=1`) e os outros teclados (`clavinet`, `marimba`, `vibraphone`, `gamelan`…); a sanfona do forró (`accordion`), o sax, o bandoneón e os sopros do mundo; o coro sem letra (`vox vowel=a>o`); o maqam com o quarto de tom (`mode=rast`) e o gamelão (`tuning=pelog`).





## O guia novo (em construção)

O guia está sendo reescrito, mais devagar e com a teoria da música desde o começo. Os capítulos prontos:

**Parte 1 · A música, do zero**

- [1. O som](01-o-som.md)
- [2. As notas](02-as-notas.md)
- [3. Os intervalos](03-os-intervalos.md)
- [4. As escalas e o tom](04-as-escalas-e-o-tom.md)
- [5. Os acordes](05-os-acordes.md)
- [6. O ritmo](06-o-ritmo.md)
- [7. A melodia](07-a-melodia.md)
- [8. O arranjo e a forma](08-o-arranjo-e-a-forma.md)
- [9. Os instrumentos e o timbre](09-os-instrumentos-e-o-timbre.md)
- [10. A mistura](10-a-mistura.md)
- [11. Ler e escrever música](11-ler-e-escrever-musica.md)

**Parte 2 · O Ferret, tudo o que ele faz**

- [12. Começar](12-comecar.md)
- [13. A música (`song`)](13-a-musica.md)
- [14. Os instrumentos (`inst`)](14-os-instrumentos-no-ferret.md)
- [15. O catálogo de timbres](15-o-catalogo-de-timbres.md)
- [16. Os acordes (`chords`)](16-os-acordes-no-ferret.md)
- [17. Nota por nota (`pattern`)](17-nota-por-nota.md)
- [18. Os geradores](18-os-geradores.md)
- [19. As seções (`section`)](19-as-secoes.md)
- [20. A orquestra](20-a-orquestra.md)
- [21. A forma (`arrange`) e o jogo](21-a-forma-e-o-jogo.md)
- [22. Conferir sem ouvir](22-conferir-sem-ouvir.md)
- [23. A conversa no arquivo](23-a-conversa-no-arquivo.md)
- [24. Para fora](24-para-fora.md)
- [25. A página](25-a-pagina.md)

Depois do guia, a [referência](referencia.md) tem tudo o que o Ferret entende: cada comando, cada opção e os padrões.

Os exemplos do guia são conferidos pelo `npm test`: cada um toca sem aviso nenhum.
