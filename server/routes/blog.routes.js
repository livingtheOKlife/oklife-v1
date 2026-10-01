import express from 'express'
import {
  createBlog,
  getBlogs,
  getBlogsByUser,
} from '../controllers/blog.controllers.js'

const router = express.Router()

router.post('/create-blog', createBlog)
router.get('/get-blogs/:userId', getBlogs)
router.get('/get-blogs-by-user/:userId', getBlogsByUser)

export default router
