# Examen de la materia de ingenieria de software

Proyecto simple de ejemplo: gestor de metas/tareas.

Instrucciones rápidas:

Backend (puerto 3000):

```bash
cd backend
npm install
npm run dev
```

Frontend (Vite, puerto 5173 por defecto):

```bash
cd frontend
npm install
npm run dev
```

La API expone endpoints JSON en `http://localhost:3000/metas`.

---

## 1. Tipo de Arquitectura

El proyecto implementa una **arquitectura cliente-servidor REST con separación clara entre frontend y backend**:

- **Backend**: API REST con patrón MVC simplificado (Express + SQLite)
- **Frontend**: Aplicación React con componentes funcionales (Vite)
- **Comunicación**: HTTP JSON mediante `fetch()`

Esta arquitectura es **monolítica en su forma más simple**, sin microservicios, ideal para proyectos pequeños y demostraciones educativas.

## 2. Módulos y Componentes Identificados

### Backend (`/backend`)

- **`src/index.js`**: Servidor Express principal
  - Define rutas CRUD (`GET`, `POST`, `PUT`, `DELETE`)
  - Configura CORS y middleware JSON
  - Maneja validación básica en endpoints

- **`src/db.js`**: Módulo de persistencia SQLite
  - Inicializa conexión a BD (`better-sqlite3`)
  - Crea tabla `goals` automáticamente
  - Punto único de acceso a la Base de Datos

- **`data/db.sqlite`**: Archivo con datos persistentes

### Frontend (`/frontend`)

- **`src/App.jsx`**: Componente principal (única fuente de estado)
  - Estado: `metas`, `titulo`, `error`, `soloPendientes`
  - Funciones: crear, obtener, alternar, eliminar tareas
  - UI: formulario, lista de tareas, filtro

- **`src/main.jsx`**: Punto de entrada React con ReactDOM

- **`index.html`**: Plantilla HTML raíz

## 3. Mejoras Arquitectónicas Propuestas


1. **Separar API client en módulo reutilizable**
   - Crear `frontend/src/api.js` con funciones `obtenerMetas()`, `crearMeta()`, etc.
   - Beneficio: Centralizar lógica de llamadas, facilita cambios en URL base

2. **Extraer estilos a CSS modular**
   - Crear `frontend/src/estilo/App.css` en lugar de estilos inline
   - Beneficio: Mantenibilidad, reutilización, separación de concerns

3. **Validación compartida backend/frontend**
   - Crear `shared/validadores.js` con reglas (p. ej. mínimo 3 caracteres)
   - Beneficio: DRY, consistencia, fácil de actualizar

4. **Separar componentes React**
   - `FormularioMeta.jsx`: formulario de creación
   - `ListaMetas.jsx`: listado de tareas
   - `MetaItem.jsx`: fila individual
   - Beneficio: Testabilidad, reuso, mantenimiento

5. **Capa de servicios backend**
   - Crear `backend/src/servicios/metasServicio.js` con lógica de negocio
   - Separar BD (`backend/src/dal/metasDAO.js`) de rutas
   - Beneficio: Lógica centralizada, testeable sin HTTP

## 4. Lista de Mejoras de Código (Refactoring Técnico)

### Problemas Identificados en Backend

1. **Código duplicado de SELECT** — Queries SQL repetidas en GET, POST, PUT
2. **Variables poco claras** — `f`, `g`, `q` sin significado semántico
3. **Función larga en PUT** — 24 líneas de lógica compleja en 1 ruta
4. **Sin separación de concerns** — Todo mezclado en `index.js`
5. **Validación sin centralizar** — `title.trim()` se valida 3 veces

### Problemas Identificados en Frontend

1. **Variable confusa en map** — `metas.map(g => ...)` — `g` poco descriptiva
2. **Código duplicado de fetch** — Headers JSON repetidas 3 veces
3. **Estilos inline** — +100 propiedades CSS inline, sin reutilización
4. **Sin cliente API** — Lógica de fetch dentro del componente principal
5. **Componente gigante** — 77 líneas todo en uno, sin separación
6. **Sin manejo de errores** — No hay try-catch en llamadas async
7. **Magic strings** — URLs y constantes hardcodeadas en el código

---

### Mejoras Priorizadas (Tabla de Cambios)

| # | Mejora | Ubicación | Complejidad | Impacto |
|----|--------|-----------|-------------|---------|
| 1 | Renombrar variables (`f` → `meta`, `g` → `meta`, `q` → `filtro`) | Backend + Frontend | Baja | Alto |
| 2 | Crear `backend/src/constantes.js` | Backend | Baja | Medio |
| 3 | Crear `frontend/src/constantes.js` | Frontend | Baja | Medio |
| 4 | Crear `frontend/src/servicios/api.js` (modular fetch) | Frontend | **Media** | **ALTO** |
| 5 | Crear `backend/src/validadores.js` (centralizar validación) | Backend | Baja | **ALTO** |
| 6 | Crear `backend/src/servicios/metasServicio.js` | Backend | **Media** | **ALTO** |
| 7 | Crear `backend/src/dal/metasDAO.js` (data access) | Backend | **Media** | **ALTO** |
| 8 | Refactorizar `backend/src/index.js` (rutas simples) | Backend | **Media** | **ALTO** |
| 9 | Crear `frontend/src/estilo/App.css` (CSS modular) | Frontend | **Media** | **ALTO** |
| 10 | Dividir `App.jsx` en componentes (FormularioMeta, ListaMetas, MetaItem) | Frontend | **Media** | **ALTO** |
| 11 | Agregar try-catch y manejo de errores en fetch | Frontend | Baja | Medio |
| 12 | Agregar estado `cargando` en frontend | Baja | Medio | Medio |

---

### Estructura Recomendada Final

**Backend:**
```
backend/src/
  ├── constantes.js (nuevo)
  ├── validadores.js (nuevo)
  ├── db.js (conexión BD)
  ├── index.js (rutas simplificadas)
  ├── servicios/
  │   └── metasServicio.js (lógica de negocio)
  ├── dal/
  │   └── metasDAO.js (operaciones BD + mapper)
  └── middleware/
      └── manejadorErrores.js (opcional)
```

**Frontend:**
```
frontend/src/
  ├── constantes.js (nuevo)
  ├── main.jsx (entrada)
  ├── App.jsx (componente raíz)
  ├── servicios/
  │   └── api.js (cliente HTTP centralizado)
  ├── componentes/
  │   ├── FormularioMeta.jsx (nuevo)
  │   ├── ListaMetas.jsx (nuevo)
  │   └── MetaItem.jsx (nuevo)
  ├── estilo/
  │   └── App.css (estilos modular)
  └── index.html
```

---

### Plan de Implementación (por Fases)

**Fase 1 (Rápida - Legibilidad)**: 1, 2, 3, 5
- Renombres + constantes + validadores
- Tiempo: ~30 min
- Resultado: Código más legible sin cambios estructurales

**Fase 2 (Estructura - Separación de concerns)**: 6, 7, 8, 9, 4
- Servicios backend + API client + CSS modular
- Tiempo: ~2 horas
- Resultado: Código modular, reutilizable, testeable

**Fase 3 (Componentes - Testabilidad)**: 10, 11, 12
- Dividir en componentes React + manejo de errores
- Tiempo: ~1.5 horas
- Resultado: App lista para testing y escalado


