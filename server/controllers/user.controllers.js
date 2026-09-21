import mongoose from 'mongoose'
import User from '../models/user.model.js'
import generateFileUrl from '../utils/generateFileUrl.util.js'
/**
 * Retrieves a user by their MongoDB ObjectId.
 *
 * The user's password is excluded from the response before the user data
 * is returned to the client.
 *
 * @async
 * @param {import('express').Request} req - Express request object containing
 * the user's MongoDB ObjectId in `req.params.userId`.
 * @param {import('express').Response} res - Express response object used to
 * return the requested user or an error response.
 *
 * @returns {Promise<void>} Resolves after the user data or an error response
 * has been sent.
 *
 * @throws {Error} If an unexpected database or server error occurs.
 *
 * @example
 * GET /users/64f123456789abcdef012345
 * await getUser(req, res)
 */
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
/**
 * Updates a user's account information with the fields supplied in the
 * request body.
 *
 * The supplied data is assigned directly to the user document and then
 * persisted to the database. The user's password is omitted from the
 * response.
 *
 * @async
 * @param {import('express').Request} req - Express request object containing
 * the user's MongoDB ObjectId in `req.params.userId` and the fields to update
 * in `req.body`.
 * @param {import('express').Response} res - Express response object used to
 * return the updated user or an error response.
 *
 * @returns {Promise<void>} Resolves after the user has been updated and the
 * response has been sent.
 *
 * @throws {Error} If the user cannot be found or an unexpected database or
 * server error occurs.
 *
 * @example
 * PATCH /users/64f123456789abcdef012345
 * Request body:
 * {
 *   "username": "newUsername"
 * }
 */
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
/**
 * Follows another user.
 *
 * Adds the target user's ID to the authenticated user's `following` list
 * and adds the authenticated user's ID to the target user's `followers`
 * list. A user cannot follow themselves or a user they already follow.
 *
 * @async
 * @param {import('express').Request} req - Express request object containing
 * the ID of the user to follow in `req.params.userId` and the current user's
 * ID in `req.body._id`.
 * @param {import('express').Response} res - Express response object used to
 * return the result of the follow operation.
 *
 * @returns {Promise<void>} Resolves after both user documents have been
 * updated and the response has been sent.
 *
 * @throws {Error} If either user cannot be found or an unexpected database
 * or server error occurs.
 *
 * @example
 * POST /users/64f123456789abcdef012345/follow
 * Request body:
 * {
 *   "_id": "64f987654321fedcba654321"
 * }
 */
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
/**
 * Removes an existing follow relationship between two users.
 *
 * Removes the target user's ID from the current user's `following` list
 * and removes the current user's ID from the target user's `followers`
 * list. A user cannot unfollow themselves or a user they do not currently
 * follow.
 *
 * @async
 * @param {import('express').Request} req - Express request object containing
 * the ID of the user to unfollow in `req.params.userId` and the current user's
 * ID in `req.body._id`.
 * @param {import('express').Response} res - Express response object used to
 * return the result of the unfollow operation.
 *
 * @returns {Promise<void>} Resolves after both user documents have been
 * updated and the response has been sent.
 *
 * @throws {Error} If either user cannot be found or an unexpected database
 * or server error occurs.
 *
 * @example
 * POST /users/64f123456789abcdef012345/unfollow
 * Request body:
 * {
 *   "_id": "64f987654321fedcba654321"
 * }
 */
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
/**
 * Blocks another user.
 *
 * Adds the target user's ID to the current user's `blockedList` and removes
 * the existing follow relationship in both directions. The blocked user is
 * removed from the current user's `following` list, while the current user
 * is removed from the blocked user's `followers` list.
 *
 * A user cannot block themselves or a user they have already blocked.
 *
 * @async
 * @param {import('express').Request} req - Express request object containing
 * the ID of the user to block in `req.params.userId` and the current user's
 * ID in `req.body._id`.
 * @param {import('express').Response} res - Express response object used to
 * return the result of the block operation.
 *
 * @returns {Promise<void>} Resolves after the relevant user documents have
 * been updated and the response has been sent.
 *
 * @throws {Error} If either user cannot be found or an unexpected database
 * or server error occurs.
 *
 * @example
 * POST /users/64f123456789abcdef012345/block
 * Request body:
 * {
 *   "_id": "64f987654321fedcba654321"
 * }
 */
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
/**
 * Removes another user from the current user's block list.
 *
 * Removes the target user's ID from the current user's `blockedList`.
 * This operation does not automatically restore any previous follower or
 * following relationship.
 *
 * A user cannot unblock themselves or a user who is not currently blocked.
 *
 * @async
 * @param {import('express').Request} req - Express request object containing
 * the ID of the user to unblock in `req.params.userId` and the current user's
 * ID in `req.body._id`.
 * @param {import('express').Response} res - Express response object used to
 * return the result of the unblock operation.
 *
 * @returns {Promise<void>} Resolves after the block relationship has been
 * removed and the response has been sent.
 *
 * @throws {Error} If either user cannot be found or an unexpected database
 * or server error occurs.
 *
 * @example
 * POST /users/64f123456789abcdef012345/unblock
 * Request body:
 * {
 *   "_id": "64f987654321fedcba654321"
 * }
 */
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
/**
 * Permanently deletes a user account and removes its associated follower
 * and following relationships.
 *
 * Before deleting the user, all references to the user are removed from
 * the `followers` and `following` arrays of other affected users.
 *
 * @async
 * @param {import('express').Request} req - Express request object containing
 * the MongoDB ObjectId of the user to delete in `req.params.userId`.
 * @param {import('express').Response} res - Express response object used to
 * return the result of the deletion operation.
 *
 * @returns {Promise<void>} Resolves after the user's relationships have been
 * cleaned up, the account has been deleted, and the response has been sent.
 *
 * @throws {Error} If the user cannot be found or an unexpected database
 * or server error occurs.
 *
 * @example
 * DELETE /users/64f123456789abcdef012345
 * await deleteUser(req, res)
 */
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
/**
 * Searches for users whose usernames match the supplied search query.
 *
 * The search is case-insensitive and uses a regular expression to match
 * usernames. Password fields are removed from each result before the
 * results are returned.
 *
 * @async
 * @param {import('express').Request} req - Express request object containing
 * the username search term in `req.params.query`.
 * @param {import('express').Response} res - Express response object used to
 * return the matching users.
 *
 * @returns {Promise<void>} Resolves after the matching users have been
 * retrieved and the response has been sent.
 *
 * @throws {Error} If the database query fails or an unexpected server error
 * occurs.
 *
 * @example
 * GET /users/search/john
 * await searchUser(req, res)
 */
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
/**
 * Uploads and assigns a profile picture to a user.
 *
 * The uploaded file is expected to be available through `req.file`, typically
 * populated by a multipart/form-data middleware such as Multer. The stored
 * filename is converted into a publicly accessible file URL before being
 * saved to the user's `profilePicture` field.
 *
 * @async
 * @param {import('express').Request} req - Express request object containing
 * the user's MongoDB ObjectId in `req.params.userId` and the uploaded file
 * in `req.file`.
 * @param {import('express').Response} res - Express response object used to
 * return the updated user or an error response.
 *
 * @returns {Promise<void>} Resolves after the profile picture has been saved
 * and the response has been sent.
 *
 * @throws {Error} If no file was uploaded, the user cannot be found, the file
 * URL cannot be generated, or the database update fails.
 *
 * @example
 * POST /users/64f123456789abcdef012345/profile-picture
 * Request must use multipart/form-data with a file field
 * configured by the upload middleware.
 * await uploadProfilePicture(req, res)
 */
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
/**
 * Uploads and assigns a banner picture to a user.
 *
 * The uploaded file is expected to be available through `req.file`, typically
 * populated by a multipart/form-data middleware such as Multer. The stored
 * filename is converted into a publicly accessible file URL before being
 * saved to the user's `bannerPicture` field.
 *
 * @async
 * @param {import('express').Request} req - Express request object containing
 * the user's MongoDB ObjectId in `req.params.userId` and the uploaded file
 * in `req.file`.
 * @param {import('express').Response} res - Express response object used to
 * return the updated user or an error response.
 *
 * @returns {Promise<void>} Resolves after the banner picture has been saved
 * and the response has been sent.
 *
 * @throws {Error} If no file was uploaded, the user cannot be found, the file
 * URL cannot be generated, or the database update fails.
 *
 * @example
 * POST /users/64f123456789abcdef012345/banner-picture
 * Request must use multipart/form-data with a file field
 * configured by the upload middleware.
 * await uploadBannerPicture(req, res)
 */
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
