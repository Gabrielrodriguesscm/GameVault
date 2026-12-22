let elementos = {};
let jogos = [];
let abrirModal;
let aplicarFiltro;
let searchText = '';
let sugestaoSelecionada = -1;
let atualizarTextoBusca;

const normalizar = valor => String(valor || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').trim();

export function configurarBusca(config) {
    elementos = config.elementos;
    jogos = config.jogos;
    abrirModal = config.abrirModal;
    aplicarFiltro = config.aplicarFiltro;
    atualizarTextoBusca = config.atualizarTextoBusca;
}

function selecionarSugestao(jogo) {
    const { searchBar, searchSuggestions } = elementos;
    searchBar.value = jogo.nome;
    searchText = normalizar(jogo.nome);
    atualizarTextoBusca(searchText);
    aplicarFiltro();
    searchSuggestions.classList.add('hidden');
    searchBar.setAttribute('aria-expanded', 'false');
    abrirModal(jogo.id);
}

function atualizarPesquisa() {
    const { searchBar, clearSearchButton } = elementos;
    searchText = normalizar(searchBar.value);
    atualizarTextoBusca(searchText);
    clearSearchButton.classList.toggle('hidden', searchBar.value.length === 0);
    aplicarFiltro();
    mostrarSugestoes();
}

function mostrarSugestoes() {
    const { searchSuggestions } = elementos;
    searchSuggestions.replaceChildren();
    sugestaoSelecionada = -1;
    elementos.searchBar.removeAttribute('aria-activedescendant');
    if (!searchText) {
        searchSuggestions.classList.add('hidden');
        elementos.searchBar.setAttribute('aria-expanded', 'false');
        return;
    }
    const sugestoes = jogos.filter(jogo => normalizar(`${jogo.nome} ${jogo.generos}`).includes(searchText)).slice(0, 5);
    sugestoes.forEach((jogo, index) => {
        const item = document.createElement('li');
        item.className = 'suggestion-item';
        item.id = `search-suggestion-${index}`;
        item.setAttribute('role', 'option');
        item.setAttribute('aria-selected', 'false');
        const imagem = document.createElement('img');
        imagem.src = jogo.capa;
        imagem.alt = '';
        const info = document.createElement('span');
        info.className = 'suggestion-info';
        const nome = document.createElement('span');
        nome.className = 'suggestion-name';
        nome.textContent = jogo.nome;
        const generos = document.createElement('span');
        generos.textContent = jogo.generos;
        info.append(nome, generos);
        item.append(imagem, info);
        item.addEventListener('click', () => selecionarSugestao(jogo));
        searchSuggestions.append(item);
    });
    searchSuggestions.classList.toggle('hidden', sugestoes.length === 0);
    elementos.searchBar.setAttribute('aria-expanded', String(sugestoes.length > 0));
}

export function iniciarBusca() {
    const { searchBar, clearSearchButton, searchSuggestions } = elementos;
    searchBar.addEventListener('input', atualizarPesquisa);
    clearSearchButton.addEventListener('click', () => {
        searchBar.value = '';
        searchText = '';
        atualizarTextoBusca('');
        searchSuggestions.replaceChildren();
        searchSuggestions.classList.add('hidden');
        searchBar.setAttribute('aria-expanded', 'false');
        clearSearchButton.classList.add('hidden');
        sugestaoSelecionada = -1;
        aplicarFiltro();
        searchBar.focus();
    });
    searchBar.addEventListener('keydown', event => {
        const sugestoes = [...searchSuggestions.querySelectorAll('[role="option"]')];
        if (event.key === 'Escape') {
            searchSuggestions.classList.add('hidden');
            searchBar.setAttribute('aria-expanded', 'false');
            sugestaoSelecionada = -1;
            searchBar.removeAttribute('aria-activedescendant');
            return;
        }
        if (!sugestoes.length) return;
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            const delta = event.key === 'ArrowDown' ? 1 : -1;
            sugestaoSelecionada = (sugestaoSelecionada + delta + sugestoes.length) % sugestoes.length;
            sugestoes.forEach((item, index) => {
                const selecionada = index === sugestaoSelecionada;
                item.classList.toggle('selecionada', selecionada);
                item.setAttribute('aria-selected', String(selecionada));
            });
            searchBar.setAttribute('aria-activedescendant', sugestoes[sugestaoSelecionada].id);
        } else if (event.key === 'Enter' && sugestaoSelecionada >= 0) {
            event.preventDefault();
            sugestoes[sugestaoSelecionada].click();
        }
    });
    document.addEventListener('click', event => {
        if (!event.target.closest('.search-bar')) {
            searchSuggestions.classList.add('hidden');
            searchBar.setAttribute('aria-expanded', 'false');
            searchBar.removeAttribute('aria-activedescendant');
            sugestaoSelecionada = -1;
        }
    });
}
