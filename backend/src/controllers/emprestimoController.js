const { Emprestimo, Livro, Usuario } = require('../models');

// data no formato AAAA-MM-DD
function formatar(data) {
  return data.toLocaleDateString('sv-SE');
}

// o admin vê todos, o usuário só os dele
async function listar(req, res) {
  const filtro = req.usuario.perfil === 'admin' ? {} : { usuario_id: req.usuario.id };

  const emprestimos = await Emprestimo.findAll({
    where: filtro,
    include: [
      { model: Livro, attributes: ['id', 'titulo'] },
      { model: Usuario, attributes: ['id', 'nome'] }
    ],
    order: [['id', 'DESC']]
  });
  res.json(emprestimos);
}

async function criar(req, res) {
  const { livro_id } = req.body || {};
  const livro = livro_id ? await Livro.findByPk(livro_id) : null;
  if (!livro) {
    return res.status(404).json({ erro: 'Livro não encontrado' });
  }

  const jaTem = await Emprestimo.findOne({
    where: { livro_id: livro.id, usuario_id: req.usuario.id, data_devolucao: null }
  });
  if (jaTem) {
    return res.status(400).json({ erro: 'Você já está com este livro' });
  }

  const emprestados = await Emprestimo.count({ where: { livro_id: livro.id, data_devolucao: null } });
  if (emprestados >= livro.quantidade) {
    return res.status(400).json({ erro: 'Livro indisponível' });
  }

  const hoje = new Date();
  const prevista = new Date();
  prevista.setDate(hoje.getDate() + 7);

  const emprestimo = await Emprestimo.create({
    usuario_id: req.usuario.id,
    livro_id: livro.id,
    data_emprestimo: formatar(hoje),
    data_prevista: formatar(prevista)
  });
  res.status(201).json(emprestimo);
}

async function devolver(req, res) {
  const emprestimo = await Emprestimo.findByPk(req.params.id);
  if (!emprestimo) {
    return res.status(404).json({ erro: 'Empréstimo não encontrado' });
  }
  if (req.usuario.perfil !== 'admin' && emprestimo.usuario_id !== req.usuario.id) {
    return res.status(403).json({ erro: 'Acesso negado' });
  }
  if (emprestimo.data_devolucao) {
    return res.status(400).json({ erro: 'Este livro já foi devolvido' });
  }

  await emprestimo.update({ data_devolucao: formatar(new Date()) });
  res.json(emprestimo);
}

module.exports = { listar, criar, devolver };
