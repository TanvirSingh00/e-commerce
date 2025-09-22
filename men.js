
const mainImage = document.getElementById('mainImage');
const thumbnails = document.querySelectorAll('.thumbnail');
const prevArrow = document.getElementById('prevArrow');
const nextArrow = document.getElementById('nextArrow');

let currentIndex = 0;

function updateMainImage(index) {
  if (index < 0 || index >= thumbnails.length) return;

  mainImage.src = thumbnails[index].dataset.full;
  thumbnails.forEach(thumb => thumb.classList.remove('active'));
  thumbnails[index].classList.add('active');
  currentIndex = index;
}


thumbnails.forEach((thumbnail, index) => {
  const changeImage = () => updateMainImage(index);
  thumbnail.addEventListener('click', changeImage);
  thumbnail.addEventListener('mouseover', changeImage);
});


prevArrow?.addEventListener('click', () => {
  const newIndex = (currentIndex - 1 + thumbnails.length) % thumbnails.length;
  updateMainImage(newIndex);
});

nextArrow?.addEventListener('click', () => {
  const newIndex = (currentIndex + 1) % thumbnails.length;
  updateMainImage(newIndex);
});


const addToCartBtn = document.querySelector(".buy-button");

if (addToCartBtn) {
  addToCartBtn.addEventListener("click", () => {
    const name = addToCartBtn.dataset.name;
    const price = parseFloat(addToCartBtn.dataset.price);
    const image = addToCartBtn.dataset.image;

    const product = { name, price, image, quantity: 1 };

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingProduct = cart.find(item => item.name === name);

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      cart.push(product);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(`${name} added to cart! 🛒`);
  });
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartCount = document.getElementById("cartCount");
  if (cartCount) {
    cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
  }
}


const cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartContainer = document.getElementById('cartContainer');


function renderCart() {
  if (!cartContainer) return;

  if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is empty 😢</p>";
    return;
  }

  cartContainer.innerHTML = "";

  cart.forEach((item, index) => {
    const cartItem = document.createElement("div");
    cartItem.classList.add("cart-item");

    cartItem.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-image">
      <div class="cart-details">
        <h2>${item.name}</h2>
        <p>Unit Price: ₹${item.price.toFixed(2)}</p>
        <p>Quantity: ${item.quantity}</p>
        <p>Total: ₹${(item.price * item.quantity).toFixed(2)}</p>
        <button onclick="removeItem(${index})" class="remove-button">Remove</button>
      </div>
    `;

    cartContainer.appendChild(cartItem);
  });
}


function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
  updateCartCount();
}


updateCartCount();
renderCart();
document.addEventListener("DOMContentLoaded", function () {
  const searchBar = document.getElementById("searchBar");
  const products = document.querySelectorAll(".p, .p2");

  searchBar.addEventListener("input", () => {
    const query = searchBar.value.toLowerCase();

    products.forEach(product => {
      const title = product.getAttribute("data-title").toLowerCase();
      const isVisible = title.includes(query);
      product.style.display = isVisible ? "block" : "none";
    });
  });
});
