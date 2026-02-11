# 🏗️ ARQUITECTURA DEL SISTEMA

## Diagrama de Relaciones

```
┌─────────────────────────────────────────────────────────────┐
│                    NAVEGADOR WEB                             │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              localStorage (5-10 MB)                  │   │
│  │                                                       │   │
│  │  ┌──────────────┐      ┌──────────────┐           │   │
│  │  │  "usuarios"  │      │  "reservas"  │           │   │
│  │  │  (Array)     │      │  (Array)     │           │   │
│  │  ├──────────────┤      ├──────────────┤           │   │
│  │  │ usr_001      │      │ res_001      │           │   │
│  │  │ usr_002\─────┼─────→│  usuarioId: usr_001 │   │   │
│  │  │ usr_003  │      │ res_002      │           │   │   │
│  │  └──────────────┘      │  usuarioId: usr_002 │   │   │
│  │                        └──────────────┘           │   │
│  │                                                       │   │
│  │  ┌──────────────┐      ┌──────────────┐           │   │
│  │  │"usuarioActual"     │  "contadores" │           │   │
│  │  │  (Object)    │      │  (Object)    │           │   │
│  │  ├──────────────┤      ├──────────────┤           │   │
│  │  │ {usuario}    │      │proximoUsr: 4 │           │   │
│  │  │ o null       │      │proximoRes: 5 │           │   │
│  │  └──────────────┘      └──────────────┘           │   │
│  │                                                       │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │          CÓDIGO JAVASCRIPT (dataModel.js)            │   │
│  │                                                       │   │
│  │  • inicializarLocalStorage()                        │   │
│  │  • obtenerUsuarios()                                │   │
│  │  • obtenerReservas()                                │   │
│  │  • crearUsuario()                                   │   │
│  │  • crearReserva()                                   │   │
│  │  • guardarUsuarios()                                │   │
│  │  • guardarReservas()                                │   │
│  │  • generarIdUsuario()                               │   │
│  │  • generarIdReserva()                               │   │
│  │                                                       │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │           INTERFAZ HTML (index.html)                 │   │
│  │                                                       │   │
│  │  • Formulario crear usuario                         │   │
│  │  • Formulario crear reserva                         │   │
│  │  • Tabla de usuarios                                │   │
│  │  • Tabla de reservas                                │   │
│  │  • Estadísticas                                     │   │
│  │  • Botones de acción                                │   │
│  │                                                       │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## Flujo de Datos

### 1️⃣ Crear Usuario

```
HTML Form (Input)
      ↓
crearNuevoUsuario() (validar)
      ↓
crearUsuario(nombre, correo, contraseña, rol)
      ↓
generarIdUsuario() → "usr_001"
      ↓
Crear objeto Usuario
      ↓
obtenerUsuarios() (leer del localStorage)
      ↓
.push(nuevoUsuario)
      ↓
guardarUsuarios() (escribir en localStorage)
      ↓
localStorage.setItem("usuarios", JSON.stringify(...))
      ↓
Actualizar tabla ↔ Actualizar select
```

### 2️⃣ Crear Reserva

```
HTML Form (Input)
      ↓
crearNuevaReserva() (validar fechas, precio)
      ↓
crearReserva(usuarioId, tipo, entrada, salida, precio, notas)
      ↓
generarIdReserva() → "res_001"
      ↓
Crear objeto Reserva (estado: "pendiente")
      ↓
obtenerReservas() (leer del localStorage)
      ↓
.push(nuevaReserva)
      ↓
guardarReservas() (escribir en localStorage)
      ↓
localStorage.setItem("reservas", JSON.stringify(...))
      ↓
Actualizar tabla de reservas
```

### 3️⃣ Confirmar Reserva

```
Click en botón "Confirmar"
      ↓
confirmarReserva(reservaId)
      ↓
obtenerReservas() (leer)
      ↓
find(reserva.id === reservaId)
      ↓
reserva.estado = "confirmada"
      ↓
guardarReservas() (guardar)
      ↓
Actualizar tabla
```

---

## Estructura de Carpetas (Recomendada)

```
Proyecto Cruud Hotel/
├── index.html              (Página principal - interfaz)
├── dataModel.js            (Lógica de datos)
├── README.md               (Documentación completa)
├── CHEAT_SHEET.md          (Guía rápida)
├── ejemplos-json.json      (Ejemplos de JSON)
└── ARQUITECTURA.md         (Este archivo)
```

---

## ¿Cómo funciona localStorage?

```
┌─────────────────────────────────────┐
│     localStorage del Navegador      │
│                                      │
│  Clave  │  Valor (siempre string)   │
├─────────┼──────────────────────────┤
│usuarios │"[{id:..., nombre:...}]"  │
│reservas │"[{id:..., usuarioId:...}]"
│usuario  │"{id:..., nombre:...}"    │
│Actual   │                          │
│contat   │"{proximoUsr: 1, ...}"    │
└─────────┴──────────────────────────┘

IMPORTANTE:
• localStorage SOLO GUARDA STRINGS
• Debes hacer JSON.parse() al leer
• Debes hacer JSON.stringify() al guardar
```

---

## Relación Usuario ↔ Reserva

```javascript
// USUARIO (padre)
{
  id: "usr_001",
  nombre: "Juan García",
  email: "juan@email.com",
  ...
}

// RESERVA (hijo)
{
  id: "res_001",
  usuarioId: "usr_001",  ← REFERENCIA al usuario
  tipoHabitacion: "doble",
  ...
}

// RELACIÓN 1 a N
   1 Usuario -----< N Reservas
   usr_001 -----< res_001, res_002, res_003
   (Juan puede tener múltiples reservas)
```

---

## Ciclo de Vida de los Datos

```
1. INICIALIZACION
   ↓
   inicializarLocalStorage()
   ├─ Crea "usuarios": []
   ├─ Crea "reservas": []
   ├─ Crea "usuarioActual": null
   └─ Crea "contadores": {proximoUsr: 1, proximoRes: 1}

2. CREAR USUARIO
   ↓
   crearUsuario(...) 
   ├─ Genera ID: "usr_001"
   ├─ Crea objeto Usuario
   ├─ Lee array de usuarios
   ├─ Agrega usuario nuevo
   └─ Guarda en localStorage

3. CREAR RESERVA
   ↓
   crearReserva(...)
   ├─ Genera ID: "res_001"
   ├─ Crea objeto Reserva (estado: PENDIENTE)
   ├─ Lee array de reservas
   ├─ Agrega reserva nueva
   └─ Guarda en localStorage

4. MODIFICAR RESERVA
   ↓
   cambiarEstado() / confirmarReserva() / cancelarReserva()
   ├─ Lee array de reservas
   ├─ Encuentra la reserva por ID
   ├─ Modifica el estado
   └─ Guarda en localStorage

5. MOSTRAR EN INTERFAZ
   ↓
   actualizarTablas()
   ├─ Lee desde localStorage
   ├─ Crea HTML dinámicamente
   └─ Renderiza en la página
```

---

## Estados Posibles de una Reserva

```javascript
PENDIENTE → (Usuario confirma) → CONFIRMADA
  ↓                                  ↓
  └─────────→ CANCELADA ←────────────┘

// Transiciones válidas:
PENDIENTE   → CONFIRMADA ✓
PENDIENTE   → CANCELADA  ✓
CONFIRMADA  → CANCELADA  ✓
CANCELADA   → cualquier  ✗ (final)
```

---

## Validaciones en el Flujo

### Crear Usuario
```
nombre.length > 0           ✓
correo incluye @            ✓
correo es único             ✓
contraseña.length > 0       ✓
rol es 'cliente' o 'admin'  ✓
```

### Crear Reserva
```
usuarioId existe            ✓
tipoHabitacion es válido    ✓
fechaEntrada < fechaSalida  ✓
precio > 0                  ✓
fechas son válidas          ✓
```

---

## Ejemplo: Flujo Completo

```javascript
// 1. Usuario abre la página
window.addEventListener('DOMContentLoaded', () => {
  inicializarLocalStorage();     // localStorage listo
  actualizarTablas();            // mostrar datos
});

// 2. Usuario llena formulario de registro
// Nombre: "Juan García"
// Email: "juan@email.com"
// Contraseña: "pass123"
// Rol: "cliente"

// 3. Click en "Registrar Usuario"
crearNuevoUsuario()
  ├─ Valida datos
  ├─ Llama crearUsuario(...)
  ├─ Genera ID: "usr_001"
  ├─ Guarda en localStorage["usuarios"]
  └─ Actualiza tabla + select

// 4. Usuario llena formulario de reserva
// Usuario: "usr_001"
// Habitación: "doble"
// Entrada: "2026-03-15"
// Salida: "2026-03-18"
// Precio: "450.00"

// 5. Click en "Crear Reserva"
crearNuevaReserva()
  ├─ Valida datos
  ├─ Llama crearReserva(...)
  ├─ Genera ID: "res_001"
  ├─ Estado: "pendiente"
  ├─ Guarda en localStorage["reservas"]
  └─ Actualiza tabla

// 6. Usuario hace click en "Confirmar"
confirmarReserva("res_001")
  ├─ Lee reserva desde localStorage
  ├─ Cambia estado: "confirmada"
  ├─ Guarda en localStorage
  └─ Actualiza tabla (color verde)
```

---

## Almacenamiento Real en localStorage

```javascript
// Lo que ves en inspect (Application tab)
JSON.stringify(usuarios, null, 2)

[
  {
    "id": "usr_001",
    "nombre": "Juan García",
    "correo": "juan@email.com",
    "contraseña": "hashedPass123",
    "rol": "cliente",
    "fechaRegistro": "2026-02-10T09:30:00Z",
    "activo": true
  }
]

// Lo que localStorage realmente guarda (1 línea)
"[{\"id\":\"usr_001\",\"nombre\":\"Juan García\", ... }]"
```

---

## Operaciones CRUD Disponibles

| Operación | Función |
|-----------|---------|
| **CREATE Usuario** | `crearUsuario(...)` |
| **CREATE Reserva** | `crearReserva(...)` |
| **READ Usuarios** | `obtenerUsuarios()` |
| **READ Reservas** | `obtenerReservas()` |
| **UPDATE Usuario** | obtener → modificar → `guardarUsuarios()` |
| **UPDATE Reserva** | obtener → modificar → `guardarReservas()` |
| **DELETE Usuario** | obtener → filter → `guardarUsuarios()` |
| **DELETE Reserva** | obtener → filter → `guardarReservas()` |

---

## Escala del Sistema

```
Capacidad Teórica:

localStorage: ~5-10 MB / navegador

Tamaño Usuario: ~200 bytes
Usuarios posibles: 25,000 - 50,000

Tamaño Reserva: ~300 bytes
Reservas posibles: 16,000 - 33,000

Con datos reales:
✓ 100 usuarios
✓ 1,000 reservas
✓ SIN cambio de rendimiento

LIMITE IN REAL sería:
✗ 100,000 usuarios
✗ 1,000,000 reservas
✓ Entonces usar base de datos
```

---

## Debugging Tips

```javascript
// Ver TODO
console.log(localStorage);

// Ver usuarios formateado
console.table(obtenerUsuarios());

// Ver reservas formateado
console.table(obtenerReservas());

// Buscar usuario
obtenerUsuarios().find(u => u.correo === "juan@email.com")

// Buscar reservas de usuario
obtenerReservas().filter(r => r.usuarioId === "usr_001")

// Contar
obtenerUsuarios().length
obtenerReservas().length

// Exportar a JSON (copiar/pegar)
JSON.stringify(obtenerUsuarios(), null, 2)

// Limpiar TODO
localStorage.clear()
```

---

¡Ya entiendes la arquitectura completa! 🎉
