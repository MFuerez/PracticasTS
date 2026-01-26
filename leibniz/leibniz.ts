const calcularPi = (): void => {
    const input = document.getElementById('iteraciones') as HTMLInputElement;
    const resultadoTexto = document.getElementById('resultado') as HTMLElement;
    
    if (input && resultadoTexto) {
        const n = parseInt(input.value);
        let piOverFour = 0;

        for (let i = 0; i < n; i++) {
            let denominador = 2 * i + 1;
            if (i % 2 === 0) {
                piOverFour += 1 / denominador;
            } else {
                piOverFour -= 1 / denominador;
            }
        }
        const pi = piOverFour * 4;
        resultadoTexto.innerText = `Aproximación de Pi: ${pi}`;
    }
};

document.getElementById('btnCalcular')?.addEventListener('click', calcularPi);