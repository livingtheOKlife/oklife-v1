import User from '../models/user.model.js'
import Blog from '../models/blog.model.js'

export const createBlog = async (req, res) => {
  const { userId, caption } = req.body
  try {
    const user = await User.findById(userId)
    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found',
      })
    } else {
      const newBlog = new Blog({
        user: userId,
        caption,
      })
      await newBlog.save()
      user.blogs.push(newBlog._id)
      await user.save()
      res.status(201).json({
        success: true,
        message: 'Blog created successfully',
        blog: newBlog,
      })
    }
  } catch (error) {
    res.status(400)
    throw new Error(error)
  }
}
