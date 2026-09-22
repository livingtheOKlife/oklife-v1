import express from 'express'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser'
import path from 'path'
import connectDB from './config/database.config.js'
import { notFound, errorHandler } from './middleware/error.middleware.js'
import authRoutes from './routes/auth.routes.js'
import userRoutes from './routes/user.routes.js'
import blogRoutes from './routes/blog.routes.js'

dotenv.config()

const PORT = process.env.PORT || 8000

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(
  '/storage',
  express.static(path.join(process.cwd(), 'server', 'storage')),
)

app.use('/api/auth', authRoutes)
app.use('/api/user', userRoutes)
app.use('/api/blog', blogRoutes)

app.get('/', () => console.log('Server is Ready!'))

app.use(notFound)
app.use(errorHandler)

app.listen(PORT, () => {
  connectDB()
  console.log(`Server is listening on port: ${PORT}`)
})
