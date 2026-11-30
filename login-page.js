const incrementBtn = document.getElementById("increment-btn");
const decrementBtn = document.getElementById("decrement-btn");
const resetBtn = document.getElementById("reset-btn");

incrementBtn.addEventListener("click", () => {

});

decrementBtn.addEventListener("click", () => {
  let count = parseInt(localStorage.getItem("count")) || 0;
  count--;
  localStorage.setItem("count", count);
  alert(`Count decremented to: ${count}`);
});