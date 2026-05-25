require('dotenv').config()
const mongoose = require('mongoose')
const Carrera = require('./models/carrera')

console.log('🧪 Probando controlador de carreras...\n')

mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        console.log('✅ Conectado a base de datos:', mongoose.connection.db.databaseName)
        console.log('')

        // Simular el filtro del controlador
        const filtro = { 
            $or: [
                { activo: true },
                { activo: { $exists: false } }
            ]
        }

        const carreras = await Carrera.find(filtro).sort({ titulo: 1 })
        
        console.log(`🎓 Total de carreras encontradas: ${carreras.length}\n`)
        
        if (carreras.length > 0) {
            console.log('📋 Listado de carreras:')
            carreras.forEach((carrera, i) => {
                console.log(`\n${i + 1}. ${carrera.titulo}`)
                console.log(`   Facultad: ${carrera.facultad || 'Sin facultad'}`)
                console.log(`   Modalidad: ${carrera.modalidad}`)
                console.log(`   Duración: ${carrera.duracion}`)
                console.log(`   Activo: ${carrera.activo !== undefined ? carrera.activo : 'no definido'}`)
                console.log(`   Imagen: ${carrera.imagen?.substring(0, 50)}...`)
                if (carrera.videoUrl) {
                    console.log(`   Video: ${carrera.videoUrl}`)
                }
            })

            // Probar obtención de facultades
            console.log('\n\n🏛️  Facultades disponibles:')
            const facultades = await Carrera.distinct('facultad', filtro)
            facultades.forEach((f, i) => {
                console.log(`   ${i + 1}. ${f || '(Sin definir)'}`)
            })

            // Probar obtención de modalidades
            console.log('\n📚 Modalidades disponibles:')
            const modalidades = await Carrera.distinct('modalidad', filtro)
            modalidades.forEach((m, i) => {
                console.log(`   ${i + 1}. ${m}`)
            })
        } else {
            console.log('⚠️  No se encontraron carreras con los filtros aplicados')
        }

        process.exit(0)
    })
    .catch((error) => {
        console.error('❌ Error:', error.message)
        process.exit(1)
    })
