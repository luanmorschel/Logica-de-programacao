// Jogo de adivinhação mas com limite de 7 tentativas. Se errar todas, exiba "Game Over! O número era X".

const numeroSecreto = Math.floor(Math.random() * 100) + 1;
let chute;
let tentativas = 0;
while (numeroSecreto !== chute && tentativas < 7) {
    chute = Number(prompt("Adivinhe o número de 1 até 100"));
    tentativas++;
 if (chute < numeroSecreto) {
    console.log("Número muito baixo");
    alert("Número muito baixo");
} else if (chute > numeroSecreto) {
    console.log("Número muito alto");
    alert("Número muito alto");
    }
}
if (numeroSecreto === chute){
    console.log("Acertou em", tentativas, "tentativas");
    alert("Acertou em " + tentativas + " tentativas");
    console.log("Número secreto é: " + numeroSecreto);
    alert("Número secreto é: " + numeroSecreto);
} else {
    console.log("Game Over! O número era: " + numeroSecreto);
    alert("Game Over! O número era: " + numeroSecreto);
}