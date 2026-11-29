//--Actividad C1--
//Mostrar mensajes por consola
console.log("app.js conectado");

const encabezado = document.querySelector("header");
const productos = document.querySelectorAll(".producto");

console.log(productos.length);

let numTarjetas = document.getElementById("numTarjetas");
numTarjetas.textContent = `Nº de tarjetas: ${productos.length}`;


//Añadir evento al botón "btnCambio" para cambiar h1:
const titulo = document.querySelector("h1");
document.getElementById("btnCambio").addEventListener("click", () => {
    const nuevoTexto = document.getElementById("nuevoTitulo").value;
    titulo.textContent = nuevoTexto;
});

//Añadir evento al botón "btnReiniciar" para volver al h1 original:
const fondo = document.querySelector(".actividadC1_ud4");
document.getElementById("btnReiniciar").addEventListener("click", () => {
    titulo.textContent = "Mi página web";
    fondo.className = "actividadC1_ud4";
});

//Añadir evento al botón "btnColor" para cambiar el fondo de color:
document.getElementById("btnColor").addEventListener("click", () => {
    fondo.classList.toggle("destacado");
});


//--Actividad C2--
//Añadir un contador de clicks:
const btn = document.getElementById("btn");
const clicks = document.getElementById("clicks");
let c = 0;
btn.addEventListener("click", tocarBoton);
function tocarBoton() {
    console.log("Has hecho un click");
    c++;
    clicks.textContent = c;
}

//Añadir evento "mouseover" a un elemento:
const cuadrado = document.getElementById("cuadrado");
const contCuadrado = document.getElementById("contCuadrado");
let c2 = 0;
cuadrado.addEventListener("mouseover", tocarCuadrado);
function tocarCuadrado() {
    c2++;
    console.log(c2)
    contCuadrado.textContent = (c2 === 1) ? "1 vez" : `${c2} veces`;
}


//--Actividad C3--
//Añadir elemento para mostrar el menú desplegable:
document.querySelector(".btn-hamburguesa").addEventListener("click", () => {
    const menu = document.querySelector(".menu");
    menu.classList.toggle("abierto");
});


//--Actividad C4--
//Añadir evento para tener solo 1 desplegable a la vez:
document.querySelectorAll("details").forEach(item => {
    item.addEventListener("toggle", () => {
        if (item.open) {
            document.querySelectorAll("details").forEach(elemento => {
                if (elemento !== item) elemento.open = false;
            })
        }
    });
}); 
