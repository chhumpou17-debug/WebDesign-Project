// ============================================
// THE WEEKEND COFFEE - JavaScript
// Concepts: arrays, objects, functions, DOM,
// events, localStorage, filtering and validation.
// ============================================

// 1. Product data: an array containing objects.
const products = [
  { id: 1, name: "Espresso", category: "Espresso", price: 2.50, description: "A rich and bold single shot of coffee.", image: "images/54c8e582-6166-4c24-9e96-6f4e527377db.webp" },
  { id: 2, name: "Americano", category: "Espresso", price: 3.00, description: "Espresso softened with hot water.", image: "images/Gemini_Generated_Image_orabsxorabsxorab.jpg" },
  { id: 3, name: "Cappuccino", category: "Milk-Based", price: 3.50, description: "Espresso with steamed milk and silky foam.", image: "images/1509042239860-f550ce710b93.webp" },
  { id: 4, name: "Café Latte", category: "Milk-Based", price: 3.75, description: "Smooth espresso blended with warm milk.", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85" },
  { id: 5, name: "Iced Americano", category: "Iced Coffee", price: 3.00, description: "Refreshing espresso poured over ice.", image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85" },
  { id: 6, name: "Iced Latte", category: "Iced Coffee", price: 3.75, description: "Chilled milk and espresso over ice.", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85" },
  { id: 7, name: "Chocolate Mocha", category: "Special Drinks", price: 4.25, description: "Espresso, chocolate, and steamed milk.", image: "images/Gemini_Generated_Image_sgdqqpsgdqqpsgdq.jpg" },
  { id: 8, name: "Caramel Macchiato", category: "Special Drinks", price: 4.50, description: "Milk, espresso, and sweet caramel.", image: "images/Gemini_Generated_Image_qnmc2cqnmc2cqnmc.jpg" },
  { id: 9, name: "Macha latte", category: "Special Drinks", price: 4.00, description: "A creamy latte with a hint of vanilla.", image: "images/Gemini_Generated_Image_5lkk505lkk505lkk.jpg" }
];

// 2. Read the cart from localStorage.
// JSON.parse converts saved text back into a JavaScript array.
function getCart() {
  const savedCart = localStorage.getItem("weekendCoffeeCart");
  return savedCart ? JSON.parse(savedCart) : [];
}

// 3. Save the current cart in localStorage.
function saveCart(cart) {
  localStorage.setItem("weekendCoffeeCart", JSON.stringify(cart));
  updateCartCounters();
}

// 4. Count all products, including their quantities.
function getCartCount() {
  const cart = getCart();
  return cart.reduce((total, item) => total + item.quantity, 0);
}

// 5. Update the cart number in every navigation bar.
function updateCartCounters() {
  document.querySelectorAll(".cart-count").forEach((counter) => {
    counter.textContent = getCartCount();
  });
}

// 6. Add a product to the cart.
function addToCart(productId) {
  const cart = getCart();
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  saveCart(cart);
  showToast("Coffee added to your cart!");
}

// 7. Display a small notification.
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

// 8. Create a product card using JavaScript.
function createProductCard(product, index) {
  return `
    <article class="product-card" style="animation-delay: ${index * 60}ms">
      <div class="product-image-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </div>
      <div class="product-card-body">
        <span class="product-category">${product.category}</span>
        <div class="product-card-top">
          <h3>${product.name}</h3>
          <span class="product-price">$${product.price.toFixed(2)}</span>
        </div>
        <p>${product.description}</p>
        <button class="add-btn" data-add="${product.id}">Add to cart +</button>
      </div>
    </article>
  `;
}

// 9. Render products, based on selected category and search text.
function renderProducts(category = "All", searchText = "") {
  const productGrid = document.getElementById("product-grid");
  if (!productGrid) return;

  const filteredProducts = products.filter((product) => {
    const matchesCategory = category === "All" || product.category === category;
    const search = searchText.toLowerCase();
    const matchesSearch = product.name.toLowerCase().includes(search) ||
                          product.description.toLowerCase().includes(search);
    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = filteredProducts.map(createProductCard).join("");

  const noProducts = document.getElementById("no-products");
  if (noProducts) {
    noProducts.classList.toggle("hidden", filteredProducts.length !== 0);
  }
}

// 10. Set up category filters and the search input.
function setupMenu() {
  const productGrid = document.getElementById("product-grid");
  if (!productGrid) return;

  let selectedCategory = "All";
  const searchInput = document.getElementById("menu-search");

  renderProducts(selectedCategory);

  document.querySelectorAll(".filter-btn").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelector(".filter-btn.active")?.classList.remove("active");
      button.classList.add("active");
      selectedCategory = button.dataset.category;
      renderProducts(selectedCategory, searchInput.value);
    });
  });

  searchInput.addEventListener("input", () => {
    renderProducts(selectedCategory, searchInput.value);
  });

  // Event delegation: one listener handles all Add to Cart buttons.
  productGrid.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add]");
    if (!addButton) return;
    addToCart(Number(addButton.dataset.add));
    addButton.textContent = "Added ✓";
    setTimeout(() => { addButton.textContent = "Add to cart +"; }, 900);
  });
}

// 11. Display the cart page.
function renderCart() {
  const cartItemsContainer = document.getElementById("cart-items");
  if (!cartItemsContainer) return;

  const cart = getCart();
  const cartLayout = document.getElementById("cart-content");
  const emptyCart = document.getElementById("empty-cart");

  if (cart.length === 0) {
    cartLayout.classList.add("hidden");
    emptyCart.classList.remove("hidden");
    updateCartCounters();
    return;
  }

  cartLayout.classList.remove("hidden");
  emptyCart.classList.add("hidden");

  let subtotal = 0;
  let totalQuantity = 0;

  cartItemsContainer.innerHTML = cart.map((item) => {
    const product = products.find((p) => p.id === item.id);
    if (!product) return "";

    subtotal += product.price * item.quantity;
    totalQuantity += item.quantity;

    return `
      <article class="cart-item">
        <img src="${product.image}" alt="${product.name}">
        <div>
          <h3>${product.name}</h3>
          <p>$${product.price.toFixed(2)} each</p>
          <div class="quantity-control">
            <button data-decrease="${product.id}" aria-label="Decrease ${product.name} quantity">−</button>
            <span>${item.quantity}</span>
            <button data-increase="${product.id}" aria-label="Increase ${product.name} quantity">+</button>
          </div>
          <br>
          <button class="remove-btn" data-remove="${product.id}">Remove</button>
        </div>
        <span class="cart-item-price">$${(product.price * item.quantity).toFixed(2)}</span>
      </article>
    `;
  }).join("");

  document.getElementById("cart-item-label").textContent =
    `${totalQuantity} ${totalQuantity === 1 ? "item" : "items"}`;
  document.getElementById("summary-count").textContent = totalQuantity;
  document.getElementById("cart-subtotal").textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById("cart-total").textContent = `$${subtotal.toFixed(2)}`;

  updateCartCounters();
}

// 12. Handle cart quantity and remove buttons.
function setupCartEvents() {
  const cartItemsContainer = document.getElementById("cart-items");
  if (!cartItemsContainer) return;

  cartItemsContainer.addEventListener("click", (event) => {
    const increaseButton = event.target.closest("[data-increase]");
    const decreaseButton = event.target.closest("[data-decrease]");
    const removeButton = event.target.closest("[data-remove]");
    let cart = getCart();

    if (increaseButton) {
      const id = Number(increaseButton.dataset.increase);
      const item = cart.find((cartItem) => cartItem.id === id);
      if (item) item.quantity += 1;
    }

    if (decreaseButton) {
      const id = Number(decreaseButton.dataset.decrease);
      const item = cart.find((cartItem) => cartItem.id === id);
      if (item) {
        item.quantity -= 1;
        if (item.quantity <= 0) {
          cart = cart.filter((cartItem) => cartItem.id !== id);
        }
      }
    }

    if (removeButton) {
      const id = Number(removeButton.dataset.remove);
      cart = cart.filter((cartItem) => cartItem.id !== id);
    }

    saveCart(cart);
    renderCart();
  });

  document.getElementById("clear-cart")?.addEventListener("click", () => {
    if (confirm("Are you sure you want to clear your cart?")) {
      saveCart([]);
      renderCart();
      showToast("Your cart is now empty.");
    }
  });

  document.getElementById("checkout-btn")?.addEventListener("click", () => {
    alert("Thank you! This is a student demo. Online payment is not connected.");
  });
}

// 13. Validate the contact form.
function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const fields = [
      { id: "name", message: "Please enter your name." },
      { id: "email", message: "Please enter a valid email address.", email: true },
      { id: "subject", message: "Please enter a subject." },
      { id: "message", message: "Please enter your message." }
    ];

    let formIsValid = true;

    fields.forEach((field) => {
      const input = document.getElementById(field.id);
      const error = input.parentElement.querySelector(".error-message");
      const value = input.value.trim();
      let errorMessage = "";

      if (value === "") {
        errorMessage = field.message;
      } else if (field.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        errorMessage = "Please use a valid email format.";
      }

      input.classList.toggle("invalid", errorMessage !== "");
      error.textContent = errorMessage;

      if (errorMessage !== "") formIsValid = false;
    });

    if (formIsValid) {
      document.getElementById("form-success").classList.remove("hidden");
      form.reset();
    }
  });

  // Remove an error message when the user starts correcting a field.
  form.querySelectorAll("input, textarea").forEach((input) => {
    input.addEventListener("input", () => {
      input.classList.remove("invalid");
      input.parentElement.querySelector(".error-message").textContent = "";
      document.getElementById("form-success").classList.add("hidden");
    });
  });
}

// 14. Mobile navigation menu.
function setupMobileNavigation() {
  const toggleButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (!toggleButton || !navLinks) return;

  toggleButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    toggleButton.setAttribute("aria-expanded", isOpen);
    toggleButton.textContent = isOpen ? "✕" : "☰";
  });
}

// 15. Reveal sections when they enter the screen.
function setupScrollAnimations() {
  const revealElements = document.querySelectorAll(".reveal");

  // Fallback for browsers that do not support IntersectionObserver.
  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => observer.observe(element));
}

// 16. Run the functions after the HTML document has loaded.
document.addEventListener("DOMContentLoaded", () => {
  updateCartCounters();
  setupMobileNavigation();
  setupMenu();
  renderCart();
  setupCartEvents();
  setupContactForm();
  setupScrollAnimations();
});
