
document.addEventListener("DOMContentLoaded", function () {
  const cartContainer = document.getElementById("cart-items");
  const totalContainer = document.getElementById("cart-total");
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  function updateLocalStorage() {
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  function calculateTotal() {
    let total = 0;
    cart.forEach(item => {
      total += item.price * item.quantity;
    });
    totalContainer.textContent = `Total: ₹${total.toLocaleString()}`;
  }

  function renderCartItems() {
    cartContainer.innerHTML = "";

    if (cart.length === 0) {
      cartContainer.innerHTML = "<p>Your cart is empty 😢</p>";
      totalContainer.textContent = "Total: ₹0";
      return;
    }

    cart.forEach((item, index) => {
      const itemTotal = item.price * item.quantity;

      const itemDiv = document.createElement("div");
      itemDiv.classList.add("cart-item");

      itemDiv.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-details">
          <h3 class="cart-item-title">${item.name}</h3>
          <p>Price: ₹${item.price}</p>
          <p>
            Quantity:
            <button class="qty-btn decrease" data-index="${index}">−</button>
            <span class="qty">${item.quantity}</span>
            <button class="qty-btn increase" data-index="${index}">+</button>
          </p>
          <p>Subtotal: ₹${itemTotal}</p>
          <button class="remove-item" data-index="${index}">Remove</button>
        </div>
      `;

      cartContainer.appendChild(itemDiv);
    });

    calculateTotal();
  }

  cartContainer.addEventListener("click", function (e) {
    const target = e.target;

    if (target.classList.contains("increase") || target.classList.contains("decrease")) {
      const index = parseInt(target.dataset.index);
      if (target.classList.contains("increase")) {
        cart[index].quantity += 1;
      } else if (target.classList.contains("decrease") && cart[index].quantity > 1) {
        cart[index].quantity -= 1;
      }
      updateLocalStorage();
      renderCartItems();
    }

    if (target.classList.contains("remove-item")) {
      const index = parseInt(target.dataset.index);
      cart.splice(index, 1);
      updateLocalStorage();
      renderCartItems();
    }
  });

  renderCartItems();
});
document.addEventListener("DOMContentLoaded", function () {
  const cartItemsContainer = document.querySelector(".cart-items");

  function updateTotal() {
    let total = 0;
    document.querySelectorAll(".cart-item").forEach(item => {
      const quantity = parseInt(item.querySelector(".item-quantity").value);
      const priceText = item.querySelector(".item-price").textContent;
      const price = parseFloat(priceText.replace(/[₹,]/g, ''));
      total += price * quantity;
    });
    document.querySelector(".total-price").textContent = `Total: ₹${total.toLocaleString()}`;
  }

  cartItemsContainer.addEventListener("click", function (e) {
    const target = e.target;

    if (target.classList.contains("increase") || target.classList.contains("decrease")) {
      const item = target.closest(".cart-item");
      const input = item.querySelector(".item-quantity");
      let quantity = parseInt(input.value);

      if (target.classList.contains("increase")) {
        quantity++;
      } else if (target.classList.contains("decrease") && quantity > 1) {
        quantity--;
      }

      input.value = quantity;
      updateTotal();
    }

    if (target.classList.contains("remove-item")) {
      target.closest(".cart-item").remove();
      updateTotal();
    }
  });

  document.querySelectorAll(".item-quantity").forEach(input => {
    input.addEventListener("change", () => {
      if (parseInt(input.value) < 1) input.value = 1;
      updateTotal();
    });
  });

  updateTotal(); 
});

document.addEventListener("DOMContentLoaded", function () {
  const cartContainer = document.getElementById("cart-items");
  const cartData = JSON.parse(localStorage.getItem("cart")) || [];

  function renderCartItems() {
    cartContainer.innerHTML = "";
    let total = 0;

    cartData.forEach(item => {
      const itemTotal = item.price * item.quantity;
      total += itemTotal;

      const itemDiv = document.createElement("div");
      itemDiv.classList.add("cart-item");

      itemDiv.innerHTML = `
        <img src="${item.image}" alt="${item.title}" class="cart-item-img">
        <div class="cart-item-details">
          <h3 class="cart-item-title">${item.title}</h3>
          <p>Price: ₹${item.price}</p>
          <p>Quantity: 
            <button class="qty-btn decrease" data-id="${item.id}">−</button>
            <span class="qty">${item.quantity}</span>
            <button class="qty-btn increase" data-id="${item.id}">+</button>
          </p>
          <p>Subtotal: ₹${itemTotal}</p>
        </div>
      `;
      cartContainer.appendChild(itemDiv);
    });

    document.getElementById("cart-total").textContent = `Total: ₹${total}`;
  }

  renderCartItems();

  document.getElementById('checkout-btn').addEventListener('click', function() {
    const cartData = JSON.parse(localStorage.getItem("cart")) || [];
    
    if (cartData.length === 0) {
      alert('Your cart is empty! Please add some items to proceed.');
      return;
    }

    window.location.href = "checkout.html";
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const cartContainer = document.getElementById("cart-items");
  let cartData = JSON.parse(localStorage.getItem("cart")) || [];

  function renderCartItems() {
    cartContainer.innerHTML = "";
    let total = 0;

    cartData.forEach((item, index) => {
      const itemTotal = item.price * (item.quantity || 1);
      total += itemTotal;

      const itemDiv = document.createElement("div");
      itemDiv.classList.add("cart-item");

      itemDiv.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-details">
          <h3 class="cart-item-title">${item.name}</h3>
          <p>Price: ₹${item.price}</p>
          <p>Quantity: ${item.quantity || 1}</p>
          <p>Subtotal: ₹${itemTotal}</p>
          <button class="remove-item" data-index="${index}">Remove</button>
        </div>
      `;
      cartContainer.appendChild(itemDiv);
    });

    document.getElementById("cart-total").textContent = `Total: ₹${total}`;
    attachRemoveListeners();
  }

  function attachRemoveListeners() {
    document.querySelectorAll(".remove-item").forEach(button => {
      button.addEventListener("click", function () {
        const index = this.dataset.index;
        cartData.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cartData));
        renderCartItems();
      });
    });
  }

  document.getElementById("checkout-btn").addEventListener("click", () => {
    window.location.href = "checkout.html";
  });

  renderCartItems();
});
