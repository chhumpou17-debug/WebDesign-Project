// ============================================
// THE WEEKEND COFFEE - JavaScript
// Concepts: arrays, objects, functions, DOM,
// events, localStorage, filtering and validation.
// ============================================

// 1. Product data: an array containing objects.
const products = [
  { id: 1, name: "Espresso", category: "Espresso", price: 2.50, description: "A rich and bold single shot of coffee.", image: "https://i.pinimg.com/736x/33/5b/c2/335bc2d88a384580ea8bd59330693ed1.jpg" },
  { id: 2, name: "Americano", category: "Espresso", price: 3.00, description: "Espresso softened with hot water.", image: "https://i.pinimg.com/736x/2d/d3/be/2dd3be393ccbabd5c8273bd4b8d6f16a.jpg" },
  { id: 3, name: "Cappuccino", category: "Milk-Based", price: 3.50, description: "Espresso with steamed milk and silky foam.", image: "https://i.pinimg.com/736x/6f/e1/11/6fe111d94ca6ab10e81c9bd96328a82d.jpg" },
  { id: 4, name: "Café Latte", category: "Milk-Based", price: 3.75, description: "Smooth espresso blended with warm milk.", image: "https://i.pinimg.com/736x/f8/dc/80/f8dc801a2a6079b77af05a1dc4373196.jpg" },
  { id: 5, name: "Iced Americano", category: "Iced Coffee", price: 3.00, description: "Refreshing espresso poured over ice.", image: "https://i.pinimg.com/736x/f8/1e/a9/f81ea9ef43f5a7874000050c1bcb05d4.jpg" },
  { id: 6, name: "Iced Latte", category: "Iced Coffee", price: 3.75, description: "Chilled milk and espresso over ice.", image: "https://i.pinimg.com/736x/2e/f2/59/2ef2599d258c67efe5df7ef3024cdb61.jpg" },
  { id: 7, name: "Chocolate Mocha", category: "Espresso", price: 4.25, description: "Espresso, chocolate, and steamed milk.", image: "https://i.pinimg.com/736x/74/1c/34/741c34456e95548f560a5153dafc13e5.jpg" },
  { id: 8, name: "Ice lemon tea", category: "Special Drinks", price: 4.50, description: "Crisp, citrusy, and lightly herbal over ice.", image: "https://i.pinimg.com/736x/c9/8d/c5/c98dc5decbdddb6eb974c7f3458489c7.jpg" },
  { id: 9, name: "Milk tea", category: "Milk-Based", price: 4.00, description: "A creamy latte with a hint of vanilla.", image: "https://i.pinimg.com/736x/1f/ad/3e/1fad3ecea5d5ab66b814a8e01d79eedd.jpg" },
  { id: 10, name: "Banana smoothie", category: "Special Drinks", price: 4.50, description: "Fresh ripe bananas blended with creamy milk and ice for a smooth, refreshing treat.", image: "https://i.pinimg.com/736x/a6/86/8d/a6868db0102bc76cf5a7a137ed7af555.jpg" },
  { id: 11, name: "Iced Brown Sugar", category: "Espresso", price: 4.00, description: "Rich caramelized brown sugar syrup swirled with fresh creamy milk and chewy tapioca pearls over ice.", image: "https://i.pinimg.com/736x/b0/b1/f5/b0b1f5b8dcb63fab2567909bad924280.jpg" },
  { id: 12, name: "Iced Mango Tea", category: "Espresso", price: 4.50, description: "Refreshing brewed tea infused with sweet, tropical mango puree and served chilled over ice.", image: "https://i.pinimg.com/736x/97/df/b6/97dfb6b837d57b1bb2dc1355e119ca2e.jpg" },
  { id: 13, name: "Green Tea", category: "Special Drinks", price: 4.00, description: "Creamy green tea blended with chewy, sweet tapioca pearls for a refreshing treat.", image: "https://i.pinimg.com/1200x/d7/62/93/d76293c6fda260e675f50f7ac65e4460.jpg" },
  { id: 14, name: "Iced macha latte", category: "Special Drinks", price: 4.00, description: "Vibrant Japanese green tea whisked smooth and layered over chilled milk and ice.", image: "https://i.pinimg.com/736x/5b/77/23/5b772315fa2a62ebf465d7e33d7f83e6.jpg" },
  { id: 15, name: "Hot macha latte", category: "Special Drinks", price: 4.00, description: "Smoothly whisked Japanese matcha topped with warm, velvety steamed milk.", image: "https://i.pinimg.com/736x/92/a7/60/92a76064b2329d7f8202b3b5586a361b.jpg" }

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
