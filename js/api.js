const API_URL = 'http://localhost:3000';

export async function buscarJogosAPI() {
    try {
        const resposta = await fetch(`${API_URL}/jogos`);

        if (!resposta.ok) {
            throw new Error('Erro ao buscar jogos da API.');
        }

        const jogos = await resposta.json();

        return jogos;

    } catch (erro) {
        console.error('Erro na comunicação com a API:', erro);
        throw erro;
    }
}