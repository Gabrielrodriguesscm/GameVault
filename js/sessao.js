export function obterToken() {
    return sessionStorage.getItem('token');
}

export function obterUsuario() {
    const usuario = sessionStorage.getItem('usuario');

    return usuario ? JSON.parse(usuario) : null;
}

export function encerrarSessao() {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('usuario');

    window.location.href = './login.html';
}