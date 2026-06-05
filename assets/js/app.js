// personajes para hacer las cards
const personajes = [
{ id: 1, nombre: "A-Bomb", imagen:"https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/1-a-bomb.jpg" },
{ id: 2, nombre: "Abe Sapien", imagen:"https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/2-abe-sapien.jpg" },
{ id: 3, nombre: "Abin Sur", imagen:"https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/3-abin-sur.jpg" },
{ id: 4, nombre: "Abomination", imagen:"https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/4-abomination.jpg" },
{ id: 5, nombre: "Abraxas", imagen:"https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/5-abraxas.jpg"},
];

// defino una variable para el contenedor de mis cartas y la traigo a mi archivo js
const contenedorCards = document.getElementById('contenedor-cards')


// creo una funcion para renderizar las cartas
function renderizarCards(lista){
    
    // vaciamos el contenedor
    contenedorCards.innerHTML = ""
    
    lista.forEach(personajes => {
        const {id, nombre, imagen} = personajes

        const cardHTML = `
                <div class="col-12 col-sm-6 col-md-4 col-lg-4">
                    <div class="card shadow-sm card-hover border-dark m-1">
                        <img src="${imagen}" class="card-img-top" alt="${nombre}">
                        <div class="card-body d-flex flex-column justify-content-between text-center bg-dark">
                        <h5 class="card-title text-danger">${nombre}</h5>
                        <button class="btn btn-danger btn-eliminar" data-id="${id}">Eliminar</button>
                    </div>
                </div>
        `;
        contenedorCards.innerHTML += cardHTML;
    });
}

contenedorCards.addEventListener("click", (e) =>{

    if(e.target.classList.contains('btn-eliminar')){
        const eliminar = Number(e.target.dataset.id);
        const indicePersonaje = personajes.findIndex(personaje => personaje.id === eliminar)
        if (indicePersonaje !== -1){
            personajes.splice(indicePersonaje, 1);
        }
        renderizarCards(personajes);
    }

})

document.addEventListener('DOMContentLoaded', () => {
    renderizarCards(personajes);
});


contenedorformulario.addEventListener("click", (e) => {

})


formulario.addEventListener("submit", (e) => {
    e.preventDefault()
    
    
    const valorNombre = formulario.nombre.value;
    const valorImagen = formulario.imagen.value;
    
    const nuevoObjeto = {

        id : Date.now(),
        nombre : valorNombre,
        imagen : valorImagen,
}

    personajes.push(nuevoObjeto);
        console.log(nuevoObjeto);
        renderizarCards(personajes);
        formulario.reset()
})

const inputFiltro = document.getElementById('filtro-nombre');


inputFiltro.addEventListener('input', (e) => {
    

    const textoBusqueda = e.target.value.toLowerCase().trim();


    const personajesFiltrados = personajes.filter(personaje => {

        return personaje.nombre.toLowerCase().includes(textoBusqueda);
    });


    renderizarCards(personajesFiltrados);
});
