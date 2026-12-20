exigirLogin();
montarMenu();

const form = document.getElementById('form');
const campoTitulo = document.getElementById('titulo');
const campoIsbn = document.getElementById('isbn');
const campoAno = document.getElementById('ano');
const campoQuantidade = document.getElementById('quantidade');
const campoCategoria = document.getElementById('categoria');
const campoAutores = document.getElementById('autores');
const botaoCancelar = document.getElementById('cancelar');
const lista = document.getElementById('lista');

let livros = [];
let editandoId = null;

// preenche os selects do formulário (só o admin usa o formulário)
async function carregarOpcoes() {
  if (!ehAdmin()) return;
  try {
    const categorias = await chamar('GET', '/categorias');
    const autores = await chamar('GET', '/autores');

    campoCategoria.innerHTML = '';
    for (const categoria of categorias) {
      campoCategoria.innerHTML += '<option value="' + categoria.id + '">' + escapar(categoria.nome) + '</option>';
    }
    campoAutores.innerHTML = '';
    for (const autor of autores) {
      campoAutores.innerHTML += '<option value="' + autor.id + '">' + escapar(autor.nome) + '</option>';
    }
  } catch (erro) {
    mostrarMensagem(erro.message, 'erro');
  }
}

async function carregar() {
  try {
    livros = await chamar('GET', '/livros');
  } catch (erro) {
    mostrarMensagem(erro.message, 'erro');
    return;
  }

  lista.innerHTML = '';
  for (const livro of livros) {
    const nomesAutores = livro.autores.map((a) => a.nome).join(', ');

    let botoes = '<button data-acao="emprestar" data-id="' + livro.id + '">Emprestar</button> ';
    if (ehAdmin()) {
      botoes +=
        '<button data-acao="editar" data-id="' + livro.id + '" class="cinza">Editar</button> ' +
        '<button data-acao="excluir" data-id="' + livro.id + '" class="perigo">Excluir</button>';
    }

    lista.innerHTML +=
      '<tr>' +
      '<td>' + escapar(livro.titulo) + '</td>' +
      '<td>' + escapar(nomesAutores) + '</td>' +
      '<td>' + escapar(livro.categoria.nome) + '</td>' +
      '<td>' + livro.disponiveis + ' de ' + livro.quantidade + '</td>' +
      '<td>' + botoes + '</td>' +
      '</tr>';
  }
}

function limparForm() {
  editandoId = null;
  form.reset();
  document.getElementById('titulo-form').textContent = 'Novo livro';
  botaoCancelar.style.display = 'none';
}

form.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const dados = {
    titulo: campoTitulo.value,
    isbn: campoIsbn.value,
    ano_publicacao: campoAno.value,
    quantidade: campoQuantidade.value,
    categoria_id: campoCategoria.value,
    autores: Array.from(campoAutores.selectedOptions).map((op) => Number(op.value))
  };

  try {
    if (editandoId === null) {
      await chamar('POST', '/livros', dados);
      mostrarMensagem('Livro cadastrado com sucesso', 'sucesso');
    } else {
      await chamar('PUT', '/livros/' + editandoId, dados);
      mostrarMensagem('Livro atualizado com sucesso', 'sucesso');
    }
    limparForm();
    carregar();
  } catch (erro) {
    mostrarMensagem(erro.message, 'erro');
  }
});

botaoCancelar.addEventListener('click', limparForm);

lista.addEventListener('click', async (evento) => {
  const botao = evento.target;
  const id = botao.dataset.id;
  if (!id) return;

  if (botao.dataset.acao === 'emprestar') {
    try {
      await chamar('POST', '/emprestimos', { livro_id: Number(id) });
      mostrarMensagem('Empréstimo realizado! Devolução em 7 dias.', 'sucesso');
      carregar();
    } catch (erro) {
      mostrarMensagem(erro.message, 'erro');
    }
  }

  if (botao.dataset.acao === 'editar') {
    const livro = livros.find((l) => l.id === Number(id));
    editandoId = livro.id;
    campoTitulo.value = livro.titulo;
    campoIsbn.value = livro.isbn;
    campoAno.value = livro.ano_publicacao || '';
    campoQuantidade.value = livro.quantidade;
    campoCategoria.value = livro.categoria_id;

    const idsAutores = livro.autores.map((a) => a.id);
    for (const opcao of campoAutores.options) {
      opcao.selected = idsAutores.includes(Number(opcao.value));
    }

    document.getElementById('titulo-form').textContent = 'Editar livro';
    botaoCancelar.style.display = 'inline-block';
    window.scrollTo(0, 0);
  }

  if (botao.dataset.acao === 'excluir') {
    if (!confirm('Excluir este livro?')) return;
    try {
      await chamar('DELETE', '/livros/' + id);
      mostrarMensagem('Livro excluído', 'sucesso');
      carregar();
    } catch (erro) {
      mostrarMensagem(erro.message, 'erro');
    }
  }
});

carregarOpcoes();
carregar();
