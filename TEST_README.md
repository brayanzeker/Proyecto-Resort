# 🧪 Suite de Pruebas - Costa Resort

## Descripción General

La **Suite de Pruebas** es una interfaz web completa para verificar y validar el funcionamiento correcto del sistema de autenticación y gestión de datos de **Costa Resort**.

## ¿Cómo Acceder?

### Opción 1: Desde el Centro de Control
1. Abre `inicio.html` en tu navegador
2. Haz clic en el botón **"Suite de Tests"** (verde con emoji 🧪)

### Opción 2: Directo
1. Abre `test.html` directamente en tu navegador

## Estructura de Pruebas

### 1. 🔐 Sistema de Autenticación
Verifica el funcionamiento de:
- **Inicialización**: Preparación de localStorage
- **Registro de Usuario**: Creación de nuevos usuarios
- **Inicio de Sesión**: Autenticación con credenciales
- **Sesión Activa**: Verificación de sesión vigente
- **Logout**: Cierre de sesión

**Botones disponibles:**
- ▶️ Ejecutar Tests
- 🗑️ Limpiar Resultados

### 2. 📊 Sistema de Datos
Verifica el funcionamiento de:
- **Crear Usuario**: Generación de usuarios en dataModel.js
- **Obtener Usuarios**: Recuperación de lista de usuarios
- **Crear Reserva**: Generación de reservas
- **Obtener Reservas**: Recuperación de reservas
- **Relación Usuario-Reserva**: Verificación de integridad referencial

### 3. 💾 localStorage
Verifica:
- **Usuarios en Storage**: Persistencia de datos de usuario
- **Usuario Actual**: Sesión activa guardada
- **Contadores**: Sistema de IDs auto-increment
- **Reservas en Storage**: Persistencia de reservas
- **Tamaño Total**: Análisis de consumo de almacenamiento

**Botones disponibles:**
- ✓ Verificar
- 🔴 Resetear (⚠️ Elimina TODOS los datos)

### 4. ✓ Validaciones
Verifica:
- **Validación de Email**: Formato y estructura
- **Validación de Contraseña**: Fortaleza y requisitos

**Ejemplos de pruebas:**
- `correo@ejemplo.com` → ✓ Válido
- `invalid.email` → ✗ Inválido
- `Pass123` → Media
- `StrongPass123!` → Fuerte

### 5. 🔐 Control de Acceso
Verifica:
- **Sin Sesión**: Acceso denegado sin login
- **Con Sesión**: Acceso permitido con login
- **Usuario Actual**: Información del usuario logueado

### 6. 🔄 Flujo Completo
Prueba el ciclo completo:
1. ✓ Inicialización
2. ✓ Registro de usuario
3. ✓ Inicio de sesión
4. ✓ Creación de reserva
5. ✓ Cierre de sesión

## Resultados de Pruebas

### Estados de Prueba
- ✅ **PASS** (Verde): Prueba exitosa
- ❌ **FAIL** (Rojo): Prueba fallida
- ⚠️ **WARN** (Amarillo): Advertencia o información

### Interpretación de Resultados

#### Todo Verde ✅
- Sistema totalmente funcional
- Listo para usar

#### Algún Rojo ❌
- Revisar el mensaje de error
- Verificar archivos `auth.js` y `dataModel.js`
- Consultar la consola del navegador (F12)

#### Cambios en localStorage
- El estado de las pruebas se refleja en el localStorage
- Puedes resetear desde el botón "Resetear"

## Consola de Pruebas

En la sección inferior está la **Consola de Pruebas** que muestra:
- Eventos en tiempo real
- Mensajes de estado
- Errores y excepciones

### Colores de Consola
- 🟢 Verde: Operación exitosa
- 🔴 Rojo: Error
- 🔵 Azul: Información

## Botón "EJECUTAR TODOS LOS TESTS"

Este botón ejecuta:
1. Tests de Autenticación
2. Tests de Datos
3. Tests de Validaciones
4. Verificación de localStorage
5. Tests de Control de Acceso
6. Flujo Completo

**Tiempo aproximado**: 3-5 segundos

## Datos de Prueba

La suite crea automáticamente datos durante las pruebas:

### Usuarios de Prueba
```
Usuario: Test User
Email: test@email.com
Contraseña: TestPass123
Rol: cliente

Usuario: Juan García
Email: juan@flow.com
Contraseña: FlowPass123
Rol: cliente
```

### Reservas de Prueba
- **Tipo**: Suite, Doble
- **Fechas**: 2026-03-15 a 2026-04-05
- **Precio**: $450 - $1200

## Solución de Problemas

### "Tests fallidos"
1. Abre DevTools (F12 en el navegador)
2. Revisa la pestaña "Consola"
3. Verifica los archivos `auth.js` y `dataModel.js`

### "localStorage no se actualiza"
1. Haz un hard refresh: `Ctrl + F5` (Windows) o `Cmd + Shift + R` (Mac)
2. Revisa la consola del navegador
3. Intenta resetear desde el botón de "Resetear"

### "Error: auth.js not found"
1. Verifica que `auth.js` está en la misma carpeta que `test.html`
2. Revisa la consola del navegador para detalles
3. Abre DevTools (F12) → Network → busca errores 404

### "Error: dataModel.js not found"
1. Verifica que `dataModel.js` está en la misma carpeta
2. Revisa la consola (F12)

## Integración con Otras Páginas

La suite de pruebas **no afecta** el funcionamiento normal:
- `login.html` → Funciona independientemente
- `register.html` → Funciona independientemente
- `dashboard.html` → Funciona independientemente
- `index.html` → Funciona independientemente

Puedes usar la suite de pruebas y luego usar la aplicación normal sin problemas.

## Modificar las Pruebas

Si deseas agregar más pruebas, edita `test.html`:

```javascript
// Agregando una nueva prueba
function testMiNueva() {
    const container = 'mytest-results';
    clearResults('mytest');
    
    try {
        // Tu código de prueba aquí
        const resultado = miFunction();
        addResult(container, 'Mi Test', resultado.success, 
            resultado.success ? 'Éxito' : 'Error');
    } catch (e) {
        addResult(container, 'Mi Test', false, e.message);
    }
}
```

## Casos de Uso

### Desarrollo
- Verificar que los cambios en `auth.js` funcionan
- Probar nuevas funcionalidades
- Debugging rápido

### Testing
- Pruebas de regresión
- Validación de requisitos
- Documentación de comportamiento

### Educación
- Aprender cómo funciona el sistema
- Entender validaciones
- Ver flujos completos

## Limitaciones Conocidas

1. **No prueba UI interactiva**: Solo valida lógica
2. **No simula usuarios reales**: Usa datos estándar
3. **localStorage limitado**: ~5-10MB según navegador
4. **Navegadores antiguos**: Requiere ES6+ (Edge 15+, Chrome 51+)

## Compatibilidad

| Navegador | Compatible |
|-----------|-----------|
| Chrome 90+ | ✅ Sí |
| Firefox 88+ | ✅ Sí |
| Safari 14+ | ✅ Sí |
| Edge 90+ | ✅ Sí |
| IE 11 | ❌ No |

## Mejoras Futuras

Posibles mejoras:
- [ ] Tests de rendimiento
- [ ] Pruebas de carga
- [ ] Validación de UI
- [ ] Tests de accesibilidad
- [ ] Generador de reportes
- [ ] Integración con CI/CD

## Soporte

Para reportar problemas:
1. Abre la consola del navegador (F12)
2. Ejecuta el test nuevamente
3. Copia los mensajes de error
4. Verifica los archivos fuente

## Referencias

- [AUTENTICACION.md](AUTENTICACION.md) - Documentación completa de autenticación
- [GUIA_RAPIDA_AUTH.md](GUIA_RAPIDA_AUTH.md) - Guía rápida
- [ARQUITECTURA.md](ARQUITECTURA.md) - Arquitectura del sistema
- [auth.js](auth.js) - Código de autenticación
- [dataModel.js](dataModel.js) - Código de datos

---

**Costa Resort - Suite de Pruebas v1.0**
Última actualización: 2024
