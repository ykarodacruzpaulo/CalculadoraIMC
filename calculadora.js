function calcularIMC() {

    //Entrada de dados
    let peso =parseFloat(document.getElementById("peso").value);
    let altura =parseFloat(document.getElementById("altura").value);
    //Processamento
    let valorIMC = peso / (altura * altura);
    //CLassificação
    let classificacao = "";
    if (valorIMC < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (valorIMC < 24.9) {
        classificacao = "peso normal";
    } else if (valorIMC < 29.9) {
        classificacao = "sobrepeso";
    } else if (valorIMC < 39.9) {
        classificacao = "obesidade";
    } else if (valorIMC > 40.0) {
        classificacao = "obesidade grave";
    }
    //Saída
    document.getElementById("resultado").textContent = "Seu IMC é: " + valorIMC.toFixed(2) + classificacao;
}