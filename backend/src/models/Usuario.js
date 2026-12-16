const { DataTypes } = require('sequelize');
const sequelize = require('../config/banco');

const Usuario = sequelize.define('usuarios', {
  nome: { type: DataTypes.STRING(100), allowNull: false },
  email: { type: DataTypes.STRING(150), allowNull: false, unique: true },
  senha_hash: { type: DataTypes.STRING, allowNull: false },
  perfil: {
    type: DataTypes.ENUM('admin', 'usuario'),
    allowNull: false,
    defaultValue: 'usuario'
  }
});

module.exports = Usuario;
