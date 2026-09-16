const express = require('express');
const router = express.Router();
const { Aluno } = require('../models');

router.get('/', async (req, res) => {
  const alunos = await Aluno.findAll();
  res.json(alunos);
});

router.get('/:id', async (req, res) => {
  const aluno = await Aluno.findByPk(req.params.id);
  res.json(aluno);
});

router.post('/', async (req, res) => {
  const aluno = await Aluno.create(req.body);
  res.status(201).json(aluno);
});

router.put('/:id', async (req, res) => {
  const aluno = await Aluno.findByPk(req.params.id);
  if (!aluno) return res.status(404).json({ message: 'Aluno não encontrado' });
  await aluno.update(req.body);
  res.json(aluno);
});

router.delete('/:id', async (req, res) => {
  const aluno = await Aluno.findByPk(req.params.id);
  if (!aluno) return res.status(404).json({ message: 'Aluno não encontrado' });
  await aluno.destroy();
  res.json({ message: 'Aluno removido com sucesso' });
});

module.exports = router;