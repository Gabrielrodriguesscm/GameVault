# GameVault 🎮

Vitrine de jogos desenvolvida com HTML, CSS e JavaScript puros. O projeto nasceu como um estudo de Front-end e está evoluindo para uma loja de games simulada, com carrinho de compras e checkout.

🔗 **Demo:** https://gabrielrodriguesscm.github.io/GameVault/

![Prévia do GameVault](./images/preview.png)

## Funcionalidades

- **Filtro por categoria:** botões Todos, Ação, RPG e FPS mostram apenas os jogos da categoria escolhida.
- **Busca por nome:** o campo do cabeçalho filtra os jogos enquanto o usuário digita.
- **Filtro por preço:** permite visualizar jogos de acordo com um limite de preço.
- **Filtros combinados:** categoria, busca e preço funcionam simultaneamente.
- **Carrinho de compras:** permite adicionar, remover e esvaziar jogos.
- **Cálculo automático:** atualiza a quantidade de itens e o valor total do carrinho.
- **Mensagem de nenhum jogo encontrado:** aparece quando nenhum jogo corresponde aos filtros.
- **Rolagem suave:** o botão "Explorar Jogos" leva até a seção de jogos.
- **Descrição ao passar o mouse:** exibe informações adicionais nos cards.
- **Layout responsivo:** adaptado para desktop, tablet e celular.

## Tecnologias

- HTML5
- CSS3 (Grid, Flexbox e Media Queries)
- JavaScript (DOM, eventos, arrays e manipulação de classes)
- Git e GitHub Pages

## O que pratiquei neste projeto

- Selecionar e percorrer elementos do DOM com `querySelectorAll` e `forEach`.
- Trabalhar com eventos de clique e digitação (`click`, `input` e `change`).
- Manipular arrays de objetos para armazenar informações dos jogos.
- Utilizar métodos como `find()`, `some()`, `filter()` e `reduce()`.
- Combinar filtros de categoria, pesquisa e preço.
- Manipular elementos HTML dinamicamente com JavaScript.
- Atualizar o carrinho e calcular valores automaticamente.
- Organizar a lógica de exibição em funções, evitando código duplicado.
- Criar layouts com CSS Grid e Flexbox e adaptá-los a diferentes telas.

## Como rodar localmente

```bash
git clone https://github.com/Gabrielrodriguesscm/GameVault.git
cd GameVault
```

Abra o `index.html` no navegador. Se utiliza o VS Code, a extensão **Live Server** permite visualizar as alterações automaticamente.

## Estrutura do projeto

```text
GameVault/
├── index.html
├── styles.css
├── script.js
└── images/
    ├── principal-games-section/
    ├── games-you-may-like-section/
    └── games-of-the-moment/
```

# GameVault — Funcionalidades

## Funcionalidades implementadas

- [x] Guardar os jogos em um array de objetos e gerar os cards pelo JavaScript.
- [x] Exibir preços nos cards.
- [x] Implementar filtros por categoria e busca.
- [x] Implementar filtro por preço.
- [x] Criar carrinho com adição e remoção de jogos.
- [x] Calcular automaticamente o total do carrinho.
- [x] Implementar ordenação por preço e nome.
- [x] Implementar armazenamento do carrinho com `localStorage`.
- [x] Implementar recuperação e tratamento de erros dos dados salvos.
- [x] Implementar controle de quantidade no carrinho (+ e -).
- [x] Calcular subtotal por jogo.
- [x] Atualizar o total conforme as quantidades.
- [x] Personalizar visualmente os controles de ordenação.

## Funcionalidades pendentes

- [ ] Criar página de detalhes de cada jogo.
- [ ] Desenvolver checkout simulado.
- [ ] Criar lista de desejos.
- [ ] Implementar sugestões de jogos ao digitar na busca.
- [ ] Destacar visualmente jogos gratuitos, como Overwatch.

## Aviso

Projeto sem fins comerciais, criado para estudo e portfólio. As capas e os nomes dos jogos pertencem aos seus respectivos proprietários.

## Autor

**Gabriel Rodrigues de Souza**

[GitHub](https://github.com/Gabrielrodriguesscm) · [LinkedIn](https://www.linkedin.com/in/gabrielrodriguesscm/)
