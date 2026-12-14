
const botaoExplorar = document.querySelector('.btn-primary');
const semResultado = document.querySelector('#no-results');
const searchBar = document.querySelector('.search-bar input');
const botaoFiltro = document.querySelectorAll('.filter-btn');
const carrinhoPainel = document.querySelector('#carrinho-painel');
const carrinhoButton = document.querySelector('#carrinho-btn');
const carrinhoList = document.querySelector('#carrinho-list');
const limparCarrinhoButton = document.querySelector('#limpar-carrinho');
const contadorCarrinho = document.querySelector('#contador-carrinho');
const totalCarrinho = document.querySelector('#total-carrinho');
const priceSelect = document.querySelector('#price-select');
const sortSelect = document.querySelector('#sort-select');

// Grades onde os jogos serão exibidos
const grades = {
    principal: document.querySelector('#game-grids'),
    recomendados: document.querySelector('#recommendations-grid'),
    momento: document.querySelector('#trending-grid')
};

let carrinho = [];

try {
    const dadosSalvos = JSON.parse(localStorage.getItem('carrinho'));

    if (Array.isArray(dadosSalvos)) {
        carrinho = dadosSalvos;
    }

} catch (erro) {
    console.log('Erro ao recuperar carrinho:', erro);
    carrinho = [];
}

let categoryActive = 'all';
let searchText = '';
let priceLimit = Infinity;




// Cadastro de todos os jogos
const jogos = [
    {
        id: 'p5r',
        nome: 'Persona 5 Royal',
        categoria: 'rpg',
        secao: 'principal',
        capa: './images/principal-games-section/persona-5-royal-cover-art.webp',
        descricao: 'Um RPG aclamado pela crítica, conhecido por sua narrativa envolvente e estilo artístico único.',
        generos: 'JRPG/RPG',
        preco: 249.90
    },
    {
        id: 'ow',
        nome: 'Overwatch',
        categoria: 'fps',
        secao: 'principal',
        capa: './images/principal-games-section/overwatchcoverart.png',
        descricao: 'Jogo de tiro multiplayer com heróis e habilidades únicas.',
        generos: 'FPS/Hero Shooter',
        preco: 0
    },
    {
        id: 'dmc5',
        nome: 'Devil May Cry 5',
        categoria: 'acao',
        secao: 'principal',
        capa: './images/principal-games-section/7622168-devil-may-cry-5-xbox-one-front-cover.jpg',
        descricao: 'Um jogo de ação hack and slash desenvolvido pela Capcom.',
        generos: 'Ação/Aventura',
        preco: 129.90
    },

    // Jogos que você pode gostar
    {
        id: 'pokemon-y',
        nome: 'Pokémon Y',
        categoria: 'rpg',
        secao: 'recomendados',
        capa: './images/games-you-may-like-section/4023-Pokemon-Y-Nintendo-3DS-capa-1.jpg',
        descricao: 'Uma aventura Pokémon pela região de Kalos.',
        generos: 'RPG/Aventura',
        preco: 149.90
    },
    {
        id: 'elden-ring',
        nome: 'Elden Ring',
        categoria: 'rpg',
        secao: 'recomendados',
        capa: './images/games-you-may-like-section/Elden_Ring_capa.jpg',
        descricao: 'Explore um vasto mundo de fantasia e enfrente desafios.',
        generos: 'RPG/Ação',
        preco: 199.90
    },
    {
        id: 'bloodborne',
        nome: 'Bloodborne',
        categoria: 'rpg',
        secao: 'recomendados',
        capa: './images/games-you-may-like-section/Bloodborne_capa.png',
        descricao: 'Uma aventura sombria em uma cidade repleta de mistérios.',
        generos: 'RPG/Ação',
        preco: 99.90
    },
    {
        id: 'mgsv',
        nome: 'Metal Gear Solid V',
        categoria: 'acao',
        secao: 'recomendados',
        capa: './images/games-you-may-like-section/MGS5_TPP.jpg',
        descricao: 'Um jogo de ação e espionagem com liberdade estratégica.',
        generos: 'Ação/Stealth',
        preco: 79.90
    },
    {
        id: 'castlevania',
        nome: 'Castlevania: Symphony of the Night',
        categoria: 'acao',
        secao: 'recomendados',
        capa: './images/games-you-may-like-section/Castlevania_ Symphony of the Night PAL Boxart (Ayami Kojima).jfif',
        descricao: 'Um clássico de exploração, ação e aventura.',
        generos: 'Ação/Metroidvania',
        preco: 49.90
    },

    // Jogos do momento
    {
        id: 'gta6',
        nome: 'GTA VI',
        categoria: 'acao',
        secao: 'momento',
        capa: './images/games-of-the-moment/GTA_VI_cover-art.jfif',
        descricao: 'Uma aventura de ação em mundo aberto.',
        generos: 'Ação/Mundo aberto',
        preco: 299.90
    },
    {
        id: 'forza6',
        nome: 'Forza Horizon 6',
        categoria: 'corrida',
        secao: 'momento',
        capa: './images/games-of-the-moment/forza-6-cover-art.png',
        descricao: 'Uma experiência de corrida em mundo aberto.',
        generos: 'Corrida',
        preco: 249.90
    },
    {
        id: 'phantom-blade',
        nome: 'Phantom Blade Zero',
        categoria: 'acao',
        secao: 'momento',
        capa: './images/games-of-the-moment/phantom-blade-zero-cover-art.jpg',
        descricao: 'Uma aventura de ação com combates intensos.',
        generos: 'Ação',
        preco: 199.90
    },
    {
        id: 'resident-evil',
        nome: 'Resident Evil Requiem',
        categoria: 'terror',
        secao: 'momento',
        capa: './images/games-of-the-moment/resident-evil-requiem-cover-art.jpg',
        descricao: 'Uma experiência de terror e sobrevivência.',
        generos: 'Terror/Survival Horror',
        preco: 249.90
    },
    {
        id: 'zelda',
        nome: 'The Legend of Zelda',
        categoria: 'aventura',
        secao: 'momento',
        capa: './images/games-of-the-moment/zelda-cover-art.jpg',
        descricao: 'Uma aventura de exploração em um mundo de fantasia.',
        generos: 'Aventura/RPG',
        preco: 199.90
    }
];

// Cópia do catálogo original
let jogosOrdenados = [...jogos];

// Ordenação dos jogos
sortSelect.addEventListener('change', function () {
    const ordem = sortSelect.value;

    // Restaurar a ordem original
    jogosOrdenados = [...jogos];

    if (ordem === 'price-asc') {
        // Menor preço para maior
        jogosOrdenados.sort((a, b) => a.preco - b.preco);

    } else if (ordem === 'price-desc') {
        // Maior preço para menor
        jogosOrdenados.sort((a, b) => b.preco - a.preco);

    } else if (ordem === 'name') {
        // Ordem alfabética
        jogosOrdenados.sort((a, b) =>
            a.nome.localeCompare(b.nome)
        );
    }

    renderJogos();
});

// Formatação de preços
function formatarPreco(preco) {
    if (preco === 0) {
        return 'Grátis';
    }

    return preco.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

// Criar os cards automaticamente
function renderJogos() {


    Object.values(grades).forEach(function (grade) {
        grade.innerHTML = '';
    });

    jogosOrdenados.forEach(function (jogo) {
        const card = document.createElement('div');

        card.classList.add('game-card');
        card.dataset.id = jogo.id;
        card.dataset.category = jogo.categoria;

        card.innerHTML = `
            <div class="card-image-container">
                <img src="${jogo.capa}" alt="${jogo.nome}">
                <div class="card-overlay">
                    <p>${jogo.descricao}</p>
                </div>
            </div>

            <h3>${jogo.nome}</h3>
            <span class="game-category">${jogo.generos}</span>
            <span class="game-price">${formatarPreco(jogo.preco)}</span>

            <button class="btn-add-to-cart" data-id="${jogo.id}">
                Adicionar ao Carrinho
            </button>
        `;

        grades[jogo.secao].appendChild(card);
    });

    aplicarFiltro();
}

// Adicionar jogos ao carrinho
document.querySelector('main').addEventListener('click', function (event) {
    const botao = event.target.closest('.btn-add-to-cart');

    if (!botao) return;

    const idJogo = botao.dataset.id;

    const jogoSelecionado = jogos.find(function (jogo) {
        return jogo.id === idJogo;
    });

    const jogoExiste = carrinho.find(function (jogo) {
        return jogo.id === idJogo;
    });

    if (jogoSelecionado) {
        if (jogoExiste) {
            jogoExiste.quantidade++;
        } else {
            carrinho.push({
                ...jogoSelecionado,
                quantidade: 1
            });
        }

        renderCarrinho();
    }
});

// Abrir e fechar carrinho
carrinhoButton.addEventListener('click', function () {
    carrinhoPainel.classList.toggle('hidden');
});

// Renderizar carrinho

function renderCarrinho() {
    localStorage.setItem('carrinho', JSON.stringify(carrinho));

    carrinhoList.innerHTML = '';

    // Calcular o total considerando as quantidades
    const total = carrinho.reduce(function (acumulador, jogo) {
        return acumulador + (jogo.preco * jogo.quantidade);
    }, 0);

    // Somar todas as unidades do carrinho
    const quantidadeTotal = carrinho.reduce(function (acumulador, jogo) {
        return acumulador + jogo.quantidade;
    }, 0);

    totalCarrinho.textContent = formatarPreco(total);
    contadorCarrinho.textContent = quantidadeTotal;

    if (carrinho.length === 0) {
        carrinhoList.innerHTML = '<li>Seu carrinho está vazio.</li>';
        return;
    }

    carrinho.forEach(function (jogo) {
        const item = document.createElement('li');

        const subtotal = jogo.preco * jogo.quantidade;

        item.innerHTML = `
            <img src="${jogo.capa}" alt="${jogo.nome}">

            <span>${jogo.nome}</span>

            <div class="quantidade-controle">
                <button class="alterar-quantidade"
                    data-id="${jogo.id}"
                    data-acao="diminuir">−</button>

                <span>${jogo.quantidade}</span>

                <button class="alterar-quantidade"
                    data-id="${jogo.id}"
                    data-acao="aumentar">+</button>
            </div>

            <span>${formatarPreco(subtotal)}</span>

            <button class="remover-jogo" data-id="${jogo.id}">
                Remover
            </button>
        `;

        carrinhoList.appendChild(item);
    });
}


carrinhoList.addEventListener('click', function (event) {
    const botao = event.target.closest('.alterar-quantidade');

    if (!botao) return;

    const idJogo = botao.dataset.id;
    const acao = botao.dataset.acao;

    const jogo = carrinho.find(function (item) {
        return item.id === idJogo;
    });

    if (!jogo) return;

    if (acao === 'aumentar') {
        jogo.quantidade++;
    } else if (acao === 'diminuir') {
        jogo.quantidade--;

        if (jogo.quantidade <= 0) {
            carrinho = carrinho.filter(function (item) {
                return item.id !== idJogo;
            });
        }
    }

    renderCarrinho();
});


// Remover jogos do carrinho
carrinhoList.addEventListener('click', function (event) {
    const botao = event.target.closest('.remover-jogo');

    if (!botao) return;

    removerDoCarrinho(botao.dataset.id);
});

function removerDoCarrinho(idJogo) {
    carrinho = carrinho.filter(function (jogo) {
        return jogo.id !== idJogo;
    });

    renderCarrinho();
}

// Esvaziar carrinho
function limparCarrinho() {
    carrinho = [];
    renderCarrinho();
}

limparCarrinhoButton.addEventListener('click', limparCarrinho);

// Botão explorar
botaoExplorar.addEventListener('click', function (event) {
    event.preventDefault();

    document.querySelector('#games').scrollIntoView({
        behavior: 'smooth'
    });
});

// Filtros de categoria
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

// Filtro de preço
priceSelect.addEventListener('change', function () {
    priceLimit = priceSelect.value === 'all'
        ? Infinity
        : Number(priceSelect.value);

    aplicarFiltro();
});

// Busca
searchBar.addEventListener('input', function () {
    searchText = searchBar.value.toLowerCase().trim();
    aplicarFiltro();
});

// Aplicar todos os filtros
function aplicarFiltro() {
    let visiveis = 0;

    const gameCards = document.querySelectorAll('.game-card');

    gameCards.forEach(function (card) {
        const nome = card.querySelector('h3').textContent.toLowerCase();

        const categoriaBate =
            categoryActive === 'all' ||
            card.dataset.category === categoryActive;

        const nomeBate = nome.includes(searchText);

        const jogo = jogos.find(function (jogo) {
            return jogo.id === card.dataset.id;
        });

        const precoBate = jogo && jogo.preco <= priceLimit;

        if (nomeBate && categoriaBate && precoBate) {
            card.classList.remove('hidden');
            visiveis++;
        } else {
            card.classList.add('hidden');
        }
    });

    // Esconder seções sem jogos visíveis
    document.querySelectorAll('.games-section').forEach(function (secao) {
        const cardsVisiveis = secao.querySelectorAll('.game-card:not(.hidden)');

        secao.classList.toggle('hidden', cardsVisiveis.length === 0);
    });

    semResultado.classList.toggle('hidden', visiveis !== 0);
}

// Inicialização
renderJogos();
renderCarrinho();
