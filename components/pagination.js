/**
 * Componente reutilizable: Barra de paginación (< 1 2 3 4 5 >).
 * Calcula una ventana de hasta 5 botones numéricos alrededor de la página actual.
 * @param {object} config
 * @param {number} config.currentPage - Página activa (base 1).
 * @param {number} config.totalPages - Total de páginas disponibles.
 * @param {function} config.onPageChange - Callback(nuevaPagina).
 * @returns {DocumentFragment}
 */
export function createPagination({ currentPage, totalPages, onPageChange }) {
    const fragment = document.createDocumentFragment();

    if (totalPages <= 1) {
        return fragment;
    }

    const createButton = (label, targetPage, { disabled = false, active = false, ariaLabel = "" } = {}) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = active ? "page-btn active" : "page-btn";
        btn.textContent = label;
        btn.disabled = disabled;
        if (ariaLabel) {
            btn.setAttribute("aria-label", ariaLabel);
        }
        if (active) {
            btn.setAttribute("aria-current", "page");
        }
        btn.addEventListener("click", () => {
            if (!disabled && targetPage !== currentPage) {
                onPageChange(targetPage);
            }
        });
        return btn;
    };

    // Botón Anterior (<)
    fragment.appendChild(
        createButton("‹", currentPage - 1, {
            disabled: currentPage === 1,
            ariaLabel: "Página anterior"
        })
    );

    // Ventana de máximo 5 páginas visibles
    const maxVisible = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);
    startPage = Math.max(1, endPage - maxVisible + 1);

    for (let page = startPage; page <= endPage; page++) {
        fragment.appendChild(
            createButton(String(page), page, {
                active: page === currentPage,
                ariaLabel: `Ir a la página ${page}`
            })
        );
    }

    // Botón Siguiente (>)
    fragment.appendChild(
        createButton("›", currentPage + 1, {
            disabled: currentPage === totalPages,
            ariaLabel: "Página siguiente"
        })
    );

    return fragment;
}
