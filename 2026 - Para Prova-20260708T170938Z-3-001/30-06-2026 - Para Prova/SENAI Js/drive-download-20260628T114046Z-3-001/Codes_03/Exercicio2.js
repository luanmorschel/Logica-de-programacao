// 2. Calcule a soma de todos os múltiplos de 3 entre 1 e 100.

let i;
let soma = 0
let resultado;

for(i = 1; i <= 100; i++){
    if (i % 3 === 0) {
        console.log(`Múltiplos de 3: ${i}`)
        soma = soma + i
    }
}
console.log(`Soma dos múltiplos de 3 é: ${soma}`);
