// API
const URL_API = 'http://localhost:3000'
const ENDPOINT_METAS = '/metas'

// Filtros
const FILTROS = {
    TODAS: '',
    PENDIENTES: 'false',
    COMPLETADAS: 'true'
}

// Mensajes
const MENSAJES = {
    TITULO_VACIO: 'El título no puede estar vacío',
    ERROR_CREAR: 'Error al crear',
    ERROR_CARGAR: 'Error al cargar tareas',
    ERROR_ACTUALIZAR: 'Error al actualizar',
    ERROR_ELIMINAR: 'Error al eliminar',
    SIN_TAREAS: 'No hay tareas'
}

export const constantes = {
    URL_API,
    ENDPOINT_METAS,
    FILTROS,
    MENSAJES
}
