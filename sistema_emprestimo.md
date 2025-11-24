
```html
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sistema de Empréstimo</title>
    <link rel="stylesheet" href="main.css">
</head>
<body>
    <div class="container">
        <h1>Sistema de Empréstimo</h1>
        <p class="subtitulo">Verifique se seu empréstimo será aprovado</p> <!--o subtitulo do texto-->
        
        <div class="form-container">
            <div class="input-group">
                <label for="salario">Salário Mensal (R$):</label>
                <input type="number" id="salario" placeholder="Ex: 3000" min="0" step="0.01"><!--step é de qual forma aquele input vai funcionar, se for = 1,
                serão aceitos números como 1, 2, 3 e como é 0,1, serão aceitos números como 0.01, 0.02, 0.03-->
            </div>
            
            <div class="input-group">
                <label for="valorEmprestimo">Valor do Empréstimo (R$):</label>
                <input type="number" id="valorEmprestimo" placeholder="Ex: 5000" min="0" step="0.01">
            </div>
            
            <div class="input-group">
                <label for="parcelas">Quantidade de Parcelas:</label>
                <input type="number" id="parcelas" placeholder="Ex: 12" min="1" max="360">
            </div>
            
            <button id="btnCalcular">Verificar Aprovação</button>
        </div>
        
        <div id="resultado" class="resultado escondido"></div>
        <!--O resultado dessa div foi todo redigido no proprio js-->
    </div>

    <script src="main.js"></script>
</body>
</html>
```
```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Arial', sans-serif;
    /*font-family é uma propriedade CSS que define qual fonte será usada  para exibir o texto. Você pode listar várias fontes em ordem 
    de preferência-o navegado usará a primeira disponível no sistema do usuário.
    ARIAL:
    Traz um efeito visual limpo , moderno e profissional e sans-serif é uma fonte specifica  dela.; */

    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    /*backgrund é uma referência ao fundo do  body; linear-gradient
    é um metodo usado para criar transições suaves entre cores em sentido linear
    no exemplo anterior é uma variaçao entre a cor azul e roxo*/


    min-height: 100vh;
    /*min-height é a altura minima de um elemento. por meio dessa regra pedimos que o elemento ocupe pelo menos toda a a
    autura dp navegador.*/
    
    display: flex;
    /*é um modelo de navegador mais utilizado nos tempos atuais pois organiza de forma que estica o layout e 
    não possui quebra de linha*/

    justify-content: center;
    /*alinha os itens no centro*/
    align-items: center;
    /*alinha itens no eixo cruzado de forma central*/
    padding: 20px;

}

/*foi por meio destes css que foi criada aquela parte centralizada no layout onde foi colocada o formulario*/

.container {
    background: white;
    padding: 40px;
    border-radius: 15px;
    /*trás um resultado muit´interessante pois faz com que nesse caso que utilizamos apenas um valor, ela irá jogar para os outros cantos
    o mesmo  valor, mas, dá pra especificar um valor para cada um dos lados, sendo:
    1ºsuperior- esquerdo
    2ºsuperior-direito
    3ºinferior-direito
    4º;inferior-esquerdo
    no entanto quando são 2 valores:
    1ºsuperior e inferior - esquerdo
    2º;superior e inferior - direito 
    sendo ele quem garante que as bordas fiquem arredondadas*/
    
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    /*box-shadow é uma propriedade css que adiciona sombra a elementos;
    1º0= A sobra fica centralizada horizontalmente(sem deslocamento lateral)
    sendo que ele é o deslocamento horizontal.
    2º10px= deslocamento vertical(para baixo), a sombra aparece abaixo do elemento;
    3º30px = raio de desfoque, sombra bastante difusa e suave
    4ºrgba(red, green, blue,alpha(transparência)) o resultado será a cor preto com 20% de opacidade*/
    max-width: 500px;
    width: 100%;
}

h1 {
    text-align: center;
    color: #333;
    margin-bottom: 10px;
    font-size: 28px;
}

.subtitulo {
    text-align: center;
    color: #666;
    margin-bottom: 30px;
    font-size: 14px;
}

.form-container {
    display: flex;
    flex-direction: column;/*causa um  efeito de coluna com os itens empilhados*/
    gap: 25px;/*é uma propriedade no css que define o espaçamento entre elementos em layouts de grid e flex-box.*/
}

.input-group {
    display: flex;
    flex-direction: column;
}

label {
    margin-bottom: 8px;/*é a margem inferior do elemento,criar um espaço fora do elemento na parte de baixo.*/
    color: #555;
    font-weight: bold;
    font-size: 14px;
}

input {
    padding: 15px;
    border: 2px solid #e1e1e1;
    border-radius: 8px;
    font-size: 16px;
    transition: border-color 0.3s ease;/* border-color, significa que quando essa propriedade ocorrer esse efeito deve ser 
    ativado.
    É uma propriedade css que será animada 0.3s tempo em que a animação deve levar para completar
    a animação, já o ease causa um efir=to de animação que começa rápido, acelera no meio e termina devagar. proporcionado uma animação natural e orgânica
    */
}

input:focus {
    outline: none;
    border-color: #667eea;
}/*É uma regra css que remove o contorno padrão que aparece quando o input recebe foco*/

button {
    padding: 18px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 18px;
    font-weight: bold;
    cursor: pointer;
}
```
```javascript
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
```
