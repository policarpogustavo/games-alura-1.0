alert('Boas vindas ao jogo do numero secreto !');
let numeroMaximo = 500;

let numeroSecreto = parseInt(Math.random() * numeroMaximo + 1);

let chute;

let tentativas = 0;

// while é enquanto 
while (chute != numeroSecreto) {
    chute = prompt(`Escolha um número entre 1 e ${numeroMaximo}`);

    //if = se se chute for igual ao número secreto
    if  (chute  == numeroSecreto) {
        break;
    }   
        else {
                if (chute > numeroSecreto) {
                    alert (`O numero secreto é menor do que o ${chute}`);}       
                else {
                    alert (`O numero secreto é maior do que o ${chute}`);
                }
            tentativas++;
                alert (`Você já fez ${tentativas} tentativas`);
        }
}


let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
    alert (`Parabéns, você acertou o número secreto,  O numero secreto é ${numeroSecreto} com ${tentativas} ${palavraTentativa} !`);

// if (tentativas > 1 ) {
//     alert (`Parabéns, você acertou o número secreto,  O numero secreto é ${numeroSecreto} com ${tentativas} ${palavraTentativa} !`);
// } else {
//     alert (`Parabéns, você acertou o número secreto,  O numero secreto é ${numeroSecreto} com ${tentativas} ${palavraTentativa} !`);
// }
