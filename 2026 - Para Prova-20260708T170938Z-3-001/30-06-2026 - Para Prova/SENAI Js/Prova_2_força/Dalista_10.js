// Programa que percorra os números a partir de 1 e interrompa o processo ao encontrar o 
// primeiro múltiplo de 7, exibindo esse número com console.log().

let i;
let numero = 0;

for (i = 1 ;i >= 1; i++){
    if (i % 7 === 0){
        break;
    }
}
console.log(`${i}`);