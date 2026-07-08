// Leia o preço de 10 produtos e mostre o maior/menor e a média.

let n = 10, soma = 0, menor, maior, media = 0, i;

for (i = 1; i <= n; i++){
    let produto = Number(prompt(`Digite o valor do ${i} produto: `));
    soma = soma + produto;
    if (i === 1) {
        menor = produto;
        maior = produto;
    } else if (produto > maior) {
        maior = produto;
    } else if (produto < menor) {
        menor = produto
    }
}
media = soma / n
console.log(`A média de preços foi de: ${media.toFixed(2)}`);
console.log(`O menor preço foi: ${menor}`);
console.log(`O maior preço foi: ${maior}`);