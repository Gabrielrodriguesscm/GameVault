
const botaoExplorar = document.querySelector('.btn-primary');
const semResultado = document.querySelector('#no-results');
const searchBar = document.querySelector('.search-bar input');
const searchSuggestions = document.querySelector('#search-suggestions');
const clearSearchButton = document.querySelector('#clear-search');
let sugestaoSelecionada = -1;
const botaoFiltro = document.querySelectorAll('.filter-btn');
const carrinhoPainel = document.querySelector('#carrinho-painel');
const carrinhoButton = document.querySelector('#carrinho-btn');
const carrinhoList = document.querySelector('#carrinho-list');
const limparCarrinhoButton = document.querySelector('#limpar-carrinho');
const contadorCarrinho = document.querySelector('#contador-carrinho');
const totalCarrinho = document.querySelector('#total-carrinho');
const priceSelect = document.querySelector('#price-select');
const sortSelect = document.querySelector('#sort-select');
const gameModal = document.getElementById('game-modal');
const modalCapa = document.getElementById('modal-capa');
const modalNome = document.getElementById('modal-nome');
const modalDescricao = document.getElementById('modal-descricao');
const modalCategoria = document.getElementById('modal-categoria');
const modalGeneros = document.getElementById('modal-generos');
const modalPreco = document.getElementById('modal-preco');
const fecharModal = document.getElementById('fechar-modal');
const modalAdicionar = document.getElementById('modal-adicionar');
const modalGaleria = document.getElementById('modal-galeria');
const modalTrailer = document.getElementById('modal-trailer');
const contadorCarrinhoPainel = document.querySelector('#contador-carrinho-painel');
const favoritesGrid = document.querySelector('#favorites-grid');
const emptyFavorites = document.querySelector('#empty-favorites');
const favoritesSection = document.querySelector('#favorites-section');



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
let jogoSelecionado = null;


let favoritos = [];

try {
    const favoritosSalvos = localStorage.getItem('favoritos');

    if (favoritosSalvos) {
        favoritos = JSON.parse(favoritosSalvos);
    }
} catch (erro) {
    console.error('Erro ao carregar favoritos:', erro);
}




// Cadastro de todos os jogos

const jogos = [
    {
        id: 'p5r',
        nome: 'Persona 5 Royal',
        categoria: 'rpg',
        secao: 'principal',
        capa: './images/principal-games-section/persona-5-royal-cover-art.webp',
        imagens: [
            './images/games-screenshots/persona5/Persona-5-Royal-Screenshot-140.jpg',
            './images/games-screenshots/persona5/Persona-5-Royal-Screenshot-161.jpg',
            './images/games-screenshots/persona5/Persona-5-Royal-Screenshot-162.jpg',
            './images/games-screenshots/persona5/Persona-5-Royal-ss-107.jpg',
        ],
        trailer: 'SKpSpvFCZRw',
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
        imagens: [
            './images/games-screenshots/overwatch/owss1.jpg',
            './images/games-screenshots/overwatch/owss2.jpg',
            './images/games-screenshots/overwatch/owss3.jpg',
            './images/games-screenshots/overwatch/owss4.jpg'
        ],
        trailer: 'WJd4WJZ39gw',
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
        imagens: [
            './images/games-screenshots/devilmaycry5/dmc5ss1.jpg',
            './images/games-screenshots/devilmaycry5/dmc5ss2.jpg',
            './images/games-screenshots/devilmaycry5/dmc5ss3.jpg',
            './images/games-screenshots/devilmaycry5/dmc5ss4.jpg'
        ],
        trailer: 'lWobfbJrllI',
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
        imagens: [
            './images/games-screenshots/pokemony/pkyss1.png',
            './images/games-screenshots/pokemony/pkyss2.png',
            './images/games-screenshots/pokemony/pkyss3.png',
            './images/games-screenshots/pokemony/pkyss4.png'
        ],
        trailer: 'IfclgYT7h-A',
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
        imagens: [
            './images/games-screenshots/eldenring/edss1.jpg',
            './images/games-screenshots/eldenring/edss2.jpg',
            './images/games-screenshots/eldenring/edss3.jpg',
            './images/games-screenshots/eldenring/edss4.jpg'
        ],
        trailer: 'E3Huy2cdih0',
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
        imagens: [
            './images/games-screenshots/bloodborne/bbss1.jpg',
            './images/games-screenshots/bloodborne/bbss2.jpg',
            './images/games-screenshots/bloodborne/bbss3.jpg',
            './images/games-screenshots/bloodborne/bbss4.jpg'
        ],
        trailer: '3AR_IIYFCh0',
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
        imagens: [
            './images/games-screenshots/metalgearv/mgs5ss1.jpg',
            './images/games-screenshots/metalgearv/mgs5ss2.jpg',
            './images/games-screenshots/metalgearv/mgs5ss3.jpg',
            './images/games-screenshots/metalgearv/mgs5ss4.jpg'
        ],
        trailer: 'C19ap2M7DDE',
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
        imagens: [
            './images/games-screenshots/castlevania/castlevaniass1.jpg',
            './images/games-screenshots/castlevania/castlevaniass2.jpg',
            './images/games-screenshots/castlevania/castlevaniass3.jpg',
            './images/games-screenshots/castlevania/castlevaniass4.jpg'
        ],
        trailer: 'Rm2KKmud2MA',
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
        imagens: [
            './images/games-screenshots/gta6/gta6ss1.jpg',
            './images/games-screenshots/gta6/gta6ss2.jpg',
            './images/games-screenshots/gta6/gta6ss3.jpg',
            './images/games-screenshots/gta6/gta6ss4.jpg'
        ],
        trailer: '3JUboYgqIxc',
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
        imagens: [
            './images/games-screenshots/forza6/forza6ss1.jpg',
            './images/games-screenshots/forza6/forza6ss2.jpg',
            './images/games-screenshots/forza6/forza6ss3.jpg',
            './images/games-screenshots/forza6/forza6ss4.jpg'
        ],
        trailer: 'oYhaW-Vr4wg',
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
        imagens: [
            './images/games-screenshots/phantomblade/pbss1.webp',
            './images/games-screenshots/phantomblade/pbss2.webp',
            './images/games-screenshots/phantomblade/pbss3.webp',
            './images/games-screenshots/phantomblade/pbss4.webp'
        ],
        trailer: 'qgJBFa952mY',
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
        imagens: [
            './images/games-screenshots/re9/re9ss1.jpg',
            './images/games-screenshots/re9/re9ss2.jpg',
            './images/games-screenshots/re9/re9ss3.jpg',
            './images/games-screenshots/re9/re9ss4.jpg'
        ],
        trailer: 'w75_Wh9Aq_c',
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
        imagens: [
            './images/games-screenshots/zeldaremake/zeldaress1.webp',
            './images/games-screenshots/zeldaremake/zeldaress2.webp',
            './images/games-screenshots/zeldaremake/zeldaress3.webp',
            './images/games-screenshots/zeldaremake/zeldaress4.webp'
        ],
        trailer: '8v8eDMh1o3g',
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

function trocarImagem(src) {
    modalCapa.classList.remove('animar-imagem');

    modalCapa.src = src;

    // Reiniciar a animação
    void modalCapa.offsetWidth;

    modalCapa.classList.add('animar-imagem');

}

function selecionarMidia(miniatura) {
    if (!miniatura) return;

    // Atualizar miniatura selecionada
    document.querySelectorAll('.modal-thumbnail').forEach(item => {
        item.classList.remove('active');
    });

    miniatura.classList.add('active');

    // Se for trailer
    if (miniatura.dataset.tipo === 'trailer') {
        modalCapa.classList.add('hidden');
        modalTrailer.classList.remove('hidden');

        modalTrailer.src =
            `https://www.youtube.com/embed/${jogoSelecionado.trailer}?autoplay=1`;

    } else {
        // Se for screenshot
        modalTrailer.src = '';
        modalTrailer.classList.add('hidden');

        modalCapa.classList.remove('hidden');

        trocarImagem(miniatura.src);
    }
}


function abrirModal(idJogo) {
    const jogo = jogos.find(jogo => jogo.id === idJogo);

    if (!jogo) return;

    jogoSelecionado = jogo;

    // Limpar galeria anterior
    modalGaleria.innerHTML = '';

    // Preparar imagens
    const imagens = jogo.imagens || [];

    // Exibir imagem principal
    modalCapa.src = imagens[0] || jogo.capa;
    modalCapa.alt = jogo.nome;
    modalCapa.classList.remove('hidden');

    // Esconder trailer inicialmente
    modalTrailer.classList.add('hidden');
    modalTrailer.src = '';

    // Mostrar ou esconder galeria
    modalGaleria.classList.toggle(
        'hidden',
        imagens.length === 0 && !jogo.trailer
    );

    // Criar miniatura do trailer primeiro

    if (jogo.trailer) {
        const trailerContainer = document.createElement('div');
        trailerContainer.classList.add('trailer-thumbnail');

        const trailerThumbnail = document.createElement('img');

        trailerThumbnail.src =
            `https://img.youtube.com/vi/${jogo.trailer}/hqdefault.jpg`;

        trailerThumbnail.alt = `Trailer de ${jogo.nome}`;
        trailerThumbnail.title = 'Assistir trailer';
        trailerThumbnail.classList.add('modal-thumbnail');
        trailerThumbnail.dataset.tipo = 'trailer';


        const playIcon = document.createElement('span');
        playIcon.classList.add('trailer-play-icon');
        playIcon.textContent = '▶';

        trailerContainer.appendChild(trailerThumbnail);
        trailerContainer.appendChild(playIcon);

        modalGaleria.appendChild(trailerContainer);
    }


    // Criar miniaturas das screenshots
    imagens.forEach(function (imagem, index) {
        const screenshot = document.createElement('img');

        screenshot.src = imagem;
        screenshot.alt = `Screenshot de ${jogo.nome}`;
        screenshot.classList.add('modal-thumbnail');
        screenshot.dataset.tipo = 'imagem';



        modalGaleria.appendChild(screenshot);
    });





    // Informações do jogo
    modalNome.textContent = jogo.nome;
    modalDescricao.textContent = jogo.descricao;

    const categorias = {
        rpg: 'RPG',
        fps: 'Tiro em primeira pessoa',
        acao: 'Ação',
        corrida: 'Corrida',
        terror: 'Terror',
        aventura: 'Aventura'
    };

    modalCategoria.textContent =
        categorias[jogo.categoria] || jogo.categoria;

    modalGeneros.textContent = jogo.generos;
    modalPreco.textContent = formatarPreco(jogo.preco);

    gameModal.classList.remove('hidden');
}

function trocarImagem(src) {
    modalCapa.classList.remove('animar-imagem');

    modalCapa.src = src;

    // Reiniciar a animação
    void modalCapa.offsetWidth;

    modalCapa.classList.add('animar-imagem');

}

function selecionarMidia(miniatura) {
    if (!miniatura) return;

    // Atualizar miniatura selecionada
    document.querySelectorAll('.modal-thumbnail').forEach(item => {
        item.classList.remove('active');
    });

    miniatura.classList.add('active');

    // Se for trailer
    if (miniatura.dataset.tipo === 'trailer') {
        modalCapa.classList.add('hidden');
        modalTrailer.classList.remove('hidden');

        modalTrailer.src =
            `https://www.youtube.com/embed/${jogoSelecionado.trailer}?autoplay=1`;

    } else {
        // Se for screenshot
        modalTrailer.src = '';
        modalTrailer.classList.add('hidden');

        modalCapa.classList.remove('hidden');

        trocarImagem(miniatura.src);
    }
}





modalGaleria.addEventListener('click', function (event) {
    const miniatura = event.target.closest('.modal-thumbnail');

    if (!miniatura) return;

    selecionarMidia(miniatura);
});

const setaAnterior = document.getElementById('galeria-anterior');
const setaProxima = document.getElementById('galeria-proxima');

function navegarGaleria(direcao) {
    const miniaturas = [
        ...modalGaleria.querySelectorAll('.modal-thumbnail')
    ];

    if (miniaturas.length === 0) return;

    const indiceAtual = miniaturas.findIndex(item =>
        item.classList.contains('active')
    );

    const proximoIndice =
        (indiceAtual + direcao + miniaturas.length) % miniaturas.length;

    selecionarMidia(miniaturas[proximoIndice]);
}

setaAnterior.addEventListener('click', () => {
    navegarGaleria(-1);
});

setaProxima.addEventListener('click', () => {
    navegarGaleria(1);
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

                <button class="btn-favorito ${favoritos.includes(jogo.id) ? 'ativo' : ''}"
                data-id="${jogo.id}" type="button">
                ${favoritos.includes(jogo.id) ? '♥' : '♡'}
                </button>
            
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

        const botaoFavorito = card.querySelector('.btn-favorito');

        botaoFavorito.addEventListener('click', function (event) {
            event.stopPropagation();
            alternarFavorito(jogo.id);
        });
        grades[jogo.secao].appendChild(card);
    });

    

    aplicarFiltro();
}

function alternarFavorito(idJogo) {
    const jaFavoritado = favoritos.includes(idJogo);

    if (jaFavoritado) {
        favoritos = favoritos.filter(id => id !== idJogo);
    } else {
        favoritos.push(idJogo);
    }

    localStorage.setItem('favoritos', JSON.stringify(favoritos));

    renderJogos();
    renderFavoritos();
}

function renderFavoritos() {
    favoritesGrid.innerHTML = '';
    favoritesSection.classList.remove('hidden');

    const jogosFavoritados = jogos.filter(jogo =>
        favoritos.includes(jogo.id)
    );

    emptyFavorites.classList.toggle(
        'hidden',
        jogosFavoritados.length > 0
    );

    jogosFavoritados.forEach(jogo => {
        const card = document.createElement('div');

        card.classList.add('game-card');
        card.dataset.id = jogo.id;

        card.innerHTML = `
            <div class="card-image-container">
                <img src="${jogo.capa}" alt="${jogo.nome}">

                <button class="btn-favorito ativo" type="button">
                    ♥
                </button>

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

        const botaoFavorito = card.querySelector('.btn-favorito');

        botaoFavorito.addEventListener('click', function (event) {
            event.stopPropagation();
            alternarFavorito(jogo.id);
        });

        favoritesGrid.appendChild(card);
    });
}

// Adicionar jogos ao carrinho
// Cliques nos cards e nos botões do carrinho
document.querySelector('main').addEventListener('click', function (event) {

    // Verificar se clicou no botão de adicionar ao carrinho
    const botao = event.target.closest('.btn-add-to-cart');

    if (botao) {
        const idJogo = botao.dataset.id;

        const jogoDoCatalogo = jogos.find(function (jogo) {
            return jogo.id === idJogo;
        });

        const jogoExiste = carrinho.find(function (jogo) {
            return jogo.id === idJogo;
        });

        if (jogoDoCatalogo) {
            if (jogoExiste) {
                jogoExiste.quantidade++;
            } else {
                carrinho.push({
                    ...jogoDoCatalogo,
                    quantidade: 1
                });
            }

            renderCarrinho();
        }

        return;
    }

    // Verificar se clicou em um card
    const card = event.target.closest('.game-card');

    if (card) {
        abrirModal(card.dataset.id);
    }
});

// Adicionar jogo ao carrinho pelo modal
modalAdicionar.addEventListener('click', function () {

    if (!jogoSelecionado) return;

    const jogoExiste = carrinho.find(function (jogo) {
        return jogo.id === jogoSelecionado.id;
    });

    if (jogoExiste) {
        jogoExiste.quantidade++;
    } else {
        carrinho.push({
            ...jogoSelecionado,
            quantidade: 1
        });
    }

    renderCarrinho();

    gameModal.classList.add('hidden');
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
    contadorCarrinhoPainel.textContent = quantidadeTotal;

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

// Fechar modal pelo botão X
fecharModal.addEventListener('click', function () {
    gameModal.classList.add('hidden');
});

// Fechar modal ao clicar no fundo
gameModal.addEventListener('click', function (event) {
    if (event.target === gameModal) {
        gameModal.classList.add('hidden');
    }
});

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

// Busca inteligente
// Busca inteligente
searchBar.addEventListener('input', function () {
    searchText = searchBar.value.toLowerCase().trim();

    clearSearchButton.classList.toggle(
        'hidden',
        searchBar.value.length === 0
    );

    aplicarFiltro();
    mostrarSugestoes();
});

// Mostrar sugestões enquanto digita
function mostrarSugestoes() {
    searchSuggestions.innerHTML = '';

    if (searchText === '') {
        searchSuggestions.classList.add('hidden');
        return;
    }

    const resultados = jogos.filter(function (jogo) {
        const nome = jogo.nome.toLowerCase();
        const generos = jogo.generos.toLowerCase();

        return nome.includes(searchText) ||
            generos.includes(searchText);
    });

    const sugestoes = resultados.slice(0, 5);
    sugestaoSelecionada = -1;

    if (sugestoes.length === 0) {
        searchSuggestions.classList.add('hidden');
        return;
    }

    sugestoes.forEach(function (jogo) {
        const item = document.createElement('div');

        item.classList.add('suggestion-item');

        item.innerHTML = `
            <img src="${jogo.capa}" alt="${jogo.nome}">

            <div class="suggestion-info">
                <h4>${jogo.nome}</h4>
                <span>${jogo.generos}</span>
            </div>
        `;

        item.addEventListener('click', function () {
            searchBar.value = jogo.nome;
            searchText = jogo.nome.toLowerCase();

            aplicarFiltro();
            searchSuggestions.classList.add('hidden');

            abrirModal(jogo.id);
        });

        searchSuggestions.appendChild(item);
    });

    searchSuggestions.classList.remove('hidden');
}
// Limpar pesquisa
clearSearchButton.addEventListener('click', function () {
    searchBar.value = '';
    searchText = '';
    sugestaoSelecionada = -1;

    searchSuggestions.innerHTML = '';
    searchSuggestions.classList.add('hidden');
    clearSearchButton.classList.add('hidden');

    aplicarFiltro();

    searchBar.focus();
});

// Navegação pelas sugestões com o teclado
searchBar.addEventListener('keydown', function (event) {
    const sugestoes = searchSuggestions.querySelectorAll('.suggestion-item');

    if (sugestoes.length === 0) {
        return;
    }

    if (event.key === 'ArrowDown') {
        event.preventDefault();

        sugestaoSelecionada++;

        if (sugestaoSelecionada >= sugestoes.length) {
            sugestaoSelecionada = 0;
        }
    }

    else if (event.key === 'ArrowUp') {
        event.preventDefault();

        sugestaoSelecionada--;

        if (sugestaoSelecionada < 0) {
            sugestaoSelecionada = sugestoes.length - 1;
        }
    }

    else if (event.key === 'Enter' && sugestaoSelecionada >= 0) {
        event.preventDefault();
        sugestoes[sugestaoSelecionada].click();
        return;
    }

    // Atualiza o destaque visual
    sugestoes.forEach(function (item, index) {
        item.classList.toggle(
            'selecionada',
            index === sugestaoSelecionada
        );
    });
});

// Fechar sugestões ao clicar fora da busca
document.addEventListener('click', function (event) {
    if (!event.target.closest('.search-bar')) {
        searchSuggestions.classList.add('hidden');
    }
});

// Fechar sugestões com ESC
searchBar.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        searchSuggestions.classList.add('hidden');
    }
});

// Aplicar todos os filtros
function aplicarFiltro() {
    let visiveis = 0;

    const gameCards = document.querySelectorAll('#games .game-card');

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
    document.querySelectorAll('#games .games-section').forEach(function (secao) {
        const cardsVisiveis = secao.querySelectorAll('.game-card:not(.hidden)');

        secao.classList.toggle('hidden', cardsVisiveis.length === 0);
    });

    semResultado.classList.toggle('hidden', visiveis !== 0);
}

// Inicialização
renderJogos();
renderCarrinho();
renderFavoritos();
