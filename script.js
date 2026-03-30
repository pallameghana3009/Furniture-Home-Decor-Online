// ================= PRODUCTS (50 ITEMS WITH WORKING IMAGES) =================
const categories = ["sofa", "table", "bed", "chair"];
const products = [];

for (let i = 1; i <= 50; i++) {
  const category = categories[i % 4];

  products.push({
    name: category.toUpperCase() + " " + i,
    price: Math.floor(Math.random() * 30000) + 2000,
    category: category,
    image: `https://picsum.photos/400/300?random=${i}`
  });
}

// ================= ELEMENTS =================
const productDiv = document.getElementById("products");
const cartDiv = document.getElementById("cart");
const totalDiv = document.getElementById("total");
const countDiv = document.getElementById("count");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ================= SEARCH =================
document.getElementById("search").addEventListener("input", function () {
  const value = this.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(value));
  displayProducts(filtered);
});

// ================= FILTER =================
document.getElementById("filter").addEventListener("change", function () {
  const value = this.value;

  if (value === "all") {
    displayProducts(products);
  } else {
    const filtered = products.filter(p => p.category === value);
    displayProducts(filtered);
  }
});

// ================= DISPLAY PRODUCTS =================
function displayProducts(list = products) {
  productDiv.innerHTML = "";

  list.forEach((p) => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <img src="${p.image}" 
           onerror="this.src='https://via.placeholder.com/300x200?text=Image'"
           onclick='showDetails(${JSON.stringify(p)})'>

      <h3>${p.name}</h3>
      <p class="price">₹${p.price}</p>

      <button onclick='addToCart(${JSON.stringify(p)})'>
        Add to Cart
      </button>
    `;

    productDiv.appendChild(div);
  });
}

// ================= CART =================
function addToCart(product) {
  const existing = cart.find(item => item.name === product.name);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

function displayCart() {
  cartDiv.innerHTML = "";
  let total = 0;

  cart.forEach((item, i) => {
    total += item.price * item.qty;

    cartDiv.innerHTML += `
      <div class="cart-item">
        ${item.name} (x${item.qty}) - ₹${item.price * item.qty}
        <button onclick="removeItem(${i})">❌</button>
      </div>
    `;
  });

  totalDiv.innerText = "Total: ₹" + total;
  countDiv.innerText = cart.length;
}

// ================= POPUP =================
function showDetails(product) {
  document.getElementById("popup").classList.remove("hidden");

  document.getElementById("popup-img").src = product.image;
  document.getElementById("popup-name").innerText = product.name;
  document.getElementById("popup-price").innerText = "₹" + product.price;

  document.getElementById("popup-btn").onclick = function () {
    addToCart(product);
  };
}

function closePopup() {
  document.getElementById("popup").classList.add("hidden");
}

// ================= DARK MODE =================
function toggleDark() {
  document.body.classList.toggle("dark");
}

// ================= LOAD =================
displayProducts();
displayCart();