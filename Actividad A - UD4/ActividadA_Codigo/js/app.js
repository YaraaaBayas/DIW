var archivos = ["js/menu.js", "js/cesta.js", "js/productos.js", "js/tiendas.js", "js/sesiones.js", "js/carrusel.js"];

function cargarArchivo(numero) {
    if (numero >= archivos.length) {
        return; 
    }

    var script = document.createElement("script");
    script.src = archivos[numero];

    script.addEventListener("load", function () {
        cargarArchivo(numero + 1);
    });

    document.body.appendChild(script);
}

cargarArchivo(0);
