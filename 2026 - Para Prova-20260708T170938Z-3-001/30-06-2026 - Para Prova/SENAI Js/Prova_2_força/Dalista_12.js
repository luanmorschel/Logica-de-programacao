// Um programa que leia 5 notas (utilizando prompt()),
// some-as e exiba a média final com console.log().

let i, soma = 0, media = 0, nota;

for (i = 1; i <= 5; i++){
    nota = Number(prompt("Digite uma nota"));
    soma = soma + nota
    
}
media = soma / 5
console.log(media)