// Script de prueba rápida de la API
// Ejecutar con: node test-api.js

const axios = require('axios')

const BASE_URL = 'http://localhost:5000'
let token = ''
let userId = ''

// Colores para terminal
const colors = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    red: '\x1b[31m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m'
}

const log = (color, message) => {
    console.log(`${colors[color]}${message}${colors.reset}`)
}

// Test 1: Registro de usuario
async function testRegistro() {
    try {
        log('blue', '\n📝 TEST 1: Registro de usuario')
        
        const response = await axios.post(`${BASE_URL}/usuarios/registro`, {
            nombre: 'Usuario Test',
            email: `test${Date.now()}@ejemplo.com`,
            password: '123456',
            tipo: 'estudiante',
            telefono: '1234567890',
            direccion: {
                ciudad: 'Bogotá'
            }
        })

        if (response.data.success) {
            token = response.data.token
            userId = response.data.usuario._id
            log('green', '✅ Registro exitoso')
            log('yellow', `Token: ${token.substring(0, 30)}...`)
            return true
        }
    } catch (error) {
        log('red', '❌ Error en registro: ' + error.response?.data?.mensaje || error.message)
        return false
    }
}

// Test 2: Login
async function testLogin() {
    try {
        log('blue', '\n🔐 TEST 2: Login de usuario')
        
        const response = await axios.post(`${BASE_URL}/usuarios/login`, {
            email: 'admin@uniboost.com',
            password: 'admin123'
        })

        if (response.data.success) {
            log('green', '✅ Login exitoso')
            return true
        }
    } catch (error) {
        log('red', '❌ Error en login: ' + error.response?.data?.mensaje || error.message)
        log('yellow', '⚠️  Nota: Necesitas crear un usuario admin primero')
        return false
    }
}

// Test 3: Obtener perfil
async function testPerfil() {
    try {
        log('blue', '\n👤 TEST 3: Obtener perfil')
        
        const response = await axios.get(`${BASE_URL}/usuarios/perfil`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })

        if (response.data.success) {
            log('green', '✅ Perfil obtenido correctamente')
            log('yellow', `Usuario: ${response.data.usuario.nombre}`)
            return true
        }
    } catch (error) {
        log('red', '❌ Error al obtener perfil: ' + error.response?.data?.mensaje || error.message)
        return false
    }
}

// Test 4: Actualizar usuario
async function testActualizar() {
    try {
        log('blue', '\n📝 TEST 4: Actualizar usuario')
        
        const response = await axios.put(`${BASE_URL}/usuarios/${userId}`, {
            nombre: 'Usuario Test Actualizado',
            telefono: '0987654321'
        }, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })

        if (response.data.success) {
            log('green', '✅ Usuario actualizado correctamente')
            return true
        }
    } catch (error) {
        log('red', '❌ Error al actualizar: ' + error.response?.data?.mensaje || error.message)
        return false
    }
}

// Test 5: Error de validación
async function testValidacion() {
    try {
        log('blue', '\n🛡️  TEST 5: Validación de datos')
        
        await axios.post(`${BASE_URL}/usuarios/registro`, {
            nombre: 'AB', // Muy corto
            email: 'email-invalido',
            password: '123' // Muy corta
        })

        log('red', '❌ La validación falló (no debería llegar aquí)')
        return false
    } catch (error) {
        if (error.response?.status === 400) {
            log('green', '✅ Validación funciona correctamente')
            log('yellow', `Errores: ${error.response.data.errores?.join(', ')}`)
            return true
        }
        log('red', '❌ Error inesperado: ' + error.message)
        return false
    }
}

// Test 6: Acceso sin token
async function testSinToken() {
    try {
        log('blue', '\n🔒 TEST 6: Acceso sin token')
        
        await axios.get(`${BASE_URL}/usuarios/perfil`)

        log('red', '❌ La protección falló (no debería acceder)')
        return false
    } catch (error) {
        if (error.response?.status === 401) {
            log('green', '✅ Ruta protegida correctamente')
            return true
        }
        log('red', '❌ Error inesperado: ' + error.message)
        return false
    }
}

// Ejecutar todos los tests
async function ejecutarTests() {
    log('blue', '='.repeat(50))
    log('blue', '🧪 INICIANDO PRUEBAS DE LA API')
    log('blue', '='.repeat(50))

    const resultados = []

    resultados.push(await testRegistro())
    resultados.push(await testPerfil())
    resultados.push(await testActualizar())
    resultados.push(await testValidacion())
    resultados.push(await testSinToken())
    resultados.push(await testLogin())

    // Resumen
    log('blue', '\n' + '='.repeat(50))
    log('blue', '📊 RESUMEN DE PRUEBAS')
    log('blue', '='.repeat(50))

    const exitosos = resultados.filter(r => r).length
    const fallidos = resultados.filter(r => !r).length

    log('green', `✅ Exitosos: ${exitosos}`)
    log('red', `❌ Fallidos: ${fallidos}`)
    log('yellow', `📈 Tasa de éxito: ${(exitosos / resultados.length * 100).toFixed(1)}%`)

    if (exitosos === resultados.length) {
        log('green', '\n🎉 ¡Todos los tests pasaron!')
    } else {
        log('yellow', '\n⚠️  Algunos tests fallaron. Revisa la configuración.')
    }

    log('blue', '='.repeat(50))
}

// Verificar que el servidor esté corriendo
async function verificarServidor() {
    try {
        await axios.get(BASE_URL)
        return true
    } catch (error) {
        log('red', '❌ El servidor no está disponible en ' + BASE_URL)
        log('yellow', '⚠️  Asegúrate de ejecutar: npm start')
        return false
    }
}

// Ejecutar
(async () => {
    const servidorActivo = await verificarServidor()
    if (servidorActivo) {
        await ejecutarTests()
    }
})()
