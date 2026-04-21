// ===== CART =====
const cartItems = document.getElementById("cart-items");
const totalDisplay = document.getElementById("total");
const cartCount = document.getElementById("cart-count");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCart() {
    if (!cartItems || !totalDisplay || !cartCount) return;

    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        const li = document.createElement("li");
        li.innerHTML = `
            ${item.name} - $${item.price.toFixed(2)}
            <button onclick="removeItem(${index})">❌</button>
        `;

        cartItems.appendChild(li);
    });

    totalDisplay.textContent = total.toFixed(2);
    cartCount.textContent = cart.length;
}

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
}

document.querySelectorAll(".add-cart").forEach((button) => {
    button.addEventListener("click", function () {
        const card = this.closest(".product-card");
        if (!card) return;

        const nameEl = card.querySelector(".name");
        const priceEl = card.querySelector(".price");

        if (!nameEl || !priceEl) return;

        const name = nameEl.textContent.trim();
        const price = parseFloat(priceEl.textContent);

        if (isNaN(price)) return;

        cart.push({ name, price });
        localStorage.setItem("cart", JSON.stringify(cart));
        updateCart();
    });
});

function filterProducts(category) {
    document.querySelectorAll(".product-card").forEach((card) => {
        const itemCategory = card.getAttribute("data-category");

        if (category === "all" || itemCategory === category) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

document.querySelectorAll(".wishlist").forEach((icon) => {
    icon.addEventListener("click", function () {
        this.classList.toggle("active");
    });
});

function toggleCart() {
    const cartBox = document.getElementById("cartBox");
    if (!cartBox) return;

    cartBox.style.display = cartBox.style.display === "block" ? "none" : "block";
}

function goCheckout() {
    if (cart.length === 0) {
        alert("Cart is empty!");
    } else {
        window.location.href = "checkout.html";
    }
}

updateCart();

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navLinks.classList.toggle("active");
    });
}

// ===== ACTIVE NAV LINK =====
const links = document.querySelectorAll(".nav-links a");

links.forEach((link) => {
    if (link.href === window.location.href) {
        link.classList.add("active");
    }
});

// ===== JOIN CARD NOTICE =====
const cards = document.querySelectorAll(".join-card");
const notice = document.getElementById("notice-box");

if (cards.length && notice) {
    cards.forEach((card) => {
        card.addEventListener("click", () => {
            cards.forEach((c) => c.classList.remove("active"));
            card.classList.add("active");

            if (card.dataset.type === "new") {
                notice.textContent = "Welcome! As a new member, you will receive training and guidance to help you grow in the band.";
            } else {
                notice.textContent = "Transfer applicants should have prior band experience and may be required to audition.";
            }
        });
    });
}

// ===== GALLERY SLIDER =====
const galleryTrack = document.getElementById("galleryTrack");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

if (galleryTrack && prevBtn && nextBtn) {
    const slides = Array.from(galleryTrack.querySelectorAll("img"));
    let currentIndex = 0;
    let autoSlide;

    function updateGallery() {
        galleryTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        updateGallery();
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateGallery();
    }

    function startAutoSlide() {
        autoSlide = setInterval(nextSlide, 3000);
    }

    function restartAutoSlide() {
        clearInterval(autoSlide);
        startAutoSlide();
    }

    nextBtn.addEventListener("click", () => {
        nextSlide();
        restartAutoSlide();
    });

    prevBtn.addEventListener("click", () => {
        prevSlide();
        restartAutoSlide();
    });

    startAutoSlide();
}
