// Cadastro de todos os jogos
export const jogos = [
    {
        id: 'p5r',
        nome: 'Persona 5 Royal',
        categoria: 'rpg',
        secao: 'principal',
        capa: './images/principal-games-section/persona-5-royal-cover-art.webp',
        imagens: [
            './images/games-screenshots/persona5/Persona-5-Royal-Screenshot-140.jpg',
            './images/games-screenshots/persona5/Persona-5-Royal-Screenshot-161.jpg',
            './images/games-screenshots/persona5/Persona-5-Royal-Screenshot-162.jpg',
            './images/games-screenshots/persona5/Persona-5-Royal-ss-107.jpg',
        ],
        trailer: 'SKpSpvFCZRw',
        descricao: 'Um RPG aclamado pela crítica, conhecido por sua narrativa envolvente e estilo artístico único.',
        generos: 'JRPG/RPG',
        preco: 249.90
    },
    {
        id: 'ow',
        nome: 'Overwatch',
        categoria: 'fps',
        secao: 'principal',
        capa: './images/principal-games-section/overwatchcoverart.png',
        imagens: [
            './images/games-screenshots/overwatch/owss1.jpg',
            './images/games-screenshots/overwatch/owss2.jpg',
            './images/games-screenshots/overwatch/owss3.jpg',
            './images/games-screenshots/overwatch/owss4.jpg'
        ],
        trailer: 'WJd4WJZ39gw',
        descricao: 'Jogo de tiro multiplayer com heróis e habilidades únicas.',
        generos: 'FPS/Hero Shooter',
        preco: 0
    },
    {
        id: 'dmc5',
        nome: 'Devil May Cry 5',
        categoria: 'acao',
        secao: 'principal',
        capa: './images/principal-games-section/7622168-devil-may-cry-5-xbox-one-front-cover.jpg',
        imagens: [
            './images/games-screenshots/devilmaycry5/dmc5ss1.jpg',
            './images/games-screenshots/devilmaycry5/dmc5ss2.jpg',
            './images/games-screenshots/devilmaycry5/dmc5ss3.jpg',
            './images/games-screenshots/devilmaycry5/dmc5ss4.jpg'
        ],
        trailer: 'lWobfbJrllI',
        descricao: 'Um jogo de ação hack and slash desenvolvido pela Capcom.',
        generos: 'Ação/Aventura',
        preco: 129.90
    },

    // Jogos que você pode gostar
    {
        id: 'pokemon-y',
        nome: 'Pokémon Y',
        categoria: 'rpg',
        secao: 'recomendados',
        capa: './images/games-you-may-like-section/4023-Pokemon-Y-Nintendo-3DS-capa-1.jpg',
        imagens: [
            './images/games-screenshots/pokemony/pkyss1.png',
            './images/games-screenshots/pokemony/pkyss2.png',
            './images/games-screenshots/pokemony/pkyss3.png',
            './images/games-screenshots/pokemony/pkyss4.png'
        ],
        trailer: 'IfclgYT7h-A',
        descricao: 'Uma aventura Pokémon pela região de Kalos.',
        generos: 'RPG/Aventura',
        preco: 149.90
    },
    {
        id: 'elden-ring',
        nome: 'Elden Ring',
        categoria: 'rpg',
        secao: 'recomendados',
        capa: './images/games-you-may-like-section/Elden_Ring_capa.jpg',
        imagens: [
            './images/games-screenshots/eldenring/edss1.jpg',
            './images/games-screenshots/eldenring/edss2.jpg',
            './images/games-screenshots/eldenring/edss3.jpg',
            './images/games-screenshots/eldenring/edss4.jpg'
        ],
        trailer: 'E3Huy2cdih0',
        descricao: 'Explore um vasto mundo de fantasia e enfrente desafios.',
        generos: 'RPG/Ação',
        preco: 199.90
    },
    {
        id: 'bloodborne',
        nome: 'Bloodborne',
        categoria: 'rpg',
        secao: 'recomendados',
        capa: './images/games-you-may-like-section/Bloodborne_capa.png',
        imagens: [
            './images/games-screenshots/bloodborne/bbss1.jpg',
            './images/games-screenshots/bloodborne/bbss2.jpg',
            './images/games-screenshots/bloodborne/bbss3.jpg',
            './images/games-screenshots/bloodborne/bbss4.jpg'
        ],
        trailer: '3AR_IIYFCh0',
        descricao: 'Uma aventura sombria em uma cidade repleta de mistérios.',
        generos: 'RPG/Ação',
        preco: 99.90
    },
    {
        id: 'mgsv',
        nome: 'Metal Gear Solid V',
        categoria: 'acao',
        secao: 'recomendados',
        capa: './images/games-you-may-like-section/MGS5_TPP.jpg',
        imagens: [
            './images/games-screenshots/metalgearv/mgs5ss1.jpg',
            './images/games-screenshots/metalgearv/mgs5ss2.jpg',
            './images/games-screenshots/metalgearv/mgs5ss3.jpg',
            './images/games-screenshots/metalgearv/mgs5ss4.jpg'
        ],
        trailer: 'C19ap2M7DDE',
        descricao: 'Um jogo de ação e espionagem com liberdade estratégica.',
        generos: 'Ação/Stealth',
        preco: 79.90
    },
    {
        id: 'castlevania',
        nome: 'Castlevania: Symphony of the Night',
        categoria: 'acao',
        secao: 'recomendados',
        capa: './images/games-you-may-like-section/Castlevania_ Symphony of the Night PAL Boxart (Ayami Kojima).jfif',
        imagens: [
            './images/games-screenshots/castlevania/castlevaniass1.jpg',
            './images/games-screenshots/castlevania/castlevaniass2.jpg',
            './images/games-screenshots/castlevania/castlevaniass3.jpg',
            './images/games-screenshots/castlevania/castlevaniass4.jpg'
        ],
        trailer: 'Rm2KKmud2MA',
        descricao: 'Um clássico de exploração, ação e aventura.',
        generos: 'Ação/Metroidvania',
        preco: 49.90
    },

    // Jogos do momento
    {
        id: 'gta6',
        nome: 'GTA VI',
        categoria: 'acao',
        secao: 'momento',
        capa: './images/games-of-the-moment/GTA_VI_cover-art.jfif',
        imagens: [
            './images/games-screenshots/gta6/gta6ss1.jpg',
            './images/games-screenshots/gta6/gta6ss2.jpg',
            './images/games-screenshots/gta6/gta6ss3.jpg',
            './images/games-screenshots/gta6/gta6ss4.jpg'
        ],
        trailer: '3JUboYgqIxc',
        descricao: 'Uma aventura de ação em mundo aberto.',
        generos: 'Ação/Mundo aberto',
        preco: 299.90
    },
    {
        id: 'forza6',
        nome: 'Forza Horizon 6',
        categoria: 'corrida',
        secao: 'momento',
        capa: './images/games-of-the-moment/forza-6-cover-art.png',
        imagens: [
            './images/games-screenshots/forza6/forza6ss1.jpg',
            './images/games-screenshots/forza6/forza6ss2.jpg',
            './images/games-screenshots/forza6/forza6ss3.jpg',
            './images/games-screenshots/forza6/forzass4.jpg'
        ],
        trailer: 'oYhaW-Vr4wg',
        descricao: 'Uma experiência de corrida em mundo aberto.',
        generos: 'Corrida',
        preco: 249.90
    },
    {
        id: 'phantom-blade',
        nome: 'Phantom Blade Zero',
        categoria: 'acao',
        secao: 'momento',
        capa: './images/games-of-the-moment/phantom-blade-zero-cover-art.jpg',
        imagens: [
            './images/games-screenshots/phantomblade/pbss1.webp',
            './images/games-screenshots/phantomblade/pbss2.webp',
            './images/games-screenshots/phantomblade/pbss3.webp',
            './images/games-screenshots/phantomblade/pbss4.webp'
        ],
        trailer: 'qgJBFa952mY',
        descricao: 'Uma aventura de ação com combates intensos.',
        generos: 'Ação',
        preco: 199.90
    },
    {
        id: 'resident-evil',
        nome: 'Resident Evil Requiem',
        categoria: 'terror',
        secao: 'momento',
        capa: './images/games-of-the-moment/resident-evil-requiem-cover-art.jpg',
        imagens: [
            './images/games-screenshots/re9/re9ss1.jpg',
            './images/games-screenshots/re9/re9ss2.jpg',
            './images/games-screenshots/re9/re9ss3.jpg',
            './images/games-screenshots/re9/re9ss4.jpg'
        ],
        trailer: 'w75_Wh9Aq_c',
        descricao: 'Uma experiência de terror e sobrevivência.',
        generos: 'Terror/Survival Horror',
        preco: 249.90
    },
    {
        id: 'zelda',
        nome: 'The Legend of Zelda',
        categoria: 'aventura',
        secao: 'momento',
        capa: './images/games-of-the-moment/zelda-cover-art.jpg',
        imagens: [
            './images/games-screenshots/zeldaremake/zeldaress1.webp',
            './images/games-screenshots/zeldaremake/zeldaress2.webp',
            './images/games-screenshots/zeldaremake/zeldaress3.webp',
            './images/games-screenshots/zeldaremake/zeldaress4.webp'
        ],
        trailer: '8v8eDMh1o3g',
        descricao: 'Uma aventura de exploração em um mundo de fantasia.',
        generos: 'Aventura/RPG',
        preco: 199.90
    }
];
