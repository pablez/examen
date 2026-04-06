const bd = require('../src/db');

describe('Reglas de Negocio - Estados de Tareas', () => {
    beforeEach(() => {
        // Limpiar tabla antes de cada test
        bd.prepare('DELETE FROM goals').run();
    });

    test('[Bien] Tarea nueva tiene estado pendiente (hecho=false)', () => {
        const stmt = bd.prepare('INSERT INTO goals (title, done) VALUES (?, 0)');
        stmt.run('Nueva tarea');

        const tarea = bd.prepare('SELECT * FROM goals WHERE title = ?').get('Nueva tarea');
        expect(tarea.done).toBe(0);
    });

    test('[Bien] Marcar tarea como completada actualiza done=1', () => {
        // Crear tarea
        const stmt = bd.prepare('INSERT INTO goals (title, done) VALUES (?, 0)');
        const info = stmt.run('Tarea a completar');

        // Actualizar
        const updateStmt = bd.prepare('UPDATE goals SET done = 1 WHERE id = ?');
        updateStmt.run(info.lastInsertRowid);

        // Verificar
        const tarea = bd.prepare('SELECT * FROM goals WHERE id = ?').get(info.lastInsertRowid);
        expect(tarea.done).toBe(1);
    });

    test('[Bien] Filtrado: tareas pendientes vs completadas', () => {
        // Crear 3 tareas: 2 pendientes, 1 completada
        bd.prepare('INSERT INTO goals (title, done) VALUES (?, 0)').run('Pendiente 1');
        bd.prepare('INSERT INTO goals (title, done) VALUES (?, 0)').run('Pendiente 2');
        bd.prepare('INSERT INTO goals (title, done) VALUES (?, 1)').run('Completada');

        const pendientes = bd.prepare('SELECT * FROM goals WHERE done = 0').all();
        const completadas = bd.prepare('SELECT * FROM goals WHERE done = 1').all();
        const todas = bd.prepare('SELECT * FROM goals').all();

        expect(pendientes.length).toBe(2);
        expect(completadas.length).toBe(1);
        expect(todas.length).toBe(3);
    });
});
