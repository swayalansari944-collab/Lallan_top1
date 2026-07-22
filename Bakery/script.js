// Product Data with Local Images & NPR Currency

// Product Data with Local Images & NPR Currency

const products = [

    // ===== CAKES =====

    {
        id: 1,
        name: "Baby Shower Celebration Cake",
        price: 1050,
        desc: "Beautifully decorated baby shower cake with colorful floral designs.",
        category: "cakes",
        image: "images/Baby shower.jpg"
    },

    {
        id: 2,
        name: "Black Forest Cake",
        price: 800,
        desc: "Rich chocolate cake layered with cream and topped with chocolate shavings and cherries.",
        category: "cakes",
        image: "images/blackforest.webp"
    },

    {
        id: 3,
        name: "Chocolate Celebration Cake",
        price: 850,
        desc: "Delicious premium chocolate cake with smooth chocolate glaze and elegant decoration.",
        category: "cakes",
        image: "images/Chocolate-Lava-Cakes-.jpg"
    },

    // ===== PASTRIES =====

    {
        id: 4,
        name: "Butter Croissants",
        price: 180,
        desc: "Flaky, golden, traditional French butter croissants.",
        category: "pastries",
        image: "images/croissant.jpg"
    },

    {
        id: 5,
        name: "Chocolate Macarons",
        price: 300,
        desc: "Crisp chocolate almond shells filled with rich chocolate cream.",
        category: "pastries",
        image: "images/macoorn.jfif"
    },

    {
        id: 6,
        name: "Chocolate Lava Cake",
        price: 450,
        desc: "Warm chocolate cake with a deliciously rich molten chocolate center.",
        category: "pastries",
        image: "images/Chocolate-Lava-Cakes-.jpg"
    },

    // ===== CUPCAKES =====

    {
        id: 7,
        name: "Pink Vanilla Cupcake",
        price: 150,
        desc: "Soft vanilla sponge topped with beautiful pink strawberry buttercream.",
        category: "cupcakes",
        image: "images/cupcake.jpg"
    },

    {
        id: 8,
        name: "Cherry Vanilla Pink Cake",
        price: 750,
        desc: "Soft vanilla cake decorated with pink frosting and delicious cherry flavor.",
        category: "cakes",
        image: "images/Cherry-Vanilla-Pink.webp"
    },

    // ===== CAKE POPS =====

    {
        id: 9,
        name: "Assorted Cake Pops",
        price: 120,
        desc: "Delicious cake bites dipped in chocolate and colorful sprinkles.",
        category: "cakes",
        image: "images/Cakesicle1.jpg"
    },

    // ===== MORE PRODUCTS =====

    {
        id: 10,
        name: "Red Velvet Layer Cake",
        price: 650,
        desc: "Classic red velvet layered with rich cream cheese frosting.",
        category: "cakes",
        image: "images/redvelvetcake.webp"
    },

    {
        id: 11,
        name: "Chocolate Macarons Pair",
        price: 300,
        desc: "Crisp almond shells filled with rich dark chocolate ganache.",
        category: "pastries",
        image: "images/macoorn.jfif"
    }

];

let cart = [];



// ==========================================
// NAVIGATION
// ==========================================

function showSection(sectionId) {

    const section =
        document.getElementById(sectionId);

    if (!section) return;


    document.querySelectorAll("section")
        .forEach(s =>
            s.classList.remove("active")
        );


    section.classList.add("active");

    window.scrollTo(0, 0);

}



// ==========================================
// RENDER PRODUCTS
// ==========================================

function renderProducts() {

    const featuredContainer =
        document.getElementById("featured-products");

    const allContainer =
        document.getElementById("all-products");


    const productHTML = (p) => `

        <div class="card">

            <img
                src="${p.image}"
                alt="${p.name}"
            >

            <div class="card-body">

                <h3>${p.name}</h3>

                <p>${p.desc}</p>

                <div class="price">
                    Rs. ${p.price.toLocaleString("en-IN")}
                </div>

                <button
                    class="btn-action"
                    onclick="addToCart(${p.id})"
                >
                    Add to Cart
                </button>

            </div>

        </div>

    `;


    if (featuredContainer) {

        featuredContainer.innerHTML =
            products
                .slice(0, 3)
                .map(productHTML)
                .join("");

    }


    if (allContainer) {

        allContainer.innerHTML =
            products
                .map(productHTML)
                .join("");

    }

}



// ==========================================
// ADD TO CART
// ==========================================

function addToCart(id) {

    const product =
        products.find(p => p.id === id);

    if (!product) return;


    // Check if product already exists
    const existingItem =
        cart.find(item => item.id === id);


    if (existingItem) {

        // Increase quantity
        existingItem.quantity++;

    } else {

        // Add new product
        cart.push({
            ...product,
            quantity: 1
        });

    }


    updateCartUI();


    alert(
        product.name +
        " added to cart!"
    );

}



// ==========================================
// INCREASE QUANTITY
// ==========================================

function increaseQuantity(id) {

    const item =
        cart.find(item => item.id === id);


    if (item) {

        item.quantity++;

        updateCartUI();

    }

}



// ==========================================
// DECREASE QUANTITY
// ==========================================

function decreaseQuantity(id) {

    const item =
        cart.find(item => item.id === id);


    if (!item) return;


    if (item.quantity > 1) {

        item.quantity--;

    } else {

        // Remove item when quantity reaches 0
        cart =
            cart.filter(
                item => item.id !== id
            );

    }


    updateCartUI();

}



// ==========================================
// REMOVE ITEM COMPLETELY
// ==========================================

function removeFromCart(index) {

    cart.splice(index, 1);

    updateCartUI();

}



// ==========================================
// UPDATE CART UI
// ==========================================

function updateCartUI() {

    const count =
        document.getElementById("cart-count");


    const cartList =
        document.getElementById("cart-items-list");


    const totalSpan =
        document.getElementById("cart-total");


    // Calculate total quantity
    const totalQuantity =
        cart.reduce(
            (sum, item) =>
                sum + item.quantity,
            0
        );


    // Update cart badge
    if (count) {

        count.innerText =
            totalQuantity;

    }


    if (!cartList || !totalSpan)
        return;


    // Empty cart
    if (cart.length === 0) {

        cartList.innerHTML =
            "<p>Your cart is empty.</p>";


        totalSpan.innerText =
            "0.00";


        const checkout =
            document.getElementById(
                "checkout-btn"
            );


        if (checkout) {

            checkout.style.display =
                "none";

        }


        return;

    }


    // Show checkout button
    const checkout =
        document.getElementById(
            "checkout-btn"
        );


    if (checkout) {

        checkout.style.display =
            "inline-block";

    }


    let total = 0;


    cartList.innerHTML =
        cart
            .map((item, index) => {

                // Calculate subtotal
                const subtotal =
                    item.price *
                    item.quantity;


                total += subtotal;


                return `

                    <div class="cart-item">

                        <div>

                            <strong>
                                ${item.name}
                            </strong>

                            <div>
                                Rs.
                                ${item.price.toLocaleString("en-IN")}
                            </div>


                            <!-- Quantity Controls -->

                            <div
                                class="quantity-controls"
                                style="
                                    display:flex;
                                    align-items:center;
                                    gap:10px;
                                    margin-top:10px;
                                "
                            >

                                <button
                                    onclick="
                                        decreaseQuantity(${item.id})
                                    "
                                    style="
                                        width:32px;
                                        height:32px;
                                        border:none;
                                        border-radius:5px;
                                        background:#e8795f;
                                        color:white;
                                        font-size:20px;
                                        cursor:pointer;
                                    "
                                >
                                    −
                                </button>


                                <span
                                    style="
                                        font-weight:bold;
                                        min-width:25px;
                                        text-align:center;
                                    "
                                >
                                    ${item.quantity}
                                </span>


                                <button
                                    onclick="
                                        increaseQuantity(${item.id})
                                    "
                                    style="
                                        width:32px;
                                        height:32px;
                                        border:none;
                                        border-radius:5px;
                                        background:#e8795f;
                                        color:white;
                                        font-size:20px;
                                        cursor:pointer;
                                    "
                                >
                                    +
                                </button>

                            </div>


                            <!-- Subtotal -->

                            <div
                                style="
                                    margin-top:8px;
                                "
                            >

                                Subtotal:

                                <strong>
                                    Rs.
                                    ${subtotal.toLocaleString("en-IN")}
                                </strong>

                            </div>

                        </div>


                        <!-- Remove Button -->

                        <button
                            onclick="
                                removeFromCart(${index})
                            "
                            style="
                                background:#ff4d4d;
                                color:white;
                                border:none;
                                padding:.3rem .6rem;
                                border-radius:4px;
                                cursor:pointer;
                            "
                        >
                            Remove
                        </button>

                    </div>

                `;

            })
            .join("");


    // Update total
    totalSpan.innerText =
        total.toLocaleString("en-IN");

}



// ==========================================
// AUTHENTICATION
// ==========================================

function checkAuth() {

    const user =
        localStorage.getItem(
            "bakery_user"
        );


    const authBtn =
        document.getElementById(
            "auth-btn"
        );


    if (!authBtn) return;


    if (user) {

        // Show ONLY Logout
        authBtn.innerText =
            "Logout";

    } else {

        // Show Login
        authBtn.innerText =
            "Login";

    }

}



// ==========================================
// LOGIN / LOGOUT
// ==========================================

function handleAuthClick() {

    const user =
        localStorage.getItem(
            "bakery_user"
        );


    if (user) {

        // Logout
        localStorage.removeItem(
            "bakery_user"
        );


        alert(
            "Logged out successfully"
        );


        checkAuth();

    } else {

        // Go to Login
        window.location.href =
            "login.html";

    }

}



// ==========================================
// LOGIN
// ==========================================

function handleLogin(e) {

    e.preventDefault();


    const username =
        document.getElementById(
            "username-input"
        ).value;


    localStorage.setItem(
        "bakery_user",
        username
    );


    alert(
        `Welcome, ${username}!`
    );


    window.location.href =
        "index.html";

}



// ==========================================
// CHECKOUT / PLACE ORDER
// ==========================================

function processOrder(e) {

    e.preventDefault();


    // Check login
    const user =
        localStorage.getItem(
            "bakery_user"
        );


    // User must login
    if (!user) {

        alert(
            "Please login first to place your order."
        );


        window.location.href =
            "login.html";


        return;

    }


    // Check cart
    if (cart.length === 0) {

        alert(
            "Your cart is empty!"
        );


        return;

    }


    // Place order
    alert(
        "Order placed successfully! Thank you for buying from Lallan Top Bakery."
    );


    // Clear cart
    cart = [];


    updateCartUI();


    // Go home
    showSection("home");

}



// ==========================================
// DARK MODE
// ==========================================

function toggleDarkMode() {

    const html =
        document.documentElement;


    const current =
        html.getAttribute(
            "data-theme"
        );


    html.setAttribute(
        "data-theme",
        current === "dark"
            ? "light"
            : "dark"
    );

}



// ==========================================
// START WEBSITE
// ==========================================

renderProducts();

updateCartUI();

checkAuth();