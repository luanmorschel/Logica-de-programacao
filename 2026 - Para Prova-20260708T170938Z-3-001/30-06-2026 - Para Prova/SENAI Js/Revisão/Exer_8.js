//1. Exiba os números de 1 a 100, pulando múltiplos de 4 (continue) e parando no promeiro múltiplo de 17 maior que 50 (break).

let numero1;

for (numero1 = 1; numero1 <= 100; numero1++){
    if (numero1 % 4 === 0) {
        continue;

    } else if (numero1 % 17 === 0 && numero1 > 50) {
        break;

    }
    console.log(numero1);
}
