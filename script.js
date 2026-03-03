const display = document.getElementById("display");
const listaHistorico = document.getElementById("listaHistorico");

function adicionar(valor) {
    display.value += valor;
}

function limparTudo() {
    display.value = "";
}

function apagarUltimo() {
    display.value = display.value.slice(0, -1);
}

function porcentagem() {
    if (display.value !== "") {
        display.value = parseFloat(display.value) / 100;
    }
}

function raiz() {
    if (display.value !== "") {
        display.value = Math.sqrt(parseFloat(display.value));
    }
}

function calcular() {
    try {
        let resultado = Function('"use strict";return (' + display.value + ')')();
        salvarHistorico(display.value + " = " + resultado);
        display.value = resultado;
    } catch {
        display.value = "Erro";
    }
}

function salvarHistorico(conta) {
    let li = document.createElement("li");
    li.textContent = conta;
    listaHistorico.appendChild(li);
}