import { Router } from 'express'

const router = Router();

router.post('/login', (req, res) => {
  res.json({message: 'login'}).status(201)
})

router.post('/register', (req, res) => {
  res.json({message: 'register'}).status(201)
})

export default router