// Seleccionamos los elementos del HTML
const boton = document.getElementById('miBoton');
const titulo = document.getElementById('titulo');

// Agregamos una función que se ejecuta al hacer clic
boton.addEventListener('click', function() {
    titulo.innerText = "¡El botón ha sido presionado!";
    titulo.style.color = "red";
});