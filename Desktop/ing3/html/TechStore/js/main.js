
// =================================
// TECHSTORE - MAIN JAVASCRIPT
// =================================

// Retrieve cart from browser storage
let cart = JSON.parse(localStorage.getItem("techstoreCart")) || [];

// Update cart counter
function updateCartCount() {
    const totalItems = cart.reduce(
        (total, product) => total + product.quantity, 0
    );

    const counter = document.getElementById("cartCount");

    if (counter) {
        counter.textContent = totalItems;
    }
}

// Add product to cart
function addToCart(name, price) {

    const existingProduct = cart.find(
        product => product.name === name
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    localStorage.setItem("techstoreCart", JSON.stringify(cart));

    updateCartCount();

    alert(name + " added to your cart!");
}

// Newsletter
const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {
    newsletterForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("newsletterEmail").value;

        alert("Thank you for subscribing: " + email);

        newsletterForm.reset();
    });
}

// Initialize
updateCartCount();
