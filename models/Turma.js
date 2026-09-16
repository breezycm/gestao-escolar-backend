const { DataTypes } = require('sequelize'); 
const { sequelize } = require('../config/database'); 
 
const Turma = sequelize.define('Turma', { 
  nome: { type: DataTypes.STRING, allowNull: false }, 
  ano: { type: DataTypes.STRING, allowNull: false }, 
  turno: { type: DataTypes.STRING } 
}, { 
  tableName: 'turmas', 
  timestamps: true 
}); 
 
module.exports = Turma; 
