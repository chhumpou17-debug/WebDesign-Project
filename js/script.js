// The Weekend Coffee - shopping cart
const CART_KEY = "cart";

function getCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch (error) {
        console.error("Could not read cart data:", error);
        return [];
    }
}

let cart = getCart();

function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function money(amount) {
    return "$" + Number(amount).toFixed(2);
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + Number(item.quantity || 0), 0);

    document.querySelectorAll(".cart-count").forEach(element => {
        element.textContent = count;
    });
}

// Menu page: add the selected drink to the cart.
function setupAddToCart() {
    document.querySelectorAll(".add-btn").forEach(button => {
        button.addEventListener("click", () => {
            const productCard = button.closest(".product-card");
            if (!productCard) return;

            const nameElement = productCard.querySelector("h3");
            const priceElement = productCard.querySelector(".product-price");
            const imageElement = productCard.querySelector("img");

            if (!nameElement || !priceElement) {
                console.error("A product is missing its name or price.");
                return;
            }

            const name = nameElement.textContent.trim();
            const price = Number(priceElement.textContent.replace(/[^0-9.]/g, ""));
            const image = imageElement ? imageElement.getAttribute("src") : "";

            if (!Number.isFinite(price)) {
                alert("Sorry, this product has an invalid price.");
                return;
            }

            const existingItem = cart.find(item => item.name === name);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ name, price, image, quantity: 1 });
            }

            saveCart();
            updateCartCount();

            const originalText = button.textContent;
            button.textContent = "Added ?";
            setTimeout(() => button.textContent = originalText, 900);
        });
    });
}

// Cart page: draw each product and calculate the order total.
function displayCart() {
    const cartItems = document.getElementById("cart-items");
    if (!cartItems) return; // This is not the cart page.

    const cartContent = document.getElementById("cart-content");
    const emptyCart = document.getElementById("empty-cart");
    let total = 0;
    let itemCount = 0;

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        const quantity = Number(item.quantity) || 0;
        const price = Number(item.price) || 0;
        const subtotal = price * quantity;

        total += subtotal;
        itemCount += quantity;

        const row = document.createElement("article");
        row.className = "cart-item";

        const image = document.createElement("img");
        image.src = item.image || "";
        image.alt = item.name;
        image.loading = "lazy";
        if (!item.image) image.hidden = true;

        const details = document.createElement("div");
        const name = document.createElement("h3");
        name.textContent = item.name;
        const unitPrice = document.createElement("p");
        unitPrice.textContent = money(price);

        const controls = document.createElement("div");
        controls.className = "quantity-control";

        const decrease = document.createElement("button");
        decrease.type = "button";
        decrease.textContent = "-";
        decrease.setAttribute("aria-label", "Decrease " + item.name);
        decrease.addEventListener("click", () => changeQuantity(index, -1));

        const quantityText = document.createElement("span");
        quantityText.textContent = quantity;

        const increase = document.createElement("button");
        increase.type = "button";
        increase.textContent = "+";
        increase.setAttribute("aria-label", "Increase " + item.name);
        increase.addEventListener("click", () => changeQuantity(index, 1));

        controls.append(decrease, quantityText, increase);

        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "remove-btn";
        remove.textContent = "Remove";
        remove.addEventListener("click", () => removeItem(index));

        details.append(name, unitPrice, controls, remove);

        const itemSubtotal = document.createElement("strong");
        itemSubtotal.className = "cart-item-price";
        itemSubtotal.textContent = money(subtotal);

        row.append(image, details, itemSubtotal);
        cartItems.appendChild(row);
    });

    const label = document.getElementById("cart-item-label");
    const summaryCount = document.getElementById("summary-count");
    const subtotalElement = document.getElementById("cart-subtotal");
    const totalElement = document.getElementById("cart-total");

    if (label) label.textContent = itemCount + (itemCount === 1 ? " item" : " items");
    if (summaryCount) summaryCount.textContent = itemCount;
    if (subtotalElement) subtotalElement.textContent = money(total);
    if (totalElement) totalElement.textContent = money(total);

    if (cartContent) cartContent.style.display = itemCount === 0 ? "none" : "grid";
    if (emptyCart) emptyCart.classList.toggle("hidden", itemCount !== 0);
}

function changeQuantity(index, amount) {
    if (!cart[index]) return;

    cart[index].quantity += amount;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    updateCartCount();
    displayCart();
}

function removeItem(index) {
    if (!cart[index]) return;
    cart.splice(index, 1);
    saveCart();
    updateCartCount();
    displayCart();
}

function setupCartButtons() {
    const clearButton = document.getElementById("clear-cart");
    if (clearButton) {
        clearButton.addEventListener("click", () => {
            cart = [];
            saveCart();
            updateCartCount();
            displayCart();
        });
    }

    const checkoutButton = document.getElementById("checkout-btn");
    if (checkoutButton) {
        checkoutButton.addEventListener("click", () => {
            if (cart.length === 0) {
                alert("Your cart is empty!");
                return;
            }

            const orderTotal = cart.reduce(
                (sum, item) => sum + Number(item.price) * Number(item.quantity), 0
            );
            alert("Thank you! Your demo order total is " + money(orderTotal) + ".");

            cart = [];
            saveCart();
            updateCartCount();
            displayCart();
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    setupAddToCart();
    setupCartButtons();
    updateCartCount();
    displayCart();
});
