const productList = [
    {
        id: 1,
        title: "Wireless BlueTooth",
        price: "₹1,499",
        image: "assets/images/wirelessbluethooth.jpg",
        badge: "Best Seller"
    },

    {
        id: 2,
        title: "Smart Phone",
        price: "₹10,999",
        image: "assets/images/smartphone.jpg",
        badge: ""
    },

    {
        id: 3,
        title: "Starting Shirt",
        price: "₹499",
        image: "assets/images/shirt.jpg",
        badge: "Trending"
    },

    {
        id: 4,
        title: "Watch",
        price: "₹299",
        image: "assets/images/watch.jpg",
        badge: "Best Seller"
    },

    {
        id: 5,
        title: "Books",
        price: "₹99",
        image: "assets/images/books.jpg",
        badge: ""
    },

    {
        id: 6,
        title: "PC",
        price: "₹11,999",
        image: "assets/images/pc.jpg",
        badge: "Trending"
    },

    {
        id: 7,
        title: "Hand Wash",
        price: "₹299",
        image: "assets/images/handwash.jpg",
        badge: ""
    },

    {
        id: 8,
        title: "Clothes",
        price: "₹599",
        image: "assets/images/clothes.jpg",
        badge: ""
    },

    {
        id: 9,
        title: "Cookware",
        price: "₹299",
        image: "assets/images/cookware.jpg",
        badge: ""
    },

    {
        id: 10,
        title: "Candles",
        price: "₹59",
        image: "assets/images/candel.jpg",
        badge: ""
    },

]

function createProductEl(tag, className, text = "") {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
}

function createProductCard(product) {
    const card = createProductEl("div", "product-card");

    if (product.badge) {
        const badge = createProductEl("span", "product-badge", product.badge);
        card.appendChild(badge);
    }

    const img = createProductEl("img", "product-img");
    img.src = product.image;
    img.alt = product.title;

    const title = createProductEl("h3", "product-title", product.title);
    const price = createProductEl("p", "product-price", product.price);
    const btn = createProductEl("button", "product-btn", "Add to Cart");

    btn.addEventListener("click", () => {
        console.log("Added to cart:", product.title);
    });

    card.append(img, title, price, btn);
    return card;         
}

function renderProducts(parent, items) {
    const section = createProductEl("div", "products-section");

    const grid = createProductEl("div", "products-grid");

    items.forEach((product) => {
        const card = createProductCard(product);
        grid.appendChild(card);
    });

    const prevBtn = createProductEl("button", "slider-btn prev-btn", "<");
    const nextBtn = createProductEl("button", "slider-btn next-btn", ">");

    parent.appendChild(grid);
}