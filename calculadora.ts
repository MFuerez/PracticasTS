
const numeros: number[] = [4, 7, 8, 8, 10];
const sublistaPrimos: number[] = [];
let productoTotal: number = 1;


const esPrimo = (num: number): boolean => {
    if (num <= 1) return false;
    
    let primo: boolean = true;
    const limite = Math.floor(Math.sqrt(num));

    if (limite >= 2) {
        Array.from({ length: limite - 1 }, (_, i) => i + 2).forEach((divisor) => {
            if (num % divisor === 0) {
                primo = false;
            }
        });
    }
    
    return primo;
};


numeros.forEach((num: number) => {
    
    productoTotal *= num;

    if (esPrimo(num)) {
        sublistaPrimos.push(num);
        console.log(`El número ${num} es PRIMO y se añade`);
    } else {
        console.log(`El número ${num} no es primo.`);
    }
});

// 4. Resultados finales
console.log("--- RESULTADOS ---");
console.log(`Lista completa: [${numeros}]`);
console.log(`Resultado de la multiplicación de todos los numeros: ${productoTotal}`);
console.log(`Sublista de números primos encontrados: [${sublistaPrimos}]`);