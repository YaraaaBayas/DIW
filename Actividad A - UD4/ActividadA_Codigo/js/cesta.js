function leerGuardado(nombre) {
    var texto = localStorage.getItem(nombre);
    if (texto === null) {
        return null;
    }
    return JSON.parse(texto);
}

function guardar(nombre, dato) {
    localStorage.setItem(nombre, JSON.stringify(dato));
}

function mostrar(elemento, seVe) {
    if (seVe === true) {
        elemento.classList.remove("oculta");
        elemento.hidden = false;
    } else {
        elemento.classList.add("oculta");
        elemento.hidden = true;
    }
}

var cesta = leerGuardado("sorpresas-cesta");
if (cesta === null) {
    cesta = [];
}
var favoritos = leerGuardado("sorpresas-favoritos");
if (favoritos === null) {
    favoritos = [];
}

function esFavorito(id) {
    for (var i = 0; i < favoritos.length; i++) {
        if (favoritos[i].id === id) {
            return true;
        }
    }
    return false;
}

function quitarDeLista(lista, id) {
    var listaNueva = [];
    for (var i = 0; i < lista.length; i++) {
        if (lista[i].id !== id) {
            listaNueva.push(lista[i]);
        }
    }
    return listaNueva;
}

function actualizarContadores() {
    var unidades = 0;
    for (var i = 0; i < cesta.length; i++) {
        unidades = unidades + cesta[i].cantidad;
    }
    document.getElementById("contador-favoritos").textContent = favoritos.length;
    document.getElementById("contador-cesta").textContent = unidades;
}

function avisar(texto) {
    var aviso = document.getElementById("aviso-accion");
    if (aviso !== null) {
        aviso.textContent = texto;
    }
}

function anadirACesta(producto) {
    var encontrado = false;
    for (var i = 0; i < cesta.length; i++) {
        if (cesta[i].id === producto.id) {
            cesta[i].cantidad = cesta[i].cantidad + 1;
            encontrado = true;
        }
    }
    if (encontrado === false) {
        cesta.push({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            imagen: producto.imagen,
            alt: producto.alt,
            cantidad: 1
        });
    }
    guardar("sorpresas-cesta", cesta);
    actualizarContadores();
    avisar("Añadido a la cesta: " + producto.nombre + ".");
}

function pintarBotonFavorito(boton, id) {
    if (esFavorito(id) === true) {
        boton.textContent = "♥ En favoritos";
        boton.classList.add("activa");
        boton.setAttribute("aria-pressed", "true");
    } else {
        boton.textContent = "♡ Favorito";
        boton.classList.remove("activa");
        boton.setAttribute("aria-pressed", "false");
    }
}

function alternarFavorito(producto) {
    if (esFavorito(producto.id) === true) {
        favoritos = quitarDeLista(favoritos, producto.id);
        avisar("Quitado de favoritos: " + producto.nombre + ".");
    } else {
        favoritos.push({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            imagen: producto.imagen,
            alt: producto.alt
        });
        avisar("Guardado en favoritos: " + producto.nombre + ".");
    }
    guardar("sorpresas-favoritos", favoritos);
    actualizarContadores();

    var botones = document.querySelectorAll(".boton-favorito");
    for (var i = 0; i < botones.length; i++) {
        if (Number(botones[i].getAttribute("data-id")) === producto.id) {
            pintarBotonFavorito(botones[i], producto.id);
        }
    }
}

actualizarContadores();

var listaCesta = document.getElementById("lista-cesta");

function crearFilaCesta(producto) {
    var fila = document.createElement("li");
    fila.className = "fila-compra";
    fila.innerHTML =
        '<img src="' + producto.imagen + '" alt="' + producto.alt + '" class="img-compra">' +
        '<div class="datos-compra">' +
            "<h3>" + producto.nombre + "</h3>" +
            "<p>" + producto.precio + " € × " + producto.cantidad +
            " = <strong>" + producto.precio * producto.cantidad + " €</strong></p>" +
        "</div>" +
        '<div class="controles-cantidad">' +
            '<button type="button" class="boton-secundario boton-menos" aria-label="Quitar una unidad de ' + producto.nombre + '">−</button>' +
            "<span>" + producto.cantidad + "</span>" +
            '<button type="button" class="boton-secundario boton-mas" aria-label="Añadir una unidad de ' + producto.nombre + '">+</button>' +
            '<button type="button" class="boton-secundario boton-quitar">Quitar</button>' +
        "</div>";

    fila.querySelector(".boton-menos").addEventListener("click", function () {
        producto.cantidad = producto.cantidad - 1;
        if (producto.cantidad === 0) {
            cesta = quitarDeLista(cesta, producto.id);
        }
        guardar("sorpresas-cesta", cesta);
        pintarCesta();
    });
    fila.querySelector(".boton-mas").addEventListener("click", function () {
        producto.cantidad = producto.cantidad + 1;
        guardar("sorpresas-cesta", cesta);
        pintarCesta();
    });
    fila.querySelector(".boton-quitar").addEventListener("click", function () {
        cesta = quitarDeLista(cesta, producto.id);
        guardar("sorpresas-cesta", cesta);
        pintarCesta();
    });

    return fila;
}

function pintarCesta() {
    mostrar(document.getElementById("cesta-vacia"), cesta.length === 0);
    mostrar(document.getElementById("zona-cesta"), cesta.length > 0);

    listaCesta.innerHTML = "";
    var suma = 0;
    for (var i = 0; i < cesta.length; i++) {
        listaCesta.appendChild(crearFilaCesta(cesta[i]));
        suma = suma + cesta[i].precio * cesta[i].cantidad;
    }
    document.getElementById("total-cesta").textContent = suma + " €";
    actualizarContadores();
}

if (listaCesta !== null) {
    pintarCesta();
    document.getElementById("vaciar-cesta").addEventListener("click", function () {
        cesta = [];
        guardar("sorpresas-cesta", cesta);
        pintarCesta();
    });
}

var listaFavoritos = document.getElementById("lista-favoritos");
function crearFilaFavorito(producto) {
    var fila = document.createElement("li");
    fila.className = "fila-compra";
    fila.innerHTML =
        '<img src="' + producto.imagen + '" alt="' + producto.alt + '" class="img-compra">' +
        '<div class="datos-compra">' +
            "<h3>" + producto.nombre + "</h3>" +
            "<p>" + producto.precio + " €</p>" +
        "</div>" +
        '<div class="controles-cantidad">' +
            '<button type="button" class="boton-secundario boton-a-cesta">Añadir a la cesta</button>' +
            '<button type="button" class="boton-secundario boton-quitar">Quitar</button>' +
        "</div>";

    fila.querySelector(".boton-a-cesta").addEventListener("click", function () {
        anadirACesta(producto);
    });
    fila.querySelector(".boton-quitar").addEventListener("click", function () {
        favoritos = quitarDeLista(favoritos, producto.id);
        guardar("sorpresas-favoritos", favoritos);
        pintarFavoritos();
        avisar("Quitado de favoritos: " + producto.nombre + ".");
    });

    return fila;
}

function pintarFavoritos() {
    mostrar(document.getElementById("favoritos-vacio"), favoritos.length === 0);
    mostrar(document.getElementById("zona-favoritos"), favoritos.length > 0);

    listaFavoritos.innerHTML = "";
    for (var i = 0; i < favoritos.length; i++) {
        listaFavoritos.appendChild(crearFilaFavorito(favoritos[i]));
    }
    actualizarContadores();
}

if (listaFavoritos !== null) {
    pintarFavoritos();
}
