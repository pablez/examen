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

6. **Manejo de errores mejorado**
   - Crear middleware `backend/src/middleware/manejadorErrores.js`
   - Respuestas consistentes con códigos de error
   - Logging básico de errores

7. **Testing automatizado**
   - Backend: `Jest` + `supertest` para API
   - Frontend: `Vitest` para componentes React
   - Beneficio: Confianza, refactorización segura

8. **Autenticación y autorización**
   - JWT o sesiones
   - Crear `backend/src/middleware/autenticacion.js`
   - Beneficio: Seguridad, datos aislados por usuario

9. **Paginación y filtros avanzados**
   - `GET /metas?skip=10&limit=5&hecho=false`
   - Beneficio: Escalabilidad con muchas tareas

10. **Base de datos relacional profunda**
    - Agregar usuarios, categorías, fechas de vencimiento
    - Migrations y seeders (con `knex.js`)
    - Beneficio: Estructuración de datos complejos


