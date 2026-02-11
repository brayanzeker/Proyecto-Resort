/**
 * MÓDULO DE AUTENTICACIÓN - COSTA RESORT
 * Gestiona login, registro y sesiones de usuario
 */

// ============================================
// 1. INICIALIZAR AUTENTICACIÓN
// ============================================

/**
 * Inicializa los datos necesarios para autenticación
 */
function inicializarAutenticacion() {
  const STORAGE_KEYS = {
    USUARIOS: "usuarios",
    USUARIO_ACTUAL: "usuarioActual",
    CONTADORES: "contadores"
  };

  // Si no existen usuarios
  if (!localStorage.getItem(STORAGE_KEYS.USUARIOS)) {
    localStorage.setItem(STORAGE_KEYS.USUARIOS, JSON.stringify([]));
  }

  // Si no existe usuario actual
  if (!localStorage.getItem(STORAGE_KEYS.USUARIO_ACTUAL)) {
    localStorage.setItem(STORAGE_KEYS.USUARIO_ACTUAL, JSON.stringify(null));
  }

  // Inicializar contadores
  if (!localStorage.getItem(STORAGE_KEYS.CONTADORES)) {
    const contadores = {
      proximoUsuarioId: 1
    };
    localStorage.setItem(STORAGE_KEYS.CONTADORES, JSON.stringify(contadores));
  }
}

// ============================================
// 2. OBTENER Y GUARDAR DATOS
// ============================================

/**
 * Obtiene todos los usuarios registrados
 * @returns {Array} Array de usuarios
 */
function obtenerUsuarios() {
  const datos = localStorage.getItem("usuarios");
  return datos ? JSON.parse(datos) : [];
}

/**
 * Guarda usuarios en localStorage
 * @param {Array} usuarios - Array de usuarios
 */
function guardarUsuarios(usuarios) {
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

/**
 * Obtiene el usuario actualmente logueado
 * @returns {Object|null} Usuario actual o null si no hay sesión
 */
function obtenerUsuarioActual() {
  const datos = localStorage.getItem("usuarioActual");
  return datos ? JSON.parse(datos) : null;
}

/**
 * Guarda el usuario actualmente logueado
 * @param {Object|null} usuario - Usuario a guardar o null para logout
 */
function guardarUsuarioActual(usuario) {
  localStorage.setItem("usuarioActual", JSON.stringify(usuario));
}

/**
 * Genera un nuevo ID de usuario
 * @returns {string} ID único
 */
function generarIdUsuario() {
  const contadores = JSON.parse(localStorage.getItem("contadores"));
  const nuevoId = contadores.proximoUsuarioId;
  contadores.proximoUsuarioId++;
  localStorage.setItem("contadores", JSON.stringify(contadores));
  return `usr_${String(nuevoId).padStart(3, '0')}`;
}

// ============================================
// 3. REGISTRO DE USUARIOS
// ============================================

/**
 * Registra un nuevo usuario
 * @param {string} nombre - Nombre completo
 * @param {string} correo - Email
 * @param {string} contraseña - Contraseña (será hasheada)
 * @param {string} rol - Rol del usuario (cliente por defecto)
 * @returns {Object} Objeto con resultado {success: true/false, mensaje: string, usuario: Object}
 */
function registrarUsuario(nombre, correo, contraseña, rol = "cliente") {
  // Validar campos
  if (!nombre || !nombre.trim()) {
    return {
      success: false,
      mensaje: "El nombre es obligatorio"
    };
  }

  if (!correo || !correo.trim()) {
    return {
      success: false,
      mensaje: "El correo es obligatorio"
    };
  }

  if (!validarEmail(correo)) {
    return {
      success: false,
      mensaje: "El correo no tiene un formato válido"
    };
  }

  if (!contraseña || contraseña.length < 6) {
    return {
      success: false,
      mensaje: "La contraseña debe tener mínimo 6 caracteres"
    };
  }

  // Validar que el correo no exista
  const usuarios = obtenerUsuarios();
  if (usuarios.find(u => u.correo === correo)) {
    return {
      success: false,
      mensaje: "Este correo ya está registrado"
    };
  }

  // Crear nuevo usuario
  const nuevoUsuario = {
    id: generarIdUsuario(),
    nombre: nombre.trim(),
    correo: correo.trim().toLowerCase(),
    contraseña: hashPassword(contraseña), // Hash simple (educativo)
    rol: rol,
    fechaRegistro: new Date().toISOString(),
    activo: true
  };

  // Guardar
  usuarios.push(nuevoUsuario);
  guardarUsuarios(usuarios);

  // Retornar sin contraseña
  return {
    success: true,
    mensaje: "Usuario registrado exitosamente",
    usuario: {
      id: nuevoUsuario.id,
      nombre: nuevoUsuario.nombre,
      correo: nuevoUsuario.correo,
      rol: nuevoUsuario.rol
    }
  };
}

// ============================================
// 4. INICIAR SESIÓN
// ============================================

/**
 * Inicia sesión de un usuario
 * @param {string} correo - Email del usuario
 * @param {string} contraseña - Contraseña
 * @returns {Object} Objeto con resultado {success: true/false, mensaje: string, usuario: Object}
 */
function iniciarSesion(correo, contraseña) {
  // Validar campos
  if (!correo || !correo.trim()) {
    return {
      success: false,
      mensaje: "El correo es obligatorio"
    };
  }

  if (!contraseña) {
    return {
      success: false,
      mensaje: "La contraseña es obligatoria"
    };
  }

  // Buscar usuario
  const usuarios = obtenerUsuarios();
  const usuario = usuarios.find(u => u.correo === correo.toLowerCase());

  if (!usuario) {
    return {
      success: false,
      mensaje: "Usuario o contraseña incorrectos"
    };
  }

  // Validar contraseña
  if (!verificarPassword(contraseña, usuario.contraseña)) {
    return {
      success: false,
      mensaje: "Usuario o contraseña incorrectos"
    };
  }

  // Validar que esté activo
  if (!usuario.activo) {
    return {
      success: false,
      mensaje: "Esta cuenta ha sido desactivada"
    };
  }

  // Crear sesión (sin guardar contraseña)
  const sesion = {
    id: usuario.id,
    nombre: usuario.nombre,
    correo: usuario.correo,
    rol: usuario.rol,
    fechaLogin: new Date().toISOString()
  };

  guardarUsuarioActual(sesion);

  return {
    success: true,
    mensaje: "Sesión iniciada correctamente",
    usuario: sesion
  };
}

// ============================================
// 5. CERRAR SESIÓN (LOGOUT)
// ============================================

/**
 * Cierra la sesión del usuario actual
 * @returns {boolean} true si la sesión fue cerrada
 */
function cerrarSesion() {
  guardarUsuarioActual(null);
  return true;
}

// ============================================
// 6. VERIFICAR SESIÓN
// ============================================

/**
 * Verifica si existe una sesión activa
 * @returns {boolean} true si hay usuario logueado
 */
function estaSesionActiva() {
  return obtenerUsuarioActual() !== null;
}

/**
 * Redirige a login si no hay sesión activa
 * @param {string} rutaLogin - Ruta del archivo login (default: 'login.html')
 */
function requerirSesion(rutaLogin = 'login.html') {
  if (!estaSesionActiva()) {
    window.location.href = rutaLogin;
  }
}

// ============================================
// 7. FUNCIONES UTILITARIAS
// ============================================

/**
 * Hash simple de contraseña (EDUCATIVO - NO usar en producción)
 * En proyectos reales usar bcrypt en el backend
 * @param {string} contraseña - Contraseña a hashear
 * @returns {string} Contraseña hasheada
 */
function hashPassword(contraseña) {
  // Simple hash usando base64 + prefijo
  // ADVERTENCIA: Esto es SOLO para educación
  let hash = btoa(contraseña); // Base64
  return "hash_" + hash;
}

/**
 * Verifica una contraseña contra su hash
 * @param {string} contraseña - Contraseña sin hashear
 * @param {string} hash - Hash almacenado
 * @returns {boolean} true si coinciden
 */
function verificarPassword(contraseña, hash) {
  const contraseniaHasheada = hashPassword(contraseña);
  return contraseniaHasheada === hash;
}

/**
 * Valida formato de email
 * @param {string} email - Email a validar
 * @returns {boolean} true si es válido
 */
function validarEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

/**
 * Valida que una contraseña sea segura
 * @param {string} contraseña - Contraseña a validar
 * @returns {Object} {esSegura: boolean, mensajes: Array}
 */
function evaluarSeguridad(contraseña) {
  const resultado = {
    esSegura: true,
    fortaleza: "débil",
    mensajes: []
  };

  if (contraseña.length < 6) {
    resultado.mensajes.push("Mínimo 6 caracteres");
    resultado.esSegura = false;
  } else if (contraseña.length < 8) {
    resultado.fortaleza = "media";
  } else {
    resultado.fortaleza = "fuerte";
  }

  if (!/[A-Z]/.test(contraseña)) {
    resultado.mensajes.push("Incluir mayúsculas");
  }

  if (!/[0-9]/.test(contraseña)) {
    resultado.mensajes.push("Incluir números");
  }

  if (!/[!@#$%^&*]/.test(contraseña)) {
    resultado.fortaleza = "media";
  }

  return resultado;
}

// ============================================
// 8. EXPORTAR (Para módulos)
// ============================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    inicializarAutenticacion,
    obtenerUsuarios,
    guardarUsuarios,
    obtenerUsuarioActual,
    guardarUsuarioActual,
    generarIdUsuario,
    registrarUsuario,
    iniciarSesion,
    cerrarSesion,
    estaSesionActiva,
    requerirSesion,
    hashPassword,
    verificarPassword,
    validarEmail,
    evaluarSeguridad
  };
}
