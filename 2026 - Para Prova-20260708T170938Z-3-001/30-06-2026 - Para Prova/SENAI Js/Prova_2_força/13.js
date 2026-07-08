// Leia 5 idades mostrando a menor/maior e média

let n = 5, soma = 0, media = 0, maior, menor, i;

for (i = 1; i <= n; i++){
    let idade = Number(prompt(`Digite a ${i}ª idade: `));
    soma = soma + idade
    if(i === 1) {
        maior = idade;
        menor = idade;
    } else if (idade > maior) {
        maior = idade;
    } else if (idade < menor) {
        menor = idade;
    }
}
media = soma / n;
console.log(`A média de idade é de: ${media.toFixed(2)} anos`);
console.log(`A menor idade foi de: ${menor} anos`);
console.log(`A maior idade foi de: ${maior} anos`);