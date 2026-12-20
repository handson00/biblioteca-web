exigirLogin();
montarMenu();

const form = document.getElementById('form');
const campoNome = document.getElementById('nome');
const campoNacionalidade = document.getElementById('nacionalidade');
const botaoCancelar = document.getElementById('cancelar');
const lista = document.getElementById('lista');

let autores = [];
let editandoId = null;

async function carregar() {
  try {
    autores = await chamar('GET', '/autores');
  } catch (erro) {
    mostrarMensagem(erro.message, 'erro');
    return;
  }

  lista.innerHTML = '';
  for (const autor of autores) {
    let acoes = '';
    if (ehAdmin()) {
      acoes =
        '<td><button data-acao="editar" data-id="' + autor.id + '">Editar</button> ' +
        '<button data-acao="excluir" data-id="' + autor.id + '" class="perigo">Excluir</button></td>';
    }
    lista.innerHTML +=
      '<tr><td>' + escapar(autor.nome) + '</td><td>' + escapar(autor.nacionalidade) + '</td>' + acoes + '</tr>';
  }
}

function limparForm() {
  editandoId = null;
  form.reset();
  document.getElementById('titulo-form').textContent = 'Novo autor';
  botaoCancelar.style.display = 'none';
}

form.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  const dados = { nome: campoNome.value, nacionalidade: campoNacionalidade.value };

  try {
    if (editandoId === null) {
      await chamar('POST', '/autores', dados);
      mostrarMensagem('Autor cadastrado com sucesso', 'sucesso');
    } else {
      await chamar('PUT', '/autores/' + editandoId, dados);
      mostrarMensagem('Autor atualizado com sucesso', 'sucesso');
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

  if (botao.dataset.acao === 'editar') {
    const autor = autores.find((a) => a.id === Number(id));
    editandoId = autor.id;
    campoNome.value = autor.nome;
    campoNacionalidade.value = autor.nacionalidade || '';
    document.getElementById('titulo-form').textContent = 'Editar autor';
    botaoCancelar.style.display = 'inline-block';
    window.scrollTo(0, 0);
  }

  if (botao.dataset.acao === 'excluir') {
    if (!confirm('Excluir este autor?')) return;
    try {
      await chamar('DELETE', '/autores/' + id);
      mostrarMensagem('Autor excluído', 'sucesso');
      carregar();
    } catch (erro) {
      mostrarMensagem(erro.message, 'erro');
    }
  }
});

carregar();
