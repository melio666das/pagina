function mostrarSeccion(seccion) {
    let secciones = document.querySelectorAll(".seccion");
    secciones.forEach(sec => sec.classList.remove("activa"));

    document.getElementById(seccion).classList.add("activa");
}

function jugar() {
    let numero = document.getElementById("numero").value;
    let secreto = Math.floor(Math.random() * 10) + 1;

    if (numero == secreto) {
        document.getElementById("resultado").innerHTML = "🎉 ¡Ganaste!";
    } else {
        document.getElementById("resultado").innerHTML = "❌ Era " + secreto;
    }
}