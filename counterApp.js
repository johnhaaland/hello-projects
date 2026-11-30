const incrementBtn = document.getElementById("increment-btn");
const decrementBtn = document.getElementById("decrement-btn");
const counterResult = document.getElementsByClassName("counter-result");
const resetBtn = document.getElementById("reset-btn");
let count = 0;

incrementBtn.addEventListener = ("click", function() {
    count++;
    counterResult.textContent = count;
})
