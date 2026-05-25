const mongoose = require('mongoose');

const redSchema = new mongoose.Schema({
    nombre: String,
    url: String
});

module.exports = mongoose.model('RedSocial', redSchema, 'redes_sociales');