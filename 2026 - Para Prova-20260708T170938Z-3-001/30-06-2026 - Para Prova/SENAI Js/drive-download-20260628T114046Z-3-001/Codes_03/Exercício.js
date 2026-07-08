// Leia N notas e calcule a média, a maior nota e a menor nota.

let n = 4, soma = 0, media = 0, menor, maior, i;
for (i = 1; i <= n; i++) {
    let nota = Number(prompt(`DIgite a ${i}º nota: `));
    soma = soma + nota;
    if (i === 1) {
        menor = nota;
        maior = nota;
    } else if (nota > maior) {
        maior = nota;
    } else if (nota < menor) {
        menor = nota;
    }
} 
media = soma / n;
console.log(`A média é ${media.toFixed(2)}`);
console.log(`Menor nota: ${menor}`);
console.log(`Maior nota: ${maior}`);