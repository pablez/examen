const { validarTitulo, validarTituloUpdate } = require('../src/validadores');

describe('Validación de Títulos', () => {
    describe('validarTitulo()', () => {
        test('[bien] Acepta título válido', () => {
            const resultado = validarTitulo('Comprar leche');
            expect(resultado.válido).toBe(true);
            expect(resultado.error).toBeNull();
        });

        test('[X] Rechaza título vacío', () => {
            const resultado = validarTitulo('');
            expect(resultado.válido).toBe(false);
            expect(resultado.error).toBe('El campo title es obligatorio');
        });

        test('[X] Rechaza título con solo espacios', () => {
            const resultado = validarTitulo('   ');
            expect(resultado.válido).toBe(false);
        });

        test('[X] Rechaza title null', () => {
            const resultado = validarTitulo(null);
            expect(resultado.válido).toBe(false);
        });

        test('[X] Rechaza title undefined', () => {
            const resultado = validarTitulo(undefined);
            expect(resultado.válido).toBe(false);
        });
    });

    describe('validarTituloUpdate()', () => {
        test('[bien] Acepta undefined (no actualizar)', () => {
            const resultado = validarTituloUpdate(undefined);
            expect(resultado.válido).toBe(true);
            expect(resultado.error).toBeNull();
        });

        test('[bien] Acepta título válido', () => {
            const resultado = validarTituloUpdate('Nuevo título');
            expect(resultado.válido).toBe(true);
        });

        test('[X] Rechaza título vacío', () => {
            const resultado = validarTituloUpdate('');
            expect(resultado.válido).toBe(false);
            expect(resultado.error).toBe('El campo title no puede estar vacío');
        });
    });
});
