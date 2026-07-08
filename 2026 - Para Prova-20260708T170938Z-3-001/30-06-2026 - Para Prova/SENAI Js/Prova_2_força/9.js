// Leia 5 idades mostrando a menor/maior e média

let n = 5, menor, maior, media = 0, soma = 0, i;

for (i = 1; i <= n; i++) {
    let idade = Number(prompt(`Digite a ${i}ª idade: `));
    soma = soma + idade;
    if (i === 1) {
        menor = idade;
        maior = idade;
    } else if (idade > maior) {
        maior = idade;
    } else if (idade < menor) {
        menor = idade;
    }
}
media = soma / n
console.log(`A média é ${media.toFixed(2)}`);
console.log(`Menor nota: ${menor}`);
console.log(`Maior nota: ${maior}`);