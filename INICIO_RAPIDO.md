# 🚀 Inicio Rápido - Costa Resort (5 minutos)

## ⚡ Antes de Empezar

**Requisitos**:
- ✅ Navegador moderno (Chrome, Firefox, Safari, Edge)
- ✅ Acceso a los archivos del proyecto
- ✅ Nada más necesario (sin instalación)

**Tiempo**: 5 minutos para todo

---

## 📱 Opción 1: Como Usuario (3 minutos)

### Paso 1: Abre el Centro de Control
1. Abre **`inicio.html`** en tu navegador
2. Deberías ver la página principal de Costa Resort

### Paso 2: Prueba Cuenta Demo (1 minuto)
1. Haz clic en **"Iniciar Sesión"** (botón azul)
2. Usa estos datos:
   - 📧 **Email**: `demo@hotel.com`
   - 🔒 **Contraseña**: `Demo123`
3. Haz clic en **"Iniciar Sesión"**

**Resultado**: Deberías ver el Dashboard 🎉

### Paso 3: Explora (1 minuto)
- Ver tu perfil
- Salir (botón Logout)
- Volver al inicio.html

---

## 🧪 Opción 2: Como Desarrollador - Tests (2 minutos)

### Paso 1: Abre la Suite de Pruebas
1. Desde **`inicio.html`**, haz clic en **"Suite de Tests"** (emoji 🧪)
2. O abre **`test.html`** directamente

### Paso 2: Ejecuta Todos los Tests
1. En la sección inferior, haz clic en **"EJECUTAR TODOS LOS TESTS"**
2. Espera 3-5 segundos
3. Verifica que todos muestren ✅ PASS

**Resultado**: Sistema verificado ✅

### Paso 3: Interpreta Resultados (30 segundos)
- 🟢 Verde = PASS (funciona)
- 🔴 Rojo = FAIL (problema)
- Consola muestra detalles

---

## 📚 Opción 3: Como Estudiante - Aprender (5 minutos)

### Paso 1: Entiende la Estructura
```
inicio.html              ← Punto de entrada
    ↓
├── login.html           ← Página de login
├── register.html        ← Página de registro
├── dashboard.html       ← Protegido con sesión
├── index.html           ← Gestión de reservas
└── test.html            ← Suite de pruebas
```

### Paso 2: Lee la Documentación
En `inicio.html`, hay secciones que explican:
- ✅ Qué es Costa Resort
- ✅ Características
- ✅ Credenciales demo
- ✅ Estructura

### Paso 3: Revisa el Código
**Archivo más importante**: `auth.js`
```javascript
// Abre en un editor y ve:

inicializarAutenticacion()     // Prepara datos
registrarUsuario()             // Crea usuario
iniciarSesion()                // Login
cerrarSesion()                 // Logout
estaSesionActiva()             // Verifica sesión
```

---

## 🧑‍💻 Opción 4: Crear Nuevo Usuario (2 minutos)

### Paso 1: Abre Registro
1. Desde `inicio.html`, haz clic en **"Crear Cuenta"**
2. O accede directo a **`register.html`**

### Paso 2: Completa el Formulario
```
Nombre:              Tu nombre
Email:               tunombre@email.com
Contraseña:          MiPass123
Confirmar:           MiPass123
Rol:                 Cliente
Términos:            ✓ Acepta
```

### Paso 3: Registra
1. Haz clic en **"Crear Cuenta"**
2. Si es exitoso, serás redirigido a login
3. Usa tus nuevas credenciales para entrar

---

## 📊 Opción 5: Prueba Reservas (3 minutos)

### Paso 1: Abre Sistema de Reservas
1. Desde `inicio.html`, haz clic en **"Reservas"**
2. O abre **`index.html`** dirección

### Paso 2: Crea un Usuario
```
Nombre:    Juan García
Email:     juan@test.com
Contraseña: Test123
Rol:       Cliente
```
Haz clic en **"Crear Usuario"**

### Paso 3: Crea una Reserva
```
Usuario:           Juan García
Tipo Habitación:   Suite
Entrada:          2026-03-15
Salida:           2026-03-18
Precio:           500
Notas:            Mi reserva
```
Haz clic en **"Crear Reserva"**

### Paso 4: Ve las Tablas
- Verás tu usuario en la tabla de arriba
- Verás tu reserva en la tabla de abajo
- Juega con botones: Confirmar, Cancelar, Editar, Eliminar

---

## 🐛 Si Algo No Funciona (Troubleshooting)

### "No puedo ver login.html"
```
✓ Abre inicio.html primero
✓ Desde ahí haz clic en "Iniciar Sesión"
✓ O abre login.html directamente en navegador
```

### "Credenciales demo no funcionan"
```
✓ Haz clic en "Usar Cuenta Demo" en login.html
✓ Se rellenarán automáticamente
✓ O copia exacto: demo@hotel.com / Demo123
```

### "Tests fallan"
```
✓ Abre DevTools: F12 en el navegador
✓ Mira la pestaña "Consola"
✓ Haz refresh: F5 o Ctrl+F5
✓ Intenta resetear datos desde test.html
```

### "Parece que se olvidó de datos"
```
✓ Abre test.html
✓ Haz clic en "🔴 Resetear" debajo de localStorage
✓ Luego vuelve a intentar
```

### "No entiendo nada"
```
✓ Lee README.md (explicación general)
✓ Lee GUIA_RAPIDA_AUTH.md (ejemplos)
✓ Lee AUTENTICACION.md (todo detallado)
✓ Ve los diagramas en ARQUITECTURA.md
```

---

## 🎯 Primeros 5 Minutos: Checklist

- [ ] Abrí inicio.html
- [ ] Vi la página principal
- [ ] Hice clic en un botón quick-link
- [ ] Volví atrás
- [ ] Ejecuté test.html
- [ ] Todos los tests pasaron ✅

**Listo**: ¡Tu primer 5 minutos con Costa Resort! 🎉

---

## 📖 Siguiente Lectura

**Basado en tu interes**:

### Si quieres usar el sistema:
→ Lee `README.md`

### Si quieres aprender autenticación:
→ Lee `AUTENTICACION.md`

### Si necesitas referencia rápida:
→ Lee `GUIA_RAPIDA_AUTH.md`

### Si quieres ver el diseño:
→ Lee `ARQUITECTURA.md`

### Si necesitas función específica:
→ Lee `CHEAT_SHEET.md`

### Si quieres probar:
→ Lee `TEST_README.md`

### Si necesitas mapa completo:
→ Lee `MAPEO_COMPLETO.md`

---

## 🔑 Credenciales Demo

```
📧 Email:      demo@hotel.com
🔒 Contraseña: Demo123
👤 Rol:        admin
```

Usa esto anytime para entrar sin crear cuenta.

---

## 🎮 Actividades Sugeridas

### Fácil (5 min)
1. ✅ Loguéate con demo
2. ✅ Mira el dashboard
3. ✅ Logout

### Medio (10 min)
1. ✅ Crea cuenta nueva
2. ✅ Loguéate con esa
3. ✅ Ve a index.html
4. ✅ Crea una reserva

### Avanzado (20 min)
1. ✅ Abre DevTools (F12)
2. ✅ Ve a Application → localStorage
3. ✅ Abre auth.js y revisa el código
4. ✅ Entiende cómo hashPassword funciona
5. ✅ Modifica un valor y ve qué pasa

### Experto (30+ min)
1. ✅ Lee auth.js completo
2. ✅ Lee dataModel.js completo
3. ✅ Entender toda la arquitectura
4. ✅ Proponer mejoras
5. ✅ Implementar nuevas características

---

## 💡 Tips Útiles

### Usar DevTools (F12)
```
Abierto en:
├── Consola → Ver errores
├── Application → localStorage
└── Network → Ver requests
```

### Limpiar localStorage
```
En consola (F12) escribe:
localStorage.clear()

O desde test.html:
Haz clic en "🔴 Resetear"
```

### Ver datos actuales
```
En consola (F12) escribe:
localStorage.usuarios
localStorage.usuarioActual
```

### Copiar datos de prueba
```
Desde inicio.html:
Haz clic en credencial → se copia al portapapeles
```

---

## 🎓 Conceptos que Aprendes

De esta experiencia aprendes:

1. **HTML** → Estructura de formularios
2. **CSS** → Diseño responsivo
3. **JavaScript** → Lógica de aplicación
4. **localStorage** → Persistencia de datos
5. **Autenticación** → Login/Logout flows
6. **Validación** → Entrada de datos segura
7. **CRUD** → Crear, Leer, Actualizar, Borrar
8. **Testing** → Verificar software funciona

---

## 🚀 Próximo Paso

Después de estos 5 minutos:

**Para continuos usando**: Vuelve a inicio.html y explora

**Para aprender**: Lee los archivos .md en orden:
1. README.md
2. AUTENTICACION.md
3. ARQUITECTURA.md

**Para modificar**: Edita los archivos .html o .js en tu editor favorito

---

**¡Bienvenido a Costa Resort!** 🏨

Creado con ❤️ para educación
Total de código documentado: 5,500+ líneas
Soporte: Ver CHANGELOG.md y documentación

