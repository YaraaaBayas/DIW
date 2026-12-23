var imagenes = document.querySelectorAll(".carrusel .imagenes");
var botonAnterior = document.querySelector(".btn-anterior");
var botonSiguiente = document.querySelector(".btn-siguiente");
var textoCarrusel = document.getElementById("texto-carrusel");
var posicion = 0; 

function mostrarImagen() {
    for (var i = 0; i < imagenes.length; i++) {
        if (i === posicion) {
            imagenes[i].classList.add("activa");
        } else {
            imagenes[i].classList.remove("activa");
        }
    }
    if (textoCarrusel !== null) {
        textoCarrusel.textContent = "Imagen " + (posicion + 1) + " de " + imagenes.length;
    }
}

if (imagenes.length > 0 && botonAnterior !== null && botonSiguiente !== null) {
    botonSiguiente.addEventListener("click", function () {
        posicion = posicion + 1;
        if (posicion >= imagenes.length) {
            posicion = 0; 
        }
        mostrarImagen();
    });

    botonAnterior.addEventListener("click", function () {
        posicion = posicion - 1;
        if (posicion < 0) {
            posicion = imagenes.length - 1; 
        }
        mostrarImagen();
    });

    mostrarImagen();
}