const productId = localStorage.getItem("productId");

const product = products.find((item) => item.id == productId);


// ELEMENTS

const detailsImg = document.getElementById("details-img");

const detailsName = document.getElementById("details-name");

const detailsPrice = document.getElementById("details-price");

const detailsStars = document.getElementById("details-stars");

const cartCount = document.getElementById("cart-count");

const addCartBtn = document.getElementById("add-cart-btn");

const buyBtn = document.getElementById("buy-btn");


// DISPLAY PRODUCT

detailsImg.src = product.image;

detailsName.innerText = product.name;

detailsPrice.innerText = `$${product.price}`;

detailsStars.innerText = '⭐'.repeat(product.rating);


// CART HELPERS

function getCartItems() {
    return JSON.parse(localStorage.getItem("cartItems")) || [];
}

function saveCartItems(items) {
    localStorage.setItem("cartItems", JSON.stringify(items));
    const total = items.reduce((sum, i) => sum + i.quantity, 0);
    localStorage.setItem("cartCount", total);
    if (cartCount) cartCount.innerText = total;
}

// Show current count on load
if (cartCount) {
    const total = getCartItems().reduce((sum, i) => sum + i.quantity, 0);
    cartCount.innerText = total;
}

// Make cart icon navigate to cart.html
const cartContainer = document.querySelector(".cart-container");
if (cartContainer) {
    cartContainer.style.cursor = "pointer";
    cartContainer.addEventListener("click", () => {
        window.location.href = "cart.html";
    });
}


// ADD TO CART

addCartBtn.addEventListener("click", () => {

    const cartItems = getCartItems();
    const existing = cartItems.find((i) => i.id === product.id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cartItems.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCartItems(cartItems);

    // Visual feedback
    addCartBtn.innerText = "✓ ADDED!";
    addCartBtn.style.backgroundColor = "#0d4b35";
    addCartBtn.style.color = "white";
    setTimeout(() => {
        addCartBtn.innerText = "ADD TO CART";
        addCartBtn.style.backgroundColor = "";
        addCartBtn.style.color = "";
    }, 1500);

});


// BUY NOW

buyBtn.addEventListener("click", () => {

    // Add to cart first then go to cart
    const cartItems = getCartItems();
    const existing = cartItems.find((i) => i.id === product.id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cartItems.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCartItems(cartItems);
    window.location.href = "cart.html";

});