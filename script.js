const display = document.getElementById('display');
const buttons = document.querySelectorAll('.buttons button');

// Adiciona evento de clique a todos os botões
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if (button.classList.contains('btn-clear')) {
            clearDisplay();
        } else if (button.classList.contains('btn-equal')) {
            calculate();
        } else {
            appendValue(value);
        }
    });
});

// Função para limpar o display
function clearDisplay() {
    display.value = '';
}

// Função para adicionar valores ao display
function appendValue(value) {
    if (display.value === 'Erro') {
        clearDisplay();
    }
    display.value += value;
}

// Função para calcular o resultado
function calculate() {
    try {
        // Verifica se o display está vazio
        if (display.value === '') return;

        // Avalia a expressão matemática
        // Nota: eval() é usado aqui para simplificação em um projeto de estudo.
        // Em produção, seria ideal usar um parser mais seguro.
        const result = eval(display.value);

        // Trata divisão por zero ou resultados infinitos se necessário,
        // mas o JS retorna Infinity, o que é aceitável, ou podemos tratar:
        if (!isFinite(result)) {
            display.value = 'Erro';
        } else {
            display.value = result;
        }
    } catch (error) {
        display.value = 'Erro';
    }
}
