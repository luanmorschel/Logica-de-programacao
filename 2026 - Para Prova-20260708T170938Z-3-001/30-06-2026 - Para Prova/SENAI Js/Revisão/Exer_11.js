// 1. **Contagem progressiva**  - Faça um programa que imprima na tela os números de 1 a 20, um abaixo do outro.
// - Depois modifique o programa para que ele mostre os números um ao lado do outro utilize o `\t`.

let numero;
let linha = "";

for (numero = 0; numero <= 20; numero++){
    linha += numero + "\t";
}

console.log(linha)