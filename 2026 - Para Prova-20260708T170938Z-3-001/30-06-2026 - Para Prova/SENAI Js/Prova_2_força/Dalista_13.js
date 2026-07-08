// Programa que leia o preço de 8 produtos (utilizando prompt()), conte quantos têm
// valor acima de R$ 100,00 e exiba o total com console.log().

let n = 8, soma = 0, maior = 0, i;

for (i = 1; i <= n; i++) {
    let preco = Number(prompt(`Digite o preço do ${i} produto:`));
    soma = soma + preco;
    if (preco > 100) {
        maior++
    }
}
console.log(`A soma total dos produtos é de: ${soma.toFixed(2)}`);
console.log(`${maior} produtos custaram mais que R$:100,00`)