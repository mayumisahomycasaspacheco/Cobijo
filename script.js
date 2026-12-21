const form = document.getElementById("form-correo");
const mensaje = document.getElementById("mensaje");

form.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const correo = document.getElementById("correo").value.trim();

    if (correo === "") {
        mensaje.textContent = "Escribe tu correo para anotarte.";
        return;
    }

    mensaje.textContent = "¡Gracias! Te escribiremos pronto.";
    form.reset();
});