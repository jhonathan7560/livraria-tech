# CodeLivros

Livraria digital fictícia especializada em livros de tecnologia. Catálogo com 32 títulos em 8 categorias, interface responsiva e interações de busca, filtro e lista de desejos.

**Site publicado:** https://jhonathan7560.github.io/livraria-tech/

## Funcionalidades

- Catálogo com 32 livros e 8 categorias: Programação, Desenvolvimento Web, Inteligência Artificial, Banco de Dados, Cibersegurança, Redes de Computadores, Hardware e Desenvolvimento Mobile
- Busca por título, autor, categoria e descrição, com normalização de acentos
- Filtro por categoria via chips e links do rodapé
- Lista de desejos salva no `localStorage` do navegador
- Modal com detalhes de cada livro e modal de login de demonstração
- Seções de mais vendidos, recomendados, novidades de 2026, FAQ e newsletter
- Atalho de teclado `/` para focar o campo de busca
- Layout responsivo e links de acessibilidade, como "Pular para o conteúdo"

## Tecnologias

- HTML5 e CSS3
- Bootstrap 5.3.3 e Bootstrap Icons 1.11.3
- Google Fonts: Plus Jakarta Sans e Space Grotesk
- JavaScript puro, sem framework ou etapa de build
- GitHub Pages para hospedagem

## Estrutura do projeto

```text
.
├── index.html            # Página única com todas as seções
├── style.css             # Estilos e responsividade
├── script.js             # Dados dos livros e interações
├── cover-01.svg ... 32   # Capas dos livros
├── favicon.svg           # Ícone do site
└── hero-illustration.svg # Ilustração do banner principal
```

Os dados do catálogo ficam no array `rawBooks` em `script.js`. Cada entrada contém identificador, categoria, título, autor, descrição, nota, avaliações, preço, ano e marcadores de destaque.

## Como executar localmente

Não há dependências nem build. Abra `index.html` no navegador, ou sirva a pasta com qualquer servidor estático:

```bash
python -m http.server 8000
```

Acesse `http://localhost:8000`.

> O `loginModal` é apenas demonstrativo. Qualquer e-mail válido e senha com 6 ou mais caracteres entram na conta de exemplo. Não há backend nem autenticação real.

## Publicação

O repositório é publicado automaticamente pelo GitHub Pages a partir da branch `main`, usando o fluxo `pages-build-deployment`.

## Autor

Jhonathan Felipe da Silva — https://github.com/jhonathan7560

© 2026 CodeLivros.
