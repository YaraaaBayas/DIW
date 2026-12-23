var catalogo = document.getElementById("catalogo");
var pestanas = document.querySelectorAll(".pestana");
var buscador = document.getElementById("buscador");
var ordenarPor = document.getElementById("ordenar-por");
var filtroColor = document.getElementById("filtro-color");
var categoriaElegida = "todos";
var productos = []; 

function nombreCategoria(categoria) {
    if (categoria === "dulces") { return "Dulces"; }
    if (categoria === "accesorios") { return "Accesorios"; }
    if (categoria === "hogar") { return "Hogar"; }
    return categoria;
}


function textoStock(stock) {
    if (stock === 0) { return "Agotado por ahora"; }
    if (stock <= 7) { return "¡Quedan solo " + stock + "!"; }
    return "En stock (" + stock + " unidades)";
}

function crearTarjeta(producto) {
    var agotado = "";
    var textoBotonCesta = "Añadir a la cesta";
    var claseStock = "stock-producto";
    if (producto.stock === 0) {
        agotado = " disabled";
        textoBotonCesta = "Agotado";
        claseStock = "stock-producto agotado";
    }
    var credito = "";
    if (producto.credito !== "") {
        credito = '<p class="credito-foto">' + producto.credito + "</p>";
    }

    var tarjeta = document.createElement("article");
    tarjeta.className = "producto";
    tarjeta.setAttribute("data-categoria", producto.categoria);
    tarjeta.setAttribute("data-color", producto.color);
    tarjeta.setAttribute("data-nombre", (producto.nombre + " " + producto.descripcion).toLowerCase());

    tarjeta.innerHTML =
        '<div class="tarjeta-interior">' +
            '<div class="cara-tarjeta cara-frontal">' +
                "<div>" +
                    '<p class="etiqueta-categoria">' + nombreCategoria(producto.categoria) + "</p>" +
                    "<h3>" + producto.nombre + "</h3>" +
                    '<img src="' + producto.imagen + '" alt="' + producto.alt + '" class="img-producto">' +
                    '<p class="precio-producto">' + producto.precio + " €</p>" +
                    '<p class="' + claseStock + '">' + textoStock(producto.stock) + "</p>" +
                "</div>" +
                '<div class="acciones-tarjeta">' +
                    '<button type="button" class="detalles boton-girar">Más detalles</button>' +
                    '<button type="button" class="boton-secundario boton-favorito" data-id="' + producto.id + '">♡ Favorito</button>' +
                    '<button type="button" class="boton-secundario boton-cesta"' + agotado + ">" + textoBotonCesta + "</button>" +
                "</div>" +
            "</div>" +
            '<div class="cara-tarjeta cara-trasera">' +
                '<div class="detalles-producto">' +
                    "<h3>" + producto.nombre + "</h3>" +
                    '<p class="descripcion-producto">' + producto.descripcion + "</p>" +
                    "<dl>" +
                        "<dt>Precio</dt><dd>" + producto.precio + " €</dd>" +
                        "<dt>Categoría</dt><dd>" + nombreCategoria(producto.categoria) + "</dd>" +
                        "<dt>Color</dt><dd>" + producto.color + "</dd>" +
                        "<dt>Disponibilidad</dt><dd>" + textoStock(producto.stock) + "</dd>" +
                        "<dt>Tienda</dt><dd>" + producto.tienda + "</dd>" +
                        "<dt>Entrega</dt><dd>" + producto.entrega + "</dd>" +
                    "</dl>" + credito +
                "</div>" +
                '<div class="acciones-tarjeta">' +
                    '<button type="button" class="boton-secundario boton-favorito" data-id="' + producto.id + '">♡ Favorito</button>' +
                    '<button type="button" class="boton-secundario boton-cesta"' + agotado + ">" + textoBotonCesta + "</button>" +
                    '<button type="button" class="detalles boton-girar">Volver</button>' +
                "</div>" +
            "</div>" +
        "</div>";

    var botonesGirar = tarjeta.querySelectorAll(".boton-girar");
    for (var i = 0; i < botonesGirar.length; i++) {
        botonesGirar[i].addEventListener("click", function () {
            if (tarjeta.classList.contains("volteada")) {
                tarjeta.classList.remove("volteada");
            } else {
                tarjeta.classList.add("volteada");
            }
        });
    }

    var botonesFavorito = tarjeta.querySelectorAll(".boton-favorito");
    for (var i = 0; i < botonesFavorito.length; i++) {
        pintarBotonFavorito(botonesFavorito[i], producto.id);
        botonesFavorito[i].addEventListener("click", function () {
            alternarFavorito(producto);
        });
    }

    var botonesCesta = tarjeta.querySelectorAll(".boton-cesta");
    for (var i = 0; i < botonesCesta.length; i++) {
        botonesCesta[i].addEventListener("click", function () {
            anadirACesta(producto);
        });
    }

    return tarjeta;
}

function pintarCatalogo() {
    catalogo.innerHTML = "";
    for (var i = 0; i < productos.length; i++) {
        catalogo.appendChild(crearTarjeta(productos[i]));
    }
    aplicarFiltros();
}

function aplicarFiltros() {
    if (catalogo === null) {
        return;
    }
    var texto = buscador.value.trim().toLowerCase();
    var color = filtroColor.value;
    var tarjetas = catalogo.children;
    var visibles = 0;

    for (var i = 0; i < tarjetas.length; i++) {
        var tarjeta = tarjetas[i];
        var seVe = true;
        if (categoriaElegida !== "todos" && tarjeta.getAttribute("data-categoria") !== categoriaElegida) {
            seVe = false;
        }
        if (color !== "Todos" && tarjeta.getAttribute("data-color") !== color) {
            seVe = false;
        }
        if (tarjeta.getAttribute("data-nombre").includes(texto) === false) {
            seVe = false;
        }
        if (seVe === true) {
            tarjeta.classList.remove("oculta");
            visibles = visibles + 1;
        } else {
            tarjeta.classList.add("oculta");
        }
    }

    var sinResultados = document.getElementById("sin-resultados");
    if (visibles === 0 && productos.length > 0) {
        sinResultados.hidden = false;
    } else {
        sinResultados.hidden = true;
    }
    pintarChips(texto, color);
}

function crearChip(texto, tipo) {
    var chip = document.createElement("span");
    chip.className = "chip-filtro";
    chip.textContent = texto + " ";
    var boton = document.createElement("button");
    boton.type = "button";
    boton.className = "chip-x";
    boton.textContent = "×";
    boton.setAttribute("aria-label", "Quitar filtro " + texto);
    boton.addEventListener("click", function () {
        quitarFiltro(tipo);
    });
    chip.appendChild(boton);
    return chip;
}

function pintarChips(texto, color) {
    var zona = document.getElementById("filtros-activos");
    zona.innerHTML = "";
    if (categoriaElegida !== "todos") {
        zona.appendChild(crearChip("Categoría: " + nombreCategoria(categoriaElegida), "categoria"));
    }
    if (color !== "Todos") {
        zona.appendChild(crearChip("Color: " + color, "color"));
    }
    if (texto !== "") {
        zona.appendChild(crearChip("Búsqueda: " + texto, "busqueda"));
    }
    if (ordenarPor.value !== "Destacados") {
        zona.appendChild(crearChip("Orden: " + ordenarPor.value, "orden"));
    }
}

function quitarFiltro(tipo) {
    if (tipo === "categoria") {
        categoriaElegida = "todos";
        for (var i = 0; i < pestanas.length; i++) {
            if (pestanas[i].getAttribute("data-categoria") === "todos") {
                pestanas[i].classList.add("activa");
                pestanas[i].setAttribute("aria-pressed", "true");
            } else {
                pestanas[i].classList.remove("activa");
                pestanas[i].setAttribute("aria-pressed", "false");
            }
        }
    }
    if (tipo === "color") {
        filtroColor.value = "Todos";
    }
    if (tipo === "busqueda") {
        buscador.value = "";
    }
    if (tipo === "orden") {
        ordenarPor.value = "Destacados";
        ordenarProductos();
        pintarCatalogo();
        return;
    }
    aplicarFiltros();
}

function ordenarProductos() {
    for (var i = 0; i < productos.length; i++) {
        for (var j = 0; j < productos.length - 1; j++) {
            var cambiar = false;
            if (ordenarPor.value === "Menor precio" && productos[j].precio > productos[j + 1].precio) {
                cambiar = true;
            }
            if (ordenarPor.value === "Mayor precio" && productos[j].precio < productos[j + 1].precio) {
                cambiar = true;
            }
            if (ordenarPor.value === "Destacados" && productos[j].id > productos[j + 1].id) {
                cambiar = true;
            }
            if (cambiar === true) {
                var temporal = productos[j];
                productos[j] = productos[j + 1];
                productos[j + 1] = temporal;
            }
        }
    }
}

if (catalogo !== null) {
    var peticion = new XMLHttpRequest();
    peticion.open("GET", "datos/productos.json", true);
    peticion.onreadystatechange = function () {
        if (peticion.readyState === 4) {
            if (peticion.status === 200) {
                productos = JSON.parse(peticion.responseText);
                document.getElementById("estado-catalogo").hidden = true;
                pintarCatalogo();
            } else {
                document.getElementById("estado-catalogo").textContent =
                    "No se han podido cargar los productos. Abre la página con Live Server " +
                    "(o súbela a tu servidor): el navegador no deja leer el JSON abriendo el archivo directamente.";
            }
        }
    };
    peticion.send();
}

for (var i = 0; i < pestanas.length; i++) {
    pestanas[i].addEventListener("click", function () {
        for (var j = 0; j < pestanas.length; j++) {
            pestanas[j].classList.remove("activa");
            pestanas[j].setAttribute("aria-pressed", "false");
        }
        this.classList.add("activa");
        this.setAttribute("aria-pressed", "true");
        categoriaElegida = this.getAttribute("data-categoria");
        aplicarFiltros();
    });
}

var botonFiltros = document.getElementById("btn-filtros");
var panelFiltros = document.getElementById("panel-filtros");
if (botonFiltros !== null && panelFiltros !== null) {
    botonFiltros.addEventListener("click", function () {
        if (panelFiltros.classList.contains("abierto")) {
            panelFiltros.classList.remove("abierto");
            botonFiltros.setAttribute("aria-expanded", "false");
        } else {
            panelFiltros.classList.add("abierto");
            botonFiltros.setAttribute("aria-expanded", "true");
        }
    });
}

if (catalogo !== null) {
    ordenarPor.addEventListener("change", function () {
        ordenarProductos();
        pintarCatalogo();
    });
    filtroColor.addEventListener("change", aplicarFiltros);
    buscador.addEventListener("input", aplicarFiltros);
    buscador.addEventListener("keydown", function (evento) {
        if (evento.key === "Enter") {
            evento.preventDefault();
            aplicarFiltros();
        }
    });
    document.getElementById("boton-buscar").addEventListener("click", aplicarFiltros);
}
