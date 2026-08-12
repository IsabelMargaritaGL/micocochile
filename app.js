const products = [
  { id: 1, name: "Mudador Anatómico Gris Puntitos", price: 33990 },
  { id: 2, name: "Set de Cuna Colecho Blanco con Puntitos Celestes", price: 43990, stock: "Agotado" },
  { id: 3, name: "Mudador Anatómico Celeste Puntitos", price: 33990 },
  { id: 4, name: "Mudador Anatómico Rosado Puntitos", price: 33990 },
  { id: 5, name: "Sábana Bajera Cama 1 plaza 90x190x20 cms.", price: 17990 },
  { id: 6, name: "Cojín de Lactancia Gris Estrellas", price: 26990 },
  { id: 7, name: "Cubre Colchón Impermeable Cuna Corral 70x100 cms", price: 16990 },
  { id: 8, name: "Almohada Moisés 20x30 cms.", price: 2990 }
];

let cart = JSON.parse(localStorage.getItem("micoco-cart") || "[]");

const money = value =>
  new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0
  }).format(value);

function renderProducts() {
  const grid = document.getElementById("productsGrid");

  grid.innerHTML = products.map((product, index) => `
    <article class="product-card">
      <div class="product-image" aria-label="Imagen ilustrativa de ${product.name}"></div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <div class="price">${money(product.price)}</div>
        ${product.stock ? `<div class="stock">${product.stock}</div>` : ""}
        <button
          class="add-cart"
          data-id="${product.id}"
          ${product.stock ? "disabled" : ""}
        >${product.stock ? "Producto agotado" : "Agregar al carrito"}</button>
      </div>
    </article>
  `).join("");

  document.querySelectorAll(".add-cart:not([disabled])").forEach(button => {
    button.addEventListener("click", () => addToCart(Number(button.dataset.id)));
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) existing.quantity++;
  else cart.push({ ...product, quantity: 1 });

  saveCart();
  openCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
}

function saveCart() {
  localStorage.setItem("micoco-cart", JSON.stringify(cart));
  renderCart();
}

function renderCart() {
  const items = document.getElementById("cartItems");
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = money(total);

  if (!cart.length) {
    items.innerHTML = `<p class="empty-cart">Tu carrito está vacío.</p>`;
    return;
  }

  items.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-thumb"></div>
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <span>${item.quantity} × ${money(item.price)}</span>
        <button class="remove" data-remove="${item.id}">Eliminar</button>
      </div>
    </div>
  `).join("");

  document.querySelectorAll("[data-remove]").forEach(button => {
    button.addEventListener("click", () => removeFromCart(Number(button.dataset.remove)));
  });
}

function openCart() {
  document.getElementById("cart").classList.add("open");
  document.getElementById("cartOverlay").classList.add("open");
}

function closeCart() {
  document.getElementById("cart").classList.remove("open");
  document.getElementById("cartOverlay").classList.remove("open");
}

document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
document.getElementById("cartOverlay").addEventListener("click", closeCart);

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("nav").classList.toggle("open");
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => document.getElementById("nav").classList.remove("open"));
});

document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!cart.length) {
    alert("Tu carrito está vacío.");
    return;
  }
  alert("Aquí podemos conectar posteriormente el proceso real de compra.");
});

renderProducts();
renderCart();
