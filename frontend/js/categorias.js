exigirLogin();
montarMenu();

const form = document.getElementById('form');
const campoNome = document.getElementById('nome');
const botaoCancelar = document.getElementById('cancelar');
const lista = document.getElementById('lista');

let categorias = [];
let editandoId = null; // null = cadastrando, número = editando

async function carregar() {
  try {
    categorias = await chamar('GET', '/categorias');
  } catch (erro) {
    mostrarMensagem(erro.message, 'erro');
    return;
  }

  lista.innerHTML = '';
  for (const categoria of categorias) {
    let acoes = '';
    if (ehAdmin()) {
      acoes =
        '<td><button data-acao="editar" data-id="' + categoria.id + '">Editar</button> ' +
        '<button data-acao="excluir" data-id="' + categoria.id + '" class="perigo">Excluir</button></td>';
    }
    lista.innerHTML += '<tr><td>' + escapar(categoria.nome) + '</td>' + acoes + '</tr>';
  }
}

function limparForm() {
  editandoId = null;
  form.reset();
  document.getElementById('titulo-form').textContent = 'Nova categoria';
  botaoCancelar.style.display = 'none';
}

form.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  const dados = { nome: campoNome.value };

  try {
    if (editandoId === null) {
      await chamar('POST', '/categorias', dados);
      mostrarMensagem('Categoria cadastrada com sucesso', 'sucesso');
    } else {
      await chamar('PUT', '/categorias/' + editandoId, dados);
      mostrarMensagem('Categoria atualizada com sucesso', 'sucesso');
    }
    limparForm();
    carregar();
  } catch (erro) {
    mostrarMensagem(erro.message, 'erro');
  }
});

botaoCancelar.addEventListener('click', limparForm);

// um único listener para os botões de todas as linhas
lista.addEventListener('click', async (evento) => {
  const botao = evento.target;
  const id = botao.dataset.id;
  if (!id) return;

  if (botao.dataset.acao === 'editar') {
    const categoria = categorias.find((c) => c.id === Number(id));
    editandoId = categoria.id;
    campoNome.value = categoria.nome;
    document.getElementById('titulo-form').textContent = 'Editar categoria';
    botaoCancelar.style.display = 'inline-block';
    window.scrollTo(0, 0);
  }

  if (botao.dataset.acao === 'excluir') {
    if (!confirm('Excluir esta categoria?')) return;
    try {
      await chamar('DELETE', '/categorias/' + id);
      mostrarMensagem('Categoria excluída', 'sucesso');
      carregar();
    } catch (erro) {
      mostrarMensagem(erro.message, 'erro');
    }
  }
});

carregar();
