const { DataTypes } = require('sequelize')
const { sequelize } = require('../config/database')
const Aluno = require('./Aluno')
const Turma = require('./Turma')

const Matricula = sequelize.define('Matricula', {
  id: { 
    type: DataTypes.INTEGER, 
    primaryKey: true, 
    autoIncrement: true 
  },
  data_matricula: { 
    type: DataTypes.DATE, 
    defaultValue: DataTypes.NOW 
  },
  status: { 
    type: DataTypes.ENUM('Ativa', 'Trancada', 'Concluída'), 
    defaultValue: 'Ativa' 
  }
}, {
  timestamps: true,
  tableName: 'matriculas'
})

// 🔥 RELACIONAMENTOS
Aluno.hasMany(Matricula, { foreignKey: 'aluno_id' })
Matricula.belongsTo(Aluno, { foreignKey: 'aluno_id' })

Turma.hasMany(Matricula, { foreignKey: 'turma_id' })
Matricula.belongsTo(Turma, { foreignKey: 'turma_id' })

module.exports = Matricula