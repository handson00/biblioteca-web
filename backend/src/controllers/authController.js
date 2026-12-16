const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Usuario } = require('../models');

async function cadastrar(req, res) {
  const { nome, email, senha } = req.body || {};

  if (!nome || !email || !senha) {
    return res.status(400).json({ erro: 'Preencha nome, e-mail e senha' });
  }
  if (!String(email).includes('@')) {
    return res.status(400).json({ erro: 'E-mail inválido' });
  }
  if (String(senha).length < 6) {
    return res.status(400).json({ erro: 'A senha precisa ter pelo menos 6 caracteres' });
  }

  const existe = await Usuario.findOne({ where: { email: String(email) } });
  if (existe) {
    return res.status(400).json({ erro: 'E-mail já cadastrado' });
  }

  // o perfil não vem do formulário, senão qualquer um viraria admin
  const usuario = await Usuario.create({
    nome: String(nome),
    email: String(email),
    senha_hash: await bcrypt.hash(String(senha), 10)
  });

  res.status(201).json({ id: usuario.id, nome: usuario.nome, email: usuario.email });
}

async function login(req, res) {
  const { email, senha } = req.body || {};

  if (!email || !senha) {
    return res.status(400).json({ erro: 'Informe e-mail e senha' });
  }

  const usuario = await Usuario.findOne({ where: { email: String(email) } });
  if (!usuario || !(await bcrypt.compare(String(senha), usuario.senha_hash))) {
    return res.status(401).json({ erro: 'E-mail ou senha incorretos' });
  }

  const token = jwt.sign(
    { id: usuario.id, perfil: usuario.perfil },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );

  res.json({ token, usuario: { id: usuario.id, nome: usuario.nome, perfil: usuario.perfil } });
}

// com JWT o servidor não guarda sessão: o front apaga o token
function logout(req, res) {
  res.json({ mensagem: 'Logout realizado' });
}

async function eu(req, res) {
  const usuario = await Usuario.findByPk(req.usuario.id, {
    attributes: ['id', 'nome', 'email', 'perfil']
  });
  if (!usuario) {
    return res.status(404).json({ erro: 'Usuário não encontrado' });
  }
  res.json(usuario);
}

module.exports = { cadastrar, login, logout, eu };
