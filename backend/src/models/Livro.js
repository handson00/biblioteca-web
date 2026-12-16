const { DataTypes } = require('sequelize');
const sequelize = require('../config/banco');

const Livro = sequelize.define('livros', {
  titulo: { type: DataTypes.STRING(200), allowNull: false },
  isbn: { type: DataTypes.STRING(20), allowNull: false, unique: true },
  ano_publicacao: { type: DataTypes.INTEGER },
  quantidade: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 }
});

module.exports = Livro;
