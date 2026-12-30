
const API_URL = 'http://localhost:3000';

const formulario = document.querySelector('#login-form');
const campoEmail = document.querySelector('#email');
const campoSenha = document.querySelector('#senha');
const mensagem = document.querySelector('#login-mensagem');

formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const email = campoEmail.value.trim();
    const senha = campoSenha.value;

    mensagem.textContent = 'Entrando...';

    try {
        const resposta = await fetch(`${API_URL}/login`, {
            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                email,
                senha
            })
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(dados.mensagem || 'Erro ao realizar login.');
        }

        sessionStorage.setItem('token', dados.token);
        sessionStorage.setItem('usuario', JSON.stringify(dados.usuario));

        mensagem.textContent = 'Login realizado com sucesso!';

        console.log('Usuário autenticado:', dados.usuario);

        setTimeout(() => {
            window.location.href = './index.html';
        }, 1000);

    } catch (erro) {
        mensagem.textContent = erro.message;
        console.error('Erro no login:', erro);
    }
});
