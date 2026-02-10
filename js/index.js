// Definicion de una variable con let
let Nombre = "Angelica";

//Modificacion de una variable que ya existe
nombre = "Maria";

const PI = 3.14;
let numero = 12;
let numeroString = "20";
let booleano = true;

console.log("Resultado de numero + numeroString:", numero + numeroString);

console.log(
  "Resultado de numero + parseInt(numeroString):",
  numero + parseInt(numeroString),
);
console.log(" resultado de numero - numeroString:", numero - numeroString);

/*------------------------------------------------------------------------------*/
let entradaImput = prompt("Ingrese su nombre:");

console.log("Ingresaste: ", entradaImput);

//Simil f-strings para interpolar variables
alert(`Ingresaste: ${entradaImput} - Bienvenido! `);
