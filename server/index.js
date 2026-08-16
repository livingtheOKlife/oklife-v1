import express from 'express'
import dotenv from 'dotenv'
import connectDB from './config/database.config.js'
import { notFound, errorHandler } from './middleware/error.middleware.js'

dotenv.config()

const PORT = process.env.PORT || 8000

const app = express()

app.use('/', () => console.log('Server is Ready!'))

app.use(notFound)
app.use(errorHandler)

app.listen(PORT, () => {
  connectDB()
  console.log(`Server is listening on port: ${PORT}`)
})
