const express = require('express');
const router = express.Router();
const {
  changePassword,
  getAllUsers,
  updateUser,
  deleteUser
} = require('../controllers/userController');

const auth = require('../middlewares/authMiddleware');
const isAdmin = require('../middlewares/isAdmin');

// Cambiar contraseña (usuario autenticado)
router.put('/me/password', auth, changePassword);

// Admin routes
router.get('/', auth, isAdmin, getAllUsers);
router.put('/:id', auth, isAdmin, updateUser);
router.delete('/:id', auth, isAdmin, deleteUser);

module.exports = router;