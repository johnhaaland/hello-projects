// Step 1: the data — array of service objects
const services = [
  { name: "Landing page", price: 150 },
  { name: "Extra page", price: 75 },
  { name: "Custom CSS", price: 50 },
  { name: "Contact form", price: 40 }
];

const servicesList = document.getElementById("services-list");
const totalPriceEl = document.getElementById("total-price");

// Step 2: loop through the array to BUILD the checkboxes
services.forEach((service, index) => {
  const wrapper = document.createElement("div");
  wrapper.innerHTML = `
    <label>
      <input type="checkbox" data-index="${index}">
      ${service.name} - $${service.price}
    </label>
  `;
  servicesList.appendChild(wrapper);
});

// Step 3: whenever ANY checkbox changes, recalculate the total
servicesList.addEventListener("change", calculateTotal);

function calculateTotal() {
  let total = 0;

  // Step 4: loop through the array AGAIN to check what's selected
  services.forEach((service, index) => {
    const checkbox = document.querySelector(`input[data-index="${index}"]`);
    if (checkbox.checked) {
      total += service.price;
    }
  });

  totalPriceEl.textContent = total;
}




    





