
let numeroSecreto = 0;
let intentos = 0;
let ListaNumerosSorteados = [];
let numeroMAximo = 10;


function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto ;
    return;
} 

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

    console.log(intentos);

    if(numeroDeUsuario === numeroSecreto){
        asignarTextoElemento('p', `Acertaste en ${intentos} ${(intentos ===1)? 'vez' : 'veces'}`);
        document.getElementById ('reiniciar').removeAttribute('disabled');

    } else{
        //el usuario no acerto
        if(numeroDeUsuario > numeroSecreto){
            asignarTextoElemento('p', "El numero Secreto es menor");
        } else {
            asignarTextoElemento('p', "El numero Secreto es mayor");
        } 
        intentos ++;
        limpiarCaja();

    }
    return;
}

function limpiarCaja() {
    let valorCaja = document.querySelector('#valorUsuario').value = '';
    
}

function generarNumeroSecreto() {
   let numeroGenerado =  Math.floor(Math.random()*numeroMAximo)+1;

   console.log(numeroGenerado);
   console.log(ListaNumerosSorteados);
    //si ya sorteamos todo s los numero

    if(ListaNumerosSorteados.length == numeroMAximo) {
        asignarTextoElemento('p', "ya se sortearon todos los numeros posibles" )
    } else {

            // si el nro generado esta incluido en la lista hago:
        if (ListaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();//me genera un nuevo numero secreto
        } else {//si no esta incluido en la lista
            ListaNumerosSorteados.push(numeroGenerado); //agrega a lista el nuevo numero generado
            return numeroGenerado;
        }
}
}
function condicionesIniciales () {
    asignarTextoElemento("h1", "Juego del Numero Secreto");
    asignarTextoElemento("p", `indica un numero del 1 al ${numeroMAximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}


function reiniciarJuego() {
    //limpiar la caja
    limpiarCaja();
    //indicar mensaje de intervalo de numeros,
    //generar el numero aleatorio 
    //iniciaizar el numero de intentos
    condicionesIniciales();
    //deshailitar el boton nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled','true');
    



}

condicionesIniciales();

