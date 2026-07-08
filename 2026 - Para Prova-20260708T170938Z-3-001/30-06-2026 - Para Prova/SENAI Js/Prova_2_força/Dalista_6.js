// [...] Programa que, partindo de 0% e somando 2% a cada repetição, conte e exiba quantos minutos são
// necessários para o valor atingir ou ultrapassar 100%, utilizando console.log().

let uso = 0;
let minutos = 0;

while (uso < 100) {
    uso += 2;
    minutos++
    console.log(`Em ${minutos} minuto(s) de uso o servidor atingiu ${uso}% `)

}
console.log(`\nServidor saturado! Levaram ${minutos} minutos para que o servidor atingisse ${uso}%`)