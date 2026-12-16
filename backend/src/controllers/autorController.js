const { Autor } = require('../models');

async function listar(req, res) {
  const autores = await Autor.findAll({ order: [['nome', 'ASC']] });
  res.json(autores);
}

async function buscar(req, res) {
  const autor = await Autor.findByPk(req.params.id);
  if (!autor) {
    return res.status(404).json({ erro: 'Autor não encontrado' });
  }
  res.json(autor);
}

async function criar(req, res) {
  const nome = String((req.body || {}).nome || '').trim();
  const nacionalidade = String((req.body || {}).nacionalidade || '').trim();
  if (!nome) {
    return res.status(400).json({ erro: 'Informe o nome' });
  }

  const autor = await Autor.create({ nome, nacionalidade });
  res.status(201).json(autor);
}

async function atualizar(req, res) {
  const autor = await Autor.findByPk(req.params.id);
  if (!autor) {
    return res.status(404).json({ erro: 'Autor não encontrado' });
  }
  const nome = String((req.body || {}).nome || '').trim();
  const nacionalidade = String((req.body || {}).nacionalidade || '').trim();
  if (!nome) {
    return res.status(400).json({ erro: 'Informe o nome' });
  }

  await autor.update({ nome, nacionalidade });
  res.json(autor);
}

async function excluir(req, res) {
  const autor = await Autor.findByPk(req.params.id);
  if (!autor) {
    return res.status(404).json({ erro: 'Autor não encontrado' });
  }

  await autor.destroy();
  res.json({ mensagem: 'Autor excluído' });
}

module.exports = { listar, buscar, criar, atualizar, excluir };
