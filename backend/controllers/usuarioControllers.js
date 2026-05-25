const Usuario = require('../models/usuario')
const jwt = require('jsonwebtoken')

/**
 * Generar token JWT
 */
const generarToken = (usuario) => {
    return jwt.sign(
        {
            id: usuario._id,
            correoElectronico: usuario.correoElectronico,
            tipo: usuario.tipo
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || '7d'
        }
    )
}

/**
 * REGISTRO - Crear nuevo usuario
 */
exports.crearUsuario = async (req, res) => {
    try {
        const { nombreCompleto, correoElectronico, telefono, password, tipo } = req.body

        // Validar que correo no exista
        const usuarioExistente = await Usuario.findOne({ correoElectronico })
        if (usuarioExistente) {
            return res.status(400).json({
                success: false,
                mensaje: 'El correo electrónico ya está registrado'
            })
        }

        // Crear usuario (el password se hashea automáticamente en el modelo)
        const usuario = new Usuario({
            nombreCompleto,
            correoElectronico,
            telefono,
            password,
            tipo: tipo || 'estudiante'
        })

        await usuario.save()

        // Generar token
        const token = generarToken(usuario)

        res.status(201).json({
            success: true,
            mensaje: 'Usuario registrado exitosamente',
            usuario: usuario.toJSON(),
            token
        })

    } catch (error) {
        // Manejar errores de validación de Mongoose
        if (error.name === 'ValidationError') {
            const errores = Object.values(error.errors).map(err => err.message)
            return res.status(400).json({
                success: false,
                mensaje: 'Error de validación',
                errores
            })
        }

        res.status(500).json({
            success: false,
            mensaje: 'Error al crear usuario',
            error: error.message
        })
    }
}

/**
 * LOGIN - Iniciar sesión
 */
exports.loginUsuario = async (req, res) => {
    try {
        const { correoElectronico, password } = req.body

        // Validar campos requeridos
        if (!correoElectronico || !password) {
            return res.status(400).json({
                success: false,
                mensaje: 'Correo electrónico y contraseña son obligatorios'
            })
        }

        // Buscar usuario por correo (incluir password)
        const usuario = await Usuario.findOne({ correoElectronico }).select('+password')

        if (!usuario) {
            return res.status(401).json({
                success: false,
                mensaje: 'Credenciales inválidas'
            })
        }

        // Verificar si está activo
        if (!usuario.activo) {
            return res.status(403).json({
                success: false,
                mensaje: 'Usuario inactivo'
            })
        }

        // Comparar password
        const passwordCorrecto = await usuario.compararPassword(password)

        if (!passwordCorrecto) {
            return res.status(401).json({
                success: false,
                mensaje: 'Credenciales inválidas'
            })
        }

        // Generar token
        const token = generarToken(usuario)

        res.json({
            success: true,
            mensaje: 'Login exitoso',
            usuario: usuario.toJSON(),
            token
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            mensaje: 'Error al iniciar sesión',
            error: error.message
        })
    }
}

/**
 * LEER - Obtener todos los usuarios
 */
exports.obtenerUsuarios = async (req, res) => {
    try {
        const usuarios = await Usuario.find({ activo: true })
        res.json({
            success: true,
            cantidad: usuarios.length,
            usuarios
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            mensaje: 'Error al obtener usuarios',
            error: error.message
        })
    }
}

/**
 * LEER - Obtener usuario por ID
 */
exports.obtenerUsuarioPorId = async (req, res) => {
    try {
        const usuario = await Usuario.findById(req.params.id)

        if (!usuario) {
            return res.status(404).json({
                success: false,
                mensaje: 'Usuario no encontrado'
            })
        }

        res.json({
            success: true,
            usuario
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            mensaje: 'Error al obtener usuario',
            error: error.message
        })
    }
}

/**
 * ACTUALIZAR - Modificar usuario
 */
exports.actualizarUsuario = async (req, res) => {
    try {
        const { password, correoElectronico, ...datosActualizables } = req.body

        // No permitir actualizar correo ni password por esta ruta
        const usuario = await Usuario.findByIdAndUpdate(
            req.params.id,
            datosActualizables,
            {
                new: true,
                runValidators: true
            }
        )

        if (!usuario) {
            return res.status(404).json({
                success: false,
                mensaje: 'Usuario no encontrado'
            })
        }

        res.json({
            success: true,
            mensaje: 'Usuario actualizado exitosamente',
            usuario
        })

    } catch (error) {
        if (error.name === 'ValidationError') {
            const errores = Object.values(error.errors).map(err => err.message)
            return res.status(400).json({
                success: false,
                mensaje: 'Error de validación',
                errores
            })
        }

        res.status(500).json({
            success: false,
            mensaje: 'Error al actualizar usuario',
            error: error.message
        })
    }
}

/**
 * ELIMINAR - Borrado lógico
 */
exports.eliminarUsuario = async (req, res) => {
    try {
        const usuario = await Usuario.findByIdAndUpdate(
            req.params.id,
            { activo: false },
            { new: true }
        )

        if (!usuario) {
            return res.status(404).json({
                success: false,
                mensaje: 'Usuario no encontrado'
            })
        }

        res.json({
            success: true,
            mensaje: 'Usuario eliminado exitosamente'
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            mensaje: 'Error al eliminar usuario',
            error: error.message
        })
    }
}

/**
 * OBTENER PERFIL - Usuario autenticado
 */
exports.obtenerPerfil = async (req, res) => {
    try {
        const usuario = await Usuario.findById(req.usuario.id)

        if (!usuario) {
            return res.status(404).json({
                success: false,
                mensaje: 'Usuario no encontrado'
            })
        }

        res.json({
            success: true,
            usuario
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            mensaje: 'Error al obtener perfil',
            error: error.message
        })
    }
}