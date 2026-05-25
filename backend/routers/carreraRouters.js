const express = require('express')
const router = express.Router()
const controller = require('../controllers/carreraControllers')
const { verificarToken, verificarAdmin } = require('../middleware/auth')

// Rutas públicas (sin autenticación)
router.get('/', controller.obtenerCarreras)
router.get('/facultades', controller.obtenerFacultades)
router.get('/modalidades', controller.obtenerModalidades)
router.get('/:id', controller.obtenerCarreraPorId)

// Rutas de administrador (requieren autenticación + rol admin)
router.post('/', verificarToken, verificarAdmin, controller.crearCarrera)
router.put('/:id', verificarToken, verificarAdmin, controller.actualizarCarrera)
router.delete('/:id', verificarToken, verificarAdmin, controller.eliminarCarrera)

module.exports = router