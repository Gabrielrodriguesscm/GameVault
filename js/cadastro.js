
const API_URL = 'http://localhost:3000';

const formulario = document.querySelector('#cadastro-form');
const campoNome = document.querySelector('#nome');
const campoEmail = document.querySelector('#email');
const campoSenha = document.querySelector('#senha');
const mensagem = document.querySelector('#cadastro-mensagem');

formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const nome = campoNome.value.trim();
    const email = campoEmail.value.trim();
    const senha = campoSenha.value;

    mensagem.textContent = 'Criando sua conta...';

    try {
        const resposta = await fetch(`${API_URL}/usuarios`, {
            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                nome,
                email,
                senha
            })
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(
                dados.mensagem || 'Erro ao criar conta.'
            );
        }

        mensagem.textContent = 'Conta criada com sucesso!';

        formulario.reset();

        setTimeout(() => {
            window.location.href = './login.html';
        }, 1500);

    } catch (erro) {
        mensagem.textContent = erro.message;
        console.error('Erro no cadastro:', erro);
    }
});
