import express from 'express';
import cors from 'cors';
import pool from './database.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const app = express();

app.use(express.json());

app.use(cors());

function autenticarToken(req, res, next) {
    const authHeader = req.headers['authorization'];

    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            mensagem: 'Token não fornecido.'
        });
    }

    jwt.verify(token, process.env.JWT_SECRET, (erro, usuario) => {
        if (erro) {
            return res.status(403).json({
                mensagem: 'Token inválido ou expirado.'
            });
        }

        req.usuario = usuario;
        next();
    });
}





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

app.post('/pedidos', autenticarToken, async (req, res) => {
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
            `INSERT INTO pedidos (usuario_id, valor_total)
     VALUES ($1, $2)
     RETURNING *`,
            [req.usuario.id, totalFormatado]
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

app.get('/pedidos', autenticarToken, async (req, res) => {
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

            WHERE p.usuario_id = $1

            GROUP BY
                p.id,
                p.data_pedido,
                p.valor_total

            ORDER BY p.id DESC
        `, [req.usuario.id]);

        res.json(resultado.rows);

    } catch (erro) {
        console.error('Erro ao buscar pedidos:', erro);

        res.status(500).json({
            mensagem: 'Erro ao buscar pedidos.'
        });
    }
});

app.post('/usuarios', async (req, res) => {
    const { nome, email, senha } = req.body;

    if (
        typeof nome !== 'string' ||
        typeof email !== 'string' ||
        typeof senha !== 'string'
    ) {
        return res.status(400).json({
            mensagem: 'Os dados enviados são inválidos.'
        });
    }

    // Valida os campos obrigatórios
    if (
        !nome.trim() ||
        !email.trim() ||
        !senha
    ) {
        return res.status(400).json({
            mensagem: 'Nome, e-mail e senha são obrigatórios.'
        });
    }
    // Valida o tamanho da senha
    if (senha.length < 8) {
        return res.status(400).json({
            mensagem: 'A senha deve ter pelo menos 8 caracteres.'
        });
    }

    try {
        // Gera o hash da senha
        const senhaHash = await bcrypt.hash(senha, 10);

        // Cadastra o usuário no banco
        const resultado = await pool.query(
            `INSERT INTO usuarios (nome, email, senha_hash)
             VALUES ($1, $2, $3)
             RETURNING id, nome, email, data_criacao`,
            [nome.trim(), email.trim().toLowerCase(), senhaHash]
        );

        res.status(201).json({
            mensagem: 'Usuário cadastrado com sucesso!',
            usuario: resultado.rows[0]
        });

    } catch (erro) {
        // Verifica se o e-mail já existe
        if (erro.code === '23505') {
            return res.status(409).json({
                mensagem: 'Este e-mail já está cadastrado.'
            });
        }

        console.error('Erro ao cadastrar usuário:', erro);

        res.status(500).json({
            mensagem: 'Erro ao cadastrar usuário.'
        });
    }
});

app.post('/login', async (req, res) => {
    const { email, senha } = req.body;

    // Valida os dados recebidos
    if (
        typeof email !== 'string' ||
        typeof senha !== 'string' ||
        !email.trim() ||
        !senha
    ) {
        return res.status(400).json({
            mensagem: 'E-mail e senha são obrigatórios.'
        });
    }

    try {
        // Procura o usuário pelo e-mail
        const resultado = await pool.query(
            `SELECT id, nome, email, senha_hash
             FROM usuarios
             WHERE email = $1`,
            [email.trim().toLowerCase()]
        );

        // Verifica se o usuário existe
        if (resultado.rows.length === 0) {
            return res.status(401).json({
                mensagem: 'E-mail ou senha incorretos.'
            });
        }

        const usuario = resultado.rows[0];

        // Compara a senha com o hash armazenado
        const senhaCorreta = await bcrypt.compare(
            senha,
            usuario.senha_hash
        );

        if (!senhaCorreta) {
            return res.status(401).json({
                mensagem: 'E-mail ou senha incorretos.'
            });
        }


        // Gera o token de autenticação
        const token = jwt.sign(
            {
                id: usuario.id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1h'
            }
        );

        // Retorna os dados públicos e o token
        res.json({
            mensagem: 'Login realizado com sucesso!',
            token,
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email
            }
        });
    } catch (erro) {
        console.error('Erro ao realizar login:', erro);

        res.status(500).json({
            mensagem: 'Erro interno ao realizar login.'
        });
    }
});


app.get('/perfil', autenticarToken, async (req, res) => {
    try {
        const resultado = await pool.query(
            `SELECT id, nome, email, data_criacao
             FROM usuarios
             WHERE id = $1`,
            [req.usuario.id]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                mensagem: 'Usuário não encontrado.'
            });
        }

        res.json({
            mensagem: 'Perfil carregado com sucesso!',
            usuario: resultado.rows[0]
        });

    } catch (erro) {
        console.error('Erro ao buscar perfil:', erro);

        res.status(500).json({
            mensagem: 'Erro ao buscar dados do perfil.'
        });
    }
});


const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});


