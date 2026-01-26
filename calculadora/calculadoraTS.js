"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function sumarTS() {
    let n1 = document.getElementById('n1').valueAsNumber;
    let n2 = document.getElementById('n2').value;
    let resultado = (n1) + parseFloat(n2);
    document.getElementById('resultado').innerHTML = "El resultado es:" + resultado.toString();
}
//PRACTICA GENERAL DE LA SINTAXIS
let suma = 0;
let n1 = [1, 2, 4,];
//let lista:string|boolean|number|string[]=['hola'];
let n2 = 10;
n1.forEach(e => {
    suma = e + n2;
    console.log("número 1:" + e + "número 2:" + n2 + "=" + suma);
});
let multiplicacion = 1;
let listaNum = [2, 10, 19, 9, 78];
listaNum.forEach(e => {
    multiplicacion *= e;
    console.log("El número:" + e + " " + esPrimo(e));
});
console.log("La Multiplicación es:" + multiplicacion);
function esPrimo(n) {
    if (n <= 1)
        return "No es primo";
    if (n === 2)
        return "Es primo";
    let raiz = Math.sqrt(n);
    for (let i = 2; i <= raiz; i++) {
        if (n % i === 0) {
            return "No es primo";
        }
    }
    return "Es primo";
}
//# sourceMappingURL=calculadoraTS.js.map