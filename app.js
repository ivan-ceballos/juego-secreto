let numeroSecreto = 0;
let intentos = 0;
let numerosGenerados = [];
const numeroMaximo = 10;



function asignarTextoElemento(elemento, texto) {
    const elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    intentos++;
    const numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `Acertaste el número secreto en ${intentos} ${(intentos === 1) ? 'intento' : 'intentos'}`);
        habilitarBotonReiniciar();
    } else {
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p', 'El número secreto es menor');
        } else {
            asignarTextoElemento('p', 'El número secreto es mayor');
        }
        limpiarCaja();
    }
    return;
}

function limpiarCaja() {
    document.getElementById('valorUsuario').value = '';
}

function generarNumeroSecreto() {
    return Math.floor(Math.random()*numeroMaximo)+1;
}

function habilitarBotonReiniciar() {
    document.getElementById('reiniciar').removeAttribute('disabled');
}

function deshabilitarBotonReiniciar() {
    document.getElementById('reiniciar').setAttribute('disabled', true);
}

function generarNumeroSecreto() {
    const numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    if (numerosGenerados.length == numeroMaximo) {
        asignarTextoElemento('p', 'Ya se sortearon todos los numeros posibles');
    } else {
        if (numerosGenerados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        } else {
            numerosGenerados.push(numeroGenerado);
            return numeroGenerado;
        }
    }    
}

function condicionesIniciales() {
    asignarTextoElemento('h1','Juego del número secreto!');
    asignarTextoElemento('p',`Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 0;
}

function reiniciarJuego() {
    limpiarCaja();
    condicionesIniciales();
    deshabilitarBotonReiniciar();
}

condicionesIniciales();