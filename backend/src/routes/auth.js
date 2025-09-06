import { Router } from 'express'
const router = Router()

// POST /api/auth/login (mock)
router.post('/login', (req, res) => {
  const { email } = req.body
  return res.json({ token: 'fake-token', email })
})

export default router
