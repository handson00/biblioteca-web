// quem já está logado não precisa ver o login
if (pegarToken()) {
  location.href = 'livros.html';
}

document.getElementById('form').addEventListener('submit', async (evento) => {
  evento.preventDefault();

  try {
    const resposta = await chamar('POST', '/auth/login', {
      email: document.getElementById('email').value,
      senha: document.getElementById('senha').value
    });
    salvarSessao(resposta.token, resposta.usuario);
    location.href = 'livros.html';
  } catch (erro) {
    mostrarMensagem(erro.message, 'erro');
  }
});
