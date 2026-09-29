const button = document.querySelectorAll(".choice");

const choices = ["Rock", "Paper", "Scissors"];

button.forEach(button => {
    const playerChoice = button.textContent.trim();

    const computerChoice = choices[Math.floor(Math.random() * choices.length)];

    let result;

    if (playerChoice.includes(computerChoice)) {
        result = "It is a draw";
    } else if (
        (playerChoice.includes("Rock") && 
        computerChoice === "Scissors") || 
        (playerChoice.includes("Paper") && 
        computerChoice === "Rock") || 
        (playerChoice.includes("Scissors") && 
        computerChoice === "Paper")
    ) {
        result = "You win!";
    } else {
        result = "Computer Wins"
    }

    document.getElementById("result").textContent = `You: ${playerChoice} | computer:
    ${computerChoice} - ${result}`;
});