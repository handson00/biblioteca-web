const sequelize = require('../config/banco');
const Usuario = require('./Usuario');
const Categoria = require('./Categoria');
const Autor = require('./Autor');
const Livro = require('./Livro');
const Emprestimo = require('./Emprestimo');

// 1:N
const fkCategoria = { foreignKey: { name: 'categoria_id', allowNull: false }, onDelete: 'RESTRICT' };
Categoria.hasMany(Livro, fkCategoria);
Livro.belongsTo(Categoria, fkCategoria);

const fkUsuario = { foreignKey: { name: 'usuario_id', allowNull: false }, onDelete: 'RESTRICT' };
Usuario.hasMany(Emprestimo, fkUsuario);
Emprestimo.belongsTo(Usuario, fkUsuario);

const fkLivro = { foreignKey: { name: 'livro_id', allowNull: false }, onDelete: 'RESTRICT' };
Livro.hasMany(Emprestimo, fkLivro);
Emprestimo.belongsTo(Livro, fkLivro);

// N:N (cria a tabela livro_autor)
Livro.belongsToMany(Autor, { through: 'livro_autor', foreignKey: 'livro_id', otherKey: 'autor_id', onDelete: 'CASCADE' });
Autor.belongsToMany(Livro, { through: 'livro_autor', foreignKey: 'autor_id', otherKey: 'livro_id', onDelete: 'RESTRICT' });

module.exports = { sequelize, Usuario, Categoria, Autor, Livro, Emprestimo };
