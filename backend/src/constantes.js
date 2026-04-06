// Configuración del servidor
const PUERTO = process.env.PORT || 3000
const NOMBRE_TABLA = 'goals'

// Mensajes de error
const ERRORES = {
    TITULO_VACIO: 'El campo title es obligatorio',
    TITULO_NO_VACÍO_EN_UPDATE: 'El campo title no puede estar vacío',
    META_NO_ENCONTRADA: 'Meta no encontrada'
}

// Constantes de BD
const COLUMNAS_META = ['id', 'title', 'done']

module.exports = {
    PUERTO,
    NOMBRE_TABLA,
    ERRORES,
    COLUMNAS_META
}
