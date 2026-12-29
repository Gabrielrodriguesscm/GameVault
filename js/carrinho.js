import { jogos } from './jogos.js';

export let carrinho = [];

function validarItens(dados) {
    if (!Array.isArray(dados)) return [];
    const validos = new Map();
    dados.forEach(item => {
        if (!item || typeof item.id !== 'string') return;
        const jogo = jogos.find(candidato => candidato.id === item.id);
        if (!jogo || !Number.isFinite(item.preco) || item.preco < 0) return;
        const quantidade = Number(item.quantidade);
        if (!Number.isSafeInteger(quantidade) || quantidade < 1) return;
        const existente = validos.get(jogo.id);
        if (existente) existente.quantidade += quantidade;
        else validos.set(jogo.id, { ...jogo, quantidade });
    });
    return [...validos.values()];
}

try {
    const salvo = localStorage.getItem('carrinho');
    if (salvo) carrinho = validarItens(JSON.parse(salvo));
} catch (erro) {
    console.error('Erro ao recuperar carrinho:', erro);
}

let elementos = {};
let formatarPreco = preco => String(preco);

export function configurarCarrinho(config) {
    elementos = config.elementos || {};
    formatarPreco = config.formatarPreco || formatarPreco;
}

function salvarCarrinho() {
    try {
        localStorage.setItem('carrinho', JSON.stringify(carrinho));
    } catch (erro) {
        console.error('Erro ao salvar o carrinho:', erro);
    }
}

export function adicionarAoCarrinho(jogo) {
    const catalogo = jogo && jogos.find(item => item.id === jogo.id);
    if (!catalogo) return;
    const existente = carrinho.find(item => item.id === catalogo.id);
    if (existente) existente.quantidade += 1;
    else carrinho.push({ ...catalogo, quantidade: 1 });
    renderCarrinho();
}

export function removerDoCarrinho(idJogo) {
    carrinho = carrinho.filter(jogo => jogo.id !== idJogo);
    renderCarrinho();
}

export function alterarQuantidade(idJogo, acao) {
    const jogo = carrinho.find(item => item.id === idJogo);
    if (!jogo || !['aumentar', 'diminuir'].includes(acao)) return;
    if (acao === 'aumentar') jogo.quantidade += 1;
    else if (--jogo.quantidade < 1) carrinho = carrinho.filter(item => item.id !== idJogo);
    renderCarrinho();
}

export function limparCarrinho() {
    carrinho = [];
    renderCarrinho();
}

export function renderCarrinho() {
    const { carrinhoList, totalCarrinho, contadorCarrinho, contadorCarrinhoPainel } = elementos;
    salvarCarrinho();
    if (!carrinhoList || !totalCarrinho || !contadorCarrinho || !contadorCarrinhoPainel) return;
    carrinhoList.replaceChildren();
    const total = carrinho.reduce((soma, jogo) => soma + jogo.preco * jogo.quantidade, 0);
    const quantidadeTotal = carrinho.reduce((soma, jogo) => soma + jogo.quantidade, 0);
    totalCarrinho.textContent = formatarPreco(total);
    contadorCarrinho.textContent = String(quantidadeTotal);
    contadorCarrinhoPainel.textContent = String(quantidadeTotal);
    if (!carrinho.length) {
        const vazio = document.createElement('li');
        vazio.className = 'carrinho-vazio';
        vazio.textContent = 'Seu carrinho está vazio.';
        carrinhoList.append(vazio);
        return;
    }
    carrinho.forEach(jogo => {
        const item = document.createElement('li');
        const imagem = document.createElement('img');
        imagem.src = jogo.capa;
        imagem.alt = `Capa de ${jogo.nome}`;
        const nome = document.createElement('span');
        nome.textContent = jogo.nome;
        const controle = document.createElement('div');
        controle.className = 'quantidade-controle';
        const criarBotaoQtd = (acao, rotulo, texto) => {
            const botao = document.createElement('button');
            botao.type = 'button';
            botao.className = 'alterar-quantidade';
            botao.dataset.id = jogo.id;
            botao.dataset.acao = acao;
            botao.setAttribute('aria-label', `${rotulo} ${jogo.nome}`);
            botao.textContent = texto;
            return botao;
        };
        const qtd = document.createElement('span');
        qtd.textContent = String(jogo.quantidade);
        controle.append(criarBotaoQtd('diminuir', 'Diminuir quantidade de', '−'), qtd,
            criarBotaoQtd('aumentar', 'Aumentar quantidade de', '+'));
        const preco = document.createElement('span');
        preco.textContent = formatarPreco(jogo.preco * jogo.quantidade);
        const remover = document.createElement('button');
        remover.type = 'button';
        remover.className = 'remover-jogo';
        remover.dataset.id = jogo.id;
        remover.setAttribute('aria-label', `Remover ${jogo.nome} do carrinho`);
        remover.textContent = 'Remover';
        item.append(imagem, nome, controle, preco, remover);
        carrinhoList.append(item);
    });
}

export function sincronizarCarrinhoComCatalogo() {
    carrinho = carrinho
        .map(item => {
            const jogoAtualizado = jogos.find(
                jogo => jogo.id === item.id
            );

            if (!jogoAtualizado) return null;

            return {
                ...jogoAtualizado,
                quantidade: item.quantidade
            };
        })
        .filter(Boolean);

    try {
        localStorage.setItem('carrinho', JSON.stringify(carrinho));
    } catch (erro) {
        console.error('Erro ao sincronizar carrinho:', erro);
    }
}
