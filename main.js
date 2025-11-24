document.addEventListener('DOMContentLoaded', function() {
    const btnCalcular = document.getElementById('btnCalcular');
    const resultadoDiv = document.getElementById('resultado');
    //basicamente criamos duas variaveis constantes pelo document.elementbyid()que permite criar  variaveis usando o id do html
    
    btnCalcular.addEventListener('click', function() {
        // Obter os valores dos inputs
        const salarioInput = document.getElementById('salario').value;
        const valorEmprestimoInput = document.getElementById('valorEmprestimo').value;
        const parcelasInput = document.getElementById('parcelas').value;
        
        // Converter para números (tratando vírgula para decimal)
        const salario = parseFloat(salarioInput.replace(',', '.')) || 0;
        const valorEmprestimo = parseFloat(valorEmprestimoInput.replace(',', '.')) || 0;
        const parcelas = parseInt(parcelasInput) || 0;
        
        // Validar os dados são apenas regras de organização para garantir que o usuari tenha uma boa interação
        if (salario <= 0 || valorEmprestimo <= 0 || parcelas <= 0) {
            alert('Por favor, preencha todos os campos com valores válidos maiores que zero.');
            return;
        }
        
        //quando o usuario tenta colocar um número maior do que definimos aqui é emitido um alert avisando para ele que este é o limite
        //de parcelas
        if (parcelas > 360) {
            alert('Número máximo de parcelas é 360.');
            return;
        }
        
        // Calcular valor da parcela
        const valorParcela = valorEmprestimo / parcelas;
        
        // Calcular 30% do salário
        const trintaPorcentoSalario = salario * 0.3;
        
        // Calcular porcentagem que a parcela representa do salário
        const porcentagemParcela = (valorParcela / salario) * 100;
        
        // Verificar aprovação
        if (valorParcela <= trintaPorcentoSalario) {
            // Empréstimo APROVADO
            resultadoDiv.innerHTML = `
                <div class="aprovado">
                    <h2>✅ Empréstimo Aprovado!</h2>
                    <p>Parabéns! Seu empréstimo foi aprovado.</p>
                    <div class="detalhes">
                        <p><strong>Valor da parcela:</strong> R$ ${valorParcela.toFixed(2)}</p>
                        <p><strong>30% do seu salário:</strong> R$ ${trintaPorcentoSalario.toFixed(2)}</p>
                        <p><strong>Sua parcela representa:</strong> ${porcentagemParcela.toFixed(1)}% da sua renda</p>
                    </div>
                </div>
            `;
            resultadoDiv.className = 'resultado aprovado';
            //por meio dessa varivel podemos importar o resultado para aqui
        } else {
            // Empréstimo NEGADO
            resultadoDiv.innerHTML = `
                <div class="negado">
                    <h2>❌ Empréstimo Negado</h2>
                    <p>Infelizmente não podemos aprovar seu empréstimo no momento.</p>
                    <div class="detalhes">
                        <p><strong>Valor da parcela:</strong> R$ ${valorParcela.toFixed(2)}</p>
                        <p><strong>30% do seu salário:</strong> R$ ${trintaPorcentoSalario.toFixed(2)}</p>
                        <p><strong>Sua parcela representa:</strong> ${porcentagemParcela.toFixed(1)}% da sua renda</p>
                        <p><strong>Motivo:</strong> A parcela excede 30% do seu salário</p>
                    </div>
                </div>
            `;
            resultadoDiv.className = 'resultado negado';
        }
        
        // Remover a classe escondido para mostrar o resultado
        resultadoDiv.classList.remove('escondido');
    });
    
    // Limpar resultado quando os inputs mudarem
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            resultadoDiv.className = 'resultado escondido';
        });
    });
    
    // Enter key também submete o formulário
    inputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                btnCalcular.click();
            }
        });
    });
});
