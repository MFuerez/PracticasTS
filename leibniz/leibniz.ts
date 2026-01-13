// Obtenemos los elementos del DOM
const inputIteraciones = document.getElementById('iteraciones') as HTMLInputElement;
const botonCalcular = document.getElementById('btnCalcular') as HTMLButtonElement;
const divResultado = document.getElementById('resultado') as HTMLDivElement;

// Función que realiza el cálculo
const calcularLeibniz = () => {
    const n = parseInt(inputIteraciones.value);
    let suma: number = 0;

    for (let i = 0; i < n; i++) {
        // Fórmula: (-1)^i / (2i + 1)
        let numerador = Math.pow(-1, i);
        let denominador = 2 * i + 1;
        suma += numerador / denominador;
    }

    // Como la serie da pi/4, multiplicamos por 4
    const piAproximado = suma * 4;
    divResultado.innerText = `Resultado con ${n} iteraciones: ${piAproximado}`;
};

// Asignamos el evento al botón
botonCalcular.addEventListener('click', calcularLeibniz);