# 📁 Estructura Completa del Proyecto - Costa Resort

## 🏢 Vista General

Costa Resort es un **sistema educativo completo de autenticación y reservas de hotel** construido con:
- **Frontend**: HTML5, CSS3, JavaScript Vanilla ES6+
- **Storage**: localStorage (sin backend)
- **Documentación**: Exhaustiva con diagramas

## 📊 Estructura de Carpetas

```
Proyecto Cruud Hotel/
│
├── 📄 ARCHIVOS PRINCIPALES
│   ├── login.html                 # Página de inicio de sesión
│   ├── register.html              # Página de registro
│   ├── dashboard.html             # Panel principal del usuario
│   ├── index.html                 # Sistema de reservas
│   ├── inicio.html                # Centro de control
│   └── test.html                  # Suite de pruebas ⭐ NUEVO
│
├── 🔧 ARCHIVOS DE LÓGICA
│   ├── auth.js                    # Módulo de autenticación
│   └── dataModel.js               # Modelo de datos y reservas
│
├── 📚 DOCUMENTACIÓN
│   ├── README.md                  # Documentación original
│   ├── AUTENTICACION.md           # Guía completa de auth
│   ├── GUIA_RAPIDA_AUTH.md        # Quick start
│   ├── ARQUITECTURA.md            # Diagramas y arquitectura
│   ├── CHEAT_SHEET.md             # Referencia rápida
│   ├── ESTRUCTURA.md              # Este archivo
│   └── TEST_README.md             # Guía de pruebas ⭐ NUEVO
│
└── 📋 LISTA DE CAMBIOS
    └── CHANGELOG.md               # Historial de versiones
```

## 📄 Descripción de Archivos

### HTML - Interfaz de Usuario

#### 1. **login.html** - Pagina de Inicio de Sesión
```
Ubicación: Raíz del proyecto
Tamaño: ~8 KB
Dependencias: auth.js
```
**Propósito**: Punto de entrada para usuarios registrados

**Características**:
- ✅ Formulario de email/contraseña
- ✅ Checkbox "Recordarme"
- ✅ Botón "Cuenta Demo"
- ✅ Link a registro
- ✅ Validación en tiempo real
- ✅ Indicador de carga
- ✅ Diseño responsivo
- ✅ Manejo de errores

**Flujo**:
```
Usuario ingresa credenciales
         ↓
JavaScript valida formato
         ↓
Llama a iniciarSesion()
         ↓
localStorage se actualiza
         ↓
Redirección a dashboard.html
```

#### 2. **register.html** - Pagina de Registro
```
Ubicación: Raíz del proyecto
Tamaño: ~10 KB
Dependencias: auth.js
```
**Propósito**: Crear nuevas cuentas de usuario

**Características**:
- ✅ Campos: nombre, email, contraseña, rol
- ✅ Validador de fortaleza de contraseña en vivo
- ✅ Indicadores de requisitos (✓/†)
- ✅ Confirmación de contraseña
- ✅ Términos & Condiciones
- ✅ Evaluación de seguridad completa
- ✅ Diseño responsivo
- ✅ Feedback visual

**Validaciones**:
```
✓ Nombre: No vacío
✓ Email: Formato válido + Único
✓ Contraseña: 6+ caracteres, mayúscula, número
✓ Confirmación: Coincide exactamente
✓ Términos: Debe aceptar
✓ Rol: cliente o admin
```

#### 3. **dashboard.html** - Panel Principal
```
Ubicación: Raíz del proyecto
Tamaño: ~12 KB
Dependencias: auth.js
```
**Propósito**: Home del usuario autenticado

**Características**:
- ✅ Protección de ruta (redirige a login si no hay sesión)
- ✅ Barra de navegación con avatar
- ✅ Saludo personalizado
- ✅ Estadísticas del sistema
- ✅ Tarjetas de características
- ✅ Panel de perfil
- ✅ Botón de logout
- ✅ Información de sesión

**Elementos**:
- Navbar con usuario y rol
- Sección de bienvenida
- Estadísticas (reservas, ingresos, usuarios)
- Feature cards (Mis Reservas, Nueva Reserva, Perfil)
- Datos del usuario
- Consola debug

#### 4. **index.html** - Sistema de Gestión de Reservas
```
Ubicación: Raíz del proyecto
Tamaño: ~15 KB
Dependencias: dataModel.js
```
**Propósito**: Interfaz completa CRUD para reservas

**Características**:
- ✅ Formulario para crear usuarios
- ✅ Formulario para crear reservas
- ✅ Tabla de usuarios con acciones
- ✅ Tabla de reservas con acciones
- ✅ Estadísticas en vivo
- ✅ Botones: Confirmar, Cancelar, Editar, Eliminar
- ✅ Badges de estado
- ✅ Actualización de tablas en tiempo real

**Acciones**:
- Crear usuario → Asiga ID automático
- Crear reserva → Vincula a usuario
- Confirmar → Cambia estado
- Cancelar → Marca como cancelada
- Editar → Modifica valores
- Eliminar → Remueve del sistema

#### 5. **inicio.html** - Centro de Control
```
Ubicación: Raíz del proyecto
Tamaño: ~25 KB
Dependencias: Ninguna
```
**Propósito**: Landing page y hub de navegación

**Contenido**:
- ✅ Quick links a todas las páginas
- ✅ Credenciales demo
- ✅ Descripción de características
- ✅ Flujos de trabajo
- ✅ Estructura del proyecto
- ✅ Información de archivos
- ✅ Comparativas
- ✅ Links a documentación

**Secciones**:
1. Header y Quick Links
2. Credenciales Demo
3. Comparativa (Auth vs Reservas)
4. Flujos de Trabajo
5. Estructura del Proyecto
6. Sistema de Datos
7. Documentación

#### 6. **test.html** - Suite de Pruebas ⭐ NUEVO
```
Ubicación: Raíz del proyecto
Tamaño: ~20 KB
Dependencias: auth.js, dataModel.js
```
**Propósito**: Testing integral del sistema

**Características**:
- ✅ 6 conjuntos de pruebas
- ✅ Consola de ejecución
- ✅ Resultados visuales
- ✅ Tests independientes
- ✅ Ejecución completa
- ✅ Reset de datos
- ✅ Interfaz profesional

**Tests Incluidos**:
1. Sistema de Autenticación (5 tests)
2. Sistema de Datos (5 tests)
3. localStorage (5 tests)
4. Validaciones (8 tests)
5. Control de Acceso (3 tests)
6. Flujo Completo (5 tests)

### JavaScript - Lógica de Aplicación

#### 1. **auth.js** - Módulo de Autenticación
```
Ubicación: Raíz del proyecto
Tamaño: ~15 KB (370 líneas)
Dependencias: Ninguna
Exporta: 15+ funciones
```

**Arquitectura**:
```javascript
// INICIALIZACIÓN
inicializarAutenticacion()

// AUTENTICACIÓN
registrarUsuario(nombre, correo, contraseña, rol)
iniciarSesion(correo, contraseña)
cerrarSesion()

// SESIÓN
estaSesionActiva()
obtenerUsuarioActual()
requerirSesion(rutaLogin)

// VALIDACIÓN
validarEmail(email)
evaluarSeguridad(contraseña)

// UTILITARIOS
hashPassword(contraseña)
verificarPassword(contraseña, hash)
obtenerUsuarios()
obtenerUsuarioPorEmail(email)
```

**Funciones Principales**:

```javascript
// 1. Inicializar
inicializarAutenticacion()
// Prepara localStorage con estructura base
// Crea cuenta demo automáticamente

// 2. Registrar
registrarUsuario(nombre, correo, contraseña, rol)
// Entrada: nombre (str), correo (str), contraseña (str), rol ('cliente'|'admin')
// Salida: {success: bool, mensaje: str, usuario: obj}
// Validaciones: 7 puntos

// 3. Login
iniciarSesion(correo, contraseña)
// Entrada: correo (str), contraseña (str)
// Salida: {success: bool, mensaje: str, usuario: obj}
// Verifica contra hash almacenado

// 4. Verificar Sesión
estaSesionActiva()
// Salida: true/false
// Revisa localStorage["usuarioActual"]

// 5. Logout
cerrarSesion()
// Limpia sesión
// Elimina localStorage["usuarioActual"]
```

**Estructura localStorage**:
```javascript
{
  "usuarios": [
    {
      "id": 1,
      "nombre": "Demo User",
      "correo": "demo@hotel.com",
      "password_hash": "aH...abc123",
      "rol": "admin",
      "fecha_creacion": "2024-01-20"
    }
  ],
  "usuarioActual": {
    "id": 1,
    "nombre": "Demo User",
    "correo": "demo@hotel.com",
    "rol": "admin"
  },
  "contadores": {
    "usuarios": 1,
    "reservas": 0
  },
  "recordarEmail": "demo@hotel.com"
}
```

#### 2. **dataModel.js** - Modelo de Datos
```
Ubicación: Raíz del proyecto
Tamaño: ~20 KB (400+ líneas)
Dependencias: Ninguna
Exporta: 20+ funciones
```

**Enumeraciones**:
```javascript
TIPOS_HABITACION = {
  SIMPLE: 'simple',
  DOBLE: 'doble',
  SUITE: 'suite',
  DELUXE: 'deluxe'
}

ROLES_USUARIO = {
  CLIENTE: 'cliente',
  ADMIN: 'admin'
}

ESTADOS_RESERVA = {
  PENDIENTE: 'pendiente',
  CONFIRMADA: 'confirmada',
  CANCELADA: 'cancelada'
}
```

**Funciones de Usuario**:
```javascript
crearUsuario(nombre, correo, contraseña, rol)
obtenerUsuarios()
obtenerUsuario(id)
actualizarUsuario(id, datos)
eliminarUsuario(id)
```

**Funciones de Reserva**:
```javascript
crearReserva(usuarioId, tipoHabitacion, fechaEntrada, fechaSalida, precio, notas)
obtenerReservas()
obtenerReserva(id)
obtenerReservasPorUsuario(usuarioId)
actualizarReserva(id, datos)
eliminarReserva(id)
```

**Utilidades**:
```javascript
generarId(tipo)           // Auto-increment
obtenerPrecioBase(tipo)   // Por tipo de habitación
calcularDias(entrada, salida)
calcularPrecioFinal(precio, dias)
cambiarEstado(id, nuevoEstado)
```

### 📚 Documentación

#### 1. **README.md** - Documentación Original
```
Ubicación: Raíz
Tamaño: ~10 KB
Contenido:
- Descripción general del proyecto
- Stack tecnológico
- Estructura de datos
- Guía de inicio rápido
```

#### 2. **AUTENTICACION.md** - Guía Completa
```
Ubicación: Raíz
Tamaño: ~30 KB
Contenido:
- Flujos de autenticación
- Ciclo de vida de sesión
- Validaciones detalladas
- Diagramas de estado
- Ejemplos de código
- localStorage exacto
- Casos de uso
- Troubleshooting
```

**Secciones**:
1. Introducción
2. Flujo Completo de Autenticación
3. Funciones Disponibles
4. Validaciones
5. Gestión de Sesión
6. Errores y Recuperación
7. Ejemplos Prácticos

#### 3. **GUIA_RAPIDA_AUTH.md** - Quick Start
```
Ubicación: Raíz
Tamaño: ~12 KB
Contenido:
- 2 minuto setup
- Copy-paste examples
- Funciones más usadas
- Debugging tips
- Customización
```

#### 4. **ARQUITECTURA.md** - Diseño del Sistema
```
Ubicación: Raíz
Tamaño: ~15 KB
Contenido:
- Diagramas de flujo
- Relaciones entre módulos
- Ciclo de vida
- Patrones de diseño
- Diagrams ASCII
```

#### 5. **CHEAT_SHEET.md** - Referencia Rápida
```
Ubicación: Raíz
Tamaño: ~8 KB
Contenido:
- Función por función
- Parámetros y retorno
- Error codes
- localStorage keys
```

#### 6. **ESTRUCTURA.md** - Este Documento
```
Ubicación: Raíz
Tamaño: ~20 KB
Contenido: Descripción completa del proyecto
```

#### 7. **TEST_README.md** - Guía de Pruebas ⭐ NUEVO
```
Ubicación: Raíz
Tamaño: ~15 KB
Contenido:
- Cómo usar test.html
- Descripción de tests
- Interpretación de resultados
- Troubleshooting
- Casos de uso
```

## 🔗 Relaciones entre Archivos

```
inicio.html (Hub)
├── login.html → auth.js → localStorage
├── register.html → auth.js → localStorage
├── dashboard.html → auth.js → localStorage
├── index.html → dataModel.js → localStorage
└── test.html ⭐ → auth.js + dataModel.js → localStorage
```

## 💾 Flujo de Datos

### Autenticación
```
login.html
    ↓
 (usuario ingresa credenciales)
    ↓
auth.js : iniciarSesion()
    ↓
localStorage: usuarioActual
    ↓
dashboard.html (ruta protegida)
```

### Reservas
```
index.html
    ↓
 (usuario crea reserva)
    ↓
dataModel.js : crearReserva()
    ↓
localStorage: reservas
    ↓
Tabla actualizada
```

### Testing
```
test.html
    ↓
 (ejecutar tests)
    ↓
auth.js + dataModel.js
    ↓
localStorage modificado
    ↓
Resultados mostrados
```

## 🔐 Protección de Rutas

- **login.html**: Pública (sin protección)
- **register.html**: Pública (sin protección)
- **dashboard.html**: ✅ Protegida (redirige a login)
- **index.html**: Pública pero intencional para demo
- **test.html**: Pública (herramienta de desarrollo)

## 📊 Estadísticas del Código

### JavaScript
```
auth.js:        370 líneas
dataModel.js:   400 líneas
Total JS:       770 líneas
```

### HTML
```
login.html:     200 líneas
register.html:  250 líneas
dashboard.html: 270 líneas
index.html:     350 líneas
inicio.html:    450 líneas
test.html:      650 líneas
Total HTML:     2,170 líneas
```

### CSS
```
Total CSS:      ~1,500 líneas (embebido en HTML)
```

### Documentación
```
README.md:            200 líneas
AUTENTICACION.md:     700 líneas
GUIA_RAPIDA_AUTH.md:  300 líneas
ARQUITECTURA.md:      400 líneas
CHEAT_SHEET.md:       200 líneas
ESTRUCTURA.md:        400 líneas
TEST_README.md:       350 líneas
Total Docs:           2,550 líneas
```

### Total del Proyecto
```
Código funcional:    3,000+ líneas
Documentación:       2,550+ líneas
Total:              ~5,500+ líneas
Tamaño en disco:    ~250 KB
```

## 🚀 Puntos de Entrada

### Para Usuarios
1. **inicio.html** ← Recomendado
2. login.html (si ya tiene cuenta)
3. register.html (si es nuevo)

### Para Desarrolladores
1. **test.html** ← Recomendado (verify functionality)
2. auth.js (entender autenticación)
3. dataModel.js (entender datos)
4. AUTENTICACION.md (documentación)

### Para Testing
1. **test.html** ← Suite de pruebas
2. Consola F12 para debugging
3. DevTools → Storage → localStorage

## ✅ Checklist de Funcionalidad

### ✅ Completado
- [x] Registro de usuarios
- [x] Login/Logout
- [x] Validación de email
- [x] Validación de contraseña
- [x] localStorage persistence
- [x] Session management
- [x] CRUD de usuarios
- [x] CRUD de reservas
- [x] Roles (cliente/admin)
- [x] Rutas protegidas
- [x] Suite de pruebas
- [x] Documentación completa

### 🔄 Parcial
- [x] UI role-based (estructura lista)

### ⏳ Futuro
- [ ] Admin dashboard diferenciado
- [ ] Forgot password
- [ ] Email verification
- [ ] Backend API
- [ ] Base de datos real

## 📝 Notas Importantes

1. **Sin Backend**: Todo en frontend + localStorage
2. **Educativo**: Para aprender JavaScript, HTML, CSS
3. **Standalone**: Sin dependencias externas
4. **Responsive**: Funciona en móvil, tablet, desktop
5. **Cross-browser**: Chrome, Firefox, Safari, Edge

### Navegadores Soportados
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### NO Soportado
- Internet Explorer 11 (ES6 required)
- Navegadores muy antiguos

## 🆘 Support & Troubleshooting

**Problema**: "Archivo no encontrado"
- Solución: Verifica que todos los archivos están en la misma carpeta

**Problema**: "console says 'undefined'"
- Solución: Haz F5 (refresh) en el navegador

**Problema**: "localStorage lleno"
- Solución: Usa button Reset en test.html o `localStorage.clear()`

**Problema**: "Tests fallan"
- Solución: Abre F12 → Console → ve los errores específicos

## 🔄 Versión

```
Costa Resort v1.0
Última actualización: 2024
Estado: Funcional ✅
```

---

Para más información, ver:
- [AUTENTICACION.md](AUTENTICACION.md)
- [GUIA_RAPIDA_AUTH.md](GUIA_RAPIDA_AUTH.md)
- [ARQUITECTURA.md](ARQUITECTURA.md)
- [TEST_README.md](TEST_README.md)
