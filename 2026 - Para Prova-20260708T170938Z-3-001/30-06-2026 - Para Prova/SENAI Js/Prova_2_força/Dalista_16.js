// Um programa que some pacotes de 75 kg repetidamente, interrompa o carregamento
// antes de ultrapassar 1000 kg e exiba a quantidade de pacotes e o peso total

let limite = 0, peso = 75, soma = 0, quantia = 0;

while (limite < 1000) {
    if (soma + peso > 1000) {
        break;
    }

    soma = soma + peso;
    quantia++;
    limite = soma;
}
console.log(`A quantidade total de pacotes foi de: ${quantia}`);
console.log(`O peso total foi de: ${soma} kg`);