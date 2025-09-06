import { Router } from 'express'
// import { pool } from '../db.js' // Descomente quando configurar MySQL

const router = Router()

let fakeId = 1
const pedidosMemoria = []

// POST /api/pedidos
router.post('/', async (req, res) => {
  const { itens = [], fornecedor = '' } = req.body
  // Exemplo com memória (sem BD)
  const novo = { id: fakeId++, itens, fornecedor, data: new Date().toISOString() }
  pedidosMemoria.push(novo)
  return res.status(201).json(novo)

  // Exemplo com MySQL (quando for usar DB):
  // const [result] = await pool.execute('INSERT INTO pedidos (usuario_id, data, status) VALUES (?, NOW(), ?)', [1, 'ENVIADO'])
  // res.status(201).json({ id: result.insertId })
})

// GET /api/pedidos
router.get('/', async (_req, res) => {
  return res.json(pedidosMemoria)
})

export default router
