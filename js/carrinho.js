
// Estado do carrinho
export let carrinho = [];

// Recuperar carrinho salvo
try {
    const dadosSalvos = JSON.parse(localStorage.getItem('carrinho'));

    if (Array.isArray(dadosSalvos)) {
        carrinho = dadosSalvos;
    }
} catch (erro) {
    console.log('Erro ao recuperar carrinho:', erro);
    carrinho = [];
}

// Elementos e configurações do carrinho
let elementos = {};
let formatarPreco;

// Configurar o módulo
export function configurarCarrinho(config) {
    elementos = config.elementos;
    formatarPreco = config.formatarPreco;
}

// Salvar carrinho
function salvarCarrinho() {
    try {
        localStorage.setItem('carrinho', JSON.stringify(carrinho));
    } catch (erro) {
        console.error('Erro ao salvar o carrinho:', erro);
    }
}

// Adicionar jogo
export function adicionarAoCarrinho(jogo) {
    if (!jogo) return;

    const jogoExiste = carrinho.find(function (item) {
        return item.id === jogo.id;
    });

    if (jogoExiste) {
        jogoExiste.quantidade++;
    } else {
        carrinho.push({
            ...jogo,
            quantidade: 1
        });
    }

    renderCarrinho();
}

// Remover jogo
export function removerDoCarrinho(idJogo) {
    carrinho = carrinho.filter(function (jogo) {
        return jogo.id !== idJogo;
    });

    renderCarrinho();
}

// Alterar quantidade
export function alterarQuantidade(idJogo, acao) {
    const jogo = carrinho.find(function (item) {
        return item.id === idJogo;
    });

    if (!jogo) return;

    if (acao === 'aumentar') {
        jogo.quantidade++;
    } else if (acao === 'diminuir') {
        jogo.quantidade--;

        if (jogo.quantidade <= 0) {
            removerDoCarrinho(idJogo);
            return;
        }
    }

    renderCarrinho();
}

// Esvaziar carrinho
export function limparCarrinho() {
    carrinho = [];
    renderCarrinho();
}

// Renderizar carrinho
export function renderCarrinho() {
    const {
        carrinhoList,
        totalCarrinho,
        contadorCarrinho,
        contadorCarrinhoPainel
    } = elementos;

    if (!carrinhoList) return;

    salvarCarrinho();

    carrinhoList.innerHTML = '';

    const total = carrinho.reduce(function (acumulador, jogo) {
        return acumulador + (jogo.preco * jogo.quantidade);
    }, 0);

    const quantidadeTotal = carrinho.reduce(function (acumulador, jogo) {
        return acumulador + jogo.quantidade;
    }, 0);

    totalCarrinho.textContent = formatarPreco(total);
    contadorCarrinho.textContent = quantidadeTotal;
    contadorCarrinhoPainel.textContent = quantidadeTotal;

    if (carrinho.length === 0) {
    carrinhoList.innerHTML = `
        <li class="carrinho-vazio">
            Seu carrinho está vazio.
        </li>
    `;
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
