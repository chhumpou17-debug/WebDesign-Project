/* The Weekend Coffee - menu cart and shared page interactions */
// Store selected products in a normal JavaScript array.
// Note: the cart resets when the page is refreshed.
let cart = [];

function getCart() {
  return cart;
}

function saveCart(newCart) {
  cart = newCart;
  renderInlineCart();
}

function money(value) {
  return "$" + Number(value).toFixed(2);
}

function cartCount(cart) {
  return cart.reduce((total, item) => total + item.qty, 0);
}

function cartTotal(cart) {
  return cart.reduce((total, item) => total + item.price * item.qty, 0);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[character]));
}

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2600);
}

/* Mobile navigation */
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });
}

/* Add products to the cart from menu cards */
document.querySelectorAll(".add-btn").forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".product-card");
    if (!card) return;

    const name = card.querySelector("h3").textContent.trim();
    const priceText = card.querySelector(".product-price").textContent;
    const price = Number.parseFloat(priceText.replace(/[^0-9.]/g, ""));
    const image = card.querySelector("img").getAttribute("src");
    const cart = getCart();
    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
      existingItem.qty += 1;
    } else {
      cart.push({ name, price, image, qty: 1 });
    }

    saveCart(cart);
    button.textContent = "Added ✓";
    window.setTimeout(() => button.textContent = "Add to cart +", 900);
  });
});

/* Inline cart: floating total and selected-items drawer */
const drawer = document.getElementById("cart-drawer");
const backdrop = document.getElementById("cart-backdrop");
const drawerItems = document.getElementById("drawer-items");

function openCartDrawer() {
  if (!drawer || !backdrop) return;
  drawer.classList.remove("hidden");
  backdrop.classList.remove("hidden");
  document.body.classList.add("cart-drawer-open");
}

function closeCartDrawer() {
  if (!drawer || !backdrop) return;
  drawer.classList.add("hidden");
  backdrop.classList.add("hidden");
  document.body.classList.remove("cart-drawer-open");
}

function renderInlineCart() {
  if (!drawer || !drawerItems) return;

  const cart = getCart();
  const count = cartCount(cart);
  const total = cartTotal(cart);

  document.getElementById("inline-cart-count").textContent = count;
  document.getElementById("inline-cart-total").textContent = money(total);
  document.getElementById("drawer-count").textContent =
    count + (count === 1 ? " item" : " items");
  document.getElementById("drawer-total").textContent = money(total);

  if (cart.length === 0) {
    drawerItems.innerHTML = '<p class="drawer-empty">Your cart is empty. Add something delicious!</p>';
  } else {
    drawerItems.innerHTML = cart.map(item => `
      <article class="drawer-item">
        <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}">
        <div class="drawer-item-info">
          <h3>${escapeHTML(item.name)}</h3>
          <strong>${money(item.price)}</strong>
          <p class="drawer-remarks">Remarks: None</p>
        </div>
        <div class="drawer-quantity">
          <button type="button" data-cart-action="minus" data-name="${escapeHTML(item.name)}" aria-label="Decrease ${escapeHTML(item.name)}">−</button>
          <span>${item.qty}</span>
          <button type="button" data-cart-action="plus" data-name="${escapeHTML(item.name)}" aria-label="Increase ${escapeHTML(item.name)}">+</button>
        </div>
      </article>
    `).join("");
  }
}

if (drawer) {
  document.getElementById("open-cart").addEventListener("click", openCartDrawer);
  document.getElementById("open-cart-submit").addEventListener("click", openCartDrawer);
  backdrop.addEventListener("click", closeCartDrawer);

  drawerItems.addEventListener("click", event => {
    const button = event.target.closest("button[data-cart-action]");
    if (!button) return;

    const cart = getCart();
    const item = cart.find(product => product.name === button.dataset.name);
    if (!item) return;

    if (button.dataset.cartAction === "plus") item.qty += 1;
    if (button.dataset.cartAction === "minus") item.qty -= 1;

    saveCart(cart.filter(product => product.qty > 0));
  });

  document.getElementById("clear-inline-cart").addEventListener("click", () => {
    saveCart([]);
  });

  document.getElementById("checkout-inline-cart").addEventListener("click", () => {
    const cart = getCart();
    if (cart.length === 0) {
      showToast("Please add an item before submitting.");
      return;
    }
    saveCart([]);
    closeCartDrawer();
    showToast("Thank you! Your demo order has been submitted ☕");
  });

  renderInlineCart();
}

/* Contact page form validation (kept from the original project) */
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const success = document.getElementById("form-success");

  const setError = (input, message) => {
    input.classList.toggle("invalid", message !== "");
    input.parentElement.querySelector(".error-message").textContent = message;
    return message === "";
  };

  const checkName = () => setError(
    nameInput,
    nameInput.value.trim().length < 2 ? "Please enter your name (at least 2 letters)." : ""
  );
  const checkEmail = () => setError(
    emailInput,
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim()) ? "" : "Please enter a valid email address."
  );
  const checkMessage = () => setError(
    messageInput,
    messageInput.value.trim().length < 10 ? "Your message should be at least 10 characters." : ""
  );

  nameInput.addEventListener("input", checkName);
  emailInput.addEventListener("input", checkEmail);
  messageInput.addEventListener("input", checkMessage);

  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    success.classList.add("hidden");
    const isValid = [checkName(), checkEmail(), checkMessage()].every(Boolean);
    if (isValid) {
      contactForm.reset();
      success.classList.remove("hidden");
    }
  });
}
