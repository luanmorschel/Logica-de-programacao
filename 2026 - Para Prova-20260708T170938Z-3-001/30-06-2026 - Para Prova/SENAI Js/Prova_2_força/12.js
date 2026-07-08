// Leia as vendas de 12 meses        Maior/menor/média

let n = 12, media = 0, soma = 0, menor, maior, i;

for (i = 1; i <= n; i++) {
    let venda = Number(prompt(`Digite o valor total de vendas do ${i}º mês: `));
    soma = soma + venda;
    if (i === 1) {
        menor = venda;
        maior = venda;
    } else if (venda > maior) {
        maior = venda;
    } else if (venda < menor) {
        menor = venda;
    }
}
media = soma / n;
console.log(`A media total de vendas é de: ${media.toFixed(2)}`);
console.log(`O maior valor foi de: ${maior}`);
console.log(`O menor valor foi de: ${menor}`);