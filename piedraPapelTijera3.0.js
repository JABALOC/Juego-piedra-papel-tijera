const inputNombre = document.getElementById("nombre");
const cambioLabel = document.getElementById("label_numero");
const inputNumero = document.getElementById("numero");
const errorNombre = document.getElementById("error_nombre");
const errorNumero = document.getElementById("error_numero");
const piedra = document.getElementById("opcion_piedra");
const papel = document.getElementById("opcion_papel");
const tijera = document.getElementById("opcion_tijera");
const botonJugar = document.getElementById("jugar");
const botonYa = document.getElementById("boton_ya");
const botonReset = document.getElementById("boton_reset");
const partidaActual = document.getElementById("partida_actual");
const totalPartidas = document.getElementById("total_partidas");

let victorias = 0;
let derrotas = 0;
let partidasJugadas = 0;

habilitarOpciones = () => {
    piedra.classList.remove("opcion_deshabilitada");
    papel.classList.remove("opcion_deshabilitada");
    tijera.classList.remove("opcion_deshabilitada");

    botonYa.disabled = false;
}

deshabilitarOpciones = () => {
    piedra.classList.remove("opcion_habilitada");
    papel.classList.remove("opcion_habilitaada");
    tijera.classList.remove("opcion_habilitada");

    piedra.classList.add("opcion_deshabilitada");
    papel.classList.add("opcion_deshabilitada");
    tijera.classList.add("opcion_deshabilitada");

    botonYa.disabled = true;
}

deshabilitarOpciones();

inputNombre.addEventListener("input", () => {
    const nombre = inputNombre.value.trim();
    if (nombre){
        cambioLabel.textContent = `¿Cuántas partidas quieres jugar, ${nombre}?`;
    } else {
        cambioLabel.textContent = `¿Cuántas partidas quieres jugar?`
    }
})

botonJugar.addEventListener("click", () => {
    const nombre = inputNombre.value.trim();
    const partidas = parseInt(inputNumero.value, 10);
    

    if ((nombre === "") || (isNaN(partidas)) || (partidas <= 0)){
        if (nombre === ""){
            errorNombre.textContent = "El nombre introducido no es válido";
            errorNombre.style.display = "inline";
        }
        if (isNaN(partidas) || (partidas <= 0)){
            errorNumero.textContent = "El número de partidas tiene que ser mayor que 0";
            errorNumero.style.display = "inline"
        }
    }else{
        errorNombre.style.display = "none";
        errorNumero.style.display = "none";
    }

    totalPartidas.textContent = partidas;
    partidaActual.textContent = 1;

    inputNombre.disabled = true;
    inputNumero.disabled = true;
    botonJugar.disabled = true;

    habilitarOpciones();
    elegirOpcion(piedra);
    
})

const elegirOpcion = (opcion) =>{
    piedra.classList.remove("opcion_habilitada");
    papel.classList.remove("opcion_habilitada");
    tijera.classList.remove("opcion_habilitada");
    opcion.classList.add("opcion_habilitada");
}

piedra.addEventListener("click", () => {
    if(piedra.classList.contains("opcion_deshabilitada")) return;
    elegirOpcion(piedra);
});
papel.addEventListener("click", () => {
    if(papel.classList.contains("opcion_deshabilitada")) return;
    elegirOpcion(papel);
});
tijera.addEventListener("click", () => {
    if(tijera.classList.contains("opcion_deshabilitada")) return;
    elegirOpcion(tijera);
});

const determinarGanador = (jugador, maquina) => {
    if (jugador === maquina){
        return "Empate";
    } 
    if (
        (jugador === "piedra" && maquina === "tijera") ||
        (jugador === "tijera" && maquina === "papel") ||
        (jugador === "papel" && maquina === "piedra")
    ) {
        return "Has ganado"
    } else {
        return "Has perdido"
    }
    
}

botonYa.addEventListener("click", () => {
    const opcionJugador = document.querySelector(".opcion_habilitada").id.replace("opcion_", "");
    const opcionesMaquina = ["piedra", "papel", "tijera"];
    const opcionMaquina = opcionesMaquina[Math.floor(Math.random() * opcionesMaquina.length)];
    const imagenMaquina = document.querySelector(".ya img");

    imagenMaquina.src = `img/${opcionMaquina}Ordenador.png`;

    const resultado = determinarGanador(opcionJugador, opcionMaquina);

    const nombreResultado = inputNombre.value.trim();
    const textoResultado = `${nombreResultado} ha sacado ${opcionJugador} - Máquina ha sacado ${opcionMaquina}. ${resultado}`;

    //Actualizar el historial de partidas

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

        //Mostrar mensaje de finalización

        const mensajeFinal = document.getElementById("mensaje_final");

        if (victorias > derrotas){
            mensajeFinal.textContent = "¡JUGADOR GANA!";
            mensajeFinal.style.color = "#155724";
        } else if (victorias < derrotas){
            mensajeFinal.textContent = "¡MÁQUINA GANA!";
            mensajeFinal.style.color = "#f00b0b";
        } else {
            mensajeFinal.textContent = "¡EMPATE!";
            mensajeFinal.style.color = "#383d41";
        }
        mensajeFinal.style.display = "block";
    } else {
        //Si quedan partidas, habilitar opciones
        habilitarOpciones();
    }
    
});

botonReset.addEventListener("click", () => {
    inputNombre.value = "";
    inputNumero.value = "";
    cambioLabel.textContent = "¿Cuántas partidas quieres jugar?";
    errorNombre.style.display = "none";
    errorNumero.style.display = "none";

    deshabilitarOpciones();

    const historial = document.getElementById("historial");
    historial.innerHTML = "";

    partidasJugadas = 0;
    partidaActual.textContent = 1;

    inputNombre.disabled = false;
    inputNumero.disabled = false;
    botonJugar.disabled = false;

    const mensajeFinal = document.getElementById("mensaje_final");
    mensajeFinal.style.display ="none";
})
