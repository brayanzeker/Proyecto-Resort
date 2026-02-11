# 🔐 GUÍA RÁPIDA - AUTENTICACIÓN COSTA RESORT

## ⚡ En 2 Minutos

### Archivos Necesarios:
```
✓ auth.js         - Lógica de autenticación
✓ login.html      - Página de login
✓ register.html   - Página de registro
✓ dashboard.html  - Panel principal (protegido)
```

### Flujo Simple:
```
1. Usuario abre login.html
2. Si no tiene cuenta → register.html → crea usuario
3. Vuelve a login.html → entra credenciales
4. Si OK → dashboard.html (sesión activa)
5. Si NO → muestra error y limpia
6. En dashboard puede hacer logout
```

---

## 🚀 Cómo Empezar

### OPCIÓN 1: Probar Sin Código

1. Abre **login.html** en navegador
2. Click en **"🔑 Probar con Cuenta Demo"**
3. Click en **"Iniciar Sesión"**
4. ¡Estás en dashboard.html!

Credenciales demo:
- Email: `demo@hotel.com`
- Contraseña: `Demo123`

### OPCIÓN 2: Crear Tu Cuenta

1. Abre **login.html**
2. Click en **"¿No tienes cuenta? Regístrate"**
3. Llena:
   - Nombre: tu nombre
   - Correo: tu@email.com
   - Contraseña: 6+ caracteres (mayúsculas + números)
   - Confirma: igual a arriba
   - Rol: Cliente
   - Aceptar términos ✓
4. Click **"Crear Cuenta"**
5. Te redirige a login.html
6. Entra con tus credenciales
7. ¡Ya estás logueado!

### OPCIÓN 3: Ver Código en Acción

Abre **F12** (Consola) en cualquier página:

```javascript
// Ver usuario activo
obtenerUsuarioActual()

// Ver todos los usuarios
obtenerUsuarios()

// Ver localStorage completo
localStorage

// Manualmente crear usuario
registrarUsuario("Nombre", "email@test.com", "Pass123", "cliente")

// Hacer login manualmente
iniciarSesion("email@test.com", "Pass123")

// Logout
cerrarSesion()
```

---

## 🔧 Funciones Principales

### Registro
```javascript
registrarUsuario(nombre, correo, contraseña, rol)

// Returna:
{
  success: true,
  mensaje: "Usuario registrado exitosamente",
  usuario: { id, nombre, correo, rol }
}
```

### Login
```javascript
iniciarSesion(correo, contraseña)

// Returna:
{
  success: true,
  mensaje: "Sesión iniciada correctamente",
  usuario: { id, nombre, correo, rol, fechaLogin }
}
```

### Logout
```javascript
cerrarSesion()
// Retorna: true
```

### Verificar Sesión
```javascript
estaSesionActiva()
// Retorna: true o false
```

### Obtener Usuario
```javascript
obtenerUsuarioActual()
// Retorna: { usuario } o null
```

---

## 📊 localStorage (4 Claves)

```javascript
// 1. Usuarios registrados (Array)
localStorage.getItem("usuarios")

// 2. Usuario actualmente logueado (Object o null)
localStorage.getItem("usuarioActual")

// 3. Contadores de IDs
localStorage.getItem("contadores")

// 4. Email recordado (opcional)
localStorage.getItem("recordarEmail")
```

---

## ✅ Validaciones Automáticas

### En Registro:
- ✓ Nombre no vacío
- ✓ Correo formato válido
- ✓ Correo único (no registrado)
- ✓ Contraseña 6+ caracteres
- ✓ Contraseña con mayúsculas
- ✓ Contraseña con números
- ✓ Contraseñas coinciden
- ✓ Términos aceptados

### En Login:
- ✓ Correo no vacío
- ✓ Contraseña no vacía
- ✓ Usuario existe
- ✓ Contraseña correcta

### Indicador de Contraseña:
```
Débil  (rojo)    ─ < 6 caracteres
Media  (naranja) ─ 6-8 caracteres, algunos requisitos
Fuerte (verde)   ─ 8+ caracteres, todos los requisitos
```

---

## 🎨 Páginas y Su Rol

### **login.html** 🔑
- Primera página que ve el usuario
- Formulario de login
- Enlace a registro
- Botón de cuenta demo
- **Acceso**: Público (sin sesión)

### **register.html** 📝
- Crear nueva cuenta
- Validación en tiempo real
- Requisitos visuales
- **Acceso**: Público (sin sesión)

### **dashboard.html** 🏠
- Panel principal después de login
- Ver perfil del usuario
- Información de sesión
- Botón de logout
- **Acceso**: SOLO con sesión activa

---

## 🔒 Seguridad

### Esto es Educativo
- ✓ Contraseñas con hash simple (Base64)
- ✓ Validación solo en cliente
- ✓ Almacenamiento en localStorage
- ✓ Sin backend

### En Producción (Real)
- ✗ NO usar este código
- ✗ Implementar backend
- ✗ Hash robusto (bcrypt)
- ✗ HTTPS obligatorio
- ✗ Tokens JWT
- ✗ Base de datos
- ✗ Rate limiting
- ✗ Auditoría de logins

---

## 🧪 Casos de Prueba

### Test 1: Registro Exitoso
```
Nombre: Juan García
Email: juan@example.com
Pass: MyPassword123
Confirma: MyPassword123
Rol: Cliente
Términos: ✓
→ Debe crear usuario y redirigir a login
```

### Test 2: Login Exitoso
```
Email: juan@example.com
Pass: MyPassword123
→ Debe ir a dashboard.html con sesión activa
```

### Test 3: Contraseña Incorrecta
```
Email: juan@example.com
Pass: WrongPassword
→ Debe mostrar error rojo
```

### Test 4: Email No Registrado
```
Email: noexiste@example.com
Pass: cualquiera
→ Debe mostrar error rojo
```

### Test 5: Acceso Protegido
```
Abre dashboard.html sin sesión
→ Debe redirigir a login.html
```

### Test 6: Logout
```
Logueado en dashboard.html
Click "Cerrar Sesión"
Confirma
→ localStorage limpió
→ Redirección a login.html
```

---

## 📱 Estructura Usuario

### Guardado (en "usuarios"):
```javascript
{
  id: "usr_001",
  nombre: "Juan García",
  correo: "juan@email.com",
  contraseña: "hash_...",     // ← HASHEADA
  rol: "cliente",
  fechaRegistro: "2026-02-10T10:30:00Z",
  activo: true
}
```

### En Sesión (en "usuarioActual"):
```javascript
{
  id: "usr_001",
  nombre: "Juan García",
  correo: "juan@email.com",
  rol: "cliente",
  fechaLogin: "2026-02-10T14:45:00Z"
  // ← SIN contraseña (por seguridad)
}
```

---

## 🛠️ Customización

### Cambiar Nombre del Hotel
En **login.html** y **dashboard.html**:
```html
<h1 class="hotel-name">TU HOTEL</h1>
```

### Cambiar Colores
En CSS, busca:
```css
/* Color principal (púrpura) */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Cambiar a otros colores */
#667eea ← Color 1
#764ba2 ← Color 2
```

### Agregar Campos
En **register.html**, agregar input:
```html
<div class="form-group">
  <label for="telefono">Teléfono</label>
  <input type="tel" id="telefono" name="telefono">
</div>
```

Y en **auth.js**, modificar `registrarUsuario()`:
```javascript
function registrarUsuario(nombre, correo, contraseña, rol, telefono) {
  // ... validaciones ...
  const nuevoUsuario = {
    // ... otros campos ...
    telefono: telefono  // ← AGREGAR
  };
}
```

---

## 🐛 Debugging

### Problema: No redirecciona a dashboard
```javascript
// En consola, verifica:
estaSesionActiva()  // ¿Devuelve true?
obtenerUsuarioActual()  // ¿Tiene datos?
localStorage  // ¿Exists usuarioActual?
```

### Problema: "Usuario o contraseña incorrectos"
```javascript
// Verifica que exista el usuario:
obtenerUsuarios()  // ¿Lo ves en la lista?

// Verifica el hash:
hashPassword("MiPass123")  // ¿Coincide?
```

### Problema: localStorage está vacío
```javascript
// Asegúrate de llamar:
inicializarAutenticacion()

// Antes de cualquier operación
```

### Ver TODO en Consola
```javascript
console.log({
  usuarioActual: obtenerUsuarioActual(),
  usuarios: obtenerUsuarios(),
  localStorage: JSON.parse(JSON.stringify(localStorage))
})
```

---

## 📚 Archivo de Documentación Completa

Para más detalles, ver: **AUTENTICACION.md**

Contiene:
- Diagramas de flujo
- Explicación detallada
- Casos de uso reales
- Validaciones completas
- Funciones avanzadas

---

## ✨ Características

✓ Login simple y limpio
✓ Registro con validaciones
✓ Sesiones persistentes
✓ Protección de páginas
✓ Cuenta demo incluida
✓ Responsive (mobile)
✓ Indicadores visuales
✓ Mensajes de error claros

---

## 🚀 Próximos Pasos

1. Integrar con dataModel.js
2. Crear página de reservas
3. Enlazar usuario con reservas
4. Sistema de notificaciones
5. Dashboard mejorado
6. Admin solo para admins

---

¡Listo para usar! 🎉

Abre **login.html** en navegador y comienza a explorar.
