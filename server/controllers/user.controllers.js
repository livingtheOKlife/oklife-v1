import mongoose from 'mongoose'
import User from '../models/user.model.js'
import generateFileUrl from '../utils/generateFileUrl.util.js'

export const getUser = async (req, res) => {
  const { userId } = req.params
  try {
    if (!mongoose.isValidObjectId(userId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid user ID',
      })
    }
    const user = await User.findById(userId)
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      })
    } else {
      res.status(200).json({
        success: true,
        user: {
          ...user._doc,
          password: undefined,
        },
      })
    }
  } catch (error) {
    res.status(400)
    throw new Error(error)
  }
}

export const updateUser = async (req, res) => {
  const { userId } = req.params
  const data = req.body
  try {
    const user = await User.findById(userId)
    if (!user) {
      res.status(400).json({
        success: false,
        message: 'User not found',
      })
    } else {
      Object.assign(user, data)
      await user.save()
      res.status(200).json({
        success: true,
        message: 'User updated successfully',
        user: {
          ...user._doc,
          password: undefined,
        },
      })
    }
  } catch (error) {
    res.status(400)
    throw new Error(error)
  }
}

export const followUser = async (req, res) => {
  const { userId } = req.params
  const { _id } = req.body
  try {
    if (userId === _id) {
      res.status(500).json({
        success: false,
        message: 'You cannot follow yourself',
      })
    } else {
      const userToFollow = await User.findById(userId)
      const loggedInUser = await User.findById(_id)
      if (!userToFollow || !loggedInUser) {
        res.status(404).json({
          success: false,
          message: 'User not found',
        })
      } else if (loggedInUser.following.includes(userId)) {
        res.status(400).json({
          success: false,
          message: 'You already follow this user',
        })
      } else {
        userToFollow.followers.push(_id)
        loggedInUser.following.push(userId)
        await userToFollow.save()
        await loggedInUser.save()
        res.status(200).json({
          success: true,
          message: `You now follow ${userToFollow.username}`,
        })
      }
    }
  } catch (error) {
    res.status(400)
    throw new Error(error)
  }
}

export const unfollowUser = async (req, res) => {
  const { userId } = req.params
  const { _id } = req.body
  try {
    if (userId === _id) {
      res.status(500).json({
        success: false,
        message: 'You cannot follow yourself',
      })
    } else {
      const userToUnfollow = await User.findById(userId)
      const loggedInUser = await User.findById(_id)
      if (!userToUnfollow || !loggedInUser) {
        res.status(404).json({
          success: false,
          message: 'User not found',
        })
      } else if (!loggedInUser.following.includes(userId)) {
        res.status(400).json({
          success: false,
          message: 'You do not follow this person',
        })
      } else {
        userToUnfollow.followers = userToUnfollow.followers.filter(
          (id) => id.toString() !== _id,
        )
        loggedInUser.following = loggedInUser.following.filter(
          (id) => id.toString() !== userId,
        )
        await userToUnfollow.save()
        await loggedInUser.save()
        res.status(200).json({
          success: true,
          message: `You no longer follow ${userToUnfollow.username}`,
        })
      }
    }
  } catch (error) {
    res.status(400)
    throw new Error(error)
  }
}

export const blockUser = async (req, res) => {
  const { userId } = req.params
  const { _id } = req.body
  try {
    if (userId === _id) {
      res.status(500).json({
        success: false,
        message: 'You cannot block yourself',
      })
    } else {
      const userToBlock = await User.findById(userId)
      const loggedInUser = await User.findById(_id)
      if (!userToBlock || !loggedInUser) {
        res.status(404).json({
          success: false,
          message: 'User not found',
        })
      } else if (loggedInUser.blockedList.includes(userId)) {
        res.status(400).json({
          success: false,
          message: 'This user is already blocked',
        })
      } else {
        loggedInUser.blockedList.push(userId)
        userToBlock.followers = userToBlock.followers.filter(
          (id) => id.toString() !== _id,
        )
        loggedInUser.following = loggedInUser.following.filter(
          (id) => id.toString() !== userId,
        )
        await userToBlock.save()
        await loggedInUser.save()
        res.status(200).json({
          success: true,
          message: `You blocked ${userToBlock.username}`,
        })
      }
    }
  } catch (error) {
    res.status(400)
    throw new Error(error)
  }
}

export const unblockUser = async (req, res) => {
  const { userId } = req.params
  const { _id } = req.body
  try {
    if (userId === _id) {
      res.status(500).json({
        success: false,
        message: 'You cannot block or unblock yourself',
      })
    } else {
      const userToUnblock = await User.findById(userId)
      const loggedInUser = await User.findById(_id)
      if (!userToUnblock || !loggedInUser) {
        res.status(404).json({
          success: false,
          message: 'User not found',
        })
      } else if (!loggedInUser.blockedList.includes(userId)) {
        res.status(400).json({
          success: false,
          message: 'You have not blocked this user',
        })
      } else {
        loggedInUser.blockedList = loggedInUser.blockedList.filter(
          (id) => id.toString() !== userId,
        )
        await loggedInUser.save()
        res.status(200).json({
          success: true,
          message: `You unblocked ${userToUnblock.username}`,
        })
      }
    }
  } catch (error) {
    res.status(400)
    throw new Error(error)
  }
}

export const deleteUser = async (req, res) => {
  const { userId } = req.params
  try {
    const userToDelete = await User.findById(userId)
    if (!userToDelete) {
      res.status(404).json({
        success: false,
        message: 'User not found',
      })
    } else {
      await User.updateMany(
        { _id: { $in: userToDelete.following } },
        { $pull: { followers: userId } },
      )
      await User.updateMany(
        { _id: { $in: userToDelete.followers } },
        { $pull: { following: userId } },
      )
      await userToDelete.deleteOne()
      res.status(200).json({
        success: true,
        message: 'Everything associated with this user has been deleted',
      })
    }
  } catch (error) {
    res.status(400)
    throw new Error(error)
  }
}

export const searchUser = async (req, res) => {
  const { query } = req.params
  try {
    const users = await User.find({
      $or: [{ username: { $regex: new RegExp(query, 'i') } }],
    })
    const results = users.map((user) => {
      const { password, ...userData } = user.toObject()
      return userData
    })
    res.status(200).json({ users: results })
  } catch (error) {
    res.status(400)
    throw new Error(error)
  }
}

export const uploadProfilePicture = async (req, res) => {
  const { userId } = req.params
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No profile picture uploaded',
      })
    }
    const { filename } = req.file
    const user = await User.findByIdAndUpdate(
      userId,
      { profilePicture: generateFileUrl(filename) },
      { new: true },
    )
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      })
    }
    return res.status(200).json({
      success: true,
      message: 'Your profile picture has been uploaded',
      user: {
        ...user._doc,
        password: undefined,
      },
    })
  } catch (error) {
    res.status(400)
    throw new Error(error)
  }
}

export const uploadBannerPicture = async (req, res) => {
  const { userId } = req.params
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No banner picture uploaded',
      })
    }
    const { filename } = req.file
    const user = await User.findByIdAndUpdate(
      userId,
      { bannerPicture: generateFileUrl(filename) },
      { new: true },
    )
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      })
    }
    return res.status(200).json({
      success: true,
      message: 'Your banner picture has been uploaded',
      user: {
        ...user._doc,
        password: undefined,
      },
    })
  } catch (error) {
    res.status(400)
    throw new Error(error)
  }
}
