var listaTiendas = document.getElementById("lista-tiendas");
var buscadorTiendas = document.getElementById("buscador-tiendas");
var tiendas = [];

function pintarTiendas() {
    var texto = buscadorTiendas.value.trim().toLowerCase();
    listaTiendas.innerHTML = "";
    var visibles = 0;

    for (var i = 0; i < tiendas.length; i++) {
        var tienda = tiendas[i];
        var dondeBuscar = (tienda.nombre + " " + tienda.categoria + " " + tienda.descripcion).toLowerCase();

        if (dondeBuscar.includes(texto)) {
            var tarjeta = document.createElement("article");
            tarjeta.className = "tarjeta-tienda";
            tarjeta.innerHTML =
                '<p class="etiqueta-categoria">' + tienda.categoria + "</p>" +
                "<h3>" + tienda.nombre + "</h3>" +
                "<p>" + tienda.descripcion + "</p>" +
                "<p><strong>Dirección:</strong> " + tienda.direccion + "</p>" +
                "<p><strong>Entrega:</strong> " + tienda.entrega + "</p>";
            listaTiendas.appendChild(tarjeta);
            visibles = visibles + 1;
        }
    }

    var sinTiendas = document.getElementById("sin-tiendas");
    if (visibles === 0 && tiendas.length > 0) {
        sinTiendas.hidden = false;
    } else {
        sinTiendas.hidden = true;
    }
}

if (listaTiendas !== null) {
    var peticionTiendas = new XMLHttpRequest();
    peticionTiendas.open("GET", "datos/tiendas.json", true);
    peticionTiendas.onreadystatechange = function () {
        if (peticionTiendas.readyState === 4) {
            if (peticionTiendas.status === 200) {
                tiendas = JSON.parse(peticionTiendas.responseText);
                document.getElementById("estado-tiendas").hidden = true;
                pintarTiendas();
            } else {
                document.getElementById("estado-tiendas").textContent =
                    "No se han podido cargar las tiendas. Abre la página con Live Server " +
                    "(o súbela a tu servidor): el navegador no deja leer el JSON abriendo el archivo directamente.";
            }
        }
    };
    peticionTiendas.send();

    buscadorTiendas.addEventListener("input", pintarTiendas);
    buscadorTiendas.addEventListener("keydown", function (evento) {
        if (evento.key === "Enter") {
            evento.preventDefault();
            pintarTiendas();
        }
    });
}
