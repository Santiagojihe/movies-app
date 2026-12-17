import { fetchShowsCatalog, searchShowsByTitle } from "./services/api.js";
import { catalogView } from "./views/catalogView.js";
import { openDetailModal } from "./components/modal.js";

/**
 * Punto de entrada de la aplicación (main.js).
 * Coordina el estado global, el consumo asíncrono de la API y la paginación.
 */

const ITEMS_PER_PAGE = 12;

const state = {
    allItems: [],
    filteredItems: [],
    currentPage: 1,
    selectedGenre: "",
    searchQuery: ""
};

// Referencias a controles interactivos del DOM
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const resetBtn = document.getElementById("btn-reset");
const genreSelect = document.getElementById("genre-select");
const brandLogo = document.getElementById("brand-logo");
const detailModal = document.getElementById("detail-modal");

/**
 * Aplica el filtro de género activo y actualiza la vista paginada.
 */
function renderCurrentPage() {
    const source = state.selectedGenre
        ? state.allItems.filter((item) => item.genres.includes(state.selectedGenre))
        : state.allItems;

    state.filteredItems = source;

    const totalItems = source.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));
    if (state.currentPage > totalPages) {
        state.currentPage = 1;
    }

    const startIndex = (state.currentPage - 1) * ITEMS_PER_PAGE;
    const pageItems = source.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    const headingText = state.searchQuery
        ? `Resultados para "${state.searchQuery}"`
        : state.selectedGenre
            ? `Catálogo · Género: ${state.selectedGenre}`
            : "Catálogo Popular";

    catalogView.renderCatalog({
        items: pageItems,
        currentPage: state.currentPage,
        totalPages,
        totalItems,
        headingText,
        onSelectCard: (item) => openDetailModal(detailModal, item),
        onPageChange: (newPage) => {
            state.currentPage = newPage;
            renderCurrentPage();
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    });
}

/**
 * Carga el catálogo inicial consumiendo la API REST pública de TVMaze.
 */
async function loadInitialCatalog() {
    catalogView.renderLoading("Consultando catálogo desde TVMaze API REST...");
    try {
        const shows = await fetchShowsCatalog(0);
        state.allItems = shows;
        state.currentPage = 1;
        state.searchQuery = "";
        resetBtn.hidden = true;
        renderCurrentPage();
    } catch (error) {
        catalogView.renderError(error.message);
    }
}

/**
 * Ejecuta una búsqueda dinámica contra el endpoint /search/shows de TVMaze.
 * @param {string} query
 */
async function handleSearch(query) {
    catalogView.renderLoading(`Buscando "${query}" en TVMaze API REST...`);
    try {
        const results = await searchShowsByTitle(query);
        state.allItems = results;
        state.currentPage = 1;
        state.searchQuery = query;
        state.selectedGenre = "";
        genreSelect.value = "";
        resetBtn.hidden = false;
        renderCurrentPage();
    } catch (error) {
        catalogView.renderError(error.message);
    }
}

// Registro de eventos del usuario
searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = searchInput.value.trim();
    if (query) {
        handleSearch(query);
    } else {
        loadInitialCatalog();
    }
});

resetBtn.addEventListener("click", () => {
    searchInput.value = "";
    genreSelect.value = "";
    state.selectedGenre = "";
    loadInitialCatalog();
});

brandLogo.addEventListener("click", (event) => {
    event.preventDefault();
    searchInput.value = "";
    genreSelect.value = "";
    state.selectedGenre = "";
    loadInitialCatalog();
});

genreSelect.addEventListener("change", (event) => {
    state.selectedGenre = event.target.value;
    state.currentPage = 1;
    renderCurrentPage();
});

// Inicializar la aplicación al cargar el módulo
loadInitialCatalog();
