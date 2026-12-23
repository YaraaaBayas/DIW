var botonMenu = document.getElementById("menu-btn");
var contenidoMenu = document.getElementById("menu-contenido");
var cuerpoNav = document.getElementById("cuerpo-nav");

if (botonMenu !== null && contenidoMenu !== null) {
    botonMenu.addEventListener("click", function () {
        if (contenidoMenu.classList.contains("abierto")) {
            contenidoMenu.classList.remove("abierto");
            if (cuerpoNav !== null) {
                cuerpoNav.classList.remove("abierto");
            }
            botonMenu.setAttribute("aria-expanded", "false");
        } else {
            contenidoMenu.classList.add("abierto");
            if (cuerpoNav !== null) {
                cuerpoNav.classList.add("abierto");
            }
            botonMenu.setAttribute("aria-expanded", "true");
        }
    });

    document.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape") {
            contenidoMenu.classList.remove("abierto");
            if (cuerpoNav !== null) {
                cuerpoNav.classList.remove("abierto");
            }
            botonMenu.setAttribute("aria-expanded", "false");
        }
    });
}

var preguntas = document.querySelectorAll("#menu-contenido details");

for (var i = 0; i < preguntas.length; i++) {
    preguntas[i].addEventListener("toggle", function () {
        if (this.open === true) {
            for (var j = 0; j < preguntas.length; j++) {
                if (preguntas[j] !== this) {
                    preguntas[j].open = false;
                }
            }
        }
    });
}