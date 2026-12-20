
let grades = {};
let obterJogos = () => [];
let obterFavoritos = () => [];
let alternarFavorito;
let formatarPreco;
let aplicarFiltro;


// ==========================================
// CONFIGURAÇÃO DO MÓDULO
// ==========================================

export function configurarRenderizacao(config) {
    grades = config.grades;
    obterJogos = config.obterJogos;
    obterFavoritos = config.obterFavoritos;
    alternarFavorito = config.alternarFavorito;
    formatarPreco = config.formatarPreco;
    aplicarFiltro = config.aplicarFiltro;
}


// ==========================================
// RENDERIZAR CARDS DOS JOGOS
// ==========================================

export function renderJogos() {

    // Limpar as grades antes de renderizar
    Object.values(grades).forEach(function (grade) {
        grade.innerHTML = '';
    });

    // Recuperar listas uma única vez
    const listaJogos = obterJogos();
    const listaFavoritos = obterFavoritos();

    // Criar os cards
    listaJogos.forEach(function (jogo) {

        const card = document.createElement('div');

        // Configurações do card
        card.classList.add('game-card');
        card.dataset.id = jogo.id;
        card.dataset.category = jogo.categoria;

        // Verificar se o jogo está favoritado
        const estaFavoritado = listaFavoritos.includes(jogo.id);

        // Estrutura HTML do card
        card.innerHTML = `
            <div class="card-image-container">

                <img src="${jogo.capa}" alt="${jogo.nome}">

                <button
                    class="btn-favorito ${estaFavoritado ? 'ativo' : ''}"
                    data-id="${jogo.id}"
                    type="button"
                >
                    ${estaFavoritado ? '♥' : '♡'}
                </button>

                <div class="card-overlay">
                    <p>${jogo.descricao}</p>
                </div>

            </div>

            <h3>${jogo.nome}</h3>

            <span class="game-category">
                ${jogo.generos}
            </span>

            <span class="game-price">
                ${formatarPreco(jogo.preco)}
            </span>

            <button
                class="btn-add-to-cart"
                data-id="${jogo.id}"
            >
                Adicionar ao Carrinho
            </button>
        `;

        // Evento do botão de favoritos
        const botaoFavorito = card.querySelector('.btn-favorito');

        botaoFavorito.addEventListener('click', function (event) {
            event.stopPropagation();
            alternarFavorito(jogo.id);
        });

        // Adicionar card à grade correspondente
        grades[jogo.secao].appendChild(card);
    });

    // Aplicar filtros após renderizar
    aplicarFiltro();
}
