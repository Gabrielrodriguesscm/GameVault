import { jogos } from './jogos.js';

// Estado dos favoritos
export let favoritos = [];

// Recuperar favoritos salvos
try {
    const favoritosSalvos = JSON.parse(
        localStorage.getItem('favoritos')
    );

    if (Array.isArray(favoritosSalvos)) {
        favoritos = favoritosSalvos;
    }
} catch (erro) {
    console.error('Erro ao carregar favoritos:', erro);
    favoritos = [];
}

// Configurações recebidas do script principal
let elementos = {};
let formatarPreco;
let atualizarJogos;

export function configurarFavoritos(config) {
    elementos = config.elementos;
    formatarPreco = config.formatarPreco;
    atualizarJogos = config.atualizarJogos;
}

// Alternar favorito
export function alternarFavorito(idJogo) {
    const jaFavoritado = favoritos.includes(idJogo);

    if (jaFavoritado) {
        favoritos = favoritos.filter(id => id !== idJogo);
    } else {
        favoritos.push(idJogo);
    }

    try {
    localStorage.setItem('favoritos', JSON.stringify(favoritos));
} catch (erro) {
    console.error('Erro ao salvar favoritos:', erro);
}
    atualizarJogos();
    renderFavoritos();
}

// Renderizar favoritos
export function renderFavoritos() {
    const {
        favoritesGrid,
        favoritesSection,
        emptyFavorites
    } = elementos;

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

        botaoFavorito.addEventListener('click', event => {
            event.stopPropagation();
            alternarFavorito(jogo.id);
        });

        favoritesGrid.appendChild(card);
    });
}