document.getElementById('form').addEventListener('submit', async (evento) => {
  evento.preventDefault();

  try {
    await chamar('POST', '/auth/cadastro', {
      nome: document.getElementById('nome').value,
      email: document.getElementById('email').value,
      senha: document.getElementById('senha').value
    });
    mostrarMensagem('Cadastro realizado! Redirecionando para o login...', 'sucesso');
    setTimeout(() => {
      location.href = 'index.html';
    }, 1500);
  } catch (erro) {
    mostrarMensagem(erro.message, 'erro');
  }
});
