
import { obterToken, encerrarSessao } from './sessao.js';

const API_URL = 'http://localhost:3000';

const avatar = document.querySelector('#perfil-avatar');
const nome = document.querySelector('#perfil-nome');
const email = document.querySelector('#perfil-email');
const data = document.querySelector('#perfil-data');
const mensagem = document.querySelector('#perfil-mensagem');
const logoutButton = document.querySelector('#logout-btn');

function formatarData(dataCriacao) {
    return new Date(dataCriacao).toLocaleDateString('pt-BR');
}

async function carregarPerfil() {
    const token = obterToken();

    if (!token) {
        encerrarSessao();
        return;
    }

    try {
        const resposta = await fetch(`${API_URL}/perfil`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (resposta.status === 401 || resposta.status === 403) {
            encerrarSessao();
            return;
        }

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(
                dados.mensagem || 'Não foi possível carregar o perfil.'
            );
        }

        const usuario = dados.usuario;

        nome.textContent = usuario.nome;
        email.textContent = usuario.email;
        data.textContent = formatarData(usuario.data_criacao);

        avatar.textContent = usuario.nome.charAt(0).toUpperCase();

    } catch (erro) {
        console.error('Erro ao carregar perfil:', erro);
        mensagem.textContent = erro.message;
    }
}

logoutButton.addEventListener('click', encerrarSessao);

carregarPerfil();
