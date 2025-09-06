import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import pedidosRouter from './routes/pedidos.js'
import authRouter from './routes/auth.js'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

app.get('/', (req, res) => res.json({ ok: true, status: 'API online' }))
app.use('/api/pedidos', pedidosRouter)
app.use('/api/auth', authRouter)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log('API ouvindo na porta', PORT))
