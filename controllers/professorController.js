const { Professor } = require('../models')

const listarProfessores = async (req, res) => {
  try {
    const professores = await Professor.findAll()
    res.json(professores)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

const criarProfessor = async (req, res) => {
  try {
    const professor = await Professor.create(req.body)
    res.status(201).json(professor)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

const deletarProfessor = async (req, res) => {
  try {
    await Professor.destroy({ where: { id: req.params.id } })
    res.json({ message: 'Professor removido!' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

module.exports = { listarProfessores, criarProfessor, deletarProfessor }