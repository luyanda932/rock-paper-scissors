let humanScore = 0;
let computerScore = 0;

const rockButton = document.querySelector("#rock");
rockButton.addEventListener("click", () => playRound("rock"));

const paperButton = document.querySelector("#paper");
paperButton.addEventListener("click", () => playRound("paper"));

const scissorsButton = document.querySelector("#scissors");
scissorsButton.addEventListener("click", () => playRound("scissors"));

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function playRound(playerChoice) {
  const humanChoice = playerChoice;
  const computerChoice = getComputerChoice();

  const divResult = document.querySelector("#result");
  const score = document.querySelector("#score");
  const finalResult = document.querySelector("#final-result");

  if (humanScore === 0 && computerScore === 0) {
    finalResult.textContent = "";
  }

  if (humanChoice === computerChoice) {
    divResult.textContent = `It's a tie! Both chose ${humanChoice}.`;
    score.textContent = `Running score: You ${humanScore} - Computer ${computerScore}.`;
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    humanScore++;
    divResult.textContent = `You win! ${humanChoice} beats ${computerChoice}.`;
    score.textContent = `Running score: You ${humanScore} - Computer ${computerScore}.`;
  } else {
    computerScore++;
    divResult.textContent = `You lose! ${computerChoice} beats ${humanChoice}.`;
    score.textContent = `Running score: You ${humanScore} - Computer ${computerScore}.`;
  }

  if (humanScore === 5) {
    finalResult.textContent = "\nCongratulations! You won the game!";
    humanScore = 0;
    computerScore = 0;
  } else if (computerScore === 5) {
    finalResult.textContent = "\nSorry! You lost the game.";
    humanScore = 0;
    computerScore = 0;
  }
}
