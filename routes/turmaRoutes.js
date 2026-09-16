const express = require('express');
const router = express.Router();
const { Turma } = require('../models');

router.get('/', async (req, res) => {
  const turmas = await Turma.findAll();
  res.json(turmas);
});

router.get('/:id', async (req, res) => {
  const turma = await Turma.findByPk(req.params.id);
  res.json(turma);
});

router.post('/', async (req, res) => {
  const turma = await Turma.create(req.body);
  res.status(201).json(turma);
});

router.put('/:id', async (req, res) => {
  const turma = await Turma.findByPk(req.params.id);
  if (!turma) return res.status(404).json({ message: 'Turma não encontrada' });
  await turma.update(req.body);
  res.json(turma);
});

router.delete('/:id', async (req, res) => {
  const turma = await Turma.findByPk(req.params.id);
  if (!turma) return res.status(404).json({ message: 'Turma não encontrada' });
  await turma.destroy();
  res.json({ message: 'Turma removida com sucesso' });
});

module.exports = router;