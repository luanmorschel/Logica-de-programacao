//let i = 0;
//while (i <= 10) {
  //  console.log(i);
 //   i++;
//}

// Cria um menu, opcao 1 saudação, opção 2 data, opção 0 encerra
let opcao = -1;
while (opcao !== 0) {
    opcao = Number(prompt("Digite uma opção: 1 - Saudação  2 - Data de Hoje  0 - Encerrar"));
    if (opcao === 1) {
        console.log("Olá Mundo");
    } else if (opcao === 2) {
        console.log(new Date().toLocaleDateString('pt-BR'));
    } else if (opcao !== 0){
        console.log("Opção Inválida!")
    }
}