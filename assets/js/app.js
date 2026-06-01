
rowContainer.addEventListener("click", (e) => {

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
        console.log(nuevoObjeto)
})