# Poltrona

Streaming de filmes que dá para assistir de verdade, de graça e sem cadastro. São 37 títulos (34 filmes e 3 séries) em domínio público ou com licença aberta, de _Viagem à Lua_ (1902) a _Singularity_ (2026).

![Tela de entrada da Poltrona](docs/entrada.jpg)

## O que tem

- **Player próprio:** troca de qualidade (1080p, 480p e 240p), legenda em português, velocidade, tela cheia, janela flutuante e atalhos de teclado
- **Continua de onde parou**, em filme e em episódio, e chama o próximo episódio sozinho
- **Se uma versão do vídeo falhar**, o player tenta a próxima antes de mostrar erro
- **Até 5 perfis**, cada um com lista, histórico e cor de poltrona. O infantil só mostra os títulos livres
- **Busca** por título, pessoa, gênero, país ou ano, sem ligar para acento
- **Filtros** por gênero, época, duração e legenda
- **Instala como aplicativo** no celular e no computador, e abre mesmo sem internet
- **Cartazes na proporção original** de cada filme, com o título esticado pela fonte variável até preencher o quadro

## Atalhos do player

| Tecla | Faz |
| --- | --- |
| Espaço ou K | Toca e pausa |
| ← → ou J L | Volta e avança 10 segundos |
| ↑ ↓ | Volume |
| M | Liga e desliga o som |
| C | Legenda |
| F | Tela cheia |
| N | Próximo episódio |
| Esc | Sai do filme |

No celular, dois toques de um lado da tela pulam 10 segundos.

## Como rodar

Precisa do Node 22 ou mais novo.

```bash
npm install
npm run dev
```

Outros comandos: `npm test`, `npm run lint` e `npm run build`.

## Como é feito

React 19, Vite, React Router, Bootstrap 5 (reboot e utilitários), HTML5, CSS3 e Vitest.

```
src/
  componentes/   cartaz, fileira, topo, tela com prévia...
  contexto/      perfis, lista e progresso (salvos no navegador)
  dados/         catálogo e fileiras do início
  paginas/       uma por rota
  player/        vídeo, legendas, ajustes e luz ambiente
  utils/         busca, formatação, endereços dos vídeos
```

Para incluir um filme, basta acrescentar um item em `src/dados/catalogo.js` e uma cena em `public/cenas/`. O arquivo precisa estar no Wikimedia Commons.

## De onde vêm os filmes

Os vídeos e as legendas são carregados direto do [Wikimedia Commons](https://commons.wikimedia.org). Os filmes até 1955 estão em domínio público no Brasil (lei 9.610/98, art. 44). As animações são da Blender Foundation e do Blender Studio, com licenças Creative Commons. A lista completa, com autoria e licença de cada um, fica na página Créditos do site.

As cenas em `public/cenas/` foram tiradas dos próprios filmes e seguem a mesma licença deles.

## Autor

Alexandre de Souza Moreira, de Vitória, ES. [LinkedIn](https://www.linkedin.com/in/alexandresouzadev07) · [Portfólio](https://alexandresouzadev.github.io/portfolio/)
