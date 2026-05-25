const mongoose = require('mongoose')

const CarreraSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: [true, 'El título es obligatorio'],
        trim: true,
        minlength: [5, 'El título debe tener al menos 5 caracteres'],
        maxlength: [200, 'El título no puede exceder 200 caracteres']
    },
    modalidad: {
        type: String,
        required: [true, 'La modalidad es obligatoria'],
        enum: {
            values: ['Presencial', 'Virtual', 'Híbrida', 'Distancia'],
            message: '{VALUE} no es una modalidad válida'
        },
        default: 'Presencial'
    },
    duracion: {
        type: String,
        required: [true, 'La duración es obligatoria'],
        trim: true
    },
    imagen: {
        type: String,
        trim: true,
        default: 'http://localhost:3000/img/default-carrera.png'
    },
    descripcion: {
        type: String,
        required: [true, 'La descripción es obligatoria'],
        trim: true,
        minlength: [20, 'La descripción debe tener al menos 20 caracteres'],
        maxlength: [1000, 'La descripción no puede exceder 1000 caracteres']
    },
    facultad: {
        type: String,
        required: [true, 'La facultad es obligatoria'],
        trim: true
    },
    imagenR: {
        type: String,
        trim: true,
        default: 'http://localhost:3000/img/default-carreraR.jpg'
    },
    videoUrl: {
        type: String,
        trim: true,
        match: [
            /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+$/,
            'La URL del video debe ser de YouTube'
        ]
    },
    activo: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true,
    collection: 'carreras' // Nombre exacto de la colección en MongoDB
})

// Índice para búsquedas
CarreraSchema.index({ titulo: 'text', descripcion: 'text', facultad: 'text' })

module.exports = mongoose.model('Carrera', CarreraSchema)