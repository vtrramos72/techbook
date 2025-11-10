let numeroSecreto;
let tentativasRestantes;
let historico = [];

const input = document.getElementById("guessInput");
const botao = document.getElementById("guessButton");
const feedback = document.getElementById("feedback");
const restante = document.getElementById("remaining");
const historyDisplay = document.getElementById("history");
const restartButton = document.getElementById("restartButton");

function iniciarJogo() {
  numeroSecreto = Math.floor(Math.random() * 100) + 1;
  tentativasRestantes = 10;
  historico = [];

  feedback.textContent = "";
  restante.textContent = tentativasRestantes;
  historyDisplay.textContent = "Nenhum ainda";
  input.value = "";
  input.disabled = false;
  botao.disabled = false;
  restartButton.classList.add("hidden");
}

function verificarPalpite() {
  const palpite = Number(input.value);

  if (!palpite || palpite < 1 || palpite > 100) {
    feedback.textContent = "Digite um número válido entre 1 e 100!";
    return;
  }

  historico.push(palpite);
  tentativasRestantes--;
  restante.textContent = tentativasRestantes;
  historyDisplay.textContent = historico.join(", ");

  if (palpite === numeroSecreto) {
    feedback.textContent = " Parabéns! Você acertou!";
    encerrarJogo();
  } else if (tentativasRestantes === 0) {
    feedback.textContent = ` Fim de jogo! O número era ${numeroSecreto}.`;
    encerrarJogo();
  } else if (palpite < numeroSecreto) {
    feedback.textContent = " Tente um número maior!";
  } else {
    feedback.textContent = " Tente um número menor!";
  }

  input.value = "";
}

function encerrarJogo() {
  input.disabled = true;
  botao.disabled = true;
  restartButton.classList.remove("hidden");
}

botao.addEventListener("click", verificarPalpite);
restartButton.addEventListener("click", iniciarJogo);

input.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    verificarPalpite();
  }
});

iniciarJogo();
