// Ruta de desarrollo
const INDEX_ROUTE = "http://localhost:10001";

// Ruta de produccion
// const INDEX_ROUTE = "https://rinolabs.onrender.com"

const ROUTES = {
  // ================================================ -> RUTAS DE AUTENTICACION
  // -> LOGIN
  LOGIN: `${INDEX_ROUTE}/login`,

  // -> REGISTRO
  REGISTER: `${INDEX_ROUTE}/register`,

  // -> VERIFICA LA AUTENTICACION
  AUTHENTICATED: `${INDEX_ROUTE}/authenticated`,

  // -> LOGOUT
  LOGOUT: `${INDEX_ROUTE}/logout`,

  // ================================================ -> RUTAS DE PERFIL
  // -> CAMBIAR FOTO
  UPDATE_IMAGE: `${INDEX_ROUTE}/updateImage`,

  // -> ACTUALIZAR DATOS PERSONALES DE USUARIO
  UPDATE_USER: `${INDEX_ROUTE}/updatePersonalData`,

  // -> CAMBIO DE CONTRASENA
  CHANGE_PASSWORD: `${INDEX_ROUTE}/updatePassword`,

  // ================================================ -> RUTAS DE DETALLE

  // -> OBTENER SANCIONES
  GET_SANCTIONS: `${INDEX_ROUTE}/user/detail/getSanctions`,

  // -> OBTIENE PRESTAMOS PENDIENTES
  GET_CURRENT_LOAN: `${INDEX_ROUTE}/user/detail/currentLoans`,

  // -> OBTIENE HISTORIAL DE PRESTAMOS
  GET_LOAN_HYSTORY: `${INDEX_ROUTE}/user/detail`,

  // -> OBTIENE EL DETALLE DE PRESTAMOS
  GET_LOAN_DETAIL: `${INDEX_ROUTE}/user/detail/loanDetail`,

  // -> OBTIENE EL HORARIO DE ASIGNACION
  GET_SCHEDULE: `${INDEX_ROUTE}/user/detail/getAssigns`,

  // -> REGISTRAR PRACTICA NUEVA
  REGISTER_PRACTICE: `${INDEX_ROUTE}/user/detail/registerPractice`,

  // ================================================ -> RUTAS DE PRESTAMOS

  // -> OBTIENE EL INVENTARIO COMPLETO
  INVENTORY: `${INDEX_ROUTE}/material/`,

  // -> OBTIENE LOS REACTIVOS
  REACTIVES: `${INDEX_ROUTE}/material/reactives`,

  // -> OBTIENE CRISTALERIA
  GLASSWARE: `${INDEX_ROUTE}/material/glassware`,

  // -> OBTIENE HERRAMIENTAS
  TOOLS: `${INDEX_ROUTE}/material/tools`,

  // -> INSERTA UNA SOLICITUD DE PRESTAMO
  REGISTER_LOAN: `${INDEX_ROUTE}/material/registerLoan`,
};

export default ROUTES;
