
let userScore = 0;
let computerScore = 0;

function playGame(userChoice) {

    let choices = ["Rock", "Paper", "Scissors"];

    let randomNumber = Math.floor(Math.random() * 3);

    let computerChoice = choices[randomNumber];

    document.getElementById("user").innerText =
        "Your Choice: " + userChoice;

    document.getElementById("computer").innerText =
        "Computer Choice: " + computerChoice;

    if (userChoice === computerChoice) {

        document.getElementById("result").innerText = "Draw!";

    }
    else if (
        (userChoice === "Rock" && computerChoice === "Scissors") ||
        (userChoice === "Paper" && computerChoice === "Rock") ||
        (userChoice === "Scissors" && computerChoice === "Paper")
    ) {

        userScore++;

        document.getElementById("result").innerText = "You Win!";

    }
    else {

        computerScore++;

        document.getElementById("result").innerText = "Computer Wins!";

    }

    document.getElementById("score").innerText =
        "Your Score: " + userScore +
        " | Computer Score: " + computerScore;

}

function restartGame() {

    userScore = 0;
    computerScore = 0;

    document.getElementById("result").innerText = "Let's Play!";

    document.getElementById("user").innerText = "Your Choice: -";

    document.getElementById("computer").innerText =
        "Computer Choice: -";

    document.getElementById("score").innerText =
        "Your Score: 0 | Computer Score: 0";

}
