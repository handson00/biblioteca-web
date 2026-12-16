const { DataTypes } = require('sequelize');
const sequelize = require('../config/banco');

const Autor = sequelize.define('autores', {
  nome: { type: DataTypes.STRING(120), allowNull: false },
  nacionalidade: { type: DataTypes.STRING(60) }
});

module.exports = Autor;
