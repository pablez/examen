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

### Mejoras Priorizadas (Solo Complejidad Baja)

| # | Mejora | Ubicación | Complejidad | Impacto |
|----|--------|-----------|-------------|---------|
| 1 | Renombrar variables (`f` → `meta`, `g` → `meta`, `q` → `filtro`) | Backend + Frontend | Baja | Alto |
| 2 | Crear `backend/src/constantes.js` | Backend | Baja | Medio |
| 3 | Crear `frontend/src/constantes.js` | Frontend | Baja | Medio |
| 5 | Crear `backend/src/validadores.js` (centralizar validación) | Backend | Baja | **ALTO** |
| 11 | Agregar try-catch y manejo de errores en fetch | Frontend | Baja | Medio |
| 12 | Agregar estado `cargando` en frontend | Frontend | Baja | Medio |

---

### Estructura Recomendada (Solo Cambios Requeridos)

**Backend:**
```
backend/src/
  ├── constantes.js (nuevo)
  ├── validadores.js (nuevo)
  ├── db.js (existente)
  └── index.js (modificar: renombrar variables)
```

**Frontend:**
```
frontend/src/
  ├── constantes.js (nuevo)
  ├── App.jsx (modificar: renombrar variables, agregar try-catch y cargando)
  ├── main.jsx (existente)
  └── index.html (existente)
```

---

### Plan de Implementación Simplificado

1. Renombrar variables en backend (`index.js`): `f` → `meta`, `q` → `filtro`
2. Renombrar variables en frontend (`App.jsx`): `g` → `meta`
3. Crear `backend/src/constantes.js` (puerto, nombres de tabla, mensajes de error)
4. Crear `frontend/src/constantes.js` (URL base API, filtros, mensajes de error)
5. Crear `backend/src/validadores.js` (validar título no vacío)
6. Refactorizar `backend/src/index.js` para usar validadores y constantes
7. Refactorizar `frontend/src/App.jsx` para usar constantes y agregar try-catch
8. Agregar estado `cargando` en frontend para mejor UX

**Resultado Final:**
- Código más legible con variables descriptivas
- Constantes centralizadas (fácil mantenimiento)
- Validación reutilizable
- Manejo de errores básico
- Indicador de carga en UI


## 5. Testing - Pruebas de Software 

### Puntos de Testing Cubiertos

1. **Validación o procesamiento simple**
   - `validarTitulo()`: rechaza títulos vacíos/null/espacios
   - `validarTituloUpdate()`: permite undefined o válidos

2. **Función de registro (API CRUD)**
   - POST /metas: crear tareas
   - GET /metas: listar todas/filtradas
   - PUT /metas/:id: actualizar
   - DELETE /metas/:id: eliminar

3. **Re gla de negocio (estados)**
   - Tareas pending: `done=0`
   - Tareas completed: `done=1`
   - Filtrado por estado funciona correctamente

4. **Salida esperada del sistema**
   - Status codes correctos (201, 200, 400, 404, 204)
   - Formato JSON válido con {id, title, hecho}
   - Mensajes de error descriptivos

### Implementación de Tests

**Paso 1: Instalar dependencias**
```bash
cd backend
npm install --save-dev jest supertest
```

**Paso 2: Crear estructura de carpetas**
```bash
mkdir -p backend/tests
```

