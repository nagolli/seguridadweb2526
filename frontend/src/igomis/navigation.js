// Copilot: Dame una función en JavaScript que cree una barra de navegación con enlaces al artículo anterior y siguiente, mostrando los títulos de las páginas destino obtenidos dinámicamente.
async function fetchPageTitle(url, src) {
    try {
        const response = await fetch("http://localhost:8000/igomis/preview", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: src ?
                //CASO MUY VULNERABLE  
                JSON.stringify({ url: src + "/" + url }) :
                //CASO VULNERABLE O SEGURO
                JSON.stringify({ url: url }),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data.title || "Sin título";

    } catch (e) {
        console.error("Error al obtener el título:", e);
        return "No disponible";
    }
}

//Caso VULNERABLE O SEGURO
async function loadNavigation(prevUrl, fetchPrev, nextUrl, fetchNext) {
    console.log("Loading navigation with:", { prevUrl, fetchPrev, nextUrl, fetchNext });
    const container = document.createElement("div");
    container.className = "nav-container";

    // Crea los elementos base
    const prevBlock = document.createElement("div");
    prevBlock.className = "nav-item";

    const nextBlock = document.createElement("div");
    nextBlock.className = "nav-item";
    nextBlock.style.textAlign = "right";

    // Botones
    const prevLink = document.createElement("a");
    prevLink.className = "nav-label";
    prevLink.href = prevUrl;
    prevLink.textContent = "← Artículo anterior";

    const nextLink = document.createElement("a");
    nextLink.className = "nav-label";
    nextLink.href = nextUrl;
    nextLink.textContent = "Artículo siguiente →";

    // Títulos pequeños
    const prevTitle = document.createElement("span");
    prevTitle.className = "nav-title";
    prevTitle.textContent = "Cargando…";

    const nextTitle = document.createElement("span");
    nextTitle.className = "nav-title";
    nextTitle.textContent = "Cargando…";

    prevBlock.style.visibility = prevUrl ? "visible" : "hidden";
    nextBlock.style.visibility = nextUrl ? "visible" : "hidden";

    // Inserta en el DOM
    prevBlock.appendChild(prevLink);
    prevBlock.appendChild(prevTitle);

    nextBlock.appendChild(nextLink);
    nextBlock.appendChild(nextTitle);

    container.appendChild(prevBlock);
    container.appendChild(nextBlock);

    document.body.appendChild(container);

    // Obtiene los títulos reales
    //Caso muy vulnerable
    //if (prevUrl) prevTitle.textContent = await fetchPageTitle(prevUrl, src);
    //if (nextUrl) nextTitle.textContent = await fetchPageTitle(nextUrl, src);

    //Caso vulnerable
    if (prevUrl) prevTitle.textContent = await fetchPageTitle(fetchPrev);
    if (nextUrl) nextTitle.textContent = await fetchPageTitle(fetchNext);
}


//Caso muy vulnerable
async function loadNavigationVeryInsecure(prevUrl, nextUrl, src) {
    console.log("Loading navigation with:", { prevUrl, nextUrl, src });
    const container = document.createElement("div");
    container.className = "nav-container";

    // Crea los elementos base
    const prevBlock = document.createElement("div");
    prevBlock.className = "nav-item";

    const nextBlock = document.createElement("div");
    nextBlock.className = "nav-item";
    nextBlock.style.textAlign = "right";

    // Botones
    const prevLink = document.createElement("a");
    prevLink.className = "nav-label";
    prevLink.href = prevUrl;
    prevLink.textContent = "← Artículo anterior";

    const nextLink = document.createElement("a");
    nextLink.className = "nav-label";
    nextLink.href = nextUrl;
    nextLink.textContent = "Artículo siguiente →";

    // Títulos pequeños
    const prevTitle = document.createElement("span");
    prevTitle.className = "nav-title";
    prevTitle.textContent = "Cargando…";

    const nextTitle = document.createElement("span");
    nextTitle.className = "nav-title";
    nextTitle.textContent = "Cargando…";

    prevBlock.style.visibility = prevUrl ? "visible" : "hidden";
    nextBlock.style.visibility = nextUrl ? "visible" : "hidden";

    // Inserta en el DOM
    prevBlock.appendChild(prevLink);
    prevBlock.appendChild(prevTitle);

    nextBlock.appendChild(nextLink);
    nextBlock.appendChild(nextTitle);

    container.appendChild(prevBlock);
    container.appendChild(nextBlock);

    document.body.appendChild(container);

    // Obtiene los títulos reales
    if (prevUrl) prevTitle.textContent = await fetchPageTitle(prevUrl, src);
    if (nextUrl) nextTitle.textContent = await fetchPageTitle(nextUrl, src);
}
