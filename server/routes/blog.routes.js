import express from 'express'
import {
  createBlog,
  deleteBlog,
  getBlogs,
  getBlogsByUser,
  updateBlog,
} from '../controllers/blog.controllers.js'

const router = express.Router()

router.post('/create-blog', createBlog)
router.get('/get-blogs/:userId', getBlogs)
router.get('/get-blogs-by-user/:userId', getBlogsByUser)
router.put('/update-blog/:blogId', updateBlog)
router.delete('/delete-blog/:blogId', deleteBlog)

export default router
