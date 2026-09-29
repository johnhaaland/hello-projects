let count = 0;

const displayResult = document.getElementById("displayResult");
const counterOperation = document.getElementById("counter-operation");
const counterOperationSub = document.getElementById("counter-operation-sub");
const button = document.getElementById("reset-btn")

counterOperation.addEventListener("click", function() {
    count++
    displayResult.value = count;
});

counterOperationSub.addEventListener("click", function() {
    count--
    displayResult.value = count;
});

button.addEventListener("click", function() {
    count = 0;
    displayResult.value = count;
});

const products = [
    {name: "sneakers", price: 100},
    {name: "t-shirt", price: 50},
    {name: "jeans", price: 80},
    {name: "jacket", price: 150}
];

const productList = document.getElementById("product-list");
