import express from 'express';
import cors from 'cors';

const app = express();

app.use(express.json());

app.use(cors());

const jogos = [
    {
        id: 'p5r',
        nome: 'Persona 5 Royal',
        preco: 249.90,
        categoria: 'RPG'
    },
    {
        id: 'dmc5',
        nome: 'Devil May Cry 5',
        preco: 129.90,
        categoria: 'Ação'
    },
    {
        id: 'elden-ring',
        nome: 'Elden Ring',
        preco: 199.90,
        categoria: 'RPG'
    }
];

app.get('/', (req, res) => {
    res.send('Servidor GameVault funcionando!');
});

app.get('/jogos', (req, res) => {
    res.json(jogos);
});

app.post('/jogos', (req, res) => {
    const novoJogo = req.body;

    // Verifica se os campos obrigatórios existem
    if (
        !novoJogo.id ||
        !novoJogo.nome ||
        novoJogo.preco === undefined ||
        !novoJogo.categoria
    ) {
        return res.status(400).json({
            mensagem: 'Todos os campos são obrigatórios.'
        });
    }

    // Verifica se o ID já existe
    const jogoExistente = jogos.find(jogo => jogo.id === novoJogo.id);

    if (jogoExistente) {
        return res.status(409).json({
            mensagem: 'Já existe um jogo com esse ID.'
        });
    }

    // Verifica se o preço é válido
    if (
        typeof novoJogo.preco !== 'number' ||
        !Number.isFinite(novoJogo.preco) ||
        novoJogo.preco < 0
    ) {
        return res.status(400).json({
            mensagem: 'O preço deve ser um número válido e não negativo.'
        });
    }

    // Cadastra o jogo
    jogos.push(novoJogo);

    res.status(201).json(novoJogo);
});

app.put('/jogos/:id', (req, res) => {
    const id = req.params.id;
    const jogoAtualizado = req.body;

    // Verifica se o jogo existe
    const indice = jogos.findIndex(jogo => jogo.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensagem: 'Jogo não encontrado.'
        });
    }

    // Verifica os campos obrigatórios
    if (
        !jogoAtualizado.id ||
        !jogoAtualizado.nome ||
        jogoAtualizado.preco === undefined ||
        !jogoAtualizado.categoria
    ) {
        return res.status(400).json({
            mensagem: 'Todos os campos são obrigatórios.'
        });
    }

    // Impede a alteração do ID do jogo
    if (jogoAtualizado.id !== id) {
        return res.status(400).json({
            mensagem: 'O ID do jogo não pode ser alterado.'
        });
    }

    // Valida o preço
    if (
        typeof jogoAtualizado.preco !== 'number' ||
        !Number.isFinite(jogoAtualizado.preco) ||
        jogoAtualizado.preco < 0
    ) {
        return res.status(400).json({
            mensagem: 'O preço deve ser um número válido e não negativo.'
        });
    }

    // Atualiza o jogo
    jogos[indice] = jogoAtualizado;

    res.json(jogos[indice]);
});

app.delete('/jogos/:id', (req, res) => {
    const id = req.params.id;

    const indice = jogos.findIndex(jogo => jogo.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensagem: 'Jogo não encontrado.'
        });
    }

    const jogoRemovido = jogos.splice(indice, 1);

    res.json({
        mensagem: 'Jogo removido com sucesso!',
        jogo: jogoRemovido[0]
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});


app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});