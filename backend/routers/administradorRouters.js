const express = require('express');
const router = express.Router();
const controller = require('../controllers/administradorControllers');


router.post('/administrador', controller.crear);
router.get('/administrador', controller.obtener);
router.put('/administrador/:id', controller.actualizar);
router.delete('/administrador/:id', controller.eliminar);

module.exports = router;