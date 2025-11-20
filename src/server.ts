import express from 'express'
import authRoutes from './routes/authRoutes.ts'
import userRoutes from './routes/userRoutes.ts'
import habitRoutes from './routes/habitRoutes.ts'

const app = express()

app.get('/health', (req, res) => res.json({status: 'UP'}))

app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/habits', habitRoutes)
app.use('/api/*path', (req, res) => res.status(404).json({
  error: 'Not Found',
  message: `Cannot ${req.method} ${req.originalUrl}`,
  timestamp: new Date().toISOString()
}))

export default app
