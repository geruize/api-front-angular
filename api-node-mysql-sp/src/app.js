import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import dotenv from 'dotenv'
import clientesRouter from './routes/clientes.routes.js'

dotenv.config()

const app = express()
app.use(helmet())
app.use(cors())
app.use(express.json())

app.get('/', (_req, res) => {
  res.json({ ok: true, name: 'api-node-mysql-sp', version: '1.0.0' })
})

app.use('/api/clientes', clientesRouter)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`API escuchando en http://localhost:${PORT}`)
})
