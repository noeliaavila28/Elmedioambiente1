// Función 1: muestra un mensaje motivador
function mostrarMensaje() {
    alert("🌿 Cada acción cuenta. ¡Cuida el planeta hoy para tener un mejor mañana!");
}

// Función 2: cambia aleatoriamente el color de fondo
function cambiarColorFondo() {
    const colores = ["#e6f7e6", "#d4f1f4", "#fff5e6", "#f0e6ff", "#fef9e7"];
    const colorAleatorio = colores[Math.floor(Math.random() * colores.length)];
    document.body.style.backgroundColor = colorAleatorio;
}

