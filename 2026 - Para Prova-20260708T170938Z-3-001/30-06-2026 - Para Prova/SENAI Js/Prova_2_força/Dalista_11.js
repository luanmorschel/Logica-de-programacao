// Programa que solicite a senha ao usuário (utilizando prompt()) por até 3 tentativas,
// encerre a verificação caso a senha correta seja informada e exiba ao final
// se o acesso foi liberado ou bloqueado, utilizando console.log().

let tentativa;
const senha = 1234;
let contador = 1;

while (contador <= 3){
    tentativa = Number(prompt("Digite sua senha de acesso"));
    contador++
    if (tentativa === senha){
        console.log("Acesso liberado");
        break;
    } 
}
if (tentativa !== senha)
    console.log("Acesso bloqueado")