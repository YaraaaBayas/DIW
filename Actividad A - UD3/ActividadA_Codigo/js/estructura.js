document.querySelectorAll("details").forEach(function (item) {
    item.addEventListener("toggle", function () {
        if (item.open) {
            document.querySelectorAll("details").forEach(function (d) {
                if (d !== item) d.open = false;
            });
        }
    });
});

const btnMenu = document.getElementById("menu-btn");
const contenidoMenu = document.getElementById("menu-contenido");

if (btnMenu && contenidoMenu) {
    btnMenu.addEventListener("click", function () {
        contenidoMenu.classList.toggle("abierto");
    });
}

const btnFiltros = document.getElementById("btn-filtros");
const panelFiltros = document.getElementById("panel-filtros");

if (btnFiltros && panelFiltros) {
    btnFiltros.addEventListener("click", function () {
        panelFiltros.classList.toggle("abierto");
    });
}

document.querySelectorAll(".boton-girar").forEach(function (boton) {
    boton.addEventListener("click", (e) => {
        e.preventDefault();
        const tarjeta = boton.closest(".producto");
        if (tarjeta) {
            tarjeta.classList.toggle("volteada");
        }
    });
});

const formulario = document.getElementById("formulario");
if (formulario) {
    formulario.addEventListener("submit", (e) => {
        e.preventDefault();
        const correo = document.getElementById("correo");
        const contrasena = document.getElementById("contrasena");
        const mensajeEstado = document.getElementById("mensaje");

        if (!correo || !contrasena || !mensajeEstado) return;

        if (!correo.value.includes("@")) {
            mensajeEstado.textContent = "El correo debe incluir '@'.";
            mensajeEstado.className = "aviso-error";
            return;
        }

        if (contrasena.value.trim().length < 4) {
            mensajeEstado.textContent = "La contraseña debe tener al menos 4 caracteres.";
            mensajeEstado.className = "aviso-error";
            return;
        }

        mensajeEstado.textContent = "¡Has iniciado sesión!";
        mensajeEstado.className = "aviso-correcto";
    });
}