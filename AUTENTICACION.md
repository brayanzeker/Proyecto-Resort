# 🔐 FLUJO DE AUTENTICACIÓN - COSTA RESORT

## 📖 Tabla de Contenidos
1. [Descripción General](#descripción-general)
2. [Estructura del Flujo](#estructura-del-flujo)
3. [Archivos Creados](#archivos-creados)
4. [Componentes del Sistema](#componentes-del-sistema)
5. [Flujos de Usuario](#flujos-de-usuario)
6. [Validaciones](#validaciones)
7. [Almacenamiento en localStorage](#almacenamiento-en-localstorage)
8. [Funciones de Autenticación](#funciones-de-autenticación)
9. [Cómo Usar](#cómo-usar)
10. [Caso de Uso Completo](#caso-de-uso-completo)

---

## Descripción General

El flujo de autenticación de **Costa Resort** es un sistema completo de gestión de sesiones y usuario para un proyecto educativo.

### Características:
✓ **Login**: Iniciar sesión con correo y contraseña
✓ **Registro**: Crear nuevas cuentas de usuario
✓ **Validaciones**: Campos obligatorios, formato de email, contraseñas seguras
✓ **Sesiones**: Mantener usuario activo en localStorage
✓ **Protección**: Restricción de acceso a páginas sin sesión
✓ **Logout**: Cerrar sesión y limpiar datos

---

## Estructura del Flujo

```
┌─────────────────────────────────────────────────────────────┐
│                   COSTA RESORT                              │
│              Sistema de Autenticación                        │
└─────────────────────────────────────────────────────────────┘

                        ┌──────────────┐
                        │  login.html  │ ◄─── PÁGINA INICIAL
                        └──────┬───────┘
                               │
                ┌──────────────┴──────────────┐
                ▼                             ▼
        ┌─────────────────┐      ┌─────────────────┐
        │  Iniciar Sesión │      │  Registrarse    │
        │   (existente)   │      │   (nuevo)       │
        └────────┬────────┘      └────────┬────────┘
                 │                        │
                 │                   register.html
                 │                        │
                 │                   Crear usuario
                 │                        │
                 │              Guardar en localStorage
                 │                        │
                 │                  Volver a login.html
                 │                        │
                 │◄───────────────────────┘
                 │
            Validar credenciales
                 │
        ┌────────┴────────┐
        ▼                 ▼
    ✓ Correcto      ✗ Error
        │                │
        │         Mostrar mensaje
        │                │
    Guardar usuario      Limpiar form
    como "usuarioActual"
        │
        ▼
    dashboard.html ◄─── ACCESO PROTEGIDO
        │
        │
        ▼
    Cerrar Sesión
        │
        ▼
    login.html
```

---

## Archivos Creados

### 1. **auth.js**
Archivo de lógica de autenticación

**Funciones principales:**
- `inicializarAutenticacion()` - Prepara localStorage
- `registrarUsuario(nombre, correo, contraseña, rol)` - Registra nuevo usuario
- `iniciarSesion(correo, contraseña)` - Inicia sesión
- `cerrarSesion()` - Cierra sesión
- `estaSesionActiva()` - Verifica si hay sesión
- `requieirSesion(ruta)` - Protege páginas
- Validaciones y funciones utilitarias

### 2. **login.html**
Página de inicio de sesión

**Elementos:**
- Logo y nombre del hotel (Costa Resort)
- Formulario de login (email, contraseña)
- Opciones de "Recordarme" y "Olvidé contraseña"
- Botón para ir al registro
- Botón de cuenta demo

### 3. **register.html**
Página de registro de usuarios

**Elementos:**
- Formulario de registro (nombre, email, contraseña, rol)
- Validador de contraseña en tiempo real
- Requisitos visuales de contraseña
- Términos y condiciones
- Volver al login

### 4. **dashboard.html**
Página principal después del login

**Elementos:**
- Barra de navegación con usuario
- Bienvenida personalizada
- Estadísticas del sistema
- Tarjetas de funcionalidades
- Información de perfil
- Botón de logout

---

## Componentes del Sistema

### 🔑 Storage Keys (localStorage)

```javascript
// Usuarios registrados
localStorage.getItem("usuarios")
// [{ id, nombre, correo, contraseña, rol, fechaRegistro, activo }, ...]

// Usuario actualmente logueado
localStorage.getItem("usuarioActual")
// { id, nombre, correo, rol, fechaLogin } o null

// Contadores para IDs
localStorage.getItem("contadores")
// { proximoUsuarioId: 2 }

// Preferencia de recordarme
localStorage.getItem("recordarEmail")
// "usuario@email.com" o null
```

### 👤 Estructura Usuario

```javascript
Usuario Registrado (en "usuarios"):
{
  id: "usr_001",
  nombre: "Juan García",
  correo: "juan@email.com",
  contraseña: "hash_...",    // Hash de contraseña
  rol: "cliente",             // "cliente" o "admin"
  fechaRegistro: "2026-02-10T10:30:00Z",
  activo: true
}

Usuario en Sesión (en "usuarioActual"):
{
  id: "usr_001",
  nombre: "Juan García",
  correo: "juan@email.com",
  rol: "cliente",
  fechaLogin: "2026-02-10T14:45:00Z"
}
// NOTA: Sin contraseña por seguridad
```

### 🔒 Hash de Contraseña

```javascript
// Función educativa (NO USAR EN PRODUCCIÓN)
function hashPassword(contraseña) {
  // Base64 + prefijo
  return "hash_" + btoa(contraseña);
}

// Ejemplo:
hashPassword("Demo123")
// "hash_RGVtbzEyMw==" (base64 de "Demo123")
```

---

## Flujos de Usuario

### 1️⃣ Flujo: Nuevo Usuario → Registro → Login

```
USUARIO NUEVO
     │
     ▼
register.html
     │
  ┌──┴──────────────────┐
  │ Llenar formulario:  │
  │ • Nombre            │
  │ • Correo            │
  │ • Contraseña (6+)   │
  │ • Rol (cliente)     │
  └─────────┬───────────┘
            │
   Validar campos locales
            │
        Click Registrar
            │
   registrarUsuario()
            │
   ┌────────┴────────┐
   ▼                 ▼
ÉXITO           ERROR
   │               │
   │        Mostrar mensaje
   │        Limpiar formulario
   │
   Guardar en localStorage["usuarios"]
   Mostrar éxito
        │
        ▼
Redirigir a login.html
```

### 2️⃣ Flujo: Usuario Existente → Login

```
login.html
     │
  ┌──┴──────────────────┐
  │ Llenar formulario:  │
  │ • Correo@email      │
  │ • Contraseña        │
  │ • Recordarme (opt)  │
  └─────────┬───────────┘
            │
   Click "Iniciar Sesión"
            │
   iniciarSesion(correo, pass)
            │
   ┌────────┴────────┐
   ▼                 ▼
ÉXITO           ERROR
   │               │
   │        Mostrar: "Usuario o
   │        contraseña incorrectos"
   │        Limpiar contraseña
   │        Focus en input
   │
   Guardar sesión:
   localStorage["usuarioActual"] = {...}
   
   Si recordarMe:
   localStorage["recordarEmail"] = correo
        │
        ▼
Redirigir a dashboard.html
```

### 3️⃣ Flujo: Protección de Páginas

```
Usuario intenta acceder a dashboard.html
            │
            ▼
window.DOMContentLoaded
            │
  requieirSesion()
            │
    ┌───────┴────────┐
    ▼                ▼
HAY SESIÓN    NO HAY SESIÓN
    │                │
    │        Redirigir a login.html
    │
Cargar datos del perfil
Mostrar bienvenida
```

### 4️⃣ Flujo: Logout

```
Click "Cerrar Sesión"
            │
            ▼
Confirmar: "¿Estás seguro?"
            │
        handleLogout()
            │
    cerrarSesion()
            │
localStorage["usuarioActual"] = null
            │
Redirigir a login.html
```

---

## Validaciones

### 📝 Registro

| Campo | Validaciones |
|-------|--------------|
| **Nombre** | No vacío, mínimo 1 carácter |
| **Correo** | Formato válido (algo@algo.com), único |
| **Contraseña** | Mínimo 6 caracteres, con mayúsculas y números |
| **Confirmación** | Debe coincidir con contraseña |
| **Rol** | Debe seleccionar |
| **Términos** | Debe aceptar |

### 🔑 Login

| Campo | Validaciones |
|-------|--------------|
| **Correo** | No vacío, debe existir en sistema |
| **Contraseña** | No vacía, debe coincidir con hash |

### 🔒 Contraseña

**Requisitos:**
- ✓ Mínimo 6 caracteres
- ✓ Al menos 1 mayúscula
- ✓ Al menos 1 número
- ✓ Al menos 1 carácter especial (para máxima seguridad)

**Indicador de fortaleza (visual):**
```
Débil (rojo)   ─ Menos de 6 caracteres
Media (naranja) ─ 6-8 caracteres con variedad
Fuerte (verde) ─ 8+ caracteres con mayúsc, números y símbolos
```

---

## Almacenamiento en localStorage

### Vista Completa

```javascript
// Estado inicial (después de inicializar)
{
  "usuarios": "[]",
  "usuarioActual": "null",
  "contadores": "{\"proximoUsuarioId\":1}"
}

// Después de registrar 1 usuario
{
  "usuarios": "[{\"id\":\"usr_001\",\"nombre\":\"Juan\",\"correo\":\"juan@email.com\",\"contraseña\":\"hash_...\",\"rol\":\"cliente\",\"fechaRegistro\":\"2026-02-10T10:30:00Z\",\"activo\":true}]",
  "usuarioActual": "null",
  "contadores": "{\"proximoUsuarioId\":2}",
  "recordarEmail": "juan@email.com"
}

// Después de hacer login
{
  "usuarios": "[...]",
  "usuarioActual": "{\"id\":\"usr_001\",\"nombre\":\"Juan\",\"correo\":\"juan@email.com\",\"rol\":\"cliente\",\"fechaLogin\":\"2026-02-10T14:45:00Z\"}",
  "contadores": "{\"proximoUsuarioId\":2}",
  "recordarEmail": "juan@email.com"
}

// Después de logout
{
  "usuarios": "[...]",
  "usuarioActual": "null",
  "contadores": "{\"proximoUsuarioId\":2}",
  "recordarEmail": "juan@email.com"
}
```

---

## Funciones de Autenticación

### Inicializar
```javascript
inicializarAutenticacion()
// Prepara localStorage con claves vacías
// Llamar al cargar cada página
```

### Registrar
```javascript
registrarUsuario(nombre, correo, contraseña, rol)
// Retorna: { success: boolean, mensaje: string, usuario: Object }

Ejemplo:
registrarUsuario(
  "Juan García",
  "juan@email.com",
  "Password123",
  "cliente"
)
// { success: true, mensaje: "Usuario registrado exitosamente", usuario: {...} }
```

### Iniciar Sesión
```javascript
iniciarSesion(correo, contraseña)
// Retorna: { success: boolean, mensaje: string, usuario: Object }

Ejemplo:
iniciarSesion("juan@email.com", "Password123")
// { success: true, mensaje: "Sesión iniciada correctamente", usuario: {...} }
```

### Cerrar Sesión
```javascript
cerrarSesion()
// Limpia localStorage["usuarioActual"]
// Retorna: true

Ejemplo:
cerrarSesion()
// true
```

### Verificar Sesión
```javascript
estaSesionActiva()
// Retorna: boolean

Ejemplo:
estaSesionActiva()
// true (si hay usuario logueado)
// false (si no hay sesión)
```

### Requerir Sesión
```javascript
requieirSesion(ruta)
// Si no hay sesión, redirige a ruta
// Default: 'login.html'

Ejemplo en dashboard.html:
requieirSesion('login.html')
// Si no hay sesión, redirige a login.html
```

### Obtener Usuario Actual
```javascript
obtenerUsuarioActual()
// Retorna: usuario actual o null

Ejemplo:
obtenerUsuarioActual()
// { id: "usr_001", nombre: "Juan", ... }
```

### Validar Email
```javascript
validarEmail(email)
// Retorna: boolean

Ejemplo:
validarEmail("juan@email.com")   // true
validarEmail("juanemail.com")    // false
```

### Evaluar Seguridad
```javascript
evaluarSeguridad(contraseña)
// Retorna: { esSegura: boolean, fortaleza: string, mensajes: Array }

Ejemplo:
evaluarSeguridad("Abc123")
// { esSegura: true, fortaleza: "media", mensajes: [] }
```

---

## Cómo Usar

### Paso 1: Incluir los Archivos

En cada HTML, incluir al final del `<body>`:

```html
<script src="auth.js"></script>
<script>
  window.addEventListener('DOMContentLoaded', function() {
    inicializarAutenticacion();
    // Tu código aquí
  });
</script>
```

### Paso 2: En login.html

```javascript
function handleLogin(event) {
  event.preventDefault();
  
  const correo = document.getElementById('correo').value;
  const contraseña = document.getElementById('contraseña').value;
  
  const resultado = iniciarSesion(correo, contraseña);
  
  if (resultado.success) {
    window.location.href = 'dashboard.html';
  } else {
    mostrarMensaje(resultado.mensaje, 'error');
  }
}
```

### Paso 3: En register.html

```javascript
function handleRegister(event) {
  event.preventDefault();
  
  const nombre = document.getElementById('nombre').value;
  const correo = document.getElementById('correo').value;
  const contraseña = document.getElementById('contraseña').value;
  const rol = document.getElementById('rol').value;
  
  const resultado = registrarUsuario(nombre, correo, contraseña, rol);
  
  if (resultado.success) {
    window.location.href = 'login.html';
  } else {
    mostrarMensaje(resultado.mensaje, 'error');
  }
}
```

### Paso 4: En dashboard.html (protegida)

```javascript
window.addEventListener('DOMContentLoaded', function() {
  inicializarAutenticacion();
  
  // Proteger página
  if (!estaSesionActiva()) {
    window.location.href = 'login.html';
    return;
  }
  
  // Cargar datos del usuario
  const usuario = obtenerUsuarioActual();
  document.getElementById('nombreUsuario').textContent = usuario.nombre;
});
```

---

## Caso de Uso Completo

### Escenario: Juan se registra y hace login

#### Paso 1: Registro
```
1. Juan va a register.html
2. Llena:
   - Nombre: "Juan García"
   - Correo: "juan@email.com"
   - Contraseña: "MyPassword123"
   - Confirma: "MyPassword123"
   - Rol: "cliente"
   - Acepta términos ✓

3. Click "Crear Cuenta"

4. Validaciones:
   ✓ Nombre no vacío
   ✓ Correo válido y único
   ✓ Contraseña 6+ caracteres
   ✓ Mayúsculas y números
   ✓ Coinciden ambas
   ✓ Términos aceptados

5. registrarUsuario() crea:
   {
     id: "usr_001",
     nombre: "Juan García",
     correo: "juan@email.com",
     contraseña: "hash_TXlQYXNzd29yZDEyMw==",
     rol: "cliente",
     fechaRegistro: "2026-02-10T10:30:00Z",
     activo: true
   }

6. Se guarda en localStorage["usuarios"]

7. Redirige a login.html
8. Muestra: "Cuenta creada exitosamente"
```

#### Paso 2: Login
```
1. Juan está en login.html
2. Llena:
   - Correo: "juan@email.com"
   - Contraseña: "MyPassword123"
   - Recordarme: ☑

3. Click "Iniciar Sesión"

4. Validaciones:
   ✓ Correo no vacío
   ✓ Contraseña no vacía
   ✓ Usuario existe
   ✓ Hash coincide

5. iniciarSesion() crea sesión:
   {
     id: "usr_001",
     nombre: "Juan García",
     correo: "juan@email.com",
     rol: "cliente",
     fechaLogin: "2026-02-10T14:45:00Z"
   }

6. Se guarda en localStorage["usuarioActual"]

7. localStorage["recordarEmail"] = "juan@email.com"

8. Redirige a dashboard.html

9. Dashboard muestra:
   - "¡Bienvenido, Juan!"
   - Nombre: Juan García
   - Correo: juan@email.com
   - Rol: Cliente
   - Login: 10/02/2026 14:45
```

#### Paso 3: Sesión Activa
```
Juan está en dashboard.html

1. Puede:
   - Ver su perfil
   - Navegar en la aplicación
   - Ver estadísticas

2. localStorage["usuarioActual"]:
   {
     id: "usr_001",
     nombre: "Juan García",
     ...
   }
```

#### Paso 4: Logout
```
1. Juan hace click en "Cerrar Sesión"

2. Confirma: "¿Estás seguro?"

3. cerrarSesion() ejecuta:
   localStorage["usuarioActual"] = null

4. localStorage["recordarEmail"] permanece
   (para próxima vez)

5. Redirige a login.html

6. Juan debe hacer login nuevamente
```

---

## ⚠️ Nota Importante: Seguridad

### En Desarrollo (Educativo)
✓ ESTÁ BIEN guardar contraseñas en texto plano con hash simple
✓ ESTÁ BIEN validar solo en cliente
✓ ESTÁ BIEN usar localStorage

### En Producción ❌
✗ NO usar este sistema
✗ Implementar backend real
✗ Usar bcrypt o argon2 para hashing
✗ HTTPS obligatorio
✗ Tokens JWT
✗ Base de datos segura
✗ Rate limiting
✗ CORS configurado

---

## 🧪 Pruebas

### Usuario Demo Disponible
```
Correo: demo@hotel.com
Contraseña: Demo123
```

Se proporciona automáticamente al cargar login.html por primera vez.

### Consola Browser
En cualquier página, abre F12 y ejecuta:

```javascript
// Ver usuario activo
obtenerUsuarioActual()

// Ver todos los usuarios
obtenerUsuarios()

// Hace login
iniciarSesion('demo@hotel.com', 'Demo123')

// Cerrar sesión
cerrarSesion()

// Ver localStorage
JSON.parse(localStorage.getItem('usuarioActual'))
```

---

## 📱 Características Adicionales

### Recordar Email
```javascript
// Se guarda en localStorage si marcas "Recordarme"
const emailGuardado = localStorage.getItem('recordarEmail');
// Puedes autocompletar el campo en login.html
```

### Indicador de Carga
```javascript
// En formularios se muestra spinner mientras se procesa
document.getElementById('loading').style.display = 'block';
setTimeout(() => {
  document.getElementById('loading').style.display = 'none';
}, 500);
```

### Validación en Tiempo Real
```javascript
// En registro, los requisitos se actualizan conforme escribes
contraseña.addEventListener('input', validarContraseña);
```

---

## 🎯 Próximos Pasos

1. Integrar con sistema de reservas
2. Agregar recuperación de contraseña
3. Implementar 2FA
4. Agregar foto de perfil
5. Histórico de logins
6. Notificaciones por email

---

¡Sistema de autenticación listo para usar! 🔐✨
