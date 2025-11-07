const inputNombre = document.getElementById("nombre");
const inputNumero = document.getElementById("numero");
const cambioLabel = document.getElementById("labelNumero");
const botonJugar = document.getElementById("jugar");
const opcionPiedra = document.getElementById("opcion_piedra");
const opcionPapel = document.getElementById("opcion_papel");
const opcionTijera = document.getElementById("opcion_tijera");
const partidaActual = document.getElementById("partida_actual");
const totalPartidas = document.getElementById("total_partidas");
const botonYa = document.getElementById("ya");
const opcionOrdenador = document.getElementById("opcion_ordenador");
const botonReset = document.getElementById("reset");
const errorNombre = document.getElementById("error_nombre");
const errorPartidas = document.getElementById("error_partidas");

let victorias = 0;
let derrotas = 0;
let partidasJugadas = 0;

//Función que habilita las opciones y el botón YA

habilitarOpciones = () => {
    opcionPiedra.classList.remove("opcion_deshabilitada");
    opcionPapel.classList.remove("opcion_deshabilitada");
    opcionTijera.classList.remove("opcion_deshabilitada");

    botonYa.disabled = false;
}
//Función que deshabilita las opciones y el botón YA

deshabilitarOpciones = () => {
    opcionPiedra.classList.remove("opcion_seleccionada");
    opcionPapel.classList.remove("opcion_seleccionada");
    opcionTijera.classList.remove("opcion_seleccionada");

    opcionPiedra.classList.add("opcion_deshabilitada");
    opcionPapel.classList.add("opcion_deshabilitada");
    opcionTijera.classList.add("opcion_deshabilitada");

    botonYa.disabled = true;
}

deshabilitarOpciones();

 // Actualizar texto del label
 inputNombre.addEventListener("input", () => {
    const nombre = inputNombre.value.trim();
    if (nombre) {
        cambioLabel.textContent = `¿Cuántas partidas quieres jugar, ${nombre}?`;
    } else {
        cambioLabel.textContent = "¿Cuántas partidas quieres jugar?";
    }
})

//Agregar evento al botón JUGAR

botonJugar.addEventListener("click", () => {
    const nombre = inputNombre.value.trim();
    const partidas = parseInt(inputNumero.value, 10);

    errorNombre.style.display = "none";
    errorPartidas.style.display = "none";

    if (nombre === "" || isNaN(partidas) || partidas <= 0) {
        if (nombre === "") {
            errorNombre.textContent = "El nombre introducido no es correcto";
            errorNombre.style.display = "inline";
        }
        if (isNaN(partidas) || partidas <= 0) {
            errorPartidas.textContent = "El número introducido tiene que ser mayor que 0";
            errorPartidas.style.display = "inline";
        }
        return;
    }
    
    // Inicializar valores de partida
    partidaActual.textContent = 1;
    totalPartidas.textContent = partidas;

    // Deshabilitar entradas y botón JUGAR
    inputNombre.disabled = true;
    inputNumero.disabled = true;
    botonJugar.disabled = true;

    habilitarOpciones();

    seleccionarOpcion(opcionPiedra);
});


//Función para seleccionar una opción

const seleccionarOpcion = (opcion) => {
    console.log(`seleccionando opción: ${opcion.id}`);
    opcionPapel.classList.remove("opcion_seleccionada");
    opcionPiedra.classList.remove("opcion_seleccionada");
    opcionTijera.classList.remove("opcion_seleccionada");
    opcion.classList.add("opcion_seleccionada");
};
opcionPiedra.addEventListener("click", () =>{
    console.log("Click en la opción Piedra");
    if (opcionPiedra.classList.contains("opcion_deshabilitada")) return;
    seleccionarOpcion(opcionPiedra);
});
opcionPapel.addEventListener("click", () => {
    console.log("click en la opción papel");
    if (opcionPapel.classList.contains("opcion_deshabilitada")) return;
    seleccionarOpcion(opcionPapel);
});
opcionTijera.addEventListener("click", () =>{
    console.log("Click en la opción tijera");
    if (opcionTijera.classList.contains("opcion_deshabilitada")) return;
    seleccionarOpcion(opcionTijera);
});

//Determinar ganador

const determinar_ganador = (jugador, maquina) => {
    if (jugador === maquina){
        return "Empate"
    } 
    if (
        (jugador === "piedra" && maquina === "tijera") || 
        (jugador === "tijera" && maquina === "papel") || 
        (jugador === "papel" && maquina === "piedra")
    ) {
        return "Has ganado"
    } 
    return "Has perdido"
    
}

//Configurar botón YA

botonYa.addEventListener("click", () => {
    const opcionJugador = document.querySelector(".opcion_seleccionada").id.replace("opcion_", "");
    const opcionesMaquina = ["piedra", "papel", "tijera"];
    const opcionMaquina = opcionesMaquina[Math.floor(Math.random() * opcionesMaquina.length)];
    const imagenMaquina = document.querySelector(".eleccion_ordenador img");

    imagenMaquina.src = `img/${opcionMaquina}Ordenador.png`;

    const resultado = determinar_ganador(opcionJugador, opcionMaquina);

    const nombreResultado = inputNombre.value.trim();
    const textoResultado = `${nombreResultado} ha sacado ${opcionJugador} - Máquina ha sacado ${opcionMaquina}. ${resultado}`;

    //Actualizar historial de partidas

    const historial = document.getElementById("historial");
    const nuevoResultado = document.createElement("li");
    nuevoResultado.textContent = textoResultado;
    historial.appendChild(nuevoResultado);

    //Asignar la clase basada en el resultado

    if (resultado === "Has ganado"){
        victorias++;
        nuevoResultado.classList.add("resultado_ganado");
    } else if (resultado === "Has perdido"){
        derrotas++;
        nuevoResultado.classList.add("resultado_perdido");
    } else if (resultado === "Empate"){
        nuevoResultado.classList.add("resultado_empate");
    }

    //Incrementar el contador de partidas jugadas
    partidasJugadas++;
    partidaActual.textContent = partidasJugadas;

    //Incrementar el contador de las partidas jugadas
    const totalPartidasValor = parseInt(totalPartidas.textContent, 10);
    if (partidasJugadas >= totalPartidasValor){
        deshabilitarOpciones();
    

        //Mostrar el mensaje de finalización

        const mensajeFinal = document.getElementById("mensaje_final");
        if (victorias > derrotas){
            mensajeFinal.textContent = "¡JUGADOR GANA!";
            mensajeFinal.style.color = "#155724";
        } else if (victorias < derrotas){
            mensajeFinal.textContent = "¡MÁQUINA GANA!";
            mensajeFinal.style.color = "#f00b0b";
        } else{
            mensajeFinal.textContent = "¡EMPATE!";
            mensajeFinal.style.color = "#383d41";
        }
        mensajeFinal.style.display = "block";
    } else{
        //Si quedan partidas, habilitar nuevamente las opciones
        habilitarOpciones();
    }
})


//Botón Reset
botonReset.addEventListener("click", () => {
    inputNombre.value = "";
    inputNumero.value = "";
    cambioLabel.textContent = "¿Cuántas partidas quieres jugar?";
    errorNombre.style.display = "none";
    errorPartidas.style.display = "none";

    deshabilitarOpciones();

    const historial = document.getElementById("historial");
    historial.innerHTML = "";

    partidasJugadas = 0;
    partidaActual.textContent = 1;

    inputNombre.disabled = false;
    inputNumero.disabled = false;
    botonJugar.disabled = false;

    const mensajeFinal = document.getElementById("mensaje_final");
    mensajeFinal.style.display = "none";
})