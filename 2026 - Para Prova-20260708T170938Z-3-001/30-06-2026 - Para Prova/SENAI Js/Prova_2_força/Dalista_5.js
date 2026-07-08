// Programa que exiba no console os percentuais de progresso de
// 0 a 100, de 10 em 10, utilizando console.log().

let i;
let percentual;

for (i = 0; i <= 100; i++){
    if (i % 10 === 0){
        console.log(`${i}%`)
    }
}