// Programa que percorra os números de 1 a 20 e exiba,
// para cada um, se a senha é "par" ou "ímpar", utilizando console.log()

let i;

for (i = 1; i <= 20; i++){
    if (i % 2 === 0){
        console.log(`O número ${i} caixa preferencial (par)`)
    } else {
        console.log(`O número ${i} caixa comum (ímpar)`)
    }

}