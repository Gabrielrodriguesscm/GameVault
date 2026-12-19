# GameVault 🎮

Vitrine de jogos desenvolvida com HTML, CSS e JavaScript puros. O projeto começou como um estudo de Front-end e está evoluindo para uma loja de games simulada, com catálogo dinâmico, carrinho de compras, galeria de mídias e futuras funcionalidades de backend.

🔗 **Demo:** https://gabrielrodriguesscm.github.io/GameVault/

![Prévia do GameVault](./images/preview.png)

---

## Funcionalidades

- **Catálogo dinâmico:** jogos armazenados em um array de objetos e exibidos automaticamente pelo JavaScript.
- **Filtro por categoria:** permite visualizar jogos de acordo com seu gênero.
- **Busca por nome:** filtra os jogos enquanto o usuário digita.
- **Filtro por preço:** permite visualizar jogos de acordo com um limite de preço.
- **Filtros combinados:** categoria, busca e preço funcionam simultaneamente.
- **Ordenação:** organiza os jogos por menor preço, maior preço ou nome.
- **Carrinho de compras:** permite adicionar, remover e esvaziar jogos.
- **Controle de quantidade:** permite aumentar ou diminuir a quantidade de cada jogo.
- **Cálculo automático:** atualiza subtotais, quantidade de itens e valor total do carrinho.
- **Persistência de dados:** mantém os itens do carrinho salvos com `localStorage`.
- **Tratamento de dados:** recupera os dados salvos e trata possíveis erros de armazenamento.
- **Modal de detalhes:** apresenta informações adicionais sobre cada jogo.
- **Galeria de mídias:** permite visualizar screenshots e trailers dos jogos.
- **Navegação pela galeria:** permite avançar e voltar entre as mídias utilizando setas.
- **Animações e efeitos visuais:** inclui transições entre imagens, zoom nas miniaturas e efeitos nos elementos.
- **Mensagem de nenhum resultado:** aparece quando nenhum jogo corresponde aos filtros.
- **Layout responsivo:** adaptado para desktop, tablet e dispositivos móveis.

## Tecnologias

- HTML5
- CSS3 (Grid, Flexbox, Media Queries e animações)
- JavaScript (DOM, eventos, arrays, funções e manipulação de classes)
- `localStorage` para persistência local
- Git e GitHub
- GitHub Pages para hospedagem

## O que pratiquei neste projeto

- Selecionar e percorrer elementos do DOM com `querySelector`, `querySelectorAll` e `forEach`.
- Trabalhar com eventos de clique, digitação e alteração (`click`, `input` e `change`).
- Manipular arrays de objetos para armazenar informações dos jogos.
- Utilizar métodos como `find()`, `some()`, `filter()`, `map()` e `reduce()`.
- Combinar filtros de categoria, pesquisa e preço.
- Implementar ordenação de dados sem modificar o array original.
- Manipular elementos HTML dinamicamente com JavaScript.
- Criar e controlar modais utilizando JavaScript e CSS.
- Implementar galerias de imagens e incorporação de vídeos do YouTube.
- Trabalhar com delegação de eventos.
- Utilizar `localStorage`, `JSON.stringify()` e `JSON.parse()`.
- Implementar tratamento de erros com `try...catch`.
- Atualizar quantidades, subtotais e valores automaticamente.
- Organizar a lógica em funções para evitar duplicação de código.
- Criar interfaces com CSS Grid e Flexbox.
- Desenvolver layouts responsivos para diferentes tamanhos de tela.

---

## Funcionalidades implementadas

- [x] Guardar os jogos em um array de objetos e gerar os cards pelo JavaScript.
- [x] Exibir preços nos cards.
- [x] Implementar filtros por categoria e busca.
- [x] Implementar filtro por preço.
- [x] Implementar filtros combinados.
- [x] Criar carrinho com adição e remoção de jogos.
- [x] Calcular automaticamente o total do carrinho.
- [x] Implementar ordenação por preço e nome.
- [x] Implementar armazenamento do carrinho com `localStorage`.
- [x] Implementar recuperação e tratamento de erros dos dados salvos.
- [x] Implementar controle de quantidade no carrinho (+ e -).
- [x] Calcular subtotal por jogo.
- [x] Atualizar o total conforme as quantidades.
- [x] Personalizar visualmente os controles de ordenação.
- [x] Criar modal de detalhes dos jogos.
- [x] Implementar galeria de screenshots e trailers.
- [x] Implementar navegação pela galeria utilizando setas.
- [x] Adicionar animações e efeitos visuais na galeria.
- [x] Implementar layout responsivo.

## Funcionalidades pendentes

### Etapa 1 — Experiência do usuário

- [X] Criar lista de desejos (favoritos).
- [X] Salvar os jogos favoritos utilizando `localStorage`.
- [ ] Implementar sugestões de jogos ao digitar na busca.

### Etapa 2 — Sistema de compras

- [ ] Desenvolver checkout simulado.
- [ ] Criar tela de confirmação de compra.
- [ ] Implementar histórico de compras simulado.

### Etapa 3 — Backend e banco de dados

- [ ] Estudar os fundamentos de bancos de dados relacionais.
- [ ] Escolher e configurar um banco de dados.
- [ ] Criar estrutura de tabelas para jogos, usuários e pedidos.
- [ ] Desenvolver uma API para comunicação com o banco de dados.
- [ ] Integrar o frontend com o backend.
- [ ] Substituir o armazenamento local por persistência no banco de dados.
- [ ] Implementar cadastro e autenticação de usuários.
- [ ] Armazenar carrinho e favoritos vinculados aos usuários.
- [ ] Persistir o histórico de compras.

### Etapa 4 — Finalização e publicação

- [ ] Realizar testes gerais e corrigir possíveis bugs.
- [ ] Melhorar acessibilidade.
- [ ] Revisar a responsividade em diferentes dispositivos.
- [ ] Otimizar o desempenho do site.
- [ ] Revisar o código e organizar os arquivos.
- [ ] Atualizar a documentação do projeto.

---

## Como rodar localmente

Clone o repositório:

```bash
git clone https://github.com/Gabrielrodriguesscm/GameVault.git
```

Entre na pasta:

```bash
cd GameVault
```

Abra o arquivo `index.html` no navegador.

Se utilizar o VS Code, a extensão **Live Server** permite visualizar as alterações automaticamente.

## Estrutura do projeto

```text
GameVault/
├── index.html
├── styles.css
├── script.js
└── images/
    ├── principal-games-section/
    ├── games-you-may-like-section/
    ├── games-of-the-moment/
    └── screenshots/
```

## Aviso

Projeto sem fins comerciais, desenvolvido para fins de estudo e portfólio. As capas, imagens e os nomes dos jogos pertencem aos seus respectivos proprietários.

## Autor

**Gabriel Rodrigues de Souza**

[GitHub](https://github.com/Gabrielrodriguesscm) · [LinkedIn](https://www.linkedin.com/in/gabrielrodriguesscm/)