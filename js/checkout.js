
/* =================================
   GAMEVAULT - CHECKOUT
================================= */

// 1. RECUPERA OS DADOS DO CARRINHO

import { carrinho, limparCarrinho } from './carrinho.js';
import { obterToken, encerrarSessao } from './sessao.js';


// 2. SELECIONA OS ELEMENTOS DO HTML

const checkoutItens = document.querySelector('#checkout-itens');
const checkoutSubtotal = document.querySelector('#checkout-subtotal');
const checkoutTotal = document.querySelector('#checkout-total');
const confirmarCompraButton = document.querySelector('#confirmar-compra');
const checkoutResumo = document.querySelector('#checkout-resumo');


// 3. CONTROLA A CONFIRMAÇÃO DO PEDIDO

let pedidoConfirmado = false;


// 4. FORMATA OS PREÇOS

const formatarPreco = valor => {
    return valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
};


// 5. VALIDA OS PRODUTOS DO CARRINHO

function validarCarrinho() {
    return carrinho.every(jogo =>
        jogo.id &&
        jogo.nome &&
        Number.isFinite(jogo.preco) &&
        jogo.preco >= 0 &&
        Number.isInteger(jogo.quantidade) &&
        jogo.quantidade > 0
    );
}


// 6. CALCULA O TOTAL DA COMPRA

function calcularTotal() {
    return carrinho.reduce(
        (soma, jogo) => soma + jogo.preco * jogo.quantidade,
        0
    );
}


// 7. EXIBE OS JOGOS NO CHECKOUT

function renderizarCheckout() {

    carrinho.forEach(jogo => {

        // Cria o cartão
        const item = document.createElement('div');
        item.classList.add('checkout-item');

        // Cria a imagem
        const imagem = document.createElement('img');
        imagem.src = jogo.capa;
        imagem.alt = `Capa de ${jogo.nome}`;
        imagem.classList.add('checkout-imagem');

        // Cria as informações
        const informacoes = document.createElement('div');
        informacoes.classList.add('checkout-informacoes');

        const nome = document.createElement('h3');
        nome.textContent = jogo.nome;

        const preco = document.createElement('p');
        preco.textContent = formatarPreco(jogo.preco);

        const quantidade = document.createElement('p');
        quantidade.textContent = `Quantidade: ${jogo.quantidade}`;

        // Organiza o cartão
        informacoes.append(nome, preco, quantidade);
        item.append(imagem, informacoes);

        checkoutItens.append(item);
    });
}


// 8. INICIALIZA O CHECKOUT

function iniciarCheckout() {

    // Verifica se o carrinho está vazio
    if (carrinho.length === 0) {

        checkoutItens.textContent =
            'Seu carrinho está vazio! Volte à loja para escolher seus jogos.';

        confirmarCompraButton.disabled = true;
        return;
    }

    // Verifica se os produtos são válidos
    if (!validarCarrinho()) {

        checkoutItens.textContent =
            'Existem produtos inválidos no carrinho.';

        confirmarCompraButton.disabled = true;
        return;
    }

    // Calcula e exibe os valores
    const total = calcularTotal();

    checkoutSubtotal.textContent = formatarPreco(total);
    checkoutTotal.textContent = formatarPreco(total);

    // Exibe os jogos
    renderizarCheckout();
}


// 9. CONFIRMA O PEDIDO


async function confirmarPedido() {

    // Impede confirmações duplicadas
    if (pedidoConfirmado) {
        return;
    }

    if (carrinho.length === 0 || !validarCarrinho()) {
        return;
    }

    // Recupera o token da sessão
    const token = obterToken();

    if (!token) {
        encerrarSessao();
        return;
    }

    // Evita vários cliques durante o envio
    confirmarCompraButton.disabled = true;
    confirmarCompraButton.textContent = 'Processando pedido...';

    try {
        // Prepara os itens para enviar ao backend
        const itens = carrinho.map(jogo => ({
            jogo_id: jogo.id,
            quantidade: jogo.quantidade
        }));

        // Envia o pedido autenticado para a API
        const resposta = await fetch('http://localhost:3000/pedidos', {
            method: 'POST',

            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },

            body: JSON.stringify({ itens })
        });

        const dados = await resposta.json();

        // Verifica se a sessão expirou ou o token é inválido
        if (resposta.status === 401 || resposta.status === 403) {
            encerrarSessao();
            return;
        }

        // Verifica se o backend retornou algum erro
        if (!resposta.ok) {
            throw new Error(
                dados.mensagem || 'Não foi possível finalizar o pedido.'
            );
        }

        // Só limpa o carrinho depois da confirmação do backend
        pedidoConfirmado = true;
        limparCarrinho();

        checkoutResumo.style.display = 'none';
        confirmarCompraButton.style.display = 'none';

        checkoutItens.innerHTML = `
            <h2>Pedido confirmado!</h2>
            <p>${dados.mensagem}</p>
            <p>Número do pedido: ${dados.pedido.id}</p>
            <p>Valor total: ${formatarPreco(Number(dados.pedido.valor_total))}</p>
            <a href="./index.html">Voltar à loja</a>
        `;

    } catch (erro) {
        console.error('Erro ao finalizar pedido:', erro);

        alert(erro.message || 'Erro de comunicação com o servidor.');

        confirmarCompraButton.disabled = false;
        confirmarCompraButton.textContent = 'Confirmar compra';
    }
}



// 10. CONFIGURA OS EVENTOS

confirmarCompraButton.addEventListener('click', confirmarPedido);


// 11. EXECUTA O CHECKOUT

iniciarCheckout();
