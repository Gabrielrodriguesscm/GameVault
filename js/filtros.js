let elementos = {};
let aplicarFiltro;
let atualizarCategoria;
let atualizarPreco;

// Configurar filtros
export function configurarFiltros(config) {
    elementos = config.elementos;
    aplicarFiltro = config.aplicarFiltro;
    atualizarCategoria = config.atualizarCategoria;
    atualizarPreco = config.atualizarPreco;
}

// Inicializar eventos dos filtros
export function iniciarFiltros() {
    const { botaoFiltro, priceSelect } = elementos;

    // Filtros de categoria
    botaoFiltro.forEach(function (botao) {
        botao.addEventListener('click', function () {
            botaoFiltro.forEach(function (b) {
                b.classList.remove('active');
            });

            botao.classList.add('active');

            atualizarCategoria(botao.dataset.filter);
            aplicarFiltro();
        });
    });

    // Filtro de preço
    priceSelect.addEventListener('change', function () {
        const limite = priceSelect.value === 'all'
            ? Infinity
            : Number(priceSelect.value);

        atualizarPreco(limite);
        aplicarFiltro();
    });
}