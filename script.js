const luzVermelha = document.getElementById('vermelho');
const luzAmarela = document.getElementById('amarelo');
const luzVerde = document.getElementById('verde');
const btnIniciar = document.getElementById('btn-iniciar');
const btnParar = document.getElementById('btn-parar');
const btnVermelho = document.getElementById('btn-vermelho');
const btnAmarelo = document.getElementById('btn-amarelo');
const btnVerde = document.getElementById('btn-verde');
const velocidadeSlider = document.getElementById('velocidade');
const velocidadeValor = document.getElementById('velocidade-valor');

let intervalId = null;
let estadoAtual = 0;
let sequenciaAtiva = false;
let intervaloAtual = 1000;

const cores = ['vermelho', 'amarelo', 'verde'];
const elementos = [luzVermelha, luzAmarela, luzVerde];

function apagarTodas() {
    elementos.forEach(elemento => elemento.classList.remove('aceso'));
}

function acenderVermelho() {
    apagarTodas();
    luzVermelha.classList.add('aceso');
}

function acenderAmarelo() {
    apagarTodas();
    luzAmarela.classList.add('aceso');
}

function acenderVerde() {
    apagarTodas();
    luzVerde.classList.add('aceso');
}

const funcoesCores = [acenderVermelho, acenderAmarelo, acenderVerde];

function iniciarSequencia() {
    if (sequenciaAtiva) return;
    
    sequenciaAtiva = true;
    estadoAtual = 0;
    funcoesCores[estadoAtual]();
    
    intervalId = setInterval(() => {
        estadoAtual = (estadoAtual + 1) % 3;
        funcoesCores[estadoAtual]();
    }, intervaloAtual);
}

function pararSequencia() {
    if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
    }
    sequenciaAtiva = false;
    apagarTodas();
}

function controleManual(cor) {
    if (sequenciaAtiva) {
        if (intervalId) {
            clearInterval(intervalId);
            intervalId = null;
        }
        sequenciaAtiva = false;
    }
    
    switch (cor) {
        case 'vermelho': acenderVermelho(); break;
        case 'amarelo': acenderAmarelo(); break;
        case 'verde': acenderVerde(); break;
    }
}

function atualizarIntervalo(novoIntervalo) {
    intervaloAtual = novoIntervalo;
    if (sequenciaAtiva) {
        pararSequencia();
        setTimeout(iniciarSequencia, 50);
    }
}

function atualizarDisplayVelocidade() {
    velocidadeValor.textContent = `${intervaloAtual}ms`;
}

btnIniciar.addEventListener('click', iniciarSequencia);
btnParar.addEventListener('click', pararSequencia);
btnVermelho.addEventListener('click', () => controleManual('vermelho'));
btnAmarelo.addEventListener('click', () => controleManual('amarelo'));
btnVerde.addEventListener('click', () => controleManual('verde'));

velocidadeSlider.addEventListener('input', (event) => {
    const novoIntervalo = parseInt(event.target.value);
    atualizarIntervalo(novoIntervalo);
    atualizarDisplayVelocidade();
});

document.addEventListener('DOMContentLoaded', () => {
    apagarTodas();
    atualizarDisplayVelocidade();
    velocidadeSlider.value = intervaloAtual;
});