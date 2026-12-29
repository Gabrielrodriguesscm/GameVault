# GameVault 🎮

Vitrine de jogos desenvolvida com **HTML, CSS e JavaScript puros**. O projeto começou como um estudo de Front-end e está evoluindo para uma loja de games simulada, com catálogo dinâmico, filtros combinados, carrinho de compras, lista de favoritos e galeria de mídias.

O objetivo é praticar desenvolvimento web, organização de código, manipulação do DOM, armazenamento local e construção de interfaces responsivas.

🔗 **Demo:** https://gabrielrodriguesscm.github.io/GameVault/

![Prévia do GameVault](./images/preview.png)

---

## Funcionalidades

### 🎮 Catálogo e navegação
- **Catálogo dinâmico:** jogos armazenados em um array de objetos e exibidos automaticamente pelo JavaScript.
- **Filtro por categoria:** permite visualizar jogos de acordo com seu gênero.
- **Filtro por preço:** permite visualizar jogos de acordo com um limite de preço.
- **Busca dinâmica:** pesquisa jogos por nome e gênero enquanto o usuário digita.
- **Busca sem acentos:** permite encontrar resultados mesmo quando a pesquisa não contém acentuação.
- **Sugestões de pesquisa:** apresenta até cinco sugestões de jogos durante a digitação.
- **Navegação por teclado:** permite interagir com as sugestões utilizando as teclas direcionais, Enter e Escape.
- **Filtros combinados:** categoria, busca e preço funcionam simultaneamente.
- **Ordenação:** organiza os jogos por menor preço, maior preço ou ordem alfabética.
- **Mensagem de nenhum resultado:** aparece quando nenhum jogo corresponde aos critérios selecionados.

### 🛒 Carrinho de compras
- Adicionar jogos ao carrinho.
- Remover jogos individualmente.
- Aumentar ou diminuir a quantidade de cada jogo.
- Evitar entradas duplicadas, atualizando a quantidade de itens existentes.
- Calcular automaticamente subtotais, quantidade de itens e valor total.
- Esvaziar o carrinho.
- Salvar os dados utilizando `localStorage`.
- Validar os dados recuperados e tratar informações inválidas.

### ❤️ Lista de favoritos
- Adicionar e remover jogos dos favoritos.
- Exibir os jogos favoritos em uma seção própria.
- Sincronizar os estados dos botões de favoritos.
- Salvar os favoritos utilizando `localStorage`.
- Validar os dados armazenados e descartar identificadores inválidos.

### 🖼️ Modal e galeria de mídias
- Exibir informações detalhadas sobre cada jogo.
- Apresentar screenshots e trailers.
- Navegar pela galeria utilizando miniaturas e setas.
- Interromper a reprodução do trailer ao fechar o modal ou trocar de mídia.
- Permitir fechamento pelo botão, clique fora e tecla Escape.

### 💳 Checkout
- Exibir os jogos adicionados ao carrinho.
- Apresentar quantidades e valores dos produtos.
- Calcular o subtotal e o total da compra.
- Validar os dados do carrinho antes da confirmação.
- Simular a confirmação do pedido.
- Limpar o carrinho após a confirmação.

### 🎨 Interface e experiência do usuário
- Layout responsivo para desktop, tablet e dispositivos móveis.
- Animações e transições visuais.
- Efeitos de interação nos cards e botões.
- Estados visuais para elementos interativos.
- Melhorias de acessibilidade, incluindo rótulos e navegação por teclado.
- Foco visível nos elementos interativos.
- Respeito à preferência do usuário por movimento reduzido.

---

## Tecnologias utilizadas

- **HTML5:** estrutura e organização do conteúdo.
- **CSS3:** estilização, Grid, Flexbox, Media Queries e animações.
- **JavaScript:** lógica da aplicação, DOM, eventos, arrays e módulos ES.
- **localStorage:** armazenamento local de carrinho e favoritos.
- **JSON:** serialização e recuperação dos dados.
- **Git e GitHub:** versionamento e hospedagem do código.
- **GitHub Pages:** publicação do projeto.

---

## Organização do código

O projeto utiliza módulos JavaScript e arquivos CSS separados por responsabilidade, facilitando a manutenção e a evolução do código.

### JavaScript
- `script.js`: inicialização e integração dos módulos.
- `js/jogos.js`: catálogo e informações dos jogos.
- `js/carrinho.js`: gerenciamento do carrinho.
- `js/favoritos.js`: gerenciamento da lista de favoritos.
- `js/busca.js`: pesquisa e sugestões.
- `js/filtros.js`: filtros por categoria e preço.
- `js/ordenacao.js`: ordenação do catálogo.
- `js/renderizacao.js`: criação e atualização dos cards.
- `js/modal.js`: modal de detalhes e galeria de mídias.
- `js/checkout.js`: gerenciamento da tela de checkout.

### CSS
- `styles.css`: arquivo principal de estilos.
- `css/base.css`: estilos básicos e variáveis.
- `css/layout.css`: estrutura e organização das seções.
- `css/components.css`: componentes e controles.
- `css/cards.css`: estilos dos cards de jogos.
- `css/search.css`: barra de pesquisa e sugestões.
- `css/cart.css`: estilos do carrinho.
- `css/modal.css`: estilos do modal e galeria.
- `css/responsive.css`: adaptações para diferentes tamanhos de tela.

---

## O que pratiquei neste projeto

- Selecionar e percorrer elementos do DOM com `querySelector`, `querySelectorAll` e `forEach`.
- Trabalhar com eventos de clique, digitação e alteração.
- Manipular arrays de objetos para armazenar informações dos jogos.
- Utilizar métodos como `find()`, `some()`, `filter()`, `map()` e `reduce()`.
- Implementar filtros combinados e ordenação de dados.
- Normalizar textos para pesquisas sem acentos.
- Manipular elementos HTML dinamicamente utilizando métodos do DOM.
- Organizar o código com módulos ES e `import`/`export`.
- Implementar carrinho de compras e lista de favoritos.
- Utilizar `localStorage`, `JSON.stringify()` e `JSON.parse()`.
- Implementar validação e tratamento de dados persistidos.
- Trabalhar com delegação de eventos.
- Criar e controlar modais e galerias de imagens.
- Incorporar vídeos do YouTube.
- Melhorar acessibilidade e navegação por teclado.
- Desenvolver interfaces utilizando CSS Grid e Flexbox.
- Criar layouts responsivos para diferentes dispositivos.
- Utilizar Git para versionamento e GitHub para publicação.

---

## Status do desenvolvimento

### Funcionalidades implementadas

- [x] Catálogo dinâmico com array de objetos.
- [x] Renderização automática dos cards.
- [x] Exibição de preços e categorias.
- [x] Filtros por categoria e preço.
- [x] Combinação de filtros.
- [x] Busca por nome e gênero.
- [x] Pesquisa sem acentuação.
- [x] Sugestões de pesquisa com navegação por teclado.
- [x] Ordenação por preço e nome.
- [x] Carrinho de compras.
- [x] Controle de quantidade.
- [x] Cálculo de subtotais e total.
- [x] Persistência do carrinho com `localStorage`.
- [x] Validação dos dados recuperados do armazenamento.
- [x] Sincronização dos dados do carrinho com o catálogo da API.
- [x] Lista de favoritos.
- [x] Persistência dos favoritos com `localStorage`.
- [x] Sincronização dos favoritos com o catálogo da API.
- [x] Modal de detalhes dos jogos.
- [x] Galeria de screenshots e trailers.
- [x] Navegação pela galeria.
- [x] Interrupção do trailer ao fechar o modal.
- [x] Melhorias de acessibilidade.
- [x] Tratamento seguro da criação de elementos dinâmicos.
- [x] Layout responsivo.
- [x] Organização modular do JavaScript e CSS.
- [x] Melhorias de foco visível e movimento reduzido.
- [x] Checkout com resumo da compra.
- [x] Integração do checkout com o Back-end.
- [x] Registro de pedidos no PostgreSQL.
- [x] Registro dos itens de cada pedido.
- [x] Cálculo e validação dos valores no Back-end.
- [x] Transações no PostgreSQL para garantir a integridade dos pedidos.
- [x] Tela de confirmação com número e valor do pedido.
- [x] Publicação do Front-end no GitHub Pages.

### Próximas etapas

#### Etapa 1 — Banco de dados e fundamentos
- [x] Estudar os fundamentos de bancos de dados relacionais.
- [x] Aprender SQL e operações CRUD.
- [x] Escolher e configurar o PostgreSQL.
- [x] Planejar a estrutura e os relacionamentos das tabelas.
- [x] Criar a tabela de jogos.
- [x] Criar a tabela de pedidos.
- [x] Criar a tabela de itens dos pedidos.
- [ ] Planejar e criar a tabela de usuários.

#### Etapa 2 — Backend e integração
- [x] Estudar e configurar o ambiente de desenvolvimento Back-end com Node.js.
- [x] Configurar o servidor com Express.
- [x] Configurar a conexão com PostgreSQL utilizando `pg`.
- [x] Desenvolver uma API REST para comunicação com o banco de dados.
- [x] Implementar operações CRUD para jogos.
- [x] Integrar o Front-end com o Back-end.
- [x] Carregar o catálogo de jogos a partir do banco de dados.
- [x] Adaptar o checkout para registrar pedidos no banco de dados.
- [x] Implementar validação dos pedidos no servidor.
- [ ] Implementar cadastro e autenticação de usuários.
- [ ] Vincular carrinho e favoritos aos usuários.
- [ ] Implementar o histórico de compras persistente.
- [ ] Criar uma rota para consultar pedidos anteriores.
- [ ] Exibir pedidos anteriores, datas, jogos, quantidades e valores.

#### Etapa 3 — Evolução e otimização
- [ ] Otimizar o carregamento de imagens e mídias.
- [ ] Melhorar o desempenho geral da aplicação.
- [ ] Implementar testes automatizados.
- [ ] Continuar aprimorando a acessibilidade.
- [ ] Expandir o catálogo e as funcionalidades da loja.
- [ ] Preparar o Back-end para implantação em produção.
- [ ] Publicar a aplicação completa com Front-end e Back-end integrados.

## Como executar localmente

**1. Clone o repositório:**

```bash
git clone https://github.com/Gabrielrodriguesscm/GameVault.git
```

**2. Entre na pasta do projeto:**

```bash
cd GameVault
```

**3. Execute o projeto:**

Abra a pasta no VS Code e utilize a extensão **Live Server** para visualizar o site no navegador.

Também é possível abrir o `index.html` diretamente, mas o Live Server é recomendado para trabalhar com módulos JavaScript.

---

## Estrutura do projeto

```text
GameVault/
├── index.html
├── checkout.html
├── script.js
├── styles.css
├── css/
│   ├── base.css
│   ├── cards.css
│   ├── components.css
│   ├── layout.css
│   ├── modal.css
│   ├── responsive.css
│   ├── search.css
│   └── cart.css
├── js/
│   ├── busca.js
│   ├── carrinho.js
│   ├── favoritos.js
│   ├── filtros.js
│   ├── jogos.js
│   ├── modal.js
│   ├── ordenacao.js
│   ├── renderizacao.js
│   └── checkout.js
└── images/
    ├── favicon.svg
    ├── principal-games-section/
    ├── games-you-may-like-section/
    ├── games-of-the-moment/
    └── screenshots/
```

---

## Aviso

Projeto sem fins comerciais, desenvolvido para fins de estudo e portfólio. As capas, imagens, marcas e os nomes dos jogos pertencem aos seus respectivos proprietários.

## Autor

**Gabriel Rodrigues de Souza**

[GitHub](https://github.com/Gabrielrodriguesscm) · [LinkedIn](https://www.linkedin.com/in/gabrielrodriguesscm/)
