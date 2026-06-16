const cuadricula = document.getElementById('cuadricula-personajes');

async function cargarPersonajes() {
    const nombre = document.getElementById('entrada-busqueda').value;
    const estado = document.getElementById('seleccion-estado').value;
    cuadricula.innerHTML = ""; 
    
    try {
        const respuesta = await fetch(`https://rickandmortyapi.com/api/character?name=${nombre}&status=${estado}`);
        const datos = await respuesta.json();
        
        datos.results.forEach(p => {
            cuadricula.innerHTML += `
                <div class="tarjeta-personaje">
                    <img src="${p.image}">
                    <div class="info-tarjeta">
                        <h3>${p.name}</h3>
                        <p><strong>Estado:</strong> ${p.status}</p>
                        <p><strong>Especie:</strong> ${p.species}</p>
                        <p><strong>Género:</strong> ${p.gender}</p>
                        <p><strong>Origen:</strong> ${p.origin.name}</p>
                        <button onclick="location.href='html/personaje.html?id=${p.id}'" class="boton-detalle">Ver detalle</button>
                    </div>
                </div>
            `; 
        });
    } catch (e) {
        cuadricula.innerHTML = "<p class='mensaje-error'>No se encontraron personajes.</p>";
    }
}

document.getElementById('boton-buscar').addEventListener('click', cargarPersonajes);
window.addEventListener('DOMContentLoaded', cargarPersonajes);