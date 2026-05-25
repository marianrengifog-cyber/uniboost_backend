const Carrera = require('../models/carrera')

/**
 * CREAR - Crear nueva carrera
 */
exports.crearCarrera = async (req, res) => {
    try {
        const {
            titulo,
            modalidad,
            duracion,
            imagen,
            descripcion,
            facultad,
            imagenR,
            videoUrl
        } = req.body

        const nuevaCarrera = new Carrera({
            titulo,
            modalidad,
            duracion,
            imagen,
            descripcion,
            facultad,
            imagenR,
            videoUrl
        })

        await nuevaCarrera.save()

        res.status(201).json({
            success: true,
            mensaje: 'Carrera creada exitosamente',
            carrera: nuevaCarrera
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
            mensaje: 'Error al crear carrera',
            error: error.message
        })
    }
}

/**
 * LEER - Obtener todas las carreras activas
 */
exports.obtenerCarreras = async (req, res) => {
    try {
        const { facultad, modalidad, buscar } = req.query

        // Construir filtro - Solo filtrar por activo si existe el campo
        const filtro = { 
            $or: [
                { activo: true },
                { activo: { $exists: false } }
            ]
        }

        if (facultad) {
            filtro.facultad = facultad
        }

        if (modalidad) {
            filtro.modalidad = modalidad
        }

        // Búsqueda de texto
        if (buscar) {
            filtro.$text = { $search: buscar }
        }

        const carreras = await Carrera.find(filtro).sort({ titulo: 1 })

        res.json({
            success: true,
            cantidad: carreras.length,
            carreras
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            mensaje: 'Error al obtener carreras',
            error: error.message
        })
    }
}

/**
 * LEER - Obtener carrera por ID
 */
exports.obtenerCarreraPorId = async (req, res) => {
    try {
        const carrera = await Carrera.findById(req.params.id)

        if (!carrera) {
            return res.status(404).json({
                success: false,
                mensaje: 'Carrera no encontrada'
            })
        }

        res.json({
            success: true,
            carrera
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            mensaje: 'Error al obtener carrera',
            error: error.message
        })
    }
}

/**
 * ACTUALIZAR - Modificar carrera
 */
exports.actualizarCarrera = async (req, res) => {
    try {
        const carrera = await Carrera.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        )

        if (!carrera) {
            return res.status(404).json({
                success: false,
                mensaje: 'Carrera no encontrada'
            })
        }

        res.json({
            success: true,
            mensaje: 'Carrera actualizada exitosamente',
            carrera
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
            mensaje: 'Error al actualizar carrera',
            error: error.message
        })
    }
}

/**
 * ELIMINAR - Borrado lógico
 */
exports.eliminarCarrera = async (req, res) => {
    try {
        const carrera = await Carrera.findByIdAndUpdate(
            req.params.id,
            { activo: false },
            { new: true }
        )

        if (!carrera) {
            return res.status(404).json({
                success: false,
                mensaje: 'Carrera no encontrada'
            })
        }

        res.json({
            success: true,
            mensaje: 'Carrera eliminada exitosamente'
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            mensaje: 'Error al eliminar carrera',
            error: error.message
        })
    }
}

/**
 * OBTENER FACULTADES - Lista de facultades disponibles
 */
exports.obtenerFacultades = async (req, res) => {
    try {
        const facultades = await Carrera.distinct('facultad', { 
            $or: [
                { activo: true },
                { activo: { $exists: false } }
            ]
        })

        res.json({
            success: true,
            cantidad: facultades.length,
            facultades
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            mensaje: 'Error al obtener facultades',
            error: error.message
        })
    }
}

/**
 * OBTENER MODALIDADES - Lista de modalidades disponibles
 */
exports.obtenerModalidades = async (req, res) => {
    try {
        const modalidades = await Carrera.distinct('modalidad', { 
            $or: [
                { activo: true },
                { activo: { $exists: false } }
            ]
        })

        res.json({
            success: true,
            cantidad: modalidades.length,
            modalidades
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            mensaje: 'Error al obtener modalidades',
            error: error.message
        })
    }
}