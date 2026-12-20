let elementos = {};
let jogos = [];
let abrirModal;
let aplicarFiltro;

let searchText = '';
let sugestaoSelecionada = -1;
let atualizarTextoBusca;

export function configurarBusca(config) {
    elementos = config.elementos;
    jogos = config.jogos;
    abrirModal = config.abrirModal;
    aplicarFiltro = config.aplicarFiltro;
    atualizarTextoBusca = config.atualizarTextoBusca;
}

// Atualizar pesquisa
function atualizarPesquisa() {
    const { searchBar, clearSearchButton } = elementos;

    searchText = searchBar.value.toLowerCase().trim();
    atualizarTextoBusca(searchText);

    clearSearchButton.classList.toggle(
        'hidden',
        searchBar.value.length === 0
    );

    aplicarFiltro();
    mostrarSugestoes();
}

// Mostrar sugestões enquanto digita
function mostrarSugestoes() {
    const { searchBar, searchSuggestions } = elementos;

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
            atualizarTextoBusca(searchText);

            aplicarFiltro();
            searchSuggestions.classList.add('hidden');

            abrirModal(jogo.id);
        });

        searchSuggestions.appendChild(item);
    });

    searchSuggestions.classList.remove('hidden');
}

// Inicializar eventos da busca
export function iniciarBusca() {
    const {
        searchBar,
        clearSearchButton,
        searchSuggestions
    } = elementos;

    searchBar.addEventListener('input', atualizarPesquisa);

    clearSearchButton.addEventListener('click', function () {
        searchBar.value = '';
        searchText = '';
        atualizarTextoBusca(searchText);
        sugestaoSelecionada = -1;

        searchSuggestions.innerHTML = '';
        searchSuggestions.classList.add('hidden');
        clearSearchButton.classList.add('hidden');

        aplicarFiltro();

        searchBar.focus();
    });

    searchBar.addEventListener('keydown', function (event) {
        const sugestoes = searchSuggestions.querySelectorAll('.suggestion-item');

        if (event.key === 'Escape') {
            searchSuggestions.classList.add('hidden');
            sugestaoSelecionada = -1;
            return;
        }

        if (sugestoes.length === 0) {
            return;
        }

        if (event.key === 'ArrowDown') {
            event.preventDefault();
            sugestaoSelecionada++;

            if (sugestaoSelecionada >= sugestoes.length) {
                sugestaoSelecionada = 0;
            }
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            sugestaoSelecionada--;

            if (sugestaoSelecionada < 0) {
                sugestaoSelecionada = sugestoes.length - 1;
            }
        } else if (event.key === 'Enter' && sugestaoSelecionada >= 0) {
            event.preventDefault();
            sugestoes[sugestaoSelecionada].click();
            return;
        }

        sugestoes.forEach(function (item, index) {
            item.classList.toggle(
                'selecionada',
                index === sugestaoSelecionada
            );
        });
    });

    document.addEventListener('click', function (event) {
        if (!event.target.closest('.search-bar')) {
            searchSuggestions.classList.add('hidden');
            sugestaoSelecionada = -1;
        }
    });
}