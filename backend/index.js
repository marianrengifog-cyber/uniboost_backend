require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const app = express()

// Configuración de CORS
const corsOptions = {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
    optionsSuccessStatus: 200
    
}

app.use(cors(corsOptions))
app.use(express.json())

// Rutas
const usuarioRoutes = require('./routers/usuarioRouters')
const carreraRoutes = require('./routers/carreraRouters')

app.use('/usuarios', usuarioRoutes)
app.use('/carreras', carreraRoutes)

// Conexión a MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('✅ Conectado a MongoDB')
        console.log('📁 Base de datos:', mongoose.connection.db.databaseName)
    })
    .catch((error) => {
        console.error('❌ Error al conectar a MongoDB:', error.message)
        process.exit(1)
    })

module.exports = app