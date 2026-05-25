require('dotenv').config()
const mongoose = require('mongoose')

console.log('🔍 Verificando conexión a MongoDB...')
console.log('URI configurada:', process.env.MONGO_URI.replace(/\/\/([^:]+):([^@]+)@/, '//$1:****@'))

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('✅ Conexión exitosa a MongoDB')
        console.log('📁 Base de datos conectada:', mongoose.connection.db.databaseName)
        console.log('🏠 Host:', mongoose.connection.host)
        
        // Listar colecciones disponibles
        mongoose.connection.db.listCollections().toArray()
            .then(collections => {
                console.log('\n📚 Colecciones disponibles en la base de datos:')
                collections.forEach(col => {
                    console.log(`   - ${col.name}`)
                })
                
                process.exit(0)
            })
            .catch(err => {
                console.error('❌ Error al listar colecciones:', err.message)
                process.exit(1)
            })
    })
    .catch((error) => {
        console.error('❌ Error al conectar a MongoDB:', error.message)
        process.exit(1)
    })
