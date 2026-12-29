import { jogos } from './jogos.js';

let idsValidos = new Set(jogos.map(jogo => jogo.id));

export let favoritos = [];

try {
    const salvo = localStorage.getItem('favoritos');
    const ids = salvo ? JSON.parse(salvo) : [];

    if (Array.isArray(ids)) {
        favoritos = [
            ...new Set(
                ids.filter(id =>
                    typeof id === 'string' && idsValidos.has(id)
                )
            )
        ];
    }
} catch (erro) {
    console.error('Erro ao carregar favoritos:', erro);
}

export function atualizarCatalogoFavoritos() {
    idsValidos = new Set(jogos.map(jogo => jogo.id));

    favoritos = favoritos.filter(id => idsValidos.has(id));

    try {
        localStorage.setItem('favoritos', JSON.stringify(favoritos));
    } catch (erro) {
        console.error('Erro ao sincronizar favoritos:', erro);
    }
}
let elementos = {};
let formatarPreco = preco => String(preco);
let atualizarJogos = () => {};

export function configurarFavoritos(config) {
    elementos = config.elementos || {};
    formatarPreco = config.formatarPreco || formatarPreco;
    atualizarJogos = config.atualizarJogos || atualizarJogos;
}

export function alternarFavorito(idJogo) {
    if (!idsValidos.has(idJogo)) return;
    favoritos = favoritos.includes(idJogo)
        ? favoritos.filter(id => id !== idJogo)
        : [...favoritos, idJogo];
    try { localStorage.setItem('favoritos', JSON.stringify(favoritos)); }
    catch (erro) { console.error('Erro ao salvar favoritos:', erro); }
    atualizarJogos();
    renderFavoritos();
}

export function renderFavoritos() {
    const { favoritesGrid, favoritesSection, emptyFavorites } = elementos;
    if (!favoritesGrid || !favoritesSection || !emptyFavorites) return;
    favoritesGrid.replaceChildren();
    favoritesSection.classList.remove('hidden');
    const selecionados = jogos.filter(jogo => favoritos.includes(jogo.id));
    emptyFavorites.classList.toggle('hidden', selecionados.length > 0);
    selecionados.forEach(jogo => {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.dataset.id = jogo.id;
        const media = document.createElement('div');
        media.className = 'card-image-container';
        const imagem = document.createElement('img');
        imagem.src = jogo.capa;
        imagem.alt = `Capa de ${jogo.nome}`;
        const favorito = document.createElement('button');
        favorito.type = 'button';
        favorito.className = 'btn-favorito ativo';
        favorito.setAttribute('aria-label', `Remover ${jogo.nome} dos favoritos`);
        favorito.setAttribute('aria-pressed', 'true');
        favorito.textContent = '♥';
        favorito.addEventListener('click', event => { event.stopPropagation(); alternarFavorito(jogo.id); });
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
        favoritesGrid.append(card);
    });
}
