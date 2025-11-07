const inputNombre = document.getElementById("nombre");
const inputNumero = document.getElementById("numero");
const botonJugar = document.getElementById("jugar");
const botonYa = document.getElementById("boton_ya");
const botonReset = document.getElementById("boton_reset");
const partidaActual = document.getElementById("partida_actual");
const totalPartidas = document.getElementById("total_partidas");
const errorNombre = document.getElementById("error_nombre");
const errorNumero = document.getElementById("error_numero");
const piedra = document.getElementById("opcion_piedra");
const papel = document.getElementById("opcion_papel");
const tijera = document.getElementById("opcion_tijera");

let victorias = 0;
let derrotas = 0;


let partidasJugadas = 0;

//Función para habilitar las opciones y el botón "¡YA!"
const habilitarOpcionesYBotonYA = () => {
    piedra.classList.remove("opcion_deshabilitada");
    papel.classList.remove("opcion_deshabilitada");
    tijera.classList.remove("opcion_deshabilitada");
    botonYa.disabled = false;
};

//Función para deshabilitar las opciones y el botón "¡YA!"
/* Declaramos una función llamada deshabilitarOpciones usando una 
función flecha. Esta función no recibe parámetros y será utilizada para
deshabilitar todas las opciones */
const deshabilitarOpcionesYBotonYA = () => {
    piedra.classList.add("opcion_deshabilitada");
    papel.classList.add("opcion_deshabilitada");
    tijera.classList.add("opcion_deshabilitada");
    botonYa.disabled = true;

    /* piedra.classList.remove("opcion_seleccionada") elimina la clase 
    opcion_seleccionada de la imagen asociada con "piedra". Esto asegura
    que cualquier opciónpreviamente seleccionada deje de estarlo */
    
    piedra.classList.remove("opcion_seleccionada");
    papel.classList.remove("opcion_seleccionada");
    tijera.classList.remove("opcion_seleccionada");
};

deshabilitarOpcionesYBotonYA();

/*Agregar evento al botón "¡JUGAR!"
* botonJugar es la constante que apunta al botón ¡JUGAR!
* addEventListener("click", ...) Es un método que añade un event listener
o "escuchador de eventos" al elemento especificado
* "click" es el tipo de evento que queremos escuchar. Este evento se activa
cada vez que el usuario hace click en el botón
* () => {...} es una función de flecha que se ejecuta cuando el evento de 
click ocurre. Esta función define que ocurre cuando el botón es presionado
*/
botonJugar.addEventListener("click", () => {
    /*
    * inputNombre.value Obtiene el valor que el usuario ha ingresado en 
    inputNombre y lo almacena en nombre
    * .trim() elimina los espacios en blanco al principio y final del texto */
    //CAPTURA DEL NOMBRE DE JUGADOR
    const nombre = inputNombre.value.trim();
    //CAPTURA DEL NUMERO DE PARTIDAS
    const partidas = parseInt(inputNumero.value, 10);

    //Restablecer mensajes de error y desactivar elementos
    //oculta los mensajes de errorNombre y errorNumero
    errorNombre.style.display = "none"
    errorNumero.style.display = "none"

    //VALIDACION DATOS ENTRADA
    if(nombre === "" || isNaN(partidas) || partidas <= 0){
        if(nombre === ""){
            errorNombre.textContent = "Por favor, introduce un nombre válido"
            errorNombre.style.display = "inline"
        }
        if(isNaN(partidas) || partidas <= 0){
            errorNumero.textContent = "Por favor, introduce un número de partidas mayor que 0"
            errorNumero.style.display = "inline"
        }

        //Desactivar las opciones y el botón "¡YA!" si los datos no son validos
        deshabilitarOpcionesYBotonYA();
        return;
    }

    //Habilitar las opciones y el botón "¡YA!" despues de validar la entrada

    habilitarOpcionesYBotonYA();

    //Establecer la opción predeterminada como piedra
    seleccionarOpcion(piedra)
    
    /*totalPartidas.textContent modifica el contenido de texto del
    elemento con el id="total_partidas" y lo establece al número de 
    partidas que el usuario ha introducido" */
    totalPartidas.textContent = partidas;
    /*partidaActual.textContent modifica el contenido de texto del
    elemento con el id="partida_actual" y lo establece en 1, ya que 
    la primera partida está comenzando */
    partidaActual.textContent = 1;

    //Desactivar los campos de entrada y el botón JUGAR
    inputNombre.disabled = true;
    inputNumero.disabled = true;
    botonJugar.disabled = true;

});

//Función para seleccionar una opción

/* Declara una función flecha llamada seleccionarOpcion que toma un 
parámetro opcion. Este parámetro representará el elemento HTML de la 
imagen que ha sido seleccionada (piedra, papel o tijera) */
const seleccionarOpcion = (opcion) => {
    // Quitar cualquier selección previa
    piedra.classList.remove("opcion_seleccionada");
    papel.classList.remove("opcion_seleccionada");
    tijera.classList.remove("opcion_seleccionada");

    // Marcar la opción seleccionada
    opcion.classList.add("opcion_seleccionada");

    // Habilitar el botón "¡YA!" ahora que hay una selección válida
    botonYa.disabled = false;
};

//Configurar los eventos de click
/* piedra.addEventListener("click", () => seleccionarOpcion(piedra))
Añade un evento de tipo click al elemtno asociado con "piedra" */
piedra.addEventListener("click", () => {
    if (piedra.classList.contains("opcion_deshabilitada")) return;
    seleccionarOpcion(piedra);
});
papel.addEventListener("click", () => {
    if (papel.classList.contains("opcion_deshabilitada")) return;
    seleccionarOpcion(papel);
});
tijera.addEventListener("click", () => {
    if (tijera.classList.contains("opcion_deshabilitada")) return;
    seleccionarOpcion(tijera);
});


//Establecer opción predeterminada
if (botonYa.disabled === false){
    seleccionarOpcion(piedra)
}

//Función para determinar ganador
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

// Configurar el evento de click en el botón de "¡YA!"
botonYa.addEventListener("click", () => {
    //Obtener la opción seleccionada por el jugador
    const opcionJugador = document.querySelector(".opcion_seleccionada").id.replace("opcion_", "");

    const opcionesMaquina = ["piedra", "papel", "tijera"];
    const opcionMaquina = opcionesMaquina[Math.floor(Math.random() * opcionesMaquina.length)];

    //obtener la opción seleccionada por la máquina
    const imagenMaquina = document.querySelector(".juego img");
    /* `img/${opcionMaquina}Ordenador.png` esto concatena la ruta de la
    carpeta img/ con el nombre de la opción de la máquina y el sufijo
    ordenador.png */
    imagenMaquina.src = `img/${opcionMaquina}Ordenador.png`

    //Determinar al ganador
    const resultado = determinar_ganador(opcionJugador, opcionMaquina);

    //Crear el texto de la partida 
    const nombreResultado = inputNombre.value.trim();
    const textoResultado = `${nombreResultado} ha sacado ${opcionJugador} - Máquina ha sacado ${opcionMaquina}. ${resultado}`;

    //Actualizar historial de partidas
    const historial = document.getElementById("historial");
    const nuevoResultado = document.createElement("li")
    nuevoResultado.textContent = textoResultado;
    historial.appendChild(nuevoResultado)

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

    //incrementar el contador de partidas jugadas
    partidasJugadas++;
    partidaActual.textContent = partidasJugadas; 

    //Comprobar si se han jugado todas las partidas
    const totalPartidasValor = parseInt(totalPartidas.textContent, 10);
    if (partidasJugadas >= totalPartidasValor){
        /*Desactivar las opciones y el botón "¡YA!" cuando se 
        complete el número de partidas*/
        deshabilitarOpcionesYBotonYA();

        //Mostrar el mensaje de finalización
        const mensajeFinal = document.getElementById("mensaje_final");
        if (victorias > derrotas) {
            mensajeFinal.textContent = "¡JUGADOR GANA!";
            mensajeFinal.style.color = "#155724";
        } else if (derrotas > victorias) {
            mensajeFinal.textContent = "¡MÁQUINA GANA!";
            mensajeFinal.style.color = "#f00b0b";
        } else {
            mensajeFinal.textContent = "¡EMPATE!";
            mensajeFinal.style.color = "#383d41";
        }
        mensajeFinal.style.display = "block";
    }else{
        //Si quedan partidas, habilitar nuevamente las opciones
        habilitarOpcionesYBotonYA();
    } 
});
//Botón de reset
botonReset.addEventListener("click", () => {
    //Restablecer los campos de entrada
    inputNombre.value = "";
    inputNumero.value = "";
    errorNombre.style.display = "none";
    errorNumero.style.display = "none";

    //Desactivar las opciones y el botón "¡YA!" si se hace reset
    deshabilitarOpcionesYBotonYA();

    //Limpiar el historial de partidas
    const historial = document.getElementById("historial");
    historial.innerHTML = ""; //Elimina todos los elementos li del historial

    //Restablecer el control de partidas jugadas
    partidasJugadas = 0;
    partidaActual.textContent = 1;

    //Habilitar los campos de entrada y el botón "JUGAR"
    inputNombre.disabled = false;
    inputNumero.disabled = false;
    botonJugar.disabled = false;

    //Asegurarse de que el mensaje final y las opciones estén ocultos
    const mensajeFinal = document.getElementById("mensaje_final");
    mensajeFinal.style.display = "none"
});