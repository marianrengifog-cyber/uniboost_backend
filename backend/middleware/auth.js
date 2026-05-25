const jwt = require('jsonwebtoken')

/**
 * Middleware para verificar token JWT
 * Protege las rutas que requieren autenticación
 */
const verificarToken = (req, res, next) => {
    try {
        // Obtener token del header Authorization
        const authHeader = req.headers.authorization

        if (!authHeader) {
            return res.status(401).json({
                success: false,
                mensaje: 'No se proporcionó token de autenticación'
            })
        }

        // El formato esperado es: "Bearer TOKEN"
        const token = authHeader.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                success: false,
                mensaje: 'Formato de token inválido'
            })
        }

        // Verificar y decodificar el token
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        // Agregar información del usuario al request
        req.usuario = {
            id: decoded.id,
            email: decoded.email,
            tipo: decoded.tipo
        }

        next()

    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                success: false,
                mensaje: 'Token expirado'
            })
        }

        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({
                success: false,
                mensaje: 'Token inválido'
            })
        }

        return res.status(500).json({
            success: false,
            mensaje: 'Error al verificar token',
            error: error.message
        })
    }
}

/**
 * Middleware para verificar rol de administrador
 */
const verificarAdmin = (req, res, next) => {
    try {
        if (req.usuario.tipo !== 'administrador') {
            return res.status(403).json({
                success: false,
                mensaje: 'Acceso denegado. Se requiere rol de administrador'
            })
        }
        next()
    } catch (error) {
        return res.status(500).json({
            success: false,
            mensaje: 'Error al verificar permisos',
            error: error.message
        })
    }
}

module.exports = {
    verificarToken,
    verificarAdmin
}
