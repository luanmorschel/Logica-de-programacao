// Crie um menu com while: 1-celsius para Fahrenheit, 2- Fahrrenheit para Celsius

let opcao = -1;
while(opcao !== 0){
    let temperatuaAtual;
    let temperatura = parseFloat(prompt("Digite a temperatura"));
    opcao = parseInt(prompt(`Digite a opção para conversão: 1- De celsius para Fahrenheit, 2- De Fahrenheit para Celsius, 0- Para sair`));
if (opcao === 1) {
    temperatuaAtual = temperatura * 1.8 + 32;
} else if (opcao === 2) {
    temperatuaAtual = (temperatura - 32) / 1.8;

} else if (opcao !== 0){
    temperatuaAtual = "Opção Inválida";
}
console.log("A temperatura atual é", temperatuaAtual);
}