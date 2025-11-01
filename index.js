// Rock Paper Scissor

const choices = ["Rock", "Paper", "Scissors"];

const userDisplay = document.getElementById("userDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultDisplay");
const playerScoreDisplay = document.getElementById("playerScoreDisplay");
const computerScoreDisplay = document.getElementById("computerScoreDisplay");

let playerScore = 0;
let computerScore = 0;

function Game(userSelection) {
  const computerChoice = choices[Math.floor(Math.random() * 3)];
  let result = "";

  if (userSelection === computerChoice) {
    result = "IT'S A TIE! 🤝";
  } else {
    switch (userSelection) {
      case "rock":
        result = computerChoice === "Scissors" ? "YOU WIN!" : "YOU LOSE!";
        break;
      case "paper":
        result = computerChoice === "Rock" ? "YOU WIN!" : "YOU LOSE!";
        break;
      case "scissors":
        result = computerChoice === "Paper" ? "YOU WIN!" : "YOU LOSE!";
        break;
    }
  }

  userDisplay.textContent = `USER:   ${userSelection}`;
  computerDisplay.textContent = `Computer:   ${computerChoice}`;
  resultDisplay.textContent = result;

  resultDisplay.classList.remove("blueText", "brownText");

  switch (result) {
    case "YOU WIN!":
      resultDisplay.classList.add("blueText");
      playerScore++;
      playerScoreDisplay.textContent = playerScore;
      break;
    case "YOU LOSE!":
      resultDisplay.classList.add("brownText");
      computerScore++;
      computerScoreDisplay.textContent = computerScore;
      break;
  }
}
