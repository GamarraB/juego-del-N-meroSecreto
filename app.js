/* ---- VERSIÓN FUNCIONAL PERO REPITIENDO CODIGO ----

let titulo = document.querySelector("h1");
titulo.innerText = "Juego del amigo secreto";

let parrafo = document.querySelector("p");
parrafo.innerText = "Indica un número del 1 al 10";

-----------------------------------------------------
*/

let numeroSecreto = 0;
let intentos = 1;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

function asignarTextElemento(elemento, texto) {
  let elementoHTML = document.querySelector(elemento);
  elementoHTML.innerText = texto;
}

/*--------------------------------------------------------- */
function condicionesIniciales() {
  asignarTextElemento("h1", "Juego del amigo secreto");
  asignarTextElemento("p", `Indica un número del 1 al ${numeroMaximo}`);
  numeroSecreto = generarNumeroSecreto();
  intentos = 1;
}
/*--------------------------------------------------------- */

function verificarIntento() {
  let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);

  if (numeroDeUsuario === numeroSecreto) {
    asignarTextElemento(
      "p",
      `Acertaste el número en solo ${intentos} ${
        intentos === 1 ? "intento" : "intentos"
      }` // MUY IMPORTANTE YA QUE NOS REDUCE MUCHAS LINEAS
    );

    document.getElementById("reiniciar").removeAttribute("disabled");
  } else {
    if (numeroDeUsuario > numeroSecreto) {
      asignarTextElemento("p", "El número secreto es menor");
    } else {
      asignarTextElemento("p", "El número secreto es mayor");
    }

    intentos++;
    limpiarCaja();
  }
  return;
}

function limpiarCaja() {
  document.querySelector("#valorUsuario").value = "";
}

function generarNumeroSecreto() {
  let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;
  /* ----- ESTO ES PARA QUE EL NÚMERO NO SE REPITA CON EL ANTERIOR -----
  // Si ya sorteamos todos lo número
  if (listaNumerosSorteados.length == numeroMaximo) {
    asignarTextElemento("p", "Ya se sortearon todos los números posibles");
  } else {
    // Si el número generado esta incluido en la lista, hace un proceso distinto
    if (listaNumerosSorteados.includes(numeroGenerado)) {
      return generarNumeroSecreto();
    } else {
      listaNumerosSorteados.push(numeroGenerado);
      return numeroGenerado;
    }
  } */
  return numeroGenerado;
}
function reiniciarJuego() {
  // limpiar caja
  limpiarCaja();
  // Indicar mensaje de intervalo de números
  // Generar el número aleatorio
  // Inicializar el número intentos
  condicionesIniciales();
  // Deshabilitar el botón de nuevo juego
  document.querySelector("#reiniciar").setAttribute("disabled", "true");
}

condicionesIniciales();
