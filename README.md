# MOVIES APP – Catálogo Web con API REST (Proyecto Final)

Aplicación web desarrollada en **HTML5, CSS3 y JavaScript Vanilla (ES Modules)** para la asignatura **Desarrollo Web 1** (Universidad Nacional de Colombia, periodo 2026-02).

Consume dinámicamente una **API REST pública** mediante `fetch()` con `async` / `await` y solicitudes HTTP `GET`, construye todas las tarjetas desde JavaScript sin escribirlas en el HTML, e incluye paginación, búsqueda en tiempo real, filtro por género y ventana modal de detalle.

---

## Integrantes

- **Daniel Felipe López Zapata** – Ingeniería en Sistemas
- **Santiago Jiménez Henao** – Ingeniería en Sistemas
- **Grupo:** 01

---

## Estructura modular del proyecto

```text
proyecto_final/
├── components/
│   ├── card.js           # Componente reutilizable de tarjeta (póster, título, año y calificación)
│   ├── modal.js          # Componente modal nativo (<dialog>) con sinopsis y metadatos
│   └── pagination.js     # Componente reutilizable de paginación (< 1 2 3 4 5 >)
├── services/
│   └── api.js            # Consumo de la API REST pública de TVMaze con fetch() y async/await
├── views/
│   └── catalogView.js    # Gestión de la vista (renderizado de grilla, carga, error y paginación)
├── index.html            # Estructura base semántica (las tarjetas se generan con JS)
├── main.js               # Punto de entrada: estado global, paginación y manejo de eventos
├── styles.css            # Estilos oscuros inspirados en plataformas de streaming (Netflix)
└── README.md             # Documentación del proyecto
```

---

## API REST utilizada

- **Proveedor:** [TVMaze Public REST API](https://www.tvmaze.com/api) (pública, gratuita y sin necesidad de API Key).
- **Endpoints consumidos (HTTP `GET`):**
  - `GET https://api.tvmaze.com/shows?page=0` – Obtiene el catálogo principal de series y programas con póster, título, fecha de estreno, calificación, géneros y sinopsis.
  - `GET https://api.tvmaze.com/search/shows?q={consulta}` – Permite buscar títulos dinámicamente desde la barra de búsqueda.

---

## Instrucciones para ejecutar el proyecto

Dado que el proyecto usa **módulos ES (`<script type="module">`)**, debe abrirse desde un servidor local (no directamente con `file://`):

### Opción 1: Visual Studio Code (Live Server)
1. Abrir la carpeta `proyecto_final` en VS Code.
2. Hacer clic derecho sobre `index.html` y elegir **Open with Live Server**.
3. Se abrirá automáticamente en el navegador (por ejemplo, `http://127.0.0.1:5500/index.html`).

### Opción 2: Python (incluido en el sistema)
```bash
cd proyecto_final
python -m http.server 8000
```
Luego abrir en el navegador: `http://localhost:8000`

### Opción 3: Node.js (`npx serve`)
```bash
npx serve proyecto_final
```

---

## Funcionalidades implementadas

- Consumo asíncrono de API REST con `fetch()`, `async` / `await` y manejo de errores.
- Creación dinámica de tarjetas con `document.createElement()` y `DocumentFragment`.
- Cada tarjeta muestra: **imagen (póster)**, **título**, **año de publicación**, **género** y **calificación (`★`)**.
- **Paginación** completa con botones de página anterior (`‹`), ventana numérica activa y página siguiente (`›`), mostrando 12 tarjetas por página.
- **Búsqueda en vivo** contra el endpoint `/search/shows` y **filtro por género**.
- **Modal de detalle** al hacer clic en cualquier tarjeta para consultar su sinopsis completa.
