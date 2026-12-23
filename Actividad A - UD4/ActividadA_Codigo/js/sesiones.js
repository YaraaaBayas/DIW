var formulario = document.getElementById("formulario");
var formularioRegistro = document.getElementById("formulario-registro");
var mostrandoRegistro = false;


function cargarUsuarios(despues) {
    var peticion = new XMLHttpRequest();
    peticion.open("GET", "datos/sesiones.json", true);
    peticion.onreadystatechange = function () {
        if (peticion.readyState === 4) {
            var usuarios = [];
            if (peticion.status === 200) {
                usuarios = JSON.parse(peticion.responseText);
            }
            var creados = leerGuardado("sorpresas-usuarios");
            if (creados !== null) {
                for (var i = 0; i < creados.length; i++) {
                    usuarios.push(creados[i]);
                }
            }
            despues(usuarios);
        }
    };
    peticion.send();
}

function comprobarCorreoYContrasena(correo, contrasena, errorCorreo, errorContrasena) {
    var primerError = null;

    var partes = correo.value.trim().split("@");
    var correoBien = false;
    if (partes.length === 2 && partes[1].includes(".")) {
        correoBien = true;
    }
    if (correoBien === false) {
        errorCorreo.textContent = "Escribe un correo válido, por ejemplo nombre@correo.com.";
        correo.classList.add("campo-error");
        primerError = correo;
    }

    if (contrasena.value.trim().length < 4) {
        errorContrasena.textContent = "La contraseña debe tener al menos 4 caracteres.";
        contrasena.classList.add("campo-error");
        if (primerError === null) {
            primerError = contrasena;
        }
    }

    return primerError;
}

function limpiarError(campo, error) {
    campo.addEventListener("input", function () {
        error.textContent = "";
        campo.classList.remove("campo-error");
    });
}

function pintarSesion() {
    var panel = document.getElementById("panel-sesion");
    if (panel === null) {
        return;
    }
    var sesion = leerGuardado("sorpresas-sesion");
    var haySesion = false;
    if (sesion !== null && sesion.nombre) {
        haySesion = true;
    }

    mostrar(panel, haySesion);
    mostrar(formulario, haySesion === false && mostrandoRegistro === false);
    mostrar(formularioRegistro, haySesion === false && mostrandoRegistro === true);

    if (haySesion === true) {
        document.getElementById("saludo-sesion").textContent =
            "¡Hola, " + sesion.nombre + "! Sesión iniciada (" + sesion.correo + ")";
    }
}

function entrar(usuario) {
    guardar("sorpresas-sesion", { nombre: usuario.nombre, correo: usuario.correo });
    pintarSesion();
}


if (formulario !== null) {
    pintarSesion();

    var correo = document.getElementById("correo");
    var contrasena = document.getElementById("contrasena");
    var errorCorreo = document.getElementById("error-correo");
    var errorContrasena = document.getElementById("error-contrasena");
    var mensaje = document.getElementById("mensaje");
    limpiarError(correo, errorCorreo);
    limpiarError(contrasena, errorContrasena);

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault(); 
        mensaje.textContent = "";

        var primerError = comprobarCorreoYContrasena(correo, contrasena, errorCorreo, errorContrasena);
        if (primerError !== null) {
            mensaje.textContent = "Revisa los campos marcados antes de entrar.";
            mensaje.className = "aviso-error";
            primerError.focus();
            return;
        }

        cargarUsuarios(function (usuarios) {
            var encontrado = null;
            for (var i = 0; i < usuarios.length; i++) {
                var mismoCorreo = usuarios[i].correo.toLowerCase() === correo.value.trim().toLowerCase();
                var mismaContrasena = usuarios[i].contrasena === contrasena.value;
                if (mismoCorreo === true && mismaContrasena === true) {
                    encontrado = usuarios[i];
                }
            }
            if (encontrado === null) {
                mensaje.textContent = "Correo o contraseña incorrectos. Si no tienes cuenta, pulsa «Crear cuenta».";
                mensaje.className = "aviso-error";
            } else {
                mensaje.textContent = "";
                entrar(encontrado);
            }
        });
    });

    document.getElementById("cerrar-sesion").addEventListener("click", function () {
        localStorage.removeItem("sorpresas-sesion");
        mostrandoRegistro = false;
        pintarSesion();
    });
    document.getElementById("mostrar-registro").addEventListener("click", function () {
        mostrandoRegistro = true;
        pintarSesion();
        document.getElementById("nombre-registro").focus();
    });
    document.getElementById("mostrar-login").addEventListener("click", function () {
        mostrandoRegistro = false;
        pintarSesion();
        correo.focus();
    });
}

if (formularioRegistro !== null) {
    var nombreRegistro = document.getElementById("nombre-registro");
    var correoRegistro = document.getElementById("correo-registro");
    var contrasenaRegistro = document.getElementById("contrasena-registro");
    var errorNombre = document.getElementById("error-nombre-registro");
    var errorCorreoRegistro = document.getElementById("error-correo-registro");
    var errorContrasenaRegistro = document.getElementById("error-contrasena-registro");
    var mensajeRegistro = document.getElementById("mensaje-registro");
    limpiarError(nombreRegistro, errorNombre);
    limpiarError(correoRegistro, errorCorreoRegistro);
    limpiarError(contrasenaRegistro, errorContrasenaRegistro);

    formularioRegistro.addEventListener("submit", function (evento) {
        evento.preventDefault();
        mensajeRegistro.textContent = "";

        var primerError = comprobarCorreoYContrasena(
            correoRegistro, contrasenaRegistro, errorCorreoRegistro, errorContrasenaRegistro);
        if (nombreRegistro.value.trim().length < 2) {
            errorNombre.textContent = "Escribe tu nombre (mínimo 2 letras).";
            nombreRegistro.classList.add("campo-error");
            primerError = nombreRegistro;
        }
        if (primerError !== null) {
            mensajeRegistro.textContent = "Revisa los campos marcados antes de crear la cuenta.";
            mensajeRegistro.className = "aviso-error";
            primerError.focus();
            return;
        }

        cargarUsuarios(function (usuarios) {
            var yaExiste = false;
            for (var i = 0; i < usuarios.length; i++) {
                if (usuarios[i].correo.toLowerCase() === correoRegistro.value.trim().toLowerCase()) {
                    yaExiste = true;
                }
            }
            if (yaExiste === true) {
                errorCorreoRegistro.textContent = "Ya hay una cuenta con ese correo. Vuelve a «Iniciar sesión».";
                correoRegistro.classList.add("campo-error");
                correoRegistro.focus();
                return;
            }

            var nuevoUsuario = {
                nombre: nombreRegistro.value.trim(),
                correo: correoRegistro.value.trim(),
                contrasena: contrasenaRegistro.value
            };
            var creados = leerGuardado("sorpresas-usuarios");
            if (creados === null) {
                creados = [];
            }
            creados.push(nuevoUsuario);
            guardar("sorpresas-usuarios", creados);
            entrar(nuevoUsuario);
        });
    });
}
