// pega os erros das rotas para o servidor não cair
function erros(erro, req, res, next) {
  if (erro.type === 'entity.parse.failed') {
    return res.status(400).json({ erro: 'JSON inválido' });
  }
  if (erro.name === 'SequelizeUniqueConstraintError') {
    return res.status(400).json({ erro: 'Registro já cadastrado' });
  }
  if (erro.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(400).json({ erro: 'Registro em uso ou relacionado a algo que não existe' });
  }

  if (erro.name === 'SequelizeDatabaseError') {
    console.log(erro.message);
    return res.status(400).json({ erro: 'Dados inválidos' });
  }

  console.log(erro);
  res.status(500).json({ erro: 'Erro interno no servidor' });
}

module.exports = erros;
