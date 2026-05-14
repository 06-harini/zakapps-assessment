// CART PAGE LOGIC

function getCartItems() {
    return JSON.parse(localStorage.getItem("cartItems")) || [];
}

function saveCartItems(items) {
    localStorage.setItem("cartItems", JSON.stringify(items));
    const total = items.reduce((sum, i) => sum + i.quantity, 0);
    localStorage.setItem("cartCount", total);
}

function renderCart() {
    const cartItems = getCartItems();
    const cartBody = document.getElementById("cart-body");
    const emptyMsg = document.getElementById("cart-empty");
    const cartTable = document.getElementById("cart-table");
    const cartSummary = document.getElementById("cart-summary");
    const cartCountBadge = document.getElementById("cart-count");

    // Update badge
    const totalQty = cartItems.reduce((sum, i) => sum + i.quantity, 0);
    if (cartCountBadge) cartCountBadge.innerText = totalQty;

    if (cartItems.length === 0) {
        emptyMsg.style.display = "flex";
        cartTable.style.display = "none";
        cartSummary.style.display = "none";
        return;
    }

    emptyMsg.style.display = "none";
    cartTable.style.display = "table";
    cartSummary.style.display = "block";

    cartBody.innerHTML = "";

    let subtotal = 0;

    cartItems.forEach((item) => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        const row = document.createElement("tr");
        row.className = "cart-row";
        row.innerHTML = `
            <td class="cart-product-cell">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <span class="cart-item-name">${item.name}</span>
            </td>
            <td class="cart-price-cell">$${item.price.toFixed(2)}</td>
            <td class="cart-qty-cell">
                <div class="qty-controls">
                    <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
                    <span class="qty-value">${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                </div>
            </td>
            <td class="cart-total-cell">$${itemTotal.toFixed(2)}</td>
            <td class="cart-remove-cell">
                <button class="remove-btn" onclick="removeItem(${item.id})" title="Remove">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </td>
        `;
        cartBody.appendChild(row);
    });

    // Update totals
    document.getElementById("subtotal-value").innerText = `$${subtotal.toFixed(2)}`;
    const shipping = subtotal >= 54 ? 0 : 5.99;
    document.getElementById("shipping-value").innerText = shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`;
    const grandTotal = subtotal + shipping;
    document.getElementById("grand-total-value").innerText = `$${grandTotal.toFixed(2)}`;
}

function changeQty(id, delta) {
    const cartItems = getCartItems();
    const item = cartItems.find((i) => i.id === id);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        // Remove item if quantity hits 0
        const filtered = cartItems.filter((i) => i.id !== id);
        saveCartItems(filtered);
    } else {
        saveCartItems(cartItems);
    }
    renderCart();
}

function removeItem(id) {
    const cartItems = getCartItems();
    const filtered = cartItems.filter((i) => i.id !== id);
    saveCartItems(filtered);
    renderCart();

    // Animate row removal
    renderCart();
}

// Buy Now button
const buyNowBtn = document.getElementById("buy-now-btn");
if (buyNowBtn) {
    buyNowBtn.addEventListener("click", () => {
        // Clear cart
        localStorage.removeItem("cartItems");
        localStorage.setItem("cartCount", 0);
        window.location.href = "order.html";
    });
}

// Cart icon nav
const cartContainer = document.querySelector(".cart-container");
if (cartContainer) {
    cartContainer.style.cursor = "pointer";
    cartContainer.addEventListener("click", () => {
        window.location.href = "cart.html";
    });
}

// Initial render
renderCart();
