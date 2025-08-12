const API_KEY = "H7pXDZ3aCGnM2tMffXrz8LjLs5BisbLaTfnFJRGc";
 
async function buscarAPOD() {
  const msgEl = document.getElementById("mensaje-validacion");
  if (msgEl) msgEl.textContent = "";
 
  const fecha = document.getElementById("input-fecha").value;
  if (!fecha) {
    if (msgEl) msgEl.textContent = "Por favor selecciona una fecha.";
    return;
  }
 
  // Validar que no sea una fecha futura
  const hoy = new Date();
  const fechaIngresada = new Date(fecha);
  if (fechaIngresada > hoy) {
    if (msgEl) msgEl.textContent = "La fecha no puede ser mayor a la actual.";
    return;
  }
 
  try {
    const url = `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&date=${fecha}`;
    const respuesta = await fetch(url);
    const datos = await respuesta.json();
 
    const tituloEl = document.getElementById("titulo-apod");
    const descEl = document.getElementById("descripcion-apod");
    const mediaDiv = document.getElementById("contenedor-media");
 
    if (tituloEl) tituloEl.textContent = datos.title || "—";
    if (descEl) descEl.textContent = datos.explanation || "—";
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
    const btnFav = document.getElementById("btn-guardar-favorito");
        btnFav.style.display = "inline-block";
        btnFav.onclick = () => agregarAFavoritos(datos);
  } catch (error) {
    console.error("Error al obtener datos:", error);
    const msgElCatch = document.getElementById("mensaje-validacion");
    if (msgElCatch) msgElCatch.textContent = "No se pudo obtener la información de la NASA.";
  }
}
 
// Listeners para buscar por fecha
document.addEventListener("DOMContentLoaded", () => {
  const btnBuscar = document.getElementById("btn-buscar");
  const inputFecha = document.getElementById("input-fecha");
 
  if (btnBuscar) {
    btnBuscar.addEventListener("click", () => {
      buscarAPOD();
    });
  }
 
  if (inputFecha) {
    // Limpiar mensajes cuando cambia la fecha
    inputFecha.addEventListener("change", () => {
      const msgEl = document.getElementById("mensaje-validacion");
      if (msgEl) msgEl.textContent = "";
    });
   
  }
});

function agregarAFavoritos(apod)
{
    let favoritos = JSON.parse(localStorage.getItem("apodFavoritos")) || [];

    // Verificar si ya existe
    const existe = favoritos.some(item => item.date === apod.date);
    if (existe) {
        alert("Este APOD ya está en tus favoritos.");
        return;
    }

    // Guardar nuevo favorito
    favoritos.push({
        date: apod.date,
        title: apod.title,
        url: apod.url,
        explanation: apod.explanation,
        media_type: apod.media_type
    });

    localStorage.setItem("apodFavoritos", JSON.stringify(favoritos));
    alert("Agregado a favoritos ❤️");
}

     