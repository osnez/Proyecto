// Ruta de desarrollo
const INDEX_ROUTE = 'http://localhost:10001'

// Ruta de produccion
// const INDEX_ROUTE = 'https://rinolabs.onrender.com'

const ROUTES = {
  // ===================================== -> RUTAS DE AUTENTICACION
  // -> LOGIN
  LOGIN: `${INDEX_ROUTE}/admin/login`,

  // -> REGISTRO
  REGISTER: `${INDEX_ROUTE}/admin/register`,

  // -> VERIFICAR USUARIO AUTENTICADO
  AUTHENTICATED: `${INDEX_ROUTE}/admin/authenticated`,

  // -> ACTUALIZA DATOS PERSONALES
  UPDATE_PERSONAL_DATA: `${INDEX_ROUTE}/admin/updatePersonalData`,

  // -> CAMBIA LA CONTRASENA
  UPDATE_PASSWORD: `${INDEX_ROUTE}/admin/updatePassword`,

  // -> LOGOUT
  LOGOUT: `${INDEX_ROUTE}/admin/logout`,

  // ===================================== -> RUTAS DE ASIGNACIONES
  // -> OBTENER LABORATORIOS
  GET_LABS: `${INDEX_ROUTE}/admin/labs`,

  // -> OBTENER PROFESORES
  GET_TEACHERS: `${INDEX_ROUTE}/admin/users`,

  // -> OBTENER ASIGNACIONES DE LABORATORIO
  GET_ASSIGNS: `${INDEX_ROUTE}/admin/assigns`,

  // -> CONFIRMAR ASIGNACIONES DE LABORATORIO
  CONFIRM_ASSIGNS: `${INDEX_ROUTE}/admin/assigns/confirmAssignament`,

  // -> ELIMINAR ASIGNACION
  DELETE_ASSIGN: `${INDEX_ROUTE}/admin/assigns/deleteAssignament`,

  // ===================================== -> RUTAS DE GENERACION DE DOCS
  // OBTENER BITACORA DE USO
  DOCUMENT_USE_LOG: `${INDEX_ROUTE}/admin/documents/useLog`,

  // OBTENER HISTORIAL DE PRESTAMOS
  DOCUMENT_LOAN_HISTORY: `${INDEX_ROUTE}/admin/documents/loanHistory`,

  // OBTENER HISTORIIAL DE SANCIONES
  DOCUMENT_SANCTION_HISTORY: `${INDEX_ROUTE}/admin/documents/sanctionHistory`,

  // ===================================== -> RUTAS DE INVENTARIO
  // ------> MUEBLES

  // obtener
  GET_FURNITURE: `${INDEX_ROUTE}/material/furniture`,

  // registrar
  REGISTER_FURNITURE: `${INDEX_ROUTE}/admin/inventory/furniture/registerFurniture`,

  // actualizar
  UPDATE_FURNITURE: `${INDEX_ROUTE}/admin/inventory/furniture/updateFurniture`,

  // eliminar
  DELETE_FURNITURE: `${INDEX_ROUTE}/admin/inventory/furniture/deleteFurniture`,

  // -----> CRISTALERIA

  // obtener
  GET_GLASSWARE: `${INDEX_ROUTE}/material/glassware`,

  // registrar
  REGISTER_GLASSWARE: `${INDEX_ROUTE}/admin/inventory/glassware/registerGlassware`,

  //  actualizar
  UPDATE_GLASSWARE: `${INDEX_ROUTE}/admin/inventory/glassware/updateGlassware`,

  // eliminar
  DELETE_GLASSWARE: `${INDEX_ROUTE}/admin/inventory/furniture/deleteFurniture`,

  // -----> MAQUINARIA

  // obtener
  GET_MACHINERY: `${INDEX_ROUTE}/material/machinery`,

  // registrar
  REGISTER_MACHINERY: `${INDEX_ROUTE}/admin/inventory/machinery/registerMachinery`,

  //  actualizar
  UPDATE_MACHINERY: `${INDEX_ROUTE}/admin/inventory/machinery/updateMachinery`,

  // eliminar
  DELETE_MACHINERY: `${INDEX_ROUTE}/admin/inventory/machinery/deleteMachinery`,

  // -----> REACTIVOS

  // obtener
  GET_REACTIVE: `${INDEX_ROUTE}/material/reactives`,

  // registrar
  REGISTER_REACTIVE: `${INDEX_ROUTE}/admin/inventory/reactives/registerReactive`,

  //  actualizar
  UPDATE_REACTIVE: `${INDEX_ROUTE}/admin/inventory/reactives/updateReactive`,

  // eliminar
  DELETE_REACTIVE: `${INDEX_ROUTE}/admin/inventory/reactives/deleteReactive`,

  // -----> HERRAMIENTAS

  // obtener
  GET_TOOL: `${INDEX_ROUTE}/material/tools`,

  // registrar
  REGISTER_TOOL: `${INDEX_ROUTE}/admin/inventory/tools/registerTool`,

  //  actualizar
  UPDATE_TOOL: `${INDEX_ROUTE}/admin/inventory/tools/updateTool`,

  // eliminar
  DELETE_TOOL: `${INDEX_ROUTE}/admin/inventory/tools/deleteTool`,

  // ===================================== -> RUTAS DE PRESTAMOS

  // -> OBTENER PRESTAMOS
  GET_LOAN: `${INDEX_ROUTE}/admin/inventory/loans`,

  // -> OBTENER EL DETALLE DE PRESTAMO
  GET_LOAN_DETAIL: `${INDEX_ROUTE}/admin/inventory/loanDetail`,

  // -> APROBAR PRESTAMO
  APPROVE_LOAN: `${INDEX_ROUTE}/admin/inventory/approveLoan`,

  // -> CANCELAR PRESTAMO
  CANCEL_LOAN: `${INDEX_ROUTE}/admin/inventory/cancelLoan`,

  // -> REGRESAR ARTICULO
  RETURN_LOAN: `${INDEX_ROUTE}/admin/inventory/returnLoan`,

  // -> OBTENER SANCIONES
  GET_SANCTION: `${INDEX_ROUTE}/admin/inventory/sanctions`,

  // -> REGISTRAR UNA SANCION
  REGISTER_SANCTION: `${INDEX_ROUTE}/admin/inventory/registerSanction`,

  // -> QUITAR UNA SANCION
  DELETE_SANCTION: `${INDEX_ROUTE}/admin/inventory/deleteSanction`,

  // ===================================== -> RUTAS DE DASHBOARD
  // -> OBTENER DATOS PARA GRAFICAS
  GET_BAR_CHART: `${INDEX_ROUTE}/admin/inventory`,

  // -> OBTENER MATERIALES MAS SOLICITADOS
  MOST_REQUESTED: `${INDEX_ROUTE}/admin/inventory/mostRequested`,

  // -> OBTENER TOTAL DE MUEBLES
  COUNT_FURNITURE: `${INDEX_ROUTE}/admin/inventory/totalFurniture`,

  // -> OBTENER TOTAL DE CRISTALERIA
  COUNT_GLASSWARE: `${INDEX_ROUTE}/admin/inventory/totalGlassware`,

  // -> OBTENER TOTAL DE MAQUINARIA
  COUNT_MACHINERY: `${INDEX_ROUTE}/admin/inventory/totalMachinery`,

  // -> OBTENER TOTAL DE REACTIVOS
  COUNT_REACTIVES: `${INDEX_ROUTE}/admin/inventory/totalReactives`,

  // -> OBTENER TOTAL DE HERRAMIENTAS
  COUNT_TOOLS: `${INDEX_ROUTE}/admin/inventory/totalTools`,

  // -> OBTENER TOTAL DE SANCIONES
  COUNT_SANCTIONS: `${INDEX_ROUTE}/admin/inventory/totalSanctions`,

    // ===================================== -> RUTAS DE CONFIGURACION
    GET_LETTERHEAD: `${INDEX_ROUTE}/admin/config/letterheads`,
    UPDATE_TOP_LETTERHEAD: `${INDEX_ROUTE}/admin/config/letterHeadTop`,
    UPDATE_BOTTOM_LETTERHEAD: `${INDEX_ROUTE}/admin/config/letterHeadBottom`,
}

export default ROUTES
