import pool from './database.js';

async function testarConexao() {
    try {
        const resultado = await pool.query('SELECT NOW()');

        console.log('Conexão com PostgreSQL realizada!');
        console.log('Horário do banco:', resultado.rows[0]);

    } catch (erro) {
        console.error('Erro ao conectar com PostgreSQL:', erro);

    } finally {
        await pool.end();
    }
}

testarConexao();