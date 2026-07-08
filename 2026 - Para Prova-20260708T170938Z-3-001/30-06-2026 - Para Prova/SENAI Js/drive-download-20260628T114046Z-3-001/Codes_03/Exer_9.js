//2. Filtro de notas: leia 10 notas com for. Use continue para ignorar notas inválidas (< 0 ou > 10)
// e calcule a média apenas das válidas.

let n, soma = 0, contadorDeNotasValidas = 0, media = 0;
for (n = 1; n <= 10; n++){
    let nota = Number(prompt("Digite uma nota"));
    if (nota < 0 || nota > 10){
        console.log("Nota Inválida");
        continue;
    }
    soma = soma + nota;
    contadorDeNotasValidas++
}
media = soma / contadorDeNotasValidas;
console.log(`Média é ${media}`);
console.log("Fim do programa")