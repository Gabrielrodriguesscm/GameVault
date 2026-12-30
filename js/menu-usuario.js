
import { obterToken, obterUsuario, encerrarSessao } from './sessao.js';

const usuarioMenu = document.querySelector('#usuario-menu');
const usuarioNome = document.querySelector('#usuario-nome');
const loginMenu = document.querySelector('#login-menu');
const logoutButton = document.querySelector('#logout-btn');

function atualizarMenuUsuario() {
    const token = obterToken();
    const usuario = obterUsuario();

    if (token && usuario) {
        usuarioNome.textContent = `Olá, ${usuario.nome}`;

        usuarioMenu.classList.remove('hidden');
        loginMenu.classList.add('hidden');
    } else {
        usuarioMenu.classList.add('hidden');
        loginMenu.classList.remove('hidden');
    }
}

logoutButton.addEventListener('click', encerrarSessao);

atualizarMenuUsuario();
