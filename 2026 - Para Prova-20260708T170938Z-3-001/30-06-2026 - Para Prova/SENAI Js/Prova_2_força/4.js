//Fazer a tabuada de qualquer número digitado pelo usuário.

let tabuada = Number(prompt("De que número será a tabuada?"));
let i;

for(i = 0; i <= 10; i++){
    console.log(`${tabuada} x ${i} = ${tabuada*i}`)
}