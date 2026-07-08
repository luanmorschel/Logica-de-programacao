// Implemente em JavaScript um programa que some os valores das
// 10 vendas (de 1 a 10) e exiba o faturamento total com console.log().

let quantidadedevendas = 1 ,faturamento = 0, valor;

while (quantidadedevendas <= 10){
    quantidadedevendas++
    valor = Number(prompt("Digite o valor da venda"));
    faturamento = faturamento + valor;

}
console.log(faturamento)
