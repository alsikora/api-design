import express from 'express'
import authRoutes from './routes/authRoutes.ts'
import userRoutes from './routes/userRoutes.ts'
import habitRoutes from './routes/habitRoutes.ts'
import helmet from 'helmet'
import cors from 'cors'
import morgan from 'morgan'
import { isTest } from '../env.ts'
import { errorHandler } from './middleware/errorHandler.ts'

const app = express()
app.use(helmet())
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(morgan('dev', { skip: () => isTest() }))

app.get('/health', (req, res) => res.json({ status: 'UP' }))

app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/habits', habitRoutes)
app.use('/api/*path', (req, res) => res.status(404).json({
  error: 'Not Found',
  message: `Cannot ${ req.method } ${ req.originalUrl }`,
  timestamp: new Date().toISOString(),
}))

// Global error handler
app.use(errorHandler)

export default app
