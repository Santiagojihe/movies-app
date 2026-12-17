/**
 * Componente reutilizable: Modal de detalle (<dialog>) para mostrar
 * la información completa de un título al seleccionarlo.
 * @param {HTMLDialogElement} dialogEl - Elemento <dialog> en el DOM.
 * @param {object} item - Datos normalizados del título.
 */
export function openDetailModal(dialogEl, item) {
    dialogEl.replaceChildren();

    const wrapper = document.createElement("div");
    wrapper.className = "modal-content";

    const poster = document.createElement("img");
    poster.className = "modal-poster";
    poster.src = item.poster;
    poster.alt = `Póster de ${item.title}`;

    const info = document.createElement("div");
    info.className = "modal-info";

    const header = document.createElement("div");
    header.className = "modal-header";

    const title = document.createElement("h2");
    title.id = "modal-title";
    title.className = "modal-title";
    title.textContent = item.title;

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "modal-close";
    closeBtn.setAttribute("aria-label", "Cerrar ventana");
    closeBtn.textContent = "×";
    closeBtn.addEventListener("click", () => dialogEl.close());

    header.append(title, closeBtn);

    const meta = document.createElement("div");
    meta.className = "modal-meta";
    const pills = [
        `Año: ${item.year}`,
        `★ ${item.rating}`,
        item.language,
        ...item.genres.slice(0, 3)
    ];

    pills.forEach((text) => {
        const pill = document.createElement("span");
        pill.className = "meta-pill";
        pill.textContent = text;
        meta.appendChild(pill);
    });

    const summary = document.createElement("p");
    summary.className = "modal-summary";
    summary.textContent = item.summary;

    info.append(header, meta, summary);
    wrapper.append(poster, info);
    dialogEl.appendChild(wrapper);

    // Cerrar al hacer clic fuera del cuadro del modal
    dialogEl.onclick = (event) => {
        if (event.target === dialogEl) {
            dialogEl.close();
        }
    };

    if (!dialogEl.open) {
        dialogEl.showModal();
    }
}
