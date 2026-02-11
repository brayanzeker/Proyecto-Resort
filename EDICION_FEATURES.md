# 📋 Documentación - Funcionalidades de Edición

## Resumen General

Se han implementado dos nuevas funcionalidades principales en el dashboard de Costa Resort:
1. **Edición de Reservas** - Permite modificar reservas existentes
2. **Edición del Perfil de Usuario** - Permite actualizar la información personal del usuario

---

## 1️⃣ Edición de Reservas

### Descripción
Permite a los clientes modificar los detalles de una reserva previamente creada, incluyendo fechas, cantidad de personas, tipo de habitación, y más.

### Funciones Implementadas

#### `editarReserva(reservaId)`
**Ubicación**: dashboard.html (línea ~1350)

**Propósito**: Abre el modal de edición con los datos actuales de la reserva

**Parámetros**:
- `reservaId` (string) - ID único de la reserva a editar

**Comportamiento**:
1. Busca la reserva en `localStorage['reservas']`
2. Completa los campos del formulario con los datos actuales:
   - Fecha de entrada (fechaEntrada)
   - Fecha de salida (fechaSalida)
   - Número de personas (numeroPersonas)
   - Número de habitaciones (numeroHabitaciones)
   - Tipo de habitación (tipoHabitacion)
   - Con mascotas (conMascotas - checkbox)
   - Notas especiales (notasEspeciales)
3. Almacena el ID de la reserva en `form.dataset.reservaId`
4. Abre el modal #modalEditarReserva
5. Limpia mensajes previos

**Ejemplo de uso**:
```html
<button onclick="editarReserva('res-123456')">✏️ Editar</button>
```

#### `cerrarEditarReserva()`
**Ubicación**: dashboard.html (línea ~1380)

**Propósito**: Cierra el modal de edición de reservas

**Comportamiento**:
1. Obtiene el modal #modalEditarReserva
2. Quita la clase 'active'
3. Limpia los mensajes de validación

#### `guardarEdicionReserva(event)`
**Ubicación**: dashboard.html (línea ~1385)

**Propósito**: Valida y guarda los cambios de la reserva en localStorage

**Validaciones**:
- ✓ Fechas válidas (entrada < salida)
- ✓ Mínimo 1 noche
- ✓ Fecha de entrada >= hoy
- ✓ Número de personas: 1-10
- ✓ Número de habitaciones: 1-5
- ✓ Tipo de habitación válido

**Proceso**:
1. Previene envío por defecto del formulario
2. Extrae datos del formulario
3. Ejecuta validaciones (usa `validarFormularioReserva()`)
4. Recalcula:
   - Número de noches (fechaSalida - fechaEntrada)
   - Precio total (noches × precioBase)
5. Encuentra la reserva en localStorage['reservas']
6. Actualiza todos los campos
7. Guarda cambios en localStorage
8. Muestra mensaje de éxito
9. Cierra modal automáticamente después de 2 segundos
10. Actualiza lista de reservas en la interfaz

**Respetabilidad**:
- Mantiene los campos no editables (id, estado, usuarioId, fecha de creación)
- Preserva el historial al no eliminar registros

### Modal HTML

**ID**: `modalEditarReserva`

**Campos del Formulario** (ID del formulario: `formularioEditarReserva`):
```html
<input type="date" id="fecha_entrada_edit" required>
<input type="date" id="fecha_salida_edit" required>
<input type="number" id="personas_edit" min="1" max="10" required>
<input type="number" id="habitaciones_edit" min="1" max="5" required>
<select id="tipo_habitacion_edit">
    <option value="simple">Habitación Simple</option>
    <option value="doble">Habitación Doble</option>
    <option value="suite">Suite</option>
    <option value="deluxe">Deluxe</option>
</select>
<input type="checkbox" id="has_pets_edit">
<textarea id="notas_especiales_edit"></textarea>
```

**Botones**:
- Guardar Cambios → Ejecuta `guardarEdicionReserva(event)`
- Cancelar → Ejecuta `cerrarEditarReserva()`

---

## 2️⃣ Edición del Perfil de Usuario

### Descripción
Permite a los usuarios autenticados modificar su información personal, incluyendo nombre, correo electrónico y contraseña.

### Funciones Implementadas

#### `abrirEditarPerfil()`
**Ubicación**: dashboard.html (línea ~1450)

**Propósito**: Abre el modal de edición del perfil con los datos del usuario actual

**Comportamiento**:
1. Obtiene el usuario actual de `obtenerUsuarioActual()`
2. Completa los campos con:
   - Nombre actual (editNombre)
   - Correo actual (editCorreo)
   - Limpia campos de contraseña (editContraseña, editConfirmarContraseña)
3. Abre el modal #modalEditarPerfil
4. Limpia mensajes previos

**Ejemplo de uso**:
```html
<button onclick="abrirEditarPerfil()">Editar Perfil</button>
```

#### `cerrarEditarPerfil()`
**Ubicación**: dashboard.html (línea ~1470)

**Propósito**: Cierra el modal de edición del perfil

**Comportamiento**:
1. Obtiene el modal #modalEditarPerfil
2. Quita la clase 'active'
3. Limpia los campos del formulario

#### `validarEdicionPerfil(datos)`
**Ubicación**: dashboard.html (línea ~1475)

**Propósito**: Valida los cambios del perfil antes de guardar

**Parámetros**:
```javascript
datos = {
    nombre: string,
    correo: string,
    contraseña: string (opcional),
    confirmarContraseña: string (opcional)
}
```

**Validaciones**:
1. **Nombre**:
   - ✓ No vacío
   - ✓ Mínimo 3 caracteres
   - ✓ Máximo 50 caracteres

2. **Correo**:
   - ✓ Formato válido (usa `validarEmail()` de auth.js)
   - ✓ No vacío

3. **Contraseña** (si se proporcionó):
   - ✓ Mínimo 6 caracteres
   - ✓ Coincide con confirmación
   - ✓ Cumple requisitos de seguridad:
     - Al menos una mayúscula
     - Al menos un número
   - ✗ No puede ser igual a la anterior (validación en guardarEdicionPerfil)

**Retorna**:
```javascript
{
    valido: boolean,
    errores: string[] // Lista de mensajes de error
}
```

#### `guardarEdicionPerfil(event)`
**Ubicación**: dashboard.html (línea ~1510)

**Propósito**: Guarda los cambios del perfil en localStorage

**Proceso**:
1. Previene envío por defecto del formulario
2. Extrae datos del formulario
3. Valida cambios usando `validarEdicionPerfil()`
4. Si hay errores:
   - Muestra mensajes de error
   - Desplaza hacia arriba de la página
   - No continúa
5. Si el correo cambió:
   - Verifica que no esté registrado por otro usuario
   - Si existe, muestra error y detiene
6. Actualiza usuario en `localStorage['usuarios']`:
   - Modifica nombre y correo
   - Si se cambió contraseña:
     - Calcula hash con `hashPassword()` (de auth.js)
     - Guarda el nuevo hash
7. Actualiza `localStorage['usuarioActual']` con datos nuevo
8. Muestra mensaje de éxito
9. Recarga la interfaz con `cargarDatosUsuario()`
10. Cierra modal automáticamente
11. Si contraseña fue cambiada:
    - Muestra alerta advirtiendo sobre re-login requerido

**Importante**: La contraseña cambiada requiere que el usuario inicie sesión nuevamente con la nueva contraseña.

### Modal HTML

**ID**: `modalEditarPerfil`

**Campos del Formulario** (ID del formulario: `formularioEditarPerfil`):
```html
<input type="text" id="editNombre" required minlength="3" maxlength="50">
<input type="email" id="editCorreo" required>
<input type="password" id="editContraseña" minlength="6" placeholder="Dejar vacío para no cambiar">
<input type="password" id="editConfirmarContraseña" placeholder="Confirmar nueva contraseña">
```

**Nota de Advertencia**:
```html
<div class="info-box">
    ⚠️ Si cambias tu contraseña, tendrás que iniciar sesión nuevamente con la nueva contraseña.
</div>
```

**Botones**:
- Guardar Cambios → Ejecuta `guardarEdicionPerfil(event)`
- Cancelar → Ejecuta `cerrarEditarPerfil()`

---

## 3️⃣ Cierre Automático de Modales

### Event Listener Global

**Ubicación**: dashboard.html (línea ~1800)

**Propósito**: Permite cerrar los modales haciendo clic fuera de ellos

**Comportamiento**:
- Si se hace clic fuera de #modalReserva → Cierra con `cerrarFormularioReserva()`
- Si se hace clic fuera de #modalEditarReserva → Cierra con `cerrarEditarReserva()`
- Si se hace clic fuera de #modalEditarPerfil → Cierra con `cerrarEditarPerfil()`

**Nota**: Los clics dentro del modal no lo cierran, solo los clics en el fondo oscuro.

---

## 🔄 Flujos de Uso

### Flujo de Edición de Reserva

```
1. Usuario hace clic en "✏️ Editar" en una tarjeta de reserva
   ↓
2. Se ejecuta editarReserva(reservaId)
   - Modal se abre con datos actuales
   ↓
3. Usuario modifica los campos deseados
   ↓
4. Usuario hace clic en "Guardar Cambios"
   - Se ejecuta guardarEdicionReserva(event)
   - Se valida la información
   - Se recalcula el precio
   ↓
5. Si todo es válido:
   - Se actualiza localStorage['reservas']
   - Se muestra "Reserva actualizada exitosamente"
   - Modal cierra después de 2 segundos
   - Lista de reservas se actualiza en tiempo real
```

### Flujo de Edición de Perfil

```
1. Usuario hace clic en "Editar Perfil"
   ↓
2. Se ejecuta abrirEditarPerfil()
   - Modal se abre con datos del usuario actual
   ↓
3. Usuario modifica nombre, correo y/o contraseña
   ↓
4. Usuario hace clic en "Guardar Cambios"
   - Se ejecuta guardarEdicionPerfil(event)
   - Se valida la información
   - Se verifica unicidad de email
   ↓
5. Si todo es válido:
   - Se actualiza localStorage['usuarios']
   - Se actualiza localStorage['usuarioActual']
   - Si cambió contraseña, se calcula nuevo hash
   - Se muestra "Perfil actualizado exitosamente"
   - Interfaz se actualiza con nuevos datos
   - Modal cierra automáticamente
   - Si cambió contraseña: muestra alerta de re-login
```

---

## 📊 Estructura de Datos

### localStorage['reservas']
```javascript
[
    {
        id: "res-12345",
        usuarioId: 1,
        fechaEntrada: "2024-01-15",
        fechaSalida: "2024-01-18",
        numeroPersonas: 2,
        numeroHabitaciones: 1,
        tipoHabitacion: "doble",
        conMascotas: false,
        notasEspeciales: "Solicitar habitación con vista al mar",
        precioBase: 100,
        noches: 3,
        precioTotal: 300,
        estado: "confirmada",
        fechaCreacion: "2024-01-10T14:25:30.000Z"
    }
    // ... más reservas
]
```

### localStorage['usuarios']
```javascript
[
    {
        id: 1,
        nombre: "Juan Pérez García",
        correo: "juan@example.com",
        password_hash: "hashed_password_value",
        rol: "cliente",
        fechaRegistro: "2024-01-01T10:00:00.000Z",
        fechaLogin: "2024-01-15T08:30:00.000Z"
    }
    // ... más usuarios
]
```

### localStorage['usuarioActual']
```javascript
{
    id: 1,
    nombre: "Juan Pérez García",  // Actualizado por edición
    correo: "juan@example.com",   // Actualizado por edición
    rol: "cliente",
    fechaRegistro: "2024-01-01T10:00:00.000Z",
    fechaLogin: "2024-01-15T08:30:00.000Z"
}
```

---

## 🔐 Seguridad

### Validaciones Implementadas

**Lado del Cliente** (JavaScript):
- ✓ Validación de formato de emails
- ✓ Validación de fortaleza de contraseña
- ✓ Validación de unicidad de emails
- ✓ Validación de campos vacíos
- ✓ Validación de rangos (personas 1-10, habitaciones 1-5)

**Almacenamiento**:
- ✓ Las contraseñas se almacenan como hash (NO en texto plano)
- ✓ Se usa la función `hashPassword()` de auth.js
- ✓ Función `evaluarSeguridad()` verifica requisitos mínimos

**Nota**: Este es un sistema educativo. En producción, se requeriría:
- Backend API para validaciones de servidor
- HTTPS para transmisión segura
- Rate limiting para prevenir ataques
- Auditoría de cambios
- Confirmación por email para cambios importantes

---

## 📝 Archivos Modificados

### dashboard.html
- **Línea ~750**: Botón "Editar Perfil" ahora llama a `abrirEditarPerfil()` en lugar de mostrar alert
- **Línea ~865**: Agregados 2 nuevos modales (HTML)
  - Modal de Editar Reserva (~60 líneas)
  - Modal de Editar Perfil (~50 líneas)
- **Línea ~1350**: Agregadas 7 nuevas funciones JavaScript (~180 líneas):
  - `editarReserva()`
  - `cerrarEditarReserva()`
  - `guardarEdicionReserva()`
  - `abrirEditarPerfil()`
  - `cerrarEditarPerfil()`
  - `validarEdicionPerfil()`
  - `guardarEdicionPerfil()`
- **Línea ~1800**: Actualizado event listener global para cerrar modales

---

## 🧪 Pruebas Recomendadas

### Test de Edición de Reserva

1. **Crear una reserva**:
   - Completar formulario de nueva reserva
   - Verificar que aparezca en "Mis Reservas"

2. **Editar la reserva**:
   - Hacer clic en "✏️ Editar"
   - Cambiar fechas a +1 día más
   - Cambiar a 3 personas
   - Hacer clic en "Guardar Cambios"
   - Verificar que precio se recalcule automáticamente
   - Mensaje de éxito debe aparecer

3. **Validaciones**:
   - Intentar guardar sin cambios → Debe funcionar
   - Intentar guardar con fechas iguales → Error
   - Intentar guardar con más de 10 personas → Error
   - Intentar guardar entrada > salida → Error

4. **localStorage**:
   - Abrir DevTools (F12)
   - Ir a Application → localStorage
   - Verificar que el objeto reserva se actualizó

### Test de Edición de Perfil

1. **Abrir modal de edición**:
   - Hacer clic en "Editar Perfil"
   - Verificar que formulario muestre datos actuales

2. **Editar nombre**:
   - Cambiar nombre a "Juan Carlos"
   - Hacer clic en "Guardar Cambios"
   - Verificar cambio en navbar

3. **Editar email**:
   - Cambiar email a uno nuevo válido
   - Hacer clic en "Guardar Cambios"
   - Verificar en perfil

4. **Cambiar contraseña**:
   - Ingresar nueva contraseña (mín 6 chars, mayúscula, número)
   - Confirmar contraseña
   - Hacer clic en "Guardar Cambios"
   - Sistema debe alertar sobre re-login

5. **Validaciones**:
   - Intentar guardar nombre < 3 caracteres → Error
   - Intentar guardar email duplicado → Error
   - Intentar guardar contraseña sin confirmación → Error
   - Intentar guardar contraseña débil → Error

---

## 📚 Referencias de Funciones Utilizadas

### De auth.js
- `obtenerUsuarioActual()` - Obtiene usuario de la sesión actual
- `obtenerUsuarios()` - Obtiene todos los usuarios
- `validarEmail(correo)` - Valida formato de email
- `evaluarSeguridad(password)` - Verifica requisitos de contraseña
- `hashPassword(password)` - Genera hash de contraseña

### De dashboard.js
- `obtenerMisReservas()` - Obtiene reservas del usuario actual
- `validarFormularioReserva(datos)` - Valida datos de reserva
- `calcularPrecio(noches)` - Calcula precio total
- `cargarDatosUsuario(usuario)` - Actualiza interfaz con datos del usuario

---

## 🎨 Estilos CSS Utilizados

Los modales heredan estilos existentes:
- `.modal` - Contenedor principal
- `.modal.active` - Muestra el modal
- `.modal-content` - Contenido del modal
- `.modal-header` - Encabezado
- `.modal-body` - Cuerpo
- `.modal-footer` - Pie
- `.form-group` - Grupo de formulario
- `.btn-submit` - Botón de envío
- `.btn-cancel` - Botón de cancelar
- `.alert-message` - Mensajes de validación
- `.alert-success` - Mensaje de éxito
- `.alert-error` - Mensaje de error
- `.info-box` - Caja de información

---

## ✅ Checklist de Completitud

- [x] Edición de reservas implementada y funcional
- [x] Validaciones de reservas completas
- [x] Recálculo de precio en edición
- [x] Actualización de localStorage para reservas
- [x] Edición de perfil implementada y funcional
- [x] Validaciones de perfil completas
- [x] Verificación de unicidad de email
- [x] Actualización de localStorage para usuarios
- [x] Hashing de contraseña si se cambia
- [x] Botones funcionales (onclick attributes)
- [x] Event listeners para cerrar modales
- [x] Mensajes de feedback al usuario
- [x] Cierre automático de modales
- [x] Recarga de interfaz post-edición
- [x] Datos persistentes en localStorage
- [x] Documentación completa

---

**Última actualización**: 2024
**Estado**: ✅ Completado y Funcional
**Versión**: 2.0 (Con Funcionalidades de Edición)
