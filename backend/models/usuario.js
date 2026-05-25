const mongoose = require('mongoose')
const bcrypt = require('bcrypt')

const usuarioSchema = new mongoose.Schema({
    nombreCompleto: {
        type: String,
        required: [true, 'El nombre completo es obligatorio'],
        trim: true,
        minlength: [3, 'El nombre debe tener al menos 3 caracteres'],
        maxlength: [100, 'El nombre no puede exceder 100 caracteres']
    },
    correoElectronico: {
        type: String,
        required: [true, 'El correo electrónico es obligatorio'],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, 'El correo electrónico no es válido']
    },
    telefono: {
        type: String,
        required: [true, 'El teléfono es obligatorio'],
        trim: true,
        match: [/^\d{10}$/, 'El teléfono debe tener 10 dígitos']
    },
    password: {
        type: String,
        required: [true, 'La contraseña es obligatoria'],
        minlength: [6, 'La contraseña debe tener al menos 6 caracteres'],
        select: false // No incluir password en queries por defecto
    },
    tipo: {
        type: String,
        enum: ['estudiante', 'profesor', 'administrador'],
        default: 'estudiante'
    },
    fechaRegistro: {
        type: Date,
        default: Date.now
    },
    activo: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true,
    collection: 'usuarios' // Nombre exacto de la colección en MongoDB
})

// Middleware pre-save: encriptar password antes de guardar
usuarioSchema.pre('save', async function(next) {
    // Solo hashear si el password fue modificado
    if (!this.isModified('password')) {
        return next()
    }

    try {
        const salt = await bcrypt.genSalt(10)
        this.password = await bcrypt.hash(this.password, salt)
        next()
    } catch (error) {
        next(error)
    }
})

// Método para comparar passwords
usuarioSchema.methods.compararPassword = async function(passwordIngresado) {
    try {
        return await bcrypt.compare(passwordIngresado, this.password)
    } catch (error) {
        throw new Error('Error al comparar passwords')
    }
}

// Método para obtener objeto público (sin password)
usuarioSchema.methods.toJSON = function() {
    const usuario = this.toObject()
    delete usuario.password
    return usuario
}

// Índice para búsquedas
usuarioSchema.index({ correoElectronico: 1 })
usuarioSchema.index({ nombreCompleto: 'text' })

module.exports = mongoose.model('Usuario', usuarioSchema)