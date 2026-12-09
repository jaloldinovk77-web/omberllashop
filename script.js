
// =====================================
// UMBRELLA LUXE - MAIN JAVASCRIPT
// =====================================

// PRODUCTS
const products = [
    {
        id: 1,
        brand: "GUCCI",
        name: "Horsebit Monogram",
        category: "luxury",
        price: 2450000,
        image: "https://media.gucci.com/style/HEXFBFBFB_South_0_160_640x640/1697106614/756003_FACFA_8494_002_100_0000_Light.jpg",
        description: "Gucci naqshli premium soyabon"
    },
    {
        id: 2,
        brand: "BURBERRY",
        name: "Classic Check",
        category: "classic",
        price: 1890000,
        image: "https://cdn.media.amplience.net/i/frasersdev/72139804_o?%24h-ttl%24=&fmt=auto&h=992&sm=scaleFit&upscale=true&w=992",
        description: "Burberry klassik katak naqshi"
    },
    {
        id: 3,
        brand: "SAINT LAURENT",
        name: "Black Signature",
        category: "luxury",
        price: 2150000,
        image: "https://saint-laurent.dam.kering.com/m/1339674053bcb81a/Medium-686138RDT051000_E.jpg?v=1",
        description: "Minimalistik qora soyabon"
    },
    {
        id: 4,
        brand: "FOX UMBRELLAS",
        name: "Cherrywood Classic",
        category: "classic",
        price: 1250000,
        image: "https://www.careofcarl.co.uk/bilder/artiklar/zoom/13075010_1.jpg?m=1683116487",
        description: "Yog'och dastali klassik soyabon"
    },
    {
        id: 5,
        brand: "SWAINE",
        name: "Malacca Black",
        category: "luxury",
        price: 2750000,
        image: "https://swaine.london/cdn/shop/files/Malacca_Mens_Black_Open_e1bad8ec-82ee-44bf-8761-2a8b4b2bbe0f.png?crop=center&height=1200&v=1764290356&width=1200",
        description: "Qo'lda ishlangan premium model"
    },
    {
        id: 6,
        brand: "BURBERRY",
        name: "Compact Check",
        category: "folding",
        price: 1650000,
        image: "https://item-shopping.c.yimg.jp/i/n/chgardens_bbr-itm1248_4_d_20240321160257",
        description: "Ixcham buklanadigan soyabon"
    },
    {
        id: 7,
        brand: "FOX UMBRELLAS",
        name: "Silver Duck",
        category: "luxury",
        price: 1950000,
        image: "https://www.careofcarl.fi/bilder/artiklar/600x600_grey_4_5/20801010.jpg",
        description: "Nafis metall dastali soyabon"
    },
    {
        id: 8,
        brand: "GUCCI",
        name: "Horsebit Print",
        category: "luxury",
        price: 2650000,
        image: "https://media.gucci.com/style/DarkGray_Center_0_0_2400x2400/1681425962/756003_FACFA_8494_001_100_0000_Light-Regenschirm-aus-Nylon-mit-GucciHorsebit-Print.jpg",
        description: "Gucci Horsebit naqshli soyabon"
    }
];

let cart = JSON.parse(localStorage.getItem("umbrellaCart")) || [];
let currentFilter = "all";
let isRegister = false;
let currentSlide = 0;

// FORMAT PRICE
function formatPrice(price) {
    return new Intl.NumberFormat("uz-UZ").format(price) + " so'm";
}

// SAVE CART
function saveCart() {
    localStorage.setItem("umbrellaCart", JSON.stringify(cart));
}

// =====================================
// PRODUCT DISPLAY
// =====================================

const productsGrid = document.getElementById("productsGrid");

function renderProducts() {
    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    const filtered = products.filter(product => {
        const matchesCategory =
            currentFilter === "all" ||
            product.category === currentFilter;

        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.brand.toLowerCase().includes(search);

        return matchesCategory && matchesSearch;
    });

    productsGrid.innerHTML = "";

    if (filtered.length === 0) {
        productsGrid.innerHTML =
            '<p class="empty-cart">Mahsulot topilmadi.</p>';
        return;
    }

    filtered.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <span class="product-tag">${product.brand}</span>
                <img src="${product.image}"
                     alt="${product.brand} soyaboni"
                     loading="lazy"
                     onerror="this.style.display='none'">
            </div>

            <div class="product-info">
                <span class="product-brand">${product.brand}</span>
                <h3>${product.name}</h3>
                <p>${product.description}</p>

                <div class="product-bottom">
                    <span class="price">${formatPrice(product.price)}</span>
                    <button class="add-cart" data-id="${product.id}"
                            aria-label="Savatchaga qo'shish">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        `;

        productsGrid.appendChild(card);
    });
}

renderProducts();

// FILTERS
document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn")
            .forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");
        currentFilter = button.dataset.filter;

        renderProducts();
    });
});

// SEARCH
document.getElementById("searchInput")
    .addEventListener("input", renderProducts);

// ADD TO CART
productsGrid.addEventListener("click", event => {
    const button = event.target.closest(".add-cart");

    if (!button) return;

    const id = Number(button.dataset.id);
    const product = products.find(p => p.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: product.id,
            quantity: 1
        });
    }

    saveCart();
    renderCart();
    openCart();
});

// =====================================
// CART
// =====================================

const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");

function openCart() {
    cartDrawer.classList.add("show");
    overlay.classList.add("show");
}

function closeCart() {
    cartDrawer.classList.remove("show");
    overlay.classList.remove("show");
}

document.getElementById("cartBtn")
    .addEventListener("click", openCart);

document.getElementById("closeCart")
    .addEventListener("click", closeCart);

overlay.addEventListener("click", closeCart);

function renderCart() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);

        if (!product) return;

        total += product.price * item.quantity;
        count += item.quantity;

        const element = document.createElement("div");
        element.className = "cart-item";

        element.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div>
                <h4>${product.name}</h4>
                <p>${formatPrice(product.price)}</p>
                <p>Soni: ${item.quantity}</p>
                <button data-remove="${product.id}">
                    <i class="fa-solid fa-trash"></i> O'chirish
                </button>
                <button data-minus="${product.id}">−</button>
                <button data-plus="${product.id}">+</button>
            </div>
        `;

        cartItems.appendChild(element);
    });

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">Savatchangiz hozircha bo\'sh.</p>';
    }

    cartCount.textContent = count;
    cartTotal.textContent = formatPrice(total);

    document.getElementById("orderTotal").textContent =
        formatPrice(total);
}

document.getElementById("cartItems")
    .addEventListener("click", event => {

        const remove = event.target.closest("[data-remove]");
        const plus = event.target.closest("[data-plus]");
        const minus = event.target.closest("[data-minus]");

        if (remove) {
            const id = Number(remove.dataset.remove);
            cart = cart.filter(item => item.id !== id);
        }

        if (plus) {
            const item = cart.find(
                p => p.id === Number(plus.dataset.plus)
            );
            if (item) item.quantity++;
        }

        if (minus) {
            const id = Number(minus.dataset.minus);
            const item = cart.find(p => p.id === id);

            if (item) {
                item.quantity--;

                if (item.quantity <= 0) {
                    cart = cart.filter(p => p.id !== id);
                }
            }
        }

        saveCart();
        renderCart();
    });

renderCart();

// =====================================
// CAROUSEL
// =====================================

const slides = document.querySelectorAll(".hero-slide");
const dotsContainer = document.getElementById("dots");

slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.className = "dot";
    dot.addEventListener("click", () => showSlide(index));
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;

    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
}

document.getElementById("nextSlide").addEventListener("click", () => {
    showSlide(currentSlide + 1);
});

document.getElementById("prevSlide").addEventListener("click", () => {
    showSlide(currentSlide - 1);
});

showSlide(0);

// Automatic slide change
setInterval(() => {
    showSlide(currentSlide + 1);
}, 5000);

// =====================================
// MOBILE NAVBAR
// =====================================

document.getElementById("menuBtn")
    .addEventListener("click", () => {
        document.querySelector(".nav-links")
            .classList.toggle("show");
    });

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelector(".nav-links")
            .classList.remove("show");
    });
});

// =====================================
// AUTHENTICATION DEMO
// =====================================

const authModal = document.getElementById("authModal");
const authForm = document.getElementById("authForm");

document.getElementById("accountBtn")
    .addEventListener("click", () => {

        const user = JSON.parse(
            localStorage.getItem("umbrellaUser") || "null"
        );

        if (user) {
            if (confirm("Salom, " + user.name +
                "! Akkauntdan chiqishni xohlaysizmi?")) {
                localStorage.removeItem("umbrellaUser");
                alert("Akkauntdan chiqdingiz.");
            }
            return;
        }

        authModal.classList.add("show");
    });

function setAuthMode(register) {
    isRegister = register;

    document.getElementById("authTitle").textContent =
        register ? "Ro'yxatdan o'tish" : "Akkauntga kirish";

    document.getElementById("authName")
        .classList.toggle("hidden", !register);

    document.getElementById("authName").required = register;

    document.getElementById("authSubmit").textContent =
        register ? "Ro'yxatdan o'tish" : "Kirish";

    document.getElementById("authSwitch").innerHTML =
        register
        ? 'Akkauntingiz bormi? <a href="#" id="switchAuth">Kirish</a>'
        : 'Akkauntingiz yo\'qmi? <a href="#" id="switchAuth">Ro\'yxatdan o\'tish</a>';
}

document.getElementById("switchAuth")
    .addEventListener("click", event => {
        event.preventDefault();
        setAuthMode(!isRegister);
    });

authForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("authName").value.trim();
    const email = document.getElementById("authEmail").value.trim();
    const password = document.getElementById("authPassword").value;

    if (isRegister) {
        const users = JSON.parse(
            localStorage.getItem("umbrellaUsers") || "[]"
        );

        if (users.some(user => user.email === email)) {
            document.getElementById("authMessage").textContent =
                "Bu email bilan akkaunt mavjud.";
            return;
        }

        users.push({ name, email, password });

        localStorage.setItem(
            "umbrellaUsers",
            JSON.stringify(users)
        );

        localStorage.setItem(
            "umbrellaUser",
            JSON.stringify({ name, email })
        );

        document.getElementById("authMessage").textContent =
            "Ro'yxatdan muvaffaqiyatli o'tdingiz!";

    } else {
        const users = JSON.parse(
            localStorage.getItem("umbrellaUsers") || "[]"
        );

        const user = users.find(
            u => u.email === email && u.password === password
        );

        if (!user) {
            document.getElementById("authMessage").textContent =
                "Email yoki parol noto'g'ri.";
            return;
        }

        localStorage.setItem(
            "umbrellaUser",
            JSON.stringify({ name: user.name, email: user.email })
        );

        document.getElementById("authMessage").textContent =
            "Xush kelibsiz, " + user.name + "!";
    }

    authForm.reset();

    setTimeout(() => {
        authModal.classList.remove("show");
        document.getElementById("authMessage").textContent = "";
    }, 1200);
});

setAuthMode(false);

// =====================================
// ORDER
// =====================================

document.getElementById("checkoutBtn")
    .addEventListener("click", () => {

        if (cart.length === 0) {
            alert("Avval savatchaga mahsulot qo'shing!");
            return;
        }

        closeCart();

        const user = JSON.parse(
            localStorage.getItem("umbrellaUser") || "null"
        );

        if (user) {
            document.getElementById("orderName").value = user.name;
        }

        document.getElementById("orderModal")
            .classList.add("show");
    });

document.getElementById("orderForm")
    .addEventListener("submit", event => {

        event.preventDefault();

        if (cart.length === 0) {
            alert("Savatchangiz bo'sh!");
            return;
        }

        const name = document.getElementById("orderName").value.trim();
        const phone = document.getElementById("orderPhone").value.trim();
        const address = document.getElementById("orderAddress").value.trim();
        const comment = document.getElementById("orderComment").value.trim();

        const total = cart.reduce((sum, item) => {
            const product = products.find(p => p.id === item.id);
            return sum + (product ? product.price * item.quantity : 0);
        }, 0);

        const order = {
            id: Date.now(),
            name,
            phone,
            address,
            comment,
            products: cart.map(item => ({ ...item })),
            total,
            date: new Date().toLocaleString("uz-UZ")
        };

        // Demo buyurtmalarni brauzerda saqlash
        const orders = JSON.parse(
            localStorage.getItem("umbrellaOrders") || "[]"
        );

        orders.push(order);

        localStorage.setItem(
            "umbrellaOrders",
            JSON.stringify(orders)
        );

        document.getElementById("orderMessage").textContent =
            "Buyurtmangiz demo rejimida saqlandi! Buyurtma № " + order.id;

        cart = [];
        saveCart();
        renderCart();
        event.target.reset();

        setTimeout(() => {
            document.getElementById("orderModal")
                .classList.remove("show");

            document.getElementById("orderMessage").textContent = "";
        }, 2500);
    });

// =====================================
// CLOSE MODALS
// =====================================

document.querySelectorAll("[data-close]").forEach(button => {
    button.addEventListener("click", () => {
        document.getElementById(button.dataset.close)
            .classList.remove("show");
    });
});

document.querySelectorAll(".modal").forEach(modal => {
    modal.addEventListener("click", event => {
        if (event.target === modal) {
            modal.classList.remove("show");
        }
    });
});

// =====================================
// NEWSLETTER
// =====================================

document.getElementById("newsletterForm")
    .addEventListener("submit", event => {
        event.preventDefault();
        alert("Obuna bo'lganingiz uchun rahmat!");
        event.target.reset();
    });
