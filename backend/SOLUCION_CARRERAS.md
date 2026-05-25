# 🔧 Solución: Lectura de Carreras Existentes en MongoDB

## Problema Identificado

El backend no estaba leyendo las carreras existentes en la colección `carreras` de MongoDB porque:

1. **Filtro muy restrictivo**: El controlador buscaba `{ activo: true }`
2. **Carreras sin campo `activo`**: Las carreras existentes en MongoDB no tienen este campo definido
3. **Resultado**: Ninguna carrera era devuelta por los endpoints

## Solución Implementada

### 1. Actualización del Controlador de Carreras

**Archivo modificado:** `backend/controllers/carreraControllers.js`

**Cambio aplicado:**
```javascript
// ANTES (muy restrictivo)
const filtro = { activo: true }

// DESPUÉS (flexible)
const filtro = { 
    $or: [
        { activo: true },              // Carreras marcadas como activas
        { activo: { $exists: false } } // Carreras sin el campo activo
    ]
}
```

**Funciones actualizadas:**
- ✅ `obtenerCarreras()` - Endpoint GET /carreras
- ✅ `obtenerFacultades()` - Endpoint GET /carreras/facultades
- ✅ `obtenerModalidades()` - Endpoint GET /carreras/modalidades

### 2. Verificación de Datos

Ejecutamos scripts de prueba que confirmaron:

```
✅ Base de datos: UniBoost
✅ Total de carreras: 13 (todas visibles)
✅ Facultades distintas: 6
✅ Modalidades distintas: 1 (Presencial)
```

**Carreras detectadas:**
1. Administración de Empresas
2. Contaduría Pública
3. Derecho
4. Entrenamiento Deportivo y social
5. Finanzas y Negocios Internacionales
6. Ingeniería Ambiental y de Saneamiento
7. Ingeniería Civil
8. Ingeniería Electrónica
9. Ingeniería Energética
10. Ingeniería de Software y Computación
11. Licenciado en Educación Infantil
12. odontologia (sin facultad definida)
13. qwerqwr (sin facultad definida)

## Beneficios de esta Solución

### ✅ Ventajas
1. **Compatibilidad**: Funciona con carreras nuevas y existentes
2. **No destructiva**: No requiere modificar datos existentes en MongoDB
3. **Flexible**: Permite usar el campo `activo` cuando esté disponible
4. **Escalable**: Nuevas carreras con `activo: false` serán correctamente ocultadas

### 🔄 Comportamiento
- Carreras con `activo: true` → Se muestran ✅
- Carreras sin campo `activo` → Se muestran ✅
- Carreras con `activo: false` → Se ocultan ❌

## Testing

### Script de Prueba Creado
**Archivo:** `backend/test-carreras.js`

**Ejecutar:**
```bash
cd backend
node test-carreras.js
```

**Resultado esperado:**
```
🎓 Total de carreras encontradas: 13
📋 Listado de carreras: [lista completa]
🏛️  Facultades disponibles: [6 facultades]
📚 Modalidades disponibles: [1 modalidad]
```

## Endpoints Actualizados

### GET /carreras
**Descripción:** Obtiene todas las carreras (activas o sin campo activo)

**Query params opcionales:**
- `facultad` - Filtrar por facultad
- `modalidad` - Filtrar por modalidad
- `buscar` - Búsqueda de texto

**Ejemplo:**
```bash
curl http://localhost:5000/carreras
curl "http://localhost:5000/carreras?facultad=Facultad de Ingeniería"
curl "http://localhost:5000/carreras?modalidad=Presencial"
```

### GET /carreras/facultades
**Descripción:** Obtiene lista de facultades únicas

**Ejemplo:**
```bash
curl http://localhost:5000/carreras/facultades
```

**Respuesta esperada:**
```json
{
  "success": true,
  "cantidad": 6,
  "facultades": [
    "Facultad de Ingeniería",
    "Facultad de Ciencias Administrativas, Contables y Económicas",
    ...
  ]
}
```

### GET /carreras/modalidades
**Descripción:** Obtiene lista de modalidades únicas

**Ejemplo:**
```bash
curl http://localhost:5000/carreras/modalidades
```

## Próximos Pasos Recomendados

### 1. Limpiar Carreras de Prueba
Las carreras "odontologia" y "qwerqwr" parecen ser de prueba. Para eliminarlas:

**Opción A: Desde MongoDB Atlas**
- Ir a la colección `carreras`
- Buscar y eliminar los documentos

**Opción B: Desde el backend (crear script)**
```javascript
// Marcar como inactivas (no eliminar)
await Carrera.updateMany(
  { titulo: { $in: ['odontologia', 'qwerqwr'] } },
  { $set: { activo: false } }
)
```

### 2. Agregar Campo `activo` a Carreras Existentes (Opcional)
Si quieres estandarizar todas las carreras:

```javascript
// Script para agregar activo: true a todas las carreras sin el campo
await Carrera.updateMany(
  { activo: { $exists: false } },
  { $set: { activo: true } }
)
```

### 3. Validar Carreras sin Facultad
Las carreras "odontologia" y "qwerqwr" no tienen facultad definida. Considera:
- Agregar validación en el frontend
- Hacer `facultad` requerido en el modelo (ya lo es)

## Verificación Final

### Iniciar el Servidor
```bash
cd backend
npm run dev
```

### Probar el Endpoint
```bash
curl http://localhost:5000/carreras
```

**Resultado esperado:**
```json
{
  "success": true,
  "cantidad": 13,
  "carreras": [
    {
      "_id": "...",
      "titulo": "Ingeniería de Software y Computación",
      "modalidad": "Presencial",
      "duracion": "10 semestres",
      "facultad": "Facultad de Ingeniería",
      ...
    },
    ...
  ]
}
```

### Probar en el Frontend
1. Iniciar frontend: `cd frontend && npm start`
2. Navegar a `/carreras`
3. Verificar que se muestren las 13 carreras
4. Probar filtros por facultad y modalidad

## Notas Adicionales

### Campo `activo` en el Modelo
El modelo de Carrera mantiene:
```javascript
activo: {
    type: Boolean,
    default: true
}
```

Esto significa que:
- **Nuevas carreras** creadas tendrán automáticamente `activo: true`
- **Carreras existentes** sin el campo seguirán funcionando
- **Carreras marcadas como inactivas** (`activo: false`) serán ocultadas

### Migración Gradual
Si en el futuro quieres migrar todas las carreras para tener el campo `activo`:
1. Ejecutar script de actualización masiva
2. Remover el `$exists: false` del filtro
3. Todo seguirá funcionando igual

## Resumen de Archivos Modificados

```
backend/
├── controllers/
│   └── carreraControllers.js  ✏️ MODIFICADO
├── test-carreras.js           ✨ NUEVO (script de prueba)
└── SOLUCION_CARRERAS.md       ✨ NUEVO (este archivo)
```

## Estado Actual

✅ **PROBLEMA RESUELTO**
- Las 13 carreras existentes en MongoDB ahora son visibles
- Los endpoints funcionan correctamente
- Los filtros de facultad y modalidad operan bien
- Compatibilidad con carreras con y sin campo `activo`

---

**Fecha de solución:** Mayo 23, 2026
**Desarrollador:** OpenCode Assistant
**Proyecto:** UNIBOOST - Plataforma Universitaria
