import express from 'express'
import { createBlog } from '../controllers/blog.controllers.js'

const router = express.Router()

router.post('/create-blog', createBlog)

export default router
