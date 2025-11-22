import type { NextFunction, Request, Response } from 'express'

export class APIError extends Error {
  status: number
  name: string
  message: string

  constructor(message: string, name: string, status: number) {
    super()
    this.message = message
    this.name = name
    this.status = status
  }
}

export const errorHandler = (err: APIError, req: Request, res: Response, next: NextFunction) => {
  let statusCode = err.status || 500
  let message = err.message || 'Internal Server Error'

  if (err.name === 'ValidationError') {
    statusCode = 400
    message = 'Validation failed'
  }

  if (err.name === 'UnauthorizedError') {
    statusCode = 401
    message = 'Unauthorized'
  }

  return res.status(statusCode).json({ error: message })
}