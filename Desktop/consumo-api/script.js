const options = {
    method: 'GET',
    headers: {
        'x-rapidapi-key': 'f77d6b7177msh7785e499c11d775p1ac4bdjsn2d5725abcbeb',
        'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
    }
};

async function obtenerClima(ciudad) {
    try {
        const url = `https://open-weather13.p.rapidapi.com/city?city=${ciudad}&lang=EN`;
        const respuesta = await fetch(url, options);

        if (!respuesta.ok) {
            throw new Error("Error en la respuesta de la API");
        }

        const datos = await respuesta.json();
        mostrarClima(datos);
    } catch (error) {
        console.error(error);
        document.getElementById("contenedor-tarjetas").innerHTML =
            `<p class="text-danger">Error al obtener datos del clima</p>`;
    }
}

function mostrarClima(datos) {
    const contenedor = document.getElementById("contenedor-tarjetas");
    contenedor.innerHTML = `
        <div class="card text-center p-3" style="width: 18rem;">
            <h5 class="card-title">${datos.name}</h5>
            <p class="card-text">Temperatura: ${datos.main.temp}°C</p>
            <p class="card-text">Clima: ${datos.weather[0].description}</p>
        </div>
    `;
}

obtenerClima("Guatemala");
