
let randomNumber;
let attemptsLeft;
let playerName = '';

const guessInput = document.getElementById("guessInput");
const feedback = document.getElementById("feedback");
const attemptsDisplay = document.getElementById("attemptsLeft");
const progress = document.getElementById("attemptProgress");
const confettiCanvas = document.getElementById("confettiCanvas");

function startGame() {
  const nameInput = document.getElementById("playerNameInput").value.trim();
  if (!nameInput) {
    alert("Please enter your name!");
    return;
  }

  playerName = nameInput;
  document.getElementById("welcomeText").textContent = `Good luck, ${playerName}! 🎉`;
  document.getElementById("nameModal").style.display = "none";
  document.getElementById("gameBox").style.display = "block";
  restartGame();
  guessInput.focus();
}

function restartGame() {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  attemptsLeft = 5;
  guessInput.value = "";
  showFeedback("Game restarted.", "success");
  updateProgress();
  guessInput.focus();
}

function makeGuess() {
  const guess = parseInt(guessInput.value);

  if (isNaN(guess) || guess < 1 || guess > 100) {
    showFeedback("Please enter a valid number between 1 and 100.", "error");
    return;
  }

  attemptsLeft--;
  updateProgress();

  if (guess === randomNumber) {
    showFeedback(`🎉 Well done, ${playerName}! You guessed it right!`, "success");
    launchConfetti();
  } else if (attemptsLeft === 0) {
    showFeedback(`❌ Sorry ${playerName}, you're out of attempts! The number was ${randomNumber}.`, "error");
  } else {
    const hint = guess < randomNumber ? "higher" : "lower";
    showFeedback(`❗ Nope! Try a ${hint} number.`, "warning");
  }

  guessInput.value = "";
  guessInput.focus();
}

function updateProgress() {
  attemptsDisplay.textContent = attemptsLeft;
  progress.value = attemptsLeft;
}

function showFeedback(message, type) {
  feedback.textContent = message;
  feedback.className = `feedback ${type}`;
}

function toggleMode() {
  document.body.classList.toggle("dark-mode");
  document.body.classList.toggle("light-mode");
}

function launchConfetti() {
  confetti.create(confettiCanvas, {
    resize: true,
    useWorker: true
  })({
    particleCount: 150,
    spread: 70,
    origin: { y: 0.6 }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  guessInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      makeGuess();
    }
  });
});
