const botaoExplorar = document.querySelector('.btn-primary');
const semResultado = document.querySelector('#no-results');
const searchBar = document.querySelector('.search-bar input')
const botaoFiltro = document.querySelectorAll('.filter-btn')
const grids = document.querySelector('#game-grids')
const carrinhoPainel = document.querySelector('#carrinho-painel')
const carrinhoButton = document.querySelector('#carrinho-btn')
const carrinhoList = document.querySelector('#carrinho-list')
const carrinho = []
let categoryActive = 'all'
let searchText = ''


const jogos = [
    {
        nome: 'Persona 5 Royal', categoria: 'rpg', capa: './images/principal-games-section/persona-5-royal-cover-art.webp', descricao: `Persona 5 Royal é um RPG aclamado pela crítica, conhecido por sua narrativa envolvente,
                                personagens cativantes e estilo artístico único. Explore o mundo dos Phantom Thieves e
                                descubra os segredos por trás do coração humano.`, generos: 'JRPG/RPG', preco: 249.90, id: 'p5r'
    },
    {
        nome: 'Overwatch', categoria: 'fps', capa: './images/principal-games-section/overwatchcoverart.png', descricao: `Overwatch é um jogo de tiro em primeira pessoa (FPS) multiplayer, desenvolvido pela
                                Blizzard Entertainment. Com uma variedade de heróis únicos, cada um com habilidades
                                distintas, Overwatch oferece uma experiência de jogo dinâmica e estratégica.`, generos: 'FPS/HeroShooter', preco: 159.90, id: 'ow'
    },
    {
        nome: 'Devil May Cry 5', categoria: 'acao', capa: './images/principal-games-section/7622168-devil-may-cry-5-xbox-one-front-cover.jpg', descricao: `Devil May Cry 5 é um jogo de ação hack and slash desenvolvido pela Capcom. Combinando
                                elementos de narrativa envolvente e combate frenético, o jogo oferece uma experiência
                                única para os fãs da série.`, generos: 'Ação, Aventura, Hack and Slash', preco: 129.90, id: 'dmc5'
    }

]

jogos.forEach(function (jogo) {
    grids.innerHTML += `<div class="game-card" data-category="${jogo.categoria}">
                    <div class="card-image-container">
                        <img src="${jogo.capa}" alt="${jogo.nome}">
                        <div class="card-overlay">
                            <p>${jogo.descricao}</p>
                        </div>
                    </div>
                    <h3>${jogo.nome}</h3>
                    <span class="game-category">${jogo.generos}</span>
                    <span class="game-price"> ${jogo.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                    <button class="btn-add-to-cart" data-id="${jogo.id}">Adicionar ao Carrinho</button>
                </div>`
})

const botaoCarrinho = document.querySelectorAll('.game-card button')

botaoCarrinho.forEach(function (botao) {
    botao.addEventListener('click', function (event) {
        const idJogo = botao.dataset.id

        jogos.forEach(function (jogo) {
            if (jogo.id === idJogo) {
                carrinho.push(jogo)
            }

        })
        renderCarrinho()
    })
}
)

carrinhoButton.addEventListener('click', function () {
    carrinhoPainel.classList.toggle('hidden')   
}
)

function renderCarrinho() {
    
    carrinhoList.innerHTML = ''

    
    carrinho.forEach(function (jogo) {
        carrinhoList.innerHTML += `<li>
            <img src="${jogo.capa}" alt="${jogo.nome}">
            <span>${jogo.nome}</span>
            <span>${jogo.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
        </li>`
    })
}
    

const gameCards = document.querySelectorAll('#games .game-card')

botaoExplorar.addEventListener('click', function (event) {
    event.preventDefault();

    const secaoGames = document.getElementById('games');

    secaoGames.scrollIntoView({ behavior: 'smooth' });
});


botaoFiltro.forEach(function (botao) {
    botao.addEventListener('click', function (event) {

        botaoFiltro.forEach(function (b) {
            b.classList.remove('active')
        })

        botao.classList.add('active')

        categoryActive = botao.dataset.filter
        aplicarFiltro()


    })
})


function aplicarFiltro() {
    let visiveis = 0

    gameCards.forEach(function (card) {
        const nome = card.querySelector('h3').textContent.toLowerCase()

        const categoriaBate = categoryActive === 'all' || card.dataset.category === categoryActive

        const nomeBate = nome.includes(searchText)


        if (nomeBate && categoriaBate) {
            card.classList.remove('hidden')
            visiveis = visiveis + 1
        }
        else {
            card.classList.add('hidden')
        }
    })

    if (visiveis === 0) {
        semResultado.classList.remove('hidden')
    }
    else {
        semResultado.classList.add('hidden')
    }
}

searchBar.addEventListener('input', function () {
    searchText = searchBar.value.toLowerCase()
    aplicarFiltro()
})







