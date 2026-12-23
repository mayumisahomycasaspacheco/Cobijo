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

const panel = document.getElementById("panel-que-es");
const botonCarta = document.querySelector(".botones a:first-child");

botonCarta.addEventListener("click", function (e) {
    e.preventDefault();
    panel.hidden = !panel.hidden;
});

panel.querySelector(".cerrar").addEventListener("click", function () {
    panel.hidden = true;
});