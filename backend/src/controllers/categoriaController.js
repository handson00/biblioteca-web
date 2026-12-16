const { Categoria } = require('../models');

async function listar(req, res) {
  const categorias = await Categoria.findAll({ order: [['nome', 'ASC']] });
  res.json(categorias);
}

async function buscar(req, res) {
  const categoria = await Categoria.findByPk(req.params.id);
  if (!categoria) {
    return res.status(404).json({ erro: 'Categoria não encontrada' });
  }
  res.json(categoria);
}

async function criar(req, res) {
  const nome = String((req.body || {}).nome || '').trim();
  if (!nome) {
    return res.status(400).json({ erro: 'Informe o nome' });
  }

  const categoria = await Categoria.create({ nome });
  res.status(201).json(categoria);
}

async function atualizar(req, res) {
  const categoria = await Categoria.findByPk(req.params.id);
  if (!categoria) {
    return res.status(404).json({ erro: 'Categoria não encontrada' });
  }
  const nome = String((req.body || {}).nome || '').trim();
  if (!nome) {
    return res.status(400).json({ erro: 'Informe o nome' });
  }

  await categoria.update({ nome });
  res.json(categoria);
}

async function excluir(req, res) {
  const categoria = await Categoria.findByPk(req.params.id);
  if (!categoria) {
    return res.status(404).json({ erro: 'Categoria não encontrada' });
  }

  await categoria.destroy();
  res.json({ mensagem: 'Categoria excluída' });
}

module.exports = { listar, buscar, criar, atualizar, excluir };
