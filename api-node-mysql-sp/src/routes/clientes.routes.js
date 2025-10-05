import { Router } from 'express'
import { getPool } from '../db.js'

const router = Router()

// GET /api/clientes
router.get('/', async (_req, res) => {
  try {
    const pool = getPool()
    const [rows] = await pool.query('CALL spCliente_Listar()')
    res.json(rows[0] || [])
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Error al listar clientes' })
  }
})

// GET /api/clientes/→id
router.get('/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10)
  if (Number.isNaN(id)) return res.status(400).json({ error: 'Id inválido' })
  try {
    const pool = getPool()
    const [rows] = await pool.query('CALL spCliente_Obtener(?)', [id])
    const data = rows[0] || []
    if (!data.length) return res.status(404).json({ error: 'No encontrado' })
    res.json(data[0])
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Error al obtener cliente' })
  }
})

// POST /api/clientes
router.post('/', async (req, res) => {
  const { nombre, email } = req.body || {}
  if (!nombre || !email) return res.status(400).json({ error: 'nombre y email son requeridos' })
  try {
    const pool = getPool()
    const [rows] = await pool.query('CALL spCliente_Crear(?, ?)', [nombre, email])
    const data = rows[0] || []
    const id = data[0]?.id
    res.status(201).json({ id, nombre, email })
  } catch (err) {
    console.error(err)
    if (err && err.errno === 1644) { // SIGNAL SQLSTATE '45000'
      const msg = err.sqlMessage || err.message || ''
      if (msg.includes('UNIQUE_EMAIL')) {
        return res.status(409).json({ error: 'Email ya existe' })
      }
    }
    res.status(500).json({ error: 'Error al crear cliente' })
  }
})

// PUT /api/clientes/→id
router.put('/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10)
  const { nombre, email } = req.body || {}
  if (Number.isNaN(id)) return res.status(400).json({ error: 'Id inválido' })
  if (!nombre || !email) return res.status(400).json({ error: 'nombre y email son requeridos' })
  try {
    const pool = getPool()
    const [rows] = await pool.query('CALL spCliente_Actualizar(?, ?, ?)', [id, nombre, email])
    const data = rows[0] || []
    const affected = data[0]?.affected || 0
    if (!affected) return res.status(404).json({ error: 'No encontrado' })
    res.json({ id, nombre, email })
  } catch (err) {
    console.error(err)
    if (err && err.errno === 1644) {
      const msg = err.sqlMessage || err.message || ''
      if (msg.includes('UNIQUE_EMAIL')) {
        return res.status(409).json({ error: 'Email ya existe' })
      }
    }
    res.status(500).json({ error: 'Error al actualizar cliente' })
  }
})

// DELETE /api/clientes/:id
router.delete('/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10)
  if (Number.isNaN(id)) return res.status(400).json({ error: 'Id inválido' })
  try {
    const pool = getPool()
    const [rows] = await pool.query('CALL spCliente_Eliminar(?)', [id])
    const data = rows[0] || []
    const affected = data[0]?.affected || 0
    if (!affected) return res.status(404).json({ error: 'No encontrado' })
    res.status(204).send()
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Error al eliminar cliente' })
  }
})

export default router
