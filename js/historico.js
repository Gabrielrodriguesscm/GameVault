import { jogos } from './jogos.js';
import { obterToken, encerrarSessao } from './sessao.js';

const API_URL = 'http://localhost:3000';

const historicoPedidos = document.querySelector('#historico-pedidos');

const formatarPreco = valor => {
    return Number(valor).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
};

const formatarData = data => {
    return new Date(data).toLocaleString('pt-BR');
};

function criarPedido(pedido) {
    const card = document.createElement('article');
    card.className = 'pedido-card';

    const cabecalho = document.createElement('div');
    cabecalho.className = 'pedido-cabecalho';

    const titulo = document.createElement('h2');
    titulo.textContent = `Pedido #${pedido.pedido_id}`;

    const data = document.createElement('p');
    data.textContent = formatarData(pedido.data_pedido);

    cabecalho.append(titulo, data);

    const listaItens = document.createElement('div');
    listaItens.className = 'pedido-itens';

    pedido.itens.forEach(jogo => {
        const item = document.createElement('div');
        item.className = 'pedido-item';

        const jogoVisual = jogos.find(
            jogoCatalogo => jogoCatalogo.id === jogo.jogo_id
        );

        if (jogoVisual) {
            const imagem = document.createElement('img');

            imagem.src = jogoVisual.capa;
            imagem.alt = `Capa de ${jogo.nome}`;
            imagem.className = 'pedido-imagem';

            item.append(imagem);
        }

        const nome = document.createElement('h3');
        nome.textContent = jogo.nome;

        const quantidade = document.createElement('p');
        quantidade.textContent = `Quantidade: ${jogo.quantidade}`;

        const preco = document.createElement('p');
        preco.textContent = `Preço unitário: ${formatarPreco(jogo.preco_unitario)}`;

        const subtotal = document.createElement('p');

        const valorSubtotal = Number(jogo.preco_unitario) * jogo.quantidade;

        subtotal.textContent = `Subtotal: ${formatarPreco(valorSubtotal)}`;

        item.append(nome, quantidade, preco, subtotal);
        listaItens.append(item);
    });

    const total = document.createElement('p');
    total.className = 'pedido-total';
    total.textContent = `Total: ${formatarPreco(pedido.valor_total)}`;

    card.append(cabecalho, listaItens, total);

    return card;
}


async function buscarPedidos() {
    try {
        const token = obterToken();

        if (!token) {
            encerrarSessao();
            return;
        }

        const resposta = await fetch(`${API_URL}/pedidos`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (resposta.status === 401 || resposta.status === 403) {
            encerrarSessao();
            return;
        }

        if (!resposta.ok) {
            throw new Error('Não foi possível buscar os pedidos.');
        }

        const pedidos = await resposta.json();

        historicoPedidos.replaceChildren();

        if (pedidos.length === 0) {
            historicoPedidos.innerHTML = `
                <div class="historico-vazio">
                    <h2>Nenhuma compra encontrada</h2>
                    <p>Você ainda não realizou compras no GameVault.</p>
                    <a href="./index.html">Explorar jogos</a>
                </div>
            `;
            return;
        }

        pedidos.forEach(pedido => {
            historicoPedidos.append(criarPedido(pedido));
        });

        console.log('Histórico carregado:', pedidos);

    } catch (erro) {
        console.error('Erro ao buscar histórico:', erro);

        historicoPedidos.innerHTML = `
            <div class="historico-erro">
                <h2>Ops! Algo deu errado.</h2>
                <p>Não foi possível carregar seu histórico de compras.</p>
                <button type="button" id="tentar-novamente">
                    Tentar novamente
                </button>
            </div>
        `;

        document.querySelector('#tentar-novamente')
            .addEventListener('click', buscarPedidos);
    }
}


buscarPedidos();
