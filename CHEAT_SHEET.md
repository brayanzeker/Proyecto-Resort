# 📊 CHEAT SHEET - MODELO DE DATOS

## Estructura de Datos en 1 MINUTO

### 👤 USUARIO
```javascript
{
  id: "usr_001",           // ID único
  nombre: "Juan García",   // Nombre
  correo: "juan@email.com", // Email
  contraseña: "hashed...", // Contraseña
  rol: "cliente",          // "cliente" o "admin"
  fechaRegistro: "2026-02-10T09:30:00Z", // Fecha ISO
  activo: true             // Activo/Inactivo
}
```

### 🛏️ RESERVA
```javascript
{
  id: "res_001",            // ID único
  usuarioId: "usr_001",     // ID de usuario
  tipoHabitacion: "doble",  // simple|doble|suite|deluxe
  fechaEntrada: "2026-03-15", // Fecha YYYY-MM-DD
  fechaSalida: "2026-03-18",  // Fecha YYYY-MM-DD
  precio: 450.00,           // Número con decimales
  estado: "confirmada",     // pendiente|confirmada|cancelada
  fechaReserva: "2026-02-10T10:30:00Z", // Cuándo se hizo
  notas: "Colchón extra"    // Texto opcional
}
```

---

## Estados de Reserva

| Estado | Significado | Badge |
|--------|------------|-------|
| **pendiente** | Creada, no confirmada | 🟡 |
| **confirmada** | Confirmada y pagada | 🟢 |
| **cancelada** | Cancelada | 🔴 |

---

## localStorage (4 Claves)

```javascript
// 1. "usuarios" → Array JSON de usuarios
localStorage.getItem("usuarios")
// [{"id":"usr_001",...}, {"id":"usr_002",...}]

// 2. "reservas" → Array JSON de reservas
localStorage.getItem("reservas")
// [{"id":"res_001",...}, {"id":"res_002",...}]

// 3. "usuarioActual" → Usuario logueado o null
localStorage.getItem("usuarioActual")
// {"id":"usr_001", "nombre":"Juan", ...} o null

// 4. "contadores" → IDs para generar
localStorage.getItem("contadores")
// {"proximoUsuarioId":4, "proximoReservaId":5}
```

---

## Funciones Principales

### Inicializar
```javascript
inicializarLocalStorage() // Prepara localStorage
```

### Obtener datos
```javascript
obtenerUsuarios()   // → Array de usuarios
obtenerReservas()   // → Array de reservas
```

### Guardar datos
```javascript
guardarUsuarios(usuarios)  // Guarda usuarios
guardarReservas(reservas)  // Guarda reservas
```

### Generar IDs
```javascript
generarIdUsuario()  // "usr_001", "usr_002"...
generarIdReserva()  // "res_001", "res_002"...
```

### Crear
```javascript
crearUsuario(nombre, correo, contraseña, rol)
crearReserva(usuarioId, tipoHabitacion, fechaEntrada, fechaSalida, precio, notas)
```

---

## Ejemplo de Uso Rápido

```javascript
// Inicializar
inicializarLocalStorage();

// Crear usuario
const usuario = crearUsuario(
  "Juan García",
  "juan@email.com",
  "password123",
  "cliente"
);

// Crear reserva
const reserva = crearReserva(
  usuario.id,
  "doble",
  "2026-03-15",
  "2026-03-18",
  450.00,
  "Requiere vista al mar"
);

// Obtener todos
console.log(obtenerUsuarios());
console.log(obtenerReservas());
```

---

## Tipos de Habitación

```javascript
TIPOS_HABITACION = {
  SIMPLE: "simple",    // Básica
  DOBLE: "doble",      // 2 personas
  SUITE: "suite",      // Lujosa
  DELUXE: "deluxe"     // Premium
}
```

---

## Roles de Usuario

```javascript
ROLES_USUARIO = {
  CLIENTE: "cliente",  // Usuario normal
  ADMIN: "admin"       // Administrador
}
```

---

## Formato de Fechas

```javascript
// Fechas simples (sin hora)
"2026-03-15"  // YYYY-MM-DD

// Fechas completas (con hora)
"2026-02-10T10:30:00Z"  // ISO 8601 UTC

// Usar en JavaScript
new Date("2026-03-15").toLocaleDateString('es-ES')
// "15/3/2026"
```

---

## Validaciones Básicas

```javascript
// Usuario existe?
const usuarios = obtenerUsuarios();
usuarios.find(u => u.id === "usr_001")

// Correó existe?
usuarios.find(u => u.correo === "juan@email.com")

// Reservas de un usuario?
const reservas = obtenerReservas();
reservas.filter(r => r.usuarioId === "usr_001")

// Reservas confirmadas?
reservas.filter(r => r.estado === "confirmada")
```

---

## Modificar Datos

```javascript
// Obtener
let usuarios = obtenerUsuarios();
let reserva = usuarios.find(u => u.id === "usr_001");

// Modificar
reserva.estado = "confirmada";

// Guardar
guardarUsuarios(usuarios);
```

---

## Limpiar localStorage

```javascript
// Limpiar TODO
localStorage.clear();

// Limpiar una clave
localStorage.removeItem("usuarios");
```

---

## Debugging

```javascript
// Ver TODO en consola
console.log("Usuarios:", obtenerUsuarios());
console.log("Reservas:", obtenerReservas());
console.log("Storage:", localStorage);

// JSON formateado
JSON.stringify(obtenerUsuarios(), null, 2)

// Contar
console.log("Total usuarios:", obtenerUsuarios().length);
console.log("Total reservas:", obtenerReservas().length);
```

---

## ⚠️ Notas Importantes

1. **Siempre** inicializar: `inicializarLocalStorage()`
2. **localStorage es string**: usa `JSON.parse()` para convertir
3. **Datos permanentes**: persisten al cerrar navegador
4. **5-10 MB límite**: no guardar archivos grandes
5. **Un navegador**: localStorage es por navegador, no por usuario
6. **Sin backend**: perfecta para educación
7. **Seguridad**: NO usar en producción (contraseñas en texto plano)

---

## Pasos para Empezar

1. ✅ Copiar `dataModel.js` a tu proyecto
2. ✅ Incluir en HTML: `<script src="dataModel.js"></script>`
3. ✅ Inicializar: `inicializarLocalStorage()`
4. ✅ Crear usuario: `crearUsuario(...)`
5. ✅ Crear reserva: `crearReserva(...)`
6. ✅ Usar: `obtenerUsuarios()`, `obtenerReservas()`

---

¡Listo para empezar! 🚀
