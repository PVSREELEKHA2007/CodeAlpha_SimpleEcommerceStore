document.addEventListener("DOMContentLoaded", function () {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const cartContainer = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");

    if (cartCount) {
        cartCount.innerText = cart.length;
    }

    if (!cartContainer) return;

    if (cart.length === 0) {
        cartContainer.innerHTML = "<h2>Your cart is currently empty.</h2>";
    } else {

        let html = "";

        cart.forEach(function(item, index) {

            html += `
                <div class="product-card">
                    <img src="${item.image}" alt="${item.name}">
                    <h3>${item.name}</h3>
                    <p>${item.price}</p>
                    <button class="remove-btn" onclick="removeItem(${index})">
                        Remove
                    </button>
                </div>
            `;

        });

        cartContainer.innerHTML = html;
    }

});

function removeItem(index){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index,1);

    localStorage.setItem("cart", JSON.stringify(cart));

    location.reload();

}