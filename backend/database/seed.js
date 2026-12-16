// cria o banco, as tabelas e os dados de teste
// atenção: apaga as tabelas que já existirem
require('dotenv').config({ quiet: true });
const mariadb = require('mariadb');
const bcrypt = require('bcryptjs');
const { sequelize, Usuario, Categoria, Autor, Livro, Emprestimo } = require('../src/models');

async function criarBanco() {
  const conexao = await mariadb.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
  });
  await conexao.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME} CHARACTER SET utf8mb4`);
  await conexao.end();
}

async function popular() {
  await criarBanco();
  await sequelize.sync({ force: true });

  await Usuario.create({ nome: 'Administrador', email: 'admin@biblioteca.com', senha_hash: await bcrypt.hash('admin123', 10), perfil: 'admin' });
  const aluno = await Usuario.create({ nome: 'Aluno Teste', email: 'aluno@biblioteca.com', senha_hash: await bcrypt.hash('aluno123', 10) });

  const romance = await Categoria.create({ nome: 'Romance' });
  const fantasia = await Categoria.create({ nome: 'Fantasia' });
  const tecnologia = await Categoria.create({ nome: 'Tecnologia' });

  const machado = await Autor.create({ nome: 'Machado de Assis', nacionalidade: 'Brasileira' });
  const gaiman = await Autor.create({ nome: 'Neil Gaiman', nacionalidade: 'Inglesa' });
  const pratchett = await Autor.create({ nome: 'Terry Pratchett', nacionalidade: 'Inglesa' });
  const martin = await Autor.create({ nome: 'Robert C. Martin', nacionalidade: 'Americana' });

  const dom = await Livro.create({ titulo: 'Dom Casmurro', isbn: '9780000000001', ano_publicacao: 1899, quantidade: 3, categoria_id: romance.id });
  const belas = await Livro.create({ titulo: 'Belas Maldições', isbn: '9780000000002', ano_publicacao: 1990, quantidade: 2, categoria_id: fantasia.id });
  const codigo = await Livro.create({ titulo: 'Código Limpo', isbn: '9780000000003', ano_publicacao: 2008, quantidade: 1, categoria_id: tecnologia.id });

  await dom.addAutores(machado);
  await belas.addAutores([gaiman, pratchett]);
  await codigo.addAutores(martin);

  await Emprestimo.create({ usuario_id: aluno.id, livro_id: dom.id, data_emprestimo: '2026-11-20', data_prevista: '2026-11-27', data_devolucao: '2026-11-25' });
  await Emprestimo.create({ usuario_id: aluno.id, livro_id: codigo.id, data_emprestimo: '2026-12-05', data_prevista: '2026-12-12' });

  console.log('Banco criado com os dados de teste.');
  await sequelize.close();
}

popular().catch(async (erro) => {
  console.log('Erro no seed:', erro.message);
  await sequelize.close();
  process.exit(1);
});
