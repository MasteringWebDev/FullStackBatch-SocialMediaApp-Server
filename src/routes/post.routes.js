const express = require('express')
const router = express.Router()
const { 
  isAuthenticated,
  isPostAuthor
} = require('../middlewares/auth')

const {
  fetchPosts,
  createPost,
  updatePost,
  deletePost,
  togglePostLike
} = require('../controllers/post.controllers')

router.use(isAuthenticated)

router.get('/', fetchPosts)

router.post('/', createPost)

router.patch('/:id', isPostAuthor, updatePost)

router.delete('/:id', isPostAuthor, deletePost)

router.post('/:id/like-toggle', togglePostLike)

module.exports = router