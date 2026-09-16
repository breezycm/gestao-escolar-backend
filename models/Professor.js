const { DataTypes } = require('sequelize'); 
const { sequelize } = require('../config/database'); 
 
const Professor = sequelize.define('Professor', { 
  nome: { type: DataTypes.STRING, allowNull: false }, 
  email: { type: DataTypes.STRING, allowNull: false }, 
  telefone: DataTypes.STRING, 
  especialidade: DataTypes.STRING 
}, { 
  tableName: 'professores', 
  timestamps: true 
}); 
 
module.exports = Professor; 
