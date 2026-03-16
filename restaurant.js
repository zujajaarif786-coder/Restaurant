// ==============================
// restaurant.js
// Converted from Python project
// ==============================

// Same prices as Python dictionary
var prices = {
  "Burger":   550,
  "Pizza":    1500,
  "Sandwich": 350,
  "Fries":    150,
  "Drink":    100
};

// Change quantity with + / - buttons
function changeQty(amount) {
  var input = document.getElementById("quantity");
  var current = parseInt(input.value) || 1;
  var newVal = current + amount;
  if (newVal < 1)  newVal = 1;
  if (newVal > 99) newVal = 99;
  input.value = newVal;
}

// Place Order — same logic as Python
function placeOrder() {

  // Get values from form
  var food_item = document.getElementById("food-select").value;
  var quantity  = parseInt(document.getElementById("quantity").value);
  var errorMsg  = document.getElementById("error-msg");

  // Validation
  if (food_item === "") {
    errorMsg.textContent = "⚠️ Please select a food item!";
    return;
  }
  if (!quantity || quantity < 1) {
    errorMsg.textContent = "⚠️ Please enter a valid quantity!";
    return;
  }

  errorMsg.textContent = "";

  // Get price (same as Python if/elif block)
  var price = prices[food_item];

  // Calculate total bill
  var total_bill = price * quantity;

  // Calculate discount (same as Python if/elif block)
  var discount;
  if (total_bill > 1000) {
    discount = 10;
  } else if (total_bill >= 500) {
    discount = 5;
  } else {
    discount = 0;
  }

  // Calculate discount amount and final bill
  var Discount_amount = Math.floor(total_bill * discount / 100);
  var final_bill      = total_bill - Discount_amount;

  // Show receipt (same as Python print statements)
  document.getElementById("r-item").textContent      = food_item;
  document.getElementById("r-qty").textContent       = quantity;
  document.getElementById("r-price").textContent     = "Rs " + price;
  document.getElementById("r-total").textContent     = "Rs " + total_bill;
  document.getElementById("r-discount").textContent  = discount + "%";
  document.getElementById("r-discount-amount").textContent = "Rs " + Discount_amount;
  document.getElementById("r-final").textContent     = "Rs " + final_bill;

  // Show discount badge if any discount applied
  var badge = document.getElementById("discount-badge");
  if (discount > 0) {
    badge.style.display = "block";
    badge.textContent   = "🎉 You saved Rs " + Discount_amount + " with " + discount + "% discount!";
  } else {
    badge.style.display = "none";
  }

  // Hide order form, show receipt
  document.getElementById("order-card").classList.add("hidden");
  document.getElementById("receipt-card").classList.remove("hidden");
}

// Reset — go back to order form
function resetOrder() {
  document.getElementById("food-select").value = "";
  document.getElementById("quantity").value    = 1;
  document.getElementById("error-msg").textContent = "";
  document.getElementById("order-card").classList.remove("hidden");
  document.getElementById("receipt-card").classList.add("hidden");
}
