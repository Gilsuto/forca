// ===============================
// 🎮 JOGO DA FORCA - JAVASCRIPT
// ===============================

// Lista de palavras disponíveis no jogo
const palavras = [
  "PROGRAMACAO",
  "JAVASCRIPT",
  "FUTEBOL",
  "ACADEMIA",
  "COMPUTADOR"
];

// Variáveis principais do jogo
let palavraSecreta;        // Palavra sorteada
let palavraOculta;         // Array com "_" e letras acertadas
let tentativas;            // Número de erros restantes
let letrasUsadas;          // Letras que o jogador já tentou
let jogoAtivo;             // Controla se o jogo ainda está acontecendo


// ===============================
// 🚀 FUNÇÃO QUE INICIA O JOGO
// ===============================
function iniciarJogo() {

  // Sorteia uma palavra aleatória
  palavraSecreta = palavras[Math.floor(Math.random() * palavras.length)];

  // Cria um array com "_" para cada letra da palavra
  palavraOculta = Array(palavraSecreta.length).fill("_");

  // Define número inicial de tentativas
  tentativas = 6;

  // Zera letras usadas
  letrasUsadas = [];

  // Ativa o jogo
  jogoAtivo = true;

  // Atualiza elementos da tela
  document.getElementById("tentativas").textContent = tentativas;
  document.getElementById("mensagem").textContent = "";
  document.getElementById("letra").disabled = false;

  atualizarTela();
}


// ===============================
// 🔄 ATUALIZA A PALAVRA NA TELA
// ===============================
function atualizarTela() {
  document.getElementById("palavra").textContent = palavraOculta.join(" ");
}


// ===============================
// 🔍 VERIFICA A LETRA DIGITADA
// ===============================
function verificarLetra() {

  // Se o jogo já acabou, não faz nada
  if (!jogoAtivo) return;

  const input = document.getElementById("letra");
  let letra = input.value.toUpperCase().trim();
  input.value = ""; // limpa o campo

  // Verifica se digitou algo válido
  if (letra === "" || letra.length !== 1 || !/[A-Z]/.test(letra)) {
    alert("Digite apenas UMA letra válida.");
    return;
  }

  // Verifica se a letra já foi usada
  if (letrasUsadas.includes(letra)) {
    alert("Você já tentou essa letra!");
    return;
  }

  // Adiciona letra à lista de usadas
  letrasUsadas.push(letra);

  let acertou = false;

  // Percorre a palavra para verificar se a letra existe
  for (let i = 0; i < palavraSecreta.length; i++) {
    if (palavraSecreta[i] === letra) {
      palavraOculta[i] = letra;
      acertou = true;
    }
  }

  // Se não acertou, perde tentativa
  if (!acertou) {
    tentativas--;
    document.getElementById("tentativas").textContent = tentativas;
  }

  atualizarTela();
  verificarFim();
}


// ===============================
// 🏁 VERIFICA SE O JOGO ACABOU
// ===============================
function verificarFim() {

  // Se acabaram as tentativas → perdeu
  if (tentativas === 0) {
    document.getElementById("mensagem").textContent =
      "💀 Você perdeu! A palavra era: " + palavraSecreta;

    finalizarJogo();
  }

  // Se não existir mais "_" → ganhou
  else if (!palavraOculta.includes("_")) {
    document.getElementById("mensagem").textContent =
      "🎉 Parabéns! Você ganhou!";

    finalizarJogo();
  }
}


// ===============================
// 🔒 FINALIZA O JOGO
// ===============================
function finalizarJogo() {
  jogoAtivo = false;
  document.getElementById("letra").disabled = true;
}


// ===============================
// 🔁 REINICIA O JOGO
// ===============================
function reiniciarJogo() {
  iniciarJogo();
}


// ===============================
// ▶️ INICIA AUTOMATICAMENTE
// ===============================
iniciarJogo();