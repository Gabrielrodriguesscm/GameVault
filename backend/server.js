import express from 'express';
import cors from 'cors';

const app = express();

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

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});


app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});