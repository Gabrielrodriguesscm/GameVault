import express from 'express';
import cors from 'cors';
import pool from './database.js';

const app = express();

app.use(express.json());

app.use(cors());



app.get('/', (req, res) => {
    res.send('Servidor GameVault funcionando!');
});

app.get('/jogos', async (req, res) => {
    try {
        const resultado = await pool.query(
            'SELECT * FROM jogos ORDER BY nome'
        );

        res.json(resultado.rows);

    } catch (erro) {
        console.error('Erro ao buscar jogos:', erro);

        res.status(500).json({
            mensagem: 'Erro ao buscar jogos no banco de dados.'
        });
    }
});

app.post('/jogos', async (req, res) => {
    const novoJogo = req.body;

    // Verifica os campos obrigatórios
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

    try {
        const resultado = await pool.query(
            `INSERT INTO jogos (id, nome, preco, categoria)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [
                novoJogo.id,
                novoJogo.nome,
                novoJogo.preco,
                novoJogo.categoria
            ]
        );

        res.status(201).json(resultado.rows[0]);

    } catch (erro) {
        // Verifica se o ID já existe no banco
        if (erro.code === '23505') {
            return res.status(409).json({
                mensagem: 'Já existe um jogo com esse ID.'
            });
        }

        console.error('Erro ao cadastrar jogo:', erro);

        res.status(500).json({
            mensagem: 'Erro ao cadastrar jogo no banco de dados.'
        });
    }
});

app.put('/jogos/:id', async (req, res) => {
    const id = req.params.id;
    const jogoAtualizado = req.body;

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

    // Impede a alteração do ID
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

    try {
        const resultado = await pool.query(
            `UPDATE jogos
             SET nome = $1,
                 preco = $2,
                 categoria = $3
             WHERE id = $4
             RETURNING *`,
            [
                jogoAtualizado.nome,
                jogoAtualizado.preco,
                jogoAtualizado.categoria,
                id
            ]
        );

        // Verifica se encontrou o jogo
        if (resultado.rows.length === 0) {
            return res.status(404).json({
                mensagem: 'Jogo não encontrado.'
            });
        }

        res.json(resultado.rows[0]);

    } catch (erro) {
        console.error('Erro ao atualizar jogo:', erro);

        res.status(500).json({
            mensagem: 'Erro ao atualizar jogo no banco de dados.'
        });
    }
});

app.delete('/jogos/:id', async (req, res) => {
    const id = req.params.id;

    try {
        const resultado = await pool.query(
            'DELETE FROM jogos WHERE id = $1 RETURNING *',
            [id]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                mensagem: 'Jogo não encontrado.'
            });
        }

        res.json({
            mensagem: 'Jogo removido com sucesso!',
            jogo: resultado.rows[0]
        });

    } catch (erro) {
        console.error('Erro ao excluir jogo:', erro);

        res.status(500).json({
            mensagem: 'Erro ao excluir jogo no banco de dados.'
        });
    }
});

app.post('/pedidos', async (req, res) => {
    const { itens } = req.body;

    // Verifica se os itens foram enviados corretamente
    if (!Array.isArray(itens) || itens.length === 0) {
        return res.status(400).json({
            mensagem: 'O pedido precisa conter pelo menos um jogo.'
        });
    }

    // Valida os itens recebidos
    const ids = new Set();

    for (const item of itens) {
        if (
            !item.jogo_id ||
            !Number.isSafeInteger(item.quantidade) ||
            item.quantidade < 1 ||
            ids.has(item.jogo_id)
        ) {
            return res.status(400).json({
                mensagem: 'Os itens do pedido são inválidos.'
            });
        }

        ids.add(item.jogo_id);
    }

    const client = await pool.connect();

    try {
        await client.query('BEGIN');

        // Busca os jogos e seus preços diretamente no banco
        const resultado = await client.query(
            `SELECT id, nome, preco
             FROM jogos
             WHERE id = ANY($1::varchar[])
             FOR SHARE`,
            [[...ids]]
        );

        if (resultado.rows.length !== ids.size) {
            await client.query('ROLLBACK');

            return res.status(400).json({
                mensagem: 'Um ou mais jogos não foram encontrados.'
            });
        }

        const jogosBanco = new Map(
            resultado.rows.map(jogo => [jogo.id, jogo])
        );

        // Calcula o total utilizando os preços do banco
        const valorTotal = itens.reduce((total, item) => {
            const jogo = jogosBanco.get(item.jogo_id);

            return total + Number(jogo.preco) * item.quantidade;
        }, 0);

        const totalFormatado = Number(valorTotal.toFixed(2));

        // Cria o pedido
        const pedido = await client.query(
            `INSERT INTO pedidos (valor_total)
             VALUES ($1)
             RETURNING *`,
            [totalFormatado]
        );

        const pedidoCriado = pedido.rows[0];

        // Registra cada jogo dentro do pedido
        for (const item of itens) {
            const jogo = jogosBanco.get(item.jogo_id);

            await client.query(
                `INSERT INTO itens_pedido
                 (pedido_id, jogo_id, quantidade, preco_unitario)
                 VALUES ($1, $2, $3, $4)`,
                [
                    pedidoCriado.id,
                    jogo.id,
                    item.quantidade,
                    jogo.preco
                ]
            );
        }

        await client.query('COMMIT');

        res.status(201).json({
            mensagem: 'Pedido realizado com sucesso!',
            pedido: pedidoCriado
        });

    } catch (erro) {
        await client.query('ROLLBACK');

        console.error('Erro ao registrar pedido:', erro);

        res.status(500).json({
            mensagem: 'Erro ao registrar pedido.'
        });

    } finally {
        client.release();
    }
});

app.get('/pedidos', async (req, res) => {
    try {
        const resultado = await pool.query(`
            SELECT
                p.id AS pedido_id,
                p.data_pedido,
                p.valor_total,

                JSON_AGG(
                    JSON_BUILD_OBJECT(
                        'jogo_id', j.id,
                        'nome', j.nome,
                        'quantidade', ip.quantidade,
                        'preco_unitario', ip.preco_unitario
                    )
                ) AS itens

            FROM pedidos p

            INNER JOIN itens_pedido ip
                ON p.id = ip.pedido_id

            INNER JOIN jogos j
                ON ip.jogo_id = j.id

            GROUP BY
                p.id,
                p.data_pedido,
                p.valor_total

            ORDER BY p.id DESC
        `);

        res.json(resultado.rows);

    } catch (erro) {
        console.error('Erro ao buscar pedidos:', erro);

        res.status(500).json({
            mensagem: 'Erro ao buscar pedidos no banco de dados.'
        });
    }
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});


