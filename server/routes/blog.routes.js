import express from 'express'
import { createBlog, getBlogs } from '../controllers/blog.controllers.js'

const router = express.Router()

router.post('/create-blog', createBlog)
router.get('/get-blogs/:userId', getBlogs)

export default router
