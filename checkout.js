document.addEventListener("DOMContentLoaded", function () {
    const orderItemsContainer = document.getElementById("order-items");
    const orderTotal = document.getElementById("order-total");
    const checkoutForm = document.getElementById("checkout-form");
  
    const cartData = JSON.parse(localStorage.getItem("cart")) || [];
  
    function renderOrderSummary() {
      if (cartData.length === 0) {
        orderItemsContainer.innerHTML = "<p>Your cart is empty. Please add items to your cart before proceedin.</p>";
        return;
      }
  
      let total = 0;
      orderItemsContainer.innerHTML = "";
  
      cartData.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
  
        const itemDiv = document.createElement("div");
        itemDiv.classList.add("order-item");
  
        itemDiv.innerHTML = `
          <img src="${item.image}" alt="${item.title}" class="order-item-img">
          <div class="order-item-details">
          <h3 class="cart-item-title">${item.name}</h3>
            <p>Price: ₹${item.price}</p>
            <p>Quantity: ${item.quantity}</p>
            <p>Subtotal: ₹${itemTotal}</p>
          </div>
        `;
  
        orderItemsContainer.appendChild(itemDiv);
      });
  
      orderTotal.textContent = `Total: ₹${total}`;
    }
  
    renderOrderSummary();
  
    checkoutForm.addEventListener("submit", function (e) {
      e.preventDefault();
  
      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const address = document.getElementById("address").value;
      const paymentMethod = document.getElementById("payment-method").value;
  
      if (!name || !email || !address) {
        alert("Please fill in all fields.");
        return;
      }
  
      const orderDetails = {
        name,
        email,
        address,
        paymentMethod,
        items: cartData,
      };
  
      console.log("Order Details:", orderDetails);
  
      localStorage.removeItem("cart"); 
  
      alert("Your order has been placed successfully!");
      window.location.href = "thankyou.html"; 
    })
  });
  