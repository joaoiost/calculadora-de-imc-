const alturaInput = document.getElementById('altura');
const pesoInput = document.getElementById('peso');
const botaoSoma = document.getElementById('botaosoma');
const resultado = document.getElementById('resultado');

    botaoSoma.addEventListener('click', function() {
         const altura = parseFloat(alturaInput.value);
        const peso = parseFloat(pesoInput.value);

        if (isNaN(altura) || isNaN(peso) || altura <= 0 || peso <= 0) {
             resultado.textContent = 'Por favor, insira valores válidos para altura e peso.';
            return;
         }

         const imc = peso / (altura * altura);
        resultado.textContent = 'Seu IMC é: ' + imc.toFixed(2);
        });

    // treinando  Máscaras de entrada usando IMask.js
  IMask(peso, {
    mask: Number,
    scale: 1, 
    signed: false,
    thousandsSeparator: '',
    radix: ',',
    mapToRadix: ['.'] 
  });

  
  IMask(altura, {
    mask: Number,
    scale: 2, 
    signed: false,
    thousandsSeparator: '',
    radix: ',',
    mapToRadix: ['.']
  });
        

     











