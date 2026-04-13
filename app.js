let listaDeNumerosSorteados = [];
let limiteDeNumeroSorteado = 10;
let numeroSecreto = gerarNumeroAelatorio( );
let numeroDeTentativas = 1;

function exibirTextoNaTela(tag, texto) {
  let campo = document.querySelector(tag);
  campo.innerHTML = texto;
   if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}
function exibirMensagenInicial(){
exibirTextoNaTela('h1','Jogo do Numero secreto');
exibirTextoNaTela('p', 'Escolha um numero entre 1  e 10');
};

exibirMensagenInicial();
function verificarChute() {
  let chute = document.querySelector('input').value;
  
  if (chute == numeroSecreto) {
  exibirTextoNaTela('h1', 'Acertou!');
  let palavraTentativa = numeroDeTentativas > 1 ? 'tentativas': 'tentativa';
  let mensagemTentativas = `Você descobriu o número secreto com ${numeroDeTentativas} ${palavraTentativa}!`; 
  exibirTextoNaTela('p', mensagemTentativas);
  document.getElementById('reiniciar').removeAttribute('disabled');
  } else {
    if (chute > numeroSecreto) {
      exibirTextoNaTela('h1', 'Você está quase lá');
      exibirTextoNaTela('p','O Numero secreto é menor');
    } else {
      exibirTextoNaTela('h1', 'Você está quase lá');
      exibirTextoNaTela('p','O Numero secreto é maior');
    }
    numeroDeTentativas++;
    limparCampo();
  }
}

function gerarNumeroAelatorio(){
    let numeroEscolhido = parseInt(Math.random() * limiteDeNumeroSorteado + 1);
    let QuantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

    if (QuantidadeDeElementosNaLista == limiteDeNumeroSorteado){
      listaDeNumerosSorteados = []
    }

    if (listaDeNumerosSorteados.includes(numeroEscolhido)){
      return gerarNumeroAelatorio();
    }else{
      listaDeNumerosSorteados.push(numeroEscolhido);
      console.log(listaDeNumerosSorteados)
      return numeroEscolhido;
    }
}

function limparCampo(){
  chute = document.querySelector('input');
  chute.value = '';
}

function novoJogo(){
  numeroSecreto = gerarNumeroAelatorio();
  limparCampo();
  numeroDeTentativas = 1;
  exibirMensagenInicial();
  document.getElementById('reiniciar').setAttribute('disabled',true);
}