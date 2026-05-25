# 🎓 UNIBOOST - Backend API

Backend seguro con autenticación JWT para la plataforma universitaria UNIBOOST.

## 🚀 Características

- ✅ Autenticación JWT
- ✅ Encriptación de contraseñas con bcrypt
- ✅ Variables de entorno con dotenv
- ✅ CORS configurado
- ✅ Validaciones de datos con Mongoose
- ✅ Rutas protegidas por middleware
- ✅ Control de roles (estudiante, profesor, administrador)
- ✅ Borrado lógico de usuarios

## 📦 Tecnologías

- **Node.js** - Runtime de JavaScript
- **Express v5** - Framework web
- **MongoDB** - Base de datos NoSQL
- **Mongoose** - ODM para MongoDB
- **JWT** - Autenticación con tokens
- **bcrypt** - Hash de contraseñas
- **dotenv** - Variables de entorno
- **CORS** - Manejo de peticiones cross-origin

## 📁 Estructura del Proyecto

```
backend/
├── controllers/         # Lógica de negocio
│   └── usuarioControllers.js
├── middleware/         # Middlewares personalizados
│   └── auth.js        # Verificación JWT
├── models/            # Esquemas de MongoDB
│   ├── usuario.js
│   ├── carrera.js
│   ├── administrador.js
│   └── historial.js
├── routers/           # Rutas de la API
│   └── usuarioRouters.js
├── .env               # Variables de entorno (NO SUBIR A GIT)
├── .env.example       # Plantilla de variables
├── .gitignore
├── index.js           # Configuración de Express
├── app.js             # Servidor principal
└── package.json
```

## ⚙️ Instalación

### 1. Clonar repositorio

```bash
cd backend
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Copia `.env.example` a `.env` y configura:

```env
# SERVIDOR
PORT=5000
NODE_ENV=development

# BASE DE DATOS
MONGO_URI=mongodb://127.0.0.1:27017/uniboost_db

# SEGURIDAD JWT
JWT_SECRET=tu_clave_secreta_super_segura_cambiar_en_produccion_2024
JWT_EXPIRES_IN=7d

# CORS
FRONTEND_URL=http://localhost:3000
```

**IMPORTANTE**: Cambia `JWT_SECRET` por una clave aleatoria segura en producción.

### 4. Iniciar MongoDB

Asegúrate de tener MongoDB ejecutándose localmente:

```bash
mongod
```

### 5. Iniciar servidor

```bash
# Modo producción
npm start

# Modo desarrollo (con nodemon)
npm run dev
```

El servidor estará disponible en: `http://localhost:5000`

## 🔐 API Endpoints

### 📌 Rutas Públicas (sin autenticación)

#### Registro de Usuario
```http
POST /usuarios/registro
Content-Type: application/json

{
  "nombre": "Juan Pérez",
  "email": "juan@ejemplo.com",
  "password": "123456",
  "tipo": "estudiante",
  "telefono": "1234567890",
  "direccion": {
    "ciudad": "Bogotá"
  }
}
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "mensaje": "Usuario registrado exitosamente",
  "usuario": {
    "_id": "...",
    "nombre": "Juan Pérez",
    "email": "juan@ejemplo.com",
    "tipo": "estudiante"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Login
```http
POST /usuarios/login
Content-Type: application/json

{
  "email": "juan@ejemplo.com",
  "password": "123456"
}
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "mensaje": "Login exitoso",
  "usuario": {
    "_id": "...",
    "nombre": "Juan Pérez",
    "email": "juan@ejemplo.com",
    "tipo": "estudiante"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 📌 Rutas Protegidas (requieren token)

**IMPORTANTE**: Todas las rutas protegidas requieren el header:
```
Authorization: Bearer TU_TOKEN_JWT
```

#### Obtener Perfil
```http
GET /usuarios/perfil
Authorization: Bearer {token}
```

#### Actualizar Usuario
```http
PUT /usuarios/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "nombre": "Juan Carlos Pérez",
  "telefono": "0987654321"
}
```

### 📌 Rutas de Administrador (requieren token + rol admin)

#### Listar Todos los Usuarios
```http
GET /usuarios
Authorization: Bearer {token}
```

#### Obtener Usuario por ID
```http
GET /usuarios/:id
Authorization: Bearer {token}
```

#### Eliminar Usuario (borrado lógico)
```http
DELETE /usuarios/:id
Authorization: Bearer {token}
```

## 🔑 Autenticación JWT

### Cómo usar el token

1. **Registro o Login**: Al registrarte o hacer login, recibirás un token JWT
2. **Guardar token**: Guarda el token en localStorage o sessionStorage
3. **Enviar token**: Incluye el token en todas las peticiones protegidas:

```javascript
// Ejemplo con fetch
fetch('http://localhost:5000/usuarios/perfil', {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
})

// Ejemplo con axios
axios.get('http://localhost:5000/usuarios/perfil', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
})
```

### Roles disponibles

- `estudiante` - Usuario estándar
- `profesor` - Docente
- `administrador` - Acceso total

## 🛡️ Seguridad Implementada

### ✅ Contraseñas
- Hash con bcrypt (salt rounds: 10)
- No se almacenan en texto plano
- No se incluyen en respuestas JSON

### ✅ JWT
- Firma con secreto seguro
- Expiración configurable (default: 7 días)
- Verificación en cada petición protegida

### ✅ Validaciones
- Email único y formato válido
- Contraseña mínimo 6 caracteres
- Nombre mínimo 3 caracteres
- Teléfono 10 dígitos

### ✅ CORS
- Configurado para aceptar solo frontend autorizado
- Soporte para credenciales

### ✅ Variables de Entorno
- Secretos JWT protegidos
- Configuración de DB externa
- .env excluido de git

## 📝 Modelo de Usuario

```javascript
{
  nombre: String,          // Requerido, 3-50 caracteres
  email: String,           // Requerido, único, formato email
  password: String,        // Requerido, mínimo 6 caracteres (hasheado)
  tipo: String,            // estudiante | profesor | administrador
  telefono: String,        // Opcional, 10 dígitos
  direccion: {
    ciudad: String         // Opcional
  },
  activo: Boolean,         // true por defecto
  createdAt: Date,         // Automático
  updatedAt: Date          // Automático
}
```

## 🧪 Probar la API

### Con cURL

**Registro:**
```bash
curl -X POST http://localhost:5000/usuarios/registro \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Test User",
    "email": "test@ejemplo.com",
    "password": "123456",
    "tipo": "estudiante"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/usuarios/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@ejemplo.com",
    "password": "123456"
  }'
```

**Obtener Perfil:**
```bash
curl http://localhost:5000/usuarios/perfil \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

### Con Postman / Insomnia

1. Importa la colección de endpoints
2. Crea un usuario con POST /usuarios/registro
3. Copia el token de la respuesta
4. Usa el token en el header `Authorization: Bearer {token}`

## 🐛 Manejo de Errores

### Códigos de respuesta

- `200` - OK
- `201` - Creado
- `400` - Error de validación
- `401` - No autenticado
- `403` - Sin permisos
- `404` - No encontrado
- `500` - Error del servidor

### Formato de error

```json
{
  "success": false,
  "mensaje": "Descripción del error",
  "errores": ["Detalle 1", "Detalle 2"]
}
```

## 📊 Scripts disponibles

```bash
npm start        # Iniciar en producción
npm run dev      # Iniciar con nodemon (desarrollo)
npm test         # Ejecutar tests (por implementar)
```

## 🔧 Configuración Adicional

### Cambiar puerto

Modifica en `.env`:
```env
PORT=3001
```

### Tiempo de expiración del token

Modifica en `.env`:
```env
JWT_EXPIRES_IN=1d    # 1 día
JWT_EXPIRES_IN=7d    # 7 días
JWT_EXPIRES_IN=30d   # 30 días
```

### Base de datos remota (MongoDB Atlas)

Modifica en `.env`:
```env
MONGO_URI=mongodb+srv://usuario:password@cluster.mongodb.net/uniboost_db
```

## 🚧 Próximas Mejoras

- [ ] Tests unitarios con Jest
- [ ] Tests de integración
- [ ] Validación con express-validator
- [ ] Rate limiting
- [ ] Logging con Winston
- [ ] Documentación con Swagger
- [ ] Subida de archivos (fotos de perfil)
- [ ] Recuperación de contraseña
- [ ] Verificación de email
- [ ] Refresh tokens

## 📄 Licencia

ISC

## 👥 Autor

Proyecto UNIBOOST - 2026

---

**IMPORTANTE**: Recuerda cambiar el `JWT_SECRET` en producción y nunca compartir tu archivo `.env`.
