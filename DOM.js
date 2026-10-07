const displayInput =  document.getElementById("display-input");
const itemList = document.getElementById("item-list");
const addItems = document.getElementById("add-items-btn");

addItems.addEventListener("click", function(event) {
    event.preventDefault();

    const itemText = displayInput.value;

    if (itemText.trim() === "") {
        return;
    }

    const li = document.createElement("li");

    li.textContent = itemText;

    itemList.appendChild(li);

    displayInput.value = "";
})






