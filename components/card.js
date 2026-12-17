/**
 * Componente reutilizable: Tarjeta (Card) de película / serie.
 * Construye dinámicamente los elementos del DOM (sin HTML estático).
 * @param {object} item - Datos normalizados del título.
 * @param {function} onSelect - Callback al hacer clic o presionar Enter sobre la tarjeta.
 * @returns {HTMLElement}
 */
export function createMediaCard(item, onSelect) {
    const article = document.createElement("article");
    article.className = "card";
    article.tabIndex = 0;
    article.setAttribute("role", "button");
    article.setAttribute("aria-label", `Ver detalles de ${item.title} (${item.year})`);

    // Contenedor del póster
    const posterWrap = document.createElement("div");
    posterWrap.className = "card-poster-wrap";

    const img = document.createElement("img");
    img.className = "card-poster";
    img.src = item.poster;
    img.alt = `Póster de ${item.title}`;
    img.loading = "lazy";

    const badge = document.createElement("span");
    badge.className = "card-badge";
    badge.textContent = item.genres[0];

    posterWrap.append(img, badge);

    // Cuerpo de la tarjeta: título, año de publicación y calificación
    const body = document.createElement("div");
    body.className = "card-body";

    const title = document.createElement("h2");
    title.className = "card-title";
    title.textContent = item.title;

    const year = document.createElement("p");
    year.className = "card-year";
    year.textContent = item.year;

    const rating = document.createElement("p");
    rating.className = "card-rating";

    const star = document.createElement("span");
    star.className = "star";
    star.textContent = "★";

    const score = document.createElement("span");
    score.textContent = item.rating;

    rating.append(star, score);
    body.append(title, year, rating);
    article.append(posterWrap, body);

    // Eventos de selección (clic y teclado)
    article.addEventListener("click", () => onSelect(item));
    article.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onSelect(item);
        }
    });

    return article;
}
