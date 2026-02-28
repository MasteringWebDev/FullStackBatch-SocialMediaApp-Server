const express = require('express')
const router = express.Router()
const upload = require('../middlewares/upload')
const { 
  isAuthenticated, 
  isProfileOwner 
} = require('../middlewares/auth')

const {
  fetchUsers,
  signupUser,
  signinUser,
  signoutUser,
  updateUser,
  deleteUser,
  getCurrentUser
} = require('../controllers/user.controllers')

router.get('/', isAuthenticated, fetchUsers)

router.post('/signup', upload.single('profilePic'), signupUser)
router.post('/signin', signinUser)
router.post('/signout', isAuthenticated, signoutUser)
router.get('/current-user', isAuthenticated, getCurrentUser)

router.patch('/:id', isAuthenticated, isProfileOwner, updateUser)

router.delete('/:id', isAuthenticated, isProfileOwner, deleteUser)

module.exports = router