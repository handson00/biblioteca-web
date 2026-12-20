exigirLogin();
montarMenu();

const lista = document.getElementById('lista');

// a data de hoje no mesmo formato que vem da API (AAAA-MM-DD)
function hoje() {
  return new Date().toLocaleDateString('sv-SE');
}

async function carregar() {
  let emprestimos;
  try {
    emprestimos = await chamar('GET', '/emprestimos');
  } catch (erro) {
    mostrarMensagem(erro.message, 'erro');
    return;
  }

  lista.innerHTML = '';
  for (const emprestimo of emprestimos) {
    let devolucao = formatarData(emprestimo.data_devolucao);
    let acao = '';
    let classe = '';

    if (!emprestimo.data_devolucao) {
      devolucao = 'Em aberto';
      acao = '<button data-id="' + emprestimo.id + '">Devolver</button>';
      if (emprestimo.data_prevista < hoje()) {
        classe = ' class="atrasado"';
      }
    }

    // a coluna do usuário só aparece para o admin
    let colunaUsuario = '';
    if (ehAdmin()) {
      colunaUsuario = '<td>' + escapar(emprestimo.usuario.nome) + '</td>';
    }

    lista.innerHTML +=
      '<tr>' +
      '<td>' + escapar(emprestimo.livro.titulo) + '</td>' +
      colunaUsuario +
      '<td>' + formatarData(emprestimo.data_emprestimo) + '</td>' +
      '<td' + classe + '>' + formatarData(emprestimo.data_prevista) + '</td>' +
      '<td>' + devolucao + '</td>' +
      '<td>' + acao + '</td>' +
      '</tr>';
  }
}

lista.addEventListener('click', async (evento) => {
  const id = evento.target.dataset.id;
  if (!id) return;

  try {
    await chamar('PUT', '/emprestimos/' + id + '/devolver');
    mostrarMensagem('Livro devolvido com sucesso', 'sucesso');
    carregar();
  } catch (erro) {
    mostrarMensagem(erro.message, 'erro');
  }
});

carregar();
