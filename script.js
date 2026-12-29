
// ==========================================
// IMPORTAÇÕES DOS MÓDULOS
// ==========================================

import { jogos } from './js/jogos.js';

import {
    carrinho,
    sincronizarCarrinhoComCatalogo,
    configurarCarrinho,
    adicionarAoCarrinho,
    removerDoCarrinho,
    alterarQuantidade,
    limparCarrinho as limparCarrinhoModulo,
    renderCarrinho as renderCarrinhoModulo
} from './js/carrinho.js';

import {
    favoritos,
    alternarFavorito,
    configurarFavoritos,
    renderFavoritos,
    atualizarCatalogoFavoritos,
} from './js/favoritos.js';

import {
    configurarBusca,
    iniciarBusca
} from './js/busca.js';

import {
    configurarFiltros,
    iniciarFiltros
} from './js/filtros.js';

import {
    configurarOrdenacao,
    iniciarOrdenacao,
    obterJogosOrdenados
} from './js/ordenacao.js';

import {
    configurarRenderizacao,
    renderJogos
} from './js/renderizacao.js';

import {
    configurarModal,
    abrirModal as abrirModalModulo,
    iniciarModal
} from './js/modal.js';

import { buscarJogosAPI } from './js/api.js';


// ==========================================
// SELETORES DOS ELEMENTOS HTML
// ==========================================

// Busca e filtros
const botaoExplorar = document.querySelector('.btn-primary');
const semResultado = document.querySelector('#no-results');
const searchBar = document.querySelector('.search-bar input');
const searchSuggestions = document.querySelector('#search-suggestions');
const clearSearchButton = document.querySelector('#clear-search');
const botaoFiltro = document.querySelectorAll('.filter-btn');
const priceSelect = document.querySelector('#price-select');
const sortSelect = document.querySelector('#sort-select');

// Carrinho
const carrinhoPainel = document.querySelector('#carrinho-painel');
const carrinhoButton = document.querySelector('#carrinho-btn');
const fecharCarrinhoButton = document.querySelector('#fechar-carrinho');
const carrinhoList = document.querySelector('#carrinho-list');
const limparCarrinhoButton = document.querySelector('#limpar-carrinho');
const contadorCarrinho = document.querySelector('#contador-carrinho');
const contadorCarrinhoPainel = document.querySelector('#contador-carrinho-painel');
const totalCarrinho = document.querySelector('#total-carrinho');
const finalizarCompraButton = document.querySelector('#finalizar-compra');

// Favoritos
const favoritesGrid = document.querySelector('#favorites-grid');
const emptyFavorites = document.querySelector('#empty-favorites');
const favoritesSection = document.querySelector('#favorites-section');

// Modal
const gameModal = document.querySelector('#game-modal');
const modalCapa = document.querySelector('#modal-capa');
const modalNome = document.querySelector('#modal-nome');
const modalDescricao = document.querySelector('#modal-descricao');
const modalCategoria = document.querySelector('#modal-categoria');
const modalGeneros = document.querySelector('#modal-generos');
const modalPreco = document.querySelector('#modal-preco');
const fecharModal = document.querySelector('#fechar-modal');
const modalAdicionar = document.querySelector('#modal-adicionar');
const modalGaleria = document.querySelector('#modal-galeria');
const modalTrailer = document.querySelector('#modal-trailer');
const setaAnterior = document.querySelector('#galeria-anterior');
const setaProxima = document.querySelector('#galeria-proxima');

// Elementos gerais
const main = document.querySelector('main');

// Grades de jogos
const grades = {
    principal: document.querySelector('#game-grids'),
    recomendados: document.querySelector('#recommendations-grid'),
    momento: document.querySelector('#trending-grid')
};


// ==========================================
// ESTADOS DOS FILTROS
// ==========================================

let categoryActive = 'all';
let searchText = '';
let priceLimit = Infinity;


// ==========================================
// FUNÇÕES AUXILIARES
// ==========================================

// Formatar preços
function formatarPreco(preco) {
    if (preco === 0) {
        return 'Grátis';
    }

    return preco.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

function combinarJogos(jogosBanco) {
    return jogosBanco.map(jogoBanco => {
        const jogoVisual = jogos.find(
            jogo => jogo.id === jogoBanco.id
        );

        if (!jogoVisual) {
            console.warn(`Dados visuais não encontrados: ${jogoBanco.id}`);
            return null;
        }

        return {
            ...jogoVisual,
            nome: jogoBanco.nome,
            preco: Number(jogoBanco.preco),
            categoria: jogoBanco.categoria
        };
    }).filter(Boolean);
}


// ==========================================
// CONFIGURAÇÃO DOS MÓDULOS
// ==========================================

// Carrinho
configurarCarrinho({
    elementos: {
        carrinhoList,
        totalCarrinho,
        contadorCarrinho,
        contadorCarrinhoPainel
    },
    formatarPreco
});


// Favoritos
configurarFavoritos({
    elementos: {
        favoritesGrid,
        favoritesSection,
        emptyFavorites
    },
    formatarPreco,
    atualizarJogos: renderJogos
});


// Busca
configurarBusca({
    elementos: {
        searchBar,
        clearSearchButton,
        searchSuggestions
    },
    jogos,
    abrirModal: abrirModalModulo,
    aplicarFiltro,
    atualizarTextoBusca: function (texto) {
        searchText = texto;
    }
});


// Filtros
configurarFiltros({
    elementos: {
        botaoFiltro,
        priceSelect
    },
    aplicarFiltro,
    atualizarCategoria: function (categoria) {
        categoryActive = categoria;
    },
    atualizarPreco: function (limite) {
        priceLimit = limite;
    }
});


// Ordenação
configurarOrdenacao({
    jogos,
    atualizarJogos: renderJogos
});


// Renderização
configurarRenderizacao({
    grades,
    obterJogos: obterJogosOrdenados,
    obterFavoritos: () => favoritos,
    alternarFavorito,
    formatarPreco,
    aplicarFiltro
});


// Modal
configurarModal({
    jogos,
    formatarPreco,
    adicionarAoCarrinho,
    elementos: {
        gameModal,
        modalCapa,
        modalNome,
        modalDescricao,
        modalCategoria,
        modalGeneros,
        modalPreco,
        modalGaleria,
        modalTrailer,
        setaAnterior,
        setaProxima,
        modalAdicionar,
        fecharModal
    }
});


// ==========================================
// EVENTOS DOS JOGOS
// ==========================================

main.addEventListener('click', function (event) {

    // Adicionar jogo ao carrinho
    const botaoAdicionar = event.target.closest('.btn-add-to-cart');

    if (botaoAdicionar) {
        const idJogo = botaoAdicionar.dataset.id;

        const jogoDoCatalogo = jogos.find(function (jogo) {
            return jogo.id === idJogo;
        });

        if (jogoDoCatalogo) {
            adicionarAoCarrinho(jogoDoCatalogo);
        }

        return;
    }

    // Abrir modal do jogo
    const card = event.target.closest('.game-card');

    if (card) {
        abrirModalModulo(card.dataset.id);
    }
});


// ==========================================
// EVENTOS DO CARRINHO
// ==========================================

// Abrir e fechar pelo botão
carrinhoButton.addEventListener('click', function (event) {
    event.preventDefault();
    event.stopPropagation();

    carrinhoPainel.classList.toggle('ativo');
    carrinhoButton.setAttribute('aria-expanded', String(carrinhoPainel.classList.contains('ativo')));
});

// Fechar pelo botão X
fecharCarrinhoButton.addEventListener('click', function (event) {
    event.stopPropagation();

    carrinhoPainel.classList.remove('ativo');
    carrinhoButton.setAttribute('aria-expanded', 'false');
});

// Impedir fechamento ao clicar dentro do painel
carrinhoPainel.addEventListener('click', function (event) {
    event.stopPropagation();
});

// Fechar ao clicar fora
document.addEventListener('click', function (event) {
    const clicouNoPainel = carrinhoPainel.contains(event.target);
    const clicouNoBotao = carrinhoButton.contains(event.target);

    if (!clicouNoPainel && !clicouNoBotao) {
        carrinhoPainel.classList.remove('ativo');
        carrinhoButton.setAttribute('aria-expanded', 'false');
    }
});

// Fechar com ESC
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        carrinhoPainel.classList.remove('ativo');
        carrinhoButton.setAttribute('aria-expanded', 'false');
    }
});

// Alterar quantidade e remover jogos
carrinhoList.addEventListener('click', function (event) {

    // Aumentar ou diminuir quantidade
    const botaoQuantidade = event.target.closest('.alterar-quantidade');

    if (botaoQuantidade) {
        const idJogo = botaoQuantidade.dataset.id;
        const acao = botaoQuantidade.dataset.acao;

        alterarQuantidade(idJogo, acao);
        return;
    }

    // Remover jogo
    const botaoRemover = event.target.closest('.remover-jogo');

    if (botaoRemover) {
        removerDoCarrinho(botaoRemover.dataset.id);
    }
});



// Esvaziar carrinho
limparCarrinhoButton.addEventListener('click', limparCarrinhoModulo);



finalizarCompraButton.addEventListener('click', () => {

    if (carrinho.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }

    window.location.href = './checkout.html';
});


// ==========================================
// EVENTO DO BOTÃO EXPLORAR
// ==========================================

botaoExplorar.addEventListener('click', function (event) {
    event.preventDefault();

    document.querySelector('#games').scrollIntoView({
        behavior: 'smooth'
    });
});


// ==========================================
// APLICAR FILTROS NOS JOGOS
// ==========================================

function normalizarTexto(texto) {
    return texto
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLocaleLowerCase('pt-BR');
}

const jogosPorId = new Map(
    jogos.map(jogo => [jogo.id, jogo])
);

function aplicarFiltro() {
    let visiveis = 0;
    
    const termoBusca = normalizarTexto(searchText);
    
    const gameCards = document.querySelectorAll('#games .game-card');

    



    gameCards.forEach(function (card) {

        const nome = normalizarTexto(card.querySelector('h3')?.textContent || '');
       

        const jogo = jogosPorId.get(card.dataset.id);

        const categoriaBate =
            categoryActive === 'all' ||
            card.dataset.category === categoryActive;

        const termoBusca = normalizarTexto(searchText);
        const nomeBate = !termoBusca || nome.includes(termoBusca) || normalizarTexto(jogo?.generos || '').includes(termoBusca);

        const precoBate = jogo && jogo.preco <= priceLimit;

        if (jogo && nomeBate && categoriaBate && precoBate) {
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


    // Exibir mensagem quando não houver resultados
    semResultado.classList.toggle('hidden', visiveis !== 0);
}


// ==========================================
// INICIALIZAÇÃO DO SITE
// ==========================================

async function inicializarGameVault() {
    try {
        // Busca os jogos no backend
        const jogosBanco = await buscarJogosAPI();

        // Combina os dados do banco com os dados visuais
        const jogosCombinados = combinarJogos(jogosBanco);

        // Atualiza o catálogo original sem perder sua referência
        jogos.splice(0, jogos.length, ...jogosCombinados);


        atualizarCatalogoFavoritos();
        sincronizarCarrinhoComCatalogo();

        // Atualiza o mapa utilizado pelos filtros
        jogosPorId.clear();

        jogos.forEach(jogo => {
            jogosPorId.set(jogo.id, jogo);
        });

        // Atualiza a ordenação com o catálogo carregado
        configurarOrdenacao({
            jogos,
            atualizarJogos: renderJogos
        });

        // Renderiza os jogos
        renderJogos();

        renderCarrinhoModulo();
        renderFavoritos();

        // Inicializa os eventos
        iniciarBusca();
        iniciarFiltros();
        iniciarOrdenacao(sortSelect);
        iniciarModal();

        console.log('GameVault inicializado com sucesso!');

    } catch (erro) {
        console.error('Erro ao inicializar o GameVault:', erro);
    }
}

inicializarGameVault();