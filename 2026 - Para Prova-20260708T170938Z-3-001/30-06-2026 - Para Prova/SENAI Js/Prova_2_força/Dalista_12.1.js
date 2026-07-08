// Um programa que leia 5 notas (utilizando prompt()),
// some-as e exiba a média final com console.log().

let n = 5, media = 0, soma = 0, i;

for (i = 1; i <= n; i++){
    let nota = Number(prompt(`Digite a ${i}ª nota:`));
    soma = soma + nota;
}
media = soma / n;
console.log(`A média dessas notas é de: ${media.toFixed(2)}`);
