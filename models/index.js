const { sequelize } = require('../config/database');
const Aluno = require('./Aluno');
const Professor = require('./Professor');
const Turma = require('./Turma');
const Curso = require('./Curso');

const syncDatabase = async () => {
  try {
    // Usando alter: true em vez de force: true
    await sequelize.sync({ alter: true });
    console.log('✅ Tabelas sincronizadas com sucesso! (alter: true)');
  } catch (error) {
    console.error('❌ Erro ao sincronizar tabelas:', error.message);
  }
};

module.exports = {
  sequelize,
  Aluno,
  Professor,
  Turma,
  Curso,
  syncDatabase
};