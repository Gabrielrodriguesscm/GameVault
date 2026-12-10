
const botaoExplorar = document.querySelector('.btn-primary');
const semResultado = document.querySelector('#no-results');
const searchBar = document.querySelector('.search-bar input');
const botaoFiltro = document.querySelectorAll('.filter-btn');
const grids = document.querySelector('#game-grids');
const carrinhoPainel = document.querySelector('#carrinho-painel');
const carrinhoButton = document.querySelector('#carrinho-btn');
const carrinhoList = document.querySelector('#carrinho-list');
const limparCarrinhoButton = document.querySelector('#limpar-carrinho');
const contadorCarrinho = document.querySelector('#contador-carrinho');
const totalCarrinho = document.querySelector('#total-carrinho');

let carrinho = [];
let categoryActive = 'all';
let searchText = '';

const jogos = [
    {
        nome: 'Persona 5 Royal',
        categoria: 'rpg',
        capa: './images/principal-games-section/persona-5-royal-cover-art.webp',
        descricao: 'Persona 5 Royal é um RPG aclamado pela crítica, conhecido por sua narrativa envolvente, personagens cativantes e estilo artístico único.',
        generos: 'JRPG/RPG',
        preco: 249.90,
        id: 'p5r'
    },
    {
        nome: 'Overwatch',
        categoria: 'fps',
        capa: './images/principal-games-section/overwatchcoverart.png',
        descricao: 'Overwatch é um jogo de tiro em primeira pessoa multiplayer, desenvolvido pela Blizzard Entertainment.',
        generos: 'FPS/HeroShooter',
        preco: 159.90,
        id: 'ow'
    },
    {
        nome: 'Devil May Cry 5',
        categoria: 'acao',
        capa: './images/principal-games-section/7622168-devil-may-cry-5-xbox-one-front-cover.jpg',
        descricao: 'Devil May Cry 5 é um jogo de ação hack and slash desenvolvido pela Capcom.',
        generos: 'Ação, Aventura, Hack and Slash',
        preco: 129.90,
        id: 'dmc5'
    }
];

jogos.forEach(function (jogo) {
    grids.innerHTML += `
        <div class="game-card" data-category="${jogo.categoria}">
            <div class="card-image-container">
                <img src="${jogo.capa}" alt="${jogo.nome}">
                <div class="card-overlay">
                    <p>${jogo.descricao}</p>
                </div>
            </div>

            <h3>${jogo.nome}</h3>
            <span class="game-category">${jogo.generos}</span>
            <span class="game-price">
                ${jogo.preco.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    })}
            </span>

            <button class="btn-add-to-cart" data-id="${jogo.id}">
                Adicionar ao Carrinho
            </button>
        </div>
    `;
});


grids.addEventListener('click', function (event) {


    if (event.target.classList.contains('btn-add-to-cart')) {

        const idJogo = event.target.dataset.id;

        const jogoSelecionado = jogos.find(function (jogo) {
            return jogo.id === idJogo;
        });

        const jaExiste = carrinho.some(function (jogo) {
            return jogo.id === idJogo;
        });

        if (jogoSelecionado && !jaExiste) {
            carrinho.push(jogoSelecionado);
            renderCarrinho();
        }
    }

});


carrinhoButton.addEventListener('click', function () {
    carrinhoPainel.classList.toggle('hidden');
});


function renderCarrinho() {

    carrinhoList.innerHTML = '';

    const total = carrinho.reduce(function (acumulador, jogo) {
        return acumulador + jogo.preco;
    }, 0);

    totalCarrinho.textContent = total.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });

    contadorCarrinho.textContent = carrinho.length;

    carrinho.forEach(function (jogo) {

        const item = document.createElement('li');

        item.innerHTML = `
            <img src="${jogo.capa}" alt="${jogo.nome}">
            <span>${jogo.nome}</span>
            <span>
                ${jogo.preco.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        })}
            </span>

            <button class="remover-jogo" data-id="${jogo.id}">
                Remover
            </button>
        `;



        carrinhoList.appendChild(item);
    });
}

carrinhoList.addEventListener('click', function (event) {

    const botao = event.target.closest('.remover-jogo');

    if (!botao) return;

    const idJogo = botao.dataset.id;

    removerDoCarrinho(idJogo);

});

function removerDoCarrinho(idJogo) {

    carrinho = carrinho.filter(function (jogo) {
        return jogo.id !== idJogo;
    });

    renderCarrinho();

}

function limparCarrinho() {
    carrinho = [];
    renderCarrinho();
}

limparCarrinhoButton.addEventListener('click', function () {
    limparCarrinho();
});








botaoExplorar.addEventListener('click', function (event) {
    event.preventDefault();

    document.getElementById('games').scrollIntoView({
        behavior: 'smooth'
    });
});


botaoFiltro.forEach(function (botao) {
    botao.addEventListener('click', function () {
        botaoFiltro.forEach(function (b) {
            b.classList.remove('active');
        });

        botao.classList.add('active');

        categoryActive = botao.dataset.filter;
        aplicarFiltro();
    });
});


function aplicarFiltro() {
    let visiveis = 0;

    const gameCards = document.querySelectorAll('#games .game-card');

    gameCards.forEach(function (card) {
        const nome = card.querySelector('h3').textContent.toLowerCase();

        const categoriaBate =
            categoryActive === 'all' ||
            card.dataset.category === categoryActive;

        const nomeBate = nome.includes(searchText);

        if (nomeBate && categoriaBate) {
            card.classList.remove('hidden');
            visiveis++;
        } else {
            card.classList.add('hidden');
        }
    });

    if (visiveis === 0) {
        semResultado.classList.remove('hidden');
    } else {
        semResultado.classList.add('hidden');
    }
}


searchBar.addEventListener('input', function () {
    searchText = searchBar.value.toLowerCase();
    aplicarFiltro();
});
