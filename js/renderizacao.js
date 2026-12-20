let grades = {};
let obterJogos = () => [];
let obterFavoritos = () => [];
let alternarFavorito;
let formatarPreco;
let aplicarFiltro;

export function configurarRenderizacao(config) {
    grades = config.grades;
    obterJogos = config.obterJogos;
    obterFavoritos = config.obterFavoritos;
    alternarFavorito = config.alternarFavorito;
    formatarPreco = config.formatarPreco;
    aplicarFiltro = config.aplicarFiltro;
}

function criarCard(jogo, estaFavoritado) {
    const card = document.createElement('div');
    card.className = 'game-card';
    card.dataset.id = jogo.id;
    card.dataset.category = jogo.categoria;
    const media = document.createElement('div');
    media.className = 'card-image-container';
    const imagem = document.createElement('img');
    imagem.src = jogo.capa;
    imagem.alt = `Capa de ${jogo.nome}`;
    const favorito = document.createElement('button');
    favorito.type = 'button';
    favorito.className = `btn-favorito${estaFavoritado ? ' ativo' : ''}`;
    favorito.dataset.id = jogo.id;
    favorito.setAttribute('aria-label', estaFavoritado ? `Remover ${jogo.nome} dos favoritos` : `Adicionar ${jogo.nome} aos favoritos`);
    favorito.setAttribute('aria-pressed', String(estaFavoritado));
    favorito.textContent = estaFavoritado ? '♥' : '♡';
    favorito.addEventListener('click', event => {
        event.stopPropagation();
        alternarFavorito(jogo.id);
    });
    const overlay = document.createElement('div');
    overlay.className = 'card-overlay';
    const descricao = document.createElement('p');
    descricao.textContent = jogo.descricao;
    overlay.append(descricao);
    media.append(imagem, favorito, overlay);
    const nome = document.createElement('h3');
    nome.textContent = jogo.nome;
    const generos = document.createElement('span');
    generos.className = 'game-category';
    generos.textContent = jogo.generos;
    const preco = document.createElement('span');
    preco.className = 'game-price';
    preco.textContent = formatarPreco(jogo.preco);
    const adicionar = document.createElement('button');
    adicionar.type = 'button';
    adicionar.className = 'btn-add-to-cart';
    adicionar.dataset.id = jogo.id;
    adicionar.textContent = 'Adicionar ao Carrinho';
    card.append(media, nome, generos, preco, adicionar);
    return card;
}

export function renderJogos() {
    Object.values(grades).forEach(grade => grade?.replaceChildren());
    const listaFavoritos = obterFavoritos();
    obterJogos().forEach(jogo => {
        const grade = grades[jogo.secao];
        if (!grade) {
            console.warn(`Seção inválida para o jogo ${jogo.id}: ${jogo.secao}`);
            return;
        }
        grade.append(criarCard(jogo, listaFavoritos.includes(jogo.id)));
    });
    aplicarFiltro();
}
