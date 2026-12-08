const formulario = document.querySelector("form");

formulario.addEventListener("submit", (e) => {
    const email = document.querySelector("#email");
    const errorEmail = document.querySelector("#error-email");

    if (!email.value.includes("@")) {
        e.preventDefault();
        errorEmail.textContent = "Correo inválido: debe incluir '@'.";
        errorEmail.classList.add("visible");
    } else {
        errorEmail.textContent = "";
        errorEmail.classList.remove("visible");
    }
});