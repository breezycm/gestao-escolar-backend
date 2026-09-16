const { Turma } = require('../models')

const listarTurmas = async (req, res) => {
  try {
    const turmas = await Turma.findAll()
    res.json(turmas)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

const criarTurma = async (req, res) => {
  try {
    const turma = await Turma.create(req.body)
    res.status(201).json(turma)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

module.exports = { listarTurmas, criarTurma }