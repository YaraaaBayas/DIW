
//--Actividad C5--
const tabs = document.querySelectorAll(".tab");
const paneles = document.querySelectorAll(".panel-tab"); 

tabs.forEach(btn => {
    btn.addEventListener("click", () => {
        tabs.forEach(b => b.classList.remove("activa"));
        paneles.forEach(p => p.classList.remove("visible"));

        btn.classList.add("activa");
        const panelDestino = document.getElementById(btn.dataset.tab);
        if (panelDestino) {
            panelDestino.classList.add("visible");
        }
    });
});

//Crear el carrusel:
const imagenes = ["img/foto1UD4.jpg", "img/foto2UD4.jpg", "img/foto3UD4.jpg", "img/foto4UD4.jpg"];
let indiceActual = 0;
const visor = document.querySelector(".carrusel img");

function mostrarImagen(indice) {
    visor.src = imagenes[indice];
}

const btnSiguiente = document.querySelector(".btn-siguiente");
const btnAnterior = document.querySelector(".btn-anterior");

btnSiguiente.addEventListener("click", function () {
    indiceActual = (indiceActual + 1) % imagenes.length;
    mostrarImagen(indiceActual);
});

btnAnterior.addEventListener("click", function () {
    indiceActual = (indiceActual - 1 + imagenes.length) % imagenes.length;
    mostrarImagen(indiceActual);
});
