# 🏨 MODELO DE DATOS - SISTEMA DE RESERVAS DE HOTEL

## 📋 Tabla de Contenidos
1. [Descripción General](#descripción-general)
2. [Estructura de Usuarios](#estructura-de-usuarios)
3. [Estructura de Reservas](#estructura-de-reservas)
4. [Estados de Reserva](#estados-de-reserva)
5. [Almacenamiento en localStorage](#almacenamiento-en-localstorage)
6. [Claves de localStorage](#claves-de-localstorage)
7. [Ejemplos de JSON](#ejemplos-de-json)
8. [Cómo Usar el Código](#cómo-usar-el-código)

---

## Descripción General

Este documento define el modelo de datos para un **Sistema de Reservas de Hotel** desarrollado en **JavaScript vanilla** sin base de datos ni backend. Los datos se guardan en **localStorage** del navegador.

### ✅ Características:
- ✓ Almacenamiento en localStorage (datos persistentes en el navegador)
- ✓ Estructura JSON clara y simple
- ✓ Fácil de entender para proyectos educativos
- ✓ Sin dependencias externas
- ✓ Funciones de utilidad incluidas

---

## Estructura de Usuarios

Cada usuario tiene la siguiente estructura:

```javascript
{
  id: "usr_001",              // ID único del usuario (string)
  nombre: "Juan García",      // Nombre completo
  correo: "juan@email.com",   // Email único
  contraseña: "hashed...",    // Contraseña (en producción debe estar hasheada)
  rol: "cliente",             // Rol: 'cliente' o 'admin'
  fechaRegistro: "2026-02-10T09:30:00Z",  // Fecha de registro (ISO 8601)
  activo: true                // Si la cuenta está activa
}
```

### Campos:

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | string | Identificador único (ej: `usr_001`, `usr_002`) |
| `nombre` | string | Nombre completo del usuario |
| `correo` | string | Email único para login |
| `contraseña` | string | ⚠️ **IMPORTANTE**: En producción debe estar hasheada con bcrypt |
| `rol` | string | `"cliente"` o `"admin"` |
| `fechaRegistro` | string | Fecha ISO 8601 de cuándo se registró |
| `activo` | boolean | `true` si la cuenta está activa, `false` si está desactivada |

### Ejemplo de Usuario:

```json
{
  "id": "usr_001",
  "nombre": "Juan García López",
  "correo": "juan.garcia@email.com",
  "contraseña": "hashedPassword123",
  "rol": "cliente",
  "fechaRegistro": "2026-02-10T09:30:00Z",
  "activo": true
}
```

---

## Estructura de Reservas

Cada reserva tiene la siguiente estructura:

```javascript
{
  id: "res_001",              // ID único de la reserva
  usuarioId: "usr_001",       // ID del usuario que hizo la reserva
  tipoHabitacion: "doble",    // Tipo: 'simple', 'doble', 'suite' o 'deluxe'
  fechaEntrada: "2026-03-15", // Fecha de check-in (YYYY-MM-DD)
  fechaSalida: "2026-03-18",  // Fecha de check-out (YYYY-MM-DD)
  precio: 450.00,             // Precio total en moneda local
  estado: "confirmada",       // Estado: 'pendiente', 'confirmada' o 'cancelada'
  fechaReserva: "2026-02-10T10:30:00Z",  // Cuándo se hizo la reserva
  notas: "Requiere colchón extra"  // Notas especiales (opcional)
}
```

### Campos:

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | string | Identificador único (ej: `res_001`, `res_002`) |
| `usuarioId` | string | Referencia al usuario que hizo la reserva |
| `tipoHabitacion` | string | Uno de: `simple`, `doble`, `suite`, `deluxe` |
| `fechaEntrada` | string | Fecha de entrada (formato: YYYY-MM-DD) |
| `fechaSalida` | string | Fecha de salida (formato: YYYY-MM-DD) |
| `precio` | number | Precio total (con decimales: 450.00) |
| `estado` | string | `pendiente`, `confirmada` o `cancelada` |
| `fechaReserva` | string | Cuándo se creó la reserva (ISO 8601) |
| `notas` | string | Notas especiales o comentarios (puede estar vacío) |

### Ejemplo de Reserva:

```json
{
  "id": "res_001",
  "usuarioId": "usr_001",
  "tipoHabitacion": "doble",
  "fechaEntrada": "2026-03-15",
  "fechaSalida": "2026-03-18",
  "precio": 450.00,
  "estado": "confirmada",
  "fechaReserva": "2026-02-10T10:30:00Z",
  "notas": "Requiere colchón extra"
}
```

---

## Estados de Reserva

Una reserva puede tener 3 estados posibles:

### 📌 PENDIENTE
- La reserva acaba de crearse
- Aún no ha sido confirmada
- El usuario puede modificarla o cancelarla

```javascript
ESTADOS_RESERVA.PENDIENTE = "pendiente"
```

### ✅ CONFIRMADA
- La reserva ha sido confirmada
- El pago ha sido procesado
- La habitación está reservada

```javascript
ESTADOS_RESERVA.CONFIRMADA = "confirmada"
```

### ❌ CANCELADA
- La reserva ha sido cancelada
- La habitación queda disponible
- Puede tener reembolso o no

```javascript
ESTADOS_RESERVA.CANCELADA = "cancelada"
```

### Diagrama de Estados:

```
┌──────────┐
│ PENDIENTE │
└────┬─────┘
     │
     ├──► CONFIRMADA (usuario confirma pago)
     │
     └──► CANCELADA (usuario o admin cancela)
```

---

## Almacenamiento en localStorage

### ¿Qué es localStorage?

localStorage es un almacenamiento del navegador que guarda datos de forma **permanente** (hasta que se limpie manualmente).

```javascript
// Guardar datos
localStorage.setItem("clave", JSON.stringify(datos));

// Obtener datos
const datos = JSON.parse(localStorage.getItem("clave"));

// Eliminar datos
localStorage.removeItem("clave");

// Limpiar todo
localStorage.clear();
```

### Características:
- ✓ **Permanente**: Los datos persisten incluso después de cerrar el navegador
- ✓ **Simple**: Interfaz muy fácil de usar
- ✓ **Limitado**: Máximo ~5-10 MB por dominio
- ✓ **Local**: Solo almacena en el navegador del cliente

---

## Claves de localStorage

Nuestro sistema usa las siguientes claves:

### 1. **"usuarios"**
Almacena un array JSON con todos los usuarios registrados.

```javascript
localStorage.getItem("usuarios")
// Retorna: "[{id:'usr_001', nombre:'Juan', ...}, ...]"
```

**Para usar:**
```javascript
const usuarios = JSON.parse(localStorage.getItem("usuarios"));
```

---

### 2. **"reservas"**
Almacena un array JSON con todas las reservas.

```javascript
localStorage.getItem("reservas")
// Retorna: "[{id:'res_001', usuarioId:'usr_001', ...}, ...]"
```

**Para usar:**
```javascript
const reservas = JSON.parse(localStorage.getItem("reservas"));
```

---

### 3. **"usuarioActual"**
Almacena el usuario actualmente logueado (null si no hay sesión).

```javascript
localStorage.getItem("usuarioActual")
// Retorna: "{id:'usr_001', nombre:'Juan', ...}" o "null"
```

**Para usar:**
```javascript
const usuarioActual = JSON.parse(localStorage.getItem("usuarioActual"));
if (usuarioActual) {
  console.log("Usuario logueado:", usuarioActual.nombre);
} else {
  console.log("No hay usuario logueado");
}
```

---

### 4. **"contadores"**
Almacena contadores para generar IDs únicos automáticamente.

```javascript
localStorage.getItem("contadores")
// Retorna: "{proximoUsuarioId: 4, proximoReservaId: 5}"
```

**Estructura:**
```javascript
{
  proximoUsuarioId: 4,    // Próximo ID será usr_004
  proximoReservaId: 5     // Próximo ID será res_005
}
```

---

## Ejemplos de JSON

### Ejemplo 1: Array de Usuarios en localStorage

```json
[
  {
    "id": "usr_001",
    "nombre": "Juan García López",
    "correo": "juan.garcia@email.com",
    "contraseña": "hashedPassword123",
    "rol": "cliente",
    "fechaRegistro": "2026-02-10T09:30:00Z",
    "activo": true
  },
  {
    "id": "usr_002",
    "nombre": "María Rodríguez",
    "correo": "maria.rodriguez@email.com",
    "contraseña": "hashedPassword456",
    "rol": "cliente",
    "fechaRegistro": "2026-02-11T14:15:00Z",
    "activo": true
  },
  {
    "id": "usr_003",
    "nombre": "Carlos Admin",
    "correo": "admin@hotel.com",
    "contraseña": "hashedAdminPass789",
    "rol": "admin",
    "fechaRegistro": "2026-01-01T08:00:00Z",
    "activo": true
  }
]
```

### Ejemplo 2: Array de Reservas en localStorage

```json
[
  {
    "id": "res_001",
    "usuarioId": "usr_001",
    "tipoHabitacion": "doble",
    "fechaEntrada": "2026-03-15",
    "fechaSalida": "2026-03-18",
    "precio": 450.00,
    "estado": "confirmada",
    "fechaReserva": "2026-02-10T10:30:00Z",
    "notas": "Requiere colchón extra"
  },
  {
    "id": "res_002",
    "usuarioId": "usr_002",
    "tipoHabitacion": "suite",
    "fechaEntrada": "2026-03-20",
    "fechaSalida": "2026-03-25",
    "precio": 1200.00,
    "estado": "confirmada",
    "fechaReserva": "2026-02-08T16:45:00Z",
    "notas": "Vista al mar solicitada"
  },
  {
    "id": "res_003",
    "usuarioId": "usr_001",
    "tipoHabitacion": "simple",
    "fechaEntrada": "2026-04-01",
    "fechaSalida": "2026-04-03",
    "precio": 200.00,
    "estado": "pendiente",
    "fechaReserva": "2026-02-11T11:20:00Z",
    "notas": ""
  }
]
```

### Ejemplo 3: Usuario Actual Logueado

```json
{
  "id": "usr_001",
  "nombre": "Juan García López",
  "correo": "juan.garcia@email.com",
  "rol": "cliente",
  "activo": true
}
```

**Nota:** El usuario actual **no incluye la contraseña** (por seguridad).

---

## Cómo Usar el Código

### Paso 1: Inicializar localStorage

Al cargar la página, llama esta función para preparar localStorage:

```javascript
inicializarLocalStorage();
```

Esto crea las claves si no existen.

### Paso 2: Crear un Usuario

```javascript
const nuevoUsuario = crearUsuario(
  "Juan García",
  "juan@email.com",
  "micontraseña123",
  "cliente"
);

console.log("Usuario creado:", nuevoUsuario);
// {id: "usr_001", nombre: "Juan García", ...}
```

### Paso 3: Crear una Reserva

```javascript
const nuevaReserva = crearReserva(
  "usr_001",           // usuarioId
  "doble",             // tipoHabitacion
  "2026-03-15",        // fechaEntrada
  "2026-03-18",        // fechaSalida
  450.00,              // precio
  "Requiere colchón extra"  // notas
);

console.log("Reserva creada:", nuevaReserva);
// {id: "res_001", usuarioId: "usr_001", ...}
```

### Paso 4: Obtener Datos

```javascript
// Obtener todos los usuarios
const usuarios = obtenerUsuarios();
console.log("Total usuarios:", usuarios.length);

// Obtener todas las reservas
const reservas = obtenerReservas();
console.log("Total reservas:", reservas.length);
```

### Paso 5: Modificar una Reserva

```javascript
const reservas = obtenerReservas();
const reserva = reservas.find(r => r.id === "res_001");

if (reserva) {
  // Cambiar estado a confirmada
  reserva.estado = "confirmada";
  guardarReservas(reservas);
  console.log("Reserva actualizada");
}
```

---

## Ejemplo Completo de Uso

```javascript
// 1. Inicializar al cargar la página
window.addEventListener('DOMContentLoaded', function() {
  inicializarLocalStorage();
});

// 2. Crear usuarios
crearUsuario("Juan García", "juan@email.com", "pass123", "cliente");
crearUsuario("Maria Rodríguez", "maria@email.com", "pass456", "cliente");

// 3. Crear reservas
const usuarios = obtenerUsuarios();
crearReserva(
  usuarios[0].id,
  "doble",
  "2026-03-15",
  "2026-03-18",
  450.00,
  "Requiere vista al mar"
);

// 4. Listar todos
console.log("Usuarios:", obtenerUsuarios());
console.log("Reservas:", obtenerReservas());

// 5. Buscar una reserva
const reservas = obtenerReservas();
const miReserva = reservas.find(r => r.usuarioId === usuarios[0].id);
console.log("Mi reserva:", miReserva);

// 6. Cambiar estado
if (miReserva) {
  miReserva.estado = "confirmada";
  guardarReservas(reservas);
  console.log("Reserva confirmada!");
}
```

---

## Tipos de Habitacion

```javascript
const TIPOS_HABITACION = {
  SIMPLE: "simple",     // Habitación básica
  DOBLE: "doble",       // Habitación para dos personas
  SUITE: "suite",       // Habitación lujosa
  DELUXE: "deluxe"      // Habitación premium
};
```

---

## Roles de Usuario

```javascript
const ROLES_USUARIO = {
  CLIENTE: "cliente",   // Usuario regular que hace reservas
  ADMIN: "admin"        // Administrador del sistema
};
```

---

## 📌 Notas Importantes

### 1. **Seguridad en Desarrollo**
⚠️ **En producción, NUNCA**:
- Guardes contraseñas en texto plano
- Guardes contraseñas en localStorage
- Confíes solo en validaciones del lado del cliente

✅ **En producción, SIEMPRE**:
- Usa un backend seguro (Node.js, Python, etc.)
- Hashea contraseñas con bcrypt o argon2
- Implementa HTTPS
- Usa bases de datos reales

### 2. **Para el Proyecto Educativo**
Este modelo está optimizado para aprender. Es **seguro guardar contraseñas en texto plano** porque es un proyecto de aprendizaje.

### 3. **Formato de Fechas**
Usamos **ISO 8601**:
- Fechas: `YYYY-MM-DD` (ej: `2026-03-15`)
- Fechas completas: `YYYY-MM-DDTHH:mm:ssZ` (ej: `2026-02-10T10:30:00Z`)

### 4. **Límite de localStorage**
- **5-10 MB** máximo por dominio
- Ideal para proyectos pequeños
- No adecuado para aplicaciones grandes

### 5. **Generar IDs**
Los IDs se generan automáticamente:
- Usuarios: `usr_001`, `usr_002`, `usr_003`...
- Reservas: `res_001`, `res_002`, `res_003`...

---

## 📚 Resumen de Archivos

### dataModel.js
Contiene toda la lógica:
- Definición de estructuras
- Funciones de utilidad
- CRUD básico (crear, obtener, guardar)

### ejemplos-json.json
Ejemplos JSON de:
- Usuarios
- Reservas
- localStorage completo

### README.md
Este documento con toda la documentación.

---

## 🚀 Próximos Pasos

Una vez domines este modelo, puedes crear:
1. **Formularios HTML** para crear usuarios y reservas
2. **Tabla HTML** para listar usuarios y reservas
3. **Sistema de login** comparando correo/contraseña
4. **Validaciones** (fechas no válidas, emails duplicados, etc.)
5. **Búsqueda y filtros** de reservas
6. **Exportar/importar datos** como CSV o JSON

---

## 📞 Resumen Rápido

| Concepto | Descripción |
|----------|-------------|
| **localStorage** | Almacenamiento del navegador, datos persisten |
| **Usuarios** | Entidades con id, nombre, correo, contraseña, rol |
| **Reservas** | Entidades con id, usuario, habitación, fechas, estado |
| **Estados** | pendiente, confirmada, cancelada |
| **Claves storage** | "usuarios", "reservas", "usuarioActual", "contadores" |

---

¡Listo para desarrollar tu Sistema de Reservas de Hotel! 🏨✨
