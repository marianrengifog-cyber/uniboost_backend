const mongoose = require('mongoose');

const historialSchema = new mongoose.Schema({
    usuario_id: String,
    accion: String,
    fecha: String
});

module.exports = mongoose.model('Historial', historialSchema, 'historial_usuarios');