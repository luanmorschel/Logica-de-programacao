//Faça um programa que informe o saldo inicial, realize saques //Critério de parada é saldo menor ou igual a zero

let saldo = 1000;
while(saldo > 0){
    let saque = Number(prompt(`Saldo: R$ ${saldo.toFixed(2)} Digite um valor para o saque`));
    if (saque <= 0) {
        console.log("Saque Inválido");
    } else if (saque > saldo) {
        console.log("Saldo insuficiente");
    } else {
        saldo = saldo - saque; // saldo -= saque
        console.log(`Saldo atual: R$ ${saldo.toFixed(2)}`);
    }
}
console.log("Saldo zerado. Conta encerrada");