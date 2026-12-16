const { DataTypes } = require('sequelize');
const sequelize = require('../config/banco');

const Emprestimo = sequelize.define('emprestimos', {
  data_emprestimo: { type: DataTypes.DATEONLY, allowNull: false },
  data_prevista: { type: DataTypes.DATEONLY, allowNull: false },
  data_devolucao: { type: DataTypes.DATEONLY }
});

module.exports = Emprestimo;
