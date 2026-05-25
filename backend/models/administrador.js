const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
    nombre: String,
    email: String,
    rol: String
});

module.exports = mongoose.model('Administrador', adminSchema, 'administrador');