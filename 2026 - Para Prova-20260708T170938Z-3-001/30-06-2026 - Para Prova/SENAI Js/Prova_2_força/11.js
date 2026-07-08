// Ler o peso de 15 pessoas depois mostre a media, maior/menor

let n = 15, media = 0, soma = 0, menor, maior, i;

for (i = 1; i <= n; i++) {
    let peso = Number(prompt(`Digite o peso da ${i} pessoa: `));
    soma = soma + peso;
    if (i === 1){
        menor = peso;
        maior = peso;
    } else if (peso > maior) {
        maior = peso;
    } else if (peso < menor) {
        menor = peso
    }
}
media = soma / n;
console.log(`A média de todos os pesos digitados é ${media.toFixed(2)}`);
console.log(`O maior peso é: ${maior}`);
console.log(`O menor peso é: ${menor}`);