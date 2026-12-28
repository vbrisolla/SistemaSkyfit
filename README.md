# Guia de aparelhos

Protótipo de guia de musculação para academia. HTML, CSS e JavaScript puros, sem instalação nem build.

- `/` abre a busca por número ou nome (endereço do QR code).
- `/a12` abre direto o aparelho 12 (endereço da tag NFC).

Abrir no computador: dois cliques em `index.html`. O endereço `/a12` só funciona na Vercel; no computador, use `index.html#a12`.

## Trocar aparelhos e textos

Tudo fica em `dados.js`, uma linha por aparelho.

Os desenhos da lista ficam em `miniaturas.js`, pelo número do aparelho. Ao trocar um número em `dados.js`, troque lá também.

## Colocar um vídeo

1. Salve `nome.mp4` e a capa `nome.jpg` em `videos/`.
2. Em `dados.js`, coloque `'nome'` como último item da linha do aparelho, como nos outros. Para trocar uma animação pelo vídeo gravado, basta salvar por cima com o mesmo nome.

## Vercel

Importe o repositório, escolha "Other" em Framework Preset e deixe o comando de build vazio.

## Antes de usar com alunos

- Trocar a numeração de exemplo pela real.
- Revisar os textos com um profissional de educação física.
- Ter a autorização da academia para usar o logo.
- Tirar a linha `noindex` do `index.html`, se quiser aparecer no Google.
