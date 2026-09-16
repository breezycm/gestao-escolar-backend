require('dotenv').config()
const express = require('express')
const cors = require('cors')
const { syncDatabase } = require('./models')

const app = express()
const PORT = process.env.PORT || 5000

// Middlewares
app.use(cors())
app.use(express.json())

// Importar rotas
const alunoRoutes = require('./routes/alunoRoutes')
const professorRoutes = require('./routes/professorRoutes')
const turmaRoutes = require('./routes/turmaRoutes')
const cursoRoutes = require('./routes/cursoRoutes')

// Usar rotas
app.use('/api/alunos', alunoRoutes)
app.use('/api/professores', professorRoutes)
app.use('/api/turmas', turmaRoutes)
app.use('/api/cursos', cursoRoutes)

// Rota raiz (nova)
app.get('/', (req, res) => {
  res.json({
    message: 'API de Gestão Escolar está rodando!',
    version: '1.0.0',
    endpoints: {
      test: '/api/test',
      alunos: '/api/alunos',
      professores: '/api/professores',
      turmas: '/api/turmas'
    }
  })
})


// Rota de teste (já existente)
app.get('/api/test', (req, res) => {
  res.json({ message: 'API funcionando!' })
})

// Rota de teste
app.get('/api/test', (req, res) => {
  res.json({ message: 'API funcionando!' })
})

// Sincronizar banco e iniciar servidor
const startServer = async () => {
  await syncDatabase()
  app.listen(PORT, () => {
    console.log('[SERVER] Servidor rodando em http://localhost:' + PORT)
    console.log('[TEST]  Teste: http://localhost:' + PORT + '/api/test')
    console.log('[ALUNOS] Alunos: http://localhost:' + PORT + '/api/alunos')
    console.log('[PROFESSORES] Professores: http://localhost:' + PORT + '/api/professores')
    console.log('[TURMAS] Turmas: http://localhost:' + PORT + '/api/turmas')
  })
}

startServer()
