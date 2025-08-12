const apiKey = "MqXTnme7h4odQ2qdUwWG8joyRYId72Q8eIjLvPcs"; 
const databaseUrl = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}`;


async function getDatos(url) {
    try {
        const res = await fetch(url);

        if (!res.ok) {
            throw new Error(`Error HTTP: ${res.status}`);
        }

        const data = await res.json();
        console.log(data);
    } catch (error) {
        console.error("Error al obtener los datos:", error);
        
    }
}

// Ejecutar la función
getDatos(databaseUrl);