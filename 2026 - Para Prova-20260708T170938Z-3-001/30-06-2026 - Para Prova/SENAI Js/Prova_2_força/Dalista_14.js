// Programa que leia 6 salários (utilizando prompt()),
// identifique o maior deles e o exiba com console.log().

let n = 6, maior = 0, i;

for (i = 1; i <= n; i++) {
    let salario = Number(prompt(`Digite o ${i}º salário a ser analisado: `));
    if (i === 1) {
        maior = salario;
    } else if (salario > maior) {
        maior = salario;
    }
}
console.log(`O maior salário é: ${maior}`);