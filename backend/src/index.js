const express = require('express');
const path = require('path');
const cors = require('cors');
const bd = require('./db');
const { PUERTO, ERRORES } = require('./constantes');
const { validarTitulo, validarTituloUpdate } = require('./validadores');

const app = express();
const PORT = PUERTO;

app.use(cors());
app.use(express.json());

// Listar metas, admite query ?hecho=false para pendientes
app.get('/metas', (req, res) => {
    const { hecho } = req.query;
    let filas;
    if (hecho === 'false') {
        filas = bd.prepare('SELECT * FROM goals WHERE done = 0 ORDER BY id DESC').all();
    } else if (hecho === 'true') {
        filas = bd.prepare('SELECT * FROM goals WHERE done = 1 ORDER BY id DESC').all();
    } else {
        filas = bd.prepare('SELECT * FROM goals ORDER BY id DESC').all();
    }
    res.json(filas.map(fila => ({ id: fila.id, title: fila.title, hecho: Boolean(fila.done) })));
});

// Crear nueva meta (validación: title no vacío)
app.post('/metas', (req, res) => {
    const { title } = req.body || {};
    const validación = validarTitulo(title);
    if (!validación.válido) {
        return res.status(400).json({ error: validación.error });
    }
    const stmt = bd.prepare('INSERT INTO goals (title, done) VALUES (?, 0)');
    const info = stmt.run(title.trim());
    const fila = bd.prepare('SELECT * FROM goals WHERE id = ?').get(info.lastInsertRowid);
    res.status(201).json({ id: fila.id, title: fila.title, hecho: Boolean(fila.done) });
});

// Actualizar meta (p. ej. marcar done)
app.put('/metas/:id', (req, res) => {
    const id = Number(req.params.id);
    const { title, hecho } = req.body || {};
    const existente = bd.prepare('SELECT * FROM goals WHERE id = ?').get(id);
    if (!existente) return res.status(404).json({ error: ERRORES.META_NO_ENCONTRADA });

    const validaciónTitle = validarTituloUpdate(title);
    if (!validaciónTitle.válido) return res.status(400).json({ error: validaciónTitle.error });

    const cambios = [];
    const params = [];
    if (typeof title !== 'undefined') {
        cambios.push('title = ?');
        params.push(title.trim());
    }
    if (typeof hecho !== 'undefined') {
        cambios.push('done = ?');
        params.push(hecho ? 1 : 0);
    }
    if (cambios.length === 0) return res.json({ id: existente.id, title: existente.title, hecho: Boolean(existente.done) });

    params.push(id);
    const sql = `UPDATE goals SET ${cambios.join(', ')} WHERE id = ?`;
    bd.prepare(sql).run(...params);
    const fila = bd.prepare('SELECT * FROM goals WHERE id = ?').get(id);
    res.json({ id: fila.id, title: fila.title, hecho: Boolean(fila.done) });
});

// Eliminar meta
app.delete('/metas/:id', (req, res) => {
    const id = Number(req.params.id);
    const info = bd.prepare('DELETE FROM goals WHERE id = ?').run(id);
    if (info.changes === 0) return res.status(404).json({ error: ERRORES.META_NO_ENCONTRADA });
    res.status(204).end();
});

app.get('/', (req, res) => {
    res.json({ status: 'ok' });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
