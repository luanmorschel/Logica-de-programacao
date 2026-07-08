// Sistema de depósitos: comece com saldo zero, peça depósitos enquanto o saldo for menor que R$5000. Exiba o saldo final e quantos depósitos foram feitos.

let saldo = 0;
let depositos = 0;
while(saldo < 5000){
    let deposito = Number(prompt(`Saldo: R$ ${saldo.toFixed(2)} Digite um valor para o deposito`));
    depositos++
    if (deposito <= 0) {
        console.log("Depósito Inválido");
    } else {
        saldo = saldo + deposito;
        console.log(`Saldo atual: R$ ${saldo.toFixed(2)}`);
    }
}
console.log("R$ 5.000 atingidos. Seu saldo final é de: ", saldo, " Você realizou ", depositos, " depósito(s).");
alert("R$ 5.000 atingidos. Seu saldo final é de: " + saldo + " Você realizou " + depositos + " depósito(s).")