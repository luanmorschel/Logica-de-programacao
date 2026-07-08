// Programa que leia 10 notas (utilizando prompt()), conte quantos candidatos
// foram aprovados e quantos reprovados, e exiba ambos os totais com console.log().

let n = 10, reprovados = 0, aprovados = 0, i;

for (i = 1; i <= n; i++) {
    let nota = Number(prompt(`Digite a ${i}ª nota: `));
        if (nota >= 6) {
            aprovados++
        } else if (nota < 6) {
            reprovados++
        }

   }

console.log(`${reprovados} candidatos foram reprovados.`);
console.log(`${aprovados} candidatos foram aprovados.`);