import { Router } from 'express'
import { z } from 'zod'
import { validateBody, validateParams } from '../middleware/validation.ts'

const habitSchema = z.object({
  name: z.string(),
})

const completeParamsSchema = z.object({
  id: z.string().min(1),
})

const router = Router()

router.get('/', (req, res) => {
  res.json({message: 'all habits'}).status(200)
})

router.post('/', validateBody(habitSchema), (req, res) => {
  res.json({message: 'create habit'}).status(201)
})

router.get('/:id', (req, res) => {
    res.json({message: 'get habit by id'}).status(200)
  },
)

router.delete('/:id', validateParams(completeParamsSchema), (req, res) => {
  res.json({message: 'delete habit by id'}).status(204)
})

router.post(
  '/:id/complete',
  validateParams(completeParamsSchema),
  validateBody(habitSchema),
  (req, res) => {
    res.json({message: 'complete habit by id'}).status(201)
  })

export default router

