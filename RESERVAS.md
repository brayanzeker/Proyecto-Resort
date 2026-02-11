# 📅 Funcionalidad de Reservas - Costa Resort

## 🎯 Descripción General

Se ha agregado funcionalidad completa al botón **"Mis Reservas"** y **"Nueva Reserva"** en el panel de usuario. El sistema permite crear, visualizar y gestionar reservas hoteleras usando localStorage.

---

## ✨ Características Implementadas

### 1️⃣ Botón "Nueva Reserva"
- ✅ Abre un modal con formulario profesional
- ✅ Validación completa de datos
- ✅ Feedback visual en tiempo real
- ✅ Cálculo automático de precio
- ✅ Guardado en localStorage

### 2️⃣ Botón "Mis Reservas"
- ✅ Muestra listado de todas las reservas del usuario
- ✅ Tarjetas con información detallada
- ✅ Estado de cada reserva (confirmada, cancelada)
- ✅ Opciones para editar y cancelar
- ✅ Cálculo de estadísticas

### 3️⃣ Validaciones
- ✅ Validación de fechas
- ✅ Validación de rango de persona/habitaciones
- ✅ Tipo de habitación requerido
- ✅ Mensajes de error claros
- ✅ Feedback de éxito

---

## 📋 Campos del Formulario

| Campo | Tipo | Validación | Descripción |
|-------|------|-----------|-------------|
| Fecha de Entrada | Date | Mínimo: hoy | Cuando llega el huésped |
| Fecha de Salida | Date | > Entrada | Cuando se va el huésped |
| Número de Personas | Number | 1-10 | Cuántas personas se hospedan |
| Número de Habitaciones | Number | 1-5 | Cuántas habitaciones necesita |
| Tipo de Habitación | Select | Obligatorio | Simple, Doble, Suite, Deluxe |
| ¿Mascotas? | Checkbox | Opcional | Si viaja con mascotas |
| Notas Especiales | Textarea | Opcional | Requisitos especiales |

---

## 💰 Precios por Tipo de Habitación

```javascript
Simple:   $80 por noche
Doble:   $120 por noche
Suite:   $200 por noche
Deluxe:  $300 por noche
```

**Ejemplo de cálculo**:
- 3 noches en Deluxe
- Precio: $300 × 3 = $900

---

## 🗄️ Estructura de Datos en localStorage

### Arreglo `reservas`
```javascript
{
  "id": "ABC123XYZ",
  "usuarioId": 1,
  "usuarioNombre": "Juan García",
  "usuarioCorreo": "juan@email.com",
  "fechaEntrada": "2026-03-15",
  "fechaSalida": "2026-03-18",
  "numeroPersonas": 2,
  "numeroHabitaciones": 1,
  "tipoHabitacion": "suite",
  "conMascotas": false,
  "notasEspeciales": "Necesito cuna para bebé",
  "noches": 3,
  "precioTotal": 600,
  "estado": "confirmada",
  "fechaCreacion": "2026-02-10T15:30:00.000Z"
}
```

---

## 🔄 Flujo de Uso

### Crear Nueva Reserva

```
1. Usuario hace clic en "Reservar Ahora"
         ↓
2. Modal se abre con formulario
         ↓
3. Usuario completa datos
         ↓
4. Valida automáticamente
         ↓
5. Usuario hace clic en "✓ Crear Reserva"
         ↓
6. Backend valida nuevamente
         ↓
7. Se guarda en localStorage
         ↓
8. Muestra mensaje de éxito
         ↓
9. Modal se cierra automáticamente
         ↓
10. Muestra "Mis Reservas"
```

### Ver Mis Reservas

```
1. Usuario hace clic en "Ver Reservas"
         ↓
2. Se ocultan otras secciones
         ↓
3. Se muestra listado con tarjetas
         ↓
4. Cada tarjeta muestra:
   - ID de reserva
   - Estado (confirmada/cancelada)
   - Fechas (entrada -> salida)
   - Personas y habitaciones
   - Tipo de habitación
   - Mascotas (sí/no)
   - Notas especiales
   - Precio total
   - Botones de acción
```

### Cancelar Reserva

```
1. Usuario hace clic en "✗ Cancelar"
         ↓
2. Pide confirmación
         ↓
3. Si confirma:
   - Estado cambia a "cancelada"
   - Se guarda en localStorage
   - Se actualiza la vista
```

---

## 🛠️ Funciones Principales

### `abrirFormularioReserva()`
Abre el modal con el formulario de nueva reserva.

```javascript
abrirFormularioReserva()
```

### `cerrarFormularioReserva()`
Cierra el modal sin guardar.

```javascript
cerrarFormularioReserva()
```

### `guardarReserva(event)`
Valida, calcula y guarda la reserva.

```javascript
guardarReserva(event)  // Llamado por el formulario
```

### `obtenerMisReservas()`
Retorna array de reservas del usuario actual.

```javascript
const reservas = obtenerMisReservas()
// Retorna: [{id, usuarioId, fechaEntrada, ...}, ...]
```

### `mostrarMisReservas()`
Muestra la sección con lista de reservas.

```javascript
mostrarMisReservas()
```

### `cerrarSeccionReservas()`
Oculta la sección de reservas y muestra panel principal.

```javascript
cerrarSeccionReservas()
```

### `cancelarReserva(reservaId)`
Cancela una reserva existente.

```javascript
cancelarReserva('ABC123XYZ')
```

### `validarFormularioReserva(datos)`
Valida los datos del formulario.

```javascript
const resultado = validarFormularioReserva(datos)
// Retorna: {valido: boolean, errores: []}
```

### `calcularPrecio(tipo, noches)`
Calcula el precio total de una reserva.

```javascript
const precio = calcularPrecio('deluxe', 3)
// Retorna: 900
```

---

## 📱 Interfaz de Usuario

### Modal de Nueva Reserva
- Encabezado con icono y botón de cerrar
- Formulario con 7 campos
- Validación en tiempo real
- Botón de envío y cancelación automática
- Mensajes de error/éxito

### Sección de Mis Reservas
- Título con botón "← Volver"
- Grid de tarjetas (responsive)
- Cada tarjeta muestra:
  - ID y estado
  - Fechas y noches
  - Personas y habitaciones
  - Tipo y mascotas
  - Notas
  - Precio total
  - Botones de editar/cancelar

### Mensajes
- **Éxito**: Verde, icono ✓
- **Error**: Rojo, icono ✗
- **Información**: Azul, icono ℹ️

---

## ✅ Validaciones Implementadas

### Fechas
- ✅ Entrada debe ser >= hoy
- ✅ Salida > Entrada
- ✅ Mínimo 1 noche

### Personas
- ✅ Mínimo 1, máximo 10

### Habitaciones
- ✅ Mínimo 1, máximo 5

### Tipo de Habitación
- ✅ Selección requerida
- ✅ Valores válidos: simple, doble, suite, deluxe

### Mensajes
- ✅ No permitir envío si hay errores
- ✅ Mostrar todos los errores juntos
- ✅ Feedback visual inmediato

---

## 🎨 Estilos CSS Agregados

### Clases Nuevas

```css
.modal                  - Modal overlay
.modal.active          - Modal visible
.modal-content         - Contenedor del modal
.modal-header          - Encabezado
.form-group            - Grupo de formulario
.form-group.checkbox   - Checkbox especial
.btn-submit            - Botón de envío
.reservas-section      - Sección de reservas
.reservas-grid         - Grid de tarjetas
.reserva-card          - Tarjeta de reserva
.reserva-status        - Estado de reserva
.alert-message         - Mensajes alert
.alert-success/error   - Variantes de alert
```

---

## 🧪 Casos de Prueba

### Test 1: Crear Reserva Simple
```
1. Clic en "Reservar Ahora"
2. Rellenar: 2026-03-01 a 2026-03-03, 2 personas, 1 habitación, Suite
3. Clic en "✓ Crear Reserva"
4. Verificar: Mensaje de éxito, Precio $400
5. Verificar: Aparece en "Mis Reservas"
```

### Test 2: Validación de Fecha
```
1. Clic en "Reservar Ahora"
2. Salida = Entrada
3. Intenta enviar
4. Verificar: Error "fecha de salida debe ser posterior"
```

### Test 3: Ver Mis Reservas
```
1. Crear 2 reservas
2. Clic en "Ver Reservas"
3. Verificar: Muestran ambas reservas
4. Clic en "← Volver"
5. Verificar: Vuelve al panel principal
```

### Test 4: Cancelar Reserva
```
1. Ver mis reservas
2. Clic en "✗ Cancelar"
3. Confirmar cancelación
4. Verificar: Estado cambia a "cancelada"
```

### Test 5: Persistencia
```
1. Crear reserva
2. Actualizar página
3. Verificar: Reserva sigue siendo visible
```

---

## 🔐 Consideraciones de Seguridad

### Implementado
- ✅ Validación del lado del cliente
- ✅ Verificación de usuario autenticado
- ✅ Asociación de reserva a usuario ID
- ✅ No permite envío con errores

### Nota
⚠️ Este es un proyecto **educativo** sin backend real. Para producción:
- Agregar validación en servidor
- Encriptar datos sensibles
- Verificar autenticación en API
- Usar base de datos real
- Implementar permisos en servidor

---

## 📊 Estadísticas Actualizadas

La función `cargarEstadisticas()` ahora calcula:

```javascript
// Reservas activas del usuario
const reservasActivas = misReservas
    .filter(r => r.estado === 'confirmada').length

// Ingresos totales del usuario
const ingresosTotales = misReservas
    .filter(r => r.estado === 'confirmada')
    .reduce((total, r) => total + r.precioTotal, 0)
```

Ejemplo:
```
Reservas Activas: 2
Ingresos Totales: $1,250.00
```

---

## 🐛 Solución de Problemas

### "El modal no aparece"
- Verifica que haya sesión activa
- Abre DevTools (F12) → Consola para errores
- Intenta hacer refresh

### "Los campos no se validan"
- Verifica el tipo correcto en HTML5 (type="date", type="number")
- Los navegadores modernos validan automáticamente

### "Las reservas no se guardan"
- Abre DevTools → Application → Storage
- Verifica que "reservas" esté en localStorage
- Verifica que hayas iniciado sesión

### "No veo mis reservas?"
- Haz clic en "Ver Reservas"
- Asegúrate de estar logueado como el usuario que creó
- Revisa localStorage en DevTools

### "El precio está mal calculado"
- Recuerda: precio = tipo × noches
- Ejemplo: Suite ($200) × 3 noches = $600

---

## 🚀 Extensiones Futuras

Mejoras que se pueden agregar:

### Corto Plazo
- [ ] Editar reserva existente (botón "✏️ Editar")
- [ ] Cambiar estado (Pendiente → Confirmada)
- [ ] Descargar comprobante de reserva
- [ ] Confirmación por email (simulada)

### Mediano Plazo
- [ ] Sistema de disponibilidad de habitaciones
- [ ] Descuentos y promociones
- [ ] Historial de cambios
- [ ] Cancelación con penalidad
- [ ] Seleccionar ubicación en el hotel

### Largo Plazo
- [ ] Backend real con API
- [ ] Base de datos
- [ ] Pasarela de pagos
- [ ] Sistema de puntos fidelización
- [ ] Reseñas y calificaciones
- [ ] Integración con calendario

---

## 📚 Archivos Modificados

### dashboard.html
- ✅ Agregados estilos CSS para modales y formularios (400+ líneas)
- ✅ Agregados elementos HTML para modal y sección (250+ líneas)
- ✅ Agregadas funciones JavaScript (500+ líneas)
- **Total**: 1,150+ líneas de código nuevo

---

## 💡 Ejemplos de Uso

### Crear reserva programáticamente
```javascript
// Simular creación de reserva (para testing)
const usuario = obtenerUsuarioActual();
const reserva = {
    id: 'DEMO123',
    usuarioId: usuario.id,
    fechaEntrada: '2026-03-15',
    fechaSalida: '2026-03-18',
    numeroPersonas: 2,
    numeroHabitaciones: 1,
    tipoHabitacion: 'suite',
    conMascotas: false,
    notasEspeciales: 'Cuna para bebé',
    noches: 3,
    precioTotal: 600,
    estado: 'confirmada'
};

const reservas = JSON.parse(localStorage.getItem('reservas') || '[]');
reservas.push(reserva);
localStorage.setItem('reservas', JSON.stringify(reservas));
```

### Obtener total gastado
```javascript
const total = obtenerMisReservas()
    .filter(r => r.estado === 'confirmada')
    .reduce((sum, r) => sum + r.precioTotal, 0);
console.log('Total gastado: $' + total.toFixed(2));
```

### Contar noches hospedadas
```javascript
const noches = obtenerMisReservas()
    .reduce((sum, r) => sum + r.noches, 0);
console.log('Total noches hospedadas: ' + noches);
```

---

## 📞 Soporte

Para problemas o preguntas:
1. Revisa esta documentación
2. Abre DevTools (F12)
3. Verifica localStorage
4. Consulta `TEST_README.md`
5. Revisa `AUTENTICACION.md`

---

**Costa Resort - Sistema de Reservas**
Versión: 1.1 ✨ (con reservas)
Última actualización: Febrero 2026
Tipo: Educativo (sin backend)

