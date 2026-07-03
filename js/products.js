// Wait until the page is fully loaded
document.addEventListener("DOMContentLoaded", () => {

    // Function to update cart count
    function updateCartCount() {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        const cartCount = document.getElementById("cart-count");

        if (cartCount) {
            cartCount.textContent = cart.length;
        }
    }

    // Show cart count when page loads
    updateCartCount();

    // Select all Add to Cart buttons
    const buttons = document.querySelectorAll(".add-cart");

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            const card = button.closest(".product-card");

            const product = {
                image: card.querySelector("img").getAttribute("src"),
                name: card.querySelector("h3").textContent,
                price: card.querySelector("p").textContent
            };

            let cart = JSON.parse(localStorage.getItem("cart")) || [];

            cart.push(product);

            localStorage.setItem("cart", JSON.stringify(cart));

            // Update cart count immediately
            updateCartCount();

            alert(product.name + " added to cart successfully!");
        });

    });

});