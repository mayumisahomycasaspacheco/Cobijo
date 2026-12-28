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

const botones = document.querySelectorAll(".botones a");
const paneles = document.querySelectorAll(".panel");

function conectar(boton, panel) {
    boton.addEventListener("click", function (e) {
        e.preventDefault();
        const estabaCerrado = panel.hidden;
        paneles.forEach(function (p) {
            p.hidden = true;
        });
        panel.hidden = !estabaCerrado;
    });
}

conectar(botones[0], document.getElementById("panel-que-es"));
conectar(botones[1], document.getElementById("panel-como"));
conectar(botones[2], document.getElementById("panel-faq"));

document.querySelectorAll(".cerrar").forEach(function (b) {
    b.addEventListener("click", function () {
        b.closest(".panel").hidden = true;
    });
});

const botonPremios = document.getElementById("boton-premios");
const premios = document.querySelectorAll(".premio");

botonPremios.addEventListener("click", function (e) {
    e.preventDefault();
    premios.forEach(function (p) {
        p.classList.toggle("visible");
    });
});