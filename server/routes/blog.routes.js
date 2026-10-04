import express from 'express'
import upload from '../middleware/upload.middleware.js'
import {
  createBlog,
  createBlogWithImages,
  deleteBlog,
  getBlogs,
  getBlogsByUser,
  likeBlog,
  unlikeBlog,
  updateBlog,
} from '../controllers/blog.controllers.js'

const router = express.Router()

router.post('/create-blog', createBlog)
router.get('/get-blogs/:userId', getBlogs)
router.get('/get-blogs-by-user/:userId', getBlogsByUser)
router.put('/update-blog/:blogId', updateBlog)
router.delete('/delete-blog/:blogId', deleteBlog)
router.post(
  '/create-blog/:userId',
  upload.array('images', 5),
  createBlogWithImages,
)
router.post('/like-blog/:blogId', likeBlog)
router.post('/unlike-blog/:blogId', unlikeBlog)

export default router
