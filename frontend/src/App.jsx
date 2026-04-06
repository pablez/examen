import React, { useEffect, useState } from 'react'
import { constantes } from './constantes'

export default function App() {
    const [metas, setMetas] = useState([])
    const [titulo, setTitulo] = useState('')
    const [error, setError] = useState('')
    const [soloPendientes, setSoloPendientes] = useState(false)
    const [cargando, setCargando] = useState(false)

    const obtenerMetas = async () => {
        try {
            setCargando(true)
            const q = soloPendientes ? `?hecho=${constantes.FILTROS.PENDIENTES}` : ''
            const res = await fetch(`${constantes.URL_API}${constantes.ENDPOINT_METAS}${q}`)
            if (!res.ok) throw new Error(constantes.MENSAJES.ERROR_CARGAR)
            const data = await res.json()
            setMetas(data)
            setError('')
        } catch (err) {
            setError(err.message || constantes.MENSAJES.ERROR_CARGAR)
        } finally {
            setCargando(false)
        }
    }

    useEffect(() => { obtenerMetas() }, [soloPendientes])

    const crearMeta = async (e) => {
        e.preventDefault()
        setError('')
        if (!titulo.trim()) {
            setError(constantes.MENSAJES.TITULO_VACIO)
            return
        }
        try {
            setCargando(true)
            const res = await fetch(`${constantes.URL_API}${constantes.ENDPOINT_METAS}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title: titulo.trim() })
            })
            if (!res.ok) throw new Error(constantes.MENSAJES.ERROR_CREAR)
            setTitulo('')
            await obtenerMetas()
        } catch (err) {
            setError(err.message || constantes.MENSAJES.ERROR_CREAR)
        } finally {
            setCargando(false)
        }
    }

    const alternarHecho = async (id, hecho) => {
        try {
            setCargando(true)
            const res = await fetch(`${constantes.URL_API}${constantes.ENDPOINT_METAS}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ hecho: !hecho })
            })
            if (!res.ok) throw new Error(constantes.MENSAJES.ERROR_ACTUALIZAR)
            await obtenerMetas()
        } catch (err) {
            setError(err.message || constantes.MENSAJES.ERROR_ACTUALIZAR)
        } finally {
            setCargando(false)
        }
    }

    const eliminarMeta = async (id) => {
        try {
            setCargando(true)
            const res = await fetch(`${constantes.URL_API}${constantes.ENDPOINT_METAS}/${id}`, {
                method: 'DELETE'
            })
            if (!res.ok) throw new Error(constantes.MENSAJES.ERROR_ELIMINAR)
            await obtenerMetas()
        } catch (err) {
            setError(err.message || constantes.MENSAJES.ERROR_ELIMINAR)
        } finally {
            setCargando(false)
        }
    }

    return (
        <div style={{ maxWidth: 640, margin: '24px auto', fontFamily: 'Arial, sans-serif' }}>
            <h1>Metas / Tareas</h1>

            <form onSubmit={crearMeta} style={{ marginBottom: 12 }}>
                <input value={titulo} onChange={e => setTitulo(e.target.value)} placeholder="Título de la tarea" style={{ padding: 8, width: '70%' }} />
                <button style={{ marginLeft: 8, padding: '8px 12px' }} disabled={cargando}>
                    {cargando ? 'Cargando...' : 'Agregar'}
                </button>
            </form>
            {error && <div style={{ color: 'red', marginBottom: 12 }}>{error}</div>}

            <label style={{ display: 'block', marginBottom: 12 }}>
                <input type="checkbox" checked={soloPendientes} onChange={e => setSoloPendientes(e.target.checked)} disabled={cargando} /> Mostrar sólo pendientes
            </label>

            <ul style={{ padding: 0, listStyle: 'none' }}>
                {metas.length === 0 && <li>{constantes.MENSAJES.SIN_TAREAS}</li>}
                {metas.map(meta => (
                    <li key={meta.id} style={{ padding: 8, borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: cargando ? 0.6 : 1 }}>
                        <div>
                            <input type="checkbox" checked={meta.hecho} onChange={() => alternarHecho(meta.id, meta.hecho)} disabled={cargando} />
                            <span style={{ marginLeft: 8, textDecoration: meta.hecho ? 'line-through' : 'none' }}>{meta.title}</span>
                        </div>
                        <div>
                            <button onClick={() => eliminarMeta(meta.id)} style={{ marginLeft: 8 }} disabled={cargando}>Eliminar</button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}
