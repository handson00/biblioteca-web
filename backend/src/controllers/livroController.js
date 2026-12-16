const { sequelize, Livro, Categoria, Autor, Emprestimo } = require('../models');

// traz junto a categoria e os autores de cada livro
const incluir = [
  { model: Categoria },
  { model: Autor, through: { attributes: [] } }
];

async function contarEmprestados(livroId) {
  return Emprestimo.count({ where: { livro_id: livroId, data_devolucao: null } });
}

async function montarResposta(livro) {
  const dados = livro.toJSON();
  dados.disponiveis = livro.quantidade - (await contarEmprestados(livro.id));
  return dados;
}

// devolve a mensagem de erro, ou null se estiver tudo certo
async function validar(corpo) {
  const { titulo, isbn, ano_publicacao, quantidade, categoria_id, autores } = corpo;

  if (!String(titulo || '').trim() || !String(isbn || '').trim()) {
    return 'Informe o título e o ISBN';
  }
  if (ano_publicacao && !Number.isInteger(Number(ano_publicacao))) {
    return 'Ano de publicação inválido';
  }
  if (!Number.isInteger(Number(quantidade)) || Number(quantidade) < 0) {
    return 'Quantidade inválida';
  }
  if (!categoria_id || !(await Categoria.findByPk(categoria_id))) {
    return 'Categoria inválida';
  }
  if (!Array.isArray(autores) || autores.length === 0) {
    return 'Escolha pelo menos um autor';
  }
  const encontrados = await Autor.count({ where: { id: autores } });
  if (encontrados !== new Set(autores.map(Number)).size) {
    return 'Autor inválido';
  }
  return null;
}

function pegarDados(corpo) {
  return {
    titulo: String(corpo.titulo).trim(),
    isbn: String(corpo.isbn).trim(),
    ano_publicacao: corpo.ano_publicacao || null,
    quantidade: Number(corpo.quantidade),
    categoria_id: corpo.categoria_id
  };
}

async function listar(req, res) {
  const livros = await Livro.findAll({ include: incluir, order: [['titulo', 'ASC']] });
  res.json(await Promise.all(livros.map(montarResposta)));
}

async function buscar(req, res) {
  const livro = await Livro.findByPk(req.params.id, { include: incluir });
  if (!livro) {
    return res.status(404).json({ erro: 'Livro não encontrado' });
  }
  res.json(await montarResposta(livro));
}

async function criar(req, res) {
  const corpo = req.body || {};
  const erro = await validar(corpo);
  if (erro) {
    return res.status(400).json({ erro });
  }

  // transação: se os autores falharem, o livro também não é salvo
  const livro = await sequelize.transaction(async (t) => {
    const novo = await Livro.create(pegarDados(corpo), { transaction: t });
    await novo.setAutores(corpo.autores, { transaction: t });
    return novo;
  });

  await livro.reload({ include: incluir });
  res.status(201).json(await montarResposta(livro));
}

async function atualizar(req, res) {
  const livro = await Livro.findByPk(req.params.id);
  if (!livro) {
    return res.status(404).json({ erro: 'Livro não encontrado' });
  }
  const corpo = req.body || {};
  const erro = await validar(corpo);
  if (erro) {
    return res.status(400).json({ erro });
  }
  if (Number(corpo.quantidade) < (await contarEmprestados(livro.id))) {
    return res.status(400).json({ erro: 'Quantidade menor que o número de livros emprestados' });
  }

  await sequelize.transaction(async (t) => {
    await livro.update(pegarDados(corpo), { transaction: t });
    await livro.setAutores(corpo.autores, { transaction: t });
  });

  await livro.reload({ include: incluir });
  res.json(await montarResposta(livro));
}

async function excluir(req, res) {
  const livro = await Livro.findByPk(req.params.id);
  if (!livro) {
    return res.status(404).json({ erro: 'Livro não encontrado' });
  }

  await livro.destroy();
  res.json({ mensagem: 'Livro excluído' });
}

module.exports = { listar, buscar, criar, atualizar, excluir };
