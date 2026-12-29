const moves = {
    rock: { label: "Rock", icon: "✊" },
    paper: { label: "Paper", icon: "✋" },
    scissors: { label: "Scissors", icon: "✌️" }
};

const moveNames = Object.keys(moves);
const playerScoreElement = document.querySelector("#player-score");
const computerScoreElement = document.querySelector("#computer-score");
const playerChoiceElement = document.querySelector("#player-choice");
const computerChoiceElement = document.querySelector("#computer-choice");
const playerChoiceNameElement = document.querySelector("#player-choice-name");
const computerChoiceNameElement = document.querySelector("#computer-choice-name");
const gameMessageElement = document.querySelector("#game-message");

let playerScore = 0;
let computerScore = 0;

function playRound(playerMove) {
    const computerMove = moveNames[Math.floor(Math.random() * moveNames.length)];
    let result;

    if (playerMove === computerMove) {
        result = "draw";
    } else if (
        (playerMove === "rock" && computerMove === "scissors") ||
        (playerMove === "paper" && computerMove === "rock") ||
        (playerMove === "scissors" && computerMove === "paper")
    ) {
        result = "win";
        playerScore += 1;
    } else {
        result = "lose";
        computerScore += 1;
    }

    playerChoiceElement.textContent = moves[playerMove].icon;
    computerChoiceElement.textContent = moves[computerMove].icon;
    playerChoiceNameElement.textContent = moves[playerMove].label;
    computerChoiceNameElement.textContent = moves[computerMove].label;
    playerScoreElement.textContent = playerScore;
    computerScoreElement.textContent = computerScore;
    gameMessageElement.dataset.result = result;

    if (result === "draw") {
        gameMessageElement.textContent = `It's a draw! You both chose ${moves[playerMove].label}.`;
    } else if (result === "win") {
        gameMessageElement.textContent = `${moves[playerMove].label} beats ${moves[computerMove].label}. You win!`;
    } else {
        gameMessageElement.textContent = `${moves[computerMove].label} beats ${moves[playerMove].label}. Computer wins!`;
    }
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    playerScoreElement.textContent = "0";
    computerScoreElement.textContent = "0";
    playerChoiceElement.textContent = "?";
    computerChoiceElement.textContent = "?";
    playerChoiceNameElement.textContent = "Waiting";
    computerChoiceNameElement.textContent = "Waiting";
    gameMessageElement.textContent = "Choose your move to start playing.";
    delete gameMessageElement.dataset.result;
}

document.querySelectorAll(".move-button").forEach((button) => {
    button.addEventListener("click", () => playRound(button.dataset.move));
});

document.querySelector("#reset-button").addEventListener("click", resetGame);
