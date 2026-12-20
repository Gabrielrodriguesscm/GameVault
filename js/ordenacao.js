let jogos = [];
let atualizarJogos;
let jogosOrdenados = [];

export function configurarOrdenacao(config) {
    jogos = config.jogos;
    atualizarJogos = config.atualizarJogos;

    jogosOrdenados = [...jogos];
}

// Inicializar ordenação
export function iniciarOrdenacao(sortSelect) {
    sortSelect.addEventListener('change', function () {
        const ordem = sortSelect.value;

        jogosOrdenados = [...jogos];

        if (ordem === 'price-asc') {
            jogosOrdenados.sort((a, b) => a.preco - b.preco);

        } else if (ordem === 'price-desc') {
            jogosOrdenados.sort((a, b) => b.preco - a.preco);

        } else if (ordem === 'name') {
            jogosOrdenados.sort((a, b) =>
                a.nome.localeCompare(b.nome, 'pt-BR')
            );
        }

        atualizarJogos();
    });
}

// Disponibilizar a lista ordenada
export function obterJogosOrdenados() {
    return jogosOrdenados;
}