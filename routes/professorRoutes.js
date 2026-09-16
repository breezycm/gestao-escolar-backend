const express = require('express');
const router = express.Router();
const { Professor } = require('../models');

router.get('/', async (req, res) => {
  const professores = await Professor.findAll();
  res.json(professores);
});

router.get('/:id', async (req, res) => {
  const professor = await Professor.findByPk(req.params.id);
  res.json(professor);
});

router.post('/', async (req, res) => {
  const professor = await Professor.create(req.body);
  res.status(201).json(professor);
});

router.put('/:id', async (req, res) => {
  const professor = await Professor.findByPk(req.params.id);
  if (!professor) return res.status(404).json({ message: 'Professor não encontrado' });
  await professor.update(req.body);
  res.json(professor);
});

router.delete('/:id', async (req, res) => {
  const professor = await Professor.findByPk(req.params.id);
  if (!professor) return res.status(404).json({ message: 'Professor não encontrado' });
  await professor.destroy();
  res.json({ message: 'Professor removido com sucesso' });
});

module.exports = router;