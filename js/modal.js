let jogos = [];
let elementos = {};
let formatarPreco;
let adicionarAoCarrinho;
let jogoSelecionado = null;
let elementoAnterior = null;

export function configurarModal(config) {
    jogos = config.jogos;
    elementos = config.elementos;
    formatarPreco = config.formatarPreco;
    adicionarAoCarrinho = config.adicionarAoCarrinho;
}

function pararTrailer() {
    const { modalTrailer } = elementos;
    if (!modalTrailer) return;
    modalTrailer.src = '';
    modalTrailer.classList.add('hidden');
}

function fechar() {
    const { gameModal } = elementos;
    pararTrailer();
    gameModal.classList.add('hidden');
    gameModal.setAttribute('aria-hidden', 'true');
    if (elementoAnterior && elementoAnterior.isConnected) elementoAnterior.focus();
}

function trocarImagem(src) {
    const { modalCapa } = elementos;
    modalCapa.classList.remove('animar-imagem');
    modalCapa.src = src;
    void modalCapa.offsetWidth;
    modalCapa.classList.add('animar-imagem');
}

function selecionarMidia(miniatura) {
    if (!miniatura || !jogoSelecionado) return;
    const { modalCapa, modalTrailer, modalGaleria } = elementos;
    modalGaleria.querySelectorAll('.modal-thumbnail').forEach(item => {
        item.classList.remove('active');
        item.setAttribute('aria-pressed', 'false');
    });
    miniatura.classList.add('active');
    miniatura.setAttribute('aria-pressed', 'true');
    if (miniatura.dataset.tipo === 'trailer' && jogoSelecionado.trailer) {
        modalTrailer.src = `https://www.youtube.com/embed/${jogoSelecionado.trailer}?autoplay=1`;
        modalCapa.classList.add('hidden');
        modalTrailer.classList.remove('hidden');
    } else {
        pararTrailer();
        modalCapa.classList.remove('hidden');
        trocarImagem(miniatura.dataset.src);
    }
}

export function abrirModal(idJogo, origem = document.activeElement) {
    const jogo = jogos.find(item => item.id === idJogo);
    if (!jogo) return;
    const { gameModal, modalCapa, modalNome, modalDescricao, modalCategoria, modalGeneros,
        modalPreco, modalGaleria, modalTrailer, fecharModal } = elementos;
    elementoAnterior = origem;
    jogoSelecionado = jogo;
    pararTrailer();
    modalGaleria.replaceChildren();
    const imagens = Array.isArray(jogo.imagens) ? jogo.imagens : [];
    modalCapa.src = imagens[0] || jogo.capa;
    modalCapa.alt = `Capa de ${jogo.nome}`;
    modalCapa.classList.remove('hidden');
    modalGaleria.classList.toggle('hidden', imagens.length === 0 && !jogo.trailer);
    const criarMiniatura = (src, tipo, alt) => {
        const botao = document.createElement('button');
        botao.type = 'button';
        botao.className = 'modal-thumbnail';
        botao.dataset.tipo = tipo;
        botao.dataset.src = src;
        botao.setAttribute('aria-label', alt);
        botao.setAttribute('aria-pressed', 'false');
        if (tipo === 'trailer') {
            botao.classList.add('trailer-thumbnail');
            const imagem = document.createElement('img');
            imagem.src = `https://img.youtube.com/vi/${jogo.trailer}/hqdefault.jpg`;
            imagem.alt = '';
            const icone = document.createElement('span');
            icone.className = 'trailer-play-icon';
            icone.textContent = '▶';
            botao.append(imagem, icone);
        } else {
            const imagem = document.createElement('img');
            imagem.src = src;
            imagem.alt = '';
            botao.append(imagem);
        }
        return botao;
    };
    if (jogo.trailer) modalGaleria.append(criarMiniatura('', 'trailer', `Assistir trailer de ${jogo.nome}`));
    imagens.forEach((imagem, indice) => modalGaleria.append(
        criarMiniatura(imagem, 'imagem', `Mostrar imagem ${indice + 1} de ${jogo.nome}`)
    ));
    const primeiraImagem = modalGaleria.querySelector('[data-tipo="imagem"]');
    if (primeiraImagem) primeiraImagem.setAttribute('aria-pressed', 'true');
    else modalGaleria.querySelector('.modal-thumbnail')?.setAttribute('aria-pressed', 'true');
    modalNome.textContent = jogo.nome;
    modalDescricao.textContent = jogo.descricao;
    const categorias = { rpg: 'RPG', fps: 'Tiro em primeira pessoa', acao: 'Ação', corrida: 'Corrida', terror: 'Terror', aventura: 'Aventura' };
    modalCategoria.textContent = categorias[jogo.categoria] || jogo.categoria;
    modalGeneros.textContent = jogo.generos;
    modalPreco.textContent = formatarPreco(jogo.preco);
    gameModal.classList.remove('hidden');
    gameModal.setAttribute('aria-hidden', 'false');
    fecharModal.focus();
}

function navegarGaleria(direcao) {
    const miniaturas = [...elementos.modalGaleria.querySelectorAll('.modal-thumbnail')];
    if (!miniaturas.length) return;
    const atual = miniaturas.findIndex(item => item.classList.contains('active'));
    selecionarMidia(miniaturas[(Math.max(atual, 0) + direcao + miniaturas.length) % miniaturas.length]);
}

export function iniciarModal() {
    const { modalGaleria, setaAnterior, setaProxima, modalAdicionar, gameModal, fecharModal } = elementos;
    modalGaleria.addEventListener('click', event => {
        const miniatura = event.target.closest('.modal-thumbnail');
        if (miniatura) selecionarMidia(miniatura);
    });
    setaAnterior.addEventListener('click', () => navegarGaleria(-1));
    setaProxima.addEventListener('click', () => navegarGaleria(1));
    modalAdicionar.addEventListener('click', () => {
        if (!jogoSelecionado) return;
        adicionarAoCarrinho(jogoSelecionado);
        fechar();
    });
    fecharModal.addEventListener('click', fechar);
    gameModal.addEventListener('click', event => { if (event.target === gameModal) fechar(); });
    document.addEventListener('keydown', event => {
        if (gameModal.classList.contains('hidden')) return;
        if (event.key === 'Escape') { event.preventDefault(); fechar(); return; }
        if (event.key !== 'Tab') return;
        const focaveis = [...gameModal.querySelectorAll('button:not([disabled]), iframe, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')]
            .filter(item => !item.classList.contains('hidden'));
        if (!focaveis.length) return;
        const primeiro = focaveis[0];
        const ultimo = focaveis[focaveis.length - 1];
        if (!gameModal.contains(document.activeElement)) { event.preventDefault(); primeiro.focus(); return; }
        if (event.shiftKey && document.activeElement === primeiro) { event.preventDefault(); ultimo.focus(); }
        else if (!event.shiftKey && document.activeElement === ultimo) { event.preventDefault(); primeiro.focus(); }
    });
}
