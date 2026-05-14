const productList = document.getElementById("product-list");

const sortPrice = document.getElementById("sortPrice");

const filterBtn = document.getElementById("filterBtn");

const filterPanel = document.getElementById("filterPanel");

const categoryFilters = document.querySelectorAll(".category-filter");

const typeFilters = document.querySelectorAll(".type-filter");

const ratingFilters = document.querySelectorAll(".rating-filter");

const cartCount = document.getElementById("cart-count");
if (cartCount) {
    const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
    const total = cartItems.reduce((sum, i) => sum + i.quantity, 0);
    cartCount.innerText = total;
}

// Make cart icon navigate to cart page
const cartContainerEl = document.querySelector(".cart-container");
if (cartContainerEl) {
    cartContainerEl.style.cursor = "pointer";
    cartContainerEl.addEventListener("click", () => {
        window.location.href = "cart.html";
    });
}


// SHOW PRODUCTS

function displayProducts(productArray) {

    productList.innerHTML = "";

    productArray.forEach((product) => {

        productList.innerHTML += `

            <div class="product-item">

                <img src="${product.image}" alt="">

                <h3>${product.name}</h3>

                <p>$${product.price}</p>

                <div class="stars">
                    ${'⭐'.repeat(product.rating)}
                </div>

                <button onclick="goToDetails(${product.id})">
                    View Product
                </button>

            </div>

        `;
    });

}


// DETAILS PAGE

function goToDetails(id) {

    localStorage.setItem("productId", id);

    window.location.href = "product-details.html";
}


// FILTER BUTTON

filterBtn.addEventListener("click", () => {

    filterPanel.classList.toggle("active");

});


// CATEGORY + TYPE FILTER

function applyFilters() {

    let filteredProducts = [...products];

    const selectedCategories = [];

    categoryFilters.forEach((checkbox) => {

        if (checkbox.checked) {

            selectedCategories.push(checkbox.value);
        }

    });

    const selectedTypes = [];

    typeFilters.forEach((checkbox) => {

        if (checkbox.checked) {

            selectedTypes.push(checkbox.value);
        }

    });

    const selectedRatings = [];

    ratingFilters.forEach((checkbox) => {

        if (checkbox.checked) {

            selectedRatings.push(Number(checkbox.value));
        }

    });


    // CATEGORY FILTER

    if (selectedCategories.length > 0) {

        filteredProducts = filteredProducts.filter((product) =>
            selectedCategories.includes(product.category)
        );

    }


    // TYPE FILTER

    if (selectedTypes.length > 0) {

        filteredProducts = filteredProducts.filter((product) =>
            selectedTypes.includes(product.type)
        );

    }


    // RATING FILTER

    if (selectedRatings.length > 0) {

        filteredProducts = filteredProducts.filter((product) =>
            selectedRatings.includes(product.rating)
        );

    }


    // SORT

    if (sortPrice.value === "default") {

        filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sortPrice.value === "low") {

        filteredProducts.sort((a, b) => a.price - b.price);
    }

    if (sortPrice.value === "high") {

        filteredProducts.sort((a, b) => b.price - a.price);
    }


    displayProducts(filteredProducts);

}


// EVENT LISTENERS

categoryFilters.forEach((checkbox) => {

    checkbox.addEventListener("change", applyFilters);

});

typeFilters.forEach((checkbox) => {

    checkbox.addEventListener("change", applyFilters);

});

ratingFilters.forEach((checkbox) => {

    checkbox.addEventListener("change", applyFilters);

});

sortPrice.addEventListener("change", applyFilters);


// INITIAL DISPLAY

displayProducts(products);