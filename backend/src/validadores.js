const { ERRORES } = require('./constantes')

/**
 * Valida que el título no esté vacío
 * @param {string} title - Título a validar
 * @returns {object} { válido: boolean, error: string|null }
 */
function validarTitulo(title) {
    if (!title || !String(title).trim()) {
        return { válido: false, error: ERRORES.TITULO_VACIO }
    }
    return { válido: true, error: null }
}

/**
 * Valida que el título no esté vacío en updates
 * @param {string} title - Título a validar
 * @returns {object} { válido: boolean, error: string|null }
 */
function validarTituloUpdate(title) {
    if (typeof title === 'undefined') return { válido: true, error: null }
    if (!String(title).trim()) {
        return { válido: false, error: ERRORES.TITULO_NO_VACÍO_EN_UPDATE }
    }
    return { válido: true, error: null }
}

module.exports = {
    validarTitulo,
    validarTituloUpdate
}
