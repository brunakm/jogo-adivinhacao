let numeroSecreto = Math.floor(Math.random() * 100) + 1;

let maxTentativas = 10;
let tentativasRestantes = maxTentativas;

document.getElementById("tentativas").innerText =
    "Tentativas restantes: " + tentativasRestantes;

function chutar() {
    let palpite = parseInt(document.getElementById("palpite").value);
    let mensagem = document.getElementById("mensagem");

    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        mensagem.innerText = "Digite um número válido entre 1 e 100!";
        return;
    }

    tentativasRestantes--;

    if (palpite === numeroSecreto) {
        mensagem.innerText = "🎉 Você acertou!";
        encerrarJogo();
    } else if (palpite < numeroSecreto) {
        mensagem.innerText = "🔼 O número secreto é maior!";
    } else {
        mensagem.innerText = "🔽 O número secreto é menor!";
    }

    document.getElementById("tentativas").innerText =
        "Tentativas restantes: " + tentativasRestantes;

    if (tentativasRestantes === 0 && palpite !== numeroSecreto) {
        mensagem.innerText = "❌ Você perdeu! O número era " + numeroSecreto;
        encerrarJogo();
    }

    document.getElementById("palpite").value = "";
}

// função encerrar jogo
function encerrarJogo() {
    document.getElementById("palpite").disabled = true;
    document.getElementById("btnChutar").disabled = true;
}

// função reiniciar jogo
function reiniciarJogo() {
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    tentativasRestantes = maxTentativas;

    document.getElementById("mensagem").innerText = "";
    document.getElementById("tentativas").innerText =
        "Tentativas restantes: " + tentativasRestantes;

    document.getElementById("palpite").value = "";
    document.getElementById("palpite").disabled = false;
    document.getElementById("btnChutar").disabled = false;
}

//enviar com "enter"
function verificaEnter(event) {
    if (event.key === "Enter") {
        chutar();
    }
}