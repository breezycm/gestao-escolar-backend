const { Curso } = require('../models');

exports.listarCursos = async (req, res) => {
  const cursos = await Curso.findAll();
  res.json(cursos);
};

exports.buscarCurso = async (req, res) => {
  const curso = await Curso.findByPk(req.params.id);
  res.json(curso);
};

exports.criarCurso = async (req, res) => {
  const curso = await Curso.create(req.body);
  res.status(201).json(curso);
};

exports.atualizarCurso = async (req, res) => {
  const curso = await Curso.findByPk(req.params.id);
  if (!curso) return res.status(404).json({ message: 'Curso não encontrado' });
  await curso.update(req.body);
  res.json(curso);
};

exports.deletarCurso = async (req, res) => {
  const curso = await Curso.findByPk(req.params.id);
  if (!curso) return res.status(404).json({ message: 'Curso não encontrado' });
  await curso.destroy();
  res.json({ message: 'Curso removido com sucesso' });
};