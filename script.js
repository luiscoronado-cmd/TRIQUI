const board = document.getElementById("board");
const resetBtn = document.getElementById("resetBtn");
// Elementos del popup ganador
const winnerPopup = document.getElementById("winnerPopup");
const winnerIcon = document.getElementById("winnerIcon");
const winnerTitle = document.getElementById("winnerTitle");
const winnerBody = document.getElementById("winnerBody");

const scorePatriotas = document.getElementById("scorePatriotas");
const scoreEspanoles = document.getElementById("scoreEspanoles");

let currentPlayer = "patriotas";
let gameActive = true;
let gameState = Array(9).fill("");
let scores = { patriotas: 0, espanoles: 0 };
let roundsPlayed = 0;

// Rutas a las imágenes para el popup de victoria
const victoryImages = {
  patriotas: "img/patriotas.png",
  espanoles: "img/españoles.png",
  empate: "img/ayuda.png"
};

const images = {
  patriotas: "img/patriotas.png",
  espanoles: "img/españoles.png"
};

const winningConditions = [
  [0,1,2],[3,4,5],[6,7,8], 
  [0,3,6],[1,4,7],[2,5,8], 
  [0,4,8],[2,4,6]          
];

// Crear tablero
function createBoard() {
  board.innerHTML = "";
  gameState = Array(9).fill("");
  gameActive = true;
  currentPlayer = "patriotas";

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell", `cell-${i}`);
    cell.setAttribute("data-index", i);
    cell.addEventListener("click", handleCellClick);
    board.appendChild(cell);
  }
}

// Manejo de clic en celda
function handleCellClick(e) {
  const index = e.target.getAttribute("data-index");
  if (gameState[index] !== "" || !gameActive) return;

  gameState[index] = currentPlayer;
  const img = document.createElement("img");
  img.src = images[currentPlayer];
  e.target.appendChild(img);

  checkWinner();
  currentPlayer = currentPlayer === "patriotas" ? "espanoles" : "patriotas";
}

// Verificar ganador de ronda
function checkWinner() {
  for (let condition of winningConditions) {
    const [a, b, c] = condition;
    if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
      gameActive = false;
      scores[gameState[a]]++;
      roundsPlayed++;
      updateScores();
      
      let titleText = "";
      let bodyText = "";
      let imgSrc = victoryImages[gameState[a]];

      if (gameState[a] === "patriotas") {
         titleText = "¡VICTORIA DE LIBERTADORES!";
         bodyText = "Los Patriotas han ganado esta batalla.";
      } else {
         titleText = "¡VICTORIA REALISTA!";
         bodyText = "Las fuerzas del Rey han tomado la posición.";
      }

      showWinnerPopup(titleText, bodyText, imgSrc);
      checkBestOfFive();
      return;
    }
  }

  if (!gameState.includes("")) {
    gameActive = false;
    roundsPlayed++;
    showWinnerPopup("¡ES UN EMPATE!", "Ningún bando ha logrado la ventaja estratégica.", victoryImages.empate);
    checkBestOfFive(); 
  }
}

// Actualizar marcadores
function updateScores() {
  scorePatriotas.textContent = `PATRIOTAS: ${scores.patriotas}`;
  scoreEspanoles.textContent = `REALISTAS: ${scores.espanoles}`;
}

// Popup ganador
function showWinnerPopup(title, body, imageSource) {
  winnerTitle.textContent = title;
  winnerBody.textContent = body;
  winnerIcon.src = imageSource;
  winnerPopup.style.display = "block";
}

function closePopup() {
  winnerPopup.style.display = "none"; // Oculta la ventana
  createBoard(); // <--- ¡ESTA ES LA CLAVE! Limpia el tablero para la siguiente ronda
}
// Mejor de 5
function checkBestOfFive() {
  setTimeout(() => {
    if (scores.patriotas === 3 || scores.espanoles === 3 || roundsPlayed === 5) {
        let finalTitle = "";
        let finalBody = "";
        let finalImg = "";

        if (scores.patriotas > scores.espanoles) {
            finalTitle = "¡VICTORIA FINAL LIBERTADORA!";
            finalBody = `¡Han ganado la guerra al mejor de 5 rondas! (${scores.patriotas} a ${scores.espanoles})`;
            finalImg = victoryImages.patriotas;
        } else if (scores.espanoles > scores.patriotas) {
            finalTitle = "¡VICTORIA FINAL REALISTA!";
            finalBody = `¡Han ganado la guerra al mejor de 5 rondas! (${scores.espanoles} a ${scores.patriotas})`;
            finalImg = victoryImages.espanoles;
        } else {
            finalTitle = "¡EMPATE GENERAL!";
            finalBody = "La guerra ha terminado sin un vencedor claro.";
            finalImg = victoryImages.empate;
        }

        closePopup();
        
        setTimeout(() => {
             showWinnerPopup(finalTitle, finalBody, finalImg);
             scores = { patriotas: 0, espanoles: 0 };
             roundsPlayed = 0;
             updateScores();
             createBoard();
        }, 500); 
      }
  }, 1000);
}

// Reiniciar juego manual
function resetGame() {
  scores = { patriotas: 0, espanoles: 0 };
  roundsPlayed = 0;
  updateScores();
  createBoard();
  closePopup();
}

resetBtn.addEventListener("click", resetGame);

// ---------------------------
// 🔹 PREGUNTAS CON CRONÓMETRO
// ---------------------------
let timerInterval;
let timeLeft = 30;

const questions = [
  "¿Cuál fue la batalla más importante de la independencia?",
  "¿En qué año se firmó el Acta de Independencia?",
  "¿Quién fue el líder de los libertadores?",
  "¿Qué país apoyó inicialmente a los realistas?",
  "¿Qué significa libertad para ti?"
];

function showQuestion(index) {
  document.getElementById("questionText").textContent = questions[index];
  document.getElementById("questionPopup").style.display = "block";

  timeLeft = 30;
  document.getElementById("timer").textContent = `⏳ ${timeLeft}`;
  
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").textContent = `⏳ ${timeLeft}`;
    if (timeLeft <= 0) {
      closeQuestionPopup();
    }
  }, 1000);
}

function closeQuestionPopup() {
  clearInterval(timerInterval);
  document.getElementById("questionPopup").style.display = "none";
}

// ---------------------------
// 🔹 POPUPS DE AYUDA
// ---------------------------
const helpBtn = document.getElementById("helpBtn");
const helpPopup1 = document.getElementById("helpPopup1");
const helpPopup2 = document.getElementById("helpPopup2");
const nextHelp = document.getElementById("nextHelp");
const closeHelp = document.getElementById("closeHelp");

helpBtn.addEventListener("click", () => {
  helpPopup1.style.display = "block";
});

nextHelp.addEventListener("click", () => {
  helpPopup1.style.display = "none";
  helpPopup2.style.display = "block";
});

closeHelp.addEventListener("click", () => {
  helpPopup2.style.display = "none";
});

createBoard();

// LÓGICA DE LA PANTALLA DE INICIO
const pantallaInicio = document.getElementById("pantallaInicio");
const btnJugar = document.getElementById("btnJugar");

btnJugar.addEventListener("click", () => {
  // Efecto de desvanecimiento
  pantallaInicio.style.opacity = "0";
  pantallaInicio.style.transition = "opacity 0.5s";
  
  // Esperar a que termine la transición para quitarlo del HTML
  setTimeout(() => {
    pantallaInicio.style.display = "none";
  }, 500);
});