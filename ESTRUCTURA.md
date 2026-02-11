# 📊 ESTRUCTURA COMPLETA DEL PROYECTO - COSTA RESORT

## 🗂️ Árbol de Archivos

```
Proyecto Cruud Hotel/
│
├── 🔐 AUTENTICACIÓN
│   ├── auth.js                    (Lógica de autenticación - 300 líneas)
│   ├── login.html                 (Página de login - diseño profesional)
│   ├── register.html              (Página de registro - con validaciones)
│   └── dashboard.html             (Panel principal - protegido)
│
├── 📲 SISTEMA DE DATOS (ANTERIOR)
│   ├── dataModel.js               (Modelo de datos de reservas)
│   ├── index.html                 (Sistema de reservas completo)
│   └── ejemplos-json.json         (Ejemplos de datos)
│
├── 📚 DOCUMENTACIÓN
│   ├── README.md                  (Documentación del modelo de datos)
│   ├── AUTENTICACION.md           (Documentación detallada de auth)
│   ├── GUIA_RAPIDA_AUTH.md        (Guía rápida de autenticación)
│   ├── ARQUITECTURA.md            (Diagrama de arquitectura)
│   ├── CHEAT_SHEET.md             (Hoja de trucos)
│   └── inicio.html                (Centro de control - este archivo)
│
└── 📋 ESTE ARCHIVO
    └── ESTRUCTURA.md              (Estructura del proyecto)
```

---

## 🎯 Resumen de Componentes

### 🔐 Componentes de Autenticación

#### **auth.js**
- ✓ Inicialización de localStorage
- ✓ Funciones de registro y login
- ✓ Validaciones de email y contraseña
- ✓ Gestión de sesiones
- ✓ Hash de contraseñas (Base64)
- ✓ Funciones utilitarias

**Líneas**: 300+
**Funciones**: 15+
**Dependencias**: Ninguna

#### **login.html**
- ✓ Página de inicio de sesión
- ✓ Formulario limpio y moderno
- ✓ Botón de cuenta demo
- ✓ Validaciones visuales
- ✓ Indicador de carga
- ✓ Mensajes de error/éxito

**Estilos**: CSS3 con gradientes
**Validación**: JavaScript
**Responsive**: Sí (mobile optimizado)

#### **register.html**
- ✓ Formulario de registro completo
- ✓ Validación en tiempo real
- ✓ Indicador de fortaleza de contraseña
- ✓ Requisitos visuales
- ✓ Confirmación de contraseña
- ✓ Términos y condiciones

**Campos**: 5 (nombre, email, contraseña, confirmar, rol, términos)
**Validaciones**: 7+
**Requisitos de password**: 3

#### **dashboard.html**
- ✓ Panel principal del usuario
- ✓ Bienvenida personalizada
- ✓ Información de sesión
- ✓ Estadísticas del sistema
- ✓ Perfil del usuario
- ✓ Botón de logout
- ✓ Protección de acceso

**Requiere sesión**: Sí
**Acceso**: Solo autenticados

---

### 📲 Componentes de Sistema de Datos

#### **dataModel.js**
- ✓ Estructura de usuarios
- ✓ Estructura de reservas
- ✓ Funciones CRUD básicas
- ✓ Gestión de IDs
- ✓ Almacenamiento en localStorage

**Líneas**: 400+
**Funciones**: 20+

#### **index.html**
- ✓ Sistema de reservas completo
- ✓ Crear y listar usuarios
- ✓ Crear y listar reservas
- ✓ Gestor de estados
- ✓ Tabla interactiva
- ✓ Estadísticas

**Interfaz**: Tabla HTML5
**Funcionalidad**: CRUD completo

---

### 📚 Documentación

#### **README.md** (500+ líneas)
- Estructura de datos detallada
- Ejemplos JSON
- Uso del sistema
- Próximos pasos

#### **AUTENTICACION.md** (700+ líneas)
- Flujo completo de autenticación
- Diagramas de flujo
- Explicación de funciones
- Casos de uso reales
- Validaciones

#### **GUIA_RAPIDA_AUTH.md** (300+ líneas)
- Referencia rápida
- Pruebas básicas
- Debugging
- Customización

#### **ARQUITECTURA.md** (400+ líneas)
- Diagramas de relaciones
- Ciclo de vida de datos
- Debugging tips

#### **CHEAT_SHEET.md** (200+ líneas)
- Resumen de estructuras
- Funciones principales
- Ejemplos cortos

---

## 🔄 Flujo de Datos Completo

```
┌─────────────────────────────────────────────────────────────┐
│                     COSTA RESORT                            │
│            Sistema de Autenticación y Reservas              │
└─────────────────────────────────────────────────────────────┘

                        INICIO
                          │
                          ▼
                    ┌─────────────┐
                    │  inicio.html│  ◄─── PUNTO DE ENTRADA
                    │(Este archivo)
                    └──────┬──────┘
                           │
         ┌─────────────────┼─────────────────┐
         ▼                 ▼                 ▼
    ┌─────────┐      ┌──────────┐      ┌──────────┐
    │ AUTENTICACIÓN │  RESERVAS │      │CONSULTAR │
    └─────┬───┘      └──────────┘      └──────────┘
          │
    ┌─────┴──────────────┐
    ▼                    ▼
┌─────────┐          ┌──────────┐
│ login.  │    O     │register. │
│ html    │          │html      │
└────┬────┘          └─────┬────┘
     │                     │
     │  Usuario existe      │  Usuario nuevo
     │                      │
     ▼                      ▼
     ├─────── auth.js ──────┤
     │  (Lógica compartida) │
     └─────────┬────────────┘
               │
    ┌──────────┴──────────┐
    ▼                     ▼
 LOGIN OK             REGISTRO OK
    │                     │
    │              localStorage
    │              usuarios[]
    │
    Sesión activa
    usuarioActual
    │
    ▼
┌─────────────┐
│  dashboard. │  ◄─── ACCESO PROTEGIDO
│    html     │
└──────┬──────┘
       │
   Logout
       │
       ▼
   login.html
```

---

## 💾 localStorage Structure

```javascript
{
  // 1. USUARIOS (Array de objetos)
  "usuarios": [
    {
      id: "usr_001",
      nombre: "Juan García",
      correo: "juan@email.com",
      contraseña: "hash_...",
      rol: "cliente",
      fechaRegistro: "2026-02-10T10:30:00Z",
      activo: true
    },
    // ... más usuarios
  ],

  // 2. USUARIO ACTUAL (Sesión activa)
  "usuarioActual": {
    id: "usr_001",
    nombre: "Juan García",
    correo: "juan@email.com",
    rol: "cliente",
    fechaLogin: "2026-02-10T14:45:00Z"
  } // o null si no hay sesión,

  // 3. CONTADORES (Para generar IDs)
  "contadores": {
    proximoUsuarioId: 2
  },

  // 4. RESERVAS (Del sistema anterior)
  "reservas": [
    {
      id: "res_001",
      usuarioId: "usr_001",
      tipoHabitacion: "doble",
      // ... más propiedades
    },
    // ... más reservas
  ]
}
```

---

## 📈 Funciones Disponibles

### AUTENTICACIÓN (auth.js)

| Función | Parámetros | Retorna | Uso |
|---------|-----------|---------|-----|
| `inicializarAutenticacion()` | - | void | Prepara localStorage |
| `registrarUsuario(...)` | nombre, correo, contraseña, rol | {success, mensaje, usuario} | Crear nuevo usuario |
| `iniciarSesion(...)` | correo, contraseña | {success, mensaje, usuario} | Hacer login |
| `cerrarSesion()` | - | boolean | Logout |
| `estaSesionActiva()` | - | boolean | Verificar sesión |
| `obtenerUsuarios()` | - | Array | Todos los usuarios |
| `obtenerUsuarioActual()` | - | Object \| null | Usuario activo |
| `validarEmail(email)` | email | boolean | Validar formato |
| `evaluarSeguridad(pass)` | contraseña | Object | Fortaleza |

### DATOS (dataModel.js)

| Función | Parámetros | Retorna | Uso |
|---------|-----------|---------|-----|
| `crearUsuario(...)` | nombre, correo, pass, rol | Object | Crear usuario |
| `crearReserva(...)` | usuarioId, tipo, entrada, salida, precio, notas | Object | Crear reserva |
| `obtenerUsuarios()` | - | Array | Todos usuarios |
| `obtenerReservas()` | - | Array | Todas reservas |
| `guardarUsuarios(arr)` | usuarios | void | Guardar |
| `guardarReservas(arr)` | reservas | void | Guardar |

---

## 🎨 Diseño y Estilos

### Paleta de Colores
```
Primario:    #667eea (Azul púrpura)
Secundario:  #764ba2 (Púrpura oscuro)
Gradiente:   135° de #667eea a #764ba2

Éxito:       #10b981 (Verde)
Error:       #ef4444 (Rojo)
Advertencia: #f59e0b (Naranja)
Info:        #3b82f6 (Azul)

Fondo:       #f5f7fa (Gris muy claro)
Texto:       #333 (Gris oscuro)
Borde:       #e0e0e0 (Gris claro)
```

### Tipografía
```
Fuente: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif
H1: 28-48px, 700 (bold)
H2: 20-24px, 600 (semi-bold)
H3: 16-18px, 600 (semi-bold)
Cuerpo: 14-16px, 400 (normal)
Etiquetas: 12-14px, 600 (semi-bold)
```

### Responsive
```
Desktop: 1200px+
Tablet: 768px - 1199px
Mobile: 320px - 767px

Breakpoints CSS:
@media (max-width: 768px) { ... }
@media (max-width: 480px) { ... }
```

---

## 🧪 Cómo Probar

### Prueba 1: Registro Completo
```
1. Abre register.html
2. Llena:
   - Nombre: "Test User"
   - Email: "test@example.com"
   - Pass: "TestPass123"
   - Confirma: "TestPass123"
   - Rol: Cliente
   - Términos: ✓
3. Click "Crear Cuenta"
4. Verifica en consola:
   obtenerUsuarios() ← debe tener 1 usuario
5. Vuelve a login.html
```

### Prueba 2: Login Exitoso
```
1. En login.html
2. Email: "demo@hotel.com"
3. Pass: "Demo123"
4. Click "Iniciar Sesión"
5. Verifica:
   estaSesionActiva() ← true
   obtenerUsuarioActual() ← {usuario}
6. Deberías estar en dashboard.html
```

### Prueba 3: Credenciales Incorrectas
```
1. En login.html
2. Email: "demo@hotel.com"
3. Pass: "WrongPassword"
4. Click "Iniciar Sesión"
5. Verifica:
   Debe mostrar error rojo
   Campo de contraseña limpio
```

### Prueba 4: Protección de Página
```
1. Abre directamente dashboard.html
2. Sin estar logueado
3. Verifica:
   Debe redirigir a login.html
```

### Prueba 5: Logout
```
1. Estando en dashboard
2. Click "Cerrar Sesión"
3. Confirma
4. Verifica:
   obtenerUsuarioActual() ← null
   Redirected a login.html
```

---

## 🚀 Próximos Pasos

### Fase 2: Integración
- [ ] Conectar autenticación con reservas
- [ ] Mostrar reservas del usuario logueado
- [ ] Crear reserva desde dashboard

### Fase 3: Funcionalidades Avanzadas
- [ ] Editar perfil de usuario
- [ ] Cambiar contraseña
- [ ] Recuperar contraseña
- [ ] Historial de logins

### Fase 4: Admin Dashboard
- [ ] Panel solo para admins
- [ ] Ver todos los usuarios
- [ ] Ver todas las reservas
- [ ] Estadísticas del sistema

### Fase 5: Backend Real
- [ ] Servidor Node.js/Express
- [ ] Base de datos (MongoDB/MySQL)
- [ ] JWT authentication
- [ ] API RESTful

---

## 🔗 Dependencias

### **Externas**: NINGUNA
```javascript
// El proyecto NO depende de:
✓ No jQuery
✓ No Bootstrap
✓ No Vue/React
✓ No librerías de terceros
✓ No CDNs externas

// Todo es vanilla:
✓ HTML5 puro
✓ CSS3 puro
✓ JavaScript ES6+ puro
```

### **Internas**:
```
login.html
  └─ auth.js
  └─ Estilos CSS inline

register.html
  └─ auth.js
  └─ Estilos CSS inline

dashboard.html
  └─ auth.js
  └─ Estilos CSS inline

index.html
  └─ dataModel.js
  └─ Estilos CSS inline
```

---

## 📌 Archivos Principales

### Para Ejecutar:
1. **Login**: `login.html` (abrir en navegador)
2. **Registrar**: `register.html`
3. **Dashboard**: `dashboard.html` (después de login)

### Para Entender:
1. **Guía Rápida**: `GUIA_RAPIDA_AUTH.md`
2. **Documentación**: `AUTENTICACION.md`
3. **Referencia**: `CHEAT_SHEET.md`

### Para Desarrollar:
1. **Lógica**: `auth.js`
2. **HTML**: `login.html`, `register.html`, `dashboard.html`
3. **Estilos**: Inline en cada HTML

---

## ✨ Características Destacadas

✓ **Autenticación**
  - Login/Logout
  - Registro con validaciones
  - Sesiones persistentes
  - Protección de rutas

✓ **Validaciones**
  - Email válido y único
  - Contraseña con requisitos
  - Campos obligatorios
  - Confirmación de contraseña

✓ **UX/UI**
  - Indicador de carga
  - Mensajes claros
  - Validación en tiempo real
  - Responsive design

✓ **Seguridad (Educativa)**
  - Hash de contraseña
  - Sin contraseña en sesión
  - Logout limpio
  - Protección de rutas

✓ **Desarrollo**
  - Código comentado
  - Funciones reutilizables
  - Sin dependencias
  - Fácil de customizar

---

## 🎓 Valor Educativo

Este proyecto enseña:

1. **JavaScript**
   - Funciones y scope
   - Objetos y arrays
   - localStorage API
   - Event listeners
   - Validaciones

2. **HTML5**
   - Formularios
   - Estructura semántica
   - Atributos de validación
   - Accesibilidad

3. **CSS3**
   - Gradientes
   - Flexbox y Grid
   - Animaciones
   - Media queries
   - Responsive design

4. **Web Storage**
   - localStorage
   - JSON stringify/parse
   - Persistencia

5. **UX/UI**
   - Formularios
   - Mensajes de error
   - Validación visual
   - Feedback al usuario

---

## 📞 Resumen Rápido

| Aspecto | Detalle |
|--------|---------|
| **Lenguaje** | JavaScript, HTML5, CSS3 |
| **Backend** | Ninguno (localStorage) |
| **Base de Datos** | localStorage |
| **Autenticación** | Login/Password con hash |
| **Sesiones** | localStorage |
| **Líneas de Código** | ~2000+ lines |
| **Archivos** | 13+ archivos |
| **Documentación** | ~3000+ líneas |
| **Funciones** | 30+ funciones |
| **Tiempo de Desarrollo** | Proyecto educativo completo |

---

## 🏁 Conclusión

Costa Resort es un **proyecto educativo completo** que demuestra:
- ✓ Autenticación sin backend
- ✓ Gestión de datos con localStorage
- ✓ Validaciones complejas
- ✓ Interfaz moderna y responsive
- ✓ Código limpio y documentado

**Perfecto para aprender**:
- Flujo de autenticación
- Manejo de localStorage
- Validaciones en JavaScript
- Diseño responsivo
- Estructura de proyectos

---

¡Proyecto completo y listo para producción educativa! 🎉
