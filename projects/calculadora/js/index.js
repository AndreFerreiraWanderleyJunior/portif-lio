function limparConteudo() {
    const display = document.getElementById('display');
    display.value = '0';
}

function addBarra() {
    const display = document.getElementById('display');
    var numbers = display.value.split(/[\+\-\*\/\%\(\)]/);
    if (!display.value.includes('(') && display.value.includes('0')) {
        display.value = '(';
    } else if (!display.value.includes('(')) {
        display.value = display.value + '(';
    } else if (display.value.includes('(') && !display.value.includes('0')) {
        display.value = display.value + ')';
    }
}

// O código abaixo está comentado porque depois de pesquisar sobre a criação da calculadora, descobri que não era necessário criar tanta função, então decidi usar a função 
// addNumber para adicionar os números e operadores, o codigo comentado está aqui apenas para registro do que foi feito anteriormente.

/*function addPorcentagem() {
    const display = document.getElementById('display');
    display.value = display.value + '%';
}

function addDivisao() {
    const display = document.getElementById('display');
    if (display.value.includes('÷')) {
        display.value = display.value.replace('÷', '÷');
    } else if (!display.value.includes('÷')) {
        display.value = display.value + '÷';
    }
}*/

function addNumber(value) {
    const display = document.getElementById('display');
    if (display.value == '0') {
        display.value = '';
    }
    document.getElementById('display').value += value;
}

function calcResult() {
    const display = document.getElementById('display');
    let expression = display.value;
    expression = expression.replace(/÷/g, '/').replace(/X/g, '*').replace(/,/g, '.');
    expression = eval(expression.toString());
    document.getElementById('display').value = expression;
}
