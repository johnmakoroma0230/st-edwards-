// ===== GET ELEMENTS =====
const cartItems = document.getElementById("cart-items");
const totalDisplay = document.getElementById("total");
const cartCount = document.getElementById("cart-count");

// ===== LOAD CART =====
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ===== ADD TO CART =====
document.querySelectorAll(".add-cart").forEach(button => {
    button.addEventListener("click", function () {

        const card = this.closest(".product-card");

        const name = card.querySelector(".name").textContent;
        const price = parseFloat(card.querySelector(".price").textContent);

        // ADD ITEM
        cart.push({ name, price });

        // SAVE
        localStorage.setItem("cart", JSON.stringify(cart));

        // UPDATE UI
        updateCart();
    });
});

// ===== UPDATE CART (VERY IMPORTANT FIX) =====
function updateCart() {

    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {

        total += item.price;

        const li = document.createElement("li");
        li.innerHTML = `
            ${item.name} - $${item.price}
            <button onclick="removeItem(${index})">❌</button>
        `;

        cartItems.appendChild(li);
    });

    // ✅ FIXED: FORCE UPDATE UI
    totalDisplay.textContent = total.toFixed(2);
    cartCount.textContent = cart.length;
}

// ===== REMOVE ITEM =====
function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
}

// ===== FILTER =====
function filterProducts(category) {
    document.querySelectorAll(".product-card").forEach(card => {

        const itemCategory = card.getAttribute("data-category");

        if (category === "all" || itemCategory === category) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// ===== WISHLIST =====
document.querySelectorAll(".wishlist").forEach(icon => {
    icon.addEventListener("click", function () {
        this.classList.toggle("active");
    });
});

// ===== CART TOGGLE =====
function toggleCart() {
    const cartBox = document.getElementById("cartBox");

    if (cartBox.style.display === "block") {
        cartBox.style.display = "none";
    } else {
        cartBox.style.display = "block";
    }
}

// ===== CHECKOUT =====
function goCheckout() {
    if (cart.length === 0) {
        alert("Cart is empty!");
    } else {
        window.location.href = "checkout.html";
    }
}

// ===== LOAD ON START =====
updateCart();



// HAMBURGER TOGGLE
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
});


// ACTIVE LINK AUTO DETECT
const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {
    if(link.href === window.location.href){
        link.classList.add("active");
    }
});



        const cards = document.querySelectorAll(".join-card");
const notice = document.getElementById("notice-box");

cards.forEach(card => {
    card.addEventListener("click", () => {

        // remove active
        cards.forEach(c => c.classList.remove("active"));

        // add active
        card.classList.add("active");

        // change notice text
        if(card.dataset.type === "new"){
            notice.textContent = "Welcome! As a new member, you will receive training and guidance to help you grow in the band.";
        } else {
            notice.textContent = "Transfer applicants should have prior band experience and may be required to audition.";
        }
    });
});