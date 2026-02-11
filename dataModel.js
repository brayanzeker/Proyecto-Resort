/**
 * MODELO DE DATOS - SISTEMA DE RESERVAS DE HOTEL
 * Este archivo define la estructura de datos del sistema
 * Almacenamiento: localStorage (sin backend)
 */

// ============================================
// 1. ESTRUCTURA DE USUARIOS
// ============================================
/**
 * Objeto Usuario:
 * {
 *   id: string (UUID o número único),
 *   nombre: string (nombre completo del usuario),
 *   correo: string (correo electrónico único),
 *   contraseña: string (contraseña hasheada - en producción usar bcrypt),
 *   rol: string (enum: 'cliente' | 'admin'),
 *   fechaRegistro: string (ISO 8601 formato: '2026-02-10T15:30:00Z'),
 *   activo: boolean (si la cuenta está activa)
 * }
 */

const usuarioEjemplo = {
  id: "usr_001",
  nombre: "Juan García",
  correo: "juan@email.com",
  contraseña: "hashedPassword123", // En producción, nunca guardar en texto plano
  rol: "cliente",
  fechaRegistro: "2026-02-10T10:00:00Z",
  activo: true
};

// ============================================
// 2. ESTRUCTURA DE RESERVAS
// ============================================
/**
 * Objeto Reserva:
 * {
 *   id: string (UUID o número único),
 *   usuarioId: string (referencia al usuario que hizo la reserva),
 *   tipoHabitacion: string (enum: 'simple' | 'doble' | 'suite' | 'deluxe'),
 *   fechaEntrada: string (ISO 8601: '2026-03-15'),
 *   fechaSalida: string (ISO 8601: '2026-03-18'),
 *   precio: number (precio total en moneda local),
 *   estado: string (enum: 'pendiente' | 'confirmada' | 'cancelada'),
 *   fechaReserva: string (cuándo se hizo la reserva),
 *   notas: string (comentarios especiales, opcional)
 * }
 */

const reservaEjemplo = {
  id: "res_001",
  usuarioId: "usr_001",
  tipoHabitacion: "doble",
  fechaEntrada: "2026-03-15",
  fechaSalida: "2026-03-18",
  precio: 450.00,
  estado: "confirmada",
  fechaReserva: "2026-02-10T10:30:00Z",
  notas: "Requiere colchón extra"
};

// ============================================
// 3. ENUMERACIONES (CONSTANTES)
// ============================================

const TIPOS_HABITACION = {
  SIMPLE: "simple",
  DOBLE: "doble",
  SUITE: "suite",
  DELUXE: "deluxe"
};

const ROLES_USUARIO = {
  CLIENTE: "cliente",
  ADMIN: "admin"
};

const ESTADOS_RESERVA = {
  PENDIENTE: "pendiente",    // Reserva creada, pendiente de confirmación
  CONFIRMADA: "confirmada",  // Reserva confirmada y pagada
  CANCELADA: "cancelada"     // Reserva cancelada
};

// ============================================
// 4. CLAVES DE LOCALSTORAGE
// ============================================
/**
 * Estructura de almacenamiento en localStorage:
 * 
 * Clave: "usuarios"
 * Valor: Array JSON de objetos Usuario
 * 
 * Clave: "reservas"
 * Valor: Array JSON de objetos Reserva
 * 
 * Clave: "usuarioActual"
 * Valor: JSON del usuario actualmente logueado (o null si no hay sesión)
 * 
 * Clave: "contadores"
 * Valor: JSON con contadores para generar IDs
 * {
 *   proximoUsuarioId: number,
 *   proximoReservaId: number
 * }
 */

const STORAGE_KEYS = {
  USUARIOS: "usuarios",
  RESERVAS: "reservas",
  USUARIO_ACTUAL: "usuarioActual",
  CONTADORES: "contadores"
};

// ============================================
// 5. FUNCIONES DE UTILIDAD
// ============================================

/**
 * Inicializa localStorage con datos por defecto
 */
function inicializarLocalStorage() {
  // Si no existen usuarios, crear array vacío
  if (!localStorage.getItem(STORAGE_KEYS.USUARIOS)) {
    localStorage.setItem(STORAGE_KEYS.USUARIOS, JSON.stringify([]));
  }

  // Si no existen reservas, crear array vacío
  if (!localStorage.getItem(STORAGE_KEYS.RESERVAS)) {
    localStorage.setItem(STORAGE_KEYS.RESERVAS, JSON.stringify([]));
  }

  // Si no existe usuario actual, dejar como null
  if (!localStorage.getItem(STORAGE_KEYS.USUARIO_ACTUAL)) {
    localStorage.setItem(STORAGE_KEYS.USUARIO_ACTUAL, JSON.stringify(null));
  }

  // Inicializar contadores
  if (!localStorage.getItem(STORAGE_KEYS.CONTADORES)) {
    const contadores = {
      proximoUsuarioId: 1,
      proximoReservaId: 1
    };
    localStorage.setItem(STORAGE_KEYS.CONTADORES, JSON.stringify(contadores));
  }
}

/**
 * Obtiene todos los usuarios
 * @returns {Array} Array de usuarios
 */
function obtenerUsuarios() {
  const datos = localStorage.getItem(STORAGE_KEYS.USUARIOS);
  return datos ? JSON.parse(datos) : [];
}

/**
 * Obtiene todas las reservas
 * @returns {Array} Array de reservas
 */
function obtenerReservas() {
  const datos = localStorage.getItem(STORAGE_KEYS.RESERVAS);
  return datos ? JSON.parse(datos) : [];
}

/**
 * Guarda usuarios en localStorage
 * @param {Array} usuarios - Array de usuarios
 */
function guardarUsuarios(usuarios) {
  localStorage.setItem(STORAGE_KEYS.USUARIOS, JSON.stringify(usuarios));
}

/**
 * Guarda reservas en localStorage
 * @param {Array} reservas - Array de reservas
 */
function guardarReservas(reservas) {
  localStorage.setItem(STORAGE_KEYS.RESERVAS, JSON.stringify(reservas));
}

/**
 * Genera un nuevo ID para usuario
 * @returns {string} ID único para usuario
 */
function generarIdUsuario() {
  const contadores = JSON.parse(localStorage.getItem(STORAGE_KEYS.CONTADORES));
  const nuevoId = contadores.proximoUsuarioId;
  contadores.proximoUsuarioId++;
  localStorage.setItem(STORAGE_KEYS.CONTADORES, JSON.stringify(contadores));
  return `usr_${String(nuevoId).padStart(3, '0')}`;
}

/**
 * Genera un nuevo ID para reserva
 * @returns {string} ID único para reserva
 */
function generarIdReserva() {
  const contadores = JSON.parse(localStorage.getItem(STORAGE_KEYS.CONTADORES));
  const nuevoId = contadores.proximoReservaId;
  contadores.proximoReservaId++;
  localStorage.setItem(STORAGE_KEYS.CONTADORES, JSON.stringify(contadores));
  return `res_${String(nuevoId).padStart(3, '0')}`;
}

// ============================================
// 6. CREAR UN USUARIO NUEVO
// ============================================
/**
 * Crea un nuevo usuario y lo guarda en localStorage
 * @param {string} nombre 
 * @param {string} correo 
 * @param {string} contraseña 
 * @param {string} rol 
 * @returns {Object} Usuario creado
 */
function crearUsuario(nombre, correo, contraseña, rol = ROLES_USUARIO.CLIENTE) {
  const nuevoUsuario = {
    id: generarIdUsuario(),
    nombre: nombre,
    correo: correo,
    contraseña: contraseña, // En producción, hashear con bcrypt
    rol: rol,
    fechaRegistro: new Date().toISOString(),
    activo: true
  };

  const usuarios = obtenerUsuarios();
  usuarios.push(nuevoUsuario);
  guardarUsuarios(usuarios);

  return nuevoUsuario;
}

// ============================================
// 7. CREAR UNA RESERVA NUEVA
// ============================================
/**
 * Crea una nueva reserva y la guarda en localStorage
 * @param {string} usuarioId 
 * @param {string} tipoHabitacion 
 * @param {string} fechaEntrada 
 * @param {string} fechaSalida 
 * @param {number} precio 
 * @param {string} notas 
 * @returns {Object} Reserva creada
 */
function crearReserva(usuarioId, tipoHabitacion, fechaEntrada, fechaSalida, precio, notas = "") {
  const nuevaReserva = {
    id: generarIdReserva(),
    usuarioId: usuarioId,
    tipoHabitacion: tipoHabitacion,
    fechaEntrada: fechaEntrada,
    fechaSalida: fechaSalida,
    precio: precio,
    estado: ESTADOS_RESERVA.PENDIENTE,
    fechaReserva: new Date().toISOString(),
    notas: notas
  };

  const reservas = obtenerReservas();
  reservas.push(nuevaReserva);
  guardarReservas(reservas);

  return nuevaReserva;
}

// ============================================
// 8. EXPORTAR (para usar en otros archivos)
// ============================================
// Si es un módulo ES6, descomenta:
// export { inicializarLocalStorage, obtenerUsuarios, obtenerReservas, crearUsuario, crearReserva, ESTADOS_RESERVA, ROLES_USUARIO, TIPOS_HABITACION, STORAGE_KEYS };

// Para uso en navegador sin módulos:
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    inicializarLocalStorage,
    obtenerUsuarios,
    obtenerReservas,
    guardarUsuarios,
    guardarReservas,
    generarIdUsuario,
    generarIdReserva,
    crearUsuario,
    crearReserva,
    ESTADOS_RESERVA,
    ROLES_USUARIO,
    TIPOS_HABITACION,
    STORAGE_KEYS
  };
}
