const { DataTypes } = require('sequelize'); 
const { sequelize } = require('../config/database'); 
 
const Aluno = sequelize.define('Aluno', { 
  nome: { type: DataTypes.STRING, allowNull: false }, 
  email: { type: DataTypes.STRING, allowNull: false }, 
  telefone: DataTypes.STRING, 
  endereco: DataTypes.STRING 
}, { 
  tableName: 'alunos', 
  timestamps: true 
}); 
 
module.exports = Aluno; 
