const { Aluno } = require('../models')

// 🔥 GET - Listar todos os alunos
const listarAlunos = async (req, res) => {
  try {
    const alunos = await Aluno.findAll()
    res.json(alunos)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// 🔥 GET - Buscar aluno por ID
const buscarAluno = async (req, res) => {
  try {
    const aluno = await Aluno.findByPk(req.params.id)
    if (!aluno) {
      return res.status(404).json({ error: 'Aluno não encontrado' })
    }
    res.json(aluno)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// 🔥 POST - Criar aluno
const criarAluno = async (req, res) => {
  try {
    const aluno = await Aluno.create(req.body)
    res.status(201).json(aluno)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// 🔥 PUT - Atualizar aluno
const atualizarAluno = async (req, res) => {
  try {
    const aluno = await Aluno.findByPk(req.params.id)
    if (!aluno) {
      return res.status(404).json({ error: 'Aluno não encontrado' })
    }
    await aluno.update(req.body)
    res.json(aluno)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// 🔥 DELETE - Remover aluno
const deletarAluno = async (req, res) => {
  try {
    const aluno = await Aluno.findByPk(req.params.id)
    if (!aluno) {
      return res.status(404).json({ error: 'Aluno não encontrado' })
    }
    await aluno.destroy()
    res.json({ message: 'Aluno removido com sucesso!' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

module.exports = {
  listarAlunos,
  buscarAluno,
  criarAluno,
  atualizarAluno,
  deletarAluno
}