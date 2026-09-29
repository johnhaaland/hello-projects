const button = document.getElementById("coinhead-btn");

button.onclick = function () {
    let userChoice = "Head";

    const randomNumber = Math.floor(Math.random() * 2);

    let computerChoice = "";

    if (randomNumber <= 1) {
        computerChoice = "Head";
    } else {
        computerChoice = "Tail";
    }

    console.log(computerChoice);

    let result = "";

    if (userChoice === computerChoice) {
        result = "You Win!";
    } else {
        result = "You lose!"
    }

    alert(result);
};

const tailButton = document.getElementById("cointail-btn");

tailButton.onclick = function () {
    let userChoice = "Tail";

    const randomNumber = Math.floor(Math.random() * 2);

    let computerChoice = "";

    if (randomNumber <= 1) {
        computerChoice = "Head";
    } else {
        computerChoice = "Tail";
    }

    console.log(computerChoice);

    let result = "";

    if (userChoice === computerChoice) {
        result = "You Win!";
    } else {
        result = "You lose!"
    }
    alert(result); 
};


