const express = require('express')
const router = express.Router()
const controller = require('../controllers/usuarioControllers')
const { verificarToken, verificarAdmin } = require('../middleware/auth')

// Rutas públicas (sin autenticación)
router.post('/registro', controller.crearUsuario)
router.post('/login', controller.loginUsuario)

// Rutas protegidas (requieren autenticación)
router.get('/perfil', verificarToken, controller.obtenerPerfil)
router.put('/:id', verificarToken, controller.actualizarUsuario)

// Rutas de administrador (requieren autenticación + rol admin)
router.get('/', verificarToken, verificarAdmin, controller.obtenerUsuarios)
router.get('/:id', verificarToken, verificarAdmin, controller.obtenerUsuarioPorId)
router.delete('/:id', verificarToken, verificarAdmin, controller.eliminarUsuario)

module.exports = router