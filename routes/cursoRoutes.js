const express = require('express');
const router = express.Router();
const { 
  listarCursos, 
  buscarCurso, 
  criarCurso, 
  atualizarCurso, 
  deletarCurso 
} = require('../controllers/cursoController');

router.get('/', listarCursos);
router.get('/:id', buscarCurso);
router.post('/', criarCurso);
router.put('/:id', atualizarCurso);
router.delete('/:id', deletarCurso);

module.exports = router;