import { Router } from 'express'

const router = Router()

router.get('/', (req, res) => {
  res.json({message: 'all habits'}).status(200)
})

router.post('/', (req, res) => {
  res.json({message: 'create habit'}).status(201)
})

router.get('/:id', (req, res) => {
    res.json({message: 'get habit by id'}).status(200)
  },
)

router.delete('/:id', (req, res) => {
  res.json({message: 'delete habit by id'}).status(204)
})

router.post('/:id/complete', (req, res) => {
  res.json({message: 'complete habit by id'}).status(201)
})

export default router

