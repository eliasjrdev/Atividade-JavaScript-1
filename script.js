let mostrarConsole = document.querySelector('.btn-console');
let mostrarAlert = document.querySelector('.btn-alert');
let mostrarWrite = document.querySelector('.btn-write');

mostrarConsole.addEventListener('click', () => {
  console.log('Olá, eu sou um tipo de console.log em Js.')
})

mostrarAlert.addEventListener('click', () => {
  alert('Olá, eu sou um tipo de saída alert em Js.')
})

mostrarWrite.addEventListener('click', () => {
  const novaJanela = window.open("", "_blank");

  novaJanela.document.write("<h1>Olá, eu sou um document.write()</h1>");
});



function testarSintaxe() {
  let nome = "Ana"
  console.log(nome)
}


function testarVar() {

  if (true) {
    var x = 10;
  }

  alert('Valor de x é: ' + x);
}


function testarLet() {

  if (true) {
    let x = 10;
  }

  alert('Valor de x é: ' + x);
}


function testarLet2() {

  if (true) {
    let x = 10;
    alert('Valor de x é: ' + x);
  }
}


function testarConst() {
  if (true) {
    const a = 20;

    a = 50;

    console.log(a)

  }
}


function testarNome(){
  const nomeCompleto = 'joao da silva'
  console.log('Nome: ' + nomeCompleto);
}

function testarIdade(){
  const idade = 25; 
  console.log('Idade: '+ idade);
}

function testarCidade(){
  const cidade = 'São Paulo'
  console.log('Cidade de origem: ' + cidade)
}



function calcularOperacoes() {
    let n1 = 10;
    let n2 = 5;

    let soma = n1 + n2;
    let sub = n1 - n2;
    let mult = n1 * n2;
    let div = n1 / n2;
    let resto = n1 % n2;

    alert(
        "Resultados para 10 e 5:\n" +
        "Soma: " + soma + "\n" +
        "Subtração: " + sub + "\n" +
        "Multiplicação: " + mult + "\n" +
        "Divisão: " + div + "\n" +
        "Resto: " + resto
    );
}


function compararVariaveis() {
    let a = 20;
    let b = "20";

    if (a == b) {
        console.log("As variáveis são iguais em valor (usando ==)");
    } else {
        console.log("As variáveis são diferentes");
    }
    
    if (a === b) {
        console.log("São idênticas (valor e tipo)");
    } else {
        console.log("Não são idênticas (tipos diferentes: number vs string)");
    }
}

function testarLogica() {
    let numero = prompt("Digite um número para testar a lógica:");
    numero = Number(numero);

    let entre10e50 = (numero > 10 && numero < 50);
    
    let foraDoRange = (numero < 5 || numero > 20);

    alert(
        "Para o número " + numero + ":\n" +
        "Está entre 10 e 50? " + (entre10e50 ? "Sim" : "Não") + "\n" +
        "É menor que 5 ou maior que 20? " + (foraDoRange ? "Sim" : "Não")
    );
}

function calcularDinamicamente() {
   
    const input1 = document.getElementById('num1');
    const input2 = document.getElementById('num2');
    const displayResultado = document.getElementById('resultado-operacoes');


    const n1 = Number(input1.value);
    const n2 = Number(input2.value);

  
    if (input1.value === "" || input2.value === "") {
        alert("Por favor, preencha os dois números.");
        return;
    }


    const soma = n1 + n2;
    const sub = n1 - n2;
    const mult = n1 * n2;
    const div = n2 !== 0 ? (n1 / n2).toFixed(2) : "Erro (divisão por zero)";
    const resto = n1 % n2;

    displayResultado.style.display = "block";
    displayResultado.innerHTML = `
        <h4>Resultados para ${n1} e ${n2}:</h4>
        <p><strong>Soma (+):</strong> ${soma}</p>
        <p><strong>Subtração (-):</strong> ${sub}</p>
        <p><strong>Multiplicação (*):</strong> ${mult}</p>
        <p><strong>Divisão (/):</strong> ${div}</p>
        <p><strong>Resto da Divisão (%):</strong> ${resto}</p>
    `;
}
