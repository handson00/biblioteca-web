// funções que todas as telas usam
const API = 'http://localhost:3000';

function pegarToken() {
  return localStorage.getItem('token');
}

function pegarUsuario() {
  return JSON.parse(localStorage.getItem('usuario') || 'null');
}

function ehAdmin() {
  const usuario = pegarUsuario();
  return usuario !== null && usuario.perfil === 'admin';
}

function salvarSessao(token, usuario) {
  localStorage.setItem('token', token);
  localStorage.setItem('usuario', JSON.stringify(usuario));
}

function limparSessao() {
  localStorage.removeItem('token');
  localStorage.removeItem('usuario');
}

// evita que um texto vindo do banco seja interpretado como HTML
function escapar(texto) {
  return String(texto ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// 2026-12-18 vira 18/12/2026
function formatarData(data) {
  if (!data) return '';
  const [ano, mes, dia] = data.split('-');
  return dia + '/' + mes + '/' + ano;
}

// faz a requisição já mandando o token no cabeçalho Authorization
async function chamar(metodo, caminho, corpo) {
  const opcoes = { method: metodo, headers: {} };

  const token = pegarToken();
  if (token) {
    opcoes.headers.Authorization = 'Bearer ' + token;
  }
  if (corpo) {
    opcoes.headers['Content-Type'] = 'application/json';
    opcoes.body = JSON.stringify(corpo);
  }

  let resposta;
  try {
    resposta = await fetch(API + caminho, opcoes);
  } catch (erro) {
    throw new Error('Não foi possível conectar na API');
  }

  const dados = await resposta.json().catch(() => ({}));

  // token vencido ou inválido: volta para o login
  if (resposta.status === 401 && token) {
    limparSessao();
    location.href = 'index.html';
  }
  if (!resposta.ok) {
    throw new Error(dados.erro || 'Erro na requisição');
  }
  return dados;
}

function mostrarMensagem(texto, tipo) {
  const caixa = document.getElementById('mensagem');
  caixa.className = tipo;
  caixa.textContent = texto;
}

// proteção do front: sem token, vai para o login
function exigirLogin() {
  if (!pegarToken() || !pegarUsuario()) {
    location.href = 'index.html';
  }
}

function montarMenu() {
  const usuario = pegarUsuario();
  if (!usuario) return;

  document.getElementById('menu').innerHTML =
    '<a href="livros.html">Livros</a>' +
    '<a href="autores.html">Autores</a>' +
    '<a href="categorias.html">Categorias</a>' +
    '<a href="emprestimos.html">Empréstimos</a>' +
    '<span class="espaco"></span>' +
    '<span>' + escapar(usuario.nome) + ' (' + escapar(usuario.perfil) + ')</span>' +
    '<button id="sair">Sair</button>';

  document.getElementById('sair').addEventListener('click', async () => {
    await chamar('POST', '/auth/logout').catch(() => {});
    limparSessao();
    location.href = 'index.html';
  });

  // quem não é admin não vê os elementos marcados com a classe so-admin
  if (!ehAdmin()) {
    document.querySelectorAll('.so-admin').forEach((el) => {
      el.style.display = 'none';
    });
  }
}
