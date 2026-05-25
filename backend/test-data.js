require('dotenv').config()
const mongoose = require('mongoose')

// Importar modelos
const Usuario = require('./models/usuario')
const Carrera = require('./models/carrera')

console.log('🔍 Verificando datos en MongoDB...\n')

mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        console.log('✅ Conectado a base de datos:', mongoose.connection.db.databaseName)
        console.log('')

        // Verificar usuarios
        const totalUsuarios = await Usuario.countDocuments()
        console.log(`👥 Total de usuarios: ${totalUsuarios}`)
        
        if (totalUsuarios > 0) {
            const usuarioEjemplo = await Usuario.findOne().select('nombreCompleto correoElectronico tipo')
            console.log('   Ejemplo:', usuarioEjemplo)
        }
        console.log('')

        // Verificar carreras
        const totalCarreras = await Carrera.countDocuments()
        console.log(`🎓 Total de carreras: ${totalCarreras}`)
        
        if (totalCarreras > 0) {
            const carreraEjemplo = await Carrera.findOne().select('titulo facultad modalidad')
            console.log('   Ejemplo:', carreraEjemplo)
            
            // Listar todas las carreras disponibles
            const carreras = await Carrera.find().select('titulo facultad modalidad')
            console.log('\n📋 Listado de carreras:')
            carreras.forEach((c, i) => {
                console.log(`   ${i + 1}. ${c.titulo} - ${c.facultad} (${c.modalidad})`)
            })
        } else {
            console.log('⚠️  No hay carreras en la base de datos')
            console.log('   Asegúrate de que los documentos tengan los campos correctos:')
            console.log('   - titulo, modalidad, duracion, imagen, descripcion, facultad')
        }

        process.exit(0)
    })
    .catch((error) => {
        console.error('❌ Error:', error.message)
        process.exit(1)
    })
