const { DataTypes } = require('sequelize');
const sequelize = require('../config/banco');

const Categoria = sequelize.define('categorias', {
  nome: { type: DataTypes.STRING(80), allowNull: false, unique: true }
});

module.exports = Categoria;
