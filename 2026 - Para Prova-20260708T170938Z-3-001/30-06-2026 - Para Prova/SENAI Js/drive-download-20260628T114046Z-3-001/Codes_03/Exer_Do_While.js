let vitorias = 0, derrotas = 0, jogarNovamente;
do {
    let numerosecreto = Math.floor(Math.random() * 10) + 1;
    let chute = Number(prompt("Adivinhe o número de 1 a 10"));
    if (chute === numerosecreto) {
        console.log("Você acertou o número secreto");
        vitorias++;
    } else {
        console.log(`Você errou o número secreto  O número secreto era ${numerosecreto}`);
        derrotas++;
    }
    jogarNovamente = prompt("Deseja jogar novamente? (Sim/Não)(s/n)");
} while (jogarNovamente.toLowerCase() === "sim" || jogarNovamente.toLowerCase() === "s");

console.log(`Fim do jogo! Total de vitórias: ${vitórias} Total de derrotas: ${derrotas}`);
