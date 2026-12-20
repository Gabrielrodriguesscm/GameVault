
let jogos = [];
let elementos = {};
let formatarPreco;
let adicionarAoCarrinho;
let jogoSelecionado = null;

export function configurarModal(config) {
    jogos = config.jogos;
    elementos = config.elementos;
    formatarPreco = config.formatarPreco;
    adicionarAoCarrinho = config.adicionarAoCarrinho;
}

function trocarImagem(src) {
    const { modalCapa } = elementos;

    modalCapa.classList.remove('animar-imagem');
    modalCapa.src = src;

    void modalCapa.offsetWidth;

    modalCapa.classList.add('animar-imagem');
}

function selecionarMidia(miniatura) {
    if (!miniatura) return;

    const {
        modalCapa,
        modalTrailer
    } = elementos;

    document.querySelectorAll('.modal-thumbnail').forEach(item => {
        item.classList.remove('active');
    });

    miniatura.classList.add('active');

    if (miniatura.dataset.tipo === 'trailer') {
        modalCapa.classList.add('hidden');
        modalTrailer.classList.remove('hidden');

        modalTrailer.src =
            `https://www.youtube.com/embed/${jogoSelecionado.trailer}?autoplay=1`;
    } else {
        modalTrailer.src = '';
        modalTrailer.classList.add('hidden');

        modalCapa.classList.remove('hidden');

        trocarImagem(miniatura.src);
    }
}

export function abrirModal(idJogo) {
    const {
        gameModal,
        modalCapa,
        modalNome,
        modalDescricao,
        modalCategoria,
        modalGeneros,
        modalPreco,
        modalGaleria,
        modalTrailer
    } = elementos;

    const jogo = jogos.find(jogo => jogo.id === idJogo);

    if (!jogo) return;

    jogoSelecionado = jogo;
    modalGaleria.innerHTML = '';

    const imagens = jogo.imagens || [];

    modalCapa.src = imagens[0] || jogo.capa;
    modalCapa.alt = jogo.nome;
    modalCapa.classList.remove('hidden');

    modalTrailer.classList.add('hidden');
    modalTrailer.src = '';

    modalGaleria.classList.toggle(
        'hidden',
        imagens.length === 0 && !jogo.trailer
    );

    if (jogo.trailer) {
        const trailerContainer = document.createElement('div');
        trailerContainer.classList.add('trailer-thumbnail');

        const trailerThumbnail = document.createElement('img');

        trailerThumbnail.src =
            `https://img.youtube.com/vi/${jogo.trailer}/hqdefault.jpg`;

        trailerThumbnail.alt = `Trailer de ${jogo.nome}`;
        trailerThumbnail.title = 'Assistir trailer';
        trailerThumbnail.classList.add('modal-thumbnail');
        trailerThumbnail.dataset.tipo = 'trailer';

        const playIcon = document.createElement('span');
        playIcon.classList.add('trailer-play-icon');
        playIcon.textContent = '▶';

        trailerContainer.appendChild(trailerThumbnail);
        trailerContainer.appendChild(playIcon);

        modalGaleria.appendChild(trailerContainer);
    }

    imagens.forEach(function (imagem) {
        const screenshot = document.createElement('img');

        screenshot.src = imagem;
        screenshot.alt = `Screenshot de ${jogo.nome}`;
        screenshot.classList.add('modal-thumbnail');
        screenshot.dataset.tipo = 'imagem';

        modalGaleria.appendChild(screenshot);
    });

    // Selecionar a primeira imagem da galeria
    const primeiraMiniatura =
        modalGaleria.querySelector('.modal-thumbnail[data-tipo="imagem"]') ||
        modalGaleria.querySelector('.modal-thumbnail');

    if (primeiraMiniatura) {
        primeiraMiniatura.classList.add('active');
    }

    modalNome.textContent = jogo.nome;
    modalDescricao.textContent = jogo.descricao;

    const categorias = {
        rpg: 'RPG',
        fps: 'Tiro em primeira pessoa',
        acao: 'Ação',
        corrida: 'Corrida',
        terror: 'Terror',
        aventura: 'Aventura'
    };

    modalCategoria.textContent =
        categorias[jogo.categoria] || jogo.categoria;

    modalGeneros.textContent = jogo.generos;
    modalPreco.textContent = formatarPreco(jogo.preco);

    gameModal.classList.remove('hidden');
}

function navegarGaleria(direcao) {
    const { modalGaleria } = elementos;

    const miniaturas = [
        ...modalGaleria.querySelectorAll('.modal-thumbnail')
    ];

    if (miniaturas.length === 0) return;

    const indiceAtual = miniaturas.findIndex(item =>
        item.classList.contains('active')
    );

    const proximoIndice =
        (indiceAtual + direcao + miniaturas.length) % miniaturas.length;

    selecionarMidia(miniaturas[proximoIndice]);
}

export function iniciarModal() {
    const {
        modalGaleria,
        setaAnterior,
        setaProxima,
        modalAdicionar,
        gameModal,
        fecharModal
    } = elementos;

    modalGaleria.addEventListener('click', function (event) {
        const miniatura = event.target.closest('.modal-thumbnail');

        if (!miniatura) return;

        selecionarMidia(miniatura);
    });

    setaAnterior.addEventListener('click', () => {
        navegarGaleria(-1);
    });

    setaProxima.addEventListener('click', () => {
        navegarGaleria(1);
    });

    modalAdicionar.addEventListener('click', function () {
        if (!jogoSelecionado) return;

        adicionarAoCarrinho(jogoSelecionado);
        gameModal.classList.add('hidden');
    });

    fecharModal.addEventListener('click', function () {
        gameModal.classList.add('hidden');
    });

    gameModal.addEventListener('click', function (event) {
        if (event.target === gameModal) {
            gameModal.classList.add('hidden');
        }
    });
}
