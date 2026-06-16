const identificador = new URLSearchParams(window.location.search).get('id');
const contenedorPerfil = document.getElementById('contenedor-perfil');
const contenedorEpisodios = document.getElementById('contenedor-episodios');

async function cargarDetalle() {
    if (!identificador) return location.href = '../index.html';

    try {
        const respuesta = await fetch(`https://rickandmortyapi.com/api/character/${identificador}`);
        const p = await respuesta.json();

        contenedorPerfil.innerHTML = `
            <img src="${p.image}" class="imagen-detalle">
            <div class="bloque-info-detalle">
                <h2 class="titulo-nombre-personaje">${p.name}</h2>
                <div class="cuadricula-info">
                    <div class="caja-info"><span>Estado</span><strong>${p.status}</strong></div>
                    <div class="caja-info"><span>Especie</span><strong>${p.species}</strong></div>
                    <div class="caja-info"><span>Género</span><strong>${p.gender}</strong></div>
                    <div class="caja-info"><span>Origen</span><strong>${p.origin.name}</strong></div>
                    <div class="caja-info"><span>Ubicación actual</span><strong>${p.location.name}</strong></div>
                    <div class="caja-info"><span>Cantidad de episodios</span><strong>${p.episode.length}</strong></div>
                </div>
            </div>
        `;

        p.episode.slice(0, 7).forEach(async (urlEpisodio) => {
            const respuestaEp = await fetch(urlEpisodio);
            const ep = await respuestaEp.json();
            
            contenedorEpisodios.innerHTML += `
                <div class="tarjeta-episodio">
                    <h3>${ep.name}</h3>
                    <p><strong>Código:</strong> ${ep.episode}</p>
                    <p><strong>Fecha:</strong> ${ep.air_date}</p>
                </div>
            `;
        });

    } catch (e) {
        contenedorPerfil.innerHTML = "<p class='mensaje-error'>Error al cargar los detalles.</p>";
    }
}

cargarDetalle();