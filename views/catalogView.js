import { createMediaCard } from "../components/card.js";
import { createPagination } from "../components/pagination.js";

/**
 * Vista principal del catálogo.
 * Se encarga de actualizar el DOM (grilla, paginación y mensajes de estado).
 */
export const catalogView = {
    gridEl: document.getElementById("cards-grid"),
    paginationEl: document.getElementById("pagination"),
    titleEl: document.getElementById("catalog-title"),
    subtitleEl: document.getElementById("catalog-subtitle"),

    renderLoading(message = "Cargando títulos desde la API REST...") {
        this.subtitleEl.textContent = message;
        this.paginationEl.replaceChildren();

        const box = document.createElement("div");
        box.className = "state-box";

        const spinner = document.createElement("div");
        spinner.className = "spinner";

        const text = document.createElement("p");
        text.textContent = message;

        box.append(spinner, text);
        this.gridEl.replaceChildren(box);
    },

    renderError(errorMessage) {
        this.subtitleEl.textContent = "No fue posible cargar los datos.";
        this.paginationEl.replaceChildren();

        const box = document.createElement("div");
        box.className = "state-box";

        const heading = document.createElement("h2");
        heading.textContent = "Error al conectar con la API REST";

        const detail = document.createElement("p");
        detail.textContent = errorMessage;

        box.append(heading, detail);
        this.gridEl.replaceChildren(box);
    },

    renderCatalog({ items, currentPage, totalPages, totalItems, headingText, onSelectCard, onPageChange }) {
        this.titleEl.textContent = headingText;

        if (items.length === 0) {
            this.subtitleEl.textContent = "0 resultados encontrados.";
            this.paginationEl.replaceChildren();

            const box = document.createElement("div");
            box.className = "state-box";

            const heading = document.createElement("h2");
            heading.textContent = "Sin resultados";

            const detail = document.createElement("p");
            detail.textContent = "Intenta con otro título o selecciona otro género.";

            box.append(heading, detail);
            this.gridEl.replaceChildren(box);
            return;
        }

        this.subtitleEl.textContent =
            `Mostrando página ${currentPage} de ${totalPages} · ${totalItems} títulos disponibles`;

        // Renderizar tarjetas dinámicamente con DocumentFragment
        const cardsFragment = document.createDocumentFragment();
        items.forEach((item) => {
            cardsFragment.appendChild(createMediaCard(item, onSelectCard));
        });
        this.gridEl.replaceChildren(cardsFragment);

        // Renderizar controles de paginación
        const paginationFragment = createPagination({
            currentPage,
            totalPages,
            onPageChange
        });
        this.paginationEl.replaceChildren(paginationFragment);
    }
};
