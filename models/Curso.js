const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Curso = sequelize.define('Curso', {
  nome: { type: DataTypes.STRING, allowNull: false },
  cargaHoraria: { type: DataTypes.INTEGER, allowNull: false },
  nivel: { type: DataTypes.STRING, allowNull: false } // Ex: Básico, Intermediário, Avançado
}, {
  tableName: 'cursos',
  timestamps: true
});

module.exports = Curso;