require('dotenv').config()
const app = require('./index')

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`🚀 Servidor activo en puerto ${PORT}`)
    console.log(`🌍 Modo: ${process.env.NODE_ENV || 'development'}`)
})