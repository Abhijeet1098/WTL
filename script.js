let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Save cart to localStorage
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Add item to cart
function addToCart(name, price, quantity) {
    quantity = parseInt(quantity);
    price = parseFloat(price);

    if (!quantity || quantity <= 0) return;

    const item = cart.find(p => p.name === name);

    if (item) {
        item.quantity += quantity;
    } else {
        cart.push({ name, price, quantity });
    }

    saveCart();
    updateCartIcon();
}

// Remove item
function removeItem(name) {
    cart = cart.filter(item => item.name !== name);
    saveCart();
    loadCartPage();
    updateCartIcon();
}

// Clear cart
function clearCart() {
    cart = [];
    saveCart();
    loadCartPage();
    updateCartIcon();
}

// Update only header cart count (for all pages)
function updateCartIcon() {
    const cartCount = document.getElementById("cart-count");
    if (!cartCount) return;

    let totalQty = 0;
    cart.forEach(item => totalQty += item.quantity);

    cartCount.innerText = totalQty;
}

// Load Cart Page Contents
function loadCartPage() {
    const cartItemsDiv = document.getElementById("cart-items");
    const totalDiv = document.getElementById("total");

    if (!cartItemsDiv || !totalDiv) return; // Prevent errors on home page

    cartItemsDiv.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            ${item.name} — ${item.quantity} × ${item.price} = ${itemTotal}
            <button class="remove-item">Remove</button>
        `;

        div.querySelector("button").addEventListener("click", () => removeItem(item.name));
        cartItemsDiv.appendChild(div);
    });

    totalDiv.innerText = total;

    const clearBtn = document.getElementById("clear-cart");
    if (clearBtn) clearBtn.onclick = clearCart;
}

// Add-to-cart buttons for home page
document.addEventListener("DOMContentLoaded", () => {
    updateCartIcon();

    document.querySelectorAll(".product button").forEach(btn => {
        btn.addEventListener("click", e => {
            const p = e.target.closest(".product");

            addToCart(
                p.querySelector("h2").innerText,
                p.querySelector(".price").innerText,
                p.querySelector(".quantity").value
            );
        });
    });
});
const buyBtn = document.getElementById("buy-now");
if (buyBtn) {
    buyBtn.addEventListener("click", () => {
        if (cart.length === 0) {
            alert("Your cart is empty! Add items before buying.");
            return;
        }
        window.location.href = "checkout.html";
    });
}