const botonModoOscuro = document.getElementById("toggle-theme");
const icono = document.getElementById("theme-icon");
console.log(botonModoOscuro);
console.log(icono);

botonModoOscuro.addEventListener("click", function() {

    document.body.classList.toggle("modo-oscuro");

    if (document.body.classList.contains("modo-oscuro")) {
        // Modo oscuro: mostrar sol
        icono.classList.replace("fa-moon", "fa-sun");
    } else {
        // Modo claro: mostrar luna
        icono.classList.replace("fa-sun", "fa-moon");
    }

});

const botonHamburguesa = document.getElementById('menu-hamburguesa');
const navMenu = document.getElementById('navegacion');
const iconoHamburguesa = botonHamburguesa.querySelector('i');
const enlaces = navMenu.querySelectorAll('a');

botonHamburguesa.addEventListener('click', () => {
    const abierto = navMenu.classList.toggle('activo');
    botonHamburguesa.setAttribute('aria-expanded', abierto);

    if (abierto) {
        iconoHamburguesa.classList.replace('fa-bars', 'fa-xmark');
    } else {
        iconoHamburguesa.classList.replace('fa-xmark', 'fa-bars');
    }
});

enlaces.forEach(enlace => {
    enlace.addEventListener('click', () => {
        navMenu.classList.remove('activo');
        botonHamburguesa.setAttribute('aria-expanded', 'false');
        iconoHamburguesa.classList.replace('fa-xmark', 'fa-bars');
    });
});


const botonMusica = document.getElementById("boton-musica");
const musica = document.getElementById("musica-fondo");
const iconoMusica = document.getElementById("icono-musica");

let reproduciendo = false;

botonMusica.addEventListener("click", function() {

    if (reproduciendo) {
        musica.pause();
        iconoMusica.src = "assets/images/musicaon.png";
        botonMusica.setAttribute("aria-label", "Activar música");
        reproduciendo = false;

    } else {
        musica.play();
        iconoMusica.src = "assets/images/musicaoff.png";
        botonMusica.setAttribute("aria-label", "Desactivar música");
        reproduciendo = true;
    }

});