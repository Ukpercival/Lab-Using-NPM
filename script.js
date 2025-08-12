const API_KEY = "H7pXDZ3aCGnM2tMffXrz8LjLs5BisbLaTfnFJRGc"; 

        async function buscarAPOD() {
    const fecha = document.getElementById("fecha").value;
    if (!fecha) {
        alert("Por favor selecciona una fecha.");
        return;
    }

    // Validar que no sea una fecha futura
    const hoy = new Date();
    const fechaIngresada = new Date(fecha);
    if (fechaIngresada > hoy) {
        alert("La fecha no puede ser mayor a la actual.");
        return;
    }

    try {
        const url = `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&date=${fecha}`;
        const respuesta = await fetch(url);
        const datos = await respuesta.json();

        document.getElementById("apod-title").textContent = datos.title;
        document.getElementById("apod-desc").textContent = datos.explanation;

        const mediaDiv = document.getElementById("apod-media");
        mediaDiv.innerHTML = "";

        if (datos.media_type === "image") {
            const img = document.createElement("img");
            img.src = datos.url;
            img.alt = datos.title;
            mediaDiv.appendChild(img);
        } else if (datos.media_type === "video") {
            const iframe = document.createElement("iframe");
            iframe.src = datos.url;
            iframe.width = "800";
            iframe.height = "500";
            iframe.allowFullscreen = true;
            mediaDiv.appendChild(iframe);
        }

    } catch (error) {
        console.error("Error al obtener datos:", error);
        alert("No se pudo obtener la información de la NASA.");
    }
}