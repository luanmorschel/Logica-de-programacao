// Programa que percorra os números de 1 a 50, some apenas
// os pares e exiba o total ao final com console.log().

let i;
let soma = 0;

for (i = 1; i <= 50; i++){
    if (i % 2 === 0)
        soma = soma + i
}
console.log(`${soma}`)