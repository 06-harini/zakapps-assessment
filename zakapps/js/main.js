const shopBtn = document.getElementById("shop-btn");

if (shopBtn) {
    shopBtn.addEventListener("click", () => {
        window.location.href = "products.html";
    });
}

const viewProductBtns = document.querySelectorAll(".view-product");

viewProductBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        window.location.href = "products.html";
    });
});

// Show cart count from cartItems array
const cartCount = document.getElementById("cart-count");
if (cartCount) {
    const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
    const total = cartItems.reduce((sum, i) => sum + i.quantity, 0);
    cartCount.innerText = total;
}

// Make cart icon navigate to cart page
const cartContainer = document.querySelector(".cart-container");
if (cartContainer) {
    cartContainer.style.cursor = "pointer";
    cartContainer.addEventListener("click", () => {
        window.location.href = "cart.html";
    });
}