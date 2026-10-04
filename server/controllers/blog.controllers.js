import User from '../models/user.model.js'
import Blog from '../models/blog.model.js'
import generateFileUrl from '../utils/generateFileUrl.util.js'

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

export const getBlogs = async (req, res) => {
  const { userId } = req.params
  try {
    const user = await User.findById(userId)
    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found',
      })
    } else {
      const blockedUsers = user.blockedList.map((id) => id.toString())
      const blogs = await Blog.find({
        user: { $nin: blockedUsers },
      }).populate(
        'user',
        'username firstName surname profilePicture isEmailVerified',
      )
      res.status(200).json({
        success: true,
        blogs,
      })
    }
  } catch (error) {
    res.status(400)
    throw new Error(error)
  }
}

export const getBlogsByUser = async (req, res) => {
  const { userId } = req.params
  try {
    const user = await User.findById(userId)
    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found',
      })
    } else {
      const blogs = await Blog.find({ user: userId }).populate(
        'user',
        'username firstName surname profilePicture isEmailVerified',
      )
      res.status(200).json({
        success: true,
        blogs,
      })
    }
  } catch (error) {
    res.status(400)
    throw new Error(error)
  }
}

export const updateBlog = async (req, res) => {
  const { blogId } = req.params
  const { caption } = req.body
  try {
    const blog = await Blog.findById(blogId)
    if (!blog) {
      res.status(404).json({
        success: false,
        message: 'Blog not found',
      })
    } else {
      blog.caption = caption
      blog.save()
      res.status(200).json({
        success: true,
        message: 'Blog updated successfully',
        blog,
      })
    }
  } catch (error) {
    res.status(400)
    throw new Error(error)
  }
}

export const deleteBlog = async (req, res) => {
  const { blogId } = req.params
  try {
    const blog = await Blog.findById(blogId)
    const user = await User.findById(blog.user._id)
    if (!blog) {
      res.status(404).json({
        success: false,
        message: 'Blog not found',
      })
    } else if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found',
      })
    } else {
      user.blogs = user.blogs.filter(
        (blogId) => blogId.toString() !== blog._id.toString(),
      )
      await user.save()
      await blog.deleteOne()
      res.status(200).json({
        success: true,
        message: 'blog deleted successfully',
      })
    }
  } catch (error) {
    res.status(400)
    throw new Error(error)
  }
}

export const createBlogWithImages = async (req, res) => {
  const { userId } = req.params
  const { caption } = req.body
  const files = req.files
  try {
    const user = await User.findById(userId)
    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found',
      })
    } else {
      const images = files.map((file) => generateFileUrl(file.filename))
      const newBlog = new Blog({
        user: userId,
        caption,
        images,
      })
      await newBlog.save()
      res.status(201).json({
        success: true,
        message: 'Blog create successfully',
        blog: newBlog,
      })
    }
  } catch (error) {
    res.status(400)
    throw new Error(error)
  }
}

export const likeBlog = async (req, res) => {
  const { blogId } = req.params
  const { userId } = req.body
  try {
    const blog = await Blog.findById(blogId)
    const user = await User.findById(userId)
    if (!blog) {
      res.status(404).json({
        success: false,
        message: 'Blog not found',
      })
    } else if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found',
      })
    } else if (blog.likes.includes(userId)) {
      res.status(400).json({
        success: false,
        message: 'You have already liked this blog',
      })
    } else {
      blog.likes.push(userId)
      await blog.save()
      res.status(200).json({
        success: true,
        message: 'Blog liked successfully',
      })
    }
  } catch (error) {
    res.status(400)
    throw new Error(error)
  }
}

export const unlikeBlog = async (req, res) => {
  const { blogId } = req.params
  const { userId } = req.body
  try {
    const blog = await Blog.findById(blogId)
    const user = await User.findById(userId)
    if (!blog) {
      res.status(404).json({
        success: false,
        message: 'Blog not found',
      })
    } else if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found',
      })
    } else if (!blog.likes.includes(userId)) {
      res.status(400).json({
        success: false,
        message: 'You do not like this blog',
      })
    } else {
      blog.likes = blog.likes.filter((id) => id.toString() !== userId)
      await blog.save()
      res.status(200).json({
        success: true,
        message: 'You no longer like this blog',
      })
    }
  } catch (error) {
    res.status(400)
    throw new Error(error)
  }
}
