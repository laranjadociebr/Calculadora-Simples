// Adiciona os dados fornecidos (dígito ou operador) ao visor da calculadora
function insertToDisplay(data){
    document.querySelector('#display').value += data;
}

// Limpa completamente o campo do visor
function clean(){
    document.querySelector('#display').value = '';
}

// Avalia a expressão atualmente exibida no visor e
// substitui pelo resultado calculado. Se a avaliação falhar,
// exibe uma mensagem de erro.
function result(){
    const display = document.querySelector('#display');
    try {
        display.value = eval(display.value);
    } catch (error) {   
        display.value = 'Error';
    }
}

// Calcula a raiz quadrada do valor numérico atualmente no visor.
// Se o valor não for um número válido, o visor exibirá 'Error'.
function squareRoot(){
    const display = document.querySelector('#display');
    const value = parseFloat(display.value);
    if (!isNaN(value)) {
        display.value = Math.sqrt(value);
    } else {
        display.value = 'Error';
    }
}