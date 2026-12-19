
const addButtons = document.querySelectorAll(".add-btn");

const CART_KEY = "weekendCart";

/* ---------- Helpers (shared by all pages) ---------- */
function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch (e) { return []; }
}
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateBadge();
}
function money(n) { return "$" + n.toFixed(2); }
function cartCount(cart) { return cart.reduce((sum, i) => sum + i.qty, 0); }
function cartTotal(cart) { return cart.reduce((sum, i) => sum + i.price * i.qty, 0); }
function esc(text) {
  return String(text).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    toast.style.cssText = "top:96px;bottom:auto;right:24px;";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2800);
}

/* ---------- Navbar: cart badge + mobile menu button ---------- */
function updateBadge() {
  const n = cartCount(getCart());
  document.querySelectorAll(".cart-count").forEach(b => b.textContent = n);
}
updateBadge();

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", open);
    menuToggle.textContent = open ? "✕" : "☰";
  });
}

addButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".product-card");
    const name = card.querySelector("h3").textContent.trim();
    const cart = getCart();
    const item = cart.find(i => i.name === name);
    if (item) {
      item.qty++;
    } else {
      cart.push({
        name: name,
        price: parseFloat(card.querySelector(".product-price").textContent.replace("$", "")),
        image: card.querySelector("img").src,
        qty: 1
      });
    }
    saveCart(cart);                       // also updates the navbar number

    btn.textContent = "Added ✓";
    setTimeout(() => btn.textContent = "Add to cart +", 900);
  });
});

/* ---------- Cart page: show items, change quantity, remove, clear, checkout ---------- */
const cartItemsBox = document.getElementById("cart-items");
if (cartItemsBox) {
  const renderCart = () => {
    const cart = getCart();
    const n = cartCount(cart);
    const sum = cartTotal(cart);

    // show the cart or the "empty" message
    document.getElementById("cart-content").classList.toggle("hidden", cart.length === 0);
    document.getElementById("empty-cart").classList.toggle("hidden", cart.length > 0);

    document.getElementById("cart-item-label").textContent = n + (n === 1 ? " item" : " items");
    document.getElementById("summary-count").textContent = n;
    document.getElementById("cart-subtotal").textContent = money(sum);
    document.getElementById("cart-total").textContent = money(sum);

    cartItemsBox.innerHTML = cart.map(i => `
      <div class="cart-item">
        <img src="${esc(i.image)}" alt="${esc(i.name)}">
        <div>
          <h3>${esc(i.name)}</h3>
          <p>${money(i.price)} each</p>
          <div class="quantity-control">
            <button data-action="minus" data-name="${esc(i.name)}" aria-label="Decrease quantity">−</button>
            <span>${i.qty}</span>
            <button data-action="plus" data-name="${esc(i.name)}" aria-label="Increase quantity">+</button>
          </div>
          <div><button class="remove-btn" data-action="remove" data-name="${esc(i.name)}">Remove</button></div>
        </div>
        <div class="cart-item-price">${money(i.price * i.qty)}</div>
      </div>`).join("");
  };

  // one listener for all the +, − and Remove buttons (event delegation)
  cartItemsBox.addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (!btn) return;
    let cart = getCart();
    const item = cart.find(i => i.name === btn.dataset.name);
    if (!item) return;

    if (btn.dataset.action === "plus") item.qty++;
    if (btn.dataset.action === "minus") item.qty--;
    if (btn.dataset.action === "remove" || item.qty <= 0) cart = cart.filter(i => i !== item);

    saveCart(cart);
    renderCart();
  });

  document.getElementById("clear-cart").addEventListener("click", () => {
    saveCart([]);
    renderCart();
  });

  document.getElementById("checkout-btn").addEventListener("click", () => {
    saveCart([]);
    renderCart();
    showToast("Thank you! Your demo order has been placed ☕");
  });

  renderCart();
}

/* ---------- Contact page: form validation ---------- */
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const success = document.getElementById("form-success");

  // show or clear the error under one field; returns true when the field is OK
  const setError = (input, msg) => {
    input.classList.toggle("invalid", msg !== "");
    input.parentElement.querySelector(".error-message").textContent = msg;
    return msg === "";
  };

  const checkName = () => setError(nameInput, nameInput.value.trim().length < 2 ? "Please enter your name (at least 2 letters)." : "");
  const checkEmail = () => setError(emailInput, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim()) ? "" : "Please enter a valid email address.");
  const checkMessage = () => setError(messageInput, messageInput.value.trim().length < 10 ? "Your message should be at least 10 characters." : "");

  // clear the error as soon as the user fixes the field
  nameInput.addEventListener("input", checkName);
  emailInput.addEventListener("input", checkEmail);
  messageInput.addEventListener("input", checkMessage);

  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    success.classList.add("hidden");
    // run all three checks (no short-circuit, so every error shows)
    const ok = [checkName(), checkEmail(), checkMessage()].every(Boolean);
    if (ok) {
      contactForm.reset();
      success.classList.remove("hidden");
    }
  });
}
