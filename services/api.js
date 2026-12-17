/**
 * Servicio de consumo de API REST pública: TVMaze
 * Documentación oficial: https://www.tvmaze.com/api
 * Utiliza fetch() con solicitudes HTTP GET y async/await.
 */

const API_BASE_URL = "https://api.tvmaze.com";

/**
 * Normaliza un objeto "show" de TVMaze a un formato uniforme para las tarjetas.
 * @param {object} show - Objeto retornado por la API de TVMaze.
 * @returns {object}
 */
function normalizeShow(show) {
    const year = show.premiered ? show.premiered.slice(0, 4) : "N/A";
    const rating =
        show.rating && typeof show.rating.average === "number"
            ? show.rating.average.toFixed(1)
            : "N/A";
    const poster =
        show.image?.medium ||
        show.image?.original ||
        "https://via.placeholder.com/210x295/18181b/a1a1aa?text=Sin+Imagen";
    const summaryText = show.summary
        ? show.summary.replace(/<[^>]*>/g, "").trim()
        : "Sin sinopsis disponible.";

    return {
        id: show.id,
        title: show.name || "Sin título",
        year,
        rating,
        poster,
        genres: Array.isArray(show.genres) && show.genres.length > 0 ? show.genres : ["General"],
        language: show.language || "Desconocido",
        status: show.status || "Desconocido",
        summary: summaryText,
        url: show.url || "#"
    };
}

/**
 * Obtiene el catálogo paginado desde el endpoint GET /shows?page={apiPage}.
 * Cada página de TVMaze entrega hasta 250 títulos.
 * @param {number} apiPage - Número de página de la API (inicia en 0).
 * @returns {Promise<Array<object>>}
 */
export async function fetchShowsCatalog(apiPage = 0) {
    const endpoint = `${API_BASE_URL}/shows?page=${encodeURIComponent(apiPage)}`;
    const response = await fetch(endpoint, { method: "GET" });

    if (!response.ok) {
        throw new Error(`Error HTTP ${response.status} al consultar el catálogo.`);
    }

    const data = await response.json();
    return data
        .filter((item) => item.image && item.image.medium)
        .map(normalizeShow);
}

/**
 * Busca títulos por nombre usando el endpoint GET /search/shows?q={query}.
 * @param {string} query - Texto de búsqueda ingresado por el usuario.
 * @returns {Promise<Array<object>>}
 */
export async function searchShowsByTitle(query) {
    const endpoint = `${API_BASE_URL}/search/shows?q=${encodeURIComponent(query)}`;
    const response = await fetch(endpoint, { method: "GET" });

    if (!response.ok) {
        throw new Error(`Error HTTP ${response.status} al realizar la búsqueda.`);
    }

    const data = await response.json();
    return data.map((entry) => normalizeShow(entry.show));
}
