# Portfólio — Leonardo O. I. da Fonseca

Site estático (HTML + CSS + JavaScript puro), pronto para o GitHub Pages.

## Estrutura
```
index.html          página única (home + página de cada projeto via #projeto-<id>)
css/style.css       visual (paleta e fonte)
js/dados.js         TODO o conteúdo: perfil, habilidades, experiência, formação e projetos
js/main.js          monta as páginas a partir de dados.js (não precisa mexer)
assets/             curriculo.pdf
assets/projetos/    foto de perfil e imagens, GIFs e diagramas dos projetos
```

## Como editar
- **Textos, links, habilidades:** edite `js/dados.js`.
- **Foto:** troque `assets/projetos/foto-perfil.jpg` (ou aponte `foto` em `dados.js` para outro arquivo).
- **Currículo:** salve o PDF atualizado como `assets/curriculo.pdf`.
- **Novo projeto:** copie um bloco de `projetos` em `dados.js`, mude o `id` e os textos.
  Coloque imagem e GIFs em `assets/projetos/` e aponte em `imagem` e `gif`.
  `publicado: false` esconde o projeto; `status: null` tira o selo "Em atualização".
- **GIFs:** prefira até 1280 px de largura e menos de 7 MB cada, para a página abrir rápido.

## Ver no computador
Abra `index.html` no navegador (duplo clique). Não precisa instalar nada.

## Publicar no GitHub Pages
1. Crie um repositório (ex.: `LeonardoIafrate.github.io`) e envie estes arquivos.
2. Em Settings → Pages, escolha a branch `main` e a pasta `/ (root)`.
3. O site fica em `https://leonardoiafrate.github.io`.
